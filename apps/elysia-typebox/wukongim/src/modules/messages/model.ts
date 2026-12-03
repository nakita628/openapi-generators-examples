import { t, type UnwrapSchema } from 'elysia'
import { MessageResponseSchema } from '../../components/schemas'

export const MessagesModel = { postMessagesResponse200: t.Array(MessageResponseSchema) } as const

export type MessagesModel = {
  [k in keyof typeof MessagesModel]: UnwrapSchema<(typeof MessagesModel)[k]>
}
