import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { TagIdSchema, CursorSchema } from '../components'

export const tagsHandler = new Hono()
  .get(
    '/tags',
    sValidator(
      'query',
      v.object({
        nameContains: v.optional(v.string()),
        sort: v.optional(v.picklist(['name', 'usage', 'relevance']), 'usage'),
        attachedBy: v.optional(v.picklist(['ai', 'human', 'none'])),
        cursor: v.optional(v.string()),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/tags', sValidator('json', v.object({ name: v.string() })), (c) => { throw new Error('Not implemented') })
  .get('/tags/:tagId', sValidator('param', v.object({ tagId: TagIdSchema })), (c) => { throw new Error('Not implemented') })
  .delete('/tags/:tagId', sValidator('param', v.object({ tagId: TagIdSchema })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/tags/:tagId',
    sValidator('param', v.object({ tagId: TagIdSchema })),
    sValidator('json', v.partial(v.object({ name: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tags/:tagId/bookmarks',
    sValidator('param', v.object({ tagId: TagIdSchema })),
    sValidator(
      'query',
      v.object({
        sortOrder: v.pipe(
          v.optional(v.picklist(['asc', 'desc']), 'desc'),
          v.description("Sort order by creation date. Defaults to 'desc'."),
        ),
        limit: v.optional(
          v.pipe(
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
        ),
        cursor: v.optional(CursorSchema),
        includeContent: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.description(
            "If set to true, the bookmark's full content (HTML, text, etc.) will be included in the response. Set to false for lighter responses when only metadata is needed.",
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
