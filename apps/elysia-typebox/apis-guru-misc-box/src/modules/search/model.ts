import { t, type UnwrapSchema } from 'elysia'
import {
  MetadataFilterSchema,
  SearchResultsSchema,
  SearchResultsWithSharedLinksSchema,
} from '../../components/schemas'

export const SearchModel = {
  get_searchQuery: t.Object({
    query: t.Optional(t.String()),
    scope: t.Optional(
      t.UnionEnum(['user_content', 'enterprise_content'], { default: 'user_content' }),
    ),
    file_extensions: t.Optional(t.Array(t.String())),
    created_at_range: t.Optional(t.Array(t.String())),
    updated_at_range: t.Optional(t.Array(t.String())),
    size_range: t.Optional(t.Array(t.Integer({ maximum: 9007199254740991 }))),
    owner_user_ids: t.Optional(t.Array(t.String())),
    recent_updater_user_ids: t.Optional(t.Array(t.String())),
    ancestor_folder_ids: t.Optional(t.Array(t.String())),
    content_types: t.Optional(
      t.Array(
        t.UnionEnum(['name', 'description', 'file_content', 'comments', 'tag'], {
          default: undefined,
        }),
      ),
    ),
    type: t.Optional(t.UnionEnum(['file', 'folder', 'web_link'], { default: undefined })),
    trash_content: t.Optional(
      t.UnionEnum(['non_trashed_only', 'trashed_only'], { default: 'non_trashed_only' }),
    ),
    mdfilters: t.Optional(
      t.Array(MetadataFilterSchema, {
        minItems: 1,
        maxItems: 1,
        description:
          'A list of metadata templates to filter the search results by.\n\nRequired unless `query` parameter is defined.',
      }),
    ),
    sort: t.Optional(t.UnionEnum(['modified_at', 'relevance'], { default: 'relevance' })),
    direction: t.Optional(t.UnionEnum(['DESC', 'ASC'], { default: 'DESC' })),
    limit: t.Optional(t.Integer({ format: 'int64', maximum: 200, default: 30 })),
    include_recent_shared_links: t.Optional(t.Boolean({ default: false })),
    fields: t.Optional(t.Array(t.String())),
    offset: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991, default: 0 })),
  }),
  get_searchResponse200: t.Union([SearchResultsSchema, SearchResultsWithSharedLinksSchema]),
} as const

export type SearchModel = { [k in keyof typeof SearchModel]: UnwrapSchema<(typeof SearchModel)[k]> }
