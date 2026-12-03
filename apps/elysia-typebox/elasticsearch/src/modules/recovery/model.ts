import { t, type UnwrapSchema } from 'elysia'
import { IndicesRecoveryRecoveryStatusSchema } from '../../components/schemas'

export const RecoveryModel = {
  indicesRecoveryQuery: t.Object({
    active_only: t.Optional(t.Boolean({ default: false })),
    detailed: t.Optional(t.Boolean({ default: false })),
    allow_no_indices: t.Optional(t.Boolean({ default: true })),
    expand_wildcards: t.Optional(
      t.Union([
        t.UnionEnum(['all', 'open', 'closed', 'hidden', 'none'], { default: undefined }),
        t.Array(t.UnionEnum(['all', 'open', 'closed', 'hidden', 'none'], { default: undefined })),
      ]),
    ),
    ignore_unavailable: t.Optional(t.Boolean({ default: false })),
  }),
  indicesRecoveryResponse200: t.Record(t.String(), IndicesRecoveryRecoveryStatusSchema),
  indicesRecovery1Params: t.Object({ alias: t.Union([t.String(), t.Array(t.String())]) }),
  indicesRecovery1Query: t.Object({
    active_only: t.Optional(t.Boolean({ default: false })),
    detailed: t.Optional(t.Boolean({ default: false })),
    allow_no_indices: t.Optional(t.Boolean({ default: true })),
    expand_wildcards: t.Optional(
      t.Union([
        t.UnionEnum(['all', 'open', 'closed', 'hidden', 'none'], { default: undefined }),
        t.Array(t.UnionEnum(['all', 'open', 'closed', 'hidden', 'none'], { default: undefined })),
      ]),
    ),
    ignore_unavailable: t.Optional(t.Boolean({ default: false })),
  }),
  indicesRecovery1Response200: t.Record(t.String(), IndicesRecoveryRecoveryStatusSchema),
} as const

export type RecoveryModel = {
  [k in keyof typeof RecoveryModel]: UnwrapSchema<(typeof RecoveryModel)[k]>
}
