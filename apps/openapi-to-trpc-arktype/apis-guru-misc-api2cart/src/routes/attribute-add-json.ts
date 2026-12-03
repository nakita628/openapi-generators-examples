import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const attributeAddJsonRouter = t.router({
  postAttributeAddJson: t.procedure
    .input(
      type({
        type: "'text' | 'select' | 'textarea' | 'date' | 'price' | 'multiselect' | 'boolean'",
        'code?': 'string',
        name: 'string',
        'store_id?': 'string',
        'lang_id?': 'string',
        'visible?': 'boolean',
        'required?': 'boolean',
        'position?': 'number.integer',
        'attribute_group_id?': 'string',
        'is_global?': 'string',
        'is_searchable?': 'boolean',
        'is_filterable?': 'string',
        'is_comparable?': 'boolean',
        'is_html_allowed_on_front?': 'boolean',
        'is_filterable_in_search?': 'boolean',
        'is_configurable?': 'boolean',
        'is_visible_in_advanced_search?': 'boolean',
        'is_used_for_promo_rules?': 'boolean',
        'used_in_product_listing?': 'boolean',
        'used_for_sort_by?': 'boolean',
        'apply_to?': 'string',
      }),
    )
    .output(
      type({
        'result?': type({ 'id?': 'string' }),
        'return_code?': 'number.integer',
        'return_message?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
