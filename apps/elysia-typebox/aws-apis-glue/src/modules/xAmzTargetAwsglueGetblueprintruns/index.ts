import { Elysia } from 'elysia'
import {
  BlueprintParametersSchema,
  BlueprintRunSchema,
  BlueprintRunStateSchema,
  BlueprintRunsSchema,
  EntityNotFoundExceptionSchema,
  GenericStringSchema,
  GetBlueprintRunsRequestSchema,
  GetBlueprintRunsResponseSchema,
  IdStringSchema,
  InternalServiceExceptionSchema,
  InvalidInputExceptionSchema,
  MessageStringSchema,
  NameStringSchema,
  OperationTimeoutExceptionSchema,
  OrchestrationIAMRoleArnSchema,
  OrchestrationNameStringSchema,
  PageSizeSchema,
  TimestampValueSchema,
} from '../../components/schemas'
import { XAmzTargetAwsglueGetblueprintrunsModel } from './model'

export const xAmzTargetAwsglueGetblueprintruns = new Elysia()
  .model({
    BlueprintParameters: BlueprintParametersSchema,
    BlueprintRun: BlueprintRunSchema,
    BlueprintRunState: BlueprintRunStateSchema,
    BlueprintRuns: BlueprintRunsSchema,
    EntityNotFoundException: EntityNotFoundExceptionSchema,
    GenericString: GenericStringSchema,
    GetBlueprintRunsRequest: GetBlueprintRunsRequestSchema,
    GetBlueprintRunsResponse: GetBlueprintRunsResponseSchema,
    IdString: IdStringSchema,
    InternalServiceException: InternalServiceExceptionSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    MessageString: MessageStringSchema,
    NameString: NameStringSchema,
    OperationTimeoutException: OperationTimeoutExceptionSchema,
    OrchestrationIAMRoleArn: OrchestrationIAMRoleArnSchema,
    OrchestrationNameString: OrchestrationNameStringSchema,
    PageSize: PageSizeSchema,
    TimestampValue: TimestampValueSchema,
  })
  .post('/#X-Amz-Target=AWSGlue.GetBlueprintRuns', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: XAmzTargetAwsglueGetblueprintrunsModel.GetBlueprintRunsQuery,
    headers: XAmzTargetAwsglueGetblueprintrunsModel.GetBlueprintRunsHeaders,
    body: 'GetBlueprintRunsRequest',
    response: {
      200: 'GetBlueprintRunsResponse',
      480: 'EntityNotFoundException',
      481: 'InternalServiceException',
      482: 'OperationTimeoutException',
      483: 'InvalidInputException',
    },
    detail: {
      tags: [],
      description: 'Retrieves the details of blueprint runs for a specified blueprint.',
      operationId: 'GetBlueprintRuns',
    },
  })
