import * as v from 'valibot'

export const ConfigSchema = v.pipe(
  v.object({ providers: v.object({}), topics: v.array(v.any()) }),
  v.metadata({ ref: 'Config' }),
)

export type Config = v.InferOutput<typeof ConfigSchema>

export const DiscordMessageRequestSchema = v.pipe(
  v.object({
    base64_message: v.optional(v.string()),
    channel: v.string(),
    message: v.optional(v.string()),
  }),
  v.metadata({ ref: 'DiscordMessageRequest' }),
)

export type DiscordMessageRequest = v.InferOutput<typeof DiscordMessageRequestSchema>

export const ValidationErrorSchema = v.pipe(
  v.object({ loc: v.array(v.string()), msg: v.string(), type: v.string() }),
  v.metadata({ ref: 'ValidationError' }),
)

export type ValidationError = v.InferOutput<typeof ValidationErrorSchema>

export const HTTPValidationErrorSchema = v.pipe(
  v.partial(v.object({ detail: v.array(ValidationErrorSchema) })),
  v.metadata({ ref: 'HTTPValidationError' }),
)

export type HTTPValidationError = v.InferOutput<typeof HTTPValidationErrorSchema>

export const SlackMessageRequestSchema = v.pipe(
  v.object({
    base64_message: v.optional(v.string()),
    channel: v.string(),
    message: v.optional(v.string()),
  }),
  v.metadata({ ref: 'SlackMessageRequest' }),
)

export type SlackMessageRequest = v.InferOutput<typeof SlackMessageRequestSchema>

export const SnsMessageRequestSchema = v.pipe(
  v.partial(v.object({ base64_message: v.string(), message: v.string() })),
  v.metadata({ ref: 'SnsMessageRequest' }),
)

export type SnsMessageRequest = v.InferOutput<typeof SnsMessageRequestSchema>

export const TwilioMessageRequestSchema = v.pipe(
  v.object({
    base64_message: v.optional(v.string()),
    message: v.optional(v.string()),
    to: v.string(),
  }),
  v.metadata({ ref: 'TwilioMessageRequest' }),
)

export type TwilioMessageRequest = v.InferOutput<typeof TwilioMessageRequestSchema>
