import { t, type UnwrapSchema } from 'elysia'
import { MessageSchema } from '../../components/schemas'

export const MessagesModel = {
  story_id_messages_getParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  story_id_messages_getResponse200: t.Array(MessageSchema),
  story_id_messages_postParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  story_id_messages_postBody: t.String(),
} as const

export type MessagesModel = {
  [k in keyof typeof MessagesModel]: UnwrapSchema<(typeof MessagesModel)[k]>
}
