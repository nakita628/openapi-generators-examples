import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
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
          description: 'response',
        },
      },
      summary: 'Show category',
      tags: ['Categories'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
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
                toStandardSchemaV1(
                  Type.Object(
                    {
                      primary_groups: Type.Optional(Type.Array(Type.Any())),
                      topic_list: Type.Object(
                        {
                          can_create_topic: Type.Boolean(),
                          per_page: Type.Integer(),
                          top_tags: Type.Optional(Type.Array(Type.Any())),
                          topics: Type.Array(
                            Type.Object(
                              {
                                archetype: Type.String(),
                                archived: Type.Boolean(),
                                bookmarked: Type.Union([Type.String(), Type.Null()]),
                                bumped: Type.Boolean(),
                                bumped_at: Type.String(),
                                category_id: Type.Integer(),
                                closed: Type.Boolean(),
                                created_at: Type.String(),
                                excerpt: Type.String(),
                                fancy_title: Type.String(),
                                featured_link: Type.Union([Type.String(), Type.Null()]),
                                has_summary: Type.Boolean(),
                                highest_post_number: Type.Integer(),
                                id: Type.Integer(),
                                image_url: Type.Union([Type.String(), Type.Null()]),
                                last_posted_at: Type.String(),
                                last_poster_username: Type.String(),
                                like_count: Type.Integer(),
                                liked: Type.Union([Type.String(), Type.Null()]),
                                pinned: Type.Boolean(),
                                pinned_globally: Type.Boolean(),
                                posters: Type.Array(
                                  Type.Object(
                                    {
                                      description: Type.String(),
                                      extras: Type.String(),
                                      primary_group_id: Type.Union([Type.String(), Type.Null()]),
                                      user_id: Type.Integer(),
                                    },
                                    { additionalProperties: false },
                                  ),
                                ),
                                posts_count: Type.Integer(),
                                reply_count: Type.Integer(),
                                slug: Type.String(),
                                title: Type.String(),
                                unpinned: Type.Union([Type.String(), Type.Null()]),
                                unseen: Type.Boolean(),
                                views: Type.Integer(),
                                visible: Type.Boolean(),
                              },
                              { additionalProperties: false },
                            ),
                          ),
                        },
                        { additionalProperties: false },
                      ),
                      users: Type.Optional(
                        Type.Array(
                          Type.Object(
                            {
                              avatar_template: Type.String(),
                              id: Type.Integer(),
                              name: Type.String(),
                              username: Type.String(),
                            },
                            { additionalProperties: false },
                          ),
                        ),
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
      summary: 'List topics',
      tags: ['Categories'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          slug: Type.String(),
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
