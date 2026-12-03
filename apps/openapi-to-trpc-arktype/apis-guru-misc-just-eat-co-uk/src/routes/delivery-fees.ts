import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { RestaurantDeliveryFeesSchema } from '../components'

const t = initTRPC.create()

export const deliveryFeesRouter = t.router({
  getDeliveryFeesTenant: t.procedure
    .input(
      type({
        tenant: 'string',
        restaurantIds: type('string[]').and(type('unknown[] <= 200')),
        deliveryTime: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'zone?': 'string',
        'latlong?': type('number[]').and(type('unknown[] == 2')),
      }),
    )
    .output(
      type(
        type({
          'restaurants?': type(RestaurantDeliveryFeesSchema)
            .array()
            .describe('Collection of restaurants for which delivery fees were found.'),
        }),
      ).or('null'),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
