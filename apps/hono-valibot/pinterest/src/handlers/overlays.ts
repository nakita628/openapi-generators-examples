import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { OverlayCreateSchema, OverlayUpdateSchema } from '../components'

export const overlaysHandler = new Hono()
  .get(
    '/overlays',
    sValidator(
      'query',
      v.object({
        bookmark: v.optional(v.string()),
        page_size: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(250),
            ),
            '25',
          ),
          v.metadata({ default: 25 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/overlays', sValidator('json', OverlayCreateSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/overlays/:id',
    sValidator('param', v.object({ id: v.pipe(v.string(), v.regex(/^\d+$/)) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/overlays/:id',
    sValidator('param', v.object({ id: v.pipe(v.string(), v.regex(/^\d+$/)) })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/overlays/:id',
    sValidator('param', v.object({ id: v.pipe(v.string(), v.regex(/^\d+$/)) })),
    sValidator('json', OverlayUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
