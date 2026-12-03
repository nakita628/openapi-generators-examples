import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetDynamodbstreams20120810GetsharditeratorModel = {
  GetShardIteratorHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('DynamoDBStreams_20120810.GetShardIterator'),
  }),
} as const

export type XAmzTargetDynamodbstreams20120810GetsharditeratorModel = {
  [k in keyof typeof XAmzTargetDynamodbstreams20120810GetsharditeratorModel]: UnwrapSchema<
    (typeof XAmzTargetDynamodbstreams20120810GetsharditeratorModel)[k]
  >
}
