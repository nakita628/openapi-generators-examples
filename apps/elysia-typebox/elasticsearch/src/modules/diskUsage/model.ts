import { t, type UnwrapSchema } from 'elysia'

export const DiskUsageModel = {
  indicesDiskUsageParams: t.Object({ alias: t.Union([t.String(), t.Array(t.String())]) }),
  indicesDiskUsageQuery: t.Object({
    allow_no_indices: t.Optional(t.Boolean({ default: true })),
    expand_wildcards: t.Optional(
      t.Union([
        t.UnionEnum(['all', 'open', 'closed', 'hidden', 'none'], { default: undefined }),
        t.Array(t.UnionEnum(['all', 'open', 'closed', 'hidden', 'none'], { default: undefined })),
      ]),
    ),
    flush: t.Optional(t.Boolean({ default: true })),
    ignore_unavailable: t.Optional(t.Boolean({ default: false })),
    run_expensive_tasks: t.Optional(t.Boolean({ default: false })),
  }),
  indicesDiskUsageResponse200: t.Object({}),
} as const

export type DiskUsageModel = {
  [k in keyof typeof DiskUsageModel]: UnwrapSchema<(typeof DiskUsageModel)[k]>
}
