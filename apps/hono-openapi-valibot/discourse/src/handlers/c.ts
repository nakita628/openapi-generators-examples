import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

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
                v.strictObject({
                  users: v.optional(
                    v.array(
                      v.strictObject({
                        id: v.pipe(v.number(), v.integer()),
                        username: v.string(),
                        name: v.string(),
                        avatar_template: v.string(),
                      }),
                    ),
                  ),
                  primary_groups: v.optional(v.array(v.any())),
                  topic_list: v.strictObject({
                    filter: v.optional(v.string()),
                    can_create_topic: v.boolean(),
                    per_page: v.pipe(v.number(), v.integer()),
                    top_tags: v.optional(
                      v.array(
                        v.object({
                          id: v.pipe(v.number(), v.integer()),
                          name: v.string(),
                          slug: v.string(),
                        }),
                      ),
                    ),
                    topics: v.array(
                      v.strictObject({
                        id: v.pipe(v.number(), v.integer()),
                        title: v.string(),
                        fancy_title: v.string(),
                        slug: v.string(),
                        posts_count: v.pipe(v.number(), v.integer()),
                        reply_count: v.pipe(v.number(), v.integer()),
                        highest_post_number: v.pipe(v.number(), v.integer()),
                        image_url: v.nullable(v.string()),
                        created_at: v.string(),
                        last_posted_at: v.string(),
                        bumped: v.boolean(),
                        bumped_at: v.string(),
                        archetype: v.string(),
                        unseen: v.boolean(),
                        pinned: v.boolean(),
                        unpinned: v.nullable(v.string()),
                        excerpt: v.string(),
                        visible: v.boolean(),
                        closed: v.boolean(),
                        archived: v.boolean(),
                        bookmarked: v.nullable(v.string()),
                        liked: v.nullable(v.string()),
                        views: v.pipe(v.number(), v.integer()),
                        like_count: v.pipe(v.number(), v.integer()),
                        has_summary: v.boolean(),
                        last_poster_username: v.string(),
                        category_id: v.pipe(v.number(), v.integer()),
                        pinned_globally: v.boolean(),
                        featured_link: v.nullable(v.string()),
                        posters: v.array(
                          v.strictObject({
                            extras: v.string(),
                            description: v.string(),
                            user_id: v.pipe(v.number(), v.integer()),
                            primary_group_id: v.nullable(v.pipe(v.number(), v.integer())),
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
