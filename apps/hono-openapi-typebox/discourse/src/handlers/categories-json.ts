import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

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
                toStandardSchemaV1(
                  Type.Object(
                    {
                      category_list: Type.Object(
                        {
                          can_create_category: Type.Boolean(),
                          can_create_topic: Type.Boolean(),
                          categories: Type.Array(
                            Type.Object(
                              {
                                id: Type.Integer(),
                                name: Type.String(),
                                color: Type.String(),
                                text_color: Type.String(),
                                style_type: Type.String(),
                                emoji: Type.Union([Type.String(), Type.Null()]),
                                icon: Type.Union([Type.String(), Type.Null()]),
                                slug: Type.String(),
                                topic_count: Type.Integer(),
                                post_count: Type.Integer(),
                                position: Type.Integer(),
                                description: Type.Union([Type.String(), Type.Null()]),
                                description_text: Type.Union([Type.String(), Type.Null()]),
                                description_excerpt: Type.Union([Type.String(), Type.Null()]),
                                topic_url: Type.Union([Type.String(), Type.Null()]),
                                read_restricted: Type.Boolean(),
                                permission: Type.Integer(),
                                notification_level: Type.Integer(),
                                can_edit: Type.Boolean(),
                                topic_template: Type.Union([Type.String(), Type.Null()]),
                                topic_title_placeholder: Type.Union([Type.String(), Type.Null()]),
                                has_children: Type.Boolean(),
                                subcategory_count: Type.Union([Type.Integer(), Type.Null()]),
                                sort_order: Type.Union([Type.String(), Type.Null()]),
                                sort_ascending: Type.Union([Type.String(), Type.Null()]),
                                show_subcategory_list: Type.Boolean(),
                                num_featured_topics: Type.Integer(),
                                default_view: Type.Union([Type.String(), Type.Null()]),
                                subcategory_list_style: Type.String(),
                                default_top_period: Type.String(),
                                default_list_filter: Type.String(),
                                minimum_required_tags: Type.Integer(),
                                navigate_to_first_post_after_read: Type.Boolean(),
                                topics_day: Type.Integer(),
                                topics_week: Type.Integer(),
                                topics_month: Type.Integer(),
                                topics_year: Type.Integer(),
                                topics_all_time: Type.Integer(),
                                is_uncategorized: Type.Optional(Type.Boolean()),
                                subcategory_ids: Type.Array(Type.Any()),
                                subcategory_list: Type.Optional(
                                  Type.Union([Type.Array(Type.Any()), Type.Null()]),
                                ),
                                uploaded_logo: Type.Union([Type.String(), Type.Null()]),
                                uploaded_logo_dark: Type.Union([Type.String(), Type.Null()]),
                                uploaded_background: Type.Union([Type.String(), Type.Null()]),
                                uploaded_background_dark: Type.Union([Type.String(), Type.Null()]),
                              },
                              { additionalProperties: false },
                            ),
                          ),
                        },
                        { additionalProperties: false },
                      ),
                    },
                    { additionalProperties: false },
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
      toStandardSchemaV1(Type.Object({ include_subcategories: Type.Optional(Type.Literal(true)) })),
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
                toStandardSchemaV1(
                  Type.Object(
                    {
                      category: Type.Object(
                        {
                          id: Type.Integer(),
                          name: Type.String(),
                          color: Type.String(),
                          text_color: Type.String(),
                          style_type: Type.String(),
                          emoji: Type.Union([Type.String(), Type.Null()]),
                          icon: Type.Union([Type.String(), Type.Null()]),
                          slug: Type.String(),
                          locale: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                          topic_count: Type.Integer(),
                          post_count: Type.Integer(),
                          position: Type.Integer(),
                          description: Type.Union([Type.String(), Type.Null()]),
                          description_text: Type.Union([Type.String(), Type.Null()]),
                          description_excerpt: Type.Union([Type.String(), Type.Null()]),
                          topic_url: Type.Union([Type.String(), Type.Null()]),
                          read_restricted: Type.Boolean(),
                          permission: Type.Union([Type.Integer(), Type.Null()]),
                          notification_level: Type.Integer(),
                          can_edit: Type.Boolean(),
                          topic_template: Type.Union([Type.String(), Type.Null()]),
                          topic_title_placeholder: Type.Union([Type.String(), Type.Null()]),
                          form_template_ids: Type.Optional(Type.Array(Type.Any())),
                          has_children: Type.Union([Type.Boolean(), Type.Null()]),
                          subcategory_count: Type.Union([Type.Integer(), Type.Null()]),
                          sort_order: Type.Union([Type.String(), Type.Null()]),
                          sort_ascending: Type.Union([Type.String(), Type.Null()]),
                          show_subcategory_list: Type.Boolean(),
                          num_featured_topics: Type.Integer(),
                          default_view: Type.Union([Type.String(), Type.Null()]),
                          subcategory_list_style: Type.String(),
                          default_top_period: Type.String(),
                          default_list_filter: Type.String(),
                          minimum_required_tags: Type.Integer(),
                          navigate_to_first_post_after_read: Type.Boolean(),
                          custom_fields: Type.Object({}, { additionalProperties: false }),
                          allowed_tags: Type.Optional(Type.Array(Type.Any())),
                          allowed_tag_groups: Type.Optional(Type.Array(Type.Any())),
                          allow_global_tags: Type.Optional(Type.Boolean()),
                          required_tag_groups: Type.Array(
                            Type.Object(
                              { name: Type.String(), min_count: Type.Integer() },
                              { additionalProperties: false },
                            ),
                          ),
                          category_setting: Type.Optional(
                            Type.Object(
                              {
                                auto_bump_cooldown_days: Type.Optional(Type.Integer()),
                                num_auto_bump_daily: Type.Optional(
                                  Type.Union([Type.Integer(), Type.Null()]),
                                ),
                                require_reply_approval: Type.Optional(
                                  Type.Union([Type.Boolean(), Type.Null()]),
                                ),
                                require_topic_approval: Type.Optional(
                                  Type.Union([Type.Boolean(), Type.Null()]),
                                ),
                                nested_replies_default: Type.Optional(
                                  Type.Union([Type.Boolean(), Type.Null()]),
                                ),
                                topic_posting_review_mode: Type.Optional(Type.String()),
                                reply_posting_review_mode: Type.Optional(Type.String()),
                              },
                              { additionalProperties: false },
                            ),
                          ),
                          category_localizations: Type.Optional(Type.Array(Type.Any())),
                          read_only_banner: Type.Union([Type.String(), Type.Null()]),
                          permission_groups: Type.Optional(
                            Type.Array(
                              Type.Object(
                                { id: Type.Integer(), name: Type.String() },
                                { additionalProperties: false },
                              ),
                            ),
                          ),
                          available_groups: Type.Array(Type.Any()),
                          auto_close_hours: Type.Union([Type.String(), Type.Null()]),
                          auto_close_based_on_last_post: Type.Boolean(),
                          allow_unlimited_owner_edits_on_first_post: Type.Boolean(),
                          default_slow_mode_seconds: Type.Union([Type.String(), Type.Null()]),
                          group_permissions: Type.Array(
                            Type.Object(
                              {
                                permission_type: Type.Integer(),
                                group_name: Type.String(),
                                group_id: Type.Integer(),
                              },
                              { additionalProperties: false },
                            ),
                          ),
                          email_in: Type.Union([Type.String(), Type.Null()]),
                          email_in_allow_strangers: Type.Boolean(),
                          mailinglist_mirror: Type.Boolean(),
                          all_topics_wiki: Type.Boolean(),
                          can_delete: Type.Boolean(),
                          allow_badges: Type.Boolean(),
                          topic_featured_link_allowed: Type.Boolean(),
                          search_priority: Type.Integer(),
                          topic_posting_review_group_ids: Type.Array(Type.Integer()),
                          reply_posting_review_group_ids: Type.Array(Type.Integer()),
                          uploaded_logo: Type.Union([Type.String(), Type.Null()]),
                          uploaded_logo_dark: Type.Union([Type.String(), Type.Null()]),
                          uploaded_background: Type.Union([Type.String(), Type.Null()]),
                          uploaded_background_dark: Type.Union([Type.String(), Type.Null()]),
                          category_types: Type.Optional(Type.Object({})),
                          category_type_settings: Type.Optional(Type.Object({})),
                          available_category_types: Type.Optional(
                            Type.Array(
                              Type.Object(
                                {
                                  id: Type.String(),
                                  name: Type.String(),
                                  title: Type.String(),
                                  description: Type.String(),
                                  icon: Type.String(),
                                  svg_icon: Type.Union([Type.String(), Type.Null()]),
                                  available: Type.Boolean(),
                                  visible: Type.Boolean(),
                                  configuration_schema: Type.Object({}),
                                },
                                { additionalProperties: false },
                              ),
                            ),
                          ),
                        },
                        { additionalProperties: false },
                      ),
                    },
                    { additionalProperties: false },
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
      toStandardSchemaV1(
        Type.Object(
          {
            name: Type.String(),
            color: Type.Optional(Type.String({ examples: ['49d9e9'] })),
            text_color: Type.Optional(Type.String({ examples: ['f0fcfd'] })),
            style_type: Type.Optional(Type.String()),
            emoji: Type.Optional(Type.String()),
            icon: Type.Optional(Type.String()),
            parent_category_id: Type.Optional(Type.Integer()),
            allow_badges: Type.Optional(Type.Boolean()),
            slug: Type.Optional(Type.String()),
            topic_featured_links_allowed: Type.Optional(Type.Boolean()),
            permissions: Type.Optional(
              Type.Object({
                everyone: Type.Optional(Type.Integer({ examples: [1] })),
                staff: Type.Optional(Type.Integer()),
              }),
            ),
            search_priority: Type.Optional(Type.Integer()),
            form_template_ids: Type.Optional(Type.Array(Type.Any())),
            category_localizations: Type.Optional(
              Type.Array(
                Type.Object({
                  id: Type.Optional(
                    Type.Integer({
                      description:
                        'The unique identifier for an existing localization.\nMust be included otherwise the record will be deleted.',
                    }),
                  ),
                  locale: Type.String({
                    description:
                      "The locale for the localization, e.g., 'en',\n'zh_CN'. Locale should be in the list of SiteSetting.content_localization_supported_locales.",
                  }),
                  name: Type.String({
                    description: 'The name of the category in the specified locale.',
                  }),
                  description: Type.Optional(
                    Type.String({
                      description:
                        'The description excerpt of the category in the\nspecified locale.',
                    }),
                  ),
                }),
              ),
            ),
          },
          { additionalProperties: false },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
