import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { TransferRequestSchema } from '../components'

export const transferHandler = new Hono().post(
  '/transfer',
  tbValidator(
    'header',
    Type.Object({
      authorization: Type.String({
        examples: [
          'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
        ],
      }),
      'revolut-api-timestamp': Type.Optional(Type.String({ examples: ['1783616701644'] })),
      'revolut-api-signature': Type.Optional(
        Type.String({
          examples: [
            'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
          ],
        }),
      ),
    }),
  ),
  tbValidator('json', TransferRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
