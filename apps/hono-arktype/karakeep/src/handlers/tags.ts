import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { TagIdSchema, CursorSchema } from '../components'

export const tagsHandler = new Hono()
  .get(
    '/tags',
    sValidator(
      'query',
      type({
        'nameContains?': 'string',
        'sort?': "'name' | 'usage' | 'relevance'",
        'attachedBy?': "'ai' | 'human' | 'none'",
        'cursor?': 'string',
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/tags', sValidator('json', type({ name: 'string' })), (c) => { throw new Error('Not implemented') })
  .get('/tags/:tagId', sValidator('param', type({ tagId: TagIdSchema })), (c) => { throw new Error('Not implemented') })
  .delete('/tags/:tagId', sValidator('param', type({ tagId: TagIdSchema })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/tags/:tagId',
    sValidator('param', type({ tagId: TagIdSchema })),
    sValidator('json', type({ 'name?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tags/:tagId/bookmarks',
    sValidator('param', type({ tagId: TagIdSchema })),
    sValidator(
      'query',
      type({
        'sortOrder?': type("'asc' | 'desc'").describe(
          "Sort order by creation date. Defaults to 'desc'.",
        ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .describe('Maximum number of items to return per page.'),
        'cursor?': CursorSchema,
        'includeContent?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe(
            "If set to true, the bookmark's full content (HTML, text, etc.) will be included in the response. Set to false for lighter responses when only metadata is needed.",
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
