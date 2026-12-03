import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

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
          description: 'response',
        },
      },
      summary: 'Show category',
      tags: ['Categories'],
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
  .get(
    '/c/:slug/:id.json',
    describeRoute({
      operationId: 'listCategoryTopics',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                z.strictObject({
                  primary_groups: z.array(z.any()).exactOptional(),
                  topic_list: z.strictObject({
                    can_create_topic: z.boolean(),
                    per_page: z.int(),
                    top_tags: z.array(z.any()).exactOptional(),
                    topics: z.array(
                      z.strictObject({
                        archetype: z.string(),
                        archived: z.boolean(),
                        bookmarked: z.string().nullable(),
                        bumped: z.boolean(),
                        bumped_at: z.string(),
                        category_id: z.int(),
                        closed: z.boolean(),
                        created_at: z.string(),
                        excerpt: z.string(),
                        fancy_title: z.string(),
                        featured_link: z.string().nullable(),
                        has_summary: z.boolean(),
                        highest_post_number: z.int(),
                        id: z.int(),
                        image_url: z.string().nullable(),
                        last_posted_at: z.string(),
                        last_poster_username: z.string(),
                        like_count: z.int(),
                        liked: z.string().nullable(),
                        pinned: z.boolean(),
                        pinned_globally: z.boolean(),
                        posters: z.array(
                          z.strictObject({
                            description: z.string(),
                            extras: z.string(),
                            primary_group_id: z.string().nullable(),
                            user_id: z.int(),
                          }),
                        ),
                        posts_count: z.int(),
                        reply_count: z.int(),
                        slug: z.string(),
                        title: z.string(),
                        unpinned: z.string().nullable(),
                        unseen: z.boolean(),
                        views: z.int(),
                        visible: z.boolean(),
                      }),
                    ),
                  }),
                  users: z
                    .array(
                      z.strictObject({
                        avatar_template: z.string(),
                        id: z.int(),
                        name: z.string(),
                        username: z.string(),
                      }),
                    )
                    .exactOptional(),
                }),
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
