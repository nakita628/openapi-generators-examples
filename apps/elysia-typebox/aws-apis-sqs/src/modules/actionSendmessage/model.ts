import { t, type UnwrapSchema } from 'elysia'
import {
  MessageAttributeValueSchema,
  MessageSystemAttributeValueSchema,
} from '../../components/schemas'

export const ActionSendmessageModel = {
  GET_SendMessageParams: t.Object({
    AccountNumber: t.Integer({ maximum: 9007199254740991 }),
    QueueName: t.String(),
  }),
  GET_SendMessageQuery: t.Object({
    MessageBody: t.String(),
    DelaySeconds: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    MessageAttribute: t.Optional(t.Record(t.String(), MessageAttributeValueSchema)),
    MessageSystemAttribute: t.Optional(t.Record(t.String(), MessageSystemAttributeValueSchema)),
    MessageDeduplicationId: t.Optional(t.String()),
    MessageGroupId: t.Optional(t.String()),
    Action: t.Literal('SendMessage'),
    Version: t.Literal('2012-11-05'),
  }),
  GET_SendMessageHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_SendMessageQuery: t.Object({
    Action: t.Literal('SendMessage'),
    Version: t.Literal('2012-11-05'),
  }),
  POST_SendMessageHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionSendmessageModel = {
  [k in keyof typeof ActionSendmessageModel]: UnwrapSchema<(typeof ActionSendmessageModel)[k]>
}
