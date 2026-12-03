import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { CreateFqdnConnectionRequestSchema, UpdateFqdnConnectionRequestSchema } from '../components'

export const fqdnConnectionsHandler = new Hono()
  .get(
    '/fqdn_connections',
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
        'filter[connection_name][contains]?': 'string',
        'sort?': "'created_at' | 'connection_name' | 'active'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/fqdn_connections', sValidator('json', CreateFqdnConnectionRequestSchema), (c) => { throw new Error('Not implemented') })
  .get('/fqdn_connections/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .delete('/fqdn_connections/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/fqdn_connections/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', UpdateFqdnConnectionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
