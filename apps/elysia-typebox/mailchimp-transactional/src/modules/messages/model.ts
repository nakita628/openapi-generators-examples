import { t, type UnwrapSchema } from 'elysia'
import { ErrorSchema } from '../../components/schemas'

export const MessagesModel = {
  messagesSendTemplateResponse404: t.Union([ErrorSchema, ErrorSchema]),
  messagesSendMcTemplateResponse404: t.Union([ErrorSchema, ErrorSchema]),
} as const

export type MessagesModel = {
  [k in keyof typeof MessagesModel]: UnwrapSchema<(typeof MessagesModel)[k]>
}
