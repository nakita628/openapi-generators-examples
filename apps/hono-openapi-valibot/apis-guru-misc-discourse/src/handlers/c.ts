import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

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
          description: 'response',
        },
      },
      summary: 'Show category',
      tags: ['Categories'],
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
                v.strictObject({
                  primary_groups: v.optional(v.array(v.any())),
                  topic_list: v.strictObject({
                    can_create_topic: v.boolean(),
                    per_page: v.pipe(v.number(), v.integer()),
                    top_tags: v.optional(v.array(v.any())),
                    topics: v.array(
                      v.strictObject({
                        archetype: v.string(),
                        archived: v.boolean(),
                        bookmarked: v.nullable(v.string()),
                        bumped: v.boolean(),
                        bumped_at: v.string(),
                        category_id: v.pipe(v.number(), v.integer()),
                        closed: v.boolean(),
                        created_at: v.string(),
                        excerpt: v.string(),
                        fancy_title: v.string(),
                        featured_link: v.nullable(v.string()),
                        has_summary: v.boolean(),
                        highest_post_number: v.pipe(v.number(), v.integer()),
                        id: v.pipe(v.number(), v.integer()),
                        image_url: v.nullable(v.string()),
                        last_posted_at: v.string(),
                        last_poster_username: v.string(),
                        like_count: v.pipe(v.number(), v.integer()),
                        liked: v.nullable(v.string()),
                        pinned: v.boolean(),
                        pinned_globally: v.boolean(),
                        posters: v.array(
                          v.strictObject({
                            description: v.string(),
                            extras: v.string(),
                            primary_group_id: v.nullable(v.string()),
                            user_id: v.pipe(v.number(), v.integer()),
                          }),
                        ),
                        posts_count: v.pipe(v.number(), v.integer()),
                        reply_count: v.pipe(v.number(), v.integer()),
                        slug: v.string(),
                        title: v.string(),
                        unpinned: v.nullable(v.string()),
                        unseen: v.boolean(),
                        views: v.pipe(v.number(), v.integer()),
                        visible: v.boolean(),
                      }),
                    ),
                  }),
                  users: v.optional(
                    v.array(
                      v.strictObject({
                        avatar_template: v.string(),
                        id: v.pipe(v.number(), v.integer()),
                        name: v.string(),
                        username: v.string(),
                      }),
                    ),
                  ),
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
      v.object({
        slug: v.string(),
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
