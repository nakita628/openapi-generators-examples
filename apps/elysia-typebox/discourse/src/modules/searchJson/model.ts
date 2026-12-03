import { t, type UnwrapSchema } from 'elysia'

export const SearchJsonModel = {
  searchQuery: t.Object({
    q: t.Optional(t.String()),
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  searchResponse200: t.Object(
    {
      posts: t.Array(t.Unknown()),
      users: t.Array(t.Unknown()),
      categories: t.Array(t.Unknown()),
      tags: t.Array(
        t.Object({
          id: t.Integer({ maximum: 9007199254740991 }),
          name: t.String(),
          slug: t.String(),
        }),
      ),
      groups: t.Array(t.Unknown()),
      grouped_search_result: t.Object(
        {
          more_posts: t.Union([t.String(), t.Null()]),
          more_users: t.Union([t.String(), t.Null()]),
          more_categories: t.Union([t.String(), t.Null()]),
          term: t.String(),
          search_log_id: t.Integer({ maximum: 9007199254740991 }),
          more_full_page_results: t.Union([t.String(), t.Null()]),
          can_create_topic: t.Boolean(),
          error: t.Union([t.String(), t.Null()]),
          extra: t.Optional(
            t.Object({ categories: t.Optional(t.Union([t.Array(t.Unknown()), t.Null()])) }),
          ),
          post_ids: t.Array(t.Unknown()),
          user_ids: t.Array(t.Unknown()),
          category_ids: t.Array(t.Unknown()),
          tag_ids: t.Array(t.Unknown()),
          group_ids: t.Array(t.Unknown()),
        },
        { additionalProperties: false },
      ),
    },
    { additionalProperties: false },
  ),
} as const

export type SearchJsonModel = {
  [k in keyof typeof SearchJsonModel]: UnwrapSchema<(typeof SearchJsonModel)[k]>
}
