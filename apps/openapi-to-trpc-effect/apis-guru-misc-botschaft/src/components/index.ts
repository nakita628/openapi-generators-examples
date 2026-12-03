import { Schema } from 'effect'

export const ConfigSchema = Schema.Struct({
  providers: Schema.Struct({}),
  topics: Schema.Array(Schema.Unknown),
})

export type ConfigSchema = Schema.Schema.Type<typeof ConfigSchema>

export const DiscordMessageRequestSchema = Schema.Struct({
  base64_message: Schema.optionalKey(Schema.String),
  channel: Schema.String,
  message: Schema.optionalKey(Schema.String),
})

export type DiscordMessageRequestSchema = Schema.Schema.Type<typeof DiscordMessageRequestSchema>

export const ValidationErrorSchema = Schema.Struct({
  loc: Schema.Array(Schema.String),
  msg: Schema.String,
  type: Schema.String,
})

export type ValidationErrorSchema = Schema.Schema.Type<typeof ValidationErrorSchema>

export const HTTPValidationErrorSchema = Schema.Struct({
  detail: Schema.optionalKey(Schema.Array(ValidationErrorSchema)),
})

export type HTTPValidationErrorSchema = Schema.Schema.Type<typeof HTTPValidationErrorSchema>

export const SlackMessageRequestSchema = Schema.Struct({
  base64_message: Schema.optionalKey(Schema.String),
  channel: Schema.String,
  message: Schema.optionalKey(Schema.String),
})

export type SlackMessageRequestSchema = Schema.Schema.Type<typeof SlackMessageRequestSchema>

export const SnsMessageRequestSchema = Schema.Struct({
  base64_message: Schema.optionalKey(Schema.String),
  message: Schema.optionalKey(Schema.String),
})

export type SnsMessageRequestSchema = Schema.Schema.Type<typeof SnsMessageRequestSchema>

export const TwilioMessageRequestSchema = Schema.Struct({
  base64_message: Schema.optionalKey(Schema.String),
  message: Schema.optionalKey(Schema.String),
  to: Schema.String,
})

export type TwilioMessageRequestSchema = Schema.Schema.Type<typeof TwilioMessageRequestSchema>
