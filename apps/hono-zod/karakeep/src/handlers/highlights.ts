import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { HighlightIdSchema, CursorSchema } from '../components'

export const highlightsHandler = new Hono()
  .get(
    '/highlights',
    sValidator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ description: 'Maximum number of items to return per page.' })
          .exactOptional(),
        cursor: CursorSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/highlights',
    sValidator(
      'json',
      z.object({
        bookmarkId: z.string(),
        startOffset: z.number(),
        endOffset: z.number(),
        color: z.enum(['yellow', 'red', 'green', 'blue']).default('yellow').exactOptional(),
        text: z.string().nullable(),
        prefix: z.string().nullable().exactOptional(),
        suffix: z.string().nullable().exactOptional(),
        note: z.string().nullable(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/highlights/:highlightId',
    sValidator('param', z.object({ highlightId: HighlightIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/highlights/:highlightId',
    sValidator('param', z.object({ highlightId: HighlightIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/highlights/:highlightId',
    sValidator('param', z.object({ highlightId: HighlightIdSchema })),
    sValidator(
      'json',
      z.object({
        color: z.enum(['yellow', 'red', 'green', 'blue']).exactOptional(),
        note: z.string().nullable().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
