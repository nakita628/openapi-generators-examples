import { resolver } from 'hono-openapi'
import { type } from 'arktype'

export const DeliveredParamsSchema = resolver(type('true | false | 0 | 1'))
export const MessageIdParamsSchema = resolver(type('string'))
export const TimestampParamsSchema = resolver(type('string'))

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
