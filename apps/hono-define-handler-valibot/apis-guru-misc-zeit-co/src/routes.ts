import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const DeploymentSchema = v.object({
  id: v.pipe(v.string(), v.description('Unique identifier of the deployment')),
  meta: v.partial(
    v.object({
      BK_JOB_ID: v.string(),
      BUILD_NUMBER: v.string(),
      CIRCLE_BUILD_URL: v.string(),
      CIRCLE_COMPARE_URL: v.string(),
      COMMIT: v.string(),
      GITHUB_SHA: v.string(),
      TRAVIS_BUILD_WEB_URL: v.string(),
      'created-by': v.string(),
      created_by: v.string(),
      deploymentPrefix: v.string(),
      gitSha: v.string(),
      githubCommitAuthorLogin: v.string(),
      githubCommitAuthorName: v.string(),
      githubCommitMessage: v.string(),
      githubCommitOrg: v.string(),
      githubCommitRef: v.string(),
      githubCommitRepo: v.string(),
      githubCommitSha: v.string(),
      githubDeployment: v.string(),
      githubDeploymentAuthorizedBy: v.string(),
      githubOrg: v.string(),
      githubPrId: v.string(),
      githubRepo: v.string(),
      gitlabCommitAuthorAvatar: v.string(),
      gitlabCommitAuthorLogin: v.string(),
      gitlabCommitAuthorName: v.string(),
      gitlabCommitMessage: v.string(),
      gitlabCommitRef: v.string(),
      gitlabCommitSha: v.string(),
      gitlabDeployment: v.string(),
      gitlabProjectId: v.string(),
      gitlabProjectName: v.string(),
      gitlabProjectNamespace: v.string(),
      gitlabProjectPath: v.string(),
      gl: v.string(),
      targetDomain: v.string(),
      useOldPipeline: v.string(),
    }),
  ),
  name: v.string(),
  url: v.string(),
})

export type Deployment = v.InferOutput<typeof DeploymentSchema>

export const EventSchema = v.pipe(
  v.looseObject({
    created: v.pipe(v.number(), v.integer()),
    createdAt: v.optional(v.pipe(v.number(), v.integer())),
    id: v.string(),
    ownerId: v.string(),
    region: v.optional(v.string()),
    teamId: v.optional(v.string()),
    userId: v.string(),
  }),
  v.check((input) => ['type'].every((key) => key in input)),
)

export type Event = v.InferOutput<typeof EventSchema>

export const WebhookSchema = v.pipe(
  v.pipe(
    v.looseObject({
      configurationId: v.pipe(
        v.string(),
        v.description(
          'An id that corresponds to the configuration that generated the token that was used to create the webhook',
        ),
      ),
      createdAt: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Timestamp that tells when was the webhook created'),
      ),
      events: v.pipe(
        v.array(v.string()),
        v.description('An array with the event identifiers that the webhook can receive'),
      ),
      id: v.pipe(v.string(), v.description('Id of the webhook')),
      name: v.pipe(
        v.string(),
        v.description('A name for the webhook that serves as a canonical description'),
      ),
      ownerId: v.optional(
        v.pipe(v.string(), v.description('Id of the owner which can be a user or a team')),
      ),
      url: v.pipe(v.string(), v.description('The URL where the POST request will be sent')),
    }),
    v.check((input) => ['onwerId'].every((key) => key in input)),
  ),
  v.description('A webhook subscription with an URL where ZEIT will POST events.'),
)

export type Webhook = v.InferOutput<typeof WebhookSchema>

export const TeamIdParamsSchema = v.string()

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
      schema: v.intersect([
        EventSchema,
        v.object({
          payload: v.object({
            alias: v.string(),
            aliasId: v.optional(v.string()),
            deployment: v.optional(DeploymentSchema),
            deploymentId: v.optional(v.string()),
            deploymentUrl: v.optional(v.string()),
            oldDeploymentId: v.optional(v.string()),
            ruleCount: v.optional(v.pipe(v.number(), v.integer())),
          }),
          type: v.literal('alias'),
        }),
      ]),
    },
  },
  required: true,
}
export const DeploymentErrorEventRequestBody = {
  content: {
    'application/json': {
      schema: v.intersect([
        EventSchema,
        v.object({
          payload: v.object({
            deployment: DeploymentSchema,
            deploymentId: v.string(),
            name: v.string(),
            plan: v.string(),
            project: v.string(),
            regions: v.optional(v.array(v.string())),
            type: v.picklist(['NPM', 'STATIC', 'DOCKER', 'LAMBDA']),
            url: v.string(),
          }),
          type: v.literal('deployment-error'),
        }),
      ]),
    },
  },
  required: true,
}
export const DeploymentEventRequestBody = {
  content: {
    'application/json': {
      schema: v.intersect([
        EventSchema,
        v.object({
          payload: v.pipe(
            v.looseObject({
              deployment: v.optional(DeploymentSchema),
              deploymentId: v.optional(v.string()),
              name: v.string(),
              plan: v.optional(v.string()),
              project: v.optional(v.string()),
              regions: v.optional(v.array(v.string())),
              scale: v.optional(
                v.partial(
                  v.object({
                    bru1: v.nullable(
                      v.partial(
                        v.object({
                          maxInstances: v.pipe(v.number(), v.integer()),
                          minInstances: v.pipe(v.number(), v.integer()),
                        }),
                      ),
                    ),
                    iad1: v.nullable(
                      v.partial(
                        v.object({
                          maxInstances: v.pipe(v.number(), v.integer()),
                          minInstances: v.pipe(v.number(), v.integer()),
                        }),
                      ),
                    ),
                    sfo1: v.nullable(
                      v.partial(
                        v.object({
                          maxInstances: v.pipe(v.number(), v.integer()),
                          minInstances: v.pipe(v.number(), v.integer()),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
              type: v.optional(v.picklist(['NPM', 'STATIC', 'DOCKER', 'LAMBDA'])),
              url: v.optional(v.string()),
            }),
            v.check((input) => ['string'].every((key) => key in input)),
          ),
          type: v.literal('deployment'),
        }),
      ]),
    },
  },
  required: true,
}
export const DeploymentReadyEventRequestBody = {
  content: {
    'application/json': {
      schema: v.intersect([
        EventSchema,
        v.object({
          payload: v.object({
            deployment: DeploymentSchema,
            deploymentId: v.string(),
            name: v.string(),
            plan: v.string(),
            project: v.string(),
            regions: v.optional(v.array(v.string())),
            type: v.picklist(['NPM', 'STATIC', 'DOCKER', 'LAMBDA']),
            url: v.string(),
          }),
          type: v.literal('deployment-ready'),
        }),
      ]),
    },
  },
  required: true,
}
export const DomainDeleteEventRequestBody = {
  content: {
    'application/json': {
      schema: v.intersect([
        EventSchema,
        v.object({
          payload: v.object({ domainId: v.optional(v.string()), name: v.string() }),
          type: v.literal('domain-delete'),
        }),
      ]),
    },
  },
  required: true,
}
export const DomainEventRequestBody = {
  content: {
    'application/json': {
      schema: v.intersect([
        EventSchema,
        v.object({
          payload: v.object({
            domainId: v.optional(v.string()),
            name: v.string(),
            zoneId: v.optional(v.number()),
          }),
          type: v.literal('domain'),
        }),
      ]),
    },
  },
  required: true,
}
export const DomainVerifyEventRequestBody = {
  content: {
    'application/json': {
      schema: v.intersect([
        EventSchema,
        v.object({
          payload: v.object({ domainId: v.optional(v.string()), name: v.string() }),
          type: v.literal('domain-verify'),
        }),
      ]),
    },
  },
  required: true,
}

export const getV1IntegrationsWebhooksHandler = defineHandler({
  query: v.partial(v.object({ teamId: v.string() })),
  response: v.pipe(
    v.array(WebhookSchema),
    v.description('An Array of webhooks for the given account'),
  ),
})

export const postV1IntegrationsWebhooksHandler = defineHandler({
  query: v.partial(v.object({ teamId: v.string() })),
  json: v.object({
    name: v.pipe(v.string(), v.description('A name to assign to the webhook')),
    url: v.pipe(v.string(), v.description('The URL ZEIT will post to when events happen')),
  }),
  response: WebhookSchema,
})

export const deleteV1IntegrationsWebhooksIdHandler = defineHandler({
  query: v.partial(v.object({ teamId: v.string() })),
})

export const getV4DomainsHandler = defineHandler({
  query: v.partial(v.object({ teamId: v.string() })),
  response: v.pipe(
    v.object({
      domains: v.pipe(
        v.array(
          v.object({
            boughtAt: v.pipe(
              v.nullable(v.pipe(v.number(), v.integer())),
              v.description(
                'A timestamp to tell when the domain was purchase if it was purchased with ZEIT',
              ),
            ),
            cdnEnabled: v.pipe(
              v.boolean(),
              v.description('Wether the Cloudfare CDN is enabled for the domain or not'),
            ),
            createdAt: v.pipe(
              v.nullable(v.pipe(v.number(), v.integer())),
              v.description('A timestamp that shows when the domain was created'),
            ),
            expiresAt: v.pipe(
              v.nullable(v.pipe(v.number(), v.integer())),
              v.description("The expiration date for the domain in case it's in ZEIT"),
            ),
            id: v.pipe(v.string(), v.description('The unique identifier of the domain.')),
            intendedNameservers: v.pipe(
              v.array(v.pipe(v.string(), v.description('An intended nameserver for the domain'))),
              v.description(
                'The set of nameservers ZEIT requires the user to set to verify the domain with Nameservers',
              ),
            ),
            name: v.pipe(v.string(), v.description('The domain name including the TLD')),
            nameservers: v.pipe(
              v.array(v.pipe(v.string(), v.description('A nameserver the domain has set'))),
              v.description('The current nameservers we have detected for the domain'),
            ),
            nsVerifiedAt: v.pipe(
              v.nullable(v.pipe(v.number(), v.integer())),
              v.description(
                'The timestamp of the last time the domain was verified using Nameservers',
              ),
            ),
            orderedAt: v.optional(
              v.pipe(
                v.nullable(v.pipe(v.number(), v.integer())),
                v.description(
                  'A timestamp indicating when the domain was ordered if it was purchased with ZEIT',
                ),
              ),
            ),
            serviceType: v.pipe(
              v.picklist(['zeit.world', 'external', 'na']),
              v.description('Indicates the current DNS service the domain is using'),
            ),
            transferredAt: v.optional(
              v.pipe(
                v.nullable(v.pipe(v.number(), v.integer())),
                v.description(
                  'If the domain was transferred to ZEIT, it indicates the timestamp for when the transfer was started',
                ),
              ),
            ),
            txtVerifiedAt: v.pipe(
              v.nullable(v.pipe(v.number(), v.integer())),
              v.description(
                'The timestamp of the last time the domain was verified using a TXT record',
              ),
            ),
            verificationRecord: v.pipe(
              v.string(),
              v.description(
                'Indicates the verification record that should be used to verify the domain using a TXT record',
              ),
            ),
            verified: v.pipe(
              v.boolean(),
              v.description('Indicates if the domain ownership was already verified'),
            ),
          }),
        ),
        v.description('An Array of domains for the given account'),
      ),
    }),
    v.metadata({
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
  ),
})

export const getV4DomainsNameHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(v.object({ teamId: v.string() })),
  response: v.pipe(
    v.object({
      domain: v.pipe(
        v.object({
          aliases: v.pipe(
            v.array(
              v.object({
                alias: v.string(),
                created: v.pipe(v.number(), v.integer()),
                id: v.string(),
              }),
            ),
            v.description('Collection of aliases where the domain is used.'),
          ),
          boughtAt: v.pipe(
            v.nullable(v.pipe(v.number(), v.integer())),
            v.description(
              'A timestamp to tell when the domain was purchase if it was purchased with ZEIT',
            ),
          ),
          cdnEnabled: v.pipe(
            v.boolean(),
            v.description('Wether the Cloudfare CDN is enabled for the domain or not'),
          ),
          certs: v.pipe(
            v.array(
              v.object({
                cns: v.array(v.string()),
                created: v.pipe(v.number(), v.integer()),
                id: v.string(),
              }),
            ),
            v.description('Collection of certs for the domain'),
          ),
          createdAt: v.pipe(
            v.nullable(v.pipe(v.number(), v.integer())),
            v.description('A timestamp that shows when the domain was created'),
          ),
          creator: v.pipe(
            v.object({
              customerId: v.optional(v.string()),
              email: v.string(),
              id: v.string(),
              isDomainReseller: v.optional(v.boolean()),
              username: v.string(),
            }),
            v.description('Information about who added the domain'),
          ),
          expiresAt: v.pipe(
            v.nullable(v.pipe(v.number(), v.integer())),
            v.description("The expiration date for the domain in case it's in ZEIT"),
          ),
          id: v.pipe(v.string(), v.description('The unique identifier of the domain.')),
          intendedNameservers: v.pipe(
            v.array(v.pipe(v.string(), v.description('An intended nameserver for the domain'))),
            v.description(
              'The set of nameservers ZEIT requires the user to set to verify the domain with Nameservers',
            ),
          ),
          name: v.pipe(v.string(), v.description('The domain name including the TLD')),
          nameservers: v.pipe(
            v.array(v.pipe(v.string(), v.description('A nameserver the domain has set'))),
            v.description('The current nameservers we have detected for the domain'),
          ),
          nsVerifiedAt: v.pipe(
            v.nullable(v.pipe(v.number(), v.integer())),
            v.description(
              'The timestamp of the last time the domain was verified using Nameservers',
            ),
          ),
          orderedAt: v.optional(
            v.pipe(
              v.nullable(v.pipe(v.number(), v.integer())),
              v.description(
                'A timestamp indicating when the domain was ordered if it was purchased with ZEIT',
              ),
            ),
          ),
          serviceType: v.pipe(
            v.picklist(['zeit.world', 'external', 'na']),
            v.description('Indicates the current DNS service the domain is using'),
          ),
          suffix: v.pipe(
            v.boolean(),
            v.description(
              'Tells if the domain is being used as a custom suffix for the user or team',
            ),
          ),
          transferredAt: v.optional(
            v.pipe(
              v.nullable(v.pipe(v.number(), v.integer())),
              v.description(
                'If the domain was transferred to ZEIT, it indicates the timestamp for when the transfer was started',
              ),
            ),
          ),
          txtVerifiedAt: v.pipe(
            v.nullable(v.pipe(v.number(), v.integer())),
            v.description(
              'The timestamp of the last time the domain was verified using a TXT record',
            ),
          ),
          verificationRecord: v.pipe(
            v.string(),
            v.description(
              'Indicates the verification record that should be used to verify the domain using a TXT record',
            ),
          ),
          verified: v.pipe(
            v.boolean(),
            v.description('Indicates if the domain ownership was already verified'),
          ),
        }),
        v.description('The domain information'),
      ),
    }),
    v.metadata({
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
  ),
})
