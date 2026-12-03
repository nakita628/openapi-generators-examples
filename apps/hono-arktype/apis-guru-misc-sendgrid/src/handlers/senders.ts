import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { SenderIdRequestSchema } from '../components'

export const sendersHandler = new Hono()
  .get('/senders', sValidator('header', type({ 'on-behalf-of?': 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/senders',
    sValidator('header', type({ 'on-behalf-of?': 'string' })),
    sValidator(
      'json',
      type(SenderIdRequestSchema).and(
        type({
          'from?': type({ email: 'unknown' }),
          'reply_to?': type({ email: 'unknown' }),
          nickname: 'unknown',
          address: 'unknown',
          city: 'unknown',
          country: 'unknown',
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/senders/:sender_id',
    sValidator(
      'param',
      type({
        sender_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('header', type({ 'on-behalf-of?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/senders/:sender_id',
    sValidator(
      'param',
      type({
        sender_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('header', type({ 'on-behalf-of?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/senders/:sender_id',
    sValidator(
      'param',
      type({
        sender_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('header', type({ 'on-behalf-of?': 'string' })),
    sValidator('json', SenderIdRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/senders/:sender_id/resend_verification',
    sValidator(
      'param',
      type({
        sender_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('header', type({ 'on-behalf-of?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
