import { t, type UnwrapSchema } from 'elysia'

export const TModel = {
  getSpecificPostsFromTopicParams: t.Object({ id: t.String() }),
  getSpecificPostsFromTopicHeaders: t.Object({ 'api-key': t.String(), 'api-username': t.String() }),
  getSpecificPostsFromTopicBody: t.Object({
    'post_ids[]': t.Integer({ maximum: 9007199254740991 }),
  }),
  getSpecificPostsFromTopicResponse200: t.Object({
    post_stream: t.Optional(
      t.Object({
        posts: t.Optional(
          t.Array(
            t.Object({
              id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
              name: t.Optional(t.Union([t.String(), t.Null()])),
              username: t.Optional(t.String()),
              avatar_template: t.Optional(t.String()),
              created_at: t.Optional(t.String()),
              cooked: t.Optional(t.String()),
              post_number: t.Optional(t.Integer({ maximum: 9007199254740991 })),
              post_type: t.Optional(t.Integer({ maximum: 9007199254740991 })),
              updated_at: t.Optional(t.String()),
              reply_count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
              reply_to_post_number: t.Optional(t.Union([t.String(), t.Null()])),
              quote_count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
              incoming_link_count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
              reads: t.Optional(t.Integer({ maximum: 9007199254740991 })),
              readers_count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
              score: t.Optional(t.Number()),
              yours: t.Optional(t.Boolean()),
              topic_id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
              topic_slug: t.Optional(t.String()),
              display_username: t.Optional(t.Union([t.String(), t.Null()])),
              primary_group_name: t.Optional(t.Union([t.String(), t.Null()])),
              flair_name: t.Optional(t.Union([t.String(), t.Null()])),
              flair_url: t.Optional(t.Union([t.String(), t.Null()])),
              flair_bg_color: t.Optional(t.Union([t.String(), t.Null()])),
              flair_color: t.Optional(t.Union([t.String(), t.Null()])),
              version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
              can_edit: t.Optional(t.Boolean()),
              can_delete: t.Optional(t.Boolean()),
              can_recover: t.Optional(t.Boolean()),
              can_wiki: t.Optional(t.Boolean()),
              read: t.Optional(t.Boolean()),
              user_title: t.Optional(t.Union([t.String(), t.Null()])),
              actions_summary: t.Optional(
                t.Array(
                  t.Object({
                    id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
                    can_act: t.Optional(t.Boolean()),
                  }),
                ),
              ),
              moderator: t.Optional(t.Boolean()),
              admin: t.Optional(t.Boolean()),
              staff: t.Optional(t.Boolean()),
              user_id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
              hidden: t.Optional(t.Boolean()),
              trust_level: t.Optional(t.Integer({ maximum: 9007199254740991 })),
              deleted_at: t.Optional(t.Union([t.String(), t.Null()])),
              user_deleted: t.Optional(t.Boolean()),
              edit_reason: t.Optional(t.Union([t.String(), t.Null()])),
              can_view_edit_history: t.Optional(t.Boolean()),
              wiki: t.Optional(t.Boolean()),
              reviewable_id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
              reviewable_score_count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
              reviewable_score_pending_count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
            }),
          ),
        ),
      }),
    ),
    id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  inviteToTopicParams: t.Object({ id: t.String() }),
  inviteToTopicHeaders: t.Object({ 'api-key': t.String(), 'api-username': t.String() }),
  inviteToTopicBody: t.Object({ user: t.Optional(t.String()), email: t.Optional(t.String()) }),
  inviteToTopicResponse200: t.Object({
    user: t.Optional(
      t.Object({
        id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        username: t.Optional(t.String()),
        name: t.Optional(t.String()),
        avatar_template: t.Optional(t.String()),
      }),
    ),
  }),
  inviteGroupToTopicParams: t.Object({ id: t.String() }),
  inviteGroupToTopicHeaders: t.Object({ 'api-key': t.String(), 'api-username': t.String() }),
  inviteGroupToTopicBody: t.Object({
    group: t.Optional(t.String({ description: 'The name of the group to invite' })),
    should_notify: t.Optional(
      t.Boolean({ description: 'Whether to notify the group, it defaults to true' }),
    ),
  }),
  inviteGroupToTopicResponse200: t.Object({
    group: t.Optional(
      t.Object({
        id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        name: t.Optional(t.String()),
      }),
    ),
  }),
  bookmarkTopicParams: t.Object({ id: t.String() }),
  bookmarkTopicHeaders: t.Object({ 'api-key': t.String(), 'api-username': t.String() }),
  updateTopicStatusParams: t.Object({ id: t.String() }),
  updateTopicStatusHeaders: t.Object({ 'api-key': t.String(), 'api-username': t.String() }),
  updateTopicStatusBody: t.Object({
    status: t.UnionEnum(['closed', 'pinned', 'pinned_globally', 'archived', 'visible'], {
      default: undefined,
    }),
    enabled: t.UnionEnum(['true', 'false'], { default: undefined }),
    until: t.Optional(
      t.String({
        example: '2030-12-31',
        description: 'Only required for `pinned` and `pinned_globally`',
      }),
    ),
  }),
  updateTopicStatusResponse200: t.Object({
    success: t.Optional(t.String({ example: 'OK' })),
    topic_status_update: t.Optional(t.Union([t.String(), t.Null()])),
  }),
  setNotificationLevelParams: t.Object({ id: t.String() }),
  setNotificationLevelHeaders: t.Object({ 'api-key': t.String(), 'api-username': t.String() }),
  setNotificationLevelBody: t.Object({
    notification_level: t.UnionEnum(['0', '1', '2', '3'], { default: undefined }),
  }),
  setNotificationLevelResponse200: t.Object({ success: t.Optional(t.String({ example: 'OK' })) }),
  updateTopicTimestampParams: t.Object({ id: t.String() }),
  updateTopicTimestampHeaders: t.Object({ 'api-key': t.String(), 'api-username': t.String() }),
  updateTopicTimestampBody: t.Object({ timestamp: t.String({ example: '1594291380' }) }),
  updateTopicTimestampResponse200: t.Object({ success: t.Optional(t.String({ example: 'OK' })) }),
  createTopicTimerParams: t.Object({ id: t.String() }),
  createTopicTimerHeaders: t.Object({ 'api-key': t.String(), 'api-username': t.String() }),
  createTopicTimerBody: t.Object({
    time: t.Optional(t.String({ example: '' })),
    status_type: t.Optional(t.String()),
    based_on_last_post: t.Optional(t.Boolean()),
    category_id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  createTopicTimerResponse200: t.Object({
    success: t.Optional(t.String({ example: 'OK' })),
    execute_at: t.Optional(t.String()),
    duration: t.Optional(t.Union([t.String(), t.Null()])),
    based_on_last_post: t.Optional(t.Boolean()),
    closed: t.Optional(t.Boolean()),
    category_id: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
  }),
} as const

export type TModel = { [k in keyof typeof TModel]: UnwrapSchema<(typeof TModel)[k]> }
