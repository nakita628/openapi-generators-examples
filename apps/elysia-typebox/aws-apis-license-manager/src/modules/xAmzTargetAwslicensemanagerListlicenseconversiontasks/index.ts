import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  AuthorizationExceptionSchema,
  BoxIntegerSchema,
  DateTimeSchema,
  FilterSchema,
  FilterNameSchema,
  FilterValueSchema,
  FilterValuesSchema,
  FiltersSchema,
  InvalidParameterValueExceptionSchema,
  LicenseConversionContextSchema,
  LicenseConversionTaskSchema,
  LicenseConversionTaskIdSchema,
  LicenseConversionTaskStatusSchema,
  LicenseConversionTasksSchema,
  ListLicenseConversionTasksRequestSchema,
  ListLicenseConversionTasksResponseSchema,
  RateLimitExceededExceptionSchema,
  ServerInternalExceptionSchema,
  StringSchema,
  UsageOperationSchema,
} from '../../components/schemas'
import { XAmzTargetAwslicensemanagerListlicenseconversiontasksModel } from './model'

export const xAmzTargetAwslicensemanagerListlicenseconversiontasks = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    AuthorizationException: AuthorizationExceptionSchema,
    BoxInteger: BoxIntegerSchema,
    DateTime: DateTimeSchema,
    Filter: FilterSchema,
    FilterName: FilterNameSchema,
    FilterValue: FilterValueSchema,
    FilterValues: FilterValuesSchema,
    Filters: FiltersSchema,
    InvalidParameterValueException: InvalidParameterValueExceptionSchema,
    LicenseConversionContext: LicenseConversionContextSchema,
    LicenseConversionTask: LicenseConversionTaskSchema,
    LicenseConversionTaskId: LicenseConversionTaskIdSchema,
    LicenseConversionTaskStatus: LicenseConversionTaskStatusSchema,
    LicenseConversionTasks: LicenseConversionTasksSchema,
    ListLicenseConversionTasksRequest: ListLicenseConversionTasksRequestSchema,
    ListLicenseConversionTasksResponse: ListLicenseConversionTasksResponseSchema,
    RateLimitExceededException: RateLimitExceededExceptionSchema,
    ServerInternalException: ServerInternalExceptionSchema,
    String: StringSchema,
    UsageOperation: UsageOperationSchema,
  })
  .post('/#X-Amz-Target=AWSLicenseManager.ListLicenseConversionTasks', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers:
      XAmzTargetAwslicensemanagerListlicenseconversiontasksModel.ListLicenseConversionTasksHeaders,
    body: 'ListLicenseConversionTasksRequest',
    response: {
      200: 'ListLicenseConversionTasksResponse',
      480: 'InvalidParameterValueException',
      481: 'ServerInternalException',
      482: 'AuthorizationException',
      483: 'AccessDeniedException',
      484: 'RateLimitExceededException',
    },
    detail: {
      tags: [],
      description: 'Lists the license type conversion tasks for your account.',
      operationId: 'ListLicenseConversionTasks',
    },
  })
