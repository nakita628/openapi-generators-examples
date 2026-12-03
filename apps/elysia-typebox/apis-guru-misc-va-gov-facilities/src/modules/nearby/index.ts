import { Elysia } from 'elysia'
import {
  ApiErrorSchema,
  ErrorMessageSchema,
  GenericErrorSchema,
  MetaSchema,
  NearbySchema,
  NearbyAttributesSchema,
  NearbyResponseSchema,
} from '../../components/schemas'
import { NearbyModel } from './model'

export const nearby = new Elysia()
  .model({
    ApiError: ApiErrorSchema,
    ErrorMessage: ErrorMessageSchema,
    GenericError: GenericErrorSchema,
    Meta: MetaSchema,
    Nearby: NearbySchema,
    NearbyAttributes: NearbyAttributesSchema,
    NearbyResponse: NearbyResponseSchema,
  })
  .get('/nearby', ({ query }) => { throw new Error('Not implemented') }, {
    query: NearbyModel.getNearbyFacilitiesQuery,
    response: {
      200: 'NearbyResponse',
      400: 'GenericError',
      401: 'GenericError',
      403: 'GenericError',
      406: 'ApiError',
      429: 'ApiError',
    },
    detail: {
      tags: ['facilities'],
      summary:
        'Retrieve all VA health facilities reachable by driving within the specified time period',
      description:
        'Retrieve all VA health facilities that are located within a specified drive time from a specified location based on address (`street_address`, `city`, `state`, and `zip`) or coordinates (`lat` and `lng`). Optional filter parameters include `drive_time` and `services[]`. \n\nResults of this operation are paginated. Responses include pagination information in the standard JSON API "links" and "meta" elements. \n\nThe "attributes" element has information about the drive-time band that contains the requested location for each facility in the response. The values of `min_time` and `max_time` are in minutes. For example, a facility returned with a matched `min_time` of 10 and `max_time` of 20 is a 10 to 20 minute drive from the requested location.\n\nTo retrieve full details for nearby facilities, see the documentation for `/facilities?ids`.',
      operationId: 'getNearbyFacilities',
      security: [{ apikey: [] }],
    },
  })
