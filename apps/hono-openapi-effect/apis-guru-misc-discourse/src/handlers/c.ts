import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'

export const cHandler = new Hono()
  .get(
    '/c/:id/show.json',
    describeRoute({
      operationId: 'getCategory',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.StructWithRest(
                    Schema.Struct({
                      category: Schema.StructWithRest(
                        Schema.Struct({
                          all_topics_wiki: Schema.Boolean,
                          allow_badges: Schema.Boolean,
                          allow_global_tags: Schema.optionalKey(Schema.Boolean),
                          allow_unlimited_owner_edits_on_first_post: Schema.Boolean,
                          allowed_tag_groups: Schema.optionalKey(Schema.Array(Schema.Unknown)),
                          allowed_tags: Schema.optionalKey(Schema.Array(Schema.Unknown)),
                          auto_close_based_on_last_post: Schema.Boolean,
                          auto_close_hours: Schema.NullOr(Schema.String),
                          available_groups: Schema.Array(Schema.Unknown),
                          can_delete: Schema.Boolean,
                          can_edit: Schema.Boolean,
                          color: Schema.String,
                          custom_fields: Schema.StructWithRest(Schema.Struct({}), [
                            Schema.Record(Schema.String, Schema.Unknown),
                          ]).check(Schema.makeFilter((input) => Object.keys(input).length === 0)),
                          default_list_filter: Schema.String,
                          default_slow_mode_seconds: Schema.NullOr(Schema.String),
                          default_top_period: Schema.String,
                          default_view: Schema.NullOr(Schema.String),
                          description: Schema.NullOr(Schema.String),
                          description_excerpt: Schema.NullOr(Schema.String),
                          description_text: Schema.NullOr(Schema.String),
                          email_in: Schema.NullOr(Schema.String),
                          email_in_allow_strangers: Schema.Boolean,
                          form_template_ids: Schema.optionalKey(Schema.Array(Schema.Unknown)),
                          group_permissions: Schema.Array(
                            Schema.StructWithRest(
                              Schema.Struct({
                                group_name: Schema.String,
                                permission_type: Schema.Number.check(Schema.isInt()),
                              }),
                              [Schema.Record(Schema.String, Schema.Unknown)],
                            ).check(
                              Schema.makeFilter((input) =>
                                Object.keys(input).every((key) =>
                                  ['group_name', 'permission_type'].includes(key),
                                ),
                              ),
                            ),
                          ),
                          has_children: Schema.NullOr(Schema.String),
                          id: Schema.Number.check(Schema.isInt()),
                          mailinglist_mirror: Schema.Boolean,
                          minimum_required_tags: Schema.Number.check(Schema.isInt()),
                          name: Schema.String,
                          navigate_to_first_post_after_read: Schema.Boolean,
                          notification_level: Schema.Number.check(Schema.isInt()),
                          num_featured_topics: Schema.Number.check(Schema.isInt()),
                          permission: Schema.NullOr(Schema.Number.check(Schema.isInt())),
                          position: Schema.Number.check(Schema.isInt()),
                          post_count: Schema.Number.check(Schema.isInt()),
                          read_only_banner: Schema.NullOr(Schema.String),
                          read_restricted: Schema.Boolean,
                          required_tag_groups: Schema.Array(
                            Schema.StructWithRest(
                              Schema.Struct({
                                min_count: Schema.Number.check(Schema.isInt()),
                                name: Schema.String,
                              }),
                              [Schema.Record(Schema.String, Schema.Unknown)],
                            ).check(
                              Schema.makeFilter((input) =>
                                Object.keys(input).every((key) =>
                                  ['min_count', 'name'].includes(key),
                                ),
                              ),
                            ),
                          ),
                          search_priority: Schema.Number.check(Schema.isInt()),
                          show_subcategory_list: Schema.Boolean,
                          slug: Schema.String,
                          sort_ascending: Schema.NullOr(Schema.String),
                          sort_order: Schema.NullOr(Schema.String),
                          subcategory_list_style: Schema.String,
                          text_color: Schema.String,
                          topic_count: Schema.Number.check(Schema.isInt()),
                          topic_featured_link_allowed: Schema.Boolean,
                          topic_template: Schema.NullOr(Schema.String),
                          topic_url: Schema.NullOr(Schema.String),
                          uploaded_background: Schema.NullOr(Schema.String),
                          uploaded_logo: Schema.NullOr(Schema.String),
                          uploaded_logo_dark: Schema.NullOr(Schema.String),
                        }),
                        [Schema.Record(Schema.String, Schema.Unknown)],
                      ).check(
                        Schema.makeFilter((input) =>
                          Object.keys(input).every((key) =>
                            [
                              'all_topics_wiki',
                              'allow_badges',
                              'allow_global_tags',
                              'allow_unlimited_owner_edits_on_first_post',
                              'allowed_tag_groups',
                              'allowed_tags',
                              'auto_close_based_on_last_post',
                              'auto_close_hours',
                              'available_groups',
                              'can_delete',
                              'can_edit',
                              'color',
                              'custom_fields',
                              'default_list_filter',
                              'default_slow_mode_seconds',
                              'default_top_period',
                              'default_view',
                              'description',
                              'description_excerpt',
                              'description_text',
                              'email_in',
                              'email_in_allow_strangers',
                              'form_template_ids',
                              'group_permissions',
                              'has_children',
                              'id',
                              'mailinglist_mirror',
                              'minimum_required_tags',
                              'name',
                              'navigate_to_first_post_after_read',
                              'notification_level',
                              'num_featured_topics',
                              'permission',
                              'position',
                              'post_count',
                              'read_only_banner',
                              'read_restricted',
                              'required_tag_groups',
                              'search_priority',
                              'show_subcategory_list',
                              'slug',
                              'sort_ascending',
                              'sort_order',
                              'subcategory_list_style',
                              'text_color',
                              'topic_count',
                              'topic_featured_link_allowed',
                              'topic_template',
                              'topic_url',
                              'uploaded_background',
                              'uploaded_logo',
                              'uploaded_logo_dark',
                            ].includes(key),
                          ),
                        ),
                      ),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) => ['category'].includes(key)),
                    ),
                  ),
                ),
              ),
            },
          },
          description: 'response',
        },
      },
      summary: 'Show category',
      tags: ['Categories'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/c/:slug/:id.json',
    describeRoute({
      operationId: 'listCategoryTopics',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.StructWithRest(
                    Schema.Struct({
                      primary_groups: Schema.optionalKey(Schema.Array(Schema.Unknown)),
                      topic_list: Schema.StructWithRest(
                        Schema.Struct({
                          can_create_topic: Schema.Boolean,
                          per_page: Schema.Number.check(Schema.isInt()),
                          top_tags: Schema.optionalKey(Schema.Array(Schema.Unknown)),
                          topics: Schema.Array(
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
                                has_summary: Schema.Boolean,
                                highest_post_number: Schema.Number.check(Schema.isInt()),
                                id: Schema.Number.check(Schema.isInt()),
                                image_url: Schema.NullOr(Schema.String),
                                last_posted_at: Schema.String,
                                last_poster_username: Schema.String,
                                like_count: Schema.Number.check(Schema.isInt()),
                                liked: Schema.NullOr(Schema.String),
                                pinned: Schema.Boolean,
                                pinned_globally: Schema.Boolean,
                                posters: Schema.Array(
                                  Schema.StructWithRest(
                                    Schema.Struct({
                                      description: Schema.String,
                                      extras: Schema.String,
                                      primary_group_id: Schema.NullOr(Schema.String),
                                      user_id: Schema.Number.check(Schema.isInt()),
                                    }),
                                    [Schema.Record(Schema.String, Schema.Unknown)],
                                  ).check(
                                    Schema.makeFilter((input) =>
                                      Object.keys(input).every((key) =>
                                        [
                                          'description',
                                          'extras',
                                          'primary_group_id',
                                          'user_id',
                                        ].includes(key),
                                      ),
                                    ),
                                  ),
                                ),
                                posts_count: Schema.Number.check(Schema.isInt()),
                                reply_count: Schema.Number.check(Schema.isInt()),
                                slug: Schema.String,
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
                                    'has_summary',
                                    'highest_post_number',
                                    'id',
                                    'image_url',
                                    'last_posted_at',
                                    'last_poster_username',
                                    'like_count',
                                    'liked',
                                    'pinned',
                                    'pinned_globally',
                                    'posters',
                                    'posts_count',
                                    'reply_count',
                                    'slug',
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
                        }),
                        [Schema.Record(Schema.String, Schema.Unknown)],
                      ).check(
                        Schema.makeFilter((input) =>
                          Object.keys(input).every((key) =>
                            ['can_create_topic', 'per_page', 'top_tags', 'topics'].includes(key),
                          ),
                        ),
                      ),
                      users: Schema.optionalKey(
                        Schema.Array(
                          Schema.StructWithRest(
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
                        ),
                      ),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) =>
                        ['primary_groups', 'topic_list', 'users'].includes(key),
                      ),
                    ),
                  ),
                ),
              ),
            },
          },
          description: 'success response',
        },
      },
      summary: 'List topics',
      tags: ['Categories'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          slug: Schema.String,
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
