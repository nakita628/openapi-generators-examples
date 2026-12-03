import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

export const tHandler = new Hono()
  .get(
    '/t/:id/posts.json',
    describeRoute({
      summary: 'Get specific posts from a topic',
      tags: ['Topics'],
      operationId: 'getSpecificPostsFromTopic',
      responses: {
        '200': {
          description: 'specific posts',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'post_stream?': type({
                    'posts?': type(
                      type({
                        'id?': 'number.integer',
                        'name?': 'string | null',
                        'username?': 'string',
                        'avatar_template?': 'string',
                        'created_at?': 'string',
                        'cooked?': 'string',
                        'post_number?': 'number.integer',
                        'post_type?': 'number.integer',
                        'updated_at?': 'string',
                        'reply_count?': 'number.integer',
                        'reply_to_post_number?': 'string | null',
                        'quote_count?': 'number.integer',
                        'incoming_link_count?': 'number.integer',
                        'reads?': 'number.integer',
                        'readers_count?': 'number.integer',
                        'score?': 'number',
                        'yours?': 'boolean',
                        'topic_id?': 'number.integer',
                        'topic_slug?': 'string',
                        'display_username?': 'string | null',
                        'primary_group_name?': 'string | null',
                        'flair_name?': 'string | null',
                        'flair_url?': 'string | null',
                        'flair_bg_color?': 'string | null',
                        'flair_color?': 'string | null',
                        'version?': 'number.integer',
                        'can_edit?': 'boolean',
                        'can_delete?': 'boolean',
                        'can_recover?': 'boolean',
                        'can_wiki?': 'boolean',
                        'read?': 'boolean',
                        'user_title?': 'string | null',
                        'actions_summary?': type(
                          type({ 'id?': 'number.integer', 'can_act?': 'boolean' }),
                        ).array(),
                        'moderator?': 'boolean',
                        'admin?': 'boolean',
                        'staff?': 'boolean',
                        'user_id?': 'number.integer',
                        'hidden?': 'boolean',
                        'trust_level?': 'number.integer',
                        'deleted_at?': 'string | null',
                        'user_deleted?': 'boolean',
                        'edit_reason?': 'string | null',
                        'can_view_edit_history?': 'boolean',
                        'wiki?': 'boolean',
                        'reviewable_id?': 'number.integer',
                        'reviewable_score_count?': 'number.integer',
                        'reviewable_score_pending_count?': 'number.integer',
                      }),
                    ).array(),
                  }),
                  'id?': 'number.integer',
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', type({ id: 'string' })),
    validator('header', type({ 'api-key': 'string', 'api-username': 'string' })),
    validator('json', type({ 'post_ids[]': 'number.integer' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/t/:id.json',
    describeRoute({
      summary: 'Get a single topic',
      tags: ['Topics'],
      operationId: 'getTopic',
      responses: {
        '200': {
          description: 'specific posts',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  post_stream: type({
                    posts: type(
                      type({
                        id: 'number.integer',
                        name: 'string',
                        username: 'string',
                        avatar_template: 'string',
                        created_at: 'string',
                        cooked: 'string',
                        post_number: 'number.integer',
                        post_type: 'number.integer',
                        updated_at: 'string',
                        reply_count: 'number.integer',
                        reply_to_post_number: 'string | null',
                        quote_count: 'number.integer',
                        incoming_link_count: 'number.integer',
                        reads: 'number.integer',
                        readers_count: 'number.integer',
                        score: 'number',
                        yours: 'boolean',
                        topic_id: 'number.integer',
                        topic_slug: 'string',
                        display_username: 'string',
                        primary_group_name: 'string | null',
                        flair_name: 'string | null',
                        flair_url: 'string | null',
                        flair_bg_color: 'string | null',
                        flair_color: 'string | null',
                        version: 'number.integer',
                        can_edit: 'boolean',
                        can_delete: 'boolean',
                        can_recover: 'boolean',
                        'can_see_hidden_post?': 'boolean',
                        can_wiki: 'boolean',
                        link_counts: type(
                          type({
                            url: 'string',
                            internal: 'boolean',
                            reflection: 'boolean',
                            title: 'string',
                            clicks: 'number.integer',
                            '+': 'reject',
                          }),
                        ).array(),
                        read: 'boolean',
                        user_title: 'string | null',
                        bookmarked: 'boolean',
                        actions_summary: type(
                          type({ id: 'number.integer', can_act: 'boolean', '+': 'reject' }),
                        ).array(),
                        moderator: 'boolean',
                        admin: 'boolean',
                        staff: 'boolean',
                        user_id: 'number.integer',
                        hidden: 'boolean',
                        trust_level: 'number.integer',
                        deleted_at: 'string | null',
                        user_deleted: 'boolean',
                        edit_reason: 'string | null',
                        can_view_edit_history: 'boolean',
                        wiki: 'boolean',
                        reviewable_id: 'number.integer',
                        reviewable_score_count: 'number.integer',
                        reviewable_score_pending_count: 'number.integer',
                        '+': 'reject',
                      }),
                    ).array(),
                    stream: 'unknown[]',
                    '+': 'reject',
                  }),
                  timeline_lookup: 'unknown[]',
                  suggested_topics: type(
                    type({
                      id: 'number.integer',
                      title: 'string',
                      fancy_title: 'string',
                      slug: 'string',
                      posts_count: 'number.integer',
                      reply_count: 'number.integer',
                      highest_post_number: 'number.integer',
                      image_url: 'string | null',
                      created_at: 'string',
                      last_posted_at: 'string | null',
                      bumped: 'boolean',
                      bumped_at: 'string',
                      archetype: 'string',
                      unseen: 'boolean',
                      pinned: 'boolean',
                      unpinned: 'string | null',
                      excerpt: 'string',
                      visible: 'boolean',
                      closed: 'boolean',
                      archived: 'boolean',
                      bookmarked: 'string | null',
                      liked: 'string | null',
                      tags: type(
                        type({ id: 'number.integer', name: 'string', slug: 'string' }),
                      ).array(),
                      tags_descriptions: type({ '+': 'reject' }),
                      like_count: 'number.integer',
                      views: 'number.integer',
                      category_id: 'number.integer',
                      featured_link: 'string | null',
                      posters: type(
                        type({
                          extras: 'string',
                          description: 'string',
                          user: type({
                            id: 'number.integer',
                            username: 'string',
                            name: 'string',
                            avatar_template: 'string',
                            '+': 'reject',
                          }),
                          '+': 'reject',
                        }),
                      ).array(),
                      '+': 'reject',
                    }),
                  ).array(),
                  tags: type(
                    type({ id: 'number.integer', name: 'string', slug: 'string' }),
                  ).array(),
                  tags_descriptions: type({ '+': 'reject' }),
                  id: 'number.integer',
                  title: 'string',
                  fancy_title: 'string',
                  posts_count: 'number.integer',
                  created_at: 'string',
                  views: 'number.integer',
                  reply_count: 'number.integer',
                  like_count: 'number.integer',
                  last_posted_at: 'string | null',
                  visible: 'boolean',
                  closed: 'boolean',
                  archived: 'boolean',
                  has_summary: 'boolean',
                  archetype: 'string',
                  slug: 'string',
                  category_id: 'number.integer',
                  word_count: 'number.integer | null',
                  deleted_at: 'string | null',
                  user_id: 'number.integer',
                  featured_link: 'string | null',
                  pinned_globally: 'boolean',
                  pinned_at: 'string | null',
                  pinned_until: 'string | null',
                  image_url: 'string | null',
                  slow_mode_seconds: 'number.integer',
                  draft: 'string | null',
                  draft_key: 'string',
                  draft_sequence: 'number.integer',
                  unpinned: 'string | null',
                  pinned: 'boolean',
                  'current_post_number?': 'number.integer',
                  highest_post_number: 'number.integer | null',
                  deleted_by: 'string | null',
                  has_deleted: 'boolean',
                  actions_summary: type(
                    type({
                      id: 'number.integer',
                      count: 'number.integer',
                      hidden: 'boolean',
                      can_act: 'boolean',
                      '+': 'reject',
                    }),
                  ).array(),
                  chunk_size: 'number.integer',
                  bookmarked: 'boolean',
                  bookmarks: 'unknown[]',
                  topic_timer: 'string | null',
                  message_bus_last_id: 'number.integer',
                  participant_count: 'number.integer',
                  show_read_indicator: 'boolean',
                  thumbnails: 'string | null',
                  slow_mode_enabled_until: 'string | null',
                  details: type({
                    can_edit: 'boolean',
                    notification_level: 'number.integer',
                    can_move_posts: 'boolean',
                    can_delete: 'boolean',
                    can_remove_allowed_users: 'boolean',
                    can_create_post: 'boolean',
                    can_reply_as_new_topic: 'boolean',
                    'can_invite_to?': 'boolean',
                    'can_invite_via_email?': 'boolean',
                    'can_flag_topic?': 'boolean',
                    can_convert_topic: 'boolean',
                    can_review_topic: 'boolean',
                    can_close_topic: 'boolean',
                    can_archive_topic: 'boolean',
                    can_split_merge_topic: 'boolean',
                    can_edit_staff_notes: 'boolean',
                    can_toggle_topic_visibility: 'boolean',
                    can_pin_unpin_topic: 'boolean',
                    'can_banner_topic?': 'boolean',
                    can_moderate_category: 'boolean',
                    can_remove_self_id: 'number.integer',
                    'participants?': type(
                      type({
                        id: 'number.integer',
                        username: 'string',
                        name: 'string',
                        avatar_template: 'string',
                        post_count: 'number.integer',
                        primary_group_name: 'string | null',
                        flair_name: 'string | null',
                        flair_url: 'string | null',
                        flair_color: 'string | null',
                        flair_bg_color: 'string | null',
                        'flair_group_id?': 'number.integer | null',
                        admin: 'boolean',
                        moderator: 'boolean',
                        trust_level: 'number.integer',
                        '+': 'reject',
                      }),
                    ).array(),
                    created_by: type({
                      id: 'number.integer',
                      username: 'string',
                      name: 'string',
                      avatar_template: 'string',
                      '+': 'reject',
                    }),
                    last_poster: type({
                      id: 'number.integer',
                      username: 'string',
                      name: 'string',
                      avatar_template: 'string',
                      '+': 'reject',
                    }),
                    '+': 'reject',
                  }),
                  '+': 'reject',
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', type({ id: 'string' })),
    validator('header', type({ 'api-key': 'string', 'api-username': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/t/:id.json',
    describeRoute({
      summary: 'Remove a topic',
      tags: ['Topics'],
      operationId: 'removeTopic',
      responses: { '200': { description: 'specific posts' } },
    }),
    validator('param', type({ id: 'string' })),
    validator('header', type({ 'api-key': 'string', 'api-username': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/t/-/:id.json',
    describeRoute({
      summary: 'Update a topic',
      tags: ['Topics'],
      operationId: 'updateTopic',
      responses: {
        '200': {
          description: 'topic updated',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'basic_topic?': type({
                    'id?': 'number.integer',
                    'title?': 'string',
                    'fancy_title?': 'string',
                    'slug?': 'string',
                    'posts_count?': 'number.integer',
                  }),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', type({ id: 'string' })),
    validator('header', type({ 'api-key': 'string', 'api-username': 'string' })),
    validator(
      'json',
      type({ 'topic?': type({ 'title?': 'string', 'category_id?': 'number.integer' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/t/:id/invite.json',
    describeRoute({
      summary: 'Invite to topic',
      tags: ['Topics', 'Invites'],
      operationId: 'inviteToTopic',
      responses: {
        '200': {
          description: 'topic updated',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'user?': type({
                    'id?': 'number.integer',
                    'username?': 'string',
                    'name?': 'string',
                    'avatar_template?': 'string',
                  }),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', type({ id: 'string' })),
    validator('header', type({ 'api-key': 'string', 'api-username': 'string' })),
    validator('json', type({ 'user?': 'string', 'email?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/t/:id/invite-group.json',
    describeRoute({
      summary: 'Invite group to topic',
      tags: ['Topics', 'Invites'],
      operationId: 'inviteGroupToTopic',
      responses: {
        '200': {
          description: 'invites to a PM',
          content: {
            'application/json': {
              schema: resolver(
                type({ 'group?': type({ 'id?': 'number.integer', 'name?': 'string' }) }),
              ),
            },
          },
        },
      },
    }),
    validator('param', type({ id: 'string' })),
    validator('header', type({ 'api-key': 'string', 'api-username': 'string' })),
    validator(
      'json',
      type({
        'group?': type('string').describe('The name of the group to invite'),
        'should_notify?': type('boolean').describe(
          'Whether to notify the group, it defaults to true',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/t/:id/bookmark.json',
    describeRoute({
      summary: 'Bookmark topic',
      tags: ['Topics'],
      operationId: 'bookmarkTopic',
      responses: { '200': { description: 'topic updated' } },
    }),
    validator('param', type({ id: 'string' })),
    validator('header', type({ 'api-key': 'string', 'api-username': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/t/:id/status.json',
    describeRoute({
      summary: 'Update the status of a topic',
      tags: ['Topics'],
      operationId: 'updateTopicStatus',
      responses: {
        '200': {
          description: 'topic updated',
          content: {
            'application/json': {
              schema: resolver(
                type({ 'success?': 'string', 'topic_status_update?': 'string | null' }),
              ),
            },
          },
        },
      },
    }),
    validator('param', type({ id: 'string' })),
    validator('header', type({ 'api-key': 'string', 'api-username': 'string' })),
    validator(
      'json',
      type({
        status: "'closed' | 'pinned' | 'pinned_globally' | 'archived' | 'visible'",
        enabled: "'true' | 'false'",
        'until?': type('string').describe('Only required for `pinned` and `pinned_globally`'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/t/:id/notifications.json',
    describeRoute({
      summary: 'Set notification level',
      tags: ['Topics'],
      operationId: 'setNotificationLevel',
      responses: {
        '200': {
          description: 'topic updated',
          content: { 'application/json': { schema: resolver(type({ 'success?': 'string' })) } },
        },
      },
    }),
    validator('param', type({ id: 'string' })),
    validator('header', type({ 'api-key': 'string', 'api-username': 'string' })),
    validator('json', type({ notification_level: "'0' | '1' | '2' | '3'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/t/:id/change-timestamp.json',
    describeRoute({
      summary: 'Update topic timestamp',
      tags: ['Topics'],
      operationId: 'updateTopicTimestamp',
      responses: {
        '200': {
          description: 'topic updated',
          content: { 'application/json': { schema: resolver(type({ 'success?': 'string' })) } },
        },
      },
    }),
    validator('param', type({ id: 'string' })),
    validator('header', type({ 'api-key': 'string', 'api-username': 'string' })),
    validator('json', type({ timestamp: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/t/:id/timer.json',
    describeRoute({
      summary: 'Create topic timer',
      tags: ['Topics'],
      operationId: 'createTopicTimer',
      responses: {
        '200': {
          description: 'topic updated',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'success?': 'string',
                  'execute_at?': 'string',
                  'duration?': 'string | null',
                  'based_on_last_post?': 'boolean',
                  'closed?': 'boolean',
                  'category_id?': 'number.integer | null',
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', type({ id: 'string' })),
    validator('header', type({ 'api-key': 'string', 'api-username': 'string' })),
    validator(
      'json',
      type({
        'time?': 'string',
        'status_type?': 'string',
        'based_on_last_post?': 'boolean',
        'category_id?': 'number.integer',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/t/external_id/:external_id.json',
    describeRoute({
      summary: 'Get topic by external_id',
      tags: ['Topics'],
      operationId: 'getTopicByExternalId',
      responses: { '301': { description: 'redirects to /t/{topic_id}.json' } },
    }),
    validator('param', type({ external_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
