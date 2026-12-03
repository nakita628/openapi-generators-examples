import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  GetRepositorySyncStatusInputSchema,
  GetRepositorySyncStatusOutputSchema,
  GitBranchNameSchema,
  InternalServerExceptionSchema,
  RepositoryNameSchema,
  RepositoryProviderSchema,
  RepositorySyncAttemptSchema,
  RepositorySyncEventSchema,
  RepositorySyncEventsSchema,
  RepositorySyncStatusSchema,
  ResourceNotFoundExceptionSchema,
  StringSchema,
  SyncTypeSchema,
  ThrottlingExceptionSchema,
  TimestampSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwsproton20200720GetrepositorysyncstatusModel } from './model'

export const xAmzTargetAwsproton20200720Getrepositorysyncstatus = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    GetRepositorySyncStatusInput: GetRepositorySyncStatusInputSchema,
    GetRepositorySyncStatusOutput: GetRepositorySyncStatusOutputSchema,
    GitBranchName: GitBranchNameSchema,
    InternalServerException: InternalServerExceptionSchema,
    RepositoryName: RepositoryNameSchema,
    RepositoryProvider: RepositoryProviderSchema,
    RepositorySyncAttempt: RepositorySyncAttemptSchema,
    RepositorySyncEvent: RepositorySyncEventSchema,
    RepositorySyncEvents: RepositorySyncEventsSchema,
    RepositorySyncStatus: RepositorySyncStatusSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    String: StringSchema,
    SyncType: SyncTypeSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    Timestamp: TimestampSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/#X-Amz-Target=AwsProton20200720.GetRepositorySyncStatus', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwsproton20200720GetrepositorysyncstatusModel.GetRepositorySyncStatusHeaders,
    body: 'GetRepositorySyncStatusInput',
    response: {
      200: 'GetRepositorySyncStatusOutput',
      480: 'ValidationException',
      481: 'AccessDeniedException',
      482: 'ThrottlingException',
      483: 'ResourceNotFoundException',
      484: 'InternalServerException',
    },
    detail: {
      tags: [],
      description:
        '<p>Get the sync status of a repository used for Proton template sync. For more information about template sync, see .</p> <note> <p>A repository sync status isn\'t tied to the Proton Repository resource (or any other Proton resource). Therefore, tags on an Proton Repository resource have no effect on this action. Specifically, you can\'t use these tags to control access to this action using Attribute-based access control (ABAC).</p> <p>For more information about ABAC, see <a href="https://docs.aws.amazon.com/proton/latest/userguide/security_iam_service-with-iam.html#security_iam_service-with-iam-tags">ABAC</a> in the <i>Proton User Guide</i>.</p> </note>',
      operationId: 'GetRepositorySyncStatus',
    },
  })
