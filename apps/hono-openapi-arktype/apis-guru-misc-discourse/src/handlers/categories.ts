import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

export const categoriesHandler = new Hono().put(
  '/categories/:id.json',
  describeRoute({
    operationId: 'updateCategory',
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
                  form_template_ids: 'unknown[]',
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
                  permission: 'string | null',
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
                success: 'string',
                '+': 'reject',
              }),
            ),
          },
        },
        description: 'success response',
      },
    },
    summary: 'Updates a category',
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
  validator(
    'json',
    type({
      'allow_badges?': 'boolean',
      'color?': 'string',
      'form_template_ids?': 'unknown[]',
      name: 'string',
      'parent_category_id?': 'number.integer',
      'permissions?': type({
        'everyone?': 'number.integer',
        'staff?': 'number.integer',
        '+': 'delete',
      }),
      'search_priority?': 'number.integer',
      'slug?': 'string',
      'text_color?': 'string',
      'topic_featured_links_allowed?': 'boolean',
      '+': 'reject',
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
