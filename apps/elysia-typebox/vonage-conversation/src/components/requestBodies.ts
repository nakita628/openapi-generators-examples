import { t } from 'elysia'
import {
  ActionSchema,
  ConversationPropertiesSchema,
  DisplayNameSchema,
  EventMethodSchema,
  EventUrlSchema,
  FormatSchema,
  ImageUrlSchema,
  NameConversationSchema,
  SplitSchema,
} from './schemas'

export const ConversationRequestBodySchema = t.Object({
  display_name: t.Optional(DisplayNameSchema),
  image_url: t.Optional(ImageUrlSchema),
  name: t.Optional(NameConversationSchema),
  properties: t.Optional(ConversationPropertiesSchema),
})

export const EmptyBodyRequestBodySchema = t.Object({}, { example: {} })

export const RecordConversationRequestBodySchema = t.Object({
  action: ActionSchema,
  event_method: t.Optional(EventMethodSchema),
  event_url: t.Optional(EventUrlSchema),
  format: t.Optional(FormatSchema),
  split: t.Optional(SplitSchema),
})
