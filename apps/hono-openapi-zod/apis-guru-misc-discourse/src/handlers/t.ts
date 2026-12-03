import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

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
                z.object({
                  basic_topic: z
                    .object({
                      fancy_title: z.string().exactOptional(),
                      id: z.int().exactOptional(),
                      posts_count: z.int().exactOptional(),
                      slug: z.string().exactOptional(),
                      title: z.string().exactOptional(),
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
          description: 'topic updated',
        },
      },
      summary: 'Update a topic',
      tags: ['Topics'],
    }),
    validator('param', z.object({ id: z.string() })),
    validator('header', z.object({ 'api-key': z.string(), 'api-username': z.string() })),
    validator(
      'json',
      z.object({
        topic: z
          .object({ category_id: z.int().exactOptional(), title: z.string().exactOptional() })
          .exactOptional(),
      }),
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
    validator('param', z.object({ external_id: z.string() })),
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
                z.strictObject({
                  actions_summary: z.array(
                    z.strictObject({
                      can_act: z.boolean(),
                      count: z.int(),
                      hidden: z.boolean(),
                      id: z.int(),
                    }),
                  ),
                  archetype: z.string(),
                  archived: z.boolean(),
                  bookmarked: z.boolean(),
                  bookmarks: z.array(z.any()),
                  category_id: z.int(),
                  chunk_size: z.int(),
                  closed: z.boolean(),
                  created_at: z.string(),
                  current_post_number: z.int().exactOptional(),
                  deleted_at: z.string().nullable(),
                  deleted_by: z.string().nullable(),
                  details: z.strictObject({
                    can_archive_topic: z.boolean(),
                    can_close_topic: z.boolean(),
                    can_convert_topic: z.boolean(),
                    can_create_post: z.boolean(),
                    can_delete: z.boolean(),
                    can_edit: z.boolean(),
                    can_edit_staff_notes: z.boolean(),
                    can_flag_topic: z.boolean().exactOptional(),
                    can_invite_to: z.boolean().exactOptional(),
                    can_invite_via_email: z.boolean().exactOptional(),
                    can_moderate_category: z.boolean(),
                    can_move_posts: z.boolean(),
                    can_pin_unpin_topic: z.boolean(),
                    can_remove_allowed_users: z.boolean(),
                    can_remove_self_id: z.int(),
                    can_reply_as_new_topic: z.boolean(),
                    can_review_topic: z.boolean(),
                    can_split_merge_topic: z.boolean(),
                    can_toggle_topic_visibility: z.boolean(),
                    created_by: z.strictObject({
                      avatar_template: z.string(),
                      id: z.int(),
                      name: z.string(),
                      username: z.string(),
                    }),
                    last_poster: z.strictObject({
                      avatar_template: z.string(),
                      id: z.int(),
                      name: z.string(),
                      username: z.string(),
                    }),
                    notification_level: z.int(),
                    participants: z
                      .array(
                        z.strictObject({
                          admin: z.boolean(),
                          avatar_template: z.string(),
                          flair_bg_color: z.string().nullable(),
                          flair_color: z.string().nullable(),
                          flair_name: z.string().nullable(),
                          flair_url: z.string().nullable(),
                          id: z.int(),
                          moderator: z.boolean(),
                          name: z.string(),
                          post_count: z.int(),
                          primary_group_name: z.string().nullable(),
                          trust_level: z.int(),
                          username: z.string(),
                        }),
                      )
                      .exactOptional(),
                  }),
                  draft: z.string().nullable(),
                  draft_key: z.string(),
                  draft_sequence: z.int(),
                  fancy_title: z.string(),
                  featured_link: z.string().nullable(),
                  has_deleted: z.boolean(),
                  has_summary: z.boolean(),
                  highest_post_number: z.int().nullable(),
                  id: z.int(),
                  image_url: z.string().nullable(),
                  last_posted_at: z.string().nullable(),
                  like_count: z.int(),
                  message_bus_last_id: z.int(),
                  participant_count: z.int(),
                  pinned: z.boolean(),
                  pinned_at: z.string().nullable(),
                  pinned_globally: z.boolean(),
                  pinned_until: z.string().nullable(),
                  post_stream: z.strictObject({
                    posts: z.array(
                      z.strictObject({
                        actions_summary: z.array(
                          z.strictObject({ can_act: z.boolean(), id: z.int() }),
                        ),
                        admin: z.boolean(),
                        avatar_template: z.string(),
                        bookmarked: z.boolean(),
                        can_delete: z.boolean(),
                        can_edit: z.boolean(),
                        can_recover: z.boolean(),
                        can_view_edit_history: z.boolean(),
                        can_wiki: z.boolean(),
                        cooked: z.string(),
                        created_at: z.string(),
                        deleted_at: z.string().nullable(),
                        display_username: z.string(),
                        edit_reason: z.string().nullable(),
                        flair_bg_color: z.string().nullable(),
                        flair_color: z.string().nullable(),
                        flair_name: z.string().nullable(),
                        flair_url: z.string().nullable(),
                        hidden: z.boolean(),
                        id: z.int(),
                        incoming_link_count: z.int(),
                        link_counts: z.array(
                          z.strictObject({
                            clicks: z.int(),
                            internal: z.boolean(),
                            reflection: z.boolean(),
                            title: z.string(),
                            url: z.string(),
                          }),
                        ),
                        moderator: z.boolean(),
                        name: z.string(),
                        post_number: z.int(),
                        post_type: z.int(),
                        primary_group_name: z.string().nullable(),
                        quote_count: z.int(),
                        read: z.boolean(),
                        readers_count: z.int(),
                        reads: z.int(),
                        reply_count: z.int(),
                        reply_to_post_number: z.string().nullable(),
                        reviewable_id: z.int(),
                        reviewable_score_count: z.int(),
                        reviewable_score_pending_count: z.int(),
                        score: z.int(),
                        staff: z.boolean(),
                        topic_id: z.int(),
                        topic_slug: z.string(),
                        trust_level: z.int(),
                        updated_at: z.string(),
                        user_deleted: z.boolean(),
                        user_id: z.int(),
                        user_title: z.string().nullable(),
                        username: z.string(),
                        version: z.int(),
                        wiki: z.boolean(),
                        yours: z.boolean(),
                      }),
                    ),
                    stream: z.array(z.any()),
                  }),
                  posts_count: z.int(),
                  reply_count: z.int(),
                  show_read_indicator: z.boolean(),
                  slow_mode_enabled_until: z.string().nullable(),
                  slow_mode_seconds: z.int(),
                  slug: z.string(),
                  suggested_topics: z.array(
                    z.strictObject({
                      archetype: z.string(),
                      archived: z.boolean(),
                      bookmarked: z.string().nullable(),
                      bumped: z.boolean(),
                      bumped_at: z.string(),
                      category_id: z.int(),
                      closed: z.boolean(),
                      created_at: z.string(),
                      excerpt: z.string(),
                      fancy_title: z.string(),
                      featured_link: z.string().nullable(),
                      highest_post_number: z.int(),
                      id: z.int(),
                      image_url: z.string().nullable(),
                      last_posted_at: z.string().nullable(),
                      like_count: z.int(),
                      liked: z.string().nullable(),
                      pinned: z.boolean(),
                      posters: z.array(
                        z.strictObject({
                          description: z.string(),
                          extras: z.string(),
                          user: z.strictObject({
                            avatar_template: z.string(),
                            id: z.int(),
                            name: z.string(),
                            username: z.string(),
                          }),
                        }),
                      ),
                      posts_count: z.int(),
                      reply_count: z.int(),
                      slug: z.string(),
                      tags: z.array(z.any()),
                      tags_descriptions: z.strictObject({}),
                      title: z.string(),
                      unpinned: z.string().nullable(),
                      unseen: z.boolean(),
                      views: z.int(),
                      visible: z.boolean(),
                    }),
                  ),
                  tags: z.array(z.any()),
                  tags_descriptions: z.strictObject({}),
                  thumbnails: z.string().nullable(),
                  timeline_lookup: z.array(z.any()),
                  title: z.string(),
                  topic_timer: z.string().nullable(),
                  unpinned: z.string().nullable(),
                  user_id: z.int(),
                  views: z.int(),
                  visible: z.boolean(),
                  word_count: z.int().nullable(),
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
    validator('param', z.object({ id: z.string() })),
    validator('header', z.object({ 'api-key': z.string(), 'api-username': z.string() })),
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
    validator('param', z.object({ id: z.string() })),
    validator('header', z.object({ 'api-key': z.string(), 'api-username': z.string() })),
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
    validator('param', z.object({ id: z.string() })),
    validator('header', z.object({ 'api-key': z.string(), 'api-username': z.string() })),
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
                z.object({
                  success: z
                    .string()
                    .meta({ examples: ['OK'] })
                    .exactOptional(),
                }),
              ),
            },
          },
          description: 'topic updated',
        },
      },
      summary: 'Update topic timestamp',
      tags: ['Topics'],
    }),
    validator('param', z.object({ id: z.string() })),
    validator('header', z.object({ 'api-key': z.string(), 'api-username': z.string() })),
    validator('json', z.object({ timestamp: z.string().meta({ examples: ['1594291380'] }) })),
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
                z.object({
                  user: z
                    .object({
                      avatar_template: z.string().exactOptional(),
                      id: z.int().exactOptional(),
                      name: z.string().exactOptional(),
                      username: z.string().exactOptional(),
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
          description: 'topic updated',
        },
      },
      summary: 'Invite to topic',
      tags: ['Topics', 'Invites'],
    }),
    validator('param', z.object({ id: z.string() })),
    validator('header', z.object({ 'api-key': z.string(), 'api-username': z.string() })),
    validator(
      'json',
      z.object({ email: z.string().exactOptional(), user: z.string().exactOptional() }),
    ),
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
                z.object({
                  success: z
                    .string()
                    .meta({ examples: ['OK'] })
                    .exactOptional(),
                }),
              ),
            },
          },
          description: 'topic updated',
        },
      },
      summary: 'Set notification level',
      tags: ['Topics'],
    }),
    validator('param', z.object({ id: z.string() })),
    validator('header', z.object({ 'api-key': z.string(), 'api-username': z.string() })),
    validator('json', z.object({ notification_level: z.enum(['0', '1', '2', '3']) })),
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
                z.object({
                  id: z.int().exactOptional(),
                  post_stream: z
                    .object({
                      posts: z
                        .array(
                          z.object({
                            actions_summary: z
                              .array(
                                z.object({
                                  can_act: z.boolean().exactOptional(),
                                  id: z.int().exactOptional(),
                                }),
                              )
                              .exactOptional(),
                            admin: z.boolean().exactOptional(),
                            avatar_template: z.string().exactOptional(),
                            can_delete: z.boolean().exactOptional(),
                            can_edit: z.boolean().exactOptional(),
                            can_recover: z.boolean().exactOptional(),
                            can_view_edit_history: z.boolean().exactOptional(),
                            can_wiki: z.boolean().exactOptional(),
                            cooked: z.string().exactOptional(),
                            created_at: z.string().exactOptional(),
                            deleted_at: z.string().nullable().exactOptional(),
                            display_username: z.string().nullable().exactOptional(),
                            edit_reason: z.string().nullable().exactOptional(),
                            flair_bg_color: z.string().nullable().exactOptional(),
                            flair_color: z.string().nullable().exactOptional(),
                            flair_name: z.string().nullable().exactOptional(),
                            flair_url: z.string().nullable().exactOptional(),
                            hidden: z.boolean().exactOptional(),
                            id: z.int().exactOptional(),
                            incoming_link_count: z.int().exactOptional(),
                            moderator: z.boolean().exactOptional(),
                            name: z.string().nullable().exactOptional(),
                            post_number: z.int().exactOptional(),
                            post_type: z.int().exactOptional(),
                            primary_group_name: z.string().nullable().exactOptional(),
                            quote_count: z.int().exactOptional(),
                            read: z.boolean().exactOptional(),
                            readers_count: z.int().exactOptional(),
                            reads: z.int().exactOptional(),
                            reply_count: z.int().exactOptional(),
                            reply_to_post_number: z.string().nullable().exactOptional(),
                            reviewable_id: z.int().exactOptional(),
                            reviewable_score_count: z.int().exactOptional(),
                            reviewable_score_pending_count: z.int().exactOptional(),
                            score: z.int().exactOptional(),
                            staff: z.boolean().exactOptional(),
                            topic_id: z.int().exactOptional(),
                            topic_slug: z.string().exactOptional(),
                            trust_level: z.int().exactOptional(),
                            updated_at: z.string().exactOptional(),
                            user_deleted: z.boolean().exactOptional(),
                            user_id: z.int().exactOptional(),
                            user_title: z.string().nullable().exactOptional(),
                            username: z.string().exactOptional(),
                            version: z.int().exactOptional(),
                            wiki: z.boolean().exactOptional(),
                            yours: z.boolean().exactOptional(),
                          }),
                        )
                        .exactOptional(),
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
          description: 'specific posts',
        },
      },
      summary: 'Get specific posts from a topic',
      tags: ['Topics'],
    }),
    validator('param', z.object({ id: z.string() })),
    validator('header', z.object({ 'api-key': z.string(), 'api-username': z.string() })),
    validator('json', z.object({ 'post_ids[]': z.int() })),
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
                z.object({
                  success: z
                    .string()
                    .meta({ examples: ['OK'] })
                    .exactOptional(),
                  topic_status_update: z.string().nullable().exactOptional(),
                }),
              ),
            },
          },
          description: 'topic updated',
        },
      },
      summary: 'Update the status of a topic',
      tags: ['Topics'],
    }),
    validator('param', z.object({ id: z.string() })),
    validator('header', z.object({ 'api-key': z.string(), 'api-username': z.string() })),
    validator(
      'json',
      z.object({
        enabled: z.enum(['true', 'false']),
        status: z.enum(['closed', 'pinned', 'pinned_globally', 'archived', 'visible']),
        until: z
          .string()
          .meta({
            description: 'Only required for `pinned` and `pinned_globally`',
            examples: ['2030-12-31'],
          })
          .exactOptional(),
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
                z.object({
                  based_on_last_post: z.boolean().exactOptional(),
                  category_id: z.string().nullable().exactOptional(),
                  closed: z.boolean().exactOptional(),
                  duration: z.string().nullable().exactOptional(),
                  execute_at: z.string().exactOptional(),
                  success: z
                    .string()
                    .meta({ examples: ['OK'] })
                    .exactOptional(),
                }),
              ),
            },
          },
          description: 'topic updated',
        },
      },
      summary: 'Create topic timer',
      tags: ['Topics'],
    }),
    validator('param', z.object({ id: z.string() })),
    validator('header', z.object({ 'api-key': z.string(), 'api-username': z.string() })),
    validator(
      'json',
      z.object({
        based_on_last_post: z.boolean().exactOptional(),
        category_id: z.int().exactOptional(),
        status_type: z.string().exactOptional(),
        time: z
          .string()
          .meta({ examples: [''] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
