import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { SantaPostureProviderUpdateRequestSchema } from '../components'

export const santaPostureProvidersHandler = new Hono()
  .get(
    '/santa_posture_providers',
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
  .get('/santa_posture_providers/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/santa_posture_providers/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', SantaPostureProviderUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/santa_posture_providers/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/santa_posture_providers/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', SantaPostureProviderUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
