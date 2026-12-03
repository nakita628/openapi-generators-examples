import { Type, type Static } from 'typebox'

export const ConfigSchema = Type.Object({
  providers: Type.Object({}),
  topics: Type.Array(Type.Any()),
})

export type Config = Static<typeof ConfigSchema>

export const DiscordMessageRequestSchema = Type.Object({
  base64_message: Type.Optional(Type.String()),
  channel: Type.String(),
  message: Type.Optional(Type.String()),
})

export type DiscordMessageRequest = Static<typeof DiscordMessageRequestSchema>

export const ValidationErrorSchema = Type.Object({
  loc: Type.Array(Type.String()),
  msg: Type.String(),
  type: Type.String(),
})

export type ValidationError = Static<typeof ValidationErrorSchema>

export const HTTPValidationErrorSchema = Type.Object({
  detail: Type.Optional(Type.Array(ValidationErrorSchema)),
})

export type HTTPValidationError = Static<typeof HTTPValidationErrorSchema>

export const SlackMessageRequestSchema = Type.Object({
  base64_message: Type.Optional(Type.String()),
  channel: Type.String(),
  message: Type.Optional(Type.String()),
})

export type SlackMessageRequest = Static<typeof SlackMessageRequestSchema>

export const SnsMessageRequestSchema = Type.Object({
  base64_message: Type.Optional(Type.String()),
  message: Type.Optional(Type.String()),
})

export type SnsMessageRequest = Static<typeof SnsMessageRequestSchema>

export const TwilioMessageRequestSchema = Type.Object({
  base64_message: Type.Optional(Type.String()),
  message: Type.Optional(Type.String()),
  to: Type.String(),
})

export type TwilioMessageRequest = Static<typeof TwilioMessageRequestSchema>
