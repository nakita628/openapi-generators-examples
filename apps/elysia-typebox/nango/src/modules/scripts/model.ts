import { t, type UnwrapSchema } from 'elysia'

export const ScriptsModel = {
  getScriptsConfigQuery: t.Object({
    format: t.Optional(t.UnionEnum(['nango', 'openai'], { default: undefined })),
  }),
  getScriptsConfigResponse200: t.Object({
    providerConfigKey: t.Optional(t.String()),
    syncs: t.Optional(
      t.Array(
        t.Object({
          id: t.Optional(t.Number()),
          name: t.Optional(t.String({ example: 'github-issues' })),
          enabled: t.Optional(t.Boolean()),
          type: t.Optional(t.String({ example: 'sync' })),
          json_schema: t.Optional(t.Object({})),
          runs: t.Optional(t.String({ example: 'every 30 minutes' })),
          track_deletes: t.Optional(t.Boolean()),
          auto_start: t.Optional(t.Boolean()),
          last_deployed: t.Optional(t.String({ example: '2024-02-01T09:09:03.502Z' })),
          is_public: t.Optional(t.Boolean()),
          pre_built: t.Optional(t.Boolean()),
          version: t.Optional(t.String({ example: '0.0.3' })),
          attributes: t.Optional(t.Object({})),
          input: t.Optional(t.Object({})),
          returns: t.Optional(t.Array(t.String({ example: 'GithubIssue' }))),
          description: t.Optional(
            t.String({
              example:
                "Fetches the Github issues from all a user's repositories.\nDetails: doesn't track deletes, metadata is not required.\n",
            }),
          ),
          scopes: t.Optional(t.Array(t.String({ example: 'public_repo' }))),
          endpoints: t.Optional(t.Array(t.Object({}))),
          webhookSubscriptions: t.Optional(t.Array(t.String())),
          models: t.Optional(
            t.Array(t.Object({ name: t.String(), fields: t.Optional(t.Array(t.Unknown())) })),
          ),
        }),
      ),
    ),
    actions: t.Optional(
      t.Array(
        t.Object({
          id: t.Optional(t.Number()),
          name: t.Optional(t.String({ example: 'github-issues' })),
          type: t.Optional(t.String({ example: 'action' })),
          last_deployed: t.Optional(t.String({ example: '2024-02-28T20:16:38.052Z' })),
          is_public: t.Optional(t.Boolean({ example: false })),
          pre_built: t.Optional(t.Boolean({ example: false })),
          version: t.Optional(t.String({ example: '4' })),
          attributes: t.Optional(t.Object({})),
          input: t.Optional(t.Object({})),
          returns: t.Optional(t.Object({})),
          description: t.Optional(
            t.String({
              example:
                "Fetches the Github issues from all a user's repositories.\nDetails: doesn't track deletes, metadata is not required.\n",
            }),
          ),
          scopes: t.Optional(t.Array(t.String({ example: 'public_repo' }))),
          endpoints: t.Optional(t.Array(t.Object({}))),
          models: t.Optional(
            t.Array(t.Object({ name: t.String(), fields: t.Optional(t.Array(t.Unknown())) })),
          ),
        }),
        { description: 'Deprecated action definitions. Use tools for new on-demand functions.' },
      ),
    ),
    'on-events': t.Optional(t.Array(t.String())),
    provider: t.Optional(t.String({ example: 'github' })),
  }),
} as const

export type ScriptsModel = {
  [k in keyof typeof ScriptsModel]: UnwrapSchema<(typeof ScriptsModel)[k]>
}
