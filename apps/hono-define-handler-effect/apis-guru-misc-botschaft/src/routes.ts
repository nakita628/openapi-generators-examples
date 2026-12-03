import { defineHandler } from 'hono/factory'
import { Schema } from 'effect'

export const ConfigSchema = Schema.Struct({
  providers: Schema.Struct({}),
  topics: Schema.Array(Schema.Unknown),
})

export type Config = Schema.Schema.Type<typeof ConfigSchema>

export const DiscordMessageRequestSchema = Schema.Struct({
  base64_message: Schema.optionalKey(Schema.String),
  channel: Schema.String,
  message: Schema.optionalKey(Schema.String),
})

export type DiscordMessageRequest = Schema.Schema.Type<typeof DiscordMessageRequestSchema>

export const ValidationErrorSchema = Schema.Struct({
  loc: Schema.Array(Schema.String),
  msg: Schema.String,
  type: Schema.String,
})

export type ValidationError = Schema.Schema.Type<typeof ValidationErrorSchema>

export const HTTPValidationErrorSchema = Schema.Struct({
  detail: Schema.optionalKey(Schema.Array(ValidationErrorSchema)),
})

export type HTTPValidationError = Schema.Schema.Type<typeof HTTPValidationErrorSchema>

export const SlackMessageRequestSchema = Schema.Struct({
  base64_message: Schema.optionalKey(Schema.String),
  channel: Schema.String,
  message: Schema.optionalKey(Schema.String),
})

export type SlackMessageRequest = Schema.Schema.Type<typeof SlackMessageRequestSchema>

export const SnsMessageRequestSchema = Schema.Struct({
  base64_message: Schema.optionalKey(Schema.String),
  message: Schema.optionalKey(Schema.String),
})

export type SnsMessageRequest = Schema.Schema.Type<typeof SnsMessageRequestSchema>

export const TwilioMessageRequestSchema = Schema.Struct({
  base64_message: Schema.optionalKey(Schema.String),
  message: Schema.optionalKey(Schema.String),
  to: Schema.String,
})

export type TwilioMessageRequest = Schema.Schema.Type<typeof TwilioMessageRequestSchema>

export const getConfigHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ authorization: Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(ConfigSchema),
})

export const getDiscordHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      channel: Schema.String,
      message: Schema.optionalKey(Schema.String),
      base64_message: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ authorization: Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Unknown),
})

export const postDiscordHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ authorization: Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(DiscordMessageRequestSchema),
  response: Schema.toStandardSchemaV1(Schema.Unknown),
})

export const getSlackHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      channel: Schema.String,
      message: Schema.optionalKey(Schema.String),
      base64_message: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ authorization: Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Unknown),
})

export const postSlackHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ authorization: Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(SlackMessageRequestSchema),
  response: Schema.toStandardSchemaV1(Schema.Unknown),
})

export const getSnsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      message: Schema.optionalKey(Schema.String),
      base64_message: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ authorization: Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Unknown),
})

export const postSnsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ authorization: Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(SnsMessageRequestSchema),
  response: Schema.toStandardSchemaV1(Schema.Unknown),
})

export const getTopicTopicNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ topic_name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      message: Schema.optionalKey(Schema.String),
      base64_message: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ authorization: Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Unknown),
})

export const getTwilioHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      to: Schema.String,
      message: Schema.optionalKey(Schema.String),
      base64_message: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ authorization: Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Unknown),
})

export const postTwilioHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ authorization: Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(TwilioMessageRequestSchema),
  response: Schema.toStandardSchemaV1(Schema.Unknown),
})
