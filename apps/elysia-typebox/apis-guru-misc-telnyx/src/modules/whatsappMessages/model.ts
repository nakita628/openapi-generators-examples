import { t, type UnwrapSchema } from 'elysia'
import { MessageSchema } from '../../components/schemas'

export const WhatsappMessagesModel = {
  sendMessageResponse200: t.Object(
    { data: t.Optional(MessageSchema) },
    { title: 'Successful response with details about the WhatsApp message sent.' },
  ),
  markMessageAsReadParams: t.Object({ message_id: t.String() }),
} as const

export type WhatsappMessagesModel = {
  [k in keyof typeof WhatsappMessagesModel]: UnwrapSchema<(typeof WhatsappMessagesModel)[k]>
}
