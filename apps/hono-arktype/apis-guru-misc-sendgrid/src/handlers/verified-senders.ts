import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { VerifiedSenderRequestSchemaSchema } from '../components'

export const verifiedSendersHandler = new Hono()
  .get(
    '/verified_senders',
    sValidator(
      'query',
      type({
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'lastSeenID?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'id?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/verified_senders', sValidator('json', VerifiedSenderRequestSchemaSchema), (c) => { throw new Error('Not implemented') })
  .get('/verified_senders/domains', (c) => { throw new Error('Not implemented') })
  .post('/verified_senders/resend/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .get('/verified_senders/steps_completed', (c) => { throw new Error('Not implemented') })
  .get('/verified_senders/verify/:token', sValidator('param', type({ token: 'string' })), (c) => { throw new Error('Not implemented') })
  .delete('/verified_senders/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/verified_senders/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', VerifiedSenderRequestSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
