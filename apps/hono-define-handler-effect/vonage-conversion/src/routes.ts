import { defineHandler } from 'hono/factory'
import { Schema } from 'effect'

export const DeliveredParamsSchema = Schema.Literals([true, false, 0, 1])
export const MessageIdParamsSchema = Schema.String
export const TimestampParamsSchema = Schema.String

export const ApiKeySecurityScheme = {
  description:
    'You can find your API key in your [account overview](https://dashboard.nexmo.com/account-overview)',
  in: 'query',
  name: 'api_key',
  type: 'apiKey',
}
export const ApiSecretSecurityScheme = {
  description:
    'You can find your API secret in your [account overview](https://dashboard.nexmo.com/account-overview)',
  in: 'query',
  name: 'api_secret',
  type: 'apiKey',
}
export const ApiSigSecurityScheme = {
  description:
    'The hash of the request parameters in alphabetical order, a timestamp and the signature secret. For example: `sig=SIGNATURE`',
  in: 'query',
  name: 'sig',
  type: 'apiKey',
}

export const postSmsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      'message-id': Schema.String,
      delivered: Schema.Literals([true, false, 0, 1]),
      timestamp: Schema.String,
    }),
  ),
})

export const postVoiceHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      'message-id': Schema.String,
      delivered: Schema.Literals([true, false, 0, 1]),
      timestamp: Schema.String,
    }),
  ),
})
