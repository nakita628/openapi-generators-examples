import { t, type UnwrapSchema } from 'elysia'
import { IndicesRecoveryRecoveryStatusSchema } from '../../components/schemas'

export const RecoveryModel = {
  indicesRecovery0Query: t.Object({
    active_only: t.Optional(t.Boolean({ default: false })),
    detailed: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(t.Boolean({ default: false })),
    human: t.Optional(t.Boolean({ default: false })),
    error_trace: t.Optional(t.Boolean({ default: false })),
    source: t.Optional(t.String()),
    filter_path: t.Optional(t.Union([t.String(), t.Array(t.String())])),
  }),
  indicesRecovery0Response200: t.Record(t.String(), IndicesRecoveryRecoveryStatusSchema),
  indicesRecovery1Params: t.Object({
    alias: t.Union([t.String(), t.Array(t.String())], {
      description:
        'A comma-separated list of data streams, indexes, and aliases used to limit the request.\nSupports wildcards (`*`).\nTo target all data streams and indexes, omit this parameter or use `*` or `_all`.',
    }),
  }),
  indicesRecovery1Query: t.Object({
    active_only: t.Optional(t.Boolean({ default: false })),
    detailed: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(t.Boolean({ default: false })),
    human: t.Optional(t.Boolean({ default: false })),
    error_trace: t.Optional(t.Boolean({ default: false })),
    source: t.Optional(t.String()),
    filter_path: t.Optional(t.Union([t.String(), t.Array(t.String())])),
  }),
  indicesRecovery1Response200: t.Record(t.String(), IndicesRecoveryRecoveryStatusSchema),
} as const

export type RecoveryModel = {
  [k in keyof typeof RecoveryModel]: UnwrapSchema<(typeof RecoveryModel)[k]>
}
