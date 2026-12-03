import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { SophosPostureProviderUpdateRequestSchema } from '../components'

export const sophosPostureProvidersHandler = new Hono()
  .get(
    '/sophos_posture_providers',
    sValidator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .exactOptional(),
        page_cursor: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sophos_posture_providers/:id',
    sValidator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/sophos_posture_providers/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('json', SophosPostureProviderUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sophos_posture_providers/:id',
    sValidator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/sophos_posture_providers/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('json', SophosPostureProviderUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
