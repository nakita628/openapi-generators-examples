import { defineHandler } from 'hono/factory'
import { Effect, Schema } from 'effect'

export const DeploymentSchema = Schema.Struct({
  id: Schema.String.annotate({ description: 'Unique identifier of the deployment' }),
  meta: Schema.Struct({
    BK_JOB_ID: Schema.optionalKey(Schema.String),
    BUILD_NUMBER: Schema.optionalKey(Schema.String),
    CIRCLE_BUILD_URL: Schema.optionalKey(Schema.String),
    CIRCLE_COMPARE_URL: Schema.optionalKey(Schema.String),
    COMMIT: Schema.optionalKey(Schema.String),
    GITHUB_SHA: Schema.optionalKey(Schema.String),
    TRAVIS_BUILD_WEB_URL: Schema.optionalKey(Schema.String),
    'created-by': Schema.optionalKey(Schema.String),
    created_by: Schema.optionalKey(Schema.String),
    deploymentPrefix: Schema.optionalKey(Schema.String),
    gitSha: Schema.optionalKey(Schema.String),
    githubCommitAuthorLogin: Schema.optionalKey(Schema.String),
    githubCommitAuthorName: Schema.optionalKey(Schema.String),
    githubCommitMessage: Schema.optionalKey(Schema.String),
    githubCommitOrg: Schema.optionalKey(Schema.String),
    githubCommitRef: Schema.optionalKey(Schema.String),
    githubCommitRepo: Schema.optionalKey(Schema.String),
    githubCommitSha: Schema.optionalKey(Schema.String),
    githubDeployment: Schema.optionalKey(Schema.String),
    githubDeploymentAuthorizedBy: Schema.optionalKey(Schema.String),
    githubOrg: Schema.optionalKey(Schema.String),
    githubPrId: Schema.optionalKey(Schema.String),
    githubRepo: Schema.optionalKey(Schema.String),
    gitlabCommitAuthorAvatar: Schema.optionalKey(Schema.String),
    gitlabCommitAuthorLogin: Schema.optionalKey(Schema.String),
    gitlabCommitAuthorName: Schema.optionalKey(Schema.String),
    gitlabCommitMessage: Schema.optionalKey(Schema.String),
    gitlabCommitRef: Schema.optionalKey(Schema.String),
    gitlabCommitSha: Schema.optionalKey(Schema.String),
    gitlabDeployment: Schema.optionalKey(Schema.String),
    gitlabProjectId: Schema.optionalKey(Schema.String),
    gitlabProjectName: Schema.optionalKey(Schema.String),
    gitlabProjectNamespace: Schema.optionalKey(Schema.String),
    gitlabProjectPath: Schema.optionalKey(Schema.String),
    gl: Schema.optionalKey(Schema.String),
    targetDomain: Schema.optionalKey(Schema.String),
    useOldPipeline: Schema.optionalKey(Schema.String),
  }),
  name: Schema.String,
  url: Schema.String,
})

export type Deployment = Schema.Schema.Type<typeof DeploymentSchema>

export const EventSchema = Schema.StructWithRest(
  Schema.Struct({
    created: Schema.Number.check(Schema.isInt()),
    createdAt: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    id: Schema.String,
    ownerId: Schema.String,
    region: Schema.optionalKey(Schema.String),
    teamId: Schema.optionalKey(Schema.String),
    userId: Schema.String,
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(Schema.makeFilter((input) => ['type'].every((key) => key in input)))

export type Event = Schema.Schema.Type<typeof EventSchema>

export const WebhookSchema = Schema.StructWithRest(
  Schema.Struct({
    configurationId: Schema.String.annotate({
      description:
        'An id that corresponds to the configuration that generated the token that was used to create the webhook',
    }),
    createdAt: Schema.Number.check(Schema.isInt()).annotate({
      description: 'Timestamp that tells when was the webhook created',
    }),
    events: Schema.Array(Schema.String).annotate({
      description: 'An array with the event identifiers that the webhook can receive',
    }),
    id: Schema.String.annotate({ description: 'Id of the webhook' }),
    name: Schema.String.annotate({
      description: 'A name for the webhook that serves as a canonical description',
    }),
    ownerId: Schema.optionalKey(
      Schema.String.annotate({ description: 'Id of the owner which can be a user or a team' }),
    ),
    url: Schema.String.annotate({ description: 'The URL where the POST request will be sent' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => ['onwerId'].every((key) => key in input)))
  .annotate({ description: 'A webhook subscription with an URL where ZEIT will POST events.' })

export type Webhook = Schema.Schema.Type<typeof WebhookSchema>

export const TeamIdParamsSchema = Schema.String

export const BearerAuthSecurityScheme = { scheme: 'bearer', type: 'http' }
export const OauthAuthenticationSecurityScheme = {
  description: 'This API uses OAuth 2 with the authorizationCode flow',
  flows: {
    authorizationCode: {
      authorizationUrl: 'https://zeit.co/oauth/authorize',
      scopes: {},
      tokenUrl: 'https://api.zeit.co/v2/oauth/access_token',
    },
  },
  type: 'oauth2',
}

export const AliasEventRequestBody = {
  content: {
    'application/json': {
      schema: (() => {
        const M0 = EventSchema
        const M1 = Schema.Struct({
          payload: Schema.Struct({
            alias: Schema.String,
            aliasId: Schema.optionalKey(Schema.String),
            deployment: Schema.optionalKey(DeploymentSchema),
            deploymentId: Schema.optionalKey(Schema.String),
            deploymentUrl: Schema.optionalKey(Schema.String),
            oldDeploymentId: Schema.optionalKey(Schema.String),
            ruleCount: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          }),
          type: Schema.Literal('alias'),
        })
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                  )
                    ? Object.assign({}, ...values)
                    : values[0]
                  return isAll(merged)
                    ? Effect.succeed(merged)
                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                }),
              ),
            ),
            encode: SchemaGetter.passthrough({ strict: false }),
          }),
        )
      })(),
    },
  },
  required: true,
}
export const DeploymentErrorEventRequestBody = {
  content: {
    'application/json': {
      schema: (() => {
        const M0 = EventSchema
        const M1 = Schema.Struct({
          payload: Schema.Struct({
            deployment: DeploymentSchema,
            deploymentId: Schema.String,
            name: Schema.String,
            plan: Schema.String,
            project: Schema.String,
            regions: Schema.optionalKey(Schema.Array(Schema.String)),
            type: Schema.Literals(['NPM', 'STATIC', 'DOCKER', 'LAMBDA']),
            url: Schema.String,
          }),
          type: Schema.Literal('deployment-error'),
        })
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                  )
                    ? Object.assign({}, ...values)
                    : values[0]
                  return isAll(merged)
                    ? Effect.succeed(merged)
                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                }),
              ),
            ),
            encode: SchemaGetter.passthrough({ strict: false }),
          }),
        )
      })(),
    },
  },
  required: true,
}
export const DeploymentEventRequestBody = {
  content: {
    'application/json': {
      schema: (() => {
        const M0 = EventSchema
        const M1 = Schema.Struct({
          payload: Schema.StructWithRest(
            Schema.Struct({
              deployment: Schema.optionalKey(DeploymentSchema),
              deploymentId: Schema.optionalKey(Schema.String),
              name: Schema.String,
              plan: Schema.optionalKey(Schema.String),
              project: Schema.optionalKey(Schema.String),
              regions: Schema.optionalKey(Schema.Array(Schema.String)),
              scale: Schema.optionalKey(
                Schema.Struct({
                  bru1: Schema.optionalKey(
                    Schema.NullOr(
                      Schema.Struct({
                        maxInstances: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                        minInstances: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                      }),
                    ),
                  ),
                  iad1: Schema.optionalKey(
                    Schema.NullOr(
                      Schema.Struct({
                        maxInstances: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                        minInstances: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                      }),
                    ),
                  ),
                  sfo1: Schema.optionalKey(
                    Schema.NullOr(
                      Schema.Struct({
                        maxInstances: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                        minInstances: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                      }),
                    ),
                  ),
                }),
              ),
              type: Schema.optionalKey(Schema.Literals(['NPM', 'STATIC', 'DOCKER', 'LAMBDA'])),
              url: Schema.optionalKey(Schema.String),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          ).check(Schema.makeFilter((input) => ['string'].every((key) => key in input))),
          type: Schema.Literal('deployment'),
        })
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                  )
                    ? Object.assign({}, ...values)
                    : values[0]
                  return isAll(merged)
                    ? Effect.succeed(merged)
                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                }),
              ),
            ),
            encode: SchemaGetter.passthrough({ strict: false }),
          }),
        )
      })(),
    },
  },
  required: true,
}
export const DeploymentReadyEventRequestBody = {
  content: {
    'application/json': {
      schema: (() => {
        const M0 = EventSchema
        const M1 = Schema.Struct({
          payload: Schema.Struct({
            deployment: DeploymentSchema,
            deploymentId: Schema.String,
            name: Schema.String,
            plan: Schema.String,
            project: Schema.String,
            regions: Schema.optionalKey(Schema.Array(Schema.String)),
            type: Schema.Literals(['NPM', 'STATIC', 'DOCKER', 'LAMBDA']),
            url: Schema.String,
          }),
          type: Schema.Literal('deployment-ready'),
        })
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                  )
                    ? Object.assign({}, ...values)
                    : values[0]
                  return isAll(merged)
                    ? Effect.succeed(merged)
                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                }),
              ),
            ),
            encode: SchemaGetter.passthrough({ strict: false }),
          }),
        )
      })(),
    },
  },
  required: true,
}
export const DomainDeleteEventRequestBody = {
  content: {
    'application/json': {
      schema: (() => {
        const M0 = EventSchema
        const M1 = Schema.Struct({
          payload: Schema.Struct({
            domainId: Schema.optionalKey(Schema.String),
            name: Schema.String,
          }),
          type: Schema.Literal('domain-delete'),
        })
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                  )
                    ? Object.assign({}, ...values)
                    : values[0]
                  return isAll(merged)
                    ? Effect.succeed(merged)
                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                }),
              ),
            ),
            encode: SchemaGetter.passthrough({ strict: false }),
          }),
        )
      })(),
    },
  },
  required: true,
}
export const DomainEventRequestBody = {
  content: {
    'application/json': {
      schema: (() => {
        const M0 = EventSchema
        const M1 = Schema.Struct({
          payload: Schema.Struct({
            domainId: Schema.optionalKey(Schema.String),
            name: Schema.String,
            zoneId: Schema.optionalKey(Schema.Number),
          }),
          type: Schema.Literal('domain'),
        })
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                  )
                    ? Object.assign({}, ...values)
                    : values[0]
                  return isAll(merged)
                    ? Effect.succeed(merged)
                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                }),
              ),
            ),
            encode: SchemaGetter.passthrough({ strict: false }),
          }),
        )
      })(),
    },
  },
  required: true,
}
export const DomainVerifyEventRequestBody = {
  content: {
    'application/json': {
      schema: (() => {
        const M0 = EventSchema
        const M1 = Schema.Struct({
          payload: Schema.Struct({
            domainId: Schema.optionalKey(Schema.String),
            name: Schema.String,
          }),
          type: Schema.Literal('domain-verify'),
        })
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                  )
                    ? Object.assign({}, ...values)
                    : values[0]
                  return isAll(merged)
                    ? Effect.succeed(merged)
                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                }),
              ),
            ),
            encode: SchemaGetter.passthrough({ strict: false }),
          }),
        )
      })(),
    },
  },
  required: true,
}

export const getV1IntegrationsWebhooksHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ teamId: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(
    Schema.Array(WebhookSchema).annotate({
      description: 'An Array of webhooks for the given account',
    }),
  ),
})

export const postV1IntegrationsWebhooksHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ teamId: Schema.optionalKey(Schema.String) })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.String.annotate({ description: 'A name to assign to the webhook' }),
      url: Schema.String.annotate({ description: 'The URL ZEIT will post to when events happen' }),
    }),
  ),
  response: Schema.toStandardSchemaV1(WebhookSchema),
})

export const deleteV1IntegrationsWebhooksIdHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ teamId: Schema.optionalKey(Schema.String) })),
})

export const getV4DomainsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ teamId: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      domains: Schema.Array(
        Schema.Struct({
          boughtAt: Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
            description:
              'A timestamp to tell when the domain was purchase if it was purchased with ZEIT',
          }),
          cdnEnabled: Schema.Boolean.annotate({
            description: 'Wether the Cloudfare CDN is enabled for the domain or not',
          }),
          createdAt: Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
            description: 'A timestamp that shows when the domain was created',
          }),
          expiresAt: Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
            description: "The expiration date for the domain in case it's in ZEIT",
          }),
          id: Schema.String.annotate({ description: 'The unique identifier of the domain.' }),
          intendedNameservers: Schema.Array(
            Schema.String.annotate({ description: 'An intended nameserver for the domain' }),
          ).annotate({
            description:
              'The set of nameservers ZEIT requires the user to set to verify the domain with Nameservers',
          }),
          name: Schema.String.annotate({ description: 'The domain name including the TLD' }),
          nameservers: Schema.Array(
            Schema.String.annotate({ description: 'A nameserver the domain has set' }),
          ).annotate({ description: 'The current nameservers we have detected for the domain' }),
          nsVerifiedAt: Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
            description: 'The timestamp of the last time the domain was verified using Nameservers',
          }),
          orderedAt: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
              description:
                'A timestamp indicating when the domain was ordered if it was purchased with ZEIT',
            }),
          ),
          serviceType: Schema.Literals(['zeit.world', 'external', 'na']).annotate({
            description: 'Indicates the current DNS service the domain is using',
          }),
          transferredAt: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
              description:
                'If the domain was transferred to ZEIT, it indicates the timestamp for when the transfer was started',
            }),
          ),
          txtVerifiedAt: Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
            description:
              'The timestamp of the last time the domain was verified using a TXT record',
          }),
          verificationRecord: Schema.String.annotate({
            description:
              'Indicates the verification record that should be used to verify the domain using a TXT record',
          }),
          verified: Schema.Boolean.annotate({
            description: 'Indicates if the domain ownership was already verified',
          }),
        }),
      ).annotate({ description: 'An Array of domains for the given account' }),
    }).annotate({
      jsonSchemaExamples: [
        {
          domains: [
            {
              boughtAt: 1549492066000,
              cdnEnabled: false,
              createdAt: 1549492062697,
              expiresAt: 1581033599000,
              id: 'Qmf2RSrNz5sqt6nznp4JpAyXgT6pY65qwJJn8gESt2iKoi',
              intendedNameservers: [
                'b.zeit-world.co.uk',
                'c.zeit-world.org',
                'e.zeit-world.com',
                'f.zeit-world.net',
              ],
              name: 'zeit.rocks',
              nameservers: [
                'f.zeit-world.net',
                'e.zeit-world.com',
                'b.zeit-world.co.uk',
                'c.zeit-world.org',
              ],
              nsVerifiedAt: 1549492417256,
              orderedAt: 1549492057859,
              serviceType: 'zeit.world',
              txtVerifiedAt: null,
              verificationRecord: 'QmReErtvkKUkogSYEAFJCQVPboxRcrCygaFG8xUKinurD4',
              verified: true,
            },
          ],
        },
      ],
    }),
  ),
})

export const getV4DomainsNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ teamId: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      domain: Schema.Struct({
        aliases: Schema.Array(
          Schema.Struct({
            alias: Schema.String,
            created: Schema.Number.check(Schema.isInt()),
            id: Schema.String,
          }),
        ).annotate({ description: 'Collection of aliases where the domain is used.' }),
        boughtAt: Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
          description:
            'A timestamp to tell when the domain was purchase if it was purchased with ZEIT',
        }),
        cdnEnabled: Schema.Boolean.annotate({
          description: 'Wether the Cloudfare CDN is enabled for the domain or not',
        }),
        certs: Schema.Array(
          Schema.Struct({
            cns: Schema.Array(Schema.String),
            created: Schema.Number.check(Schema.isInt()),
            id: Schema.String,
          }),
        ).annotate({ description: 'Collection of certs for the domain' }),
        createdAt: Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
          description: 'A timestamp that shows when the domain was created',
        }),
        creator: Schema.Struct({
          customerId: Schema.optionalKey(Schema.String),
          email: Schema.String,
          id: Schema.String,
          isDomainReseller: Schema.optionalKey(Schema.Boolean),
          username: Schema.String,
        }).annotate({ description: 'Information about who added the domain' }),
        expiresAt: Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
          description: "The expiration date for the domain in case it's in ZEIT",
        }),
        id: Schema.String.annotate({ description: 'The unique identifier of the domain.' }),
        intendedNameservers: Schema.Array(
          Schema.String.annotate({ description: 'An intended nameserver for the domain' }),
        ).annotate({
          description:
            'The set of nameservers ZEIT requires the user to set to verify the domain with Nameservers',
        }),
        name: Schema.String.annotate({ description: 'The domain name including the TLD' }),
        nameservers: Schema.Array(
          Schema.String.annotate({ description: 'A nameserver the domain has set' }),
        ).annotate({ description: 'The current nameservers we have detected for the domain' }),
        nsVerifiedAt: Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
          description: 'The timestamp of the last time the domain was verified using Nameservers',
        }),
        orderedAt: Schema.optionalKey(
          Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
            description:
              'A timestamp indicating when the domain was ordered if it was purchased with ZEIT',
          }),
        ),
        serviceType: Schema.Literals(['zeit.world', 'external', 'na']).annotate({
          description: 'Indicates the current DNS service the domain is using',
        }),
        suffix: Schema.Boolean.annotate({
          description: 'Tells if the domain is being used as a custom suffix for the user or team',
        }),
        transferredAt: Schema.optionalKey(
          Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
            description:
              'If the domain was transferred to ZEIT, it indicates the timestamp for when the transfer was started',
          }),
        ),
        txtVerifiedAt: Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
          description: 'The timestamp of the last time the domain was verified using a TXT record',
        }),
        verificationRecord: Schema.String.annotate({
          description:
            'Indicates the verification record that should be used to verify the domain using a TXT record',
        }),
        verified: Schema.Boolean.annotate({
          description: 'Indicates if the domain ownership was already verified',
        }),
      }).annotate({ description: 'The domain information' }),
    }).annotate({
      jsonSchemaExamples: [
        {
          domain: {
            aliases: [],
            boughtAt: null,
            cdnEnabled: false,
            certs: [],
            createdAt: 1544658552174,
            creator: {
              customerId: 'cus_COxSxT1ysva5Xa',
              email: 'demo@zeit.co',
              id: 'ZspSRT4ljIEEmMHgoDwKWDei',
              username: 'zeit_user',
            },
            expiresAt: null,
            id: 'EmTbe5CEJyTk2yVAHBUWy4A3sRusca3GCwRjTC1bpeVnt1',
            intendedNameservers: [
              'a.zeit-world.co.uk',
              'c.zeit-world.org',
              'd.zeit-world.com',
              'f.zeit-world.net',
            ],
            name: 'my-zeit-domain.website',
            nameservers: ['ns1.nameserver.net', 'ns2.nameserver.net'],
            nsVerifiedAt: null,
            serviceType: 'external',
            suffix: false,
            txtVerifiedAt: null,
            verificationRecord: 'YMc9dEJKbAncYtTqSH8dp1j5NXycfEzyjkzBJ3m3UGwR43',
            verified: false,
          },
        },
      ],
    }),
  ),
})
