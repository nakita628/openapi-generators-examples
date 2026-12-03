import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  AwsAccountIdSchema,
  ConflictExceptionSchema,
  InternalServerExceptionSchema,
  LensAliasSchema,
  LensArnSchema,
  LensNameSchema,
  ListShareInvitationsOutputSchema,
  NextTokenSchema,
  PermissionTypeSchema,
  ResourceNotFoundExceptionSchema,
  ShareInvitationSchema,
  ShareInvitationIdSchema,
  ShareInvitationSummariesSchema,
  ShareInvitationSummarySchema,
  ShareResourceTypeSchema,
  SharedWithSchema,
  ThrottlingExceptionSchema,
  UpdateShareInvitationOutputSchema,
  ValidationExceptionSchema,
  WorkloadIdSchema,
  WorkloadNameSchema,
} from '../../components/schemas'
import { ShareinvitationsModel } from './model'

export const shareinvitations = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    AwsAccountId: AwsAccountIdSchema,
    ConflictException: ConflictExceptionSchema,
    InternalServerException: InternalServerExceptionSchema,
    LensAlias: LensAliasSchema,
    LensArn: LensArnSchema,
    LensName: LensNameSchema,
    ListShareInvitationsOutput: ListShareInvitationsOutputSchema,
    NextToken: NextTokenSchema,
    PermissionType: PermissionTypeSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ShareInvitation: ShareInvitationSchema,
    ShareInvitationId: ShareInvitationIdSchema,
    ShareInvitationSummaries: ShareInvitationSummariesSchema,
    ShareInvitationSummary: ShareInvitationSummarySchema,
    ShareResourceType: ShareResourceTypeSchema,
    SharedWith: SharedWithSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    UpdateShareInvitationOutput: UpdateShareInvitationOutputSchema,
    ValidationException: ValidationExceptionSchema,
    WorkloadId: WorkloadIdSchema,
    WorkloadName: WorkloadNameSchema,
  })
  .get('/shareInvitations', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ShareinvitationsModel.ListShareInvitationsQuery,
    headers: ShareinvitationsModel.ListShareInvitationsHeaders,
    response: {
      200: 'ListShareInvitationsOutput',
      480: 'ValidationException',
      481: 'InternalServerException',
      482: 'AccessDeniedException',
      483: 'ThrottlingException',
    },
    detail: {
      tags: [],
      description: 'List the workload invitations.',
      operationId: 'ListShareInvitations',
    },
  })
  .patch('/shareInvitations/:ShareInvitationId', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: ShareinvitationsModel.UpdateShareInvitationParams,
    headers: ShareinvitationsModel.UpdateShareInvitationHeaders,
    body: ShareinvitationsModel.UpdateShareInvitationBody,
    response: {
      200: 'UpdateShareInvitationOutput',
      480: 'ValidationException',
      481: 'InternalServerException',
      482: 'ResourceNotFoundException',
      483: 'ConflictException',
      484: 'AccessDeniedException',
      485: 'ThrottlingException',
    },
    detail: {
      tags: [],
      description:
        '<p>Update a workload or custom lens share invitation.</p> <note> <p>This API operation can be called independently of any resource. Previous documentation implied that a workload ARN must be specified.</p> </note>',
      operationId: 'UpdateShareInvitation',
    },
  })
