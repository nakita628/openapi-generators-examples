import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { ValidateAccountNameRequestSchema } from '../components'

export const accountNameValidationHandler = new Hono().post(
  '/account-name-validation',
  sValidator(
    'header',
    z.object({
      authorization: z
        .string()
        .meta({
          examples: [
            'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
          ],
        }),
      'revolut-api-timestamp': z
        .string()
        .meta({ examples: ['1783616701644'] })
        .exactOptional(),
      'revolut-api-signature': z
        .string()
        .meta({
          examples: [
            'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
          ],
        })
        .exactOptional(),
    }),
  ),
  sValidator('json', ValidateAccountNameRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
