import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ModelResponseProductChildItemListSchema } from '../components'

const t = initTRPC.create()

export const productChildItemListJsonRouter = t.router({
  getProductChildItemListJson: t.procedure
    .input(
      type({
        'page_cursor?': 'string',
        'start?': 'number.integer',
        'count?': 'number.integer',
        'params?': 'string',
        'response_fields?': 'string',
        'exclude?': 'string',
        'created_from?': 'string',
        'created_to?': 'string',
        'modified_from?': 'string',
        'modified_to?': 'string',
        'product_id?': 'string',
        'product_ids?': 'string',
        'store_id?': 'string',
        'lang_id?': 'string',
        'currency_id?': 'string',
        'avail_sale?': 'boolean',
        'report_request_id?': 'string',
        'disable_report_cache?': 'boolean',
      }),
    )
    .output(ModelResponseProductChildItemListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
