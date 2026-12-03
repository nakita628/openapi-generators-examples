import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ChildSchema } from '../components'

const t = initTRPC.create()

export const productChildItemInfoJsonRouter = t.router({
  getProductChildItemInfoJson: t.procedure
    .input(
      type({
        'params?': 'string',
        'response_fields?': 'string',
        'exclude?': 'string',
        product_id: 'string',
        id: 'string',
        'store_id?': 'string',
        'lang_id?': 'string',
        'currency_id?': 'string',
      }),
    )
    .output(
      type({
        'result?': ChildSchema,
        'return_code?': 'number.integer',
        'return_message?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
