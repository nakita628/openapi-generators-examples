import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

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
                z.object({
                  post_stream: z
                    .object({
                      posts: z
                        .array(
                          z.object({
                            id: z.int().exactOptional(),
                            name: z.string().nullable().exactOptional(),
                            username: z.string().exactOptional(),
                            avatar_template: z.string().exactOptional(),
                            created_at: z.string().exactOptional(),
                            cooked: z.string().exactOptional(),
                            post_number: z.int().exactOptional(),
                            post_type: z.int().exactOptional(),
                            updated_at: z.string().exactOptional(),
                            reply_count: z.int().exactOptional(),
                            reply_to_post_number: z.string().nullable().exactOptional(),
                            quote_count: z.int().exactOptional(),
                            incoming_link_count: z.int().exactOptional(),
                            reads: z.int().exactOptional(),
                            readers_count: z.int().exactOptional(),
                            score: z.number().exactOptional(),
                            yours: z.boolean().exactOptional(),
                            topic_id: z.int().exactOptional(),
                            topic_slug: z.string().exactOptional(),
                            display_username: z.string().nullable().exactOptional(),
                            primary_group_name: z.string().nullable().exactOptional(),
                            flair_name: z.string().nullable().exactOptional(),
                            flair_url: z.string().nullable().exactOptional(),
                            flair_bg_color: z.string().nullable().exactOptional(),
                            flair_color: z.string().nullable().exactOptional(),
                            version: z.int().exactOptional(),
                            can_edit: z.boolean().exactOptional(),
                            can_delete: z.boolean().exactOptional(),
                            can_recover: z.boolean().exactOptional(),
                            can_wiki: z.boolean().exactOptional(),
                            read: z.boolean().exactOptional(),
                            user_title: z.string().nullable().exactOptional(),
                            actions_summary: z
                              .array(
                                z.object({
                                  id: z.int().exactOptional(),
                                  can_act: z.boolean().exactOptional(),
                                }),
                              )
                              .exactOptional(),
                            moderator: z.boolean().exactOptional(),
                            admin: z.boolean().exactOptional(),
                            staff: z.boolean().exactOptional(),
                            user_id: z.int().exactOptional(),
                            hidden: z.boolean().exactOptional(),
                            trust_level: z.int().exactOptional(),
                            deleted_at: z.string().nullable().exactOptional(),
                            user_deleted: z.boolean().exactOptional(),
                            edit_reason: z.string().nullable().exactOptional(),
                            can_view_edit_history: z.boolean().exactOptional(),
                            wiki: z.boolean().exactOptional(),
                            reviewable_id: z.int().exactOptional(),
                            reviewable_score_count: z.int().exactOptional(),
                            reviewable_score_pending_count: z.int().exactOptional(),
                          }),
                        )
                        .exactOptional(),
                    })
                    .exactOptional(),
                  id: z.int().exactOptional(),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', z.object({ id: z.string() })),
    validator('header', z.object({ 'api-key': z.string(), 'api-username': z.string() })),
    validator('json', z.object({ 'post_ids[]': z.int() })),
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
                z.strictObject({
                  post_stream: z.strictObject({
                    posts: z.array(
                      z.strictObject({
                        id: z.int(),
                        name: z.string(),
                        username: z.string(),
                        avatar_template: z.string(),
                        created_at: z.string(),
                        cooked: z.string(),
                        post_number: z.int(),
                        post_type: z.int(),
                        updated_at: z.string(),
                        reply_count: z.int(),
                        reply_to_post_number: z.string().nullable(),
                        quote_count: z.int(),
                        incoming_link_count: z.int(),
                        reads: z.int(),
                        readers_count: z.int(),
                        score: z.number(),
                        yours: z.boolean(),
                        topic_id: z.int(),
                        topic_slug: z.string(),
                        display_username: z.string(),
                        primary_group_name: z.string().nullable(),
                        flair_name: z.string().nullable(),
                        flair_url: z.string().nullable(),
                        flair_bg_color: z.string().nullable(),
                        flair_color: z.string().nullable(),
                        version: z.int(),
                        can_edit: z.boolean(),
                        can_delete: z.boolean(),
                        can_recover: z.boolean(),
                        can_see_hidden_post: z.boolean().exactOptional(),
                        can_wiki: z.boolean(),
                        link_counts: z.array(
                          z.strictObject({
                            url: z.string(),
                            internal: z.boolean(),
                            reflection: z.boolean(),
                            title: z.string(),
                            clicks: z.int(),
                          }),
                        ),
                        read: z.boolean(),
                        user_title: z.string().nullable(),
                        bookmarked: z.boolean(),
                        actions_summary: z.array(
                          z.strictObject({ id: z.int(), can_act: z.boolean() }),
                        ),
                        moderator: z.boolean(),
                        admin: z.boolean(),
                        staff: z.boolean(),
                        user_id: z.int(),
                        hidden: z.boolean(),
                        trust_level: z.int(),
                        deleted_at: z.string().nullable(),
                        user_deleted: z.boolean(),
                        edit_reason: z.string().nullable(),
                        can_view_edit_history: z.boolean(),
                        wiki: z.boolean(),
                        reviewable_id: z.int(),
                        reviewable_score_count: z.int(),
                        reviewable_score_pending_count: z.int(),
                      }),
                    ),
                    stream: z.array(z.any()),
                  }),
                  timeline_lookup: z.array(z.any()),
                  suggested_topics: z.array(
                    z.strictObject({
                      id: z.int(),
                      title: z.string(),
                      fancy_title: z.string(),
                      slug: z.string(),
                      posts_count: z.int(),
                      reply_count: z.int(),
                      highest_post_number: z.int(),
                      image_url: z.string().nullable(),
                      created_at: z.string(),
                      last_posted_at: z.string().nullable(),
                      bumped: z.boolean(),
                      bumped_at: z.string(),
                      archetype: z.string(),
                      unseen: z.boolean(),
                      pinned: z.boolean(),
                      unpinned: z.string().nullable(),
                      excerpt: z.string(),
                      visible: z.boolean(),
                      closed: z.boolean(),
                      archived: z.boolean(),
                      bookmarked: z.string().nullable(),
                      liked: z.string().nullable(),
                      tags: z.array(z.object({ id: z.int(), name: z.string(), slug: z.string() })),
                      tags_descriptions: z.strictObject({}),
                      like_count: z.int(),
                      views: z.int(),
                      category_id: z.int(),
                      featured_link: z.string().nullable(),
                      posters: z.array(
                        z.strictObject({
                          extras: z.string(),
                          description: z.string(),
                          user: z.strictObject({
                            id: z.int(),
                            username: z.string(),
                            name: z.string(),
                            avatar_template: z.string(),
                          }),
                        }),
                      ),
                    }),
                  ),
                  tags: z.array(z.object({ id: z.int(), name: z.string(), slug: z.string() })),
                  tags_descriptions: z.strictObject({}),
                  id: z.int(),
                  title: z.string(),
                  fancy_title: z.string(),
                  posts_count: z.int(),
                  created_at: z.string(),
                  views: z.int(),
                  reply_count: z.int(),
                  like_count: z.int(),
                  last_posted_at: z.string().nullable(),
                  visible: z.boolean(),
                  closed: z.boolean(),
                  archived: z.boolean(),
                  has_summary: z.boolean(),
                  archetype: z.string(),
                  slug: z.string(),
                  category_id: z.int(),
                  word_count: z.int().nullable(),
                  deleted_at: z.string().nullable(),
                  user_id: z.int(),
                  featured_link: z.string().nullable(),
                  pinned_globally: z.boolean(),
                  pinned_at: z.string().nullable(),
                  pinned_until: z.string().nullable(),
                  image_url: z.string().nullable(),
                  slow_mode_seconds: z.int(),
                  draft: z.string().nullable(),
                  draft_key: z.string(),
                  draft_sequence: z.int(),
                  unpinned: z.string().nullable(),
                  pinned: z.boolean(),
                  current_post_number: z.int().exactOptional(),
                  highest_post_number: z.int().nullable(),
                  deleted_by: z.string().nullable(),
                  has_deleted: z.boolean(),
                  actions_summary: z.array(
                    z.strictObject({
                      id: z.int(),
                      count: z.int(),
                      hidden: z.boolean(),
                      can_act: z.boolean(),
                    }),
                  ),
                  chunk_size: z.int(),
                  bookmarked: z.boolean(),
                  bookmarks: z.array(z.any()),
                  topic_timer: z.string().nullable(),
                  message_bus_last_id: z.int(),
                  participant_count: z.int(),
                  show_read_indicator: z.boolean(),
                  thumbnails: z.string().nullable(),
                  slow_mode_enabled_until: z.string().nullable(),
                  details: z.strictObject({
                    can_edit: z.boolean(),
                    notification_level: z.int(),
                    can_move_posts: z.boolean(),
                    can_delete: z.boolean(),
                    can_remove_allowed_users: z.boolean(),
                    can_create_post: z.boolean(),
                    can_reply_as_new_topic: z.boolean(),
                    can_invite_to: z.boolean().exactOptional(),
                    can_invite_via_email: z.boolean().exactOptional(),
                    can_flag_topic: z.boolean().exactOptional(),
                    can_convert_topic: z.boolean(),
                    can_review_topic: z.boolean(),
                    can_close_topic: z.boolean(),
                    can_archive_topic: z.boolean(),
                    can_split_merge_topic: z.boolean(),
                    can_edit_staff_notes: z.boolean(),
                    can_toggle_topic_visibility: z.boolean(),
                    can_pin_unpin_topic: z.boolean(),
                    can_banner_topic: z.boolean().exactOptional(),
                    can_moderate_category: z.boolean(),
                    can_remove_self_id: z.int(),
                    participants: z
                      .array(
                        z.strictObject({
                          id: z.int(),
                          username: z.string(),
                          name: z.string(),
                          avatar_template: z.string(),
                          post_count: z.int(),
                          primary_group_name: z.string().nullable(),
                          flair_name: z.string().nullable(),
                          flair_url: z.string().nullable(),
                          flair_color: z.string().nullable(),
                          flair_bg_color: z.string().nullable(),
                          flair_group_id: z.int().nullable().exactOptional(),
                          admin: z.boolean(),
                          moderator: z.boolean(),
                          trust_level: z.int(),
                        }),
                      )
                      .exactOptional(),
                    created_by: z.strictObject({
                      id: z.int(),
                      username: z.string(),
                      name: z.string(),
                      avatar_template: z.string(),
                    }),
                    last_poster: z.strictObject({
                      id: z.int(),
                      username: z.string(),
                      name: z.string(),
                      avatar_template: z.string(),
                    }),
                  }),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', z.object({ id: z.string() })),
    validator('header', z.object({ 'api-key': z.string(), 'api-username': z.string() })),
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
    validator('param', z.object({ id: z.string() })),
    validator('header', z.object({ 'api-key': z.string(), 'api-username': z.string() })),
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
                z.object({
                  basic_topic: z
                    .object({
                      id: z.int().exactOptional(),
                      title: z.string().exactOptional(),
                      fancy_title: z.string().exactOptional(),
                      slug: z.string().exactOptional(),
                      posts_count: z.int().exactOptional(),
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', z.object({ id: z.string() })),
    validator('header', z.object({ 'api-key': z.string(), 'api-username': z.string() })),
    validator(
      'json',
      z.object({
        topic: z
          .object({ title: z.string().exactOptional(), category_id: z.int().exactOptional() })
          .exactOptional(),
      }),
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
                z.object({
                  user: z
                    .object({
                      id: z.int().exactOptional(),
                      username: z.string().exactOptional(),
                      name: z.string().exactOptional(),
                      avatar_template: z.string().exactOptional(),
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', z.object({ id: z.string() })),
    validator('header', z.object({ 'api-key': z.string(), 'api-username': z.string() })),
    validator(
      'json',
      z.object({ user: z.string().exactOptional(), email: z.string().exactOptional() }),
    ),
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
                z.object({
                  group: z
                    .object({ id: z.int().exactOptional(), name: z.string().exactOptional() })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', z.object({ id: z.string() })),
    validator('header', z.object({ 'api-key': z.string(), 'api-username': z.string() })),
    validator(
      'json',
      z.object({
        group: z.string().meta({ description: 'The name of the group to invite' }).exactOptional(),
        should_notify: z
          .boolean()
          .meta({ description: 'Whether to notify the group, it defaults to true' })
          .exactOptional(),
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
    validator('param', z.object({ id: z.string() })),
    validator('header', z.object({ 'api-key': z.string(), 'api-username': z.string() })),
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
        },
      },
    }),
    validator('param', z.object({ id: z.string() })),
    validator('header', z.object({ 'api-key': z.string(), 'api-username': z.string() })),
    validator(
      'json',
      z.object({
        status: z.enum(['closed', 'pinned', 'pinned_globally', 'archived', 'visible']),
        enabled: z.enum(['true', 'false']),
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
    '/t/:id/notifications.json',
    describeRoute({
      summary: 'Set notification level',
      tags: ['Topics'],
      operationId: 'setNotificationLevel',
      responses: {
        '200': {
          description: 'topic updated',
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
        },
      },
    }),
    validator('param', z.object({ id: z.string() })),
    validator('header', z.object({ 'api-key': z.string(), 'api-username': z.string() })),
    validator('json', z.object({ notification_level: z.enum(['0', '1', '2', '3']) })),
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
        },
      },
    }),
    validator('param', z.object({ id: z.string() })),
    validator('header', z.object({ 'api-key': z.string(), 'api-username': z.string() })),
    validator('json', z.object({ timestamp: z.string().meta({ examples: ['1594291380'] }) })),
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
                z.object({
                  success: z
                    .string()
                    .meta({ examples: ['OK'] })
                    .exactOptional(),
                  execute_at: z.string().exactOptional(),
                  duration: z.string().nullable().exactOptional(),
                  based_on_last_post: z.boolean().exactOptional(),
                  closed: z.boolean().exactOptional(),
                  category_id: z.int().nullable().exactOptional(),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', z.object({ id: z.string() })),
    validator('header', z.object({ 'api-key': z.string(), 'api-username': z.string() })),
    validator(
      'json',
      z.object({
        time: z
          .string()
          .meta({ examples: [''] })
          .exactOptional(),
        status_type: z.string().exactOptional(),
        based_on_last_post: z.boolean().exactOptional(),
        category_id: z.int().exactOptional(),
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
    validator('param', z.object({ external_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
