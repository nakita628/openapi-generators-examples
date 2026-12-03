import { type } from 'arktype'

export const ConfigSchema = type({ providers: type({}), topics: 'unknown[]' })

export type Config = typeof ConfigSchema.infer

export const DiscordMessageRequestSchema = type({
  'base64_message?': 'string',
  channel: 'string',
  'message?': 'string',
})

export type DiscordMessageRequest = typeof DiscordMessageRequestSchema.infer

export const ValidationErrorSchema = type({ loc: 'string[]', msg: 'string', type: 'string' })

export type ValidationError = typeof ValidationErrorSchema.infer

export const HTTPValidationErrorSchema = type({ 'detail?': type(ValidationErrorSchema).array() })

export type HTTPValidationError = typeof HTTPValidationErrorSchema.infer

export const SlackMessageRequestSchema = type({
  'base64_message?': 'string',
  channel: 'string',
  'message?': 'string',
})

export type SlackMessageRequest = typeof SlackMessageRequestSchema.infer

export const SnsMessageRequestSchema = type({ 'base64_message?': 'string', 'message?': 'string' })

export type SnsMessageRequest = typeof SnsMessageRequestSchema.infer

export const TwilioMessageRequestSchema = type({
  'base64_message?': 'string',
  'message?': 'string',
  to: 'string',
})

export type TwilioMessageRequest = typeof TwilioMessageRequestSchema.infer
