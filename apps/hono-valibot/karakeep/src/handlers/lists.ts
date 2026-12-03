import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { BookmarkIdSchema, ListIdSchema, CursorSchema } from '../components'

export const listsHandler = new Hono()
  .get('/lists', (c) => { throw new Error('Not implemented') })
  .post(
    '/lists',
    sValidator(
      'json',
      v.object({
        name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
        description: v.optional(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(500))),
        icon: v.string(),
        type: v.optional(v.picklist(['manual', 'smart']), 'manual'),
        query: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
        parentId: v.optional(v.nullable(v.string())),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/lists/:listId', sValidator('param', v.object({ listId: ListIdSchema })), (c) => { throw new Error('Not implemented') })
  .delete('/lists/:listId', sValidator('param', v.object({ listId: ListIdSchema })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/lists/:listId',
    sValidator('param', v.object({ listId: ListIdSchema })),
    sValidator(
      'json',
      v.partial(
        v.object({
          name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
          description: v.nullable(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(500))),
          icon: v.string(),
          parentId: v.nullable(v.string()),
          query: v.pipe(v.string(), v.minCodePoints(1)),
          public: v.boolean(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/lists/:listId/bookmarks',
    sValidator('param', v.object({ listId: ListIdSchema })),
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
  .put(
    '/lists/:listId/bookmarks/:bookmarkId',
    sValidator('param', v.object({ listId: ListIdSchema, bookmarkId: BookmarkIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/lists/:listId/bookmarks/:bookmarkId',
    sValidator('param', v.object({ listId: ListIdSchema, bookmarkId: BookmarkIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
