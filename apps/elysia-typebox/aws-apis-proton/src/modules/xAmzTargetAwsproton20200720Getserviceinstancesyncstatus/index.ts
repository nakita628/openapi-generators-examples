import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  GetServiceInstanceSyncStatusInputSchema,
  GetServiceInstanceSyncStatusOutputSchema,
  GitBranchNameSchema,
  InternalServerExceptionSchema,
  RepositoryNameSchema,
  RepositoryProviderSchema,
  ResourceNameSchema,
  ResourceNotFoundExceptionSchema,
  ResourceSyncAttemptSchema,
  ResourceSyncEventSchema,
  ResourceSyncEventsSchema,
  ResourceSyncStatusSchema,
  RevisionSchema,
  SHASchema,
  StringSchema,
  ThrottlingExceptionSchema,
  TimestampSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwsproton20200720GetserviceinstancesyncstatusModel } from './model'

export const xAmzTargetAwsproton20200720Getserviceinstancesyncstatus = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    GetServiceInstanceSyncStatusInput: GetServiceInstanceSyncStatusInputSchema,
    GetServiceInstanceSyncStatusOutput: GetServiceInstanceSyncStatusOutputSchema,
    GitBranchName: GitBranchNameSchema,
    InternalServerException: InternalServerExceptionSchema,
    RepositoryName: RepositoryNameSchema,
    RepositoryProvider: RepositoryProviderSchema,
    ResourceName: ResourceNameSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ResourceSyncAttempt: ResourceSyncAttemptSchema,
    ResourceSyncEvent: ResourceSyncEventSchema,
    ResourceSyncEvents: ResourceSyncEventsSchema,
    ResourceSyncStatus: ResourceSyncStatusSchema,
    Revision: RevisionSchema,
    SHA: SHASchema,
    String: StringSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    Timestamp: TimestampSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=AwsProton20200720.GetServiceInstanceSyncStatus',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAwsproton20200720GetserviceinstancesyncstatusModel.GetServiceInstanceSyncStatusHeaders,
      body: 'GetServiceInstanceSyncStatusInput',
      response: {
        200: 'GetServiceInstanceSyncStatusOutput',
        480: 'ValidationException',
        481: 'AccessDeniedException',
        482: 'ThrottlingException',
        483: 'ResourceNotFoundException',
        484: 'InternalServerException',
      },
      detail: {
        tags: [],
        description: 'Get the status of the synced service instance.',
        operationId: 'GetServiceInstanceSyncStatus',
      },
    },
  )
