import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  AcceptAdministratorInvitationResponseSchema,
  BadRequestExceptionSchema,
  InternalServerErrorExceptionSchema,
  AcceptInvitationResponseSchema,
  ArchiveFindingsResponseSchema,
  FindingIdSchema,
  CreateDetectorResponseSchema,
  S3LogsConfigurationSchema,
  KubernetesConfigurationSchema,
  MalwareProtectionConfigurationSchema,
  TagValueSchema,
  DetectorFeatureConfigurationSchema,
  CreateFilterResponseSchema,
  CriterionSchema,
  CreateIPSetResponseSchema,
  CreateMembersResponseSchema,
  AccountDetailSchema,
  CreatePublishingDestinationResponseSchema,
  StringSchema,
  CreateSampleFindingsResponseSchema,
  FindingTypeSchema,
  CreateThreatIntelSetResponseSchema,
  AccountIdSchema,
  DeleteDetectorResponseSchema,
  DeleteFilterResponseSchema,
  DeleteIPSetResponseSchema,
  DeleteMembersResponseSchema,
  DeletePublishingDestinationResponseSchema,
  DeleteThreatIntelSetResponseSchema,
  DescribeMalwareScansResponseSchema,
  FilterCriterionListSchema,
  OrderBySchema,
  DescribeOrganizationConfigurationResponseSchema,
  DescribePublishingDestinationResponseSchema,
  DisassociateFromAdministratorAccountResponseSchema,
  DisassociateFromMasterAccountResponseSchema,
  DisassociateMembersResponseSchema,
  GetAdministratorAccountResponseSchema,
  GetCoverageStatisticsResponseSchema,
  CoverageFilterCriterionListSchema,
  CoverageStatisticsTypeSchema,
  GetDetectorResponseSchema,
  GetFilterResponseSchema,
  GetFindingsResponseSchema,
  GetFindingsStatisticsResponseSchema,
  FindingStatisticTypeSchema,
  GetIPSetResponseSchema,
  GetMalwareScanSettingsResponseSchema,
  GetMasterAccountResponseSchema,
  GetMemberDetectorsResponseSchema,
  GetMembersResponseSchema,
  GetRemainingFreeTrialDaysResponseSchema,
  GetThreatIntelSetResponseSchema,
  GetUsageStatisticsResponseSchema,
  AccountIdsSchema,
  DataSourceListSchema,
  ResourceListSchema,
  UsageFeatureListSchema,
  InviteMembersResponseSchema,
  ListCoverageResponseSchema,
  CoverageSortKeySchema,
  ListDetectorsResponseSchema,
  ListFiltersResponseSchema,
  ListFindingsResponseSchema,
  ListIPSetsResponseSchema,
  ListMembersResponseSchema,
  ListPublishingDestinationsResponseSchema,
  ListThreatIntelSetsResponseSchema,
  StartMonitoringMembersResponseSchema,
  StopMonitoringMembersResponseSchema,
  UnarchiveFindingsResponseSchema,
  UpdateDetectorResponseSchema,
  UpdateFilterResponseSchema,
  UpdateFindingsFeedbackResponseSchema,
  UpdateIPSetResponseSchema,
  UpdateMalwareScanSettingsResponseSchema,
  ScanCriterionSchema,
  UpdateMemberDetectorsResponseSchema,
  MemberFeaturesConfigurationSchema,
  UpdateOrganizationConfigurationResponseSchema,
  OrganizationS3LogsConfigurationSchema,
  OrganizationKubernetesConfigurationSchema,
  OrganizationMalwareProtectionConfigurationSchema,
  OrganizationFeatureConfigurationSchema,
  UpdatePublishingDestinationResponseSchema,
  UpdateThreatIntelSetResponseSchema,
} from '../components'

export const detectorHandler = new Hono()
  .get(
    '/detector/:detectorId/administrator',
    describeRoute({
      operationId: 'GetAdministratorAccount',
      description:
        'Provides the details for the GuardDuty administrator account associated with the current GuardDuty member account.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(GetAdministratorAccountResponseSchema) },
          },
        },
        '480': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '481': {
          description: 'InternalServerErrorException',
          content: { 'application/json': { schema: resolver(InternalServerErrorExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ detectorId: z.string().min(1).max(300) })),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/detector/:detectorId/administrator',
    describeRoute({
      operationId: 'AcceptAdministratorInvitation',
      description:
        'Accepts the invitation to be a member account and get monitored by a GuardDuty administrator account that sent the invitation.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(AcceptAdministratorInvitationResponseSchema) },
          },
        },
        '480': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '481': {
          description: 'InternalServerErrorException',
          content: { 'application/json': { schema: resolver(InternalServerErrorExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ detectorId: z.string().min(1).max(300) })),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        administratorId: z
          .string()
          .meta({
            description:
              "The account ID of the GuardDuty administrator account whose invitation you're accepting.",
          }),
        invitationId: z
          .string()
          .meta({
            description:
              'The value that is used to validate the administrator account to the member account.',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/detector/:detectorId/master',
    describeRoute({
      deprecated: true,
      operationId: 'GetMasterAccount',
      description:
        'Provides the details for the GuardDuty administrator account associated with the current GuardDuty member account.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(GetMasterAccountResponseSchema) } },
        },
        '480': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '481': {
          description: 'InternalServerErrorException',
          content: { 'application/json': { schema: resolver(InternalServerErrorExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ detectorId: z.string().min(1).max(300) })),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/detector/:detectorId/master',
    describeRoute({
      deprecated: true,
      operationId: 'AcceptInvitation',
      description: 'Accepts the invitation to be monitored by a GuardDuty administrator account.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(AcceptInvitationResponseSchema) } },
        },
        '480': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '481': {
          description: 'InternalServerErrorException',
          content: { 'application/json': { schema: resolver(InternalServerErrorExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ detectorId: z.string().min(1).max(300) })),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        masterId: z
          .string()
          .meta({
            description:
              "The account ID of the GuardDuty administrator account whose invitation you're accepting.",
          }),
        invitationId: z
          .string()
          .meta({
            description:
              'The value that is used to validate the administrator account to the member account.',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/detector/:detectorId/findings/archive',
    describeRoute({
      operationId: 'ArchiveFindings',
      description:
        "<p>Archives GuardDuty findings that are specified by the list of finding IDs.</p> <note> <p>Only the administrator account can archive findings. Member accounts don't have permission to archive findings from their accounts.</p> </note>",
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(ArchiveFindingsResponseSchema) } },
        },
        '480': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '481': {
          description: 'InternalServerErrorException',
          content: { 'application/json': { schema: resolver(InternalServerErrorExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ detectorId: z.string().min(1).max(300) })),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        findingIds: z
          .array(FindingIdSchema)
          .min(0)
          .max(50)
          .meta({ description: 'The IDs of the findings that you want to archive.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/detector',
    describeRoute({
      operationId: 'ListDetectors',
      description: 'Lists detectorIds of all the existing Amazon GuardDuty detector resources.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(ListDetectorsResponseSchema) } },
        },
        '480': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '481': {
          description: 'InternalServerErrorException',
          content: { 'application/json': { schema: resolver(InternalServerErrorExceptionSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(50),
          )
          .exactOptional(),
        nextToken: z.string().exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/detector',
    describeRoute({
      operationId: 'CreateDetector',
      description:
        '<p>Creates a single Amazon GuardDuty detector. A detector is a resource that represents the GuardDuty service. To start using GuardDuty, you must create a detector in each Region where you enable the service. You can have only one detector per account per Region. All data sources are enabled in a new detector by default.</p> <p>There might be regional differences because some data sources might not be available in all the Amazon Web Services Regions where GuardDuty is presently supported. For more information, see <a href="https://docs.aws.amazon.com/guardduty/latest/ug/guardduty_regions.html">Regions and endpoints</a>.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(CreateDetectorResponseSchema) } },
        },
        '480': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '481': {
          description: 'InternalServerErrorException',
          content: { 'application/json': { schema: resolver(InternalServerErrorExceptionSchema) } },
        },
      },
    }),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        enable: z
          .boolean()
          .meta({
            description: 'A Boolean value that specifies whether the detector is to be enabled.',
          }),
        clientToken: z
          .string()
          .min(0)
          .max(64)
          .meta({ description: 'The idempotency token for the create request.' })
          .exactOptional(),
        findingPublishingFrequency: z
          .enum(['FIFTEEN_MINUTES', 'ONE_HOUR', 'SIX_HOURS'])
          .meta({
            description: 'A value that specifies how frequently updated findings are exported.',
          })
          .exactOptional(),
        dataSources: z
          .object({
            S3Logs: z
              .intersection(
                S3LogsConfigurationSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Describes whether S3 data event logs are enabled as a data source.',
                  }),
              )
              .exactOptional(),
            Kubernetes: z
              .intersection(
                KubernetesConfigurationSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Describes whether any Kubernetes logs are enabled as data sources.',
                  }),
              )
              .exactOptional(),
            MalwareProtection: z
              .intersection(
                MalwareProtectionConfigurationSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Describes whether Malware Protection is enabled as a data source.',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Contains information about which data sources are enabled.' })
          .exactOptional(),
        tags: z
          .record(z.string(), TagValueSchema)
          .meta({ description: 'The tags to be added to a new detector resource.' })
          .exactOptional(),
        features: z
          .array(DetectorFeatureConfigurationSchema)
          .meta({ description: 'A list of features that will be configured for the detector.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/detector/:detectorId/filter',
    describeRoute({
      operationId: 'ListFilters',
      description: 'Returns a paginated list of the current filters.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(ListFiltersResponseSchema) } },
        },
        '480': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '481': {
          description: 'InternalServerErrorException',
          content: { 'application/json': { schema: resolver(InternalServerErrorExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ detectorId: z.string().min(1).max(300) })),
    validator(
      'query',
      z.object({
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(50),
          )
          .exactOptional(),
        nextToken: z.string().exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/detector/:detectorId/filter',
    describeRoute({
      operationId: 'CreateFilter',
      description:
        'Creates a filter using the specified finding criteria. The maximum number of saved filters per Amazon Web Services account per Region is 100. For more information, see <a href="https://docs.aws.amazon.com/guardduty/latest/ug/guardduty_limits.html">Quotas for GuardDuty</a>.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(CreateFilterResponseSchema) } },
        },
        '480': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '481': {
          description: 'InternalServerErrorException',
          content: { 'application/json': { schema: resolver(InternalServerErrorExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ detectorId: z.string().min(1).max(300) })),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        name: z
          .string()
          .min(3)
          .max(64)
          .meta({
            description:
              'The name of the filter. Valid characters include period (.), underscore (_), dash (-), and alphanumeric characters. A whitespace is considered to be an invalid character.',
          }),
        description: z
          .string()
          .min(0)
          .max(512)
          .meta({
            description:
              'The description of the filter. Valid characters include alphanumeric characters, and special characters such as hyphen, period, colon, underscore, parentheses (<code>{ }</code>, <code>[ ]</code>, and <code>( )</code>), forward slash, horizontal tab, vertical tab, newline, form feed, return, and whitespace.',
          })
          .exactOptional(),
        action: z
          .enum(['NOOP', 'ARCHIVE'])
          .meta({
            description:
              'Specifies the action that is to be applied to the findings that match the filter.',
          })
          .exactOptional(),
        rank: z
          .int()
          .min(1)
          .max(100)
          .meta({
            description:
              'Specifies the position of the filter in the list of current filters. Also specifies the order in which this filter is applied to the findings.',
          })
          .exactOptional(),
        findingCriteria: z
          .object({
            Criterion: z
              .intersection(
                CriterionSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Represents a map of finding properties that match specified conditions and values when querying findings.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description: 'Contains information about the criteria used for querying findings.',
          }),
        clientToken: z
          .string()
          .min(0)
          .max(64)
          .meta({ description: 'The idempotency token for the create request.' })
          .exactOptional(),
        tags: z
          .record(z.string(), TagValueSchema)
          .meta({ description: 'The tags to be added to a new filter resource.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/detector/:detectorId/ipset',
    describeRoute({
      operationId: 'ListIPSets',
      description:
        'Lists the IPSets of the GuardDuty service specified by the detector ID. If you use this operation from a member account, the IPSets returned are the IPSets from the associated administrator account.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(ListIPSetsResponseSchema) } },
        },
        '480': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '481': {
          description: 'InternalServerErrorException',
          content: { 'application/json': { schema: resolver(InternalServerErrorExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ detectorId: z.string().min(1).max(300) })),
    validator(
      'query',
      z.object({
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(50),
          )
          .exactOptional(),
        nextToken: z.string().exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/detector/:detectorId/ipset',
    describeRoute({
      operationId: 'CreateIPSet',
      description:
        "Creates a new IPSet, which is called a trusted IP list in the console user interface. An IPSet is a list of IP addresses that are trusted for secure communication with Amazon Web Services infrastructure and applications. GuardDuty doesn't generate findings for IP addresses that are included in IPSets. Only users from the administrator account can use this operation.",
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(CreateIPSetResponseSchema) } },
        },
        '480': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '481': {
          description: 'InternalServerErrorException',
          content: { 'application/json': { schema: resolver(InternalServerErrorExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ detectorId: z.string().min(1).max(300) })),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        name: z
          .string()
          .min(1)
          .max(300)
          .meta({
            description:
              '<p>The user-friendly name to identify the IPSet.</p> <p> Allowed characters are alphanumeric, whitespace, dash (-), and underscores (_).</p>',
          }),
        format: z
          .enum(['TXT', 'STIX', 'OTX_CSV', 'ALIEN_VAULT', 'PROOF_POINT', 'FIRE_EYE'])
          .meta({ description: 'The format of the file that contains the IPSet.' }),
        location: z
          .string()
          .min(1)
          .max(300)
          .meta({ description: 'The URI of the file that contains the IPSet. ' }),
        activate: z
          .boolean()
          .meta({
            description:
              'A Boolean value that indicates whether GuardDuty is to start using the uploaded IPSet.',
          }),
        clientToken: z
          .string()
          .min(0)
          .max(64)
          .meta({ description: 'The idempotency token for the create request.' })
          .exactOptional(),
        tags: z
          .record(z.string(), TagValueSchema)
          .meta({ description: 'The tags to be added to a new IP set resource.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/detector/:detectorId/member',
    describeRoute({
      operationId: 'ListMembers',
      description:
        'Lists details about all member accounts for the current GuardDuty administrator account.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(ListMembersResponseSchema) } },
        },
        '480': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '481': {
          description: 'InternalServerErrorException',
          content: { 'application/json': { schema: resolver(InternalServerErrorExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ detectorId: z.string().min(1).max(300) })),
    validator(
      'query',
      z.object({
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(50),
          )
          .exactOptional(),
        nextToken: z.string().exactOptional(),
        onlyAssociated: z.string().exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/detector/:detectorId/member',
    describeRoute({
      operationId: 'CreateMembers',
      description:
        '<p>Creates member accounts of the current Amazon Web Services account by specifying a list of Amazon Web Services account IDs. This step is a prerequisite for managing the associated member accounts either by invitation or through an organization.</p> <p>When using <code>Create Members</code> as an organizations delegated administrator this action will enable GuardDuty in the added member accounts, with the exception of the organization delegated administrator account, which must enable GuardDuty prior to being added as a member.</p> <p>If you are adding accounts by invitation, use this action after GuardDuty has bee enabled in potential member accounts and before using <a href="https://docs.aws.amazon.com/guardduty/latest/APIReference/API_InviteMembers.html">InviteMembers</a>.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(CreateMembersResponseSchema) } },
        },
        '480': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '481': {
          description: 'InternalServerErrorException',
          content: { 'application/json': { schema: resolver(InternalServerErrorExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ detectorId: z.string().min(1).max(300) })),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        accountDetails: z
          .array(AccountDetailSchema)
          .min(1)
          .max(50)
          .meta({
            description:
              'A list of account ID and email address pairs of the accounts that you want to associate with the GuardDuty administrator account.',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/detector/:detectorId/publishingDestination',
    describeRoute({
      operationId: 'ListPublishingDestinations',
      description:
        'Returns a list of publishing destinations associated with the specified <code>detectorId</code>.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(ListPublishingDestinationsResponseSchema) },
          },
        },
        '480': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '481': {
          description: 'InternalServerErrorException',
          content: { 'application/json': { schema: resolver(InternalServerErrorExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ detectorId: z.string().min(1).max(300) })),
    validator(
      'query',
      z.object({
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(50),
          )
          .exactOptional(),
        nextToken: z.string().exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/detector/:detectorId/publishingDestination',
    describeRoute({
      operationId: 'CreatePublishingDestination',
      description:
        'Creates a publishing destination to export findings to. The resource to export findings to must exist before you use this operation.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(CreatePublishingDestinationResponseSchema) },
          },
        },
        '480': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '481': {
          description: 'InternalServerErrorException',
          content: { 'application/json': { schema: resolver(InternalServerErrorExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ detectorId: z.string().min(1).max(300) })),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        destinationType: z
          .literal('S3')
          .meta({
            description:
              'The type of resource for the publishing destination. Currently only Amazon S3 buckets are supported.',
          }),
        destinationProperties: z
          .object({
            DestinationArn: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>The ARN of the resource to publish to.</p> <p>To specify an S3 bucket folder use the following format: <code>arn:aws:s3:::DOC-EXAMPLE-BUCKET/myFolder/</code> </p>',
                  }),
              )
              .exactOptional(),
            KmsKeyArn: z
              .intersection(
                StringSchema,
                z.any().meta({ description: 'The ARN of the KMS key to use for encryption.' }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Contains the Amazon Resource Name (ARN) of the resource to publish to, such as an S3 bucket, and the ARN of the KMS key to use to encrypt published findings.',
          }),
        clientToken: z
          .string()
          .min(0)
          .max(64)
          .meta({ description: 'The idempotency token for the request.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/detector/:detectorId/findings/create',
    describeRoute({
      operationId: 'CreateSampleFindings',
      description:
        "Generates sample findings of types specified by the list of finding types. If 'NULL' is specified for <code>findingTypes</code>, the API generates sample findings of all supported finding types.",
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(CreateSampleFindingsResponseSchema) } },
        },
        '480': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '481': {
          description: 'InternalServerErrorException',
          content: { 'application/json': { schema: resolver(InternalServerErrorExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ detectorId: z.string().min(1).max(300) })),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        findingTypes: z
          .array(FindingTypeSchema)
          .min(0)
          .max(50)
          .meta({ description: 'The types of sample findings to generate.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/detector/:detectorId/threatintelset',
    describeRoute({
      operationId: 'ListThreatIntelSets',
      description:
        'Lists the ThreatIntelSets of the GuardDuty service specified by the detector ID. If you use this operation from a member account, the ThreatIntelSets associated with the administrator account are returned.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(ListThreatIntelSetsResponseSchema) } },
        },
        '480': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '481': {
          description: 'InternalServerErrorException',
          content: { 'application/json': { schema: resolver(InternalServerErrorExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ detectorId: z.string().min(1).max(300) })),
    validator(
      'query',
      z.object({
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(50),
          )
          .exactOptional(),
        nextToken: z.string().exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/detector/:detectorId/threatintelset',
    describeRoute({
      operationId: 'CreateThreatIntelSet',
      description:
        'Creates a new ThreatIntelSet. ThreatIntelSets consist of known malicious IP addresses. GuardDuty generates findings based on ThreatIntelSets. Only users of the administrator account can use this operation.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(CreateThreatIntelSetResponseSchema) } },
        },
        '480': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '481': {
          description: 'InternalServerErrorException',
          content: { 'application/json': { schema: resolver(InternalServerErrorExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ detectorId: z.string().min(1).max(300) })),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        name: z
          .string()
          .min(1)
          .max(300)
          .meta({
            description:
              'A user-friendly ThreatIntelSet name displayed in all findings that are generated by activity that involves IP addresses included in this ThreatIntelSet.',
          }),
        format: z
          .enum(['TXT', 'STIX', 'OTX_CSV', 'ALIEN_VAULT', 'PROOF_POINT', 'FIRE_EYE'])
          .meta({ description: 'The format of the file that contains the ThreatIntelSet.' }),
        location: z
          .string()
          .min(1)
          .max(300)
          .meta({ description: 'The URI of the file that contains the ThreatIntelSet. ' }),
        activate: z
          .boolean()
          .meta({
            description:
              'A Boolean value that indicates whether GuardDuty is to start using the uploaded ThreatIntelSet.',
          }),
        clientToken: z
          .string()
          .min(0)
          .max(64)
          .meta({ description: 'The idempotency token for the create request.' })
          .exactOptional(),
        tags: z
          .record(z.string(), TagValueSchema)
          .meta({ description: 'The tags to be added to a new threat list resource.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/detector/:detectorId',
    describeRoute({
      operationId: 'GetDetector',
      description:
        '<p>Retrieves an Amazon GuardDuty detector specified by the detectorId.</p> <p>There might be regional differences because some data sources might not be available in all the Amazon Web Services Regions where GuardDuty is presently supported. For more information, see <a href="https://docs.aws.amazon.com/guardduty/latest/ug/guardduty_regions.html">Regions and endpoints</a>.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(GetDetectorResponseSchema) } },
        },
        '480': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '481': {
          description: 'InternalServerErrorException',
          content: { 'application/json': { schema: resolver(InternalServerErrorExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ detectorId: z.string().min(1).max(300) })),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/detector/:detectorId',
    describeRoute({
      operationId: 'UpdateDetector',
      description:
        '<p>Updates the Amazon GuardDuty detector specified by the detectorId.</p> <p>There might be regional differences because some data sources might not be available in all the Amazon Web Services Regions where GuardDuty is presently supported. For more information, see <a href="https://docs.aws.amazon.com/guardduty/latest/ug/guardduty_regions.html">Regions and endpoints</a>.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(UpdateDetectorResponseSchema) } },
        },
        '480': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '481': {
          description: 'InternalServerErrorException',
          content: { 'application/json': { schema: resolver(InternalServerErrorExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ detectorId: z.string().min(1).max(300) })),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        enable: z
          .boolean()
          .meta({ description: 'Specifies whether the detector is enabled or not enabled.' })
          .exactOptional(),
        findingPublishingFrequency: z
          .enum(['FIFTEEN_MINUTES', 'ONE_HOUR', 'SIX_HOURS'])
          .meta({
            description:
              'An enum value that specifies how frequently findings are exported, such as to CloudWatch Events.',
          })
          .exactOptional(),
        dataSources: z
          .object({
            S3Logs: z
              .intersection(
                S3LogsConfigurationSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Describes whether S3 data event logs are enabled as a data source.',
                  }),
              )
              .exactOptional(),
            Kubernetes: z
              .intersection(
                KubernetesConfigurationSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Describes whether any Kubernetes logs are enabled as data sources.',
                  }),
              )
              .exactOptional(),
            MalwareProtection: z
              .intersection(
                MalwareProtectionConfigurationSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Describes whether Malware Protection is enabled as a data source.',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Contains information about which data sources are enabled.' })
          .exactOptional(),
        features: z
          .array(DetectorFeatureConfigurationSchema)
          .meta({ description: 'Provides the features that will be updated for the detector.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/detector/:detectorId',
    describeRoute({
      operationId: 'DeleteDetector',
      description: 'Deletes an Amazon GuardDuty detector that is specified by the detector ID.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(DeleteDetectorResponseSchema) } },
        },
        '480': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '481': {
          description: 'InternalServerErrorException',
          content: { 'application/json': { schema: resolver(InternalServerErrorExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ detectorId: z.string().min(1).max(300) })),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/detector/:detectorId/filter/:filterName',
    describeRoute({
      operationId: 'GetFilter',
      description: 'Returns the details of the filter specified by the filter name.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(GetFilterResponseSchema) } },
        },
        '480': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '481': {
          description: 'InternalServerErrorException',
          content: { 'application/json': { schema: resolver(InternalServerErrorExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({ detectorId: z.string().min(1).max(300), filterName: z.string() }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/detector/:detectorId/filter/:filterName',
    describeRoute({
      operationId: 'UpdateFilter',
      description: 'Updates the filter specified by the filter name.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(UpdateFilterResponseSchema) } },
        },
        '480': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '481': {
          description: 'InternalServerErrorException',
          content: { 'application/json': { schema: resolver(InternalServerErrorExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({ detectorId: z.string().min(1).max(300), filterName: z.string() }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        description: z
          .string()
          .min(0)
          .max(512)
          .meta({
            description:
              'The description of the filter. Valid characters include alphanumeric characters, and special characters such as hyphen, period, colon, underscore, parentheses (<code>{ }</code>, <code>[ ]</code>, and <code>( )</code>), forward slash, horizontal tab, vertical tab, newline, form feed, return, and whitespace.',
          })
          .exactOptional(),
        action: z
          .enum(['NOOP', 'ARCHIVE'])
          .meta({
            description:
              'Specifies the action that is to be applied to the findings that match the filter.',
          })
          .exactOptional(),
        rank: z
          .int()
          .min(1)
          .max(100)
          .meta({
            description:
              'Specifies the position of the filter in the list of current filters. Also specifies the order in which this filter is applied to the findings.',
          })
          .exactOptional(),
        findingCriteria: z
          .object({
            Criterion: z
              .intersection(
                CriterionSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Represents a map of finding properties that match specified conditions and values when querying findings.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description: 'Contains information about the criteria used for querying findings.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/detector/:detectorId/filter/:filterName',
    describeRoute({
      operationId: 'DeleteFilter',
      description: 'Deletes the filter specified by the filter name.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(DeleteFilterResponseSchema) } },
        },
        '480': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '481': {
          description: 'InternalServerErrorException',
          content: { 'application/json': { schema: resolver(InternalServerErrorExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({ detectorId: z.string().min(1).max(300), filterName: z.string() }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/detector/:detectorId/ipset/:ipSetId',
    describeRoute({
      operationId: 'GetIPSet',
      description: 'Retrieves the IPSet specified by the <code>ipSetId</code>.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(GetIPSetResponseSchema) } },
        },
        '480': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '481': {
          description: 'InternalServerErrorException',
          content: { 'application/json': { schema: resolver(InternalServerErrorExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ detectorId: z.string().min(1).max(300), ipSetId: z.string() })),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/detector/:detectorId/ipset/:ipSetId',
    describeRoute({
      operationId: 'UpdateIPSet',
      description: 'Updates the IPSet specified by the IPSet ID.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(UpdateIPSetResponseSchema) } },
        },
        '480': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '481': {
          description: 'InternalServerErrorException',
          content: { 'application/json': { schema: resolver(InternalServerErrorExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ detectorId: z.string().min(1).max(300), ipSetId: z.string() })),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        name: z
          .string()
          .min(1)
          .max(300)
          .meta({ description: 'The unique ID that specifies the IPSet that you want to update.' })
          .exactOptional(),
        location: z
          .string()
          .min(1)
          .max(300)
          .meta({ description: 'The updated URI of the file that contains the IPSet. ' })
          .exactOptional(),
        activate: z
          .boolean()
          .meta({
            description:
              'The updated Boolean value that specifies whether the IPSet is active or not.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/detector/:detectorId/ipset/:ipSetId',
    describeRoute({
      operationId: 'DeleteIPSet',
      description:
        'Deletes the IPSet specified by the <code>ipSetId</code>. IPSets are called trusted IP lists in the console user interface.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(DeleteIPSetResponseSchema) } },
        },
        '480': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '481': {
          description: 'InternalServerErrorException',
          content: { 'application/json': { schema: resolver(InternalServerErrorExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ detectorId: z.string().min(1).max(300), ipSetId: z.string() })),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/detector/:detectorId/member/delete',
    describeRoute({
      operationId: 'DeleteMembers',
      description:
        "<p>Deletes GuardDuty member accounts (to the current GuardDuty administrator account) specified by the account IDs.</p> <p>With <code>autoEnableOrganizationMembers</code> configuration for your organization set to <code>ALL</code>, you'll receive an error if you attempt to disable GuardDuty for a member account in your organization.</p>",
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(DeleteMembersResponseSchema) } },
        },
        '480': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '481': {
          description: 'InternalServerErrorException',
          content: { 'application/json': { schema: resolver(InternalServerErrorExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ detectorId: z.string().min(1).max(300) })),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        accountIds: z
          .array(AccountIdSchema)
          .min(1)
          .max(50)
          .meta({
            description:
              'A list of account IDs of the GuardDuty member accounts that you want to delete.',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/detector/:detectorId/publishingDestination/:destinationId',
    describeRoute({
      operationId: 'DescribePublishingDestination',
      description:
        'Returns information about the publishing destination specified by the provided <code>destinationId</code>.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(DescribePublishingDestinationResponseSchema) },
          },
        },
        '480': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '481': {
          description: 'InternalServerErrorException',
          content: { 'application/json': { schema: resolver(InternalServerErrorExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({ detectorId: z.string().min(1).max(300), destinationId: z.string() }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/detector/:detectorId/publishingDestination/:destinationId',
    describeRoute({
      operationId: 'UpdatePublishingDestination',
      description:
        'Updates information about the publishing destination specified by the <code>destinationId</code>.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(UpdatePublishingDestinationResponseSchema) },
          },
        },
        '480': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '481': {
          description: 'InternalServerErrorException',
          content: { 'application/json': { schema: resolver(InternalServerErrorExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({ detectorId: z.string().min(1).max(300), destinationId: z.string() }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        destinationProperties: z
          .object({
            DestinationArn: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>The ARN of the resource to publish to.</p> <p>To specify an S3 bucket folder use the following format: <code>arn:aws:s3:::DOC-EXAMPLE-BUCKET/myFolder/</code> </p>',
                  }),
              )
              .exactOptional(),
            KmsKeyArn: z
              .intersection(
                StringSchema,
                z.any().meta({ description: 'The ARN of the KMS key to use for encryption.' }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Contains the Amazon Resource Name (ARN) of the resource to publish to, such as an S3 bucket, and the ARN of the KMS key to use to encrypt published findings.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/detector/:detectorId/publishingDestination/:destinationId',
    describeRoute({
      operationId: 'DeletePublishingDestination',
      description:
        'Deletes the publishing definition with the specified <code>destinationId</code>.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(DeletePublishingDestinationResponseSchema) },
          },
        },
        '480': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '481': {
          description: 'InternalServerErrorException',
          content: { 'application/json': { schema: resolver(InternalServerErrorExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({ detectorId: z.string().min(1).max(300), destinationId: z.string() }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/detector/:detectorId/threatintelset/:threatIntelSetId',
    describeRoute({
      operationId: 'GetThreatIntelSet',
      description: 'Retrieves the ThreatIntelSet that is specified by the ThreatIntelSet ID.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(GetThreatIntelSetResponseSchema) } },
        },
        '480': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '481': {
          description: 'InternalServerErrorException',
          content: { 'application/json': { schema: resolver(InternalServerErrorExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({ detectorId: z.string().min(1).max(300), threatIntelSetId: z.string() }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/detector/:detectorId/threatintelset/:threatIntelSetId',
    describeRoute({
      operationId: 'UpdateThreatIntelSet',
      description: 'Updates the ThreatIntelSet specified by the ThreatIntelSet ID.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(UpdateThreatIntelSetResponseSchema) } },
        },
        '480': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '481': {
          description: 'InternalServerErrorException',
          content: { 'application/json': { schema: resolver(InternalServerErrorExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({ detectorId: z.string().min(1).max(300), threatIntelSetId: z.string() }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        name: z
          .string()
          .min(1)
          .max(300)
          .meta({
            description: 'The unique ID that specifies the ThreatIntelSet that you want to update.',
          })
          .exactOptional(),
        location: z
          .string()
          .min(1)
          .max(300)
          .meta({ description: 'The updated URI of the file that contains the ThreateIntelSet.' })
          .exactOptional(),
        activate: z
          .boolean()
          .meta({
            description:
              'The updated Boolean value that specifies whether the ThreateIntelSet is active or not.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/detector/:detectorId/threatintelset/:threatIntelSetId',
    describeRoute({
      operationId: 'DeleteThreatIntelSet',
      description: 'Deletes the ThreatIntelSet specified by the ThreatIntelSet ID.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(DeleteThreatIntelSetResponseSchema) } },
        },
        '480': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '481': {
          description: 'InternalServerErrorException',
          content: { 'application/json': { schema: resolver(InternalServerErrorExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({ detectorId: z.string().min(1).max(300), threatIntelSetId: z.string() }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/detector/:detectorId/malware-scans',
    describeRoute({
      operationId: 'DescribeMalwareScans',
      description:
        '<p>Returns a list of malware scans. Each member account can view the malware scans for their own accounts. An administrator can view the malware scans for all the member accounts.</p> <p>There might be regional differences because some data sources might not be available in all the Amazon Web Services Regions where GuardDuty is presently supported. For more information, see <a href="https://docs.aws.amazon.com/guardduty/latest/ug/guardduty_regions.html">Regions and endpoints</a>.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(DescribeMalwareScansResponseSchema) } },
        },
        '480': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '481': {
          description: 'InternalServerErrorException',
          content: { 'application/json': { schema: resolver(InternalServerErrorExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ detectorId: z.string().min(1).max(300) })),
    validator(
      'query',
      z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        nextToken: z
          .string()
          .meta({
            description:
              'You can use this parameter when paginating results. Set the value of this parameter to null on your first call to the list action. For subsequent calls to the action, fill nextToken in the request with the value of NextToken from the previous response to continue listing data.',
          })
          .exactOptional(),
        maxResults: z
          .int()
          .min(1)
          .max(50)
          .meta({
            description:
              'You can use this parameter to indicate the maximum number of items that you want in the response. The default value is 50. The maximum value is 50.',
          })
          .exactOptional(),
        filterCriteria: z
          .object({
            FilterCriterion: z
              .intersection(
                FilterCriterionListSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Represents a condition that when matched will be added to the response of the operation.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Represents the criteria to be used in the filter for describing scan entries.',
          })
          .exactOptional(),
        sortCriteria: z
          .object({
            AttributeName: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Represents the finding attribute, such as <code>accountId</code>, that sorts the findings.',
                  }),
              )
              .exactOptional(),
            OrderBy: z
              .intersection(
                OrderBySchema,
                z
                  .any()
                  .meta({
                    description: 'The order by which the sorted findings are to be displayed.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description: 'Contains information about the criteria used for sorting findings.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/detector/:detectorId/admin',
    describeRoute({
      operationId: 'DescribeOrganizationConfiguration',
      description:
        '<p>Returns information about the account selected as the delegated administrator for GuardDuty.</p> <p>There might be regional differences because some data sources might not be available in all the Amazon Web Services Regions where GuardDuty is presently supported. For more information, see <a href="https://docs.aws.amazon.com/guardduty/latest/ug/guardduty_regions.html">Regions and endpoints</a>.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(DescribeOrganizationConfigurationResponseSchema),
            },
          },
        },
        '480': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '481': {
          description: 'InternalServerErrorException',
          content: { 'application/json': { schema: resolver(InternalServerErrorExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ detectorId: z.string().min(1).max(300) })),
    validator(
      'query',
      z.object({
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(50),
          )
          .exactOptional(),
        nextToken: z.string().exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/detector/:detectorId/admin',
    describeRoute({
      operationId: 'UpdateOrganizationConfiguration',
      description:
        '<p>Configures the delegated administrator account with the provided values. You must provide the value for either <code>autoEnableOrganizationMembers</code> or <code>autoEnable</code>. </p> <p>There might be regional differences because some data sources might not be available in all the Amazon Web Services Regions where GuardDuty is presently supported. For more information, see <a href="https://docs.aws.amazon.com/guardduty/latest/ug/guardduty_regions.html">Regions and endpoints</a>.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(UpdateOrganizationConfigurationResponseSchema) },
          },
        },
        '480': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '481': {
          description: 'InternalServerErrorException',
          content: { 'application/json': { schema: resolver(InternalServerErrorExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ detectorId: z.string().min(1).max(300) })),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        autoEnable: z
          .boolean()
          .meta({
            description:
              '<p>Indicates whether to automatically enable member accounts in the organization.</p> <p>Even though this is still supported, we recommend using <code>AutoEnableOrganizationMembers</code> to achieve the similar results.</p>',
          })
          .exactOptional(),
        dataSources: z
          .object({
            S3Logs: z
              .intersection(
                OrganizationS3LogsConfigurationSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Describes whether S3 data event logs are enabled for new members of the organization.',
                  }),
              )
              .exactOptional(),
            Kubernetes: z
              .intersection(
                OrganizationKubernetesConfigurationSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Describes the configuration of Kubernetes data sources for new members of the organization.',
                  }),
              )
              .exactOptional(),
            MalwareProtection: z
              .intersection(
                OrganizationMalwareProtectionConfigurationSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Describes the configuration of Malware Protection for new members of the organization.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'An object that contains information on which data sources will be configured to be automatically enabled for new members within the organization.',
          })
          .exactOptional(),
        features: z
          .array(OrganizationFeatureConfigurationSchema)
          .meta({ description: 'A list of features that will be configured for the organization.' })
          .exactOptional(),
        autoEnableOrganizationMembers: z
          .enum(['NEW', 'ALL', 'NONE'])
          .meta({
            description:
              '<p>Indicates the auto-enablement configuration of GuardDuty for the member accounts in the organization. </p> <ul> <li> <p> <code>NEW</code>: Indicates that when a new account joins the organization, they will have GuardDuty enabled automatically. </p> </li> <li> <p> <code>ALL</code>: Indicates that all accounts in the Amazon Web Services Organization have GuardDuty enabled automatically. This includes <code>NEW</code> accounts that join the organization and accounts that may have been suspended or removed from the organization in GuardDuty.</p> </li> <li> <p> <code>NONE</code>: Indicates that GuardDuty will not be automatically enabled for any accounts in the organization. GuardDuty must be managed for each account individually by the administrator.</p> </li> </ul>',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/detector/:detectorId/administrator/disassociate',
    describeRoute({
      operationId: 'DisassociateFromAdministratorAccount',
      description:
        "<p>Disassociates the current GuardDuty member account from its administrator account.</p> <p>With <code>autoEnableOrganizationMembers</code> configuration for your organization set to <code>ALL</code>, you'll receive an error if you attempt to disable GuardDuty in a member account.</p>",
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(DisassociateFromAdministratorAccountResponseSchema),
            },
          },
        },
        '480': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '481': {
          description: 'InternalServerErrorException',
          content: { 'application/json': { schema: resolver(InternalServerErrorExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ detectorId: z.string().min(1).max(300) })),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/detector/:detectorId/master/disassociate',
    describeRoute({
      deprecated: true,
      operationId: 'DisassociateFromMasterAccount',
      description:
        'Disassociates the current GuardDuty member account from its administrator account.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(DisassociateFromMasterAccountResponseSchema) },
          },
        },
        '480': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '481': {
          description: 'InternalServerErrorException',
          content: { 'application/json': { schema: resolver(InternalServerErrorExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ detectorId: z.string().min(1).max(300) })),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/detector/:detectorId/member/disassociate',
    describeRoute({
      operationId: 'DisassociateMembers',
      description:
        "<p>Disassociates GuardDuty member accounts (to the current administrator account) specified by the account IDs.</p> <p>With <code>autoEnableOrganizationMembers</code> configuration for your organization set to <code>ALL</code>, you'll receive an error if you attempt to disassociate a member account before removing them from your Amazon Web Services organization.</p>",
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(DisassociateMembersResponseSchema) } },
        },
        '480': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '481': {
          description: 'InternalServerErrorException',
          content: { 'application/json': { schema: resolver(InternalServerErrorExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ detectorId: z.string().min(1).max(300) })),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        accountIds: z
          .array(AccountIdSchema)
          .min(1)
          .max(50)
          .meta({
            description:
              'A list of account IDs of the GuardDuty member accounts that you want to disassociate from the administrator account.',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/detector/:detectorId/coverage/statistics',
    describeRoute({
      operationId: 'GetCoverageStatistics',
      description:
        'Retrieves aggregated statistics for your account. If you are a GuardDuty administrator, you can retrieve the statistics for all the resources associated with the active member accounts in your organization who have enabled EKS Runtime Monitoring and have the GuardDuty agent running on their EKS nodes.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(GetCoverageStatisticsResponseSchema) },
          },
        },
        '480': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '481': {
          description: 'InternalServerErrorException',
          content: { 'application/json': { schema: resolver(InternalServerErrorExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ detectorId: z.string().min(1).max(300) })),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        filterCriteria: z
          .object({
            FilterCriterion: z
              .intersection(
                CoverageFilterCriterionListSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Represents a condition that when matched will be added to the response of the operation.',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Represents the criteria used in the filter.' })
          .exactOptional(),
        statisticsType: z
          .array(CoverageStatisticsTypeSchema)
          .meta({
            description: 'Represents the statistics type used to aggregate the coverage details.',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/detector/:detectorId/findings/get',
    describeRoute({
      operationId: 'GetFindings',
      description: 'Describes Amazon GuardDuty findings specified by finding IDs.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(GetFindingsResponseSchema) } },
        },
        '480': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '481': {
          description: 'InternalServerErrorException',
          content: { 'application/json': { schema: resolver(InternalServerErrorExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ detectorId: z.string().min(1).max(300) })),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        findingIds: z
          .array(FindingIdSchema)
          .min(0)
          .max(50)
          .meta({ description: 'The IDs of the findings that you want to retrieve.' }),
        sortCriteria: z
          .object({
            AttributeName: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Represents the finding attribute, such as <code>accountId</code>, that sorts the findings.',
                  }),
              )
              .exactOptional(),
            OrderBy: z
              .intersection(
                OrderBySchema,
                z
                  .any()
                  .meta({
                    description: 'The order by which the sorted findings are to be displayed.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description: 'Contains information about the criteria used for sorting findings.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/detector/:detectorId/findings/statistics',
    describeRoute({
      operationId: 'GetFindingsStatistics',
      description: 'Lists Amazon GuardDuty findings statistics for the specified detector ID.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(GetFindingsStatisticsResponseSchema) },
          },
        },
        '480': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '481': {
          description: 'InternalServerErrorException',
          content: { 'application/json': { schema: resolver(InternalServerErrorExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ detectorId: z.string().min(1).max(300) })),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        findingStatisticTypes: z
          .array(FindingStatisticTypeSchema)
          .min(0)
          .max(10)
          .meta({ description: 'The types of finding statistics to retrieve.' }),
        findingCriteria: z
          .object({
            Criterion: z
              .intersection(
                CriterionSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Represents a map of finding properties that match specified conditions and values when querying findings.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description: 'Contains information about the criteria used for querying findings.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/detector/:detectorId/malware-scan-settings',
    describeRoute({
      operationId: 'GetMalwareScanSettings',
      description:
        '<p>Returns the details of the malware scan settings.</p> <p>There might be regional differences because some data sources might not be available in all the Amazon Web Services Regions where GuardDuty is presently supported. For more information, see <a href="https://docs.aws.amazon.com/guardduty/latest/ug/guardduty_regions.html">Regions and endpoints</a>.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(GetMalwareScanSettingsResponseSchema) },
          },
        },
        '480': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '481': {
          description: 'InternalServerErrorException',
          content: { 'application/json': { schema: resolver(InternalServerErrorExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ detectorId: z.string().min(1).max(300) })),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/detector/:detectorId/malware-scan-settings',
    describeRoute({
      operationId: 'UpdateMalwareScanSettings',
      description:
        '<p>Updates the malware scan settings.</p> <p>There might be regional differences because some data sources might not be available in all the Amazon Web Services Regions where GuardDuty is presently supported. For more information, see <a href="https://docs.aws.amazon.com/guardduty/latest/ug/guardduty_regions.html">Regions and endpoints</a>.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(UpdateMalwareScanSettingsResponseSchema) },
          },
        },
        '480': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '481': {
          description: 'InternalServerErrorException',
          content: { 'application/json': { schema: resolver(InternalServerErrorExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ detectorId: z.string().min(1).max(300) })),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        scanResourceCriteria: z
          .object({
            Include: z
              .intersection(
                ScanCriterionSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Represents condition that when matched will allow a malware scan for a certain resource.',
                  }),
              )
              .exactOptional(),
            Exclude: z
              .intersection(
                ScanCriterionSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Represents condition that when matched will prevent a malware scan for a certain resource.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Contains information about criteria used to filter resources before triggering malware scan.',
          })
          .exactOptional(),
        ebsSnapshotPreservation: z
          .enum(['NO_RETENTION', 'RETENTION_WITH_FINDING'])
          .meta({
            description: 'An enum value representing possible snapshot preservation settings.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/detector/:detectorId/member/detector/get',
    describeRoute({
      operationId: 'GetMemberDetectors',
      description:
        '<p>Describes which data sources are enabled for the member account\'s detector.</p> <p>There might be regional differences because some data sources might not be available in all the Amazon Web Services Regions where GuardDuty is presently supported. For more information, see <a href="https://docs.aws.amazon.com/guardduty/latest/ug/guardduty_regions.html">Regions and endpoints</a>.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(GetMemberDetectorsResponseSchema) } },
        },
        '480': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '481': {
          description: 'InternalServerErrorException',
          content: { 'application/json': { schema: resolver(InternalServerErrorExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ detectorId: z.string().min(1).max(300) })),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        accountIds: z
          .array(AccountIdSchema)
          .min(1)
          .max(50)
          .meta({ description: 'The account ID of the member account.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/detector/:detectorId/member/get',
    describeRoute({
      operationId: 'GetMembers',
      description:
        'Retrieves GuardDuty member accounts (of the current GuardDuty administrator account) specified by the account IDs.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(GetMembersResponseSchema) } },
        },
        '480': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '481': {
          description: 'InternalServerErrorException',
          content: { 'application/json': { schema: resolver(InternalServerErrorExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ detectorId: z.string().min(1).max(300) })),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        accountIds: z
          .array(AccountIdSchema)
          .min(1)
          .max(50)
          .meta({
            description:
              'A list of account IDs of the GuardDuty member accounts that you want to describe.',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/detector/:detectorId/freeTrial/daysRemaining',
    describeRoute({
      operationId: 'GetRemainingFreeTrialDays',
      description:
        'Provides the number of days left for each data source used in the free trial period.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(GetRemainingFreeTrialDaysResponseSchema) },
          },
        },
        '480': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '481': {
          description: 'InternalServerErrorException',
          content: { 'application/json': { schema: resolver(InternalServerErrorExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ detectorId: z.string().min(1).max(300) })),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        accountIds: z
          .array(AccountIdSchema)
          .min(1)
          .max(50)
          .meta({ description: 'A list of account identifiers of the GuardDuty member account.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/detector/:detectorId/usage/statistics',
    describeRoute({
      operationId: 'GetUsageStatistics',
      description:
        'Lists Amazon GuardDuty usage statistics over the last 30 days for the specified detector ID. For newly enabled detectors or data sources, the cost returned will include only the usage so far under 30 days. This may differ from the cost metrics in the console, which project usage over 30 days to provide a monthly cost estimate. For more information, see <a href="https://docs.aws.amazon.com/guardduty/latest/ug/monitoring_costs.html#usage-calculations">Understanding How Usage Costs are Calculated</a>.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(GetUsageStatisticsResponseSchema) } },
        },
        '480': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '481': {
          description: 'InternalServerErrorException',
          content: { 'application/json': { schema: resolver(InternalServerErrorExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ detectorId: z.string().min(1).max(300) })),
    validator(
      'query',
      z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        usageStatisticsType: z
          .enum([
            'SUM_BY_ACCOUNT',
            'SUM_BY_DATA_SOURCE',
            'SUM_BY_RESOURCE',
            'TOP_RESOURCES',
            'SUM_BY_FEATURES',
          ])
          .meta({ description: 'The type of usage statistics to retrieve.' }),
        usageCriteria: z
          .object({
            AccountIds: z
              .intersection(
                AccountIdsSchema,
                z
                  .any()
                  .meta({ description: 'The account IDs to aggregate usage statistics from.' }),
              )
              .exactOptional(),
            DataSources: z
              .intersection(
                DataSourceListSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The data sources to aggregate usage statistics from.This parameter is deprecated, use Features instead',
                    deprecated: true,
                  }),
              )
              .exactOptional(),
            Resources: z
              .intersection(
                ResourceListSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The resources to aggregate usage statistics from. Only accepts exact resource names.',
                  }),
              )
              .exactOptional(),
            Features: z
              .intersection(
                UsageFeatureListSchema,
                z.any().meta({ description: 'The features to aggregate usage statistics from.' }),
              )
              .exactOptional(),
          })
          .meta({
            description: 'Contains information about the criteria used to query usage statistics.',
          }),
        unit: z
          .string()
          .meta({
            description:
              'The currency unit you would like to view your usage statistics in. Current valid values are USD.',
          })
          .exactOptional(),
        maxResults: z
          .int()
          .min(1)
          .max(50)
          .meta({ description: 'The maximum number of results to return in the response.' })
          .exactOptional(),
        nextToken: z
          .string()
          .meta({
            description:
              'A token to use for paginating results that are returned in the response. Set the value of this parameter to null for the first request to a list action. For subsequent calls, use the NextToken value returned from the previous request to continue listing results after the first page.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/detector/:detectorId/member/invite',
    describeRoute({
      operationId: 'InviteMembers',
      description:
        "Invites other Amazon Web Services accounts (created as members of the current Amazon Web Services account by CreateMembers) to enable GuardDuty, and allow the current Amazon Web Services account to view and manage these accounts' findings on their behalf as the GuardDuty administrator account.",
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(InviteMembersResponseSchema) } },
        },
        '480': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '481': {
          description: 'InternalServerErrorException',
          content: { 'application/json': { schema: resolver(InternalServerErrorExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ detectorId: z.string().min(1).max(300) })),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        accountIds: z
          .array(AccountIdSchema)
          .min(1)
          .max(50)
          .meta({
            description:
              'A list of account IDs of the accounts that you want to invite to GuardDuty as members.',
          }),
        disableEmailNotification: z
          .boolean()
          .meta({
            description:
              'A Boolean value that specifies whether you want to disable email notification to the accounts that you are inviting to GuardDuty as members.',
          })
          .exactOptional(),
        message: z
          .string()
          .meta({
            description:
              "The invitation message that you want to send to the accounts that you're inviting to GuardDuty as members.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/detector/:detectorId/coverage',
    describeRoute({
      operationId: 'ListCoverage',
      description:
        "<p>Lists coverage details for your GuardDuty account. If you're a GuardDuty administrator, you can retrieve all resources associated with the active member accounts in your organization.</p> <p>Make sure the accounts have EKS Runtime Monitoring enabled and GuardDuty agent running on their EKS nodes.</p>",
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(ListCoverageResponseSchema) } },
        },
        '480': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '481': {
          description: 'InternalServerErrorException',
          content: { 'application/json': { schema: resolver(InternalServerErrorExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ detectorId: z.string().min(1).max(300) })),
    validator(
      'query',
      z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        nextToken: z
          .string()
          .meta({
            description:
              'A token to use for paginating results that are returned in the response. Set the value of this parameter to null for the first request to a list action. For subsequent calls, use the NextToken value returned from the previous request to continue listing results after the first page.',
          })
          .exactOptional(),
        maxResults: z
          .int()
          .min(1)
          .max(50)
          .meta({ description: 'The maximum number of results to return in the response.' })
          .exactOptional(),
        filterCriteria: z
          .object({
            FilterCriterion: z
              .intersection(
                CoverageFilterCriterionListSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Represents a condition that when matched will be added to the response of the operation.',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Represents the criteria used in the filter.' })
          .exactOptional(),
        sortCriteria: z
          .object({
            AttributeName: z
              .intersection(
                CoverageSortKeySchema,
                z
                  .any()
                  .meta({
                    description: 'Represents the field name used to sort the coverage details.',
                  }),
              )
              .exactOptional(),
            OrderBy: z
              .intersection(
                OrderBySchema,
                z
                  .any()
                  .meta({
                    description: 'The order in which the sorted findings are to be displayed.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description: 'Information about the sorting criteria used in the coverage statistics.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/detector/:detectorId/findings',
    describeRoute({
      operationId: 'ListFindings',
      description: 'Lists Amazon GuardDuty findings for the specified detector ID.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(ListFindingsResponseSchema) } },
        },
        '480': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '481': {
          description: 'InternalServerErrorException',
          content: { 'application/json': { schema: resolver(InternalServerErrorExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ detectorId: z.string().min(1).max(300) })),
    validator(
      'query',
      z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        findingCriteria: z
          .object({
            Criterion: z
              .intersection(
                CriterionSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Represents a map of finding properties that match specified conditions and values when querying findings.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description: 'Contains information about the criteria used for querying findings.',
          })
          .exactOptional(),
        sortCriteria: z
          .object({
            AttributeName: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Represents the finding attribute, such as <code>accountId</code>, that sorts the findings.',
                  }),
              )
              .exactOptional(),
            OrderBy: z
              .intersection(
                OrderBySchema,
                z
                  .any()
                  .meta({
                    description: 'The order by which the sorted findings are to be displayed.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description: 'Contains information about the criteria used for sorting findings.',
          })
          .exactOptional(),
        maxResults: z
          .int()
          .min(1)
          .max(50)
          .meta({
            description:
              'You can use this parameter to indicate the maximum number of items you want in the response. The default value is 50. The maximum value is 50.',
          })
          .exactOptional(),
        nextToken: z
          .string()
          .meta({
            description:
              'You can use this parameter when paginating results. Set the value of this parameter to null on your first call to the list action. For subsequent calls to the action, fill nextToken in the request with the value of NextToken from the previous response to continue listing data.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/detector/:detectorId/member/start',
    describeRoute({
      operationId: 'StartMonitoringMembers',
      description:
        'Turns on GuardDuty monitoring of the specified member accounts. Use this operation to restart monitoring of accounts that you stopped monitoring with the <a href="https://docs.aws.amazon.com/guardduty/latest/APIReference/API_StopMonitoringMembers.html">StopMonitoringMembers</a> operation.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(StartMonitoringMembersResponseSchema) },
          },
        },
        '480': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '481': {
          description: 'InternalServerErrorException',
          content: { 'application/json': { schema: resolver(InternalServerErrorExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ detectorId: z.string().min(1).max(300) })),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        accountIds: z
          .array(AccountIdSchema)
          .min(1)
          .max(50)
          .meta({
            description:
              'A list of account IDs of the GuardDuty member accounts to start monitoring.',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/detector/:detectorId/member/stop',
    describeRoute({
      operationId: 'StopMonitoringMembers',
      description:
        "<p>Stops GuardDuty monitoring for the specified member accounts. Use the <code>StartMonitoringMembers</code> operation to restart monitoring for those accounts.</p> <p>With <code>autoEnableOrganizationMembers</code> configuration for your organization set to <code>ALL</code>, you'll receive an error if you attempt to stop monitoring the member accounts in your organization.</p>",
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(StopMonitoringMembersResponseSchema) },
          },
        },
        '480': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '481': {
          description: 'InternalServerErrorException',
          content: { 'application/json': { schema: resolver(InternalServerErrorExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ detectorId: z.string().min(1).max(300) })),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        accountIds: z
          .array(AccountIdSchema)
          .min(1)
          .max(50)
          .meta({
            description: 'A list of account IDs for the member accounts to stop monitoring.',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/detector/:detectorId/findings/unarchive',
    describeRoute({
      operationId: 'UnarchiveFindings',
      description: 'Unarchives GuardDuty findings specified by the <code>findingIds</code>.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(UnarchiveFindingsResponseSchema) } },
        },
        '480': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '481': {
          description: 'InternalServerErrorException',
          content: { 'application/json': { schema: resolver(InternalServerErrorExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ detectorId: z.string().min(1).max(300) })),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        findingIds: z
          .array(FindingIdSchema)
          .min(0)
          .max(50)
          .meta({ description: 'The IDs of the findings to unarchive.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/detector/:detectorId/findings/feedback',
    describeRoute({
      operationId: 'UpdateFindingsFeedback',
      description: 'Marks the specified GuardDuty findings as useful or not useful.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(UpdateFindingsFeedbackResponseSchema) },
          },
        },
        '480': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '481': {
          description: 'InternalServerErrorException',
          content: { 'application/json': { schema: resolver(InternalServerErrorExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ detectorId: z.string().min(1).max(300) })),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        findingIds: z
          .array(FindingIdSchema)
          .min(0)
          .max(50)
          .meta({
            description: 'The IDs of the findings that you want to mark as useful or not useful.',
          }),
        feedback: z
          .enum(['USEFUL', 'NOT_USEFUL'])
          .meta({ description: 'The feedback for the finding.' }),
        comments: z
          .string()
          .meta({ description: 'Additional feedback about the GuardDuty findings.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/detector/:detectorId/member/detector/update',
    describeRoute({
      operationId: 'UpdateMemberDetectors',
      description:
        '<p>Contains information on member accounts to be updated.</p> <p>There might be regional differences because some data sources might not be available in all the Amazon Web Services Regions where GuardDuty is presently supported. For more information, see <a href="https://docs.aws.amazon.com/guardduty/latest/ug/guardduty_regions.html">Regions and endpoints</a>.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(UpdateMemberDetectorsResponseSchema) },
          },
        },
        '480': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '481': {
          description: 'InternalServerErrorException',
          content: { 'application/json': { schema: resolver(InternalServerErrorExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ detectorId: z.string().min(1).max(300) })),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        accountIds: z
          .array(AccountIdSchema)
          .min(1)
          .max(50)
          .meta({ description: 'A list of member account IDs to be updated.' }),
        dataSources: z
          .object({
            S3Logs: z
              .intersection(
                S3LogsConfigurationSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Describes whether S3 data event logs are enabled as a data source.',
                  }),
              )
              .exactOptional(),
            Kubernetes: z
              .intersection(
                KubernetesConfigurationSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Describes whether any Kubernetes logs are enabled as data sources.',
                  }),
              )
              .exactOptional(),
            MalwareProtection: z
              .intersection(
                MalwareProtectionConfigurationSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Describes whether Malware Protection is enabled as a data source.',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Contains information about which data sources are enabled.' })
          .exactOptional(),
        features: z
          .array(MemberFeaturesConfigurationSchema)
          .meta({
            description:
              'A list of features that will be updated for the specified member accounts.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
