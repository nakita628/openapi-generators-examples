import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const productVariantUpdateJsonRouter = t.router({
  putProductVariantUpdateJson: t.procedure
    .input(
      type({
        'store_id?': 'string',
        id: 'string',
        product_id: 'string',
        'warehouse_id?': 'string',
        'reserve_quantity?': 'number',
        'quantity?': 'number',
        'increase_quantity?': 'number',
        'reduce_quantity?': 'number',
        'price?': 'number',
        'special_price?': 'number',
        'retail_price?': 'number',
        'old_price?': 'number',
        'cost_price?': 'number',
        'sprice_create?': 'string',
        'sprice_expire?': 'string',
        'manage_stock?': 'boolean',
        'in_stock?': 'boolean',
        'name?': 'string',
        'description?': 'string',
        'sku?': 'string',
        'meta_title?': 'string',
        'meta_description?': 'string',
        'meta_keywords?': 'string',
        'short_description?': 'string',
        'visible?': 'string',
        'status?': 'string',
        'backorder_status?': 'string',
        'weight?': 'number',
        'barcode?': 'string',
        'reindex?': 'boolean',
        'taxable?': 'boolean',
        'options?': 'string[]',
        'harmonized_system_code?': 'string',
        'country_of_origin?': 'string',
        'width?': 'number',
        'height?': 'number',
        'length?': 'number',
        'gtin?': 'string',
        'clear_cache?': 'boolean',
        'lang_id?': 'string',
        'model?': 'string',
        'available_for_sale?': 'boolean',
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
