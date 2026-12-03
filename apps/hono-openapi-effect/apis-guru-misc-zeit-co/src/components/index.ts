import { resolver } from 'hono-openapi'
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
}).annotate({ identifier: 'deployment' })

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
)
  .check(Schema.makeFilter((input) => ['type'].every((key) => key in input)))
  .annotate({ identifier: 'event' })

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
  .annotate({ identifier: 'webhook' })

export type Webhook = Schema.Schema.Type<typeof WebhookSchema>

export const TeamIdParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))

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
      schema: resolver(
        Schema.toStandardSchemaV1(
          (() => {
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
                        (value) =>
                          typeof value === 'object' && value !== null && !Array.isArray(value),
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
        ),
      ),
    },
  },
  required: true,
}
export const DeploymentErrorEventRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(
          (() => {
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
                        (value) =>
                          typeof value === 'object' && value !== null && !Array.isArray(value),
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
        ),
      ),
    },
  },
  required: true,
}
export const DeploymentEventRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(
          (() => {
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
                        (value) =>
                          typeof value === 'object' && value !== null && !Array.isArray(value),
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
        ),
      ),
    },
  },
  required: true,
}
export const DeploymentReadyEventRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(
          (() => {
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
                        (value) =>
                          typeof value === 'object' && value !== null && !Array.isArray(value),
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
        ),
      ),
    },
  },
  required: true,
}
export const DomainDeleteEventRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(
          (() => {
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
                        (value) =>
                          typeof value === 'object' && value !== null && !Array.isArray(value),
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
        ),
      ),
    },
  },
  required: true,
}
export const DomainEventRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(
          (() => {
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
                        (value) =>
                          typeof value === 'object' && value !== null && !Array.isArray(value),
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
        ),
      ),
    },
  },
  required: true,
}
export const DomainVerifyEventRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(
          (() => {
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
                        (value) =>
                          typeof value === 'object' && value !== null && !Array.isArray(value),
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
        ),
      ),
    },
  },
  required: true,
}
