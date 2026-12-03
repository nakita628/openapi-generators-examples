import { t, type UnwrapSchema } from 'elysia'

export const ActionBatchapplyupdateactionModel = {
  GET_BatchApplyUpdateActionQuery: t.Object({
    ReplicationGroupIds: t.Optional(t.Array(t.String(), { maxItems: 20 })),
    CacheClusterIds: t.Optional(t.Array(t.String(), { maxItems: 20 })),
    ServiceUpdateName: t.String(),
    Action: t.Literal('BatchApplyUpdateAction'),
    Version: t.Literal('2015-02-02'),
  }),
  GET_BatchApplyUpdateActionHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_BatchApplyUpdateActionQuery: t.Object({
    Action: t.Literal('BatchApplyUpdateAction'),
    Version: t.Literal('2015-02-02'),
  }),
  POST_BatchApplyUpdateActionHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionBatchapplyupdateactionModel = {
  [k in keyof typeof ActionBatchapplyupdateactionModel]: UnwrapSchema<
    (typeof ActionBatchapplyupdateactionModel)[k]
  >
}
