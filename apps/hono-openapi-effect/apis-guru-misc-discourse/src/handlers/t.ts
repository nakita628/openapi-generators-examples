import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'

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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    basic_topic: Schema.optionalKey(
                      Schema.Struct({
                        fancy_title: Schema.optionalKey(Schema.String),
                        id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                        posts_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                        slug: Schema.optionalKey(Schema.String),
                        title: Schema.optionalKey(Schema.String),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'api-key': Schema.String, 'api-username': Schema.String }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          topic: Schema.optionalKey(
            Schema.Struct({
              category_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
              title: Schema.optionalKey(Schema.String),
            }),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ external_id: Schema.String }))),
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
                Schema.toStandardSchemaV1(
                  Schema.StructWithRest(
                    Schema.Struct({
                      actions_summary: Schema.Array(
                        Schema.StructWithRest(
                          Schema.Struct({
                            can_act: Schema.Boolean,
                            count: Schema.Number.check(Schema.isInt()),
                            hidden: Schema.Boolean,
                            id: Schema.Number.check(Schema.isInt()),
                          }),
                          [Schema.Record(Schema.String, Schema.Unknown)],
                        ).check(
                          Schema.makeFilter((input) =>
                            Object.keys(input).every((key) =>
                              ['can_act', 'count', 'hidden', 'id'].includes(key),
                            ),
                          ),
                        ),
                      ),
                      archetype: Schema.String,
                      archived: Schema.Boolean,
                      bookmarked: Schema.Boolean,
                      bookmarks: Schema.Array(Schema.Unknown),
                      category_id: Schema.Number.check(Schema.isInt()),
                      chunk_size: Schema.Number.check(Schema.isInt()),
                      closed: Schema.Boolean,
                      created_at: Schema.String,
                      current_post_number: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                      deleted_at: Schema.NullOr(Schema.String),
                      deleted_by: Schema.NullOr(Schema.String),
                      details: Schema.StructWithRest(
                        Schema.Struct({
                          can_archive_topic: Schema.Boolean,
                          can_close_topic: Schema.Boolean,
                          can_convert_topic: Schema.Boolean,
                          can_create_post: Schema.Boolean,
                          can_delete: Schema.Boolean,
                          can_edit: Schema.Boolean,
                          can_edit_staff_notes: Schema.Boolean,
                          can_flag_topic: Schema.optionalKey(Schema.Boolean),
                          can_invite_to: Schema.optionalKey(Schema.Boolean),
                          can_invite_via_email: Schema.optionalKey(Schema.Boolean),
                          can_moderate_category: Schema.Boolean,
                          can_move_posts: Schema.Boolean,
                          can_pin_unpin_topic: Schema.Boolean,
                          can_remove_allowed_users: Schema.Boolean,
                          can_remove_self_id: Schema.Number.check(Schema.isInt()),
                          can_reply_as_new_topic: Schema.Boolean,
                          can_review_topic: Schema.Boolean,
                          can_split_merge_topic: Schema.Boolean,
                          can_toggle_topic_visibility: Schema.Boolean,
                          created_by: Schema.StructWithRest(
                            Schema.Struct({
                              avatar_template: Schema.String,
                              id: Schema.Number.check(Schema.isInt()),
                              name: Schema.String,
                              username: Schema.String,
                            }),
                            [Schema.Record(Schema.String, Schema.Unknown)],
                          ).check(
                            Schema.makeFilter((input) =>
                              Object.keys(input).every((key) =>
                                ['avatar_template', 'id', 'name', 'username'].includes(key),
                              ),
                            ),
                          ),
                          last_poster: Schema.StructWithRest(
                            Schema.Struct({
                              avatar_template: Schema.String,
                              id: Schema.Number.check(Schema.isInt()),
                              name: Schema.String,
                              username: Schema.String,
                            }),
                            [Schema.Record(Schema.String, Schema.Unknown)],
                          ).check(
                            Schema.makeFilter((input) =>
                              Object.keys(input).every((key) =>
                                ['avatar_template', 'id', 'name', 'username'].includes(key),
                              ),
                            ),
                          ),
                          notification_level: Schema.Number.check(Schema.isInt()),
                          participants: Schema.optionalKey(
                            Schema.Array(
                              Schema.StructWithRest(
                                Schema.Struct({
                                  admin: Schema.Boolean,
                                  avatar_template: Schema.String,
                                  flair_bg_color: Schema.NullOr(Schema.String),
                                  flair_color: Schema.NullOr(Schema.String),
                                  flair_name: Schema.NullOr(Schema.String),
                                  flair_url: Schema.NullOr(Schema.String),
                                  id: Schema.Number.check(Schema.isInt()),
                                  moderator: Schema.Boolean,
                                  name: Schema.String,
                                  post_count: Schema.Number.check(Schema.isInt()),
                                  primary_group_name: Schema.NullOr(Schema.String),
                                  trust_level: Schema.Number.check(Schema.isInt()),
                                  username: Schema.String,
                                }),
                                [Schema.Record(Schema.String, Schema.Unknown)],
                              ).check(
                                Schema.makeFilter((input) =>
                                  Object.keys(input).every((key) =>
                                    [
                                      'admin',
                                      'avatar_template',
                                      'flair_bg_color',
                                      'flair_color',
                                      'flair_name',
                                      'flair_url',
                                      'id',
                                      'moderator',
                                      'name',
                                      'post_count',
                                      'primary_group_name',
                                      'trust_level',
                                      'username',
                                    ].includes(key),
                                  ),
                                ),
                              ),
                            ),
                          ),
                        }),
                        [Schema.Record(Schema.String, Schema.Unknown)],
                      ).check(
                        Schema.makeFilter((input) =>
                          Object.keys(input).every((key) =>
                            [
                              'can_archive_topic',
                              'can_close_topic',
                              'can_convert_topic',
                              'can_create_post',
                              'can_delete',
                              'can_edit',
                              'can_edit_staff_notes',
                              'can_flag_topic',
                              'can_invite_to',
                              'can_invite_via_email',
                              'can_moderate_category',
                              'can_move_posts',
                              'can_pin_unpin_topic',
                              'can_remove_allowed_users',
                              'can_remove_self_id',
                              'can_reply_as_new_topic',
                              'can_review_topic',
                              'can_split_merge_topic',
                              'can_toggle_topic_visibility',
                              'created_by',
                              'last_poster',
                              'notification_level',
                              'participants',
                            ].includes(key),
                          ),
                        ),
                      ),
                      draft: Schema.NullOr(Schema.String),
                      draft_key: Schema.String,
                      draft_sequence: Schema.Number.check(Schema.isInt()),
                      fancy_title: Schema.String,
                      featured_link: Schema.NullOr(Schema.String),
                      has_deleted: Schema.Boolean,
                      has_summary: Schema.Boolean,
                      highest_post_number: Schema.NullOr(Schema.Number.check(Schema.isInt())),
                      id: Schema.Number.check(Schema.isInt()),
                      image_url: Schema.NullOr(Schema.String),
                      last_posted_at: Schema.NullOr(Schema.String),
                      like_count: Schema.Number.check(Schema.isInt()),
                      message_bus_last_id: Schema.Number.check(Schema.isInt()),
                      participant_count: Schema.Number.check(Schema.isInt()),
                      pinned: Schema.Boolean,
                      pinned_at: Schema.NullOr(Schema.String),
                      pinned_globally: Schema.Boolean,
                      pinned_until: Schema.NullOr(Schema.String),
                      post_stream: Schema.StructWithRest(
                        Schema.Struct({
                          posts: Schema.Array(
                            Schema.StructWithRest(
                              Schema.Struct({
                                actions_summary: Schema.Array(
                                  Schema.StructWithRest(
                                    Schema.Struct({
                                      can_act: Schema.Boolean,
                                      id: Schema.Number.check(Schema.isInt()),
                                    }),
                                    [Schema.Record(Schema.String, Schema.Unknown)],
                                  ).check(
                                    Schema.makeFilter((input) =>
                                      Object.keys(input).every((key) =>
                                        ['can_act', 'id'].includes(key),
                                      ),
                                    ),
                                  ),
                                ),
                                admin: Schema.Boolean,
                                avatar_template: Schema.String,
                                bookmarked: Schema.Boolean,
                                can_delete: Schema.Boolean,
                                can_edit: Schema.Boolean,
                                can_recover: Schema.Boolean,
                                can_view_edit_history: Schema.Boolean,
                                can_wiki: Schema.Boolean,
                                cooked: Schema.String,
                                created_at: Schema.String,
                                deleted_at: Schema.NullOr(Schema.String),
                                display_username: Schema.String,
                                edit_reason: Schema.NullOr(Schema.String),
                                flair_bg_color: Schema.NullOr(Schema.String),
                                flair_color: Schema.NullOr(Schema.String),
                                flair_name: Schema.NullOr(Schema.String),
                                flair_url: Schema.NullOr(Schema.String),
                                hidden: Schema.Boolean,
                                id: Schema.Number.check(Schema.isInt()),
                                incoming_link_count: Schema.Number.check(Schema.isInt()),
                                link_counts: Schema.Array(
                                  Schema.StructWithRest(
                                    Schema.Struct({
                                      clicks: Schema.Number.check(Schema.isInt()),
                                      internal: Schema.Boolean,
                                      reflection: Schema.Boolean,
                                      title: Schema.String,
                                      url: Schema.String,
                                    }),
                                    [Schema.Record(Schema.String, Schema.Unknown)],
                                  ).check(
                                    Schema.makeFilter((input) =>
                                      Object.keys(input).every((key) =>
                                        [
                                          'clicks',
                                          'internal',
                                          'reflection',
                                          'title',
                                          'url',
                                        ].includes(key),
                                      ),
                                    ),
                                  ),
                                ),
                                moderator: Schema.Boolean,
                                name: Schema.String,
                                post_number: Schema.Number.check(Schema.isInt()),
                                post_type: Schema.Number.check(Schema.isInt()),
                                primary_group_name: Schema.NullOr(Schema.String),
                                quote_count: Schema.Number.check(Schema.isInt()),
                                read: Schema.Boolean,
                                readers_count: Schema.Number.check(Schema.isInt()),
                                reads: Schema.Number.check(Schema.isInt()),
                                reply_count: Schema.Number.check(Schema.isInt()),
                                reply_to_post_number: Schema.NullOr(Schema.String),
                                reviewable_id: Schema.Number.check(Schema.isInt()),
                                reviewable_score_count: Schema.Number.check(Schema.isInt()),
                                reviewable_score_pending_count: Schema.Number.check(Schema.isInt()),
                                score: Schema.Number.check(Schema.isInt()),
                                staff: Schema.Boolean,
                                topic_id: Schema.Number.check(Schema.isInt()),
                                topic_slug: Schema.String,
                                trust_level: Schema.Number.check(Schema.isInt()),
                                updated_at: Schema.String,
                                user_deleted: Schema.Boolean,
                                user_id: Schema.Number.check(Schema.isInt()),
                                user_title: Schema.NullOr(Schema.String),
                                username: Schema.String,
                                version: Schema.Number.check(Schema.isInt()),
                                wiki: Schema.Boolean,
                                yours: Schema.Boolean,
                              }),
                              [Schema.Record(Schema.String, Schema.Unknown)],
                            ).check(
                              Schema.makeFilter((input) =>
                                Object.keys(input).every((key) =>
                                  [
                                    'actions_summary',
                                    'admin',
                                    'avatar_template',
                                    'bookmarked',
                                    'can_delete',
                                    'can_edit',
                                    'can_recover',
                                    'can_view_edit_history',
                                    'can_wiki',
                                    'cooked',
                                    'created_at',
                                    'deleted_at',
                                    'display_username',
                                    'edit_reason',
                                    'flair_bg_color',
                                    'flair_color',
                                    'flair_name',
                                    'flair_url',
                                    'hidden',
                                    'id',
                                    'incoming_link_count',
                                    'link_counts',
                                    'moderator',
                                    'name',
                                    'post_number',
                                    'post_type',
                                    'primary_group_name',
                                    'quote_count',
                                    'read',
                                    'readers_count',
                                    'reads',
                                    'reply_count',
                                    'reply_to_post_number',
                                    'reviewable_id',
                                    'reviewable_score_count',
                                    'reviewable_score_pending_count',
                                    'score',
                                    'staff',
                                    'topic_id',
                                    'topic_slug',
                                    'trust_level',
                                    'updated_at',
                                    'user_deleted',
                                    'user_id',
                                    'user_title',
                                    'username',
                                    'version',
                                    'wiki',
                                    'yours',
                                  ].includes(key),
                                ),
                              ),
                            ),
                          ),
                          stream: Schema.Array(Schema.Unknown),
                        }),
                        [Schema.Record(Schema.String, Schema.Unknown)],
                      ).check(
                        Schema.makeFilter((input) =>
                          Object.keys(input).every((key) => ['posts', 'stream'].includes(key)),
                        ),
                      ),
                      posts_count: Schema.Number.check(Schema.isInt()),
                      reply_count: Schema.Number.check(Schema.isInt()),
                      show_read_indicator: Schema.Boolean,
                      slow_mode_enabled_until: Schema.NullOr(Schema.String),
                      slow_mode_seconds: Schema.Number.check(Schema.isInt()),
                      slug: Schema.String,
                      suggested_topics: Schema.Array(
                        Schema.StructWithRest(
                          Schema.Struct({
                            archetype: Schema.String,
                            archived: Schema.Boolean,
                            bookmarked: Schema.NullOr(Schema.String),
                            bumped: Schema.Boolean,
                            bumped_at: Schema.String,
                            category_id: Schema.Number.check(Schema.isInt()),
                            closed: Schema.Boolean,
                            created_at: Schema.String,
                            excerpt: Schema.String,
                            fancy_title: Schema.String,
                            featured_link: Schema.NullOr(Schema.String),
                            highest_post_number: Schema.Number.check(Schema.isInt()),
                            id: Schema.Number.check(Schema.isInt()),
                            image_url: Schema.NullOr(Schema.String),
                            last_posted_at: Schema.NullOr(Schema.String),
                            like_count: Schema.Number.check(Schema.isInt()),
                            liked: Schema.NullOr(Schema.String),
                            pinned: Schema.Boolean,
                            posters: Schema.Array(
                              Schema.StructWithRest(
                                Schema.Struct({
                                  description: Schema.String,
                                  extras: Schema.String,
                                  user: Schema.StructWithRest(
                                    Schema.Struct({
                                      avatar_template: Schema.String,
                                      id: Schema.Number.check(Schema.isInt()),
                                      name: Schema.String,
                                      username: Schema.String,
                                    }),
                                    [Schema.Record(Schema.String, Schema.Unknown)],
                                  ).check(
                                    Schema.makeFilter((input) =>
                                      Object.keys(input).every((key) =>
                                        ['avatar_template', 'id', 'name', 'username'].includes(key),
                                      ),
                                    ),
                                  ),
                                }),
                                [Schema.Record(Schema.String, Schema.Unknown)],
                              ).check(
                                Schema.makeFilter((input) =>
                                  Object.keys(input).every((key) =>
                                    ['description', 'extras', 'user'].includes(key),
                                  ),
                                ),
                              ),
                            ),
                            posts_count: Schema.Number.check(Schema.isInt()),
                            reply_count: Schema.Number.check(Schema.isInt()),
                            slug: Schema.String,
                            tags: Schema.Array(Schema.Unknown),
                            tags_descriptions: Schema.StructWithRest(Schema.Struct({}), [
                              Schema.Record(Schema.String, Schema.Unknown),
                            ]).check(Schema.makeFilter((input) => Object.keys(input).length === 0)),
                            title: Schema.String,
                            unpinned: Schema.NullOr(Schema.String),
                            unseen: Schema.Boolean,
                            views: Schema.Number.check(Schema.isInt()),
                            visible: Schema.Boolean,
                          }),
                          [Schema.Record(Schema.String, Schema.Unknown)],
                        ).check(
                          Schema.makeFilter((input) =>
                            Object.keys(input).every((key) =>
                              [
                                'archetype',
                                'archived',
                                'bookmarked',
                                'bumped',
                                'bumped_at',
                                'category_id',
                                'closed',
                                'created_at',
                                'excerpt',
                                'fancy_title',
                                'featured_link',
                                'highest_post_number',
                                'id',
                                'image_url',
                                'last_posted_at',
                                'like_count',
                                'liked',
                                'pinned',
                                'posters',
                                'posts_count',
                                'reply_count',
                                'slug',
                                'tags',
                                'tags_descriptions',
                                'title',
                                'unpinned',
                                'unseen',
                                'views',
                                'visible',
                              ].includes(key),
                            ),
                          ),
                        ),
                      ),
                      tags: Schema.Array(Schema.Unknown),
                      tags_descriptions: Schema.StructWithRest(Schema.Struct({}), [
                        Schema.Record(Schema.String, Schema.Unknown),
                      ]).check(Schema.makeFilter((input) => Object.keys(input).length === 0)),
                      thumbnails: Schema.NullOr(Schema.String),
                      timeline_lookup: Schema.Array(Schema.Unknown),
                      title: Schema.String,
                      topic_timer: Schema.NullOr(Schema.String),
                      unpinned: Schema.NullOr(Schema.String),
                      user_id: Schema.Number.check(Schema.isInt()),
                      views: Schema.Number.check(Schema.isInt()),
                      visible: Schema.Boolean,
                      word_count: Schema.NullOr(Schema.Number.check(Schema.isInt())),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) =>
                        [
                          'actions_summary',
                          'archetype',
                          'archived',
                          'bookmarked',
                          'bookmarks',
                          'category_id',
                          'chunk_size',
                          'closed',
                          'created_at',
                          'current_post_number',
                          'deleted_at',
                          'deleted_by',
                          'details',
                          'draft',
                          'draft_key',
                          'draft_sequence',
                          'fancy_title',
                          'featured_link',
                          'has_deleted',
                          'has_summary',
                          'highest_post_number',
                          'id',
                          'image_url',
                          'last_posted_at',
                          'like_count',
                          'message_bus_last_id',
                          'participant_count',
                          'pinned',
                          'pinned_at',
                          'pinned_globally',
                          'pinned_until',
                          'post_stream',
                          'posts_count',
                          'reply_count',
                          'show_read_indicator',
                          'slow_mode_enabled_until',
                          'slow_mode_seconds',
                          'slug',
                          'suggested_topics',
                          'tags',
                          'tags_descriptions',
                          'thumbnails',
                          'timeline_lookup',
                          'title',
                          'topic_timer',
                          'unpinned',
                          'user_id',
                          'views',
                          'visible',
                          'word_count',
                        ].includes(key),
                      ),
                    ),
                  ),
                ),
              ),
            },
          },
          description: 'specific posts',
        },
      },
      summary: 'Get a single topic',
      tags: ['Topics'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'api-key': Schema.String, 'api-username': Schema.String }),
      ),
    ),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'api-key': Schema.String, 'api-username': Schema.String }),
      ),
    ),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'api-key': Schema.String, 'api-username': Schema.String }),
      ),
    ),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    success: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['OK'] }),
                    ),
                  }),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'api-key': Schema.String, 'api-username': Schema.String }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          timestamp: Schema.String.annotate({ jsonSchemaExamples: ['1594291380'] }),
        }),
      ),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    user: Schema.optionalKey(
                      Schema.Struct({
                        avatar_template: Schema.optionalKey(Schema.String),
                        id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                        name: Schema.optionalKey(Schema.String),
                        username: Schema.optionalKey(Schema.String),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'api-key': Schema.String, 'api-username': Schema.String }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          email: Schema.optionalKey(Schema.String),
          user: Schema.optionalKey(Schema.String),
        }),
      ),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    success: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['OK'] }),
                    ),
                  }),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'api-key': Schema.String, 'api-username': Schema.String }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ notification_level: Schema.Literals(['0', '1', '2', '3']) }),
      ),
    ),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    post_stream: Schema.optionalKey(
                      Schema.Struct({
                        posts: Schema.optionalKey(
                          Schema.Array(
                            Schema.Struct({
                              actions_summary: Schema.optionalKey(
                                Schema.Array(
                                  Schema.Struct({
                                    can_act: Schema.optionalKey(Schema.Boolean),
                                    id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                                  }),
                                ),
                              ),
                              admin: Schema.optionalKey(Schema.Boolean),
                              avatar_template: Schema.optionalKey(Schema.String),
                              can_delete: Schema.optionalKey(Schema.Boolean),
                              can_edit: Schema.optionalKey(Schema.Boolean),
                              can_recover: Schema.optionalKey(Schema.Boolean),
                              can_view_edit_history: Schema.optionalKey(Schema.Boolean),
                              can_wiki: Schema.optionalKey(Schema.Boolean),
                              cooked: Schema.optionalKey(Schema.String),
                              created_at: Schema.optionalKey(Schema.String),
                              deleted_at: Schema.optionalKey(Schema.NullOr(Schema.String)),
                              display_username: Schema.optionalKey(Schema.NullOr(Schema.String)),
                              edit_reason: Schema.optionalKey(Schema.NullOr(Schema.String)),
                              flair_bg_color: Schema.optionalKey(Schema.NullOr(Schema.String)),
                              flair_color: Schema.optionalKey(Schema.NullOr(Schema.String)),
                              flair_name: Schema.optionalKey(Schema.NullOr(Schema.String)),
                              flair_url: Schema.optionalKey(Schema.NullOr(Schema.String)),
                              hidden: Schema.optionalKey(Schema.Boolean),
                              id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                              incoming_link_count: Schema.optionalKey(
                                Schema.Number.check(Schema.isInt()),
                              ),
                              moderator: Schema.optionalKey(Schema.Boolean),
                              name: Schema.optionalKey(Schema.NullOr(Schema.String)),
                              post_number: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                              post_type: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                              primary_group_name: Schema.optionalKey(Schema.NullOr(Schema.String)),
                              quote_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                              read: Schema.optionalKey(Schema.Boolean),
                              readers_count: Schema.optionalKey(
                                Schema.Number.check(Schema.isInt()),
                              ),
                              reads: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                              reply_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                              reply_to_post_number: Schema.optionalKey(
                                Schema.NullOr(Schema.String),
                              ),
                              reviewable_id: Schema.optionalKey(
                                Schema.Number.check(Schema.isInt()),
                              ),
                              reviewable_score_count: Schema.optionalKey(
                                Schema.Number.check(Schema.isInt()),
                              ),
                              reviewable_score_pending_count: Schema.optionalKey(
                                Schema.Number.check(Schema.isInt()),
                              ),
                              score: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                              staff: Schema.optionalKey(Schema.Boolean),
                              topic_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                              topic_slug: Schema.optionalKey(Schema.String),
                              trust_level: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                              updated_at: Schema.optionalKey(Schema.String),
                              user_deleted: Schema.optionalKey(Schema.Boolean),
                              user_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                              user_title: Schema.optionalKey(Schema.NullOr(Schema.String)),
                              username: Schema.optionalKey(Schema.String),
                              version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                              wiki: Schema.optionalKey(Schema.Boolean),
                              yours: Schema.optionalKey(Schema.Boolean),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'api-key': Schema.String, 'api-username': Schema.String }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'post_ids[]': Schema.Number.check(Schema.isInt()) }),
      ),
    ),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    success: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['OK'] }),
                    ),
                    topic_status_update: Schema.optionalKey(Schema.NullOr(Schema.String)),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'api-key': Schema.String, 'api-username': Schema.String }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          enabled: Schema.Literals(['true', 'false']),
          status: Schema.Literals(['closed', 'pinned', 'pinned_globally', 'archived', 'visible']),
          until: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Only required for `pinned` and `pinned_globally`',
              jsonSchemaExamples: ['2030-12-31'],
            }),
          ),
        }),
      ),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    based_on_last_post: Schema.optionalKey(Schema.Boolean),
                    category_id: Schema.optionalKey(Schema.NullOr(Schema.String)),
                    closed: Schema.optionalKey(Schema.Boolean),
                    duration: Schema.optionalKey(Schema.NullOr(Schema.String)),
                    execute_at: Schema.optionalKey(Schema.String),
                    success: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['OK'] }),
                    ),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'api-key': Schema.String, 'api-username': Schema.String }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          based_on_last_post: Schema.optionalKey(Schema.Boolean),
          category_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          status_type: Schema.optionalKey(Schema.String),
          time: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [''] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
