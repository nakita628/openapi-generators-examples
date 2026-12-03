import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const ConfigSchema = type({ providers: type({}), topics: 'unknown[]' }).configure({
  ref: 'Config',
})

export type Config = typeof ConfigSchema.infer

export const DiscordMessageRequestSchema = type({
  'base64_message?': 'string',
  channel: 'string',
  'message?': 'string',
}).configure({ ref: 'DiscordMessageRequest' })

export type DiscordMessageRequest = typeof DiscordMessageRequestSchema.infer

export const ValidationErrorSchema = type({
  loc: 'string[]',
  msg: 'string',
  type: 'string',
}).configure({ ref: 'ValidationError' })

export type ValidationError = typeof ValidationErrorSchema.infer

export const HTTPValidationErrorSchema = type({
  'detail?': type(ValidationErrorSchema).array(),
}).configure({ ref: 'HTTPValidationError' })

export type HTTPValidationError = typeof HTTPValidationErrorSchema.infer

export const SlackMessageRequestSchema = type({
  'base64_message?': 'string',
  channel: 'string',
  'message?': 'string',
}).configure({ ref: 'SlackMessageRequest' })

export type SlackMessageRequest = typeof SlackMessageRequestSchema.infer

export const SnsMessageRequestSchema = type({
  'base64_message?': 'string',
  'message?': 'string',
}).configure({ ref: 'SnsMessageRequest' })

export type SnsMessageRequest = typeof SnsMessageRequestSchema.infer

export const TwilioMessageRequestSchema = type({
  'base64_message?': 'string',
  'message?': 'string',
  to: 'string',
}).configure({ ref: 'TwilioMessageRequest' })

export type TwilioMessageRequest = typeof TwilioMessageRequestSchema.infer
