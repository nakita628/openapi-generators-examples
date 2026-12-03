import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ProductSchema } from '../components'

const t = initTRPC.create()

export const productVariantInfoJsonRouter = t.router({
  getProductVariantInfoJson: t.procedure
    .input(type({ 'params?': 'string', 'exclude?': 'string', id: 'string', 'store_id?': 'string' }))
    .output(
      type({
        'result?': ProductSchema,
        'return_code?': 'number.integer',
        'return_message?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
