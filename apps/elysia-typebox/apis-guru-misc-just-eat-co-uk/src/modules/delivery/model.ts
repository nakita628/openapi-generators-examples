import { t, type UnwrapSchema } from 'elysia'

export const DeliveryModel = {
  getDeliveryEstimateQuery: t.Object({
    restaurantReference: t.String(),
    toLat: t.Optional(t.String()),
    toLon: t.Optional(t.String()),
    toPostcode: t.Optional(t.String()),
  }),
  getDeliveryPoolsResponse200: t.Object({
    'delivery-pool-id': t.Optional(
      t.Object({
        name: t.Optional(
          t.String({
            description: 'The name of the pool, used by operations teams, in reports, etc.',
          }),
        ),
        restaurants: t.Optional(
          t.Array(t.Number({ format: 'int32' }), {
            description: 'A list of Just Eat restaurant ids served by the delivery pool.',
          }),
        ),
      }),
    ),
  }),
  getDeliveryPoolsByDeliveryPoolIdParams: t.Object({ deliveryPoolId: t.String() }),
  getDeliveryPoolsByDeliveryPoolIdResponse200: t.Object({
    name: t.Optional(
      t.String({ description: 'The name of the pool, used by operations teams, in reports, etc.' }),
    ),
    restaurants: t.Optional(
      t.Array(t.Number({ format: 'int32' }), {
        description: 'A list of Just Eat restaurant ids served by the delivery pool.',
      }),
    ),
  }),
  putDeliveryPoolsByDeliveryPoolIdParams: t.Object({ deliveryPoolId: t.String() }),
  putDeliveryPoolsByDeliveryPoolIdResponse202: t.Object({
    name: t.Optional(
      t.String({ description: 'The name of the pool, used by operations teams, in reports, etc.' }),
    ),
    restaurants: t.Optional(
      t.Array(t.Number({ format: 'int32' }), {
        description: 'A list of Just Eat restaurant ids served by the delivery pool.',
      }),
    ),
  }),
  deleteDeliveryPoolsByDeliveryPoolIdParams: t.Object({ deliveryPoolId: t.String() }),
  patchDeliveryPoolsByDeliveryPoolIdParams: t.Object({ deliveryPoolId: t.String() }),
  patchDeliveryPoolsByDeliveryPoolIdResponse202: t.Object({
    name: t.Optional(
      t.String({ description: 'The name of the pool, used by operations teams, in reports, etc.' }),
    ),
    restaurants: t.Optional(
      t.Array(t.Number({ format: 'int32' }), {
        description: 'A list of Just Eat restaurant ids served by the delivery pool.',
      }),
    ),
  }),
  getDeliveryPoolsByDeliveryPoolIdAvailabilityRelativeParams: t.Object({
    deliveryPoolId: t.String(),
  }),
  getDeliveryPoolsByDeliveryPoolIdAvailabilityRelativeResponse200: t.Object({
    bestGuess: t.Optional(t.String({ description: 'Your best estimation (hh:mm:ss)' })),
  }),
  putDeliveryPoolsByDeliveryPoolIdAvailabilityRelativeParams: t.Object({
    deliveryPoolId: t.String(),
  }),
  putDeliveryPoolsByDeliveryPoolIdHoursParams: t.Object({ deliveryPoolId: t.String() }),
  putDeliveryPoolsByDeliveryPoolIdRestaurantsParams: t.Object({ deliveryPoolId: t.String() }),
  deleteDeliveryPoolsByDeliveryPoolIdRestaurantsParams: t.Object({ deliveryPoolId: t.String() }),
  deleteDeliveryPoolsByDeliveryPoolIdRestaurantsBody: t.Object(
    {
      restaurants: t.Optional(
        t.Array(t.Number({ format: 'int32' }), {
          description: 'A list of Just Eat restaurant ids served by the delivery pool.',
        }),
      ),
    },
    { example: { restaurants: [123, 456] } },
  ),
} as const

export type DeliveryModel = {
  [k in keyof typeof DeliveryModel]: UnwrapSchema<(typeof DeliveryModel)[k]>
}
