import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { SignRequestCreateRequestSchema } from '../components'

export const signRequestsHandler = new Hono()
  .get(
    '/sign_requests',
    sValidator(
      'query',
      z.object({
        marker: z.string().exactOptional(),
        limit: z.coerce.bigint().pipe(z.int64().max(1000n)).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/sign_requests', sValidator('json', SignRequestCreateRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/sign_requests/:sign_request_id',
    sValidator('param', z.object({ sign_request_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sign_requests/:sign_request_id/cancel',
    sValidator('param', z.object({ sign_request_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sign_requests/:sign_request_id/resend',
    sValidator('param', z.object({ sign_request_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
