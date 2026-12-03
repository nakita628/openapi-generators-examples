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
      operationId: 'listCategories',
      responses: {
        '200': {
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
                                can_edit: Type.Boolean(),
                                color: Type.String(),
                                default_list_filter: Type.String(),
                                default_top_period: Type.String(),
                                default_view: Type.Union([Type.String(), Type.Null()]),
                                description: Type.Union([Type.String(), Type.Null()]),
                                description_excerpt: Type.Union([Type.String(), Type.Null()]),
                                description_text: Type.Union([Type.String(), Type.Null()]),
                                has_children: Type.Boolean(),
                                id: Type.Integer(),
                                is_uncategorized: Type.Optional(Type.Boolean()),
                                minimum_required_tags: Type.Integer(),
                                name: Type.String(),
                                navigate_to_first_post_after_read: Type.Boolean(),
                                notification_level: Type.Integer(),
                                num_featured_topics: Type.Integer(),
                                permission: Type.Integer(),
                                position: Type.Integer(),
                                post_count: Type.Integer(),
                                read_restricted: Type.Boolean(),
                                show_subcategory_list: Type.Boolean(),
                                slug: Type.String(),
                                sort_ascending: Type.Union([Type.String(), Type.Null()]),
                                sort_order: Type.Union([Type.String(), Type.Null()]),
                                subcategory_ids: Type.Array(Type.Any()),
                                subcategory_list: Type.Optional(
                                  Type.Union([Type.Array(Type.Any()), Type.Null()]),
                                ),
                                subcategory_list_style: Type.String(),
                                text_color: Type.String(),
                                topic_count: Type.Integer(),
                                topic_template: Type.Union([Type.String(), Type.Null()]),
                                topic_url: Type.Union([Type.String(), Type.Null()]),
                                topics_all_time: Type.Integer(),
                                topics_day: Type.Integer(),
                                topics_month: Type.Integer(),
                                topics_week: Type.Integer(),
                                topics_year: Type.Integer(),
                                uploaded_background: Type.Union([Type.String(), Type.Null()]),
                                uploaded_logo: Type.Union([Type.String(), Type.Null()]),
                                uploaded_logo_dark: Type.Union([Type.String(), Type.Null()]),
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
          description: 'success response',
        },
      },
      summary: 'Retrieves a list of categories',
      tags: ['Categories'],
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
      operationId: 'createCategory',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object(
                    {
                      category: Type.Object(
                        {
                          all_topics_wiki: Type.Boolean(),
                          allow_badges: Type.Boolean(),
                          allow_global_tags: Type.Optional(Type.Boolean()),
                          allow_unlimited_owner_edits_on_first_post: Type.Boolean(),
                          allowed_tag_groups: Type.Optional(Type.Array(Type.Any())),
                          allowed_tags: Type.Optional(Type.Array(Type.Any())),
                          auto_close_based_on_last_post: Type.Boolean(),
                          auto_close_hours: Type.Union([Type.String(), Type.Null()]),
                          available_groups: Type.Array(Type.Any()),
                          can_delete: Type.Boolean(),
                          can_edit: Type.Boolean(),
                          color: Type.String(),
                          custom_fields: Type.Object({}, { additionalProperties: false }),
                          default_list_filter: Type.String(),
                          default_slow_mode_seconds: Type.Union([Type.String(), Type.Null()]),
                          default_top_period: Type.String(),
                          default_view: Type.Union([Type.String(), Type.Null()]),
                          description: Type.Union([Type.String(), Type.Null()]),
                          description_excerpt: Type.Union([Type.String(), Type.Null()]),
                          description_text: Type.Union([Type.String(), Type.Null()]),
                          email_in: Type.Union([Type.String(), Type.Null()]),
                          email_in_allow_strangers: Type.Boolean(),
                          form_template_ids: Type.Optional(Type.Array(Type.Any())),
                          group_permissions: Type.Array(
                            Type.Object(
                              { group_name: Type.String(), permission_type: Type.Integer() },
                              { additionalProperties: false },
                            ),
                          ),
                          has_children: Type.Union([Type.String(), Type.Null()]),
                          id: Type.Integer(),
                          mailinglist_mirror: Type.Boolean(),
                          minimum_required_tags: Type.Integer(),
                          name: Type.String(),
                          navigate_to_first_post_after_read: Type.Boolean(),
                          notification_level: Type.Integer(),
                          num_featured_topics: Type.Integer(),
                          permission: Type.Union([Type.Integer(), Type.Null()]),
                          position: Type.Integer(),
                          post_count: Type.Integer(),
                          read_only_banner: Type.Union([Type.String(), Type.Null()]),
                          read_restricted: Type.Boolean(),
                          required_tag_groups: Type.Array(
                            Type.Object(
                              { min_count: Type.Integer(), name: Type.String() },
                              { additionalProperties: false },
                            ),
                          ),
                          search_priority: Type.Integer(),
                          show_subcategory_list: Type.Boolean(),
                          slug: Type.String(),
                          sort_ascending: Type.Union([Type.String(), Type.Null()]),
                          sort_order: Type.Union([Type.String(), Type.Null()]),
                          subcategory_list_style: Type.String(),
                          text_color: Type.String(),
                          topic_count: Type.Integer(),
                          topic_featured_link_allowed: Type.Boolean(),
                          topic_template: Type.Union([Type.String(), Type.Null()]),
                          topic_url: Type.Union([Type.String(), Type.Null()]),
                          uploaded_background: Type.Union([Type.String(), Type.Null()]),
                          uploaded_logo: Type.Union([Type.String(), Type.Null()]),
                          uploaded_logo_dark: Type.Union([Type.String(), Type.Null()]),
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
          description: 'success response',
        },
      },
      summary: 'Creates a category',
      tags: ['Categories'],
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            allow_badges: Type.Optional(Type.Boolean()),
            color: Type.Optional(Type.String({ examples: ['49d9e9'] })),
            form_template_ids: Type.Optional(Type.Array(Type.Any())),
            name: Type.String(),
            parent_category_id: Type.Optional(Type.Integer()),
            permissions: Type.Optional(
              Type.Object({
                everyone: Type.Optional(Type.Integer({ examples: [1] })),
                staff: Type.Optional(Type.Integer()),
              }),
            ),
            search_priority: Type.Optional(Type.Integer()),
            slug: Type.Optional(Type.String()),
            text_color: Type.Optional(Type.String({ examples: ['f0fcfd'] })),
            topic_featured_links_allowed: Type.Optional(Type.Boolean()),
          },
          { additionalProperties: false },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
