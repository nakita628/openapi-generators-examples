import { t, type UnwrapSchema } from 'elysia'

export const SharedChatModel = {
  getSharedChatSessionQuery: t.Object({ broadcaster_id: t.String() }),
} as const

export type SharedChatModel = {
  [k in keyof typeof SharedChatModel]: UnwrapSchema<(typeof SharedChatModel)[k]>
}
