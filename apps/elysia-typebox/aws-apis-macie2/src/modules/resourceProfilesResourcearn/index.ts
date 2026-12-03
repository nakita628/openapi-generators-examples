import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  GetResourceProfileResponseSchema,
  InternalServerExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ResourceStatisticsSchema,
  ServiceQuotaExceededExceptionSchema,
  ThrottlingExceptionSchema,
  UpdateResourceProfileResponseSchema,
  ValidationExceptionSchema,
  BooleanSchema,
  IntegerSchema,
  LongSchema,
  TimestampIso8601Schema,
} from '../../components/schemas'
import { ResourceProfilesResourcearnModel } from './model'

export const resourceProfilesResourcearn = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    GetResourceProfileResponse: GetResourceProfileResponseSchema,
    InternalServerException: InternalServerExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ResourceStatistics: ResourceStatisticsSchema,
    ServiceQuotaExceededException: ServiceQuotaExceededExceptionSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    UpdateResourceProfileResponse: UpdateResourceProfileResponseSchema,
    ValidationException: ValidationExceptionSchema,
    Boolean: BooleanSchema,
    Integer: IntegerSchema,
    Long: LongSchema,
    TimestampIso8601: TimestampIso8601Schema,
  })
  .get('/resource-profiles#resourceArn', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ResourceProfilesResourcearnModel.GetResourceProfileQuery,
    headers: ResourceProfilesResourcearnModel.GetResourceProfileHeaders,
    response: {
      200: 'GetResourceProfileResponse',
      480: 'ValidationException',
      481: 'InternalServerException',
      482: 'ServiceQuotaExceededException',
      483: 'AccessDeniedException',
      484: 'ResourceNotFoundException',
      485: 'ThrottlingException',
    },
    detail: {
      tags: [],
      description:
        'Retrieves (queries) sensitive data discovery statistics and the sensitivity score for an S3 bucket.',
      operationId: 'GetResourceProfile',
    },
  })
  .patch('/resource-profiles#resourceArn', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: ResourceProfilesResourcearnModel.UpdateResourceProfileQuery,
    headers: ResourceProfilesResourcearnModel.UpdateResourceProfileHeaders,
    body: ResourceProfilesResourcearnModel.UpdateResourceProfileBody,
    response: {
      200: 'UpdateResourceProfileResponse',
      480: 'ValidationException',
      481: 'InternalServerException',
      482: 'ServiceQuotaExceededException',
      483: 'AccessDeniedException',
      484: 'ResourceNotFoundException',
      485: 'ThrottlingException',
    },
    detail: {
      tags: [],
      description: 'Updates the sensitivity score for an S3 bucket.',
      operationId: 'UpdateResourceProfile',
    },
  })
