import { t, type UnwrapSchema } from 'elysia'

export const ActionPurgequeueModel = {
  GET_PurgeQueueParams: t.Object({
    AccountNumber: t.Integer({ maximum: 9007199254740991 }),
    QueueName: t.String(),
  }),
  GET_PurgeQueueQuery: t.Object({
    Action: t.Literal('PurgeQueue'),
    Version: t.Literal('2012-11-05'),
  }),
  GET_PurgeQueueHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_PurgeQueueQuery: t.Object({
    Action: t.Literal('PurgeQueue'),
    Version: t.Literal('2012-11-05'),
  }),
  POST_PurgeQueueHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionPurgequeueModel = {
  [k in keyof typeof ActionPurgequeueModel]: UnwrapSchema<(typeof ActionPurgequeueModel)[k]>
}
