import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const DeploymentSchema = type({
  id: type('string').describe('Unique identifier of the deployment'),
  meta: type({
    'BK_JOB_ID?': 'string',
    'BUILD_NUMBER?': 'string',
    'CIRCLE_BUILD_URL?': 'string',
    'CIRCLE_COMPARE_URL?': 'string',
    'COMMIT?': 'string',
    'GITHUB_SHA?': 'string',
    'TRAVIS_BUILD_WEB_URL?': 'string',
    'created-by?': 'string',
    'created_by?': 'string',
    'deploymentPrefix?': 'string',
    'gitSha?': 'string',
    'githubCommitAuthorLogin?': 'string',
    'githubCommitAuthorName?': 'string',
    'githubCommitMessage?': 'string',
    'githubCommitOrg?': 'string',
    'githubCommitRef?': 'string',
    'githubCommitRepo?': 'string',
    'githubCommitSha?': 'string',
    'githubDeployment?': 'string',
    'githubDeploymentAuthorizedBy?': 'string',
    'githubOrg?': 'string',
    'githubPrId?': 'string',
    'githubRepo?': 'string',
    'gitlabCommitAuthorAvatar?': 'string',
    'gitlabCommitAuthorLogin?': 'string',
    'gitlabCommitAuthorName?': 'string',
    'gitlabCommitMessage?': 'string',
    'gitlabCommitRef?': 'string',
    'gitlabCommitSha?': 'string',
    'gitlabDeployment?': 'string',
    'gitlabProjectId?': 'string',
    'gitlabProjectName?': 'string',
    'gitlabProjectNamespace?': 'string',
    'gitlabProjectPath?': 'string',
    'gl?': 'string',
    'targetDomain?': 'string',
    'useOldPipeline?': 'string',
  }),
  name: 'string',
  url: 'string',
})

export type Deployment = typeof DeploymentSchema.infer

export const EventSchema = type({
  created: 'number.integer',
  'createdAt?': 'number.integer',
  id: 'string',
  ownerId: 'string',
  'region?': 'string',
  'teamId?': 'string',
  userId: 'string',
  type: 'unknown',
})

export type Event = typeof EventSchema.infer

export const WebhookSchema = type({
  configurationId: type('string').describe(
    'An id that corresponds to the configuration that generated the token that was used to create the webhook',
  ),
  createdAt: type('number.integer').describe('Timestamp that tells when was the webhook created'),
  events: type('string[]').describe(
    'An array with the event identifiers that the webhook can receive',
  ),
  id: type('string').describe('Id of the webhook'),
  name: type('string').describe('A name for the webhook that serves as a canonical description'),
  'ownerId?': type('string').describe('Id of the owner which can be a user or a team'),
  url: type('string').describe('The URL where the POST request will be sent'),
  onwerId: 'unknown',
}).describe('A webhook subscription with an URL where ZEIT will POST events.')

export type Webhook = typeof WebhookSchema.infer

export const TeamIdParamsSchema = type('string')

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
      schema: type(EventSchema).and(
        type({
          payload: type({
            alias: 'string',
            'aliasId?': 'string',
            'deployment?': DeploymentSchema,
            'deploymentId?': 'string',
            'deploymentUrl?': 'string',
            'oldDeploymentId?': 'string',
            'ruleCount?': 'number.integer',
          }),
          type: "'alias'",
        }),
      ),
    },
  },
  required: true,
}
export const DeploymentErrorEventRequestBody = {
  content: {
    'application/json': {
      schema: type(EventSchema).and(
        type({
          payload: type({
            deployment: DeploymentSchema,
            deploymentId: 'string',
            name: 'string',
            plan: 'string',
            project: 'string',
            'regions?': 'string[]',
            type: "'NPM' | 'STATIC' | 'DOCKER' | 'LAMBDA'",
            url: 'string',
          }),
          type: "'deployment-error'",
        }),
      ),
    },
  },
  required: true,
}
export const DeploymentEventRequestBody = {
  content: {
    'application/json': {
      schema: type(EventSchema).and(
        type({
          payload: type({
            'deployment?': DeploymentSchema,
            'deploymentId?': 'string',
            name: 'string',
            'plan?': 'string',
            'project?': 'string',
            'regions?': 'string[]',
            'scale?': type({
              'bru1?': type(
                type({ 'maxInstances?': 'number.integer', 'minInstances?': 'number.integer' }),
              ).or('null'),
              'iad1?': type(
                type({ 'maxInstances?': 'number.integer', 'minInstances?': 'number.integer' }),
              ).or('null'),
              'sfo1?': type(
                type({ 'maxInstances?': 'number.integer', 'minInstances?': 'number.integer' }),
              ).or('null'),
            }),
            'type?': "'NPM' | 'STATIC' | 'DOCKER' | 'LAMBDA'",
            'url?': 'string',
            string: 'unknown',
          }),
          type: "'deployment'",
        }),
      ),
    },
  },
  required: true,
}
export const DeploymentReadyEventRequestBody = {
  content: {
    'application/json': {
      schema: type(EventSchema).and(
        type({
          payload: type({
            deployment: DeploymentSchema,
            deploymentId: 'string',
            name: 'string',
            plan: 'string',
            project: 'string',
            'regions?': 'string[]',
            type: "'NPM' | 'STATIC' | 'DOCKER' | 'LAMBDA'",
            url: 'string',
          }),
          type: "'deployment-ready'",
        }),
      ),
    },
  },
  required: true,
}
export const DomainDeleteEventRequestBody = {
  content: {
    'application/json': {
      schema: type(EventSchema).and(
        type({ payload: type({ 'domainId?': 'string', name: 'string' }), type: "'domain-delete'" }),
      ),
    },
  },
  required: true,
}
export const DomainEventRequestBody = {
  content: {
    'application/json': {
      schema: type(EventSchema).and(
        type({
          payload: type({ 'domainId?': 'string', name: 'string', 'zoneId?': 'number' }),
          type: "'domain'",
        }),
      ),
    },
  },
  required: true,
}
export const DomainVerifyEventRequestBody = {
  content: {
    'application/json': {
      schema: type(EventSchema).and(
        type({ payload: type({ 'domainId?': 'string', name: 'string' }), type: "'domain-verify'" }),
      ),
    },
  },
  required: true,
}

export const getV1IntegrationsWebhooksHandler = defineHandler({
  query: { '~standard': type({ 'teamId?': 'string' })['~standard'] },
  response: {
    '~standard': type(WebhookSchema).array().describe('An Array of webhooks for the given account')[
      '~standard'
    ],
  },
})

export const postV1IntegrationsWebhooksHandler = defineHandler({
  query: { '~standard': type({ 'teamId?': 'string' })['~standard'] },
  json: {
    '~standard': type({
      name: type('string').describe('A name to assign to the webhook'),
      url: type('string').describe('The URL ZEIT will post to when events happen'),
    })['~standard'],
  },
  response: { '~standard': WebhookSchema['~standard'] },
})

export const deleteV1IntegrationsWebhooksIdHandler = defineHandler({
  query: { '~standard': type({ 'teamId?': 'string' })['~standard'] },
})

export const getV4DomainsHandler = defineHandler({
  query: { '~standard': type({ 'teamId?': 'string' })['~standard'] },
  response: {
    '~standard': type({
      domains: type(
        type({
          boughtAt: type('number.integer | null').describe(
            'A timestamp to tell when the domain was purchase if it was purchased with ZEIT',
          ),
          cdnEnabled: type('boolean').describe(
            'Wether the Cloudfare CDN is enabled for the domain or not',
          ),
          createdAt: type('number.integer | null').describe(
            'A timestamp that shows when the domain was created',
          ),
          expiresAt: type('number.integer | null').describe(
            "The expiration date for the domain in case it's in ZEIT",
          ),
          id: type('string').describe('The unique identifier of the domain.'),
          intendedNameservers: type(
            type('string').describe('An intended nameserver for the domain'),
          )
            .array()
            .describe(
              'The set of nameservers ZEIT requires the user to set to verify the domain with Nameservers',
            ),
          name: type('string').describe('The domain name including the TLD'),
          nameservers: type(type('string').describe('A nameserver the domain has set'))
            .array()
            .describe('The current nameservers we have detected for the domain'),
          nsVerifiedAt: type('number.integer | null').describe(
            'The timestamp of the last time the domain was verified using Nameservers',
          ),
          'orderedAt?': type('number.integer | null').describe(
            'A timestamp indicating when the domain was ordered if it was purchased with ZEIT',
          ),
          serviceType: type("'zeit.world' | 'external' | 'na'").describe(
            'Indicates the current DNS service the domain is using',
          ),
          'transferredAt?': type('number.integer | null').describe(
            'If the domain was transferred to ZEIT, it indicates the timestamp for when the transfer was started',
          ),
          txtVerifiedAt: type('number.integer | null').describe(
            'The timestamp of the last time the domain was verified using a TXT record',
          ),
          verificationRecord: type('string').describe(
            'Indicates the verification record that should be used to verify the domain using a TXT record',
          ),
          verified: type('boolean').describe(
            'Indicates if the domain ownership was already verified',
          ),
        }),
      )
        .array()
        .describe('An Array of domains for the given account'),
    })['~standard'],
  },
})

export const getV4DomainsNameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: { '~standard': type({ 'teamId?': 'string' })['~standard'] },
  response: {
    '~standard': type({
      domain: type({
        aliases: type(type({ alias: 'string', created: 'number.integer', id: 'string' }))
          .array()
          .describe('Collection of aliases where the domain is used.'),
        boughtAt: type('number.integer | null').describe(
          'A timestamp to tell when the domain was purchase if it was purchased with ZEIT',
        ),
        cdnEnabled: type('boolean').describe(
          'Wether the Cloudfare CDN is enabled for the domain or not',
        ),
        certs: type(type({ cns: 'string[]', created: 'number.integer', id: 'string' }))
          .array()
          .describe('Collection of certs for the domain'),
        createdAt: type('number.integer | null').describe(
          'A timestamp that shows when the domain was created',
        ),
        creator: type({
          'customerId?': 'string',
          email: 'string',
          id: 'string',
          'isDomainReseller?': 'boolean',
          username: 'string',
        }).describe('Information about who added the domain'),
        expiresAt: type('number.integer | null').describe(
          "The expiration date for the domain in case it's in ZEIT",
        ),
        id: type('string').describe('The unique identifier of the domain.'),
        intendedNameservers: type(type('string').describe('An intended nameserver for the domain'))
          .array()
          .describe(
            'The set of nameservers ZEIT requires the user to set to verify the domain with Nameservers',
          ),
        name: type('string').describe('The domain name including the TLD'),
        nameservers: type(type('string').describe('A nameserver the domain has set'))
          .array()
          .describe('The current nameservers we have detected for the domain'),
        nsVerifiedAt: type('number.integer | null').describe(
          'The timestamp of the last time the domain was verified using Nameservers',
        ),
        'orderedAt?': type('number.integer | null').describe(
          'A timestamp indicating when the domain was ordered if it was purchased with ZEIT',
        ),
        serviceType: type("'zeit.world' | 'external' | 'na'").describe(
          'Indicates the current DNS service the domain is using',
        ),
        suffix: type('boolean').describe(
          'Tells if the domain is being used as a custom suffix for the user or team',
        ),
        'transferredAt?': type('number.integer | null').describe(
          'If the domain was transferred to ZEIT, it indicates the timestamp for when the transfer was started',
        ),
        txtVerifiedAt: type('number.integer | null').describe(
          'The timestamp of the last time the domain was verified using a TXT record',
        ),
        verificationRecord: type('string').describe(
          'Indicates the verification record that should be used to verify the domain using a TXT record',
        ),
        verified: type('boolean').describe(
          'Indicates if the domain ownership was already verified',
        ),
      }).describe('The domain information'),
    })['~standard'],
  },
})
