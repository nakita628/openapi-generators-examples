import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  MetadataFilterSchema,
  SearchResultsSchema,
  SearchResultsWithSharedLinksSchema,
} from '../components'

const t = initTRPC.create()

export const searchRouter = t.router({
  getSearch: t.procedure
    .input(
      type({
        'query?': 'string',
        'scope?': "'user_content' | 'enterprise_content'",
        'file_extensions?': 'string[]',
        'created_at_range?': 'string[]',
        'updated_at_range?': 'string[]',
        'size_range?': 'number.integer[]',
        'owner_user_ids?': 'string[]',
        'recent_updater_user_ids?': 'string[]',
        'ancestor_folder_ids?': 'string[]',
        'content_types?': type(
          "'name' | 'description' | 'file_content' | 'comments' | 'tag'",
        ).array(),
        'type?': "'file' | 'folder' | 'web_link'",
        'trash_content?': "'non_trashed_only' | 'trashed_only'",
        'mdfilters?': type(type(MetadataFilterSchema).array())
          .and(type('unknown[] == 1'))
          .describe(
            'A list of metadata templates to filter the search results by.\n\nRequired unless `query` parameter is defined.',
          ),
        'sort?': "'modified_at' | 'relevance'",
        'direction?': "'DESC' | 'ASC'",
        'limit?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data <= 200n || ctx.mustBe('at most 200')),
        'include_recent_shared_links?': 'boolean',
        'fields?': 'string[]',
        'offset?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(type(SearchResultsSchema).or(SearchResultsWithSharedLinksSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
