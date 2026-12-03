import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { SophosPostureProviderUpdateRequestSchema } from '../components'

export const sophosPostureProvidersHandler = new Hono()
  .get(
    '/sophos_posture_providers',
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
  .get('/sophos_posture_providers/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/sophos_posture_providers/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', SophosPostureProviderUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/sophos_posture_providers/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/sophos_posture_providers/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', SophosPostureProviderUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
