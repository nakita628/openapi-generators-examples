import { t } from 'elysia'

export const AcceptAdministratorInvitationResponseSchema = t.Object({})

export const BadRequestExceptionSchema = t.Unknown()

export const InternalServerErrorExceptionSchema = t.Unknown()

export const AcceptInvitationResponseSchema = t.Object(
  {},
  {
    description: 'This output is deprecated, use AcceptAdministratorInvitationResponse instead',
    deprecated: true,
  },
)

export const ArchiveFindingsResponseSchema = t.Object({})

export const FindingIdSchema = t.String({ minLength: 1, maxLength: 300 })

export const DetectorIdSchema = t.String({ minLength: 1, maxLength: 300 })

export const DataSourceStatusSchema = t.UnionEnum(['ENABLED', 'DISABLED'], { default: undefined })

export const StringSchema = t.String()

export const EbsVolumesResultSchema = t.Object(
  {
    Status: t.Optional(t.Intersect([DataSourceStatusSchema, t.Unknown()])),
    Reason: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Describes the configuration of scanning EBS volumes as a data source.' },
)

export const ScanEc2InstanceWithFindingsResultSchema = t.Object(
  { EbsVolumes: t.Optional(t.Intersect([EbsVolumesResultSchema, t.Unknown()])) },
  {
    description:
      'An object that contains information on the status of whether Malware Protection for EC2 instances with findings will be enabled as a data source.',
  },
)

export const MalwareProtectionConfigurationResultSchema = t.Object(
  {
    ScanEc2InstanceWithFindings: t.Optional(
      t.Intersect([ScanEc2InstanceWithFindingsResultSchema, t.Unknown()]),
    ),
    ServiceRole: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      'An object that contains information on the status of all Malware Protection data sources.',
  },
)

export const UnprocessedDataSourcesResultSchema = t.Object(
  {
    MalwareProtection: t.Optional(
      t.Intersect([MalwareProtectionConfigurationResultSchema, t.Unknown()]),
    ),
  },
  { description: "Specifies the names of the data sources that couldn't be enabled." },
)

export const CreateDetectorResponseSchema = t.Object({
  DetectorId: t.Optional(t.Intersect([DetectorIdSchema, t.Unknown()])),
  UnprocessedDataSources: t.Optional(
    t.Intersect([UnprocessedDataSourcesResultSchema, t.Unknown()]),
  ),
})

export const BooleanSchema = t.Boolean()

export const S3LogsConfigurationSchema = t.Object(
  { Enable: t.Intersect([BooleanSchema, t.Unknown()]) },
  { description: 'Describes whether S3 data event logs will be enabled as a data source.' },
)

export const KubernetesAuditLogsConfigurationSchema = t.Object(
  { Enable: t.Intersect([BooleanSchema, t.Unknown()]) },
  { description: 'Describes whether Kubernetes audit logs are enabled as a data source.' },
)

export const KubernetesConfigurationSchema = t.Object(
  { AuditLogs: t.Intersect([KubernetesAuditLogsConfigurationSchema, t.Unknown()]) },
  { description: 'Describes whether any Kubernetes data sources are enabled.' },
)

export const ScanEc2InstanceWithFindingsSchema = t.Object(
  { EbsVolumes: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])) },
  {
    description:
      'Describes whether Malware Protection for EC2 instances with findings will be enabled as a data source.',
  },
)

export const MalwareProtectionConfigurationSchema = t.Object(
  {
    ScanEc2InstanceWithFindings: t.Optional(
      t.Intersect([ScanEc2InstanceWithFindingsSchema, t.Unknown()]),
    ),
  },
  { description: 'Describes whether Malware Protection will be enabled as a data source.' },
)

export const TagValueSchema = t.String({ maxLength: 256 })

export const DetectorFeatureSchema = t.UnionEnum(
  [
    'S3_DATA_EVENTS',
    'EKS_AUDIT_LOGS',
    'EBS_MALWARE_PROTECTION',
    'RDS_LOGIN_EVENTS',
    'EKS_RUNTIME_MONITORING',
    'LAMBDA_NETWORK_LOGS',
  ],
  { default: undefined },
)

export const FeatureStatusSchema = t.UnionEnum(['ENABLED', 'DISABLED'], { default: undefined })

export const FeatureAdditionalConfigurationSchema = t.Literal('EKS_ADDON_MANAGEMENT')

export const DetectorAdditionalConfigurationSchema = t.Object(
  {
    Name: t.Optional(t.Intersect([FeatureAdditionalConfigurationSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([FeatureStatusSchema, t.Unknown()])),
  },
  {
    description:
      'Information about the additional configuration for a feature in your GuardDuty account.',
  },
)

export const DetectorAdditionalConfigurationsSchema = t.Array(DetectorAdditionalConfigurationSchema)

export const DetectorFeatureConfigurationSchema = t.Object(
  {
    Name: t.Optional(t.Intersect([DetectorFeatureSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([FeatureStatusSchema, t.Unknown()])),
    AdditionalConfiguration: t.Optional(
      t.Intersect([DetectorAdditionalConfigurationsSchema, t.Unknown()]),
    ),
  },
  { description: 'Contains information about a GuardDuty feature.' },
)

export const FilterNameSchema = t.String({ minLength: 3, maxLength: 64 })

export const CreateFilterResponseSchema = t.Object({
  Name: t.Intersect([FilterNameSchema, t.Unknown()]),
})

export const EqSchema = t.Array(StringSchema)

export const NeqSchema = t.Array(StringSchema)

export const IntegerSchema = t.Integer({ maximum: 9007199254740991 })

export const EqualsSchema = t.Array(StringSchema)

export const NotEqualsSchema = t.Array(StringSchema)

export const LongSchema = t.Integer({ maximum: 9007199254740991 })

export const ConditionSchema = t.Object(
  {
    Eq: t.Optional(t.Intersect([EqSchema, t.Unknown()])),
    Neq: t.Optional(t.Intersect([NeqSchema, t.Unknown()])),
    Gt: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    Gte: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    Lt: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    Lte: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    Equals: t.Optional(t.Intersect([EqualsSchema, t.Unknown()])),
    NotEquals: t.Optional(t.Intersect([NotEqualsSchema, t.Unknown()])),
    GreaterThan: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    GreaterThanOrEqual: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    LessThan: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    LessThanOrEqual: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
  },
  { description: 'Contains information about the condition.' },
)

export const CriterionSchema = t.Record(t.String(), ConditionSchema)

export const CreateIPSetResponseSchema = t.Object({
  IpSetId: t.Intersect([StringSchema, t.Unknown()]),
})

export const AccountIdSchema = t.String({ minLength: 12, maxLength: 12 })

export const UnprocessedAccountSchema = t.Object(
  {
    AccountId: t.Intersect([AccountIdSchema, t.Unknown()]),
    Result: t.Intersect([StringSchema, t.Unknown()]),
  },
  { description: "Contains information about the accounts that weren't processed." },
)

export const UnprocessedAccountsSchema = t.Array(UnprocessedAccountSchema, {
  minItems: 0,
  maxItems: 50,
})

export const CreateMembersResponseSchema = t.Object({
  UnprocessedAccounts: t.Intersect([UnprocessedAccountsSchema, t.Unknown()]),
})

export const EmailSchema = t.String({ minLength: 1, maxLength: 64 })

export const AccountDetailSchema = t.Object(
  {
    AccountId: t.Intersect([AccountIdSchema, t.Unknown()]),
    Email: t.Intersect([EmailSchema, t.Unknown()]),
  },
  { description: 'Contains information about the account.' },
)

export const CreatePublishingDestinationResponseSchema = t.Object({
  DestinationId: t.Intersect([StringSchema, t.Unknown()]),
})

export const CreateSampleFindingsResponseSchema = t.Object({})

export const FindingTypeSchema = t.String({ minLength: 1, maxLength: 50 })

export const CreateThreatIntelSetResponseSchema = t.Object({
  ThreatIntelSetId: t.Intersect([StringSchema, t.Unknown()]),
})

export const DeclineInvitationsResponseSchema = t.Object({
  UnprocessedAccounts: t.Intersect([UnprocessedAccountsSchema, t.Unknown()]),
})

export const DeleteDetectorResponseSchema = t.Object({})

export const DeleteFilterResponseSchema = t.Object({})

export const DeleteIPSetResponseSchema = t.Object({})

export const DeleteInvitationsResponseSchema = t.Object({
  UnprocessedAccounts: t.Intersect([UnprocessedAccountsSchema, t.Unknown()]),
})

export const DeleteMembersResponseSchema = t.Object({
  UnprocessedAccounts: t.Intersect([UnprocessedAccountsSchema, t.Unknown()]),
})

export const DeletePublishingDestinationResponseSchema = t.Object({})

export const DeleteThreatIntelSetResponseSchema = t.Object({})

export const NonEmptyStringSchema = t.String({ minLength: 1, maxLength: 200 })

export const ScanStatusSchema = t.UnionEnum(['RUNNING', 'COMPLETED', 'FAILED'], {
  default: undefined,
})

export const TimestampSchema = t.Date()

export const TriggerDetailsSchema = t.Object(
  {
    GuardDutyFindingId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  },
  { description: 'Represents the reason the scan was triggered.' },
)

export const InstanceArnSchema = t.String({
  pattern:
    '^arn:(aws|aws-cn|aws-us-gov):[a-z]+:[a-z]+(-[0-9]+|-[a-z]+)+:([0-9]{12}):[a-z\\-]+\\/[a-zA-Z0-9]*$',
})

export const ResourceDetailsSchema = t.Object(
  { InstanceArn: t.Optional(t.Intersect([InstanceArnSchema, t.Unknown()])) },
  { description: 'Represents the resources that were scanned in the scan entry.' },
)

export const ScanResultSchema = t.UnionEnum(['CLEAN', 'INFECTED'], { default: undefined })

export const ScanResultDetailsSchema = t.Object(
  { ScanResult: t.Optional(t.Intersect([ScanResultSchema, t.Unknown()])) },
  { description: 'Represents the result of the scan.' },
)

export const PositiveLongSchema = t.Integer({ minimum: 0, maximum: 9007199254740991 })

export const VolumeDetailSchema = t.Object(
  {
    VolumeArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    VolumeType: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DeviceName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    VolumeSizeInGB: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    EncryptionType: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SnapshotArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    KmsKeyArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Contains EBS volume details.' },
)

export const VolumeDetailsSchema = t.Array(VolumeDetailSchema)

export const ScanSchema = t.Object(
  {
    DetectorId: t.Optional(t.Intersect([DetectorIdSchema, t.Unknown()])),
    AdminDetectorId: t.Optional(t.Intersect([DetectorIdSchema, t.Unknown()])),
    ScanId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    ScanStatus: t.Optional(t.Intersect([ScanStatusSchema, t.Unknown()])),
    FailureReason: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    ScanStartTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    ScanEndTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    TriggerDetails: t.Optional(t.Intersect([TriggerDetailsSchema, t.Unknown()])),
    ResourceDetails: t.Optional(t.Intersect([ResourceDetailsSchema, t.Unknown()])),
    ScanResultDetails: t.Optional(t.Intersect([ScanResultDetailsSchema, t.Unknown()])),
    AccountId: t.Optional(t.Intersect([AccountIdSchema, t.Unknown()])),
    TotalBytes: t.Optional(t.Intersect([PositiveLongSchema, t.Unknown()])),
    FileCount: t.Optional(t.Intersect([PositiveLongSchema, t.Unknown()])),
    AttachedVolumes: t.Optional(t.Intersect([VolumeDetailsSchema, t.Unknown()])),
  },
  { description: 'Contains information about a malware scan.' },
)

export const ScansSchema = t.Array(ScanSchema)

export const DescribeMalwareScansResponseSchema = t.Object({
  Scans: t.Intersect([ScansSchema, t.Unknown()]),
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const CriterionKeySchema = t.UnionEnum(
  [
    'EC2_INSTANCE_ARN',
    'SCAN_ID',
    'ACCOUNT_ID',
    'GUARDDUTY_FINDING_ID',
    'SCAN_START_TIME',
    'SCAN_STATUS',
  ],
  { default: undefined },
)

export const LongValueSchema = t.Integer({ maximum: 9007199254740991 })

export const FilterConditionSchema = t.Object(
  {
    EqualsValue: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    GreaterThan: t.Optional(t.Intersect([LongValueSchema, t.Unknown()])),
    LessThan: t.Optional(t.Intersect([LongValueSchema, t.Unknown()])),
  },
  { description: 'Contains information about the condition.' },
)

export const FilterCriterionSchema = t.Object(
  {
    CriterionKey: t.Optional(t.Intersect([CriterionKeySchema, t.Unknown()])),
    FilterCondition: t.Optional(t.Intersect([FilterConditionSchema, t.Unknown()])),
  },
  {
    description:
      'Represents a condition that when matched will be added to the response of the operation. Irrespective of using any filter criteria, an administrator account can view the scan entries for all of its member accounts. However, each member account can view the scan entries only for their own account.',
  },
)

export const FilterCriterionListSchema = t.Array(FilterCriterionSchema, {
  minItems: 0,
  maxItems: 1,
})

export const OrderBySchema = t.UnionEnum(['ASC', 'DESC'], { default: undefined })

export const OrganizationS3LogsConfigurationResultSchema = t.Object(
  { AutoEnable: t.Intersect([BooleanSchema, t.Unknown()]) },
  {
    description:
      'The current configuration of S3 data event logs as a data source for the organization.',
  },
)

export const OrganizationKubernetesAuditLogsConfigurationResultSchema = t.Object(
  { AutoEnable: t.Intersect([BooleanSchema, t.Unknown()]) },
  {
    description:
      'The current configuration of Kubernetes audit logs as a data source for the organization.',
  },
)

export const OrganizationKubernetesConfigurationResultSchema = t.Object(
  {
    AuditLogs: t.Intersect([OrganizationKubernetesAuditLogsConfigurationResultSchema, t.Unknown()]),
  },
  { description: 'The current configuration of all Kubernetes data sources for the organization.' },
)

export const OrganizationEbsVolumesResultSchema = t.Object(
  { AutoEnable: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])) },
  {
    description:
      'An object that contains information on the status of whether EBS volumes scanning will be enabled as a data source for an organization.',
  },
)

export const OrganizationScanEc2InstanceWithFindingsResultSchema = t.Object(
  { EbsVolumes: t.Optional(t.Intersect([OrganizationEbsVolumesResultSchema, t.Unknown()])) },
  {
    description:
      'An object that contains information on the status of scanning EC2 instances with findings for an organization.',
  },
)

export const OrganizationMalwareProtectionConfigurationResultSchema = t.Object(
  {
    ScanEc2InstanceWithFindings: t.Optional(
      t.Intersect([OrganizationScanEc2InstanceWithFindingsResultSchema, t.Unknown()]),
    ),
  },
  {
    description:
      'An object that contains information on the status of all Malware Protection data source for an organization.',
  },
)

export const OrganizationDataSourceConfigurationsResultSchema = t.Object(
  {
    S3Logs: t.Intersect([OrganizationS3LogsConfigurationResultSchema, t.Unknown()]),
    Kubernetes: t.Optional(
      t.Intersect([OrganizationKubernetesConfigurationResultSchema, t.Unknown()]),
    ),
    MalwareProtection: t.Optional(
      t.Intersect([OrganizationMalwareProtectionConfigurationResultSchema, t.Unknown()]),
    ),
  },
  {
    description:
      'An object that contains information on which data sources are automatically enabled for new members within the organization.',
  },
)

export const OrgFeatureSchema = t.UnionEnum(
  [
    'S3_DATA_EVENTS',
    'EKS_AUDIT_LOGS',
    'EBS_MALWARE_PROTECTION',
    'RDS_LOGIN_EVENTS',
    'EKS_RUNTIME_MONITORING',
    'LAMBDA_NETWORK_LOGS',
  ],
  { default: undefined },
)

export const OrgFeatureStatusSchema = t.UnionEnum(['NEW', 'NONE'], { default: undefined })

export const OrgFeatureAdditionalConfigurationSchema = t.Literal('EKS_ADDON_MANAGEMENT')

export const OrganizationAdditionalConfigurationResultSchema = t.Object(
  {
    Name: t.Optional(t.Intersect([OrgFeatureAdditionalConfigurationSchema, t.Unknown()])),
    AutoEnable: t.Optional(t.Intersect([OrgFeatureStatusSchema, t.Unknown()])),
  },
  {
    description:
      'A list of additional configuration which will be configured for the organization.',
  },
)

export const OrganizationAdditionalConfigurationResultsSchema = t.Array(
  OrganizationAdditionalConfigurationResultSchema,
)

export const OrganizationFeatureConfigurationResultSchema = t.Object(
  {
    Name: t.Optional(t.Intersect([OrgFeatureSchema, t.Unknown()])),
    AutoEnable: t.Optional(t.Intersect([OrgFeatureStatusSchema, t.Unknown()])),
    AdditionalConfiguration: t.Optional(
      t.Intersect([OrganizationAdditionalConfigurationResultsSchema, t.Unknown()]),
    ),
  },
  { description: 'A list of features which will be configured for the organization.' },
)

export const OrganizationFeaturesConfigurationsResultsSchema = t.Array(
  OrganizationFeatureConfigurationResultSchema,
)

export const AutoEnableMembersSchema = t.UnionEnum(['NEW', 'ALL', 'NONE'], { default: undefined })

export const DescribeOrganizationConfigurationResponseSchema = t.Object({
  AutoEnable: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  MemberAccountLimitReached: t.Intersect([BooleanSchema, t.Unknown()]),
  DataSources: t.Optional(
    t.Intersect([OrganizationDataSourceConfigurationsResultSchema, t.Unknown()]),
  ),
  Features: t.Optional(t.Intersect([OrganizationFeaturesConfigurationsResultsSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  AutoEnableOrganizationMembers: t.Optional(t.Intersect([AutoEnableMembersSchema, t.Unknown()])),
})

export const DestinationTypeSchema = t.Literal('S3')

export const PublishingStatusSchema = t.UnionEnum(
  ['PENDING_VERIFICATION', 'PUBLISHING', 'UNABLE_TO_PUBLISH_FIX_DESTINATION_PROPERTY', 'STOPPED'],
  { default: undefined },
)

export const DestinationPropertiesSchema = t.Object(
  {
    DestinationArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    KmsKeyArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      'Contains the Amazon Resource Name (ARN) of the resource to publish to, such as an S3 bucket, and the ARN of the KMS key to use to encrypt published findings.',
  },
)

export const DescribePublishingDestinationResponseSchema = t.Object({
  DestinationId: t.Intersect([StringSchema, t.Unknown()]),
  DestinationType: t.Intersect([DestinationTypeSchema, t.Unknown()]),
  Status: t.Intersect([PublishingStatusSchema, t.Unknown()]),
  PublishingFailureStartTimestamp: t.Intersect([LongSchema, t.Unknown()]),
  DestinationProperties: t.Intersect([DestinationPropertiesSchema, t.Unknown()]),
})

export const DisableOrganizationAdminAccountResponseSchema = t.Object({})

export const DisassociateFromAdministratorAccountResponseSchema = t.Object({})

export const DisassociateFromMasterAccountResponseSchema = t.Object(
  {},
  {
    description:
      'This output is deprecated, use DisassociateFromAdministratorAccountResponse instead',
    deprecated: true,
  },
)

export const DisassociateMembersResponseSchema = t.Object({
  UnprocessedAccounts: t.Intersect([UnprocessedAccountsSchema, t.Unknown()]),
})

export const EnableOrganizationAdminAccountResponseSchema = t.Object({})

export const AdministratorSchema = t.Object(
  {
    AccountId: t.Optional(t.Intersect([AccountIdSchema, t.Unknown()])),
    InvitationId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    RelationshipStatus: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    InvitedAt: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Contains information about the administrator account and invitation.' },
)

export const GetAdministratorAccountResponseSchema = t.Object({
  Administrator: t.Intersect([AdministratorSchema, t.Unknown()]),
})

export const CountByResourceTypeSchema = t.Record(t.String(), LongSchema)

export const CountByCoverageStatusSchema = t.Record(t.String(), LongSchema)

export const CoverageStatisticsSchema = t.Object(
  {
    CountByResourceType: t.Optional(t.Intersect([CountByResourceTypeSchema, t.Unknown()])),
    CountByCoverageStatus: t.Optional(t.Intersect([CountByCoverageStatusSchema, t.Unknown()])),
  },
  { description: 'Information about the coverage statistics for a resource.' },
)

export const GetCoverageStatisticsResponseSchema = t.Object({
  CoverageStatistics: t.Optional(t.Intersect([CoverageStatisticsSchema, t.Unknown()])),
})

export const CoverageFilterCriterionKeySchema = t.UnionEnum(
  ['ACCOUNT_ID', 'CLUSTER_NAME', 'RESOURCE_TYPE', 'COVERAGE_STATUS', 'ADDON_VERSION'],
  { default: undefined },
)

export const CoverageFilterConditionSchema = t.Object(
  {
    Equals: t.Optional(t.Intersect([EqualsSchema, t.Unknown()])),
    NotEquals: t.Optional(t.Intersect([NotEqualsSchema, t.Unknown()])),
  },
  {
    description:
      'Represents a condition that when matched will be added to the response of the operation.',
  },
)

export const CoverageFilterCriterionSchema = t.Object(
  {
    CriterionKey: t.Optional(t.Intersect([CoverageFilterCriterionKeySchema, t.Unknown()])),
    FilterCondition: t.Optional(t.Intersect([CoverageFilterConditionSchema, t.Unknown()])),
  },
  {
    description:
      'Represents a condition that when matched will be added to the response of the operation.',
  },
)

export const CoverageFilterCriterionListSchema = t.Array(CoverageFilterCriterionSchema, {
  minItems: 0,
  maxItems: 50,
})

export const CoverageStatisticsTypeSchema = t.UnionEnum(
  ['COUNT_BY_RESOURCE_TYPE', 'COUNT_BY_COVERAGE_STATUS'],
  { default: undefined },
)

export const FindingPublishingFrequencySchema = t.UnionEnum(
  ['FIFTEEN_MINUTES', 'ONE_HOUR', 'SIX_HOURS'],
  { default: undefined },
)

export const DetectorStatusSchema = t.UnionEnum(['ENABLED', 'DISABLED'], { default: undefined })

export const CloudTrailConfigurationResultSchema = t.Object(
  { Status: t.Intersect([DataSourceStatusSchema, t.Unknown()]) },
  {
    description:
      'Contains information on the status of CloudTrail as a data source for the detector.',
  },
)

export const DNSLogsConfigurationResultSchema = t.Object(
  { Status: t.Intersect([DataSourceStatusSchema, t.Unknown()]) },
  { description: 'Contains information on the status of DNS logs as a data source.' },
)

export const FlowLogsConfigurationResultSchema = t.Object(
  { Status: t.Intersect([DataSourceStatusSchema, t.Unknown()]) },
  { description: 'Contains information on the status of VPC flow logs as a data source.' },
)

export const S3LogsConfigurationResultSchema = t.Object(
  { Status: t.Intersect([DataSourceStatusSchema, t.Unknown()]) },
  { description: 'Describes whether S3 data event logs will be enabled as a data source.' },
)

export const KubernetesAuditLogsConfigurationResultSchema = t.Object(
  { Status: t.Intersect([DataSourceStatusSchema, t.Unknown()]) },
  { description: 'Describes whether Kubernetes audit logs are enabled as a data source.' },
)

export const KubernetesConfigurationResultSchema = t.Object(
  { AuditLogs: t.Intersect([KubernetesAuditLogsConfigurationResultSchema, t.Unknown()]) },
  { description: 'Describes whether any Kubernetes logs will be enabled as a data source.' },
)

export const DataSourceConfigurationsResultSchema = t.Object(
  {
    CloudTrail: t.Intersect([CloudTrailConfigurationResultSchema, t.Unknown()]),
    DNSLogs: t.Intersect([DNSLogsConfigurationResultSchema, t.Unknown()]),
    FlowLogs: t.Intersect([FlowLogsConfigurationResultSchema, t.Unknown()]),
    S3Logs: t.Intersect([S3LogsConfigurationResultSchema, t.Unknown()]),
    Kubernetes: t.Optional(t.Intersect([KubernetesConfigurationResultSchema, t.Unknown()])),
    MalwareProtection: t.Optional(
      t.Intersect([MalwareProtectionConfigurationResultSchema, t.Unknown()]),
    ),
  },
  { description: 'Contains information on the status of data sources for the detector.' },
)

export const TagMapSchema = t.Record(t.String(), TagValueSchema, {
  minProperties: 1,
  maxProperties: 200,
})

export const DetectorFeatureResultSchema = t.UnionEnum(
  [
    'FLOW_LOGS',
    'CLOUD_TRAIL',
    'DNS_LOGS',
    'S3_DATA_EVENTS',
    'EKS_AUDIT_LOGS',
    'EBS_MALWARE_PROTECTION',
    'RDS_LOGIN_EVENTS',
    'EKS_RUNTIME_MONITORING',
    'LAMBDA_NETWORK_LOGS',
  ],
  { default: undefined },
)

export const DetectorAdditionalConfigurationResultSchema = t.Object(
  {
    Name: t.Optional(t.Intersect([FeatureAdditionalConfigurationSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([FeatureStatusSchema, t.Unknown()])),
    UpdatedAt: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  },
  { description: 'Information about the additional configuration.' },
)

export const DetectorAdditionalConfigurationResultsSchema = t.Array(
  DetectorAdditionalConfigurationResultSchema,
)

export const DetectorFeatureConfigurationResultSchema = t.Object(
  {
    Name: t.Optional(t.Intersect([DetectorFeatureResultSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([FeatureStatusSchema, t.Unknown()])),
    UpdatedAt: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    AdditionalConfiguration: t.Optional(
      t.Intersect([DetectorAdditionalConfigurationResultsSchema, t.Unknown()]),
    ),
  },
  { description: 'Contains information about a GuardDuty feature.' },
)

export const DetectorFeatureConfigurationsResultsSchema = t.Array(
  DetectorFeatureConfigurationResultSchema,
)

export const GetDetectorResponseSchema = t.Object({
  CreatedAt: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  FindingPublishingFrequency: t.Optional(
    t.Intersect([FindingPublishingFrequencySchema, t.Unknown()]),
  ),
  ServiceRole: t.Intersect([StringSchema, t.Unknown()]),
  Status: t.Intersect([DetectorStatusSchema, t.Unknown()]),
  UpdatedAt: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  DataSources: t.Optional(t.Intersect([DataSourceConfigurationsResultSchema, t.Unknown()])),
  Tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
  Features: t.Optional(t.Intersect([DetectorFeatureConfigurationsResultsSchema, t.Unknown()])),
})

export const FilterDescriptionSchema = t.String({ minLength: 0, maxLength: 512 })

export const FilterActionSchema = t.UnionEnum(['NOOP', 'ARCHIVE'], { default: undefined })

export const FilterRankSchema = t.Integer({ minimum: 1, maximum: 100 })

export const FindingCriteriaSchema = t.Object(
  { Criterion: t.Optional(t.Intersect([CriterionSchema, t.Unknown()])) },
  { description: 'Contains information about the criteria used for querying findings.' },
)

export const GetFilterResponseSchema = t.Object({
  Name: t.Intersect([FilterNameSchema, t.Unknown()]),
  Description: t.Optional(t.Intersect([FilterDescriptionSchema, t.Unknown()])),
  Action: t.Intersect([FilterActionSchema, t.Unknown()]),
  Rank: t.Optional(t.Intersect([FilterRankSchema, t.Unknown()])),
  FindingCriteria: t.Intersect([FindingCriteriaSchema, t.Unknown()]),
  Tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
})

export const DoubleSchema = t.Number({ format: 'double' })

export const AccessKeyDetailsSchema = t.Object(
  {
    AccessKeyId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    PrincipalId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    UserName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    UserType: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Contains information about the access keys.' },
)

export const OwnerSchema = t.Object(
  { Id: t.Optional(t.Intersect([StringSchema, t.Unknown()])) },
  { description: 'Contains information on the owner of the bucket.' },
)

export const TagSchema = t.Object(
  {
    Key: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Value: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Contains information about a tag associated with the EC2 instance.' },
)

export const TagsSchema = t.Array(TagSchema)

export const DefaultServerSideEncryptionSchema = t.Object(
  {
    EncryptionType: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    KmsMasterKeyArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      'Contains information on the server side encryption method used in the S3 bucket. See <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/serv-side-encryption.html">S3 Server-Side Encryption</a> for more information.',
  },
)

export const AccessControlListSchema = t.Object(
  {
    AllowsPublicReadAccess: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    AllowsPublicWriteAccess: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { description: 'Contains information on the current access control policies for the bucket.' },
)

export const BucketPolicySchema = t.Object(
  {
    AllowsPublicReadAccess: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    AllowsPublicWriteAccess: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { description: 'Contains information on the current bucket policies for the S3 bucket.' },
)

export const BlockPublicAccessSchema = t.Object(
  {
    IgnorePublicAcls: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    RestrictPublicBuckets: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    BlockPublicAcls: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    BlockPublicPolicy: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  {
    description:
      'Contains information on how the bucker owner\'s S3 Block Public Access settings are being applied to the S3 bucket. See <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/access-control-block-public-access.html">S3 Block Public Access</a> for more information. ',
  },
)

export const BucketLevelPermissionsSchema = t.Object(
  {
    AccessControlList: t.Optional(t.Intersect([AccessControlListSchema, t.Unknown()])),
    BucketPolicy: t.Optional(t.Intersect([BucketPolicySchema, t.Unknown()])),
    BlockPublicAccess: t.Optional(t.Intersect([BlockPublicAccessSchema, t.Unknown()])),
  },
  { description: 'Contains information about the bucket level permissions for the S3 bucket.' },
)

export const AccountLevelPermissionsSchema = t.Object(
  { BlockPublicAccess: t.Optional(t.Intersect([BlockPublicAccessSchema, t.Unknown()])) },
  { description: 'Contains information about the account level permissions on the S3 bucket.' },
)

export const PermissionConfigurationSchema = t.Object(
  {
    BucketLevelPermissions: t.Optional(t.Intersect([BucketLevelPermissionsSchema, t.Unknown()])),
    AccountLevelPermissions: t.Optional(t.Intersect([AccountLevelPermissionsSchema, t.Unknown()])),
  },
  { description: 'Contains information about how permissions are configured for the S3 bucket.' },
)

export const PublicAccessSchema = t.Object(
  {
    PermissionConfiguration: t.Optional(t.Intersect([PermissionConfigurationSchema, t.Unknown()])),
    EffectivePermission: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Describes the public access policies that apply to the S3 bucket.' },
)

export const S3BucketDetailSchema = t.Object(
  {
    Arn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Type: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    CreatedAt: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    Owner: t.Optional(t.Intersect([OwnerSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
    DefaultServerSideEncryption: t.Optional(
      t.Intersect([DefaultServerSideEncryptionSchema, t.Unknown()]),
    ),
    PublicAccess: t.Optional(t.Intersect([PublicAccessSchema, t.Unknown()])),
  },
  { description: 'Contains information on the S3 bucket.' },
)

export const S3BucketDetailsSchema = t.Array(S3BucketDetailSchema)

export const IamInstanceProfileSchema = t.Object(
  {
    Arn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Id: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Contains information about the EC2 instance profile.' },
)

export const Ipv6AddressesSchema = t.Array(StringSchema)

export const PrivateIpAddressDetailsSchema = t.Object(
  {
    PrivateDnsName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    PrivateIpAddress: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Contains other private IP address information of the EC2 instance.' },
)

export const PrivateIpAddressesSchema = t.Array(PrivateIpAddressDetailsSchema)

export const SecurityGroupSchema = t.Object(
  {
    GroupId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    GroupName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description: 'Contains information about the security groups associated with the EC2 instance.',
  },
)

export const SecurityGroupsSchema = t.Array(SecurityGroupSchema)

export const NetworkInterfaceSchema = t.Object(
  {
    Ipv6Addresses: t.Optional(t.Intersect([Ipv6AddressesSchema, t.Unknown()])),
    NetworkInterfaceId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    PrivateDnsName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    PrivateIpAddress: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    PrivateIpAddresses: t.Optional(t.Intersect([PrivateIpAddressesSchema, t.Unknown()])),
    PublicDnsName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    PublicIp: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SecurityGroups: t.Optional(t.Intersect([SecurityGroupsSchema, t.Unknown()])),
    SubnetId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    VpcId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Contains information about the elastic network interface of the EC2 instance.' },
)

export const NetworkInterfacesSchema = t.Array(NetworkInterfaceSchema)

export const ProductCodeSchema = t.Object(
  {
    Code: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ProductType: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Contains information about the product code for the EC2 instance.' },
)

export const ProductCodesSchema = t.Array(ProductCodeSchema)

export const InstanceDetailsSchema = t.Object(
  {
    AvailabilityZone: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    IamInstanceProfile: t.Optional(t.Intersect([IamInstanceProfileSchema, t.Unknown()])),
    ImageDescription: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ImageId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    InstanceId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    InstanceState: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    InstanceType: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    OutpostArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    LaunchTime: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    NetworkInterfaces: t.Optional(t.Intersect([NetworkInterfacesSchema, t.Unknown()])),
    Platform: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ProductCodes: t.Optional(t.Intersect([ProductCodesSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
  },
  { description: 'Contains information about the details of an instance.' },
)

export const EksClusterDetailsSchema = t.Object(
  {
    Name: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Arn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    VpcId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
    CreatedAt: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  },
  { description: 'Details about the EKS cluster involved in a Kubernetes finding.' },
)

export const GroupsSchema = t.Array(StringSchema)

export const KubernetesUserDetailsSchema = t.Object(
  {
    Username: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Uid: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Groups: t.Optional(t.Intersect([GroupsSchema, t.Unknown()])),
  },
  { description: 'Details about the Kubernetes user involved in a Kubernetes finding.' },
)

export const VolumeMountSchema = t.Object(
  {
    Name: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    MountPath: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Container volume mount.' },
)

export const VolumeMountsSchema = t.Array(VolumeMountSchema)

export const SecurityContextSchema = t.Object(
  { Privileged: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])) },
  { description: 'Container security context.' },
)

export const ContainerSchema = t.Object(
  {
    ContainerRuntime: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Id: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Image: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ImagePrefix: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    VolumeMounts: t.Optional(t.Intersect([VolumeMountsSchema, t.Unknown()])),
    SecurityContext: t.Optional(t.Intersect([SecurityContextSchema, t.Unknown()])),
  },
  { description: 'Details of a container.' },
)

export const ContainersSchema = t.Array(ContainerSchema)

export const HostPathSchema = t.Object(
  { Path: t.Optional(t.Intersect([StringSchema, t.Unknown()])) },
  {
    description:
      'Represents a pre-existing file or directory on the host machine that the volume maps to.',
  },
)

export const VolumeSchema = t.Object(
  {
    Name: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    HostPath: t.Optional(t.Intersect([HostPathSchema, t.Unknown()])),
  },
  { description: 'Volume used by the Kubernetes workload.' },
)

export const VolumesSchema = t.Array(VolumeSchema)

export const KubernetesWorkloadDetailsSchema = t.Object(
  {
    Name: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Type: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Uid: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Namespace: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    HostNetwork: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    Containers: t.Optional(t.Intersect([ContainersSchema, t.Unknown()])),
    Volumes: t.Optional(t.Intersect([VolumesSchema, t.Unknown()])),
  },
  { description: 'Details about the Kubernetes workload involved in a Kubernetes finding.' },
)

export const KubernetesDetailsSchema = t.Object(
  {
    KubernetesUserDetails: t.Optional(t.Intersect([KubernetesUserDetailsSchema, t.Unknown()])),
    KubernetesWorkloadDetails: t.Optional(
      t.Intersect([KubernetesWorkloadDetailsSchema, t.Unknown()]),
    ),
  },
  {
    description:
      'Details about Kubernetes resources such as a Kubernetes user or workload resource involved in a Kubernetes finding.',
  },
)

export const EbsVolumeDetailsSchema = t.Object(
  {
    ScannedVolumeDetails: t.Optional(t.Intersect([VolumeDetailsSchema, t.Unknown()])),
    SkippedVolumeDetails: t.Optional(t.Intersect([VolumeDetailsSchema, t.Unknown()])),
  },
  { description: 'Contains list of scanned and skipped EBS volumes with details.' },
)

export const EcsTaskDetailsSchema = t.Object(
  {
    Arn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DefinitionArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Version: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    TaskCreatedAt: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    StartedAt: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    StartedBy: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
    Volumes: t.Optional(t.Intersect([VolumesSchema, t.Unknown()])),
    Containers: t.Optional(t.Intersect([ContainersSchema, t.Unknown()])),
    Group: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Contains information about the task in an ECS cluster.' },
)

export const EcsClusterDetailsSchema = t.Object(
  {
    Name: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Arn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ActiveServicesCount: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    RegisteredContainerInstancesCount: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    RunningTasksCount: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
    TaskDetails: t.Optional(t.Intersect([EcsTaskDetailsSchema, t.Unknown()])),
  },
  { description: 'Contains information about the details of the ECS Cluster.' },
)

export const RdsDbInstanceDetailsSchema = t.Object(
  {
    DbInstanceIdentifier: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Engine: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    EngineVersion: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DbClusterIdentifier: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DbInstanceArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
  },
  {
    description:
      'Contains information about the resource type <code>RDSDBInstance</code> involved in a GuardDuty finding.',
  },
)

export const RdsDbUserDetailsSchema = t.Object(
  {
    User: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Application: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Database: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Ssl: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    AuthMethod: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      'Contains information about the user and authentication details for a database instance involved in the finding.',
  },
)

export const SubnetIdsSchema = t.Array(StringSchema)

export const VpcConfigSchema = t.Object(
  {
    SubnetIds: t.Optional(t.Intersect([SubnetIdsSchema, t.Unknown()])),
    VpcId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SecurityGroups: t.Optional(t.Intersect([SecurityGroupsSchema, t.Unknown()])),
  },
  {
    description:
      'Amazon Virtual Private Cloud configuration details associated with your Lambda function.',
  },
)

export const LambdaDetailsSchema = t.Object(
  {
    FunctionArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    FunctionName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    LastModifiedAt: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    RevisionId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    FunctionVersion: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Role: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    VpcConfig: t.Optional(t.Intersect([VpcConfigSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
  },
  { description: 'Information about the Lambda function involved in the finding.' },
)

export const ResourceSchema = t.Object(
  {
    AccessKeyDetails: t.Optional(t.Intersect([AccessKeyDetailsSchema, t.Unknown()])),
    S3BucketDetails: t.Optional(t.Intersect([S3BucketDetailsSchema, t.Unknown()])),
    InstanceDetails: t.Optional(t.Intersect([InstanceDetailsSchema, t.Unknown()])),
    EksClusterDetails: t.Optional(t.Intersect([EksClusterDetailsSchema, t.Unknown()])),
    KubernetesDetails: t.Optional(t.Intersect([KubernetesDetailsSchema, t.Unknown()])),
    ResourceType: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    EbsVolumeDetails: t.Optional(t.Intersect([EbsVolumeDetailsSchema, t.Unknown()])),
    EcsClusterDetails: t.Optional(t.Intersect([EcsClusterDetailsSchema, t.Unknown()])),
    ContainerDetails: t.Optional(t.Intersect([ContainerSchema, t.Unknown()])),
    RdsDbInstanceDetails: t.Optional(t.Intersect([RdsDbInstanceDetailsSchema, t.Unknown()])),
    RdsDbUserDetails: t.Optional(t.Intersect([RdsDbUserDetailsSchema, t.Unknown()])),
    LambdaDetails: t.Optional(t.Intersect([LambdaDetailsSchema, t.Unknown()])),
  },
  {
    description:
      'Contains information about the Amazon Web Services resource associated with the activity that prompted GuardDuty to generate a finding.',
  },
)

export const DomainDetailsSchema = t.Object(
  { Domain: t.Optional(t.Intersect([StringSchema, t.Unknown()])) },
  { description: 'Contains information about the domain.' },
)

export const CitySchema = t.Object(
  { CityName: t.Optional(t.Intersect([StringSchema, t.Unknown()])) },
  { description: 'Contains information about the city associated with the IP address.' },
)

export const CountrySchema = t.Object(
  {
    CountryCode: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    CountryName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Contains information about the country where the remote IP address is located.' },
)

export const GeoLocationSchema = t.Object(
  {
    Lat: t.Optional(t.Intersect([DoubleSchema, t.Unknown()])),
    Lon: t.Optional(t.Intersect([DoubleSchema, t.Unknown()])),
  },
  { description: 'Contains information about the location of the remote IP address.' },
)

export const OrganizationSchema = t.Object(
  {
    Asn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    AsnOrg: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Isp: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Org: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Contains information about the ISP organization of the remote IP address.' },
)

export const RemoteIpDetailsSchema = t.Object(
  {
    City: t.Optional(t.Intersect([CitySchema, t.Unknown()])),
    Country: t.Optional(t.Intersect([CountrySchema, t.Unknown()])),
    GeoLocation: t.Optional(t.Intersect([GeoLocationSchema, t.Unknown()])),
    IpAddressV4: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Organization: t.Optional(t.Intersect([OrganizationSchema, t.Unknown()])),
  },
  { description: 'Contains information about the remote IP address of the connection.' },
)

export const RemoteAccountDetailsSchema = t.Object(
  {
    AccountId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Affiliated: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  {
    description:
      'Contains details about the remote Amazon Web Services account that made the API call.',
  },
)

export const AffectedResourcesSchema = t.Record(t.String(), StringSchema)

export const AwsApiCallActionSchema = t.Object(
  {
    Api: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    CallerType: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DomainDetails: t.Optional(t.Intersect([DomainDetailsSchema, t.Unknown()])),
    ErrorCode: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    UserAgent: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    RemoteIpDetails: t.Optional(t.Intersect([RemoteIpDetailsSchema, t.Unknown()])),
    ServiceName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    RemoteAccountDetails: t.Optional(t.Intersect([RemoteAccountDetailsSchema, t.Unknown()])),
    AffectedResources: t.Optional(t.Intersect([AffectedResourcesSchema, t.Unknown()])),
  },
  { description: 'Contains information about the API action.' },
)

export const DnsRequestActionSchema = t.Object(
  {
    Domain: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Protocol: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Blocked: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { description: 'Contains information about the DNS_REQUEST action described in this finding.' },
)

export const LocalPortDetailsSchema = t.Object(
  {
    Port: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    PortName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Contains information about the port for the local connection.' },
)

export const LocalIpDetailsSchema = t.Object(
  { IpAddressV4: t.Optional(t.Intersect([StringSchema, t.Unknown()])) },
  { description: 'Contains information about the local IP address of the connection.' },
)

export const RemotePortDetailsSchema = t.Object(
  {
    Port: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    PortName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Contains information about the remote port.' },
)

export const NetworkConnectionActionSchema = t.Object(
  {
    Blocked: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    ConnectionDirection: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    LocalPortDetails: t.Optional(t.Intersect([LocalPortDetailsSchema, t.Unknown()])),
    Protocol: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    LocalIpDetails: t.Optional(t.Intersect([LocalIpDetailsSchema, t.Unknown()])),
    RemoteIpDetails: t.Optional(t.Intersect([RemoteIpDetailsSchema, t.Unknown()])),
    RemotePortDetails: t.Optional(t.Intersect([RemotePortDetailsSchema, t.Unknown()])),
  },
  {
    description:
      'Contains information about the NETWORK_CONNECTION action described in the finding.',
  },
)

export const PortProbeDetailSchema = t.Object(
  {
    LocalPortDetails: t.Optional(t.Intersect([LocalPortDetailsSchema, t.Unknown()])),
    LocalIpDetails: t.Optional(t.Intersect([LocalIpDetailsSchema, t.Unknown()])),
    RemoteIpDetails: t.Optional(t.Intersect([RemoteIpDetailsSchema, t.Unknown()])),
  },
  { description: 'Contains information about the port probe details.' },
)

export const PortProbeDetailsSchema = t.Array(PortProbeDetailSchema)

export const PortProbeActionSchema = t.Object(
  {
    Blocked: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    PortProbeDetails: t.Optional(t.Intersect([PortProbeDetailsSchema, t.Unknown()])),
  },
  { description: 'Contains information about the PORT_PROBE action described in the finding.' },
)

export const SourceIpsSchema = t.Array(StringSchema)

export const KubernetesApiCallActionSchema = t.Object(
  {
    RequestUri: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Verb: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SourceIps: t.Optional(t.Intersect([SourceIpsSchema, t.Unknown()])),
    UserAgent: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    RemoteIpDetails: t.Optional(t.Intersect([RemoteIpDetailsSchema, t.Unknown()])),
    StatusCode: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    Parameters: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Information about the Kubernetes API call action described in this finding.' },
)

export const LoginAttributeSchema = t.Object(
  {
    User: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Application: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    FailedLoginAttempts: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    SuccessfulLoginAttempts: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
  },
  { description: 'Information about the login attempts.' },
)

export const LoginAttributesSchema = t.Array(LoginAttributeSchema)

export const RdsLoginAttemptActionSchema = t.Object(
  {
    RemoteIpDetails: t.Optional(t.Intersect([RemoteIpDetailsSchema, t.Unknown()])),
    LoginAttributes: t.Optional(t.Intersect([LoginAttributesSchema, t.Unknown()])),
  },
  {
    description:
      'Indicates that a login attempt was made to the potentially compromised database from a remote IP address.',
  },
)

export const ActionSchema = t.Object(
  {
    ActionType: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    AwsApiCallAction: t.Optional(t.Intersect([AwsApiCallActionSchema, t.Unknown()])),
    DnsRequestAction: t.Optional(t.Intersect([DnsRequestActionSchema, t.Unknown()])),
    NetworkConnectionAction: t.Optional(t.Intersect([NetworkConnectionActionSchema, t.Unknown()])),
    PortProbeAction: t.Optional(t.Intersect([PortProbeActionSchema, t.Unknown()])),
    KubernetesApiCallAction: t.Optional(t.Intersect([KubernetesApiCallActionSchema, t.Unknown()])),
    RdsLoginAttemptAction: t.Optional(t.Intersect([RdsLoginAttemptActionSchema, t.Unknown()])),
  },
  { description: 'Contains information about actions.' },
)

export const ThreatNamesSchema = t.Array(StringSchema)

export const ThreatIntelligenceDetailSchema = t.Object(
  {
    ThreatListName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ThreatNames: t.Optional(t.Intersect([ThreatNamesSchema, t.Unknown()])),
  },
  {
    description:
      'An instance of a threat intelligence detail that constitutes evidence for the finding.',
  },
)

export const ThreatIntelligenceDetailsSchema = t.Array(ThreatIntelligenceDetailSchema)

export const EvidenceSchema = t.Object(
  {
    ThreatIntelligenceDetails: t.Optional(
      t.Intersect([ThreatIntelligenceDetailsSchema, t.Unknown()]),
    ),
  },
  { description: 'Contains information about the reason that the finding was generated.' },
)

export const ServiceAdditionalInfoSchema = t.Object(
  {
    Value: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Type: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Additional information about the generated finding.' },
)

export const SourcesSchema = t.Array(StringSchema)

export const ScannedItemCountSchema = t.Object(
  {
    TotalGb: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    Files: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    Volumes: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
  },
  { description: 'Total number of scanned files.' },
)

export const ThreatsDetectedItemCountSchema = t.Object(
  { Files: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])) },
  { description: 'Contains total number of infected files.' },
)

export const HighestSeverityThreatDetailsSchema = t.Object(
  {
    Severity: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ThreatName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Count: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
  },
  {
    description:
      'Contains details of the highest severity threat detected during scan and number of infected files.',
  },
)

export const ScanFilePathSchema = t.Object(
  {
    FilePath: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    VolumeArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Hash: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    FileName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Contains details of infected file including name, file path and hash.' },
)

export const FilePathsSchema = t.Array(ScanFilePathSchema)

export const ScanThreatNameSchema = t.Object(
  {
    Name: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Severity: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ItemCount: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    FilePaths: t.Optional(t.Intersect([FilePathsSchema, t.Unknown()])),
  },
  {
    description:
      'Contains files infected with the given threat providing details of malware name and severity.',
  },
)

export const ScanThreatNamesSchema = t.Array(ScanThreatNameSchema)

export const ThreatDetectedByNameSchema = t.Object(
  {
    ItemCount: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    UniqueThreatNameCount: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    Shortened: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    ThreatNames: t.Optional(t.Intersect([ScanThreatNamesSchema, t.Unknown()])),
  },
  { description: 'Contains details about identified threats organized by threat name.' },
)

export const ScanDetectionsSchema = t.Object(
  {
    ScannedItemCount: t.Optional(t.Intersect([ScannedItemCountSchema, t.Unknown()])),
    ThreatsDetectedItemCount: t.Optional(
      t.Intersect([ThreatsDetectedItemCountSchema, t.Unknown()]),
    ),
    HighestSeverityThreatDetails: t.Optional(
      t.Intersect([HighestSeverityThreatDetailsSchema, t.Unknown()]),
    ),
    ThreatDetectedByName: t.Optional(t.Intersect([ThreatDetectedByNameSchema, t.Unknown()])),
  },
  { description: 'Contains a complete view providing malware scan result details.' },
)

export const EbsVolumeScanDetailsSchema = t.Object(
  {
    ScanId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ScanStartedAt: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    ScanCompletedAt: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    TriggerFindingId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Sources: t.Optional(t.Intersect([SourcesSchema, t.Unknown()])),
    ScanDetections: t.Optional(t.Intersect([ScanDetectionsSchema, t.Unknown()])),
  },
  { description: 'Contains details from the malware scan that created a finding.' },
)

export const LineageObjectSchema = t.Object(
  {
    StartTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    NamespacePid: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    UserId: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Pid: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    Uuid: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ExecutablePath: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Euid: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    ParentUuid: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Information about the runtime process details.' },
)

export const LineageSchema = t.Array(LineageObjectSchema)

export const ProcessDetailsSchema = t.Object(
  {
    Name: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ExecutablePath: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ExecutableSha256: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    NamespacePid: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    Pwd: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Pid: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    StartTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    Uuid: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ParentUuid: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    User: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    UserId: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    Euid: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    Lineage: t.Optional(t.Intersect([LineageSchema, t.Unknown()])),
  },
  { description: 'Information about the observed process.' },
)

export const FlagsListSchema = t.Array(StringSchema)

export const MemoryRegionsListSchema = t.Array(StringSchema)

export const RuntimeContextSchema = t.Object(
  {
    ModifyingProcess: t.Optional(t.Intersect([ProcessDetailsSchema, t.Unknown()])),
    ModifiedAt: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    ScriptPath: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    LibraryPath: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    LdPreloadValue: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SocketPath: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    RuncBinaryPath: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ReleaseAgentPath: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    MountSource: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    MountTarget: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    FileSystemType: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Flags: t.Optional(t.Intersect([FlagsListSchema, t.Unknown()])),
    ModuleName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ModuleFilePath: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ModuleSha256: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ShellHistoryFilePath: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    TargetProcess: t.Optional(t.Intersect([ProcessDetailsSchema, t.Unknown()])),
    AddressFamily: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    IanaProtocolNumber: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    MemoryRegions: t.Optional(t.Intersect([MemoryRegionsListSchema, t.Unknown()])),
  },
  { description: 'Additional information about the suspicious activity.' },
)

export const RuntimeDetailsSchema = t.Object(
  {
    Process: t.Optional(t.Intersect([ProcessDetailsSchema, t.Unknown()])),
    Context: t.Optional(t.Intersect([RuntimeContextSchema, t.Unknown()])),
  },
  {
    description:
      'Information about the process and any required context values for a specific finding.',
  },
)

export const ServiceSchema = t.Object(
  {
    Action: t.Optional(t.Intersect([ActionSchema, t.Unknown()])),
    Evidence: t.Optional(t.Intersect([EvidenceSchema, t.Unknown()])),
    Archived: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    Count: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    DetectorId: t.Optional(t.Intersect([DetectorIdSchema, t.Unknown()])),
    EventFirstSeen: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    EventLastSeen: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ResourceRole: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ServiceName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    UserFeedback: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    AdditionalInfo: t.Optional(t.Intersect([ServiceAdditionalInfoSchema, t.Unknown()])),
    FeatureName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    EbsVolumeScanDetails: t.Optional(t.Intersect([EbsVolumeScanDetailsSchema, t.Unknown()])),
    RuntimeDetails: t.Optional(t.Intersect([RuntimeDetailsSchema, t.Unknown()])),
  },
  { description: 'Contains additional information about the generated finding.' },
)

export const FindingSchema = t.Object(
  {
    AccountId: t.Intersect([StringSchema, t.Unknown()]),
    Arn: t.Intersect([StringSchema, t.Unknown()]),
    Confidence: t.Optional(t.Intersect([DoubleSchema, t.Unknown()])),
    CreatedAt: t.Intersect([StringSchema, t.Unknown()]),
    Description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Id: t.Intersect([StringSchema, t.Unknown()]),
    Partition: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Region: t.Intersect([StringSchema, t.Unknown()]),
    Resource: t.Intersect([ResourceSchema, t.Unknown()]),
    SchemaVersion: t.Intersect([StringSchema, t.Unknown()]),
    Service: t.Optional(t.Intersect([ServiceSchema, t.Unknown()])),
    Severity: t.Intersect([DoubleSchema, t.Unknown()]),
    Title: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Type: t.Intersect([FindingTypeSchema, t.Unknown()]),
    UpdatedAt: t.Intersect([StringSchema, t.Unknown()]),
  },
  {
    description:
      'Contains information about the finding, which is generated when abnormal or suspicious activity is detected.',
  },
)

export const FindingsSchema = t.Array(FindingSchema, { minItems: 0, maxItems: 50 })

export const GetFindingsResponseSchema = t.Object({
  Findings: t.Intersect([FindingsSchema, t.Unknown()]),
})

export const CountBySeveritySchema = t.Record(t.String(), IntegerSchema)

export const FindingStatisticsSchema = t.Object(
  { CountBySeverity: t.Optional(t.Intersect([CountBySeveritySchema, t.Unknown()])) },
  { description: 'Contains information about finding statistics.' },
)

export const GetFindingsStatisticsResponseSchema = t.Object({
  FindingStatistics: t.Intersect([FindingStatisticsSchema, t.Unknown()]),
})

export const FindingStatisticTypeSchema = t.Literal('COUNT_BY_SEVERITY')

export const NameSchema = t.String({ minLength: 1, maxLength: 300 })

export const IpSetFormatSchema = t.UnionEnum(
  ['TXT', 'STIX', 'OTX_CSV', 'ALIEN_VAULT', 'PROOF_POINT', 'FIRE_EYE'],
  { default: undefined },
)

export const LocationSchema = t.String({ minLength: 1, maxLength: 300 })

export const IpSetStatusSchema = t.UnionEnum(
  ['INACTIVE', 'ACTIVATING', 'ACTIVE', 'DEACTIVATING', 'ERROR', 'DELETE_PENDING', 'DELETED'],
  { default: undefined },
)

export const GetIPSetResponseSchema = t.Object({
  Name: t.Intersect([NameSchema, t.Unknown()]),
  Format: t.Intersect([IpSetFormatSchema, t.Unknown()]),
  Location: t.Intersect([LocationSchema, t.Unknown()]),
  Status: t.Intersect([IpSetStatusSchema, t.Unknown()]),
  Tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
})

export const GetInvitationsCountResponseSchema = t.Object({
  InvitationsCount: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
})

export const TagKeySchema = t.String({
  pattern: '^(?!aws:)[a-zA-Z+-=._:/]+$',
  minLength: 1,
  maxLength: 128,
})

export const ScanConditionPairSchema = t.Object(
  {
    Key: t.Intersect([TagKeySchema, t.Unknown()]),
    Value: t.Optional(t.Intersect([TagValueSchema, t.Unknown()])),
  },
  { description: 'Represents key, value pair to be matched against given resource property.' },
)

export const MapEqualsSchema = t.Array(ScanConditionPairSchema)

export const ScanConditionSchema = t.Object(
  { MapEquals: t.Intersect([MapEqualsSchema, t.Unknown()]) },
  { description: 'Contains information about the condition.' },
)

export const ScanCriterionSchema = t.Record(t.String(), ScanConditionSchema, {
  description:
    'Represents a map of resource properties that match specified conditions and values when triggering malware scans.',
})

export const ScanResourceCriteriaSchema = t.Object(
  {
    Include: t.Optional(t.Intersect([ScanCriterionSchema, t.Unknown()])),
    Exclude: t.Optional(t.Intersect([ScanCriterionSchema, t.Unknown()])),
  },
  {
    description:
      'Contains information about criteria used to filter resources before triggering malware scan.',
  },
)

export const EbsSnapshotPreservationSchema = t.UnionEnum(
  ['NO_RETENTION', 'RETENTION_WITH_FINDING'],
  { default: undefined },
)

export const GetMalwareScanSettingsResponseSchema = t.Object({
  ScanResourceCriteria: t.Optional(t.Intersect([ScanResourceCriteriaSchema, t.Unknown()])),
  EbsSnapshotPreservation: t.Optional(t.Intersect([EbsSnapshotPreservationSchema, t.Unknown()])),
})

export const MasterSchema = t.Object(
  {
    AccountId: t.Optional(t.Intersect([AccountIdSchema, t.Unknown()])),
    InvitationId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    RelationshipStatus: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    InvitedAt: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Contains information about the administrator account and invitation.' },
)

export const GetMasterAccountResponseSchema = t.Object(
  { Master: t.Intersect([MasterSchema, t.Unknown()]) },
  {
    description: 'This output is deprecated, use GetAdministratorAccountResponse instead',
    deprecated: true,
  },
)

export const MemberAdditionalConfigurationResultSchema = t.Object(
  {
    Name: t.Optional(t.Intersect([OrgFeatureAdditionalConfigurationSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([FeatureStatusSchema, t.Unknown()])),
    UpdatedAt: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  },
  { description: 'Information about the additional configuration for the member account.' },
)

export const MemberAdditionalConfigurationResultsSchema = t.Array(
  MemberAdditionalConfigurationResultSchema,
)

export const MemberFeaturesConfigurationResultSchema = t.Object(
  {
    Name: t.Optional(t.Intersect([OrgFeatureSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([FeatureStatusSchema, t.Unknown()])),
    UpdatedAt: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    AdditionalConfiguration: t.Optional(
      t.Intersect([MemberAdditionalConfigurationResultsSchema, t.Unknown()]),
    ),
  },
  { description: 'Contains information about the features for the member account.' },
)

export const MemberFeaturesConfigurationsResultsSchema = t.Array(
  MemberFeaturesConfigurationResultSchema,
)

export const MemberDataSourceConfigurationSchema = t.Object(
  {
    AccountId: t.Intersect([AccountIdSchema, t.Unknown()]),
    DataSources: t.Optional(t.Intersect([DataSourceConfigurationsResultSchema, t.Unknown()])),
    Features: t.Optional(t.Intersect([MemberFeaturesConfigurationsResultsSchema, t.Unknown()])),
  },
  { description: 'Contains information on which data sources are enabled for a member account.' },
)

export const MemberDataSourceConfigurationsSchema = t.Array(MemberDataSourceConfigurationSchema, {
  minItems: 1,
  maxItems: 50,
})

export const GetMemberDetectorsResponseSchema = t.Object({
  MemberDataSourceConfigurations: t.Intersect([MemberDataSourceConfigurationsSchema, t.Unknown()]),
  UnprocessedAccounts: t.Intersect([UnprocessedAccountsSchema, t.Unknown()]),
})

export const MemberSchema = t.Object(
  {
    AccountId: t.Intersect([AccountIdSchema, t.Unknown()]),
    DetectorId: t.Optional(t.Intersect([DetectorIdSchema, t.Unknown()])),
    MasterId: t.Intersect([StringSchema, t.Unknown()]),
    Email: t.Intersect([EmailSchema, t.Unknown()]),
    RelationshipStatus: t.Intersect([StringSchema, t.Unknown()]),
    InvitedAt: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    UpdatedAt: t.Intersect([StringSchema, t.Unknown()]),
    AdministratorId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Contains information about the member account. ' },
)

export const MembersSchema = t.Array(MemberSchema, { minItems: 0, maxItems: 50 })

export const GetMembersResponseSchema = t.Object({
  Members: t.Intersect([MembersSchema, t.Unknown()]),
  UnprocessedAccounts: t.Intersect([UnprocessedAccountsSchema, t.Unknown()]),
})

export const DataSourceFreeTrialSchema = t.Object(
  { FreeTrialDaysRemaining: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])) },
  {
    description:
      'Contains information about which data sources are enabled for the GuardDuty member account.',
  },
)

export const KubernetesDataSourceFreeTrialSchema = t.Object(
  { AuditLogs: t.Optional(t.Intersect([DataSourceFreeTrialSchema, t.Unknown()])) },
  {
    description:
      'Provides details about the Kubernetes resources when it is enabled as a data source.',
  },
)

export const MalwareProtectionDataSourceFreeTrialSchema = t.Object(
  {
    ScanEc2InstanceWithFindings: t.Optional(t.Intersect([DataSourceFreeTrialSchema, t.Unknown()])),
  },
  { description: 'Provides details about Malware Protection when it is enabled as a data source.' },
)

export const DataSourcesFreeTrialSchema = t.Object(
  {
    CloudTrail: t.Optional(t.Intersect([DataSourceFreeTrialSchema, t.Unknown()])),
    DnsLogs: t.Optional(t.Intersect([DataSourceFreeTrialSchema, t.Unknown()])),
    FlowLogs: t.Optional(t.Intersect([DataSourceFreeTrialSchema, t.Unknown()])),
    S3Logs: t.Optional(t.Intersect([DataSourceFreeTrialSchema, t.Unknown()])),
    Kubernetes: t.Optional(t.Intersect([KubernetesDataSourceFreeTrialSchema, t.Unknown()])),
    MalwareProtection: t.Optional(
      t.Intersect([MalwareProtectionDataSourceFreeTrialSchema, t.Unknown()]),
    ),
  },
  {
    description:
      'Contains information about which data sources are enabled for the GuardDuty member account.',
  },
)

export const FreeTrialFeatureResultSchema = t.UnionEnum(
  [
    'FLOW_LOGS',
    'CLOUD_TRAIL',
    'DNS_LOGS',
    'S3_DATA_EVENTS',
    'EKS_AUDIT_LOGS',
    'EBS_MALWARE_PROTECTION',
    'RDS_LOGIN_EVENTS',
    'EKS_RUNTIME_MONITORING',
    'LAMBDA_NETWORK_LOGS',
  ],
  { default: undefined },
)

export const FreeTrialFeatureConfigurationResultSchema = t.Object(
  {
    Name: t.Optional(t.Intersect([FreeTrialFeatureResultSchema, t.Unknown()])),
    FreeTrialDaysRemaining: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
  },
  { description: 'Contains information about the free trial period for a feature.' },
)

export const FreeTrialFeatureConfigurationsResultsSchema = t.Array(
  FreeTrialFeatureConfigurationResultSchema,
)

export const AccountFreeTrialInfoSchema = t.Object(
  {
    AccountId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DataSources: t.Optional(t.Intersect([DataSourcesFreeTrialSchema, t.Unknown()])),
    Features: t.Optional(t.Intersect([FreeTrialFeatureConfigurationsResultsSchema, t.Unknown()])),
  },
  {
    description: 'Provides details of the GuardDuty member account that uses a free trial service.',
  },
)

export const AccountFreeTrialInfosSchema = t.Array(AccountFreeTrialInfoSchema)

export const GetRemainingFreeTrialDaysResponseSchema = t.Object({
  Accounts: t.Optional(t.Intersect([AccountFreeTrialInfosSchema, t.Unknown()])),
  UnprocessedAccounts: t.Optional(t.Intersect([UnprocessedAccountsSchema, t.Unknown()])),
})

export const ThreatIntelSetFormatSchema = t.UnionEnum(
  ['TXT', 'STIX', 'OTX_CSV', 'ALIEN_VAULT', 'PROOF_POINT', 'FIRE_EYE'],
  { default: undefined },
)

export const ThreatIntelSetStatusSchema = t.UnionEnum(
  ['INACTIVE', 'ACTIVATING', 'ACTIVE', 'DEACTIVATING', 'ERROR', 'DELETE_PENDING', 'DELETED'],
  { default: undefined },
)

export const GetThreatIntelSetResponseSchema = t.Object({
  Name: t.Intersect([NameSchema, t.Unknown()]),
  Format: t.Intersect([ThreatIntelSetFormatSchema, t.Unknown()]),
  Location: t.Intersect([LocationSchema, t.Unknown()]),
  Status: t.Intersect([ThreatIntelSetStatusSchema, t.Unknown()]),
  Tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
})

export const TotalSchema = t.Object(
  {
    Amount: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Unit: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Contains the total usage with the corresponding currency unit for that value.' },
)

export const UsageAccountResultSchema = t.Object(
  {
    AccountId: t.Optional(t.Intersect([AccountIdSchema, t.Unknown()])),
    Total: t.Optional(t.Intersect([TotalSchema, t.Unknown()])),
  },
  { description: 'Contains information on the total of usage based on account IDs.' },
)

export const UsageAccountResultListSchema = t.Array(UsageAccountResultSchema)

export const DataSourceSchema = t.UnionEnum(
  ['FLOW_LOGS', 'CLOUD_TRAIL', 'DNS_LOGS', 'S3_LOGS', 'KUBERNETES_AUDIT_LOGS', 'EC2_MALWARE_SCAN'],
  { default: undefined },
)

export const UsageDataSourceResultSchema = t.Object(
  {
    DataSource: t.Optional(t.Intersect([DataSourceSchema, t.Unknown()])),
    Total: t.Optional(t.Intersect([TotalSchema, t.Unknown()])),
  },
  { description: 'Contains information on the result of usage based on data source type.' },
)

export const UsageDataSourceResultListSchema = t.Array(UsageDataSourceResultSchema)

export const UsageResourceResultSchema = t.Object(
  {
    Resource: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Total: t.Optional(t.Intersect([TotalSchema, t.Unknown()])),
  },
  {
    description:
      'Contains information on the sum of usage based on an Amazon Web Services resource.',
  },
)

export const UsageResourceResultListSchema = t.Array(UsageResourceResultSchema)

export const UsageFeatureSchema = t.UnionEnum(
  [
    'FLOW_LOGS',
    'CLOUD_TRAIL',
    'DNS_LOGS',
    'S3_DATA_EVENTS',
    'EKS_AUDIT_LOGS',
    'EBS_MALWARE_PROTECTION',
    'RDS_LOGIN_EVENTS',
    'LAMBDA_NETWORK_LOGS',
    'EKS_RUNTIME_MONITORING',
  ],
  { default: undefined },
)

export const UsageFeatureResultSchema = t.Object(
  {
    Feature: t.Optional(t.Intersect([UsageFeatureSchema, t.Unknown()])),
    Total: t.Optional(t.Intersect([TotalSchema, t.Unknown()])),
  },
  { description: 'Contains information about the result of the total usage based on the feature.' },
)

export const UsageFeatureResultListSchema = t.Array(UsageFeatureResultSchema)

export const UsageStatisticsSchema = t.Object(
  {
    SumByAccount: t.Optional(t.Intersect([UsageAccountResultListSchema, t.Unknown()])),
    SumByDataSource: t.Optional(t.Intersect([UsageDataSourceResultListSchema, t.Unknown()])),
    SumByResource: t.Optional(t.Intersect([UsageResourceResultListSchema, t.Unknown()])),
    TopResources: t.Optional(t.Intersect([UsageResourceResultListSchema, t.Unknown()])),
    SumByFeature: t.Optional(t.Intersect([UsageFeatureResultListSchema, t.Unknown()])),
  },
  {
    description:
      'Contains the result of GuardDuty usage. If a UsageStatisticType is provided the result for other types will be null. ',
  },
)

export const GetUsageStatisticsResponseSchema = t.Object({
  UsageStatistics: t.Optional(t.Intersect([UsageStatisticsSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const AccountIdsSchema = t.Array(AccountIdSchema, { minItems: 1, maxItems: 50 })

export const DataSourceListSchema = t.Array(DataSourceSchema)

export const ResourceListSchema = t.Array(StringSchema)

export const UsageFeatureListSchema = t.Array(UsageFeatureSchema)

export const InviteMembersResponseSchema = t.Object({
  UnprocessedAccounts: t.Intersect([UnprocessedAccountsSchema, t.Unknown()]),
})

export const AddonDetailsSchema = t.Object(
  {
    AddonVersion: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    AddonStatus: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Information about the installed EKS add-on (GuardDuty security agent).' },
)

export const CoverageEksClusterDetailsSchema = t.Object(
  {
    ClusterName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    CoveredNodes: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    CompatibleNodes: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    AddonDetails: t.Optional(t.Intersect([AddonDetailsSchema, t.Unknown()])),
  },
  { description: 'Information about the EKS cluster that has a coverage status.' },
)

export const ResourceTypeSchema = t.Literal('EKS')

export const CoverageResourceDetailsSchema = t.Object(
  {
    EksClusterDetails: t.Optional(t.Intersect([CoverageEksClusterDetailsSchema, t.Unknown()])),
    ResourceType: t.Optional(t.Intersect([ResourceTypeSchema, t.Unknown()])),
  },
  { description: 'Information about the resource for each individual EKS cluster.' },
)

export const CoverageStatusSchema = t.UnionEnum(['HEALTHY', 'UNHEALTHY'], { default: undefined })

export const CoverageResourceSchema = t.Object(
  {
    ResourceId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DetectorId: t.Optional(t.Intersect([DetectorIdSchema, t.Unknown()])),
    AccountId: t.Optional(t.Intersect([AccountIdSchema, t.Unknown()])),
    ResourceDetails: t.Optional(t.Intersect([CoverageResourceDetailsSchema, t.Unknown()])),
    CoverageStatus: t.Optional(t.Intersect([CoverageStatusSchema, t.Unknown()])),
    Issue: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    UpdatedAt: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  },
  { description: 'Information about the resource of the GuardDuty account.' },
)

export const CoverageResourcesSchema = t.Array(CoverageResourceSchema)

export const ListCoverageResponseSchema = t.Object({
  Resources: t.Intersect([CoverageResourcesSchema, t.Unknown()]),
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const CoverageSortKeySchema = t.UnionEnum(
  ['ACCOUNT_ID', 'CLUSTER_NAME', 'COVERAGE_STATUS', 'ISSUE', 'ADDON_VERSION', 'UPDATED_AT'],
  { default: undefined },
)

export const DetectorIdsSchema = t.Array(DetectorIdSchema, { minItems: 0, maxItems: 50 })

export const ListDetectorsResponseSchema = t.Object({
  DetectorIds: t.Intersect([DetectorIdsSchema, t.Unknown()]),
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const FilterNamesSchema = t.Array(FilterNameSchema, { minItems: 0, maxItems: 50 })

export const ListFiltersResponseSchema = t.Object({
  FilterNames: t.Intersect([FilterNamesSchema, t.Unknown()]),
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const FindingIdsSchema = t.Array(FindingIdSchema, { minItems: 0, maxItems: 50 })

export const ListFindingsResponseSchema = t.Object({
  FindingIds: t.Intersect([FindingIdsSchema, t.Unknown()]),
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const IpSetIdsSchema = t.Array(StringSchema, { minItems: 0, maxItems: 50 })

export const ListIPSetsResponseSchema = t.Object({
  IpSetIds: t.Intersect([IpSetIdsSchema, t.Unknown()]),
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const InvitationSchema = t.Object(
  {
    AccountId: t.Optional(t.Intersect([AccountIdSchema, t.Unknown()])),
    InvitationId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    RelationshipStatus: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    InvitedAt: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Contains information about the invitation to become a member account.' },
)

export const InvitationsSchema = t.Array(InvitationSchema, { minItems: 0, maxItems: 50 })

export const ListInvitationsResponseSchema = t.Object({
  Invitations: t.Optional(t.Intersect([InvitationsSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const ListMembersResponseSchema = t.Object({
  Members: t.Optional(t.Intersect([MembersSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const AdminStatusSchema = t.UnionEnum(['ENABLED', 'DISABLE_IN_PROGRESS'], {
  default: undefined,
})

export const AdminAccountSchema = t.Object(
  {
    AdminAccountId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    AdminStatus: t.Optional(t.Intersect([AdminStatusSchema, t.Unknown()])),
  },
  {
    description:
      'The account within the organization specified as the GuardDuty delegated administrator.',
  },
)

export const AdminAccountsSchema = t.Array(AdminAccountSchema, { minItems: 0, maxItems: 1 })

export const ListOrganizationAdminAccountsResponseSchema = t.Object({
  AdminAccounts: t.Optional(t.Intersect([AdminAccountsSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const DestinationSchema = t.Object(
  {
    DestinationId: t.Intersect([StringSchema, t.Unknown()]),
    DestinationType: t.Intersect([DestinationTypeSchema, t.Unknown()]),
    Status: t.Intersect([PublishingStatusSchema, t.Unknown()]),
  },
  {
    description:
      'Contains information about the publishing destination, including the ID, type, and status.',
  },
)

export const DestinationsSchema = t.Array(DestinationSchema)

export const ListPublishingDestinationsResponseSchema = t.Object({
  Destinations: t.Intersect([DestinationsSchema, t.Unknown()]),
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const ListTagsForResourceResponseSchema = t.Object({
  Tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
})

export const ThreatIntelSetIdsSchema = t.Array(StringSchema, { minItems: 0, maxItems: 50 })

export const ListThreatIntelSetsResponseSchema = t.Object({
  ThreatIntelSetIds: t.Intersect([ThreatIntelSetIdsSchema, t.Unknown()]),
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const StartMonitoringMembersResponseSchema = t.Object({
  UnprocessedAccounts: t.Intersect([UnprocessedAccountsSchema, t.Unknown()]),
})

export const StopMonitoringMembersResponseSchema = t.Object({
  UnprocessedAccounts: t.Intersect([UnprocessedAccountsSchema, t.Unknown()]),
})

export const TagResourceResponseSchema = t.Object({})

export const UnarchiveFindingsResponseSchema = t.Object({})

export const UntagResourceResponseSchema = t.Object({})

export const UpdateDetectorResponseSchema = t.Object({})

export const UpdateFilterResponseSchema = t.Object({
  Name: t.Intersect([FilterNameSchema, t.Unknown()]),
})

export const UpdateFindingsFeedbackResponseSchema = t.Object({})

export const UpdateIPSetResponseSchema = t.Object({})

export const UpdateMalwareScanSettingsResponseSchema = t.Object({})

export const UpdateMemberDetectorsResponseSchema = t.Object({
  UnprocessedAccounts: t.Intersect([UnprocessedAccountsSchema, t.Unknown()]),
})

export const MemberAdditionalConfigurationSchema = t.Object(
  {
    Name: t.Optional(t.Intersect([OrgFeatureAdditionalConfigurationSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([FeatureStatusSchema, t.Unknown()])),
  },
  { description: 'Information about the additional configuration for the member account.' },
)

export const MemberAdditionalConfigurationsSchema = t.Array(MemberAdditionalConfigurationSchema)

export const MemberFeaturesConfigurationSchema = t.Object(
  {
    Name: t.Optional(t.Intersect([OrgFeatureSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([FeatureStatusSchema, t.Unknown()])),
    AdditionalConfiguration: t.Optional(
      t.Intersect([MemberAdditionalConfigurationsSchema, t.Unknown()]),
    ),
  },
  { description: 'Contains information about the features for the member account.' },
)

export const UpdateOrganizationConfigurationResponseSchema = t.Object({})

export const OrganizationS3LogsConfigurationSchema = t.Object(
  { AutoEnable: t.Intersect([BooleanSchema, t.Unknown()]) },
  {
    description:
      'Describes whether S3 data event logs will be automatically enabled for new members of the organization.',
  },
)

export const OrganizationKubernetesAuditLogsConfigurationSchema = t.Object(
  { AutoEnable: t.Intersect([BooleanSchema, t.Unknown()]) },
  { description: 'Organization-wide Kubernetes audit logs configuration.' },
)

export const OrganizationKubernetesConfigurationSchema = t.Object(
  { AuditLogs: t.Intersect([OrganizationKubernetesAuditLogsConfigurationSchema, t.Unknown()]) },
  { description: 'Organization-wide Kubernetes data sources configurations.' },
)

export const OrganizationEbsVolumesSchema = t.Object(
  { AutoEnable: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])) },
  { description: 'Organization-wide EBS volumes scan configuration.' },
)

export const OrganizationScanEc2InstanceWithFindingsSchema = t.Object(
  { EbsVolumes: t.Optional(t.Intersect([OrganizationEbsVolumesSchema, t.Unknown()])) },
  { description: 'Organization-wide EC2 instances with findings scan configuration.' },
)

export const OrganizationMalwareProtectionConfigurationSchema = t.Object(
  {
    ScanEc2InstanceWithFindings: t.Optional(
      t.Intersect([OrganizationScanEc2InstanceWithFindingsSchema, t.Unknown()]),
    ),
  },
  { description: 'Organization-wide Malware Protection configurations.' },
)

export const OrganizationAdditionalConfigurationSchema = t.Object(
  {
    Name: t.Optional(t.Intersect([OrgFeatureAdditionalConfigurationSchema, t.Unknown()])),
    AutoEnable: t.Optional(t.Intersect([OrgFeatureStatusSchema, t.Unknown()])),
  },
  {
    description:
      'A list of additional configurations which will be configured for the organization.',
  },
)

export const OrganizationAdditionalConfigurationsSchema = t.Array(
  OrganizationAdditionalConfigurationSchema,
)

export const OrganizationFeatureConfigurationSchema = t.Object(
  {
    Name: t.Optional(t.Intersect([OrgFeatureSchema, t.Unknown()])),
    AutoEnable: t.Optional(t.Intersect([OrgFeatureStatusSchema, t.Unknown()])),
    AdditionalConfiguration: t.Optional(
      t.Intersect([OrganizationAdditionalConfigurationsSchema, t.Unknown()]),
    ),
  },
  { description: 'A list of features which will be configured for the organization.' },
)

export const UpdatePublishingDestinationResponseSchema = t.Object({})

export const UpdateThreatIntelSetResponseSchema = t.Object({})

export const AcceptAdministratorInvitationRequestSchema = t.Object(
  {
    AdministratorId: t.Intersect([StringSchema, t.Unknown()]),
    InvitationId: t.Intersect([StringSchema, t.Unknown()]),
  },
  { title: 'AcceptAdministratorInvitationRequest' },
)

export const AcceptInvitationRequestSchema = t.Object(
  {
    MasterId: t.Intersect([StringSchema, t.Unknown()]),
    InvitationId: t.Intersect([StringSchema, t.Unknown()]),
  },
  {
    title: 'AcceptInvitationRequest',
    description: 'This input is deprecated, use AcceptAdministratorInvitationRequest instead',
    deprecated: true,
  },
)

export const AccountDetailsSchema = t.Array(AccountDetailSchema, { minItems: 1, maxItems: 50 })

export const ArchiveFindingsRequestSchema = t.Object(
  { FindingIds: t.Intersect([FindingIdsSchema, t.Unknown()]) },
  { title: 'ArchiveFindingsRequest' },
)

export const ClientTokenSchema = t.String({ minLength: 0, maxLength: 64 })

export const CoverageFilterCriteriaSchema = t.Object(
  { FilterCriterion: t.Optional(t.Intersect([CoverageFilterCriterionListSchema, t.Unknown()])) },
  { description: 'Represents the criteria used in the filter.' },
)

export const CoverageSortCriteriaSchema = t.Object(
  {
    AttributeName: t.Optional(t.Intersect([CoverageSortKeySchema, t.Unknown()])),
    OrderBy: t.Optional(t.Intersect([OrderBySchema, t.Unknown()])),
  },
  { description: 'Information about the sorting criteria used in the coverage statistics.' },
)

export const CoverageStatisticsTypeListSchema = t.Array(CoverageStatisticsTypeSchema)

export const DataSourceConfigurationsSchema = t.Object(
  {
    S3Logs: t.Optional(t.Intersect([S3LogsConfigurationSchema, t.Unknown()])),
    Kubernetes: t.Optional(t.Intersect([KubernetesConfigurationSchema, t.Unknown()])),
    MalwareProtection: t.Optional(t.Intersect([MalwareProtectionConfigurationSchema, t.Unknown()])),
  },
  { description: 'Contains information about which data sources are enabled.' },
)

export const DetectorFeatureConfigurationsSchema = t.Array(DetectorFeatureConfigurationSchema)

export const CreateDetectorRequestSchema = t.Object(
  {
    Enable: t.Intersect([BooleanSchema, t.Unknown()]),
    ClientToken: t.Optional(t.Intersect([ClientTokenSchema, t.Unknown()])),
    FindingPublishingFrequency: t.Optional(
      t.Intersect([FindingPublishingFrequencySchema, t.Unknown()]),
    ),
    DataSources: t.Optional(t.Intersect([DataSourceConfigurationsSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
    Features: t.Optional(t.Intersect([DetectorFeatureConfigurationsSchema, t.Unknown()])),
  },
  { title: 'CreateDetectorRequest' },
)

export const CreateFilterRequestSchema = t.Object(
  {
    Name: t.Intersect([FilterNameSchema, t.Unknown()]),
    Description: t.Optional(t.Intersect([FilterDescriptionSchema, t.Unknown()])),
    Action: t.Optional(t.Intersect([FilterActionSchema, t.Unknown()])),
    Rank: t.Optional(t.Intersect([FilterRankSchema, t.Unknown()])),
    FindingCriteria: t.Intersect([FindingCriteriaSchema, t.Unknown()]),
    ClientToken: t.Optional(t.Intersect([ClientTokenSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
  },
  { title: 'CreateFilterRequest' },
)

export const CreateIPSetRequestSchema = t.Object(
  {
    Name: t.Intersect([NameSchema, t.Unknown()]),
    Format: t.Intersect([IpSetFormatSchema, t.Unknown()]),
    Location: t.Intersect([LocationSchema, t.Unknown()]),
    Activate: t.Intersect([BooleanSchema, t.Unknown()]),
    ClientToken: t.Optional(t.Intersect([ClientTokenSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
  },
  { title: 'CreateIPSetRequest' },
)

export const CreateMembersRequestSchema = t.Object(
  { AccountDetails: t.Intersect([AccountDetailsSchema, t.Unknown()]) },
  { title: 'CreateMembersRequest' },
)

export const CreatePublishingDestinationRequestSchema = t.Object(
  {
    DestinationType: t.Intersect([DestinationTypeSchema, t.Unknown()]),
    DestinationProperties: t.Intersect([DestinationPropertiesSchema, t.Unknown()]),
    ClientToken: t.Optional(t.Intersect([ClientTokenSchema, t.Unknown()])),
  },
  { title: 'CreatePublishingDestinationRequest' },
)

export const FindingTypesSchema = t.Array(FindingTypeSchema, { minItems: 0, maxItems: 50 })

export const CreateSampleFindingsRequestSchema = t.Object(
  { FindingTypes: t.Optional(t.Intersect([FindingTypesSchema, t.Unknown()])) },
  { title: 'CreateSampleFindingsRequest' },
)

export const CreateThreatIntelSetRequestSchema = t.Object(
  {
    Name: t.Intersect([NameSchema, t.Unknown()]),
    Format: t.Intersect([ThreatIntelSetFormatSchema, t.Unknown()]),
    Location: t.Intersect([LocationSchema, t.Unknown()]),
    Activate: t.Intersect([BooleanSchema, t.Unknown()]),
    ClientToken: t.Optional(t.Intersect([ClientTokenSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
  },
  { title: 'CreateThreatIntelSetRequest' },
)

export const DeclineInvitationsRequestSchema = t.Object(
  { AccountIds: t.Intersect([AccountIdsSchema, t.Unknown()]) },
  { title: 'DeclineInvitationsRequest' },
)

export const DeleteDetectorRequestSchema = t.Object({}, { title: 'DeleteDetectorRequest' })

export const DeleteFilterRequestSchema = t.Object({}, { title: 'DeleteFilterRequest' })

export const DeleteIPSetRequestSchema = t.Object({}, { title: 'DeleteIPSetRequest' })

export const DeleteInvitationsRequestSchema = t.Object(
  { AccountIds: t.Intersect([AccountIdsSchema, t.Unknown()]) },
  { title: 'DeleteInvitationsRequest' },
)

export const DeleteMembersRequestSchema = t.Object(
  { AccountIds: t.Intersect([AccountIdsSchema, t.Unknown()]) },
  { title: 'DeleteMembersRequest' },
)

export const DeletePublishingDestinationRequestSchema = t.Object(
  {},
  { title: 'DeletePublishingDestinationRequest' },
)

export const DeleteThreatIntelSetRequestSchema = t.Object(
  {},
  { title: 'DeleteThreatIntelSetRequest' },
)

export const IntegerValueWithMaxSchema = t.Integer({ minimum: 1, maximum: 50 })

export const FilterCriteriaSchema = t.Object(
  { FilterCriterion: t.Optional(t.Intersect([FilterCriterionListSchema, t.Unknown()])) },
  { description: 'Represents the criteria to be used in the filter for describing scan entries.' },
)

export const SortCriteriaSchema = t.Object(
  {
    AttributeName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    OrderBy: t.Optional(t.Intersect([OrderBySchema, t.Unknown()])),
  },
  { description: 'Contains information about the criteria used for sorting findings.' },
)

export const DescribeMalwareScansRequestSchema = t.Object(
  {
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([IntegerValueWithMaxSchema, t.Unknown()])),
    FilterCriteria: t.Optional(t.Intersect([FilterCriteriaSchema, t.Unknown()])),
    SortCriteria: t.Optional(t.Intersect([SortCriteriaSchema, t.Unknown()])),
  },
  { title: 'DescribeMalwareScansRequest' },
)

export const MaxResultsSchema = t.Integer({ minimum: 1, maximum: 50 })

export const DescribeOrganizationConfigurationRequestSchema = t.Object(
  {},
  { title: 'DescribeOrganizationConfigurationRequest' },
)

export const DescribePublishingDestinationRequestSchema = t.Object(
  {},
  { title: 'DescribePublishingDestinationRequest' },
)

export const DisableOrganizationAdminAccountRequestSchema = t.Object(
  { AdminAccountId: t.Intersect([StringSchema, t.Unknown()]) },
  { title: 'DisableOrganizationAdminAccountRequest' },
)

export const DisassociateFromAdministratorAccountRequestSchema = t.Object(
  {},
  { title: 'DisassociateFromAdministratorAccountRequest' },
)

export const DisassociateFromMasterAccountRequestSchema = t.Object(
  {},
  {
    title: 'DisassociateFromMasterAccountRequest',
    description:
      'This input is deprecated, use DisassociateFromAdministratorAccountRequest instead',
    deprecated: true,
  },
)

export const DisassociateMembersRequestSchema = t.Object(
  { AccountIds: t.Intersect([AccountIdsSchema, t.Unknown()]) },
  { title: 'DisassociateMembersRequest' },
)

export const EnableOrganizationAdminAccountRequestSchema = t.Object(
  { AdminAccountId: t.Intersect([StringSchema, t.Unknown()]) },
  { title: 'EnableOrganizationAdminAccountRequest' },
)

export const FeedbackSchema = t.UnionEnum(['USEFUL', 'NOT_USEFUL'], { default: undefined })

export const FindingStatisticTypesSchema = t.Array(FindingStatisticTypeSchema, {
  minItems: 0,
  maxItems: 10,
})

export const GetAdministratorAccountRequestSchema = t.Object(
  {},
  { title: 'GetAdministratorAccountRequest' },
)

export const GetCoverageStatisticsRequestSchema = t.Object(
  {
    FilterCriteria: t.Optional(t.Intersect([CoverageFilterCriteriaSchema, t.Unknown()])),
    StatisticsType: t.Intersect([CoverageStatisticsTypeListSchema, t.Unknown()]),
  },
  { title: 'GetCoverageStatisticsRequest' },
)

export const GetDetectorRequestSchema = t.Object({}, { title: 'GetDetectorRequest' })

export const GetFilterRequestSchema = t.Object({}, { title: 'GetFilterRequest' })

export const GetFindingsRequestSchema = t.Object(
  {
    FindingIds: t.Intersect([FindingIdsSchema, t.Unknown()]),
    SortCriteria: t.Optional(t.Intersect([SortCriteriaSchema, t.Unknown()])),
  },
  { title: 'GetFindingsRequest' },
)

export const GetFindingsStatisticsRequestSchema = t.Object(
  {
    FindingStatisticTypes: t.Intersect([FindingStatisticTypesSchema, t.Unknown()]),
    FindingCriteria: t.Optional(t.Intersect([FindingCriteriaSchema, t.Unknown()])),
  },
  { title: 'GetFindingsStatisticsRequest' },
)

export const GetIPSetRequestSchema = t.Object({}, { title: 'GetIPSetRequest' })

export const GetInvitationsCountRequestSchema = t.Object(
  {},
  { title: 'GetInvitationsCountRequest' },
)

export const GetMalwareScanSettingsRequestSchema = t.Object(
  {},
  { title: 'GetMalwareScanSettingsRequest' },
)

export const GetMasterAccountRequestSchema = t.Object(
  {},
  {
    title: 'GetMasterAccountRequest',
    description: 'This input is deprecated, use GetAdministratorAccountRequest instead',
    deprecated: true,
  },
)

export const GetMemberDetectorsRequestSchema = t.Object(
  { AccountIds: t.Intersect([AccountIdsSchema, t.Unknown()]) },
  { title: 'GetMemberDetectorsRequest' },
)

export const GetMembersRequestSchema = t.Object(
  { AccountIds: t.Intersect([AccountIdsSchema, t.Unknown()]) },
  { title: 'GetMembersRequest' },
)

export const GetRemainingFreeTrialDaysRequestSchema = t.Object(
  { AccountIds: t.Optional(t.Intersect([AccountIdsSchema, t.Unknown()])) },
  { title: 'GetRemainingFreeTrialDaysRequest' },
)

export const GetThreatIntelSetRequestSchema = t.Object({}, { title: 'GetThreatIntelSetRequest' })

export const UsageStatisticTypeSchema = t.UnionEnum(
  ['SUM_BY_ACCOUNT', 'SUM_BY_DATA_SOURCE', 'SUM_BY_RESOURCE', 'TOP_RESOURCES', 'SUM_BY_FEATURES'],
  { default: undefined },
)

export const UsageCriteriaSchema = t.Object(
  {
    AccountIds: t.Optional(t.Intersect([AccountIdsSchema, t.Unknown()])),
    DataSources: t.Optional(t.Intersect([DataSourceListSchema, t.Unknown()])),
    Resources: t.Optional(t.Intersect([ResourceListSchema, t.Unknown()])),
    Features: t.Optional(t.Intersect([UsageFeatureListSchema, t.Unknown()])),
  },
  { description: 'Contains information about the criteria used to query usage statistics.' },
)

export const GetUsageStatisticsRequestSchema = t.Object(
  {
    UsageStatisticType: t.Intersect([UsageStatisticTypeSchema, t.Unknown()]),
    UsageCriteria: t.Intersect([UsageCriteriaSchema, t.Unknown()]),
    Unit: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'GetUsageStatisticsRequest' },
)

export const GuardDutyArnSchema = t.String({
  pattern:
    '^arn:[A-Za-z_.-]{1,20}:guardduty:[A-Za-z0-9_/.-]{0,63}:\\d+:detector/[A-Za-z0-9_/.-]{32,264}$',
})

export const InviteMembersRequestSchema = t.Object(
  {
    AccountIds: t.Intersect([AccountIdsSchema, t.Unknown()]),
    DisableEmailNotification: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    Message: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'InviteMembersRequest' },
)

export const ListCoverageRequestSchema = t.Object(
  {
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
    FilterCriteria: t.Optional(t.Intersect([CoverageFilterCriteriaSchema, t.Unknown()])),
    SortCriteria: t.Optional(t.Intersect([CoverageSortCriteriaSchema, t.Unknown()])),
  },
  { title: 'ListCoverageRequest' },
)

export const ListDetectorsRequestSchema = t.Object({}, { title: 'ListDetectorsRequest' })

export const ListFiltersRequestSchema = t.Object({}, { title: 'ListFiltersRequest' })

export const ListFindingsRequestSchema = t.Object(
  {
    FindingCriteria: t.Optional(t.Intersect([FindingCriteriaSchema, t.Unknown()])),
    SortCriteria: t.Optional(t.Intersect([SortCriteriaSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'ListFindingsRequest' },
)

export const ListIPSetsRequestSchema = t.Object({}, { title: 'ListIPSetsRequest' })

export const ListInvitationsRequestSchema = t.Object({}, { title: 'ListInvitationsRequest' })

export const ListMembersRequestSchema = t.Object({}, { title: 'ListMembersRequest' })

export const ListOrganizationAdminAccountsRequestSchema = t.Object(
  {},
  { title: 'ListOrganizationAdminAccountsRequest' },
)

export const ListPublishingDestinationsRequestSchema = t.Object(
  {},
  { title: 'ListPublishingDestinationsRequest' },
)

export const ListTagsForResourceRequestSchema = t.Object(
  {},
  { title: 'ListTagsForResourceRequest' },
)

export const ListThreatIntelSetsRequestSchema = t.Object(
  {},
  { title: 'ListThreatIntelSetsRequest' },
)

export const MemberFeaturesConfigurationsSchema = t.Array(MemberFeaturesConfigurationSchema)

export const OrganizationDataSourceConfigurationsSchema = t.Object(
  {
    S3Logs: t.Optional(t.Intersect([OrganizationS3LogsConfigurationSchema, t.Unknown()])),
    Kubernetes: t.Optional(t.Intersect([OrganizationKubernetesConfigurationSchema, t.Unknown()])),
    MalwareProtection: t.Optional(
      t.Intersect([OrganizationMalwareProtectionConfigurationSchema, t.Unknown()]),
    ),
  },
  {
    description:
      'An object that contains information on which data sources will be configured to be automatically enabled for new members within the organization.',
  },
)

export const OrganizationFeaturesConfigurationsSchema = t.Array(
  OrganizationFeatureConfigurationSchema,
)

export const ScanCriterionKeySchema = t.Literal('EC2_INSTANCE_TAG', {
  description:
    'An enum value representing possible resource properties to match with given scan condition.',
})

export const StartMonitoringMembersRequestSchema = t.Object(
  { AccountIds: t.Intersect([AccountIdsSchema, t.Unknown()]) },
  { title: 'StartMonitoringMembersRequest' },
)

export const StopMonitoringMembersRequestSchema = t.Object(
  { AccountIds: t.Intersect([AccountIdsSchema, t.Unknown()]) },
  { title: 'StopMonitoringMembersRequest' },
)

export const TagKeyListSchema = t.Array(TagKeySchema, { minItems: 1, maxItems: 200 })

export const TagResourceRequestSchema = t.Object(
  { Tags: t.Intersect([TagMapSchema, t.Unknown()]) },
  { title: 'TagResourceRequest' },
)

export const UnarchiveFindingsRequestSchema = t.Object(
  { FindingIds: t.Intersect([FindingIdsSchema, t.Unknown()]) },
  { title: 'UnarchiveFindingsRequest' },
)

export const UntagResourceRequestSchema = t.Object({}, { title: 'UntagResourceRequest' })

export const UpdateDetectorRequestSchema = t.Object(
  {
    Enable: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    FindingPublishingFrequency: t.Optional(
      t.Intersect([FindingPublishingFrequencySchema, t.Unknown()]),
    ),
    DataSources: t.Optional(t.Intersect([DataSourceConfigurationsSchema, t.Unknown()])),
    Features: t.Optional(t.Intersect([DetectorFeatureConfigurationsSchema, t.Unknown()])),
  },
  { title: 'UpdateDetectorRequest' },
)

export const UpdateFilterRequestSchema = t.Object(
  {
    Description: t.Optional(t.Intersect([FilterDescriptionSchema, t.Unknown()])),
    Action: t.Optional(t.Intersect([FilterActionSchema, t.Unknown()])),
    Rank: t.Optional(t.Intersect([FilterRankSchema, t.Unknown()])),
    FindingCriteria: t.Optional(t.Intersect([FindingCriteriaSchema, t.Unknown()])),
  },
  { title: 'UpdateFilterRequest' },
)

export const UpdateFindingsFeedbackRequestSchema = t.Object(
  {
    FindingIds: t.Intersect([FindingIdsSchema, t.Unknown()]),
    Feedback: t.Intersect([FeedbackSchema, t.Unknown()]),
    Comments: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'UpdateFindingsFeedbackRequest' },
)

export const UpdateIPSetRequestSchema = t.Object(
  {
    Name: t.Optional(t.Intersect([NameSchema, t.Unknown()])),
    Location: t.Optional(t.Intersect([LocationSchema, t.Unknown()])),
    Activate: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'UpdateIPSetRequest' },
)

export const UpdateMalwareScanSettingsRequestSchema = t.Object(
  {
    ScanResourceCriteria: t.Optional(t.Intersect([ScanResourceCriteriaSchema, t.Unknown()])),
    EbsSnapshotPreservation: t.Optional(t.Intersect([EbsSnapshotPreservationSchema, t.Unknown()])),
  },
  { title: 'UpdateMalwareScanSettingsRequest' },
)

export const UpdateMemberDetectorsRequestSchema = t.Object(
  {
    AccountIds: t.Intersect([AccountIdsSchema, t.Unknown()]),
    DataSources: t.Optional(t.Intersect([DataSourceConfigurationsSchema, t.Unknown()])),
    Features: t.Optional(t.Intersect([MemberFeaturesConfigurationsSchema, t.Unknown()])),
  },
  { title: 'UpdateMemberDetectorsRequest' },
)

export const UpdateOrganizationConfigurationRequestSchema = t.Object(
  {
    AutoEnable: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    DataSources: t.Optional(t.Intersect([OrganizationDataSourceConfigurationsSchema, t.Unknown()])),
    Features: t.Optional(t.Intersect([OrganizationFeaturesConfigurationsSchema, t.Unknown()])),
    AutoEnableOrganizationMembers: t.Optional(t.Intersect([AutoEnableMembersSchema, t.Unknown()])),
  },
  { title: 'UpdateOrganizationConfigurationRequest' },
)

export const UpdatePublishingDestinationRequestSchema = t.Object(
  { DestinationProperties: t.Optional(t.Intersect([DestinationPropertiesSchema, t.Unknown()])) },
  { title: 'UpdatePublishingDestinationRequest' },
)

export const UpdateThreatIntelSetRequestSchema = t.Object(
  {
    Name: t.Optional(t.Intersect([NameSchema, t.Unknown()])),
    Location: t.Optional(t.Intersect([LocationSchema, t.Unknown()])),
    Activate: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'UpdateThreatIntelSetRequest' },
)
