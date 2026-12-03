import { t } from 'elysia'
import { ConversationIdSchema, HrefConversationSchema } from './schemas'

export const ConversationLiteResponseSchema = t.Object({
  href: HrefConversationSchema,
  id: ConversationIdSchema,
})

export const SuccessEmptyJSONResponseSchema = t.Object(
  {},
  { example: {}, description: 'Empty JSON payload' },
)
