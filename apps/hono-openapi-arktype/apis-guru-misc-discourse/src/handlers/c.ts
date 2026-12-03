import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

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
                type({
                  category: type({
                    all_topics_wiki: 'boolean',
                    allow_badges: 'boolean',
                    'allow_global_tags?': 'boolean',
                    allow_unlimited_owner_edits_on_first_post: 'boolean',
                    'allowed_tag_groups?': 'unknown[]',
                    'allowed_tags?': 'unknown[]',
                    auto_close_based_on_last_post: 'boolean',
                    auto_close_hours: 'string | null',
                    available_groups: 'unknown[]',
                    can_delete: 'boolean',
                    can_edit: 'boolean',
                    color: 'string',
                    custom_fields: type({ '+': 'reject' }),
                    default_list_filter: 'string',
                    default_slow_mode_seconds: 'string | null',
                    default_top_period: 'string',
                    default_view: 'string | null',
                    description: 'string | null',
                    description_excerpt: 'string | null',
                    description_text: 'string | null',
                    email_in: 'string | null',
                    email_in_allow_strangers: 'boolean',
                    'form_template_ids?': 'unknown[]',
                    group_permissions: type(
                      type({
                        group_name: 'string',
                        permission_type: 'number.integer',
                        '+': 'reject',
                      }),
                    ).array(),
                    has_children: 'string | null',
                    id: 'number.integer',
                    mailinglist_mirror: 'boolean',
                    minimum_required_tags: 'number.integer',
                    name: 'string',
                    navigate_to_first_post_after_read: 'boolean',
                    notification_level: 'number.integer',
                    num_featured_topics: 'number.integer',
                    permission: 'number.integer | null',
                    position: 'number.integer',
                    post_count: 'number.integer',
                    read_only_banner: 'string | null',
                    read_restricted: 'boolean',
                    required_tag_groups: type(
                      type({ min_count: 'number.integer', name: 'string', '+': 'reject' }),
                    ).array(),
                    search_priority: 'number.integer',
                    show_subcategory_list: 'boolean',
                    slug: 'string',
                    sort_ascending: 'string | null',
                    sort_order: 'string | null',
                    subcategory_list_style: 'string',
                    text_color: 'string',
                    topic_count: 'number.integer',
                    topic_featured_link_allowed: 'boolean',
                    topic_template: 'string | null',
                    topic_url: 'string | null',
                    uploaded_background: 'string | null',
                    uploaded_logo: 'string | null',
                    uploaded_logo_dark: 'string | null',
                    '+': 'reject',
                  }),
                  '+': 'reject',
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
                type({
                  'primary_groups?': 'unknown[]',
                  topic_list: type({
                    can_create_topic: 'boolean',
                    per_page: 'number.integer',
                    'top_tags?': 'unknown[]',
                    topics: type(
                      type({
                        archetype: 'string',
                        archived: 'boolean',
                        bookmarked: 'string | null',
                        bumped: 'boolean',
                        bumped_at: 'string',
                        category_id: 'number.integer',
                        closed: 'boolean',
                        created_at: 'string',
                        excerpt: 'string',
                        fancy_title: 'string',
                        featured_link: 'string | null',
                        has_summary: 'boolean',
                        highest_post_number: 'number.integer',
                        id: 'number.integer',
                        image_url: 'string | null',
                        last_posted_at: 'string',
                        last_poster_username: 'string',
                        like_count: 'number.integer',
                        liked: 'string | null',
                        pinned: 'boolean',
                        pinned_globally: 'boolean',
                        posters: type(
                          type({
                            description: 'string',
                            extras: 'string',
                            primary_group_id: 'string | null',
                            user_id: 'number.integer',
                            '+': 'reject',
                          }),
                        ).array(),
                        posts_count: 'number.integer',
                        reply_count: 'number.integer',
                        slug: 'string',
                        title: 'string',
                        unpinned: 'string | null',
                        unseen: 'boolean',
                        views: 'number.integer',
                        visible: 'boolean',
                        '+': 'reject',
                      }),
                    ).array(),
                    '+': 'reject',
                  }),
                  'users?': type(
                    type({
                      avatar_template: 'string',
                      id: 'number.integer',
                      name: 'string',
                      username: 'string',
                      '+': 'reject',
                    }),
                  ).array(),
                  '+': 'reject',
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
