import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const productManufacturerAddJsonRouter = t.router({
  postProductManufacturerAddJson: t.procedure
    .input(type({ product_id: 'string', manufacturer: 'string' }))
    .output(
      type({
        'result?': type({ 'manufacturer_id?': 'string' }),
        'return_code?': 'number.integer',
        'return_message?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
