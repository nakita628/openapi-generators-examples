import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { SophosPostureProviderUpdateRequestSchema } from '../components'

export const sophosPostureProvidersHandler = new Hono()
  .get(
    '/sophos_posture_providers',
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
  .get(
    '/sophos_posture_providers/:id',
    sValidator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/sophos_posture_providers/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('json', SophosPostureProviderUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sophos_posture_providers/:id',
    sValidator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/sophos_posture_providers/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('json', SophosPostureProviderUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
