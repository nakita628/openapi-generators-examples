import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const DeploymentSchema = z.object({
  id: z.string().meta({ description: 'Unique identifier of the deployment' }),
  meta: z.object({
    BK_JOB_ID: z.string().exactOptional(),
    BUILD_NUMBER: z.string().exactOptional(),
    CIRCLE_BUILD_URL: z.string().exactOptional(),
    CIRCLE_COMPARE_URL: z.string().exactOptional(),
    COMMIT: z.string().exactOptional(),
    GITHUB_SHA: z.string().exactOptional(),
    TRAVIS_BUILD_WEB_URL: z.string().exactOptional(),
    'created-by': z.string().exactOptional(),
    created_by: z.string().exactOptional(),
    deploymentPrefix: z.string().exactOptional(),
    gitSha: z.string().exactOptional(),
    githubCommitAuthorLogin: z.string().exactOptional(),
    githubCommitAuthorName: z.string().exactOptional(),
    githubCommitMessage: z.string().exactOptional(),
    githubCommitOrg: z.string().exactOptional(),
    githubCommitRef: z.string().exactOptional(),
    githubCommitRepo: z.string().exactOptional(),
    githubCommitSha: z.string().exactOptional(),
    githubDeployment: z.string().exactOptional(),
    githubDeploymentAuthorizedBy: z.string().exactOptional(),
    githubOrg: z.string().exactOptional(),
    githubPrId: z.string().exactOptional(),
    githubRepo: z.string().exactOptional(),
    gitlabCommitAuthorAvatar: z.string().exactOptional(),
    gitlabCommitAuthorLogin: z.string().exactOptional(),
    gitlabCommitAuthorName: z.string().exactOptional(),
    gitlabCommitMessage: z.string().exactOptional(),
    gitlabCommitRef: z.string().exactOptional(),
    gitlabCommitSha: z.string().exactOptional(),
    gitlabDeployment: z.string().exactOptional(),
    gitlabProjectId: z.string().exactOptional(),
    gitlabProjectName: z.string().exactOptional(),
    gitlabProjectNamespace: z.string().exactOptional(),
    gitlabProjectPath: z.string().exactOptional(),
    gl: z.string().exactOptional(),
    targetDomain: z.string().exactOptional(),
    useOldPipeline: z.string().exactOptional(),
  }),
  name: z.string(),
  url: z.string(),
})

export type Deployment = z.infer<typeof DeploymentSchema>

export const EventSchema = z
  .looseObject({
    created: z.int(),
    createdAt: z.int().exactOptional(),
    id: z.string(),
    ownerId: z.string(),
    region: z.string().exactOptional(),
    teamId: z.string().exactOptional(),
    userId: z.string(),
  })
  .refine((val) => ['type'].every((key) => key in val))

export type Event = z.infer<typeof EventSchema>

export const WebhookSchema = z
  .looseObject({
    configurationId: z
      .string()
      .meta({
        description:
          'An id that corresponds to the configuration that generated the token that was used to create the webhook',
      }),
    createdAt: z.int().meta({ description: 'Timestamp that tells when was the webhook created' }),
    events: z
      .array(z.string())
      .meta({ description: 'An array with the event identifiers that the webhook can receive' }),
    id: z.string().meta({ description: 'Id of the webhook' }),
    name: z
      .string()
      .meta({ description: 'A name for the webhook that serves as a canonical description' }),
    ownerId: z
      .string()
      .meta({ description: 'Id of the owner which can be a user or a team' })
      .exactOptional(),
    url: z.string().meta({ description: 'The URL where the POST request will be sent' }),
  })
  .refine((val) => ['onwerId'].every((key) => key in val))
  .meta({ description: 'A webhook subscription with an URL where ZEIT will POST events.' })

export type Webhook = z.infer<typeof WebhookSchema>

export const TeamIdParamsSchema = z.string()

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
      schema: z.intersection(
        EventSchema,
        z.object({
          payload: z.object({
            alias: z.string(),
            aliasId: z.string().exactOptional(),
            deployment: DeploymentSchema.exactOptional(),
            deploymentId: z.string().exactOptional(),
            deploymentUrl: z.string().exactOptional(),
            oldDeploymentId: z.string().exactOptional(),
            ruleCount: z.int().exactOptional(),
          }),
          type: z.literal('alias'),
        }),
      ),
    },
  },
  required: true,
}
export const DeploymentErrorEventRequestBody = {
  content: {
    'application/json': {
      schema: z.intersection(
        EventSchema,
        z.object({
          payload: z.object({
            deployment: DeploymentSchema,
            deploymentId: z.string(),
            name: z.string(),
            plan: z.string(),
            project: z.string(),
            regions: z.array(z.string()).exactOptional(),
            type: z.enum(['NPM', 'STATIC', 'DOCKER', 'LAMBDA']),
            url: z.string(),
          }),
          type: z.literal('deployment-error'),
        }),
      ),
    },
  },
  required: true,
}
export const DeploymentEventRequestBody = {
  content: {
    'application/json': {
      schema: z.intersection(
        EventSchema,
        z.object({
          payload: z
            .looseObject({
              deployment: DeploymentSchema.exactOptional(),
              deploymentId: z.string().exactOptional(),
              name: z.string(),
              plan: z.string().exactOptional(),
              project: z.string().exactOptional(),
              regions: z.array(z.string()).exactOptional(),
              scale: z
                .object({
                  bru1: z
                    .object({
                      maxInstances: z.int().exactOptional(),
                      minInstances: z.int().exactOptional(),
                    })
                    .nullable()
                    .exactOptional(),
                  iad1: z
                    .object({
                      maxInstances: z.int().exactOptional(),
                      minInstances: z.int().exactOptional(),
                    })
                    .nullable()
                    .exactOptional(),
                  sfo1: z
                    .object({
                      maxInstances: z.int().exactOptional(),
                      minInstances: z.int().exactOptional(),
                    })
                    .nullable()
                    .exactOptional(),
                })
                .exactOptional(),
              type: z.enum(['NPM', 'STATIC', 'DOCKER', 'LAMBDA']).exactOptional(),
              url: z.string().exactOptional(),
            })
            .refine((val) => ['string'].every((key) => key in val)),
          type: z.literal('deployment'),
        }),
      ),
    },
  },
  required: true,
}
export const DeploymentReadyEventRequestBody = {
  content: {
    'application/json': {
      schema: z.intersection(
        EventSchema,
        z.object({
          payload: z.object({
            deployment: DeploymentSchema,
            deploymentId: z.string(),
            name: z.string(),
            plan: z.string(),
            project: z.string(),
            regions: z.array(z.string()).exactOptional(),
            type: z.enum(['NPM', 'STATIC', 'DOCKER', 'LAMBDA']),
            url: z.string(),
          }),
          type: z.literal('deployment-ready'),
        }),
      ),
    },
  },
  required: true,
}
export const DomainDeleteEventRequestBody = {
  content: {
    'application/json': {
      schema: z.intersection(
        EventSchema,
        z.object({
          payload: z.object({ domainId: z.string().exactOptional(), name: z.string() }),
          type: z.literal('domain-delete'),
        }),
      ),
    },
  },
  required: true,
}
export const DomainEventRequestBody = {
  content: {
    'application/json': {
      schema: z.intersection(
        EventSchema,
        z.object({
          payload: z.object({
            domainId: z.string().exactOptional(),
            name: z.string(),
            zoneId: z.number().exactOptional(),
          }),
          type: z.literal('domain'),
        }),
      ),
    },
  },
  required: true,
}
export const DomainVerifyEventRequestBody = {
  content: {
    'application/json': {
      schema: z.intersection(
        EventSchema,
        z.object({
          payload: z.object({ domainId: z.string().exactOptional(), name: z.string() }),
          type: z.literal('domain-verify'),
        }),
      ),
    },
  },
  required: true,
}

export const getV1IntegrationsWebhooksHandler = defineHandler({
  query: z.object({ teamId: z.string().exactOptional() }),
  response: z
    .array(WebhookSchema)
    .meta({ description: 'An Array of webhooks for the given account' }),
})

export const postV1IntegrationsWebhooksHandler = defineHandler({
  query: z.object({ teamId: z.string().exactOptional() }),
  json: z.object({
    name: z.string().meta({ description: 'A name to assign to the webhook' }),
    url: z.string().meta({ description: 'The URL ZEIT will post to when events happen' }),
  }),
  response: WebhookSchema,
})

export const deleteV1IntegrationsWebhooksIdHandler = defineHandler({
  query: z.object({ teamId: z.string().exactOptional() }),
})

export const getV4DomainsHandler = defineHandler({
  query: z.object({ teamId: z.string().exactOptional() }),
  response: z
    .object({
      domains: z
        .array(
          z.object({
            boughtAt: z
              .int()
              .nullable()
              .meta({
                description:
                  'A timestamp to tell when the domain was purchase if it was purchased with ZEIT',
              }),
            cdnEnabled: z
              .boolean()
              .meta({ description: 'Wether the Cloudfare CDN is enabled for the domain or not' }),
            createdAt: z
              .int()
              .nullable()
              .meta({ description: 'A timestamp that shows when the domain was created' }),
            expiresAt: z
              .int()
              .nullable()
              .meta({ description: "The expiration date for the domain in case it's in ZEIT" }),
            id: z.string().meta({ description: 'The unique identifier of the domain.' }),
            intendedNameservers: z
              .array(z.string().meta({ description: 'An intended nameserver for the domain' }))
              .meta({
                description:
                  'The set of nameservers ZEIT requires the user to set to verify the domain with Nameservers',
              }),
            name: z.string().meta({ description: 'The domain name including the TLD' }),
            nameservers: z
              .array(z.string().meta({ description: 'A nameserver the domain has set' }))
              .meta({ description: 'The current nameservers we have detected for the domain' }),
            nsVerifiedAt: z
              .int()
              .nullable()
              .meta({
                description:
                  'The timestamp of the last time the domain was verified using Nameservers',
              }),
            orderedAt: z
              .int()
              .nullable()
              .meta({
                description:
                  'A timestamp indicating when the domain was ordered if it was purchased with ZEIT',
              })
              .exactOptional(),
            serviceType: z
              .enum(['zeit.world', 'external', 'na'])
              .meta({ description: 'Indicates the current DNS service the domain is using' }),
            transferredAt: z
              .int()
              .nullable()
              .meta({
                description:
                  'If the domain was transferred to ZEIT, it indicates the timestamp for when the transfer was started',
              })
              .exactOptional(),
            txtVerifiedAt: z
              .int()
              .nullable()
              .meta({
                description:
                  'The timestamp of the last time the domain was verified using a TXT record',
              }),
            verificationRecord: z
              .string()
              .meta({
                description:
                  'Indicates the verification record that should be used to verify the domain using a TXT record',
              }),
            verified: z
              .boolean()
              .meta({ description: 'Indicates if the domain ownership was already verified' }),
          }),
        )
        .meta({ description: 'An Array of domains for the given account' }),
    })
    .meta({
      examples: [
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
})

export const getV4DomainsNameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({ teamId: z.string().exactOptional() }),
  response: z
    .object({
      domain: z
        .object({
          aliases: z
            .array(z.object({ alias: z.string(), created: z.int(), id: z.string() }))
            .meta({ description: 'Collection of aliases where the domain is used.' }),
          boughtAt: z
            .int()
            .nullable()
            .meta({
              description:
                'A timestamp to tell when the domain was purchase if it was purchased with ZEIT',
            }),
          cdnEnabled: z
            .boolean()
            .meta({ description: 'Wether the Cloudfare CDN is enabled for the domain or not' }),
          certs: z
            .array(z.object({ cns: z.array(z.string()), created: z.int(), id: z.string() }))
            .meta({ description: 'Collection of certs for the domain' }),
          createdAt: z
            .int()
            .nullable()
            .meta({ description: 'A timestamp that shows when the domain was created' }),
          creator: z
            .object({
              customerId: z.string().exactOptional(),
              email: z.string(),
              id: z.string(),
              isDomainReseller: z.boolean().exactOptional(),
              username: z.string(),
            })
            .meta({ description: 'Information about who added the domain' }),
          expiresAt: z
            .int()
            .nullable()
            .meta({ description: "The expiration date for the domain in case it's in ZEIT" }),
          id: z.string().meta({ description: 'The unique identifier of the domain.' }),
          intendedNameservers: z
            .array(z.string().meta({ description: 'An intended nameserver for the domain' }))
            .meta({
              description:
                'The set of nameservers ZEIT requires the user to set to verify the domain with Nameservers',
            }),
          name: z.string().meta({ description: 'The domain name including the TLD' }),
          nameservers: z
            .array(z.string().meta({ description: 'A nameserver the domain has set' }))
            .meta({ description: 'The current nameservers we have detected for the domain' }),
          nsVerifiedAt: z
            .int()
            .nullable()
            .meta({
              description:
                'The timestamp of the last time the domain was verified using Nameservers',
            }),
          orderedAt: z
            .int()
            .nullable()
            .meta({
              description:
                'A timestamp indicating when the domain was ordered if it was purchased with ZEIT',
            })
            .exactOptional(),
          serviceType: z
            .enum(['zeit.world', 'external', 'na'])
            .meta({ description: 'Indicates the current DNS service the domain is using' }),
          suffix: z
            .boolean()
            .meta({
              description:
                'Tells if the domain is being used as a custom suffix for the user or team',
            }),
          transferredAt: z
            .int()
            .nullable()
            .meta({
              description:
                'If the domain was transferred to ZEIT, it indicates the timestamp for when the transfer was started',
            })
            .exactOptional(),
          txtVerifiedAt: z
            .int()
            .nullable()
            .meta({
              description:
                'The timestamp of the last time the domain was verified using a TXT record',
            }),
          verificationRecord: z
            .string()
            .meta({
              description:
                'Indicates the verification record that should be used to verify the domain using a TXT record',
            }),
          verified: z
            .boolean()
            .meta({ description: 'Indicates if the domain ownership was already verified' }),
        })
        .meta({ description: 'The domain information' }),
    })
    .meta({
      examples: [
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
})
