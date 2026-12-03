import { t, type UnwrapSchema } from 'elysia'
import { MessageSchema } from '../../components/schemas'

export const InputsModel = {
  BatchPutMessageHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  BatchPutMessageBody: t.Object({
    messages: t.Array(MessageSchema, {
      minItems: 1,
      description:
        'The list of messages to send. Each message has the following format: <code>\'{ "messageId": "string", "inputName": "string", "payload": "string"}\'</code> ',
    }),
  }),
} as const

export type InputsModel = { [k in keyof typeof InputsModel]: UnwrapSchema<(typeof InputsModel)[k]> }
