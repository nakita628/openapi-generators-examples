import { Elysia } from 'elysia'
import {
  InternalServerErrorExceptionSchema,
  InvalidRequestExceptionSchema,
  ResourceNotFoundExceptionSchema,
  TooManyRequestsExceptionSchema,
  UnauthorizedExceptionSchema,
  UpdateDevicePolicyConfigurationResponseSchema,
} from '../../components/schemas'
import { UpdatedevicepolicyconfigurationModel } from './model'

export const updatedevicepolicyconfiguration = new Elysia()
  .model({
    InternalServerErrorException: InternalServerErrorExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    TooManyRequestsException: TooManyRequestsExceptionSchema,
    UnauthorizedException: UnauthorizedExceptionSchema,
    UpdateDevicePolicyConfigurationResponse: UpdateDevicePolicyConfigurationResponseSchema,
  })
  .post('/updateDevicePolicyConfiguration', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: UpdatedevicepolicyconfigurationModel.UpdateDevicePolicyConfigurationHeaders,
    body: UpdatedevicepolicyconfigurationModel.UpdateDevicePolicyConfigurationBody,
    response: {
      200: 'UpdateDevicePolicyConfigurationResponse',
      480: 'UnauthorizedException',
      481: 'InternalServerErrorException',
      482: 'InvalidRequestException',
      483: 'ResourceNotFoundException',
      484: 'TooManyRequestsException',
    },
    detail: {
      tags: [],
      description: 'Updates the device policy configuration for the fleet.',
      operationId: 'UpdateDevicePolicyConfiguration',
    },
  })
