import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { CreateIpConnectionRequestSchema, UpdateIpConnectionRequestSchema } from '../components'

export const ipConnectionsHandler = new Hono()
  .get(
    '/ip_connections',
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
        'filter[outbound.outbound_voice_profile_id]?': 'string',
        'sort?': "'created_at' | 'connection_name' | 'active'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/ip_connections', sValidator('json', CreateIpConnectionRequestSchema), (c) => { throw new Error('Not implemented') })
  .get('/ip_connections/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .delete('/ip_connections/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/ip_connections/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', UpdateIpConnectionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
