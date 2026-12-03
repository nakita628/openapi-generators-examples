import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  CreateCredentialConnectionRequestSchema,
  UpdateCredentialConnectionRequestSchema,
} from '../components'

export const credentialConnectionsHandler = new Hono()
  .get(
    '/credential_connections',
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
  .post(
    '/credential_connections',
    sValidator('json', CreateCredentialConnectionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/credential_connections/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .delete('/credential_connections/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/credential_connections/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', UpdateCredentialConnectionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
