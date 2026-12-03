import { t, type UnwrapSchema } from 'elysia'
import { WhatsAppUserSchema } from '../../components/schemas'

export const WhatsappUsersModel = {
  getUserParams: t.Object({ whatsapp_user_id: t.String() }),
  getUserResponse200: t.Object(
    { data: t.Optional(WhatsAppUserSchema) },
    { title: 'Successful response with details about the WhatsApp message sent.' },
  ),
  updateWhatsAppWebhookParams: t.Object({ whatsapp_user_id: t.String() }),
} as const

export type WhatsappUsersModel = {
  [k in keyof typeof WhatsappUsersModel]: UnwrapSchema<(typeof WhatsappUsersModel)[k]>
}
