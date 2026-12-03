import { Type, type Static } from 'typebox'

export const AccessDeniedExceptionSchema = Type.Any()

export type AccessDeniedException = Static<typeof AccessDeniedExceptionSchema>

export const ConflictExceptionSchema = Type.Any()

export type ConflictException = Static<typeof ConflictExceptionSchema>

export const InternalServerExceptionSchema = Type.Any()

export type InternalServerException = Static<typeof InternalServerExceptionSchema>

export const ResourceNotFoundExceptionSchema = Type.Any()

export type ResourceNotFoundException = Static<typeof ResourceNotFoundExceptionSchema>

export const ValidationExceptionSchema = Type.Any()

export type ValidationException = Static<typeof ValidationExceptionSchema>

export const AccountIdSchema = Type.String({ pattern: '^[0-9]+$', minLength: 12, maxLength: 12 })

export type AccountId = Static<typeof AccountIdSchema>

export const GraphArnSchema = Type.String({
  pattern: '^arn:aws[-\\w]{0,10}?:detective:[-\\w]{2,20}?:\\d{12}?:graph:[abcdef\\d]{32}?$',
})

export type GraphArn = Static<typeof GraphArnSchema>

export const TimestampSchema = Type.String({ format: 'date-time' })

export type Timestamp = Static<typeof TimestampSchema>

export const TimestampForCollectionSchema = Type.Object(
  {
    Timestamp: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'The data and time when data collection began for a source package. The value is an ISO8601 formatted string. For example, <code>2021-08-18T16:35:56.284Z</code>.',
        }),
      ]),
    ),
  },
  { description: 'Details on when data collection began for a source package.' },
)

export type TimestampForCollection = Static<typeof TimestampForCollectionSchema>

export const LastIngestStateChangeDatesSchema = Type.Record(
  Type.String(),
  TimestampForCollectionSchema,
)

export type LastIngestStateChangeDates = Static<typeof LastIngestStateChangeDatesSchema>

export const DatasourcePackageIngestHistorySchema = Type.Record(
  Type.String(),
  LastIngestStateChangeDatesSchema,
)

export type DatasourcePackageIngestHistory = Static<typeof DatasourcePackageIngestHistorySchema>

export const MembershipDatasourcesSchema = Type.Object(
  {
    AccountId: Type.Optional(
      Type.Intersect([
        AccountIdSchema,
        Type.Any({ description: 'The account identifier of the Amazon Web Services account.' }),
      ]),
    ),
    GraphArn: Type.Optional(
      Type.Intersect([
        GraphArnSchema,
        Type.Any({ description: 'The ARN of the organization behavior graph.' }),
      ]),
    ),
    DatasourcePackageIngestHistory: Type.Optional(
      Type.Intersect([
        DatasourcePackageIngestHistorySchema,
        Type.Any({
          description: 'Details on when a data source package was added to a behavior graph.',
        }),
      ]),
    ),
  },
  { description: 'Details on data source packages for members of the behavior graph.' },
)

export type MembershipDatasources = Static<typeof MembershipDatasourcesSchema>

export const MembershipDatasourcesListSchema = Type.Array(MembershipDatasourcesSchema)

export type MembershipDatasourcesList = Static<typeof MembershipDatasourcesListSchema>

export const UnprocessedReasonSchema = Type.String()

export type UnprocessedReason = Static<typeof UnprocessedReasonSchema>

export const UnprocessedAccountSchema = Type.Object(
  {
    AccountId: Type.Optional(
      Type.Intersect([
        AccountIdSchema,
        Type.Any({
          description:
            'The Amazon Web Services account identifier of the member account that was not processed.',
        }),
      ]),
    ),
    Reason: Type.Optional(
      Type.Intersect([
        UnprocessedReasonSchema,
        Type.Any({
          description: 'The reason that the member account request could not be processed.',
        }),
      ]),
    ),
  },
  {
    description:
      'A member account that was included in a request but for which the request could not be processed.',
  },
)

export type UnprocessedAccount = Static<typeof UnprocessedAccountSchema>

export const UnprocessedAccountListSchema = Type.Array(UnprocessedAccountSchema)

export type UnprocessedAccountList = Static<typeof UnprocessedAccountListSchema>

export const BatchGetGraphMemberDatasourcesResponseSchema = Type.Object({
  MemberDatasources: Type.Optional(
    Type.Intersect([
      MembershipDatasourcesListSchema,
      Type.Any({
        description:
          'Details on the status of data source packages for members of the behavior graph.',
      }),
    ]),
  ),
  UnprocessedAccounts: Type.Optional(
    Type.Intersect([
      UnprocessedAccountListSchema,
      Type.Any({
        description: 'Accounts that data source package information could not be retrieved for.',
      }),
    ]),
  ),
})

export type BatchGetGraphMemberDatasourcesResponse = Static<
  typeof BatchGetGraphMemberDatasourcesResponseSchema
>

export const UnprocessedGraphSchema = Type.Object(
  {
    GraphArn: Type.Optional(
      Type.Intersect([
        GraphArnSchema,
        Type.Any({ description: 'The ARN of the organization behavior graph.' }),
      ]),
    ),
    Reason: Type.Optional(
      Type.Intersect([
        UnprocessedReasonSchema,
        Type.Any({
          description:
            'The reason data source package information could not be processed for a behavior graph.',
        }),
      ]),
    ),
  },
  { description: 'Behavior graphs that could not be processed in the request.' },
)

export type UnprocessedGraph = Static<typeof UnprocessedGraphSchema>

export const UnprocessedGraphListSchema = Type.Array(UnprocessedGraphSchema)

export type UnprocessedGraphList = Static<typeof UnprocessedGraphListSchema>

export const BatchGetMembershipDatasourcesResponseSchema = Type.Object({
  MembershipDatasources: Type.Optional(
    Type.Intersect([
      MembershipDatasourcesListSchema,
      Type.Any({
        description:
          'Details on the data source package history for an member of the behavior graph.',
      }),
    ]),
  ),
  UnprocessedGraphs: Type.Optional(
    Type.Intersect([
      UnprocessedGraphListSchema,
      Type.Any({
        description: 'Graphs that data source package information could not be retrieved for.',
      }),
    ]),
  ),
})

export type BatchGetMembershipDatasourcesResponse = Static<
  typeof BatchGetMembershipDatasourcesResponseSchema
>

export const CreateGraphResponseSchema = Type.Object({
  GraphArn: Type.Optional(
    Type.Intersect([
      GraphArnSchema,
      Type.Any({ description: 'The ARN of the new behavior graph.' }),
    ]),
  ),
})

export type CreateGraphResponse = Static<typeof CreateGraphResponseSchema>

export const TagValueSchema = Type.String({ maxLength: 256 })

export type TagValue = Static<typeof TagValueSchema>

export const ServiceQuotaExceededExceptionSchema = Type.Any()

export type ServiceQuotaExceededException = Static<typeof ServiceQuotaExceededExceptionSchema>

export const EmailAddressSchema = Type.String({
  pattern: '^.+@(?:(?:(?!-)[A-Za-z0-9-]{1,62})?[A-Za-z0-9]{1}\\.)+[A-Za-z]{2,6}$',
  minLength: 1,
  maxLength: 64,
})

export type EmailAddress = Static<typeof EmailAddressSchema>

export const MemberStatusSchema = Type.Union([
  Type.Literal('INVITED'),
  Type.Literal('VERIFICATION_IN_PROGRESS'),
  Type.Literal('VERIFICATION_FAILED'),
  Type.Literal('ENABLED'),
  Type.Literal('ACCEPTED_BUT_DISABLED'),
])

export type MemberStatus = Static<typeof MemberStatusSchema>

export const MemberDisabledReasonSchema = Type.Union([
  Type.Literal('VOLUME_TOO_HIGH'),
  Type.Literal('VOLUME_UNKNOWN'),
])

export type MemberDisabledReason = Static<typeof MemberDisabledReasonSchema>

export const ByteValueSchema = Type.Integer()

export type ByteValue = Static<typeof ByteValueSchema>

export const PercentageSchema = Type.Number()

export type Percentage = Static<typeof PercentageSchema>

export const InvitationTypeSchema = Type.Union([
  Type.Literal('INVITATION'),
  Type.Literal('ORGANIZATION'),
])

export type InvitationType = Static<typeof InvitationTypeSchema>

export const DatasourcePackageUsageInfoSchema = Type.Object(
  {
    VolumeUsageInBytes: Type.Optional(
      Type.Intersect([
        ByteValueSchema,
        Type.Any({
          description:
            'Total volume of data in bytes per day ingested for a given data source package.',
        }),
      ]),
    ),
    VolumeUsageUpdateTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'The data and time when the member account data volume was last updated. The value is an ISO8601 formatted string. For example, <code>2021-08-18T16:35:56.284Z</code>.',
        }),
      ]),
    ),
  },
  { description: 'Information on the usage of a data source package in the behavior graph.' },
)

export type DatasourcePackageUsageInfo = Static<typeof DatasourcePackageUsageInfoSchema>

export const VolumeUsageByDatasourcePackageSchema = Type.Record(
  Type.String(),
  DatasourcePackageUsageInfoSchema,
)

export type VolumeUsageByDatasourcePackage = Static<typeof VolumeUsageByDatasourcePackageSchema>

export const DatasourcePackageIngestStateSchema = Type.Union([
  Type.Literal('STARTED'),
  Type.Literal('STOPPED'),
  Type.Literal('DISABLED'),
])

export type DatasourcePackageIngestState = Static<typeof DatasourcePackageIngestStateSchema>

export const DatasourcePackageIngestStatesSchema = Type.Record(
  Type.String(),
  DatasourcePackageIngestStateSchema,
)

export type DatasourcePackageIngestStates = Static<typeof DatasourcePackageIngestStatesSchema>

export const MemberDetailSchema = Type.Object(
  {
    AccountId: Type.Optional(
      Type.Intersect([
        AccountIdSchema,
        Type.Any({
          description: 'The Amazon Web Services account identifier for the member account.',
        }),
      ]),
    ),
    EmailAddress: Type.Optional(
      Type.Intersect([
        EmailAddressSchema,
        Type.Any({
          description:
            'The Amazon Web Services account root user email address for the member account.',
        }),
      ]),
    ),
    GraphArn: Type.Optional(
      Type.Intersect([GraphArnSchema, Type.Any({ description: 'The ARN of the behavior graph.' })]),
    ),
    MasterId: Type.Optional(
      Type.Intersect([
        AccountIdSchema,
        Type.Any({
          description:
            'The Amazon Web Services account identifier of the administrator account for the behavior graph.This property is deprecated. Use AdministratorId instead.',
          deprecated: true,
        }),
      ]),
    ),
    AdministratorId: Type.Optional(
      Type.Intersect([
        AccountIdSchema,
        Type.Any({
          description:
            'The Amazon Web Services account identifier of the administrator account for the behavior graph.',
        }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        MemberStatusSchema,
        Type.Any({
          description:
            "<p>The current membership status of the member account. The status can have one of the following values:</p> <ul> <li> <p> <code>INVITED</code> - For invited accounts only. Indicates that the member was sent an invitation but has not yet responded.</p> </li> <li> <p> <code>VERIFICATION_IN_PROGRESS</code> - For invited accounts only, indicates that Detective is verifying that the account identifier and email address provided for the member account match. If they do match, then Detective sends the invitation. If the email address and account identifier don't match, then the member cannot be added to the behavior graph.</p> <p>For organization accounts in the organization behavior graph, indicates that Detective is verifying that the account belongs to the organization.</p> </li> <li> <p> <code>VERIFICATION_FAILED</code> - For invited accounts only. Indicates that the account and email address provided for the member account do not match, and Detective did not send an invitation to the account.</p> </li> <li> <p> <code>ENABLED</code> - Indicates that the member account currently contributes data to the behavior graph. For invited accounts, the member account accepted the invitation. For organization accounts in the organization behavior graph, the Detective administrator account enabled the organization account as a member account.</p> </li> <li> <p> <code>ACCEPTED_BUT_DISABLED</code> - The account accepted the invitation, or was enabled by the Detective administrator account, but is prevented from contributing data to the behavior graph. <code>DisabledReason</code> provides the reason why the member account is not enabled.</p> </li> </ul> <p>Invited accounts that declined an invitation or that were removed from the behavior graph are not included. In the organization behavior graph, organization accounts that the Detective administrator account did not enable are not included.</p>",
        }),
      ]),
    ),
    DisabledReason: Type.Optional(
      Type.Intersect([
        MemberDisabledReasonSchema,
        Type.Any({
          description:
            '<p>For member accounts with a status of <code>ACCEPTED_BUT_DISABLED</code>, the reason that the member account is not enabled.</p> <p>The reason can have one of the following values:</p> <ul> <li> <p> <code>VOLUME_TOO_HIGH</code> - Indicates that adding the member account would cause the data volume for the behavior graph to be too high.</p> </li> <li> <p> <code>VOLUME_UNKNOWN</code> - Indicates that Detective is unable to verify the data volume for the member account. This is usually because the member account is not enrolled in Amazon GuardDuty. </p> </li> </ul>',
        }),
      ]),
    ),
    InvitedTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'For invited accounts, the date and time that Detective sent the invitation to the account. The value is an ISO8601 formatted string. For example, <code>2021-08-18T16:35:56.284Z</code>.',
        }),
      ]),
    ),
    UpdatedTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'The date and time that the member account was last updated. The value is an ISO8601 formatted string. For example, <code>2021-08-18T16:35:56.284Z</code>.',
        }),
      ]),
    ),
    VolumeUsageInBytes: Type.Optional(
      Type.Intersect([
        ByteValueSchema,
        Type.Any({
          description:
            'The data volume in bytes per day for the member account.This property is deprecated. Use VolumeUsageByDatasourcePackage instead.',
          deprecated: true,
        }),
      ]),
    ),
    VolumeUsageUpdatedTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'The data and time when the member account data volume was last updated. The value is an ISO8601 formatted string. For example, <code>2021-08-18T16:35:56.284Z</code>.This property is deprecated. Use VolumeUsageByDatasourcePackage instead.',
          deprecated: true,
        }),
      ]),
    ),
    PercentOfGraphUtilization: Type.Optional(
      Type.Intersect([
        PercentageSchema,
        Type.Any({
          description:
            '<p>The member account data volume as a percentage of the maximum allowed data volume. 0 indicates 0 percent, and 100 indicates 100 percent.</p> <p>Note that this is not the percentage of the behavior graph data volume.</p> <p>For example, the data volume for the behavior graph is 80 GB per day. The maximum data volume is 160 GB per day. If the data volume for the member account is 40 GB per day, then <code>PercentOfGraphUtilization</code> is 25. It represents 25% of the maximum allowed data volume. </p>This property is deprecated. Use VolumeUsageByDatasourcePackage instead.',
          deprecated: true,
        }),
      ]),
    ),
    PercentOfGraphUtilizationUpdatedTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'The date and time when the graph utilization percentage was last updated. The value is an ISO8601 formatted string. For example, <code>2021-08-18T16:35:56.284Z</code>.This property is deprecated. Use VolumeUsageByDatasourcePackage instead.',
          deprecated: true,
        }),
      ]),
    ),
    InvitationType: Type.Optional(
      Type.Intersect([
        InvitationTypeSchema,
        Type.Any({
          description:
            '<p>The type of behavior graph membership.</p> <p>For an organization account in the organization behavior graph, the type is <code>ORGANIZATION</code>.</p> <p>For an account that was invited to a behavior graph, the type is <code>INVITATION</code>. </p>',
        }),
      ]),
    ),
    VolumeUsageByDatasourcePackage: Type.Optional(
      Type.Intersect([
        VolumeUsageByDatasourcePackageSchema,
        Type.Any({
          description:
            'Details on the volume of usage for each data source package in a behavior graph.',
        }),
      ]),
    ),
    DatasourcePackageIngestStates: Type.Optional(
      Type.Intersect([
        DatasourcePackageIngestStatesSchema,
        Type.Any({ description: 'The state of a data source package for the behavior graph.' }),
      ]),
    ),
  },
  { description: 'Details about a member account in a behavior graph.' },
)

export type MemberDetail = Static<typeof MemberDetailSchema>

export const MemberDetailListSchema = Type.Array(MemberDetailSchema)

export type MemberDetailList = Static<typeof MemberDetailListSchema>

export const CreateMembersResponseSchema = Type.Object({
  Members: Type.Optional(
    Type.Intersect([
      MemberDetailListSchema,
      Type.Any({
        description:
          'The set of member account invitation or enablement requests that Detective was able to process. This includes accounts that are being verified, that failed verification, and that passed verification and are being sent an invitation or are being enabled.',
      }),
    ]),
  ),
  UnprocessedAccounts: Type.Optional(
    Type.Intersect([
      UnprocessedAccountListSchema,
      Type.Any({
        description:
          'The list of accounts for which Detective was unable to process the invitation or enablement request. For each account, the list provides the reason why the request could not be processed. The list includes accounts that are already member accounts in the behavior graph.',
      }),
    ]),
  ),
})

export type CreateMembersResponse = Static<typeof CreateMembersResponseSchema>

export const AccountSchema = Type.Object(
  {
    AccountId: Type.Intersect([
      AccountIdSchema,
      Type.Any({ description: 'The account identifier of the Amazon Web Services account.' }),
    ]),
    EmailAddress: Type.Intersect([
      EmailAddressSchema,
      Type.Any({
        description:
          'The Amazon Web Services account root user email address for the Amazon Web Services account.',
      }),
    ]),
  },
  {
    description:
      'An Amazon Web Services account that is the administrator account of or a member of a behavior graph.',
  },
)

export type Account = Static<typeof AccountSchema>

export const AccountIdListSchema = Type.Array(AccountIdSchema, { minItems: 1, maxItems: 50 })

export type AccountIdList = Static<typeof AccountIdListSchema>

export const DeleteMembersResponseSchema = Type.Object({
  AccountIds: Type.Optional(
    Type.Intersect([
      AccountIdListSchema,
      Type.Any({
        description:
          'The list of Amazon Web Services account identifiers for the member accounts that Detective successfully removed from the behavior graph.',
      }),
    ]),
  ),
  UnprocessedAccounts: Type.Optional(
    Type.Intersect([
      UnprocessedAccountListSchema,
      Type.Any({
        description:
          'The list of member accounts that Detective was not able to remove from the behavior graph. For each member account, provides the reason that the deletion could not be processed.',
      }),
    ]),
  ),
})

export type DeleteMembersResponse = Static<typeof DeleteMembersResponseSchema>

export const BooleanSchema = Type.Boolean()

export type Boolean = Static<typeof BooleanSchema>

export const DescribeOrganizationConfigurationResponseSchema = Type.Object({
  AutoEnable: Type.Optional(
    Type.Intersect([
      BooleanSchema,
      Type.Any({
        description:
          'Indicates whether to automatically enable new organization accounts as member accounts in the organization behavior graph.',
      }),
    ]),
  ),
})

export type DescribeOrganizationConfigurationResponse = Static<
  typeof DescribeOrganizationConfigurationResponseSchema
>

export const TooManyRequestsExceptionSchema = Type.Any()

export type TooManyRequestsException = Static<typeof TooManyRequestsExceptionSchema>

export const GetMembersResponseSchema = Type.Object({
  MemberDetails: Type.Optional(
    Type.Intersect([
      MemberDetailListSchema,
      Type.Any({
        description:
          'The member account details that Detective is returning in response to the request.',
      }),
    ]),
  ),
  UnprocessedAccounts: Type.Optional(
    Type.Intersect([
      UnprocessedAccountListSchema,
      Type.Any({
        description:
          '<p>The requested member accounts for which Detective was unable to return member details.</p> <p>For each account, provides the reason why the request could not be processed.</p>',
      }),
    ]),
  ),
})

export type GetMembersResponse = Static<typeof GetMembersResponseSchema>

export const DatasourcePackageIngestDetailSchema = Type.Object(
  {
    DatasourcePackageIngestState: Type.Optional(
      Type.Intersect([
        DatasourcePackageIngestStateSchema,
        Type.Any({
          description: 'Details on which data source packages are ingested for a member account.',
        }),
      ]),
    ),
    LastIngestStateChange: Type.Optional(
      Type.Intersect([
        LastIngestStateChangeDatesSchema,
        Type.Any({ description: 'The date a data source package was enabled for this account' }),
      ]),
    ),
  },
  { description: 'Details about the data source packages ingested by your behavior graph.' },
)

export type DatasourcePackageIngestDetail = Static<typeof DatasourcePackageIngestDetailSchema>

export const DatasourcePackageIngestDetailsSchema = Type.Record(
  Type.String(),
  DatasourcePackageIngestDetailSchema,
)

export type DatasourcePackageIngestDetails = Static<typeof DatasourcePackageIngestDetailsSchema>

export const PaginationTokenSchema = Type.String({ minLength: 1, maxLength: 1024 })

export type PaginationToken = Static<typeof PaginationTokenSchema>

export const ListDatasourcePackagesResponseSchema = Type.Object({
  DatasourcePackages: Type.Optional(
    Type.Intersect([
      DatasourcePackageIngestDetailsSchema,
      Type.Any({
        description: 'Details on the data source packages active in the behavior graph.',
      }),
    ]),
  ),
  NextToken: Type.Optional(
    Type.Intersect([
      PaginationTokenSchema,
      Type.Any({
        description:
          'For requests to get the next page of results, the pagination token that was returned with the previous set of results. The initial request does not include a pagination token.',
      }),
    ]),
  ),
})

export type ListDatasourcePackagesResponse = Static<typeof ListDatasourcePackagesResponseSchema>

export const GraphSchema = Type.Object(
  {
    Arn: Type.Optional(
      Type.Intersect([GraphArnSchema, Type.Any({ description: 'The ARN of the behavior graph.' })]),
    ),
    CreatedTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'The date and time that the behavior graph was created. The value is an ISO8601 formatted string. For example, <code>2021-08-18T16:35:56.284Z</code>.',
        }),
      ]),
    ),
  },
  { description: 'A behavior graph in Detective.' },
)

export type Graph = Static<typeof GraphSchema>

export const GraphListSchema = Type.Array(GraphSchema)

export type GraphList = Static<typeof GraphListSchema>

export const ListGraphsResponseSchema = Type.Object({
  GraphList: Type.Optional(
    Type.Intersect([
      GraphListSchema,
      Type.Any({
        description: 'A list of behavior graphs that the account is an administrator account for.',
      }),
    ]),
  ),
  NextToken: Type.Optional(
    Type.Intersect([
      PaginationTokenSchema,
      Type.Any({
        description:
          'If there are more behavior graphs remaining in the results, then this is the pagination token to use to request the next page of behavior graphs.',
      }),
    ]),
  ),
})

export type ListGraphsResponse = Static<typeof ListGraphsResponseSchema>

export const ListInvitationsResponseSchema = Type.Object({
  Invitations: Type.Optional(
    Type.Intersect([
      MemberDetailListSchema,
      Type.Any({
        description:
          'The list of behavior graphs for which the member account has open or accepted invitations.',
      }),
    ]),
  ),
  NextToken: Type.Optional(
    Type.Intersect([
      PaginationTokenSchema,
      Type.Any({
        description:
          'If there are more behavior graphs remaining in the results, then this is the pagination token to use to request the next page of behavior graphs.',
      }),
    ]),
  ),
})

export type ListInvitationsResponse = Static<typeof ListInvitationsResponseSchema>

export const ListMembersResponseSchema = Type.Object({
  MemberDetails: Type.Optional(
    Type.Intersect([
      MemberDetailListSchema,
      Type.Any({
        description:
          '<p>The list of member accounts in the behavior graph.</p> <p>For invited accounts, the results include member accounts that did not pass verification and member accounts that have not yet accepted the invitation to the behavior graph. The results do not include member accounts that were removed from the behavior graph.</p> <p>For the organization behavior graph, the results do not include organization accounts that the Detective administrator account has not enabled as member accounts.</p>',
      }),
    ]),
  ),
  NextToken: Type.Optional(
    Type.Intersect([
      PaginationTokenSchema,
      Type.Any({
        description:
          'If there are more member accounts remaining in the results, then use this pagination token to request the next page of member accounts.',
      }),
    ]),
  ),
})

export type ListMembersResponse = Static<typeof ListMembersResponseSchema>

export const AdministratorSchema = Type.Object(
  {
    AccountId: Type.Optional(
      Type.Intersect([
        AccountIdSchema,
        Type.Any({
          description:
            'The Amazon Web Services account identifier of the Detective administrator account for the organization.',
        }),
      ]),
    ),
    GraphArn: Type.Optional(
      Type.Intersect([
        GraphArnSchema,
        Type.Any({ description: 'The ARN of the organization behavior graph.' }),
      ]),
    ),
    DelegationTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'The date and time when the Detective administrator account was enabled. The value is an ISO8601 formatted string. For example, <code>2021-08-18T16:35:56.284Z</code>.',
        }),
      ]),
    ),
  },
  { description: 'Information about the Detective administrator account for an organization.' },
)

export type Administrator = Static<typeof AdministratorSchema>

export const AdministratorListSchema = Type.Array(AdministratorSchema)

export type AdministratorList = Static<typeof AdministratorListSchema>

export const ListOrganizationAdminAccountsResponseSchema = Type.Object({
  Administrators: Type.Optional(
    Type.Intersect([
      AdministratorListSchema,
      Type.Any({ description: 'The list of Detective administrator accounts.' }),
    ]),
  ),
  NextToken: Type.Optional(
    Type.Intersect([
      PaginationTokenSchema,
      Type.Any({
        description:
          'If there are more accounts remaining in the results, then this is the pagination token to use to request the next page of accounts.',
      }),
    ]),
  ),
})

export type ListOrganizationAdminAccountsResponse = Static<
  typeof ListOrganizationAdminAccountsResponseSchema
>

export const TagMapSchema = Type.Record(Type.String(), TagValueSchema, {
  minProperties: 1,
  maxProperties: 50,
})

export type TagMap = Static<typeof TagMapSchema>

export const ListTagsForResourceResponseSchema = Type.Object({
  Tags: Type.Optional(
    Type.Intersect([
      TagMapSchema,
      Type.Any({
        description:
          'The tag values that are assigned to the behavior graph. The request returns up to 50 tag values.',
      }),
    ]),
  ),
})

export type ListTagsForResourceResponse = Static<typeof ListTagsForResourceResponseSchema>

export const TagResourceResponseSchema = Type.Object({})

export type TagResourceResponse = Static<typeof TagResourceResponseSchema>

export const UntagResourceResponseSchema = Type.Object({})

export type UntagResourceResponse = Static<typeof UntagResourceResponseSchema>

export const TagKeySchema = Type.String({
  pattern: '^(?!aws:)[a-zA-Z+-=._:/]+$',
  minLength: 1,
  maxLength: 128,
})

export type TagKey = Static<typeof TagKeySchema>

export const DatasourcePackageSchema = Type.Union([
  Type.Literal('DETECTIVE_CORE'),
  Type.Literal('EKS_AUDIT'),
])

export type DatasourcePackage = Static<typeof DatasourcePackageSchema>

export const AcceptInvitationRequestSchema = Type.Object({
  GraphArn: Type.Intersect([
    GraphArnSchema,
    Type.Any({
      description:
        '<p>The ARN of the behavior graph that the member account is accepting the invitation for.</p> <p>The member account status in the behavior graph must be <code>INVITED</code>.</p>',
    }),
  ]),
})

export type AcceptInvitationRequest = Static<typeof AcceptInvitationRequestSchema>

export const AccountIdExtendedListSchema = Type.Array(AccountIdSchema, {
  minItems: 1,
  maxItems: 200,
})

export type AccountIdExtendedList = Static<typeof AccountIdExtendedListSchema>

export const AccountListSchema = Type.Array(AccountSchema, { minItems: 1, maxItems: 50 })

export type AccountList = Static<typeof AccountListSchema>

export const BatchGetGraphMemberDatasourcesRequestSchema = Type.Object({
  GraphArn: Type.Intersect([
    GraphArnSchema,
    Type.Any({ description: 'The ARN of the behavior graph.' }),
  ]),
  AccountIds: Type.Intersect([
    AccountIdExtendedListSchema,
    Type.Any({
      description:
        'The list of Amazon Web Services accounts to get data source package information on.',
    }),
  ]),
})

export type BatchGetGraphMemberDatasourcesRequest = Static<
  typeof BatchGetGraphMemberDatasourcesRequestSchema
>

export const GraphArnListSchema = Type.Array(GraphArnSchema, { minItems: 1, maxItems: 50 })

export type GraphArnList = Static<typeof GraphArnListSchema>

export const BatchGetMembershipDatasourcesRequestSchema = Type.Object({
  GraphArns: Type.Intersect([
    GraphArnListSchema,
    Type.Any({ description: 'The ARN of the behavior graph.' }),
  ]),
})

export type BatchGetMembershipDatasourcesRequest = Static<
  typeof BatchGetMembershipDatasourcesRequestSchema
>

export const CreateGraphRequestSchema = Type.Object({
  Tags: Type.Optional(
    Type.Intersect([
      TagMapSchema,
      Type.Any({
        description:
          'The tags to assign to the new behavior graph. You can add up to 50 tags. For each tag, you provide the tag key and the tag value. Each tag key can contain up to 128 characters. Each tag value can contain up to 256 characters.',
      }),
    ]),
  ),
})

export type CreateGraphRequest = Static<typeof CreateGraphRequestSchema>

export const EmailMessageSchema = Type.String({ minLength: 1, maxLength: 1000 })

export type EmailMessage = Static<typeof EmailMessageSchema>

export const CreateMembersRequestSchema = Type.Object({
  GraphArn: Type.Intersect([
    GraphArnSchema,
    Type.Any({ description: 'The ARN of the behavior graph.' }),
  ]),
  Message: Type.Optional(
    Type.Intersect([
      EmailMessageSchema,
      Type.Any({
        description:
          'Customized message text to include in the invitation email message to the invited member accounts.',
      }),
    ]),
  ),
  DisableEmailNotification: Type.Optional(
    Type.Intersect([
      BooleanSchema,
      Type.Any({
        description:
          '<p>if set to <code>true</code>, then the invited accounts do not receive email notifications. By default, this is set to <code>false</code>, and the invited accounts receive email notifications.</p> <p>Organization accounts in the organization behavior graph do not receive email notifications.</p>',
      }),
    ]),
  ),
  Accounts: Type.Intersect([
    AccountListSchema,
    Type.Any({
      description:
        'The list of Amazon Web Services accounts to invite or to enable. You can invite or enable up to 50 accounts at a time. For each invited account, the account list contains the account identifier and the Amazon Web Services account root user email address. For organization accounts in the organization behavior graph, the email address is not required.',
    }),
  ]),
})

export type CreateMembersRequest = Static<typeof CreateMembersRequestSchema>

export const DatasourcePackageListSchema = Type.Array(DatasourcePackageSchema, {
  minItems: 1,
  maxItems: 25,
})

export type DatasourcePackageList = Static<typeof DatasourcePackageListSchema>

export const DeleteGraphRequestSchema = Type.Object({
  GraphArn: Type.Intersect([
    GraphArnSchema,
    Type.Any({ description: 'The ARN of the behavior graph to disable.' }),
  ]),
})

export type DeleteGraphRequest = Static<typeof DeleteGraphRequestSchema>

export const DeleteMembersRequestSchema = Type.Object({
  GraphArn: Type.Intersect([
    GraphArnSchema,
    Type.Any({ description: 'The ARN of the behavior graph to remove members from.' }),
  ]),
  AccountIds: Type.Intersect([
    AccountIdListSchema,
    Type.Any({
      description:
        'The list of Amazon Web Services account identifiers for the member accounts to remove from the behavior graph. You can remove up to 50 member accounts at a time.',
    }),
  ]),
})

export type DeleteMembersRequest = Static<typeof DeleteMembersRequestSchema>

export const DescribeOrganizationConfigurationRequestSchema = Type.Object({
  GraphArn: Type.Intersect([
    GraphArnSchema,
    Type.Any({ description: 'The ARN of the organization behavior graph.' }),
  ]),
})

export type DescribeOrganizationConfigurationRequest = Static<
  typeof DescribeOrganizationConfigurationRequestSchema
>

export const DisassociateMembershipRequestSchema = Type.Object({
  GraphArn: Type.Intersect([
    GraphArnSchema,
    Type.Any({
      description:
        "<p>The ARN of the behavior graph to remove the member account from.</p> <p>The member account's member status in the behavior graph must be <code>ENABLED</code>.</p>",
    }),
  ]),
})

export type DisassociateMembershipRequest = Static<typeof DisassociateMembershipRequestSchema>

export const EnableOrganizationAdminAccountRequestSchema = Type.Object({
  AccountId: Type.Intersect([
    AccountIdSchema,
    Type.Any({
      description:
        'The Amazon Web Services account identifier of the account to designate as the Detective administrator account for the organization.',
    }),
  ]),
})

export type EnableOrganizationAdminAccountRequest = Static<
  typeof EnableOrganizationAdminAccountRequestSchema
>

export const GetMembersRequestSchema = Type.Object({
  GraphArn: Type.Intersect([
    GraphArnSchema,
    Type.Any({
      description: 'The ARN of the behavior graph for which to request the member details.',
    }),
  ]),
  AccountIds: Type.Intersect([
    AccountIdListSchema,
    Type.Any({
      description:
        '<p>The list of Amazon Web Services account identifiers for the member account for which to return member details. You can request details for up to 50 member accounts at a time.</p> <p>You cannot use <code>GetMembers</code> to retrieve information about member accounts that were removed from the behavior graph.</p>',
    }),
  ]),
})

export type GetMembersRequest = Static<typeof GetMembersRequestSchema>

export const MemberResultsLimitSchema = Type.Integer({ minimum: 1, maximum: 200 })

export type MemberResultsLimit = Static<typeof MemberResultsLimitSchema>

export const ListDatasourcePackagesRequestSchema = Type.Object({
  GraphArn: Type.Intersect([
    GraphArnSchema,
    Type.Any({ description: 'The ARN of the behavior graph.' }),
  ]),
  NextToken: Type.Optional(
    Type.Intersect([
      PaginationTokenSchema,
      Type.Any({
        description:
          'For requests to get the next page of results, the pagination token that was returned with the previous set of results. The initial request does not include a pagination token.',
      }),
    ]),
  ),
  MaxResults: Type.Optional(
    Type.Intersect([
      MemberResultsLimitSchema,
      Type.Any({ description: 'The maximum number of results to return.' }),
    ]),
  ),
})

export type ListDatasourcePackagesRequest = Static<typeof ListDatasourcePackagesRequestSchema>

export const ListGraphsRequestSchema = Type.Object({
  NextToken: Type.Optional(
    Type.Intersect([
      PaginationTokenSchema,
      Type.Any({
        description:
          'For requests to get the next page of results, the pagination token that was returned with the previous set of results. The initial request does not include a pagination token.',
      }),
    ]),
  ),
  MaxResults: Type.Optional(
    Type.Intersect([
      MemberResultsLimitSchema,
      Type.Any({
        description:
          'The maximum number of graphs to return at a time. The total must be less than the overall limit on the number of results to return, which is currently 200.',
      }),
    ]),
  ),
})

export type ListGraphsRequest = Static<typeof ListGraphsRequestSchema>

export const ListInvitationsRequestSchema = Type.Object({
  NextToken: Type.Optional(
    Type.Intersect([
      PaginationTokenSchema,
      Type.Any({
        description:
          'For requests to retrieve the next page of results, the pagination token that was returned with the previous page of results. The initial request does not include a pagination token.',
      }),
    ]),
  ),
  MaxResults: Type.Optional(
    Type.Intersect([
      MemberResultsLimitSchema,
      Type.Any({
        description:
          'The maximum number of behavior graph invitations to return in the response. The total must be less than the overall limit on the number of results to return, which is currently 200.',
      }),
    ]),
  ),
})

export type ListInvitationsRequest = Static<typeof ListInvitationsRequestSchema>

export const ListMembersRequestSchema = Type.Object({
  GraphArn: Type.Intersect([
    GraphArnSchema,
    Type.Any({
      description:
        'The ARN of the behavior graph for which to retrieve the list of member accounts.',
    }),
  ]),
  NextToken: Type.Optional(
    Type.Intersect([
      PaginationTokenSchema,
      Type.Any({
        description:
          'For requests to retrieve the next page of member account results, the pagination token that was returned with the previous page of results. The initial request does not include a pagination token.',
      }),
    ]),
  ),
  MaxResults: Type.Optional(
    Type.Intersect([
      MemberResultsLimitSchema,
      Type.Any({
        description:
          'The maximum number of member accounts to include in the response. The total must be less than the overall limit on the number of results to return, which is currently 200.',
      }),
    ]),
  ),
})

export type ListMembersRequest = Static<typeof ListMembersRequestSchema>

export const ListOrganizationAdminAccountsRequestSchema = Type.Object({
  NextToken: Type.Optional(
    Type.Intersect([
      PaginationTokenSchema,
      Type.Any({
        description:
          'For requests to get the next page of results, the pagination token that was returned with the previous set of results. The initial request does not include a pagination token.',
      }),
    ]),
  ),
  MaxResults: Type.Optional(
    Type.Intersect([
      MemberResultsLimitSchema,
      Type.Any({ description: 'The maximum number of results to return.' }),
    ]),
  ),
})

export type ListOrganizationAdminAccountsRequest = Static<
  typeof ListOrganizationAdminAccountsRequestSchema
>

export const ListTagsForResourceRequestSchema = Type.Object({})

export type ListTagsForResourceRequest = Static<typeof ListTagsForResourceRequestSchema>

export const RejectInvitationRequestSchema = Type.Object({
  GraphArn: Type.Intersect([
    GraphArnSchema,
    Type.Any({
      description:
        "<p>The ARN of the behavior graph to reject the invitation to.</p> <p>The member account's current member status in the behavior graph must be <code>INVITED</code>.</p>",
    }),
  ]),
})

export type RejectInvitationRequest = Static<typeof RejectInvitationRequestSchema>

export const StartMonitoringMemberRequestSchema = Type.Object({
  GraphArn: Type.Intersect([
    GraphArnSchema,
    Type.Any({ description: 'The ARN of the behavior graph.' }),
  ]),
  AccountId: Type.Intersect([
    AccountIdSchema,
    Type.Any({
      description:
        '<p>The account ID of the member account to try to enable.</p> <p>The account must be an invited member account with a status of <code>ACCEPTED_BUT_DISABLED</code>. </p>',
    }),
  ]),
})

export type StartMonitoringMemberRequest = Static<typeof StartMonitoringMemberRequestSchema>

export const TagKeyListSchema = Type.Array(TagKeySchema, { minItems: 1, maxItems: 50 })

export type TagKeyList = Static<typeof TagKeyListSchema>

export const TagResourceRequestSchema = Type.Object({
  Tags: Type.Intersect([
    TagMapSchema,
    Type.Any({
      description:
        'The tags to assign to the behavior graph. You can add up to 50 tags. For each tag, you provide the tag key and the tag value. Each tag key can contain up to 128 characters. Each tag value can contain up to 256 characters.',
    }),
  ]),
})

export type TagResourceRequest = Static<typeof TagResourceRequestSchema>

export const UntagResourceRequestSchema = Type.Object({})

export type UntagResourceRequest = Static<typeof UntagResourceRequestSchema>

export const UpdateDatasourcePackagesRequestSchema = Type.Object({
  GraphArn: Type.Intersect([
    GraphArnSchema,
    Type.Any({ description: 'The ARN of the behavior graph.' }),
  ]),
  DatasourcePackages: Type.Intersect([
    DatasourcePackageListSchema,
    Type.Any({ description: 'The data source package start for the behavior graph.' }),
  ]),
})

export type UpdateDatasourcePackagesRequest = Static<typeof UpdateDatasourcePackagesRequestSchema>

export const UpdateOrganizationConfigurationRequestSchema = Type.Object({
  GraphArn: Type.Intersect([
    GraphArnSchema,
    Type.Any({ description: 'The ARN of the organization behavior graph.' }),
  ]),
  AutoEnable: Type.Optional(
    Type.Intersect([
      BooleanSchema,
      Type.Any({
        description:
          'Indicates whether to automatically enable new organization accounts as member accounts in the organization behavior graph.',
      }),
    ]),
  ),
})

export type UpdateOrganizationConfigurationRequest = Static<
  typeof UpdateOrganizationConfigurationRequestSchema
>

export const XAmzContentSha256ParamsSchema = Type.String()
export const XAmzDateParamsSchema = Type.String()
export const XAmzAlgorithmParamsSchema = Type.String()
export const XAmzCredentialParamsSchema = Type.String()
export const XAmzSecurityTokenParamsSchema = Type.String()
export const XAmzSignatureParamsSchema = Type.String()
export const XAmzSignedHeadersParamsSchema = Type.String()

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
