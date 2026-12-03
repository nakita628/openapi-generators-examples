import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  ApplicationIdSchema,
  ApplicationStatusSchema,
  DescribeApplicationStateRequestSchema,
  DescribeApplicationStateResultSchema,
  HomeRegionNotSetExceptionSchema,
  InternalServerErrorSchema,
  InvalidInputExceptionSchema,
  PolicyErrorExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ServiceUnavailableExceptionSchema,
  ThrottlingExceptionSchema,
  UpdateDateTimeSchema,
} from '../../components/schemas'
import { XAmzTargetAwsmigrationhubDescribeapplicationstateModel } from './model'

export const xAmzTargetAwsmigrationhubDescribeapplicationstate = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    ApplicationId: ApplicationIdSchema,
    ApplicationStatus: ApplicationStatusSchema,
    DescribeApplicationStateRequest: DescribeApplicationStateRequestSchema,
    DescribeApplicationStateResult: DescribeApplicationStateResultSchema,
    HomeRegionNotSetException: HomeRegionNotSetExceptionSchema,
    InternalServerError: InternalServerErrorSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    PolicyErrorException: PolicyErrorExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ServiceUnavailableException: ServiceUnavailableExceptionSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    UpdateDateTime: UpdateDateTimeSchema,
  })
  .post('/#X-Amz-Target=AWSMigrationHub.DescribeApplicationState', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwsmigrationhubDescribeapplicationstateModel.DescribeApplicationStateHeaders,
    body: 'DescribeApplicationStateRequest',
    response: {
      200: 'DescribeApplicationStateResult',
      480: 'AccessDeniedException',
      481: 'ThrottlingException',
      482: 'InternalServerError',
      483: 'ServiceUnavailableException',
      484: 'InvalidInputException',
      485: 'PolicyErrorException',
      486: 'ResourceNotFoundException',
      487: 'HomeRegionNotSetException',
    },
    detail: {
      tags: [],
      description: 'Gets the migration status of an application.',
      operationId: 'DescribeApplicationState',
    },
  })
