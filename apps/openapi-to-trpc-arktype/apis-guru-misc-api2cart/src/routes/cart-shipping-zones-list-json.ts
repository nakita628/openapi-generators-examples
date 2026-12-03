import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { CartShippingZoneSchema } from '../components'

const t = initTRPC.create()

export const cartShippingZonesListJsonRouter = t.router({
  getCartShippingZonesListJson: t.procedure
    .input(
      type({
        'store_id?': 'string',
        'start?': 'number.integer',
        'count?': 'number.integer',
        'params?': 'string',
        'response_fields?': 'string',
        'exclude?': 'string',
      }),
    )
    .output(
      type({
        'result?': CartShippingZoneSchema,
        'return_code?': 'number.integer',
        'return_message?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
