import { t, type UnwrapSchema } from 'elysia'

export const ActionUntagqueueModel = {
  GET_UntagQueueParams: t.Object({
    AccountNumber: t.Integer({ maximum: 9007199254740991 }),
    QueueName: t.String(),
  }),
  GET_UntagQueueQuery: t.Object({
    TagKeys: t.Array(t.String()),
    Action: t.Literal('UntagQueue'),
    Version: t.Literal('2012-11-05'),
  }),
  GET_UntagQueueHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_UntagQueueQuery: t.Object({
    Action: t.Literal('UntagQueue'),
    Version: t.Literal('2012-11-05'),
  }),
  POST_UntagQueueHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionUntagqueueModel = {
  [k in keyof typeof ActionUntagqueueModel]: UnwrapSchema<(typeof ActionUntagqueueModel)[k]>
}
