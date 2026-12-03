import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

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
                z.strictObject({
                  category_list: z.strictObject({
                    can_create_category: z.boolean(),
                    can_create_topic: z.boolean(),
                    categories: z.array(
                      z.strictObject({
                        can_edit: z.boolean(),
                        color: z.string(),
                        default_list_filter: z.string(),
                        default_top_period: z.string(),
                        default_view: z.string().nullable(),
                        description: z.string().nullable(),
                        description_excerpt: z.string().nullable(),
                        description_text: z.string().nullable(),
                        has_children: z.boolean(),
                        id: z.int(),
                        is_uncategorized: z.boolean().exactOptional(),
                        minimum_required_tags: z.int(),
                        name: z.string(),
                        navigate_to_first_post_after_read: z.boolean(),
                        notification_level: z.int(),
                        num_featured_topics: z.int(),
                        permission: z.int(),
                        position: z.int(),
                        post_count: z.int(),
                        read_restricted: z.boolean(),
                        show_subcategory_list: z.boolean(),
                        slug: z.string(),
                        sort_ascending: z.string().nullable(),
                        sort_order: z.string().nullable(),
                        subcategory_ids: z.array(z.any()),
                        subcategory_list: z.array(z.any()).nullable().exactOptional(),
                        subcategory_list_style: z.string(),
                        text_color: z.string(),
                        topic_count: z.int(),
                        topic_template: z.string().nullable(),
                        topic_url: z.string().nullable(),
                        topics_all_time: z.int(),
                        topics_day: z.int(),
                        topics_month: z.int(),
                        topics_week: z.int(),
                        topics_year: z.int(),
                        uploaded_background: z.string().nullable(),
                        uploaded_logo: z.string().nullable(),
                        uploaded_logo_dark: z.string().nullable(),
                      }),
                    ),
                  }),
                }),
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
      z.object({ include_subcategories: z.stringbool().pipe(z.literal(true)).exactOptional() }),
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
                z.strictObject({
                  category: z.strictObject({
                    all_topics_wiki: z.boolean(),
                    allow_badges: z.boolean(),
                    allow_global_tags: z.boolean().exactOptional(),
                    allow_unlimited_owner_edits_on_first_post: z.boolean(),
                    allowed_tag_groups: z.array(z.any()).exactOptional(),
                    allowed_tags: z.array(z.any()).exactOptional(),
                    auto_close_based_on_last_post: z.boolean(),
                    auto_close_hours: z.string().nullable(),
                    available_groups: z.array(z.any()),
                    can_delete: z.boolean(),
                    can_edit: z.boolean(),
                    color: z.string(),
                    custom_fields: z.strictObject({}),
                    default_list_filter: z.string(),
                    default_slow_mode_seconds: z.string().nullable(),
                    default_top_period: z.string(),
                    default_view: z.string().nullable(),
                    description: z.string().nullable(),
                    description_excerpt: z.string().nullable(),
                    description_text: z.string().nullable(),
                    email_in: z.string().nullable(),
                    email_in_allow_strangers: z.boolean(),
                    form_template_ids: z.array(z.any()).exactOptional(),
                    group_permissions: z.array(
                      z.strictObject({ group_name: z.string(), permission_type: z.int() }),
                    ),
                    has_children: z.string().nullable(),
                    id: z.int(),
                    mailinglist_mirror: z.boolean(),
                    minimum_required_tags: z.int(),
                    name: z.string(),
                    navigate_to_first_post_after_read: z.boolean(),
                    notification_level: z.int(),
                    num_featured_topics: z.int(),
                    permission: z.int().nullable(),
                    position: z.int(),
                    post_count: z.int(),
                    read_only_banner: z.string().nullable(),
                    read_restricted: z.boolean(),
                    required_tag_groups: z.array(
                      z.strictObject({ min_count: z.int(), name: z.string() }),
                    ),
                    search_priority: z.int(),
                    show_subcategory_list: z.boolean(),
                    slug: z.string(),
                    sort_ascending: z.string().nullable(),
                    sort_order: z.string().nullable(),
                    subcategory_list_style: z.string(),
                    text_color: z.string(),
                    topic_count: z.int(),
                    topic_featured_link_allowed: z.boolean(),
                    topic_template: z.string().nullable(),
                    topic_url: z.string().nullable(),
                    uploaded_background: z.string().nullable(),
                    uploaded_logo: z.string().nullable(),
                    uploaded_logo_dark: z.string().nullable(),
                  }),
                }),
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
      z.strictObject({
        allow_badges: z.boolean().exactOptional(),
        color: z
          .string()
          .meta({ examples: ['49d9e9'] })
          .exactOptional(),
        form_template_ids: z.array(z.any()).exactOptional(),
        name: z.string(),
        parent_category_id: z.int().exactOptional(),
        permissions: z
          .looseObject({
            everyone: z
              .int()
              .meta({ examples: [1] })
              .exactOptional(),
            staff: z.int().exactOptional(),
          })
          .exactOptional(),
        search_priority: z.int().exactOptional(),
        slug: z.string().exactOptional(),
        text_color: z
          .string()
          .meta({ examples: ['f0fcfd'] })
          .exactOptional(),
        topic_featured_links_allowed: z.boolean().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
