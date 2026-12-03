import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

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
                type({
                  'users?': type(
                    type({
                      id: 'number.integer',
                      username: 'string',
                      name: 'string',
                      avatar_template: 'string',
                      '+': 'reject',
                    }),
                  ).array(),
                  'primary_groups?': 'unknown[]',
                  topic_list: type({
                    'filter?': 'string',
                    can_create_topic: 'boolean',
                    per_page: 'number.integer',
                    'top_tags?': type(
                      type({ id: 'number.integer', name: 'string', slug: 'string' }),
                    ).array(),
                    topics: type(
                      type({
                        id: 'number.integer',
                        title: 'string',
                        fancy_title: 'string',
                        slug: 'string',
                        posts_count: 'number.integer',
                        reply_count: 'number.integer',
                        highest_post_number: 'number.integer',
                        image_url: 'string | null',
                        created_at: 'string',
                        last_posted_at: 'string',
                        bumped: 'boolean',
                        bumped_at: 'string',
                        archetype: 'string',
                        unseen: 'boolean',
                        pinned: 'boolean',
                        unpinned: 'string | null',
                        excerpt: 'string',
                        visible: 'boolean',
                        closed: 'boolean',
                        archived: 'boolean',
                        bookmarked: 'string | null',
                        liked: 'string | null',
                        views: 'number.integer',
                        like_count: 'number.integer',
                        has_summary: 'boolean',
                        last_poster_username: 'string',
                        category_id: 'number.integer',
                        pinned_globally: 'boolean',
                        featured_link: 'string | null',
                        posters: type(
                          type({
                            extras: 'string',
                            description: 'string',
                            user_id: 'number.integer',
                            primary_group_id: 'number.integer | null',
                            '+': 'reject',
                          }),
                        ).array(),
                        '+': 'reject',
                      }),
                    ).array(),
                    '+': 'reject',
                  }),
                  '+': 'reject',
                }),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      type({
        slug: 'string',
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
                type({
                  category: type({
                    id: 'number.integer',
                    name: 'string',
                    color: 'string',
                    text_color: 'string',
                    style_type: 'string',
                    emoji: 'string | null',
                    icon: 'string | null',
                    slug: 'string',
                    'locale?': 'string | null',
                    topic_count: 'number.integer',
                    post_count: 'number.integer',
                    position: 'number.integer',
                    description: 'string | null',
                    description_text: 'string | null',
                    description_excerpt: 'string | null',
                    topic_url: 'string | null',
                    read_restricted: 'boolean',
                    permission: 'number.integer | null',
                    notification_level: 'number.integer',
                    can_edit: 'boolean',
                    topic_template: 'string | null',
                    topic_title_placeholder: 'string | null',
                    'form_template_ids?': 'unknown[]',
                    has_children: 'boolean | null',
                    subcategory_count: 'number.integer | null',
                    sort_order: 'string | null',
                    sort_ascending: 'string | null',
                    show_subcategory_list: 'boolean',
                    num_featured_topics: 'number.integer',
                    default_view: 'string | null',
                    subcategory_list_style: 'string',
                    default_top_period: 'string',
                    default_list_filter: 'string',
                    minimum_required_tags: 'number.integer',
                    navigate_to_first_post_after_read: 'boolean',
                    custom_fields: type({ '+': 'reject' }),
                    'allowed_tags?': 'unknown[]',
                    'allowed_tag_groups?': 'unknown[]',
                    'allow_global_tags?': 'boolean',
                    required_tag_groups: type(
                      type({ name: 'string', min_count: 'number.integer', '+': 'reject' }),
                    ).array(),
                    'category_setting?': type({
                      'auto_bump_cooldown_days?': 'number.integer',
                      'num_auto_bump_daily?': 'number.integer | null',
                      'require_reply_approval?': 'boolean | null',
                      'require_topic_approval?': 'boolean | null',
                      'nested_replies_default?': 'boolean | null',
                      'topic_posting_review_mode?': 'string',
                      'reply_posting_review_mode?': 'string',
                      '+': 'reject',
                    }),
                    'category_localizations?': 'unknown[]',
                    read_only_banner: 'string | null',
                    'permission_groups?': type(
                      type({ id: 'number.integer', name: 'string', '+': 'reject' }),
                    ).array(),
                    available_groups: 'unknown[]',
                    auto_close_hours: 'string | null',
                    auto_close_based_on_last_post: 'boolean',
                    allow_unlimited_owner_edits_on_first_post: 'boolean',
                    default_slow_mode_seconds: 'string | null',
                    group_permissions: type(
                      type({
                        permission_type: 'number.integer',
                        group_name: 'string',
                        group_id: 'number.integer',
                        '+': 'reject',
                      }),
                    ).array(),
                    email_in: 'string | null',
                    email_in_allow_strangers: 'boolean',
                    mailinglist_mirror: 'boolean',
                    all_topics_wiki: 'boolean',
                    can_delete: 'boolean',
                    allow_badges: 'boolean',
                    topic_featured_link_allowed: 'boolean',
                    search_priority: 'number.integer',
                    topic_posting_review_group_ids: 'number.integer[]',
                    reply_posting_review_group_ids: 'number.integer[]',
                    uploaded_logo: 'string | null',
                    uploaded_logo_dark: 'string | null',
                    uploaded_background: 'string | null',
                    uploaded_background_dark: 'string | null',
                    'category_types?': type({}),
                    'category_type_settings?': type({}),
                    'available_category_types?': type(
                      type({
                        id: 'string',
                        name: 'string',
                        title: 'string',
                        description: 'string',
                        icon: 'string',
                        svg_icon: 'string | null',
                        available: 'boolean',
                        visible: 'boolean',
                        configuration_schema: type({}),
                        '+': 'reject',
                      }),
                    ).array(),
                    '+': 'reject',
                  }),
                  '+': 'reject',
                }),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
