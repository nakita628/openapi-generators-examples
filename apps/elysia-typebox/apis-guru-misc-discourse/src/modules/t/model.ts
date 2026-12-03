import { t, type UnwrapSchema } from 'elysia'

export const TModel = {
  bookmarkTopicParams: t.Object({ id: t.String() }),
  bookmarkTopicHeaders: t.Object({ 'api-key': t.String(), 'api-username': t.String() }),
  updateTopicTimestampParams: t.Object({ id: t.String() }),
  updateTopicTimestampHeaders: t.Object({ 'api-key': t.String(), 'api-username': t.String() }),
  updateTopicTimestampBody: t.Object({ timestamp: t.String({ examples: ['1594291380'] }) }),
  updateTopicTimestampResponse200: t.Object({
    success: t.Optional(t.String({ examples: ['OK'] })),
  }),
  inviteToTopicParams: t.Object({ id: t.String() }),
  inviteToTopicHeaders: t.Object({ 'api-key': t.String(), 'api-username': t.String() }),
  inviteToTopicBody: t.Object({ email: t.Optional(t.String()), user: t.Optional(t.String()) }),
  inviteToTopicResponse200: t.Object({
    user: t.Optional(
      t.Object({
        avatar_template: t.Optional(t.String()),
        id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        name: t.Optional(t.String()),
        username: t.Optional(t.String()),
      }),
    ),
  }),
  setNotificationLevelParams: t.Object({ id: t.String() }),
  setNotificationLevelHeaders: t.Object({ 'api-key': t.String(), 'api-username': t.String() }),
  setNotificationLevelBody: t.Object({
    notification_level: t.UnionEnum(['0', '1', '2', '3'], { default: undefined }),
  }),
  setNotificationLevelResponse200: t.Object({
    success: t.Optional(t.String({ examples: ['OK'] })),
  }),
  getSpecificPostsFromTopicParams: t.Object({ id: t.String() }),
  getSpecificPostsFromTopicHeaders: t.Object({ 'api-key': t.String(), 'api-username': t.String() }),
  getSpecificPostsFromTopicBody: t.Object({
    'post_ids[]': t.Integer({ maximum: 9007199254740991 }),
  }),
  getSpecificPostsFromTopicResponse200: t.Object({
    id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    post_stream: t.Optional(
      t.Object({
        posts: t.Optional(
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
              cooked: t.Optional(t.String()),
              created_at: t.Optional(t.String()),
              deleted_at: t.Optional(t.Union([t.String(), t.Null()])),
              display_username: t.Optional(t.Union([t.String(), t.Null()])),
              edit_reason: t.Optional(t.Union([t.String(), t.Null()])),
              flair_bg_color: t.Optional(t.Union([t.String(), t.Null()])),
              flair_color: t.Optional(t.Union([t.String(), t.Null()])),
              flair_name: t.Optional(t.Union([t.String(), t.Null()])),
              flair_url: t.Optional(t.Union([t.String(), t.Null()])),
              hidden: t.Optional(t.Boolean()),
              id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
              incoming_link_count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
              moderator: t.Optional(t.Boolean()),
              name: t.Optional(t.Union([t.String(), t.Null()])),
              post_number: t.Optional(t.Integer({ maximum: 9007199254740991 })),
              post_type: t.Optional(t.Integer({ maximum: 9007199254740991 })),
              primary_group_name: t.Optional(t.Union([t.String(), t.Null()])),
              quote_count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
              read: t.Optional(t.Boolean()),
              readers_count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
              reads: t.Optional(t.Integer({ maximum: 9007199254740991 })),
              reply_count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
              reply_to_post_number: t.Optional(t.Union([t.String(), t.Null()])),
              reviewable_id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
              reviewable_score_count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
              reviewable_score_pending_count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
              score: t.Optional(t.Integer({ maximum: 9007199254740991 })),
              staff: t.Optional(t.Boolean()),
              topic_id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
              topic_slug: t.Optional(t.String()),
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
    ),
  }),
  updateTopicStatusParams: t.Object({ id: t.String() }),
  updateTopicStatusHeaders: t.Object({ 'api-key': t.String(), 'api-username': t.String() }),
  updateTopicStatusBody: t.Object({
    enabled: t.UnionEnum(['true', 'false'], { default: undefined }),
    status: t.UnionEnum(['closed', 'pinned', 'pinned_globally', 'archived', 'visible'], {
      default: undefined,
    }),
    until: t.Optional(
      t.String({
        examples: ['2030-12-31'],
        description: 'Only required for `pinned` and `pinned_globally`',
      }),
    ),
  }),
  updateTopicStatusResponse200: t.Object({
    success: t.Optional(t.String({ examples: ['OK'] })),
    topic_status_update: t.Optional(t.Union([t.String(), t.Null()])),
  }),
  createTopicTimerParams: t.Object({ id: t.String() }),
  createTopicTimerHeaders: t.Object({ 'api-key': t.String(), 'api-username': t.String() }),
  createTopicTimerBody: t.Object({
    based_on_last_post: t.Optional(t.Boolean()),
    category_id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    status_type: t.Optional(t.String()),
    time: t.Optional(t.String({ examples: [''] })),
  }),
  createTopicTimerResponse200: t.Object({
    based_on_last_post: t.Optional(t.Boolean()),
    category_id: t.Optional(t.Union([t.String(), t.Null()])),
    closed: t.Optional(t.Boolean()),
    duration: t.Optional(t.Union([t.String(), t.Null()])),
    execute_at: t.Optional(t.String()),
    success: t.Optional(t.String({ examples: ['OK'] })),
  }),
} as const

export type TModel = { [k in keyof typeof TModel]: UnwrapSchema<(typeof TModel)[k]> }
