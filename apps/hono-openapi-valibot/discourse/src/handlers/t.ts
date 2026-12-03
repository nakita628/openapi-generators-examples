import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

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
                v.partial(
                  v.object({
                    post_stream: v.partial(
                      v.object({
                        posts: v.array(
                          v.partial(
                            v.object({
                              id: v.pipe(v.number(), v.integer()),
                              name: v.nullable(v.string()),
                              username: v.string(),
                              avatar_template: v.string(),
                              created_at: v.string(),
                              cooked: v.string(),
                              post_number: v.pipe(v.number(), v.integer()),
                              post_type: v.pipe(v.number(), v.integer()),
                              updated_at: v.string(),
                              reply_count: v.pipe(v.number(), v.integer()),
                              reply_to_post_number: v.nullable(v.string()),
                              quote_count: v.pipe(v.number(), v.integer()),
                              incoming_link_count: v.pipe(v.number(), v.integer()),
                              reads: v.pipe(v.number(), v.integer()),
                              readers_count: v.pipe(v.number(), v.integer()),
                              score: v.number(),
                              yours: v.boolean(),
                              topic_id: v.pipe(v.number(), v.integer()),
                              topic_slug: v.string(),
                              display_username: v.nullable(v.string()),
                              primary_group_name: v.nullable(v.string()),
                              flair_name: v.nullable(v.string()),
                              flair_url: v.nullable(v.string()),
                              flair_bg_color: v.nullable(v.string()),
                              flair_color: v.nullable(v.string()),
                              version: v.pipe(v.number(), v.integer()),
                              can_edit: v.boolean(),
                              can_delete: v.boolean(),
                              can_recover: v.boolean(),
                              can_wiki: v.boolean(),
                              read: v.boolean(),
                              user_title: v.nullable(v.string()),
                              actions_summary: v.array(
                                v.partial(
                                  v.object({
                                    id: v.pipe(v.number(), v.integer()),
                                    can_act: v.boolean(),
                                  }),
                                ),
                              ),
                              moderator: v.boolean(),
                              admin: v.boolean(),
                              staff: v.boolean(),
                              user_id: v.pipe(v.number(), v.integer()),
                              hidden: v.boolean(),
                              trust_level: v.pipe(v.number(), v.integer()),
                              deleted_at: v.nullable(v.string()),
                              user_deleted: v.boolean(),
                              edit_reason: v.nullable(v.string()),
                              can_view_edit_history: v.boolean(),
                              wiki: v.boolean(),
                              reviewable_id: v.pipe(v.number(), v.integer()),
                              reviewable_score_count: v.pipe(v.number(), v.integer()),
                              reviewable_score_pending_count: v.pipe(v.number(), v.integer()),
                            }),
                          ),
                        ),
                      }),
                    ),
                    id: v.pipe(v.number(), v.integer()),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator('param', v.object({ id: v.string() })),
    validator('header', v.object({ 'api-key': v.string(), 'api-username': v.string() })),
    validator('json', v.object({ 'post_ids[]': v.pipe(v.number(), v.integer()) })),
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
                v.strictObject({
                  post_stream: v.strictObject({
                    posts: v.array(
                      v.strictObject({
                        id: v.pipe(v.number(), v.integer()),
                        name: v.string(),
                        username: v.string(),
                        avatar_template: v.string(),
                        created_at: v.string(),
                        cooked: v.string(),
                        post_number: v.pipe(v.number(), v.integer()),
                        post_type: v.pipe(v.number(), v.integer()),
                        updated_at: v.string(),
                        reply_count: v.pipe(v.number(), v.integer()),
                        reply_to_post_number: v.nullable(v.string()),
                        quote_count: v.pipe(v.number(), v.integer()),
                        incoming_link_count: v.pipe(v.number(), v.integer()),
                        reads: v.pipe(v.number(), v.integer()),
                        readers_count: v.pipe(v.number(), v.integer()),
                        score: v.number(),
                        yours: v.boolean(),
                        topic_id: v.pipe(v.number(), v.integer()),
                        topic_slug: v.string(),
                        display_username: v.string(),
                        primary_group_name: v.nullable(v.string()),
                        flair_name: v.nullable(v.string()),
                        flair_url: v.nullable(v.string()),
                        flair_bg_color: v.nullable(v.string()),
                        flair_color: v.nullable(v.string()),
                        version: v.pipe(v.number(), v.integer()),
                        can_edit: v.boolean(),
                        can_delete: v.boolean(),
                        can_recover: v.boolean(),
                        can_see_hidden_post: v.optional(v.boolean()),
                        can_wiki: v.boolean(),
                        link_counts: v.array(
                          v.strictObject({
                            url: v.string(),
                            internal: v.boolean(),
                            reflection: v.boolean(),
                            title: v.string(),
                            clicks: v.pipe(v.number(), v.integer()),
                          }),
                        ),
                        read: v.boolean(),
                        user_title: v.nullable(v.string()),
                        bookmarked: v.boolean(),
                        actions_summary: v.array(
                          v.strictObject({
                            id: v.pipe(v.number(), v.integer()),
                            can_act: v.boolean(),
                          }),
                        ),
                        moderator: v.boolean(),
                        admin: v.boolean(),
                        staff: v.boolean(),
                        user_id: v.pipe(v.number(), v.integer()),
                        hidden: v.boolean(),
                        trust_level: v.pipe(v.number(), v.integer()),
                        deleted_at: v.nullable(v.string()),
                        user_deleted: v.boolean(),
                        edit_reason: v.nullable(v.string()),
                        can_view_edit_history: v.boolean(),
                        wiki: v.boolean(),
                        reviewable_id: v.pipe(v.number(), v.integer()),
                        reviewable_score_count: v.pipe(v.number(), v.integer()),
                        reviewable_score_pending_count: v.pipe(v.number(), v.integer()),
                      }),
                    ),
                    stream: v.array(v.any()),
                  }),
                  timeline_lookup: v.array(v.any()),
                  suggested_topics: v.array(
                    v.strictObject({
                      id: v.pipe(v.number(), v.integer()),
                      title: v.string(),
                      fancy_title: v.string(),
                      slug: v.string(),
                      posts_count: v.pipe(v.number(), v.integer()),
                      reply_count: v.pipe(v.number(), v.integer()),
                      highest_post_number: v.pipe(v.number(), v.integer()),
                      image_url: v.nullable(v.string()),
                      created_at: v.string(),
                      last_posted_at: v.nullable(v.string()),
                      bumped: v.boolean(),
                      bumped_at: v.string(),
                      archetype: v.string(),
                      unseen: v.boolean(),
                      pinned: v.boolean(),
                      unpinned: v.nullable(v.string()),
                      excerpt: v.string(),
                      visible: v.boolean(),
                      closed: v.boolean(),
                      archived: v.boolean(),
                      bookmarked: v.nullable(v.string()),
                      liked: v.nullable(v.string()),
                      tags: v.array(
                        v.object({
                          id: v.pipe(v.number(), v.integer()),
                          name: v.string(),
                          slug: v.string(),
                        }),
                      ),
                      tags_descriptions: v.partial(v.strictObject({})),
                      like_count: v.pipe(v.number(), v.integer()),
                      views: v.pipe(v.number(), v.integer()),
                      category_id: v.pipe(v.number(), v.integer()),
                      featured_link: v.nullable(v.string()),
                      posters: v.array(
                        v.strictObject({
                          extras: v.string(),
                          description: v.string(),
                          user: v.strictObject({
                            id: v.pipe(v.number(), v.integer()),
                            username: v.string(),
                            name: v.string(),
                            avatar_template: v.string(),
                          }),
                        }),
                      ),
                    }),
                  ),
                  tags: v.array(
                    v.object({
                      id: v.pipe(v.number(), v.integer()),
                      name: v.string(),
                      slug: v.string(),
                    }),
                  ),
                  tags_descriptions: v.partial(v.strictObject({})),
                  id: v.pipe(v.number(), v.integer()),
                  title: v.string(),
                  fancy_title: v.string(),
                  posts_count: v.pipe(v.number(), v.integer()),
                  created_at: v.string(),
                  views: v.pipe(v.number(), v.integer()),
                  reply_count: v.pipe(v.number(), v.integer()),
                  like_count: v.pipe(v.number(), v.integer()),
                  last_posted_at: v.nullable(v.string()),
                  visible: v.boolean(),
                  closed: v.boolean(),
                  archived: v.boolean(),
                  has_summary: v.boolean(),
                  archetype: v.string(),
                  slug: v.string(),
                  category_id: v.pipe(v.number(), v.integer()),
                  word_count: v.nullable(v.pipe(v.number(), v.integer())),
                  deleted_at: v.nullable(v.string()),
                  user_id: v.pipe(v.number(), v.integer()),
                  featured_link: v.nullable(v.string()),
                  pinned_globally: v.boolean(),
                  pinned_at: v.nullable(v.string()),
                  pinned_until: v.nullable(v.string()),
                  image_url: v.nullable(v.string()),
                  slow_mode_seconds: v.pipe(v.number(), v.integer()),
                  draft: v.nullable(v.string()),
                  draft_key: v.string(),
                  draft_sequence: v.pipe(v.number(), v.integer()),
                  unpinned: v.nullable(v.string()),
                  pinned: v.boolean(),
                  current_post_number: v.optional(v.pipe(v.number(), v.integer())),
                  highest_post_number: v.nullable(v.pipe(v.number(), v.integer())),
                  deleted_by: v.nullable(v.string()),
                  has_deleted: v.boolean(),
                  actions_summary: v.array(
                    v.strictObject({
                      id: v.pipe(v.number(), v.integer()),
                      count: v.pipe(v.number(), v.integer()),
                      hidden: v.boolean(),
                      can_act: v.boolean(),
                    }),
                  ),
                  chunk_size: v.pipe(v.number(), v.integer()),
                  bookmarked: v.boolean(),
                  bookmarks: v.array(v.any()),
                  topic_timer: v.nullable(v.string()),
                  message_bus_last_id: v.pipe(v.number(), v.integer()),
                  participant_count: v.pipe(v.number(), v.integer()),
                  show_read_indicator: v.boolean(),
                  thumbnails: v.nullable(v.string()),
                  slow_mode_enabled_until: v.nullable(v.string()),
                  details: v.strictObject({
                    can_edit: v.boolean(),
                    notification_level: v.pipe(v.number(), v.integer()),
                    can_move_posts: v.boolean(),
                    can_delete: v.boolean(),
                    can_remove_allowed_users: v.boolean(),
                    can_create_post: v.boolean(),
                    can_reply_as_new_topic: v.boolean(),
                    can_invite_to: v.optional(v.boolean()),
                    can_invite_via_email: v.optional(v.boolean()),
                    can_flag_topic: v.optional(v.boolean()),
                    can_convert_topic: v.boolean(),
                    can_review_topic: v.boolean(),
                    can_close_topic: v.boolean(),
                    can_archive_topic: v.boolean(),
                    can_split_merge_topic: v.boolean(),
                    can_edit_staff_notes: v.boolean(),
                    can_toggle_topic_visibility: v.boolean(),
                    can_pin_unpin_topic: v.boolean(),
                    can_banner_topic: v.optional(v.boolean()),
                    can_moderate_category: v.boolean(),
                    can_remove_self_id: v.pipe(v.number(), v.integer()),
                    participants: v.optional(
                      v.array(
                        v.strictObject({
                          id: v.pipe(v.number(), v.integer()),
                          username: v.string(),
                          name: v.string(),
                          avatar_template: v.string(),
                          post_count: v.pipe(v.number(), v.integer()),
                          primary_group_name: v.nullable(v.string()),
                          flair_name: v.nullable(v.string()),
                          flair_url: v.nullable(v.string()),
                          flair_color: v.nullable(v.string()),
                          flair_bg_color: v.nullable(v.string()),
                          flair_group_id: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
                          admin: v.boolean(),
                          moderator: v.boolean(),
                          trust_level: v.pipe(v.number(), v.integer()),
                        }),
                      ),
                    ),
                    created_by: v.strictObject({
                      id: v.pipe(v.number(), v.integer()),
                      username: v.string(),
                      name: v.string(),
                      avatar_template: v.string(),
                    }),
                    last_poster: v.strictObject({
                      id: v.pipe(v.number(), v.integer()),
                      username: v.string(),
                      name: v.string(),
                      avatar_template: v.string(),
                    }),
                  }),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', v.object({ id: v.string() })),
    validator('header', v.object({ 'api-key': v.string(), 'api-username': v.string() })),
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
    validator('param', v.object({ id: v.string() })),
    validator('header', v.object({ 'api-key': v.string(), 'api-username': v.string() })),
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
                v.partial(
                  v.object({
                    basic_topic: v.partial(
                      v.object({
                        id: v.pipe(v.number(), v.integer()),
                        title: v.string(),
                        fancy_title: v.string(),
                        slug: v.string(),
                        posts_count: v.pipe(v.number(), v.integer()),
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator('param', v.object({ id: v.string() })),
    validator('header', v.object({ 'api-key': v.string(), 'api-username': v.string() })),
    validator(
      'json',
      v.partial(
        v.object({
          topic: v.partial(
            v.object({ title: v.string(), category_id: v.pipe(v.number(), v.integer()) }),
          ),
        }),
      ),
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
                v.partial(
                  v.object({
                    user: v.partial(
                      v.object({
                        id: v.pipe(v.number(), v.integer()),
                        username: v.string(),
                        name: v.string(),
                        avatar_template: v.string(),
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator('param', v.object({ id: v.string() })),
    validator('header', v.object({ 'api-key': v.string(), 'api-username': v.string() })),
    validator('json', v.partial(v.object({ user: v.string(), email: v.string() }))),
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
                v.partial(
                  v.object({
                    group: v.partial(
                      v.object({ id: v.pipe(v.number(), v.integer()), name: v.string() }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator('param', v.object({ id: v.string() })),
    validator('header', v.object({ 'api-key': v.string(), 'api-username': v.string() })),
    validator(
      'json',
      v.partial(
        v.object({
          group: v.pipe(v.string(), v.description('The name of the group to invite')),
          should_notify: v.pipe(
            v.boolean(),
            v.description('Whether to notify the group, it defaults to true'),
          ),
        }),
      ),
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
    validator('param', v.object({ id: v.string() })),
    validator('header', v.object({ 'api-key': v.string(), 'api-username': v.string() })),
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
                v.partial(
                  v.object({
                    success: v.pipe(v.string(), v.metadata({ examples: ['OK'] })),
                    topic_status_update: v.nullable(v.string()),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator('param', v.object({ id: v.string() })),
    validator('header', v.object({ 'api-key': v.string(), 'api-username': v.string() })),
    validator(
      'json',
      v.object({
        status: v.picklist(['closed', 'pinned', 'pinned_globally', 'archived', 'visible']),
        enabled: v.picklist(['true', 'false']),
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
                v.partial(
                  v.object({ success: v.pipe(v.string(), v.metadata({ examples: ['OK'] })) }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator('param', v.object({ id: v.string() })),
    validator('header', v.object({ 'api-key': v.string(), 'api-username': v.string() })),
    validator('json', v.object({ notification_level: v.picklist(['0', '1', '2', '3']) })),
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
                v.partial(
                  v.object({ success: v.pipe(v.string(), v.metadata({ examples: ['OK'] })) }),
                ),
              ),
            },
          },
        },
      },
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
                v.partial(
                  v.object({
                    success: v.pipe(v.string(), v.metadata({ examples: ['OK'] })),
                    execute_at: v.string(),
                    duration: v.nullable(v.string()),
                    based_on_last_post: v.boolean(),
                    closed: v.boolean(),
                    category_id: v.nullable(v.pipe(v.number(), v.integer())),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator('param', v.object({ id: v.string() })),
    validator('header', v.object({ 'api-key': v.string(), 'api-username': v.string() })),
    validator(
      'json',
      v.partial(
        v.object({
          time: v.pipe(v.string(), v.metadata({ examples: [''] })),
          status_type: v.string(),
          based_on_last_post: v.boolean(),
          category_id: v.pipe(v.number(), v.integer()),
        }),
      ),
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
    validator('param', v.object({ external_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
