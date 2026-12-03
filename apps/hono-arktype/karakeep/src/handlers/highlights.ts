import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { HighlightIdSchema, CursorSchema } from '../components'

export const highlightsHandler = new Hono()
  .get(
    '/highlights',
    sValidator(
      'query',
      type({
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .describe('Maximum number of items to return per page.'),
        'cursor?': CursorSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/highlights',
    sValidator(
      'json',
      type({
        bookmarkId: 'string',
        startOffset: 'number',
        endOffset: 'number',
        'color?': "'yellow' | 'red' | 'green' | 'blue'",
        text: 'string | null',
        'prefix?': 'string | null',
        'suffix?': 'string | null',
        note: 'string | null',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/highlights/:highlightId',
    sValidator('param', type({ highlightId: HighlightIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/highlights/:highlightId',
    sValidator('param', type({ highlightId: HighlightIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/highlights/:highlightId',
    sValidator('param', type({ highlightId: HighlightIdSchema })),
    sValidator(
      'json',
      type({ 'color?': "'yellow' | 'red' | 'green' | 'blue'", 'note?': 'string | null' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
