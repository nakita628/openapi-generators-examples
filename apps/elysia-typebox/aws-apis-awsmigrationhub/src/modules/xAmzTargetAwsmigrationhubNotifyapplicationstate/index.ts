import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  ApplicationIdSchema,
  ApplicationStatusSchema,
  DryRunSchema,
  DryRunOperationSchema,
  HomeRegionNotSetExceptionSchema,
  InternalServerErrorSchema,
  InvalidInputExceptionSchema,
  NotifyApplicationStateRequestSchema,
  NotifyApplicationStateResultSchema,
  PolicyErrorExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ServiceUnavailableExceptionSchema,
  ThrottlingExceptionSchema,
  UnauthorizedOperationSchema,
  UpdateDateTimeSchema,
} from '../../components/schemas'
import { XAmzTargetAwsmigrationhubNotifyapplicationstateModel } from './model'

export const xAmzTargetAwsmigrationhubNotifyapplicationstate = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    ApplicationId: ApplicationIdSchema,
    ApplicationStatus: ApplicationStatusSchema,
    DryRun: DryRunSchema,
    DryRunOperation: DryRunOperationSchema,
    HomeRegionNotSetException: HomeRegionNotSetExceptionSchema,
    InternalServerError: InternalServerErrorSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    NotifyApplicationStateRequest: NotifyApplicationStateRequestSchema,
    NotifyApplicationStateResult: NotifyApplicationStateResultSchema,
    PolicyErrorException: PolicyErrorExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ServiceUnavailableException: ServiceUnavailableExceptionSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    UnauthorizedOperation: UnauthorizedOperationSchema,
    UpdateDateTime: UpdateDateTimeSchema,
  })
  .post('/#X-Amz-Target=AWSMigrationHub.NotifyApplicationState', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwsmigrationhubNotifyapplicationstateModel.NotifyApplicationStateHeaders,
    body: 'NotifyApplicationStateRequest',
    response: {
      200: 'NotifyApplicationStateResult',
      480: 'AccessDeniedException',
      481: 'ThrottlingException',
      482: 'InternalServerError',
      483: 'ServiceUnavailableException',
      484: 'DryRunOperation',
      485: 'UnauthorizedOperation',
      486: 'InvalidInputException',
      487: 'PolicyErrorException',
      488: 'ResourceNotFoundException',
      489: 'HomeRegionNotSetException',
    },
    detail: {
      tags: [],
      description:
        'Sets the migration state of an application. For a given application identified by the value passed to <code>ApplicationId</code>, its status is set or updated by passing one of three values to <code>Status</code>: <code>NOT_STARTED | IN_PROGRESS | COMPLETED</code>.',
      operationId: 'NotifyApplicationState',
    },
  })
