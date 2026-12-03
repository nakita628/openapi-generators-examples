import { t, type UnwrapSchema } from 'elysia'
import {
  AccountDetailSchema,
  AccountIdSchema,
  AccountIdsSchema,
  CoverageFilterCriterionListSchema,
  CoverageSortKeySchema,
  CoverageStatisticsTypeSchema,
  CriterionSchema,
  DataSourceListSchema,
  DetectorFeatureConfigurationSchema,
  FilterCriterionListSchema,
  FindingIdSchema,
  FindingStatisticTypeSchema,
  FindingTypeSchema,
  KubernetesConfigurationSchema,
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
  StringSchema,
  TagValueSchema,
  UsageFeatureListSchema,
} from '../../components/schemas'

export const DetectorModel = {
  GetAdministratorAccountParams: t.Object({
    detectorId: t.String({ minLength: 1, maxLength: 300 }),
  }),
  GetAdministratorAccountHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  AcceptAdministratorInvitationParams: t.Object({
    detectorId: t.String({ minLength: 1, maxLength: 300 }),
  }),
  AcceptAdministratorInvitationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  AcceptAdministratorInvitationBody: t.Object({
    administratorId: t.String({
      description:
        "The account ID of the GuardDuty administrator account whose invitation you're accepting.",
    }),
    invitationId: t.String({
      description:
        'The value that is used to validate the administrator account to the member account.',
    }),
  }),
  GetMasterAccountParams: t.Object({ detectorId: t.String({ minLength: 1, maxLength: 300 }) }),
  GetMasterAccountHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  AcceptInvitationParams: t.Object({ detectorId: t.String({ minLength: 1, maxLength: 300 }) }),
  AcceptInvitationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  AcceptInvitationBody: t.Object({
    masterId: t.String({
      description:
        "The account ID of the GuardDuty administrator account whose invitation you're accepting.",
    }),
    invitationId: t.String({
      description:
        'The value that is used to validate the administrator account to the member account.',
    }),
  }),
  ArchiveFindingsParams: t.Object({ detectorId: t.String({ minLength: 1, maxLength: 300 }) }),
  ArchiveFindingsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ArchiveFindingsBody: t.Object({
    findingIds: t.Array(FindingIdSchema, {
      minItems: 0,
      maxItems: 50,
      description: 'The IDs of the findings that you want to archive.',
    }),
  }),
  ListDetectorsQuery: t.Object({
    maxResults: t.Optional(t.Integer({ minimum: 1, maximum: 50 })),
    nextToken: t.Optional(t.String()),
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  ListDetectorsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateDetectorHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateDetectorBody: t.Object({
    enable: t.Boolean({
      description: 'A Boolean value that specifies whether the detector is to be enabled.',
    }),
    clientToken: t.Optional(
      t.String({
        minLength: 0,
        maxLength: 64,
        description: 'The idempotency token for the create request.',
      }),
    ),
    findingPublishingFrequency: t.Optional(
      t.UnionEnum(['FIFTEEN_MINUTES', 'ONE_HOUR', 'SIX_HOURS'], {
        description: 'A value that specifies how frequently updated findings are exported.',
        default: undefined,
      }),
    ),
    dataSources: t.Optional(
      t.Object(
        {
          S3Logs: t.Optional(t.Intersect([S3LogsConfigurationSchema, t.Unknown()])),
          Kubernetes: t.Optional(t.Intersect([KubernetesConfigurationSchema, t.Unknown()])),
          MalwareProtection: t.Optional(
            t.Intersect([MalwareProtectionConfigurationSchema, t.Unknown()]),
          ),
        },
        { description: 'Contains information about which data sources are enabled.' },
      ),
    ),
    tags: t.Optional(
      t.Record(t.String(), TagValueSchema, {
        minProperties: 1,
        maxProperties: 200,
        description: 'The tags to be added to a new detector resource.',
      }),
    ),
    features: t.Optional(
      t.Array(DetectorFeatureConfigurationSchema, {
        description: 'A list of features that will be configured for the detector.',
      }),
    ),
  }),
  ListFiltersParams: t.Object({ detectorId: t.String({ minLength: 1, maxLength: 300 }) }),
  ListFiltersQuery: t.Object({
    maxResults: t.Optional(t.Integer({ minimum: 1, maximum: 50 })),
    nextToken: t.Optional(t.String()),
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  ListFiltersHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateFilterParams: t.Object({ detectorId: t.String({ minLength: 1, maxLength: 300 }) }),
  CreateFilterHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateFilterBody: t.Object({
    name: t.String({
      minLength: 3,
      maxLength: 64,
      description:
        'The name of the filter. Valid characters include period (.), underscore (_), dash (-), and alphanumeric characters. A whitespace is considered to be an invalid character.',
    }),
    description: t.Optional(
      t.String({
        minLength: 0,
        maxLength: 512,
        description:
          'The description of the filter. Valid characters include alphanumeric characters, and special characters such as hyphen, period, colon, underscore, parentheses (<code>{ }</code>, <code>[ ]</code>, and <code>( )</code>), forward slash, horizontal tab, vertical tab, newline, form feed, return, and whitespace.',
      }),
    ),
    action: t.Optional(
      t.UnionEnum(['NOOP', 'ARCHIVE'], {
        description:
          'Specifies the action that is to be applied to the findings that match the filter.',
        default: undefined,
      }),
    ),
    rank: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 100,
        description:
          'Specifies the position of the filter in the list of current filters. Also specifies the order in which this filter is applied to the findings.',
      }),
    ),
    findingCriteria: t.Object(
      { Criterion: t.Optional(t.Intersect([CriterionSchema, t.Unknown()])) },
      { description: 'Contains information about the criteria used for querying findings.' },
    ),
    clientToken: t.Optional(
      t.String({
        minLength: 0,
        maxLength: 64,
        description: 'The idempotency token for the create request.',
      }),
    ),
    tags: t.Optional(
      t.Record(t.String(), TagValueSchema, {
        minProperties: 1,
        maxProperties: 200,
        description: 'The tags to be added to a new filter resource.',
      }),
    ),
  }),
  ListIPSetsParams: t.Object({ detectorId: t.String({ minLength: 1, maxLength: 300 }) }),
  ListIPSetsQuery: t.Object({
    maxResults: t.Optional(t.Integer({ minimum: 1, maximum: 50 })),
    nextToken: t.Optional(t.String()),
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  ListIPSetsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateIPSetParams: t.Object({ detectorId: t.String({ minLength: 1, maxLength: 300 }) }),
  CreateIPSetHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateIPSetBody: t.Object({
    name: t.String({
      minLength: 1,
      maxLength: 300,
      description:
        '<p>The user-friendly name to identify the IPSet.</p> <p> Allowed characters are alphanumeric, whitespace, dash (-), and underscores (_).</p>',
    }),
    format: t.UnionEnum(['TXT', 'STIX', 'OTX_CSV', 'ALIEN_VAULT', 'PROOF_POINT', 'FIRE_EYE'], {
      description: 'The format of the file that contains the IPSet.',
      default: undefined,
    }),
    location: t.String({
      minLength: 1,
      maxLength: 300,
      description: 'The URI of the file that contains the IPSet. ',
    }),
    activate: t.Boolean({
      description:
        'A Boolean value that indicates whether GuardDuty is to start using the uploaded IPSet.',
    }),
    clientToken: t.Optional(
      t.String({
        minLength: 0,
        maxLength: 64,
        description: 'The idempotency token for the create request.',
      }),
    ),
    tags: t.Optional(
      t.Record(t.String(), TagValueSchema, {
        minProperties: 1,
        maxProperties: 200,
        description: 'The tags to be added to a new IP set resource.',
      }),
    ),
  }),
  ListMembersParams: t.Object({ detectorId: t.String({ minLength: 1, maxLength: 300 }) }),
  ListMembersQuery: t.Object({
    maxResults: t.Optional(t.Integer({ minimum: 1, maximum: 50 })),
    nextToken: t.Optional(t.String()),
    onlyAssociated: t.Optional(t.String()),
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  ListMembersHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateMembersParams: t.Object({ detectorId: t.String({ minLength: 1, maxLength: 300 }) }),
  CreateMembersHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateMembersBody: t.Object({
    accountDetails: t.Array(AccountDetailSchema, {
      minItems: 1,
      maxItems: 50,
      description:
        'A list of account ID and email address pairs of the accounts that you want to associate with the GuardDuty administrator account.',
    }),
  }),
  ListPublishingDestinationsParams: t.Object({
    detectorId: t.String({ minLength: 1, maxLength: 300 }),
  }),
  ListPublishingDestinationsQuery: t.Object({
    maxResults: t.Optional(t.Integer({ minimum: 1, maximum: 50 })),
    nextToken: t.Optional(t.String()),
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  ListPublishingDestinationsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreatePublishingDestinationParams: t.Object({
    detectorId: t.String({ minLength: 1, maxLength: 300 }),
  }),
  CreatePublishingDestinationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreatePublishingDestinationBody: t.Object({
    destinationType: t.Literal('S3', {
      description:
        'The type of resource for the publishing destination. Currently only Amazon S3 buckets are supported.',
    }),
    destinationProperties: t.Object(
      {
        DestinationArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
        KmsKeyArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
      },
      {
        description:
          'Contains the Amazon Resource Name (ARN) of the resource to publish to, such as an S3 bucket, and the ARN of the KMS key to use to encrypt published findings.',
      },
    ),
    clientToken: t.Optional(
      t.String({
        minLength: 0,
        maxLength: 64,
        description: 'The idempotency token for the request.',
      }),
    ),
  }),
  CreateSampleFindingsParams: t.Object({ detectorId: t.String({ minLength: 1, maxLength: 300 }) }),
  CreateSampleFindingsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateSampleFindingsBody: t.Object({
    findingTypes: t.Optional(
      t.Array(FindingTypeSchema, {
        minItems: 0,
        maxItems: 50,
        description: 'The types of sample findings to generate.',
      }),
    ),
  }),
  ListThreatIntelSetsParams: t.Object({ detectorId: t.String({ minLength: 1, maxLength: 300 }) }),
  ListThreatIntelSetsQuery: t.Object({
    maxResults: t.Optional(t.Integer({ minimum: 1, maximum: 50 })),
    nextToken: t.Optional(t.String()),
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  ListThreatIntelSetsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateThreatIntelSetParams: t.Object({ detectorId: t.String({ minLength: 1, maxLength: 300 }) }),
  CreateThreatIntelSetHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateThreatIntelSetBody: t.Object({
    name: t.String({
      minLength: 1,
      maxLength: 300,
      description:
        'A user-friendly ThreatIntelSet name displayed in all findings that are generated by activity that involves IP addresses included in this ThreatIntelSet.',
    }),
    format: t.UnionEnum(['TXT', 'STIX', 'OTX_CSV', 'ALIEN_VAULT', 'PROOF_POINT', 'FIRE_EYE'], {
      description: 'The format of the file that contains the ThreatIntelSet.',
      default: undefined,
    }),
    location: t.String({
      minLength: 1,
      maxLength: 300,
      description: 'The URI of the file that contains the ThreatIntelSet. ',
    }),
    activate: t.Boolean({
      description:
        'A Boolean value that indicates whether GuardDuty is to start using the uploaded ThreatIntelSet.',
    }),
    clientToken: t.Optional(
      t.String({
        minLength: 0,
        maxLength: 64,
        description: 'The idempotency token for the create request.',
      }),
    ),
    tags: t.Optional(
      t.Record(t.String(), TagValueSchema, {
        minProperties: 1,
        maxProperties: 200,
        description: 'The tags to be added to a new threat list resource.',
      }),
    ),
  }),
  GetDetectorParams: t.Object({ detectorId: t.String({ minLength: 1, maxLength: 300 }) }),
  GetDetectorHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateDetectorParams: t.Object({ detectorId: t.String({ minLength: 1, maxLength: 300 }) }),
  UpdateDetectorHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateDetectorBody: t.Object({
    enable: t.Optional(
      t.Boolean({ description: 'Specifies whether the detector is enabled or not enabled.' }),
    ),
    findingPublishingFrequency: t.Optional(
      t.UnionEnum(['FIFTEEN_MINUTES', 'ONE_HOUR', 'SIX_HOURS'], {
        description:
          'An enum value that specifies how frequently findings are exported, such as to CloudWatch Events.',
        default: undefined,
      }),
    ),
    dataSources: t.Optional(
      t.Object(
        {
          S3Logs: t.Optional(t.Intersect([S3LogsConfigurationSchema, t.Unknown()])),
          Kubernetes: t.Optional(t.Intersect([KubernetesConfigurationSchema, t.Unknown()])),
          MalwareProtection: t.Optional(
            t.Intersect([MalwareProtectionConfigurationSchema, t.Unknown()]),
          ),
        },
        { description: 'Contains information about which data sources are enabled.' },
      ),
    ),
    features: t.Optional(
      t.Array(DetectorFeatureConfigurationSchema, {
        description: 'Provides the features that will be updated for the detector.',
      }),
    ),
  }),
  DeleteDetectorParams: t.Object({ detectorId: t.String({ minLength: 1, maxLength: 300 }) }),
  DeleteDetectorHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  GetFilterParams: t.Object({
    detectorId: t.String({ minLength: 1, maxLength: 300 }),
    filterName: t.String(),
  }),
  GetFilterHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateFilterParams: t.Object({
    detectorId: t.String({ minLength: 1, maxLength: 300 }),
    filterName: t.String(),
  }),
  UpdateFilterHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateFilterBody: t.Object({
    description: t.Optional(
      t.String({
        minLength: 0,
        maxLength: 512,
        description:
          'The description of the filter. Valid characters include alphanumeric characters, and special characters such as hyphen, period, colon, underscore, parentheses (<code>{ }</code>, <code>[ ]</code>, and <code>( )</code>), forward slash, horizontal tab, vertical tab, newline, form feed, return, and whitespace.',
      }),
    ),
    action: t.Optional(
      t.UnionEnum(['NOOP', 'ARCHIVE'], {
        description:
          'Specifies the action that is to be applied to the findings that match the filter.',
        default: undefined,
      }),
    ),
    rank: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 100,
        description:
          'Specifies the position of the filter in the list of current filters. Also specifies the order in which this filter is applied to the findings.',
      }),
    ),
    findingCriteria: t.Optional(
      t.Object(
        { Criterion: t.Optional(t.Intersect([CriterionSchema, t.Unknown()])) },
        { description: 'Contains information about the criteria used for querying findings.' },
      ),
    ),
  }),
  DeleteFilterParams: t.Object({
    detectorId: t.String({ minLength: 1, maxLength: 300 }),
    filterName: t.String(),
  }),
  DeleteFilterHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  GetIPSetParams: t.Object({
    detectorId: t.String({ minLength: 1, maxLength: 300 }),
    ipSetId: t.String(),
  }),
  GetIPSetHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateIPSetParams: t.Object({
    detectorId: t.String({ minLength: 1, maxLength: 300 }),
    ipSetId: t.String(),
  }),
  UpdateIPSetHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateIPSetBody: t.Object({
    name: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 300,
        description: 'The unique ID that specifies the IPSet that you want to update.',
      }),
    ),
    location: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 300,
        description: 'The updated URI of the file that contains the IPSet. ',
      }),
    ),
    activate: t.Optional(
      t.Boolean({
        description: 'The updated Boolean value that specifies whether the IPSet is active or not.',
      }),
    ),
  }),
  DeleteIPSetParams: t.Object({
    detectorId: t.String({ minLength: 1, maxLength: 300 }),
    ipSetId: t.String(),
  }),
  DeleteIPSetHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DeleteMembersParams: t.Object({ detectorId: t.String({ minLength: 1, maxLength: 300 }) }),
  DeleteMembersHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DeleteMembersBody: t.Object({
    accountIds: t.Array(AccountIdSchema, {
      minItems: 1,
      maxItems: 50,
      description:
        'A list of account IDs of the GuardDuty member accounts that you want to delete.',
    }),
  }),
  DescribePublishingDestinationParams: t.Object({
    detectorId: t.String({ minLength: 1, maxLength: 300 }),
    destinationId: t.String(),
  }),
  DescribePublishingDestinationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdatePublishingDestinationParams: t.Object({
    detectorId: t.String({ minLength: 1, maxLength: 300 }),
    destinationId: t.String(),
  }),
  UpdatePublishingDestinationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdatePublishingDestinationBody: t.Object({
    destinationProperties: t.Optional(
      t.Object(
        {
          DestinationArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
          KmsKeyArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
        },
        {
          description:
            'Contains the Amazon Resource Name (ARN) of the resource to publish to, such as an S3 bucket, and the ARN of the KMS key to use to encrypt published findings.',
        },
      ),
    ),
  }),
  DeletePublishingDestinationParams: t.Object({
    detectorId: t.String({ minLength: 1, maxLength: 300 }),
    destinationId: t.String(),
  }),
  DeletePublishingDestinationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  GetThreatIntelSetParams: t.Object({
    detectorId: t.String({ minLength: 1, maxLength: 300 }),
    threatIntelSetId: t.String(),
  }),
  GetThreatIntelSetHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateThreatIntelSetParams: t.Object({
    detectorId: t.String({ minLength: 1, maxLength: 300 }),
    threatIntelSetId: t.String(),
  }),
  UpdateThreatIntelSetHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateThreatIntelSetBody: t.Object({
    name: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 300,
        description: 'The unique ID that specifies the ThreatIntelSet that you want to update.',
      }),
    ),
    location: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 300,
        description: 'The updated URI of the file that contains the ThreateIntelSet.',
      }),
    ),
    activate: t.Optional(
      t.Boolean({
        description:
          'The updated Boolean value that specifies whether the ThreateIntelSet is active or not.',
      }),
    ),
  }),
  DeleteThreatIntelSetParams: t.Object({
    detectorId: t.String({ minLength: 1, maxLength: 300 }),
    threatIntelSetId: t.String(),
  }),
  DeleteThreatIntelSetHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DescribeMalwareScansParams: t.Object({ detectorId: t.String({ minLength: 1, maxLength: 300 }) }),
  DescribeMalwareScansQuery: t.Object({
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  DescribeMalwareScansHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DescribeMalwareScansBody: t.Object({
    nextToken: t.Optional(
      t.String({
        description:
          'You can use this parameter when paginating results. Set the value of this parameter to null on your first call to the list action. For subsequent calls to the action, fill nextToken in the request with the value of NextToken from the previous response to continue listing data.',
      }),
    ),
    maxResults: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 50,
        description:
          'You can use this parameter to indicate the maximum number of items that you want in the response. The default value is 50. The maximum value is 50.',
      }),
    ),
    filterCriteria: t.Optional(
      t.Object(
        { FilterCriterion: t.Optional(t.Intersect([FilterCriterionListSchema, t.Unknown()])) },
        {
          description:
            'Represents the criteria to be used in the filter for describing scan entries.',
        },
      ),
    ),
    sortCriteria: t.Optional(
      t.Object(
        {
          AttributeName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
          OrderBy: t.Optional(t.Intersect([OrderBySchema, t.Unknown()])),
        },
        { description: 'Contains information about the criteria used for sorting findings.' },
      ),
    ),
  }),
  DescribeOrganizationConfigurationParams: t.Object({
    detectorId: t.String({ minLength: 1, maxLength: 300 }),
  }),
  DescribeOrganizationConfigurationQuery: t.Object({
    maxResults: t.Optional(t.Integer({ minimum: 1, maximum: 50 })),
    nextToken: t.Optional(t.String()),
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  DescribeOrganizationConfigurationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateOrganizationConfigurationParams: t.Object({
    detectorId: t.String({ minLength: 1, maxLength: 300 }),
  }),
  UpdateOrganizationConfigurationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateOrganizationConfigurationBody: t.Object({
    autoEnable: t.Optional(
      t.Boolean({
        description:
          '<p>Indicates whether to automatically enable member accounts in the organization.</p> <p>Even though this is still supported, we recommend using <code>AutoEnableOrganizationMembers</code> to achieve the similar results.</p>',
      }),
    ),
    dataSources: t.Optional(
      t.Object(
        {
          S3Logs: t.Optional(t.Intersect([OrganizationS3LogsConfigurationSchema, t.Unknown()])),
          Kubernetes: t.Optional(
            t.Intersect([OrganizationKubernetesConfigurationSchema, t.Unknown()]),
          ),
          MalwareProtection: t.Optional(
            t.Intersect([OrganizationMalwareProtectionConfigurationSchema, t.Unknown()]),
          ),
        },
        {
          description:
            'An object that contains information on which data sources will be configured to be automatically enabled for new members within the organization.',
        },
      ),
    ),
    features: t.Optional(
      t.Array(OrganizationFeatureConfigurationSchema, {
        description: 'A list of features that will be configured for the organization.',
      }),
    ),
    autoEnableOrganizationMembers: t.Optional(
      t.UnionEnum(['NEW', 'ALL', 'NONE'], {
        description:
          '<p>Indicates the auto-enablement configuration of GuardDuty for the member accounts in the organization. </p> <ul> <li> <p> <code>NEW</code>: Indicates that when a new account joins the organization, they will have GuardDuty enabled automatically. </p> </li> <li> <p> <code>ALL</code>: Indicates that all accounts in the Amazon Web Services Organization have GuardDuty enabled automatically. This includes <code>NEW</code> accounts that join the organization and accounts that may have been suspended or removed from the organization in GuardDuty.</p> </li> <li> <p> <code>NONE</code>: Indicates that GuardDuty will not be automatically enabled for any accounts in the organization. GuardDuty must be managed for each account individually by the administrator.</p> </li> </ul>',
        default: undefined,
      }),
    ),
  }),
  DisassociateFromAdministratorAccountParams: t.Object({
    detectorId: t.String({ minLength: 1, maxLength: 300 }),
  }),
  DisassociateFromAdministratorAccountHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DisassociateFromMasterAccountParams: t.Object({
    detectorId: t.String({ minLength: 1, maxLength: 300 }),
  }),
  DisassociateFromMasterAccountHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DisassociateMembersParams: t.Object({ detectorId: t.String({ minLength: 1, maxLength: 300 }) }),
  DisassociateMembersHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DisassociateMembersBody: t.Object({
    accountIds: t.Array(AccountIdSchema, {
      minItems: 1,
      maxItems: 50,
      description:
        'A list of account IDs of the GuardDuty member accounts that you want to disassociate from the administrator account.',
    }),
  }),
  GetCoverageStatisticsParams: t.Object({ detectorId: t.String({ minLength: 1, maxLength: 300 }) }),
  GetCoverageStatisticsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  GetCoverageStatisticsBody: t.Object({
    filterCriteria: t.Optional(
      t.Object(
        {
          FilterCriterion: t.Optional(
            t.Intersect([CoverageFilterCriterionListSchema, t.Unknown()]),
          ),
        },
        { description: 'Represents the criteria used in the filter.' },
      ),
    ),
    statisticsType: t.Array(CoverageStatisticsTypeSchema, {
      description: 'Represents the statistics type used to aggregate the coverage details.',
    }),
  }),
  GetFindingsParams: t.Object({ detectorId: t.String({ minLength: 1, maxLength: 300 }) }),
  GetFindingsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  GetFindingsBody: t.Object({
    findingIds: t.Array(FindingIdSchema, {
      minItems: 0,
      maxItems: 50,
      description: 'The IDs of the findings that you want to retrieve.',
    }),
    sortCriteria: t.Optional(
      t.Object(
        {
          AttributeName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
          OrderBy: t.Optional(t.Intersect([OrderBySchema, t.Unknown()])),
        },
        { description: 'Contains information about the criteria used for sorting findings.' },
      ),
    ),
  }),
  GetFindingsStatisticsParams: t.Object({ detectorId: t.String({ minLength: 1, maxLength: 300 }) }),
  GetFindingsStatisticsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  GetFindingsStatisticsBody: t.Object({
    findingStatisticTypes: t.Array(FindingStatisticTypeSchema, {
      minItems: 0,
      maxItems: 10,
      description: 'The types of finding statistics to retrieve.',
    }),
    findingCriteria: t.Optional(
      t.Object(
        { Criterion: t.Optional(t.Intersect([CriterionSchema, t.Unknown()])) },
        { description: 'Contains information about the criteria used for querying findings.' },
      ),
    ),
  }),
  GetMalwareScanSettingsParams: t.Object({
    detectorId: t.String({ minLength: 1, maxLength: 300 }),
  }),
  GetMalwareScanSettingsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateMalwareScanSettingsParams: t.Object({
    detectorId: t.String({ minLength: 1, maxLength: 300 }),
  }),
  UpdateMalwareScanSettingsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateMalwareScanSettingsBody: t.Object({
    scanResourceCriteria: t.Optional(
      t.Object(
        {
          Include: t.Optional(t.Intersect([ScanCriterionSchema, t.Unknown()])),
          Exclude: t.Optional(t.Intersect([ScanCriterionSchema, t.Unknown()])),
        },
        {
          description:
            'Contains information about criteria used to filter resources before triggering malware scan.',
        },
      ),
    ),
    ebsSnapshotPreservation: t.Optional(
      t.UnionEnum(['NO_RETENTION', 'RETENTION_WITH_FINDING'], {
        description: 'An enum value representing possible snapshot preservation settings.',
        default: undefined,
      }),
    ),
  }),
  GetMemberDetectorsParams: t.Object({ detectorId: t.String({ minLength: 1, maxLength: 300 }) }),
  GetMemberDetectorsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  GetMemberDetectorsBody: t.Object({
    accountIds: t.Array(AccountIdSchema, {
      minItems: 1,
      maxItems: 50,
      description: 'The account ID of the member account.',
    }),
  }),
  GetMembersParams: t.Object({ detectorId: t.String({ minLength: 1, maxLength: 300 }) }),
  GetMembersHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  GetMembersBody: t.Object({
    accountIds: t.Array(AccountIdSchema, {
      minItems: 1,
      maxItems: 50,
      description:
        'A list of account IDs of the GuardDuty member accounts that you want to describe.',
    }),
  }),
  GetRemainingFreeTrialDaysParams: t.Object({
    detectorId: t.String({ minLength: 1, maxLength: 300 }),
  }),
  GetRemainingFreeTrialDaysHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  GetRemainingFreeTrialDaysBody: t.Object({
    accountIds: t.Optional(
      t.Array(AccountIdSchema, {
        minItems: 1,
        maxItems: 50,
        description: 'A list of account identifiers of the GuardDuty member account.',
      }),
    ),
  }),
  GetUsageStatisticsParams: t.Object({ detectorId: t.String({ minLength: 1, maxLength: 300 }) }),
  GetUsageStatisticsQuery: t.Object({
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  GetUsageStatisticsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  GetUsageStatisticsBody: t.Object({
    usageStatisticsType: t.UnionEnum(
      [
        'SUM_BY_ACCOUNT',
        'SUM_BY_DATA_SOURCE',
        'SUM_BY_RESOURCE',
        'TOP_RESOURCES',
        'SUM_BY_FEATURES',
      ],
      { description: 'The type of usage statistics to retrieve.', default: undefined },
    ),
    usageCriteria: t.Object(
      {
        AccountIds: t.Optional(t.Intersect([AccountIdsSchema, t.Unknown()])),
        DataSources: t.Optional(t.Intersect([DataSourceListSchema, t.Unknown()])),
        Resources: t.Optional(t.Intersect([ResourceListSchema, t.Unknown()])),
        Features: t.Optional(t.Intersect([UsageFeatureListSchema, t.Unknown()])),
      },
      { description: 'Contains information about the criteria used to query usage statistics.' },
    ),
    unit: t.Optional(
      t.String({
        description:
          'The currency unit you would like to view your usage statistics in. Current valid values are USD.',
      }),
    ),
    maxResults: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 50,
        description: 'The maximum number of results to return in the response.',
      }),
    ),
    nextToken: t.Optional(
      t.String({
        description:
          'A token to use for paginating results that are returned in the response. Set the value of this parameter to null for the first request to a list action. For subsequent calls, use the NextToken value returned from the previous request to continue listing results after the first page.',
      }),
    ),
  }),
  InviteMembersParams: t.Object({ detectorId: t.String({ minLength: 1, maxLength: 300 }) }),
  InviteMembersHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  InviteMembersBody: t.Object({
    accountIds: t.Array(AccountIdSchema, {
      minItems: 1,
      maxItems: 50,
      description:
        'A list of account IDs of the accounts that you want to invite to GuardDuty as members.',
    }),
    disableEmailNotification: t.Optional(
      t.Boolean({
        description:
          'A Boolean value that specifies whether you want to disable email notification to the accounts that you are inviting to GuardDuty as members.',
      }),
    ),
    message: t.Optional(
      t.String({
        description:
          "The invitation message that you want to send to the accounts that you're inviting to GuardDuty as members.",
      }),
    ),
  }),
  ListCoverageParams: t.Object({ detectorId: t.String({ minLength: 1, maxLength: 300 }) }),
  ListCoverageQuery: t.Object({
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  ListCoverageHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ListCoverageBody: t.Object({
    nextToken: t.Optional(
      t.String({
        description:
          'A token to use for paginating results that are returned in the response. Set the value of this parameter to null for the first request to a list action. For subsequent calls, use the NextToken value returned from the previous request to continue listing results after the first page.',
      }),
    ),
    maxResults: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 50,
        description: 'The maximum number of results to return in the response.',
      }),
    ),
    filterCriteria: t.Optional(
      t.Object(
        {
          FilterCriterion: t.Optional(
            t.Intersect([CoverageFilterCriterionListSchema, t.Unknown()]),
          ),
        },
        { description: 'Represents the criteria used in the filter.' },
      ),
    ),
    sortCriteria: t.Optional(
      t.Object(
        {
          AttributeName: t.Optional(t.Intersect([CoverageSortKeySchema, t.Unknown()])),
          OrderBy: t.Optional(t.Intersect([OrderBySchema, t.Unknown()])),
        },
        { description: 'Information about the sorting criteria used in the coverage statistics.' },
      ),
    ),
  }),
  ListFindingsParams: t.Object({ detectorId: t.String({ minLength: 1, maxLength: 300 }) }),
  ListFindingsQuery: t.Object({
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  ListFindingsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ListFindingsBody: t.Object({
    findingCriteria: t.Optional(
      t.Object(
        { Criterion: t.Optional(t.Intersect([CriterionSchema, t.Unknown()])) },
        { description: 'Contains information about the criteria used for querying findings.' },
      ),
    ),
    sortCriteria: t.Optional(
      t.Object(
        {
          AttributeName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
          OrderBy: t.Optional(t.Intersect([OrderBySchema, t.Unknown()])),
        },
        { description: 'Contains information about the criteria used for sorting findings.' },
      ),
    ),
    maxResults: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 50,
        description:
          'You can use this parameter to indicate the maximum number of items you want in the response. The default value is 50. The maximum value is 50.',
      }),
    ),
    nextToken: t.Optional(
      t.String({
        description:
          'You can use this parameter when paginating results. Set the value of this parameter to null on your first call to the list action. For subsequent calls to the action, fill nextToken in the request with the value of NextToken from the previous response to continue listing data.',
      }),
    ),
  }),
  StartMonitoringMembersParams: t.Object({
    detectorId: t.String({ minLength: 1, maxLength: 300 }),
  }),
  StartMonitoringMembersHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  StartMonitoringMembersBody: t.Object({
    accountIds: t.Array(AccountIdSchema, {
      minItems: 1,
      maxItems: 50,
      description: 'A list of account IDs of the GuardDuty member accounts to start monitoring.',
    }),
  }),
  StopMonitoringMembersParams: t.Object({ detectorId: t.String({ minLength: 1, maxLength: 300 }) }),
  StopMonitoringMembersHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  StopMonitoringMembersBody: t.Object({
    accountIds: t.Array(AccountIdSchema, {
      minItems: 1,
      maxItems: 50,
      description: 'A list of account IDs for the member accounts to stop monitoring.',
    }),
  }),
  UnarchiveFindingsParams: t.Object({ detectorId: t.String({ minLength: 1, maxLength: 300 }) }),
  UnarchiveFindingsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UnarchiveFindingsBody: t.Object({
    findingIds: t.Array(FindingIdSchema, {
      minItems: 0,
      maxItems: 50,
      description: 'The IDs of the findings to unarchive.',
    }),
  }),
  UpdateFindingsFeedbackParams: t.Object({
    detectorId: t.String({ minLength: 1, maxLength: 300 }),
  }),
  UpdateFindingsFeedbackHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateFindingsFeedbackBody: t.Object({
    findingIds: t.Array(FindingIdSchema, {
      minItems: 0,
      maxItems: 50,
      description: 'The IDs of the findings that you want to mark as useful or not useful.',
    }),
    feedback: t.UnionEnum(['USEFUL', 'NOT_USEFUL'], {
      description: 'The feedback for the finding.',
      default: undefined,
    }),
    comments: t.Optional(
      t.String({ description: 'Additional feedback about the GuardDuty findings.' }),
    ),
  }),
  UpdateMemberDetectorsParams: t.Object({ detectorId: t.String({ minLength: 1, maxLength: 300 }) }),
  UpdateMemberDetectorsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateMemberDetectorsBody: t.Object({
    accountIds: t.Array(AccountIdSchema, {
      minItems: 1,
      maxItems: 50,
      description: 'A list of member account IDs to be updated.',
    }),
    dataSources: t.Optional(
      t.Object(
        {
          S3Logs: t.Optional(t.Intersect([S3LogsConfigurationSchema, t.Unknown()])),
          Kubernetes: t.Optional(t.Intersect([KubernetesConfigurationSchema, t.Unknown()])),
          MalwareProtection: t.Optional(
            t.Intersect([MalwareProtectionConfigurationSchema, t.Unknown()]),
          ),
        },
        { description: 'Contains information about which data sources are enabled.' },
      ),
    ),
    features: t.Optional(
      t.Array(MemberFeaturesConfigurationSchema, {
        description: 'A list of features that will be updated for the specified member accounts.',
      }),
    ),
  }),
} as const

export type DetectorModel = {
  [k in keyof typeof DetectorModel]: UnwrapSchema<(typeof DetectorModel)[k]>
}
