import { t, type UnwrapSchema } from 'elysia'

export const ActionRollbackinstancerefreshModel = {
  GET_RollbackInstanceRefreshQuery: t.Object({
    AutoScalingGroupName: t.String({ minLength: 1, maxLength: 255 }),
    Action: t.Literal('RollbackInstanceRefresh'),
    Version: t.Literal('2011-01-01'),
  }),
  GET_RollbackInstanceRefreshHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_RollbackInstanceRefreshQuery: t.Object({
    Action: t.Literal('RollbackInstanceRefresh'),
    Version: t.Literal('2011-01-01'),
  }),
  POST_RollbackInstanceRefreshHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionRollbackinstancerefreshModel = {
  [k in keyof typeof ActionRollbackinstancerefreshModel]: UnwrapSchema<
    (typeof ActionRollbackinstancerefreshModel)[k]
  >
}
