import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { SantaPostureProviderUpdateRequestSchema } from '../components'

export const santaPostureProvidersHandler = new Hono()
  .get(
    '/santa_posture_providers',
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
  .get('/santa_posture_providers/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/santa_posture_providers/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('json', SantaPostureProviderUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/santa_posture_providers/:id',
    sValidator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/santa_posture_providers/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('json', SantaPostureProviderUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
