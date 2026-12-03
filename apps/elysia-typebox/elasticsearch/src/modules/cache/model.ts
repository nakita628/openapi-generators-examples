import { t, type UnwrapSchema } from 'elysia'

export const CacheModel = {
  indicesClearCacheQuery: t.Object({
    index: t.Optional(t.Union([t.String(), t.Array(t.String())])),
    allow_no_indices: t.Optional(t.Boolean({ default: true })),
    expand_wildcards: t.Optional(
      t.Union([
        t.UnionEnum(['all', 'open', 'closed', 'hidden', 'none'], { default: undefined }),
        t.Array(t.UnionEnum(['all', 'open', 'closed', 'hidden', 'none'], { default: undefined })),
      ]),
    ),
    fielddata: t.Optional(t.Boolean()),
    fields: t.Optional(
      t.Union([
        t.String({
          description:
            "Path to field or array of paths. Some API's support wildcards in the path to select multiple fields.",
        }),
        t.Array(
          t.String({
            description:
              "Path to field or array of paths. Some API's support wildcards in the path to select multiple fields.",
          }),
        ),
      ]),
    ),
    ignore_unavailable: t.Optional(t.Boolean({ default: false })),
    query: t.Optional(t.Boolean()),
    request: t.Optional(t.Boolean()),
  }),
  indicesClearCache1Params: t.Object({ alias: t.Union([t.String(), t.Array(t.String())]) }),
  indicesClearCache1Query: t.Object({
    index: t.Optional(t.Union([t.String(), t.Array(t.String())])),
    allow_no_indices: t.Optional(t.Boolean({ default: true })),
    expand_wildcards: t.Optional(
      t.Union([
        t.UnionEnum(['all', 'open', 'closed', 'hidden', 'none'], { default: undefined }),
        t.Array(t.UnionEnum(['all', 'open', 'closed', 'hidden', 'none'], { default: undefined })),
      ]),
    ),
    fielddata: t.Optional(t.Boolean()),
    fields: t.Optional(
      t.Union([
        t.String({
          description:
            "Path to field or array of paths. Some API's support wildcards in the path to select multiple fields.",
        }),
        t.Array(
          t.String({
            description:
              "Path to field or array of paths. Some API's support wildcards in the path to select multiple fields.",
          }),
        ),
      ]),
    ),
    ignore_unavailable: t.Optional(t.Boolean({ default: false })),
    query: t.Optional(t.Boolean()),
    request: t.Optional(t.Boolean()),
  }),
} as const

export type CacheModel = { [k in keyof typeof CacheModel]: UnwrapSchema<(typeof CacheModel)[k]> }
