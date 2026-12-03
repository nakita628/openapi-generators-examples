import { resolver } from 'hono-openapi'
import * as z from 'zod'

export const DeploymentSchema = z
  .object({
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
  .meta({ ref: 'deployment' })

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
  .meta({ ref: 'event' })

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
  .meta({ ref: 'webhook' })

export type Webhook = z.infer<typeof WebhookSchema>

export const TeamIdParamsSchema = resolver(z.string())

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
        z.intersection(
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
      ),
    },
  },
  required: true,
}
export const DeploymentErrorEventRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        z.intersection(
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
      ),
    },
  },
  required: true,
}
export const DeploymentEventRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        z.intersection(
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
      ),
    },
  },
  required: true,
}
export const DeploymentReadyEventRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        z.intersection(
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
      ),
    },
  },
  required: true,
}
export const DomainDeleteEventRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        z.intersection(
          EventSchema,
          z.object({
            payload: z.object({ domainId: z.string().exactOptional(), name: z.string() }),
            type: z.literal('domain-delete'),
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
        z.intersection(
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
      ),
    },
  },
  required: true,
}
export const DomainVerifyEventRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        z.intersection(
          EventSchema,
          z.object({
            payload: z.object({ domainId: z.string().exactOptional(), name: z.string() }),
            type: z.literal('domain-verify'),
          }),
        ),
      ),
    },
  },
  required: true,
}
