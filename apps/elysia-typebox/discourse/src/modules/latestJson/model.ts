import { t, type UnwrapSchema } from 'elysia'

export const LatestJsonModel = {
  listLatestTopicsQuery: t.Object({
    order: t.Optional(t.String()),
    ascending: t.Optional(t.String()),
    per_page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  listLatestTopicsHeaders: t.Object({ 'api-key': t.String(), 'api-username': t.String() }),
  listLatestTopicsResponse200: t.Object({
    users: t.Optional(
      t.Array(
        t.Object({
          id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          username: t.Optional(t.String()),
          name: t.Optional(t.Union([t.String(), t.Null()])),
          avatar_template: t.Optional(t.String()),
        }),
      ),
    ),
    primary_groups: t.Optional(t.Array(t.Unknown())),
    topic_list: t.Optional(
      t.Object({
        can_create_topic: t.Optional(t.Boolean()),
        draft: t.Optional(t.Union([t.String(), t.Null()])),
        draft_key: t.Optional(t.String()),
        draft_sequence: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        per_page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        topics: t.Optional(
          t.Array(
            t.Object({
              id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
              title: t.Optional(t.String()),
              fancy_title: t.Optional(t.String()),
              slug: t.Optional(t.String()),
              posts_count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
              reply_count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
              highest_post_number: t.Optional(t.Integer({ maximum: 9007199254740991 })),
              image_url: t.Optional(t.String()),
              created_at: t.Optional(t.String()),
              last_posted_at: t.Optional(t.String()),
              bumped: t.Optional(t.Boolean()),
              bumped_at: t.Optional(t.String()),
              archetype: t.Optional(t.String()),
              unseen: t.Optional(t.Boolean()),
              last_read_post_number: t.Optional(t.Integer({ maximum: 9007199254740991 })),
              unread_posts: t.Optional(t.Integer({ maximum: 9007199254740991 })),
              pinned: t.Optional(t.Boolean()),
              unpinned: t.Optional(t.Union([t.String(), t.Null()])),
              visible: t.Optional(t.Boolean()),
              closed: t.Optional(t.Boolean()),
              archived: t.Optional(t.Boolean()),
              notification_level: t.Optional(t.Integer({ maximum: 9007199254740991 })),
              bookmarked: t.Optional(t.Boolean()),
              liked: t.Optional(t.Boolean()),
              views: t.Optional(t.Integer({ maximum: 9007199254740991 })),
              like_count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
              has_summary: t.Optional(t.Boolean()),
              last_poster_username: t.Optional(t.String()),
              category_id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
              op_like_count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
              pinned_globally: t.Optional(t.Boolean()),
              featured_link: t.Optional(t.Union([t.String(), t.Null()])),
              posters: t.Optional(
                t.Array(
                  t.Object({
                    extras: t.Optional(t.String()),
                    description: t.Optional(t.String()),
                    user_id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
                    primary_group_id: t.Optional(
                      t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()]),
                    ),
                  }),
                ),
              ),
            }),
          ),
        ),
      }),
    ),
  }),
} as const

export type LatestJsonModel = {
  [k in keyof typeof LatestJsonModel]: UnwrapSchema<(typeof LatestJsonModel)[k]>
}
