import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { IruPostureProviderUpdateRequestSchema } from '../components'

export const iruPostureProvidersHandler = new Hono()
  .get('/iru_posture_providers/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/iru_posture_providers/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('json', IruPostureProviderUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/iru_posture_providers/:id',
    sValidator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/iru_posture_providers/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('json', IruPostureProviderUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/iru_posture_providers',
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
