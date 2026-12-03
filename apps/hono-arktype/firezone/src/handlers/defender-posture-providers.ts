import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DefenderPostureProviderUpdateRequestSchema } from '../components'

export const defenderPostureProvidersHandler = new Hono()
  .get('/defender_posture_providers/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/defender_posture_providers/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', DefenderPostureProviderUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/defender_posture_providers/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/defender_posture_providers/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', DefenderPostureProviderUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/defender_posture_providers',
    sValidator(
      'query',
      type({
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'page_cursor?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
