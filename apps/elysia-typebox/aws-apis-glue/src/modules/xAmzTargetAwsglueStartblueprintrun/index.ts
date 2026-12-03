import { Elysia } from 'elysia'
import {
  BlueprintParametersSchema,
  EntityNotFoundExceptionSchema,
  IdStringSchema,
  IllegalBlueprintStateExceptionSchema,
  InternalServiceExceptionSchema,
  InvalidInputExceptionSchema,
  OperationTimeoutExceptionSchema,
  OrchestrationIAMRoleArnSchema,
  OrchestrationNameStringSchema,
  ResourceNumberLimitExceededExceptionSchema,
  StartBlueprintRunRequestSchema,
  StartBlueprintRunResponseSchema,
} from '../../components/schemas'
import { XAmzTargetAwsglueStartblueprintrunModel } from './model'

export const xAmzTargetAwsglueStartblueprintrun = new Elysia()
  .model({
    BlueprintParameters: BlueprintParametersSchema,
    EntityNotFoundException: EntityNotFoundExceptionSchema,
    IdString: IdStringSchema,
    IllegalBlueprintStateException: IllegalBlueprintStateExceptionSchema,
    InternalServiceException: InternalServiceExceptionSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    OperationTimeoutException: OperationTimeoutExceptionSchema,
    OrchestrationIAMRoleArn: OrchestrationIAMRoleArnSchema,
    OrchestrationNameString: OrchestrationNameStringSchema,
    ResourceNumberLimitExceededException: ResourceNumberLimitExceededExceptionSchema,
    StartBlueprintRunRequest: StartBlueprintRunRequestSchema,
    StartBlueprintRunResponse: StartBlueprintRunResponseSchema,
  })
  .post('/#X-Amz-Target=AWSGlue.StartBlueprintRun', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwsglueStartblueprintrunModel.StartBlueprintRunHeaders,
    body: 'StartBlueprintRunRequest',
    response: {
      200: 'StartBlueprintRunResponse',
      480: 'InvalidInputException',
      481: 'OperationTimeoutException',
      482: 'InternalServiceException',
      483: 'ResourceNumberLimitExceededException',
      484: 'EntityNotFoundException',
      485: 'IllegalBlueprintStateException',
    },
    detail: {
      tags: [],
      description: 'Starts a new run of the specified blueprint.',
      operationId: 'StartBlueprintRun',
    },
  })
