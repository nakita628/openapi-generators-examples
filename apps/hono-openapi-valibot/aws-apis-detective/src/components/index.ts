import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const AccessDeniedExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'AccessDeniedException' }),
)

export type AccessDeniedException = v.InferOutput<typeof AccessDeniedExceptionSchema>

export const ConflictExceptionSchema = v.pipe(v.any(), v.metadata({ ref: 'ConflictException' }))

export type ConflictException = v.InferOutput<typeof ConflictExceptionSchema>

export const InternalServerExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InternalServerException' }),
)

export type InternalServerException = v.InferOutput<typeof InternalServerExceptionSchema>

export const ResourceNotFoundExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ResourceNotFoundException' }),
)

export type ResourceNotFoundException = v.InferOutput<typeof ResourceNotFoundExceptionSchema>

export const ValidationExceptionSchema = v.pipe(v.any(), v.metadata({ ref: 'ValidationException' }))

export type ValidationException = v.InferOutput<typeof ValidationExceptionSchema>

export const AccountIdSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[0-9]+$/), v.codePoints(12)),
  v.metadata({ ref: 'AccountId' }),
)

export type AccountId = v.InferOutput<typeof AccountIdSchema>

export const GraphArnSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/^arn:aws[-\w]{0,10}?:detective:[-\w]{2,20}?:\d{12}?:graph:[abcdef\d]{32}?$/),
  ),
  v.metadata({ ref: 'GraphArn' }),
)

export type GraphArn = v.InferOutput<typeof GraphArnSchema>

export const TimestampSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  v.metadata({ ref: 'Timestamp' }),
)

export type Timestamp = v.InferOutput<typeof TimestampSchema>

export const TimestampForCollectionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Timestamp: v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description(
              'The data and time when data collection began for a source package. The value is an ISO8601 formatted string. For example, <code>2021-08-18T16:35:56.284Z</code>.',
            ),
          ),
        ]),
      }),
    ),
    v.description('Details on when data collection began for a source package.'),
  ),
  v.metadata({ ref: 'TimestampForCollection' }),
)

export type TimestampForCollection = v.InferOutput<typeof TimestampForCollectionSchema>

export const LastIngestStateChangeDatesSchema = v.pipe(
  v.record(v.string(), TimestampForCollectionSchema),
  v.metadata({ ref: 'LastIngestStateChangeDates' }),
)

export type LastIngestStateChangeDates = v.InferOutput<typeof LastIngestStateChangeDatesSchema>

export const DatasourcePackageIngestHistorySchema = v.pipe(
  v.record(v.string(), LastIngestStateChangeDatesSchema),
  v.metadata({ ref: 'DatasourcePackageIngestHistory' }),
)

export type DatasourcePackageIngestHistory = v.InferOutput<
  typeof DatasourcePackageIngestHistorySchema
>

export const MembershipDatasourcesSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        AccountId: v.intersect([
          AccountIdSchema,
          v.pipe(
            v.any(),
            v.description('The account identifier of the Amazon Web Services account.'),
          ),
        ]),
        GraphArn: v.intersect([
          GraphArnSchema,
          v.pipe(v.any(), v.description('The ARN of the organization behavior graph.')),
        ]),
        DatasourcePackageIngestHistory: v.intersect([
          DatasourcePackageIngestHistorySchema,
          v.pipe(
            v.any(),
            v.description('Details on when a data source package was added to a behavior graph.'),
          ),
        ]),
      }),
    ),
    v.description('Details on data source packages for members of the behavior graph.'),
  ),
  v.metadata({ ref: 'MembershipDatasources' }),
)

export type MembershipDatasources = v.InferOutput<typeof MembershipDatasourcesSchema>

export const MembershipDatasourcesListSchema = v.pipe(
  v.array(MembershipDatasourcesSchema),
  v.metadata({ ref: 'MembershipDatasourcesList' }),
)

export type MembershipDatasourcesList = v.InferOutput<typeof MembershipDatasourcesListSchema>

export const UnprocessedReasonSchema = v.pipe(v.string(), v.metadata({ ref: 'UnprocessedReason' }))

export type UnprocessedReason = v.InferOutput<typeof UnprocessedReasonSchema>

export const UnprocessedAccountSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        AccountId: v.intersect([
          AccountIdSchema,
          v.pipe(
            v.any(),
            v.description(
              'The Amazon Web Services account identifier of the member account that was not processed.',
            ),
          ),
        ]),
        Reason: v.intersect([
          UnprocessedReasonSchema,
          v.pipe(
            v.any(),
            v.description('The reason that the member account request could not be processed.'),
          ),
        ]),
      }),
    ),
    v.description(
      'A member account that was included in a request but for which the request could not be processed.',
    ),
  ),
  v.metadata({ ref: 'UnprocessedAccount' }),
)

export type UnprocessedAccount = v.InferOutput<typeof UnprocessedAccountSchema>

export const UnprocessedAccountListSchema = v.pipe(
  v.array(UnprocessedAccountSchema),
  v.metadata({ ref: 'UnprocessedAccountList' }),
)

export type UnprocessedAccountList = v.InferOutput<typeof UnprocessedAccountListSchema>

export const BatchGetGraphMemberDatasourcesResponseSchema = v.pipe(
  v.partial(
    v.object({
      MemberDatasources: v.intersect([
        MembershipDatasourcesListSchema,
        v.pipe(
          v.any(),
          v.description(
            'Details on the status of data source packages for members of the behavior graph.',
          ),
        ),
      ]),
      UnprocessedAccounts: v.intersect([
        UnprocessedAccountListSchema,
        v.pipe(
          v.any(),
          v.description(
            'Accounts that data source package information could not be retrieved for.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'BatchGetGraphMemberDatasourcesResponse' }),
)

export type BatchGetGraphMemberDatasourcesResponse = v.InferOutput<
  typeof BatchGetGraphMemberDatasourcesResponseSchema
>

export const UnprocessedGraphSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        GraphArn: v.intersect([
          GraphArnSchema,
          v.pipe(v.any(), v.description('The ARN of the organization behavior graph.')),
        ]),
        Reason: v.intersect([
          UnprocessedReasonSchema,
          v.pipe(
            v.any(),
            v.description(
              'The reason data source package information could not be processed for a behavior graph.',
            ),
          ),
        ]),
      }),
    ),
    v.description('Behavior graphs that could not be processed in the request.'),
  ),
  v.metadata({ ref: 'UnprocessedGraph' }),
)

export type UnprocessedGraph = v.InferOutput<typeof UnprocessedGraphSchema>

export const UnprocessedGraphListSchema = v.pipe(
  v.array(UnprocessedGraphSchema),
  v.metadata({ ref: 'UnprocessedGraphList' }),
)

export type UnprocessedGraphList = v.InferOutput<typeof UnprocessedGraphListSchema>

export const BatchGetMembershipDatasourcesResponseSchema = v.pipe(
  v.partial(
    v.object({
      MembershipDatasources: v.intersect([
        MembershipDatasourcesListSchema,
        v.pipe(
          v.any(),
          v.description(
            'Details on the data source package history for an member of the behavior graph.',
          ),
        ),
      ]),
      UnprocessedGraphs: v.intersect([
        UnprocessedGraphListSchema,
        v.pipe(
          v.any(),
          v.description('Graphs that data source package information could not be retrieved for.'),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'BatchGetMembershipDatasourcesResponse' }),
)

export type BatchGetMembershipDatasourcesResponse = v.InferOutput<
  typeof BatchGetMembershipDatasourcesResponseSchema
>

export const CreateGraphResponseSchema = v.pipe(
  v.partial(
    v.object({
      GraphArn: v.intersect([
        GraphArnSchema,
        v.pipe(v.any(), v.description('The ARN of the new behavior graph.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'CreateGraphResponse' }),
)

export type CreateGraphResponse = v.InferOutput<typeof CreateGraphResponseSchema>

export const TagValueSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(256)),
  v.metadata({ ref: 'TagValue' }),
)

export type TagValue = v.InferOutput<typeof TagValueSchema>

export const ServiceQuotaExceededExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ServiceQuotaExceededException' }),
)

export type ServiceQuotaExceededException = v.InferOutput<
  typeof ServiceQuotaExceededExceptionSchema
>

export const EmailAddressSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/^.+@(?:(?:(?!-)[A-Za-z0-9-]{1,62})?[A-Za-z0-9]{1}\.)+[A-Za-z]{2,6}$/),
    v.minCodePoints(1),
    v.maxCodePoints(64),
  ),
  v.metadata({ ref: 'EmailAddress' }),
)

export type EmailAddress = v.InferOutput<typeof EmailAddressSchema>

export const MemberStatusSchema = v.pipe(
  v.picklist([
    'INVITED',
    'VERIFICATION_IN_PROGRESS',
    'VERIFICATION_FAILED',
    'ENABLED',
    'ACCEPTED_BUT_DISABLED',
  ]),
  v.metadata({ ref: 'MemberStatus' }),
)

export type MemberStatus = v.InferOutput<typeof MemberStatusSchema>

export const MemberDisabledReasonSchema = v.pipe(
  v.picklist(['VOLUME_TOO_HIGH', 'VOLUME_UNKNOWN']),
  v.metadata({ ref: 'MemberDisabledReason' }),
)

export type MemberDisabledReason = v.InferOutput<typeof MemberDisabledReasonSchema>

export const ByteValueSchema = v.pipe(
  v.pipe(v.number(), v.integer()),
  v.metadata({ ref: 'ByteValue' }),
)

export type ByteValue = v.InferOutput<typeof ByteValueSchema>

export const PercentageSchema = v.pipe(v.number(), v.metadata({ ref: 'Percentage' }))

export type Percentage = v.InferOutput<typeof PercentageSchema>

export const InvitationTypeSchema = v.pipe(
  v.picklist(['INVITATION', 'ORGANIZATION']),
  v.metadata({ ref: 'InvitationType' }),
)

export type InvitationType = v.InferOutput<typeof InvitationTypeSchema>

export const DatasourcePackageUsageInfoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        VolumeUsageInBytes: v.intersect([
          ByteValueSchema,
          v.pipe(
            v.any(),
            v.description(
              'Total volume of data in bytes per day ingested for a given data source package.',
            ),
          ),
        ]),
        VolumeUsageUpdateTime: v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description(
              'The data and time when the member account data volume was last updated. The value is an ISO8601 formatted string. For example, <code>2021-08-18T16:35:56.284Z</code>.',
            ),
          ),
        ]),
      }),
    ),
    v.description('Information on the usage of a data source package in the behavior graph.'),
  ),
  v.metadata({ ref: 'DatasourcePackageUsageInfo' }),
)

export type DatasourcePackageUsageInfo = v.InferOutput<typeof DatasourcePackageUsageInfoSchema>

export const VolumeUsageByDatasourcePackageSchema = v.pipe(
  v.record(v.string(), DatasourcePackageUsageInfoSchema),
  v.metadata({ ref: 'VolumeUsageByDatasourcePackage' }),
)

export type VolumeUsageByDatasourcePackage = v.InferOutput<
  typeof VolumeUsageByDatasourcePackageSchema
>

export const DatasourcePackageIngestStateSchema = v.pipe(
  v.picklist(['STARTED', 'STOPPED', 'DISABLED']),
  v.metadata({ ref: 'DatasourcePackageIngestState' }),
)

export type DatasourcePackageIngestState = v.InferOutput<typeof DatasourcePackageIngestStateSchema>

export const DatasourcePackageIngestStatesSchema = v.pipe(
  v.record(v.string(), DatasourcePackageIngestStateSchema),
  v.metadata({ ref: 'DatasourcePackageIngestStates' }),
)

export type DatasourcePackageIngestStates = v.InferOutput<
  typeof DatasourcePackageIngestStatesSchema
>

export const MemberDetailSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        AccountId: v.intersect([
          AccountIdSchema,
          v.pipe(
            v.any(),
            v.description('The Amazon Web Services account identifier for the member account.'),
          ),
        ]),
        EmailAddress: v.intersect([
          EmailAddressSchema,
          v.pipe(
            v.any(),
            v.description(
              'The Amazon Web Services account root user email address for the member account.',
            ),
          ),
        ]),
        GraphArn: v.intersect([
          GraphArnSchema,
          v.pipe(v.any(), v.description('The ARN of the behavior graph.')),
        ]),
        MasterId: v.intersect([
          AccountIdSchema,
          v.pipe(
            v.any(),
            v.description(
              'The Amazon Web Services account identifier of the administrator account for the behavior graph.This property is deprecated. Use AdministratorId instead.',
            ),
            v.metadata({ deprecated: true }),
          ),
        ]),
        AdministratorId: v.intersect([
          AccountIdSchema,
          v.pipe(
            v.any(),
            v.description(
              'The Amazon Web Services account identifier of the administrator account for the behavior graph.',
            ),
          ),
        ]),
        Status: v.intersect([
          MemberStatusSchema,
          v.pipe(
            v.any(),
            v.description(
              "<p>The current membership status of the member account. The status can have one of the following values:</p> <ul> <li> <p> <code>INVITED</code> - For invited accounts only. Indicates that the member was sent an invitation but has not yet responded.</p> </li> <li> <p> <code>VERIFICATION_IN_PROGRESS</code> - For invited accounts only, indicates that Detective is verifying that the account identifier and email address provided for the member account match. If they do match, then Detective sends the invitation. If the email address and account identifier don't match, then the member cannot be added to the behavior graph.</p> <p>For organization accounts in the organization behavior graph, indicates that Detective is verifying that the account belongs to the organization.</p> </li> <li> <p> <code>VERIFICATION_FAILED</code> - For invited accounts only. Indicates that the account and email address provided for the member account do not match, and Detective did not send an invitation to the account.</p> </li> <li> <p> <code>ENABLED</code> - Indicates that the member account currently contributes data to the behavior graph. For invited accounts, the member account accepted the invitation. For organization accounts in the organization behavior graph, the Detective administrator account enabled the organization account as a member account.</p> </li> <li> <p> <code>ACCEPTED_BUT_DISABLED</code> - The account accepted the invitation, or was enabled by the Detective administrator account, but is prevented from contributing data to the behavior graph. <code>DisabledReason</code> provides the reason why the member account is not enabled.</p> </li> </ul> <p>Invited accounts that declined an invitation or that were removed from the behavior graph are not included. In the organization behavior graph, organization accounts that the Detective administrator account did not enable are not included.</p>",
            ),
          ),
        ]),
        DisabledReason: v.intersect([
          MemberDisabledReasonSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>For member accounts with a status of <code>ACCEPTED_BUT_DISABLED</code>, the reason that the member account is not enabled.</p> <p>The reason can have one of the following values:</p> <ul> <li> <p> <code>VOLUME_TOO_HIGH</code> - Indicates that adding the member account would cause the data volume for the behavior graph to be too high.</p> </li> <li> <p> <code>VOLUME_UNKNOWN</code> - Indicates that Detective is unable to verify the data volume for the member account. This is usually because the member account is not enrolled in Amazon GuardDuty. </p> </li> </ul>',
            ),
          ),
        ]),
        InvitedTime: v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description(
              'For invited accounts, the date and time that Detective sent the invitation to the account. The value is an ISO8601 formatted string. For example, <code>2021-08-18T16:35:56.284Z</code>.',
            ),
          ),
        ]),
        UpdatedTime: v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description(
              'The date and time that the member account was last updated. The value is an ISO8601 formatted string. For example, <code>2021-08-18T16:35:56.284Z</code>.',
            ),
          ),
        ]),
        VolumeUsageInBytes: v.intersect([
          ByteValueSchema,
          v.pipe(
            v.any(),
            v.description(
              'The data volume in bytes per day for the member account.This property is deprecated. Use VolumeUsageByDatasourcePackage instead.',
            ),
            v.metadata({ deprecated: true }),
          ),
        ]),
        VolumeUsageUpdatedTime: v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description(
              'The data and time when the member account data volume was last updated. The value is an ISO8601 formatted string. For example, <code>2021-08-18T16:35:56.284Z</code>.This property is deprecated. Use VolumeUsageByDatasourcePackage instead.',
            ),
            v.metadata({ deprecated: true }),
          ),
        ]),
        PercentOfGraphUtilization: v.intersect([
          PercentageSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The member account data volume as a percentage of the maximum allowed data volume. 0 indicates 0 percent, and 100 indicates 100 percent.</p> <p>Note that this is not the percentage of the behavior graph data volume.</p> <p>For example, the data volume for the behavior graph is 80 GB per day. The maximum data volume is 160 GB per day. If the data volume for the member account is 40 GB per day, then <code>PercentOfGraphUtilization</code> is 25. It represents 25% of the maximum allowed data volume. </p>This property is deprecated. Use VolumeUsageByDatasourcePackage instead.',
            ),
            v.metadata({ deprecated: true }),
          ),
        ]),
        PercentOfGraphUtilizationUpdatedTime: v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description(
              'The date and time when the graph utilization percentage was last updated. The value is an ISO8601 formatted string. For example, <code>2021-08-18T16:35:56.284Z</code>.This property is deprecated. Use VolumeUsageByDatasourcePackage instead.',
            ),
            v.metadata({ deprecated: true }),
          ),
        ]),
        InvitationType: v.intersect([
          InvitationTypeSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The type of behavior graph membership.</p> <p>For an organization account in the organization behavior graph, the type is <code>ORGANIZATION</code>.</p> <p>For an account that was invited to a behavior graph, the type is <code>INVITATION</code>. </p>',
            ),
          ),
        ]),
        VolumeUsageByDatasourcePackage: v.intersect([
          VolumeUsageByDatasourcePackageSchema,
          v.pipe(
            v.any(),
            v.description(
              'Details on the volume of usage for each data source package in a behavior graph.',
            ),
          ),
        ]),
        DatasourcePackageIngestStates: v.intersect([
          DatasourcePackageIngestStatesSchema,
          v.pipe(
            v.any(),
            v.description('The state of a data source package for the behavior graph.'),
          ),
        ]),
      }),
    ),
    v.description('Details about a member account in a behavior graph.'),
  ),
  v.metadata({ ref: 'MemberDetail' }),
)

export type MemberDetail = v.InferOutput<typeof MemberDetailSchema>

export const MemberDetailListSchema = v.pipe(
  v.array(MemberDetailSchema),
  v.metadata({ ref: 'MemberDetailList' }),
)

export type MemberDetailList = v.InferOutput<typeof MemberDetailListSchema>

export const CreateMembersResponseSchema = v.pipe(
  v.partial(
    v.object({
      Members: v.intersect([
        MemberDetailListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The set of member account invitation or enablement requests that Detective was able to process. This includes accounts that are being verified, that failed verification, and that passed verification and are being sent an invitation or are being enabled.',
          ),
        ),
      ]),
      UnprocessedAccounts: v.intersect([
        UnprocessedAccountListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The list of accounts for which Detective was unable to process the invitation or enablement request. For each account, the list provides the reason why the request could not be processed. The list includes accounts that are already member accounts in the behavior graph.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'CreateMembersResponse' }),
)

export type CreateMembersResponse = v.InferOutput<typeof CreateMembersResponseSchema>

export const AccountSchema = v.pipe(
  v.pipe(
    v.object({
      AccountId: v.intersect([
        AccountIdSchema,
        v.pipe(
          v.any(),
          v.description('The account identifier of the Amazon Web Services account.'),
        ),
      ]),
      EmailAddress: v.intersect([
        EmailAddressSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Web Services account root user email address for the Amazon Web Services account.',
          ),
        ),
      ]),
    }),
    v.description(
      'An Amazon Web Services account that is the administrator account of or a member of a behavior graph.',
    ),
  ),
  v.metadata({ ref: 'Account' }),
)

export type Account = v.InferOutput<typeof AccountSchema>

export const AccountIdListSchema = v.pipe(
  v.pipe(v.array(AccountIdSchema), v.minLength(1), v.maxLength(50)),
  v.metadata({ ref: 'AccountIdList' }),
)

export type AccountIdList = v.InferOutput<typeof AccountIdListSchema>

export const DeleteMembersResponseSchema = v.pipe(
  v.partial(
    v.object({
      AccountIds: v.intersect([
        AccountIdListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The list of Amazon Web Services account identifiers for the member accounts that Detective successfully removed from the behavior graph.',
          ),
        ),
      ]),
      UnprocessedAccounts: v.intersect([
        UnprocessedAccountListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The list of member accounts that Detective was not able to remove from the behavior graph. For each member account, provides the reason that the deletion could not be processed.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'DeleteMembersResponse' }),
)

export type DeleteMembersResponse = v.InferOutput<typeof DeleteMembersResponseSchema>

export const BooleanSchema = v.pipe(v.boolean(), v.metadata({ ref: 'Boolean' }))

export type Boolean = v.InferOutput<typeof BooleanSchema>

export const DescribeOrganizationConfigurationResponseSchema = v.pipe(
  v.partial(
    v.object({
      AutoEnable: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'Indicates whether to automatically enable new organization accounts as member accounts in the organization behavior graph.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribeOrganizationConfigurationResponse' }),
)

export type DescribeOrganizationConfigurationResponse = v.InferOutput<
  typeof DescribeOrganizationConfigurationResponseSchema
>

export const TooManyRequestsExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'TooManyRequestsException' }),
)

export type TooManyRequestsException = v.InferOutput<typeof TooManyRequestsExceptionSchema>

export const GetMembersResponseSchema = v.pipe(
  v.partial(
    v.object({
      MemberDetails: v.intersect([
        MemberDetailListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The member account details that Detective is returning in response to the request.',
          ),
        ),
      ]),
      UnprocessedAccounts: v.intersect([
        UnprocessedAccountListSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The requested member accounts for which Detective was unable to return member details.</p> <p>For each account, provides the reason why the request could not be processed.</p>',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetMembersResponse' }),
)

export type GetMembersResponse = v.InferOutput<typeof GetMembersResponseSchema>

export const DatasourcePackageIngestDetailSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        DatasourcePackageIngestState: v.intersect([
          DatasourcePackageIngestStateSchema,
          v.pipe(
            v.any(),
            v.description(
              'Details on which data source packages are ingested for a member account.',
            ),
          ),
        ]),
        LastIngestStateChange: v.intersect([
          LastIngestStateChangeDatesSchema,
          v.pipe(
            v.any(),
            v.description('The date a data source package was enabled for this account'),
          ),
        ]),
      }),
    ),
    v.description('Details about the data source packages ingested by your behavior graph.'),
  ),
  v.metadata({ ref: 'DatasourcePackageIngestDetail' }),
)

export type DatasourcePackageIngestDetail = v.InferOutput<
  typeof DatasourcePackageIngestDetailSchema
>

export const DatasourcePackageIngestDetailsSchema = v.pipe(
  v.record(v.string(), DatasourcePackageIngestDetailSchema),
  v.metadata({ ref: 'DatasourcePackageIngestDetails' }),
)

export type DatasourcePackageIngestDetails = v.InferOutput<
  typeof DatasourcePackageIngestDetailsSchema
>

export const PaginationTokenSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024)),
  v.metadata({ ref: 'PaginationToken' }),
)

export type PaginationToken = v.InferOutput<typeof PaginationTokenSchema>

export const ListDatasourcePackagesResponseSchema = v.pipe(
  v.partial(
    v.object({
      DatasourcePackages: v.intersect([
        DatasourcePackageIngestDetailsSchema,
        v.pipe(
          v.any(),
          v.description('Details on the data source packages active in the behavior graph.'),
        ),
      ]),
      NextToken: v.intersect([
        PaginationTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'For requests to get the next page of results, the pagination token that was returned with the previous set of results. The initial request does not include a pagination token.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListDatasourcePackagesResponse' }),
)

export type ListDatasourcePackagesResponse = v.InferOutput<
  typeof ListDatasourcePackagesResponseSchema
>

export const GraphSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Arn: v.intersect([
          GraphArnSchema,
          v.pipe(v.any(), v.description('The ARN of the behavior graph.')),
        ]),
        CreatedTime: v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description(
              'The date and time that the behavior graph was created. The value is an ISO8601 formatted string. For example, <code>2021-08-18T16:35:56.284Z</code>.',
            ),
          ),
        ]),
      }),
    ),
    v.description('A behavior graph in Detective.'),
  ),
  v.metadata({ ref: 'Graph' }),
)

export type Graph = v.InferOutput<typeof GraphSchema>

export const GraphListSchema = v.pipe(v.array(GraphSchema), v.metadata({ ref: 'GraphList' }))

export type GraphList = v.InferOutput<typeof GraphListSchema>

export const ListGraphsResponseSchema = v.pipe(
  v.partial(
    v.object({
      GraphList: v.intersect([
        GraphListSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of behavior graphs that the account is an administrator account for.',
          ),
        ),
      ]),
      NextToken: v.intersect([
        PaginationTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'If there are more behavior graphs remaining in the results, then this is the pagination token to use to request the next page of behavior graphs.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListGraphsResponse' }),
)

export type ListGraphsResponse = v.InferOutput<typeof ListGraphsResponseSchema>

export const ListInvitationsResponseSchema = v.pipe(
  v.partial(
    v.object({
      Invitations: v.intersect([
        MemberDetailListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The list of behavior graphs for which the member account has open or accepted invitations.',
          ),
        ),
      ]),
      NextToken: v.intersect([
        PaginationTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'If there are more behavior graphs remaining in the results, then this is the pagination token to use to request the next page of behavior graphs.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListInvitationsResponse' }),
)

export type ListInvitationsResponse = v.InferOutput<typeof ListInvitationsResponseSchema>

export const ListMembersResponseSchema = v.pipe(
  v.partial(
    v.object({
      MemberDetails: v.intersect([
        MemberDetailListSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The list of member accounts in the behavior graph.</p> <p>For invited accounts, the results include member accounts that did not pass verification and member accounts that have not yet accepted the invitation to the behavior graph. The results do not include member accounts that were removed from the behavior graph.</p> <p>For the organization behavior graph, the results do not include organization accounts that the Detective administrator account has not enabled as member accounts.</p>',
          ),
        ),
      ]),
      NextToken: v.intersect([
        PaginationTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'If there are more member accounts remaining in the results, then use this pagination token to request the next page of member accounts.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListMembersResponse' }),
)

export type ListMembersResponse = v.InferOutput<typeof ListMembersResponseSchema>

export const AdministratorSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        AccountId: v.intersect([
          AccountIdSchema,
          v.pipe(
            v.any(),
            v.description(
              'The Amazon Web Services account identifier of the Detective administrator account for the organization.',
            ),
          ),
        ]),
        GraphArn: v.intersect([
          GraphArnSchema,
          v.pipe(v.any(), v.description('The ARN of the organization behavior graph.')),
        ]),
        DelegationTime: v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description(
              'The date and time when the Detective administrator account was enabled. The value is an ISO8601 formatted string. For example, <code>2021-08-18T16:35:56.284Z</code>.',
            ),
          ),
        ]),
      }),
    ),
    v.description('Information about the Detective administrator account for an organization.'),
  ),
  v.metadata({ ref: 'Administrator' }),
)

export type Administrator = v.InferOutput<typeof AdministratorSchema>

export const AdministratorListSchema = v.pipe(
  v.array(AdministratorSchema),
  v.metadata({ ref: 'AdministratorList' }),
)

export type AdministratorList = v.InferOutput<typeof AdministratorListSchema>

export const ListOrganizationAdminAccountsResponseSchema = v.pipe(
  v.partial(
    v.object({
      Administrators: v.intersect([
        AdministratorListSchema,
        v.pipe(v.any(), v.description('The list of Detective administrator accounts.')),
      ]),
      NextToken: v.intersect([
        PaginationTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'If there are more accounts remaining in the results, then this is the pagination token to use to request the next page of accounts.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListOrganizationAdminAccountsResponse' }),
)

export type ListOrganizationAdminAccountsResponse = v.InferOutput<
  typeof ListOrganizationAdminAccountsResponseSchema
>

export const TagMapSchema = v.pipe(
  v.record(v.string(), TagValueSchema),
  v.metadata({ ref: 'TagMap' }),
)

export type TagMap = v.InferOutput<typeof TagMapSchema>

export const ListTagsForResourceResponseSchema = v.pipe(
  v.partial(
    v.object({
      Tags: v.intersect([
        TagMapSchema,
        v.pipe(
          v.any(),
          v.description(
            'The tag values that are assigned to the behavior graph. The request returns up to 50 tag values.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListTagsForResourceResponse' }),
)

export type ListTagsForResourceResponse = v.InferOutput<typeof ListTagsForResourceResponseSchema>

export const TagResourceResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'TagResourceResponse' }),
)

export type TagResourceResponse = v.InferOutput<typeof TagResourceResponseSchema>

export const UntagResourceResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'UntagResourceResponse' }),
)

export type UntagResourceResponse = v.InferOutput<typeof UntagResourceResponseSchema>

export const TagKeySchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/^(?!aws:)[a-zA-Z+-=._:\/]+$/),
    v.minCodePoints(1),
    v.maxCodePoints(128),
  ),
  v.metadata({ ref: 'TagKey' }),
)

export type TagKey = v.InferOutput<typeof TagKeySchema>

export const DatasourcePackageSchema = v.pipe(
  v.picklist(['DETECTIVE_CORE', 'EKS_AUDIT']),
  v.metadata({ ref: 'DatasourcePackage' }),
)

export type DatasourcePackage = v.InferOutput<typeof DatasourcePackageSchema>

export const AcceptInvitationRequestSchema = v.pipe(
  v.object({
    GraphArn: v.intersect([
      GraphArnSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The ARN of the behavior graph that the member account is accepting the invitation for.</p> <p>The member account status in the behavior graph must be <code>INVITED</code>.</p>',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'AcceptInvitationRequest' }),
)

export type AcceptInvitationRequest = v.InferOutput<typeof AcceptInvitationRequestSchema>

export const AccountIdExtendedListSchema = v.pipe(
  v.pipe(v.array(AccountIdSchema), v.minLength(1), v.maxLength(200)),
  v.metadata({ ref: 'AccountIdExtendedList' }),
)

export type AccountIdExtendedList = v.InferOutput<typeof AccountIdExtendedListSchema>

export const AccountListSchema = v.pipe(
  v.pipe(v.array(AccountSchema), v.minLength(1), v.maxLength(50)),
  v.metadata({ ref: 'AccountList' }),
)

export type AccountList = v.InferOutput<typeof AccountListSchema>

export const BatchGetGraphMemberDatasourcesRequestSchema = v.pipe(
  v.object({
    GraphArn: v.intersect([
      GraphArnSchema,
      v.pipe(v.any(), v.description('The ARN of the behavior graph.')),
    ]),
    AccountIds: v.intersect([
      AccountIdExtendedListSchema,
      v.pipe(
        v.any(),
        v.description(
          'The list of Amazon Web Services accounts to get data source package information on.',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'BatchGetGraphMemberDatasourcesRequest' }),
)

export type BatchGetGraphMemberDatasourcesRequest = v.InferOutput<
  typeof BatchGetGraphMemberDatasourcesRequestSchema
>

export const GraphArnListSchema = v.pipe(
  v.pipe(v.array(GraphArnSchema), v.minLength(1), v.maxLength(50)),
  v.metadata({ ref: 'GraphArnList' }),
)

export type GraphArnList = v.InferOutput<typeof GraphArnListSchema>

export const BatchGetMembershipDatasourcesRequestSchema = v.pipe(
  v.object({
    GraphArns: v.intersect([
      GraphArnListSchema,
      v.pipe(v.any(), v.description('The ARN of the behavior graph.')),
    ]),
  }),
  v.metadata({ ref: 'BatchGetMembershipDatasourcesRequest' }),
)

export type BatchGetMembershipDatasourcesRequest = v.InferOutput<
  typeof BatchGetMembershipDatasourcesRequestSchema
>

export const CreateGraphRequestSchema = v.pipe(
  v.partial(
    v.object({
      Tags: v.intersect([
        TagMapSchema,
        v.pipe(
          v.any(),
          v.description(
            'The tags to assign to the new behavior graph. You can add up to 50 tags. For each tag, you provide the tag key and the tag value. Each tag key can contain up to 128 characters. Each tag value can contain up to 256 characters.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'CreateGraphRequest' }),
)

export type CreateGraphRequest = v.InferOutput<typeof CreateGraphRequestSchema>

export const EmailMessageSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1000)),
  v.metadata({ ref: 'EmailMessage' }),
)

export type EmailMessage = v.InferOutput<typeof EmailMessageSchema>

export const CreateMembersRequestSchema = v.pipe(
  v.object({
    GraphArn: v.intersect([
      GraphArnSchema,
      v.pipe(v.any(), v.description('The ARN of the behavior graph.')),
    ]),
    Message: v.optional(
      v.intersect([
        EmailMessageSchema,
        v.pipe(
          v.any(),
          v.description(
            'Customized message text to include in the invitation email message to the invited member accounts.',
          ),
        ),
      ]),
    ),
    DisableEmailNotification: v.optional(
      v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>if set to <code>true</code>, then the invited accounts do not receive email notifications. By default, this is set to <code>false</code>, and the invited accounts receive email notifications.</p> <p>Organization accounts in the organization behavior graph do not receive email notifications.</p>',
          ),
        ),
      ]),
    ),
    Accounts: v.intersect([
      AccountListSchema,
      v.pipe(
        v.any(),
        v.description(
          'The list of Amazon Web Services accounts to invite or to enable. You can invite or enable up to 50 accounts at a time. For each invited account, the account list contains the account identifier and the Amazon Web Services account root user email address. For organization accounts in the organization behavior graph, the email address is not required.',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'CreateMembersRequest' }),
)

export type CreateMembersRequest = v.InferOutput<typeof CreateMembersRequestSchema>

export const DatasourcePackageListSchema = v.pipe(
  v.pipe(v.array(DatasourcePackageSchema), v.minLength(1), v.maxLength(25)),
  v.metadata({ ref: 'DatasourcePackageList' }),
)

export type DatasourcePackageList = v.InferOutput<typeof DatasourcePackageListSchema>

export const DeleteGraphRequestSchema = v.pipe(
  v.object({
    GraphArn: v.intersect([
      GraphArnSchema,
      v.pipe(v.any(), v.description('The ARN of the behavior graph to disable.')),
    ]),
  }),
  v.metadata({ ref: 'DeleteGraphRequest' }),
)

export type DeleteGraphRequest = v.InferOutput<typeof DeleteGraphRequestSchema>

export const DeleteMembersRequestSchema = v.pipe(
  v.object({
    GraphArn: v.intersect([
      GraphArnSchema,
      v.pipe(v.any(), v.description('The ARN of the behavior graph to remove members from.')),
    ]),
    AccountIds: v.intersect([
      AccountIdListSchema,
      v.pipe(
        v.any(),
        v.description(
          'The list of Amazon Web Services account identifiers for the member accounts to remove from the behavior graph. You can remove up to 50 member accounts at a time.',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'DeleteMembersRequest' }),
)

export type DeleteMembersRequest = v.InferOutput<typeof DeleteMembersRequestSchema>

export const DescribeOrganizationConfigurationRequestSchema = v.pipe(
  v.object({
    GraphArn: v.intersect([
      GraphArnSchema,
      v.pipe(v.any(), v.description('The ARN of the organization behavior graph.')),
    ]),
  }),
  v.metadata({ ref: 'DescribeOrganizationConfigurationRequest' }),
)

export type DescribeOrganizationConfigurationRequest = v.InferOutput<
  typeof DescribeOrganizationConfigurationRequestSchema
>

export const DisassociateMembershipRequestSchema = v.pipe(
  v.object({
    GraphArn: v.intersect([
      GraphArnSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The ARN of the behavior graph to remove the member account from.</p> <p>The member account's member status in the behavior graph must be <code>ENABLED</code>.</p>",
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'DisassociateMembershipRequest' }),
)

export type DisassociateMembershipRequest = v.InferOutput<
  typeof DisassociateMembershipRequestSchema
>

export const EnableOrganizationAdminAccountRequestSchema = v.pipe(
  v.object({
    AccountId: v.intersect([
      AccountIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Web Services account identifier of the account to designate as the Detective administrator account for the organization.',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'EnableOrganizationAdminAccountRequest' }),
)

export type EnableOrganizationAdminAccountRequest = v.InferOutput<
  typeof EnableOrganizationAdminAccountRequestSchema
>

export const GetMembersRequestSchema = v.pipe(
  v.object({
    GraphArn: v.intersect([
      GraphArnSchema,
      v.pipe(
        v.any(),
        v.description('The ARN of the behavior graph for which to request the member details.'),
      ),
    ]),
    AccountIds: v.intersect([
      AccountIdListSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The list of Amazon Web Services account identifiers for the member account for which to return member details. You can request details for up to 50 member accounts at a time.</p> <p>You cannot use <code>GetMembers</code> to retrieve information about member accounts that were removed from the behavior graph.</p>',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'GetMembersRequest' }),
)

export type GetMembersRequest = v.InferOutput<typeof GetMembersRequestSchema>

export const MemberResultsLimitSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(200)),
  v.metadata({ ref: 'MemberResultsLimit' }),
)

export type MemberResultsLimit = v.InferOutput<typeof MemberResultsLimitSchema>

export const ListDatasourcePackagesRequestSchema = v.pipe(
  v.object({
    GraphArn: v.intersect([
      GraphArnSchema,
      v.pipe(v.any(), v.description('The ARN of the behavior graph.')),
    ]),
    NextToken: v.optional(
      v.intersect([
        PaginationTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'For requests to get the next page of results, the pagination token that was returned with the previous set of results. The initial request does not include a pagination token.',
          ),
        ),
      ]),
    ),
    MaxResults: v.optional(
      v.intersect([
        MemberResultsLimitSchema,
        v.pipe(v.any(), v.description('The maximum number of results to return.')),
      ]),
    ),
  }),
  v.metadata({ ref: 'ListDatasourcePackagesRequest' }),
)

export type ListDatasourcePackagesRequest = v.InferOutput<
  typeof ListDatasourcePackagesRequestSchema
>

export const ListGraphsRequestSchema = v.pipe(
  v.partial(
    v.object({
      NextToken: v.intersect([
        PaginationTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'For requests to get the next page of results, the pagination token that was returned with the previous set of results. The initial request does not include a pagination token.',
          ),
        ),
      ]),
      MaxResults: v.intersect([
        MemberResultsLimitSchema,
        v.pipe(
          v.any(),
          v.description(
            'The maximum number of graphs to return at a time. The total must be less than the overall limit on the number of results to return, which is currently 200.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListGraphsRequest' }),
)

export type ListGraphsRequest = v.InferOutput<typeof ListGraphsRequestSchema>

export const ListInvitationsRequestSchema = v.pipe(
  v.partial(
    v.object({
      NextToken: v.intersect([
        PaginationTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'For requests to retrieve the next page of results, the pagination token that was returned with the previous page of results. The initial request does not include a pagination token.',
          ),
        ),
      ]),
      MaxResults: v.intersect([
        MemberResultsLimitSchema,
        v.pipe(
          v.any(),
          v.description(
            'The maximum number of behavior graph invitations to return in the response. The total must be less than the overall limit on the number of results to return, which is currently 200.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListInvitationsRequest' }),
)

export type ListInvitationsRequest = v.InferOutput<typeof ListInvitationsRequestSchema>

export const ListMembersRequestSchema = v.pipe(
  v.object({
    GraphArn: v.intersect([
      GraphArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The ARN of the behavior graph for which to retrieve the list of member accounts.',
        ),
      ),
    ]),
    NextToken: v.optional(
      v.intersect([
        PaginationTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'For requests to retrieve the next page of member account results, the pagination token that was returned with the previous page of results. The initial request does not include a pagination token.',
          ),
        ),
      ]),
    ),
    MaxResults: v.optional(
      v.intersect([
        MemberResultsLimitSchema,
        v.pipe(
          v.any(),
          v.description(
            'The maximum number of member accounts to include in the response. The total must be less than the overall limit on the number of results to return, which is currently 200.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'ListMembersRequest' }),
)

export type ListMembersRequest = v.InferOutput<typeof ListMembersRequestSchema>

export const ListOrganizationAdminAccountsRequestSchema = v.pipe(
  v.partial(
    v.object({
      NextToken: v.intersect([
        PaginationTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'For requests to get the next page of results, the pagination token that was returned with the previous set of results. The initial request does not include a pagination token.',
          ),
        ),
      ]),
      MaxResults: v.intersect([
        MemberResultsLimitSchema,
        v.pipe(v.any(), v.description('The maximum number of results to return.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListOrganizationAdminAccountsRequest' }),
)

export type ListOrganizationAdminAccountsRequest = v.InferOutput<
  typeof ListOrganizationAdminAccountsRequestSchema
>

export const ListTagsForResourceRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ListTagsForResourceRequest' }),
)

export type ListTagsForResourceRequest = v.InferOutput<typeof ListTagsForResourceRequestSchema>

export const RejectInvitationRequestSchema = v.pipe(
  v.object({
    GraphArn: v.intersect([
      GraphArnSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The ARN of the behavior graph to reject the invitation to.</p> <p>The member account's current member status in the behavior graph must be <code>INVITED</code>.</p>",
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'RejectInvitationRequest' }),
)

export type RejectInvitationRequest = v.InferOutput<typeof RejectInvitationRequestSchema>

export const StartMonitoringMemberRequestSchema = v.pipe(
  v.object({
    GraphArn: v.intersect([
      GraphArnSchema,
      v.pipe(v.any(), v.description('The ARN of the behavior graph.')),
    ]),
    AccountId: v.intersect([
      AccountIdSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The account ID of the member account to try to enable.</p> <p>The account must be an invited member account with a status of <code>ACCEPTED_BUT_DISABLED</code>. </p>',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'StartMonitoringMemberRequest' }),
)

export type StartMonitoringMemberRequest = v.InferOutput<typeof StartMonitoringMemberRequestSchema>

export const TagKeyListSchema = v.pipe(
  v.pipe(v.array(TagKeySchema), v.minLength(1), v.maxLength(50)),
  v.metadata({ ref: 'TagKeyList' }),
)

export type TagKeyList = v.InferOutput<typeof TagKeyListSchema>

export const TagResourceRequestSchema = v.pipe(
  v.object({
    Tags: v.intersect([
      TagMapSchema,
      v.pipe(
        v.any(),
        v.description(
          'The tags to assign to the behavior graph. You can add up to 50 tags. For each tag, you provide the tag key and the tag value. Each tag key can contain up to 128 characters. Each tag value can contain up to 256 characters.',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'TagResourceRequest' }),
)

export type TagResourceRequest = v.InferOutput<typeof TagResourceRequestSchema>

export const UntagResourceRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'UntagResourceRequest' }),
)

export type UntagResourceRequest = v.InferOutput<typeof UntagResourceRequestSchema>

export const UpdateDatasourcePackagesRequestSchema = v.pipe(
  v.object({
    GraphArn: v.intersect([
      GraphArnSchema,
      v.pipe(v.any(), v.description('The ARN of the behavior graph.')),
    ]),
    DatasourcePackages: v.intersect([
      DatasourcePackageListSchema,
      v.pipe(v.any(), v.description('The data source package start for the behavior graph.')),
    ]),
  }),
  v.metadata({ ref: 'UpdateDatasourcePackagesRequest' }),
)

export type UpdateDatasourcePackagesRequest = v.InferOutput<
  typeof UpdateDatasourcePackagesRequestSchema
>

export const UpdateOrganizationConfigurationRequestSchema = v.pipe(
  v.object({
    GraphArn: v.intersect([
      GraphArnSchema,
      v.pipe(v.any(), v.description('The ARN of the organization behavior graph.')),
    ]),
    AutoEnable: v.optional(
      v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'Indicates whether to automatically enable new organization accounts as member accounts in the organization behavior graph.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'UpdateOrganizationConfigurationRequest' }),
)

export type UpdateOrganizationConfigurationRequest = v.InferOutput<
  typeof UpdateOrganizationConfigurationRequestSchema
>

export const XAmzContentSha256ParamsSchema = resolver(v.string())
export const XAmzDateParamsSchema = resolver(v.string())
export const XAmzAlgorithmParamsSchema = resolver(v.string())
export const XAmzCredentialParamsSchema = resolver(v.string())
export const XAmzSecurityTokenParamsSchema = resolver(v.string())
export const XAmzSignatureParamsSchema = resolver(v.string())
export const XAmzSignedHeadersParamsSchema = resolver(v.string())

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
