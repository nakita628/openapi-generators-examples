import { Elysia } from 'elysia'
import {
  BlueprintParametersSchema,
  BlueprintRunSchema,
  BlueprintRunStateSchema,
  EntityNotFoundExceptionSchema,
  GetBlueprintRunRequestSchema,
  GetBlueprintRunResponseSchema,
  IdStringSchema,
  InternalServiceExceptionSchema,
  MessageStringSchema,
  NameStringSchema,
  OperationTimeoutExceptionSchema,
  OrchestrationIAMRoleArnSchema,
  OrchestrationNameStringSchema,
  TimestampValueSchema,
} from '../../components/schemas'
import { XAmzTargetAwsglueGetblueprintrunModel } from './model'

export const xAmzTargetAwsglueGetblueprintrun = new Elysia()
  .model({
    BlueprintParameters: BlueprintParametersSchema,
    BlueprintRun: BlueprintRunSchema,
    BlueprintRunState: BlueprintRunStateSchema,
    EntityNotFoundException: EntityNotFoundExceptionSchema,
    GetBlueprintRunRequest: GetBlueprintRunRequestSchema,
    GetBlueprintRunResponse: GetBlueprintRunResponseSchema,
    IdString: IdStringSchema,
    InternalServiceException: InternalServiceExceptionSchema,
    MessageString: MessageStringSchema,
    NameString: NameStringSchema,
    OperationTimeoutException: OperationTimeoutExceptionSchema,
    OrchestrationIAMRoleArn: OrchestrationIAMRoleArnSchema,
    OrchestrationNameString: OrchestrationNameStringSchema,
    TimestampValue: TimestampValueSchema,
  })
  .post('/#X-Amz-Target=AWSGlue.GetBlueprintRun', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwsglueGetblueprintrunModel.GetBlueprintRunHeaders,
    body: 'GetBlueprintRunRequest',
    response: {
      200: 'GetBlueprintRunResponse',
      480: 'EntityNotFoundException',
      481: 'InternalServiceException',
      482: 'OperationTimeoutException',
    },
    detail: {
      tags: [],
      description: 'Retrieves the details of a blueprint run.',
      operationId: 'GetBlueprintRun',
    },
  })
