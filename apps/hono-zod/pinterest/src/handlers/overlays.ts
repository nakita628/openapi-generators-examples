import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { OverlayCreateSchema, OverlayUpdateSchema } from '../components'

export const overlaysHandler = new Hono()
  .get(
    '/overlays',
    sValidator(
      'query',
      z.object({
        bookmark: z.string().exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .default(25)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/overlays', sValidator('json', OverlayCreateSchema), (c) => { throw new Error('Not implemented') })
  .get('/overlays/:id', sValidator('param', z.object({ id: z.string().regex(/^\d+$/) })), (c) => { throw new Error('Not implemented') })
  .delete(
    '/overlays/:id',
    sValidator('param', z.object({ id: z.string().regex(/^\d+$/) })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/overlays/:id',
    sValidator('param', z.object({ id: z.string().regex(/^\d+$/) })),
    sValidator('json', OverlayUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
