import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  BookmarkIdSchema,
  CursorSchema,
  ListIdSchema,
  ListSchema,
  PaginatedBookmarksSchema,
} from '../components'

const t = initTRPC.create()

export const listsRouter = t.router({
  getLists: t.procedure.output(type({ lists: type(ListSchema).array() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postLists: t.procedure
    .input(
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
    )
    .output(ListSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getListsListId: t.procedure
    .input(type({ listId: ListIdSchema }))
    .output(ListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteListsListId: t.procedure.input(type({ listId: ListIdSchema })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchListsListId: t.procedure
    .input(
      type({
        listId: ListIdSchema,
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
    )
    .output(ListSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getListsListIdBookmarks: t.procedure
    .input(
      type({
        listId: ListIdSchema,
        'sortOrder?': type("'asc' | 'desc'").describe(
          "Sort order by creation date. Defaults to 'desc'.",
        ),
        'limit?': type('number').describe('Maximum number of items to return per page.'),
        'cursor?': CursorSchema,
        'includeContent?': type('boolean').describe(
          "If set to true, the bookmark's full content (HTML, text, etc.) will be included in the response. Set to false for lighter responses when only metadata is needed.",
        ),
      }),
    )
    .output(PaginatedBookmarksSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putListsListIdBookmarksBookmarkId: t.procedure
    .input(type({ listId: ListIdSchema, bookmarkId: BookmarkIdSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteListsListIdBookmarksBookmarkId: t.procedure
    .input(type({ listId: ListIdSchema, bookmarkId: BookmarkIdSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
