import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const DeliveredParamsSchema = z.union([
  z.literal(true),
  z.literal(false),
  z.literal(0),
  z.literal(1),
])
export const MessageIdParamsSchema = z.string()
export const TimestampParamsSchema = z.string()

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
  query: z.object({
    'message-id': z.string(),
    delivered: z.union([z.literal(true), z.literal(false), z.literal(0), z.literal(1)]),
    timestamp: z.string(),
  }),
})

export const postVoiceHandler = defineHandler({
  query: z.object({
    'message-id': z.string(),
    delivered: z.union([z.literal(true), z.literal(false), z.literal(0), z.literal(1)]),
    timestamp: z.string(),
  }),
})
