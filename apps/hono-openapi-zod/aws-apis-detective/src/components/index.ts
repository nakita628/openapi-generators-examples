import { resolver } from 'hono-openapi'
import * as z from 'zod'

export const AccessDeniedExceptionSchema = z.any().meta({ ref: 'AccessDeniedException' })

export type AccessDeniedException = z.infer<typeof AccessDeniedExceptionSchema>

export const ConflictExceptionSchema = z.any().meta({ ref: 'ConflictException' })

export type ConflictException = z.infer<typeof ConflictExceptionSchema>

export const InternalServerExceptionSchema = z.any().meta({ ref: 'InternalServerException' })

export type InternalServerException = z.infer<typeof InternalServerExceptionSchema>

export const ResourceNotFoundExceptionSchema = z.any().meta({ ref: 'ResourceNotFoundException' })

export type ResourceNotFoundException = z.infer<typeof ResourceNotFoundExceptionSchema>

export const ValidationExceptionSchema = z.any().meta({ ref: 'ValidationException' })

export type ValidationException = z.infer<typeof ValidationExceptionSchema>

export const AccountIdSchema = z
  .string()
  .regex(/^[0-9]+$/)
  .length(12)
  .meta({ ref: 'AccountId' })

export type AccountId = z.infer<typeof AccountIdSchema>

export const GraphArnSchema = z
  .string()
  .regex(/^arn:aws[-\w]{0,10}?:detective:[-\w]{2,20}?:\d{12}?:graph:[abcdef\d]{32}?$/)
  .meta({ ref: 'GraphArn' })

export type GraphArn = z.infer<typeof GraphArnSchema>

export const TimestampSchema = z.iso.datetime({ offset: true }).meta({ ref: 'Timestamp' })

export type Timestamp = z.infer<typeof TimestampSchema>

export const TimestampForCollectionSchema = z
  .object({
    Timestamp: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'The data and time when data collection began for a source package. The value is an ISO8601 formatted string. For example, <code>2021-08-18T16:35:56.284Z</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Details on when data collection began for a source package.' })
  .meta({ ref: 'TimestampForCollection' })

export type TimestampForCollection = z.infer<typeof TimestampForCollectionSchema>

export const LastIngestStateChangeDatesSchema = z
  .record(z.string(), TimestampForCollectionSchema)
  .meta({ ref: 'LastIngestStateChangeDates' })

export type LastIngestStateChangeDates = z.infer<typeof LastIngestStateChangeDatesSchema>

export const DatasourcePackageIngestHistorySchema = z
  .record(z.string(), LastIngestStateChangeDatesSchema)
  .meta({ ref: 'DatasourcePackageIngestHistory' })

export type DatasourcePackageIngestHistory = z.infer<typeof DatasourcePackageIngestHistorySchema>

export const MembershipDatasourcesSchema = z
  .object({
    AccountId: z
      .intersection(
        AccountIdSchema,
        z.any().meta({ description: 'The account identifier of the Amazon Web Services account.' }),
      )
      .exactOptional(),
    GraphArn: z
      .intersection(
        GraphArnSchema,
        z.any().meta({ description: 'The ARN of the organization behavior graph.' }),
      )
      .exactOptional(),
    DatasourcePackageIngestHistory: z
      .intersection(
        DatasourcePackageIngestHistorySchema,
        z
          .any()
          .meta({
            description: 'Details on when a data source package was added to a behavior graph.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Details on data source packages for members of the behavior graph.' })
  .meta({ ref: 'MembershipDatasources' })

export type MembershipDatasources = z.infer<typeof MembershipDatasourcesSchema>

export const MembershipDatasourcesListSchema = z
  .array(MembershipDatasourcesSchema)
  .meta({ ref: 'MembershipDatasourcesList' })

export type MembershipDatasourcesList = z.infer<typeof MembershipDatasourcesListSchema>

export const UnprocessedReasonSchema = z.string().meta({ ref: 'UnprocessedReason' })

export type UnprocessedReason = z.infer<typeof UnprocessedReasonSchema>

export const UnprocessedAccountSchema = z
  .object({
    AccountId: z
      .intersection(
        AccountIdSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Web Services account identifier of the member account that was not processed.',
          }),
      )
      .exactOptional(),
    Reason: z
      .intersection(
        UnprocessedReasonSchema,
        z
          .any()
          .meta({
            description: 'The reason that the member account request could not be processed.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A member account that was included in a request but for which the request could not be processed.',
  })
  .meta({ ref: 'UnprocessedAccount' })

export type UnprocessedAccount = z.infer<typeof UnprocessedAccountSchema>

export const UnprocessedAccountListSchema = z
  .array(UnprocessedAccountSchema)
  .meta({ ref: 'UnprocessedAccountList' })

export type UnprocessedAccountList = z.infer<typeof UnprocessedAccountListSchema>

export const BatchGetGraphMemberDatasourcesResponseSchema = z
  .object({
    MemberDatasources: z
      .intersection(
        MembershipDatasourcesListSchema,
        z
          .any()
          .meta({
            description:
              'Details on the status of data source packages for members of the behavior graph.',
          }),
      )
      .exactOptional(),
    UnprocessedAccounts: z
      .intersection(
        UnprocessedAccountListSchema,
        z
          .any()
          .meta({
            description:
              'Accounts that data source package information could not be retrieved for.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'BatchGetGraphMemberDatasourcesResponse' })

export type BatchGetGraphMemberDatasourcesResponse = z.infer<
  typeof BatchGetGraphMemberDatasourcesResponseSchema
>

export const UnprocessedGraphSchema = z
  .object({
    GraphArn: z
      .intersection(
        GraphArnSchema,
        z.any().meta({ description: 'The ARN of the organization behavior graph.' }),
      )
      .exactOptional(),
    Reason: z
      .intersection(
        UnprocessedReasonSchema,
        z
          .any()
          .meta({
            description:
              'The reason data source package information could not be processed for a behavior graph.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Behavior graphs that could not be processed in the request.' })
  .meta({ ref: 'UnprocessedGraph' })

export type UnprocessedGraph = z.infer<typeof UnprocessedGraphSchema>

export const UnprocessedGraphListSchema = z
  .array(UnprocessedGraphSchema)
  .meta({ ref: 'UnprocessedGraphList' })

export type UnprocessedGraphList = z.infer<typeof UnprocessedGraphListSchema>

export const BatchGetMembershipDatasourcesResponseSchema = z
  .object({
    MembershipDatasources: z
      .intersection(
        MembershipDatasourcesListSchema,
        z
          .any()
          .meta({
            description:
              'Details on the data source package history for an member of the behavior graph.',
          }),
      )
      .exactOptional(),
    UnprocessedGraphs: z
      .intersection(
        UnprocessedGraphListSchema,
        z
          .any()
          .meta({
            description: 'Graphs that data source package information could not be retrieved for.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'BatchGetMembershipDatasourcesResponse' })

export type BatchGetMembershipDatasourcesResponse = z.infer<
  typeof BatchGetMembershipDatasourcesResponseSchema
>

export const CreateGraphResponseSchema = z
  .object({
    GraphArn: z
      .intersection(
        GraphArnSchema,
        z.any().meta({ description: 'The ARN of the new behavior graph.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'CreateGraphResponse' })

export type CreateGraphResponse = z.infer<typeof CreateGraphResponseSchema>

export const TagValueSchema = z.string().max(256).meta({ ref: 'TagValue' })

export type TagValue = z.infer<typeof TagValueSchema>

export const ServiceQuotaExceededExceptionSchema = z
  .any()
  .meta({ ref: 'ServiceQuotaExceededException' })

export type ServiceQuotaExceededException = z.infer<typeof ServiceQuotaExceededExceptionSchema>

export const EmailAddressSchema = z
  .string()
  .regex(/^.+@(?:(?:(?!-)[A-Za-z0-9-]{1,62})?[A-Za-z0-9]{1}\.)+[A-Za-z]{2,6}$/)
  .min(1)
  .max(64)
  .meta({ ref: 'EmailAddress' })

export type EmailAddress = z.infer<typeof EmailAddressSchema>

export const MemberStatusSchema = z
  .enum([
    'INVITED',
    'VERIFICATION_IN_PROGRESS',
    'VERIFICATION_FAILED',
    'ENABLED',
    'ACCEPTED_BUT_DISABLED',
  ])
  .meta({ ref: 'MemberStatus' })

export type MemberStatus = z.infer<typeof MemberStatusSchema>

export const MemberDisabledReasonSchema = z
  .enum(['VOLUME_TOO_HIGH', 'VOLUME_UNKNOWN'])
  .meta({ ref: 'MemberDisabledReason' })

export type MemberDisabledReason = z.infer<typeof MemberDisabledReasonSchema>

export const ByteValueSchema = z.int().meta({ ref: 'ByteValue' })

export type ByteValue = z.infer<typeof ByteValueSchema>

export const PercentageSchema = z.number().meta({ ref: 'Percentage' })

export type Percentage = z.infer<typeof PercentageSchema>

export const InvitationTypeSchema = z
  .enum(['INVITATION', 'ORGANIZATION'])
  .meta({ ref: 'InvitationType' })

export type InvitationType = z.infer<typeof InvitationTypeSchema>

export const DatasourcePackageUsageInfoSchema = z
  .object({
    VolumeUsageInBytes: z
      .intersection(
        ByteValueSchema,
        z
          .any()
          .meta({
            description:
              'Total volume of data in bytes per day ingested for a given data source package.',
          }),
      )
      .exactOptional(),
    VolumeUsageUpdateTime: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'The data and time when the member account data volume was last updated. The value is an ISO8601 formatted string. For example, <code>2021-08-18T16:35:56.284Z</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information on the usage of a data source package in the behavior graph.' })
  .meta({ ref: 'DatasourcePackageUsageInfo' })

export type DatasourcePackageUsageInfo = z.infer<typeof DatasourcePackageUsageInfoSchema>

export const VolumeUsageByDatasourcePackageSchema = z
  .record(z.string(), DatasourcePackageUsageInfoSchema)
  .meta({ ref: 'VolumeUsageByDatasourcePackage' })

export type VolumeUsageByDatasourcePackage = z.infer<typeof VolumeUsageByDatasourcePackageSchema>

export const DatasourcePackageIngestStateSchema = z
  .enum(['STARTED', 'STOPPED', 'DISABLED'])
  .meta({ ref: 'DatasourcePackageIngestState' })

export type DatasourcePackageIngestState = z.infer<typeof DatasourcePackageIngestStateSchema>

export const DatasourcePackageIngestStatesSchema = z
  .record(z.string(), DatasourcePackageIngestStateSchema)
  .meta({ ref: 'DatasourcePackageIngestStates' })

export type DatasourcePackageIngestStates = z.infer<typeof DatasourcePackageIngestStatesSchema>

export const MemberDetailSchema = z
  .object({
    AccountId: z
      .intersection(
        AccountIdSchema,
        z
          .any()
          .meta({
            description: 'The Amazon Web Services account identifier for the member account.',
          }),
      )
      .exactOptional(),
    EmailAddress: z
      .intersection(
        EmailAddressSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Web Services account root user email address for the member account.',
          }),
      )
      .exactOptional(),
    GraphArn: z
      .intersection(GraphArnSchema, z.any().meta({ description: 'The ARN of the behavior graph.' }))
      .exactOptional(),
    MasterId: z
      .intersection(
        AccountIdSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Web Services account identifier of the administrator account for the behavior graph.This property is deprecated. Use AdministratorId instead.',
            deprecated: true,
          }),
      )
      .exactOptional(),
    AdministratorId: z
      .intersection(
        AccountIdSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Web Services account identifier of the administrator account for the behavior graph.',
          }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        MemberStatusSchema,
        z
          .any()
          .meta({
            description:
              "<p>The current membership status of the member account. The status can have one of the following values:</p> <ul> <li> <p> <code>INVITED</code> - For invited accounts only. Indicates that the member was sent an invitation but has not yet responded.</p> </li> <li> <p> <code>VERIFICATION_IN_PROGRESS</code> - For invited accounts only, indicates that Detective is verifying that the account identifier and email address provided for the member account match. If they do match, then Detective sends the invitation. If the email address and account identifier don't match, then the member cannot be added to the behavior graph.</p> <p>For organization accounts in the organization behavior graph, indicates that Detective is verifying that the account belongs to the organization.</p> </li> <li> <p> <code>VERIFICATION_FAILED</code> - For invited accounts only. Indicates that the account and email address provided for the member account do not match, and Detective did not send an invitation to the account.</p> </li> <li> <p> <code>ENABLED</code> - Indicates that the member account currently contributes data to the behavior graph. For invited accounts, the member account accepted the invitation. For organization accounts in the organization behavior graph, the Detective administrator account enabled the organization account as a member account.</p> </li> <li> <p> <code>ACCEPTED_BUT_DISABLED</code> - The account accepted the invitation, or was enabled by the Detective administrator account, but is prevented from contributing data to the behavior graph. <code>DisabledReason</code> provides the reason why the member account is not enabled.</p> </li> </ul> <p>Invited accounts that declined an invitation or that were removed from the behavior graph are not included. In the organization behavior graph, organization accounts that the Detective administrator account did not enable are not included.</p>",
          }),
      )
      .exactOptional(),
    DisabledReason: z
      .intersection(
        MemberDisabledReasonSchema,
        z
          .any()
          .meta({
            description:
              '<p>For member accounts with a status of <code>ACCEPTED_BUT_DISABLED</code>, the reason that the member account is not enabled.</p> <p>The reason can have one of the following values:</p> <ul> <li> <p> <code>VOLUME_TOO_HIGH</code> - Indicates that adding the member account would cause the data volume for the behavior graph to be too high.</p> </li> <li> <p> <code>VOLUME_UNKNOWN</code> - Indicates that Detective is unable to verify the data volume for the member account. This is usually because the member account is not enrolled in Amazon GuardDuty. </p> </li> </ul>',
          }),
      )
      .exactOptional(),
    InvitedTime: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'For invited accounts, the date and time that Detective sent the invitation to the account. The value is an ISO8601 formatted string. For example, <code>2021-08-18T16:35:56.284Z</code>.',
          }),
      )
      .exactOptional(),
    UpdatedTime: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'The date and time that the member account was last updated. The value is an ISO8601 formatted string. For example, <code>2021-08-18T16:35:56.284Z</code>.',
          }),
      )
      .exactOptional(),
    VolumeUsageInBytes: z
      .intersection(
        ByteValueSchema,
        z
          .any()
          .meta({
            description:
              'The data volume in bytes per day for the member account.This property is deprecated. Use VolumeUsageByDatasourcePackage instead.',
            deprecated: true,
          }),
      )
      .exactOptional(),
    VolumeUsageUpdatedTime: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'The data and time when the member account data volume was last updated. The value is an ISO8601 formatted string. For example, <code>2021-08-18T16:35:56.284Z</code>.This property is deprecated. Use VolumeUsageByDatasourcePackage instead.',
            deprecated: true,
          }),
      )
      .exactOptional(),
    PercentOfGraphUtilization: z
      .intersection(
        PercentageSchema,
        z
          .any()
          .meta({
            description:
              '<p>The member account data volume as a percentage of the maximum allowed data volume. 0 indicates 0 percent, and 100 indicates 100 percent.</p> <p>Note that this is not the percentage of the behavior graph data volume.</p> <p>For example, the data volume for the behavior graph is 80 GB per day. The maximum data volume is 160 GB per day. If the data volume for the member account is 40 GB per day, then <code>PercentOfGraphUtilization</code> is 25. It represents 25% of the maximum allowed data volume. </p>This property is deprecated. Use VolumeUsageByDatasourcePackage instead.',
            deprecated: true,
          }),
      )
      .exactOptional(),
    PercentOfGraphUtilizationUpdatedTime: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'The date and time when the graph utilization percentage was last updated. The value is an ISO8601 formatted string. For example, <code>2021-08-18T16:35:56.284Z</code>.This property is deprecated. Use VolumeUsageByDatasourcePackage instead.',
            deprecated: true,
          }),
      )
      .exactOptional(),
    InvitationType: z
      .intersection(
        InvitationTypeSchema,
        z
          .any()
          .meta({
            description:
              '<p>The type of behavior graph membership.</p> <p>For an organization account in the organization behavior graph, the type is <code>ORGANIZATION</code>.</p> <p>For an account that was invited to a behavior graph, the type is <code>INVITATION</code>. </p>',
          }),
      )
      .exactOptional(),
    VolumeUsageByDatasourcePackage: z
      .intersection(
        VolumeUsageByDatasourcePackageSchema,
        z
          .any()
          .meta({
            description:
              'Details on the volume of usage for each data source package in a behavior graph.',
          }),
      )
      .exactOptional(),
    DatasourcePackageIngestStates: z
      .intersection(
        DatasourcePackageIngestStatesSchema,
        z.any().meta({ description: 'The state of a data source package for the behavior graph.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Details about a member account in a behavior graph.' })
  .meta({ ref: 'MemberDetail' })

export type MemberDetail = z.infer<typeof MemberDetailSchema>

export const MemberDetailListSchema = z.array(MemberDetailSchema).meta({ ref: 'MemberDetailList' })

export type MemberDetailList = z.infer<typeof MemberDetailListSchema>

export const CreateMembersResponseSchema = z
  .object({
    Members: z
      .intersection(
        MemberDetailListSchema,
        z
          .any()
          .meta({
            description:
              'The set of member account invitation or enablement requests that Detective was able to process. This includes accounts that are being verified, that failed verification, and that passed verification and are being sent an invitation or are being enabled.',
          }),
      )
      .exactOptional(),
    UnprocessedAccounts: z
      .intersection(
        UnprocessedAccountListSchema,
        z
          .any()
          .meta({
            description:
              'The list of accounts for which Detective was unable to process the invitation or enablement request. For each account, the list provides the reason why the request could not be processed. The list includes accounts that are already member accounts in the behavior graph.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'CreateMembersResponse' })

export type CreateMembersResponse = z.infer<typeof CreateMembersResponseSchema>

export const AccountSchema = z
  .object({
    AccountId: z.intersection(
      AccountIdSchema,
      z.any().meta({ description: 'The account identifier of the Amazon Web Services account.' }),
    ),
    EmailAddress: z.intersection(
      EmailAddressSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Web Services account root user email address for the Amazon Web Services account.',
        }),
    ),
  })
  .meta({
    description:
      'An Amazon Web Services account that is the administrator account of or a member of a behavior graph.',
  })
  .meta({ ref: 'Account' })

export type Account = z.infer<typeof AccountSchema>

export const AccountIdListSchema = z
  .array(AccountIdSchema)
  .min(1)
  .max(50)
  .meta({ ref: 'AccountIdList' })

export type AccountIdList = z.infer<typeof AccountIdListSchema>

export const DeleteMembersResponseSchema = z
  .object({
    AccountIds: z
      .intersection(
        AccountIdListSchema,
        z
          .any()
          .meta({
            description:
              'The list of Amazon Web Services account identifiers for the member accounts that Detective successfully removed from the behavior graph.',
          }),
      )
      .exactOptional(),
    UnprocessedAccounts: z
      .intersection(
        UnprocessedAccountListSchema,
        z
          .any()
          .meta({
            description:
              'The list of member accounts that Detective was not able to remove from the behavior graph. For each member account, provides the reason that the deletion could not be processed.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'DeleteMembersResponse' })

export type DeleteMembersResponse = z.infer<typeof DeleteMembersResponseSchema>

export const BooleanSchema = z.boolean().meta({ ref: 'Boolean' })

export type Boolean = z.infer<typeof BooleanSchema>

export const DescribeOrganizationConfigurationResponseSchema = z
  .object({
    AutoEnable: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'Indicates whether to automatically enable new organization accounts as member accounts in the organization behavior graph.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'DescribeOrganizationConfigurationResponse' })

export type DescribeOrganizationConfigurationResponse = z.infer<
  typeof DescribeOrganizationConfigurationResponseSchema
>

export const TooManyRequestsExceptionSchema = z.any().meta({ ref: 'TooManyRequestsException' })

export type TooManyRequestsException = z.infer<typeof TooManyRequestsExceptionSchema>

export const GetMembersResponseSchema = z
  .object({
    MemberDetails: z
      .intersection(
        MemberDetailListSchema,
        z
          .any()
          .meta({
            description:
              'The member account details that Detective is returning in response to the request.',
          }),
      )
      .exactOptional(),
    UnprocessedAccounts: z
      .intersection(
        UnprocessedAccountListSchema,
        z
          .any()
          .meta({
            description:
              '<p>The requested member accounts for which Detective was unable to return member details.</p> <p>For each account, provides the reason why the request could not be processed.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'GetMembersResponse' })

export type GetMembersResponse = z.infer<typeof GetMembersResponseSchema>

export const DatasourcePackageIngestDetailSchema = z
  .object({
    DatasourcePackageIngestState: z
      .intersection(
        DatasourcePackageIngestStateSchema,
        z
          .any()
          .meta({
            description: 'Details on which data source packages are ingested for a member account.',
          }),
      )
      .exactOptional(),
    LastIngestStateChange: z
      .intersection(
        LastIngestStateChangeDatesSchema,
        z
          .any()
          .meta({ description: 'The date a data source package was enabled for this account' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Details about the data source packages ingested by your behavior graph.' })
  .meta({ ref: 'DatasourcePackageIngestDetail' })

export type DatasourcePackageIngestDetail = z.infer<typeof DatasourcePackageIngestDetailSchema>

export const DatasourcePackageIngestDetailsSchema = z
  .record(z.string(), DatasourcePackageIngestDetailSchema)
  .meta({ ref: 'DatasourcePackageIngestDetails' })

export type DatasourcePackageIngestDetails = z.infer<typeof DatasourcePackageIngestDetailsSchema>

export const PaginationTokenSchema = z.string().min(1).max(1024).meta({ ref: 'PaginationToken' })

export type PaginationToken = z.infer<typeof PaginationTokenSchema>

export const ListDatasourcePackagesResponseSchema = z
  .object({
    DatasourcePackages: z
      .intersection(
        DatasourcePackageIngestDetailsSchema,
        z
          .any()
          .meta({
            description: 'Details on the data source packages active in the behavior graph.',
          }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        PaginationTokenSchema,
        z
          .any()
          .meta({
            description:
              'For requests to get the next page of results, the pagination token that was returned with the previous set of results. The initial request does not include a pagination token.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListDatasourcePackagesResponse' })

export type ListDatasourcePackagesResponse = z.infer<typeof ListDatasourcePackagesResponseSchema>

export const GraphSchema = z
  .object({
    Arn: z
      .intersection(GraphArnSchema, z.any().meta({ description: 'The ARN of the behavior graph.' }))
      .exactOptional(),
    CreatedTime: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'The date and time that the behavior graph was created. The value is an ISO8601 formatted string. For example, <code>2021-08-18T16:35:56.284Z</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A behavior graph in Detective.' })
  .meta({ ref: 'Graph' })

export type Graph = z.infer<typeof GraphSchema>

export const GraphListSchema = z.array(GraphSchema).meta({ ref: 'GraphList' })

export type GraphList = z.infer<typeof GraphListSchema>

export const ListGraphsResponseSchema = z
  .object({
    GraphList: z
      .intersection(
        GraphListSchema,
        z
          .any()
          .meta({
            description:
              'A list of behavior graphs that the account is an administrator account for.',
          }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        PaginationTokenSchema,
        z
          .any()
          .meta({
            description:
              'If there are more behavior graphs remaining in the results, then this is the pagination token to use to request the next page of behavior graphs.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListGraphsResponse' })

export type ListGraphsResponse = z.infer<typeof ListGraphsResponseSchema>

export const ListInvitationsResponseSchema = z
  .object({
    Invitations: z
      .intersection(
        MemberDetailListSchema,
        z
          .any()
          .meta({
            description:
              'The list of behavior graphs for which the member account has open or accepted invitations.',
          }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        PaginationTokenSchema,
        z
          .any()
          .meta({
            description:
              'If there are more behavior graphs remaining in the results, then this is the pagination token to use to request the next page of behavior graphs.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListInvitationsResponse' })

export type ListInvitationsResponse = z.infer<typeof ListInvitationsResponseSchema>

export const ListMembersResponseSchema = z
  .object({
    MemberDetails: z
      .intersection(
        MemberDetailListSchema,
        z
          .any()
          .meta({
            description:
              '<p>The list of member accounts in the behavior graph.</p> <p>For invited accounts, the results include member accounts that did not pass verification and member accounts that have not yet accepted the invitation to the behavior graph. The results do not include member accounts that were removed from the behavior graph.</p> <p>For the organization behavior graph, the results do not include organization accounts that the Detective administrator account has not enabled as member accounts.</p>',
          }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        PaginationTokenSchema,
        z
          .any()
          .meta({
            description:
              'If there are more member accounts remaining in the results, then use this pagination token to request the next page of member accounts.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListMembersResponse' })

export type ListMembersResponse = z.infer<typeof ListMembersResponseSchema>

export const AdministratorSchema = z
  .object({
    AccountId: z
      .intersection(
        AccountIdSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Web Services account identifier of the Detective administrator account for the organization.',
          }),
      )
      .exactOptional(),
    GraphArn: z
      .intersection(
        GraphArnSchema,
        z.any().meta({ description: 'The ARN of the organization behavior graph.' }),
      )
      .exactOptional(),
    DelegationTime: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'The date and time when the Detective administrator account was enabled. The value is an ISO8601 formatted string. For example, <code>2021-08-18T16:35:56.284Z</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Information about the Detective administrator account for an organization.',
  })
  .meta({ ref: 'Administrator' })

export type Administrator = z.infer<typeof AdministratorSchema>

export const AdministratorListSchema = z
  .array(AdministratorSchema)
  .meta({ ref: 'AdministratorList' })

export type AdministratorList = z.infer<typeof AdministratorListSchema>

export const ListOrganizationAdminAccountsResponseSchema = z
  .object({
    Administrators: z
      .intersection(
        AdministratorListSchema,
        z.any().meta({ description: 'The list of Detective administrator accounts.' }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        PaginationTokenSchema,
        z
          .any()
          .meta({
            description:
              'If there are more accounts remaining in the results, then this is the pagination token to use to request the next page of accounts.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListOrganizationAdminAccountsResponse' })

export type ListOrganizationAdminAccountsResponse = z.infer<
  typeof ListOrganizationAdminAccountsResponseSchema
>

export const TagMapSchema = z.record(z.string(), TagValueSchema).meta({ ref: 'TagMap' })

export type TagMap = z.infer<typeof TagMapSchema>

export const ListTagsForResourceResponseSchema = z
  .object({
    Tags: z
      .intersection(
        TagMapSchema,
        z
          .any()
          .meta({
            description:
              'The tag values that are assigned to the behavior graph. The request returns up to 50 tag values.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListTagsForResourceResponse' })

export type ListTagsForResourceResponse = z.infer<typeof ListTagsForResourceResponseSchema>

export const TagResourceResponseSchema = z.object({}).meta({ ref: 'TagResourceResponse' })

export type TagResourceResponse = z.infer<typeof TagResourceResponseSchema>

export const UntagResourceResponseSchema = z.object({}).meta({ ref: 'UntagResourceResponse' })

export type UntagResourceResponse = z.infer<typeof UntagResourceResponseSchema>

export const TagKeySchema = z
  .string()
  .regex(/^(?!aws:)[a-zA-Z+-=._:\/]+$/)
  .min(1)
  .max(128)
  .meta({ ref: 'TagKey' })

export type TagKey = z.infer<typeof TagKeySchema>

export const DatasourcePackageSchema = z
  .enum(['DETECTIVE_CORE', 'EKS_AUDIT'])
  .meta({ ref: 'DatasourcePackage' })

export type DatasourcePackage = z.infer<typeof DatasourcePackageSchema>

export const AcceptInvitationRequestSchema = z
  .object({
    GraphArn: z.intersection(
      GraphArnSchema,
      z
        .any()
        .meta({
          description:
            '<p>The ARN of the behavior graph that the member account is accepting the invitation for.</p> <p>The member account status in the behavior graph must be <code>INVITED</code>.</p>',
        }),
    ),
  })
  .meta({ ref: 'AcceptInvitationRequest' })

export type AcceptInvitationRequest = z.infer<typeof AcceptInvitationRequestSchema>

export const AccountIdExtendedListSchema = z
  .array(AccountIdSchema)
  .min(1)
  .max(200)
  .meta({ ref: 'AccountIdExtendedList' })

export type AccountIdExtendedList = z.infer<typeof AccountIdExtendedListSchema>

export const AccountListSchema = z.array(AccountSchema).min(1).max(50).meta({ ref: 'AccountList' })

export type AccountList = z.infer<typeof AccountListSchema>

export const BatchGetGraphMemberDatasourcesRequestSchema = z
  .object({
    GraphArn: z.intersection(
      GraphArnSchema,
      z.any().meta({ description: 'The ARN of the behavior graph.' }),
    ),
    AccountIds: z.intersection(
      AccountIdExtendedListSchema,
      z
        .any()
        .meta({
          description:
            'The list of Amazon Web Services accounts to get data source package information on.',
        }),
    ),
  })
  .meta({ ref: 'BatchGetGraphMemberDatasourcesRequest' })

export type BatchGetGraphMemberDatasourcesRequest = z.infer<
  typeof BatchGetGraphMemberDatasourcesRequestSchema
>

export const GraphArnListSchema = z
  .array(GraphArnSchema)
  .min(1)
  .max(50)
  .meta({ ref: 'GraphArnList' })

export type GraphArnList = z.infer<typeof GraphArnListSchema>

export const BatchGetMembershipDatasourcesRequestSchema = z
  .object({
    GraphArns: z.intersection(
      GraphArnListSchema,
      z.any().meta({ description: 'The ARN of the behavior graph.' }),
    ),
  })
  .meta({ ref: 'BatchGetMembershipDatasourcesRequest' })

export type BatchGetMembershipDatasourcesRequest = z.infer<
  typeof BatchGetMembershipDatasourcesRequestSchema
>

export const CreateGraphRequestSchema = z
  .object({
    Tags: z
      .intersection(
        TagMapSchema,
        z
          .any()
          .meta({
            description:
              'The tags to assign to the new behavior graph. You can add up to 50 tags. For each tag, you provide the tag key and the tag value. Each tag key can contain up to 128 characters. Each tag value can contain up to 256 characters.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'CreateGraphRequest' })

export type CreateGraphRequest = z.infer<typeof CreateGraphRequestSchema>

export const EmailMessageSchema = z.string().min(1).max(1000).meta({ ref: 'EmailMessage' })

export type EmailMessage = z.infer<typeof EmailMessageSchema>

export const CreateMembersRequestSchema = z
  .object({
    GraphArn: z.intersection(
      GraphArnSchema,
      z.any().meta({ description: 'The ARN of the behavior graph.' }),
    ),
    Message: z
      .intersection(
        EmailMessageSchema,
        z
          .any()
          .meta({
            description:
              'Customized message text to include in the invitation email message to the invited member accounts.',
          }),
      )
      .exactOptional(),
    DisableEmailNotification: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              '<p>if set to <code>true</code>, then the invited accounts do not receive email notifications. By default, this is set to <code>false</code>, and the invited accounts receive email notifications.</p> <p>Organization accounts in the organization behavior graph do not receive email notifications.</p>',
          }),
      )
      .exactOptional(),
    Accounts: z.intersection(
      AccountListSchema,
      z
        .any()
        .meta({
          description:
            'The list of Amazon Web Services accounts to invite or to enable. You can invite or enable up to 50 accounts at a time. For each invited account, the account list contains the account identifier and the Amazon Web Services account root user email address. For organization accounts in the organization behavior graph, the email address is not required.',
        }),
    ),
  })
  .meta({ ref: 'CreateMembersRequest' })

export type CreateMembersRequest = z.infer<typeof CreateMembersRequestSchema>

export const DatasourcePackageListSchema = z
  .array(DatasourcePackageSchema)
  .min(1)
  .max(25)
  .meta({ ref: 'DatasourcePackageList' })

export type DatasourcePackageList = z.infer<typeof DatasourcePackageListSchema>

export const DeleteGraphRequestSchema = z
  .object({
    GraphArn: z.intersection(
      GraphArnSchema,
      z.any().meta({ description: 'The ARN of the behavior graph to disable.' }),
    ),
  })
  .meta({ ref: 'DeleteGraphRequest' })

export type DeleteGraphRequest = z.infer<typeof DeleteGraphRequestSchema>

export const DeleteMembersRequestSchema = z
  .object({
    GraphArn: z.intersection(
      GraphArnSchema,
      z.any().meta({ description: 'The ARN of the behavior graph to remove members from.' }),
    ),
    AccountIds: z.intersection(
      AccountIdListSchema,
      z
        .any()
        .meta({
          description:
            'The list of Amazon Web Services account identifiers for the member accounts to remove from the behavior graph. You can remove up to 50 member accounts at a time.',
        }),
    ),
  })
  .meta({ ref: 'DeleteMembersRequest' })

export type DeleteMembersRequest = z.infer<typeof DeleteMembersRequestSchema>

export const DescribeOrganizationConfigurationRequestSchema = z
  .object({
    GraphArn: z.intersection(
      GraphArnSchema,
      z.any().meta({ description: 'The ARN of the organization behavior graph.' }),
    ),
  })
  .meta({ ref: 'DescribeOrganizationConfigurationRequest' })

export type DescribeOrganizationConfigurationRequest = z.infer<
  typeof DescribeOrganizationConfigurationRequestSchema
>

export const DisassociateMembershipRequestSchema = z
  .object({
    GraphArn: z.intersection(
      GraphArnSchema,
      z
        .any()
        .meta({
          description:
            "<p>The ARN of the behavior graph to remove the member account from.</p> <p>The member account's member status in the behavior graph must be <code>ENABLED</code>.</p>",
        }),
    ),
  })
  .meta({ ref: 'DisassociateMembershipRequest' })

export type DisassociateMembershipRequest = z.infer<typeof DisassociateMembershipRequestSchema>

export const EnableOrganizationAdminAccountRequestSchema = z
  .object({
    AccountId: z.intersection(
      AccountIdSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Web Services account identifier of the account to designate as the Detective administrator account for the organization.',
        }),
    ),
  })
  .meta({ ref: 'EnableOrganizationAdminAccountRequest' })

export type EnableOrganizationAdminAccountRequest = z.infer<
  typeof EnableOrganizationAdminAccountRequestSchema
>

export const GetMembersRequestSchema = z
  .object({
    GraphArn: z.intersection(
      GraphArnSchema,
      z
        .any()
        .meta({
          description: 'The ARN of the behavior graph for which to request the member details.',
        }),
    ),
    AccountIds: z.intersection(
      AccountIdListSchema,
      z
        .any()
        .meta({
          description:
            '<p>The list of Amazon Web Services account identifiers for the member account for which to return member details. You can request details for up to 50 member accounts at a time.</p> <p>You cannot use <code>GetMembers</code> to retrieve information about member accounts that were removed from the behavior graph.</p>',
        }),
    ),
  })
  .meta({ ref: 'GetMembersRequest' })

export type GetMembersRequest = z.infer<typeof GetMembersRequestSchema>

export const MemberResultsLimitSchema = z.int().min(1).max(200).meta({ ref: 'MemberResultsLimit' })

export type MemberResultsLimit = z.infer<typeof MemberResultsLimitSchema>

export const ListDatasourcePackagesRequestSchema = z
  .object({
    GraphArn: z.intersection(
      GraphArnSchema,
      z.any().meta({ description: 'The ARN of the behavior graph.' }),
    ),
    NextToken: z
      .intersection(
        PaginationTokenSchema,
        z
          .any()
          .meta({
            description:
              'For requests to get the next page of results, the pagination token that was returned with the previous set of results. The initial request does not include a pagination token.',
          }),
      )
      .exactOptional(),
    MaxResults: z
      .intersection(
        MemberResultsLimitSchema,
        z.any().meta({ description: 'The maximum number of results to return.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListDatasourcePackagesRequest' })

export type ListDatasourcePackagesRequest = z.infer<typeof ListDatasourcePackagesRequestSchema>

export const ListGraphsRequestSchema = z
  .object({
    NextToken: z
      .intersection(
        PaginationTokenSchema,
        z
          .any()
          .meta({
            description:
              'For requests to get the next page of results, the pagination token that was returned with the previous set of results. The initial request does not include a pagination token.',
          }),
      )
      .exactOptional(),
    MaxResults: z
      .intersection(
        MemberResultsLimitSchema,
        z
          .any()
          .meta({
            description:
              'The maximum number of graphs to return at a time. The total must be less than the overall limit on the number of results to return, which is currently 200.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListGraphsRequest' })

export type ListGraphsRequest = z.infer<typeof ListGraphsRequestSchema>

export const ListInvitationsRequestSchema = z
  .object({
    NextToken: z
      .intersection(
        PaginationTokenSchema,
        z
          .any()
          .meta({
            description:
              'For requests to retrieve the next page of results, the pagination token that was returned with the previous page of results. The initial request does not include a pagination token.',
          }),
      )
      .exactOptional(),
    MaxResults: z
      .intersection(
        MemberResultsLimitSchema,
        z
          .any()
          .meta({
            description:
              'The maximum number of behavior graph invitations to return in the response. The total must be less than the overall limit on the number of results to return, which is currently 200.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListInvitationsRequest' })

export type ListInvitationsRequest = z.infer<typeof ListInvitationsRequestSchema>

export const ListMembersRequestSchema = z
  .object({
    GraphArn: z.intersection(
      GraphArnSchema,
      z
        .any()
        .meta({
          description:
            'The ARN of the behavior graph for which to retrieve the list of member accounts.',
        }),
    ),
    NextToken: z
      .intersection(
        PaginationTokenSchema,
        z
          .any()
          .meta({
            description:
              'For requests to retrieve the next page of member account results, the pagination token that was returned with the previous page of results. The initial request does not include a pagination token.',
          }),
      )
      .exactOptional(),
    MaxResults: z
      .intersection(
        MemberResultsLimitSchema,
        z
          .any()
          .meta({
            description:
              'The maximum number of member accounts to include in the response. The total must be less than the overall limit on the number of results to return, which is currently 200.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListMembersRequest' })

export type ListMembersRequest = z.infer<typeof ListMembersRequestSchema>

export const ListOrganizationAdminAccountsRequestSchema = z
  .object({
    NextToken: z
      .intersection(
        PaginationTokenSchema,
        z
          .any()
          .meta({
            description:
              'For requests to get the next page of results, the pagination token that was returned with the previous set of results. The initial request does not include a pagination token.',
          }),
      )
      .exactOptional(),
    MaxResults: z
      .intersection(
        MemberResultsLimitSchema,
        z.any().meta({ description: 'The maximum number of results to return.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListOrganizationAdminAccountsRequest' })

export type ListOrganizationAdminAccountsRequest = z.infer<
  typeof ListOrganizationAdminAccountsRequestSchema
>

export const ListTagsForResourceRequestSchema = z
  .object({})
  .meta({ ref: 'ListTagsForResourceRequest' })

export type ListTagsForResourceRequest = z.infer<typeof ListTagsForResourceRequestSchema>

export const RejectInvitationRequestSchema = z
  .object({
    GraphArn: z.intersection(
      GraphArnSchema,
      z
        .any()
        .meta({
          description:
            "<p>The ARN of the behavior graph to reject the invitation to.</p> <p>The member account's current member status in the behavior graph must be <code>INVITED</code>.</p>",
        }),
    ),
  })
  .meta({ ref: 'RejectInvitationRequest' })

export type RejectInvitationRequest = z.infer<typeof RejectInvitationRequestSchema>

export const StartMonitoringMemberRequestSchema = z
  .object({
    GraphArn: z.intersection(
      GraphArnSchema,
      z.any().meta({ description: 'The ARN of the behavior graph.' }),
    ),
    AccountId: z.intersection(
      AccountIdSchema,
      z
        .any()
        .meta({
          description:
            '<p>The account ID of the member account to try to enable.</p> <p>The account must be an invited member account with a status of <code>ACCEPTED_BUT_DISABLED</code>. </p>',
        }),
    ),
  })
  .meta({ ref: 'StartMonitoringMemberRequest' })

export type StartMonitoringMemberRequest = z.infer<typeof StartMonitoringMemberRequestSchema>

export const TagKeyListSchema = z.array(TagKeySchema).min(1).max(50).meta({ ref: 'TagKeyList' })

export type TagKeyList = z.infer<typeof TagKeyListSchema>

export const TagResourceRequestSchema = z
  .object({
    Tags: z.intersection(
      TagMapSchema,
      z
        .any()
        .meta({
          description:
            'The tags to assign to the behavior graph. You can add up to 50 tags. For each tag, you provide the tag key and the tag value. Each tag key can contain up to 128 characters. Each tag value can contain up to 256 characters.',
        }),
    ),
  })
  .meta({ ref: 'TagResourceRequest' })

export type TagResourceRequest = z.infer<typeof TagResourceRequestSchema>

export const UntagResourceRequestSchema = z.object({}).meta({ ref: 'UntagResourceRequest' })

export type UntagResourceRequest = z.infer<typeof UntagResourceRequestSchema>

export const UpdateDatasourcePackagesRequestSchema = z
  .object({
    GraphArn: z.intersection(
      GraphArnSchema,
      z.any().meta({ description: 'The ARN of the behavior graph.' }),
    ),
    DatasourcePackages: z.intersection(
      DatasourcePackageListSchema,
      z.any().meta({ description: 'The data source package start for the behavior graph.' }),
    ),
  })
  .meta({ ref: 'UpdateDatasourcePackagesRequest' })

export type UpdateDatasourcePackagesRequest = z.infer<typeof UpdateDatasourcePackagesRequestSchema>

export const UpdateOrganizationConfigurationRequestSchema = z
  .object({
    GraphArn: z.intersection(
      GraphArnSchema,
      z.any().meta({ description: 'The ARN of the organization behavior graph.' }),
    ),
    AutoEnable: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'Indicates whether to automatically enable new organization accounts as member accounts in the organization behavior graph.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'UpdateOrganizationConfigurationRequest' })

export type UpdateOrganizationConfigurationRequest = z.infer<
  typeof UpdateOrganizationConfigurationRequestSchema
>

export const XAmzContentSha256ParamsSchema = resolver(z.string())
export const XAmzDateParamsSchema = resolver(z.string())
export const XAmzAlgorithmParamsSchema = resolver(z.string())
export const XAmzCredentialParamsSchema = resolver(z.string())
export const XAmzSecurityTokenParamsSchema = resolver(z.string())
export const XAmzSignatureParamsSchema = resolver(z.string())
export const XAmzSignedHeadersParamsSchema = resolver(z.string())

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
