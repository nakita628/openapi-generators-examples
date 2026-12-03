import { t, type UnwrapSchema } from 'elysia'

export const FieldUsageStatsModel = {
  indicesFieldUsageStatsParams: t.Object({ alias: t.Union([t.String(), t.Array(t.String())]) }),
  indicesFieldUsageStatsQuery: t.Object({
    allow_no_indices: t.Optional(t.Boolean()),
    expand_wildcards: t.Optional(
      t.Union([
        t.UnionEnum(['all', 'open', 'closed', 'hidden', 'none'], { default: undefined }),
        t.Array(t.UnionEnum(['all', 'open', 'closed', 'hidden', 'none'], { default: undefined })),
      ]),
    ),
    ignore_unavailable: t.Optional(t.Boolean({ default: false })),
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
  }),
} as const

export type FieldUsageStatsModel = {
  [k in keyof typeof FieldUsageStatsModel]: UnwrapSchema<(typeof FieldUsageStatsModel)[k]>
}
