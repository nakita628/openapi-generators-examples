import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    v.partial(
      v.object({
        alt: v.picklist(['csv', 'json']),
        fields: v.string(),
        key: v.string(),
        oauth_token: v.string(),
        prettyPrint: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        quotaUser: v.string(),
        userIp: v.string(),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
