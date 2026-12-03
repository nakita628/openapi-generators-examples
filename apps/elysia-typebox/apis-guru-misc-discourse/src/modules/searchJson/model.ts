import { t, type UnwrapSchema } from 'elysia'

export const SearchJsonModel = {
  searchQuery: t.Object({
    q: t.Optional(t.String()),
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  searchResponse200: t.Object(
    {
      categories: t.Array(t.Unknown()),
      grouped_search_result: t.Object(
        {
          can_create_topic: t.Boolean(),
          category_ids: t.Array(t.Unknown()),
          error: t.Union([t.String(), t.Null()]),
          group_ids: t.Array(t.Unknown()),
          more_categories: t.Union([t.String(), t.Null()]),
          more_full_page_results: t.Union([t.String(), t.Null()]),
          more_posts: t.Union([t.String(), t.Null()]),
          more_users: t.Union([t.String(), t.Null()]),
          post_ids: t.Array(t.Unknown()),
          search_log_id: t.Integer({ maximum: 9007199254740991 }),
          tag_ids: t.Array(t.Unknown()),
          term: t.String(),
          user_ids: t.Array(t.Unknown()),
        },
        { additionalProperties: false },
      ),
      groups: t.Array(t.Unknown()),
      posts: t.Array(t.Unknown()),
      tags: t.Array(t.Unknown()),
      users: t.Array(t.Unknown()),
    },
    { additionalProperties: false },
  ),
} as const

export type SearchJsonModel = {
  [k in keyof typeof SearchJsonModel]: UnwrapSchema<(typeof SearchJsonModel)[k]>
}
