import { Elysia, t } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  AccountSchema,
  AccountIdSchema,
  AccountIdListSchema,
  BatchGetGraphMemberDatasourcesResponseSchema,
  ByteValueSchema,
  ConflictExceptionSchema,
  CreateGraphResponseSchema,
  CreateMembersResponseSchema,
  DatasourcePackageSchema,
  DatasourcePackageIngestDetailSchema,
  DatasourcePackageIngestDetailsSchema,
  DatasourcePackageIngestHistorySchema,
  DatasourcePackageIngestStateSchema,
  DatasourcePackageIngestStatesSchema,
  DatasourcePackageUsageInfoSchema,
  DeleteMembersResponseSchema,
  EmailAddressSchema,
  GetMembersResponseSchema,
  GraphArnSchema,
  InternalServerExceptionSchema,
  InvitationTypeSchema,
  LastIngestStateChangeDatesSchema,
  ListDatasourcePackagesResponseSchema,
  ListMembersResponseSchema,
  MemberDetailSchema,
  MemberDetailListSchema,
  MemberDisabledReasonSchema,
  MemberStatusSchema,
  MembershipDatasourcesSchema,
  MembershipDatasourcesListSchema,
  PaginationTokenSchema,
  PercentageSchema,
  ResourceNotFoundExceptionSchema,
  ServiceQuotaExceededExceptionSchema,
  TagValueSchema,
  TimestampSchema,
  TimestampForCollectionSchema,
  UnprocessedAccountSchema,
  UnprocessedAccountListSchema,
  UnprocessedReasonSchema,
  ValidationExceptionSchema,
  VolumeUsageByDatasourcePackageSchema,
} from '../../components/schemas'
import { GraphModel } from './model'

export const graph = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    Account: AccountSchema,
    AccountId: AccountIdSchema,
    AccountIdList: AccountIdListSchema,
    BatchGetGraphMemberDatasourcesResponse: BatchGetGraphMemberDatasourcesResponseSchema,
    ByteValue: ByteValueSchema,
    ConflictException: ConflictExceptionSchema,
    CreateGraphResponse: CreateGraphResponseSchema,
    CreateMembersResponse: CreateMembersResponseSchema,
    DatasourcePackage: DatasourcePackageSchema,
    DatasourcePackageIngestDetail: DatasourcePackageIngestDetailSchema,
    DatasourcePackageIngestDetails: DatasourcePackageIngestDetailsSchema,
    DatasourcePackageIngestHistory: DatasourcePackageIngestHistorySchema,
    DatasourcePackageIngestState: DatasourcePackageIngestStateSchema,
    DatasourcePackageIngestStates: DatasourcePackageIngestStatesSchema,
    DatasourcePackageUsageInfo: DatasourcePackageUsageInfoSchema,
    DeleteMembersResponse: DeleteMembersResponseSchema,
    EmailAddress: EmailAddressSchema,
    GetMembersResponse: GetMembersResponseSchema,
    GraphArn: GraphArnSchema,
    InternalServerException: InternalServerExceptionSchema,
    InvitationType: InvitationTypeSchema,
    LastIngestStateChangeDates: LastIngestStateChangeDatesSchema,
    ListDatasourcePackagesResponse: ListDatasourcePackagesResponseSchema,
    ListMembersResponse: ListMembersResponseSchema,
    MemberDetail: MemberDetailSchema,
    MemberDetailList: MemberDetailListSchema,
    MemberDisabledReason: MemberDisabledReasonSchema,
    MemberStatus: MemberStatusSchema,
    MembershipDatasources: MembershipDatasourcesSchema,
    MembershipDatasourcesList: MembershipDatasourcesListSchema,
    PaginationToken: PaginationTokenSchema,
    Percentage: PercentageSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ServiceQuotaExceededException: ServiceQuotaExceededExceptionSchema,
    TagValue: TagValueSchema,
    Timestamp: TimestampSchema,
    TimestampForCollection: TimestampForCollectionSchema,
    UnprocessedAccount: UnprocessedAccountSchema,
    UnprocessedAccountList: UnprocessedAccountListSchema,
    UnprocessedReason: UnprocessedReasonSchema,
    ValidationException: ValidationExceptionSchema,
    VolumeUsageByDatasourcePackage: VolumeUsageByDatasourcePackageSchema,
  })
  .post('/graph/datasources/get', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: GraphModel.BatchGetGraphMemberDatasourcesHeaders,
    body: GraphModel.BatchGetGraphMemberDatasourcesBody,
    response: {
      200: 'BatchGetGraphMemberDatasourcesResponse',
      480: 'AccessDeniedException',
      481: 'InternalServerException',
      482: 'ResourceNotFoundException',
      483: 'ValidationException',
    },
    detail: {
      tags: [],
      description: 'Gets data source package information for the behavior graph.',
      operationId: 'BatchGetGraphMemberDatasources',
    },
  })
  .post('/graph', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: GraphModel.CreateGraphHeaders,
    body: GraphModel.CreateGraphBody,
    response: {
      200: 'CreateGraphResponse',
      480: 'AccessDeniedException',
      481: 'ConflictException',
      482: 'InternalServerException',
      483: 'ServiceQuotaExceededException',
    },
    detail: {
      tags: [],
      description:
        '<p>Creates a new behavior graph for the calling account, and sets that account as the administrator account. This operation is called by the account that is enabling Detective.</p> <p>Before you try to enable Detective, make sure that your account has been enrolled in Amazon GuardDuty for at least 48 hours. If you do not meet this requirement, you cannot enable Detective. If you do meet the GuardDuty prerequisite, then when you make the request to enable Detective, it checks whether your data volume is within the Detective quota. If it exceeds the quota, then you cannot enable Detective. </p> <p>The operation also enables Detective for the calling account in the currently selected Region. It returns the ARN of the new behavior graph.</p> <p> <code>CreateGraph</code> triggers a process to create the corresponding data tables for the new behavior graph.</p> <p>An account can only be the administrator account for one behavior graph within a Region. If the same account calls <code>CreateGraph</code> with the same administrator account, it always returns the same behavior graph ARN. It does not create a new behavior graph.</p>',
      operationId: 'CreateGraph',
    },
  })
  .post('/graph/members', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: GraphModel.CreateMembersHeaders,
    body: GraphModel.CreateMembersBody,
    response: {
      200: 'CreateMembersResponse',
      480: 'AccessDeniedException',
      481: 'InternalServerException',
      482: 'ResourceNotFoundException',
      483: 'ValidationException',
      484: 'ServiceQuotaExceededException',
    },
    detail: {
      tags: [],
      description:
        '<p> <code>CreateMembers</code> is used to send invitations to accounts. For the organization behavior graph, the Detective administrator account uses <code>CreateMembers</code> to enable organization accounts as member accounts.</p> <p>For invited accounts, <code>CreateMembers</code> sends a request to invite the specified Amazon Web Services accounts to be member accounts in the behavior graph. This operation can only be called by the administrator account for a behavior graph. </p> <p> <code>CreateMembers</code> verifies the accounts and then invites the verified accounts. The administrator can optionally specify to not send invitation emails to the member accounts. This would be used when the administrator manages their member accounts centrally.</p> <p>For organization accounts in the organization behavior graph, <code>CreateMembers</code> attempts to enable the accounts. The organization accounts do not receive invitations.</p> <p>The request provides the behavior graph ARN and the list of accounts to invite or to enable.</p> <p>The response separates the requested accounts into two lists:</p> <ul> <li> <p>The accounts that <code>CreateMembers</code> was able to process. For invited accounts, includes member accounts that are being verified, that have passed verification and are to be invited, and that have failed verification. For organization accounts in the organization behavior graph, includes accounts that can be enabled and that cannot be enabled.</p> </li> <li> <p>The accounts that <code>CreateMembers</code> was unable to process. This list includes accounts that were already invited to be member accounts in the behavior graph.</p> </li> </ul>',
      operationId: 'CreateMembers',
    },
  })
  .post('/graph/removal', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: GraphModel.DeleteGraphHeaders,
    body: GraphModel.DeleteGraphBody,
    response: {
      200: t.Void(),
      480: 'AccessDeniedException',
      481: 'InternalServerException',
      482: 'ResourceNotFoundException',
      483: 'ValidationException',
    },
    detail: {
      tags: [],
      description:
        "<p>Disables the specified behavior graph and queues it to be deleted. This operation removes the behavior graph from each member account's list of behavior graphs.</p> <p> <code>DeleteGraph</code> can only be called by the administrator account for a behavior graph.</p>",
      operationId: 'DeleteGraph',
    },
  })
  .post('/graph/members/removal', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: GraphModel.DeleteMembersHeaders,
    body: GraphModel.DeleteMembersBody,
    response: {
      200: 'DeleteMembersResponse',
      480: 'AccessDeniedException',
      481: 'ConflictException',
      482: 'InternalServerException',
      483: 'ResourceNotFoundException',
      484: 'ValidationException',
    },
    detail: {
      tags: [],
      description:
        '<p>Removes the specified member accounts from the behavior graph. The removed accounts no longer contribute data to the behavior graph. This operation can only be called by the administrator account for the behavior graph.</p> <p>For invited accounts, the removed accounts are deleted from the list of accounts in the behavior graph. To restore the account, the administrator account must send another invitation.</p> <p>For organization accounts in the organization behavior graph, the Detective administrator account can always enable the organization account again. Organization accounts that are not enabled as member accounts are not included in the <code>ListMembers</code> results for the organization behavior graph.</p> <p>An administrator account cannot use <code>DeleteMembers</code> to remove their own account from the behavior graph. To disable a behavior graph, the administrator account uses the <code>DeleteGraph</code> API method.</p>',
      operationId: 'DeleteMembers',
    },
  })
  .post('/graph/members/get', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: GraphModel.GetMembersHeaders,
    body: GraphModel.GetMembersBody,
    response: {
      200: 'GetMembersResponse',
      480: 'AccessDeniedException',
      481: 'InternalServerException',
      482: 'ResourceNotFoundException',
      483: 'ValidationException',
    },
    detail: {
      tags: [],
      description:
        'Returns the membership details for specified member accounts for a behavior graph.',
      operationId: 'GetMembers',
    },
  })
  .post('/graph/datasources/list', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: GraphModel.ListDatasourcePackagesQuery,
    headers: GraphModel.ListDatasourcePackagesHeaders,
    body: GraphModel.ListDatasourcePackagesBody,
    response: {
      200: 'ListDatasourcePackagesResponse',
      480: 'AccessDeniedException',
      481: 'InternalServerException',
      482: 'ResourceNotFoundException',
      483: 'ValidationException',
    },
    detail: {
      tags: [],
      description: 'Lists data source packages in the behavior graph.',
      operationId: 'ListDatasourcePackages',
    },
  })
  .post('/graph/members/list', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: GraphModel.ListMembersQuery,
    headers: GraphModel.ListMembersHeaders,
    body: GraphModel.ListMembersBody,
    response: {
      200: 'ListMembersResponse',
      480: 'AccessDeniedException',
      481: 'InternalServerException',
      482: 'ResourceNotFoundException',
      483: 'ValidationException',
    },
    detail: {
      tags: [],
      description:
        '<p>Retrieves the list of member accounts for a behavior graph.</p> <p>For invited accounts, the results do not include member accounts that were removed from the behavior graph.</p> <p>For the organization behavior graph, the results do not include organization accounts that the Detective administrator account has not enabled as member accounts.</p>',
      operationId: 'ListMembers',
    },
  })
  .post('/graph/member/monitoringstate', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: GraphModel.StartMonitoringMemberHeaders,
    body: GraphModel.StartMonitoringMemberBody,
    response: {
      200: t.Void(),
      480: 'AccessDeniedException',
      481: 'ConflictException',
      482: 'InternalServerException',
      483: 'ResourceNotFoundException',
      484: 'ServiceQuotaExceededException',
      485: 'ValidationException',
    },
    detail: {
      tags: [],
      description:
        '<p>Sends a request to enable data ingest for a member account that has a status of <code>ACCEPTED_BUT_DISABLED</code>.</p> <p>For valid member accounts, the status is updated as follows.</p> <ul> <li> <p>If Detective enabled the member account, then the new status is <code>ENABLED</code>.</p> </li> <li> <p>If Detective cannot enable the member account, the status remains <code>ACCEPTED_BUT_DISABLED</code>. </p> </li> </ul>',
      operationId: 'StartMonitoringMember',
    },
  })
  .post('/graph/datasources/update', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: GraphModel.UpdateDatasourcePackagesHeaders,
    body: GraphModel.UpdateDatasourcePackagesBody,
    response: {
      200: t.Void(),
      480: 'AccessDeniedException',
      481: 'InternalServerException',
      482: 'ResourceNotFoundException',
      483: 'ServiceQuotaExceededException',
      484: 'ValidationException',
    },
    detail: {
      tags: [],
      description: 'Starts a data source packages for the behavior graph.',
      operationId: 'UpdateDatasourcePackages',
    },
  })
