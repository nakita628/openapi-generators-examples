import { resolver } from 'hono-openapi'
import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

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
}).configure({ ref: 'deployment' })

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
}).configure({ ref: 'event' })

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
})
  .describe('A webhook subscription with an URL where ZEIT will POST events.')
  .configure({ ref: 'webhook' })

export type Webhook = typeof WebhookSchema.infer

export const TeamIdParamsSchema = resolver(type('string'))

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
        type(EventSchema).and(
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
      ),
    },
  },
  required: true,
}
export const DeploymentErrorEventRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        type(EventSchema).and(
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
      ),
    },
  },
  required: true,
}
export const DeploymentEventRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        type(EventSchema).and(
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
      ),
    },
  },
  required: true,
}
export const DeploymentReadyEventRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        type(EventSchema).and(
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
      ),
    },
  },
  required: true,
}
export const DomainDeleteEventRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        type(EventSchema).and(
          type({
            payload: type({ 'domainId?': 'string', name: 'string' }),
            type: "'domain-delete'",
          }),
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
        type(EventSchema).and(
          type({
            payload: type({ 'domainId?': 'string', name: 'string', 'zoneId?': 'number' }),
            type: "'domain'",
          }),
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
        type(EventSchema).and(
          type({
            payload: type({ 'domainId?': 'string', name: 'string' }),
            type: "'domain-verify'",
          }),
        ),
      ),
    },
  },
  required: true,
}
