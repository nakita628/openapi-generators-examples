import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    z.object({
      alt: z.enum(['csv', 'json']).exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      userIp: z.string().exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
