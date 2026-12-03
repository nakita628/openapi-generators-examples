import { t, type UnwrapSchema } from 'elysia'
import { CheckContactSchema } from '../../components/schemas'

export const WhatsappContactsModel = {
  checkContactResponse200: t.Object(
    { data: t.Optional(t.Array(CheckContactSchema)) },
    { title: 'Check Contact Response' },
  ),
} as const

export type WhatsappContactsModel = {
  [k in keyof typeof WhatsappContactsModel]: UnwrapSchema<(typeof WhatsappContactsModel)[k]>
}
