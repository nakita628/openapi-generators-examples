import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { CursorSchema, PaginatedBookmarksSchema, TagIdSchema, TagSchema } from '../components'

const t = initTRPC.create()

export const tagsRouter = t.router({
  getTags: t.procedure
    .input(
      type({
        'nameContains?': 'string',
        'sort?': "'name' | 'usage' | 'relevance'",
        'attachedBy?': "'ai' | 'human' | 'none'",
        'cursor?': 'string',
        'limit?': 'number.integer >= 1',
      }),
    )
    .output(
      type({
        tags: type(TagSchema).array(),
        nextCursor: type('string | null').describe(
          'Cursor for the next page, or null if no more results.',
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTags: t.procedure
    .input(type({ name: 'string' }))
    .output(type({ id: 'string', name: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTagsTagId: t.procedure
    .input(type({ tagId: TagIdSchema }))
    .output(TagSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTagsTagId: t.procedure.input(type({ tagId: TagIdSchema })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchTagsTagId: t.procedure
    .input(type({ tagId: TagIdSchema, 'name?': 'string' }))
    .output(type({ id: 'string', name: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTagsTagIdBookmarks: t.procedure
    .input(
      type({
        tagId: TagIdSchema,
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
})
