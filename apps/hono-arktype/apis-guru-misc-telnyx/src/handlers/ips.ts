import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { CreateIpRequestSchema, UpdateIpRequestSchema } from '../components'

export const ipsHandler = new Hono()
  .get(
    '/ips',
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
        'filter[ip_address]?': 'string',
        'filter[port]?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/ips', sValidator('json', CreateIpRequestSchema), (c) => { throw new Error('Not implemented') })
  .get('/ips/:id', sValidator('param', type({ id: 'string.uuid' })), (c) => { throw new Error('Not implemented') })
  .delete('/ips/:id', sValidator('param', type({ id: 'string.uuid' })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/ips/:id',
    sValidator('param', type({ id: 'string.uuid' })),
    sValidator('json', UpdateIpRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
