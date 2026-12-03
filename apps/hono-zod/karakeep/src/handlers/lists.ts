import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { BookmarkIdSchema, ListIdSchema, CursorSchema } from '../components'

export const listsHandler = new Hono()
  .get('/lists', (c) => { throw new Error('Not implemented') })
  .post(
    '/lists',
    sValidator(
      'json',
      z.object({
        name: z.string().min(1).max(100),
        description: z.string().min(0).max(500).exactOptional(),
        icon: z.string(),
        type: z.enum(['manual', 'smart']).default('manual').exactOptional(),
        query: z.string().min(1).exactOptional(),
        parentId: z.string().nullable().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/lists/:listId', sValidator('param', z.object({ listId: ListIdSchema })), (c) => { throw new Error('Not implemented') })
  .delete('/lists/:listId', sValidator('param', z.object({ listId: ListIdSchema })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/lists/:listId',
    sValidator('param', z.object({ listId: ListIdSchema })),
    sValidator(
      'json',
      z.object({
        name: z.string().min(1).max(100).exactOptional(),
        description: z.string().min(0).max(500).nullable().exactOptional(),
        icon: z.string().exactOptional(),
        parentId: z.string().nullable().exactOptional(),
        query: z.string().min(1).exactOptional(),
        public: z.boolean().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/lists/:listId/bookmarks',
    sValidator('param', z.object({ listId: ListIdSchema })),
    sValidator(
      'query',
      z.object({
        sortOrder: z
          .enum(['asc', 'desc'])
          .default('desc')
          .meta({ description: "Sort order by creation date. Defaults to 'desc'." })
          .exactOptional(),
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
        includeContent: z
          .stringbool()
          .default(false)
          .meta({
            description:
              "If set to true, the bookmark's full content (HTML, text, etc.) will be included in the response. Set to false for lighter responses when only metadata is needed.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/lists/:listId/bookmarks/:bookmarkId',
    sValidator('param', z.object({ listId: ListIdSchema, bookmarkId: BookmarkIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/lists/:listId/bookmarks/:bookmarkId',
    sValidator('param', z.object({ listId: ListIdSchema, bookmarkId: BookmarkIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
