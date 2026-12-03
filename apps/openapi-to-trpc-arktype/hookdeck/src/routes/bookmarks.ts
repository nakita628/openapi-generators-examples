import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  BookmarkPaginatedResultSchema,
  BookmarkSchema,
  DeletedBookmarkResponseSchema,
  EventArraySchema,
  OperatorsSchema,
  RawBodySchema,
} from '../components'

const t = initTRPC.create()

export const bookmarksRouter = t.router({
  getBookmarks: t.procedure
    .input(
      type({
        'id?': type(
          type('string')
            .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
            .describe('Bookmark ID'),
        )
          .or(
            type(
              type('string')
                .narrow(
                  (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
                )
                .describe('Bookmark ID'),
            ).array(),
          )
          .describe('Filter by bookmark IDs'),
        'name?': type(
          type('string')
            .and(/^[A-z0-9-_]+$/)
            .narrow((data, ctx) => [...data].length <= 155 || ctx.mustBe('at most 155 characters'))
            .describe('Bookmark name'),
        )
          .or(
            type(
              type('string')
                .and(/^[A-z0-9-_]+$/)
                .narrow(
                  (data, ctx) => [...data].length <= 155 || ctx.mustBe('at most 155 characters'),
                )
                .describe('Bookmark name'),
            ).array(),
          )
          .describe('Filter by bookmark name'),
        'webhook_id?': type(
          type('string')
            .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
            .describe('Connection ID'),
        )
          .or(
            type(
              type('string')
                .narrow(
                  (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
                )
                .describe('Connection ID'),
            ).array(),
          )
          .describe('Filter by associated connection ID'),
        'event_data_id?': type(
          type('string')
            .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
            .describe('Event Data ID'),
        )
          .or(
            type(
              type('string')
                .narrow(
                  (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
                )
                .describe('Event Data ID'),
            ).array(),
          )
          .describe('Filter by associated event data ID'),
        'label?': type(
          type('string')
            .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
            .describe('Bookmark label'),
        )
          .or(
            type(
              type('string')
                .narrow(
                  (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
                )
                .describe('Bookmark label'),
            ).array(),
          )
          .describe('Filter by label'),
        'last_used_at?': type(
          type(
            type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          )
            .or('null')
            .describe('Last used date'),
        )
          .or(OperatorsSchema)
          .describe('Filter by last used date'),
        'order_by?': type("'created_at'")
          .or(type("'created_at'[]").and(type('unknown[] == 2')))
          .describe('Sort key(s)'),
        'dir?': type("'asc' | 'desc'")
          .or(type(type("'asc' | 'desc'").array()).and(type('unknown[] == 2')))
          .describe('Sort direction(s)'),
        'limit?': type('number.integer >= 0 & number.integer <= 255').describe('Result set size'),
        'next?': type('string')
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('The ID to provide in the query to get the next set of results'),
        'prev?': type('string')
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('The ID to provide in the query to get the previous set of results'),
      }),
    )
    .output(BookmarkPaginatedResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBookmarks: t.procedure
    .input(
      type({
        event_data_id: type('string')
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('ID of the event data to bookmark'),
        webhook_id: type('string')
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('ID of the associated connection'),
        label: type('string')
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('Descriptive name of the bookmark'),
        'name?': type('string')
          .and(/^[A-z0-9-_]+$/)
          .narrow((data, ctx) => [...data].length <= 155 || ctx.mustBe('at most 155 characters'))
          .describe('A unique, human-friendly name for the bookmark'),
        '+': 'reject',
      }),
    )
    .output(BookmarkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBookmarksId: t.procedure
    .input(type({ id: type('string').describe('Bookmark ID') }))
    .output(BookmarkSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBookmarksId: t.procedure
    .input(
      type({
        id: type('string').describe('Bookmark ID'),
        'event_data_id?': type('string')
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('ID of the event data to bookmark'),
        'webhook_id?': type('string')
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('ID of the associated connection'),
        'label?': type('string')
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('Descriptive name of the bookmark'),
        'name?': type('string')
          .and(/^[A-z0-9-_]+$/)
          .narrow((data, ctx) => [...data].length <= 155 || ctx.mustBe('at most 155 characters'))
          .describe('A unique, human-friendly name for the bookmark'),
      }),
    )
    .output(BookmarkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBookmarksId: t.procedure
    .input(type({ id: type('string').describe('Bookmark ID') }))
    .output(DeletedBookmarkResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBookmarksIdRawBody: t.procedure
    .input(type({ id: type('string').describe('Bookmark ID') }))
    .output(RawBodySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBookmarksIdTrigger: t.procedure
    .input(
      type({
        id: type('string').describe('Bookmark ID'),
        'target?': type("'http' | 'cli'").describe('Bookmark target'),
      }),
    )
    .output(EventArraySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
