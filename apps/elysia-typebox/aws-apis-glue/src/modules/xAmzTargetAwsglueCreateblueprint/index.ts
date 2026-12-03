import { Elysia } from 'elysia'
import {
  AlreadyExistsExceptionSchema,
  CreateBlueprintRequestSchema,
  CreateBlueprintResponseSchema,
  Generic512CharStringSchema,
  InternalServiceExceptionSchema,
  InvalidInputExceptionSchema,
  NameStringSchema,
  OperationTimeoutExceptionSchema,
  OrchestrationNameStringSchema,
  OrchestrationS3LocationSchema,
  ResourceNumberLimitExceededExceptionSchema,
  TagValueSchema,
  TagsMapSchema,
} from '../../components/schemas'
import { XAmzTargetAwsglueCreateblueprintModel } from './model'

export const xAmzTargetAwsglueCreateblueprint = new Elysia()
  .model({
    AlreadyExistsException: AlreadyExistsExceptionSchema,
    CreateBlueprintRequest: CreateBlueprintRequestSchema,
    CreateBlueprintResponse: CreateBlueprintResponseSchema,
    Generic512CharString: Generic512CharStringSchema,
    InternalServiceException: InternalServiceExceptionSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    NameString: NameStringSchema,
    OperationTimeoutException: OperationTimeoutExceptionSchema,
    OrchestrationNameString: OrchestrationNameStringSchema,
    OrchestrationS3Location: OrchestrationS3LocationSchema,
    ResourceNumberLimitExceededException: ResourceNumberLimitExceededExceptionSchema,
    TagValue: TagValueSchema,
    TagsMap: TagsMapSchema,
  })
  .post('/#X-Amz-Target=AWSGlue.CreateBlueprint', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwsglueCreateblueprintModel.CreateBlueprintHeaders,
    body: 'CreateBlueprintRequest',
    response: {
      200: 'CreateBlueprintResponse',
      480: 'AlreadyExistsException',
      481: 'InvalidInputException',
      482: 'OperationTimeoutException',
      483: 'InternalServiceException',
      484: 'ResourceNumberLimitExceededException',
    },
    detail: {
      tags: [],
      description: 'Registers a blueprint with Glue.',
      operationId: 'CreateBlueprint',
    },
  })
