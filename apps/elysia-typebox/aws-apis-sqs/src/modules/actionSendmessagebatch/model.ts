import { t, type UnwrapSchema } from 'elysia'
import { SendMessageBatchRequestEntrySchema } from '../../components/schemas'

export const ActionSendmessagebatchModel = {
  GET_SendMessageBatchParams: t.Object({
    AccountNumber: t.Integer({ maximum: 9007199254740991 }),
    QueueName: t.String(),
  }),
  GET_SendMessageBatchQuery: t.Object({
    Entries: t.Array(t.Intersect([SendMessageBatchRequestEntrySchema, t.Unknown()])),
    Action: t.Literal('SendMessageBatch'),
    Version: t.Literal('2012-11-05'),
  }),
  GET_SendMessageBatchHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_SendMessageBatchQuery: t.Object({
    Action: t.Literal('SendMessageBatch'),
    Version: t.Literal('2012-11-05'),
  }),
  POST_SendMessageBatchHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionSendmessagebatchModel = {
  [k in keyof typeof ActionSendmessagebatchModel]: UnwrapSchema<
    (typeof ActionSendmessagebatchModel)[k]
  >
}
