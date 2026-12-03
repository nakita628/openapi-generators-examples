import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ProductOptionSchema } from '../components'

const t = initTRPC.create()

export const productOptionListJsonRouter = t.router({
  getProductOptionListJson: t.procedure
    .input(
      type({
        'start?': 'number.integer',
        'count?': 'number.integer',
        'params?': 'string',
        'exclude?': 'string',
        'response_fields?': 'string',
        'product_id?': 'string',
        'lang_id?': 'string',
        'store_id?': 'string',
      }),
    )
    .output(
      type({
        'result?': type({ 'option?': type(ProductOptionSchema).array() }),
        'return_code?': 'number.integer',
        'return_message?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
