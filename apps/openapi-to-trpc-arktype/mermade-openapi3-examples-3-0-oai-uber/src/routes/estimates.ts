import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { PriceEstimateSchema, ProductSchema } from '../components'

const t = initTRPC.create()

export const estimatesRouter = t.router({
  getEstimatesPrice: t.procedure
    .input(
      type({
        start_latitude: 'number',
        start_longitude: 'number',
        end_latitude: 'number',
        end_longitude: 'number',
      }),
    )
    .output(type(PriceEstimateSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEstimatesTime: t.procedure
    .input(
      type({
        start_latitude: 'number',
        start_longitude: 'number',
        'customer_uuid?': 'string.uuid',
        'product_id?': 'string',
      }),
    )
    .output(type(ProductSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
