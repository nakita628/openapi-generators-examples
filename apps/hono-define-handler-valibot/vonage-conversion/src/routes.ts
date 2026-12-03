import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const DeliveredParamsSchema = v.union([
  v.literal(true),
  v.literal(false),
  v.literal(0),
  v.literal(1),
])
export const MessageIdParamsSchema = v.string()
export const TimestampParamsSchema = v.string()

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
  query: v.object({
    'message-id': v.string(),
    delivered: v.union([v.literal(true), v.literal(false), v.literal(0), v.literal(1)]),
    timestamp: v.string(),
  }),
})

export const postVoiceHandler = defineHandler({
  query: v.object({
    'message-id': v.string(),
    delivered: v.union([v.literal(true), v.literal(false), v.literal(0), v.literal(1)]),
    timestamp: v.string(),
  }),
})
