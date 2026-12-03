import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { SpecialEventFieldsSchema, SpecialEventSchema } from '../components'

export const specialEventsHandler = new Hono()
  .get(
    '/special-events',
    sValidator(
      'query',
      type({
        'startDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'endDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 30'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/special-events', sValidator('json', SpecialEventSchema), (c) => { throw new Error('Not implemented') })
  .get('/special-events/:eventId', sValidator('param', type({ eventId: 'string.uuid' })), (c) => { throw new Error('Not implemented') })
  .delete(
    '/special-events/:eventId',
    sValidator('param', type({ eventId: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/special-events/:eventId',
    sValidator('param', type({ eventId: 'string.uuid' })),
    sValidator('json', SpecialEventFieldsSchema),
    (c) => { throw new Error('Not implemented') },
  )
