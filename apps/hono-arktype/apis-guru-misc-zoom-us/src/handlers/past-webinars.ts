import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const pastWebinarsHandler = new Hono()
  .get(
    '/past_webinars/:WebinarUUID/absentees',
    sValidator('param', type({ WebinarUUID: 'string' })),
    sValidator(
      'query',
      type({
        'occurrence_id?': 'string',
        'page_size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 300'),
        'next_page_token?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/past_webinars/:webinarId/files',
    sValidator('param', type({ webinarId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/past_webinars/:webinarId/instances',
    sValidator(
      'param',
      type({
        webinarId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/past_webinars/:webinarId/participants',
    sValidator('param', type({ webinarId: 'string' })),
    sValidator(
      'query',
      type({
        'page_size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 300'),
        'next_page_token?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/past_webinars/:webinarId/polls',
    sValidator('param', type({ webinarId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/past_webinars/:webinarId/qa',
    sValidator('param', type({ webinarId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
