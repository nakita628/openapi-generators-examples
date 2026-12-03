import { Elysia } from 'elysia'
import {
  BooleanValueSchema,
  DevEndpointCustomLibrariesSchema,
  EntityNotFoundExceptionSchema,
  GenericStringSchema,
  InternalServiceExceptionSchema,
  InvalidInputExceptionSchema,
  MapValueSchema,
  OperationTimeoutExceptionSchema,
  PublicKeysListSchema,
  StringListSchema,
  UpdateDevEndpointRequestSchema,
  UpdateDevEndpointResponseSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwsglueUpdatedevendpointModel } from './model'

export const xAmzTargetAwsglueUpdatedevendpoint = new Elysia()
  .model({
    BooleanValue: BooleanValueSchema,
    DevEndpointCustomLibraries: DevEndpointCustomLibrariesSchema,
    EntityNotFoundException: EntityNotFoundExceptionSchema,
    GenericString: GenericStringSchema,
    InternalServiceException: InternalServiceExceptionSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    MapValue: MapValueSchema,
    OperationTimeoutException: OperationTimeoutExceptionSchema,
    PublicKeysList: PublicKeysListSchema,
    StringList: StringListSchema,
    UpdateDevEndpointRequest: UpdateDevEndpointRequestSchema,
    UpdateDevEndpointResponse: UpdateDevEndpointResponseSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/#X-Amz-Target=AWSGlue.UpdateDevEndpoint', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwsglueUpdatedevendpointModel.UpdateDevEndpointHeaders,
    body: 'UpdateDevEndpointRequest',
    response: {
      200: 'UpdateDevEndpointResponse',
      480: 'EntityNotFoundException',
      481: 'InternalServiceException',
      482: 'OperationTimeoutException',
      483: 'InvalidInputException',
      484: 'ValidationException',
    },
    detail: {
      tags: [],
      description: 'Updates a specified development endpoint.',
      operationId: 'UpdateDevEndpoint',
    },
  })
