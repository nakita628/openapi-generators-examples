import { t, type UnwrapSchema } from 'elysia'
import { DeleteMessageBatchRequestEntrySchema } from '../../components/schemas'

export const ActionDeletemessagebatchModel = {
  GET_DeleteMessageBatchParams: t.Object({
    AccountNumber: t.Integer({ maximum: 9007199254740991 }),
    QueueName: t.String(),
  }),
  GET_DeleteMessageBatchQuery: t.Object({
    Entries: t.Array(t.Intersect([DeleteMessageBatchRequestEntrySchema, t.Unknown()])),
    Action: t.Literal('DeleteMessageBatch'),
    Version: t.Literal('2012-11-05'),
  }),
  GET_DeleteMessageBatchHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DeleteMessageBatchQuery: t.Object({
    Action: t.Literal('DeleteMessageBatch'),
    Version: t.Literal('2012-11-05'),
  }),
  POST_DeleteMessageBatchHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDeletemessagebatchModel = {
  [k in keyof typeof ActionDeletemessagebatchModel]: UnwrapSchema<
    (typeof ActionDeletemessagebatchModel)[k]
  >
}
