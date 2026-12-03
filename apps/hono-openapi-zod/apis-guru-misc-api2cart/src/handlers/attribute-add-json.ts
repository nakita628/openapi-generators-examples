import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

export const attributeAddJsonHandler = new Hono().post(
  '/attribute.add.json',
  describeRoute({
    description: 'Add new attribute',
    operationId: 'AttributeAdd',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              z.object({
                result: z.object({ id: z.string().exactOptional() }).exactOptional(),
                return_code: z.int().exactOptional(),
                return_message: z.string().exactOptional(),
              }),
            ),
          },
        },
        description: 'successful operation',
      },
    },
    security: [{ api_key: [], store_key: [] }],
    tags: ['attribute'],
  }),
  validator(
    'query',
    z.object({
      type: z.enum(['text', 'select', 'textarea', 'date', 'price', 'multiselect', 'boolean']),
      code: z.string().exactOptional(),
      name: z.string(),
      store_id: z.string().exactOptional(),
      lang_id: z.string().exactOptional(),
      visible: z.stringbool().default(false).exactOptional(),
      required: z.stringbool().default(false).exactOptional(),
      position: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(0)
        .exactOptional(),
      attribute_group_id: z.string().exactOptional(),
      is_global: z.string().default('Store').exactOptional(),
      is_searchable: z.stringbool().default(false).exactOptional(),
      is_filterable: z.string().default('No').exactOptional(),
      is_comparable: z.stringbool().default(false).exactOptional(),
      is_html_allowed_on_front: z.stringbool().default(false).exactOptional(),
      is_filterable_in_search: z.stringbool().default(false).exactOptional(),
      is_configurable: z.stringbool().default(false).exactOptional(),
      is_visible_in_advanced_search: z.stringbool().default(false).exactOptional(),
      is_used_for_promo_rules: z.stringbool().default(false).exactOptional(),
      used_in_product_listing: z.stringbool().default(false).exactOptional(),
      used_for_sort_by: z.stringbool().default(false).exactOptional(),
      apply_to: z.string().default('all_types').exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
