import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { SentinelOnePostureProviderUpdateRequestSchema } from '../components'

export const sentinelonePostureProvidersHandler = new Hono()
  .get(
    '/sentinelone_posture_providers',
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
    '/sentinelone_posture_providers/:id',
    sValidator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/sentinelone_posture_providers/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('json', SentinelOnePostureProviderUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sentinelone_posture_providers/:id',
    sValidator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/sentinelone_posture_providers/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('json', SentinelOnePostureProviderUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
