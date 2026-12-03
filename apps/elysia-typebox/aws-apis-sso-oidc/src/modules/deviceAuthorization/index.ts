import { Elysia } from 'elysia'
import {
  DeviceCodeSchema,
  ExpirationInSecondsSchema,
  InternalServerExceptionSchema,
  IntervalInSecondsSchema,
  InvalidClientExceptionSchema,
  InvalidRequestExceptionSchema,
  SlowDownExceptionSchema,
  StartDeviceAuthorizationResponseSchema,
  URISchema,
  UnauthorizedClientExceptionSchema,
  UserCodeSchema,
} from '../../components/schemas'
import { DeviceAuthorizationModel } from './model'

export const deviceAuthorization = new Elysia()
  .model({
    DeviceCode: DeviceCodeSchema,
    ExpirationInSeconds: ExpirationInSecondsSchema,
    InternalServerException: InternalServerExceptionSchema,
    IntervalInSeconds: IntervalInSecondsSchema,
    InvalidClientException: InvalidClientExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    SlowDownException: SlowDownExceptionSchema,
    StartDeviceAuthorizationResponse: StartDeviceAuthorizationResponseSchema,
    URI: URISchema,
    UnauthorizedClientException: UnauthorizedClientExceptionSchema,
    UserCode: UserCodeSchema,
  })
  .post('/device_authorization', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: DeviceAuthorizationModel.StartDeviceAuthorizationHeaders,
    body: DeviceAuthorizationModel.StartDeviceAuthorizationBody,
    response: {
      200: 'StartDeviceAuthorizationResponse',
      480: 'InvalidRequestException',
      481: 'InvalidClientException',
      482: 'UnauthorizedClientException',
      483: 'SlowDownException',
      484: 'InternalServerException',
    },
    detail: {
      tags: [],
      description:
        'Initiates device authorization by requesting a pair of verification codes from the authorization service.',
      operationId: 'StartDeviceAuthorization',
    },
  })
