import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const AccessDeniedExceptionSchema = type('unknown')

export type AccessDeniedException = typeof AccessDeniedExceptionSchema.infer

export const ConflictExceptionSchema = type('unknown')

export type ConflictException = typeof ConflictExceptionSchema.infer

export const InternalServerExceptionSchema = type('unknown')

export type InternalServerException = typeof InternalServerExceptionSchema.infer

export const ResourceNotFoundExceptionSchema = type('unknown')

export type ResourceNotFoundException = typeof ResourceNotFoundExceptionSchema.infer

export const ValidationExceptionSchema = type('unknown')

export type ValidationException = typeof ValidationExceptionSchema.infer

export const AccountIdSchema = type('string')
  .and(/^[0-9]+$/)
  .narrow((data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters'))

export type AccountId = typeof AccountIdSchema.infer

export const GraphArnSchema = type('string').and(
  /^arn:aws[-\w]{0,10}?:detective:[-\w]{2,20}?:\d{12}?:graph:[abcdef\d]{32}?$/,
)

export type GraphArn = typeof GraphArnSchema.infer

export const TimestampSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type Timestamp = typeof TimestampSchema.infer

export const TimestampForCollectionSchema = type({
  'Timestamp?': type(TimestampSchema).and(
    type('unknown').describe(
      'The data and time when data collection began for a source package. The value is an ISO8601 formatted string. For example, <code>2021-08-18T16:35:56.284Z</code>.',
    ),
  ),
}).describe('Details on when data collection began for a source package.')

export type TimestampForCollection = typeof TimestampForCollectionSchema.infer

export const LastIngestStateChangeDatesSchema = type({ '[string]': TimestampForCollectionSchema })

export type LastIngestStateChangeDates = typeof LastIngestStateChangeDatesSchema.infer

export const DatasourcePackageIngestHistorySchema = type({
  '[string]': LastIngestStateChangeDatesSchema,
})

export type DatasourcePackageIngestHistory = typeof DatasourcePackageIngestHistorySchema.infer

export const MembershipDatasourcesSchema = type({
  'AccountId?': type(AccountIdSchema).and(
    type('unknown').describe('The account identifier of the Amazon Web Services account.'),
  ),
  'GraphArn?': type(GraphArnSchema).and(
    type('unknown').describe('The ARN of the organization behavior graph.'),
  ),
  'DatasourcePackageIngestHistory?': type(DatasourcePackageIngestHistorySchema).and(
    type('unknown').describe(
      'Details on when a data source package was added to a behavior graph.',
    ),
  ),
}).describe('Details on data source packages for members of the behavior graph.')

export type MembershipDatasources = typeof MembershipDatasourcesSchema.infer

export const MembershipDatasourcesListSchema = type(MembershipDatasourcesSchema).array()

export type MembershipDatasourcesList = typeof MembershipDatasourcesListSchema.infer

export const UnprocessedReasonSchema = type('string')

export type UnprocessedReason = typeof UnprocessedReasonSchema.infer

export const UnprocessedAccountSchema = type({
  'AccountId?': type(AccountIdSchema).and(
    type('unknown').describe(
      'The Amazon Web Services account identifier of the member account that was not processed.',
    ),
  ),
  'Reason?': type(UnprocessedReasonSchema).and(
    type('unknown').describe('The reason that the member account request could not be processed.'),
  ),
}).describe(
  'A member account that was included in a request but for which the request could not be processed.',
)

export type UnprocessedAccount = typeof UnprocessedAccountSchema.infer

export const UnprocessedAccountListSchema = type(UnprocessedAccountSchema).array()

export type UnprocessedAccountList = typeof UnprocessedAccountListSchema.infer

export const BatchGetGraphMemberDatasourcesResponseSchema = type({
  'MemberDatasources?': type(MembershipDatasourcesListSchema).and(
    type('unknown').describe(
      'Details on the status of data source packages for members of the behavior graph.',
    ),
  ),
  'UnprocessedAccounts?': type(UnprocessedAccountListSchema).and(
    type('unknown').describe(
      'Accounts that data source package information could not be retrieved for.',
    ),
  ),
})

export type BatchGetGraphMemberDatasourcesResponse =
  typeof BatchGetGraphMemberDatasourcesResponseSchema.infer

export const UnprocessedGraphSchema = type({
  'GraphArn?': type(GraphArnSchema).and(
    type('unknown').describe('The ARN of the organization behavior graph.'),
  ),
  'Reason?': type(UnprocessedReasonSchema).and(
    type('unknown').describe(
      'The reason data source package information could not be processed for a behavior graph.',
    ),
  ),
}).describe('Behavior graphs that could not be processed in the request.')

export type UnprocessedGraph = typeof UnprocessedGraphSchema.infer

export const UnprocessedGraphListSchema = type(UnprocessedGraphSchema).array()

export type UnprocessedGraphList = typeof UnprocessedGraphListSchema.infer

export const BatchGetMembershipDatasourcesResponseSchema = type({
  'MembershipDatasources?': type(MembershipDatasourcesListSchema).and(
    type('unknown').describe(
      'Details on the data source package history for an member of the behavior graph.',
    ),
  ),
  'UnprocessedGraphs?': type(UnprocessedGraphListSchema).and(
    type('unknown').describe(
      'Graphs that data source package information could not be retrieved for.',
    ),
  ),
})

export type BatchGetMembershipDatasourcesResponse =
  typeof BatchGetMembershipDatasourcesResponseSchema.infer

export const CreateGraphResponseSchema = type({
  'GraphArn?': type(GraphArnSchema).and(
    type('unknown').describe('The ARN of the new behavior graph.'),
  ),
})

export type CreateGraphResponse = typeof CreateGraphResponseSchema.infer

export const TagValueSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
)

export type TagValue = typeof TagValueSchema.infer

export const ServiceQuotaExceededExceptionSchema = type('unknown')

export type ServiceQuotaExceededException = typeof ServiceQuotaExceededExceptionSchema.infer

export const EmailAddressSchema = type('string')
  .and(/^.+@(?:(?:(?!-)[A-Za-z0-9-]{1,62})?[A-Za-z0-9]{1}\.)+[A-Za-z]{2,6}$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))

export type EmailAddress = typeof EmailAddressSchema.infer

export const MemberStatusSchema = type(
  "'INVITED' | 'VERIFICATION_IN_PROGRESS' | 'VERIFICATION_FAILED' | 'ENABLED' | 'ACCEPTED_BUT_DISABLED'",
)

export type MemberStatus = typeof MemberStatusSchema.infer

export const MemberDisabledReasonSchema = type("'VOLUME_TOO_HIGH' | 'VOLUME_UNKNOWN'")

export type MemberDisabledReason = typeof MemberDisabledReasonSchema.infer

export const ByteValueSchema = type('number.integer')

export type ByteValue = typeof ByteValueSchema.infer

export const PercentageSchema = type('number')

export type Percentage = typeof PercentageSchema.infer

export const InvitationTypeSchema = type("'INVITATION' | 'ORGANIZATION'")

export type InvitationType = typeof InvitationTypeSchema.infer

export const DatasourcePackageUsageInfoSchema = type({
  'VolumeUsageInBytes?': type(ByteValueSchema).and(
    type('unknown').describe(
      'Total volume of data in bytes per day ingested for a given data source package.',
    ),
  ),
  'VolumeUsageUpdateTime?': type(TimestampSchema).and(
    type('unknown').describe(
      'The data and time when the member account data volume was last updated. The value is an ISO8601 formatted string. For example, <code>2021-08-18T16:35:56.284Z</code>.',
    ),
  ),
}).describe('Information on the usage of a data source package in the behavior graph.')

export type DatasourcePackageUsageInfo = typeof DatasourcePackageUsageInfoSchema.infer

export const VolumeUsageByDatasourcePackageSchema = type({
  '[string]': DatasourcePackageUsageInfoSchema,
})

export type VolumeUsageByDatasourcePackage = typeof VolumeUsageByDatasourcePackageSchema.infer

export const DatasourcePackageIngestStateSchema = type("'STARTED' | 'STOPPED' | 'DISABLED'")

export type DatasourcePackageIngestState = typeof DatasourcePackageIngestStateSchema.infer

export const DatasourcePackageIngestStatesSchema = type({
  '[string]': DatasourcePackageIngestStateSchema,
})

export type DatasourcePackageIngestStates = typeof DatasourcePackageIngestStatesSchema.infer

export const MemberDetailSchema = type({
  'AccountId?': type(AccountIdSchema).and(
    type('unknown').describe('The Amazon Web Services account identifier for the member account.'),
  ),
  'EmailAddress?': type(EmailAddressSchema).and(
    type('unknown').describe(
      'The Amazon Web Services account root user email address for the member account.',
    ),
  ),
  'GraphArn?': type(GraphArnSchema).and(type('unknown').describe('The ARN of the behavior graph.')),
  'MasterId?': type(AccountIdSchema).and(
    type('unknown').describe(
      'The Amazon Web Services account identifier of the administrator account for the behavior graph.This property is deprecated. Use AdministratorId instead.',
    ),
  ),
  'AdministratorId?': type(AccountIdSchema).and(
    type('unknown').describe(
      'The Amazon Web Services account identifier of the administrator account for the behavior graph.',
    ),
  ),
  'Status?': type(MemberStatusSchema).and(
    type('unknown').describe(
      "<p>The current membership status of the member account. The status can have one of the following values:</p> <ul> <li> <p> <code>INVITED</code> - For invited accounts only. Indicates that the member was sent an invitation but has not yet responded.</p> </li> <li> <p> <code>VERIFICATION_IN_PROGRESS</code> - For invited accounts only, indicates that Detective is verifying that the account identifier and email address provided for the member account match. If they do match, then Detective sends the invitation. If the email address and account identifier don't match, then the member cannot be added to the behavior graph.</p> <p>For organization accounts in the organization behavior graph, indicates that Detective is verifying that the account belongs to the organization.</p> </li> <li> <p> <code>VERIFICATION_FAILED</code> - For invited accounts only. Indicates that the account and email address provided for the member account do not match, and Detective did not send an invitation to the account.</p> </li> <li> <p> <code>ENABLED</code> - Indicates that the member account currently contributes data to the behavior graph. For invited accounts, the member account accepted the invitation. For organization accounts in the organization behavior graph, the Detective administrator account enabled the organization account as a member account.</p> </li> <li> <p> <code>ACCEPTED_BUT_DISABLED</code> - The account accepted the invitation, or was enabled by the Detective administrator account, but is prevented from contributing data to the behavior graph. <code>DisabledReason</code> provides the reason why the member account is not enabled.</p> </li> </ul> <p>Invited accounts that declined an invitation or that were removed from the behavior graph are not included. In the organization behavior graph, organization accounts that the Detective administrator account did not enable are not included.</p>",
    ),
  ),
  'DisabledReason?': type(MemberDisabledReasonSchema).and(
    type('unknown').describe(
      '<p>For member accounts with a status of <code>ACCEPTED_BUT_DISABLED</code>, the reason that the member account is not enabled.</p> <p>The reason can have one of the following values:</p> <ul> <li> <p> <code>VOLUME_TOO_HIGH</code> - Indicates that adding the member account would cause the data volume for the behavior graph to be too high.</p> </li> <li> <p> <code>VOLUME_UNKNOWN</code> - Indicates that Detective is unable to verify the data volume for the member account. This is usually because the member account is not enrolled in Amazon GuardDuty. </p> </li> </ul>',
    ),
  ),
  'InvitedTime?': type(TimestampSchema).and(
    type('unknown').describe(
      'For invited accounts, the date and time that Detective sent the invitation to the account. The value is an ISO8601 formatted string. For example, <code>2021-08-18T16:35:56.284Z</code>.',
    ),
  ),
  'UpdatedTime?': type(TimestampSchema).and(
    type('unknown').describe(
      'The date and time that the member account was last updated. The value is an ISO8601 formatted string. For example, <code>2021-08-18T16:35:56.284Z</code>.',
    ),
  ),
  'VolumeUsageInBytes?': type(ByteValueSchema).and(
    type('unknown').describe(
      'The data volume in bytes per day for the member account.This property is deprecated. Use VolumeUsageByDatasourcePackage instead.',
    ),
  ),
  'VolumeUsageUpdatedTime?': type(TimestampSchema).and(
    type('unknown').describe(
      'The data and time when the member account data volume was last updated. The value is an ISO8601 formatted string. For example, <code>2021-08-18T16:35:56.284Z</code>.This property is deprecated. Use VolumeUsageByDatasourcePackage instead.',
    ),
  ),
  'PercentOfGraphUtilization?': type(PercentageSchema).and(
    type('unknown').describe(
      '<p>The member account data volume as a percentage of the maximum allowed data volume. 0 indicates 0 percent, and 100 indicates 100 percent.</p> <p>Note that this is not the percentage of the behavior graph data volume.</p> <p>For example, the data volume for the behavior graph is 80 GB per day. The maximum data volume is 160 GB per day. If the data volume for the member account is 40 GB per day, then <code>PercentOfGraphUtilization</code> is 25. It represents 25% of the maximum allowed data volume. </p>This property is deprecated. Use VolumeUsageByDatasourcePackage instead.',
    ),
  ),
  'PercentOfGraphUtilizationUpdatedTime?': type(TimestampSchema).and(
    type('unknown').describe(
      'The date and time when the graph utilization percentage was last updated. The value is an ISO8601 formatted string. For example, <code>2021-08-18T16:35:56.284Z</code>.This property is deprecated. Use VolumeUsageByDatasourcePackage instead.',
    ),
  ),
  'InvitationType?': type(InvitationTypeSchema).and(
    type('unknown').describe(
      '<p>The type of behavior graph membership.</p> <p>For an organization account in the organization behavior graph, the type is <code>ORGANIZATION</code>.</p> <p>For an account that was invited to a behavior graph, the type is <code>INVITATION</code>. </p>',
    ),
  ),
  'VolumeUsageByDatasourcePackage?': type(VolumeUsageByDatasourcePackageSchema).and(
    type('unknown').describe(
      'Details on the volume of usage for each data source package in a behavior graph.',
    ),
  ),
  'DatasourcePackageIngestStates?': type(DatasourcePackageIngestStatesSchema).and(
    type('unknown').describe('The state of a data source package for the behavior graph.'),
  ),
}).describe('Details about a member account in a behavior graph.')

export type MemberDetail = typeof MemberDetailSchema.infer

export const MemberDetailListSchema = type(MemberDetailSchema).array()

export type MemberDetailList = typeof MemberDetailListSchema.infer

export const CreateMembersResponseSchema = type({
  'Members?': type(MemberDetailListSchema).and(
    type('unknown').describe(
      'The set of member account invitation or enablement requests that Detective was able to process. This includes accounts that are being verified, that failed verification, and that passed verification and are being sent an invitation or are being enabled.',
    ),
  ),
  'UnprocessedAccounts?': type(UnprocessedAccountListSchema).and(
    type('unknown').describe(
      'The list of accounts for which Detective was unable to process the invitation or enablement request. For each account, the list provides the reason why the request could not be processed. The list includes accounts that are already member accounts in the behavior graph.',
    ),
  ),
})

export type CreateMembersResponse = typeof CreateMembersResponseSchema.infer

export const AccountSchema = type({
  AccountId: type(AccountIdSchema).and(
    type('unknown').describe('The account identifier of the Amazon Web Services account.'),
  ),
  EmailAddress: type(EmailAddressSchema).and(
    type('unknown').describe(
      'The Amazon Web Services account root user email address for the Amazon Web Services account.',
    ),
  ),
}).describe(
  'An Amazon Web Services account that is the administrator account of or a member of a behavior graph.',
)

export type Account = typeof AccountSchema.infer

export const AccountIdListSchema = type(type(AccountIdSchema).array()).and(
  type('1 <= unknown[] <= 50'),
)

export type AccountIdList = typeof AccountIdListSchema.infer

export const DeleteMembersResponseSchema = type({
  'AccountIds?': type(AccountIdListSchema).and(
    type('unknown').describe(
      'The list of Amazon Web Services account identifiers for the member accounts that Detective successfully removed from the behavior graph.',
    ),
  ),
  'UnprocessedAccounts?': type(UnprocessedAccountListSchema).and(
    type('unknown').describe(
      'The list of member accounts that Detective was not able to remove from the behavior graph. For each member account, provides the reason that the deletion could not be processed.',
    ),
  ),
})

export type DeleteMembersResponse = typeof DeleteMembersResponseSchema.infer

export const BooleanSchema = type('boolean')

export type Boolean = typeof BooleanSchema.infer

export const DescribeOrganizationConfigurationResponseSchema = type({
  'AutoEnable?': type(BooleanSchema).and(
    type('unknown').describe(
      'Indicates whether to automatically enable new organization accounts as member accounts in the organization behavior graph.',
    ),
  ),
})

export type DescribeOrganizationConfigurationResponse =
  typeof DescribeOrganizationConfigurationResponseSchema.infer

export const TooManyRequestsExceptionSchema = type('unknown')

export type TooManyRequestsException = typeof TooManyRequestsExceptionSchema.infer

export const GetMembersResponseSchema = type({
  'MemberDetails?': type(MemberDetailListSchema).and(
    type('unknown').describe(
      'The member account details that Detective is returning in response to the request.',
    ),
  ),
  'UnprocessedAccounts?': type(UnprocessedAccountListSchema).and(
    type('unknown').describe(
      '<p>The requested member accounts for which Detective was unable to return member details.</p> <p>For each account, provides the reason why the request could not be processed.</p>',
    ),
  ),
})

export type GetMembersResponse = typeof GetMembersResponseSchema.infer

export const DatasourcePackageIngestDetailSchema = type({
  'DatasourcePackageIngestState?': type(DatasourcePackageIngestStateSchema).and(
    type('unknown').describe(
      'Details on which data source packages are ingested for a member account.',
    ),
  ),
  'LastIngestStateChange?': type(LastIngestStateChangeDatesSchema).and(
    type('unknown').describe('The date a data source package was enabled for this account'),
  ),
}).describe('Details about the data source packages ingested by your behavior graph.')

export type DatasourcePackageIngestDetail = typeof DatasourcePackageIngestDetailSchema.infer

export const DatasourcePackageIngestDetailsSchema = type({
  '[string]': DatasourcePackageIngestDetailSchema,
})

export type DatasourcePackageIngestDetails = typeof DatasourcePackageIngestDetailsSchema.infer

export const PaginationTokenSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type PaginationToken = typeof PaginationTokenSchema.infer

export const ListDatasourcePackagesResponseSchema = type({
  'DatasourcePackages?': type(DatasourcePackageIngestDetailsSchema).and(
    type('unknown').describe('Details on the data source packages active in the behavior graph.'),
  ),
  'NextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      'For requests to get the next page of results, the pagination token that was returned with the previous set of results. The initial request does not include a pagination token.',
    ),
  ),
})

export type ListDatasourcePackagesResponse = typeof ListDatasourcePackagesResponseSchema.infer

export const GraphSchema = type({
  'Arn?': type(GraphArnSchema).and(type('unknown').describe('The ARN of the behavior graph.')),
  'CreatedTime?': type(TimestampSchema).and(
    type('unknown').describe(
      'The date and time that the behavior graph was created. The value is an ISO8601 formatted string. For example, <code>2021-08-18T16:35:56.284Z</code>.',
    ),
  ),
}).describe('A behavior graph in Detective.')

export type Graph = typeof GraphSchema.infer

export const GraphListSchema = type(GraphSchema).array()

export type GraphList = typeof GraphListSchema.infer

export const ListGraphsResponseSchema = type({
  'GraphList?': type(GraphListSchema).and(
    type('unknown').describe(
      'A list of behavior graphs that the account is an administrator account for.',
    ),
  ),
  'NextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      'If there are more behavior graphs remaining in the results, then this is the pagination token to use to request the next page of behavior graphs.',
    ),
  ),
})

export type ListGraphsResponse = typeof ListGraphsResponseSchema.infer

export const ListInvitationsResponseSchema = type({
  'Invitations?': type(MemberDetailListSchema).and(
    type('unknown').describe(
      'The list of behavior graphs for which the member account has open or accepted invitations.',
    ),
  ),
  'NextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      'If there are more behavior graphs remaining in the results, then this is the pagination token to use to request the next page of behavior graphs.',
    ),
  ),
})

export type ListInvitationsResponse = typeof ListInvitationsResponseSchema.infer

export const ListMembersResponseSchema = type({
  'MemberDetails?': type(MemberDetailListSchema).and(
    type('unknown').describe(
      '<p>The list of member accounts in the behavior graph.</p> <p>For invited accounts, the results include member accounts that did not pass verification and member accounts that have not yet accepted the invitation to the behavior graph. The results do not include member accounts that were removed from the behavior graph.</p> <p>For the organization behavior graph, the results do not include organization accounts that the Detective administrator account has not enabled as member accounts.</p>',
    ),
  ),
  'NextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      'If there are more member accounts remaining in the results, then use this pagination token to request the next page of member accounts.',
    ),
  ),
})

export type ListMembersResponse = typeof ListMembersResponseSchema.infer

export const AdministratorSchema = type({
  'AccountId?': type(AccountIdSchema).and(
    type('unknown').describe(
      'The Amazon Web Services account identifier of the Detective administrator account for the organization.',
    ),
  ),
  'GraphArn?': type(GraphArnSchema).and(
    type('unknown').describe('The ARN of the organization behavior graph.'),
  ),
  'DelegationTime?': type(TimestampSchema).and(
    type('unknown').describe(
      'The date and time when the Detective administrator account was enabled. The value is an ISO8601 formatted string. For example, <code>2021-08-18T16:35:56.284Z</code>.',
    ),
  ),
}).describe('Information about the Detective administrator account for an organization.')

export type Administrator = typeof AdministratorSchema.infer

export const AdministratorListSchema = type(AdministratorSchema).array()

export type AdministratorList = typeof AdministratorListSchema.infer

export const ListOrganizationAdminAccountsResponseSchema = type({
  'Administrators?': type(AdministratorListSchema).and(
    type('unknown').describe('The list of Detective administrator accounts.'),
  ),
  'NextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      'If there are more accounts remaining in the results, then this is the pagination token to use to request the next page of accounts.',
    ),
  ),
})

export type ListOrganizationAdminAccountsResponse =
  typeof ListOrganizationAdminAccountsResponseSchema.infer

export const TagMapSchema = type({ '[string]': TagValueSchema })

export type TagMap = typeof TagMapSchema.infer

export const ListTagsForResourceResponseSchema = type({
  'Tags?': type(TagMapSchema).and(
    type('unknown').describe(
      'The tag values that are assigned to the behavior graph. The request returns up to 50 tag values.',
    ),
  ),
})

export type ListTagsForResourceResponse = typeof ListTagsForResourceResponseSchema.infer

export const TagResourceResponseSchema = type({})

export type TagResourceResponse = typeof TagResourceResponseSchema.infer

export const UntagResourceResponseSchema = type({})

export type UntagResourceResponse = typeof UntagResourceResponseSchema.infer

export const TagKeySchema = type('string')
  .and(/^(?!aws:)[a-zA-Z+-=._:\/]+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type TagKey = typeof TagKeySchema.infer

export const DatasourcePackageSchema = type("'DETECTIVE_CORE' | 'EKS_AUDIT'")

export type DatasourcePackage = typeof DatasourcePackageSchema.infer

export const AcceptInvitationRequestSchema = type({
  GraphArn: type(GraphArnSchema).and(
    type('unknown').describe(
      '<p>The ARN of the behavior graph that the member account is accepting the invitation for.</p> <p>The member account status in the behavior graph must be <code>INVITED</code>.</p>',
    ),
  ),
})

export type AcceptInvitationRequest = typeof AcceptInvitationRequestSchema.infer

export const AccountIdExtendedListSchema = type(type(AccountIdSchema).array()).and(
  type('1 <= unknown[] <= 200'),
)

export type AccountIdExtendedList = typeof AccountIdExtendedListSchema.infer

export const AccountListSchema = type(type(AccountSchema).array()).and(type('1 <= unknown[] <= 50'))

export type AccountList = typeof AccountListSchema.infer

export const BatchGetGraphMemberDatasourcesRequestSchema = type({
  GraphArn: type(GraphArnSchema).and(type('unknown').describe('The ARN of the behavior graph.')),
  AccountIds: type(AccountIdExtendedListSchema).and(
    type('unknown').describe(
      'The list of Amazon Web Services accounts to get data source package information on.',
    ),
  ),
})

export type BatchGetGraphMemberDatasourcesRequest =
  typeof BatchGetGraphMemberDatasourcesRequestSchema.infer

export const GraphArnListSchema = type(type(GraphArnSchema).array()).and(
  type('1 <= unknown[] <= 50'),
)

export type GraphArnList = typeof GraphArnListSchema.infer

export const BatchGetMembershipDatasourcesRequestSchema = type({
  GraphArns: type(GraphArnListSchema).and(
    type('unknown').describe('The ARN of the behavior graph.'),
  ),
})

export type BatchGetMembershipDatasourcesRequest =
  typeof BatchGetMembershipDatasourcesRequestSchema.infer

export const CreateGraphRequestSchema = type({
  'Tags?': type(TagMapSchema).and(
    type('unknown').describe(
      'The tags to assign to the new behavior graph. You can add up to 50 tags. For each tag, you provide the tag key and the tag value. Each tag key can contain up to 128 characters. Each tag value can contain up to 256 characters.',
    ),
  ),
})

export type CreateGraphRequest = typeof CreateGraphRequestSchema.infer

export const EmailMessageSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))

export type EmailMessage = typeof EmailMessageSchema.infer

export const CreateMembersRequestSchema = type({
  GraphArn: type(GraphArnSchema).and(type('unknown').describe('The ARN of the behavior graph.')),
  'Message?': type(EmailMessageSchema).and(
    type('unknown').describe(
      'Customized message text to include in the invitation email message to the invited member accounts.',
    ),
  ),
  'DisableEmailNotification?': type(BooleanSchema).and(
    type('unknown').describe(
      '<p>if set to <code>true</code>, then the invited accounts do not receive email notifications. By default, this is set to <code>false</code>, and the invited accounts receive email notifications.</p> <p>Organization accounts in the organization behavior graph do not receive email notifications.</p>',
    ),
  ),
  Accounts: type(AccountListSchema).and(
    type('unknown').describe(
      'The list of Amazon Web Services accounts to invite or to enable. You can invite or enable up to 50 accounts at a time. For each invited account, the account list contains the account identifier and the Amazon Web Services account root user email address. For organization accounts in the organization behavior graph, the email address is not required.',
    ),
  ),
})

export type CreateMembersRequest = typeof CreateMembersRequestSchema.infer

export const DatasourcePackageListSchema = type(type(DatasourcePackageSchema).array()).and(
  type('1 <= unknown[] <= 25'),
)

export type DatasourcePackageList = typeof DatasourcePackageListSchema.infer

export const DeleteGraphRequestSchema = type({
  GraphArn: type(GraphArnSchema).and(
    type('unknown').describe('The ARN of the behavior graph to disable.'),
  ),
})

export type DeleteGraphRequest = typeof DeleteGraphRequestSchema.infer

export const DeleteMembersRequestSchema = type({
  GraphArn: type(GraphArnSchema).and(
    type('unknown').describe('The ARN of the behavior graph to remove members from.'),
  ),
  AccountIds: type(AccountIdListSchema).and(
    type('unknown').describe(
      'The list of Amazon Web Services account identifiers for the member accounts to remove from the behavior graph. You can remove up to 50 member accounts at a time.',
    ),
  ),
})

export type DeleteMembersRequest = typeof DeleteMembersRequestSchema.infer

export const DescribeOrganizationConfigurationRequestSchema = type({
  GraphArn: type(GraphArnSchema).and(
    type('unknown').describe('The ARN of the organization behavior graph.'),
  ),
})

export type DescribeOrganizationConfigurationRequest =
  typeof DescribeOrganizationConfigurationRequestSchema.infer

export const DisassociateMembershipRequestSchema = type({
  GraphArn: type(GraphArnSchema).and(
    type('unknown').describe(
      "<p>The ARN of the behavior graph to remove the member account from.</p> <p>The member account's member status in the behavior graph must be <code>ENABLED</code>.</p>",
    ),
  ),
})

export type DisassociateMembershipRequest = typeof DisassociateMembershipRequestSchema.infer

export const EnableOrganizationAdminAccountRequestSchema = type({
  AccountId: type(AccountIdSchema).and(
    type('unknown').describe(
      'The Amazon Web Services account identifier of the account to designate as the Detective administrator account for the organization.',
    ),
  ),
})

export type EnableOrganizationAdminAccountRequest =
  typeof EnableOrganizationAdminAccountRequestSchema.infer

export const GetMembersRequestSchema = type({
  GraphArn: type(GraphArnSchema).and(
    type('unknown').describe(
      'The ARN of the behavior graph for which to request the member details.',
    ),
  ),
  AccountIds: type(AccountIdListSchema).and(
    type('unknown').describe(
      '<p>The list of Amazon Web Services account identifiers for the member account for which to return member details. You can request details for up to 50 member accounts at a time.</p> <p>You cannot use <code>GetMembers</code> to retrieve information about member accounts that were removed from the behavior graph.</p>',
    ),
  ),
})

export type GetMembersRequest = typeof GetMembersRequestSchema.infer

export const MemberResultsLimitSchema = type('number.integer >= 1 & number.integer <= 200')

export type MemberResultsLimit = typeof MemberResultsLimitSchema.infer

export const ListDatasourcePackagesRequestSchema = type({
  GraphArn: type(GraphArnSchema).and(type('unknown').describe('The ARN of the behavior graph.')),
  'NextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      'For requests to get the next page of results, the pagination token that was returned with the previous set of results. The initial request does not include a pagination token.',
    ),
  ),
  'MaxResults?': type(MemberResultsLimitSchema).and(
    type('unknown').describe('The maximum number of results to return.'),
  ),
})

export type ListDatasourcePackagesRequest = typeof ListDatasourcePackagesRequestSchema.infer

export const ListGraphsRequestSchema = type({
  'NextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      'For requests to get the next page of results, the pagination token that was returned with the previous set of results. The initial request does not include a pagination token.',
    ),
  ),
  'MaxResults?': type(MemberResultsLimitSchema).and(
    type('unknown').describe(
      'The maximum number of graphs to return at a time. The total must be less than the overall limit on the number of results to return, which is currently 200.',
    ),
  ),
})

export type ListGraphsRequest = typeof ListGraphsRequestSchema.infer

export const ListInvitationsRequestSchema = type({
  'NextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      'For requests to retrieve the next page of results, the pagination token that was returned with the previous page of results. The initial request does not include a pagination token.',
    ),
  ),
  'MaxResults?': type(MemberResultsLimitSchema).and(
    type('unknown').describe(
      'The maximum number of behavior graph invitations to return in the response. The total must be less than the overall limit on the number of results to return, which is currently 200.',
    ),
  ),
})

export type ListInvitationsRequest = typeof ListInvitationsRequestSchema.infer

export const ListMembersRequestSchema = type({
  GraphArn: type(GraphArnSchema).and(
    type('unknown').describe(
      'The ARN of the behavior graph for which to retrieve the list of member accounts.',
    ),
  ),
  'NextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      'For requests to retrieve the next page of member account results, the pagination token that was returned with the previous page of results. The initial request does not include a pagination token.',
    ),
  ),
  'MaxResults?': type(MemberResultsLimitSchema).and(
    type('unknown').describe(
      'The maximum number of member accounts to include in the response. The total must be less than the overall limit on the number of results to return, which is currently 200.',
    ),
  ),
})

export type ListMembersRequest = typeof ListMembersRequestSchema.infer

export const ListOrganizationAdminAccountsRequestSchema = type({
  'NextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      'For requests to get the next page of results, the pagination token that was returned with the previous set of results. The initial request does not include a pagination token.',
    ),
  ),
  'MaxResults?': type(MemberResultsLimitSchema).and(
    type('unknown').describe('The maximum number of results to return.'),
  ),
})

export type ListOrganizationAdminAccountsRequest =
  typeof ListOrganizationAdminAccountsRequestSchema.infer

export const ListTagsForResourceRequestSchema = type({})

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequestSchema.infer

export const RejectInvitationRequestSchema = type({
  GraphArn: type(GraphArnSchema).and(
    type('unknown').describe(
      "<p>The ARN of the behavior graph to reject the invitation to.</p> <p>The member account's current member status in the behavior graph must be <code>INVITED</code>.</p>",
    ),
  ),
})

export type RejectInvitationRequest = typeof RejectInvitationRequestSchema.infer

export const StartMonitoringMemberRequestSchema = type({
  GraphArn: type(GraphArnSchema).and(type('unknown').describe('The ARN of the behavior graph.')),
  AccountId: type(AccountIdSchema).and(
    type('unknown').describe(
      '<p>The account ID of the member account to try to enable.</p> <p>The account must be an invited member account with a status of <code>ACCEPTED_BUT_DISABLED</code>. </p>',
    ),
  ),
})

export type StartMonitoringMemberRequest = typeof StartMonitoringMemberRequestSchema.infer

export const TagKeyListSchema = type(type(TagKeySchema).array()).and(type('1 <= unknown[] <= 50'))

export type TagKeyList = typeof TagKeyListSchema.infer

export const TagResourceRequestSchema = type({
  Tags: type(TagMapSchema).and(
    type('unknown').describe(
      'The tags to assign to the behavior graph. You can add up to 50 tags. For each tag, you provide the tag key and the tag value. Each tag key can contain up to 128 characters. Each tag value can contain up to 256 characters.',
    ),
  ),
})

export type TagResourceRequest = typeof TagResourceRequestSchema.infer

export const UntagResourceRequestSchema = type({})

export type UntagResourceRequest = typeof UntagResourceRequestSchema.infer

export const UpdateDatasourcePackagesRequestSchema = type({
  GraphArn: type(GraphArnSchema).and(type('unknown').describe('The ARN of the behavior graph.')),
  DatasourcePackages: type(DatasourcePackageListSchema).and(
    type('unknown').describe('The data source package start for the behavior graph.'),
  ),
})

export type UpdateDatasourcePackagesRequest = typeof UpdateDatasourcePackagesRequestSchema.infer

export const UpdateOrganizationConfigurationRequestSchema = type({
  GraphArn: type(GraphArnSchema).and(
    type('unknown').describe('The ARN of the organization behavior graph.'),
  ),
  'AutoEnable?': type(BooleanSchema).and(
    type('unknown').describe(
      'Indicates whether to automatically enable new organization accounts as member accounts in the organization behavior graph.',
    ),
  ),
})

export type UpdateOrganizationConfigurationRequest =
  typeof UpdateOrganizationConfigurationRequestSchema.infer

export const XAmzContentSha256ParamsSchema = type('string')
export const XAmzDateParamsSchema = type('string')
export const XAmzAlgorithmParamsSchema = type('string')
export const XAmzCredentialParamsSchema = type('string')
export const XAmzSecurityTokenParamsSchema = type('string')
export const XAmzSignatureParamsSchema = type('string')
export const XAmzSignedHeadersParamsSchema = type('string')

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}

export const putInvitationHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      GraphArn: type('string')
        .and(/^arn:aws[-\w]{0,10}?:detective:[-\w]{2,20}?:\d{12}?:graph:[abcdef\d]{32}?$/)
        .describe(
          '<p>The ARN of the behavior graph that the member account is accepting the invitation for.</p> <p>The member account status in the behavior graph must be <code>INVITED</code>.</p>',
        ),
    })['~standard'],
  },
})

export const postInvitationRemovalHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      GraphArn: type('string')
        .and(/^arn:aws[-\w]{0,10}?:detective:[-\w]{2,20}?:\d{12}?:graph:[abcdef\d]{32}?$/)
        .describe(
          "<p>The ARN of the behavior graph to reject the invitation to.</p> <p>The member account's current member status in the behavior graph must be <code>INVITED</code>.</p>",
        ),
    })['~standard'],
  },
})

export const postGraphDatasourcesGetHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      GraphArn: type('string')
        .and(/^arn:aws[-\w]{0,10}?:detective:[-\w]{2,20}?:\d{12}?:graph:[abcdef\d]{32}?$/)
        .describe('The ARN of the behavior graph.'),
      AccountIds: type(type(AccountIdSchema).array())
        .and(type('1 <= unknown[] <= 200'))
        .describe(
          'The list of Amazon Web Services accounts to get data source package information on.',
        ),
    })['~standard'],
  },
  response: { '~standard': BatchGetGraphMemberDatasourcesResponseSchema['~standard'] },
})

export const postGraphHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'Tags?': type({ '[string]': TagValueSchema }).describe(
        'The tags to assign to the new behavior graph. You can add up to 50 tags. For each tag, you provide the tag key and the tag value. Each tag key can contain up to 128 characters. Each tag value can contain up to 256 characters.',
      ),
    })['~standard'],
  },
  response: { '~standard': CreateGraphResponseSchema['~standard'] },
})

export const postGraphMembersHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      GraphArn: type('string')
        .and(/^arn:aws[-\w]{0,10}?:detective:[-\w]{2,20}?:\d{12}?:graph:[abcdef\d]{32}?$/)
        .describe('The ARN of the behavior graph.'),
      'Message?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
        .describe(
          'Customized message text to include in the invitation email message to the invited member accounts.',
        ),
      'DisableEmailNotification?': type('boolean').describe(
        '<p>if set to <code>true</code>, then the invited accounts do not receive email notifications. By default, this is set to <code>false</code>, and the invited accounts receive email notifications.</p> <p>Organization accounts in the organization behavior graph do not receive email notifications.</p>',
      ),
      Accounts: type(type(AccountSchema).array())
        .and(type('1 <= unknown[] <= 50'))
        .describe(
          'The list of Amazon Web Services accounts to invite or to enable. You can invite or enable up to 50 accounts at a time. For each invited account, the account list contains the account identifier and the Amazon Web Services account root user email address. For organization accounts in the organization behavior graph, the email address is not required.',
        ),
    })['~standard'],
  },
  response: { '~standard': CreateMembersResponseSchema['~standard'] },
})

export const postGraphRemovalHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      GraphArn: type('string')
        .and(/^arn:aws[-\w]{0,10}?:detective:[-\w]{2,20}?:\d{12}?:graph:[abcdef\d]{32}?$/)
        .describe('The ARN of the behavior graph to disable.'),
    })['~standard'],
  },
})

export const postGraphMembersRemovalHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      GraphArn: type('string')
        .and(/^arn:aws[-\w]{0,10}?:detective:[-\w]{2,20}?:\d{12}?:graph:[abcdef\d]{32}?$/)
        .describe('The ARN of the behavior graph to remove members from.'),
      AccountIds: type(type(AccountIdSchema).array())
        .and(type('1 <= unknown[] <= 50'))
        .describe(
          'The list of Amazon Web Services account identifiers for the member accounts to remove from the behavior graph. You can remove up to 50 member accounts at a time.',
        ),
    })['~standard'],
  },
  response: { '~standard': DeleteMembersResponseSchema['~standard'] },
})

export const postGraphMembersGetHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      GraphArn: type('string')
        .and(/^arn:aws[-\w]{0,10}?:detective:[-\w]{2,20}?:\d{12}?:graph:[abcdef\d]{32}?$/)
        .describe('The ARN of the behavior graph for which to request the member details.'),
      AccountIds: type(type(AccountIdSchema).array())
        .and(type('1 <= unknown[] <= 50'))
        .describe(
          '<p>The list of Amazon Web Services account identifiers for the member account for which to return member details. You can request details for up to 50 member accounts at a time.</p> <p>You cannot use <code>GetMembers</code> to retrieve information about member accounts that were removed from the behavior graph.</p>',
        ),
    })['~standard'],
  },
  response: { '~standard': GetMembersResponseSchema['~standard'] },
})

export const postGraphDatasourcesListHandler = defineHandler({
  query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      GraphArn: type('string')
        .and(/^arn:aws[-\w]{0,10}?:detective:[-\w]{2,20}?:\d{12}?:graph:[abcdef\d]{32}?$/)
        .describe('The ARN of the behavior graph.'),
      'NextToken?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
        .describe(
          'For requests to get the next page of results, the pagination token that was returned with the previous set of results. The initial request does not include a pagination token.',
        ),
      'MaxResults?': type('number.integer >= 1 & number.integer <= 200').describe(
        'The maximum number of results to return.',
      ),
    })['~standard'],
  },
  response: { '~standard': ListDatasourcePackagesResponseSchema['~standard'] },
})

export const postGraphMembersListHandler = defineHandler({
  query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      GraphArn: type('string')
        .and(/^arn:aws[-\w]{0,10}?:detective:[-\w]{2,20}?:\d{12}?:graph:[abcdef\d]{32}?$/)
        .describe(
          'The ARN of the behavior graph for which to retrieve the list of member accounts.',
        ),
      'NextToken?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
        .describe(
          'For requests to retrieve the next page of member account results, the pagination token that was returned with the previous page of results. The initial request does not include a pagination token.',
        ),
      'MaxResults?': type('number.integer >= 1 & number.integer <= 200').describe(
        'The maximum number of member accounts to include in the response. The total must be less than the overall limit on the number of results to return, which is currently 200.',
      ),
    })['~standard'],
  },
  response: { '~standard': ListMembersResponseSchema['~standard'] },
})

export const postGraphMemberMonitoringstateHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      GraphArn: type('string')
        .and(/^arn:aws[-\w]{0,10}?:detective:[-\w]{2,20}?:\d{12}?:graph:[abcdef\d]{32}?$/)
        .describe('The ARN of the behavior graph.'),
      AccountId: type('string')
        .and(/^[0-9]+$/)
        .narrow((data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters'))
        .describe(
          '<p>The account ID of the member account to try to enable.</p> <p>The account must be an invited member account with a status of <code>ACCEPTED_BUT_DISABLED</code>. </p>',
        ),
    })['~standard'],
  },
})

export const postGraphDatasourcesUpdateHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      GraphArn: type('string')
        .and(/^arn:aws[-\w]{0,10}?:detective:[-\w]{2,20}?:\d{12}?:graph:[abcdef\d]{32}?$/)
        .describe('The ARN of the behavior graph.'),
      DatasourcePackages: type(type(DatasourcePackageSchema).array())
        .and(type('1 <= unknown[] <= 25'))
        .describe('The data source package start for the behavior graph.'),
    })['~standard'],
  },
})

export const postMembershipDatasourcesGetHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      GraphArns: type(type(GraphArnSchema).array())
        .and(type('1 <= unknown[] <= 50'))
        .describe('The ARN of the behavior graph.'),
    })['~standard'],
  },
  response: { '~standard': BatchGetMembershipDatasourcesResponseSchema['~standard'] },
})

export const postMembershipRemovalHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      GraphArn: type('string')
        .and(/^arn:aws[-\w]{0,10}?:detective:[-\w]{2,20}?:\d{12}?:graph:[abcdef\d]{32}?$/)
        .describe(
          "<p>The ARN of the behavior graph to remove the member account from.</p> <p>The member account's member status in the behavior graph must be <code>ENABLED</code>.</p>",
        ),
    })['~standard'],
  },
})

export const postOrgsDescribeOrganizationConfigurationHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      GraphArn: type('string')
        .and(/^arn:aws[-\w]{0,10}?:detective:[-\w]{2,20}?:\d{12}?:graph:[abcdef\d]{32}?$/)
        .describe('The ARN of the organization behavior graph.'),
    })['~standard'],
  },
  response: { '~standard': DescribeOrganizationConfigurationResponseSchema['~standard'] },
})

export const postOrgsDisableAdminAccountHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postOrgsEnableAdminAccountHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      AccountId: type('string')
        .and(/^[0-9]+$/)
        .narrow((data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters'))
        .describe(
          'The Amazon Web Services account identifier of the account to designate as the Detective administrator account for the organization.',
        ),
    })['~standard'],
  },
})

export const postOrgsAdminAccountslistHandler = defineHandler({
  query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'NextToken?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
        .describe(
          'For requests to get the next page of results, the pagination token that was returned with the previous set of results. The initial request does not include a pagination token.',
        ),
      'MaxResults?': type('number.integer >= 1 & number.integer <= 200').describe(
        'The maximum number of results to return.',
      ),
    })['~standard'],
  },
  response: { '~standard': ListOrganizationAdminAccountsResponseSchema['~standard'] },
})

export const postOrgsUpdateOrganizationConfigurationHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      GraphArn: type('string')
        .and(/^arn:aws[-\w]{0,10}?:detective:[-\w]{2,20}?:\d{12}?:graph:[abcdef\d]{32}?$/)
        .describe('The ARN of the organization behavior graph.'),
      'AutoEnable?': type('boolean').describe(
        'Indicates whether to automatically enable new organization accounts as member accounts in the organization behavior graph.',
      ),
    })['~standard'],
  },
})

export const postGraphsListHandler = defineHandler({
  query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'NextToken?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
        .describe(
          'For requests to get the next page of results, the pagination token that was returned with the previous set of results. The initial request does not include a pagination token.',
        ),
      'MaxResults?': type('number.integer >= 1 & number.integer <= 200').describe(
        'The maximum number of graphs to return at a time. The total must be less than the overall limit on the number of results to return, which is currently 200.',
      ),
    })['~standard'],
  },
  response: { '~standard': ListGraphsResponseSchema['~standard'] },
})

export const postInvitationsListHandler = defineHandler({
  query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'NextToken?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
        .describe(
          'For requests to retrieve the next page of results, the pagination token that was returned with the previous page of results. The initial request does not include a pagination token.',
        ),
      'MaxResults?': type('number.integer >= 1 & number.integer <= 200').describe(
        'The maximum number of behavior graph invitations to return in the response. The total must be less than the overall limit on the number of results to return, which is currently 200.',
      ),
    })['~standard'],
  },
  response: { '~standard': ListInvitationsResponseSchema['~standard'] },
})

export const getTagsResourceArnHandler = defineHandler({
  param: {
    '~standard': type({
      ResourceArn: type('string').and(
        /^arn:aws[-\w]{0,10}?:detective:[-\w]{2,20}?:\d{12}?:graph:[abcdef\d]{32}?$/,
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListTagsForResourceResponseSchema['~standard'] },
})

export const postTagsResourceArnHandler = defineHandler({
  param: {
    '~standard': type({
      ResourceArn: type('string').and(
        /^arn:aws[-\w]{0,10}?:detective:[-\w]{2,20}?:\d{12}?:graph:[abcdef\d]{32}?$/,
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      Tags: type({ '[string]': TagValueSchema }).describe(
        'The tags to assign to the behavior graph. You can add up to 50 tags. For each tag, you provide the tag key and the tag value. Each tag key can contain up to 128 characters. Each tag value can contain up to 256 characters.',
      ),
    })['~standard'],
  },
  response: { '~standard': TagResourceResponseSchema['~standard'] },
})

export const deleteTagsResourceArnTagKeysHandler = defineHandler({
  param: {
    '~standard': type({
      ResourceArn: type('string').and(
        /^arn:aws[-\w]{0,10}?:detective:[-\w]{2,20}?:\d{12}?:graph:[abcdef\d]{32}?$/,
      ),
    })['~standard'],
  },
  query: {
    '~standard': type({
      tagKeys: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(TagKeySchema).array()).and(type('1 <= unknown[] <= 50')),
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': UntagResourceResponseSchema['~standard'] },
})
