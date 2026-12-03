import { t, type UnwrapSchema } from 'elysia'

export const ReloadSearchAnalyzersModel = {
  indicesReloadSearchAnalyzersParams: t.Object({
    alias: t.Union([t.String(), t.Array(t.String())]),
  }),
  indicesReloadSearchAnalyzersQuery: t.Object({
    allow_no_indices: t.Optional(t.Boolean()),
    expand_wildcards: t.Optional(
      t.Union([
        t.UnionEnum(['all', 'open', 'closed', 'hidden', 'none'], { default: undefined }),
        t.Array(t.UnionEnum(['all', 'open', 'closed', 'hidden', 'none'], { default: undefined })),
      ]),
    ),
    ignore_unavailable: t.Optional(t.Boolean()),
    resource: t.Optional(t.String()),
  }),
  indicesReloadSearchAnalyzers1Params: t.Object({
    alias: t.Union([t.String(), t.Array(t.String())]),
  }),
  indicesReloadSearchAnalyzers1Query: t.Object({
    allow_no_indices: t.Optional(t.Boolean()),
    expand_wildcards: t.Optional(
      t.Union([
        t.UnionEnum(['all', 'open', 'closed', 'hidden', 'none'], { default: undefined }),
        t.Array(t.UnionEnum(['all', 'open', 'closed', 'hidden', 'none'], { default: undefined })),
      ]),
    ),
    ignore_unavailable: t.Optional(t.Boolean()),
    resource: t.Optional(t.String()),
  }),
} as const

export type ReloadSearchAnalyzersModel = {
  [k in keyof typeof ReloadSearchAnalyzersModel]: UnwrapSchema<
    (typeof ReloadSearchAnalyzersModel)[k]
  >
}
