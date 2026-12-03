import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'

export const cHandler = new Hono()
  .get(
    '/c/:slug/:id.json',
    describeRoute({
      summary: 'List topics',
      tags: ['Categories'],
      operationId: 'listCategoryTopics',
      responses: {
        '200': {
          description: 'success response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.StructWithRest(
                    Schema.Struct({
                      users: Schema.optionalKey(
                        Schema.Array(
                          Schema.StructWithRest(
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
                        ),
                      ),
                      primary_groups: Schema.optionalKey(Schema.Array(Schema.Unknown)),
                      topic_list: Schema.StructWithRest(
                        Schema.Struct({
                          filter: Schema.optionalKey(Schema.String),
                          can_create_topic: Schema.Boolean,
                          per_page: Schema.Number.check(Schema.isInt()),
                          top_tags: Schema.optionalKey(
                            Schema.Array(
                              Schema.Struct({
                                id: Schema.Number.check(Schema.isInt()),
                                name: Schema.String,
                                slug: Schema.String,
                              }),
                            ),
                          ),
                          topics: Schema.Array(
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
                                last_posted_at: Schema.String,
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
                                views: Schema.Number.check(Schema.isInt()),
                                like_count: Schema.Number.check(Schema.isInt()),
                                has_summary: Schema.Boolean,
                                last_poster_username: Schema.String,
                                category_id: Schema.Number.check(Schema.isInt()),
                                pinned_globally: Schema.Boolean,
                                featured_link: Schema.NullOr(Schema.String),
                                posters: Schema.Array(
                                  Schema.StructWithRest(
                                    Schema.Struct({
                                      extras: Schema.String,
                                      description: Schema.String,
                                      user_id: Schema.Number.check(Schema.isInt()),
                                      primary_group_id: Schema.NullOr(
                                        Schema.Number.check(Schema.isInt()),
                                      ),
                                    }),
                                    [Schema.Record(Schema.String, Schema.Unknown)],
                                  ).check(
                                    Schema.makeFilter((input) =>
                                      Object.keys(input).every((key) =>
                                        [
                                          'extras',
                                          'description',
                                          'user_id',
                                          'primary_group_id',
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
                                    'views',
                                    'like_count',
                                    'has_summary',
                                    'last_poster_username',
                                    'category_id',
                                    'pinned_globally',
                                    'featured_link',
                                    'posters',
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
                            [
                              'filter',
                              'can_create_topic',
                              'per_page',
                              'top_tags',
                              'topics',
                            ].includes(key),
                          ),
                        ),
                      ),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) =>
                        ['users', 'primary_groups', 'topic_list'].includes(key),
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
  .get(
    '/c/:id/show.json',
    describeRoute({
      summary: 'Show category',
      tags: ['Categories'],
      operationId: 'getCategory',
      responses: {
        '200': {
          description: 'response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.StructWithRest(
                    Schema.Struct({
                      category: Schema.StructWithRest(
                        Schema.Struct({
                          id: Schema.Number.check(Schema.isInt()),
                          name: Schema.String,
                          color: Schema.String,
                          text_color: Schema.String,
                          style_type: Schema.String,
                          emoji: Schema.NullOr(Schema.String),
                          icon: Schema.NullOr(Schema.String),
                          slug: Schema.String,
                          locale: Schema.optionalKey(Schema.NullOr(Schema.String)),
                          topic_count: Schema.Number.check(Schema.isInt()),
                          post_count: Schema.Number.check(Schema.isInt()),
                          position: Schema.Number.check(Schema.isInt()),
                          description: Schema.NullOr(Schema.String),
                          description_text: Schema.NullOr(Schema.String),
                          description_excerpt: Schema.NullOr(Schema.String),
                          topic_url: Schema.NullOr(Schema.String),
                          read_restricted: Schema.Boolean,
                          permission: Schema.NullOr(Schema.Number.check(Schema.isInt())),
                          notification_level: Schema.Number.check(Schema.isInt()),
                          can_edit: Schema.Boolean,
                          topic_template: Schema.NullOr(Schema.String),
                          topic_title_placeholder: Schema.NullOr(Schema.String),
                          form_template_ids: Schema.optionalKey(Schema.Array(Schema.Unknown)),
                          has_children: Schema.NullOr(Schema.Boolean),
                          subcategory_count: Schema.NullOr(Schema.Number.check(Schema.isInt())),
                          sort_order: Schema.NullOr(Schema.String),
                          sort_ascending: Schema.NullOr(Schema.String),
                          show_subcategory_list: Schema.Boolean,
                          num_featured_topics: Schema.Number.check(Schema.isInt()),
                          default_view: Schema.NullOr(Schema.String),
                          subcategory_list_style: Schema.String,
                          default_top_period: Schema.String,
                          default_list_filter: Schema.String,
                          minimum_required_tags: Schema.Number.check(Schema.isInt()),
                          navigate_to_first_post_after_read: Schema.Boolean,
                          custom_fields: Schema.StructWithRest(Schema.Struct({}), [
                            Schema.Record(Schema.String, Schema.Unknown),
                          ]).check(Schema.makeFilter((input) => Object.keys(input).length === 0)),
                          allowed_tags: Schema.optionalKey(Schema.Array(Schema.Unknown)),
                          allowed_tag_groups: Schema.optionalKey(Schema.Array(Schema.Unknown)),
                          allow_global_tags: Schema.optionalKey(Schema.Boolean),
                          required_tag_groups: Schema.Array(
                            Schema.StructWithRest(
                              Schema.Struct({
                                name: Schema.String,
                                min_count: Schema.Number.check(Schema.isInt()),
                              }),
                              [Schema.Record(Schema.String, Schema.Unknown)],
                            ).check(
                              Schema.makeFilter((input) =>
                                Object.keys(input).every((key) =>
                                  ['name', 'min_count'].includes(key),
                                ),
                              ),
                            ),
                          ),
                          category_setting: Schema.optionalKey(
                            Schema.StructWithRest(
                              Schema.Struct({
                                auto_bump_cooldown_days: Schema.optionalKey(
                                  Schema.Number.check(Schema.isInt()),
                                ),
                                num_auto_bump_daily: Schema.optionalKey(
                                  Schema.NullOr(Schema.Number.check(Schema.isInt())),
                                ),
                                require_reply_approval: Schema.optionalKey(
                                  Schema.NullOr(Schema.Boolean),
                                ),
                                require_topic_approval: Schema.optionalKey(
                                  Schema.NullOr(Schema.Boolean),
                                ),
                                nested_replies_default: Schema.optionalKey(
                                  Schema.NullOr(Schema.Boolean),
                                ),
                                topic_posting_review_mode: Schema.optionalKey(Schema.String),
                                reply_posting_review_mode: Schema.optionalKey(Schema.String),
                              }),
                              [Schema.Record(Schema.String, Schema.Unknown)],
                            ).check(
                              Schema.makeFilter((input) =>
                                Object.keys(input).every((key) =>
                                  [
                                    'auto_bump_cooldown_days',
                                    'num_auto_bump_daily',
                                    'require_reply_approval',
                                    'require_topic_approval',
                                    'nested_replies_default',
                                    'topic_posting_review_mode',
                                    'reply_posting_review_mode',
                                  ].includes(key),
                                ),
                              ),
                            ),
                          ),
                          category_localizations: Schema.optionalKey(Schema.Array(Schema.Unknown)),
                          read_only_banner: Schema.NullOr(Schema.String),
                          permission_groups: Schema.optionalKey(
                            Schema.Array(
                              Schema.StructWithRest(
                                Schema.Struct({
                                  id: Schema.Number.check(Schema.isInt()),
                                  name: Schema.String,
                                }),
                                [Schema.Record(Schema.String, Schema.Unknown)],
                              ).check(
                                Schema.makeFilter((input) =>
                                  Object.keys(input).every((key) => ['id', 'name'].includes(key)),
                                ),
                              ),
                            ),
                          ),
                          available_groups: Schema.Array(Schema.Unknown),
                          auto_close_hours: Schema.NullOr(Schema.String),
                          auto_close_based_on_last_post: Schema.Boolean,
                          allow_unlimited_owner_edits_on_first_post: Schema.Boolean,
                          default_slow_mode_seconds: Schema.NullOr(Schema.String),
                          group_permissions: Schema.Array(
                            Schema.StructWithRest(
                              Schema.Struct({
                                permission_type: Schema.Number.check(Schema.isInt()),
                                group_name: Schema.String,
                                group_id: Schema.Number.check(Schema.isInt()),
                              }),
                              [Schema.Record(Schema.String, Schema.Unknown)],
                            ).check(
                              Schema.makeFilter((input) =>
                                Object.keys(input).every((key) =>
                                  ['permission_type', 'group_name', 'group_id'].includes(key),
                                ),
                              ),
                            ),
                          ),
                          email_in: Schema.NullOr(Schema.String),
                          email_in_allow_strangers: Schema.Boolean,
                          mailinglist_mirror: Schema.Boolean,
                          all_topics_wiki: Schema.Boolean,
                          can_delete: Schema.Boolean,
                          allow_badges: Schema.Boolean,
                          topic_featured_link_allowed: Schema.Boolean,
                          search_priority: Schema.Number.check(Schema.isInt()),
                          topic_posting_review_group_ids: Schema.Array(
                            Schema.Number.check(Schema.isInt()),
                          ),
                          reply_posting_review_group_ids: Schema.Array(
                            Schema.Number.check(Schema.isInt()),
                          ),
                          uploaded_logo: Schema.NullOr(Schema.String),
                          uploaded_logo_dark: Schema.NullOr(Schema.String),
                          uploaded_background: Schema.NullOr(Schema.String),
                          uploaded_background_dark: Schema.NullOr(Schema.String),
                          category_types: Schema.optionalKey(Schema.Struct({})),
                          category_type_settings: Schema.optionalKey(Schema.Struct({})),
                          available_category_types: Schema.optionalKey(
                            Schema.Array(
                              Schema.StructWithRest(
                                Schema.Struct({
                                  id: Schema.String,
                                  name: Schema.String,
                                  title: Schema.String,
                                  description: Schema.String,
                                  icon: Schema.String,
                                  svg_icon: Schema.NullOr(Schema.String),
                                  available: Schema.Boolean,
                                  visible: Schema.Boolean,
                                  configuration_schema: Schema.Struct({}),
                                }),
                                [Schema.Record(Schema.String, Schema.Unknown)],
                              ).check(
                                Schema.makeFilter((input) =>
                                  Object.keys(input).every((key) =>
                                    [
                                      'id',
                                      'name',
                                      'title',
                                      'description',
                                      'icon',
                                      'svg_icon',
                                      'available',
                                      'visible',
                                      'configuration_schema',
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
                              'id',
                              'name',
                              'color',
                              'text_color',
                              'style_type',
                              'emoji',
                              'icon',
                              'slug',
                              'locale',
                              'topic_count',
                              'post_count',
                              'position',
                              'description',
                              'description_text',
                              'description_excerpt',
                              'topic_url',
                              'read_restricted',
                              'permission',
                              'notification_level',
                              'can_edit',
                              'topic_template',
                              'topic_title_placeholder',
                              'form_template_ids',
                              'has_children',
                              'subcategory_count',
                              'sort_order',
                              'sort_ascending',
                              'show_subcategory_list',
                              'num_featured_topics',
                              'default_view',
                              'subcategory_list_style',
                              'default_top_period',
                              'default_list_filter',
                              'minimum_required_tags',
                              'navigate_to_first_post_after_read',
                              'custom_fields',
                              'allowed_tags',
                              'allowed_tag_groups',
                              'allow_global_tags',
                              'required_tag_groups',
                              'category_setting',
                              'category_localizations',
                              'read_only_banner',
                              'permission_groups',
                              'available_groups',
                              'auto_close_hours',
                              'auto_close_based_on_last_post',
                              'allow_unlimited_owner_edits_on_first_post',
                              'default_slow_mode_seconds',
                              'group_permissions',
                              'email_in',
                              'email_in_allow_strangers',
                              'mailinglist_mirror',
                              'all_topics_wiki',
                              'can_delete',
                              'allow_badges',
                              'topic_featured_link_allowed',
                              'search_priority',
                              'topic_posting_review_group_ids',
                              'reply_posting_review_group_ids',
                              'uploaded_logo',
                              'uploaded_logo_dark',
                              'uploaded_background',
                              'uploaded_background_dark',
                              'category_types',
                              'category_type_settings',
                              'available_category_types',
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
        },
      },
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
