import { Schema } from 'effect'

export const ConfigSchema = Schema.Struct({
  providers: Schema.Struct({}),
  topics: Schema.Array(Schema.Unknown),
}).annotate({ identifier: 'Config' })

export type Config = Schema.Schema.Type<typeof ConfigSchema>

export const DiscordMessageRequestSchema = Schema.Struct({
  base64_message: Schema.optionalKey(Schema.String),
  channel: Schema.String,
  message: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'DiscordMessageRequest' })

export type DiscordMessageRequest = Schema.Schema.Type<typeof DiscordMessageRequestSchema>

export const ValidationErrorSchema = Schema.Struct({
  loc: Schema.Array(Schema.String),
  msg: Schema.String,
  type: Schema.String,
}).annotate({ identifier: 'ValidationError' })

export type ValidationError = Schema.Schema.Type<typeof ValidationErrorSchema>

export const HTTPValidationErrorSchema = Schema.Struct({
  detail: Schema.optionalKey(Schema.Array(ValidationErrorSchema)),
}).annotate({ identifier: 'HTTPValidationError' })

export type HTTPValidationError = Schema.Schema.Type<typeof HTTPValidationErrorSchema>

export const SlackMessageRequestSchema = Schema.Struct({
  base64_message: Schema.optionalKey(Schema.String),
  channel: Schema.String,
  message: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'SlackMessageRequest' })

export type SlackMessageRequest = Schema.Schema.Type<typeof SlackMessageRequestSchema>

export const SnsMessageRequestSchema = Schema.Struct({
  base64_message: Schema.optionalKey(Schema.String),
  message: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'SnsMessageRequest' })

export type SnsMessageRequest = Schema.Schema.Type<typeof SnsMessageRequestSchema>

export const TwilioMessageRequestSchema = Schema.Struct({
  base64_message: Schema.optionalKey(Schema.String),
  message: Schema.optionalKey(Schema.String),
  to: Schema.String,
}).annotate({ identifier: 'TwilioMessageRequest' })

export type TwilioMessageRequest = Schema.Schema.Type<typeof TwilioMessageRequestSchema>
