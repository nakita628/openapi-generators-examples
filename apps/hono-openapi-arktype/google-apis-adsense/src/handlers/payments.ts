import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { PaymentsSchema } from '../components'

export const paymentsHandler = new Hono().get(
  '/payments',
  describeRoute({
    description: 'List the payments for this AdSense account.',
    operationId: 'adsense.payments.list',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(PaymentsSchema) } },
        description: 'Successful response',
      },
    },
    security: [
      {
        Oauth2: ['https://www.googleapis.com/auth/adsense'],
        Oauth2c: ['https://www.googleapis.com/auth/adsense'],
      },
      {
        Oauth2: ['https://www.googleapis.com/auth/adsense.readonly'],
        Oauth2c: ['https://www.googleapis.com/auth/adsense.readonly'],
      },
    ],
    tags: ['payments'],
  }),
  validator(
    'query',
    type({
      'alt?': "'csv' | 'json'",
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'userIp?': 'string',
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
