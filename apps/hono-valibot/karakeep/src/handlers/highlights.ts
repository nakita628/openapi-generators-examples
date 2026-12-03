import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { HighlightIdSchema, CursorSchema } from '../components'

export const highlightsHandler = new Hono()
  .get(
    '/highlights',
    sValidator(
      'query',
      v.partial(
        v.object({
          limit: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.description('Maximum number of items to return per page.'),
          ),
          cursor: CursorSchema,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/highlights',
    sValidator(
      'json',
      v.object({
        bookmarkId: v.string(),
        startOffset: v.number(),
        endOffset: v.number(),
        color: v.optional(v.picklist(['yellow', 'red', 'green', 'blue']), 'yellow'),
        text: v.nullable(v.string()),
        prefix: v.optional(v.nullable(v.string())),
        suffix: v.optional(v.nullable(v.string())),
        note: v.nullable(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/highlights/:highlightId',
    sValidator('param', v.object({ highlightId: HighlightIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/highlights/:highlightId',
    sValidator('param', v.object({ highlightId: HighlightIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/highlights/:highlightId',
    sValidator('param', v.object({ highlightId: HighlightIdSchema })),
    sValidator(
      'json',
      v.partial(
        v.object({
          color: v.picklist(['yellow', 'red', 'green', 'blue']),
          note: v.nullable(v.string()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
