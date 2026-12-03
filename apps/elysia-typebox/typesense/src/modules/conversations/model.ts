import { t, type UnwrapSchema } from 'elysia'
import { ConversationModelSchemaSchema } from '../../components/schemas'

export const ConversationsModel = {
  retrieveAllConversationModelsResponse200: t.Array(ConversationModelSchemaSchema),
  retrieveConversationModelParams: t.Object({ modelId: t.String() }),
  updateConversationModelParams: t.Object({ modelId: t.String() }),
  deleteConversationModelParams: t.Object({ modelId: t.String() }),
} as const

export type ConversationsModel = {
  [k in keyof typeof ConversationsModel]: UnwrapSchema<(typeof ConversationsModel)[k]>
}
