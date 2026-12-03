import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const productCountJsonRouter = t.router({
  getProductCountJson: t.procedure
    .input(
      type({
        'category_id?': 'string',
        'created_from?': 'string',
        'created_to?': 'string',
        'modified_from?': 'string',
        'modified_to?': 'string',
        'avail_view?': 'boolean',
        'avail_sale?': 'boolean',
        'store_id?': 'string',
        'lang_id?': 'string',
        'product_ids?': 'string',
        'report_request_id?': 'string',
        'disable_report_cache?': 'boolean',
        'brand_name?': 'string',
        'product_attributes?': 'string[]',
        'status?': 'string',
        'type?': 'string',
      }),
    )
    .output(
      type({
        'result?': type({ 'products_count?': 'number.integer' }),
        'return_code?': 'number.integer',
        'return_message?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
