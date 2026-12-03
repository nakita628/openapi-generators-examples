import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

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
                v.strictObject({
                  category_list: v.strictObject({
                    can_create_category: v.boolean(),
                    can_create_topic: v.boolean(),
                    categories: v.array(
                      v.strictObject({
                        id: v.pipe(v.number(), v.integer()),
                        name: v.string(),
                        color: v.string(),
                        text_color: v.string(),
                        style_type: v.string(),
                        emoji: v.nullable(v.string()),
                        icon: v.nullable(v.string()),
                        slug: v.string(),
                        topic_count: v.pipe(v.number(), v.integer()),
                        post_count: v.pipe(v.number(), v.integer()),
                        position: v.pipe(v.number(), v.integer()),
                        description: v.nullable(v.string()),
                        description_text: v.nullable(v.string()),
                        description_excerpt: v.nullable(v.string()),
                        topic_url: v.nullable(v.string()),
                        read_restricted: v.boolean(),
                        permission: v.pipe(v.number(), v.integer()),
                        notification_level: v.pipe(v.number(), v.integer()),
                        can_edit: v.boolean(),
                        topic_template: v.nullable(v.string()),
                        topic_title_placeholder: v.nullable(v.string()),
                        has_children: v.boolean(),
                        subcategory_count: v.nullable(v.pipe(v.number(), v.integer())),
                        sort_order: v.nullable(v.string()),
                        sort_ascending: v.nullable(v.string()),
                        show_subcategory_list: v.boolean(),
                        num_featured_topics: v.pipe(v.number(), v.integer()),
                        default_view: v.nullable(v.string()),
                        subcategory_list_style: v.string(),
                        default_top_period: v.string(),
                        default_list_filter: v.string(),
                        minimum_required_tags: v.pipe(v.number(), v.integer()),
                        navigate_to_first_post_after_read: v.boolean(),
                        topics_day: v.pipe(v.number(), v.integer()),
                        topics_week: v.pipe(v.number(), v.integer()),
                        topics_month: v.pipe(v.number(), v.integer()),
                        topics_year: v.pipe(v.number(), v.integer()),
                        topics_all_time: v.pipe(v.number(), v.integer()),
                        is_uncategorized: v.optional(v.boolean()),
                        subcategory_ids: v.array(v.any()),
                        subcategory_list: v.optional(v.nullable(v.array(v.any()))),
                        uploaded_logo: v.nullable(v.string()),
                        uploaded_logo_dark: v.nullable(v.string()),
                        uploaded_background: v.nullable(v.string()),
                        uploaded_background_dark: v.nullable(v.string()),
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
      v.partial(
        v.object({
          include_subcategories: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            v.literal(true),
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
                v.strictObject({
                  category: v.strictObject({
                    id: v.pipe(v.number(), v.integer()),
                    name: v.string(),
                    color: v.string(),
                    text_color: v.string(),
                    style_type: v.string(),
                    emoji: v.nullable(v.string()),
                    icon: v.nullable(v.string()),
                    slug: v.string(),
                    locale: v.optional(v.nullable(v.string())),
                    topic_count: v.pipe(v.number(), v.integer()),
                    post_count: v.pipe(v.number(), v.integer()),
                    position: v.pipe(v.number(), v.integer()),
                    description: v.nullable(v.string()),
                    description_text: v.nullable(v.string()),
                    description_excerpt: v.nullable(v.string()),
                    topic_url: v.nullable(v.string()),
                    read_restricted: v.boolean(),
                    permission: v.nullable(v.pipe(v.number(), v.integer())),
                    notification_level: v.pipe(v.number(), v.integer()),
                    can_edit: v.boolean(),
                    topic_template: v.nullable(v.string()),
                    topic_title_placeholder: v.nullable(v.string()),
                    form_template_ids: v.optional(v.array(v.any())),
                    has_children: v.nullable(v.boolean()),
                    subcategory_count: v.nullable(v.pipe(v.number(), v.integer())),
                    sort_order: v.nullable(v.string()),
                    sort_ascending: v.nullable(v.string()),
                    show_subcategory_list: v.boolean(),
                    num_featured_topics: v.pipe(v.number(), v.integer()),
                    default_view: v.nullable(v.string()),
                    subcategory_list_style: v.string(),
                    default_top_period: v.string(),
                    default_list_filter: v.string(),
                    minimum_required_tags: v.pipe(v.number(), v.integer()),
                    navigate_to_first_post_after_read: v.boolean(),
                    custom_fields: v.partial(v.strictObject({})),
                    allowed_tags: v.optional(v.array(v.any())),
                    allowed_tag_groups: v.optional(v.array(v.any())),
                    allow_global_tags: v.optional(v.boolean()),
                    required_tag_groups: v.array(
                      v.strictObject({
                        name: v.string(),
                        min_count: v.pipe(v.number(), v.integer()),
                      }),
                    ),
                    category_setting: v.optional(
                      v.partial(
                        v.strictObject({
                          auto_bump_cooldown_days: v.pipe(v.number(), v.integer()),
                          num_auto_bump_daily: v.nullable(v.pipe(v.number(), v.integer())),
                          require_reply_approval: v.nullable(v.boolean()),
                          require_topic_approval: v.nullable(v.boolean()),
                          nested_replies_default: v.nullable(v.boolean()),
                          topic_posting_review_mode: v.string(),
                          reply_posting_review_mode: v.string(),
                        }),
                      ),
                    ),
                    category_localizations: v.optional(v.array(v.any())),
                    read_only_banner: v.nullable(v.string()),
                    permission_groups: v.optional(
                      v.array(
                        v.strictObject({ id: v.pipe(v.number(), v.integer()), name: v.string() }),
                      ),
                    ),
                    available_groups: v.array(v.any()),
                    auto_close_hours: v.nullable(v.string()),
                    auto_close_based_on_last_post: v.boolean(),
                    allow_unlimited_owner_edits_on_first_post: v.boolean(),
                    default_slow_mode_seconds: v.nullable(v.string()),
                    group_permissions: v.array(
                      v.strictObject({
                        permission_type: v.pipe(v.number(), v.integer()),
                        group_name: v.string(),
                        group_id: v.pipe(v.number(), v.integer()),
                      }),
                    ),
                    email_in: v.nullable(v.string()),
                    email_in_allow_strangers: v.boolean(),
                    mailinglist_mirror: v.boolean(),
                    all_topics_wiki: v.boolean(),
                    can_delete: v.boolean(),
                    allow_badges: v.boolean(),
                    topic_featured_link_allowed: v.boolean(),
                    search_priority: v.pipe(v.number(), v.integer()),
                    topic_posting_review_group_ids: v.array(v.pipe(v.number(), v.integer())),
                    reply_posting_review_group_ids: v.array(v.pipe(v.number(), v.integer())),
                    uploaded_logo: v.nullable(v.string()),
                    uploaded_logo_dark: v.nullable(v.string()),
                    uploaded_background: v.nullable(v.string()),
                    uploaded_background_dark: v.nullable(v.string()),
                    category_types: v.optional(v.object({})),
                    category_type_settings: v.optional(v.object({})),
                    available_category_types: v.optional(
                      v.array(
                        v.strictObject({
                          id: v.string(),
                          name: v.string(),
                          title: v.string(),
                          description: v.string(),
                          icon: v.string(),
                          svg_icon: v.nullable(v.string()),
                          available: v.boolean(),
                          visible: v.boolean(),
                          configuration_schema: v.object({}),
                        }),
                      ),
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
      'json',
      v.strictObject({
        name: v.string(),
        color: v.optional(v.pipe(v.string(), v.metadata({ examples: ['49d9e9'] }))),
        text_color: v.optional(v.pipe(v.string(), v.metadata({ examples: ['f0fcfd'] }))),
        style_type: v.optional(v.string()),
        emoji: v.optional(v.string()),
        icon: v.optional(v.string()),
        parent_category_id: v.optional(v.pipe(v.number(), v.integer())),
        allow_badges: v.optional(v.boolean()),
        slug: v.optional(v.string()),
        topic_featured_links_allowed: v.optional(v.boolean()),
        permissions: v.optional(
          v.partial(
            v.looseObject({
              everyone: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
              staff: v.pipe(v.number(), v.integer()),
            }),
          ),
        ),
        search_priority: v.optional(v.pipe(v.number(), v.integer())),
        form_template_ids: v.optional(v.array(v.any())),
        category_localizations: v.optional(
          v.array(
            v.object({
              id: v.optional(
                v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description(
                    'The unique identifier for an existing localization.\nMust be included otherwise the record will be deleted.',
                  ),
                ),
              ),
              locale: v.pipe(
                v.string(),
                v.description(
                  "The locale for the localization, e.g., 'en',\n'zh_CN'. Locale should be in the list of SiteSetting.content_localization_supported_locales.",
                ),
              ),
              name: v.pipe(
                v.string(),
                v.description('The name of the category in the specified locale.'),
              ),
              description: v.optional(
                v.pipe(
                  v.string(),
                  v.description(
                    'The description excerpt of the category in the\nspecified locale.',
                  ),
                ),
              ),
            }),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
