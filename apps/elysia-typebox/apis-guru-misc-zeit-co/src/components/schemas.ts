import { t } from 'elysia'

export const DeploymentSchema = t.Object({
  id: t.String({ description: 'Unique identifier of the deployment' }),
  meta: t.Object({
    BK_JOB_ID: t.Optional(t.String()),
    BUILD_NUMBER: t.Optional(t.String()),
    CIRCLE_BUILD_URL: t.Optional(t.String()),
    CIRCLE_COMPARE_URL: t.Optional(t.String()),
    COMMIT: t.Optional(t.String()),
    GITHUB_SHA: t.Optional(t.String()),
    TRAVIS_BUILD_WEB_URL: t.Optional(t.String()),
    'created-by': t.Optional(t.String()),
    created_by: t.Optional(t.String()),
    deploymentPrefix: t.Optional(t.String()),
    gitSha: t.Optional(t.String()),
    githubCommitAuthorLogin: t.Optional(t.String()),
    githubCommitAuthorName: t.Optional(t.String()),
    githubCommitMessage: t.Optional(t.String()),
    githubCommitOrg: t.Optional(t.String()),
    githubCommitRef: t.Optional(t.String()),
    githubCommitRepo: t.Optional(t.String()),
    githubCommitSha: t.Optional(t.String()),
    githubDeployment: t.Optional(t.String()),
    githubDeploymentAuthorizedBy: t.Optional(t.String()),
    githubOrg: t.Optional(t.String()),
    githubPrId: t.Optional(t.String()),
    githubRepo: t.Optional(t.String()),
    gitlabCommitAuthorAvatar: t.Optional(t.String()),
    gitlabCommitAuthorLogin: t.Optional(t.String()),
    gitlabCommitAuthorName: t.Optional(t.String()),
    gitlabCommitMessage: t.Optional(t.String()),
    gitlabCommitRef: t.Optional(t.String()),
    gitlabCommitSha: t.Optional(t.String()),
    gitlabDeployment: t.Optional(t.String()),
    gitlabProjectId: t.Optional(t.String()),
    gitlabProjectName: t.Optional(t.String()),
    gitlabProjectNamespace: t.Optional(t.String()),
    gitlabProjectPath: t.Optional(t.String()),
    gl: t.Optional(t.String()),
    targetDomain: t.Optional(t.String()),
    useOldPipeline: t.Optional(t.String()),
  }),
  name: t.String(),
  url: t.String(),
})

export const EventSchema = t.Object({
  created: t.Integer({ maximum: 9007199254740991 }),
  createdAt: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  id: t.String(),
  ownerId: t.String(),
  region: t.Optional(t.String()),
  teamId: t.Optional(t.String()),
  userId: t.String(),
})

export const WebhookSchema = t.Object(
  {
    configurationId: t.String({
      description:
        'An id that corresponds to the configuration that generated the token that was used to create the webhook',
    }),
    createdAt: t.Integer({
      maximum: 9007199254740991,
      description: 'Timestamp that tells when was the webhook created',
    }),
    events: t.Array(t.String(), {
      description: 'An array with the event identifiers that the webhook can receive',
    }),
    id: t.String({ description: 'Id of the webhook' }),
    name: t.String({
      description: 'A name for the webhook that serves as a canonical description',
    }),
    ownerId: t.Optional(t.String({ description: 'Id of the owner which can be a user or a team' })),
    url: t.String({ description: 'The URL where the POST request will be sent' }),
  },
  { description: 'A webhook subscription with an URL where ZEIT will POST events.' },
)
