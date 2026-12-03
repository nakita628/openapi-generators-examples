import * as v from 'valibot'

export const ConfigSchema = v.object({ providers: v.object({}), topics: v.array(v.any()) })

export type Config = v.InferOutput<typeof ConfigSchema>

export const DiscordMessageRequestSchema = v.object({
  base64_message: v.optional(v.string()),
  channel: v.string(),
  message: v.optional(v.string()),
})

export type DiscordMessageRequest = v.InferOutput<typeof DiscordMessageRequestSchema>

export const ValidationErrorSchema = v.object({
  loc: v.array(v.string()),
  msg: v.string(),
  type: v.string(),
})

export type ValidationError = v.InferOutput<typeof ValidationErrorSchema>

export const HTTPValidationErrorSchema = v.partial(
  v.object({ detail: v.array(ValidationErrorSchema) }),
)

export type HTTPValidationError = v.InferOutput<typeof HTTPValidationErrorSchema>

export const SlackMessageRequestSchema = v.object({
  base64_message: v.optional(v.string()),
  channel: v.string(),
  message: v.optional(v.string()),
})

export type SlackMessageRequest = v.InferOutput<typeof SlackMessageRequestSchema>

export const SnsMessageRequestSchema = v.partial(
  v.object({ base64_message: v.string(), message: v.string() }),
)

export type SnsMessageRequest = v.InferOutput<typeof SnsMessageRequestSchema>

export const TwilioMessageRequestSchema = v.object({
  base64_message: v.optional(v.string()),
  message: v.optional(v.string()),
  to: v.string(),
})

export type TwilioMessageRequest = v.InferOutput<typeof TwilioMessageRequestSchema>
