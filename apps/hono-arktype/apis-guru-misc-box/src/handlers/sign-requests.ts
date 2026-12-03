import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { SignRequestCreateRequestSchema } from '../components'

export const signRequestsHandler = new Hono()
  .get(
    '/sign_requests',
    sValidator(
      'query',
      type({
        'marker?': 'string',
        'limit?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/sign_requests', sValidator('json', SignRequestCreateRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/sign_requests/:sign_request_id',
    sValidator('param', type({ sign_request_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sign_requests/:sign_request_id/cancel',
    sValidator('param', type({ sign_request_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sign_requests/:sign_request_id/resend',
    sValidator('param', type({ sign_request_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
