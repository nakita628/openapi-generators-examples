import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { ValidateAccountNameRequestSchema } from '../components'

export const accountNameValidationHandler = new Hono().post(
  '/account-name-validation',
  sValidator(
    'header',
    v.object({
      authorization: v.pipe(
        v.string(),
        v.metadata({
          examples: [
            'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
          ],
        }),
      ),
      'revolut-api-timestamp': v.optional(
        v.pipe(v.string(), v.metadata({ examples: ['1783616701644'] })),
      ),
      'revolut-api-signature': v.optional(
        v.pipe(
          v.string(),
          v.metadata({
            examples: [
              'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
            ],
          }),
        ),
      ),
    }),
  ),
  sValidator('json', ValidateAccountNameRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
