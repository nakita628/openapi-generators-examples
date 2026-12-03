import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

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
                z.strictObject({
                  users: z
                    .array(
                      z.strictObject({
                        id: z.int(),
                        username: z.string(),
                        name: z.string(),
                        avatar_template: z.string(),
                      }),
                    )
                    .exactOptional(),
                  primary_groups: z.array(z.any()).exactOptional(),
                  topic_list: z.strictObject({
                    filter: z.string().exactOptional(),
                    can_create_topic: z.boolean(),
                    per_page: z.int(),
                    top_tags: z
                      .array(z.object({ id: z.int(), name: z.string(), slug: z.string() }))
                      .exactOptional(),
                    topics: z.array(
                      z.strictObject({
                        id: z.int(),
                        title: z.string(),
                        fancy_title: z.string(),
                        slug: z.string(),
                        posts_count: z.int(),
                        reply_count: z.int(),
                        highest_post_number: z.int(),
                        image_url: z.string().nullable(),
                        created_at: z.string(),
                        last_posted_at: z.string(),
                        bumped: z.boolean(),
                        bumped_at: z.string(),
                        archetype: z.string(),
                        unseen: z.boolean(),
                        pinned: z.boolean(),
                        unpinned: z.string().nullable(),
                        excerpt: z.string(),
                        visible: z.boolean(),
                        closed: z.boolean(),
                        archived: z.boolean(),
                        bookmarked: z.string().nullable(),
                        liked: z.string().nullable(),
                        views: z.int(),
                        like_count: z.int(),
                        has_summary: z.boolean(),
                        last_poster_username: z.string(),
                        category_id: z.int(),
                        pinned_globally: z.boolean(),
                        featured_link: z.string().nullable(),
                        posters: z.array(
                          z.strictObject({
                            extras: z.string(),
                            description: z.string(),
                            user_id: z.int(),
                            primary_group_id: z.int().nullable(),
                          }),
                        ),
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
      'param',
      z.object({
        slug: z.string(),
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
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
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
