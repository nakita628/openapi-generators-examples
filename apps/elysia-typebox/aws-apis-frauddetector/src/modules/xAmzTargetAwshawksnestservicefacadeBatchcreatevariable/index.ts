import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  BatchCreateVariableErrorSchema,
  BatchCreateVariableErrorListSchema,
  BatchCreateVariableRequestSchema,
  BatchCreateVariableResultSchema,
  InternalServerExceptionSchema,
  TagSchema,
  ThrottlingExceptionSchema,
  ValidationExceptionSchema,
  VariableEntrySchema,
  VariableEntryListSchema,
  IntegerSchema,
  StringSchema,
  TagKeySchema,
  TagListSchema,
  TagValueSchema,
} from '../../components/schemas'
import { XAmzTargetAwshawksnestservicefacadeBatchcreatevariableModel } from './model'

export const xAmzTargetAwshawksnestservicefacadeBatchcreatevariable = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    BatchCreateVariableError: BatchCreateVariableErrorSchema,
    BatchCreateVariableErrorList: BatchCreateVariableErrorListSchema,
    BatchCreateVariableRequest: BatchCreateVariableRequestSchema,
    BatchCreateVariableResult: BatchCreateVariableResultSchema,
    InternalServerException: InternalServerExceptionSchema,
    Tag: TagSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    ValidationException: ValidationExceptionSchema,
    VariableEntry: VariableEntrySchema,
    VariableEntryList: VariableEntryListSchema,
    Integer: IntegerSchema,
    String: StringSchema,
    TagKey: TagKeySchema,
    TagList: TagListSchema,
    TagValue: TagValueSchema,
  })
  .post('/#X-Amz-Target=AWSHawksNestServiceFacade.BatchCreateVariable', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwshawksnestservicefacadeBatchcreatevariableModel.BatchCreateVariableHeaders,
    body: 'BatchCreateVariableRequest',
    response: {
      200: 'BatchCreateVariableResult',
      480: 'ValidationException',
      481: 'InternalServerException',
      482: 'ThrottlingException',
      483: 'AccessDeniedException',
    },
    detail: {
      tags: [],
      description: 'Creates a batch of variables.',
      operationId: 'BatchCreateVariable',
    },
  })
