import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const DeploymentSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'deployment' }),
)

export type Deployment = v.InferOutput<typeof DeploymentSchema>

export const EventSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'event' }),
)

export type Event = v.InferOutput<typeof EventSchema>

export const WebhookSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'webhook' }),
)

export type Webhook = v.InferOutput<typeof WebhookSchema>

export const TeamIdParamsSchema = resolver(v.string())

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
        v.intersect([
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
      ),
    },
  },
  required: true,
}
export const DeploymentErrorEventRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        v.intersect([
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
      ),
    },
  },
  required: true,
}
export const DeploymentEventRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        v.intersect([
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
      ),
    },
  },
  required: true,
}
export const DeploymentReadyEventRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        v.intersect([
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
      ),
    },
  },
  required: true,
}
export const DomainDeleteEventRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        v.intersect([
          EventSchema,
          v.object({
            payload: v.object({ domainId: v.optional(v.string()), name: v.string() }),
            type: v.literal('domain-delete'),
          }),
        ]),
      ),
    },
  },
  required: true,
}
export const DomainEventRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        v.intersect([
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
      ),
    },
  },
  required: true,
}
export const DomainVerifyEventRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        v.intersect([
          EventSchema,
          v.object({
            payload: v.object({ domainId: v.optional(v.string()), name: v.string() }),
            type: v.literal('domain-verify'),
          }),
        ]),
      ),
    },
  },
  required: true,
}
