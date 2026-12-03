import { Elysia } from 'elysia'
import {
  ConcurrentModificationExceptionSchema,
  EntityNotFoundExceptionSchema,
  Generic512CharStringSchema,
  IllegalBlueprintStateExceptionSchema,
  InternalServiceExceptionSchema,
  InvalidInputExceptionSchema,
  NameStringSchema,
  OperationTimeoutExceptionSchema,
  OrchestrationNameStringSchema,
  OrchestrationS3LocationSchema,
  UpdateBlueprintRequestSchema,
  UpdateBlueprintResponseSchema,
} from '../../components/schemas'
import { XAmzTargetAwsglueUpdateblueprintModel } from './model'

export const xAmzTargetAwsglueUpdateblueprint = new Elysia()
  .model({
    ConcurrentModificationException: ConcurrentModificationExceptionSchema,
    EntityNotFoundException: EntityNotFoundExceptionSchema,
    Generic512CharString: Generic512CharStringSchema,
    IllegalBlueprintStateException: IllegalBlueprintStateExceptionSchema,
    InternalServiceException: InternalServiceExceptionSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    NameString: NameStringSchema,
    OperationTimeoutException: OperationTimeoutExceptionSchema,
    OrchestrationNameString: OrchestrationNameStringSchema,
    OrchestrationS3Location: OrchestrationS3LocationSchema,
    UpdateBlueprintRequest: UpdateBlueprintRequestSchema,
    UpdateBlueprintResponse: UpdateBlueprintResponseSchema,
  })
  .post('/#X-Amz-Target=AWSGlue.UpdateBlueprint', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwsglueUpdateblueprintModel.UpdateBlueprintHeaders,
    body: 'UpdateBlueprintRequest',
    response: {
      200: 'UpdateBlueprintResponse',
      480: 'EntityNotFoundException',
      481: 'ConcurrentModificationException',
      482: 'InvalidInputException',
      483: 'OperationTimeoutException',
      484: 'InternalServiceException',
      485: 'IllegalBlueprintStateException',
    },
    detail: {
      tags: [],
      description: 'Updates a registered blueprint.',
      operationId: 'UpdateBlueprint',
    },
  })
