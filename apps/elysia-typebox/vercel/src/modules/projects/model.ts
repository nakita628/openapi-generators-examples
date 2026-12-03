import { t, type UnwrapSchema } from 'elysia'

export const ProjectsModel = {
  createProjectTransferRequestParams: t.Object({
    idOrName: t.String({ description: 'The ID or name of the project to transfer.' }),
  }),
  createProjectTransferRequestQuery: t.Object({
    teamId: t.Optional(t.String({ example: 'team_1a2b3c4d5e6f7g8h9i0j1k2l' })),
    slug: t.Optional(t.String({ example: 'my-team-url-slug' })),
  }),
  createProjectTransferRequestBody: t.Object({
    callbackUrl: t.Optional(
      t.String({ description: 'The URL to send a webhook to when the transfer is accepted.' }),
    ),
    callbackSecret: t.Optional(
      t.String({ description: 'The secret to use to sign the webhook payload with HMAC-SHA256.' }),
    ),
  }),
  createProjectTransferRequestResponse200: t.Object({
    code: t.String({
      example: 'f99cc49a-602e-4786-a748-762dfb205880',
      description: 'Code that can be used to accept the project transfer request.',
    }),
  }),
  acceptProjectTransferRequestParams: t.Object({
    code: t.String({ description: 'The code of the project transfer request.' }),
  }),
  acceptProjectTransferRequestQuery: t.Object({
    teamId: t.Optional(t.String({ example: 'team_1a2b3c4d5e6f7g8h9i0j1k2l' })),
    slug: t.Optional(t.String({ example: 'my-team-url-slug' })),
  }),
  acceptProjectTransferRequestBody: t.Object(
    {
      newProjectName: t.Optional(
        t.String({
          maxLength: 100,
          example: 'a-project-name',
          description: 'The desired name for the project',
        }),
      ),
      paidFeatures: t.Optional(
        t.Object(
          {
            concurrentBuilds: t.Optional(
              t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()]),
            ),
            passwordProtection: t.Optional(t.Union([t.Boolean(), t.Null()])),
            previewDeploymentSuffix: t.Optional(t.Union([t.Boolean(), t.Null()])),
          },
          { additionalProperties: false },
        ),
      ),
      acceptedPolicies: t.Optional(
        t.Record(
          t.String(),
          t.Object({ eula: t.Date(), privacy: t.Date() }, { additionalProperties: t.Date() }),
        ),
      ),
    },
    { additionalProperties: false },
  ),
  acceptProjectTransferRequestResponse202: t.Object({
    partnerCalls: t.Array(
      t.Object({
        installationId: t.String(),
        resourceIds: t.Array(t.String()),
        result: t.Object({
          code: t.Optional(t.String()),
          error: t.Optional(t.Object({})),
          status: t.UnionEnum(['errored', 'fulfilled'], { default: undefined }),
        }),
      }),
    ),
    projectName: t.String(),
    resourceTransferErrors: t.Array(t.Object({})),
    transferredStoreIds: t.Array(t.String()),
  }),
} as const

export type ProjectsModel = {
  [k in keyof typeof ProjectsModel]: UnwrapSchema<(typeof ProjectsModel)[k]>
}
