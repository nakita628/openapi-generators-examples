import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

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
                v.strictObject({
                  category_list: v.strictObject({
                    can_create_category: v.boolean(),
                    can_create_topic: v.boolean(),
                    categories: v.array(
                      v.strictObject({
                        can_edit: v.boolean(),
                        color: v.string(),
                        default_list_filter: v.string(),
                        default_top_period: v.string(),
                        default_view: v.nullable(v.string()),
                        description: v.nullable(v.string()),
                        description_excerpt: v.nullable(v.string()),
                        description_text: v.nullable(v.string()),
                        has_children: v.boolean(),
                        id: v.pipe(v.number(), v.integer()),
                        is_uncategorized: v.optional(v.boolean()),
                        minimum_required_tags: v.pipe(v.number(), v.integer()),
                        name: v.string(),
                        navigate_to_first_post_after_read: v.boolean(),
                        notification_level: v.pipe(v.number(), v.integer()),
                        num_featured_topics: v.pipe(v.number(), v.integer()),
                        permission: v.pipe(v.number(), v.integer()),
                        position: v.pipe(v.number(), v.integer()),
                        post_count: v.pipe(v.number(), v.integer()),
                        read_restricted: v.boolean(),
                        show_subcategory_list: v.boolean(),
                        slug: v.string(),
                        sort_ascending: v.nullable(v.string()),
                        sort_order: v.nullable(v.string()),
                        subcategory_ids: v.array(v.any()),
                        subcategory_list: v.optional(v.nullable(v.array(v.any()))),
                        subcategory_list_style: v.string(),
                        text_color: v.string(),
                        topic_count: v.pipe(v.number(), v.integer()),
                        topic_template: v.nullable(v.string()),
                        topic_url: v.nullable(v.string()),
                        topics_all_time: v.pipe(v.number(), v.integer()),
                        topics_day: v.pipe(v.number(), v.integer()),
                        topics_month: v.pipe(v.number(), v.integer()),
                        topics_week: v.pipe(v.number(), v.integer()),
                        topics_year: v.pipe(v.number(), v.integer()),
                        uploaded_background: v.nullable(v.string()),
                        uploaded_logo: v.nullable(v.string()),
                        uploaded_logo_dark: v.nullable(v.string()),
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
      operationId: 'createCategory',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                v.strictObject({
                  category: v.strictObject({
                    all_topics_wiki: v.boolean(),
                    allow_badges: v.boolean(),
                    allow_global_tags: v.optional(v.boolean()),
                    allow_unlimited_owner_edits_on_first_post: v.boolean(),
                    allowed_tag_groups: v.optional(v.array(v.any())),
                    allowed_tags: v.optional(v.array(v.any())),
                    auto_close_based_on_last_post: v.boolean(),
                    auto_close_hours: v.nullable(v.string()),
                    available_groups: v.array(v.any()),
                    can_delete: v.boolean(),
                    can_edit: v.boolean(),
                    color: v.string(),
                    custom_fields: v.partial(v.strictObject({})),
                    default_list_filter: v.string(),
                    default_slow_mode_seconds: v.nullable(v.string()),
                    default_top_period: v.string(),
                    default_view: v.nullable(v.string()),
                    description: v.nullable(v.string()),
                    description_excerpt: v.nullable(v.string()),
                    description_text: v.nullable(v.string()),
                    email_in: v.nullable(v.string()),
                    email_in_allow_strangers: v.boolean(),
                    form_template_ids: v.optional(v.array(v.any())),
                    group_permissions: v.array(
                      v.strictObject({
                        group_name: v.string(),
                        permission_type: v.pipe(v.number(), v.integer()),
                      }),
                    ),
                    has_children: v.nullable(v.string()),
                    id: v.pipe(v.number(), v.integer()),
                    mailinglist_mirror: v.boolean(),
                    minimum_required_tags: v.pipe(v.number(), v.integer()),
                    name: v.string(),
                    navigate_to_first_post_after_read: v.boolean(),
                    notification_level: v.pipe(v.number(), v.integer()),
                    num_featured_topics: v.pipe(v.number(), v.integer()),
                    permission: v.nullable(v.pipe(v.number(), v.integer())),
                    position: v.pipe(v.number(), v.integer()),
                    post_count: v.pipe(v.number(), v.integer()),
                    read_only_banner: v.nullable(v.string()),
                    read_restricted: v.boolean(),
                    required_tag_groups: v.array(
                      v.strictObject({
                        min_count: v.pipe(v.number(), v.integer()),
                        name: v.string(),
                      }),
                    ),
                    search_priority: v.pipe(v.number(), v.integer()),
                    show_subcategory_list: v.boolean(),
                    slug: v.string(),
                    sort_ascending: v.nullable(v.string()),
                    sort_order: v.nullable(v.string()),
                    subcategory_list_style: v.string(),
                    text_color: v.string(),
                    topic_count: v.pipe(v.number(), v.integer()),
                    topic_featured_link_allowed: v.boolean(),
                    topic_template: v.nullable(v.string()),
                    topic_url: v.nullable(v.string()),
                    uploaded_background: v.nullable(v.string()),
                    uploaded_logo: v.nullable(v.string()),
                    uploaded_logo_dark: v.nullable(v.string()),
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
      v.strictObject({
        allow_badges: v.optional(v.boolean()),
        color: v.optional(v.pipe(v.string(), v.metadata({ examples: ['49d9e9'] }))),
        form_template_ids: v.optional(v.array(v.any())),
        name: v.string(),
        parent_category_id: v.optional(v.pipe(v.number(), v.integer())),
        permissions: v.optional(
          v.partial(
            v.looseObject({
              everyone: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
              staff: v.pipe(v.number(), v.integer()),
            }),
          ),
        ),
        search_priority: v.optional(v.pipe(v.number(), v.integer())),
        slug: v.optional(v.string()),
        text_color: v.optional(v.pipe(v.string(), v.metadata({ examples: ['f0fcfd'] }))),
        topic_featured_links_allowed: v.optional(v.boolean()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
