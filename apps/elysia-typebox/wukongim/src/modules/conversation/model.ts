import { t, type UnwrapSchema } from 'elysia'
import { LegacyConversationSyncItemSchema } from '../../components/schemas'

export const ConversationModel = {
  postConversationListResponse500: t.Object({
    msg: t.Optional(t.String()),
    status: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  postConversationSyncResponse200: t.Array(LegacyConversationSyncItemSchema),
} as const

export type ConversationModel = {
  [k in keyof typeof ConversationModel]: UnwrapSchema<(typeof ConversationModel)[k]>
}
