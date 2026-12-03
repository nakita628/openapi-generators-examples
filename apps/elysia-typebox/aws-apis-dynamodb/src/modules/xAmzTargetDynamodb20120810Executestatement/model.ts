import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetDynamodb20120810ExecutestatementModel = {
  ExecuteStatementHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('DynamoDB_20120810.ExecuteStatement'),
  }),
} as const

export type XAmzTargetDynamodb20120810ExecutestatementModel = {
  [k in keyof typeof XAmzTargetDynamodb20120810ExecutestatementModel]: UnwrapSchema<
    (typeof XAmzTargetDynamodb20120810ExecutestatementModel)[k]
  >
}
