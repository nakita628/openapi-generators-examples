import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { UpdateShortCodeRequestSchema } from '../components'

export const shortCodesHandler = new Hono()
  .get(
    '/short_codes',
    sValidator(
      'query',
      type({
        'page[number]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'page[size]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 250'),
        'filter[messaging_profile_id]?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/short_codes/:id', sValidator('param', type({ id: 'string.uuid' })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/short_codes/:id',
    sValidator('param', type({ id: 'string.uuid' })),
    sValidator('json', UpdateShortCodeRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
