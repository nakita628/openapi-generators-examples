import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetDynamodb20120810BatchgetitemModel = {
  BatchGetItemQuery: t.Object({ RequestItems: t.Optional(t.String()) }),
  BatchGetItemHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('DynamoDB_20120810.BatchGetItem'),
  }),
} as const

export type XAmzTargetDynamodb20120810BatchgetitemModel = {
  [k in keyof typeof XAmzTargetDynamodb20120810BatchgetitemModel]: UnwrapSchema<
    (typeof XAmzTargetDynamodb20120810BatchgetitemModel)[k]
  >
}
