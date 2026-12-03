import { t } from 'elysia'

export const AccessDeniedExceptionSchema = t.Unknown()

export const ConflictExceptionSchema = t.Unknown()

export const InternalServerExceptionSchema = t.Unknown()

export const ResourceNotFoundExceptionSchema = t.Unknown()

export const ValidationExceptionSchema = t.Unknown()

export const AccountIdSchema = t.String({ pattern: '^[0-9]+$', minLength: 12, maxLength: 12 })

export const GraphArnSchema = t.String({
  pattern: '^arn:aws[-\\w]{0,10}?:detective:[-\\w]{2,20}?:\\d{12}?:graph:[abcdef\\d]{32}?$',
})

export const TimestampSchema = t.Date()

export const TimestampForCollectionSchema = t.Object(
  { Timestamp: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])) },
  { description: 'Details on when data collection began for a source package.' },
)

export const LastIngestStateChangeDatesSchema = t.Record(t.String(), TimestampForCollectionSchema)

export const DatasourcePackageIngestHistorySchema = t.Record(
  t.String(),
  LastIngestStateChangeDatesSchema,
)

export const MembershipDatasourcesSchema = t.Object(
  {
    AccountId: t.Optional(t.Intersect([AccountIdSchema, t.Unknown()])),
    GraphArn: t.Optional(t.Intersect([GraphArnSchema, t.Unknown()])),
    DatasourcePackageIngestHistory: t.Optional(
      t.Intersect([DatasourcePackageIngestHistorySchema, t.Unknown()]),
    ),
  },
  { description: 'Details on data source packages for members of the behavior graph.' },
)

export const MembershipDatasourcesListSchema = t.Array(MembershipDatasourcesSchema)

export const UnprocessedReasonSchema = t.String()

export const UnprocessedAccountSchema = t.Object(
  {
    AccountId: t.Optional(t.Intersect([AccountIdSchema, t.Unknown()])),
    Reason: t.Optional(t.Intersect([UnprocessedReasonSchema, t.Unknown()])),
  },
  {
    description:
      'A member account that was included in a request but for which the request could not be processed.',
  },
)

export const UnprocessedAccountListSchema = t.Array(UnprocessedAccountSchema)

export const BatchGetGraphMemberDatasourcesResponseSchema = t.Object({
  MemberDatasources: t.Optional(t.Intersect([MembershipDatasourcesListSchema, t.Unknown()])),
  UnprocessedAccounts: t.Optional(t.Intersect([UnprocessedAccountListSchema, t.Unknown()])),
})

export const UnprocessedGraphSchema = t.Object(
  {
    GraphArn: t.Optional(t.Intersect([GraphArnSchema, t.Unknown()])),
    Reason: t.Optional(t.Intersect([UnprocessedReasonSchema, t.Unknown()])),
  },
  { description: 'Behavior graphs that could not be processed in the request.' },
)

export const UnprocessedGraphListSchema = t.Array(UnprocessedGraphSchema)

export const BatchGetMembershipDatasourcesResponseSchema = t.Object({
  MembershipDatasources: t.Optional(t.Intersect([MembershipDatasourcesListSchema, t.Unknown()])),
  UnprocessedGraphs: t.Optional(t.Intersect([UnprocessedGraphListSchema, t.Unknown()])),
})

export const CreateGraphResponseSchema = t.Object({
  GraphArn: t.Optional(t.Intersect([GraphArnSchema, t.Unknown()])),
})

export const TagValueSchema = t.String({ maxLength: 256 })

export const ServiceQuotaExceededExceptionSchema = t.Unknown()

export const EmailAddressSchema = t.String({
  pattern: '^.+@(?:(?:(?!-)[A-Za-z0-9-]{1,62})?[A-Za-z0-9]{1}\\.)+[A-Za-z]{2,6}$',
  minLength: 1,
  maxLength: 64,
})

export const MemberStatusSchema = t.UnionEnum(
  [
    'INVITED',
    'VERIFICATION_IN_PROGRESS',
    'VERIFICATION_FAILED',
    'ENABLED',
    'ACCEPTED_BUT_DISABLED',
  ],
  { default: undefined },
)

export const MemberDisabledReasonSchema = t.UnionEnum(['VOLUME_TOO_HIGH', 'VOLUME_UNKNOWN'], {
  default: undefined,
})

export const ByteValueSchema = t.Integer({ maximum: 9007199254740991 })

export const PercentageSchema = t.Number({ format: 'double' })

export const InvitationTypeSchema = t.UnionEnum(['INVITATION', 'ORGANIZATION'], {
  default: undefined,
})

export const DatasourcePackageUsageInfoSchema = t.Object(
  {
    VolumeUsageInBytes: t.Optional(t.Intersect([ByteValueSchema, t.Unknown()])),
    VolumeUsageUpdateTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  },
  { description: 'Information on the usage of a data source package in the behavior graph.' },
)

export const VolumeUsageByDatasourcePackageSchema = t.Record(
  t.String(),
  DatasourcePackageUsageInfoSchema,
)

export const DatasourcePackageIngestStateSchema = t.UnionEnum(['STARTED', 'STOPPED', 'DISABLED'], {
  default: undefined,
})

export const DatasourcePackageIngestStatesSchema = t.Record(
  t.String(),
  DatasourcePackageIngestStateSchema,
)

export const MemberDetailSchema = t.Object(
  {
    AccountId: t.Optional(t.Intersect([AccountIdSchema, t.Unknown()])),
    EmailAddress: t.Optional(t.Intersect([EmailAddressSchema, t.Unknown()])),
    GraphArn: t.Optional(t.Intersect([GraphArnSchema, t.Unknown()])),
    MasterId: t.Optional(t.Intersect([AccountIdSchema, t.Unknown()])),
    AdministratorId: t.Optional(t.Intersect([AccountIdSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([MemberStatusSchema, t.Unknown()])),
    DisabledReason: t.Optional(t.Intersect([MemberDisabledReasonSchema, t.Unknown()])),
    InvitedTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    UpdatedTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    VolumeUsageInBytes: t.Optional(t.Intersect([ByteValueSchema, t.Unknown()])),
    VolumeUsageUpdatedTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    PercentOfGraphUtilization: t.Optional(t.Intersect([PercentageSchema, t.Unknown()])),
    PercentOfGraphUtilizationUpdatedTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    InvitationType: t.Optional(t.Intersect([InvitationTypeSchema, t.Unknown()])),
    VolumeUsageByDatasourcePackage: t.Optional(
      t.Intersect([VolumeUsageByDatasourcePackageSchema, t.Unknown()]),
    ),
    DatasourcePackageIngestStates: t.Optional(
      t.Intersect([DatasourcePackageIngestStatesSchema, t.Unknown()]),
    ),
  },
  { description: 'Details about a member account in a behavior graph.' },
)

export const MemberDetailListSchema = t.Array(MemberDetailSchema)

export const CreateMembersResponseSchema = t.Object({
  Members: t.Optional(t.Intersect([MemberDetailListSchema, t.Unknown()])),
  UnprocessedAccounts: t.Optional(t.Intersect([UnprocessedAccountListSchema, t.Unknown()])),
})

export const AccountSchema = t.Object(
  {
    AccountId: t.Intersect([AccountIdSchema, t.Unknown()]),
    EmailAddress: t.Intersect([EmailAddressSchema, t.Unknown()]),
  },
  {
    description:
      'An Amazon Web Services account that is the administrator account of or a member of a behavior graph.',
  },
)

export const AccountIdListSchema = t.Array(AccountIdSchema, { minItems: 1, maxItems: 50 })

export const DeleteMembersResponseSchema = t.Object({
  AccountIds: t.Optional(t.Intersect([AccountIdListSchema, t.Unknown()])),
  UnprocessedAccounts: t.Optional(t.Intersect([UnprocessedAccountListSchema, t.Unknown()])),
})

export const BooleanSchema = t.Boolean()

export const DescribeOrganizationConfigurationResponseSchema = t.Object({
  AutoEnable: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
})

export const TooManyRequestsExceptionSchema = t.Unknown()

export const GetMembersResponseSchema = t.Object({
  MemberDetails: t.Optional(t.Intersect([MemberDetailListSchema, t.Unknown()])),
  UnprocessedAccounts: t.Optional(t.Intersect([UnprocessedAccountListSchema, t.Unknown()])),
})

export const DatasourcePackageIngestDetailSchema = t.Object(
  {
    DatasourcePackageIngestState: t.Optional(
      t.Intersect([DatasourcePackageIngestStateSchema, t.Unknown()]),
    ),
    LastIngestStateChange: t.Optional(t.Intersect([LastIngestStateChangeDatesSchema, t.Unknown()])),
  },
  { description: 'Details about the data source packages ingested by your behavior graph.' },
)

export const DatasourcePackageIngestDetailsSchema = t.Record(
  t.String(),
  DatasourcePackageIngestDetailSchema,
)

export const PaginationTokenSchema = t.String({ minLength: 1, maxLength: 1024 })

export const ListDatasourcePackagesResponseSchema = t.Object({
  DatasourcePackages: t.Optional(t.Intersect([DatasourcePackageIngestDetailsSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
})

export const GraphSchema = t.Object(
  {
    Arn: t.Optional(t.Intersect([GraphArnSchema, t.Unknown()])),
    CreatedTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  },
  { description: 'A behavior graph in Detective.' },
)

export const GraphListSchema = t.Array(GraphSchema)

export const ListGraphsResponseSchema = t.Object({
  GraphList: t.Optional(t.Intersect([GraphListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
})

export const ListInvitationsResponseSchema = t.Object({
  Invitations: t.Optional(t.Intersect([MemberDetailListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
})

export const ListMembersResponseSchema = t.Object({
  MemberDetails: t.Optional(t.Intersect([MemberDetailListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
})

export const AdministratorSchema = t.Object(
  {
    AccountId: t.Optional(t.Intersect([AccountIdSchema, t.Unknown()])),
    GraphArn: t.Optional(t.Intersect([GraphArnSchema, t.Unknown()])),
    DelegationTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  },
  { description: 'Information about the Detective administrator account for an organization.' },
)

export const AdministratorListSchema = t.Array(AdministratorSchema)

export const ListOrganizationAdminAccountsResponseSchema = t.Object({
  Administrators: t.Optional(t.Intersect([AdministratorListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
})

export const TagMapSchema = t.Record(t.String(), TagValueSchema, {
  minProperties: 1,
  maxProperties: 50,
})

export const ListTagsForResourceResponseSchema = t.Object({
  Tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
})

export const TagResourceResponseSchema = t.Object({})

export const UntagResourceResponseSchema = t.Object({})

export const TagKeySchema = t.String({
  pattern: '^(?!aws:)[a-zA-Z+-=._:/]+$',
  minLength: 1,
  maxLength: 128,
})

export const DatasourcePackageSchema = t.UnionEnum(['DETECTIVE_CORE', 'EKS_AUDIT'], {
  default: undefined,
})

export const AcceptInvitationRequestSchema = t.Object(
  { GraphArn: t.Intersect([GraphArnSchema, t.Unknown()]) },
  { title: 'AcceptInvitationRequest' },
)

export const AccountIdExtendedListSchema = t.Array(AccountIdSchema, { minItems: 1, maxItems: 200 })

export const AccountListSchema = t.Array(AccountSchema, { minItems: 1, maxItems: 50 })

export const BatchGetGraphMemberDatasourcesRequestSchema = t.Object(
  {
    GraphArn: t.Intersect([GraphArnSchema, t.Unknown()]),
    AccountIds: t.Intersect([AccountIdExtendedListSchema, t.Unknown()]),
  },
  { title: 'BatchGetGraphMemberDatasourcesRequest' },
)

export const GraphArnListSchema = t.Array(GraphArnSchema, { minItems: 1, maxItems: 50 })

export const BatchGetMembershipDatasourcesRequestSchema = t.Object(
  { GraphArns: t.Intersect([GraphArnListSchema, t.Unknown()]) },
  { title: 'BatchGetMembershipDatasourcesRequest' },
)

export const CreateGraphRequestSchema = t.Object(
  { Tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])) },
  { title: 'CreateGraphRequest' },
)

export const EmailMessageSchema = t.String({ minLength: 1, maxLength: 1000 })

export const CreateMembersRequestSchema = t.Object(
  {
    GraphArn: t.Intersect([GraphArnSchema, t.Unknown()]),
    Message: t.Optional(t.Intersect([EmailMessageSchema, t.Unknown()])),
    DisableEmailNotification: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    Accounts: t.Intersect([AccountListSchema, t.Unknown()]),
  },
  { title: 'CreateMembersRequest' },
)

export const DatasourcePackageListSchema = t.Array(DatasourcePackageSchema, {
  minItems: 1,
  maxItems: 25,
})

export const DeleteGraphRequestSchema = t.Object(
  { GraphArn: t.Intersect([GraphArnSchema, t.Unknown()]) },
  { title: 'DeleteGraphRequest' },
)

export const DeleteMembersRequestSchema = t.Object(
  {
    GraphArn: t.Intersect([GraphArnSchema, t.Unknown()]),
    AccountIds: t.Intersect([AccountIdListSchema, t.Unknown()]),
  },
  { title: 'DeleteMembersRequest' },
)

export const DescribeOrganizationConfigurationRequestSchema = t.Object(
  { GraphArn: t.Intersect([GraphArnSchema, t.Unknown()]) },
  { title: 'DescribeOrganizationConfigurationRequest' },
)

export const DisassociateMembershipRequestSchema = t.Object(
  { GraphArn: t.Intersect([GraphArnSchema, t.Unknown()]) },
  { title: 'DisassociateMembershipRequest' },
)

export const EnableOrganizationAdminAccountRequestSchema = t.Object(
  { AccountId: t.Intersect([AccountIdSchema, t.Unknown()]) },
  { title: 'EnableOrganizationAdminAccountRequest' },
)

export const GetMembersRequestSchema = t.Object(
  {
    GraphArn: t.Intersect([GraphArnSchema, t.Unknown()]),
    AccountIds: t.Intersect([AccountIdListSchema, t.Unknown()]),
  },
  { title: 'GetMembersRequest' },
)

export const MemberResultsLimitSchema = t.Integer({ minimum: 1, maximum: 200 })

export const ListDatasourcePackagesRequestSchema = t.Object(
  {
    GraphArn: t.Intersect([GraphArnSchema, t.Unknown()]),
    NextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MemberResultsLimitSchema, t.Unknown()])),
  },
  { title: 'ListDatasourcePackagesRequest' },
)

export const ListGraphsRequestSchema = t.Object(
  {
    NextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MemberResultsLimitSchema, t.Unknown()])),
  },
  { title: 'ListGraphsRequest' },
)

export const ListInvitationsRequestSchema = t.Object(
  {
    NextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MemberResultsLimitSchema, t.Unknown()])),
  },
  { title: 'ListInvitationsRequest' },
)

export const ListMembersRequestSchema = t.Object(
  {
    GraphArn: t.Intersect([GraphArnSchema, t.Unknown()]),
    NextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MemberResultsLimitSchema, t.Unknown()])),
  },
  { title: 'ListMembersRequest' },
)

export const ListOrganizationAdminAccountsRequestSchema = t.Object(
  {
    NextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MemberResultsLimitSchema, t.Unknown()])),
  },
  { title: 'ListOrganizationAdminAccountsRequest' },
)

export const ListTagsForResourceRequestSchema = t.Object(
  {},
  { title: 'ListTagsForResourceRequest' },
)

export const RejectInvitationRequestSchema = t.Object(
  { GraphArn: t.Intersect([GraphArnSchema, t.Unknown()]) },
  { title: 'RejectInvitationRequest' },
)

export const StartMonitoringMemberRequestSchema = t.Object(
  {
    GraphArn: t.Intersect([GraphArnSchema, t.Unknown()]),
    AccountId: t.Intersect([AccountIdSchema, t.Unknown()]),
  },
  { title: 'StartMonitoringMemberRequest' },
)

export const TagKeyListSchema = t.Array(TagKeySchema, { minItems: 1, maxItems: 50 })

export const TagResourceRequestSchema = t.Object(
  { Tags: t.Intersect([TagMapSchema, t.Unknown()]) },
  { title: 'TagResourceRequest' },
)

export const UntagResourceRequestSchema = t.Object({}, { title: 'UntagResourceRequest' })

export const UpdateDatasourcePackagesRequestSchema = t.Object(
  {
    GraphArn: t.Intersect([GraphArnSchema, t.Unknown()]),
    DatasourcePackages: t.Intersect([DatasourcePackageListSchema, t.Unknown()]),
  },
  { title: 'UpdateDatasourcePackagesRequest' },
)

export const UpdateOrganizationConfigurationRequestSchema = t.Object(
  {
    GraphArn: t.Intersect([GraphArnSchema, t.Unknown()]),
    AutoEnable: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'UpdateOrganizationConfigurationRequest' },
)
