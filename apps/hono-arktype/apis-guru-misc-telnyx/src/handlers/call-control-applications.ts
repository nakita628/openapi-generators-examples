import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  CreateCallControlApplicationRequestSchema,
  UpdateCallControlApplicationRequestSchema,
} from '../components'

export const callControlApplicationsHandler = new Hono()
  .get(
    '/call_control_applications',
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
        'filter[application_name][contains]?': 'string',
        'filter[outbound_voice_profile_id]?': 'string',
        'sort?': "'created_at' | 'connection_name' | 'active'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/call_control_applications',
    sValidator('json', CreateCallControlApplicationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/call_control_applications/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .delete('/call_control_applications/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/call_control_applications/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', UpdateCallControlApplicationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
