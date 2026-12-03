import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  AlreadyExistsExceptionSchema,
  ContextWordsSchema,
  CreateCustomEntityTypeRequestSchema,
  CreateCustomEntityTypeResponseSchema,
  IdempotentParameterMismatchExceptionSchema,
  InternalServiceExceptionSchema,
  InvalidInputExceptionSchema,
  NameStringSchema,
  OperationTimeoutExceptionSchema,
  ResourceNumberLimitExceededExceptionSchema,
  TagValueSchema,
  TagsMapSchema,
} from '../../components/schemas'
import { XAmzTargetAwsglueCreatecustomentitytypeModel } from './model'

export const xAmzTargetAwsglueCreatecustomentitytype = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    AlreadyExistsException: AlreadyExistsExceptionSchema,
    ContextWords: ContextWordsSchema,
    CreateCustomEntityTypeRequest: CreateCustomEntityTypeRequestSchema,
    CreateCustomEntityTypeResponse: CreateCustomEntityTypeResponseSchema,
    IdempotentParameterMismatchException: IdempotentParameterMismatchExceptionSchema,
    InternalServiceException: InternalServiceExceptionSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    NameString: NameStringSchema,
    OperationTimeoutException: OperationTimeoutExceptionSchema,
    ResourceNumberLimitExceededException: ResourceNumberLimitExceededExceptionSchema,
    TagValue: TagValueSchema,
    TagsMap: TagsMapSchema,
  })
  .post('/#X-Amz-Target=AWSGlue.CreateCustomEntityType', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwsglueCreatecustomentitytypeModel.CreateCustomEntityTypeHeaders,
    body: 'CreateCustomEntityTypeRequest',
    response: {
      200: 'CreateCustomEntityTypeResponse',
      480: 'AccessDeniedException',
      481: 'AlreadyExistsException',
      482: 'IdempotentParameterMismatchException',
      483: 'InternalServiceException',
      484: 'InvalidInputException',
      485: 'OperationTimeoutException',
      486: 'ResourceNumberLimitExceededException',
    },
    detail: {
      tags: [],
      description:
        '<p>Creates a custom pattern that is used to detect sensitive data across the columns and rows of your structured data.</p> <p>Each custom pattern you create specifies a regular expression and an optional list of context words. If no context words are passed only a regular expression is checked.</p>',
      operationId: 'CreateCustomEntityType',
    },
  })
