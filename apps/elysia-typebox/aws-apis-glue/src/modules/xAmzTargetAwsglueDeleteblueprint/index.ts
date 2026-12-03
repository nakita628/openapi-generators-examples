import { Elysia } from 'elysia'
import {
  DeleteBlueprintRequestSchema,
  DeleteBlueprintResponseSchema,
  InternalServiceExceptionSchema,
  InvalidInputExceptionSchema,
  NameStringSchema,
  OperationTimeoutExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwsglueDeleteblueprintModel } from './model'

export const xAmzTargetAwsglueDeleteblueprint = new Elysia()
  .model({
    DeleteBlueprintRequest: DeleteBlueprintRequestSchema,
    DeleteBlueprintResponse: DeleteBlueprintResponseSchema,
    InternalServiceException: InternalServiceExceptionSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    NameString: NameStringSchema,
    OperationTimeoutException: OperationTimeoutExceptionSchema,
  })
  .post('/#X-Amz-Target=AWSGlue.DeleteBlueprint', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwsglueDeleteblueprintModel.DeleteBlueprintHeaders,
    body: 'DeleteBlueprintRequest',
    response: {
      200: 'DeleteBlueprintResponse',
      480: 'InvalidInputException',
      481: 'OperationTimeoutException',
      482: 'InternalServiceException',
    },
    detail: {
      tags: [],
      description: 'Deletes an existing blueprint.',
      operationId: 'DeleteBlueprint',
    },
  })
