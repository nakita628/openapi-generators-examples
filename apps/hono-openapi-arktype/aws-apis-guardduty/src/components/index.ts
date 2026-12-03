import { resolver } from 'hono-openapi'
import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const AcceptAdministratorInvitationResponseSchema = type({}).configure({
  ref: 'AcceptAdministratorInvitationResponse',
})

export type AcceptAdministratorInvitationResponse =
  typeof AcceptAdministratorInvitationResponseSchema.infer

export const BadRequestExceptionSchema = type('unknown').configure({ ref: 'BadRequestException' })

export type BadRequestException = typeof BadRequestExceptionSchema.infer

export const InternalServerErrorExceptionSchema = type('unknown').configure({
  ref: 'InternalServerErrorException',
})

export type InternalServerErrorException = typeof InternalServerErrorExceptionSchema.infer

export const AcceptInvitationResponseSchema = type({})
  .describe('This output is deprecated, use AcceptAdministratorInvitationResponse instead')
  .configure({ ref: 'AcceptInvitationResponse' })

export type AcceptInvitationResponse = typeof AcceptInvitationResponseSchema.infer

export const ArchiveFindingsResponseSchema = type({}).configure({ ref: 'ArchiveFindingsResponse' })

export type ArchiveFindingsResponse = typeof ArchiveFindingsResponseSchema.infer

export const FindingIdSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters'))
  .configure({ ref: 'FindingId' })

export type FindingId = typeof FindingIdSchema.infer

export const DetectorIdSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters'))
  .configure({ ref: 'DetectorId' })

export type DetectorId = typeof DetectorIdSchema.infer

export const DataSourceStatusSchema = type("'ENABLED' | 'DISABLED'").configure({
  ref: 'DataSourceStatus',
})

export type DataSourceStatus = typeof DataSourceStatusSchema.infer

export const StringSchema = type('string').configure({ ref: 'String' })

export type String = typeof StringSchema.infer

export const EbsVolumesResultSchema = type({
  'Status?': type(DataSourceStatusSchema).and(
    type('unknown').describe('Describes whether scanning EBS volumes is enabled as a data source.'),
  ),
  'Reason?': type(StringSchema).and(
    type('unknown').describe(
      'Specifies the reason why scanning EBS volumes (Malware Protection) was not enabled as a data source.',
    ),
  ),
})
  .describe('Describes the configuration of scanning EBS volumes as a data source.')
  .configure({ ref: 'EbsVolumesResult' })

export type EbsVolumesResult = typeof EbsVolumesResultSchema.infer

export const ScanEc2InstanceWithFindingsResultSchema = type({
  'EbsVolumes?': type(EbsVolumesResultSchema).and(
    type('unknown').describe(
      'Describes the configuration of scanning EBS volumes as a data source.',
    ),
  ),
})
  .describe(
    'An object that contains information on the status of whether Malware Protection for EC2 instances with findings will be enabled as a data source.',
  )
  .configure({ ref: 'ScanEc2InstanceWithFindingsResult' })

export type ScanEc2InstanceWithFindingsResult = typeof ScanEc2InstanceWithFindingsResultSchema.infer

export const MalwareProtectionConfigurationResultSchema = type({
  'ScanEc2InstanceWithFindings?': type(ScanEc2InstanceWithFindingsResultSchema).and(
    type('unknown').describe(
      'Describes the configuration of Malware Protection for EC2 instances with findings.',
    ),
  ),
  'ServiceRole?': type(StringSchema).and(
    type('unknown').describe('The GuardDuty Malware Protection service role.'),
  ),
})
  .describe(
    'An object that contains information on the status of all Malware Protection data sources.',
  )
  .configure({ ref: 'MalwareProtectionConfigurationResult' })

export type MalwareProtectionConfigurationResult =
  typeof MalwareProtectionConfigurationResultSchema.infer

export const UnprocessedDataSourcesResultSchema = type({
  'MalwareProtection?': type(MalwareProtectionConfigurationResultSchema).and('unknown'),
})
  .describe("Specifies the names of the data sources that couldn't be enabled.")
  .configure({ ref: 'UnprocessedDataSourcesResult' })

export type UnprocessedDataSourcesResult = typeof UnprocessedDataSourcesResultSchema.infer

export const CreateDetectorResponseSchema = type({
  'DetectorId?': type(DetectorIdSchema).and(
    type('unknown').describe('The unique ID of the created detector.'),
  ),
  'UnprocessedDataSources?': type(UnprocessedDataSourcesResultSchema).and(
    type('unknown').describe(
      "Specifies the data sources that couldn't be enabled when GuardDuty was enabled for the first time.",
    ),
  ),
}).configure({ ref: 'CreateDetectorResponse' })

export type CreateDetectorResponse = typeof CreateDetectorResponseSchema.infer

export const BooleanSchema = type('boolean').configure({ ref: 'Boolean' })

export type Boolean = typeof BooleanSchema.infer

export const S3LogsConfigurationSchema = type({
  Enable: type(BooleanSchema).and(
    type('unknown').describe(' The status of S3 data event logs as a data source.'),
  ),
})
  .describe('Describes whether S3 data event logs will be enabled as a data source.')
  .configure({ ref: 'S3LogsConfiguration' })

export type S3LogsConfiguration = typeof S3LogsConfigurationSchema.infer

export const KubernetesAuditLogsConfigurationSchema = type({
  Enable: type(BooleanSchema).and(
    type('unknown').describe('The status of Kubernetes audit logs as a data source.'),
  ),
})
  .describe('Describes whether Kubernetes audit logs are enabled as a data source.')
  .configure({ ref: 'KubernetesAuditLogsConfiguration' })

export type KubernetesAuditLogsConfiguration = typeof KubernetesAuditLogsConfigurationSchema.infer

export const KubernetesConfigurationSchema = type({
  AuditLogs: type(KubernetesAuditLogsConfigurationSchema).and(
    type('unknown').describe('The status of Kubernetes audit logs as a data source.'),
  ),
})
  .describe('Describes whether any Kubernetes data sources are enabled.')
  .configure({ ref: 'KubernetesConfiguration' })

export type KubernetesConfiguration = typeof KubernetesConfigurationSchema.infer

export const ScanEc2InstanceWithFindingsSchema = type({
  'EbsVolumes?': type(BooleanSchema).and(
    type('unknown').describe(
      'Describes the configuration for scanning EBS volumes as data source.',
    ),
  ),
})
  .describe(
    'Describes whether Malware Protection for EC2 instances with findings will be enabled as a data source.',
  )
  .configure({ ref: 'ScanEc2InstanceWithFindings' })

export type ScanEc2InstanceWithFindings = typeof ScanEc2InstanceWithFindingsSchema.infer

export const MalwareProtectionConfigurationSchema = type({
  'ScanEc2InstanceWithFindings?': type(ScanEc2InstanceWithFindingsSchema).and(
    type('unknown').describe(
      'Describes the configuration of Malware Protection for EC2 instances with findings.',
    ),
  ),
})
  .describe('Describes whether Malware Protection will be enabled as a data source.')
  .configure({ ref: 'MalwareProtectionConfiguration' })

export type MalwareProtectionConfiguration = typeof MalwareProtectionConfigurationSchema.infer

export const TagValueSchema = type('string')
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
  .configure({ ref: 'TagValue' })

export type TagValue = typeof TagValueSchema.infer

export const DetectorFeatureSchema = type(
  "'S3_DATA_EVENTS' | 'EKS_AUDIT_LOGS' | 'EBS_MALWARE_PROTECTION' | 'RDS_LOGIN_EVENTS' | 'EKS_RUNTIME_MONITORING' | 'LAMBDA_NETWORK_LOGS'",
).configure({ ref: 'DetectorFeature' })

export type DetectorFeature = typeof DetectorFeatureSchema.infer

export const FeatureStatusSchema = type("'ENABLED' | 'DISABLED'").configure({
  ref: 'FeatureStatus',
})

export type FeatureStatus = typeof FeatureStatusSchema.infer

export const FeatureAdditionalConfigurationSchema = type("'EKS_ADDON_MANAGEMENT'").configure({
  ref: 'FeatureAdditionalConfiguration',
})

export type FeatureAdditionalConfiguration = typeof FeatureAdditionalConfigurationSchema.infer

export const DetectorAdditionalConfigurationSchema = type({
  'Name?': type(FeatureAdditionalConfigurationSchema).and(
    type('unknown').describe('Name of the additional configuration.'),
  ),
  'Status?': type(FeatureStatusSchema).and(
    type('unknown').describe('Status of the additional configuration.'),
  ),
})
  .describe(
    'Information about the additional configuration for a feature in your GuardDuty account.',
  )
  .configure({ ref: 'DetectorAdditionalConfiguration' })

export type DetectorAdditionalConfiguration = typeof DetectorAdditionalConfigurationSchema.infer

export const DetectorAdditionalConfigurationsSchema = type(DetectorAdditionalConfigurationSchema)
  .array()
  .configure({ ref: 'DetectorAdditionalConfigurations' })

export type DetectorAdditionalConfigurations = typeof DetectorAdditionalConfigurationsSchema.infer

export const DetectorFeatureConfigurationSchema = type({
  'Name?': type(DetectorFeatureSchema).and(type('unknown').describe('The name of the feature.')),
  'Status?': type(FeatureStatusSchema).and(type('unknown').describe('The status of the feature.')),
  'AdditionalConfiguration?': type(DetectorAdditionalConfigurationsSchema).and(
    type('unknown').describe('Additional configuration for a resource.'),
  ),
})
  .describe('Contains information about a GuardDuty feature.')
  .configure({ ref: 'DetectorFeatureConfiguration' })

export type DetectorFeatureConfiguration = typeof DetectorFeatureConfigurationSchema.infer

export const FilterNameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
  .configure({ ref: 'FilterName' })

export type FilterName = typeof FilterNameSchema.infer

export const CreateFilterResponseSchema = type({
  Name: type(FilterNameSchema).and(
    type('unknown').describe('The name of the successfully created filter.'),
  ),
}).configure({ ref: 'CreateFilterResponse' })

export type CreateFilterResponse = typeof CreateFilterResponseSchema.infer

export const EqSchema = type(StringSchema).array().configure({ ref: 'Eq' })

export type Eq = typeof EqSchema.infer

export const NeqSchema = type(StringSchema).array().configure({ ref: 'Neq' })

export type Neq = typeof NeqSchema.infer

export const IntegerSchema = type('number.integer').configure({ ref: 'Integer' })

export type Integer = typeof IntegerSchema.infer

export const EqualsSchema = type(StringSchema).array().configure({ ref: 'Equals' })

export type Equals = typeof EqualsSchema.infer

export const NotEqualsSchema = type(StringSchema).array().configure({ ref: 'NotEquals' })

export type NotEquals = typeof NotEqualsSchema.infer

export const LongSchema = type('number.integer').configure({ ref: 'Long' })

export type Long = typeof LongSchema.infer

export const ConditionSchema = type({
  'Eq?': type(EqSchema).and(
    type('unknown').describe(
      'Represents the <i>equal</i> condition to be applied to a single field when querying for findings.',
    ),
  ),
  'Neq?': type(NeqSchema).and(
    type('unknown').describe(
      'Represents the <i>not equal</i> condition to be applied to a single field when querying for findings.',
    ),
  ),
  'Gt?': type(IntegerSchema).and(
    type('unknown').describe(
      'Represents a <i>greater than</i> condition to be applied to a single field when querying for findings.',
    ),
  ),
  'Gte?': type(IntegerSchema).and(
    type('unknown').describe(
      'Represents a <i>greater than or equal</i> condition to be applied to a single field when querying for findings.',
    ),
  ),
  'Lt?': type(IntegerSchema).and(
    type('unknown').describe(
      'Represents a <i>less than</i> condition to be applied to a single field when querying for findings.',
    ),
  ),
  'Lte?': type(IntegerSchema).and(
    type('unknown').describe(
      'Represents a <i>less than or equal</i> condition to be applied to a single field when querying for findings.',
    ),
  ),
  'Equals?': type(EqualsSchema).and(
    type('unknown').describe(
      'Represents an <i>equal</i> <b/> condition to be applied to a single field when querying for findings.',
    ),
  ),
  'NotEquals?': type(NotEqualsSchema).and(
    type('unknown').describe(
      'Represents a <i>not equal</i> <b/> condition to be applied to a single field when querying for findings.',
    ),
  ),
  'GreaterThan?': type(LongSchema).and(
    type('unknown').describe(
      'Represents a <i>greater than</i> condition to be applied to a single field when querying for findings.',
    ),
  ),
  'GreaterThanOrEqual?': type(LongSchema).and(
    type('unknown').describe(
      'Represents a <i>greater than or equal</i> condition to be applied to a single field when querying for findings.',
    ),
  ),
  'LessThan?': type(LongSchema).and(
    type('unknown').describe(
      'Represents a <i>less than</i> condition to be applied to a single field when querying for findings.',
    ),
  ),
  'LessThanOrEqual?': type(LongSchema).and(
    type('unknown').describe(
      'Represents a <i>less than or equal</i> condition to be applied to a single field when querying for findings.',
    ),
  ),
})
  .describe('Contains information about the condition.')
  .configure({ ref: 'Condition' })

export type Condition = typeof ConditionSchema.infer

export const CriterionSchema = type({ '[string]': ConditionSchema }).configure({ ref: 'Criterion' })

export type Criterion = typeof CriterionSchema.infer

export const CreateIPSetResponseSchema = type({
  IpSetId: type(StringSchema).and(type('unknown').describe('The ID of the IPSet resource.')),
}).configure({ ref: 'CreateIPSetResponse' })

export type CreateIPSetResponse = typeof CreateIPSetResponseSchema.infer

export const AccountIdSchema = type('string')
  .narrow((data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters'))
  .configure({ ref: 'AccountId' })

export type AccountId = typeof AccountIdSchema.infer

export const UnprocessedAccountSchema = type({
  AccountId: type(AccountIdSchema).and(
    type('unknown').describe('The Amazon Web Services account ID.'),
  ),
  Result: type(StringSchema).and(
    type('unknown').describe("A reason why the account hasn't been processed."),
  ),
})
  .describe("Contains information about the accounts that weren't processed.")
  .configure({ ref: 'UnprocessedAccount' })

export type UnprocessedAccount = typeof UnprocessedAccountSchema.infer

export const UnprocessedAccountsSchema = type(type(UnprocessedAccountSchema).array())
  .and(type('0 <= unknown[] <= 50'))
  .configure({ ref: 'UnprocessedAccounts' })

export type UnprocessedAccounts = typeof UnprocessedAccountsSchema.infer

export const CreateMembersResponseSchema = type({
  UnprocessedAccounts: type(UnprocessedAccountsSchema).and(
    type('unknown').describe(
      'A list of objects that include the <code>accountIds</code> of the unprocessed accounts and a result string that explains why each was unprocessed.',
    ),
  ),
}).configure({ ref: 'CreateMembersResponse' })

export type CreateMembersResponse = typeof CreateMembersResponseSchema.infer

export const EmailSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
  .configure({ ref: 'Email' })

export type Email = typeof EmailSchema.infer

export const AccountDetailSchema = type({
  AccountId: type(AccountIdSchema).and(type('unknown').describe('The member account ID.')),
  Email: type(EmailSchema).and(
    type('unknown').describe('The email address of the member account.'),
  ),
})
  .describe('Contains information about the account.')
  .configure({ ref: 'AccountDetail' })

export type AccountDetail = typeof AccountDetailSchema.infer

export const CreatePublishingDestinationResponseSchema = type({
  DestinationId: type(StringSchema).and(
    type('unknown').describe('The ID of the publishing destination that is created.'),
  ),
}).configure({ ref: 'CreatePublishingDestinationResponse' })

export type CreatePublishingDestinationResponse =
  typeof CreatePublishingDestinationResponseSchema.infer

export const CreateSampleFindingsResponseSchema = type({}).configure({
  ref: 'CreateSampleFindingsResponse',
})

export type CreateSampleFindingsResponse = typeof CreateSampleFindingsResponseSchema.infer

export const FindingTypeSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
  .configure({ ref: 'FindingType' })

export type FindingType = typeof FindingTypeSchema.infer

export const CreateThreatIntelSetResponseSchema = type({
  ThreatIntelSetId: type(StringSchema).and(
    type('unknown').describe('The ID of the ThreatIntelSet resource.'),
  ),
}).configure({ ref: 'CreateThreatIntelSetResponse' })

export type CreateThreatIntelSetResponse = typeof CreateThreatIntelSetResponseSchema.infer

export const DeclineInvitationsResponseSchema = type({
  UnprocessedAccounts: type(UnprocessedAccountsSchema).and(
    type('unknown').describe(
      'A list of objects that contain the unprocessed account and a result string that explains why it was unprocessed.',
    ),
  ),
}).configure({ ref: 'DeclineInvitationsResponse' })

export type DeclineInvitationsResponse = typeof DeclineInvitationsResponseSchema.infer

export const DeleteDetectorResponseSchema = type({}).configure({ ref: 'DeleteDetectorResponse' })

export type DeleteDetectorResponse = typeof DeleteDetectorResponseSchema.infer

export const DeleteFilterResponseSchema = type({}).configure({ ref: 'DeleteFilterResponse' })

export type DeleteFilterResponse = typeof DeleteFilterResponseSchema.infer

export const DeleteIPSetResponseSchema = type({}).configure({ ref: 'DeleteIPSetResponse' })

export type DeleteIPSetResponse = typeof DeleteIPSetResponseSchema.infer

export const DeleteInvitationsResponseSchema = type({
  UnprocessedAccounts: type(UnprocessedAccountsSchema).and(
    type('unknown').describe(
      'A list of objects that contain the unprocessed account and a result string that explains why it was unprocessed.',
    ),
  ),
}).configure({ ref: 'DeleteInvitationsResponse' })

export type DeleteInvitationsResponse = typeof DeleteInvitationsResponseSchema.infer

export const DeleteMembersResponseSchema = type({
  UnprocessedAccounts: type(UnprocessedAccountsSchema).and(
    type('unknown').describe('The accounts that could not be processed.'),
  ),
}).configure({ ref: 'DeleteMembersResponse' })

export type DeleteMembersResponse = typeof DeleteMembersResponseSchema.infer

export const DeletePublishingDestinationResponseSchema = type({}).configure({
  ref: 'DeletePublishingDestinationResponse',
})

export type DeletePublishingDestinationResponse =
  typeof DeletePublishingDestinationResponseSchema.infer

export const DeleteThreatIntelSetResponseSchema = type({}).configure({
  ref: 'DeleteThreatIntelSetResponse',
})

export type DeleteThreatIntelSetResponse = typeof DeleteThreatIntelSetResponseSchema.infer

export const NonEmptyStringSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
  .configure({ ref: 'NonEmptyString' })

export type NonEmptyString = typeof NonEmptyStringSchema.infer

export const ScanStatusSchema = type("'RUNNING' | 'COMPLETED' | 'FAILED'").configure({
  ref: 'ScanStatus',
})

export type ScanStatus = typeof ScanStatusSchema.infer

export const TimestampSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
).configure({ ref: 'Timestamp' })

export type Timestamp = typeof TimestampSchema.infer

export const TriggerDetailsSchema = type({
  'GuardDutyFindingId?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The ID of the GuardDuty finding that triggered the malware scan.'),
  ),
  'Description?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The description of the scan trigger.'),
  ),
})
  .describe('Represents the reason the scan was triggered.')
  .configure({ ref: 'TriggerDetails' })

export type TriggerDetails = typeof TriggerDetailsSchema.infer

export const InstanceArnSchema = type('string')
  .and(
    /^arn:(aws|aws-cn|aws-us-gov):[a-z]+:[a-z]+(-[0-9]+|-[a-z]+)+:([0-9]{12}):[a-z\-]+\/[a-zA-Z0-9]*$/,
  )
  .configure({ ref: 'InstanceArn' })

export type InstanceArn = typeof InstanceArnSchema.infer

export const ResourceDetailsSchema = type({
  'InstanceArn?': type(InstanceArnSchema).and(
    type('unknown').describe('InstanceArn that was scanned in the scan entry.'),
  ),
})
  .describe('Represents the resources that were scanned in the scan entry.')
  .configure({ ref: 'ResourceDetails' })

export type ResourceDetails = typeof ResourceDetailsSchema.infer

export const ScanResultSchema = type("'CLEAN' | 'INFECTED'").configure({ ref: 'ScanResult' })

export type ScanResult = typeof ScanResultSchema.infer

export const ScanResultDetailsSchema = type({
  'ScanResult?': type(ScanResultSchema).and(
    type('unknown').describe('An enum value representing possible scan results.'),
  ),
})
  .describe('Represents the result of the scan.')
  .configure({ ref: 'ScanResultDetails' })

export type ScanResultDetails = typeof ScanResultDetailsSchema.infer

export const PositiveLongSchema = type('number.integer >= 0').configure({ ref: 'PositiveLong' })

export type PositiveLong = typeof PositiveLongSchema.infer

export const VolumeDetailSchema = type({
  'VolumeArn?': type(StringSchema).and(type('unknown').describe('EBS volume Arn information.')),
  'VolumeType?': type(StringSchema).and(type('unknown').describe('The EBS volume type.')),
  'DeviceName?': type(StringSchema).and(
    type('unknown').describe('The device name for the EBS volume.'),
  ),
  'VolumeSizeInGB?': type(IntegerSchema).and(type('unknown').describe('EBS volume size in GB.')),
  'EncryptionType?': type(StringSchema).and(
    type('unknown').describe('EBS volume encryption type.'),
  ),
  'SnapshotArn?': type(StringSchema).and(
    type('unknown').describe('Snapshot Arn of the EBS volume.'),
  ),
  'KmsKeyArn?': type(StringSchema).and(
    type('unknown').describe('KMS key Arn used to encrypt the EBS volume.'),
  ),
})
  .describe('Contains EBS volume details.')
  .configure({ ref: 'VolumeDetail' })

export type VolumeDetail = typeof VolumeDetailSchema.infer

export const VolumeDetailsSchema = type(VolumeDetailSchema)
  .array()
  .configure({ ref: 'VolumeDetails' })

export type VolumeDetails = typeof VolumeDetailsSchema.infer

export const ScanSchema = type({
  'DetectorId?': type(DetectorIdSchema).and(
    type('unknown').describe('The unique ID of the detector that the request is associated with.'),
  ),
  'AdminDetectorId?': type(DetectorIdSchema).and(
    type('unknown').describe(
      'The unique detector ID of the administrator account that the request is associated with. Note that this value will be the same as the one used for <code>DetectorId</code> if the account is an administrator.',
    ),
  ),
  'ScanId?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The unique scan ID associated with a scan entry.'),
  ),
  'ScanStatus?': type(ScanStatusSchema).and(
    type('unknown').describe('An enum value representing possible scan statuses.'),
  ),
  'FailureReason?': type(NonEmptyStringSchema).and(
    type('unknown').describe('Represents the reason for FAILED scan status.'),
  ),
  'ScanStartTime?': type(TimestampSchema).and(
    type('unknown').describe('The timestamp of when the scan was triggered.'),
  ),
  'ScanEndTime?': type(TimestampSchema).and(
    type('unknown').describe('The timestamp of when the scan was finished.'),
  ),
  'TriggerDetails?': type(TriggerDetailsSchema).and(
    type('unknown').describe('Specifies the reason why the scan was initiated.'),
  ),
  'ResourceDetails?': type(ResourceDetailsSchema).and(
    type('unknown').describe('Represents the resources that were scanned in the scan entry.'),
  ),
  'ScanResultDetails?': type(ScanResultDetailsSchema).and(
    type('unknown').describe('Represents the result of the scan.'),
  ),
  'AccountId?': type(AccountIdSchema).and(
    type('unknown').describe('The ID for the account that belongs to the scan.'),
  ),
  'TotalBytes?': type(PositiveLongSchema).and(
    type('unknown').describe('Represents total bytes that were scanned.'),
  ),
  'FileCount?': type(PositiveLongSchema).and(
    type('unknown').describe('Represents the number of files that were scanned.'),
  ),
  'AttachedVolumes?': type(VolumeDetailsSchema).and(
    type('unknown').describe(
      'List of volumes that were attached to the original instance to be scanned.',
    ),
  ),
})
  .describe('Contains information about a malware scan.')
  .configure({ ref: 'Scan' })

export type Scan = typeof ScanSchema.infer

export const ScansSchema = type(ScanSchema).array().configure({ ref: 'Scans' })

export type Scans = typeof ScansSchema.infer

export const DescribeMalwareScansResponseSchema = type({
  Scans: type(ScansSchema).and(
    type('unknown').describe('Contains information about malware scans.'),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      'The pagination parameter to be used on the next list operation to retrieve more items.',
    ),
  ),
}).configure({ ref: 'DescribeMalwareScansResponse' })

export type DescribeMalwareScansResponse = typeof DescribeMalwareScansResponseSchema.infer

export const CriterionKeySchema = type(
  "'EC2_INSTANCE_ARN' | 'SCAN_ID' | 'ACCOUNT_ID' | 'GUARDDUTY_FINDING_ID' | 'SCAN_START_TIME' | 'SCAN_STATUS'",
).configure({ ref: 'CriterionKey' })

export type CriterionKey = typeof CriterionKeySchema.infer

export const LongValueSchema = type('number.integer').configure({ ref: 'LongValue' })

export type LongValue = typeof LongValueSchema.infer

export const FilterConditionSchema = type({
  'EqualsValue?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'Represents an <i>equal</i> <b/> condition to be applied to a single field when querying for scan entries.',
    ),
  ),
  'GreaterThan?': type(LongValueSchema).and(
    type('unknown').describe(
      'Represents a <i>greater than</i> condition to be applied to a single field when querying for scan entries.',
    ),
  ),
  'LessThan?': type(LongValueSchema).and(
    type('unknown').describe(
      'Represents a <i>less than</i> condition to be applied to a single field when querying for scan entries.',
    ),
  ),
})
  .describe('Contains information about the condition.')
  .configure({ ref: 'FilterCondition' })

export type FilterCondition = typeof FilterConditionSchema.infer

export const FilterCriterionSchema = type({
  'CriterionKey?': type(CriterionKeySchema).and(
    type('unknown').describe(
      'An enum value representing possible scan properties to match with given scan entries.',
    ),
  ),
  'FilterCondition?': type(FilterConditionSchema).and(
    type('unknown').describe('Contains information about the condition.'),
  ),
})
  .describe(
    'Represents a condition that when matched will be added to the response of the operation. Irrespective of using any filter criteria, an administrator account can view the scan entries for all of its member accounts. However, each member account can view the scan entries only for their own account.',
  )
  .configure({ ref: 'FilterCriterion' })

export type FilterCriterion = typeof FilterCriterionSchema.infer

export const FilterCriterionListSchema = type(type(FilterCriterionSchema).array())
  .and(type('0 <= unknown[] <= 1'))
  .configure({ ref: 'FilterCriterionList' })

export type FilterCriterionList = typeof FilterCriterionListSchema.infer

export const OrderBySchema = type("'ASC' | 'DESC'").configure({ ref: 'OrderBy' })

export type OrderBy = typeof OrderBySchema.infer

export const OrganizationS3LogsConfigurationResultSchema = type({
  AutoEnable: type(BooleanSchema).and(
    type('unknown').describe(
      'A value that describes whether S3 data event logs are automatically enabled for new members of the organization.',
    ),
  ),
})
  .describe(
    'The current configuration of S3 data event logs as a data source for the organization.',
  )
  .configure({ ref: 'OrganizationS3LogsConfigurationResult' })

export type OrganizationS3LogsConfigurationResult =
  typeof OrganizationS3LogsConfigurationResultSchema.infer

export const OrganizationKubernetesAuditLogsConfigurationResultSchema = type({
  AutoEnable: type(BooleanSchema).and(
    type('unknown').describe(
      'Whether Kubernetes audit logs data source should be auto-enabled for new members joining the organization.',
    ),
  ),
})
  .describe(
    'The current configuration of Kubernetes audit logs as a data source for the organization.',
  )
  .configure({ ref: 'OrganizationKubernetesAuditLogsConfigurationResult' })

export type OrganizationKubernetesAuditLogsConfigurationResult =
  typeof OrganizationKubernetesAuditLogsConfigurationResultSchema.infer

export const OrganizationKubernetesConfigurationResultSchema = type({
  AuditLogs: type(OrganizationKubernetesAuditLogsConfigurationResultSchema).and(
    type('unknown').describe(
      'The current configuration of Kubernetes audit logs as a data source for the organization.',
    ),
  ),
})
  .describe('The current configuration of all Kubernetes data sources for the organization.')
  .configure({ ref: 'OrganizationKubernetesConfigurationResult' })

export type OrganizationKubernetesConfigurationResult =
  typeof OrganizationKubernetesConfigurationResultSchema.infer

export const OrganizationEbsVolumesResultSchema = type({
  'AutoEnable?': type(BooleanSchema).and(
    type('unknown').describe(
      'An object that contains the status of whether scanning EBS volumes should be auto-enabled for new members joining the organization.',
    ),
  ),
})
  .describe(
    'An object that contains information on the status of whether EBS volumes scanning will be enabled as a data source for an organization.',
  )
  .configure({ ref: 'OrganizationEbsVolumesResult' })

export type OrganizationEbsVolumesResult = typeof OrganizationEbsVolumesResultSchema.infer

export const OrganizationScanEc2InstanceWithFindingsResultSchema = type({
  'EbsVolumes?': type(OrganizationEbsVolumesResultSchema).and(
    type('unknown').describe(
      'Describes the configuration for scanning EBS volumes for an organization.',
    ),
  ),
})
  .describe(
    'An object that contains information on the status of scanning EC2 instances with findings for an organization.',
  )
  .configure({ ref: 'OrganizationScanEc2InstanceWithFindingsResult' })

export type OrganizationScanEc2InstanceWithFindingsResult =
  typeof OrganizationScanEc2InstanceWithFindingsResultSchema.infer

export const OrganizationMalwareProtectionConfigurationResultSchema = type({
  'ScanEc2InstanceWithFindings?': type(OrganizationScanEc2InstanceWithFindingsResultSchema).and(
    type('unknown').describe(
      'Describes the configuration for scanning EC2 instances with findings for an organization.',
    ),
  ),
})
  .describe(
    'An object that contains information on the status of all Malware Protection data source for an organization.',
  )
  .configure({ ref: 'OrganizationMalwareProtectionConfigurationResult' })

export type OrganizationMalwareProtectionConfigurationResult =
  typeof OrganizationMalwareProtectionConfigurationResultSchema.infer

export const OrganizationDataSourceConfigurationsResultSchema = type({
  S3Logs: type(OrganizationS3LogsConfigurationResultSchema).and(
    type('unknown').describe('Describes whether S3 data event logs are enabled as a data source.'),
  ),
  'Kubernetes?': type(OrganizationKubernetesConfigurationResultSchema).and(
    type('unknown').describe('Describes the configuration of Kubernetes data sources.'),
  ),
  'MalwareProtection?': type(OrganizationMalwareProtectionConfigurationResultSchema).and(
    type('unknown').describe(
      'Describes the configuration of Malware Protection data source for an organization.',
    ),
  ),
})
  .describe(
    'An object that contains information on which data sources are automatically enabled for new members within the organization.',
  )
  .configure({ ref: 'OrganizationDataSourceConfigurationsResult' })

export type OrganizationDataSourceConfigurationsResult =
  typeof OrganizationDataSourceConfigurationsResultSchema.infer

export const OrgFeatureSchema = type(
  "'S3_DATA_EVENTS' | 'EKS_AUDIT_LOGS' | 'EBS_MALWARE_PROTECTION' | 'RDS_LOGIN_EVENTS' | 'EKS_RUNTIME_MONITORING' | 'LAMBDA_NETWORK_LOGS'",
).configure({ ref: 'OrgFeature' })

export type OrgFeature = typeof OrgFeatureSchema.infer

export const OrgFeatureStatusSchema = type("'NEW' | 'NONE'").configure({ ref: 'OrgFeatureStatus' })

export type OrgFeatureStatus = typeof OrgFeatureStatusSchema.infer

export const OrgFeatureAdditionalConfigurationSchema = type("'EKS_ADDON_MANAGEMENT'").configure({
  ref: 'OrgFeatureAdditionalConfiguration',
})

export type OrgFeatureAdditionalConfiguration = typeof OrgFeatureAdditionalConfigurationSchema.infer

export const OrganizationAdditionalConfigurationResultSchema = type({
  'Name?': type(OrgFeatureAdditionalConfigurationSchema).and(
    type('unknown').describe(
      'The name of the additional configuration that is configured for the member accounts within the organization.',
    ),
  ),
  'AutoEnable?': type(OrgFeatureStatusSchema).and(
    type('unknown').describe(
      '<p>Describes how The status of the additional configuration that are configured for the member accounts within the organization.</p> <p>If you set <code>AutoEnable</code> to <code>NEW</code>, a feature will be configured for only the new accounts when they join the organization.</p> <p>If you set <code>AutoEnable</code> to <code>NONE</code>, no feature will be configured for the accounts when they join the organization.</p>',
    ),
  ),
})
  .describe('A list of additional configuration which will be configured for the organization.')
  .configure({ ref: 'OrganizationAdditionalConfigurationResult' })

export type OrganizationAdditionalConfigurationResult =
  typeof OrganizationAdditionalConfigurationResultSchema.infer

export const OrganizationAdditionalConfigurationResultsSchema = type(
  OrganizationAdditionalConfigurationResultSchema,
)
  .array()
  .configure({ ref: 'OrganizationAdditionalConfigurationResults' })

export type OrganizationAdditionalConfigurationResults =
  typeof OrganizationAdditionalConfigurationResultsSchema.infer

export const OrganizationFeatureConfigurationResultSchema = type({
  'Name?': type(OrgFeatureSchema).and(
    type('unknown').describe(
      'The name of the feature that is configured for the member accounts within the organization.',
    ),
  ),
  'AutoEnable?': type(OrgFeatureStatusSchema).and(
    type('unknown').describe(
      '<p>Describes how The status of the feature that are configured for the member accounts within the organization.</p> <p>If you set <code>AutoEnable</code> to <code>NEW</code>, a feature will be configured for only the new accounts when they join the organization.</p> <p>If you set <code>AutoEnable</code> to <code>NONE</code>, no feature will be configured for the accounts when they join the organization.</p>',
    ),
  ),
  'AdditionalConfiguration?': type(OrganizationAdditionalConfigurationResultsSchema).and(
    type('unknown').describe(
      'The additional configuration that is configured for the member accounts within the organization.',
    ),
  ),
})
  .describe('A list of features which will be configured for the organization.')
  .configure({ ref: 'OrganizationFeatureConfigurationResult' })

export type OrganizationFeatureConfigurationResult =
  typeof OrganizationFeatureConfigurationResultSchema.infer

export const OrganizationFeaturesConfigurationsResultsSchema = type(
  OrganizationFeatureConfigurationResultSchema,
)
  .array()
  .configure({ ref: 'OrganizationFeaturesConfigurationsResults' })

export type OrganizationFeaturesConfigurationsResults =
  typeof OrganizationFeaturesConfigurationsResultsSchema.infer

export const AutoEnableMembersSchema = type("'NEW' | 'ALL' | 'NONE'").configure({
  ref: 'AutoEnableMembers',
})

export type AutoEnableMembers = typeof AutoEnableMembersSchema.infer

export const DescribeOrganizationConfigurationResponseSchema = type({
  'AutoEnable?': type(BooleanSchema).and(
    type('unknown').describe(
      '<p>Indicates whether GuardDuty is automatically enabled for accounts added to the organization.</p> <p>Even though this is still supported, we recommend using <code>AutoEnableOrganizationMembers</code> to achieve the similar results.</p>This field is deprecated, use AutoEnableOrganizationMembers instead',
    ),
  ),
  MemberAccountLimitReached: type(BooleanSchema).and(
    type('unknown').describe(
      'Indicates whether the maximum number of allowed member accounts are already associated with the delegated administrator account for your organization.',
    ),
  ),
  'DataSources?': type(OrganizationDataSourceConfigurationsResultSchema).and(
    type('unknown').describe(
      'Describes which data sources are enabled automatically for member accounts.This parameter is deprecated, use Features instead',
    ),
  ),
  'Features?': type(OrganizationFeaturesConfigurationsResultsSchema).and(
    type('unknown').describe('A list of features that are configured for this organization.'),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      'The pagination parameter to be used on the next list operation to retrieve more items.',
    ),
  ),
  'AutoEnableOrganizationMembers?': type(AutoEnableMembersSchema).and(
    type('unknown').describe(
      '<p>Indicates the auto-enablement configuration of GuardDuty for the member accounts in the organization.</p> <ul> <li> <p> <code>NEW</code>: Indicates that when a new account joins the organization, they will have GuardDuty enabled automatically. </p> </li> <li> <p> <code>ALL</code>: Indicates that all accounts in the Amazon Web Services Organization have GuardDuty enabled automatically. This includes <code>NEW</code> accounts that join the organization and accounts that may have been suspended or removed from the organization in GuardDuty.</p> </li> <li> <p> <code>NONE</code>: Indicates that GuardDuty will not be automatically enabled for any accounts in the organization. GuardDuty must be managed for each account individually by the administrator.</p> </li> </ul>',
    ),
  ),
}).configure({ ref: 'DescribeOrganizationConfigurationResponse' })

export type DescribeOrganizationConfigurationResponse =
  typeof DescribeOrganizationConfigurationResponseSchema.infer

export const DestinationTypeSchema = type("'S3'").configure({ ref: 'DestinationType' })

export type DestinationType = typeof DestinationTypeSchema.infer

export const PublishingStatusSchema = type(
  "'PENDING_VERIFICATION' | 'PUBLISHING' | 'UNABLE_TO_PUBLISH_FIX_DESTINATION_PROPERTY' | 'STOPPED'",
).configure({ ref: 'PublishingStatus' })

export type PublishingStatus = typeof PublishingStatusSchema.infer

export const DestinationPropertiesSchema = type({
  'DestinationArn?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The ARN of the resource to publish to.</p> <p>To specify an S3 bucket folder use the following format: <code>arn:aws:s3:::DOC-EXAMPLE-BUCKET/myFolder/</code> </p>',
    ),
  ),
  'KmsKeyArn?': type(StringSchema).and(
    type('unknown').describe('The ARN of the KMS key to use for encryption.'),
  ),
})
  .describe(
    'Contains the Amazon Resource Name (ARN) of the resource to publish to, such as an S3 bucket, and the ARN of the KMS key to use to encrypt published findings.',
  )
  .configure({ ref: 'DestinationProperties' })

export type DestinationProperties = typeof DestinationPropertiesSchema.infer

export const DescribePublishingDestinationResponseSchema = type({
  DestinationId: type(StringSchema).and(
    type('unknown').describe('The ID of the publishing destination.'),
  ),
  DestinationType: type(DestinationTypeSchema).and(
    type('unknown').describe(
      'The type of publishing destination. Currently, only Amazon S3 buckets are supported.',
    ),
  ),
  Status: type(PublishingStatusSchema).and(
    type('unknown').describe('The status of the publishing destination.'),
  ),
  PublishingFailureStartTimestamp: type(LongSchema).and(
    type('unknown').describe(
      'The time, in epoch millisecond format, at which GuardDuty was first unable to publish findings to the destination.',
    ),
  ),
  DestinationProperties: type(DestinationPropertiesSchema).and(
    type('unknown').describe(
      'A <code>DestinationProperties</code> object that includes the <code>DestinationArn</code> and <code>KmsKeyArn</code> of the publishing destination.',
    ),
  ),
}).configure({ ref: 'DescribePublishingDestinationResponse' })

export type DescribePublishingDestinationResponse =
  typeof DescribePublishingDestinationResponseSchema.infer

export const DisableOrganizationAdminAccountResponseSchema = type({}).configure({
  ref: 'DisableOrganizationAdminAccountResponse',
})

export type DisableOrganizationAdminAccountResponse =
  typeof DisableOrganizationAdminAccountResponseSchema.infer

export const DisassociateFromAdministratorAccountResponseSchema = type({}).configure({
  ref: 'DisassociateFromAdministratorAccountResponse',
})

export type DisassociateFromAdministratorAccountResponse =
  typeof DisassociateFromAdministratorAccountResponseSchema.infer

export const DisassociateFromMasterAccountResponseSchema = type({})
  .describe('This output is deprecated, use DisassociateFromAdministratorAccountResponse instead')
  .configure({ ref: 'DisassociateFromMasterAccountResponse' })

export type DisassociateFromMasterAccountResponse =
  typeof DisassociateFromMasterAccountResponseSchema.infer

export const DisassociateMembersResponseSchema = type({
  UnprocessedAccounts: type(UnprocessedAccountsSchema).and(
    type('unknown').describe(
      'A list of objects that contain the unprocessed account and a result string that explains why it was unprocessed.',
    ),
  ),
}).configure({ ref: 'DisassociateMembersResponse' })

export type DisassociateMembersResponse = typeof DisassociateMembersResponseSchema.infer

export const EnableOrganizationAdminAccountResponseSchema = type({}).configure({
  ref: 'EnableOrganizationAdminAccountResponse',
})

export type EnableOrganizationAdminAccountResponse =
  typeof EnableOrganizationAdminAccountResponseSchema.infer

export const AdministratorSchema = type({
  'AccountId?': type(AccountIdSchema).and(
    type('unknown').describe('The ID of the account used as the administrator account.'),
  ),
  'InvitationId?': type(StringSchema).and(
    type('unknown').describe(
      'The value that is used to validate the administrator account to the member account.',
    ),
  ),
  'RelationshipStatus?': type(StringSchema).and(
    type('unknown').describe(
      'The status of the relationship between the administrator and member accounts.',
    ),
  ),
  'InvitedAt?': type(StringSchema).and(
    type('unknown').describe('The timestamp when the invitation was sent.'),
  ),
})
  .describe('Contains information about the administrator account and invitation.')
  .configure({ ref: 'Administrator' })

export type Administrator = typeof AdministratorSchema.infer

export const GetAdministratorAccountResponseSchema = type({
  Administrator: type(AdministratorSchema).and(
    type('unknown').describe('The administrator account details.'),
  ),
}).configure({ ref: 'GetAdministratorAccountResponse' })

export type GetAdministratorAccountResponse = typeof GetAdministratorAccountResponseSchema.infer

export const CountByResourceTypeSchema = type({ '[string]': LongSchema }).configure({
  ref: 'CountByResourceType',
})

export type CountByResourceType = typeof CountByResourceTypeSchema.infer

export const CountByCoverageStatusSchema = type({ '[string]': LongSchema }).configure({
  ref: 'CountByCoverageStatus',
})

export type CountByCoverageStatus = typeof CountByCoverageStatusSchema.infer

export const CoverageStatisticsSchema = type({
  'CountByResourceType?': type(CountByResourceTypeSchema).and(
    type('unknown').describe(
      'Represents coverage statistics for EKS clusters aggregated by resource type.',
    ),
  ),
  'CountByCoverageStatus?': type(CountByCoverageStatusSchema).and(
    type('unknown').describe(
      'Represents coverage statistics for EKS clusters aggregated by coverage status.',
    ),
  ),
})
  .describe('Information about the coverage statistics for a resource.')
  .configure({ ref: 'CoverageStatistics' })

export type CoverageStatistics = typeof CoverageStatisticsSchema.infer

export const GetCoverageStatisticsResponseSchema = type({
  'CoverageStatistics?': type(CoverageStatisticsSchema).and(
    type('unknown').describe(
      'Represents the count aggregated by the <code>statusCode</code> and <code>resourceType</code>.',
    ),
  ),
}).configure({ ref: 'GetCoverageStatisticsResponse' })

export type GetCoverageStatisticsResponse = typeof GetCoverageStatisticsResponseSchema.infer

export const CoverageFilterCriterionKeySchema = type(
  "'ACCOUNT_ID' | 'CLUSTER_NAME' | 'RESOURCE_TYPE' | 'COVERAGE_STATUS' | 'ADDON_VERSION'",
).configure({ ref: 'CoverageFilterCriterionKey' })

export type CoverageFilterCriterionKey = typeof CoverageFilterCriterionKeySchema.infer

export const CoverageFilterConditionSchema = type({
  'Equals?': type(EqualsSchema).and(
    type('unknown').describe(
      'Represents an equal condition that is applied to a single field while retrieving the coverage details.',
    ),
  ),
  'NotEquals?': type(NotEqualsSchema).and(
    type('unknown').describe(
      'Represents a not equal condition that is applied to a single field while retrieving the coverage details.',
    ),
  ),
})
  .describe(
    'Represents a condition that when matched will be added to the response of the operation.',
  )
  .configure({ ref: 'CoverageFilterCondition' })

export type CoverageFilterCondition = typeof CoverageFilterConditionSchema.infer

export const CoverageFilterCriterionSchema = type({
  'CriterionKey?': type(CoverageFilterCriterionKeySchema).and(
    type('unknown').describe('An enum value representing possible filter fields.'),
  ),
  'FilterCondition?': type(CoverageFilterConditionSchema).and(
    type('unknown').describe('Contains information about the condition.'),
  ),
})
  .describe(
    'Represents a condition that when matched will be added to the response of the operation.',
  )
  .configure({ ref: 'CoverageFilterCriterion' })

export type CoverageFilterCriterion = typeof CoverageFilterCriterionSchema.infer

export const CoverageFilterCriterionListSchema = type(type(CoverageFilterCriterionSchema).array())
  .and(type('0 <= unknown[] <= 50'))
  .configure({ ref: 'CoverageFilterCriterionList' })

export type CoverageFilterCriterionList = typeof CoverageFilterCriterionListSchema.infer

export const CoverageStatisticsTypeSchema = type(
  "'COUNT_BY_RESOURCE_TYPE' | 'COUNT_BY_COVERAGE_STATUS'",
).configure({ ref: 'CoverageStatisticsType' })

export type CoverageStatisticsType = typeof CoverageStatisticsTypeSchema.infer

export const FindingPublishingFrequencySchema = type(
  "'FIFTEEN_MINUTES' | 'ONE_HOUR' | 'SIX_HOURS'",
).configure({ ref: 'FindingPublishingFrequency' })

export type FindingPublishingFrequency = typeof FindingPublishingFrequencySchema.infer

export const DetectorStatusSchema = type("'ENABLED' | 'DISABLED'").configure({
  ref: 'DetectorStatus',
})

export type DetectorStatus = typeof DetectorStatusSchema.infer

export const CloudTrailConfigurationResultSchema = type({
  Status: type(DataSourceStatusSchema).and(
    type('unknown').describe(
      'Describes whether CloudTrail is enabled as a data source for the detector.',
    ),
  ),
})
  .describe('Contains information on the status of CloudTrail as a data source for the detector.')
  .configure({ ref: 'CloudTrailConfigurationResult' })

export type CloudTrailConfigurationResult = typeof CloudTrailConfigurationResultSchema.infer

export const DNSLogsConfigurationResultSchema = type({
  Status: type(DataSourceStatusSchema).and(
    type('unknown').describe('Denotes whether DNS logs is enabled as a data source.'),
  ),
})
  .describe('Contains information on the status of DNS logs as a data source.')
  .configure({ ref: 'DNSLogsConfigurationResult' })

export type DNSLogsConfigurationResult = typeof DNSLogsConfigurationResultSchema.infer

export const FlowLogsConfigurationResultSchema = type({
  Status: type(DataSourceStatusSchema).and(
    type('unknown').describe('Denotes whether VPC flow logs is enabled as a data source.'),
  ),
})
  .describe('Contains information on the status of VPC flow logs as a data source.')
  .configure({ ref: 'FlowLogsConfigurationResult' })

export type FlowLogsConfigurationResult = typeof FlowLogsConfigurationResultSchema.infer

export const S3LogsConfigurationResultSchema = type({
  Status: type(DataSourceStatusSchema).and(
    type('unknown').describe(
      'A value that describes whether S3 data event logs are automatically enabled for new members of the organization.',
    ),
  ),
})
  .describe('Describes whether S3 data event logs will be enabled as a data source.')
  .configure({ ref: 'S3LogsConfigurationResult' })

export type S3LogsConfigurationResult = typeof S3LogsConfigurationResultSchema.infer

export const KubernetesAuditLogsConfigurationResultSchema = type({
  Status: type(DataSourceStatusSchema).and(
    type('unknown').describe(
      'A value that describes whether Kubernetes audit logs are enabled as a data source.',
    ),
  ),
})
  .describe('Describes whether Kubernetes audit logs are enabled as a data source.')
  .configure({ ref: 'KubernetesAuditLogsConfigurationResult' })

export type KubernetesAuditLogsConfigurationResult =
  typeof KubernetesAuditLogsConfigurationResultSchema.infer

export const KubernetesConfigurationResultSchema = type({
  AuditLogs: type(KubernetesAuditLogsConfigurationResultSchema).and(
    type('unknown').describe(
      'Describes whether Kubernetes audit logs are enabled as a data source.',
    ),
  ),
})
  .describe('Describes whether any Kubernetes logs will be enabled as a data source.')
  .configure({ ref: 'KubernetesConfigurationResult' })

export type KubernetesConfigurationResult = typeof KubernetesConfigurationResultSchema.infer

export const DataSourceConfigurationsResultSchema = type({
  CloudTrail: type(CloudTrailConfigurationResultSchema).and(
    type('unknown').describe(
      'An object that contains information on the status of CloudTrail as a data source.',
    ),
  ),
  DNSLogs: type(DNSLogsConfigurationResultSchema).and(
    type('unknown').describe(
      'An object that contains information on the status of DNS logs as a data source.',
    ),
  ),
  FlowLogs: type(FlowLogsConfigurationResultSchema).and(
    type('unknown').describe(
      'An object that contains information on the status of VPC flow logs as a data source.',
    ),
  ),
  S3Logs: type(S3LogsConfigurationResultSchema).and(
    type('unknown').describe(
      'An object that contains information on the status of S3 Data event logs as a data source.',
    ),
  ),
  'Kubernetes?': type(KubernetesConfigurationResultSchema).and(
    type('unknown').describe(
      'An object that contains information on the status of all Kubernetes data sources.',
    ),
  ),
  'MalwareProtection?': type(MalwareProtectionConfigurationResultSchema).and(
    type('unknown').describe('Describes the configuration of Malware Protection data sources.'),
  ),
})
  .describe('Contains information on the status of data sources for the detector.')
  .configure({ ref: 'DataSourceConfigurationsResult' })

export type DataSourceConfigurationsResult = typeof DataSourceConfigurationsResultSchema.infer

export const TagMapSchema = type({ '[string]': TagValueSchema }).configure({ ref: 'TagMap' })

export type TagMap = typeof TagMapSchema.infer

export const DetectorFeatureResultSchema = type(
  "'FLOW_LOGS' | 'CLOUD_TRAIL' | 'DNS_LOGS' | 'S3_DATA_EVENTS' | 'EKS_AUDIT_LOGS' | 'EBS_MALWARE_PROTECTION' | 'RDS_LOGIN_EVENTS' | 'EKS_RUNTIME_MONITORING' | 'LAMBDA_NETWORK_LOGS'",
).configure({ ref: 'DetectorFeatureResult' })

export type DetectorFeatureResult = typeof DetectorFeatureResultSchema.infer

export const DetectorAdditionalConfigurationResultSchema = type({
  'Name?': type(FeatureAdditionalConfigurationSchema).and(
    type('unknown').describe('Name of the additional configuration.'),
  ),
  'Status?': type(FeatureStatusSchema).and(
    type('unknown').describe('Status of the additional configuration.'),
  ),
  'UpdatedAt?': type(TimestampSchema).and(
    type('unknown').describe(
      'The timestamp at which the additional configuration was last updated. This is in UTC format.',
    ),
  ),
})
  .describe('Information about the additional configuration.')
  .configure({ ref: 'DetectorAdditionalConfigurationResult' })

export type DetectorAdditionalConfigurationResult =
  typeof DetectorAdditionalConfigurationResultSchema.infer

export const DetectorAdditionalConfigurationResultsSchema = type(
  DetectorAdditionalConfigurationResultSchema,
)
  .array()
  .configure({ ref: 'DetectorAdditionalConfigurationResults' })

export type DetectorAdditionalConfigurationResults =
  typeof DetectorAdditionalConfigurationResultsSchema.infer

export const DetectorFeatureConfigurationResultSchema = type({
  'Name?': type(DetectorFeatureResultSchema).and(
    type('unknown').describe(
      'Indicates the name of the feature that can be enabled for the detector.',
    ),
  ),
  'Status?': type(FeatureStatusSchema).and(
    type('unknown').describe(
      'Indicates the status of the feature that is enabled for the detector.',
    ),
  ),
  'UpdatedAt?': type(TimestampSchema).and(
    type('unknown').describe('The timestamp at which the feature object was updated.'),
  ),
  'AdditionalConfiguration?': type(DetectorAdditionalConfigurationResultsSchema).and(
    type('unknown').describe('Additional configuration for a resource.'),
  ),
})
  .describe('Contains information about a GuardDuty feature.')
  .configure({ ref: 'DetectorFeatureConfigurationResult' })

export type DetectorFeatureConfigurationResult =
  typeof DetectorFeatureConfigurationResultSchema.infer

export const DetectorFeatureConfigurationsResultsSchema = type(
  DetectorFeatureConfigurationResultSchema,
)
  .array()
  .configure({ ref: 'DetectorFeatureConfigurationsResults' })

export type DetectorFeatureConfigurationsResults =
  typeof DetectorFeatureConfigurationsResultsSchema.infer

export const GetDetectorResponseSchema = type({
  'CreatedAt?': type(StringSchema).and(
    type('unknown').describe('The timestamp of when the detector was created.'),
  ),
  'FindingPublishingFrequency?': type(FindingPublishingFrequencySchema).and(
    type('unknown').describe('The publishing frequency of the finding.'),
  ),
  ServiceRole: type(StringSchema).and(type('unknown').describe('The GuardDuty service role.')),
  Status: type(DetectorStatusSchema).and(type('unknown').describe('The detector status.')),
  'UpdatedAt?': type(StringSchema).and(
    type('unknown').describe('The last-updated timestamp for the detector.'),
  ),
  'DataSources?': type(DataSourceConfigurationsResultSchema).and(
    type('unknown').describe(
      'Describes which data sources are enabled for the detector.This parameter is deprecated, use Features instead',
    ),
  ),
  'Tags?': type(TagMapSchema).and(type('unknown').describe('The tags of the detector resource.')),
  'Features?': type(DetectorFeatureConfigurationsResultsSchema).and(
    type('unknown').describe('Describes the features that have been enabled for the detector.'),
  ),
}).configure({ ref: 'GetDetectorResponse' })

export type GetDetectorResponse = typeof GetDetectorResponseSchema.infer

export const FilterDescriptionSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'))
  .configure({ ref: 'FilterDescription' })

export type FilterDescription = typeof FilterDescriptionSchema.infer

export const FilterActionSchema = type("'NOOP' | 'ARCHIVE'").configure({ ref: 'FilterAction' })

export type FilterAction = typeof FilterActionSchema.infer

export const FilterRankSchema = type('number.integer >= 1 & number.integer <= 100').configure({
  ref: 'FilterRank',
})

export type FilterRank = typeof FilterRankSchema.infer

export const FindingCriteriaSchema = type({
  'Criterion?': type(CriterionSchema).and(
    type('unknown').describe(
      'Represents a map of finding properties that match specified conditions and values when querying findings.',
    ),
  ),
})
  .describe('Contains information about the criteria used for querying findings.')
  .configure({ ref: 'FindingCriteria' })

export type FindingCriteria = typeof FindingCriteriaSchema.infer

export const GetFilterResponseSchema = type({
  Name: type(FilterNameSchema).and(type('unknown').describe('The name of the filter.')),
  'Description?': type(FilterDescriptionSchema).and(
    type('unknown').describe('The description of the filter.'),
  ),
  Action: type(FilterActionSchema).and(
    type('unknown').describe(
      'Specifies the action that is to be applied to the findings that match the filter.',
    ),
  ),
  'Rank?': type(FilterRankSchema).and(
    type('unknown').describe(
      'Specifies the position of the filter in the list of current filters. Also specifies the order in which this filter is applied to the findings.',
    ),
  ),
  FindingCriteria: type(FindingCriteriaSchema).and(
    type('unknown').describe(
      'Represents the criteria to be used in the filter for querying findings.',
    ),
  ),
  'Tags?': type(TagMapSchema).and(type('unknown').describe('The tags of the filter resource.')),
}).configure({ ref: 'GetFilterResponse' })

export type GetFilterResponse = typeof GetFilterResponseSchema.infer

export const DoubleSchema = type('number').configure({ ref: 'Double' })

export type Double = typeof DoubleSchema.infer

export const AccessKeyDetailsSchema = type({
  'AccessKeyId?': type(StringSchema).and(
    type('unknown').describe('The access key ID of the user.'),
  ),
  'PrincipalId?': type(StringSchema).and(type('unknown').describe('The principal ID of the user.')),
  'UserName?': type(StringSchema).and(type('unknown').describe('The name of the user.')),
  'UserType?': type(StringSchema).and(type('unknown').describe('The type of the user.')),
})
  .describe('Contains information about the access keys.')
  .configure({ ref: 'AccessKeyDetails' })

export type AccessKeyDetails = typeof AccessKeyDetailsSchema.infer

export const OwnerSchema = type({
  'Id?': type(StringSchema).and(
    type('unknown').describe(
      'The canonical user ID of the bucket owner. For information about locating your canonical user ID see <a href="https://docs.aws.amazon.com/general/latest/gr/acct-identifiers.html#FindingCanonicalId">Finding Your Account Canonical User ID.</a> ',
    ),
  ),
})
  .describe('Contains information on the owner of the bucket.')
  .configure({ ref: 'Owner' })

export type Owner = typeof OwnerSchema.infer

export const TagSchema = type({
  'Key?': type(StringSchema).and(type('unknown').describe('The EC2 instance tag key.')),
  'Value?': type(StringSchema).and(type('unknown').describe('The EC2 instance tag value.')),
})
  .describe('Contains information about a tag associated with the EC2 instance.')
  .configure({ ref: 'Tag' })

export type Tag = typeof TagSchema.infer

export const TagsSchema = type(TagSchema).array().configure({ ref: 'Tags' })

export type Tags = typeof TagsSchema.infer

export const DefaultServerSideEncryptionSchema = type({
  'EncryptionType?': type(StringSchema).and(
    type('unknown').describe('The type of encryption used for objects within the S3 bucket.'),
  ),
  'KmsMasterKeyArn?': type(StringSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the KMS encryption key. Only available if the bucket <code>EncryptionType</code> is <code>aws:kms</code>.',
    ),
  ),
})
  .describe(
    'Contains information on the server side encryption method used in the S3 bucket. See <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/serv-side-encryption.html">S3 Server-Side Encryption</a> for more information.',
  )
  .configure({ ref: 'DefaultServerSideEncryption' })

export type DefaultServerSideEncryption = typeof DefaultServerSideEncryptionSchema.infer

export const AccessControlListSchema = type({
  'AllowsPublicReadAccess?': type(BooleanSchema).and(
    type('unknown').describe(
      'A value that indicates whether public read access for the bucket is enabled through an Access Control List (ACL).',
    ),
  ),
  'AllowsPublicWriteAccess?': type(BooleanSchema).and(
    type('unknown').describe(
      'A value that indicates whether public write access for the bucket is enabled through an Access Control List (ACL).',
    ),
  ),
})
  .describe('Contains information on the current access control policies for the bucket.')
  .configure({ ref: 'AccessControlList' })

export type AccessControlList = typeof AccessControlListSchema.infer

export const BucketPolicySchema = type({
  'AllowsPublicReadAccess?': type(BooleanSchema).and(
    type('unknown').describe(
      'A value that indicates whether public read access for the bucket is enabled through a bucket policy.',
    ),
  ),
  'AllowsPublicWriteAccess?': type(BooleanSchema).and(
    type('unknown').describe(
      'A value that indicates whether public write access for the bucket is enabled through a bucket policy.',
    ),
  ),
})
  .describe('Contains information on the current bucket policies for the S3 bucket.')
  .configure({ ref: 'BucketPolicy' })

export type BucketPolicy = typeof BucketPolicySchema.infer

export const BlockPublicAccessSchema = type({
  'IgnorePublicAcls?': type(BooleanSchema).and(
    type('unknown').describe(
      'Indicates if S3 Block Public Access is set to <code>IgnorePublicAcls</code>.',
    ),
  ),
  'RestrictPublicBuckets?': type(BooleanSchema).and(
    type('unknown').describe(
      'Indicates if S3 Block Public Access is set to <code>RestrictPublicBuckets</code>.',
    ),
  ),
  'BlockPublicAcls?': type(BooleanSchema).and(
    type('unknown').describe(
      'Indicates if S3 Block Public Access is set to <code>BlockPublicAcls</code>.',
    ),
  ),
  'BlockPublicPolicy?': type(BooleanSchema).and(
    type('unknown').describe(
      'Indicates if S3 Block Public Access is set to <code>BlockPublicPolicy</code>.',
    ),
  ),
})
  .describe(
    'Contains information on how the bucker owner\'s S3 Block Public Access settings are being applied to the S3 bucket. See <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/access-control-block-public-access.html">S3 Block Public Access</a> for more information. ',
  )
  .configure({ ref: 'BlockPublicAccess' })

export type BlockPublicAccess = typeof BlockPublicAccessSchema.infer

export const BucketLevelPermissionsSchema = type({
  'AccessControlList?': type(AccessControlListSchema).and(
    type('unknown').describe(
      'Contains information on how Access Control Policies are applied to the bucket.',
    ),
  ),
  'BucketPolicy?': type(BucketPolicySchema).and(
    type('unknown').describe('Contains information on the bucket policies for the S3 bucket.'),
  ),
  'BlockPublicAccess?': type(BlockPublicAccessSchema).and(
    type('unknown').describe(
      'Contains information on which account level S3 Block Public Access settings are applied to the S3 bucket.',
    ),
  ),
})
  .describe('Contains information about the bucket level permissions for the S3 bucket.')
  .configure({ ref: 'BucketLevelPermissions' })

export type BucketLevelPermissions = typeof BucketLevelPermissionsSchema.infer

export const AccountLevelPermissionsSchema = type({
  'BlockPublicAccess?': type(BlockPublicAccessSchema).and(
    type('unknown').describe(
      "Describes the S3 Block Public Access settings of the bucket's parent account.",
    ),
  ),
})
  .describe('Contains information about the account level permissions on the S3 bucket.')
  .configure({ ref: 'AccountLevelPermissions' })

export type AccountLevelPermissions = typeof AccountLevelPermissionsSchema.infer

export const PermissionConfigurationSchema = type({
  'BucketLevelPermissions?': type(BucketLevelPermissionsSchema).and(
    type('unknown').describe(
      'Contains information about the bucket level permissions for the S3 bucket.',
    ),
  ),
  'AccountLevelPermissions?': type(AccountLevelPermissionsSchema).and(
    type('unknown').describe(
      'Contains information about the account level permissions on the S3 bucket.',
    ),
  ),
})
  .describe('Contains information about how permissions are configured for the S3 bucket.')
  .configure({ ref: 'PermissionConfiguration' })

export type PermissionConfiguration = typeof PermissionConfigurationSchema.infer

export const PublicAccessSchema = type({
  'PermissionConfiguration?': type(PermissionConfigurationSchema).and(
    type('unknown').describe(
      'Contains information about how permissions are configured for the S3 bucket.',
    ),
  ),
  'EffectivePermission?': type(StringSchema).and(
    type('unknown').describe(
      'Describes the effective permission on this bucket after factoring all attached policies.',
    ),
  ),
})
  .describe('Describes the public access policies that apply to the S3 bucket.')
  .configure({ ref: 'PublicAccess' })

export type PublicAccess = typeof PublicAccessSchema.infer

export const S3BucketDetailSchema = type({
  'Arn?': type(StringSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the S3 bucket.'),
  ),
  'Name?': type(StringSchema).and(type('unknown').describe('The name of the S3 bucket.')),
  'Type?': type(StringSchema).and(
    type('unknown').describe('Describes whether the bucket is a source or destination bucket.'),
  ),
  'CreatedAt?': type(TimestampSchema).and(
    type('unknown').describe('The date and time the bucket was created at.'),
  ),
  'Owner?': type(OwnerSchema).and(type('unknown').describe('The owner of the S3 bucket.')),
  'Tags?': type(TagsSchema).and(type('unknown').describe('All tags attached to the S3 bucket')),
  'DefaultServerSideEncryption?': type(DefaultServerSideEncryptionSchema).and(
    type('unknown').describe('Describes the server side encryption method used in the S3 bucket.'),
  ),
  'PublicAccess?': type(PublicAccessSchema).and(
    type('unknown').describe('Describes the public access policies that apply to the S3 bucket.'),
  ),
})
  .describe('Contains information on the S3 bucket.')
  .configure({ ref: 'S3BucketDetail' })

export type S3BucketDetail = typeof S3BucketDetailSchema.infer

export const S3BucketDetailsSchema = type(S3BucketDetailSchema)
  .array()
  .configure({ ref: 'S3BucketDetails' })

export type S3BucketDetails = typeof S3BucketDetailsSchema.infer

export const IamInstanceProfileSchema = type({
  'Arn?': type(StringSchema).and(type('unknown').describe('The profile ARN of the EC2 instance.')),
  'Id?': type(StringSchema).and(type('unknown').describe('The profile ID of the EC2 instance.')),
})
  .describe('Contains information about the EC2 instance profile.')
  .configure({ ref: 'IamInstanceProfile' })

export type IamInstanceProfile = typeof IamInstanceProfileSchema.infer

export const Ipv6AddressesSchema = type(StringSchema).array().configure({ ref: 'Ipv6Addresses' })

export type Ipv6Addresses = typeof Ipv6AddressesSchema.infer

export const PrivateIpAddressDetailsSchema = type({
  'PrivateDnsName?': type(StringSchema).and(
    type('unknown').describe('The private DNS name of the EC2 instance.'),
  ),
  'PrivateIpAddress?': type(StringSchema).and(
    type('unknown').describe('The private IP address of the EC2 instance.'),
  ),
})
  .describe('Contains other private IP address information of the EC2 instance.')
  .configure({ ref: 'PrivateIpAddressDetails' })

export type PrivateIpAddressDetails = typeof PrivateIpAddressDetailsSchema.infer

export const PrivateIpAddressesSchema = type(PrivateIpAddressDetailsSchema)
  .array()
  .configure({ ref: 'PrivateIpAddresses' })

export type PrivateIpAddresses = typeof PrivateIpAddressesSchema.infer

export const SecurityGroupSchema = type({
  'GroupId?': type(StringSchema).and(
    type('unknown').describe('The security group ID of the EC2 instance.'),
  ),
  'GroupName?': type(StringSchema).and(
    type('unknown').describe('The security group name of the EC2 instance.'),
  ),
})
  .describe('Contains information about the security groups associated with the EC2 instance.')
  .configure({ ref: 'SecurityGroup' })

export type SecurityGroup = typeof SecurityGroupSchema.infer

export const SecurityGroupsSchema = type(SecurityGroupSchema)
  .array()
  .configure({ ref: 'SecurityGroups' })

export type SecurityGroups = typeof SecurityGroupsSchema.infer

export const NetworkInterfaceSchema = type({
  'Ipv6Addresses?': type(Ipv6AddressesSchema).and(
    type('unknown').describe('A list of IPv6 addresses for the EC2 instance.'),
  ),
  'NetworkInterfaceId?': type(StringSchema).and(
    type('unknown').describe('The ID of the network interface.'),
  ),
  'PrivateDnsName?': type(StringSchema).and(
    type('unknown').describe('The private DNS name of the EC2 instance.'),
  ),
  'PrivateIpAddress?': type(StringSchema).and(
    type('unknown').describe('The private IP address of the EC2 instance.'),
  ),
  'PrivateIpAddresses?': type(PrivateIpAddressesSchema).and(
    type('unknown').describe('Other private IP address information of the EC2 instance.'),
  ),
  'PublicDnsName?': type(StringSchema).and(
    type('unknown').describe('The public DNS name of the EC2 instance.'),
  ),
  'PublicIp?': type(StringSchema).and(
    type('unknown').describe('The public IP address of the EC2 instance.'),
  ),
  'SecurityGroups?': type(SecurityGroupsSchema).and(
    type('unknown').describe('The security groups associated with the EC2 instance.'),
  ),
  'SubnetId?': type(StringSchema).and(
    type('unknown').describe('The subnet ID of the EC2 instance.'),
  ),
  'VpcId?': type(StringSchema).and(type('unknown').describe('The VPC ID of the EC2 instance.')),
})
  .describe('Contains information about the elastic network interface of the EC2 instance.')
  .configure({ ref: 'NetworkInterface' })

export type NetworkInterface = typeof NetworkInterfaceSchema.infer

export const NetworkInterfacesSchema = type(NetworkInterfaceSchema)
  .array()
  .configure({ ref: 'NetworkInterfaces' })

export type NetworkInterfaces = typeof NetworkInterfacesSchema.infer

export const ProductCodeSchema = type({
  'Code?': type(StringSchema).and(type('unknown').describe('The product code information.')),
  'ProductType?': type(StringSchema).and(type('unknown').describe('The product code type.')),
})
  .describe('Contains information about the product code for the EC2 instance.')
  .configure({ ref: 'ProductCode' })

export type ProductCode = typeof ProductCodeSchema.infer

export const ProductCodesSchema = type(ProductCodeSchema).array().configure({ ref: 'ProductCodes' })

export type ProductCodes = typeof ProductCodesSchema.infer

export const InstanceDetailsSchema = type({
  'AvailabilityZone?': type(StringSchema).and(
    type('unknown').describe('The Availability Zone of the EC2 instance.'),
  ),
  'IamInstanceProfile?': type(IamInstanceProfileSchema).and(
    type('unknown').describe('The profile information of the EC2 instance.'),
  ),
  'ImageDescription?': type(StringSchema).and(
    type('unknown').describe('The image description of the EC2 instance.'),
  ),
  'ImageId?': type(StringSchema).and(type('unknown').describe('The image ID of the EC2 instance.')),
  'InstanceId?': type(StringSchema).and(type('unknown').describe('The ID of the EC2 instance.')),
  'InstanceState?': type(StringSchema).and(
    type('unknown').describe('The state of the EC2 instance.'),
  ),
  'InstanceType?': type(StringSchema).and(
    type('unknown').describe('The type of the EC2 instance.'),
  ),
  'OutpostArn?': type(StringSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the Amazon Web Services Outpost. Only applicable to Amazon Web Services Outposts instances.',
    ),
  ),
  'LaunchTime?': type(StringSchema).and(
    type('unknown').describe('The launch time of the EC2 instance.'),
  ),
  'NetworkInterfaces?': type(NetworkInterfacesSchema).and(
    type('unknown').describe('The elastic network interface information of the EC2 instance.'),
  ),
  'Platform?': type(StringSchema).and(
    type('unknown').describe('The platform of the EC2 instance.'),
  ),
  'ProductCodes?': type(ProductCodesSchema).and(
    type('unknown').describe('The product code of the EC2 instance.'),
  ),
  'Tags?': type(TagsSchema).and(type('unknown').describe('The tags of the EC2 instance.')),
})
  .describe('Contains information about the details of an instance.')
  .configure({ ref: 'InstanceDetails' })

export type InstanceDetails = typeof InstanceDetailsSchema.infer

export const EksClusterDetailsSchema = type({
  'Name?': type(StringSchema).and(type('unknown').describe('EKS cluster name.')),
  'Arn?': type(StringSchema).and(type('unknown').describe('EKS cluster ARN.')),
  'VpcId?': type(StringSchema).and(
    type('unknown').describe('The VPC ID to which the EKS cluster is attached.'),
  ),
  'Status?': type(StringSchema).and(type('unknown').describe('The EKS cluster status.')),
  'Tags?': type(TagsSchema).and(type('unknown').describe('The EKS cluster tags.')),
  'CreatedAt?': type(TimestampSchema).and(
    type('unknown').describe('The timestamp when the EKS cluster was created.'),
  ),
})
  .describe('Details about the EKS cluster involved in a Kubernetes finding.')
  .configure({ ref: 'EksClusterDetails' })

export type EksClusterDetails = typeof EksClusterDetailsSchema.infer

export const GroupsSchema = type(StringSchema).array().configure({ ref: 'Groups' })

export type Groups = typeof GroupsSchema.infer

export const KubernetesUserDetailsSchema = type({
  'Username?': type(StringSchema).and(
    type('unknown').describe('The username of the user who called the Kubernetes API.'),
  ),
  'Uid?': type(StringSchema).and(
    type('unknown').describe('The user ID of the user who called the Kubernetes API.'),
  ),
  'Groups?': type(GroupsSchema).and(
    type('unknown').describe('The groups that include the user who called the Kubernetes API.'),
  ),
})
  .describe('Details about the Kubernetes user involved in a Kubernetes finding.')
  .configure({ ref: 'KubernetesUserDetails' })

export type KubernetesUserDetails = typeof KubernetesUserDetailsSchema.infer

export const VolumeMountSchema = type({
  'Name?': type(StringSchema).and(type('unknown').describe('Volume mount name.')),
  'MountPath?': type(StringSchema).and(type('unknown').describe('Volume mount path.')),
})
  .describe('Container volume mount.')
  .configure({ ref: 'VolumeMount' })

export type VolumeMount = typeof VolumeMountSchema.infer

export const VolumeMountsSchema = type(VolumeMountSchema).array().configure({ ref: 'VolumeMounts' })

export type VolumeMounts = typeof VolumeMountsSchema.infer

export const SecurityContextSchema = type({
  'Privileged?': type(BooleanSchema).and(
    type('unknown').describe('Whether the container is privileged.'),
  ),
})
  .describe('Container security context.')
  .configure({ ref: 'SecurityContext' })

export type SecurityContext = typeof SecurityContextSchema.infer

export const ContainerSchema = type({
  'ContainerRuntime?': type(StringSchema).and(
    type('unknown').describe(
      'The container runtime (such as, Docker or containerd) used to run the container.',
    ),
  ),
  'Id?': type(StringSchema).and(type('unknown').describe('Container ID.')),
  'Name?': type(StringSchema).and(type('unknown').describe('Container name.')),
  'Image?': type(StringSchema).and(type('unknown').describe('Container image.')),
  'ImagePrefix?': type(StringSchema).and(
    type('unknown').describe(
      'Part of the image name before the last slash. For example, imagePrefix for public.ecr.aws/amazonlinux/amazonlinux:latest would be public.ecr.aws/amazonlinux. If the image name is relative and does not have a slash, this field is empty.',
    ),
  ),
  'VolumeMounts?': type(VolumeMountsSchema).and(
    type('unknown').describe('Container volume mounts.'),
  ),
  'SecurityContext?': type(SecurityContextSchema).and(
    type('unknown').describe('Container security context.'),
  ),
})
  .describe('Details of a container.')
  .configure({ ref: 'Container' })

export type Container = typeof ContainerSchema.infer

export const ContainersSchema = type(ContainerSchema).array().configure({ ref: 'Containers' })

export type Containers = typeof ContainersSchema.infer

export const HostPathSchema = type({
  'Path?': type(StringSchema).and(
    type('unknown').describe('Path of the file or directory on the host that the volume maps to.'),
  ),
})
  .describe(
    'Represents a pre-existing file or directory on the host machine that the volume maps to.',
  )
  .configure({ ref: 'HostPath' })

export type HostPath = typeof HostPathSchema.infer

export const VolumeSchema = type({
  'Name?': type(StringSchema).and(type('unknown').describe('Volume name.')),
  'HostPath?': type(HostPathSchema).and(
    type('unknown').describe(
      'Represents a pre-existing file or directory on the host machine that the volume maps to.',
    ),
  ),
})
  .describe('Volume used by the Kubernetes workload.')
  .configure({ ref: 'Volume' })

export type Volume = typeof VolumeSchema.infer

export const VolumesSchema = type(VolumeSchema).array().configure({ ref: 'Volumes' })

export type Volumes = typeof VolumesSchema.infer

export const KubernetesWorkloadDetailsSchema = type({
  'Name?': type(StringSchema).and(type('unknown').describe('Kubernetes workload name.')),
  'Type?': type(StringSchema).and(
    type('unknown').describe('Kubernetes workload type (e.g. Pod, Deployment, etc.).'),
  ),
  'Uid?': type(StringSchema).and(type('unknown').describe('Kubernetes workload ID.')),
  'Namespace?': type(StringSchema).and(
    type('unknown').describe('Kubernetes namespace that the workload is part of.'),
  ),
  'HostNetwork?': type(BooleanSchema).and(
    type('unknown').describe(
      'Whether the hostNetwork flag is enabled for the pods included in the workload.',
    ),
  ),
  'Containers?': type(ContainersSchema).and(
    type('unknown').describe('Containers running as part of the Kubernetes workload.'),
  ),
  'Volumes?': type(VolumesSchema).and(
    type('unknown').describe('Volumes used by the Kubernetes workload.'),
  ),
})
  .describe('Details about the Kubernetes workload involved in a Kubernetes finding.')
  .configure({ ref: 'KubernetesWorkloadDetails' })

export type KubernetesWorkloadDetails = typeof KubernetesWorkloadDetailsSchema.infer

export const KubernetesDetailsSchema = type({
  'KubernetesUserDetails?': type(KubernetesUserDetailsSchema).and(
    type('unknown').describe('Details about the Kubernetes user involved in a Kubernetes finding.'),
  ),
  'KubernetesWorkloadDetails?': type(KubernetesWorkloadDetailsSchema).and(
    type('unknown').describe(
      'Details about the Kubernetes workload involved in a Kubernetes finding.',
    ),
  ),
})
  .describe(
    'Details about Kubernetes resources such as a Kubernetes user or workload resource involved in a Kubernetes finding.',
  )
  .configure({ ref: 'KubernetesDetails' })

export type KubernetesDetails = typeof KubernetesDetailsSchema.infer

export const EbsVolumeDetailsSchema = type({
  'ScannedVolumeDetails?': type(VolumeDetailsSchema).and(
    type('unknown').describe('List of EBS volumes that were scanned.'),
  ),
  'SkippedVolumeDetails?': type(VolumeDetailsSchema).and(
    type('unknown').describe('List of EBS volumes that were skipped from the malware scan.'),
  ),
})
  .describe('Contains list of scanned and skipped EBS volumes with details.')
  .configure({ ref: 'EbsVolumeDetails' })

export type EbsVolumeDetails = typeof EbsVolumeDetailsSchema.infer

export const EcsTaskDetailsSchema = type({
  'Arn?': type(StringSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the task.'),
  ),
  'DefinitionArn?': type(StringSchema).and(
    type('unknown').describe('The ARN of the task definition that creates the task.'),
  ),
  'Version?': type(StringSchema).and(type('unknown').describe('The version counter for the task.')),
  'TaskCreatedAt?': type(TimestampSchema).and(
    type('unknown').describe('The Unix timestamp for the time when the task was created.'),
  ),
  'StartedAt?': type(TimestampSchema).and(
    type('unknown').describe('The Unix timestamp for the time when the task started.'),
  ),
  'StartedBy?': type(StringSchema).and(
    type('unknown').describe('Contains the tag specified when a task is started.'),
  ),
  'Tags?': type(TagsSchema).and(type('unknown').describe('The tags of the ECS Task.')),
  'Volumes?': type(VolumesSchema).and(
    type('unknown').describe('The list of data volume definitions for the task.'),
  ),
  'Containers?': type(ContainersSchema).and(
    type('unknown').describe("The containers that's associated with the task."),
  ),
  'Group?': type(StringSchema).and(
    type('unknown').describe("The name of the task group that's associated with the task."),
  ),
})
  .describe('Contains information about the task in an ECS cluster.')
  .configure({ ref: 'EcsTaskDetails' })

export type EcsTaskDetails = typeof EcsTaskDetailsSchema.infer

export const EcsClusterDetailsSchema = type({
  'Name?': type(StringSchema).and(type('unknown').describe('The name of the ECS Cluster.')),
  'Arn?': type(StringSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) that identifies the cluster.'),
  ),
  'Status?': type(StringSchema).and(type('unknown').describe('The status of the ECS cluster.')),
  'ActiveServicesCount?': type(IntegerSchema).and(
    type('unknown').describe(
      'The number of services that are running on the cluster in an ACTIVE state.',
    ),
  ),
  'RegisteredContainerInstancesCount?': type(IntegerSchema).and(
    type('unknown').describe('The number of container instances registered into the cluster.'),
  ),
  'RunningTasksCount?': type(IntegerSchema).and(
    type('unknown').describe('The number of tasks in the cluster that are in the RUNNING state.'),
  ),
  'Tags?': type(TagsSchema).and(type('unknown').describe('The tags of the ECS Cluster.')),
  'TaskDetails?': type(EcsTaskDetailsSchema).and(
    type('unknown').describe('Contains information about the details of the ECS Task.'),
  ),
})
  .describe('Contains information about the details of the ECS Cluster.')
  .configure({ ref: 'EcsClusterDetails' })

export type EcsClusterDetails = typeof EcsClusterDetailsSchema.infer

export const RdsDbInstanceDetailsSchema = type({
  'DbInstanceIdentifier?': type(StringSchema).and(
    type('unknown').describe(
      'The identifier associated to the database instance that was involved in the finding.',
    ),
  ),
  'Engine?': type(StringSchema).and(
    type('unknown').describe(
      'The database engine of the database instance involved in the finding.',
    ),
  ),
  'EngineVersion?': type(StringSchema).and(
    type('unknown').describe(
      'The version of the database engine that was involved in the finding.',
    ),
  ),
  'DbClusterIdentifier?': type(StringSchema).and(
    type('unknown').describe(
      'The identifier of the database cluster that contains the database instance ID involved in the finding.',
    ),
  ),
  'DbInstanceArn?': type(StringSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) that identifies the database instance involved in the finding.',
    ),
  ),
  'Tags?': type(TagsSchema).and(
    type('unknown').describe(
      'Instance tag key-value pairs associated with the database instance ID.',
    ),
  ),
})
  .describe(
    'Contains information about the resource type <code>RDSDBInstance</code> involved in a GuardDuty finding.',
  )
  .configure({ ref: 'RdsDbInstanceDetails' })

export type RdsDbInstanceDetails = typeof RdsDbInstanceDetailsSchema.infer

export const RdsDbUserDetailsSchema = type({
  'User?': type(StringSchema).and(
    type('unknown').describe('The user name used in the anomalous login attempt.'),
  ),
  'Application?': type(StringSchema).and(
    type('unknown').describe('The application name used in the anomalous login attempt.'),
  ),
  'Database?': type(StringSchema).and(
    type('unknown').describe(
      'The name of the database instance involved in the anomalous login attempt.',
    ),
  ),
  'Ssl?': type(StringSchema).and(
    type('unknown').describe('The version of the Secure Socket Layer (SSL) used for the network.'),
  ),
  'AuthMethod?': type(StringSchema).and(
    type('unknown').describe('The authentication method used by the user involved in the finding.'),
  ),
})
  .describe(
    'Contains information about the user and authentication details for a database instance involved in the finding.',
  )
  .configure({ ref: 'RdsDbUserDetails' })

export type RdsDbUserDetails = typeof RdsDbUserDetailsSchema.infer

export const SubnetIdsSchema = type(StringSchema).array().configure({ ref: 'SubnetIds' })

export type SubnetIds = typeof SubnetIdsSchema.infer

export const VpcConfigSchema = type({
  'SubnetIds?': type(SubnetIdsSchema).and(
    type('unknown').describe(
      'The identifiers of the subnets that are associated with your Lambda function.',
    ),
  ),
  'VpcId?': type(StringSchema).and(
    type('unknown').describe('The identifier of the Amazon Virtual Private Cloud.'),
  ),
  'SecurityGroups?': type(SecurityGroupsSchema).and(
    type('unknown').describe(
      'The identifier of the security group attached to the Lambda function.',
    ),
  ),
})
  .describe(
    'Amazon Virtual Private Cloud configuration details associated with your Lambda function.',
  )
  .configure({ ref: 'VpcConfig' })

export type VpcConfig = typeof VpcConfigSchema.infer

export const LambdaDetailsSchema = type({
  'FunctionArn?': type(StringSchema).and(
    type('unknown').describe('Amazon Resource Name (ARN) of the Lambda function.'),
  ),
  'FunctionName?': type(StringSchema).and(type('unknown').describe('Name of the Lambda function.')),
  'Description?': type(StringSchema).and(
    type('unknown').describe('Description of the Lambda function.'),
  ),
  'LastModifiedAt?': type(TimestampSchema).and(
    type('unknown').describe(
      'The timestamp when the Lambda function was last modified. This field is in the UTC date string format <code>(2023-03-22T19:37:20.168Z)</code>.',
    ),
  ),
  'RevisionId?': type(StringSchema).and(
    type('unknown').describe('The revision ID of the Lambda function version.'),
  ),
  'FunctionVersion?': type(StringSchema).and(
    type('unknown').describe('The version of the Lambda function.'),
  ),
  'Role?': type(StringSchema).and(
    type('unknown').describe('The execution role of the Lambda function.'),
  ),
  'VpcConfig?': type(VpcConfigSchema).and(
    type('unknown').describe(
      'Amazon Virtual Private Cloud configuration details associated with your Lambda function.',
    ),
  ),
  'Tags?': type(TagsSchema).and(
    type('unknown').describe(
      'A list of tags attached to this resource, listed in the format of <code>key</code>:<code>value</code> pair.',
    ),
  ),
})
  .describe('Information about the Lambda function involved in the finding.')
  .configure({ ref: 'LambdaDetails' })

export type LambdaDetails = typeof LambdaDetailsSchema.infer

export const ResourceSchema = type({
  'AccessKeyDetails?': type(AccessKeyDetailsSchema).and(
    type('unknown').describe(
      'The IAM access key details (user information) of a user that engaged in the activity that prompted GuardDuty to generate a finding.',
    ),
  ),
  'S3BucketDetails?': type(S3BucketDetailsSchema).and(
    type('unknown').describe('Contains information on the S3 bucket.'),
  ),
  'InstanceDetails?': type(InstanceDetailsSchema).and(
    type('unknown').describe(
      'The information about the EC2 instance associated with the activity that prompted GuardDuty to generate a finding.',
    ),
  ),
  'EksClusterDetails?': type(EksClusterDetailsSchema).and(
    type('unknown').describe('Details about the EKS cluster involved in a Kubernetes finding.'),
  ),
  'KubernetesDetails?': type(KubernetesDetailsSchema).and(
    type('unknown').describe(
      'Details about the Kubernetes user and workload involved in a Kubernetes finding.',
    ),
  ),
  'ResourceType?': type(StringSchema).and(
    type('unknown').describe('The type of Amazon Web Services resource.'),
  ),
  'EbsVolumeDetails?': type(EbsVolumeDetailsSchema).and(
    type('unknown').describe('Contains list of scanned and skipped EBS volumes with details.'),
  ),
  'EcsClusterDetails?': type(EcsClusterDetailsSchema).and(
    type('unknown').describe('Contains information about the details of the ECS Cluster.'),
  ),
  'ContainerDetails?': type(ContainerSchema).and('unknown'),
  'RdsDbInstanceDetails?': type(RdsDbInstanceDetailsSchema).and(
    type('unknown').describe(
      'Contains information about the database instance to which an anomalous login attempt was made.',
    ),
  ),
  'RdsDbUserDetails?': type(RdsDbUserDetailsSchema).and(
    type('unknown').describe(
      'Contains information about the user details through which anomalous login attempt was made.',
    ),
  ),
  'LambdaDetails?': type(LambdaDetailsSchema).and(
    type('unknown').describe(
      'Contains information about the Lambda function that was involved in a finding.',
    ),
  ),
})
  .describe(
    'Contains information about the Amazon Web Services resource associated with the activity that prompted GuardDuty to generate a finding.',
  )
  .configure({ ref: 'Resource' })

export type Resource = typeof ResourceSchema.infer

export const DomainDetailsSchema = type({
  'Domain?': type(StringSchema).and(
    type('unknown').describe('The domain information for the Amazon Web Services API call.'),
  ),
})
  .describe('Contains information about the domain.')
  .configure({ ref: 'DomainDetails' })

export type DomainDetails = typeof DomainDetailsSchema.infer

export const CitySchema = type({
  'CityName?': type(StringSchema).and(
    type('unknown').describe('The city name of the remote IP address.'),
  ),
})
  .describe('Contains information about the city associated with the IP address.')
  .configure({ ref: 'City' })

export type City = typeof CitySchema.infer

export const CountrySchema = type({
  'CountryCode?': type(StringSchema).and(
    type('unknown').describe('The country code of the remote IP address.'),
  ),
  'CountryName?': type(StringSchema).and(
    type('unknown').describe('The country name of the remote IP address.'),
  ),
})
  .describe('Contains information about the country where the remote IP address is located.')
  .configure({ ref: 'Country' })

export type Country = typeof CountrySchema.infer

export const GeoLocationSchema = type({
  'Lat?': type(DoubleSchema).and(
    type('unknown').describe('The latitude information of the remote IP address.'),
  ),
  'Lon?': type(DoubleSchema).and(
    type('unknown').describe('The longitude information of the remote IP address.'),
  ),
})
  .describe('Contains information about the location of the remote IP address.')
  .configure({ ref: 'GeoLocation' })

export type GeoLocation = typeof GeoLocationSchema.infer

export const OrganizationSchema = type({
  'Asn?': type(StringSchema).and(
    type('unknown').describe(
      'The Autonomous System Number (ASN) of the internet provider of the remote IP address.',
    ),
  ),
  'AsnOrg?': type(StringSchema).and(
    type('unknown').describe('The organization that registered this ASN.'),
  ),
  'Isp?': type(StringSchema).and(
    type('unknown').describe('The ISP information for the internet provider.'),
  ),
  'Org?': type(StringSchema).and(type('unknown').describe('The name of the internet provider.')),
})
  .describe('Contains information about the ISP organization of the remote IP address.')
  .configure({ ref: 'Organization' })

export type Organization = typeof OrganizationSchema.infer

export const RemoteIpDetailsSchema = type({
  'City?': type(CitySchema).and(
    type('unknown').describe('The city information of the remote IP address.'),
  ),
  'Country?': type(CountrySchema).and(
    type('unknown').describe('The country code of the remote IP address.'),
  ),
  'GeoLocation?': type(GeoLocationSchema).and(
    type('unknown').describe('The location information of the remote IP address.'),
  ),
  'IpAddressV4?': type(StringSchema).and(
    type('unknown').describe('The IPv4 remote address of the connection.'),
  ),
  'Organization?': type(OrganizationSchema).and(
    type('unknown').describe('The ISP organization information of the remote IP address.'),
  ),
})
  .describe('Contains information about the remote IP address of the connection.')
  .configure({ ref: 'RemoteIpDetails' })

export type RemoteIpDetails = typeof RemoteIpDetailsSchema.infer

export const RemoteAccountDetailsSchema = type({
  'AccountId?': type(StringSchema).and(
    type('unknown').describe('The Amazon Web Services account ID of the remote API caller.'),
  ),
  'Affiliated?': type(BooleanSchema).and(
    type('unknown').describe(
      'Details on whether the Amazon Web Services account of the remote API caller is related to your GuardDuty environment. If this value is <code>True</code> the API caller is affiliated to your account in some way. If it is <code>False</code> the API caller is from outside your environment.',
    ),
  ),
})
  .describe('Contains details about the remote Amazon Web Services account that made the API call.')
  .configure({ ref: 'RemoteAccountDetails' })

export type RemoteAccountDetails = typeof RemoteAccountDetailsSchema.infer

export const AffectedResourcesSchema = type({ '[string]': StringSchema }).configure({
  ref: 'AffectedResources',
})

export type AffectedResources = typeof AffectedResourcesSchema.infer

export const AwsApiCallActionSchema = type({
  'Api?': type(StringSchema).and(type('unknown').describe('The Amazon Web Services API name.')),
  'CallerType?': type(StringSchema).and(
    type('unknown').describe('The Amazon Web Services API caller type.'),
  ),
  'DomainDetails?': type(DomainDetailsSchema).and(
    type('unknown').describe('The domain information for the Amazon Web Services API call.'),
  ),
  'ErrorCode?': type(StringSchema).and(
    type('unknown').describe('The error code of the failed Amazon Web Services API action.'),
  ),
  'UserAgent?': type(StringSchema).and(
    type('unknown').describe('The agent through which the API request was made.'),
  ),
  'RemoteIpDetails?': type(RemoteIpDetailsSchema).and(
    type('unknown').describe(
      'The remote IP information of the connection that initiated the Amazon Web Services API call.',
    ),
  ),
  'ServiceName?': type(StringSchema).and(
    type('unknown').describe('The Amazon Web Services service name whose API was invoked.'),
  ),
  'RemoteAccountDetails?': type(RemoteAccountDetailsSchema).and(
    type('unknown').describe(
      'The details of the Amazon Web Services account that made the API call. This field appears if the call was made from outside your account.',
    ),
  ),
  'AffectedResources?': type(AffectedResourcesSchema).and(
    type('unknown').describe(
      'The details of the Amazon Web Services account that made the API call. This field identifies the resources that were affected by this API call.',
    ),
  ),
})
  .describe('Contains information about the API action.')
  .configure({ ref: 'AwsApiCallAction' })

export type AwsApiCallAction = typeof AwsApiCallActionSchema.infer

export const DnsRequestActionSchema = type({
  'Domain?': type(StringSchema).and(
    type('unknown').describe('The domain information for the API request.'),
  ),
  'Protocol?': type(StringSchema).and(
    type('unknown').describe(
      'The network connection protocol observed in the activity that prompted GuardDuty to generate the finding.',
    ),
  ),
  'Blocked?': type(BooleanSchema).and(
    type('unknown').describe('Indicates whether the targeted port is blocked.'),
  ),
})
  .describe('Contains information about the DNS_REQUEST action described in this finding.')
  .configure({ ref: 'DnsRequestAction' })

export type DnsRequestAction = typeof DnsRequestActionSchema.infer

export const LocalPortDetailsSchema = type({
  'Port?': type(IntegerSchema).and(
    type('unknown').describe('The port number of the local connection.'),
  ),
  'PortName?': type(StringSchema).and(
    type('unknown').describe('The port name of the local connection.'),
  ),
})
  .describe('Contains information about the port for the local connection.')
  .configure({ ref: 'LocalPortDetails' })

export type LocalPortDetails = typeof LocalPortDetailsSchema.infer

export const LocalIpDetailsSchema = type({
  'IpAddressV4?': type(StringSchema).and(
    type('unknown').describe('The IPv4 local address of the connection.'),
  ),
})
  .describe('Contains information about the local IP address of the connection.')
  .configure({ ref: 'LocalIpDetails' })

export type LocalIpDetails = typeof LocalIpDetailsSchema.infer

export const RemotePortDetailsSchema = type({
  'Port?': type(IntegerSchema).and(
    type('unknown').describe('The port number of the remote connection.'),
  ),
  'PortName?': type(StringSchema).and(
    type('unknown').describe('The port name of the remote connection.'),
  ),
})
  .describe('Contains information about the remote port.')
  .configure({ ref: 'RemotePortDetails' })

export type RemotePortDetails = typeof RemotePortDetailsSchema.infer

export const NetworkConnectionActionSchema = type({
  'Blocked?': type(BooleanSchema).and(
    type('unknown').describe(
      'Indicates whether EC2 blocked the network connection to your instance.',
    ),
  ),
  'ConnectionDirection?': type(StringSchema).and(
    type('unknown').describe('The network connection direction.'),
  ),
  'LocalPortDetails?': type(LocalPortDetailsSchema).and(
    type('unknown').describe('The local port information of the connection.'),
  ),
  'Protocol?': type(StringSchema).and(type('unknown').describe('The network connection protocol.')),
  'LocalIpDetails?': type(LocalIpDetailsSchema).and(
    type('unknown').describe('The local IP information of the connection.'),
  ),
  'RemoteIpDetails?': type(RemoteIpDetailsSchema).and(
    type('unknown').describe('The remote IP information of the connection.'),
  ),
  'RemotePortDetails?': type(RemotePortDetailsSchema).and(
    type('unknown').describe('The remote port information of the connection.'),
  ),
})
  .describe('Contains information about the NETWORK_CONNECTION action described in the finding.')
  .configure({ ref: 'NetworkConnectionAction' })

export type NetworkConnectionAction = typeof NetworkConnectionActionSchema.infer

export const PortProbeDetailSchema = type({
  'LocalPortDetails?': type(LocalPortDetailsSchema).and(
    type('unknown').describe('The local port information of the connection.'),
  ),
  'LocalIpDetails?': type(LocalIpDetailsSchema).and(
    type('unknown').describe('The local IP information of the connection.'),
  ),
  'RemoteIpDetails?': type(RemoteIpDetailsSchema).and(
    type('unknown').describe('The remote IP information of the connection.'),
  ),
})
  .describe('Contains information about the port probe details.')
  .configure({ ref: 'PortProbeDetail' })

export type PortProbeDetail = typeof PortProbeDetailSchema.infer

export const PortProbeDetailsSchema = type(PortProbeDetailSchema)
  .array()
  .configure({ ref: 'PortProbeDetails' })

export type PortProbeDetails = typeof PortProbeDetailsSchema.infer

export const PortProbeActionSchema = type({
  'Blocked?': type(BooleanSchema).and(
    type('unknown').describe(
      'Indicates whether EC2 blocked the port probe to the instance, such as with an ACL.',
    ),
  ),
  'PortProbeDetails?': type(PortProbeDetailsSchema).and(
    type('unknown').describe('A list of objects related to port probe details.'),
  ),
})
  .describe('Contains information about the PORT_PROBE action described in the finding.')
  .configure({ ref: 'PortProbeAction' })

export type PortProbeAction = typeof PortProbeActionSchema.infer

export const SourceIpsSchema = type(StringSchema).array().configure({ ref: 'SourceIps' })

export type SourceIps = typeof SourceIpsSchema.infer

export const KubernetesApiCallActionSchema = type({
  'RequestUri?': type(StringSchema).and(
    type('unknown').describe('The Kubernetes API request URI.'),
  ),
  'Verb?': type(StringSchema).and(
    type('unknown').describe('The Kubernetes API request HTTP verb.'),
  ),
  'SourceIps?': type(SourceIpsSchema).and(
    type('unknown').describe(
      'The IP of the Kubernetes API caller and the IPs of any proxies or load balancers between the caller and the API endpoint.',
    ),
  ),
  'UserAgent?': type(StringSchema).and(
    type('unknown').describe('The user agent of the caller of the Kubernetes API.'),
  ),
  'RemoteIpDetails?': type(RemoteIpDetailsSchema).and('unknown'),
  'StatusCode?': type(IntegerSchema).and(
    type('unknown').describe('The resulting HTTP response code of the Kubernetes API call action.'),
  ),
  'Parameters?': type(StringSchema).and(
    type('unknown').describe('Parameters related to the Kubernetes API call action.'),
  ),
})
  .describe('Information about the Kubernetes API call action described in this finding.')
  .configure({ ref: 'KubernetesApiCallAction' })

export type KubernetesApiCallAction = typeof KubernetesApiCallActionSchema.infer

export const LoginAttributeSchema = type({
  'User?': type(StringSchema).and(
    type('unknown').describe('Indicates the user name which attempted to log in.'),
  ),
  'Application?': type(StringSchema).and(
    type('unknown').describe('Indicates the application name used to attempt log in.'),
  ),
  'FailedLoginAttempts?': type(IntegerSchema).and(
    type('unknown').describe(
      'Represents the sum of failed (unsuccessful) login attempts made to establish a connection to the database instance.',
    ),
  ),
  'SuccessfulLoginAttempts?': type(IntegerSchema).and(
    type('unknown').describe(
      'Represents the sum of successful connections (a correct combination of login attributes) made to the database instance by the actor.',
    ),
  ),
})
  .describe('Information about the login attempts.')
  .configure({ ref: 'LoginAttribute' })

export type LoginAttribute = typeof LoginAttributeSchema.infer

export const LoginAttributesSchema = type(LoginAttributeSchema)
  .array()
  .configure({ ref: 'LoginAttributes' })

export type LoginAttributes = typeof LoginAttributesSchema.infer

export const RdsLoginAttemptActionSchema = type({
  'RemoteIpDetails?': type(RemoteIpDetailsSchema).and('unknown'),
  'LoginAttributes?': type(LoginAttributesSchema).and(
    type('unknown').describe('Indicates the login attributes used in the login attempt.'),
  ),
})
  .describe(
    'Indicates that a login attempt was made to the potentially compromised database from a remote IP address.',
  )
  .configure({ ref: 'RdsLoginAttemptAction' })

export type RdsLoginAttemptAction = typeof RdsLoginAttemptActionSchema.infer

export const ActionSchema = type({
  'ActionType?': type(StringSchema).and(
    type('unknown').describe('The GuardDuty finding activity type.'),
  ),
  'AwsApiCallAction?': type(AwsApiCallActionSchema).and(
    type('unknown').describe(
      'Information about the AWS_API_CALL action described in this finding.',
    ),
  ),
  'DnsRequestAction?': type(DnsRequestActionSchema).and(
    type('unknown').describe('Information about the DNS_REQUEST action described in this finding.'),
  ),
  'NetworkConnectionAction?': type(NetworkConnectionActionSchema).and(
    type('unknown').describe(
      'Information about the NETWORK_CONNECTION action described in this finding.',
    ),
  ),
  'PortProbeAction?': type(PortProbeActionSchema).and(
    type('unknown').describe('Information about the PORT_PROBE action described in this finding.'),
  ),
  'KubernetesApiCallAction?': type(KubernetesApiCallActionSchema).and(
    type('unknown').describe(
      'Information about the Kubernetes API call action described in this finding.',
    ),
  ),
  'RdsLoginAttemptAction?': type(RdsLoginAttemptActionSchema).and(
    type('unknown').describe(
      'Information about <code>RDS_LOGIN_ATTEMPT</code> action described in this finding.',
    ),
  ),
})
  .describe('Contains information about actions.')
  .configure({ ref: 'Action' })

export type Action = typeof ActionSchema.infer

export const ThreatNamesSchema = type(StringSchema).array().configure({ ref: 'ThreatNames' })

export type ThreatNames = typeof ThreatNamesSchema.infer

export const ThreatIntelligenceDetailSchema = type({
  'ThreatListName?': type(StringSchema).and(
    type('unknown').describe(
      'The name of the threat intelligence list that triggered the finding.',
    ),
  ),
  'ThreatNames?': type(ThreatNamesSchema).and(
    type('unknown').describe(
      'A list of names of the threats in the threat intelligence list that triggered the finding.',
    ),
  ),
})
  .describe(
    'An instance of a threat intelligence detail that constitutes evidence for the finding.',
  )
  .configure({ ref: 'ThreatIntelligenceDetail' })

export type ThreatIntelligenceDetail = typeof ThreatIntelligenceDetailSchema.infer

export const ThreatIntelligenceDetailsSchema = type(ThreatIntelligenceDetailSchema)
  .array()
  .configure({ ref: 'ThreatIntelligenceDetails' })

export type ThreatIntelligenceDetails = typeof ThreatIntelligenceDetailsSchema.infer

export const EvidenceSchema = type({
  'ThreatIntelligenceDetails?': type(ThreatIntelligenceDetailsSchema).and(
    type('unknown').describe('A list of threat intelligence details related to the evidence.'),
  ),
})
  .describe('Contains information about the reason that the finding was generated.')
  .configure({ ref: 'Evidence' })

export type Evidence = typeof EvidenceSchema.infer

export const ServiceAdditionalInfoSchema = type({
  'Value?': type(StringSchema).and(
    type('unknown').describe('This field specifies the value of the additional information.'),
  ),
  'Type?': type(StringSchema).and(
    type('unknown').describe('Describes the type of the additional information.'),
  ),
})
  .describe('Additional information about the generated finding.')
  .configure({ ref: 'ServiceAdditionalInfo' })

export type ServiceAdditionalInfo = typeof ServiceAdditionalInfoSchema.infer

export const SourcesSchema = type(StringSchema).array().configure({ ref: 'Sources' })

export type Sources = typeof SourcesSchema.infer

export const ScannedItemCountSchema = type({
  'TotalGb?': type(IntegerSchema).and(
    type('unknown').describe('Total GB of files scanned for malware.'),
  ),
  'Files?': type(IntegerSchema).and(type('unknown').describe('Number of files scanned.')),
  'Volumes?': type(IntegerSchema).and(type('unknown').describe('Total number of scanned volumes.')),
})
  .describe('Total number of scanned files.')
  .configure({ ref: 'ScannedItemCount' })

export type ScannedItemCount = typeof ScannedItemCountSchema.infer

export const ThreatsDetectedItemCountSchema = type({
  'Files?': type(IntegerSchema).and(type('unknown').describe('Total number of infected files.')),
})
  .describe('Contains total number of infected files.')
  .configure({ ref: 'ThreatsDetectedItemCount' })

export type ThreatsDetectedItemCount = typeof ThreatsDetectedItemCountSchema.infer

export const HighestSeverityThreatDetailsSchema = type({
  'Severity?': type(StringSchema).and(
    type('unknown').describe('Severity level of the highest severity threat detected.'),
  ),
  'ThreatName?': type(StringSchema).and(
    type('unknown').describe(
      'Threat name of the highest severity threat detected as part of the malware scan.',
    ),
  ),
  'Count?': type(IntegerSchema).and(
    type('unknown').describe(
      'Total number of infected files with the highest severity threat detected.',
    ),
  ),
})
  .describe(
    'Contains details of the highest severity threat detected during scan and number of infected files.',
  )
  .configure({ ref: 'HighestSeverityThreatDetails' })

export type HighestSeverityThreatDetails = typeof HighestSeverityThreatDetailsSchema.infer

export const ScanFilePathSchema = type({
  'FilePath?': type(StringSchema).and(
    type('unknown').describe('The file path of the infected file.'),
  ),
  'VolumeArn?': type(StringSchema).and(
    type('unknown').describe('EBS volume Arn details of the infected file.'),
  ),
  'Hash?': type(StringSchema).and(type('unknown').describe('The hash value of the infected file.')),
  'FileName?': type(StringSchema).and(type('unknown').describe('File name of the infected file.')),
})
  .describe('Contains details of infected file including name, file path and hash.')
  .configure({ ref: 'ScanFilePath' })

export type ScanFilePath = typeof ScanFilePathSchema.infer

export const FilePathsSchema = type(ScanFilePathSchema).array().configure({ ref: 'FilePaths' })

export type FilePaths = typeof FilePathsSchema.infer

export const ScanThreatNameSchema = type({
  'Name?': type(StringSchema).and(type('unknown').describe('The name of the identified threat.')),
  'Severity?': type(StringSchema).and(
    type('unknown').describe('Severity of threat identified as part of the malware scan.'),
  ),
  'ItemCount?': type(IntegerSchema).and(
    type('unknown').describe('Total number of files infected with given threat.'),
  ),
  'FilePaths?': type(FilePathsSchema).and(
    type('unknown').describe('List of infected files in EBS volume with details.'),
  ),
})
  .describe(
    'Contains files infected with the given threat providing details of malware name and severity.',
  )
  .configure({ ref: 'ScanThreatName' })

export type ScanThreatName = typeof ScanThreatNameSchema.infer

export const ScanThreatNamesSchema = type(ScanThreatNameSchema)
  .array()
  .configure({ ref: 'ScanThreatNames' })

export type ScanThreatNames = typeof ScanThreatNamesSchema.infer

export const ThreatDetectedByNameSchema = type({
  'ItemCount?': type(IntegerSchema).and(
    type('unknown').describe('Total number of infected files identified.'),
  ),
  'UniqueThreatNameCount?': type(IntegerSchema).and(
    type('unknown').describe(
      'Total number of unique threats by name identified, as part of the malware scan.',
    ),
  ),
  'Shortened?': type(BooleanSchema).and(
    type('unknown').describe(
      'Flag to determine if the finding contains every single infected file-path and/or every threat.',
    ),
  ),
  'ThreatNames?': type(ScanThreatNamesSchema).and(
    type('unknown').describe('List of identified threats with details, organized by threat name.'),
  ),
})
  .describe('Contains details about identified threats organized by threat name.')
  .configure({ ref: 'ThreatDetectedByName' })

export type ThreatDetectedByName = typeof ThreatDetectedByNameSchema.infer

export const ScanDetectionsSchema = type({
  'ScannedItemCount?': type(ScannedItemCountSchema).and(
    type('unknown').describe('Total number of scanned files.'),
  ),
  'ThreatsDetectedItemCount?': type(ThreatsDetectedItemCountSchema).and(
    type('unknown').describe('Total number of infected files.'),
  ),
  'HighestSeverityThreatDetails?': type(HighestSeverityThreatDetailsSchema).and(
    type('unknown').describe(
      'Details of the highest severity threat detected during malware scan and number of infected files.',
    ),
  ),
  'ThreatDetectedByName?': type(ThreatDetectedByNameSchema).and(
    type('unknown').describe('Contains details about identified threats organized by threat name.'),
  ),
})
  .describe('Contains a complete view providing malware scan result details.')
  .configure({ ref: 'ScanDetections' })

export type ScanDetections = typeof ScanDetectionsSchema.infer

export const EbsVolumeScanDetailsSchema = type({
  'ScanId?': type(StringSchema).and(
    type('unknown').describe('Unique Id of the malware scan that generated the finding.'),
  ),
  'ScanStartedAt?': type(TimestampSchema).and(
    type('unknown').describe('Returns the start date and time of the malware scan.'),
  ),
  'ScanCompletedAt?': type(TimestampSchema).and(
    type('unknown').describe('Returns the completion date and time of the malware scan.'),
  ),
  'TriggerFindingId?': type(StringSchema).and(
    type('unknown').describe('GuardDuty finding ID that triggered a malware scan.'),
  ),
  'Sources?': type(SourcesSchema).and(
    type('unknown').describe(
      'Contains list of threat intelligence sources used to detect threats.',
    ),
  ),
  'ScanDetections?': type(ScanDetectionsSchema).and(
    type('unknown').describe('Contains a complete view providing malware scan result details.'),
  ),
})
  .describe('Contains details from the malware scan that created a finding.')
  .configure({ ref: 'EbsVolumeScanDetails' })

export type EbsVolumeScanDetails = typeof EbsVolumeScanDetailsSchema.infer

export const LineageObjectSchema = type({
  'StartTime?': type(TimestampSchema).and(
    type('unknown').describe('The time when the process started. This is in UTC format.'),
  ),
  'NamespacePid?': type(IntegerSchema).and(
    type('unknown').describe('The process ID of the child process.'),
  ),
  'UserId?': type(IntegerSchema).and(
    type('unknown').describe('The user ID of the user that executed the process.'),
  ),
  'Name?': type(StringSchema).and(type('unknown').describe('The name of the process.')),
  'Pid?': type(IntegerSchema).and(type('unknown').describe('The ID of the process.')),
  'Uuid?': type(StringSchema).and(
    type('unknown').describe('The unique ID assigned to the process by GuardDuty.'),
  ),
  'ExecutablePath?': type(StringSchema).and(
    type('unknown').describe('The absolute path of the process executable file.'),
  ),
  'Euid?': type(IntegerSchema).and(
    type('unknown').describe('The effective user ID that was used to execute the process.'),
  ),
  'ParentUuid?': type(StringSchema).and(
    type('unknown').describe(
      'The unique ID of the parent process. This ID is assigned to the parent process by GuardDuty.',
    ),
  ),
})
  .describe('Information about the runtime process details.')
  .configure({ ref: 'LineageObject' })

export type LineageObject = typeof LineageObjectSchema.infer

export const LineageSchema = type(LineageObjectSchema).array().configure({ ref: 'Lineage' })

export type Lineage = typeof LineageSchema.infer

export const ProcessDetailsSchema = type({
  'Name?': type(StringSchema).and(type('unknown').describe('The name of the process.')),
  'ExecutablePath?': type(StringSchema).and(
    type('unknown').describe('The absolute path of the process executable file.'),
  ),
  'ExecutableSha256?': type(StringSchema).and(
    type('unknown').describe('The <code>SHA256</code> hash of the process executable.'),
  ),
  'NamespacePid?': type(IntegerSchema).and(
    type('unknown').describe('The ID of the child process.'),
  ),
  'Pwd?': type(StringSchema).and(
    type('unknown').describe('The present working directory of the process.'),
  ),
  'Pid?': type(IntegerSchema).and(type('unknown').describe('The ID of the process.')),
  'StartTime?': type(TimestampSchema).and(
    type('unknown').describe('The time when the process started. This is in UTC format.'),
  ),
  'Uuid?': type(StringSchema).and(
    type('unknown').describe('The unique ID assigned to the process by GuardDuty.'),
  ),
  'ParentUuid?': type(StringSchema).and(
    type('unknown').describe(
      'The unique ID of the parent process. This ID is assigned to the parent process by GuardDuty.',
    ),
  ),
  'User?': type(StringSchema).and(type('unknown').describe('The user that executed the process.')),
  'UserId?': type(IntegerSchema).and(
    type('unknown').describe('The unique ID of the user that executed the process.'),
  ),
  'Euid?': type(IntegerSchema).and(
    type('unknown').describe('The effective user ID of the user that executed the process.'),
  ),
  'Lineage?': type(LineageSchema).and(
    type('unknown').describe("Information about the process's lineage."),
  ),
})
  .describe('Information about the observed process.')
  .configure({ ref: 'ProcessDetails' })

export type ProcessDetails = typeof ProcessDetailsSchema.infer

export const FlagsListSchema = type(StringSchema).array().configure({ ref: 'FlagsList' })

export type FlagsList = typeof FlagsListSchema.infer

export const MemoryRegionsListSchema = type(StringSchema)
  .array()
  .configure({ ref: 'MemoryRegionsList' })

export type MemoryRegionsList = typeof MemoryRegionsListSchema.infer

export const RuntimeContextSchema = type({
  'ModifyingProcess?': type(ProcessDetailsSchema).and(
    type('unknown').describe(
      'Information about the process that modified the current process. This is available for multiple finding types.',
    ),
  ),
  'ModifiedAt?': type(TimestampSchema).and(
    type('unknown').describe(
      'The timestamp at which the process modified the current process. The timestamp is in UTC date string format.',
    ),
  ),
  'ScriptPath?': type(StringSchema).and(
    type('unknown').describe('The path to the script that was executed.'),
  ),
  'LibraryPath?': type(StringSchema).and(
    type('unknown').describe('The path to the new library that was loaded.'),
  ),
  'LdPreloadValue?': type(StringSchema).and(
    type('unknown').describe('The value of the LD_PRELOAD environment variable.'),
  ),
  'SocketPath?': type(StringSchema).and(
    type('unknown').describe('The path to the docket socket that was accessed.'),
  ),
  'RuncBinaryPath?': type(StringSchema).and(
    type('unknown').describe('The path to the leveraged <code>runc</code> implementation.'),
  ),
  'ReleaseAgentPath?': type(StringSchema).and(
    type('unknown').describe('The path in the container that modified the release agent file.'),
  ),
  'MountSource?': type(StringSchema).and(
    type('unknown').describe('The path on the host that is mounted by the container.'),
  ),
  'MountTarget?': type(StringSchema).and(
    type('unknown').describe('The path in the container that is mapped to the host directory.'),
  ),
  'FileSystemType?': type(StringSchema).and(
    type('unknown').describe('Represents the type of mounted fileSystem.'),
  ),
  'Flags?': type(FlagsListSchema).and(
    type('unknown').describe(
      'Represents options that control the behavior of a runtime operation or action. For example, a filesystem mount operation may contain a read-only flag.',
    ),
  ),
  'ModuleName?': type(StringSchema).and(
    type('unknown').describe('The name of the module loaded into the kernel.'),
  ),
  'ModuleFilePath?': type(StringSchema).and(
    type('unknown').describe('The path to the module loaded into the kernel.'),
  ),
  'ModuleSha256?': type(StringSchema).and(
    type('unknown').describe('The <code>SHA256</code> hash of the module.'),
  ),
  'ShellHistoryFilePath?': type(StringSchema).and(
    type('unknown').describe('The path to the modified shell history file.'),
  ),
  'TargetProcess?': type(ProcessDetailsSchema).and(
    type('unknown').describe(
      'Information about the process that had its memory overwritten by the current process.',
    ),
  ),
  'AddressFamily?': type(StringSchema).and(
    type('unknown').describe(
      'Represents the communication protocol associated with the address. For example, the address family <code>AF_INET</code> is used for IP version of 4 protocol.',
    ),
  ),
  'IanaProtocolNumber?': type(IntegerSchema).and(
    type('unknown').describe(
      'Specifies a particular protocol within the address family. Usually there is a single protocol in address families. For example, the address family <code>AF_INET</code> only has the IP protocol.',
    ),
  ),
  'MemoryRegions?': type(MemoryRegionsListSchema).and(
    type('unknown').describe(
      "Specifies the Region of a process's address space such as stack and heap.",
    ),
  ),
})
  .describe('Additional information about the suspicious activity.')
  .configure({ ref: 'RuntimeContext' })

export type RuntimeContext = typeof RuntimeContextSchema.infer

export const RuntimeDetailsSchema = type({
  'Process?': type(ProcessDetailsSchema).and(
    type('unknown').describe('Information about the observed process.'),
  ),
  'Context?': type(RuntimeContextSchema).and(
    type('unknown').describe('Additional information about the suspicious activity.'),
  ),
})
  .describe('Information about the process and any required context values for a specific finding.')
  .configure({ ref: 'RuntimeDetails' })

export type RuntimeDetails = typeof RuntimeDetailsSchema.infer

export const ServiceSchema = type({
  'Action?': type(ActionSchema).and(
    type('unknown').describe('Information about the activity that is described in a finding.'),
  ),
  'Evidence?': type(EvidenceSchema).and(
    type('unknown').describe('An evidence object associated with the service.'),
  ),
  'Archived?': type(BooleanSchema).and(
    type('unknown').describe('Indicates whether this finding is archived.'),
  ),
  'Count?': type(IntegerSchema).and(
    type('unknown').describe('The total count of the occurrences of this finding type.'),
  ),
  'DetectorId?': type(DetectorIdSchema).and(
    type('unknown').describe('The detector ID for the GuardDuty service.'),
  ),
  'EventFirstSeen?': type(StringSchema).and(
    type('unknown').describe(
      'The first-seen timestamp of the activity that prompted GuardDuty to generate this finding.',
    ),
  ),
  'EventLastSeen?': type(StringSchema).and(
    type('unknown').describe(
      'The last-seen timestamp of the activity that prompted GuardDuty to generate this finding.',
    ),
  ),
  'ResourceRole?': type(StringSchema).and(
    type('unknown').describe('The resource role information for this finding.'),
  ),
  'ServiceName?': type(StringSchema).and(
    type('unknown').describe(
      'The name of the Amazon Web Services service (GuardDuty) that generated a finding.',
    ),
  ),
  'UserFeedback?': type(StringSchema).and(
    type('unknown').describe('Feedback that was submitted about the finding.'),
  ),
  'AdditionalInfo?': type(ServiceAdditionalInfoSchema).and(
    type('unknown').describe('Contains additional information about the generated finding.'),
  ),
  'FeatureName?': type(StringSchema).and(
    type('unknown').describe('The name of the feature that generated a finding.'),
  ),
  'EbsVolumeScanDetails?': type(EbsVolumeScanDetailsSchema).and(
    type('unknown').describe('Returns details from the malware scan that created a finding.'),
  ),
  'RuntimeDetails?': type(RuntimeDetailsSchema).and(
    type('unknown').describe(
      'Information about the process and any required context values for a specific finding',
    ),
  ),
})
  .describe('Contains additional information about the generated finding.')
  .configure({ ref: 'Service' })

export type Service = typeof ServiceSchema.infer

export const FindingSchema = type({
  AccountId: type(StringSchema).and(
    type('unknown').describe('The ID of the account in which the finding was generated.'),
  ),
  Arn: type(StringSchema).and(type('unknown').describe('The ARN of the finding.')),
  'Confidence?': type(DoubleSchema).and(
    type('unknown').describe('The confidence score for the finding.'),
  ),
  CreatedAt: type(StringSchema).and(
    type('unknown').describe('The time and date when the finding was created.'),
  ),
  'Description?': type(StringSchema).and(
    type('unknown').describe('The description of the finding.'),
  ),
  Id: type(StringSchema).and(type('unknown').describe('The ID of the finding.')),
  'Partition?': type(StringSchema).and(
    type('unknown').describe('The partition associated with the finding.'),
  ),
  Region: type(StringSchema).and(
    type('unknown').describe('The Region where the finding was generated.'),
  ),
  Resource: type(ResourceSchema).and('unknown'),
  SchemaVersion: type(StringSchema).and(
    type('unknown').describe('The version of the schema used for the finding.'),
  ),
  'Service?': type(ServiceSchema).and('unknown'),
  Severity: type(DoubleSchema).and(type('unknown').describe('The severity of the finding.')),
  'Title?': type(StringSchema).and(type('unknown').describe('The title of the finding.')),
  Type: type(FindingTypeSchema).and(type('unknown').describe('The type of finding.')),
  UpdatedAt: type(StringSchema).and(
    type('unknown').describe('The time and date when the finding was last updated.'),
  ),
})
  .describe(
    'Contains information about the finding, which is generated when abnormal or suspicious activity is detected.',
  )
  .configure({ ref: 'Finding' })

export type Finding = typeof FindingSchema.infer

export const FindingsSchema = type(type(FindingSchema).array())
  .and(type('0 <= unknown[] <= 50'))
  .configure({ ref: 'Findings' })

export type Findings = typeof FindingsSchema.infer

export const GetFindingsResponseSchema = type({
  Findings: type(FindingsSchema).and(type('unknown').describe('A list of findings.')),
}).configure({ ref: 'GetFindingsResponse' })

export type GetFindingsResponse = typeof GetFindingsResponseSchema.infer

export const CountBySeveritySchema = type({ '[string]': IntegerSchema }).configure({
  ref: 'CountBySeverity',
})

export type CountBySeverity = typeof CountBySeveritySchema.infer

export const FindingStatisticsSchema = type({
  'CountBySeverity?': type(CountBySeveritySchema).and(
    type('unknown').describe(
      'Represents a map of severity to count statistics for a set of findings.',
    ),
  ),
})
  .describe('Contains information about finding statistics.')
  .configure({ ref: 'FindingStatistics' })

export type FindingStatistics = typeof FindingStatisticsSchema.infer

export const GetFindingsStatisticsResponseSchema = type({
  FindingStatistics: type(FindingStatisticsSchema).and(
    type('unknown').describe('The finding statistics object.'),
  ),
}).configure({ ref: 'GetFindingsStatisticsResponse' })

export type GetFindingsStatisticsResponse = typeof GetFindingsStatisticsResponseSchema.infer

export const FindingStatisticTypeSchema = type("'COUNT_BY_SEVERITY'").configure({
  ref: 'FindingStatisticType',
})

export type FindingStatisticType = typeof FindingStatisticTypeSchema.infer

export const NameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters'))
  .configure({ ref: 'Name' })

export type Name = typeof NameSchema.infer

export const IpSetFormatSchema = type(
  "'TXT' | 'STIX' | 'OTX_CSV' | 'ALIEN_VAULT' | 'PROOF_POINT' | 'FIRE_EYE'",
).configure({ ref: 'IpSetFormat' })

export type IpSetFormat = typeof IpSetFormatSchema.infer

export const LocationSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters'))
  .configure({ ref: 'Location' })

export type Location = typeof LocationSchema.infer

export const IpSetStatusSchema = type(
  "'INACTIVE' | 'ACTIVATING' | 'ACTIVE' | 'DEACTIVATING' | 'ERROR' | 'DELETE_PENDING' | 'DELETED'",
).configure({ ref: 'IpSetStatus' })

export type IpSetStatus = typeof IpSetStatusSchema.infer

export const GetIPSetResponseSchema = type({
  Name: type(NameSchema).and(type('unknown').describe('The user-friendly name for the IPSet.')),
  Format: type(IpSetFormatSchema).and(
    type('unknown').describe('The format of the file that contains the IPSet.'),
  ),
  Location: type(LocationSchema).and(
    type('unknown').describe('The URI of the file that contains the IPSet.'),
  ),
  Status: type(IpSetStatusSchema).and(
    type('unknown').describe('The status of IPSet file that was uploaded.'),
  ),
  'Tags?': type(TagMapSchema).and(type('unknown').describe('The tags of the IPSet resource.')),
}).configure({ ref: 'GetIPSetResponse' })

export type GetIPSetResponse = typeof GetIPSetResponseSchema.infer

export const GetInvitationsCountResponseSchema = type({
  'InvitationsCount?': type(IntegerSchema).and(
    type('unknown').describe('The number of received invitations.'),
  ),
}).configure({ ref: 'GetInvitationsCountResponse' })

export type GetInvitationsCountResponse = typeof GetInvitationsCountResponseSchema.infer

export const TagKeySchema = type('string')
  .and(/^(?!aws:)[a-zA-Z+-=._:\/]+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
  .configure({ ref: 'TagKey' })

export type TagKey = typeof TagKeySchema.infer

export const ScanConditionPairSchema = type({
  Key: type(TagKeySchema).and(
    type('unknown').describe('Represents <i>key</i> <b/> in the map condition.'),
  ),
  'Value?': type(TagValueSchema).and(
    type('unknown').describe(
      'Represents optional <i>value</i> <b/> in the map condition. If not specified, only <i>key</i> <b/> will be matched.',
    ),
  ),
})
  .describe('Represents key, value pair to be matched against given resource property.')
  .configure({ ref: 'ScanConditionPair' })

export type ScanConditionPair = typeof ScanConditionPairSchema.infer

export const MapEqualsSchema = type(ScanConditionPairSchema).array().configure({ ref: 'MapEquals' })

export type MapEquals = typeof MapEqualsSchema.infer

export const ScanConditionSchema = type({
  MapEquals: type(MapEqualsSchema).and(
    type('unknown').describe(
      'Represents an <i>mapEqual</i> <b/> condition to be applied to a single field when triggering for malware scan.',
    ),
  ),
})
  .describe('Contains information about the condition.')
  .configure({ ref: 'ScanCondition' })

export type ScanCondition = typeof ScanConditionSchema.infer

export const ScanCriterionSchema = type({ '[string]': ScanConditionSchema })
  .describe(
    'Represents a map of resource properties that match specified conditions and values when triggering malware scans.',
  )
  .configure({ ref: 'ScanCriterion' })

export type ScanCriterion = typeof ScanCriterionSchema.infer

export const ScanResourceCriteriaSchema = type({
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
})
  .describe(
    'Contains information about criteria used to filter resources before triggering malware scan.',
  )
  .configure({ ref: 'ScanResourceCriteria' })

export type ScanResourceCriteria = typeof ScanResourceCriteriaSchema.infer

export const EbsSnapshotPreservationSchema = type(
  "'NO_RETENTION' | 'RETENTION_WITH_FINDING'",
).configure({ ref: 'EbsSnapshotPreservation' })

export type EbsSnapshotPreservation = typeof EbsSnapshotPreservationSchema.infer

export const GetMalwareScanSettingsResponseSchema = type({
  'ScanResourceCriteria?': type(ScanResourceCriteriaSchema).and(
    type('unknown').describe(
      'Represents the criteria to be used in the filter for scanning resources.',
    ),
  ),
  'EbsSnapshotPreservation?': type(EbsSnapshotPreservationSchema).and(
    type('unknown').describe('An enum value representing possible snapshot preservation settings.'),
  ),
}).configure({ ref: 'GetMalwareScanSettingsResponse' })

export type GetMalwareScanSettingsResponse = typeof GetMalwareScanSettingsResponseSchema.infer

export const MasterSchema = type({
  'AccountId?': type(AccountIdSchema).and(
    type('unknown').describe('The ID of the account used as the administrator account.'),
  ),
  'InvitationId?': type(StringSchema).and(
    type('unknown').describe(
      'The value used to validate the administrator account to the member account.',
    ),
  ),
  'RelationshipStatus?': type(StringSchema).and(
    type('unknown').describe(
      'The status of the relationship between the administrator and member accounts.',
    ),
  ),
  'InvitedAt?': type(StringSchema).and(
    type('unknown').describe('The timestamp when the invitation was sent.'),
  ),
})
  .describe('Contains information about the administrator account and invitation.')
  .configure({ ref: 'Master' })

export type Master = typeof MasterSchema.infer

export const GetMasterAccountResponseSchema = type({
  Master: type(MasterSchema).and(type('unknown').describe('The administrator account details.')),
})
  .describe('This output is deprecated, use GetAdministratorAccountResponse instead')
  .configure({ ref: 'GetMasterAccountResponse' })

export type GetMasterAccountResponse = typeof GetMasterAccountResponseSchema.infer

export const MemberAdditionalConfigurationResultSchema = type({
  'Name?': type(OrgFeatureAdditionalConfigurationSchema).and(
    type('unknown').describe(
      'Indicates the name of the additional configuration that is set for the member account.',
    ),
  ),
  'Status?': type(FeatureStatusSchema).and(
    type('unknown').describe(
      'Indicates the status of the additional configuration that is set for the member account.',
    ),
  ),
  'UpdatedAt?': type(TimestampSchema).and(
    type('unknown').describe(
      'The timestamp at which the additional configuration was set for the member account. This is in UTC format.',
    ),
  ),
})
  .describe('Information about the additional configuration for the member account.')
  .configure({ ref: 'MemberAdditionalConfigurationResult' })

export type MemberAdditionalConfigurationResult =
  typeof MemberAdditionalConfigurationResultSchema.infer

export const MemberAdditionalConfigurationResultsSchema = type(
  MemberAdditionalConfigurationResultSchema,
)
  .array()
  .configure({ ref: 'MemberAdditionalConfigurationResults' })

export type MemberAdditionalConfigurationResults =
  typeof MemberAdditionalConfigurationResultsSchema.infer

export const MemberFeaturesConfigurationResultSchema = type({
  'Name?': type(OrgFeatureSchema).and(
    type('unknown').describe('Indicates the name of the feature that is enabled for the detector.'),
  ),
  'Status?': type(FeatureStatusSchema).and(
    type('unknown').describe(
      'Indicates the status of the feature that is enabled for the detector.',
    ),
  ),
  'UpdatedAt?': type(TimestampSchema).and(
    type('unknown').describe('The timestamp at which the feature object was updated.'),
  ),
  'AdditionalConfiguration?': type(MemberAdditionalConfigurationResultsSchema).and(
    type('unknown').describe(
      'Indicates the additional configuration of the feature that is configured for the member account.',
    ),
  ),
})
  .describe('Contains information about the features for the member account.')
  .configure({ ref: 'MemberFeaturesConfigurationResult' })

export type MemberFeaturesConfigurationResult = typeof MemberFeaturesConfigurationResultSchema.infer

export const MemberFeaturesConfigurationsResultsSchema = type(
  MemberFeaturesConfigurationResultSchema,
)
  .array()
  .configure({ ref: 'MemberFeaturesConfigurationsResults' })

export type MemberFeaturesConfigurationsResults =
  typeof MemberFeaturesConfigurationsResultsSchema.infer

export const MemberDataSourceConfigurationSchema = type({
  AccountId: type(AccountIdSchema).and(
    type('unknown').describe('The account ID for the member account.'),
  ),
  'DataSources?': type(DataSourceConfigurationsResultSchema).and(
    type('unknown').describe(
      'Contains information on the status of data sources for the account.This parameter is deprecated, use Features instead',
    ),
  ),
  'Features?': type(MemberFeaturesConfigurationsResultsSchema).and(
    type('unknown').describe(
      'Contains information about the status of the features for the member account.',
    ),
  ),
})
  .describe('Contains information on which data sources are enabled for a member account.')
  .configure({ ref: 'MemberDataSourceConfiguration' })

export type MemberDataSourceConfiguration = typeof MemberDataSourceConfigurationSchema.infer

export const MemberDataSourceConfigurationsSchema = type(
  type(MemberDataSourceConfigurationSchema).array(),
)
  .and(type('1 <= unknown[] <= 50'))
  .configure({ ref: 'MemberDataSourceConfigurations' })

export type MemberDataSourceConfigurations = typeof MemberDataSourceConfigurationsSchema.infer

export const GetMemberDetectorsResponseSchema = type({
  MemberDataSourceConfigurations: type(MemberDataSourceConfigurationsSchema).and(
    type('unknown').describe(
      'An object that describes which data sources are enabled for a member account.',
    ),
  ),
  UnprocessedAccounts: type(UnprocessedAccountsSchema).and(
    type('unknown').describe(
      'A list of member account IDs that were unable to be processed along with an explanation for why they were not processed.',
    ),
  ),
}).configure({ ref: 'GetMemberDetectorsResponse' })

export type GetMemberDetectorsResponse = typeof GetMemberDetectorsResponseSchema.infer

export const MemberSchema = type({
  AccountId: type(AccountIdSchema).and(type('unknown').describe('The ID of the member account.')),
  'DetectorId?': type(DetectorIdSchema).and(
    type('unknown').describe('The detector ID of the member account.'),
  ),
  MasterId: type(StringSchema).and(type('unknown').describe('The administrator account ID.')),
  Email: type(EmailSchema).and(
    type('unknown').describe('The email address of the member account.'),
  ),
  RelationshipStatus: type(StringSchema).and(
    type('unknown').describe(
      'The status of the relationship between the member and the administrator.',
    ),
  ),
  'InvitedAt?': type(StringSchema).and(
    type('unknown').describe('The timestamp when the invitation was sent.'),
  ),
  UpdatedAt: type(StringSchema).and(
    type('unknown').describe('The last-updated timestamp of the member.'),
  ),
  'AdministratorId?': type(StringSchema).and(
    type('unknown').describe('The administrator account ID.'),
  ),
})
  .describe('Contains information about the member account. ')
  .configure({ ref: 'Member' })

export type Member = typeof MemberSchema.infer

export const MembersSchema = type(type(MemberSchema).array())
  .and(type('0 <= unknown[] <= 50'))
  .configure({ ref: 'Members' })

export type Members = typeof MembersSchema.infer

export const GetMembersResponseSchema = type({
  Members: type(MembersSchema).and(type('unknown').describe('A list of members.')),
  UnprocessedAccounts: type(UnprocessedAccountsSchema).and(
    type('unknown').describe(
      'A list of objects that contain the unprocessed account and a result string that explains why it was unprocessed.',
    ),
  ),
}).configure({ ref: 'GetMembersResponse' })

export type GetMembersResponse = typeof GetMembersResponseSchema.infer

export const DataSourceFreeTrialSchema = type({
  'FreeTrialDaysRemaining?': type(IntegerSchema).and(
    type('unknown').describe(
      'A value that specifies the number of days left to use each enabled data source.',
    ),
  ),
})
  .describe(
    'Contains information about which data sources are enabled for the GuardDuty member account.',
  )
  .configure({ ref: 'DataSourceFreeTrial' })

export type DataSourceFreeTrial = typeof DataSourceFreeTrialSchema.infer

export const KubernetesDataSourceFreeTrialSchema = type({
  'AuditLogs?': type(DataSourceFreeTrialSchema).and(
    type('unknown').describe(
      'Describes whether Kubernetes audit logs are enabled as a data source.',
    ),
  ),
})
  .describe('Provides details about the Kubernetes resources when it is enabled as a data source.')
  .configure({ ref: 'KubernetesDataSourceFreeTrial' })

export type KubernetesDataSourceFreeTrial = typeof KubernetesDataSourceFreeTrialSchema.infer

export const MalwareProtectionDataSourceFreeTrialSchema = type({
  'ScanEc2InstanceWithFindings?': type(DataSourceFreeTrialSchema).and(
    type('unknown').describe(
      'Describes whether Malware Protection for EC2 instances with findings is enabled as a data source.',
    ),
  ),
})
  .describe('Provides details about Malware Protection when it is enabled as a data source.')
  .configure({ ref: 'MalwareProtectionDataSourceFreeTrial' })

export type MalwareProtectionDataSourceFreeTrial =
  typeof MalwareProtectionDataSourceFreeTrialSchema.infer

export const DataSourcesFreeTrialSchema = type({
  'CloudTrail?': type(DataSourceFreeTrialSchema).and(
    type('unknown').describe(
      'Describes whether any Amazon Web Services CloudTrail management event logs are enabled as data sources.',
    ),
  ),
  'DnsLogs?': type(DataSourceFreeTrialSchema).and(
    type('unknown').describe('Describes whether any DNS logs are enabled as data sources.'),
  ),
  'FlowLogs?': type(DataSourceFreeTrialSchema).and(
    type('unknown').describe('Describes whether any VPC Flow logs are enabled as data sources.'),
  ),
  'S3Logs?': type(DataSourceFreeTrialSchema).and(
    type('unknown').describe(
      'Describes whether any S3 data event logs are enabled as data sources.',
    ),
  ),
  'Kubernetes?': type(KubernetesDataSourceFreeTrialSchema).and(
    type('unknown').describe('Describes whether any Kubernetes logs are enabled as data sources.'),
  ),
  'MalwareProtection?': type(MalwareProtectionDataSourceFreeTrialSchema).and(
    type('unknown').describe('Describes whether Malware Protection is enabled as a data source.'),
  ),
})
  .describe(
    'Contains information about which data sources are enabled for the GuardDuty member account.',
  )
  .configure({ ref: 'DataSourcesFreeTrial' })

export type DataSourcesFreeTrial = typeof DataSourcesFreeTrialSchema.infer

export const FreeTrialFeatureResultSchema = type(
  "'FLOW_LOGS' | 'CLOUD_TRAIL' | 'DNS_LOGS' | 'S3_DATA_EVENTS' | 'EKS_AUDIT_LOGS' | 'EBS_MALWARE_PROTECTION' | 'RDS_LOGIN_EVENTS' | 'EKS_RUNTIME_MONITORING' | 'LAMBDA_NETWORK_LOGS'",
).configure({ ref: 'FreeTrialFeatureResult' })

export type FreeTrialFeatureResult = typeof FreeTrialFeatureResultSchema.infer

export const FreeTrialFeatureConfigurationResultSchema = type({
  'Name?': type(FreeTrialFeatureResultSchema).and(
    type('unknown').describe('The name of the feature for which the free trial is configured.'),
  ),
  'FreeTrialDaysRemaining?': type(IntegerSchema).and(
    type('unknown').describe('The number of the remaining free trial days for the feature.'),
  ),
})
  .describe('Contains information about the free trial period for a feature.')
  .configure({ ref: 'FreeTrialFeatureConfigurationResult' })

export type FreeTrialFeatureConfigurationResult =
  typeof FreeTrialFeatureConfigurationResultSchema.infer

export const FreeTrialFeatureConfigurationsResultsSchema = type(
  FreeTrialFeatureConfigurationResultSchema,
)
  .array()
  .configure({ ref: 'FreeTrialFeatureConfigurationsResults' })

export type FreeTrialFeatureConfigurationsResults =
  typeof FreeTrialFeatureConfigurationsResultsSchema.infer

export const AccountFreeTrialInfoSchema = type({
  'AccountId?': type(StringSchema).and(
    type('unknown').describe('The account identifier of the GuardDuty member account.'),
  ),
  'DataSources?': type(DataSourcesFreeTrialSchema).and(
    type('unknown').describe(
      'Describes the data source enabled for the GuardDuty member account.This parameter is deprecated, use Features instead',
    ),
  ),
  'Features?': type(FreeTrialFeatureConfigurationsResultsSchema).and(
    type('unknown').describe('A list of features enabled for the GuardDuty account.'),
  ),
})
  .describe('Provides details of the GuardDuty member account that uses a free trial service.')
  .configure({ ref: 'AccountFreeTrialInfo' })

export type AccountFreeTrialInfo = typeof AccountFreeTrialInfoSchema.infer

export const AccountFreeTrialInfosSchema = type(AccountFreeTrialInfoSchema)
  .array()
  .configure({ ref: 'AccountFreeTrialInfos' })

export type AccountFreeTrialInfos = typeof AccountFreeTrialInfosSchema.infer

export const GetRemainingFreeTrialDaysResponseSchema = type({
  'Accounts?': type(AccountFreeTrialInfosSchema).and(
    type('unknown').describe(
      'The member accounts which were included in a request and were processed successfully.',
    ),
  ),
  'UnprocessedAccounts?': type(UnprocessedAccountsSchema).and(
    type('unknown').describe(
      'The member account that was included in a request but for which the request could not be processed.',
    ),
  ),
}).configure({ ref: 'GetRemainingFreeTrialDaysResponse' })

export type GetRemainingFreeTrialDaysResponse = typeof GetRemainingFreeTrialDaysResponseSchema.infer

export const ThreatIntelSetFormatSchema = type(
  "'TXT' | 'STIX' | 'OTX_CSV' | 'ALIEN_VAULT' | 'PROOF_POINT' | 'FIRE_EYE'",
).configure({ ref: 'ThreatIntelSetFormat' })

export type ThreatIntelSetFormat = typeof ThreatIntelSetFormatSchema.infer

export const ThreatIntelSetStatusSchema = type(
  "'INACTIVE' | 'ACTIVATING' | 'ACTIVE' | 'DEACTIVATING' | 'ERROR' | 'DELETE_PENDING' | 'DELETED'",
).configure({ ref: 'ThreatIntelSetStatus' })

export type ThreatIntelSetStatus = typeof ThreatIntelSetStatusSchema.infer

export const GetThreatIntelSetResponseSchema = type({
  Name: type(NameSchema).and(
    type('unknown').describe(
      'A user-friendly ThreatIntelSet name displayed in all findings that are generated by activity that involves IP addresses included in this ThreatIntelSet.',
    ),
  ),
  Format: type(ThreatIntelSetFormatSchema).and(
    type('unknown').describe('The format of the threatIntelSet.'),
  ),
  Location: type(LocationSchema).and(
    type('unknown').describe('The URI of the file that contains the ThreatIntelSet. '),
  ),
  Status: type(ThreatIntelSetStatusSchema).and(
    type('unknown').describe('The status of threatIntelSet file uploaded.'),
  ),
  'Tags?': type(TagMapSchema).and(
    type('unknown').describe('The tags of the threat list resource.'),
  ),
}).configure({ ref: 'GetThreatIntelSetResponse' })

export type GetThreatIntelSetResponse = typeof GetThreatIntelSetResponseSchema.infer

export const TotalSchema = type({
  'Amount?': type(StringSchema).and(type('unknown').describe('The total usage.')),
  'Unit?': type(StringSchema).and(
    type('unknown').describe('The currency unit that the amount is given in.'),
  ),
})
  .describe('Contains the total usage with the corresponding currency unit for that value.')
  .configure({ ref: 'Total' })

export type Total = typeof TotalSchema.infer

export const UsageAccountResultSchema = type({
  'AccountId?': type(AccountIdSchema).and(
    type('unknown').describe('The Account ID that generated usage.'),
  ),
  'Total?': type(TotalSchema).and(
    type('unknown').describe('Represents the total of usage for the Account ID.'),
  ),
})
  .describe('Contains information on the total of usage based on account IDs.')
  .configure({ ref: 'UsageAccountResult' })

export type UsageAccountResult = typeof UsageAccountResultSchema.infer

export const UsageAccountResultListSchema = type(UsageAccountResultSchema)
  .array()
  .configure({ ref: 'UsageAccountResultList' })

export type UsageAccountResultList = typeof UsageAccountResultListSchema.infer

export const DataSourceSchema = type(
  "'FLOW_LOGS' | 'CLOUD_TRAIL' | 'DNS_LOGS' | 'S3_LOGS' | 'KUBERNETES_AUDIT_LOGS' | 'EC2_MALWARE_SCAN'",
).configure({ ref: 'DataSource' })

export type DataSource = typeof DataSourceSchema.infer

export const UsageDataSourceResultSchema = type({
  'DataSource?': type(DataSourceSchema).and(
    type('unknown').describe('The data source type that generated usage.'),
  ),
  'Total?': type(TotalSchema).and(
    type('unknown').describe('Represents the total of usage for the specified data source.'),
  ),
})
  .describe('Contains information on the result of usage based on data source type.')
  .configure({ ref: 'UsageDataSourceResult' })

export type UsageDataSourceResult = typeof UsageDataSourceResultSchema.infer

export const UsageDataSourceResultListSchema = type(UsageDataSourceResultSchema)
  .array()
  .configure({ ref: 'UsageDataSourceResultList' })

export type UsageDataSourceResultList = typeof UsageDataSourceResultListSchema.infer

export const UsageResourceResultSchema = type({
  'Resource?': type(StringSchema).and(
    type('unknown').describe('The Amazon Web Services resource that generated usage.'),
  ),
  'Total?': type(TotalSchema).and(
    type('unknown').describe('Represents the sum total of usage for the specified resource type.'),
  ),
})
  .describe('Contains information on the sum of usage based on an Amazon Web Services resource.')
  .configure({ ref: 'UsageResourceResult' })

export type UsageResourceResult = typeof UsageResourceResultSchema.infer

export const UsageResourceResultListSchema = type(UsageResourceResultSchema)
  .array()
  .configure({ ref: 'UsageResourceResultList' })

export type UsageResourceResultList = typeof UsageResourceResultListSchema.infer

export const UsageFeatureSchema = type(
  "'FLOW_LOGS' | 'CLOUD_TRAIL' | 'DNS_LOGS' | 'S3_DATA_EVENTS' | 'EKS_AUDIT_LOGS' | 'EBS_MALWARE_PROTECTION' | 'RDS_LOGIN_EVENTS' | 'LAMBDA_NETWORK_LOGS' | 'EKS_RUNTIME_MONITORING'",
).configure({ ref: 'UsageFeature' })

export type UsageFeature = typeof UsageFeatureSchema.infer

export const UsageFeatureResultSchema = type({
  'Feature?': type(UsageFeatureSchema).and(
    type('unknown').describe('The feature that generated the usage cost.'),
  ),
  'Total?': type(TotalSchema).and('unknown'),
})
  .describe('Contains information about the result of the total usage based on the feature.')
  .configure({ ref: 'UsageFeatureResult' })

export type UsageFeatureResult = typeof UsageFeatureResultSchema.infer

export const UsageFeatureResultListSchema = type(UsageFeatureResultSchema)
  .array()
  .configure({ ref: 'UsageFeatureResultList' })

export type UsageFeatureResultList = typeof UsageFeatureResultListSchema.infer

export const UsageStatisticsSchema = type({
  'SumByAccount?': type(UsageAccountResultListSchema).and(
    type('unknown').describe('The usage statistic sum organized by account ID.'),
  ),
  'SumByDataSource?': type(UsageDataSourceResultListSchema).and(
    type('unknown').describe('The usage statistic sum organized by on data source.'),
  ),
  'SumByResource?': type(UsageResourceResultListSchema).and(
    type('unknown').describe('The usage statistic sum organized by resource.'),
  ),
  'TopResources?': type(UsageResourceResultListSchema).and(
    type('unknown').describe(
      'Lists the top 50 resources that have generated the most GuardDuty usage, in order from most to least expensive.',
    ),
  ),
  'SumByFeature?': type(UsageFeatureResultListSchema).and(
    type('unknown').describe('The usage statistic sum organized by feature.'),
  ),
})
  .describe(
    'Contains the result of GuardDuty usage. If a UsageStatisticType is provided the result for other types will be null. ',
  )
  .configure({ ref: 'UsageStatistics' })

export type UsageStatistics = typeof UsageStatisticsSchema.infer

export const GetUsageStatisticsResponseSchema = type({
  'UsageStatistics?': type(UsageStatisticsSchema).and(
    type('unknown').describe(
      'The usage statistics object. If a UsageStatisticType was provided, the objects representing other types will be null.',
    ),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      'The pagination parameter to be used on the next list operation to retrieve more items.',
    ),
  ),
}).configure({ ref: 'GetUsageStatisticsResponse' })

export type GetUsageStatisticsResponse = typeof GetUsageStatisticsResponseSchema.infer

export const AccountIdsSchema = type(type(AccountIdSchema).array())
  .and(type('1 <= unknown[] <= 50'))
  .configure({ ref: 'AccountIds' })

export type AccountIds = typeof AccountIdsSchema.infer

export const DataSourceListSchema = type(DataSourceSchema)
  .array()
  .configure({ ref: 'DataSourceList' })

export type DataSourceList = typeof DataSourceListSchema.infer

export const ResourceListSchema = type(StringSchema).array().configure({ ref: 'ResourceList' })

export type ResourceList = typeof ResourceListSchema.infer

export const UsageFeatureListSchema = type(UsageFeatureSchema)
  .array()
  .configure({ ref: 'UsageFeatureList' })

export type UsageFeatureList = typeof UsageFeatureListSchema.infer

export const InviteMembersResponseSchema = type({
  UnprocessedAccounts: type(UnprocessedAccountsSchema).and(
    type('unknown').describe(
      'A list of objects that contain the unprocessed account and a result string that explains why it was unprocessed.',
    ),
  ),
}).configure({ ref: 'InviteMembersResponse' })

export type InviteMembersResponse = typeof InviteMembersResponseSchema.infer

export const AddonDetailsSchema = type({
  'AddonVersion?': type(StringSchema).and(
    type('unknown').describe('Version of the installed EKS add-on.'),
  ),
  'AddonStatus?': type(StringSchema).and(
    type('unknown').describe('Status of the installed EKS add-on.'),
  ),
})
  .describe('Information about the installed EKS add-on (GuardDuty security agent).')
  .configure({ ref: 'AddonDetails' })

export type AddonDetails = typeof AddonDetailsSchema.infer

export const CoverageEksClusterDetailsSchema = type({
  'ClusterName?': type(StringSchema).and(type('unknown').describe('Name of the EKS cluster.')),
  'CoveredNodes?': type(LongSchema).and(
    type('unknown').describe(
      'Represents the nodes within the EKS cluster that have a <code>HEALTHY</code> coverage status.',
    ),
  ),
  'CompatibleNodes?': type(LongSchema).and(
    type('unknown').describe('Represents all the nodes within the EKS cluster in your account.'),
  ),
  'AddonDetails?': type(AddonDetailsSchema).and(
    type('unknown').describe('Information about the installed EKS add-on.'),
  ),
})
  .describe('Information about the EKS cluster that has a coverage status.')
  .configure({ ref: 'CoverageEksClusterDetails' })

export type CoverageEksClusterDetails = typeof CoverageEksClusterDetailsSchema.infer

export const ResourceTypeSchema = type("'EKS'").configure({ ref: 'ResourceType' })

export type ResourceType = typeof ResourceTypeSchema.infer

export const CoverageResourceDetailsSchema = type({
  'EksClusterDetails?': type(CoverageEksClusterDetailsSchema).and(
    type('unknown').describe('EKS cluster details involved in the coverage statistics.'),
  ),
  'ResourceType?': type(ResourceTypeSchema).and(
    type('unknown').describe('The type of Amazon Web Services resource.'),
  ),
})
  .describe('Information about the resource for each individual EKS cluster.')
  .configure({ ref: 'CoverageResourceDetails' })

export type CoverageResourceDetails = typeof CoverageResourceDetailsSchema.infer

export const CoverageStatusSchema = type("'HEALTHY' | 'UNHEALTHY'").configure({
  ref: 'CoverageStatus',
})

export type CoverageStatus = typeof CoverageStatusSchema.infer

export const CoverageResourceSchema = type({
  'ResourceId?': type(StringSchema).and(type('unknown').describe('The unique ID of the resource.')),
  'DetectorId?': type(DetectorIdSchema).and(
    type('unknown').describe(
      'The unique ID of the GuardDuty detector associated with the resource.',
    ),
  ),
  'AccountId?': type(AccountIdSchema).and(
    type('unknown').describe('The unique ID of the Amazon Web Services account.'),
  ),
  'ResourceDetails?': type(CoverageResourceDetailsSchema).and(
    type('unknown').describe(
      'Information about the resource for which the coverage statistics are retrieved.',
    ),
  ),
  'CoverageStatus?': type(CoverageStatusSchema).and(
    type('unknown').describe('Represents the status of the EKS cluster coverage.'),
  ),
  'Issue?': type(StringSchema).and(
    type('unknown').describe(
      'Represents the reason why a coverage status was <code>UNHEALTHY</code> for the EKS cluster.',
    ),
  ),
  'UpdatedAt?': type(TimestampSchema).and(
    type('unknown').describe(
      'The timestamp at which the coverage details for the resource were last updated. This is in UTC format.',
    ),
  ),
})
  .describe('Information about the resource of the GuardDuty account.')
  .configure({ ref: 'CoverageResource' })

export type CoverageResource = typeof CoverageResourceSchema.infer

export const CoverageResourcesSchema = type(CoverageResourceSchema)
  .array()
  .configure({ ref: 'CoverageResources' })

export type CoverageResources = typeof CoverageResourcesSchema.infer

export const ListCoverageResponseSchema = type({
  Resources: type(CoverageResourcesSchema).and(
    type('unknown').describe('A list of resources and their attributes providing cluster details.'),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      'The pagination parameter to be used on the next list operation to retrieve more items.',
    ),
  ),
}).configure({ ref: 'ListCoverageResponse' })

export type ListCoverageResponse = typeof ListCoverageResponseSchema.infer

export const CoverageSortKeySchema = type(
  "'ACCOUNT_ID' | 'CLUSTER_NAME' | 'COVERAGE_STATUS' | 'ISSUE' | 'ADDON_VERSION' | 'UPDATED_AT'",
).configure({ ref: 'CoverageSortKey' })

export type CoverageSortKey = typeof CoverageSortKeySchema.infer

export const DetectorIdsSchema = type(type(DetectorIdSchema).array())
  .and(type('0 <= unknown[] <= 50'))
  .configure({ ref: 'DetectorIds' })

export type DetectorIds = typeof DetectorIdsSchema.infer

export const ListDetectorsResponseSchema = type({
  DetectorIds: type(DetectorIdsSchema).and(type('unknown').describe('A list of detector IDs.')),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      'The pagination parameter to be used on the next list operation to retrieve more items.',
    ),
  ),
}).configure({ ref: 'ListDetectorsResponse' })

export type ListDetectorsResponse = typeof ListDetectorsResponseSchema.infer

export const FilterNamesSchema = type(type(FilterNameSchema).array())
  .and(type('0 <= unknown[] <= 50'))
  .configure({ ref: 'FilterNames' })

export type FilterNames = typeof FilterNamesSchema.infer

export const ListFiltersResponseSchema = type({
  FilterNames: type(FilterNamesSchema).and(type('unknown').describe('A list of filter names.')),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      'The pagination parameter to be used on the next list operation to retrieve more items.',
    ),
  ),
}).configure({ ref: 'ListFiltersResponse' })

export type ListFiltersResponse = typeof ListFiltersResponseSchema.infer

export const FindingIdsSchema = type(type(FindingIdSchema).array())
  .and(type('0 <= unknown[] <= 50'))
  .configure({ ref: 'FindingIds' })

export type FindingIds = typeof FindingIdsSchema.infer

export const ListFindingsResponseSchema = type({
  FindingIds: type(FindingIdsSchema).and(
    type('unknown').describe("The IDs of the findings that you're listing."),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      'The pagination parameter to be used on the next list operation to retrieve more items.',
    ),
  ),
}).configure({ ref: 'ListFindingsResponse' })

export type ListFindingsResponse = typeof ListFindingsResponseSchema.infer

export const IpSetIdsSchema = type(type(StringSchema).array())
  .and(type('0 <= unknown[] <= 50'))
  .configure({ ref: 'IpSetIds' })

export type IpSetIds = typeof IpSetIdsSchema.infer

export const ListIPSetsResponseSchema = type({
  IpSetIds: type(IpSetIdsSchema).and(type('unknown').describe('The IDs of the IPSet resources.')),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      'The pagination parameter to be used on the next list operation to retrieve more items.',
    ),
  ),
}).configure({ ref: 'ListIPSetsResponse' })

export type ListIPSetsResponse = typeof ListIPSetsResponseSchema.infer

export const InvitationSchema = type({
  'AccountId?': type(AccountIdSchema).and(
    type('unknown').describe('The ID of the account that the invitation was sent from.'),
  ),
  'InvitationId?': type(StringSchema).and(
    type('unknown').describe(
      'The ID of the invitation. This value is used to validate the inviter account to the member account.',
    ),
  ),
  'RelationshipStatus?': type(StringSchema).and(
    type('unknown').describe(
      'The status of the relationship between the inviter and invitee accounts.',
    ),
  ),
  'InvitedAt?': type(StringSchema).and(
    type('unknown').describe('The timestamp when the invitation was sent.'),
  ),
})
  .describe('Contains information about the invitation to become a member account.')
  .configure({ ref: 'Invitation' })

export type Invitation = typeof InvitationSchema.infer

export const InvitationsSchema = type(type(InvitationSchema).array())
  .and(type('0 <= unknown[] <= 50'))
  .configure({ ref: 'Invitations' })

export type Invitations = typeof InvitationsSchema.infer

export const ListInvitationsResponseSchema = type({
  'Invitations?': type(InvitationsSchema).and(
    type('unknown').describe('A list of invitation descriptions.'),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      'The pagination parameter to be used on the next list operation to retrieve more items.',
    ),
  ),
}).configure({ ref: 'ListInvitationsResponse' })

export type ListInvitationsResponse = typeof ListInvitationsResponseSchema.infer

export const ListMembersResponseSchema = type({
  'Members?': type(MembersSchema).and(type('unknown').describe('A list of members.')),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      'The pagination parameter to be used on the next list operation to retrieve more items.',
    ),
  ),
}).configure({ ref: 'ListMembersResponse' })

export type ListMembersResponse = typeof ListMembersResponseSchema.infer

export const AdminStatusSchema = type("'ENABLED' | 'DISABLE_IN_PROGRESS'").configure({
  ref: 'AdminStatus',
})

export type AdminStatus = typeof AdminStatusSchema.infer

export const AdminAccountSchema = type({
  'AdminAccountId?': type(StringSchema).and(
    type('unknown').describe('The Amazon Web Services account ID for the account.'),
  ),
  'AdminStatus?': type(AdminStatusSchema).and(
    type('unknown').describe(
      'Indicates whether the account is enabled as the delegated administrator.',
    ),
  ),
})
  .describe(
    'The account within the organization specified as the GuardDuty delegated administrator.',
  )
  .configure({ ref: 'AdminAccount' })

export type AdminAccount = typeof AdminAccountSchema.infer

export const AdminAccountsSchema = type(type(AdminAccountSchema).array())
  .and(type('0 <= unknown[] <= 1'))
  .configure({ ref: 'AdminAccounts' })

export type AdminAccounts = typeof AdminAccountsSchema.infer

export const ListOrganizationAdminAccountsResponseSchema = type({
  'AdminAccounts?': type(AdminAccountsSchema).and(
    type('unknown').describe(
      'A list of accounts configured as GuardDuty delegated administrators.',
    ),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      'The pagination parameter to be used on the next list operation to retrieve more items.',
    ),
  ),
}).configure({ ref: 'ListOrganizationAdminAccountsResponse' })

export type ListOrganizationAdminAccountsResponse =
  typeof ListOrganizationAdminAccountsResponseSchema.infer

export const DestinationSchema = type({
  DestinationId: type(StringSchema).and(
    type('unknown').describe('The unique ID of the publishing destination.'),
  ),
  DestinationType: type(DestinationTypeSchema).and(
    type('unknown').describe(
      'The type of resource used for the publishing destination. Currently, only Amazon S3 buckets are supported.',
    ),
  ),
  Status: type(PublishingStatusSchema).and(
    type('unknown').describe('The status of the publishing destination.'),
  ),
})
  .describe(
    'Contains information about the publishing destination, including the ID, type, and status.',
  )
  .configure({ ref: 'Destination' })

export type Destination = typeof DestinationSchema.infer

export const DestinationsSchema = type(DestinationSchema).array().configure({ ref: 'Destinations' })

export type Destinations = typeof DestinationsSchema.infer

export const ListPublishingDestinationsResponseSchema = type({
  Destinations: type(DestinationsSchema).and(
    type('unknown').describe(
      'A <code>Destinations</code> object that includes information about each publishing destination returned.',
    ),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      'A token to use for paginating results that are returned in the response. Set the value of this parameter to null for the first request to a list action. For subsequent calls, use the <code>NextToken</code> value returned from the previous request to continue listing results after the first page.',
    ),
  ),
}).configure({ ref: 'ListPublishingDestinationsResponse' })

export type ListPublishingDestinationsResponse =
  typeof ListPublishingDestinationsResponseSchema.infer

export const ListTagsForResourceResponseSchema = type({
  'Tags?': type(TagMapSchema).and(
    type('unknown').describe('The tags associated with the resource.'),
  ),
}).configure({ ref: 'ListTagsForResourceResponse' })

export type ListTagsForResourceResponse = typeof ListTagsForResourceResponseSchema.infer

export const ThreatIntelSetIdsSchema = type(type(StringSchema).array())
  .and(type('0 <= unknown[] <= 50'))
  .configure({ ref: 'ThreatIntelSetIds' })

export type ThreatIntelSetIds = typeof ThreatIntelSetIdsSchema.infer

export const ListThreatIntelSetsResponseSchema = type({
  ThreatIntelSetIds: type(ThreatIntelSetIdsSchema).and(
    type('unknown').describe('The IDs of the ThreatIntelSet resources.'),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      'The pagination parameter to be used on the next list operation to retrieve more items.',
    ),
  ),
}).configure({ ref: 'ListThreatIntelSetsResponse' })

export type ListThreatIntelSetsResponse = typeof ListThreatIntelSetsResponseSchema.infer

export const StartMonitoringMembersResponseSchema = type({
  UnprocessedAccounts: type(UnprocessedAccountsSchema).and(
    type('unknown').describe(
      'A list of objects that contain the unprocessed account and a result string that explains why it was unprocessed.',
    ),
  ),
}).configure({ ref: 'StartMonitoringMembersResponse' })

export type StartMonitoringMembersResponse = typeof StartMonitoringMembersResponseSchema.infer

export const StopMonitoringMembersResponseSchema = type({
  UnprocessedAccounts: type(UnprocessedAccountsSchema).and(
    type('unknown').describe(
      'A list of objects that contain an accountId for each account that could not be processed, and a result string that indicates why the account was not processed. ',
    ),
  ),
}).configure({ ref: 'StopMonitoringMembersResponse' })

export type StopMonitoringMembersResponse = typeof StopMonitoringMembersResponseSchema.infer

export const TagResourceResponseSchema = type({}).configure({ ref: 'TagResourceResponse' })

export type TagResourceResponse = typeof TagResourceResponseSchema.infer

export const UnarchiveFindingsResponseSchema = type({}).configure({
  ref: 'UnarchiveFindingsResponse',
})

export type UnarchiveFindingsResponse = typeof UnarchiveFindingsResponseSchema.infer

export const UntagResourceResponseSchema = type({}).configure({ ref: 'UntagResourceResponse' })

export type UntagResourceResponse = typeof UntagResourceResponseSchema.infer

export const UpdateDetectorResponseSchema = type({}).configure({ ref: 'UpdateDetectorResponse' })

export type UpdateDetectorResponse = typeof UpdateDetectorResponseSchema.infer

export const UpdateFilterResponseSchema = type({
  Name: type(FilterNameSchema).and(type('unknown').describe('The name of the filter.')),
}).configure({ ref: 'UpdateFilterResponse' })

export type UpdateFilterResponse = typeof UpdateFilterResponseSchema.infer

export const UpdateFindingsFeedbackResponseSchema = type({}).configure({
  ref: 'UpdateFindingsFeedbackResponse',
})

export type UpdateFindingsFeedbackResponse = typeof UpdateFindingsFeedbackResponseSchema.infer

export const UpdateIPSetResponseSchema = type({}).configure({ ref: 'UpdateIPSetResponse' })

export type UpdateIPSetResponse = typeof UpdateIPSetResponseSchema.infer

export const UpdateMalwareScanSettingsResponseSchema = type({}).configure({
  ref: 'UpdateMalwareScanSettingsResponse',
})

export type UpdateMalwareScanSettingsResponse = typeof UpdateMalwareScanSettingsResponseSchema.infer

export const UpdateMemberDetectorsResponseSchema = type({
  UnprocessedAccounts: type(UnprocessedAccountsSchema).and(
    type('unknown').describe(
      'A list of member account IDs that were unable to be processed along with an explanation for why they were not processed.',
    ),
  ),
}).configure({ ref: 'UpdateMemberDetectorsResponse' })

export type UpdateMemberDetectorsResponse = typeof UpdateMemberDetectorsResponseSchema.infer

export const MemberAdditionalConfigurationSchema = type({
  'Name?': type(OrgFeatureAdditionalConfigurationSchema).and(
    type('unknown').describe('Name of the additional configuration.'),
  ),
  'Status?': type(FeatureStatusSchema).and(
    type('unknown').describe('Status of the additional configuration.'),
  ),
})
  .describe('Information about the additional configuration for the member account.')
  .configure({ ref: 'MemberAdditionalConfiguration' })

export type MemberAdditionalConfiguration = typeof MemberAdditionalConfigurationSchema.infer

export const MemberAdditionalConfigurationsSchema = type(MemberAdditionalConfigurationSchema)
  .array()
  .configure({ ref: 'MemberAdditionalConfigurations' })

export type MemberAdditionalConfigurations = typeof MemberAdditionalConfigurationsSchema.infer

export const MemberFeaturesConfigurationSchema = type({
  'Name?': type(OrgFeatureSchema).and(type('unknown').describe('The name of the feature.')),
  'Status?': type(FeatureStatusSchema).and(type('unknown').describe('The status of the feature.')),
  'AdditionalConfiguration?': type(MemberAdditionalConfigurationsSchema).and(
    type('unknown').describe('Additional configuration of the feature for the member account.'),
  ),
})
  .describe('Contains information about the features for the member account.')
  .configure({ ref: 'MemberFeaturesConfiguration' })

export type MemberFeaturesConfiguration = typeof MemberFeaturesConfigurationSchema.infer

export const UpdateOrganizationConfigurationResponseSchema = type({}).configure({
  ref: 'UpdateOrganizationConfigurationResponse',
})

export type UpdateOrganizationConfigurationResponse =
  typeof UpdateOrganizationConfigurationResponseSchema.infer

export const OrganizationS3LogsConfigurationSchema = type({
  AutoEnable: type(BooleanSchema).and(
    type('unknown').describe(
      'A value that contains information on whether S3 data event logs will be enabled automatically as a data source for the organization.',
    ),
  ),
})
  .describe(
    'Describes whether S3 data event logs will be automatically enabled for new members of the organization.',
  )
  .configure({ ref: 'OrganizationS3LogsConfiguration' })

export type OrganizationS3LogsConfiguration = typeof OrganizationS3LogsConfigurationSchema.infer

export const OrganizationKubernetesAuditLogsConfigurationSchema = type({
  AutoEnable: type(BooleanSchema).and(
    type('unknown').describe(
      'A value that contains information on whether Kubernetes audit logs should be enabled automatically as a data source for the organization.',
    ),
  ),
})
  .describe('Organization-wide Kubernetes audit logs configuration.')
  .configure({ ref: 'OrganizationKubernetesAuditLogsConfiguration' })

export type OrganizationKubernetesAuditLogsConfiguration =
  typeof OrganizationKubernetesAuditLogsConfigurationSchema.infer

export const OrganizationKubernetesConfigurationSchema = type({
  AuditLogs: type(OrganizationKubernetesAuditLogsConfigurationSchema).and(
    type('unknown').describe(
      'Whether Kubernetes audit logs data source should be auto-enabled for new members joining the organization.',
    ),
  ),
})
  .describe('Organization-wide Kubernetes data sources configurations.')
  .configure({ ref: 'OrganizationKubernetesConfiguration' })

export type OrganizationKubernetesConfiguration =
  typeof OrganizationKubernetesConfigurationSchema.infer

export const OrganizationEbsVolumesSchema = type({
  'AutoEnable?': type(BooleanSchema).and(
    type('unknown').describe(
      'Whether scanning EBS volumes should be auto-enabled for new members joining the organization.',
    ),
  ),
})
  .describe('Organization-wide EBS volumes scan configuration.')
  .configure({ ref: 'OrganizationEbsVolumes' })

export type OrganizationEbsVolumes = typeof OrganizationEbsVolumesSchema.infer

export const OrganizationScanEc2InstanceWithFindingsSchema = type({
  'EbsVolumes?': type(OrganizationEbsVolumesSchema).and(
    type('unknown').describe(
      'Whether scanning EBS volumes should be auto-enabled for new members joining the organization.',
    ),
  ),
})
  .describe('Organization-wide EC2 instances with findings scan configuration.')
  .configure({ ref: 'OrganizationScanEc2InstanceWithFindings' })

export type OrganizationScanEc2InstanceWithFindings =
  typeof OrganizationScanEc2InstanceWithFindingsSchema.infer

export const OrganizationMalwareProtectionConfigurationSchema = type({
  'ScanEc2InstanceWithFindings?': type(OrganizationScanEc2InstanceWithFindingsSchema).and(
    type('unknown').describe(
      'Whether Malware Protection for EC2 instances with findings should be auto-enabled for new members joining the organization.',
    ),
  ),
})
  .describe('Organization-wide Malware Protection configurations.')
  .configure({ ref: 'OrganizationMalwareProtectionConfiguration' })

export type OrganizationMalwareProtectionConfiguration =
  typeof OrganizationMalwareProtectionConfigurationSchema.infer

export const OrganizationAdditionalConfigurationSchema = type({
  'Name?': type(OrgFeatureAdditionalConfigurationSchema).and(
    type('unknown').describe(
      'The name of the additional configuration that will be configured for the organization.',
    ),
  ),
  'AutoEnable?': type(OrgFeatureStatusSchema).and(
    type('unknown').describe(
      'The status of the additional configuration that will be configured for the organization.',
    ),
  ),
})
  .describe('A list of additional configurations which will be configured for the organization.')
  .configure({ ref: 'OrganizationAdditionalConfiguration' })

export type OrganizationAdditionalConfiguration =
  typeof OrganizationAdditionalConfigurationSchema.infer

export const OrganizationAdditionalConfigurationsSchema = type(
  OrganizationAdditionalConfigurationSchema,
)
  .array()
  .configure({ ref: 'OrganizationAdditionalConfigurations' })

export type OrganizationAdditionalConfigurations =
  typeof OrganizationAdditionalConfigurationsSchema.infer

export const OrganizationFeatureConfigurationSchema = type({
  'Name?': type(OrgFeatureSchema).and(
    type('unknown').describe(
      'The name of the feature that will be configured for the organization.',
    ),
  ),
  'AutoEnable?': type(OrgFeatureStatusSchema).and(
    type('unknown').describe(
      'The status of the feature that will be configured for the organization.',
    ),
  ),
  'AdditionalConfiguration?': type(OrganizationAdditionalConfigurationsSchema).and(
    type('unknown').describe(
      'The additional information that will be configured for the organization.',
    ),
  ),
})
  .describe('A list of features which will be configured for the organization.')
  .configure({ ref: 'OrganizationFeatureConfiguration' })

export type OrganizationFeatureConfiguration = typeof OrganizationFeatureConfigurationSchema.infer

export const UpdatePublishingDestinationResponseSchema = type({}).configure({
  ref: 'UpdatePublishingDestinationResponse',
})

export type UpdatePublishingDestinationResponse =
  typeof UpdatePublishingDestinationResponseSchema.infer

export const UpdateThreatIntelSetResponseSchema = type({}).configure({
  ref: 'UpdateThreatIntelSetResponse',
})

export type UpdateThreatIntelSetResponse = typeof UpdateThreatIntelSetResponseSchema.infer

export const AcceptAdministratorInvitationRequestSchema = type({
  AdministratorId: type(StringSchema).and(
    type('unknown').describe(
      "The account ID of the GuardDuty administrator account whose invitation you're accepting.",
    ),
  ),
  InvitationId: type(StringSchema).and(
    type('unknown').describe(
      'The value that is used to validate the administrator account to the member account.',
    ),
  ),
}).configure({ ref: 'AcceptAdministratorInvitationRequest' })

export type AcceptAdministratorInvitationRequest =
  typeof AcceptAdministratorInvitationRequestSchema.infer

export const AcceptInvitationRequestSchema = type({
  MasterId: type(StringSchema).and(
    type('unknown').describe(
      "The account ID of the GuardDuty administrator account whose invitation you're accepting.",
    ),
  ),
  InvitationId: type(StringSchema).and(
    type('unknown').describe(
      'The value that is used to validate the administrator account to the member account.',
    ),
  ),
})
  .describe('This input is deprecated, use AcceptAdministratorInvitationRequest instead')
  .configure({ ref: 'AcceptInvitationRequest' })

export type AcceptInvitationRequest = typeof AcceptInvitationRequestSchema.infer

export const AccountDetailsSchema = type(type(AccountDetailSchema).array())
  .and(type('1 <= unknown[] <= 50'))
  .configure({ ref: 'AccountDetails' })

export type AccountDetails = typeof AccountDetailsSchema.infer

export const ArchiveFindingsRequestSchema = type({
  FindingIds: type(FindingIdsSchema).and(
    type('unknown').describe('The IDs of the findings that you want to archive.'),
  ),
}).configure({ ref: 'ArchiveFindingsRequest' })

export type ArchiveFindingsRequest = typeof ArchiveFindingsRequestSchema.infer

export const ClientTokenSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
  .configure({ ref: 'ClientToken' })

export type ClientToken = typeof ClientTokenSchema.infer

export const CoverageFilterCriteriaSchema = type({
  'FilterCriterion?': type(CoverageFilterCriterionListSchema).and(
    type('unknown').describe(
      'Represents a condition that when matched will be added to the response of the operation.',
    ),
  ),
})
  .describe('Represents the criteria used in the filter.')
  .configure({ ref: 'CoverageFilterCriteria' })

export type CoverageFilterCriteria = typeof CoverageFilterCriteriaSchema.infer

export const CoverageSortCriteriaSchema = type({
  'AttributeName?': type(CoverageSortKeySchema).and(
    type('unknown').describe('Represents the field name used to sort the coverage details.'),
  ),
  'OrderBy?': type(OrderBySchema).and(
    type('unknown').describe('The order in which the sorted findings are to be displayed.'),
  ),
})
  .describe('Information about the sorting criteria used in the coverage statistics.')
  .configure({ ref: 'CoverageSortCriteria' })

export type CoverageSortCriteria = typeof CoverageSortCriteriaSchema.infer

export const CoverageStatisticsTypeListSchema = type(CoverageStatisticsTypeSchema)
  .array()
  .configure({ ref: 'CoverageStatisticsTypeList' })

export type CoverageStatisticsTypeList = typeof CoverageStatisticsTypeListSchema.infer

export const DataSourceConfigurationsSchema = type({
  'S3Logs?': type(S3LogsConfigurationSchema).and(
    type('unknown').describe('Describes whether S3 data event logs are enabled as a data source.'),
  ),
  'Kubernetes?': type(KubernetesConfigurationSchema).and(
    type('unknown').describe('Describes whether any Kubernetes logs are enabled as data sources.'),
  ),
  'MalwareProtection?': type(MalwareProtectionConfigurationSchema).and(
    type('unknown').describe('Describes whether Malware Protection is enabled as a data source.'),
  ),
})
  .describe('Contains information about which data sources are enabled.')
  .configure({ ref: 'DataSourceConfigurations' })

export type DataSourceConfigurations = typeof DataSourceConfigurationsSchema.infer

export const DetectorFeatureConfigurationsSchema = type(DetectorFeatureConfigurationSchema)
  .array()
  .configure({ ref: 'DetectorFeatureConfigurations' })

export type DetectorFeatureConfigurations = typeof DetectorFeatureConfigurationsSchema.infer

export const CreateDetectorRequestSchema = type({
  Enable: type(BooleanSchema).and(
    type('unknown').describe(
      'A Boolean value that specifies whether the detector is to be enabled.',
    ),
  ),
  'ClientToken?': type(ClientTokenSchema).and(
    type('unknown').describe('The idempotency token for the create request.'),
  ),
  'FindingPublishingFrequency?': type(FindingPublishingFrequencySchema).and(
    type('unknown').describe(
      'A value that specifies how frequently updated findings are exported.',
    ),
  ),
  'DataSources?': type(DataSourceConfigurationsSchema).and(
    type('unknown').describe(
      '<p>Describes which data sources will be enabled for the detector.</p> <p>There might be regional differences because some data sources might not be available in all the Amazon Web Services Regions where GuardDuty is presently supported. For more information, see <a href="https://docs.aws.amazon.com/guardduty/latest/ug/guardduty_regions.html">Regions and endpoints</a>.</p>This parameter is deprecated, use Features instead',
    ),
  ),
  'Tags?': type(TagMapSchema).and(
    type('unknown').describe('The tags to be added to a new detector resource.'),
  ),
  'Features?': type(DetectorFeatureConfigurationsSchema).and(
    type('unknown').describe('A list of features that will be configured for the detector.'),
  ),
}).configure({ ref: 'CreateDetectorRequest' })

export type CreateDetectorRequest = typeof CreateDetectorRequestSchema.infer

export const CreateFilterRequestSchema = type({
  Name: type(FilterNameSchema).and(
    type('unknown').describe(
      'The name of the filter. Valid characters include period (.), underscore (_), dash (-), and alphanumeric characters. A whitespace is considered to be an invalid character.',
    ),
  ),
  'Description?': type(FilterDescriptionSchema).and(
    type('unknown').describe(
      'The description of the filter. Valid characters include alphanumeric characters, and special characters such as hyphen, period, colon, underscore, parentheses (<code>{ }</code>, <code>[ ]</code>, and <code>( )</code>), forward slash, horizontal tab, vertical tab, newline, form feed, return, and whitespace.',
    ),
  ),
  'Action?': type(FilterActionSchema).and(
    type('unknown').describe(
      'Specifies the action that is to be applied to the findings that match the filter.',
    ),
  ),
  'Rank?': type(FilterRankSchema).and(
    type('unknown').describe(
      'Specifies the position of the filter in the list of current filters. Also specifies the order in which this filter is applied to the findings.',
    ),
  ),
  FindingCriteria: type(FindingCriteriaSchema).and(
    type('unknown').describe(
      '<p>Represents the criteria to be used in the filter for querying findings.</p> <p>You can only use the following attributes to query findings:</p> <ul> <li> <p>accountId</p> </li> <li> <p>region</p> </li> <li> <p>id</p> </li> <li> <p>resource.accessKeyDetails.accessKeyId</p> </li> <li> <p>resource.accessKeyDetails.principalId</p> </li> <li> <p>resource.accessKeyDetails.userName</p> </li> <li> <p>resource.accessKeyDetails.userType</p> </li> <li> <p>resource.instanceDetails.iamInstanceProfile.id</p> </li> <li> <p>resource.instanceDetails.imageId</p> </li> <li> <p>resource.instanceDetails.instanceId</p> </li> <li> <p>resource.instanceDetails.outpostArn</p> </li> <li> <p>resource.instanceDetails.networkInterfaces.ipv6Addresses</p> </li> <li> <p>resource.instanceDetails.networkInterfaces.privateIpAddresses.privateIpAddress</p> </li> <li> <p>resource.instanceDetails.networkInterfaces.publicDnsName</p> </li> <li> <p>resource.instanceDetails.networkInterfaces.publicIp</p> </li> <li> <p>resource.instanceDetails.networkInterfaces.securityGroups.groupId</p> </li> <li> <p>resource.instanceDetails.networkInterfaces.securityGroups.groupName</p> </li> <li> <p>resource.instanceDetails.networkInterfaces.subnetId</p> </li> <li> <p>resource.instanceDetails.networkInterfaces.vpcId</p> </li> <li> <p>resource.instanceDetails.tags.key</p> </li> <li> <p>resource.instanceDetails.tags.value</p> </li> <li> <p>resource.resourceType</p> </li> <li> <p>service.action.actionType</p> </li> <li> <p>service.action.awsApiCallAction.api</p> </li> <li> <p>service.action.awsApiCallAction.callerType</p> </li> <li> <p>service.action.awsApiCallAction.errorCode</p> </li> <li> <p>service.action.awsApiCallAction.userAgent</p> </li> <li> <p>service.action.awsApiCallAction.remoteIpDetails.city.cityName</p> </li> <li> <p>service.action.awsApiCallAction.remoteIpDetails.country.countryName</p> </li> <li> <p>service.action.awsApiCallAction.remoteIpDetails.ipAddressV4</p> </li> <li> <p>service.action.awsApiCallAction.remoteIpDetails.organization.asn</p> </li> <li> <p>service.action.awsApiCallAction.remoteIpDetails.organization.asnOrg</p> </li> <li> <p>service.action.awsApiCallAction.serviceName</p> </li> <li> <p>service.action.dnsRequestAction.domain</p> </li> <li> <p>service.action.networkConnectionAction.blocked</p> </li> <li> <p>service.action.networkConnectionAction.connectionDirection</p> </li> <li> <p>service.action.networkConnectionAction.localPortDetails.port</p> </li> <li> <p>service.action.networkConnectionAction.protocol</p> </li> <li> <p>service.action.networkConnectionAction.localIpDetails.ipAddressV4</p> </li> <li> <p>service.action.networkConnectionAction.remoteIpDetails.city.cityName</p> </li> <li> <p>service.action.networkConnectionAction.remoteIpDetails.country.countryName</p> </li> <li> <p>service.action.networkConnectionAction.remoteIpDetails.ipAddressV4</p> </li> <li> <p>service.action.networkConnectionAction.remoteIpDetails.organization.asn</p> </li> <li> <p>service.action.networkConnectionAction.remoteIpDetails.organization.asnOrg</p> </li> <li> <p>service.action.networkConnectionAction.remotePortDetails.port</p> </li> <li> <p>service.additionalInfo.threatListName</p> </li> <li> <p>resource.s3BucketDetails.publicAccess.effectivePermissions</p> </li> <li> <p>resource.s3BucketDetails.name</p> </li> <li> <p>resource.s3BucketDetails.tags.key</p> </li> <li> <p>resource.s3BucketDetails.tags.value</p> </li> <li> <p>resource.s3BucketDetails.type</p> </li> <li> <p>service.resourceRole</p> </li> <li> <p>severity</p> </li> <li> <p>type</p> </li> <li> <p>updatedAt</p> <p>Type: ISO 8601 string format: YYYY-MM-DDTHH:MM:SS.SSSZ or YYYY-MM-DDTHH:MM:SSZ depending on whether the value contains milliseconds.</p> </li> </ul>',
    ),
  ),
  'ClientToken?': type(ClientTokenSchema).and(
    type('unknown').describe('The idempotency token for the create request.'),
  ),
  'Tags?': type(TagMapSchema).and(
    type('unknown').describe('The tags to be added to a new filter resource.'),
  ),
}).configure({ ref: 'CreateFilterRequest' })

export type CreateFilterRequest = typeof CreateFilterRequestSchema.infer

export const CreateIPSetRequestSchema = type({
  Name: type(NameSchema).and(
    type('unknown').describe(
      '<p>The user-friendly name to identify the IPSet.</p> <p> Allowed characters are alphanumeric, whitespace, dash (-), and underscores (_).</p>',
    ),
  ),
  Format: type(IpSetFormatSchema).and(
    type('unknown').describe('The format of the file that contains the IPSet.'),
  ),
  Location: type(LocationSchema).and(
    type('unknown').describe('The URI of the file that contains the IPSet. '),
  ),
  Activate: type(BooleanSchema).and(
    type('unknown').describe(
      'A Boolean value that indicates whether GuardDuty is to start using the uploaded IPSet.',
    ),
  ),
  'ClientToken?': type(ClientTokenSchema).and(
    type('unknown').describe('The idempotency token for the create request.'),
  ),
  'Tags?': type(TagMapSchema).and(
    type('unknown').describe('The tags to be added to a new IP set resource.'),
  ),
}).configure({ ref: 'CreateIPSetRequest' })

export type CreateIPSetRequest = typeof CreateIPSetRequestSchema.infer

export const CreateMembersRequestSchema = type({
  AccountDetails: type(AccountDetailsSchema).and(
    type('unknown').describe(
      'A list of account ID and email address pairs of the accounts that you want to associate with the GuardDuty administrator account.',
    ),
  ),
}).configure({ ref: 'CreateMembersRequest' })

export type CreateMembersRequest = typeof CreateMembersRequestSchema.infer

export const CreatePublishingDestinationRequestSchema = type({
  DestinationType: type(DestinationTypeSchema).and(
    type('unknown').describe(
      'The type of resource for the publishing destination. Currently only Amazon S3 buckets are supported.',
    ),
  ),
  DestinationProperties: type(DestinationPropertiesSchema).and(
    type('unknown').describe(
      'The properties of the publishing destination, including the ARNs for the destination and the KMS key used for encryption.',
    ),
  ),
  'ClientToken?': type(ClientTokenSchema).and(
    type('unknown').describe('The idempotency token for the request.'),
  ),
}).configure({ ref: 'CreatePublishingDestinationRequest' })

export type CreatePublishingDestinationRequest =
  typeof CreatePublishingDestinationRequestSchema.infer

export const FindingTypesSchema = type(type(FindingTypeSchema).array())
  .and(type('0 <= unknown[] <= 50'))
  .configure({ ref: 'FindingTypes' })

export type FindingTypes = typeof FindingTypesSchema.infer

export const CreateSampleFindingsRequestSchema = type({
  'FindingTypes?': type(FindingTypesSchema).and(
    type('unknown').describe('The types of sample findings to generate.'),
  ),
}).configure({ ref: 'CreateSampleFindingsRequest' })

export type CreateSampleFindingsRequest = typeof CreateSampleFindingsRequestSchema.infer

export const CreateThreatIntelSetRequestSchema = type({
  Name: type(NameSchema).and(
    type('unknown').describe(
      'A user-friendly ThreatIntelSet name displayed in all findings that are generated by activity that involves IP addresses included in this ThreatIntelSet.',
    ),
  ),
  Format: type(ThreatIntelSetFormatSchema).and(
    type('unknown').describe('The format of the file that contains the ThreatIntelSet.'),
  ),
  Location: type(LocationSchema).and(
    type('unknown').describe('The URI of the file that contains the ThreatIntelSet. '),
  ),
  Activate: type(BooleanSchema).and(
    type('unknown').describe(
      'A Boolean value that indicates whether GuardDuty is to start using the uploaded ThreatIntelSet.',
    ),
  ),
  'ClientToken?': type(ClientTokenSchema).and(
    type('unknown').describe('The idempotency token for the create request.'),
  ),
  'Tags?': type(TagMapSchema).and(
    type('unknown').describe('The tags to be added to a new threat list resource.'),
  ),
}).configure({ ref: 'CreateThreatIntelSetRequest' })

export type CreateThreatIntelSetRequest = typeof CreateThreatIntelSetRequestSchema.infer

export const DeclineInvitationsRequestSchema = type({
  AccountIds: type(AccountIdsSchema).and(
    type('unknown').describe(
      'A list of account IDs of the Amazon Web Services accounts that sent invitations to the current member account that you want to decline invitations from.',
    ),
  ),
}).configure({ ref: 'DeclineInvitationsRequest' })

export type DeclineInvitationsRequest = typeof DeclineInvitationsRequestSchema.infer

export const DeleteDetectorRequestSchema = type({}).configure({ ref: 'DeleteDetectorRequest' })

export type DeleteDetectorRequest = typeof DeleteDetectorRequestSchema.infer

export const DeleteFilterRequestSchema = type({}).configure({ ref: 'DeleteFilterRequest' })

export type DeleteFilterRequest = typeof DeleteFilterRequestSchema.infer

export const DeleteIPSetRequestSchema = type({}).configure({ ref: 'DeleteIPSetRequest' })

export type DeleteIPSetRequest = typeof DeleteIPSetRequestSchema.infer

export const DeleteInvitationsRequestSchema = type({
  AccountIds: type(AccountIdsSchema).and(
    type('unknown').describe(
      'A list of account IDs of the Amazon Web Services accounts that sent invitations to the current member account that you want to delete invitations from.',
    ),
  ),
}).configure({ ref: 'DeleteInvitationsRequest' })

export type DeleteInvitationsRequest = typeof DeleteInvitationsRequestSchema.infer

export const DeleteMembersRequestSchema = type({
  AccountIds: type(AccountIdsSchema).and(
    type('unknown').describe(
      'A list of account IDs of the GuardDuty member accounts that you want to delete.',
    ),
  ),
}).configure({ ref: 'DeleteMembersRequest' })

export type DeleteMembersRequest = typeof DeleteMembersRequestSchema.infer

export const DeletePublishingDestinationRequestSchema = type({}).configure({
  ref: 'DeletePublishingDestinationRequest',
})

export type DeletePublishingDestinationRequest =
  typeof DeletePublishingDestinationRequestSchema.infer

export const DeleteThreatIntelSetRequestSchema = type({}).configure({
  ref: 'DeleteThreatIntelSetRequest',
})

export type DeleteThreatIntelSetRequest = typeof DeleteThreatIntelSetRequestSchema.infer

export const IntegerValueWithMaxSchema = type(
  'number.integer >= 1 & number.integer <= 50',
).configure({ ref: 'IntegerValueWithMax' })

export type IntegerValueWithMax = typeof IntegerValueWithMaxSchema.infer

export const FilterCriteriaSchema = type({
  'FilterCriterion?': type(FilterCriterionListSchema).and(
    type('unknown').describe(
      'Represents a condition that when matched will be added to the response of the operation.',
    ),
  ),
})
  .describe('Represents the criteria to be used in the filter for describing scan entries.')
  .configure({ ref: 'FilterCriteria' })

export type FilterCriteria = typeof FilterCriteriaSchema.infer

export const SortCriteriaSchema = type({
  'AttributeName?': type(StringSchema).and(
    type('unknown').describe(
      'Represents the finding attribute, such as <code>accountId</code>, that sorts the findings.',
    ),
  ),
  'OrderBy?': type(OrderBySchema).and(
    type('unknown').describe('The order by which the sorted findings are to be displayed.'),
  ),
})
  .describe('Contains information about the criteria used for sorting findings.')
  .configure({ ref: 'SortCriteria' })

export type SortCriteria = typeof SortCriteriaSchema.infer

export const DescribeMalwareScansRequestSchema = type({
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      'You can use this parameter when paginating results. Set the value of this parameter to null on your first call to the list action. For subsequent calls to the action, fill nextToken in the request with the value of NextToken from the previous response to continue listing data.',
    ),
  ),
  'MaxResults?': type(IntegerValueWithMaxSchema).and(
    type('unknown').describe(
      'You can use this parameter to indicate the maximum number of items that you want in the response. The default value is 50. The maximum value is 50.',
    ),
  ),
  'FilterCriteria?': type(FilterCriteriaSchema).and(
    type('unknown').describe(
      'Represents the criteria to be used in the filter for describing scan entries.',
    ),
  ),
  'SortCriteria?': type(SortCriteriaSchema).and(
    type('unknown').describe(
      'Represents the criteria used for sorting scan entries. The <a href="https://docs.aws.amazon.com/guardduty/latest/APIReference/API_SortCriteria.html#guardduty-Type-SortCriteria-attributeName"> <code>attributeName</code> </a> is required and it must be <code>scanStartTime</code>.',
    ),
  ),
}).configure({ ref: 'DescribeMalwareScansRequest' })

export type DescribeMalwareScansRequest = typeof DescribeMalwareScansRequestSchema.infer

export const MaxResultsSchema = type('number.integer >= 1 & number.integer <= 50').configure({
  ref: 'MaxResults',
})

export type MaxResults = typeof MaxResultsSchema.infer

export const DescribeOrganizationConfigurationRequestSchema = type({}).configure({
  ref: 'DescribeOrganizationConfigurationRequest',
})

export type DescribeOrganizationConfigurationRequest =
  typeof DescribeOrganizationConfigurationRequestSchema.infer

export const DescribePublishingDestinationRequestSchema = type({}).configure({
  ref: 'DescribePublishingDestinationRequest',
})

export type DescribePublishingDestinationRequest =
  typeof DescribePublishingDestinationRequestSchema.infer

export const DisableOrganizationAdminAccountRequestSchema = type({
  AdminAccountId: type(StringSchema).and(
    type('unknown').describe(
      'The Amazon Web Services Account ID for the organizations account to be disabled as a GuardDuty delegated administrator.',
    ),
  ),
}).configure({ ref: 'DisableOrganizationAdminAccountRequest' })

export type DisableOrganizationAdminAccountRequest =
  typeof DisableOrganizationAdminAccountRequestSchema.infer

export const DisassociateFromAdministratorAccountRequestSchema = type({}).configure({
  ref: 'DisassociateFromAdministratorAccountRequest',
})

export type DisassociateFromAdministratorAccountRequest =
  typeof DisassociateFromAdministratorAccountRequestSchema.infer

export const DisassociateFromMasterAccountRequestSchema = type({})
  .describe('This input is deprecated, use DisassociateFromAdministratorAccountRequest instead')
  .configure({ ref: 'DisassociateFromMasterAccountRequest' })

export type DisassociateFromMasterAccountRequest =
  typeof DisassociateFromMasterAccountRequestSchema.infer

export const DisassociateMembersRequestSchema = type({
  AccountIds: type(AccountIdsSchema).and(
    type('unknown').describe(
      'A list of account IDs of the GuardDuty member accounts that you want to disassociate from the administrator account.',
    ),
  ),
}).configure({ ref: 'DisassociateMembersRequest' })

export type DisassociateMembersRequest = typeof DisassociateMembersRequestSchema.infer

export const EnableOrganizationAdminAccountRequestSchema = type({
  AdminAccountId: type(StringSchema).and(
    type('unknown').describe(
      'The Amazon Web Services Account ID for the organization account to be enabled as a GuardDuty delegated administrator.',
    ),
  ),
}).configure({ ref: 'EnableOrganizationAdminAccountRequest' })

export type EnableOrganizationAdminAccountRequest =
  typeof EnableOrganizationAdminAccountRequestSchema.infer

export const FeedbackSchema = type("'USEFUL' | 'NOT_USEFUL'").configure({ ref: 'Feedback' })

export type Feedback = typeof FeedbackSchema.infer

export const FindingStatisticTypesSchema = type(type(FindingStatisticTypeSchema).array())
  .and(type('0 <= unknown[] <= 10'))
  .configure({ ref: 'FindingStatisticTypes' })

export type FindingStatisticTypes = typeof FindingStatisticTypesSchema.infer

export const GetAdministratorAccountRequestSchema = type({}).configure({
  ref: 'GetAdministratorAccountRequest',
})

export type GetAdministratorAccountRequest = typeof GetAdministratorAccountRequestSchema.infer

export const GetCoverageStatisticsRequestSchema = type({
  'FilterCriteria?': type(CoverageFilterCriteriaSchema).and(
    type('unknown').describe('Represents the criteria used to filter the coverage statistics'),
  ),
  StatisticsType: type(CoverageStatisticsTypeListSchema).and(
    type('unknown').describe(
      'Represents the statistics type used to aggregate the coverage details.',
    ),
  ),
}).configure({ ref: 'GetCoverageStatisticsRequest' })

export type GetCoverageStatisticsRequest = typeof GetCoverageStatisticsRequestSchema.infer

export const GetDetectorRequestSchema = type({}).configure({ ref: 'GetDetectorRequest' })

export type GetDetectorRequest = typeof GetDetectorRequestSchema.infer

export const GetFilterRequestSchema = type({}).configure({ ref: 'GetFilterRequest' })

export type GetFilterRequest = typeof GetFilterRequestSchema.infer

export const GetFindingsRequestSchema = type({
  FindingIds: type(FindingIdsSchema).and(
    type('unknown').describe('The IDs of the findings that you want to retrieve.'),
  ),
  'SortCriteria?': type(SortCriteriaSchema).and(
    type('unknown').describe('Represents the criteria used for sorting findings.'),
  ),
}).configure({ ref: 'GetFindingsRequest' })

export type GetFindingsRequest = typeof GetFindingsRequestSchema.infer

export const GetFindingsStatisticsRequestSchema = type({
  FindingStatisticTypes: type(FindingStatisticTypesSchema).and(
    type('unknown').describe('The types of finding statistics to retrieve.'),
  ),
  'FindingCriteria?': type(FindingCriteriaSchema).and(
    type('unknown').describe('Represents the criteria that is used for querying findings.'),
  ),
}).configure({ ref: 'GetFindingsStatisticsRequest' })

export type GetFindingsStatisticsRequest = typeof GetFindingsStatisticsRequestSchema.infer

export const GetIPSetRequestSchema = type({}).configure({ ref: 'GetIPSetRequest' })

export type GetIPSetRequest = typeof GetIPSetRequestSchema.infer

export const GetInvitationsCountRequestSchema = type({}).configure({
  ref: 'GetInvitationsCountRequest',
})

export type GetInvitationsCountRequest = typeof GetInvitationsCountRequestSchema.infer

export const GetMalwareScanSettingsRequestSchema = type({}).configure({
  ref: 'GetMalwareScanSettingsRequest',
})

export type GetMalwareScanSettingsRequest = typeof GetMalwareScanSettingsRequestSchema.infer

export const GetMasterAccountRequestSchema = type({})
  .describe('This input is deprecated, use GetAdministratorAccountRequest instead')
  .configure({ ref: 'GetMasterAccountRequest' })

export type GetMasterAccountRequest = typeof GetMasterAccountRequestSchema.infer

export const GetMemberDetectorsRequestSchema = type({
  AccountIds: type(AccountIdsSchema).and(
    type('unknown').describe('The account ID of the member account.'),
  ),
}).configure({ ref: 'GetMemberDetectorsRequest' })

export type GetMemberDetectorsRequest = typeof GetMemberDetectorsRequestSchema.infer

export const GetMembersRequestSchema = type({
  AccountIds: type(AccountIdsSchema).and(
    type('unknown').describe(
      'A list of account IDs of the GuardDuty member accounts that you want to describe.',
    ),
  ),
}).configure({ ref: 'GetMembersRequest' })

export type GetMembersRequest = typeof GetMembersRequestSchema.infer

export const GetRemainingFreeTrialDaysRequestSchema = type({
  'AccountIds?': type(AccountIdsSchema).and(
    type('unknown').describe('A list of account identifiers of the GuardDuty member account.'),
  ),
}).configure({ ref: 'GetRemainingFreeTrialDaysRequest' })

export type GetRemainingFreeTrialDaysRequest = typeof GetRemainingFreeTrialDaysRequestSchema.infer

export const GetThreatIntelSetRequestSchema = type({}).configure({
  ref: 'GetThreatIntelSetRequest',
})

export type GetThreatIntelSetRequest = typeof GetThreatIntelSetRequestSchema.infer

export const UsageStatisticTypeSchema = type(
  "'SUM_BY_ACCOUNT' | 'SUM_BY_DATA_SOURCE' | 'SUM_BY_RESOURCE' | 'TOP_RESOURCES' | 'SUM_BY_FEATURES'",
).configure({ ref: 'UsageStatisticType' })

export type UsageStatisticType = typeof UsageStatisticTypeSchema.infer

export const UsageCriteriaSchema = type({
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
})
  .describe('Contains information about the criteria used to query usage statistics.')
  .configure({ ref: 'UsageCriteria' })

export type UsageCriteria = typeof UsageCriteriaSchema.infer

export const GetUsageStatisticsRequestSchema = type({
  UsageStatisticType: type(UsageStatisticTypeSchema).and(
    type('unknown').describe('The type of usage statistics to retrieve.'),
  ),
  UsageCriteria: type(UsageCriteriaSchema).and(
    type('unknown').describe('Represents the criteria used for querying usage.'),
  ),
  'Unit?': type(StringSchema).and(
    type('unknown').describe(
      'The currency unit you would like to view your usage statistics in. Current valid values are USD.',
    ),
  ),
  'MaxResults?': type(MaxResultsSchema).and(
    type('unknown').describe('The maximum number of results to return in the response.'),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      'A token to use for paginating results that are returned in the response. Set the value of this parameter to null for the first request to a list action. For subsequent calls, use the NextToken value returned from the previous request to continue listing results after the first page.',
    ),
  ),
}).configure({ ref: 'GetUsageStatisticsRequest' })

export type GetUsageStatisticsRequest = typeof GetUsageStatisticsRequestSchema.infer

export const GuardDutyArnSchema = type('string')
  .and(
    /^arn:[A-Za-z_.-]{1,20}:guardduty:[A-Za-z0-9_\/.-]{0,63}:\d+:detector\/[A-Za-z0-9_\/.-]{32,264}$/,
  )
  .configure({ ref: 'GuardDutyArn' })

export type GuardDutyArn = typeof GuardDutyArnSchema.infer

export const InviteMembersRequestSchema = type({
  AccountIds: type(AccountIdsSchema).and(
    type('unknown').describe(
      'A list of account IDs of the accounts that you want to invite to GuardDuty as members.',
    ),
  ),
  'DisableEmailNotification?': type(BooleanSchema).and(
    type('unknown').describe(
      'A Boolean value that specifies whether you want to disable email notification to the accounts that you are inviting to GuardDuty as members.',
    ),
  ),
  'Message?': type(StringSchema).and(
    type('unknown').describe(
      "The invitation message that you want to send to the accounts that you're inviting to GuardDuty as members.",
    ),
  ),
}).configure({ ref: 'InviteMembersRequest' })

export type InviteMembersRequest = typeof InviteMembersRequestSchema.infer

export const ListCoverageRequestSchema = type({
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      'A token to use for paginating results that are returned in the response. Set the value of this parameter to null for the first request to a list action. For subsequent calls, use the NextToken value returned from the previous request to continue listing results after the first page.',
    ),
  ),
  'MaxResults?': type(MaxResultsSchema).and(
    type('unknown').describe('The maximum number of results to return in the response.'),
  ),
  'FilterCriteria?': type(CoverageFilterCriteriaSchema).and(
    type('unknown').describe('Represents the criteria used to filter the coverage details.'),
  ),
  'SortCriteria?': type(CoverageSortCriteriaSchema).and(
    type('unknown').describe('Represents the criteria used to sort the coverage details.'),
  ),
}).configure({ ref: 'ListCoverageRequest' })

export type ListCoverageRequest = typeof ListCoverageRequestSchema.infer

export const ListDetectorsRequestSchema = type({}).configure({ ref: 'ListDetectorsRequest' })

export type ListDetectorsRequest = typeof ListDetectorsRequestSchema.infer

export const ListFiltersRequestSchema = type({}).configure({ ref: 'ListFiltersRequest' })

export type ListFiltersRequest = typeof ListFiltersRequestSchema.infer

export const ListFindingsRequestSchema = type({
  'FindingCriteria?': type(FindingCriteriaSchema).and(
    type('unknown').describe(
      "<p>Represents the criteria used for querying findings. Valid values include:</p> <ul> <li> <p>JSON field name</p> </li> <li> <p>accountId</p> </li> <li> <p>region</p> </li> <li> <p>confidence</p> </li> <li> <p>id</p> </li> <li> <p>resource.accessKeyDetails.accessKeyId</p> </li> <li> <p>resource.accessKeyDetails.principalId</p> </li> <li> <p>resource.accessKeyDetails.userName</p> </li> <li> <p>resource.accessKeyDetails.userType</p> </li> <li> <p>resource.instanceDetails.iamInstanceProfile.id</p> </li> <li> <p>resource.instanceDetails.imageId</p> </li> <li> <p>resource.instanceDetails.instanceId</p> </li> <li> <p>resource.instanceDetails.networkInterfaces.ipv6Addresses</p> </li> <li> <p>resource.instanceDetails.networkInterfaces.privateIpAddresses.privateIpAddress</p> </li> <li> <p>resource.instanceDetails.networkInterfaces.publicDnsName</p> </li> <li> <p>resource.instanceDetails.networkInterfaces.publicIp</p> </li> <li> <p>resource.instanceDetails.networkInterfaces.securityGroups.groupId</p> </li> <li> <p>resource.instanceDetails.networkInterfaces.securityGroups.groupName</p> </li> <li> <p>resource.instanceDetails.networkInterfaces.subnetId</p> </li> <li> <p>resource.instanceDetails.networkInterfaces.vpcId</p> </li> <li> <p>resource.instanceDetails.tags.key</p> </li> <li> <p>resource.instanceDetails.tags.value</p> </li> <li> <p>resource.resourceType</p> </li> <li> <p>service.action.actionType</p> </li> <li> <p>service.action.awsApiCallAction.api</p> </li> <li> <p>service.action.awsApiCallAction.callerType</p> </li> <li> <p>service.action.awsApiCallAction.remoteIpDetails.city.cityName</p> </li> <li> <p>service.action.awsApiCallAction.remoteIpDetails.country.countryName</p> </li> <li> <p>service.action.awsApiCallAction.remoteIpDetails.ipAddressV4</p> </li> <li> <p>service.action.awsApiCallAction.remoteIpDetails.organization.asn</p> </li> <li> <p>service.action.awsApiCallAction.remoteIpDetails.organization.asnOrg</p> </li> <li> <p>service.action.awsApiCallAction.serviceName</p> </li> <li> <p>service.action.dnsRequestAction.domain</p> </li> <li> <p>service.action.networkConnectionAction.blocked</p> </li> <li> <p>service.action.networkConnectionAction.connectionDirection</p> </li> <li> <p>service.action.networkConnectionAction.localPortDetails.port</p> </li> <li> <p>service.action.networkConnectionAction.protocol</p> </li> <li> <p>service.action.networkConnectionAction.remoteIpDetails.country.countryName</p> </li> <li> <p>service.action.networkConnectionAction.remoteIpDetails.ipAddressV4</p> </li> <li> <p>service.action.networkConnectionAction.remoteIpDetails.organization.asn</p> </li> <li> <p>service.action.networkConnectionAction.remoteIpDetails.organization.asnOrg</p> </li> <li> <p>service.action.networkConnectionAction.remotePortDetails.port</p> </li> <li> <p>service.additionalInfo.threatListName</p> </li> <li> <p>service.archived</p> <p>When this attribute is set to 'true', only archived findings are listed. When it's set to 'false', only unarchived findings are listed. When this attribute is not set, all existing findings are listed.</p> </li> <li> <p>service.resourceRole</p> </li> <li> <p>severity</p> </li> <li> <p>type</p> </li> <li> <p>updatedAt</p> <p>Type: Timestamp in Unix Epoch millisecond format: 1486685375000</p> </li> </ul>",
    ),
  ),
  'SortCriteria?': type(SortCriteriaSchema).and(
    type('unknown').describe('Represents the criteria used for sorting findings.'),
  ),
  'MaxResults?': type(MaxResultsSchema).and(
    type('unknown').describe(
      'You can use this parameter to indicate the maximum number of items you want in the response. The default value is 50. The maximum value is 50.',
    ),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      'You can use this parameter when paginating results. Set the value of this parameter to null on your first call to the list action. For subsequent calls to the action, fill nextToken in the request with the value of NextToken from the previous response to continue listing data.',
    ),
  ),
}).configure({ ref: 'ListFindingsRequest' })

export type ListFindingsRequest = typeof ListFindingsRequestSchema.infer

export const ListIPSetsRequestSchema = type({}).configure({ ref: 'ListIPSetsRequest' })

export type ListIPSetsRequest = typeof ListIPSetsRequestSchema.infer

export const ListInvitationsRequestSchema = type({}).configure({ ref: 'ListInvitationsRequest' })

export type ListInvitationsRequest = typeof ListInvitationsRequestSchema.infer

export const ListMembersRequestSchema = type({}).configure({ ref: 'ListMembersRequest' })

export type ListMembersRequest = typeof ListMembersRequestSchema.infer

export const ListOrganizationAdminAccountsRequestSchema = type({}).configure({
  ref: 'ListOrganizationAdminAccountsRequest',
})

export type ListOrganizationAdminAccountsRequest =
  typeof ListOrganizationAdminAccountsRequestSchema.infer

export const ListPublishingDestinationsRequestSchema = type({}).configure({
  ref: 'ListPublishingDestinationsRequest',
})

export type ListPublishingDestinationsRequest = typeof ListPublishingDestinationsRequestSchema.infer

export const ListTagsForResourceRequestSchema = type({}).configure({
  ref: 'ListTagsForResourceRequest',
})

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequestSchema.infer

export const ListThreatIntelSetsRequestSchema = type({}).configure({
  ref: 'ListThreatIntelSetsRequest',
})

export type ListThreatIntelSetsRequest = typeof ListThreatIntelSetsRequestSchema.infer

export const MemberFeaturesConfigurationsSchema = type(MemberFeaturesConfigurationSchema)
  .array()
  .configure({ ref: 'MemberFeaturesConfigurations' })

export type MemberFeaturesConfigurations = typeof MemberFeaturesConfigurationsSchema.infer

export const OrganizationDataSourceConfigurationsSchema = type({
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
})
  .describe(
    'An object that contains information on which data sources will be configured to be automatically enabled for new members within the organization.',
  )
  .configure({ ref: 'OrganizationDataSourceConfigurations' })

export type OrganizationDataSourceConfigurations =
  typeof OrganizationDataSourceConfigurationsSchema.infer

export const OrganizationFeaturesConfigurationsSchema = type(OrganizationFeatureConfigurationSchema)
  .array()
  .configure({ ref: 'OrganizationFeaturesConfigurations' })

export type OrganizationFeaturesConfigurations =
  typeof OrganizationFeaturesConfigurationsSchema.infer

export const ScanCriterionKeySchema = type("'EC2_INSTANCE_TAG'")
  .describe(
    'An enum value representing possible resource properties to match with given scan condition.',
  )
  .configure({ ref: 'ScanCriterionKey' })

export type ScanCriterionKey = typeof ScanCriterionKeySchema.infer

export const StartMonitoringMembersRequestSchema = type({
  AccountIds: type(AccountIdsSchema).and(
    type('unknown').describe(
      'A list of account IDs of the GuardDuty member accounts to start monitoring.',
    ),
  ),
}).configure({ ref: 'StartMonitoringMembersRequest' })

export type StartMonitoringMembersRequest = typeof StartMonitoringMembersRequestSchema.infer

export const StopMonitoringMembersRequestSchema = type({
  AccountIds: type(AccountIdsSchema).and(
    type('unknown').describe('A list of account IDs for the member accounts to stop monitoring.'),
  ),
}).configure({ ref: 'StopMonitoringMembersRequest' })

export type StopMonitoringMembersRequest = typeof StopMonitoringMembersRequestSchema.infer

export const TagKeyListSchema = type(type(TagKeySchema).array())
  .and(type('1 <= unknown[] <= 200'))
  .configure({ ref: 'TagKeyList' })

export type TagKeyList = typeof TagKeyListSchema.infer

export const TagResourceRequestSchema = type({
  Tags: type(TagMapSchema).and(type('unknown').describe('The tags to be added to a resource.')),
}).configure({ ref: 'TagResourceRequest' })

export type TagResourceRequest = typeof TagResourceRequestSchema.infer

export const UnarchiveFindingsRequestSchema = type({
  FindingIds: type(FindingIdsSchema).and(
    type('unknown').describe('The IDs of the findings to unarchive.'),
  ),
}).configure({ ref: 'UnarchiveFindingsRequest' })

export type UnarchiveFindingsRequest = typeof UnarchiveFindingsRequestSchema.infer

export const UntagResourceRequestSchema = type({}).configure({ ref: 'UntagResourceRequest' })

export type UntagResourceRequest = typeof UntagResourceRequestSchema.infer

export const UpdateDetectorRequestSchema = type({
  'Enable?': type(BooleanSchema).and(
    type('unknown').describe('Specifies whether the detector is enabled or not enabled.'),
  ),
  'FindingPublishingFrequency?': type(FindingPublishingFrequencySchema).and(
    type('unknown').describe(
      'An enum value that specifies how frequently findings are exported, such as to CloudWatch Events.',
    ),
  ),
  'DataSources?': type(DataSourceConfigurationsSchema).and(
    type('unknown').describe(
      '<p>Describes which data sources will be updated.</p> <p>There might be regional differences because some data sources might not be available in all the Amazon Web Services Regions where GuardDuty is presently supported. For more information, see <a href="https://docs.aws.amazon.com/guardduty/latest/ug/guardduty_regions.html">Regions and endpoints</a>.</p>This parameter is deprecated, use Features instead',
    ),
  ),
  'Features?': type(DetectorFeatureConfigurationsSchema).and(
    type('unknown').describe('Provides the features that will be updated for the detector.'),
  ),
}).configure({ ref: 'UpdateDetectorRequest' })

export type UpdateDetectorRequest = typeof UpdateDetectorRequestSchema.infer

export const UpdateFilterRequestSchema = type({
  'Description?': type(FilterDescriptionSchema).and(
    type('unknown').describe(
      'The description of the filter. Valid characters include alphanumeric characters, and special characters such as hyphen, period, colon, underscore, parentheses (<code>{ }</code>, <code>[ ]</code>, and <code>( )</code>), forward slash, horizontal tab, vertical tab, newline, form feed, return, and whitespace.',
    ),
  ),
  'Action?': type(FilterActionSchema).and(
    type('unknown').describe(
      'Specifies the action that is to be applied to the findings that match the filter.',
    ),
  ),
  'Rank?': type(FilterRankSchema).and(
    type('unknown').describe(
      'Specifies the position of the filter in the list of current filters. Also specifies the order in which this filter is applied to the findings.',
    ),
  ),
  'FindingCriteria?': type(FindingCriteriaSchema).and(
    type('unknown').describe(
      'Represents the criteria to be used in the filter for querying findings.',
    ),
  ),
}).configure({ ref: 'UpdateFilterRequest' })

export type UpdateFilterRequest = typeof UpdateFilterRequestSchema.infer

export const UpdateFindingsFeedbackRequestSchema = type({
  FindingIds: type(FindingIdsSchema).and(
    type('unknown').describe(
      'The IDs of the findings that you want to mark as useful or not useful.',
    ),
  ),
  Feedback: type(FeedbackSchema).and(type('unknown').describe('The feedback for the finding.')),
  'Comments?': type(StringSchema).and(
    type('unknown').describe('Additional feedback about the GuardDuty findings.'),
  ),
}).configure({ ref: 'UpdateFindingsFeedbackRequest' })

export type UpdateFindingsFeedbackRequest = typeof UpdateFindingsFeedbackRequestSchema.infer

export const UpdateIPSetRequestSchema = type({
  'Name?': type(NameSchema).and(
    type('unknown').describe('The unique ID that specifies the IPSet that you want to update.'),
  ),
  'Location?': type(LocationSchema).and(
    type('unknown').describe('The updated URI of the file that contains the IPSet. '),
  ),
  'Activate?': type(BooleanSchema).and(
    type('unknown').describe(
      'The updated Boolean value that specifies whether the IPSet is active or not.',
    ),
  ),
}).configure({ ref: 'UpdateIPSetRequest' })

export type UpdateIPSetRequest = typeof UpdateIPSetRequestSchema.infer

export const UpdateMalwareScanSettingsRequestSchema = type({
  'ScanResourceCriteria?': type(ScanResourceCriteriaSchema).and(
    type('unknown').describe(
      'Represents the criteria to be used in the filter for selecting resources to scan.',
    ),
  ),
  'EbsSnapshotPreservation?': type(EbsSnapshotPreservationSchema).and(
    type('unknown').describe('An enum value representing possible snapshot preservation settings.'),
  ),
}).configure({ ref: 'UpdateMalwareScanSettingsRequest' })

export type UpdateMalwareScanSettingsRequest = typeof UpdateMalwareScanSettingsRequestSchema.infer

export const UpdateMemberDetectorsRequestSchema = type({
  AccountIds: type(AccountIdsSchema).and(
    type('unknown').describe('A list of member account IDs to be updated.'),
  ),
  'DataSources?': type(DataSourceConfigurationsSchema).and(
    type('unknown').describe(
      'Describes which data sources will be updated.This parameter is deprecated, use Features instead',
    ),
  ),
  'Features?': type(MemberFeaturesConfigurationsSchema).and(
    type('unknown').describe(
      'A list of features that will be updated for the specified member accounts.',
    ),
  ),
}).configure({ ref: 'UpdateMemberDetectorsRequest' })

export type UpdateMemberDetectorsRequest = typeof UpdateMemberDetectorsRequestSchema.infer

export const UpdateOrganizationConfigurationRequestSchema = type({
  'AutoEnable?': type(BooleanSchema).and(
    type('unknown').describe(
      '<p>Indicates whether to automatically enable member accounts in the organization.</p> <p>Even though this is still supported, we recommend using <code>AutoEnableOrganizationMembers</code> to achieve the similar results.</p>This field is deprecated, use AutoEnableOrganizationMembers instead',
    ),
  ),
  'DataSources?': type(OrganizationDataSourceConfigurationsSchema).and(
    type('unknown').describe(
      'Describes which data sources will be updated.This parameter is deprecated, use Features instead',
    ),
  ),
  'Features?': type(OrganizationFeaturesConfigurationsSchema).and(
    type('unknown').describe('A list of features that will be configured for the organization.'),
  ),
  'AutoEnableOrganizationMembers?': type(AutoEnableMembersSchema).and(
    type('unknown').describe(
      '<p>Indicates the auto-enablement configuration of GuardDuty for the member accounts in the organization. </p> <ul> <li> <p> <code>NEW</code>: Indicates that when a new account joins the organization, they will have GuardDuty enabled automatically. </p> </li> <li> <p> <code>ALL</code>: Indicates that all accounts in the Amazon Web Services Organization have GuardDuty enabled automatically. This includes <code>NEW</code> accounts that join the organization and accounts that may have been suspended or removed from the organization in GuardDuty.</p> </li> <li> <p> <code>NONE</code>: Indicates that GuardDuty will not be automatically enabled for any accounts in the organization. GuardDuty must be managed for each account individually by the administrator.</p> </li> </ul>',
    ),
  ),
}).configure({ ref: 'UpdateOrganizationConfigurationRequest' })

export type UpdateOrganizationConfigurationRequest =
  typeof UpdateOrganizationConfigurationRequestSchema.infer

export const UpdatePublishingDestinationRequestSchema = type({
  'DestinationProperties?': type(DestinationPropertiesSchema).and(
    type('unknown').describe(
      'A <code>DestinationProperties</code> object that includes the <code>DestinationArn</code> and <code>KmsKeyArn</code> of the publishing destination.',
    ),
  ),
}).configure({ ref: 'UpdatePublishingDestinationRequest' })

export type UpdatePublishingDestinationRequest =
  typeof UpdatePublishingDestinationRequestSchema.infer

export const UpdateThreatIntelSetRequestSchema = type({
  'Name?': type(NameSchema).and(
    type('unknown').describe(
      'The unique ID that specifies the ThreatIntelSet that you want to update.',
    ),
  ),
  'Location?': type(LocationSchema).and(
    type('unknown').describe('The updated URI of the file that contains the ThreateIntelSet.'),
  ),
  'Activate?': type(BooleanSchema).and(
    type('unknown').describe(
      'The updated Boolean value that specifies whether the ThreateIntelSet is active or not.',
    ),
  ),
}).configure({ ref: 'UpdateThreatIntelSetRequest' })

export type UpdateThreatIntelSetRequest = typeof UpdateThreatIntelSetRequestSchema.infer

export const XAmzContentSha256ParamsSchema = resolver(type('string'))
export const XAmzDateParamsSchema = resolver(type('string'))
export const XAmzAlgorithmParamsSchema = resolver(type('string'))
export const XAmzCredentialParamsSchema = resolver(type('string'))
export const XAmzSecurityTokenParamsSchema = resolver(type('string'))
export const XAmzSignatureParamsSchema = resolver(type('string'))
export const XAmzSignedHeadersParamsSchema = resolver(type('string'))

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
