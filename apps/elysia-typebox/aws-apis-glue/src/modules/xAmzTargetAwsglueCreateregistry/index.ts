import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  AlreadyExistsExceptionSchema,
  ConcurrentModificationExceptionSchema,
  CreateRegistryInputSchema,
  CreateRegistryResponseSchema,
  DescriptionStringSchema,
  GlueResourceArnSchema,
  InternalServiceExceptionSchema,
  InvalidInputExceptionSchema,
  ResourceNumberLimitExceededExceptionSchema,
  SchemaRegistryNameStringSchema,
  TagValueSchema,
  TagsMapSchema,
} from '../../components/schemas'
import { XAmzTargetAwsglueCreateregistryModel } from './model'

export const xAmzTargetAwsglueCreateregistry = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    AlreadyExistsException: AlreadyExistsExceptionSchema,
    ConcurrentModificationException: ConcurrentModificationExceptionSchema,
    CreateRegistryInput: CreateRegistryInputSchema,
    CreateRegistryResponse: CreateRegistryResponseSchema,
    DescriptionString: DescriptionStringSchema,
    GlueResourceArn: GlueResourceArnSchema,
    InternalServiceException: InternalServiceExceptionSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    ResourceNumberLimitExceededException: ResourceNumberLimitExceededExceptionSchema,
    SchemaRegistryNameString: SchemaRegistryNameStringSchema,
    TagValue: TagValueSchema,
    TagsMap: TagsMapSchema,
  })
  .post('/#X-Amz-Target=AWSGlue.CreateRegistry', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwsglueCreateregistryModel.CreateRegistryHeaders,
    body: 'CreateRegistryInput',
    response: {
      200: 'CreateRegistryResponse',
      480: 'InvalidInputException',
      481: 'AccessDeniedException',
      482: 'AlreadyExistsException',
      483: 'ResourceNumberLimitExceededException',
      484: 'ConcurrentModificationException',
      485: 'InternalServiceException',
    },
    detail: {
      tags: [],
      description: 'Creates a new registry which may be used to hold a collection of schemas.',
      operationId: 'CreateRegistry',
    },
  })
