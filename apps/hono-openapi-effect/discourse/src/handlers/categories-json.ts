import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'

export const categoriesJsonHandler = new Hono()
  .get(
    '/categories.json',
    describeRoute({
      summary: 'Retrieves a list of categories',
      tags: ['Categories'],
      operationId: 'listCategories',
      responses: {
        '200': {
          description: 'success response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.StructWithRest(
                    Schema.Struct({
                      category_list: Schema.StructWithRest(
                        Schema.Struct({
                          can_create_category: Schema.Boolean,
                          can_create_topic: Schema.Boolean,
                          categories: Schema.Array(
                            Schema.StructWithRest(
                              Schema.Struct({
                                id: Schema.Number.check(Schema.isInt()),
                                name: Schema.String,
                                color: Schema.String,
                                text_color: Schema.String,
                                style_type: Schema.String,
                                emoji: Schema.NullOr(Schema.String),
                                icon: Schema.NullOr(Schema.String),
                                slug: Schema.String,
                                topic_count: Schema.Number.check(Schema.isInt()),
                                post_count: Schema.Number.check(Schema.isInt()),
                                position: Schema.Number.check(Schema.isInt()),
                                description: Schema.NullOr(Schema.String),
                                description_text: Schema.NullOr(Schema.String),
                                description_excerpt: Schema.NullOr(Schema.String),
                                topic_url: Schema.NullOr(Schema.String),
                                read_restricted: Schema.Boolean,
                                permission: Schema.Number.check(Schema.isInt()),
                                notification_level: Schema.Number.check(Schema.isInt()),
                                can_edit: Schema.Boolean,
                                topic_template: Schema.NullOr(Schema.String),
                                topic_title_placeholder: Schema.NullOr(Schema.String),
                                has_children: Schema.Boolean,
                                subcategory_count: Schema.NullOr(
                                  Schema.Number.check(Schema.isInt()),
                                ),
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
                                topics_day: Schema.Number.check(Schema.isInt()),
                                topics_week: Schema.Number.check(Schema.isInt()),
                                topics_month: Schema.Number.check(Schema.isInt()),
                                topics_year: Schema.Number.check(Schema.isInt()),
                                topics_all_time: Schema.Number.check(Schema.isInt()),
                                is_uncategorized: Schema.optionalKey(Schema.Boolean),
                                subcategory_ids: Schema.Array(Schema.Unknown),
                                subcategory_list: Schema.optionalKey(
                                  Schema.NullOr(Schema.Array(Schema.Unknown)),
                                ),
                                uploaded_logo: Schema.NullOr(Schema.String),
                                uploaded_logo_dark: Schema.NullOr(Schema.String),
                                uploaded_background: Schema.NullOr(Schema.String),
                                uploaded_background_dark: Schema.NullOr(Schema.String),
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
                                    'topics_day',
                                    'topics_week',
                                    'topics_month',
                                    'topics_year',
                                    'topics_all_time',
                                    'is_uncategorized',
                                    'subcategory_ids',
                                    'subcategory_list',
                                    'uploaded_logo',
                                    'uploaded_logo_dark',
                                    'uploaded_background',
                                    'uploaded_background_dark',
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
                            ['can_create_category', 'can_create_topic', 'categories'].includes(key),
                          ),
                        ),
                      ),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) => ['category_list'].includes(key)),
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
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include_subcategories: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .pipe(Schema.decodeTo(Schema.Literal(true))),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/categories.json',
    describeRoute({
      summary: 'Creates a category',
      tags: ['Categories'],
      operationId: 'createCategory',
      responses: {
        '200': {
          description: 'success response',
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
      'json',
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            name: Schema.String,
            color: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['49d9e9'] })),
            text_color: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['f0fcfd'] }),
            ),
            style_type: Schema.optionalKey(Schema.String),
            emoji: Schema.optionalKey(Schema.String),
            icon: Schema.optionalKey(Schema.String),
            parent_category_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            allow_badges: Schema.optionalKey(Schema.Boolean),
            slug: Schema.optionalKey(Schema.String),
            topic_featured_links_allowed: Schema.optionalKey(Schema.Boolean),
            permissions: Schema.optionalKey(
              Schema.Struct({
                everyone: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
                ),
                staff: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
              }),
            ),
            search_priority: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            form_template_ids: Schema.optionalKey(Schema.Array(Schema.Unknown)),
            category_localizations: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  id: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt()).annotate({
                      description:
                        'The unique identifier for an existing localization.\nMust be included otherwise the record will be deleted.',
                    }),
                  ),
                  locale: Schema.String.annotate({
                    description:
                      "The locale for the localization, e.g., 'en',\n'zh_CN'. Locale should be in the list of SiteSetting.content_localization_supported_locales.",
                  }),
                  name: Schema.String.annotate({
                    description: 'The name of the category in the specified locale.',
                  }),
                  description: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        'The description excerpt of the category in the\nspecified locale.',
                    }),
                  ),
                }),
              ),
            ),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              [
                'name',
                'color',
                'text_color',
                'style_type',
                'emoji',
                'icon',
                'parent_category_id',
                'allow_badges',
                'slug',
                'topic_featured_links_allowed',
                'permissions',
                'search_priority',
                'form_template_ids',
                'category_localizations',
              ].includes(key),
            ),
          ),
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
