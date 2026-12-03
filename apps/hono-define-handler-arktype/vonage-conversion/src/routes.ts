import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const DeliveredParamsSchema = type('true | false | 0 | 1')
export const MessageIdParamsSchema = type('string')
export const TimestampParamsSchema = type('string')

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
  query: {
    '~standard': type({
      'message-id': 'string',
      delivered: 'true | false | 0 | 1',
      timestamp: 'string',
    })['~standard'],
  },
})

export const postVoiceHandler = defineHandler({
  query: {
    '~standard': type({
      'message-id': 'string',
      delivered: 'true | false | 0 | 1',
      timestamp: 'string',
    })['~standard'],
  },
})
