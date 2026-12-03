import { t, type UnwrapSchema } from 'elysia'
import { RestaurantDeliveryFeesSchema } from '../../components/schemas'

export const DeliveryFeesModel = {
  getDeliveryFeesByTenantParams: t.Object({ tenant: t.String() }),
  getDeliveryFeesByTenantQuery: t.Object({
    restaurantIds: t.Array(t.String(), { maxItems: 200 }),
    deliveryTime: t.Date(),
    zone: t.Optional(t.String()),
    latlong: t.Optional(t.Array(t.Number({ format: 'double' }), { minItems: 2, maxItems: 2 })),
  }),
  getDeliveryFeesByTenantResponse200: t.Union([
    t.Object({
      restaurants: t.Optional(
        t.Array(RestaurantDeliveryFeesSchema, {
          description: 'Collection of restaurants for which delivery fees were found.',
        }),
      ),
    }),
    t.Null(),
  ]),
} as const

export type DeliveryFeesModel = {
  [k in keyof typeof DeliveryFeesModel]: UnwrapSchema<(typeof DeliveryFeesModel)[k]>
}
