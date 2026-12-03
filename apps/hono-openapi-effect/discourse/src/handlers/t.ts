import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'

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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    post_stream: Schema.optionalKey(
                      Schema.Struct({
                        posts: Schema.optionalKey(
                          Schema.Array(
                            Schema.Struct({
                              id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                              name: Schema.optionalKey(Schema.NullOr(Schema.String)),
                              username: Schema.optionalKey(Schema.String),
                              avatar_template: Schema.optionalKey(Schema.String),
                              created_at: Schema.optionalKey(Schema.String),
                              cooked: Schema.optionalKey(Schema.String),
                              post_number: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                              post_type: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                              updated_at: Schema.optionalKey(Schema.String),
                              reply_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                              reply_to_post_number: Schema.optionalKey(
                                Schema.NullOr(Schema.String),
                              ),
                              quote_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                              incoming_link_count: Schema.optionalKey(
                                Schema.Number.check(Schema.isInt()),
                              ),
                              reads: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                              readers_count: Schema.optionalKey(
                                Schema.Number.check(Schema.isInt()),
                              ),
                              score: Schema.optionalKey(Schema.Number),
                              yours: Schema.optionalKey(Schema.Boolean),
                              topic_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                              topic_slug: Schema.optionalKey(Schema.String),
                              display_username: Schema.optionalKey(Schema.NullOr(Schema.String)),
                              primary_group_name: Schema.optionalKey(Schema.NullOr(Schema.String)),
                              flair_name: Schema.optionalKey(Schema.NullOr(Schema.String)),
                              flair_url: Schema.optionalKey(Schema.NullOr(Schema.String)),
                              flair_bg_color: Schema.optionalKey(Schema.NullOr(Schema.String)),
                              flair_color: Schema.optionalKey(Schema.NullOr(Schema.String)),
                              version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                              can_edit: Schema.optionalKey(Schema.Boolean),
                              can_delete: Schema.optionalKey(Schema.Boolean),
                              can_recover: Schema.optionalKey(Schema.Boolean),
                              can_wiki: Schema.optionalKey(Schema.Boolean),
                              read: Schema.optionalKey(Schema.Boolean),
                              user_title: Schema.optionalKey(Schema.NullOr(Schema.String)),
                              actions_summary: Schema.optionalKey(
                                Schema.Array(
                                  Schema.Struct({
                                    id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                                    can_act: Schema.optionalKey(Schema.Boolean),
                                  }),
                                ),
                              ),
                              moderator: Schema.optionalKey(Schema.Boolean),
                              admin: Schema.optionalKey(Schema.Boolean),
                              staff: Schema.optionalKey(Schema.Boolean),
                              user_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                              hidden: Schema.optionalKey(Schema.Boolean),
                              trust_level: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                              deleted_at: Schema.optionalKey(Schema.NullOr(Schema.String)),
                              user_deleted: Schema.optionalKey(Schema.Boolean),
                              edit_reason: Schema.optionalKey(Schema.NullOr(Schema.String)),
                              can_view_edit_history: Schema.optionalKey(Schema.Boolean),
                              wiki: Schema.optionalKey(Schema.Boolean),
                              reviewable_id: Schema.optionalKey(
                                Schema.Number.check(Schema.isInt()),
                              ),
                              reviewable_score_count: Schema.optionalKey(
                                Schema.Number.check(Schema.isInt()),
                              ),
                              reviewable_score_pending_count: Schema.optionalKey(
                                Schema.Number.check(Schema.isInt()),
                              ),
                            }),
                          ),
                        ),
                      }),
                    ),
                    id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                  }),
                ),
              ),
            },
          },
        },
      },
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
                Schema.toStandardSchemaV1(
                  Schema.StructWithRest(
                    Schema.Struct({
                      post_stream: Schema.StructWithRest(
                        Schema.Struct({
                          posts: Schema.Array(
                            Schema.StructWithRest(
                              Schema.Struct({
                                id: Schema.Number.check(Schema.isInt()),
                                name: Schema.String,
                                username: Schema.String,
                                avatar_template: Schema.String,
                                created_at: Schema.String,
                                cooked: Schema.String,
                                post_number: Schema.Number.check(Schema.isInt()),
                                post_type: Schema.Number.check(Schema.isInt()),
                                updated_at: Schema.String,
                                reply_count: Schema.Number.check(Schema.isInt()),
                                reply_to_post_number: Schema.NullOr(Schema.String),
                                quote_count: Schema.Number.check(Schema.isInt()),
                                incoming_link_count: Schema.Number.check(Schema.isInt()),
                                reads: Schema.Number.check(Schema.isInt()),
                                readers_count: Schema.Number.check(Schema.isInt()),
                                score: Schema.Number,
                                yours: Schema.Boolean,
                                topic_id: Schema.Number.check(Schema.isInt()),
                                topic_slug: Schema.String,
                                display_username: Schema.String,
                                primary_group_name: Schema.NullOr(Schema.String),
                                flair_name: Schema.NullOr(Schema.String),
                                flair_url: Schema.NullOr(Schema.String),
                                flair_bg_color: Schema.NullOr(Schema.String),
                                flair_color: Schema.NullOr(Schema.String),
                                version: Schema.Number.check(Schema.isInt()),
                                can_edit: Schema.Boolean,
                                can_delete: Schema.Boolean,
                                can_recover: Schema.Boolean,
                                can_see_hidden_post: Schema.optionalKey(Schema.Boolean),
                                can_wiki: Schema.Boolean,
                                link_counts: Schema.Array(
                                  Schema.StructWithRest(
                                    Schema.Struct({
                                      url: Schema.String,
                                      internal: Schema.Boolean,
                                      reflection: Schema.Boolean,
                                      title: Schema.String,
                                      clicks: Schema.Number.check(Schema.isInt()),
                                    }),
                                    [Schema.Record(Schema.String, Schema.Unknown)],
                                  ).check(
                                    Schema.makeFilter((input) =>
                                      Object.keys(input).every((key) =>
                                        [
                                          'url',
                                          'internal',
                                          'reflection',
                                          'title',
                                          'clicks',
                                        ].includes(key),
                                      ),
                                    ),
                                  ),
                                ),
                                read: Schema.Boolean,
                                user_title: Schema.NullOr(Schema.String),
                                bookmarked: Schema.Boolean,
                                actions_summary: Schema.Array(
                                  Schema.StructWithRest(
                                    Schema.Struct({
                                      id: Schema.Number.check(Schema.isInt()),
                                      can_act: Schema.Boolean,
                                    }),
                                    [Schema.Record(Schema.String, Schema.Unknown)],
                                  ).check(
                                    Schema.makeFilter((input) =>
                                      Object.keys(input).every((key) =>
                                        ['id', 'can_act'].includes(key),
                                      ),
                                    ),
                                  ),
                                ),
                                moderator: Schema.Boolean,
                                admin: Schema.Boolean,
                                staff: Schema.Boolean,
                                user_id: Schema.Number.check(Schema.isInt()),
                                hidden: Schema.Boolean,
                                trust_level: Schema.Number.check(Schema.isInt()),
                                deleted_at: Schema.NullOr(Schema.String),
                                user_deleted: Schema.Boolean,
                                edit_reason: Schema.NullOr(Schema.String),
                                can_view_edit_history: Schema.Boolean,
                                wiki: Schema.Boolean,
                                reviewable_id: Schema.Number.check(Schema.isInt()),
                                reviewable_score_count: Schema.Number.check(Schema.isInt()),
                                reviewable_score_pending_count: Schema.Number.check(Schema.isInt()),
                              }),
                              [Schema.Record(Schema.String, Schema.Unknown)],
                            ).check(
                              Schema.makeFilter((input) =>
                                Object.keys(input).every((key) =>
                                  [
                                    'id',
                                    'name',
                                    'username',
                                    'avatar_template',
                                    'created_at',
                                    'cooked',
                                    'post_number',
                                    'post_type',
                                    'updated_at',
                                    'reply_count',
                                    'reply_to_post_number',
                                    'quote_count',
                                    'incoming_link_count',
                                    'reads',
                                    'readers_count',
                                    'score',
                                    'yours',
                                    'topic_id',
                                    'topic_slug',
                                    'display_username',
                                    'primary_group_name',
                                    'flair_name',
                                    'flair_url',
                                    'flair_bg_color',
                                    'flair_color',
                                    'version',
                                    'can_edit',
                                    'can_delete',
                                    'can_recover',
                                    'can_see_hidden_post',
                                    'can_wiki',
                                    'link_counts',
                                    'read',
                                    'user_title',
                                    'bookmarked',
                                    'actions_summary',
                                    'moderator',
                                    'admin',
                                    'staff',
                                    'user_id',
                                    'hidden',
                                    'trust_level',
                                    'deleted_at',
                                    'user_deleted',
                                    'edit_reason',
                                    'can_view_edit_history',
                                    'wiki',
                                    'reviewable_id',
                                    'reviewable_score_count',
                                    'reviewable_score_pending_count',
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
                      timeline_lookup: Schema.Array(Schema.Unknown),
                      suggested_topics: Schema.Array(
                        Schema.StructWithRest(
                          Schema.Struct({
                            id: Schema.Number.check(Schema.isInt()),
                            title: Schema.String,
                            fancy_title: Schema.String,
                            slug: Schema.String,
                            posts_count: Schema.Number.check(Schema.isInt()),
                            reply_count: Schema.Number.check(Schema.isInt()),
                            highest_post_number: Schema.Number.check(Schema.isInt()),
                            image_url: Schema.NullOr(Schema.String),
                            created_at: Schema.String,
                            last_posted_at: Schema.NullOr(Schema.String),
                            bumped: Schema.Boolean,
                            bumped_at: Schema.String,
                            archetype: Schema.String,
                            unseen: Schema.Boolean,
                            pinned: Schema.Boolean,
                            unpinned: Schema.NullOr(Schema.String),
                            excerpt: Schema.String,
                            visible: Schema.Boolean,
                            closed: Schema.Boolean,
                            archived: Schema.Boolean,
                            bookmarked: Schema.NullOr(Schema.String),
                            liked: Schema.NullOr(Schema.String),
                            tags: Schema.Array(
                              Schema.Struct({
                                id: Schema.Number.check(Schema.isInt()),
                                name: Schema.String,
                                slug: Schema.String,
                              }),
                            ),
                            tags_descriptions: Schema.StructWithRest(Schema.Struct({}), [
                              Schema.Record(Schema.String, Schema.Unknown),
                            ]).check(Schema.makeFilter((input) => Object.keys(input).length === 0)),
                            like_count: Schema.Number.check(Schema.isInt()),
                            views: Schema.Number.check(Schema.isInt()),
                            category_id: Schema.Number.check(Schema.isInt()),
                            featured_link: Schema.NullOr(Schema.String),
                            posters: Schema.Array(
                              Schema.StructWithRest(
                                Schema.Struct({
                                  extras: Schema.String,
                                  description: Schema.String,
                                  user: Schema.StructWithRest(
                                    Schema.Struct({
                                      id: Schema.Number.check(Schema.isInt()),
                                      username: Schema.String,
                                      name: Schema.String,
                                      avatar_template: Schema.String,
                                    }),
                                    [Schema.Record(Schema.String, Schema.Unknown)],
                                  ).check(
                                    Schema.makeFilter((input) =>
                                      Object.keys(input).every((key) =>
                                        ['id', 'username', 'name', 'avatar_template'].includes(key),
                                      ),
                                    ),
                                  ),
                                }),
                                [Schema.Record(Schema.String, Schema.Unknown)],
                              ).check(
                                Schema.makeFilter((input) =>
                                  Object.keys(input).every((key) =>
                                    ['extras', 'description', 'user'].includes(key),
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
                                'id',
                                'title',
                                'fancy_title',
                                'slug',
                                'posts_count',
                                'reply_count',
                                'highest_post_number',
                                'image_url',
                                'created_at',
                                'last_posted_at',
                                'bumped',
                                'bumped_at',
                                'archetype',
                                'unseen',
                                'pinned',
                                'unpinned',
                                'excerpt',
                                'visible',
                                'closed',
                                'archived',
                                'bookmarked',
                                'liked',
                                'tags',
                                'tags_descriptions',
                                'like_count',
                                'views',
                                'category_id',
                                'featured_link',
                                'posters',
                              ].includes(key),
                            ),
                          ),
                        ),
                      ),
                      tags: Schema.Array(
                        Schema.Struct({
                          id: Schema.Number.check(Schema.isInt()),
                          name: Schema.String,
                          slug: Schema.String,
                        }),
                      ),
                      tags_descriptions: Schema.StructWithRest(Schema.Struct({}), [
                        Schema.Record(Schema.String, Schema.Unknown),
                      ]).check(Schema.makeFilter((input) => Object.keys(input).length === 0)),
                      id: Schema.Number.check(Schema.isInt()),
                      title: Schema.String,
                      fancy_title: Schema.String,
                      posts_count: Schema.Number.check(Schema.isInt()),
                      created_at: Schema.String,
                      views: Schema.Number.check(Schema.isInt()),
                      reply_count: Schema.Number.check(Schema.isInt()),
                      like_count: Schema.Number.check(Schema.isInt()),
                      last_posted_at: Schema.NullOr(Schema.String),
                      visible: Schema.Boolean,
                      closed: Schema.Boolean,
                      archived: Schema.Boolean,
                      has_summary: Schema.Boolean,
                      archetype: Schema.String,
                      slug: Schema.String,
                      category_id: Schema.Number.check(Schema.isInt()),
                      word_count: Schema.NullOr(Schema.Number.check(Schema.isInt())),
                      deleted_at: Schema.NullOr(Schema.String),
                      user_id: Schema.Number.check(Schema.isInt()),
                      featured_link: Schema.NullOr(Schema.String),
                      pinned_globally: Schema.Boolean,
                      pinned_at: Schema.NullOr(Schema.String),
                      pinned_until: Schema.NullOr(Schema.String),
                      image_url: Schema.NullOr(Schema.String),
                      slow_mode_seconds: Schema.Number.check(Schema.isInt()),
                      draft: Schema.NullOr(Schema.String),
                      draft_key: Schema.String,
                      draft_sequence: Schema.Number.check(Schema.isInt()),
                      unpinned: Schema.NullOr(Schema.String),
                      pinned: Schema.Boolean,
                      current_post_number: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                      highest_post_number: Schema.NullOr(Schema.Number.check(Schema.isInt())),
                      deleted_by: Schema.NullOr(Schema.String),
                      has_deleted: Schema.Boolean,
                      actions_summary: Schema.Array(
                        Schema.StructWithRest(
                          Schema.Struct({
                            id: Schema.Number.check(Schema.isInt()),
                            count: Schema.Number.check(Schema.isInt()),
                            hidden: Schema.Boolean,
                            can_act: Schema.Boolean,
                          }),
                          [Schema.Record(Schema.String, Schema.Unknown)],
                        ).check(
                          Schema.makeFilter((input) =>
                            Object.keys(input).every((key) =>
                              ['id', 'count', 'hidden', 'can_act'].includes(key),
                            ),
                          ),
                        ),
                      ),
                      chunk_size: Schema.Number.check(Schema.isInt()),
                      bookmarked: Schema.Boolean,
                      bookmarks: Schema.Array(Schema.Unknown),
                      topic_timer: Schema.NullOr(Schema.String),
                      message_bus_last_id: Schema.Number.check(Schema.isInt()),
                      participant_count: Schema.Number.check(Schema.isInt()),
                      show_read_indicator: Schema.Boolean,
                      thumbnails: Schema.NullOr(Schema.String),
                      slow_mode_enabled_until: Schema.NullOr(Schema.String),
                      details: Schema.StructWithRest(
                        Schema.Struct({
                          can_edit: Schema.Boolean,
                          notification_level: Schema.Number.check(Schema.isInt()),
                          can_move_posts: Schema.Boolean,
                          can_delete: Schema.Boolean,
                          can_remove_allowed_users: Schema.Boolean,
                          can_create_post: Schema.Boolean,
                          can_reply_as_new_topic: Schema.Boolean,
                          can_invite_to: Schema.optionalKey(Schema.Boolean),
                          can_invite_via_email: Schema.optionalKey(Schema.Boolean),
                          can_flag_topic: Schema.optionalKey(Schema.Boolean),
                          can_convert_topic: Schema.Boolean,
                          can_review_topic: Schema.Boolean,
                          can_close_topic: Schema.Boolean,
                          can_archive_topic: Schema.Boolean,
                          can_split_merge_topic: Schema.Boolean,
                          can_edit_staff_notes: Schema.Boolean,
                          can_toggle_topic_visibility: Schema.Boolean,
                          can_pin_unpin_topic: Schema.Boolean,
                          can_banner_topic: Schema.optionalKey(Schema.Boolean),
                          can_moderate_category: Schema.Boolean,
                          can_remove_self_id: Schema.Number.check(Schema.isInt()),
                          participants: Schema.optionalKey(
                            Schema.Array(
                              Schema.StructWithRest(
                                Schema.Struct({
                                  id: Schema.Number.check(Schema.isInt()),
                                  username: Schema.String,
                                  name: Schema.String,
                                  avatar_template: Schema.String,
                                  post_count: Schema.Number.check(Schema.isInt()),
                                  primary_group_name: Schema.NullOr(Schema.String),
                                  flair_name: Schema.NullOr(Schema.String),
                                  flair_url: Schema.NullOr(Schema.String),
                                  flair_color: Schema.NullOr(Schema.String),
                                  flair_bg_color: Schema.NullOr(Schema.String),
                                  flair_group_id: Schema.optionalKey(
                                    Schema.NullOr(Schema.Number.check(Schema.isInt())),
                                  ),
                                  admin: Schema.Boolean,
                                  moderator: Schema.Boolean,
                                  trust_level: Schema.Number.check(Schema.isInt()),
                                }),
                                [Schema.Record(Schema.String, Schema.Unknown)],
                              ).check(
                                Schema.makeFilter((input) =>
                                  Object.keys(input).every((key) =>
                                    [
                                      'id',
                                      'username',
                                      'name',
                                      'avatar_template',
                                      'post_count',
                                      'primary_group_name',
                                      'flair_name',
                                      'flair_url',
                                      'flair_color',
                                      'flair_bg_color',
                                      'flair_group_id',
                                      'admin',
                                      'moderator',
                                      'trust_level',
                                    ].includes(key),
                                  ),
                                ),
                              ),
                            ),
                          ),
                          created_by: Schema.StructWithRest(
                            Schema.Struct({
                              id: Schema.Number.check(Schema.isInt()),
                              username: Schema.String,
                              name: Schema.String,
                              avatar_template: Schema.String,
                            }),
                            [Schema.Record(Schema.String, Schema.Unknown)],
                          ).check(
                            Schema.makeFilter((input) =>
                              Object.keys(input).every((key) =>
                                ['id', 'username', 'name', 'avatar_template'].includes(key),
                              ),
                            ),
                          ),
                          last_poster: Schema.StructWithRest(
                            Schema.Struct({
                              id: Schema.Number.check(Schema.isInt()),
                              username: Schema.String,
                              name: Schema.String,
                              avatar_template: Schema.String,
                            }),
                            [Schema.Record(Schema.String, Schema.Unknown)],
                          ).check(
                            Schema.makeFilter((input) =>
                              Object.keys(input).every((key) =>
                                ['id', 'username', 'name', 'avatar_template'].includes(key),
                              ),
                            ),
                          ),
                        }),
                        [Schema.Record(Schema.String, Schema.Unknown)],
                      ).check(
                        Schema.makeFilter((input) =>
                          Object.keys(input).every((key) =>
                            [
                              'can_edit',
                              'notification_level',
                              'can_move_posts',
                              'can_delete',
                              'can_remove_allowed_users',
                              'can_create_post',
                              'can_reply_as_new_topic',
                              'can_invite_to',
                              'can_invite_via_email',
                              'can_flag_topic',
                              'can_convert_topic',
                              'can_review_topic',
                              'can_close_topic',
                              'can_archive_topic',
                              'can_split_merge_topic',
                              'can_edit_staff_notes',
                              'can_toggle_topic_visibility',
                              'can_pin_unpin_topic',
                              'can_banner_topic',
                              'can_moderate_category',
                              'can_remove_self_id',
                              'participants',
                              'created_by',
                              'last_poster',
                            ].includes(key),
                          ),
                        ),
                      ),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) =>
                        [
                          'post_stream',
                          'timeline_lookup',
                          'suggested_topics',
                          'tags',
                          'tags_descriptions',
                          'id',
                          'title',
                          'fancy_title',
                          'posts_count',
                          'created_at',
                          'views',
                          'reply_count',
                          'like_count',
                          'last_posted_at',
                          'visible',
                          'closed',
                          'archived',
                          'has_summary',
                          'archetype',
                          'slug',
                          'category_id',
                          'word_count',
                          'deleted_at',
                          'user_id',
                          'featured_link',
                          'pinned_globally',
                          'pinned_at',
                          'pinned_until',
                          'image_url',
                          'slow_mode_seconds',
                          'draft',
                          'draft_key',
                          'draft_sequence',
                          'unpinned',
                          'pinned',
                          'current_post_number',
                          'highest_post_number',
                          'deleted_by',
                          'has_deleted',
                          'actions_summary',
                          'chunk_size',
                          'bookmarked',
                          'bookmarks',
                          'topic_timer',
                          'message_bus_last_id',
                          'participant_count',
                          'show_read_indicator',
                          'thumbnails',
                          'slow_mode_enabled_until',
                          'details',
                        ].includes(key),
                      ),
                    ),
                  ),
                ),
              ),
            },
          },
        },
      },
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
      summary: 'Remove a topic',
      tags: ['Topics'],
      operationId: 'removeTopic',
      responses: { '200': { description: 'specific posts' } },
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    basic_topic: Schema.optionalKey(
                      Schema.Struct({
                        id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                        title: Schema.optionalKey(Schema.String),
                        fancy_title: Schema.optionalKey(Schema.String),
                        slug: Schema.optionalKey(Schema.String),
                        posts_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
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
              title: Schema.optionalKey(Schema.String),
              category_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            }),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    user: Schema.optionalKey(
                      Schema.Struct({
                        id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                        username: Schema.optionalKey(Schema.String),
                        name: Schema.optionalKey(Schema.String),
                        avatar_template: Schema.optionalKey(Schema.String),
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
          user: Schema.optionalKey(Schema.String),
          email: Schema.optionalKey(Schema.String),
        }),
      ),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    group: Schema.optionalKey(
                      Schema.Struct({
                        id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                        name: Schema.optionalKey(Schema.String),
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
          group: Schema.optionalKey(
            Schema.String.annotate({ description: 'The name of the group to invite' }),
          ),
          should_notify: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether to notify the group, it defaults to true',
            }),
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
        },
      },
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
          status: Schema.Literals(['closed', 'pinned', 'pinned_globally', 'archived', 'visible']),
          enabled: Schema.Literals(['true', 'false']),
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
        },
      },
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
        },
      },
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    success: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['OK'] }),
                    ),
                    execute_at: Schema.optionalKey(Schema.String),
                    duration: Schema.optionalKey(Schema.NullOr(Schema.String)),
                    based_on_last_post: Schema.optionalKey(Schema.Boolean),
                    closed: Schema.optionalKey(Schema.Boolean),
                    category_id: Schema.optionalKey(
                      Schema.NullOr(Schema.Number.check(Schema.isInt())),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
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
          time: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [''] })),
          status_type: Schema.optionalKey(Schema.String),
          based_on_last_post: Schema.optionalKey(Schema.Boolean),
          category_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ external_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
