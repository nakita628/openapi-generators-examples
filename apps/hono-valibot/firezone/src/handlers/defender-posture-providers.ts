import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { DefenderPostureProviderUpdateRequestSchema } from '../components'

export const defenderPostureProvidersHandler = new Hono()
  .get(
    '/defender_posture_providers/:id',
    sValidator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/defender_posture_providers/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('json', DefenderPostureProviderUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/defender_posture_providers/:id',
    sValidator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/defender_posture_providers/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('json', DefenderPostureProviderUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/defender_posture_providers',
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
