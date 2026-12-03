import { t, type UnwrapSchema } from 'elysia'

export const ForcemergeModel = {
  indicesForcemergeQuery: t.Object({
    allow_no_indices: t.Optional(t.Boolean()),
    expand_wildcards: t.Optional(
      t.Union([
        t.UnionEnum(['all', 'open', 'closed', 'hidden', 'none'], { default: undefined }),
        t.Array(t.UnionEnum(['all', 'open', 'closed', 'hidden', 'none'], { default: undefined })),
      ]),
    ),
    flush: t.Optional(t.Boolean({ default: true })),
    ignore_unavailable: t.Optional(t.Boolean()),
    max_num_segments: t.Optional(t.Number()),
    only_expunge_deletes: t.Optional(t.Boolean({ default: false })),
    wait_for_completion: t.Optional(t.Boolean({ default: true })),
  }),
  indicesForcemerge1Params: t.Object({ alias: t.Union([t.String(), t.Array(t.String())]) }),
  indicesForcemerge1Query: t.Object({
    allow_no_indices: t.Optional(t.Boolean()),
    expand_wildcards: t.Optional(
      t.Union([
        t.UnionEnum(['all', 'open', 'closed', 'hidden', 'none'], { default: undefined }),
        t.Array(t.UnionEnum(['all', 'open', 'closed', 'hidden', 'none'], { default: undefined })),
      ]),
    ),
    flush: t.Optional(t.Boolean({ default: true })),
    ignore_unavailable: t.Optional(t.Boolean()),
    max_num_segments: t.Optional(t.Number()),
    only_expunge_deletes: t.Optional(t.Boolean({ default: false })),
    wait_for_completion: t.Optional(t.Boolean({ default: true })),
  }),
} as const

export type ForcemergeModel = {
  [k in keyof typeof ForcemergeModel]: UnwrapSchema<(typeof ForcemergeModel)[k]>
}
