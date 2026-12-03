import { t, type UnwrapSchema } from 'elysia'

export const TopJsonModel = {
  listTopTopicsQuery: t.Object({ period: t.Optional(t.String()) }),
  listTopTopicsHeaders: t.Object({ 'api-key': t.String(), 'api-username': t.String() }),
  listTopTopicsResponse200: t.Object({
    primary_groups: t.Optional(t.Array(t.Unknown())),
    topic_list: t.Optional(
      t.Object({
        can_create_topic: t.Optional(t.Boolean()),
        draft: t.Optional(t.Union([t.String(), t.Null()])),
        draft_key: t.Optional(t.String()),
        draft_sequence: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        for_period: t.Optional(t.String()),
        per_page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        topics: t.Optional(
          t.Array(
            t.Object({
              archetype: t.Optional(t.String()),
              archived: t.Optional(t.Boolean()),
              bookmarked: t.Optional(t.Boolean()),
              bumped: t.Optional(t.Boolean()),
              bumped_at: t.Optional(t.String()),
              category_id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
              closed: t.Optional(t.Boolean()),
              created_at: t.Optional(t.String()),
              fancy_title: t.Optional(t.String()),
              featured_link: t.Optional(t.Union([t.String(), t.Null()])),
              has_summary: t.Optional(t.Boolean()),
              highest_post_number: t.Optional(t.Integer({ maximum: 9007199254740991 })),
              id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
              image_url: t.Optional(t.Union([t.String(), t.Null()])),
              last_posted_at: t.Optional(t.String()),
              last_poster_username: t.Optional(t.String()),
              last_read_post_number: t.Optional(t.Integer({ maximum: 9007199254740991 })),
              like_count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
              liked: t.Optional(t.Boolean()),
              notification_level: t.Optional(t.Integer({ maximum: 9007199254740991 })),
              op_like_count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
              pinned: t.Optional(t.Boolean()),
              pinned_globally: t.Optional(t.Boolean()),
              posters: t.Optional(
                t.Array(
                  t.Object({
                    description: t.Optional(t.String()),
                    extras: t.Optional(t.Union([t.String(), t.Null()])),
                    primary_group_id: t.Optional(t.Union([t.String(), t.Null()])),
                    user_id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
                  }),
                ),
              ),
              posts_count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
              reply_count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
              slug: t.Optional(t.String()),
              title: t.Optional(t.String()),
              unpinned: t.Optional(t.Boolean()),
              unread_posts: t.Optional(t.Integer({ maximum: 9007199254740991 })),
              unseen: t.Optional(t.Boolean()),
              views: t.Optional(t.Integer({ maximum: 9007199254740991 })),
              visible: t.Optional(t.Boolean()),
            }),
          ),
        ),
      }),
    ),
    users: t.Optional(
      t.Array(
        t.Object({
          avatar_template: t.Optional(t.String()),
          id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          name: t.Optional(t.String()),
          username: t.Optional(t.String()),
        }),
      ),
    ),
  }),
} as const

export type TopJsonModel = {
  [k in keyof typeof TopJsonModel]: UnwrapSchema<(typeof TopJsonModel)[k]>
}
