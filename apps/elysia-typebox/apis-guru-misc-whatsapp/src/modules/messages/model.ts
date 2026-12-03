import { t, type UnwrapSchema } from 'elysia'

export const MessagesModel = {
  MarkMessageAsReadParams: t.Object({ MessageID: t.String() }),
} as const

export type MessagesModel = {
  [k in keyof typeof MessagesModel]: UnwrapSchema<(typeof MessagesModel)[k]>
}
