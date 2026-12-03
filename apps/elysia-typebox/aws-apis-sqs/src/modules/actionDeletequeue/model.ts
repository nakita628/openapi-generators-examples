import { t, type UnwrapSchema } from 'elysia'

export const ActionDeletequeueModel = {
  GET_DeleteQueueParams: t.Object({
    AccountNumber: t.Integer({ maximum: 9007199254740991 }),
    QueueName: t.String(),
  }),
  GET_DeleteQueueQuery: t.Object({
    Action: t.Literal('DeleteQueue'),
    Version: t.Literal('2012-11-05'),
  }),
  GET_DeleteQueueHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DeleteQueueQuery: t.Object({
    Action: t.Literal('DeleteQueue'),
    Version: t.Literal('2012-11-05'),
  }),
  POST_DeleteQueueHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDeletequeueModel = {
  [k in keyof typeof ActionDeletequeueModel]: UnwrapSchema<(typeof ActionDeletequeueModel)[k]>
}
