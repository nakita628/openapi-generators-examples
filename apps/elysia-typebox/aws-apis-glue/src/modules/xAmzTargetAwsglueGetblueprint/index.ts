import { Elysia } from 'elysia'
import {
  BlueprintSchema,
  BlueprintParameterSpecSchema,
  BlueprintStatusSchema,
  EntityNotFoundExceptionSchema,
  ErrorStringSchema,
  Generic512CharStringSchema,
  GenericStringSchema,
  GetBlueprintRequestSchema,
  GetBlueprintResponseSchema,
  InternalServiceExceptionSchema,
  InvalidInputExceptionSchema,
  LastActiveDefinitionSchema,
  NameStringSchema,
  NullableBooleanSchema,
  OperationTimeoutExceptionSchema,
  OrchestrationNameStringSchema,
  TimestampValueSchema,
} from '../../components/schemas'
import { XAmzTargetAwsglueGetblueprintModel } from './model'

export const xAmzTargetAwsglueGetblueprint = new Elysia()
  .model({
    Blueprint: BlueprintSchema,
    BlueprintParameterSpec: BlueprintParameterSpecSchema,
    BlueprintStatus: BlueprintStatusSchema,
    EntityNotFoundException: EntityNotFoundExceptionSchema,
    ErrorString: ErrorStringSchema,
    Generic512CharString: Generic512CharStringSchema,
    GenericString: GenericStringSchema,
    GetBlueprintRequest: GetBlueprintRequestSchema,
    GetBlueprintResponse: GetBlueprintResponseSchema,
    InternalServiceException: InternalServiceExceptionSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    LastActiveDefinition: LastActiveDefinitionSchema,
    NameString: NameStringSchema,
    NullableBoolean: NullableBooleanSchema,
    OperationTimeoutException: OperationTimeoutExceptionSchema,
    OrchestrationNameString: OrchestrationNameStringSchema,
    TimestampValue: TimestampValueSchema,
  })
  .post('/#X-Amz-Target=AWSGlue.GetBlueprint', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwsglueGetblueprintModel.GetBlueprintHeaders,
    body: 'GetBlueprintRequest',
    response: {
      200: 'GetBlueprintResponse',
      480: 'EntityNotFoundException',
      481: 'InvalidInputException',
      482: 'OperationTimeoutException',
      483: 'InternalServiceException',
    },
    detail: {
      tags: [],
      description: 'Retrieves the details of a blueprint.',
      operationId: 'GetBlueprint',
    },
  })
