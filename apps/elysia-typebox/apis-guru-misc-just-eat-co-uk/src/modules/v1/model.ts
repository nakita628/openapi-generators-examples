import { t, type UnwrapSchema } from 'elysia'
import { ValidationErrorSchema } from '../../components/schemas'

export const V1Model = {
  postV1ByTenantRestaurantsEventOfflineParams: t.Object({ tenant: t.String() }),
  postV1ByTenantRestaurantsEventOfflineHeaders: t.Object({
    'x-je-requester': t.String(),
    'x-je-user-role': t.UnionEnum(['System', 'Operations', 'Restaurant'], {
      description:
        '\n- `System` : Role for an automated process action.\n- `Operations` : Role for an operations user action.\n- `Restaurant` : Role for a restaurant owner/employee user action.',
      default: undefined,
    }),
  }),
  postV1ByTenantRestaurantsEventOfflineResponse201: t.Object(
    {
      restaurantEventId: t.Optional(
        t.String({ description: 'The ID of the offline event created' }),
      ),
      restaurantIds: t.Optional(
        t.String({ description: 'A CSV of the restaurant IDs added to the offline event' }),
      ),
    },
    {
      example: {
        restaurantEventId: '03bff206-d136-405f-b789-95190e9711a4',
        restaurantIds: '12345',
      },
    },
  ),
  postV1ByTenantRestaurantsEventOfflineResponse400: t.Array(ValidationErrorSchema),
  deleteV1ByTenantRestaurantsByIdEventOfflineParams: t.Object({
    tenant: t.String(),
    id: t.String(),
  }),
  deleteV1ByTenantRestaurantsByIdEventOfflineHeaders: t.Object({
    'x-je-requester': t.String(),
    'x-je-user-role': t.UnionEnum(['System', 'Operations', 'Restaurant'], {
      description:
        '\n- `System` : Role for an automated process action.\n- `Operations` : Role for an operations user action.\n- `Restaurant` : Role for a restaurant owner/employee user action.',
      default: undefined,
    }),
  }),
  deleteV1ByTenantRestaurantsByIdEventOfflineResponse400: t.Array(ValidationErrorSchema),
} as const

export type V1Model = { [k in keyof typeof V1Model]: UnwrapSchema<(typeof V1Model)[k]> }
