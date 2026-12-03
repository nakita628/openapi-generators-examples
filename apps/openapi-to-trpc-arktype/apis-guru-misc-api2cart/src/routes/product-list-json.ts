import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ModelResponseProductListSchema } from '../components'

const t = initTRPC.create()

export const productListJsonRouter = t.router({
  getProductListJson: t.procedure
    .input(
      type({
        'page_cursor?': 'string',
        'start?': 'number.integer',
        'count?': 'number.integer',
        'params?': 'string',
        'response_fields?': 'string',
        'exclude?': 'string',
        'category_id?': 'string',
        'created_from?': 'string',
        'created_to?': 'string',
        'modified_from?': 'string',
        'modified_to?': 'string',
        'avail_view?': 'boolean',
        'avail_sale?': 'boolean',
        'store_id?': 'string',
        'lang_id?': 'string',
        'currency_id?': 'string',
        'product_ids?': 'string',
        'since_id?': 'number.integer',
        'report_request_id?': 'string',
        'disable_report_cache?': 'boolean',
        'sort_by?': 'string',
        'sort_direction?': 'string',
        'sku?': 'string',
        'disable_cache?': 'boolean',
        'brand_name?': 'string',
        'product_attributes?': 'string[]',
        'status?': 'string',
        'type?': 'string',
      }),
    )
    .output(ModelResponseProductListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
