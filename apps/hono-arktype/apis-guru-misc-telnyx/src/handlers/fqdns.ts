import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { CreateFqdnRequestSchema, UpdateFqdnRequestSchema } from '../components'

export const fqdnsHandler = new Hono()
  .get(
    '/fqdns',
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
        'filter[connection_id]?': 'string',
        'filter[fqdn]?': 'string',
        'filter[port]?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'filter[dns_record_type]?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/fqdns', sValidator('json', CreateFqdnRequestSchema), (c) => { throw new Error('Not implemented') })
  .get('/fqdns/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .delete('/fqdns/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/fqdns/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', UpdateFqdnRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
