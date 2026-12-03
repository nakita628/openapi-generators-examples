import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AcceptAdministratorInvitationResponseSchema,
  AcceptInvitationResponseSchema,
  AccountDetailSchema,
  AccountIdSchema,
  AccountIdsSchema,
  ArchiveFindingsResponseSchema,
  CoverageFilterCriterionListSchema,
  CoverageSortKeySchema,
  CoverageStatisticsTypeSchema,
  CreateDetectorResponseSchema,
  CreateFilterResponseSchema,
  CreateIPSetResponseSchema,
  CreateMembersResponseSchema,
  CreatePublishingDestinationResponseSchema,
  CreateSampleFindingsResponseSchema,
  CreateThreatIntelSetResponseSchema,
  CriterionSchema,
  DataSourceListSchema,
  DeleteDetectorResponseSchema,
  DeleteFilterResponseSchema,
  DeleteIPSetResponseSchema,
  DeleteMembersResponseSchema,
  DeletePublishingDestinationResponseSchema,
  DeleteThreatIntelSetResponseSchema,
  DescribeMalwareScansResponseSchema,
  DescribeOrganizationConfigurationResponseSchema,
  DescribePublishingDestinationResponseSchema,
  DetectorFeatureConfigurationSchema,
  DisassociateFromAdministratorAccountResponseSchema,
  DisassociateFromMasterAccountResponseSchema,
  DisassociateMembersResponseSchema,
  FilterCriterionListSchema,
  FindingIdSchema,
  FindingStatisticTypeSchema,
  FindingTypeSchema,
  GetAdministratorAccountResponseSchema,
  GetCoverageStatisticsResponseSchema,
  GetDetectorResponseSchema,
  GetFilterResponseSchema,
  GetFindingsResponseSchema,
  GetFindingsStatisticsResponseSchema,
  GetIPSetResponseSchema,
  GetMalwareScanSettingsResponseSchema,
  GetMasterAccountResponseSchema,
  GetMemberDetectorsResponseSchema,
  GetMembersResponseSchema,
  GetRemainingFreeTrialDaysResponseSchema,
  GetThreatIntelSetResponseSchema,
  GetUsageStatisticsResponseSchema,
  InviteMembersResponseSchema,
  KubernetesConfigurationSchema,
  ListCoverageResponseSchema,
  ListDetectorsResponseSchema,
  ListFiltersResponseSchema,
  ListFindingsResponseSchema,
  ListIPSetsResponseSchema,
  ListMembersResponseSchema,
  ListPublishingDestinationsResponseSchema,
  ListThreatIntelSetsResponseSchema,
  MalwareProtectionConfigurationSchema,
  MemberFeaturesConfigurationSchema,
  OrderBySchema,
  OrganizationFeatureConfigurationSchema,
  OrganizationKubernetesConfigurationSchema,
  OrganizationMalwareProtectionConfigurationSchema,
  OrganizationS3LogsConfigurationSchema,
  ResourceListSchema,
  S3LogsConfigurationSchema,
  ScanCriterionSchema,
  StartMonitoringMembersResponseSchema,
  StopMonitoringMembersResponseSchema,
  StringSchema,
  TagValueSchema,
  UnarchiveFindingsResponseSchema,
  UpdateDetectorResponseSchema,
  UpdateFilterResponseSchema,
  UpdateFindingsFeedbackResponseSchema,
  UpdateIPSetResponseSchema,
  UpdateMalwareScanSettingsResponseSchema,
  UpdateMemberDetectorsResponseSchema,
  UpdateOrganizationConfigurationResponseSchema,
  UpdatePublishingDestinationResponseSchema,
  UpdateThreatIntelSetResponseSchema,
  UsageFeatureListSchema,
} from '../components'

const t = initTRPC.create()

export const detectorRouter = t.router({
  getDetectorDetectorIdAdministrator: t.procedure
    .input(
      type({
        detectorId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters')),
      }),
    )
    .output(GetAdministratorAccountResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDetectorDetectorIdAdministrator: t.procedure
    .input(
      type({
        detectorId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters')),
        administratorId: type('string').describe(
          "The account ID of the GuardDuty administrator account whose invitation you're accepting.",
        ),
        invitationId: type('string').describe(
          'The value that is used to validate the administrator account to the member account.',
        ),
      }),
    )
    .output(AcceptAdministratorInvitationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDetectorDetectorIdMaster: t.procedure
    .input(
      type({
        detectorId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters')),
      }),
    )
    .output(GetMasterAccountResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDetectorDetectorIdMaster: t.procedure
    .input(
      type({
        detectorId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters')),
        masterId: type('string').describe(
          "The account ID of the GuardDuty administrator account whose invitation you're accepting.",
        ),
        invitationId: type('string').describe(
          'The value that is used to validate the administrator account to the member account.',
        ),
      }),
    )
    .output(AcceptInvitationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDetectorDetectorIdFindingsArchive: t.procedure
    .input(
      type({
        detectorId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters')),
        findingIds: type(type(FindingIdSchema).array())
          .and(type('0 <= unknown[] <= 50'))
          .describe('The IDs of the findings that you want to archive.'),
      }),
    )
    .output(ArchiveFindingsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDetector: t.procedure
    .input(
      type({
        'maxResults?': 'number.integer >= 1 & number.integer <= 50',
        'nextToken?': 'string',
        'MaxResults?': 'string',
        'NextToken?': 'string',
      }),
    )
    .output(ListDetectorsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDetector: t.procedure
    .input(
      type({
        enable: type('boolean').describe(
          'A Boolean value that specifies whether the detector is to be enabled.',
        ),
        'clientToken?': type('string')
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('The idempotency token for the create request.'),
        'findingPublishingFrequency?': type(
          "'FIFTEEN_MINUTES' | 'ONE_HOUR' | 'SIX_HOURS'",
        ).describe('A value that specifies how frequently updated findings are exported.'),
        'dataSources?': type({
          'S3Logs?': type(S3LogsConfigurationSchema).and(
            type('unknown').describe(
              'Describes whether S3 data event logs are enabled as a data source.',
            ),
          ),
          'Kubernetes?': type(KubernetesConfigurationSchema).and(
            type('unknown').describe(
              'Describes whether any Kubernetes logs are enabled as data sources.',
            ),
          ),
          'MalwareProtection?': type(MalwareProtectionConfigurationSchema).and(
            type('unknown').describe(
              'Describes whether Malware Protection is enabled as a data source.',
            ),
          ),
        }).describe('Contains information about which data sources are enabled.'),
        'tags?': type({ '[string]': TagValueSchema }).describe(
          'The tags to be added to a new detector resource.',
        ),
        'features?': type(DetectorFeatureConfigurationSchema)
          .array()
          .describe('A list of features that will be configured for the detector.'),
      }),
    )
    .output(CreateDetectorResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDetectorDetectorIdFilter: t.procedure
    .input(
      type({
        detectorId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters')),
        'maxResults?': 'number.integer >= 1 & number.integer <= 50',
        'nextToken?': 'string',
        'MaxResults?': 'string',
        'NextToken?': 'string',
      }),
    )
    .output(ListFiltersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDetectorDetectorIdFilter: t.procedure
    .input(
      type({
        detectorId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters')),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe(
            'The name of the filter. Valid characters include period (.), underscore (_), dash (-), and alphanumeric characters. A whitespace is considered to be an invalid character.',
          ),
        'description?': type('string')
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'))
          .describe(
            'The description of the filter. Valid characters include alphanumeric characters, and special characters such as hyphen, period, colon, underscore, parentheses (<code>{ }</code>, <code>[ ]</code>, and <code>( )</code>), forward slash, horizontal tab, vertical tab, newline, form feed, return, and whitespace.',
          ),
        'action?': type("'NOOP' | 'ARCHIVE'").describe(
          'Specifies the action that is to be applied to the findings that match the filter.',
        ),
        'rank?': type('number.integer >= 1 & number.integer <= 100').describe(
          'Specifies the position of the filter in the list of current filters. Also specifies the order in which this filter is applied to the findings.',
        ),
        findingCriteria: type({
          'Criterion?': type(CriterionSchema).and(
            type('unknown').describe(
              'Represents a map of finding properties that match specified conditions and values when querying findings.',
            ),
          ),
        }).describe('Contains information about the criteria used for querying findings.'),
        'clientToken?': type('string')
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('The idempotency token for the create request.'),
        'tags?': type({ '[string]': TagValueSchema }).describe(
          'The tags to be added to a new filter resource.',
        ),
      }),
    )
    .output(CreateFilterResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDetectorDetectorIdIpset: t.procedure
    .input(
      type({
        detectorId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters')),
        'maxResults?': 'number.integer >= 1 & number.integer <= 50',
        'nextToken?': 'string',
        'MaxResults?': 'string',
        'NextToken?': 'string',
      }),
    )
    .output(ListIPSetsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDetectorDetectorIdIpset: t.procedure
    .input(
      type({
        detectorId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters')),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters'))
          .describe(
            '<p>The user-friendly name to identify the IPSet.</p> <p> Allowed characters are alphanumeric, whitespace, dash (-), and underscores (_).</p>',
          ),
        format: type(
          "'TXT' | 'STIX' | 'OTX_CSV' | 'ALIEN_VAULT' | 'PROOF_POINT' | 'FIRE_EYE'",
        ).describe('The format of the file that contains the IPSet.'),
        location: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters'))
          .describe('The URI of the file that contains the IPSet. '),
        activate: type('boolean').describe(
          'A Boolean value that indicates whether GuardDuty is to start using the uploaded IPSet.',
        ),
        'clientToken?': type('string')
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('The idempotency token for the create request.'),
        'tags?': type({ '[string]': TagValueSchema }).describe(
          'The tags to be added to a new IP set resource.',
        ),
      }),
    )
    .output(CreateIPSetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDetectorDetectorIdMember: t.procedure
    .input(
      type({
        detectorId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters')),
        'maxResults?': 'number.integer >= 1 & number.integer <= 50',
        'nextToken?': 'string',
        'onlyAssociated?': 'string',
        'MaxResults?': 'string',
        'NextToken?': 'string',
      }),
    )
    .output(ListMembersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDetectorDetectorIdMember: t.procedure
    .input(
      type({
        detectorId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters')),
        accountDetails: type(type(AccountDetailSchema).array())
          .and(type('1 <= unknown[] <= 50'))
          .describe(
            'A list of account ID and email address pairs of the accounts that you want to associate with the GuardDuty administrator account.',
          ),
      }),
    )
    .output(CreateMembersResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDetectorDetectorIdPublishingDestination: t.procedure
    .input(
      type({
        detectorId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters')),
        'maxResults?': 'number.integer >= 1 & number.integer <= 50',
        'nextToken?': 'string',
        'MaxResults?': 'string',
        'NextToken?': 'string',
      }),
    )
    .output(ListPublishingDestinationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDetectorDetectorIdPublishingDestination: t.procedure
    .input(
      type({
        detectorId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters')),
        destinationType: type("'S3'").describe(
          'The type of resource for the publishing destination. Currently only Amazon S3 buckets are supported.',
        ),
        destinationProperties: type({
          'DestinationArn?': type(StringSchema).and(
            type('unknown').describe(
              '<p>The ARN of the resource to publish to.</p> <p>To specify an S3 bucket folder use the following format: <code>arn:aws:s3:::DOC-EXAMPLE-BUCKET/myFolder/</code> </p>',
            ),
          ),
          'KmsKeyArn?': type(StringSchema).and(
            type('unknown').describe('The ARN of the KMS key to use for encryption.'),
          ),
        }).describe(
          'Contains the Amazon Resource Name (ARN) of the resource to publish to, such as an S3 bucket, and the ARN of the KMS key to use to encrypt published findings.',
        ),
        'clientToken?': type('string')
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('The idempotency token for the request.'),
      }),
    )
    .output(CreatePublishingDestinationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDetectorDetectorIdFindingsCreate: t.procedure
    .input(
      type({
        detectorId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters')),
        'findingTypes?': type(type(FindingTypeSchema).array())
          .and(type('0 <= unknown[] <= 50'))
          .describe('The types of sample findings to generate.'),
      }),
    )
    .output(CreateSampleFindingsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDetectorDetectorIdThreatintelset: t.procedure
    .input(
      type({
        detectorId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters')),
        'maxResults?': 'number.integer >= 1 & number.integer <= 50',
        'nextToken?': 'string',
        'MaxResults?': 'string',
        'NextToken?': 'string',
      }),
    )
    .output(ListThreatIntelSetsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDetectorDetectorIdThreatintelset: t.procedure
    .input(
      type({
        detectorId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters')),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters'))
          .describe(
            'A user-friendly ThreatIntelSet name displayed in all findings that are generated by activity that involves IP addresses included in this ThreatIntelSet.',
          ),
        format: type(
          "'TXT' | 'STIX' | 'OTX_CSV' | 'ALIEN_VAULT' | 'PROOF_POINT' | 'FIRE_EYE'",
        ).describe('The format of the file that contains the ThreatIntelSet.'),
        location: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters'))
          .describe('The URI of the file that contains the ThreatIntelSet. '),
        activate: type('boolean').describe(
          'A Boolean value that indicates whether GuardDuty is to start using the uploaded ThreatIntelSet.',
        ),
        'clientToken?': type('string')
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('The idempotency token for the create request.'),
        'tags?': type({ '[string]': TagValueSchema }).describe(
          'The tags to be added to a new threat list resource.',
        ),
      }),
    )
    .output(CreateThreatIntelSetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDetectorDetectorId: t.procedure
    .input(
      type({
        detectorId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters')),
      }),
    )
    .output(GetDetectorResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDetectorDetectorId: t.procedure
    .input(
      type({
        detectorId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters')),
        'enable?': type('boolean').describe(
          'Specifies whether the detector is enabled or not enabled.',
        ),
        'findingPublishingFrequency?': type(
          "'FIFTEEN_MINUTES' | 'ONE_HOUR' | 'SIX_HOURS'",
        ).describe(
          'An enum value that specifies how frequently findings are exported, such as to CloudWatch Events.',
        ),
        'dataSources?': type({
          'S3Logs?': type(S3LogsConfigurationSchema).and(
            type('unknown').describe(
              'Describes whether S3 data event logs are enabled as a data source.',
            ),
          ),
          'Kubernetes?': type(KubernetesConfigurationSchema).and(
            type('unknown').describe(
              'Describes whether any Kubernetes logs are enabled as data sources.',
            ),
          ),
          'MalwareProtection?': type(MalwareProtectionConfigurationSchema).and(
            type('unknown').describe(
              'Describes whether Malware Protection is enabled as a data source.',
            ),
          ),
        }).describe('Contains information about which data sources are enabled.'),
        'features?': type(DetectorFeatureConfigurationSchema)
          .array()
          .describe('Provides the features that will be updated for the detector.'),
      }),
    )
    .output(UpdateDetectorResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDetectorDetectorId: t.procedure
    .input(
      type({
        detectorId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters')),
      }),
    )
    .output(DeleteDetectorResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDetectorDetectorIdFilterFilterName: t.procedure
    .input(
      type({
        detectorId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters')),
        filterName: 'string',
      }),
    )
    .output(GetFilterResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDetectorDetectorIdFilterFilterName: t.procedure
    .input(
      type({
        detectorId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters')),
        filterName: 'string',
        'description?': type('string')
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'))
          .describe(
            'The description of the filter. Valid characters include alphanumeric characters, and special characters such as hyphen, period, colon, underscore, parentheses (<code>{ }</code>, <code>[ ]</code>, and <code>( )</code>), forward slash, horizontal tab, vertical tab, newline, form feed, return, and whitespace.',
          ),
        'action?': type("'NOOP' | 'ARCHIVE'").describe(
          'Specifies the action that is to be applied to the findings that match the filter.',
        ),
        'rank?': type('number.integer >= 1 & number.integer <= 100').describe(
          'Specifies the position of the filter in the list of current filters. Also specifies the order in which this filter is applied to the findings.',
        ),
        'findingCriteria?': type({
          'Criterion?': type(CriterionSchema).and(
            type('unknown').describe(
              'Represents a map of finding properties that match specified conditions and values when querying findings.',
            ),
          ),
        }).describe('Contains information about the criteria used for querying findings.'),
      }),
    )
    .output(UpdateFilterResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDetectorDetectorIdFilterFilterName: t.procedure
    .input(
      type({
        detectorId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters')),
        filterName: 'string',
      }),
    )
    .output(DeleteFilterResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDetectorDetectorIdIpsetIpSetId: t.procedure
    .input(
      type({
        detectorId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters')),
        ipSetId: 'string',
      }),
    )
    .output(GetIPSetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDetectorDetectorIdIpsetIpSetId: t.procedure
    .input(
      type({
        detectorId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters')),
        ipSetId: 'string',
        'name?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters'))
          .describe('The unique ID that specifies the IPSet that you want to update.'),
        'location?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters'))
          .describe('The updated URI of the file that contains the IPSet. '),
        'activate?': type('boolean').describe(
          'The updated Boolean value that specifies whether the IPSet is active or not.',
        ),
      }),
    )
    .output(UpdateIPSetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDetectorDetectorIdIpsetIpSetId: t.procedure
    .input(
      type({
        detectorId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters')),
        ipSetId: 'string',
      }),
    )
    .output(DeleteIPSetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDetectorDetectorIdMemberDelete: t.procedure
    .input(
      type({
        detectorId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters')),
        accountIds: type(type(AccountIdSchema).array())
          .and(type('1 <= unknown[] <= 50'))
          .describe(
            'A list of account IDs of the GuardDuty member accounts that you want to delete.',
          ),
      }),
    )
    .output(DeleteMembersResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDetectorDetectorIdPublishingDestinationDestinationId: t.procedure
    .input(
      type({
        detectorId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters')),
        destinationId: 'string',
      }),
    )
    .output(DescribePublishingDestinationResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDetectorDetectorIdPublishingDestinationDestinationId: t.procedure
    .input(
      type({
        detectorId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters')),
        destinationId: 'string',
        'destinationProperties?': type({
          'DestinationArn?': type(StringSchema).and(
            type('unknown').describe(
              '<p>The ARN of the resource to publish to.</p> <p>To specify an S3 bucket folder use the following format: <code>arn:aws:s3:::DOC-EXAMPLE-BUCKET/myFolder/</code> </p>',
            ),
          ),
          'KmsKeyArn?': type(StringSchema).and(
            type('unknown').describe('The ARN of the KMS key to use for encryption.'),
          ),
        }).describe(
          'Contains the Amazon Resource Name (ARN) of the resource to publish to, such as an S3 bucket, and the ARN of the KMS key to use to encrypt published findings.',
        ),
      }),
    )
    .output(UpdatePublishingDestinationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDetectorDetectorIdPublishingDestinationDestinationId: t.procedure
    .input(
      type({
        detectorId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters')),
        destinationId: 'string',
      }),
    )
    .output(DeletePublishingDestinationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDetectorDetectorIdThreatintelsetThreatIntelSetId: t.procedure
    .input(
      type({
        detectorId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters')),
        threatIntelSetId: 'string',
      }),
    )
    .output(GetThreatIntelSetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDetectorDetectorIdThreatintelsetThreatIntelSetId: t.procedure
    .input(
      type({
        detectorId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters')),
        threatIntelSetId: 'string',
        'name?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters'))
          .describe('The unique ID that specifies the ThreatIntelSet that you want to update.'),
        'location?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters'))
          .describe('The updated URI of the file that contains the ThreateIntelSet.'),
        'activate?': type('boolean').describe(
          'The updated Boolean value that specifies whether the ThreateIntelSet is active or not.',
        ),
      }),
    )
    .output(UpdateThreatIntelSetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDetectorDetectorIdThreatintelsetThreatIntelSetId: t.procedure
    .input(
      type({
        detectorId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters')),
        threatIntelSetId: 'string',
      }),
    )
    .output(DeleteThreatIntelSetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDetectorDetectorIdMalwareScans: t.procedure
    .input(
      type({
        detectorId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters')),
        'MaxResults?': 'string',
        'NextToken?': 'string',
        'nextToken?': type('string').describe(
          'You can use this parameter when paginating results. Set the value of this parameter to null on your first call to the list action. For subsequent calls to the action, fill nextToken in the request with the value of NextToken from the previous response to continue listing data.',
        ),
        'maxResults?': type('number.integer >= 1 & number.integer <= 50').describe(
          'You can use this parameter to indicate the maximum number of items that you want in the response. The default value is 50. The maximum value is 50.',
        ),
        'filterCriteria?': type({
          'FilterCriterion?': type(FilterCriterionListSchema).and(
            type('unknown').describe(
              'Represents a condition that when matched will be added to the response of the operation.',
            ),
          ),
        }).describe(
          'Represents the criteria to be used in the filter for describing scan entries.',
        ),
        'sortCriteria?': type({
          'AttributeName?': type(StringSchema).and(
            type('unknown').describe(
              'Represents the finding attribute, such as <code>accountId</code>, that sorts the findings.',
            ),
          ),
          'OrderBy?': type(OrderBySchema).and(
            type('unknown').describe('The order by which the sorted findings are to be displayed.'),
          ),
        }).describe('Contains information about the criteria used for sorting findings.'),
      }),
    )
    .output(DescribeMalwareScansResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDetectorDetectorIdAdmin: t.procedure
    .input(
      type({
        detectorId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters')),
        'maxResults?': 'number.integer >= 1 & number.integer <= 50',
        'nextToken?': 'string',
        'MaxResults?': 'string',
        'NextToken?': 'string',
      }),
    )
    .output(DescribeOrganizationConfigurationResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDetectorDetectorIdAdmin: t.procedure
    .input(
      type({
        detectorId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters')),
        'autoEnable?': type('boolean').describe(
          '<p>Indicates whether to automatically enable member accounts in the organization.</p> <p>Even though this is still supported, we recommend using <code>AutoEnableOrganizationMembers</code> to achieve the similar results.</p>',
        ),
        'dataSources?': type({
          'S3Logs?': type(OrganizationS3LogsConfigurationSchema).and(
            type('unknown').describe(
              'Describes whether S3 data event logs are enabled for new members of the organization.',
            ),
          ),
          'Kubernetes?': type(OrganizationKubernetesConfigurationSchema).and(
            type('unknown').describe(
              'Describes the configuration of Kubernetes data sources for new members of the organization.',
            ),
          ),
          'MalwareProtection?': type(OrganizationMalwareProtectionConfigurationSchema).and(
            type('unknown').describe(
              'Describes the configuration of Malware Protection for new members of the organization.',
            ),
          ),
        }).describe(
          'An object that contains information on which data sources will be configured to be automatically enabled for new members within the organization.',
        ),
        'features?': type(OrganizationFeatureConfigurationSchema)
          .array()
          .describe('A list of features that will be configured for the organization.'),
        'autoEnableOrganizationMembers?': type("'NEW' | 'ALL' | 'NONE'").describe(
          '<p>Indicates the auto-enablement configuration of GuardDuty for the member accounts in the organization. </p> <ul> <li> <p> <code>NEW</code>: Indicates that when a new account joins the organization, they will have GuardDuty enabled automatically. </p> </li> <li> <p> <code>ALL</code>: Indicates that all accounts in the Amazon Web Services Organization have GuardDuty enabled automatically. This includes <code>NEW</code> accounts that join the organization and accounts that may have been suspended or removed from the organization in GuardDuty.</p> </li> <li> <p> <code>NONE</code>: Indicates that GuardDuty will not be automatically enabled for any accounts in the organization. GuardDuty must be managed for each account individually by the administrator.</p> </li> </ul>',
        ),
      }),
    )
    .output(UpdateOrganizationConfigurationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDetectorDetectorIdAdministratorDisassociate: t.procedure
    .input(
      type({
        detectorId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters')),
      }),
    )
    .output(DisassociateFromAdministratorAccountResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDetectorDetectorIdMasterDisassociate: t.procedure
    .input(
      type({
        detectorId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters')),
      }),
    )
    .output(DisassociateFromMasterAccountResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDetectorDetectorIdMemberDisassociate: t.procedure
    .input(
      type({
        detectorId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters')),
        accountIds: type(type(AccountIdSchema).array())
          .and(type('1 <= unknown[] <= 50'))
          .describe(
            'A list of account IDs of the GuardDuty member accounts that you want to disassociate from the administrator account.',
          ),
      }),
    )
    .output(DisassociateMembersResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDetectorDetectorIdCoverageStatistics: t.procedure
    .input(
      type({
        detectorId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters')),
        'filterCriteria?': type({
          'FilterCriterion?': type(CoverageFilterCriterionListSchema).and(
            type('unknown').describe(
              'Represents a condition that when matched will be added to the response of the operation.',
            ),
          ),
        }).describe('Represents the criteria used in the filter.'),
        statisticsType: type(CoverageStatisticsTypeSchema)
          .array()
          .describe('Represents the statistics type used to aggregate the coverage details.'),
      }),
    )
    .output(GetCoverageStatisticsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDetectorDetectorIdFindingsGet: t.procedure
    .input(
      type({
        detectorId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters')),
        findingIds: type(type(FindingIdSchema).array())
          .and(type('0 <= unknown[] <= 50'))
          .describe('The IDs of the findings that you want to retrieve.'),
        'sortCriteria?': type({
          'AttributeName?': type(StringSchema).and(
            type('unknown').describe(
              'Represents the finding attribute, such as <code>accountId</code>, that sorts the findings.',
            ),
          ),
          'OrderBy?': type(OrderBySchema).and(
            type('unknown').describe('The order by which the sorted findings are to be displayed.'),
          ),
        }).describe('Contains information about the criteria used for sorting findings.'),
      }),
    )
    .output(GetFindingsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDetectorDetectorIdFindingsStatistics: t.procedure
    .input(
      type({
        detectorId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters')),
        findingStatisticTypes: type(type(FindingStatisticTypeSchema).array())
          .and(type('0 <= unknown[] <= 10'))
          .describe('The types of finding statistics to retrieve.'),
        'findingCriteria?': type({
          'Criterion?': type(CriterionSchema).and(
            type('unknown').describe(
              'Represents a map of finding properties that match specified conditions and values when querying findings.',
            ),
          ),
        }).describe('Contains information about the criteria used for querying findings.'),
      }),
    )
    .output(GetFindingsStatisticsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDetectorDetectorIdMalwareScanSettings: t.procedure
    .input(
      type({
        detectorId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters')),
      }),
    )
    .output(GetMalwareScanSettingsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDetectorDetectorIdMalwareScanSettings: t.procedure
    .input(
      type({
        detectorId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters')),
        'scanResourceCriteria?': type({
          'Include?': type(ScanCriterionSchema).and(
            type('unknown').describe(
              'Represents condition that when matched will allow a malware scan for a certain resource.',
            ),
          ),
          'Exclude?': type(ScanCriterionSchema).and(
            type('unknown').describe(
              'Represents condition that when matched will prevent a malware scan for a certain resource.',
            ),
          ),
        }).describe(
          'Contains information about criteria used to filter resources before triggering malware scan.',
        ),
        'ebsSnapshotPreservation?': type("'NO_RETENTION' | 'RETENTION_WITH_FINDING'").describe(
          'An enum value representing possible snapshot preservation settings.',
        ),
      }),
    )
    .output(UpdateMalwareScanSettingsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDetectorDetectorIdMemberDetectorGet: t.procedure
    .input(
      type({
        detectorId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters')),
        accountIds: type(type(AccountIdSchema).array())
          .and(type('1 <= unknown[] <= 50'))
          .describe('The account ID of the member account.'),
      }),
    )
    .output(GetMemberDetectorsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDetectorDetectorIdMemberGet: t.procedure
    .input(
      type({
        detectorId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters')),
        accountIds: type(type(AccountIdSchema).array())
          .and(type('1 <= unknown[] <= 50'))
          .describe(
            'A list of account IDs of the GuardDuty member accounts that you want to describe.',
          ),
      }),
    )
    .output(GetMembersResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDetectorDetectorIdFreeTrialDaysRemaining: t.procedure
    .input(
      type({
        detectorId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters')),
        'accountIds?': type(type(AccountIdSchema).array())
          .and(type('1 <= unknown[] <= 50'))
          .describe('A list of account identifiers of the GuardDuty member account.'),
      }),
    )
    .output(GetRemainingFreeTrialDaysResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDetectorDetectorIdUsageStatistics: t.procedure
    .input(
      type({
        detectorId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters')),
        'MaxResults?': 'string',
        'NextToken?': 'string',
        usageStatisticsType: type(
          "'SUM_BY_ACCOUNT' | 'SUM_BY_DATA_SOURCE' | 'SUM_BY_RESOURCE' | 'TOP_RESOURCES' | 'SUM_BY_FEATURES'",
        ).describe('The type of usage statistics to retrieve.'),
        usageCriteria: type({
          'AccountIds?': type(AccountIdsSchema).and(
            type('unknown').describe('The account IDs to aggregate usage statistics from.'),
          ),
          'DataSources?': type(DataSourceListSchema).and(
            type('unknown').describe(
              'The data sources to aggregate usage statistics from.This parameter is deprecated, use Features instead',
            ),
          ),
          'Resources?': type(ResourceListSchema).and(
            type('unknown').describe(
              'The resources to aggregate usage statistics from. Only accepts exact resource names.',
            ),
          ),
          'Features?': type(UsageFeatureListSchema).and(
            type('unknown').describe('The features to aggregate usage statistics from.'),
          ),
        }).describe('Contains information about the criteria used to query usage statistics.'),
        'unit?': type('string').describe(
          'The currency unit you would like to view your usage statistics in. Current valid values are USD.',
        ),
        'maxResults?': type('number.integer >= 1 & number.integer <= 50').describe(
          'The maximum number of results to return in the response.',
        ),
        'nextToken?': type('string').describe(
          'A token to use for paginating results that are returned in the response. Set the value of this parameter to null for the first request to a list action. For subsequent calls, use the NextToken value returned from the previous request to continue listing results after the first page.',
        ),
      }),
    )
    .output(GetUsageStatisticsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDetectorDetectorIdMemberInvite: t.procedure
    .input(
      type({
        detectorId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters')),
        accountIds: type(type(AccountIdSchema).array())
          .and(type('1 <= unknown[] <= 50'))
          .describe(
            'A list of account IDs of the accounts that you want to invite to GuardDuty as members.',
          ),
        'disableEmailNotification?': type('boolean').describe(
          'A Boolean value that specifies whether you want to disable email notification to the accounts that you are inviting to GuardDuty as members.',
        ),
        'message?': type('string').describe(
          "The invitation message that you want to send to the accounts that you're inviting to GuardDuty as members.",
        ),
      }),
    )
    .output(InviteMembersResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDetectorDetectorIdCoverage: t.procedure
    .input(
      type({
        detectorId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters')),
        'MaxResults?': 'string',
        'NextToken?': 'string',
        'nextToken?': type('string').describe(
          'A token to use for paginating results that are returned in the response. Set the value of this parameter to null for the first request to a list action. For subsequent calls, use the NextToken value returned from the previous request to continue listing results after the first page.',
        ),
        'maxResults?': type('number.integer >= 1 & number.integer <= 50').describe(
          'The maximum number of results to return in the response.',
        ),
        'filterCriteria?': type({
          'FilterCriterion?': type(CoverageFilterCriterionListSchema).and(
            type('unknown').describe(
              'Represents a condition that when matched will be added to the response of the operation.',
            ),
          ),
        }).describe('Represents the criteria used in the filter.'),
        'sortCriteria?': type({
          'AttributeName?': type(CoverageSortKeySchema).and(
            type('unknown').describe(
              'Represents the field name used to sort the coverage details.',
            ),
          ),
          'OrderBy?': type(OrderBySchema).and(
            type('unknown').describe('The order in which the sorted findings are to be displayed.'),
          ),
        }).describe('Information about the sorting criteria used in the coverage statistics.'),
      }),
    )
    .output(ListCoverageResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDetectorDetectorIdFindings: t.procedure
    .input(
      type({
        detectorId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters')),
        'MaxResults?': 'string',
        'NextToken?': 'string',
        'findingCriteria?': type({
          'Criterion?': type(CriterionSchema).and(
            type('unknown').describe(
              'Represents a map of finding properties that match specified conditions and values when querying findings.',
            ),
          ),
        }).describe('Contains information about the criteria used for querying findings.'),
        'sortCriteria?': type({
          'AttributeName?': type(StringSchema).and(
            type('unknown').describe(
              'Represents the finding attribute, such as <code>accountId</code>, that sorts the findings.',
            ),
          ),
          'OrderBy?': type(OrderBySchema).and(
            type('unknown').describe('The order by which the sorted findings are to be displayed.'),
          ),
        }).describe('Contains information about the criteria used for sorting findings.'),
        'maxResults?': type('number.integer >= 1 & number.integer <= 50').describe(
          'You can use this parameter to indicate the maximum number of items you want in the response. The default value is 50. The maximum value is 50.',
        ),
        'nextToken?': type('string').describe(
          'You can use this parameter when paginating results. Set the value of this parameter to null on your first call to the list action. For subsequent calls to the action, fill nextToken in the request with the value of NextToken from the previous response to continue listing data.',
        ),
      }),
    )
    .output(ListFindingsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDetectorDetectorIdMemberStart: t.procedure
    .input(
      type({
        detectorId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters')),
        accountIds: type(type(AccountIdSchema).array())
          .and(type('1 <= unknown[] <= 50'))
          .describe('A list of account IDs of the GuardDuty member accounts to start monitoring.'),
      }),
    )
    .output(StartMonitoringMembersResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDetectorDetectorIdMemberStop: t.procedure
    .input(
      type({
        detectorId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters')),
        accountIds: type(type(AccountIdSchema).array())
          .and(type('1 <= unknown[] <= 50'))
          .describe('A list of account IDs for the member accounts to stop monitoring.'),
      }),
    )
    .output(StopMonitoringMembersResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDetectorDetectorIdFindingsUnarchive: t.procedure
    .input(
      type({
        detectorId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters')),
        findingIds: type(type(FindingIdSchema).array())
          .and(type('0 <= unknown[] <= 50'))
          .describe('The IDs of the findings to unarchive.'),
      }),
    )
    .output(UnarchiveFindingsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDetectorDetectorIdFindingsFeedback: t.procedure
    .input(
      type({
        detectorId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters')),
        findingIds: type(type(FindingIdSchema).array())
          .and(type('0 <= unknown[] <= 50'))
          .describe('The IDs of the findings that you want to mark as useful or not useful.'),
        feedback: type("'USEFUL' | 'NOT_USEFUL'").describe('The feedback for the finding.'),
        'comments?': type('string').describe('Additional feedback about the GuardDuty findings.'),
      }),
    )
    .output(UpdateFindingsFeedbackResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDetectorDetectorIdMemberDetectorUpdate: t.procedure
    .input(
      type({
        detectorId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters')),
        accountIds: type(type(AccountIdSchema).array())
          .and(type('1 <= unknown[] <= 50'))
          .describe('A list of member account IDs to be updated.'),
        'dataSources?': type({
          'S3Logs?': type(S3LogsConfigurationSchema).and(
            type('unknown').describe(
              'Describes whether S3 data event logs are enabled as a data source.',
            ),
          ),
          'Kubernetes?': type(KubernetesConfigurationSchema).and(
            type('unknown').describe(
              'Describes whether any Kubernetes logs are enabled as data sources.',
            ),
          ),
          'MalwareProtection?': type(MalwareProtectionConfigurationSchema).and(
            type('unknown').describe(
              'Describes whether Malware Protection is enabled as a data source.',
            ),
          ),
        }).describe('Contains information about which data sources are enabled.'),
        'features?': type(MemberFeaturesConfigurationSchema)
          .array()
          .describe('A list of features that will be updated for the specified member accounts.'),
      }),
    )
    .output(UpdateMemberDetectorsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
