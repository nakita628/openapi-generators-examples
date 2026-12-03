import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { IntunePostureProviderUpdateRequestSchema } from '../components'

export const intunePostureProvidersHandler = new Hono()
  .get('/intune_posture_providers/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/intune_posture_providers/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', IntunePostureProviderUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/intune_posture_providers/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/intune_posture_providers/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', IntunePostureProviderUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/intune_posture_providers',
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
