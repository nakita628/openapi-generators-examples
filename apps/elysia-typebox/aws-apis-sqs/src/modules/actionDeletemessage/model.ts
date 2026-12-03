import { t, type UnwrapSchema } from 'elysia'

export const ActionDeletemessageModel = {
  GET_DeleteMessageParams: t.Object({
    AccountNumber: t.Integer({ maximum: 9007199254740991 }),
    QueueName: t.String(),
  }),
  GET_DeleteMessageQuery: t.Object({
    ReceiptHandle: t.String(),
    Action: t.Literal('DeleteMessage'),
    Version: t.Literal('2012-11-05'),
  }),
  GET_DeleteMessageHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DeleteMessageQuery: t.Object({
    Action: t.Literal('DeleteMessage'),
    Version: t.Literal('2012-11-05'),
  }),
  POST_DeleteMessageHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDeletemessageModel = {
  [k in keyof typeof ActionDeletemessageModel]: UnwrapSchema<(typeof ActionDeletemessageModel)[k]>
}
