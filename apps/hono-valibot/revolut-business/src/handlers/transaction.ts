import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const transactionHandler = new Hono().get(
  '/transaction/:id',
  sValidator('param', v.object({ id: v.string() })),
  sValidator('query', v.partial(v.object({ id_type: v.literal('request_id') }))),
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
  (c) => { throw new Error('Not implemented') },
)
