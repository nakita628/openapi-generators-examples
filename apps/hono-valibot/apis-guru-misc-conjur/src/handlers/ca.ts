import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { AccountNameSchema } from '../components'

export const caHandler = new Hono().post(
  '/ca/:account/:service_id/sign',
  sValidator(
    'param',
    v.object({
      account: AccountNameSchema,
      service_id: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1)),
        v.metadata({ examples: ['ca-service'] }),
      ),
    }),
  ),
  sValidator(
    'header',
    v.partial(
      v.object({
        'x-request-id': v.pipe(v.string(), v.regex(/^[a-zA-Z\d-]{1,255}$/)),
        accept: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.metadata({ examples: ['application/x-pem-file'] }),
        ),
      }),
    ),
  ),
  sValidator('form', v.object({ csr: v.string(), ttl: v.string() })),
  (c) => { throw new Error('Not implemented') },
)
