import { t, type UnwrapSchema } from 'elysia'

export const GithubAuthProvidersModel = {
  PortalAPIGitHubAuthProviderControllerShowParams: t.Object({ id: t.String() }),
  PortalAPIGitHubAuthProviderControllerIndexQuery: t.Object({
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 100 })),
    page_cursor: t.Optional(t.String()),
    name: t.Optional(t.String()),
  }),
} as const

export type GithubAuthProvidersModel = {
  [k in keyof typeof GithubAuthProvidersModel]: UnwrapSchema<(typeof GithubAuthProvidersModel)[k]>
}
