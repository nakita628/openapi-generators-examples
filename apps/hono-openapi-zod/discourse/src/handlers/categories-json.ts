import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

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
                z.strictObject({
                  category_list: z.strictObject({
                    can_create_category: z.boolean(),
                    can_create_topic: z.boolean(),
                    categories: z.array(
                      z.strictObject({
                        id: z.int(),
                        name: z.string(),
                        color: z.string(),
                        text_color: z.string(),
                        style_type: z.string(),
                        emoji: z.string().nullable(),
                        icon: z.string().nullable(),
                        slug: z.string(),
                        topic_count: z.int(),
                        post_count: z.int(),
                        position: z.int(),
                        description: z.string().nullable(),
                        description_text: z.string().nullable(),
                        description_excerpt: z.string().nullable(),
                        topic_url: z.string().nullable(),
                        read_restricted: z.boolean(),
                        permission: z.int(),
                        notification_level: z.int(),
                        can_edit: z.boolean(),
                        topic_template: z.string().nullable(),
                        topic_title_placeholder: z.string().nullable(),
                        has_children: z.boolean(),
                        subcategory_count: z.int().nullable(),
                        sort_order: z.string().nullable(),
                        sort_ascending: z.string().nullable(),
                        show_subcategory_list: z.boolean(),
                        num_featured_topics: z.int(),
                        default_view: z.string().nullable(),
                        subcategory_list_style: z.string(),
                        default_top_period: z.string(),
                        default_list_filter: z.string(),
                        minimum_required_tags: z.int(),
                        navigate_to_first_post_after_read: z.boolean(),
                        topics_day: z.int(),
                        topics_week: z.int(),
                        topics_month: z.int(),
                        topics_year: z.int(),
                        topics_all_time: z.int(),
                        is_uncategorized: z.boolean().exactOptional(),
                        subcategory_ids: z.array(z.any()),
                        subcategory_list: z.array(z.any()).nullable().exactOptional(),
                        uploaded_logo: z.string().nullable(),
                        uploaded_logo_dark: z.string().nullable(),
                        uploaded_background: z.string().nullable(),
                        uploaded_background_dark: z.string().nullable(),
                      }),
                    ),
                  }),
                }),
              ),
            },
          },
        },
      },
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
      summary: 'Creates a category',
      tags: ['Categories'],
      operationId: 'createCategory',
      responses: {
        '200': {
          description: 'success response',
          content: {
            'application/json': {
              schema: resolver(
                z.strictObject({
                  category: z.strictObject({
                    id: z.int(),
                    name: z.string(),
                    color: z.string(),
                    text_color: z.string(),
                    style_type: z.string(),
                    emoji: z.string().nullable(),
                    icon: z.string().nullable(),
                    slug: z.string(),
                    locale: z.string().nullable().exactOptional(),
                    topic_count: z.int(),
                    post_count: z.int(),
                    position: z.int(),
                    description: z.string().nullable(),
                    description_text: z.string().nullable(),
                    description_excerpt: z.string().nullable(),
                    topic_url: z.string().nullable(),
                    read_restricted: z.boolean(),
                    permission: z.int().nullable(),
                    notification_level: z.int(),
                    can_edit: z.boolean(),
                    topic_template: z.string().nullable(),
                    topic_title_placeholder: z.string().nullable(),
                    form_template_ids: z.array(z.any()).exactOptional(),
                    has_children: z.boolean().nullable(),
                    subcategory_count: z.int().nullable(),
                    sort_order: z.string().nullable(),
                    sort_ascending: z.string().nullable(),
                    show_subcategory_list: z.boolean(),
                    num_featured_topics: z.int(),
                    default_view: z.string().nullable(),
                    subcategory_list_style: z.string(),
                    default_top_period: z.string(),
                    default_list_filter: z.string(),
                    minimum_required_tags: z.int(),
                    navigate_to_first_post_after_read: z.boolean(),
                    custom_fields: z.strictObject({}),
                    allowed_tags: z.array(z.any()).exactOptional(),
                    allowed_tag_groups: z.array(z.any()).exactOptional(),
                    allow_global_tags: z.boolean().exactOptional(),
                    required_tag_groups: z.array(
                      z.strictObject({ name: z.string(), min_count: z.int() }),
                    ),
                    category_setting: z
                      .strictObject({
                        auto_bump_cooldown_days: z.int().exactOptional(),
                        num_auto_bump_daily: z.int().nullable().exactOptional(),
                        require_reply_approval: z.boolean().nullable().exactOptional(),
                        require_topic_approval: z.boolean().nullable().exactOptional(),
                        nested_replies_default: z.boolean().nullable().exactOptional(),
                        topic_posting_review_mode: z.string().exactOptional(),
                        reply_posting_review_mode: z.string().exactOptional(),
                      })
                      .exactOptional(),
                    category_localizations: z.array(z.any()).exactOptional(),
                    read_only_banner: z.string().nullable(),
                    permission_groups: z
                      .array(z.strictObject({ id: z.int(), name: z.string() }))
                      .exactOptional(),
                    available_groups: z.array(z.any()),
                    auto_close_hours: z.string().nullable(),
                    auto_close_based_on_last_post: z.boolean(),
                    allow_unlimited_owner_edits_on_first_post: z.boolean(),
                    default_slow_mode_seconds: z.string().nullable(),
                    group_permissions: z.array(
                      z.strictObject({
                        permission_type: z.int(),
                        group_name: z.string(),
                        group_id: z.int(),
                      }),
                    ),
                    email_in: z.string().nullable(),
                    email_in_allow_strangers: z.boolean(),
                    mailinglist_mirror: z.boolean(),
                    all_topics_wiki: z.boolean(),
                    can_delete: z.boolean(),
                    allow_badges: z.boolean(),
                    topic_featured_link_allowed: z.boolean(),
                    search_priority: z.int(),
                    topic_posting_review_group_ids: z.array(z.int()),
                    reply_posting_review_group_ids: z.array(z.int()),
                    uploaded_logo: z.string().nullable(),
                    uploaded_logo_dark: z.string().nullable(),
                    uploaded_background: z.string().nullable(),
                    uploaded_background_dark: z.string().nullable(),
                    category_types: z.object({}).exactOptional(),
                    category_type_settings: z.object({}).exactOptional(),
                    available_category_types: z
                      .array(
                        z.strictObject({
                          id: z.string(),
                          name: z.string(),
                          title: z.string(),
                          description: z.string(),
                          icon: z.string(),
                          svg_icon: z.string().nullable(),
                          available: z.boolean(),
                          visible: z.boolean(),
                          configuration_schema: z.object({}),
                        }),
                      )
                      .exactOptional(),
                  }),
                }),
              ),
            },
          },
        },
      },
    }),
    validator(
      'json',
      z.strictObject({
        name: z.string(),
        color: z
          .string()
          .meta({ examples: ['49d9e9'] })
          .exactOptional(),
        text_color: z
          .string()
          .meta({ examples: ['f0fcfd'] })
          .exactOptional(),
        style_type: z.string().exactOptional(),
        emoji: z.string().exactOptional(),
        icon: z.string().exactOptional(),
        parent_category_id: z.int().exactOptional(),
        allow_badges: z.boolean().exactOptional(),
        slug: z.string().exactOptional(),
        topic_featured_links_allowed: z.boolean().exactOptional(),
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
        form_template_ids: z.array(z.any()).exactOptional(),
        category_localizations: z
          .array(
            z.object({
              id: z
                .int()
                .meta({
                  description:
                    'The unique identifier for an existing localization.\nMust be included otherwise the record will be deleted.',
                })
                .exactOptional(),
              locale: z
                .string()
                .meta({
                  description:
                    "The locale for the localization, e.g., 'en',\n'zh_CN'. Locale should be in the list of SiteSetting.content_localization_supported_locales.",
                }),
              name: z
                .string()
                .meta({ description: 'The name of the category in the specified locale.' }),
              description: z
                .string()
                .meta({
                  description: 'The description excerpt of the category in the\nspecified locale.',
                })
                .exactOptional(),
            }),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
