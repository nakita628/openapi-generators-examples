import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { BookmarkIdSchema, ListIdSchema, CursorSchema } from '../components'

export const listsHandler = new Hono()
  .get('/lists', (c) => { throw new Error('Not implemented') })
  .post(
    '/lists',
    sValidator(
      'json',
      type({
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        'description?': type('string')
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters')),
        icon: 'string',
        'type?': "'manual' | 'smart'",
        'query?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'parentId?': 'string | null',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/lists/:listId', sValidator('param', type({ listId: ListIdSchema })), (c) => { throw new Error('Not implemented') })
  .delete('/lists/:listId', sValidator('param', type({ listId: ListIdSchema })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/lists/:listId',
    sValidator('param', type({ listId: ListIdSchema })),
    sValidator(
      'json',
      type({
        'name?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        'description?': type(
          type('string')
            .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
            .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters')),
        ).or('null'),
        'icon?': 'string',
        'parentId?': 'string | null',
        'query?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'public?': 'boolean',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/lists/:listId/bookmarks',
    sValidator('param', type({ listId: ListIdSchema })),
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
  .put(
    '/lists/:listId/bookmarks/:bookmarkId',
    sValidator('param', type({ listId: ListIdSchema, bookmarkId: BookmarkIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/lists/:listId/bookmarks/:bookmarkId',
    sValidator('param', type({ listId: ListIdSchema, bookmarkId: BookmarkIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
