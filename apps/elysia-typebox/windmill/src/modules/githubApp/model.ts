import { t, type UnwrapSchema } from 'elysia'

export const GithubAppModel = {
  getGlobalConnectedRepositoriesQuery: t.Object({
    page: t.Optional(t.Integer({ maximum: 9007199254740991, default: 1 })),
  }),
  getGhesConfigResponse200: t.Object({
    base_url: t.String(),
    app_slug: t.String(),
    client_id: t.String(),
    app_owner: t.Optional(t.Union([t.String(), t.Null()])),
  }),
  discoverGhesInstallationsResponse200: t.Array(
    t.Object({
      installation_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
      account_id: t.String({
        description: "GitHub login of the installation's account (org or user)",
      }),
      assigned_workspaces: t.Array(
        t.Object({ workspace_id: t.String(), provisioned_by_admin: t.Boolean() }),
      ),
    }),
  ),
  assignGhesInstallationBody: t.Object({
    workspace_id: t.String(),
    installation_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  unassignGhesInstallationParams: t.Object({
    workspace_id: t.String(),
    installation_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
} as const

export type GithubAppModel = {
  [k in keyof typeof GithubAppModel]: UnwrapSchema<(typeof GithubAppModel)[k]>
}
