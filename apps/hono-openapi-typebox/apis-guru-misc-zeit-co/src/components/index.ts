import { resolver, validator } from 'hono-openapi'
import { Type, type Static, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const DeploymentSchema = Type.Object(
  {
    id: Type.String({ description: 'Unique identifier of the deployment' }),
    meta: Type.Object({
      BK_JOB_ID: Type.Optional(Type.String()),
      BUILD_NUMBER: Type.Optional(Type.String()),
      CIRCLE_BUILD_URL: Type.Optional(Type.String()),
      CIRCLE_COMPARE_URL: Type.Optional(Type.String()),
      COMMIT: Type.Optional(Type.String()),
      GITHUB_SHA: Type.Optional(Type.String()),
      TRAVIS_BUILD_WEB_URL: Type.Optional(Type.String()),
      'created-by': Type.Optional(Type.String()),
      created_by: Type.Optional(Type.String()),
      deploymentPrefix: Type.Optional(Type.String()),
      gitSha: Type.Optional(Type.String()),
      githubCommitAuthorLogin: Type.Optional(Type.String()),
      githubCommitAuthorName: Type.Optional(Type.String()),
      githubCommitMessage: Type.Optional(Type.String()),
      githubCommitOrg: Type.Optional(Type.String()),
      githubCommitRef: Type.Optional(Type.String()),
      githubCommitRepo: Type.Optional(Type.String()),
      githubCommitSha: Type.Optional(Type.String()),
      githubDeployment: Type.Optional(Type.String()),
      githubDeploymentAuthorizedBy: Type.Optional(Type.String()),
      githubOrg: Type.Optional(Type.String()),
      githubPrId: Type.Optional(Type.String()),
      githubRepo: Type.Optional(Type.String()),
      gitlabCommitAuthorAvatar: Type.Optional(Type.String()),
      gitlabCommitAuthorLogin: Type.Optional(Type.String()),
      gitlabCommitAuthorName: Type.Optional(Type.String()),
      gitlabCommitMessage: Type.Optional(Type.String()),
      gitlabCommitRef: Type.Optional(Type.String()),
      gitlabCommitSha: Type.Optional(Type.String()),
      gitlabDeployment: Type.Optional(Type.String()),
      gitlabProjectId: Type.Optional(Type.String()),
      gitlabProjectName: Type.Optional(Type.String()),
      gitlabProjectNamespace: Type.Optional(Type.String()),
      gitlabProjectPath: Type.Optional(Type.String()),
      gl: Type.Optional(Type.String()),
      targetDomain: Type.Optional(Type.String()),
      useOldPipeline: Type.Optional(Type.String()),
    }),
    name: Type.String(),
    url: Type.String(),
  },
  { ref: 'deployment' },
)

export type Deployment = Static<typeof DeploymentSchema>

export const EventSchema = Type.Object(
  {
    created: Type.Integer(),
    createdAt: Type.Optional(Type.Integer()),
    id: Type.String(),
    ownerId: Type.String(),
    region: Type.Optional(Type.String()),
    teamId: Type.Optional(Type.String()),
    userId: Type.String(),
    type: Type.Unknown(),
  },
  { ref: 'event' },
)

export type Event = Static<typeof EventSchema>

export const WebhookSchema = Type.Object(
  {
    configurationId: Type.String({
      description:
        'An id that corresponds to the configuration that generated the token that was used to create the webhook',
    }),
    createdAt: Type.Integer({ description: 'Timestamp that tells when was the webhook created' }),
    events: Type.Array(Type.String(), {
      description: 'An array with the event identifiers that the webhook can receive',
    }),
    id: Type.String({ description: 'Id of the webhook' }),
    name: Type.String({
      description: 'A name for the webhook that serves as a canonical description',
    }),
    ownerId: Type.Optional(
      Type.String({ description: 'Id of the owner which can be a user or a team' }),
    ),
    url: Type.String({ description: 'The URL where the POST request will be sent' }),
    onwerId: Type.Unknown(),
  },
  {
    ref: 'webhook',
    description: 'A webhook subscription with an URL where ZEIT will POST events.',
  },
)

export type Webhook = Static<typeof WebhookSchema>

export const TeamIdParamsSchema = resolver(toStandardSchemaV1(Type.String()))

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
        toStandardSchemaV1(
          Type.Intersect([
            EventSchema,
            Type.Object({
              payload: Type.Object({
                alias: Type.String(),
                aliasId: Type.Optional(Type.String()),
                deployment: Type.Optional(DeploymentSchema),
                deploymentId: Type.Optional(Type.String()),
                deploymentUrl: Type.Optional(Type.String()),
                oldDeploymentId: Type.Optional(Type.String()),
                ruleCount: Type.Optional(Type.Integer()),
              }),
              type: Type.Literal('alias'),
            }),
          ]),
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
        toStandardSchemaV1(
          Type.Intersect([
            EventSchema,
            Type.Object({
              payload: Type.Object({
                deployment: DeploymentSchema,
                deploymentId: Type.String(),
                name: Type.String(),
                plan: Type.String(),
                project: Type.String(),
                regions: Type.Optional(Type.Array(Type.String())),
                type: Type.Union([
                  Type.Literal('NPM'),
                  Type.Literal('STATIC'),
                  Type.Literal('DOCKER'),
                  Type.Literal('LAMBDA'),
                ]),
                url: Type.String(),
              }),
              type: Type.Literal('deployment-error'),
            }),
          ]),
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
        toStandardSchemaV1(
          Type.Intersect([
            EventSchema,
            Type.Object({
              payload: Type.Object({
                deployment: Type.Optional(DeploymentSchema),
                deploymentId: Type.Optional(Type.String()),
                name: Type.String(),
                plan: Type.Optional(Type.String()),
                project: Type.Optional(Type.String()),
                regions: Type.Optional(Type.Array(Type.String())),
                scale: Type.Optional(
                  Type.Object({
                    bru1: Type.Optional(
                      Type.Union([
                        Type.Object({
                          maxInstances: Type.Optional(Type.Integer()),
                          minInstances: Type.Optional(Type.Integer()),
                        }),
                        Type.Null(),
                      ]),
                    ),
                    iad1: Type.Optional(
                      Type.Union([
                        Type.Object({
                          maxInstances: Type.Optional(Type.Integer()),
                          minInstances: Type.Optional(Type.Integer()),
                        }),
                        Type.Null(),
                      ]),
                    ),
                    sfo1: Type.Optional(
                      Type.Union([
                        Type.Object({
                          maxInstances: Type.Optional(Type.Integer()),
                          minInstances: Type.Optional(Type.Integer()),
                        }),
                        Type.Null(),
                      ]),
                    ),
                  }),
                ),
                type: Type.Optional(
                  Type.Union([
                    Type.Literal('NPM'),
                    Type.Literal('STATIC'),
                    Type.Literal('DOCKER'),
                    Type.Literal('LAMBDA'),
                  ]),
                ),
                url: Type.Optional(Type.String()),
                string: Type.Unknown(),
              }),
              type: Type.Literal('deployment'),
            }),
          ]),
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
        toStandardSchemaV1(
          Type.Intersect([
            EventSchema,
            Type.Object({
              payload: Type.Object({
                deployment: DeploymentSchema,
                deploymentId: Type.String(),
                name: Type.String(),
                plan: Type.String(),
                project: Type.String(),
                regions: Type.Optional(Type.Array(Type.String())),
                type: Type.Union([
                  Type.Literal('NPM'),
                  Type.Literal('STATIC'),
                  Type.Literal('DOCKER'),
                  Type.Literal('LAMBDA'),
                ]),
                url: Type.String(),
              }),
              type: Type.Literal('deployment-ready'),
            }),
          ]),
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
        toStandardSchemaV1(
          Type.Intersect([
            EventSchema,
            Type.Object({
              payload: Type.Object({ domainId: Type.Optional(Type.String()), name: Type.String() }),
              type: Type.Literal('domain-delete'),
            }),
          ]),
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
        toStandardSchemaV1(
          Type.Intersect([
            EventSchema,
            Type.Object({
              payload: Type.Object({
                domainId: Type.Optional(Type.String()),
                name: Type.String(),
                zoneId: Type.Optional(Type.Number()),
              }),
              type: Type.Literal('domain'),
            }),
          ]),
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
        toStandardSchemaV1(
          Type.Intersect([
            EventSchema,
            Type.Object({
              payload: Type.Object({ domainId: Type.Optional(Type.String()), name: Type.String() }),
              type: Type.Literal('domain-verify'),
            }),
          ]),
        ),
      ),
    },
  },
  required: true,
}
