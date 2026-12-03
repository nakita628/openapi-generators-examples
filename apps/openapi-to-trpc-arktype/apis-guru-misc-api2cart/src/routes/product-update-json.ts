import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const productUpdateJsonRouter = t.router({
  putProductUpdateJson: t.procedure
    .input(
      type({
        id: 'string',
        'model?': 'string',
        'old_price?': 'number',
        'price?': 'number',
        'special_price?': 'number',
        'sprice_create?': 'string',
        'sprice_expire?': 'string',
        'cost_price?': 'number',
        'retail_price?': 'number',
        'quantity?': 'number',
        'weight?': 'number',
        'increase_quantity?': 'number',
        'reduce_quantity?': 'number',
        'warehouse_id?': 'string',
        'reserve_quantity?': 'number',
        'manage_stock?': 'boolean',
        'backorder_status?': 'string',
        'name?': 'string',
        'sku?': 'string',
        'visible?': 'string',
        'manufacturer?': 'string',
        'manufacturer_id?': 'string',
        'categories_ids?': 'string',
        'description?': 'string',
        'short_description?': 'string',
        'meta_title?': 'string',
        'meta_keywords?': 'string',
        'meta_description?': 'string',
        'store_id?': 'string',
        'lang_id?': 'string',
        'in_stock?': 'boolean',
        'status?': 'string',
        'seo_url?': 'string',
        'report_request_id?': 'string',
        'disable_report_cache?': 'boolean',
        'reindex?': 'boolean',
        'tags?': 'string',
        'clear_cache?': 'boolean',
        'gtin?': 'string',
        'taxable?': 'boolean',
        'product_class?': 'string',
        'height?': 'number',
        'length?': 'number',
        'width?': 'number',
        'harmonized_system_code?': 'string',
        'country_of_origin?': 'string',
        'search_keywords?': 'string',
        'barcode?': 'string',
      }),
    )
    .output(
      type({
        'result?': type({ 'updated_items?': 'number.integer' }),
        'return_code?': 'number.integer',
        'return_message?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
