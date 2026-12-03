import { t, type UnwrapSchema } from 'elysia'

export const MessagesModel = {
  messagesGetParams: t.Object({ messageId: t.String() }),
  messagesGetDecodedParams: t.Object({ messageId: t.String() }),
} as const

export type MessagesModel = {
  [k in keyof typeof MessagesModel]: UnwrapSchema<(typeof MessagesModel)[k]>
}
