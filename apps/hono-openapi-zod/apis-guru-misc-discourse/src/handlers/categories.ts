import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

export const categoriesHandler = new Hono().put(
  '/categories/:id.json',
  describeRoute({
    operationId: 'updateCategory',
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
                  form_template_ids: z.array(z.any()),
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
                  permission: z.string().nullable(),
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
                success: z.string(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  ),
  validator(
    'json',
    z.strictObject({
      allow_badges: z.boolean().exactOptional(),
      color: z
        .string()
        .meta({ examples: ['49d9e9'] })
        .exactOptional(),
      form_template_ids: z.array(z.any()).exactOptional(),
      name: z.string(),
      parent_category_id: z.int().exactOptional(),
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
      slug: z.string().exactOptional(),
      text_color: z
        .string()
        .meta({ examples: ['f0fcfd'] })
        .exactOptional(),
      topic_featured_links_allowed: z.boolean().exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
