import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { BrandSchema } from '../components'

const t = initTRPC.create()

export const productBrandListJsonRouter = t.router({
  getProductBrandListJson: t.procedure
    .input(
      type({
        'start?': 'number.integer',
        'count?': 'number.integer',
        'params?': 'string',
        'brand_ids?': 'string',
        'exclude?': 'string',
        'store_id?': 'string',
        'lang_id?': 'string',
        'created_from?': 'string',
        'created_to?': 'string',
        'modified_from?': 'string',
        'modified_to?': 'string',
        'response_fields?': 'string',
      }),
    )
    .output(
      type({
        'result?': type({ 'product?': type(BrandSchema).array() }),
        'return_code?': 'number.integer',
        'return_message?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
