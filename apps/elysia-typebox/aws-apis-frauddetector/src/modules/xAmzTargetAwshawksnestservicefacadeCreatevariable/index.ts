import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  CreateVariableRequestSchema,
  CreateVariableResultSchema,
  DataSourceSchema,
  DataTypeSchema,
  InternalServerExceptionSchema,
  TagSchema,
  ThrottlingExceptionSchema,
  ValidationExceptionSchema,
  StringSchema,
  TagKeySchema,
  TagListSchema,
  TagValueSchema,
} from '../../components/schemas'
import { XAmzTargetAwshawksnestservicefacadeCreatevariableModel } from './model'

export const xAmzTargetAwshawksnestservicefacadeCreatevariable = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    CreateVariableRequest: CreateVariableRequestSchema,
    CreateVariableResult: CreateVariableResultSchema,
    DataSource: DataSourceSchema,
    DataType: DataTypeSchema,
    InternalServerException: InternalServerExceptionSchema,
    Tag: TagSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    ValidationException: ValidationExceptionSchema,
    String: StringSchema,
    TagKey: TagKeySchema,
    TagList: TagListSchema,
    TagValue: TagValueSchema,
  })
  .post('/#X-Amz-Target=AWSHawksNestServiceFacade.CreateVariable', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwshawksnestservicefacadeCreatevariableModel.CreateVariableHeaders,
    body: 'CreateVariableRequest',
    response: {
      200: 'CreateVariableResult',
      480: 'ValidationException',
      481: 'InternalServerException',
      482: 'ThrottlingException',
      483: 'AccessDeniedException',
    },
    detail: { tags: [], description: 'Creates a variable.', operationId: 'CreateVariable' },
  })
