import { Elysia } from 'elysia'
import {
  BinDetailSchema,
  DSPublicKeyDetailSchema,
  ServiceErrorSchema,
  ThreeDS2CardRangeDetailSchema,
  ThreeDSAvailabilityRequestSchema,
  ThreeDSAvailabilityResponseSchema,
} from '../../components/schemas'
import { Get3dsavailabilityModel } from './model'

export const get3dsavailability = new Elysia()
  .model({
    BinDetail: BinDetailSchema,
    DSPublicKeyDetail: DSPublicKeyDetailSchema,
    ServiceError: ServiceErrorSchema,
    ThreeDS2CardRangeDetail: ThreeDS2CardRangeDetailSchema,
    ThreeDSAvailabilityRequest: ThreeDSAvailabilityRequestSchema,
    ThreeDSAvailabilityResponse: ThreeDSAvailabilityResponseSchema,
  })
  .post('/get3dsAvailability', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ThreeDSAvailabilityRequest',
    response: {
      200: 'ThreeDSAvailabilityResponse',
      400: 'ServiceError',
      401: 'ServiceError',
      403: 'ServiceError',
      422: 'ServiceError',
      500: 'ServiceError',
    },
    detail: {
      tags: ['General'],
      summary: 'Check if 3D Secure is available',
      description:
        'Verifies whether 3D Secure is available for the specified BIN or card brand. For 3D Secure 2, this endpoint also returns device fingerprinting keys.\n\nFor more information, refer to [3D Secure 2](https://docs.adyen.com/online-payments/3d-secure/native-3ds2).',
      operationId: 'post-get3dsAvailability',
      security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    },
  })
