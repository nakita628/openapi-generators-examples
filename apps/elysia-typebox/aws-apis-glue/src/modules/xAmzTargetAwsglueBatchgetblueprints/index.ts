import { Elysia } from 'elysia'
import {
  BatchGetBlueprintNamesSchema,
  BatchGetBlueprintsRequestSchema,
  BatchGetBlueprintsResponseSchema,
  BlueprintSchema,
  BlueprintNamesSchema,
  BlueprintParameterSpecSchema,
  BlueprintStatusSchema,
  BlueprintsSchema,
  ErrorStringSchema,
  Generic512CharStringSchema,
  GenericStringSchema,
  InternalServiceExceptionSchema,
  InvalidInputExceptionSchema,
  LastActiveDefinitionSchema,
  NullableBooleanSchema,
  OperationTimeoutExceptionSchema,
  OrchestrationNameStringSchema,
  TimestampValueSchema,
} from '../../components/schemas'
import { XAmzTargetAwsglueBatchgetblueprintsModel } from './model'

export const xAmzTargetAwsglueBatchgetblueprints = new Elysia()
  .model({
    BatchGetBlueprintNames: BatchGetBlueprintNamesSchema,
    BatchGetBlueprintsRequest: BatchGetBlueprintsRequestSchema,
    BatchGetBlueprintsResponse: BatchGetBlueprintsResponseSchema,
    Blueprint: BlueprintSchema,
    BlueprintNames: BlueprintNamesSchema,
    BlueprintParameterSpec: BlueprintParameterSpecSchema,
    BlueprintStatus: BlueprintStatusSchema,
    Blueprints: BlueprintsSchema,
    ErrorString: ErrorStringSchema,
    Generic512CharString: Generic512CharStringSchema,
    GenericString: GenericStringSchema,
    InternalServiceException: InternalServiceExceptionSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    LastActiveDefinition: LastActiveDefinitionSchema,
    NullableBoolean: NullableBooleanSchema,
    OperationTimeoutException: OperationTimeoutExceptionSchema,
    OrchestrationNameString: OrchestrationNameStringSchema,
    TimestampValue: TimestampValueSchema,
  })
  .post('/#X-Amz-Target=AWSGlue.BatchGetBlueprints', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwsglueBatchgetblueprintsModel.BatchGetBlueprintsHeaders,
    body: 'BatchGetBlueprintsRequest',
    response: {
      200: 'BatchGetBlueprintsResponse',
      480: 'InternalServiceException',
      481: 'OperationTimeoutException',
      482: 'InvalidInputException',
    },
    detail: {
      tags: [],
      description: 'Retrieves information about a list of blueprints.',
      operationId: 'BatchGetBlueprints',
    },
  })
