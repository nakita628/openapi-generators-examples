import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { SantaPostureProviderUpdateRequestSchema } from '../components'

export const santaPostureProvidersHandler = new Hono()
  .get(
    '/santa_posture_providers',
    sValidator(
      'query',
      v.partial(
        v.object({
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(100),
          ),
          page_cursor: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/santa_posture_providers/:id', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/santa_posture_providers/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('json', SantaPostureProviderUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/santa_posture_providers/:id',
    sValidator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/santa_posture_providers/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('json', SantaPostureProviderUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
