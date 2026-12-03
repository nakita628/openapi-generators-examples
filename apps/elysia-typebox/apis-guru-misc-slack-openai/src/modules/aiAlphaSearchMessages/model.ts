import { t, type UnwrapSchema } from 'elysia'
import { ResultSchema } from '../../components/schemas'

export const AiAlphaSearchMessagesModel = {
  ai_alpha_search_messagesResponse200: t.Object({
    ok: t.Boolean({ description: 'Boolean indicating whether or not the request was successful' }),
    results: t.Optional(t.Array(ResultSchema)),
  }),
} as const

export type AiAlphaSearchMessagesModel = {
  [k in keyof typeof AiAlphaSearchMessagesModel]: UnwrapSchema<
    (typeof AiAlphaSearchMessagesModel)[k]
  >
}
