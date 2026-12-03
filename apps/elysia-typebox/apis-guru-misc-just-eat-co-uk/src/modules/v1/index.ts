import { Elysia, t } from 'elysia'
import {
  LegacyTempOfflineStatusSchema,
  OfflineRestaurantsRequestModelSchema,
  ValidationErrorSchema,
} from '../../components/schemas'
import { V1Model } from './model'

export const v1 = new Elysia()
  .model({
    LegacyTempOfflineStatus: LegacyTempOfflineStatusSchema,
    OfflineRestaurantsRequestModel: OfflineRestaurantsRequestModelSchema,
    ValidationError: ValidationErrorSchema,
  })
  .post('/v1/:tenant/restaurants/event/offline', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.postV1ByTenantRestaurantsEventOfflineParams,
    headers: V1Model.postV1ByTenantRestaurantsEventOfflineHeaders,
    body: 'OfflineRestaurantsRequestModel',
    response: {
      201: V1Model.postV1ByTenantRestaurantsEventOfflineResponse201,
      400: V1Model.postV1ByTenantRestaurantsEventOfflineResponse400,
      500: t.Void(),
    },
    detail: {
      tags: ['Restaurant Events', 'publicly-accessible'],
      summary: 'Create Offline Event',
      description:
        'Creates an event for the specified restaurants that indicates a reason for those restaurants to be offline.',
      operationId: 'postV1ByTenantRestaurantsEventOffline',
    },
  })
  .delete('/v1/:tenant/restaurants/:id/event/offline', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.deleteV1ByTenantRestaurantsByIdEventOfflineParams,
    headers: V1Model.deleteV1ByTenantRestaurantsByIdEventOfflineHeaders,
    response: {
      200: t.Void(),
      202: t.Void(),
      400: V1Model.deleteV1ByTenantRestaurantsByIdEventOfflineResponse400,
      500: t.Void(),
    },
    detail: {
      tags: ['Restaurant Events', 'publicly-accessible'],
      summary: 'Delete Offline Event',
      description:
        'Removes specified restaurant from offline events. If role header is `System` or `Operations` only events created by the specified role will be affected. If role header is `Restaurant` then all events that have `allowRestaurantOverride=true` will be affected.',
      operationId: 'deleteV1ByTenantRestaurantsByIdEventOffline',
    },
  })
