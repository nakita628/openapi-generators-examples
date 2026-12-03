import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

export const tHandler = new Hono()
  .put(
    '/t/-/:id.json',
    describeRoute({
      operationId: 'updateTopic',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                v.partial(
                  v.object({
                    basic_topic: v.partial(
                      v.object({
                        fancy_title: v.string(),
                        id: v.pipe(v.number(), v.integer()),
                        posts_count: v.pipe(v.number(), v.integer()),
                        slug: v.string(),
                        title: v.string(),
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'topic updated',
        },
      },
      summary: 'Update a topic',
      tags: ['Topics'],
    }),
    validator('param', v.object({ id: v.string() })),
    validator('header', v.object({ 'api-key': v.string(), 'api-username': v.string() })),
    validator(
      'json',
      v.partial(
        v.object({
          topic: v.partial(
            v.object({ category_id: v.pipe(v.number(), v.integer()), title: v.string() }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/t/external_id/:external_id.json',
    describeRoute({
      operationId: 'getTopicByExternalId',
      responses: { '301': { description: 'redirects to /t/{topic_id}.json' } },
      summary: 'Get topic by external_id',
      tags: ['Topics'],
    }),
    validator('param', v.object({ external_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/t/:id.json',
    describeRoute({
      operationId: 'getTopic',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                v.strictObject({
                  actions_summary: v.array(
                    v.strictObject({
                      can_act: v.boolean(),
                      count: v.pipe(v.number(), v.integer()),
                      hidden: v.boolean(),
                      id: v.pipe(v.number(), v.integer()),
                    }),
                  ),
                  archetype: v.string(),
                  archived: v.boolean(),
                  bookmarked: v.boolean(),
                  bookmarks: v.array(v.any()),
                  category_id: v.pipe(v.number(), v.integer()),
                  chunk_size: v.pipe(v.number(), v.integer()),
                  closed: v.boolean(),
                  created_at: v.string(),
                  current_post_number: v.optional(v.pipe(v.number(), v.integer())),
                  deleted_at: v.nullable(v.string()),
                  deleted_by: v.nullable(v.string()),
                  details: v.strictObject({
                    can_archive_topic: v.boolean(),
                    can_close_topic: v.boolean(),
                    can_convert_topic: v.boolean(),
                    can_create_post: v.boolean(),
                    can_delete: v.boolean(),
                    can_edit: v.boolean(),
                    can_edit_staff_notes: v.boolean(),
                    can_flag_topic: v.optional(v.boolean()),
                    can_invite_to: v.optional(v.boolean()),
                    can_invite_via_email: v.optional(v.boolean()),
                    can_moderate_category: v.boolean(),
                    can_move_posts: v.boolean(),
                    can_pin_unpin_topic: v.boolean(),
                    can_remove_allowed_users: v.boolean(),
                    can_remove_self_id: v.pipe(v.number(), v.integer()),
                    can_reply_as_new_topic: v.boolean(),
                    can_review_topic: v.boolean(),
                    can_split_merge_topic: v.boolean(),
                    can_toggle_topic_visibility: v.boolean(),
                    created_by: v.strictObject({
                      avatar_template: v.string(),
                      id: v.pipe(v.number(), v.integer()),
                      name: v.string(),
                      username: v.string(),
                    }),
                    last_poster: v.strictObject({
                      avatar_template: v.string(),
                      id: v.pipe(v.number(), v.integer()),
                      name: v.string(),
                      username: v.string(),
                    }),
                    notification_level: v.pipe(v.number(), v.integer()),
                    participants: v.optional(
                      v.array(
                        v.strictObject({
                          admin: v.boolean(),
                          avatar_template: v.string(),
                          flair_bg_color: v.nullable(v.string()),
                          flair_color: v.nullable(v.string()),
                          flair_name: v.nullable(v.string()),
                          flair_url: v.nullable(v.string()),
                          id: v.pipe(v.number(), v.integer()),
                          moderator: v.boolean(),
                          name: v.string(),
                          post_count: v.pipe(v.number(), v.integer()),
                          primary_group_name: v.nullable(v.string()),
                          trust_level: v.pipe(v.number(), v.integer()),
                          username: v.string(),
                        }),
                      ),
                    ),
                  }),
                  draft: v.nullable(v.string()),
                  draft_key: v.string(),
                  draft_sequence: v.pipe(v.number(), v.integer()),
                  fancy_title: v.string(),
                  featured_link: v.nullable(v.string()),
                  has_deleted: v.boolean(),
                  has_summary: v.boolean(),
                  highest_post_number: v.nullable(v.pipe(v.number(), v.integer())),
                  id: v.pipe(v.number(), v.integer()),
                  image_url: v.nullable(v.string()),
                  last_posted_at: v.nullable(v.string()),
                  like_count: v.pipe(v.number(), v.integer()),
                  message_bus_last_id: v.pipe(v.number(), v.integer()),
                  participant_count: v.pipe(v.number(), v.integer()),
                  pinned: v.boolean(),
                  pinned_at: v.nullable(v.string()),
                  pinned_globally: v.boolean(),
                  pinned_until: v.nullable(v.string()),
                  post_stream: v.strictObject({
                    posts: v.array(
                      v.strictObject({
                        actions_summary: v.array(
                          v.strictObject({
                            can_act: v.boolean(),
                            id: v.pipe(v.number(), v.integer()),
                          }),
                        ),
                        admin: v.boolean(),
                        avatar_template: v.string(),
                        bookmarked: v.boolean(),
                        can_delete: v.boolean(),
                        can_edit: v.boolean(),
                        can_recover: v.boolean(),
                        can_view_edit_history: v.boolean(),
                        can_wiki: v.boolean(),
                        cooked: v.string(),
                        created_at: v.string(),
                        deleted_at: v.nullable(v.string()),
                        display_username: v.string(),
                        edit_reason: v.nullable(v.string()),
                        flair_bg_color: v.nullable(v.string()),
                        flair_color: v.nullable(v.string()),
                        flair_name: v.nullable(v.string()),
                        flair_url: v.nullable(v.string()),
                        hidden: v.boolean(),
                        id: v.pipe(v.number(), v.integer()),
                        incoming_link_count: v.pipe(v.number(), v.integer()),
                        link_counts: v.array(
                          v.strictObject({
                            clicks: v.pipe(v.number(), v.integer()),
                            internal: v.boolean(),
                            reflection: v.boolean(),
                            title: v.string(),
                            url: v.string(),
                          }),
                        ),
                        moderator: v.boolean(),
                        name: v.string(),
                        post_number: v.pipe(v.number(), v.integer()),
                        post_type: v.pipe(v.number(), v.integer()),
                        primary_group_name: v.nullable(v.string()),
                        quote_count: v.pipe(v.number(), v.integer()),
                        read: v.boolean(),
                        readers_count: v.pipe(v.number(), v.integer()),
                        reads: v.pipe(v.number(), v.integer()),
                        reply_count: v.pipe(v.number(), v.integer()),
                        reply_to_post_number: v.nullable(v.string()),
                        reviewable_id: v.pipe(v.number(), v.integer()),
                        reviewable_score_count: v.pipe(v.number(), v.integer()),
                        reviewable_score_pending_count: v.pipe(v.number(), v.integer()),
                        score: v.pipe(v.number(), v.integer()),
                        staff: v.boolean(),
                        topic_id: v.pipe(v.number(), v.integer()),
                        topic_slug: v.string(),
                        trust_level: v.pipe(v.number(), v.integer()),
                        updated_at: v.string(),
                        user_deleted: v.boolean(),
                        user_id: v.pipe(v.number(), v.integer()),
                        user_title: v.nullable(v.string()),
                        username: v.string(),
                        version: v.pipe(v.number(), v.integer()),
                        wiki: v.boolean(),
                        yours: v.boolean(),
                      }),
                    ),
                    stream: v.array(v.any()),
                  }),
                  posts_count: v.pipe(v.number(), v.integer()),
                  reply_count: v.pipe(v.number(), v.integer()),
                  show_read_indicator: v.boolean(),
                  slow_mode_enabled_until: v.nullable(v.string()),
                  slow_mode_seconds: v.pipe(v.number(), v.integer()),
                  slug: v.string(),
                  suggested_topics: v.array(
                    v.strictObject({
                      archetype: v.string(),
                      archived: v.boolean(),
                      bookmarked: v.nullable(v.string()),
                      bumped: v.boolean(),
                      bumped_at: v.string(),
                      category_id: v.pipe(v.number(), v.integer()),
                      closed: v.boolean(),
                      created_at: v.string(),
                      excerpt: v.string(),
                      fancy_title: v.string(),
                      featured_link: v.nullable(v.string()),
                      highest_post_number: v.pipe(v.number(), v.integer()),
                      id: v.pipe(v.number(), v.integer()),
                      image_url: v.nullable(v.string()),
                      last_posted_at: v.nullable(v.string()),
                      like_count: v.pipe(v.number(), v.integer()),
                      liked: v.nullable(v.string()),
                      pinned: v.boolean(),
                      posters: v.array(
                        v.strictObject({
                          description: v.string(),
                          extras: v.string(),
                          user: v.strictObject({
                            avatar_template: v.string(),
                            id: v.pipe(v.number(), v.integer()),
                            name: v.string(),
                            username: v.string(),
                          }),
                        }),
                      ),
                      posts_count: v.pipe(v.number(), v.integer()),
                      reply_count: v.pipe(v.number(), v.integer()),
                      slug: v.string(),
                      tags: v.array(v.any()),
                      tags_descriptions: v.partial(v.strictObject({})),
                      title: v.string(),
                      unpinned: v.nullable(v.string()),
                      unseen: v.boolean(),
                      views: v.pipe(v.number(), v.integer()),
                      visible: v.boolean(),
                    }),
                  ),
                  tags: v.array(v.any()),
                  tags_descriptions: v.partial(v.strictObject({})),
                  thumbnails: v.nullable(v.string()),
                  timeline_lookup: v.array(v.any()),
                  title: v.string(),
                  topic_timer: v.nullable(v.string()),
                  unpinned: v.nullable(v.string()),
                  user_id: v.pipe(v.number(), v.integer()),
                  views: v.pipe(v.number(), v.integer()),
                  visible: v.boolean(),
                  word_count: v.nullable(v.pipe(v.number(), v.integer())),
                }),
              ),
            },
          },
          description: 'specific posts',
        },
      },
      summary: 'Get a single topic',
      tags: ['Topics'],
    }),
    validator('param', v.object({ id: v.string() })),
    validator('header', v.object({ 'api-key': v.string(), 'api-username': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/t/:id.json',
    describeRoute({
      operationId: 'removeTopic',
      responses: { '200': { description: 'specific posts' } },
      summary: 'Remove a topic',
      tags: ['Topics'],
    }),
    validator('param', v.object({ id: v.string() })),
    validator('header', v.object({ 'api-key': v.string(), 'api-username': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/t/:id/bookmark.json',
    describeRoute({
      operationId: 'bookmarkTopic',
      responses: { '200': { description: 'topic updated' } },
      summary: 'Bookmark topic',
      tags: ['Topics'],
    }),
    validator('param', v.object({ id: v.string() })),
    validator('header', v.object({ 'api-key': v.string(), 'api-username': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/t/:id/change-timestamp.json',
    describeRoute({
      operationId: 'updateTopicTimestamp',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                v.partial(
                  v.object({ success: v.pipe(v.string(), v.metadata({ examples: ['OK'] })) }),
                ),
              ),
            },
          },
          description: 'topic updated',
        },
      },
      summary: 'Update topic timestamp',
      tags: ['Topics'],
    }),
    validator('param', v.object({ id: v.string() })),
    validator('header', v.object({ 'api-key': v.string(), 'api-username': v.string() })),
    validator(
      'json',
      v.object({ timestamp: v.pipe(v.string(), v.metadata({ examples: ['1594291380'] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/t/:id/invite.json',
    describeRoute({
      operationId: 'inviteToTopic',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                v.partial(
                  v.object({
                    user: v.partial(
                      v.object({
                        avatar_template: v.string(),
                        id: v.pipe(v.number(), v.integer()),
                        name: v.string(),
                        username: v.string(),
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'topic updated',
        },
      },
      summary: 'Invite to topic',
      tags: ['Topics', 'Invites'],
    }),
    validator('param', v.object({ id: v.string() })),
    validator('header', v.object({ 'api-key': v.string(), 'api-username': v.string() })),
    validator('json', v.partial(v.object({ email: v.string(), user: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/t/:id/notifications.json',
    describeRoute({
      operationId: 'setNotificationLevel',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                v.partial(
                  v.object({ success: v.pipe(v.string(), v.metadata({ examples: ['OK'] })) }),
                ),
              ),
            },
          },
          description: 'topic updated',
        },
      },
      summary: 'Set notification level',
      tags: ['Topics'],
    }),
    validator('param', v.object({ id: v.string() })),
    validator('header', v.object({ 'api-key': v.string(), 'api-username': v.string() })),
    validator('json', v.object({ notification_level: v.picklist(['0', '1', '2', '3']) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/t/:id/posts.json',
    describeRoute({
      operationId: 'getSpecificPostsFromTopic',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                v.partial(
                  v.object({
                    id: v.pipe(v.number(), v.integer()),
                    post_stream: v.partial(
                      v.object({
                        posts: v.array(
                          v.partial(
                            v.object({
                              actions_summary: v.array(
                                v.partial(
                                  v.object({
                                    can_act: v.boolean(),
                                    id: v.pipe(v.number(), v.integer()),
                                  }),
                                ),
                              ),
                              admin: v.boolean(),
                              avatar_template: v.string(),
                              can_delete: v.boolean(),
                              can_edit: v.boolean(),
                              can_recover: v.boolean(),
                              can_view_edit_history: v.boolean(),
                              can_wiki: v.boolean(),
                              cooked: v.string(),
                              created_at: v.string(),
                              deleted_at: v.nullable(v.string()),
                              display_username: v.nullable(v.string()),
                              edit_reason: v.nullable(v.string()),
                              flair_bg_color: v.nullable(v.string()),
                              flair_color: v.nullable(v.string()),
                              flair_name: v.nullable(v.string()),
                              flair_url: v.nullable(v.string()),
                              hidden: v.boolean(),
                              id: v.pipe(v.number(), v.integer()),
                              incoming_link_count: v.pipe(v.number(), v.integer()),
                              moderator: v.boolean(),
                              name: v.nullable(v.string()),
                              post_number: v.pipe(v.number(), v.integer()),
                              post_type: v.pipe(v.number(), v.integer()),
                              primary_group_name: v.nullable(v.string()),
                              quote_count: v.pipe(v.number(), v.integer()),
                              read: v.boolean(),
                              readers_count: v.pipe(v.number(), v.integer()),
                              reads: v.pipe(v.number(), v.integer()),
                              reply_count: v.pipe(v.number(), v.integer()),
                              reply_to_post_number: v.nullable(v.string()),
                              reviewable_id: v.pipe(v.number(), v.integer()),
                              reviewable_score_count: v.pipe(v.number(), v.integer()),
                              reviewable_score_pending_count: v.pipe(v.number(), v.integer()),
                              score: v.pipe(v.number(), v.integer()),
                              staff: v.boolean(),
                              topic_id: v.pipe(v.number(), v.integer()),
                              topic_slug: v.string(),
                              trust_level: v.pipe(v.number(), v.integer()),
                              updated_at: v.string(),
                              user_deleted: v.boolean(),
                              user_id: v.pipe(v.number(), v.integer()),
                              user_title: v.nullable(v.string()),
                              username: v.string(),
                              version: v.pipe(v.number(), v.integer()),
                              wiki: v.boolean(),
                              yours: v.boolean(),
                            }),
                          ),
                        ),
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'specific posts',
        },
      },
      summary: 'Get specific posts from a topic',
      tags: ['Topics'],
    }),
    validator('param', v.object({ id: v.string() })),
    validator('header', v.object({ 'api-key': v.string(), 'api-username': v.string() })),
    validator('json', v.object({ 'post_ids[]': v.pipe(v.number(), v.integer()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/t/:id/status.json',
    describeRoute({
      operationId: 'updateTopicStatus',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                v.partial(
                  v.object({
                    success: v.pipe(v.string(), v.metadata({ examples: ['OK'] })),
                    topic_status_update: v.nullable(v.string()),
                  }),
                ),
              ),
            },
          },
          description: 'topic updated',
        },
      },
      summary: 'Update the status of a topic',
      tags: ['Topics'],
    }),
    validator('param', v.object({ id: v.string() })),
    validator('header', v.object({ 'api-key': v.string(), 'api-username': v.string() })),
    validator(
      'json',
      v.object({
        enabled: v.picklist(['true', 'false']),
        status: v.picklist(['closed', 'pinned', 'pinned_globally', 'archived', 'visible']),
        until: v.optional(
          v.pipe(
            v.string(),
            v.description('Only required for `pinned` and `pinned_globally`'),
            v.metadata({ examples: ['2030-12-31'] }),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/t/:id/timer.json',
    describeRoute({
      operationId: 'createTopicTimer',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                v.partial(
                  v.object({
                    based_on_last_post: v.boolean(),
                    category_id: v.nullable(v.string()),
                    closed: v.boolean(),
                    duration: v.nullable(v.string()),
                    execute_at: v.string(),
                    success: v.pipe(v.string(), v.metadata({ examples: ['OK'] })),
                  }),
                ),
              ),
            },
          },
          description: 'topic updated',
        },
      },
      summary: 'Create topic timer',
      tags: ['Topics'],
    }),
    validator('param', v.object({ id: v.string() })),
    validator('header', v.object({ 'api-key': v.string(), 'api-username': v.string() })),
    validator(
      'json',
      v.partial(
        v.object({
          based_on_last_post: v.boolean(),
          category_id: v.pipe(v.number(), v.integer()),
          status_type: v.string(),
          time: v.pipe(v.string(), v.metadata({ examples: [''] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
