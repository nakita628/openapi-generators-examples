import { t, type UnwrapSchema } from 'elysia'

export const PostsJsonModel = {
  listPostsQuery: t.Object({ before: t.Optional(t.String()) }),
  listPostsHeaders: t.Object({ 'api-key': t.String(), 'api-username': t.String() }),
  listPostsResponse200: t.Object({
    latest_posts: t.Optional(
      t.Array(
        t.Object({
          actions_summary: t.Optional(
            t.Array(
              t.Object({
                can_act: t.Optional(t.Boolean()),
                id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
              }),
            ),
          ),
          admin: t.Optional(t.Boolean()),
          avatar_template: t.Optional(t.String()),
          can_delete: t.Optional(t.Boolean()),
          can_edit: t.Optional(t.Boolean()),
          can_recover: t.Optional(t.Boolean()),
          can_view_edit_history: t.Optional(t.Boolean()),
          can_wiki: t.Optional(t.Boolean()),
          category_id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          cooked: t.Optional(t.String()),
          created_at: t.Optional(t.String()),
          deleted_at: t.Optional(t.Union([t.String(), t.Null()])),
          display_username: t.Optional(t.String()),
          edit_reason: t.Optional(t.Union([t.String(), t.Null()])),
          flair_bg_color: t.Optional(t.Union([t.String(), t.Null()])),
          flair_color: t.Optional(t.Union([t.String(), t.Null()])),
          flair_name: t.Optional(t.Union([t.String(), t.Null()])),
          flair_url: t.Optional(t.Union([t.String(), t.Null()])),
          hidden: t.Optional(t.Boolean()),
          id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          incoming_link_count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          moderator: t.Optional(t.Boolean()),
          name: t.Optional(t.String()),
          post_number: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          post_type: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          primary_group_name: t.Optional(t.Union([t.String(), t.Null()])),
          quote_count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          raw: t.Optional(t.String()),
          readers_count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          reads: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          reply_count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          reply_to_post_number: t.Optional(t.Union([t.String(), t.Null()])),
          reviewable_id: t.Optional(t.Union([t.String(), t.Null()])),
          reviewable_score_count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          reviewable_score_pending_count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          score: t.Optional(t.Number()),
          staff: t.Optional(t.Boolean()),
          topic_html_title: t.Optional(t.String()),
          topic_id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          topic_slug: t.Optional(t.String()),
          topic_title: t.Optional(t.String()),
          trust_level: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          updated_at: t.Optional(t.String()),
          user_deleted: t.Optional(t.Boolean()),
          user_id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          user_title: t.Optional(t.Union([t.String(), t.Null()])),
          username: t.Optional(t.String()),
          version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          wiki: t.Optional(t.Boolean()),
          yours: t.Optional(t.Boolean()),
        }),
      ),
    ),
  }),
  createTopicPostPMBody: t.Object(
    {
      archetype: t.Optional(
        t.String({
          examples: ['private_message'],
          description: 'Required for new private message.',
        }),
      ),
      category: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          description: 'Optional if creating a new topic, and ignored if creating\na new post.',
        }),
      ),
      created_at: t.Optional(t.String()),
      embed_url: t.Optional(
        t.String({
          description:
            'Provide a URL from a remote system to associate a forum\ntopic with that URL, typically for using Discourse as a comments\nsystem for an external blog.',
        }),
      ),
      external_id: t.Optional(
        t.String({
          description:
            'Provide an external_id from a remote system to associate\na forum topic with that id.',
        }),
      ),
      raw: t.String(),
      target_recipients: t.Optional(
        t.String({
          examples: ['blake,sam'],
          description: 'Required for private message, comma separated.',
        }),
      ),
      target_usernames: t.Optional(
        t.String({ description: 'Deprecated. Use target_recipients instead.', deprecated: true }),
      ),
      title: t.Optional(
        t.String({ description: 'Required if creating a new topic or new private message.' }),
      ),
      topic_id: t.Optional(
        t.Integer({ maximum: 9007199254740991, description: 'Required if creating a new post.' }),
      ),
    },
    { additionalProperties: false },
  ),
  createTopicPostPMResponse200: t.Object(
    {
      actions_summary: t.Array(
        t.Object(
          { can_act: t.Boolean(), id: t.Integer({ maximum: 9007199254740991 }) },
          { additionalProperties: false },
        ),
      ),
      admin: t.Boolean(),
      avatar_template: t.String(),
      bookmarked: t.Boolean(),
      can_delete: t.Boolean(),
      can_edit: t.Boolean(),
      can_recover: t.Boolean(),
      can_view_edit_history: t.Boolean(),
      can_wiki: t.Boolean(),
      cooked: t.String(),
      created_at: t.String(),
      deleted_at: t.Union([t.String(), t.Null()]),
      display_username: t.Union([t.String(), t.Null()]),
      draft_sequence: t.Integer({ maximum: 9007199254740991 }),
      edit_reason: t.Union([t.String(), t.Null()]),
      flair_bg_color: t.Union([t.String(), t.Null()]),
      flair_color: t.Union([t.String(), t.Null()]),
      flair_name: t.Union([t.String(), t.Null()]),
      flair_url: t.Union([t.String(), t.Null()]),
      hidden: t.Boolean(),
      id: t.Integer({ maximum: 9007199254740991 }),
      incoming_link_count: t.Integer({ maximum: 9007199254740991 }),
      mentioned_users: t.Optional(t.Array(t.Unknown())),
      moderator: t.Boolean(),
      name: t.Union([t.String(), t.Null()]),
      post_number: t.Integer({ maximum: 9007199254740991 }),
      post_type: t.Integer({ maximum: 9007199254740991 }),
      primary_group_name: t.Union([t.String(), t.Null()]),
      quote_count: t.Integer({ maximum: 9007199254740991 }),
      raw: t.Optional(t.String()),
      readers_count: t.Integer({ maximum: 9007199254740991 }),
      reads: t.Integer({ maximum: 9007199254740991 }),
      reply_count: t.Integer({ maximum: 9007199254740991 }),
      reply_to_post_number: t.Union([t.String(), t.Null()]),
      reviewable_id: t.Union([t.String(), t.Null()]),
      reviewable_score_count: t.Integer({ maximum: 9007199254740991 }),
      reviewable_score_pending_count: t.Integer({ maximum: 9007199254740991 }),
      score: t.Integer({ maximum: 9007199254740991 }),
      staff: t.Boolean(),
      topic_id: t.Integer({ maximum: 9007199254740991 }),
      topic_slug: t.String(),
      trust_level: t.Integer({ maximum: 9007199254740991 }),
      updated_at: t.String(),
      user_deleted: t.Boolean(),
      user_id: t.Integer({ maximum: 9007199254740991 }),
      user_title: t.Union([t.String(), t.Null()]),
      username: t.String(),
      version: t.Integer({ maximum: 9007199254740991 }),
      wiki: t.Boolean(),
      yours: t.Boolean(),
    },
    { additionalProperties: false },
  ),
} as const

export type PostsJsonModel = {
  [k in keyof typeof PostsJsonModel]: UnwrapSchema<(typeof PostsJsonModel)[k]>
}
