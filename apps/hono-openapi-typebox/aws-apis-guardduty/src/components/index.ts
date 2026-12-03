import { resolver, validator } from 'hono-openapi'
import { Type, type Static, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const AcceptAdministratorInvitationResponseSchema = Type.Object(
  {},
  { ref: 'AcceptAdministratorInvitationResponse' },
)

export type AcceptAdministratorInvitationResponse = Static<
  typeof AcceptAdministratorInvitationResponseSchema
>

export const BadRequestExceptionSchema = Type.Any({ ref: 'BadRequestException' })

export type BadRequestException = Static<typeof BadRequestExceptionSchema>

export const InternalServerErrorExceptionSchema = Type.Any({ ref: 'InternalServerErrorException' })

export type InternalServerErrorException = Static<typeof InternalServerErrorExceptionSchema>

export const AcceptInvitationResponseSchema = Type.Object(
  {},
  {
    ref: 'AcceptInvitationResponse',
    description: 'This output is deprecated, use AcceptAdministratorInvitationResponse instead',
    deprecated: true,
  },
)

export type AcceptInvitationResponse = Static<typeof AcceptInvitationResponseSchema>

export const ArchiveFindingsResponseSchema = Type.Object({}, { ref: 'ArchiveFindingsResponse' })

export type ArchiveFindingsResponse = Static<typeof ArchiveFindingsResponseSchema>

export const FindingIdSchema = Type.String({ ref: 'FindingId', minLength: 1, maxLength: 300 })

export type FindingId = Static<typeof FindingIdSchema>

export const DetectorIdSchema = Type.String({ ref: 'DetectorId', minLength: 1, maxLength: 300 })

export type DetectorId = Static<typeof DetectorIdSchema>

export const DataSourceStatusSchema = Type.Union(
  [Type.Literal('ENABLED'), Type.Literal('DISABLED')],
  { ref: 'DataSourceStatus' },
)

export type DataSourceStatus = Static<typeof DataSourceStatusSchema>

export const StringSchema = Type.String({ ref: 'String' })

export type String = Static<typeof StringSchema>

export const EbsVolumesResultSchema = Type.Object(
  {
    Status: Type.Optional(
      Type.Intersect([
        DataSourceStatusSchema,
        Type.Any({
          description: 'Describes whether scanning EBS volumes is enabled as a data source.',
        }),
      ]),
    ),
    Reason: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Specifies the reason why scanning EBS volumes (Malware Protection) was not enabled as a data source.',
        }),
      ]),
    ),
  },
  {
    ref: 'EbsVolumesResult',
    description: 'Describes the configuration of scanning EBS volumes as a data source.',
  },
)

export type EbsVolumesResult = Static<typeof EbsVolumesResultSchema>

export const ScanEc2InstanceWithFindingsResultSchema = Type.Object(
  {
    EbsVolumes: Type.Optional(
      Type.Intersect([
        EbsVolumesResultSchema,
        Type.Any({
          description: 'Describes the configuration of scanning EBS volumes as a data source.',
        }),
      ]),
    ),
  },
  {
    ref: 'ScanEc2InstanceWithFindingsResult',
    description:
      'An object that contains information on the status of whether Malware Protection for EC2 instances with findings will be enabled as a data source.',
  },
)

export type ScanEc2InstanceWithFindingsResult = Static<
  typeof ScanEc2InstanceWithFindingsResultSchema
>

export const MalwareProtectionConfigurationResultSchema = Type.Object(
  {
    ScanEc2InstanceWithFindings: Type.Optional(
      Type.Intersect([
        ScanEc2InstanceWithFindingsResultSchema,
        Type.Any({
          description:
            'Describes the configuration of Malware Protection for EC2 instances with findings.',
        }),
      ]),
    ),
    ServiceRole: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The GuardDuty Malware Protection service role.' }),
      ]),
    ),
  },
  {
    ref: 'MalwareProtectionConfigurationResult',
    description:
      'An object that contains information on the status of all Malware Protection data sources.',
  },
)

export type MalwareProtectionConfigurationResult = Static<
  typeof MalwareProtectionConfigurationResultSchema
>

export const UnprocessedDataSourcesResultSchema = Type.Object(
  {
    MalwareProtection: Type.Optional(
      Type.Intersect([MalwareProtectionConfigurationResultSchema, Type.Any()]),
    ),
  },
  {
    ref: 'UnprocessedDataSourcesResult',
    description: "Specifies the names of the data sources that couldn't be enabled.",
  },
)

export type UnprocessedDataSourcesResult = Static<typeof UnprocessedDataSourcesResultSchema>

export const CreateDetectorResponseSchema = Type.Object(
  {
    DetectorId: Type.Optional(
      Type.Intersect([
        DetectorIdSchema,
        Type.Any({ description: 'The unique ID of the created detector.' }),
      ]),
    ),
    UnprocessedDataSources: Type.Optional(
      Type.Intersect([
        UnprocessedDataSourcesResultSchema,
        Type.Any({
          description:
            "Specifies the data sources that couldn't be enabled when GuardDuty was enabled for the first time.",
        }),
      ]),
    ),
  },
  { ref: 'CreateDetectorResponse' },
)

export type CreateDetectorResponse = Static<typeof CreateDetectorResponseSchema>

export const BooleanSchema = Type.Boolean({ ref: 'Boolean' })

export type Boolean = Static<typeof BooleanSchema>

export const S3LogsConfigurationSchema = Type.Object(
  {
    Enable: Type.Intersect([
      BooleanSchema,
      Type.Any({ description: ' The status of S3 data event logs as a data source.' }),
    ]),
  },
  {
    ref: 'S3LogsConfiguration',
    description: 'Describes whether S3 data event logs will be enabled as a data source.',
  },
)

export type S3LogsConfiguration = Static<typeof S3LogsConfigurationSchema>

export const KubernetesAuditLogsConfigurationSchema = Type.Object(
  {
    Enable: Type.Intersect([
      BooleanSchema,
      Type.Any({ description: 'The status of Kubernetes audit logs as a data source.' }),
    ]),
  },
  {
    ref: 'KubernetesAuditLogsConfiguration',
    description: 'Describes whether Kubernetes audit logs are enabled as a data source.',
  },
)

export type KubernetesAuditLogsConfiguration = Static<typeof KubernetesAuditLogsConfigurationSchema>

export const KubernetesConfigurationSchema = Type.Object(
  {
    AuditLogs: Type.Intersect([
      KubernetesAuditLogsConfigurationSchema,
      Type.Any({ description: 'The status of Kubernetes audit logs as a data source.' }),
    ]),
  },
  {
    ref: 'KubernetesConfiguration',
    description: 'Describes whether any Kubernetes data sources are enabled.',
  },
)

export type KubernetesConfiguration = Static<typeof KubernetesConfigurationSchema>

export const ScanEc2InstanceWithFindingsSchema = Type.Object(
  {
    EbsVolumes: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description: 'Describes the configuration for scanning EBS volumes as data source.',
        }),
      ]),
    ),
  },
  {
    ref: 'ScanEc2InstanceWithFindings',
    description:
      'Describes whether Malware Protection for EC2 instances with findings will be enabled as a data source.',
  },
)

export type ScanEc2InstanceWithFindings = Static<typeof ScanEc2InstanceWithFindingsSchema>

export const MalwareProtectionConfigurationSchema = Type.Object(
  {
    ScanEc2InstanceWithFindings: Type.Optional(
      Type.Intersect([
        ScanEc2InstanceWithFindingsSchema,
        Type.Any({
          description:
            'Describes the configuration of Malware Protection for EC2 instances with findings.',
        }),
      ]),
    ),
  },
  {
    ref: 'MalwareProtectionConfiguration',
    description: 'Describes whether Malware Protection will be enabled as a data source.',
  },
)

export type MalwareProtectionConfiguration = Static<typeof MalwareProtectionConfigurationSchema>

export const TagValueSchema = Type.String({ ref: 'TagValue', maxLength: 256 })

export type TagValue = Static<typeof TagValueSchema>

export const DetectorFeatureSchema = Type.Union(
  [
    Type.Literal('S3_DATA_EVENTS'),
    Type.Literal('EKS_AUDIT_LOGS'),
    Type.Literal('EBS_MALWARE_PROTECTION'),
    Type.Literal('RDS_LOGIN_EVENTS'),
    Type.Literal('EKS_RUNTIME_MONITORING'),
    Type.Literal('LAMBDA_NETWORK_LOGS'),
  ],
  { ref: 'DetectorFeature' },
)

export type DetectorFeature = Static<typeof DetectorFeatureSchema>

export const FeatureStatusSchema = Type.Union([Type.Literal('ENABLED'), Type.Literal('DISABLED')], {
  ref: 'FeatureStatus',
})

export type FeatureStatus = Static<typeof FeatureStatusSchema>

export const FeatureAdditionalConfigurationSchema = Type.Literal('EKS_ADDON_MANAGEMENT', {
  ref: 'FeatureAdditionalConfiguration',
})

export type FeatureAdditionalConfiguration = Static<typeof FeatureAdditionalConfigurationSchema>

export const DetectorAdditionalConfigurationSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([
        FeatureAdditionalConfigurationSchema,
        Type.Any({ description: 'Name of the additional configuration.' }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        FeatureStatusSchema,
        Type.Any({ description: 'Status of the additional configuration.' }),
      ]),
    ),
  },
  {
    ref: 'DetectorAdditionalConfiguration',
    description:
      'Information about the additional configuration for a feature in your GuardDuty account.',
  },
)

export type DetectorAdditionalConfiguration = Static<typeof DetectorAdditionalConfigurationSchema>

export const DetectorAdditionalConfigurationsSchema = Type.Array(
  DetectorAdditionalConfigurationSchema,
  { ref: 'DetectorAdditionalConfigurations' },
)

export type DetectorAdditionalConfigurations = Static<typeof DetectorAdditionalConfigurationsSchema>

export const DetectorFeatureConfigurationSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([
        DetectorFeatureSchema,
        Type.Any({ description: 'The name of the feature.' }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        FeatureStatusSchema,
        Type.Any({ description: 'The status of the feature.' }),
      ]),
    ),
    AdditionalConfiguration: Type.Optional(
      Type.Intersect([
        DetectorAdditionalConfigurationsSchema,
        Type.Any({ description: 'Additional configuration for a resource.' }),
      ]),
    ),
  },
  {
    ref: 'DetectorFeatureConfiguration',
    description: 'Contains information about a GuardDuty feature.',
  },
)

export type DetectorFeatureConfiguration = Static<typeof DetectorFeatureConfigurationSchema>

export const FilterNameSchema = Type.String({ ref: 'FilterName', minLength: 3, maxLength: 64 })

export type FilterName = Static<typeof FilterNameSchema>

export const CreateFilterResponseSchema = Type.Object(
  {
    Name: Type.Intersect([
      FilterNameSchema,
      Type.Any({ description: 'The name of the successfully created filter.' }),
    ]),
  },
  { ref: 'CreateFilterResponse' },
)

export type CreateFilterResponse = Static<typeof CreateFilterResponseSchema>

export const EqSchema = Type.Array(StringSchema, { ref: 'Eq' })

export type Eq = Static<typeof EqSchema>

export const NeqSchema = Type.Array(StringSchema, { ref: 'Neq' })

export type Neq = Static<typeof NeqSchema>

export const IntegerSchema = Type.Integer({ ref: 'Integer' })

export type Integer = Static<typeof IntegerSchema>

export const EqualsSchema = Type.Array(StringSchema, { ref: 'Equals' })

export type Equals = Static<typeof EqualsSchema>

export const NotEqualsSchema = Type.Array(StringSchema, { ref: 'NotEquals' })

export type NotEquals = Static<typeof NotEqualsSchema>

export const LongSchema = Type.Integer({ ref: 'Long' })

export type Long = Static<typeof LongSchema>

export const ConditionSchema = Type.Object(
  {
    Eq: Type.Optional(
      Type.Intersect([
        EqSchema,
        Type.Any({
          description:
            'Represents the <i>equal</i> condition to be applied to a single field when querying for findings.',
          deprecated: true,
        }),
      ]),
    ),
    Neq: Type.Optional(
      Type.Intersect([
        NeqSchema,
        Type.Any({
          description:
            'Represents the <i>not equal</i> condition to be applied to a single field when querying for findings.',
          deprecated: true,
        }),
      ]),
    ),
    Gt: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            'Represents a <i>greater than</i> condition to be applied to a single field when querying for findings.',
          deprecated: true,
        }),
      ]),
    ),
    Gte: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            'Represents a <i>greater than or equal</i> condition to be applied to a single field when querying for findings.',
          deprecated: true,
        }),
      ]),
    ),
    Lt: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            'Represents a <i>less than</i> condition to be applied to a single field when querying for findings.',
          deprecated: true,
        }),
      ]),
    ),
    Lte: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            'Represents a <i>less than or equal</i> condition to be applied to a single field when querying for findings.',
          deprecated: true,
        }),
      ]),
    ),
    Equals: Type.Optional(
      Type.Intersect([
        EqualsSchema,
        Type.Any({
          description:
            'Represents an <i>equal</i> <b/> condition to be applied to a single field when querying for findings.',
        }),
      ]),
    ),
    NotEquals: Type.Optional(
      Type.Intersect([
        NotEqualsSchema,
        Type.Any({
          description:
            'Represents a <i>not equal</i> <b/> condition to be applied to a single field when querying for findings.',
        }),
      ]),
    ),
    GreaterThan: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({
          description:
            'Represents a <i>greater than</i> condition to be applied to a single field when querying for findings.',
        }),
      ]),
    ),
    GreaterThanOrEqual: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({
          description:
            'Represents a <i>greater than or equal</i> condition to be applied to a single field when querying for findings.',
        }),
      ]),
    ),
    LessThan: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({
          description:
            'Represents a <i>less than</i> condition to be applied to a single field when querying for findings.',
        }),
      ]),
    ),
    LessThanOrEqual: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({
          description:
            'Represents a <i>less than or equal</i> condition to be applied to a single field when querying for findings.',
        }),
      ]),
    ),
  },
  { ref: 'Condition', description: 'Contains information about the condition.' },
)

export type Condition = Static<typeof ConditionSchema>

export const CriterionSchema = Type.Record(Type.String(), ConditionSchema, { ref: 'Criterion' })

export type Criterion = Static<typeof CriterionSchema>

export const CreateIPSetResponseSchema = Type.Object(
  {
    IpSetId: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The ID of the IPSet resource.' }),
    ]),
  },
  { ref: 'CreateIPSetResponse' },
)

export type CreateIPSetResponse = Static<typeof CreateIPSetResponseSchema>

export const AccountIdSchema = Type.String({ ref: 'AccountId', minLength: 12, maxLength: 12 })

export type AccountId = Static<typeof AccountIdSchema>

export const UnprocessedAccountSchema = Type.Object(
  {
    AccountId: Type.Intersect([
      AccountIdSchema,
      Type.Any({ description: 'The Amazon Web Services account ID.' }),
    ]),
    Result: Type.Intersect([
      StringSchema,
      Type.Any({ description: "A reason why the account hasn't been processed." }),
    ]),
  },
  {
    ref: 'UnprocessedAccount',
    description: "Contains information about the accounts that weren't processed.",
  },
)

export type UnprocessedAccount = Static<typeof UnprocessedAccountSchema>

export const UnprocessedAccountsSchema = Type.Array(UnprocessedAccountSchema, {
  ref: 'UnprocessedAccounts',
  minItems: 0,
  maxItems: 50,
})

export type UnprocessedAccounts = Static<typeof UnprocessedAccountsSchema>

export const CreateMembersResponseSchema = Type.Object(
  {
    UnprocessedAccounts: Type.Intersect([
      UnprocessedAccountsSchema,
      Type.Any({
        description:
          'A list of objects that include the <code>accountIds</code> of the unprocessed accounts and a result string that explains why each was unprocessed.',
      }),
    ]),
  },
  { ref: 'CreateMembersResponse' },
)

export type CreateMembersResponse = Static<typeof CreateMembersResponseSchema>

export const EmailSchema = Type.String({ ref: 'Email', minLength: 1, maxLength: 64 })

export type Email = Static<typeof EmailSchema>

export const AccountDetailSchema = Type.Object(
  {
    AccountId: Type.Intersect([
      AccountIdSchema,
      Type.Any({ description: 'The member account ID.' }),
    ]),
    Email: Type.Intersect([
      EmailSchema,
      Type.Any({ description: 'The email address of the member account.' }),
    ]),
  },
  { ref: 'AccountDetail', description: 'Contains information about the account.' },
)

export type AccountDetail = Static<typeof AccountDetailSchema>

export const CreatePublishingDestinationResponseSchema = Type.Object(
  {
    DestinationId: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The ID of the publishing destination that is created.' }),
    ]),
  },
  { ref: 'CreatePublishingDestinationResponse' },
)

export type CreatePublishingDestinationResponse = Static<
  typeof CreatePublishingDestinationResponseSchema
>

export const CreateSampleFindingsResponseSchema = Type.Object(
  {},
  { ref: 'CreateSampleFindingsResponse' },
)

export type CreateSampleFindingsResponse = Static<typeof CreateSampleFindingsResponseSchema>

export const FindingTypeSchema = Type.String({ ref: 'FindingType', minLength: 1, maxLength: 50 })

export type FindingType = Static<typeof FindingTypeSchema>

export const CreateThreatIntelSetResponseSchema = Type.Object(
  {
    ThreatIntelSetId: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The ID of the ThreatIntelSet resource.' }),
    ]),
  },
  { ref: 'CreateThreatIntelSetResponse' },
)

export type CreateThreatIntelSetResponse = Static<typeof CreateThreatIntelSetResponseSchema>

export const DeclineInvitationsResponseSchema = Type.Object(
  {
    UnprocessedAccounts: Type.Intersect([
      UnprocessedAccountsSchema,
      Type.Any({
        description:
          'A list of objects that contain the unprocessed account and a result string that explains why it was unprocessed.',
      }),
    ]),
  },
  { ref: 'DeclineInvitationsResponse' },
)

export type DeclineInvitationsResponse = Static<typeof DeclineInvitationsResponseSchema>

export const DeleteDetectorResponseSchema = Type.Object({}, { ref: 'DeleteDetectorResponse' })

export type DeleteDetectorResponse = Static<typeof DeleteDetectorResponseSchema>

export const DeleteFilterResponseSchema = Type.Object({}, { ref: 'DeleteFilterResponse' })

export type DeleteFilterResponse = Static<typeof DeleteFilterResponseSchema>

export const DeleteIPSetResponseSchema = Type.Object({}, { ref: 'DeleteIPSetResponse' })

export type DeleteIPSetResponse = Static<typeof DeleteIPSetResponseSchema>

export const DeleteInvitationsResponseSchema = Type.Object(
  {
    UnprocessedAccounts: Type.Intersect([
      UnprocessedAccountsSchema,
      Type.Any({
        description:
          'A list of objects that contain the unprocessed account and a result string that explains why it was unprocessed.',
      }),
    ]),
  },
  { ref: 'DeleteInvitationsResponse' },
)

export type DeleteInvitationsResponse = Static<typeof DeleteInvitationsResponseSchema>

export const DeleteMembersResponseSchema = Type.Object(
  {
    UnprocessedAccounts: Type.Intersect([
      UnprocessedAccountsSchema,
      Type.Any({ description: 'The accounts that could not be processed.' }),
    ]),
  },
  { ref: 'DeleteMembersResponse' },
)

export type DeleteMembersResponse = Static<typeof DeleteMembersResponseSchema>

export const DeletePublishingDestinationResponseSchema = Type.Object(
  {},
  { ref: 'DeletePublishingDestinationResponse' },
)

export type DeletePublishingDestinationResponse = Static<
  typeof DeletePublishingDestinationResponseSchema
>

export const DeleteThreatIntelSetResponseSchema = Type.Object(
  {},
  { ref: 'DeleteThreatIntelSetResponse' },
)

export type DeleteThreatIntelSetResponse = Static<typeof DeleteThreatIntelSetResponseSchema>

export const NonEmptyStringSchema = Type.String({
  ref: 'NonEmptyString',
  minLength: 1,
  maxLength: 200,
})

export type NonEmptyString = Static<typeof NonEmptyStringSchema>

export const ScanStatusSchema = Type.Union(
  [Type.Literal('RUNNING'), Type.Literal('COMPLETED'), Type.Literal('FAILED')],
  { ref: 'ScanStatus' },
)

export type ScanStatus = Static<typeof ScanStatusSchema>

export const TimestampSchema = Type.String({ ref: 'Timestamp', format: 'date-time' })

export type Timestamp = Static<typeof TimestampSchema>

export const TriggerDetailsSchema = Type.Object(
  {
    GuardDutyFindingId: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({
          description: 'The ID of the GuardDuty finding that triggered the malware scan.',
        }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({ description: 'The description of the scan trigger.' }),
      ]),
    ),
  },
  { ref: 'TriggerDetails', description: 'Represents the reason the scan was triggered.' },
)

export type TriggerDetails = Static<typeof TriggerDetailsSchema>

export const InstanceArnSchema = Type.String({
  ref: 'InstanceArn',
  pattern:
    '^arn:(aws|aws-cn|aws-us-gov):[a-z]+:[a-z]+(-[0-9]+|-[a-z]+)+:([0-9]{12}):[a-z\\-]+\\/[a-zA-Z0-9]*$',
})

export type InstanceArn = Static<typeof InstanceArnSchema>

export const ResourceDetailsSchema = Type.Object(
  {
    InstanceArn: Type.Optional(
      Type.Intersect([
        InstanceArnSchema,
        Type.Any({ description: 'InstanceArn that was scanned in the scan entry.' }),
      ]),
    ),
  },
  {
    ref: 'ResourceDetails',
    description: 'Represents the resources that were scanned in the scan entry.',
  },
)

export type ResourceDetails = Static<typeof ResourceDetailsSchema>

export const ScanResultSchema = Type.Union([Type.Literal('CLEAN'), Type.Literal('INFECTED')], {
  ref: 'ScanResult',
})

export type ScanResult = Static<typeof ScanResultSchema>

export const ScanResultDetailsSchema = Type.Object(
  {
    ScanResult: Type.Optional(
      Type.Intersect([
        ScanResultSchema,
        Type.Any({ description: 'An enum value representing possible scan results.' }),
      ]),
    ),
  },
  { ref: 'ScanResultDetails', description: 'Represents the result of the scan.' },
)

export type ScanResultDetails = Static<typeof ScanResultDetailsSchema>

export const PositiveLongSchema = Type.Integer({ ref: 'PositiveLong', minimum: 0 })

export type PositiveLong = Static<typeof PositiveLongSchema>

export const VolumeDetailSchema = Type.Object(
  {
    VolumeArn: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'EBS volume Arn information.' })]),
    ),
    VolumeType: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The EBS volume type.' })]),
    ),
    DeviceName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The device name for the EBS volume.' }),
      ]),
    ),
    VolumeSizeInGB: Type.Optional(
      Type.Intersect([IntegerSchema, Type.Any({ description: 'EBS volume size in GB.' })]),
    ),
    EncryptionType: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'EBS volume encryption type.' })]),
    ),
    SnapshotArn: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'Snapshot Arn of the EBS volume.' })]),
    ),
    KmsKeyArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'KMS key Arn used to encrypt the EBS volume.' }),
      ]),
    ),
  },
  { ref: 'VolumeDetail', description: 'Contains EBS volume details.' },
)

export type VolumeDetail = Static<typeof VolumeDetailSchema>

export const VolumeDetailsSchema = Type.Array(VolumeDetailSchema, { ref: 'VolumeDetails' })

export type VolumeDetails = Static<typeof VolumeDetailsSchema>

export const ScanSchema = Type.Object(
  {
    DetectorId: Type.Optional(
      Type.Intersect([
        DetectorIdSchema,
        Type.Any({
          description: 'The unique ID of the detector that the request is associated with.',
        }),
      ]),
    ),
    AdminDetectorId: Type.Optional(
      Type.Intersect([
        DetectorIdSchema,
        Type.Any({
          description:
            'The unique detector ID of the administrator account that the request is associated with. Note that this value will be the same as the one used for <code>DetectorId</code> if the account is an administrator.',
        }),
      ]),
    ),
    ScanId: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({ description: 'The unique scan ID associated with a scan entry.' }),
      ]),
    ),
    ScanStatus: Type.Optional(
      Type.Intersect([
        ScanStatusSchema,
        Type.Any({ description: 'An enum value representing possible scan statuses.' }),
      ]),
    ),
    FailureReason: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({ description: 'Represents the reason for FAILED scan status.' }),
      ]),
    ),
    ScanStartTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The timestamp of when the scan was triggered.' }),
      ]),
    ),
    ScanEndTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The timestamp of when the scan was finished.' }),
      ]),
    ),
    TriggerDetails: Type.Optional(
      Type.Intersect([
        TriggerDetailsSchema,
        Type.Any({ description: 'Specifies the reason why the scan was initiated.' }),
      ]),
    ),
    ResourceDetails: Type.Optional(
      Type.Intersect([
        ResourceDetailsSchema,
        Type.Any({ description: 'Represents the resources that were scanned in the scan entry.' }),
      ]),
    ),
    ScanResultDetails: Type.Optional(
      Type.Intersect([
        ScanResultDetailsSchema,
        Type.Any({ description: 'Represents the result of the scan.' }),
      ]),
    ),
    AccountId: Type.Optional(
      Type.Intersect([
        AccountIdSchema,
        Type.Any({ description: 'The ID for the account that belongs to the scan.' }),
      ]),
    ),
    TotalBytes: Type.Optional(
      Type.Intersect([
        PositiveLongSchema,
        Type.Any({ description: 'Represents total bytes that were scanned.' }),
      ]),
    ),
    FileCount: Type.Optional(
      Type.Intersect([
        PositiveLongSchema,
        Type.Any({ description: 'Represents the number of files that were scanned.' }),
      ]),
    ),
    AttachedVolumes: Type.Optional(
      Type.Intersect([
        VolumeDetailsSchema,
        Type.Any({
          description: 'List of volumes that were attached to the original instance to be scanned.',
        }),
      ]),
    ),
  },
  { ref: 'Scan', description: 'Contains information about a malware scan.' },
)

export type Scan = Static<typeof ScanSchema>

export const ScansSchema = Type.Array(ScanSchema, { ref: 'Scans' })

export type Scans = Static<typeof ScansSchema>

export const DescribeMalwareScansResponseSchema = Type.Object(
  {
    Scans: Type.Intersect([
      ScansSchema,
      Type.Any({ description: 'Contains information about malware scans.' }),
    ]),
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The pagination parameter to be used on the next list operation to retrieve more items.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeMalwareScansResponse' },
)

export type DescribeMalwareScansResponse = Static<typeof DescribeMalwareScansResponseSchema>

export const CriterionKeySchema = Type.Union(
  [
    Type.Literal('EC2_INSTANCE_ARN'),
    Type.Literal('SCAN_ID'),
    Type.Literal('ACCOUNT_ID'),
    Type.Literal('GUARDDUTY_FINDING_ID'),
    Type.Literal('SCAN_START_TIME'),
    Type.Literal('SCAN_STATUS'),
  ],
  { ref: 'CriterionKey' },
)

export type CriterionKey = Static<typeof CriterionKeySchema>

export const LongValueSchema = Type.Integer({ ref: 'LongValue' })

export type LongValue = Static<typeof LongValueSchema>

export const FilterConditionSchema = Type.Object(
  {
    EqualsValue: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({
          description:
            'Represents an <i>equal</i> <b/> condition to be applied to a single field when querying for scan entries.',
        }),
      ]),
    ),
    GreaterThan: Type.Optional(
      Type.Intersect([
        LongValueSchema,
        Type.Any({
          description:
            'Represents a <i>greater than</i> condition to be applied to a single field when querying for scan entries.',
        }),
      ]),
    ),
    LessThan: Type.Optional(
      Type.Intersect([
        LongValueSchema,
        Type.Any({
          description:
            'Represents a <i>less than</i> condition to be applied to a single field when querying for scan entries.',
        }),
      ]),
    ),
  },
  { ref: 'FilterCondition', description: 'Contains information about the condition.' },
)

export type FilterCondition = Static<typeof FilterConditionSchema>

export const FilterCriterionSchema = Type.Object(
  {
    CriterionKey: Type.Optional(
      Type.Intersect([
        CriterionKeySchema,
        Type.Any({
          description:
            'An enum value representing possible scan properties to match with given scan entries.',
        }),
      ]),
    ),
    FilterCondition: Type.Optional(
      Type.Intersect([
        FilterConditionSchema,
        Type.Any({ description: 'Contains information about the condition.' }),
      ]),
    ),
  },
  {
    ref: 'FilterCriterion',
    description:
      'Represents a condition that when matched will be added to the response of the operation. Irrespective of using any filter criteria, an administrator account can view the scan entries for all of its member accounts. However, each member account can view the scan entries only for their own account.',
  },
)

export type FilterCriterion = Static<typeof FilterCriterionSchema>

export const FilterCriterionListSchema = Type.Array(FilterCriterionSchema, {
  ref: 'FilterCriterionList',
  minItems: 0,
  maxItems: 1,
})

export type FilterCriterionList = Static<typeof FilterCriterionListSchema>

export const OrderBySchema = Type.Union([Type.Literal('ASC'), Type.Literal('DESC')], {
  ref: 'OrderBy',
})

export type OrderBy = Static<typeof OrderBySchema>

export const OrganizationS3LogsConfigurationResultSchema = Type.Object(
  {
    AutoEnable: Type.Intersect([
      BooleanSchema,
      Type.Any({
        description:
          'A value that describes whether S3 data event logs are automatically enabled for new members of the organization.',
      }),
    ]),
  },
  {
    ref: 'OrganizationS3LogsConfigurationResult',
    description:
      'The current configuration of S3 data event logs as a data source for the organization.',
  },
)

export type OrganizationS3LogsConfigurationResult = Static<
  typeof OrganizationS3LogsConfigurationResultSchema
>

export const OrganizationKubernetesAuditLogsConfigurationResultSchema = Type.Object(
  {
    AutoEnable: Type.Intersect([
      BooleanSchema,
      Type.Any({
        description:
          'Whether Kubernetes audit logs data source should be auto-enabled for new members joining the organization.',
      }),
    ]),
  },
  {
    ref: 'OrganizationKubernetesAuditLogsConfigurationResult',
    description:
      'The current configuration of Kubernetes audit logs as a data source for the organization.',
  },
)

export type OrganizationKubernetesAuditLogsConfigurationResult = Static<
  typeof OrganizationKubernetesAuditLogsConfigurationResultSchema
>

export const OrganizationKubernetesConfigurationResultSchema = Type.Object(
  {
    AuditLogs: Type.Intersect([
      OrganizationKubernetesAuditLogsConfigurationResultSchema,
      Type.Any({
        description:
          'The current configuration of Kubernetes audit logs as a data source for the organization.',
      }),
    ]),
  },
  {
    ref: 'OrganizationKubernetesConfigurationResult',
    description: 'The current configuration of all Kubernetes data sources for the organization.',
  },
)

export type OrganizationKubernetesConfigurationResult = Static<
  typeof OrganizationKubernetesConfigurationResultSchema
>

export const OrganizationEbsVolumesResultSchema = Type.Object(
  {
    AutoEnable: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'An object that contains the status of whether scanning EBS volumes should be auto-enabled for new members joining the organization.',
        }),
      ]),
    ),
  },
  {
    ref: 'OrganizationEbsVolumesResult',
    description:
      'An object that contains information on the status of whether EBS volumes scanning will be enabled as a data source for an organization.',
  },
)

export type OrganizationEbsVolumesResult = Static<typeof OrganizationEbsVolumesResultSchema>

export const OrganizationScanEc2InstanceWithFindingsResultSchema = Type.Object(
  {
    EbsVolumes: Type.Optional(
      Type.Intersect([
        OrganizationEbsVolumesResultSchema,
        Type.Any({
          description: 'Describes the configuration for scanning EBS volumes for an organization.',
        }),
      ]),
    ),
  },
  {
    ref: 'OrganizationScanEc2InstanceWithFindingsResult',
    description:
      'An object that contains information on the status of scanning EC2 instances with findings for an organization.',
  },
)

export type OrganizationScanEc2InstanceWithFindingsResult = Static<
  typeof OrganizationScanEc2InstanceWithFindingsResultSchema
>

export const OrganizationMalwareProtectionConfigurationResultSchema = Type.Object(
  {
    ScanEc2InstanceWithFindings: Type.Optional(
      Type.Intersect([
        OrganizationScanEc2InstanceWithFindingsResultSchema,
        Type.Any({
          description:
            'Describes the configuration for scanning EC2 instances with findings for an organization.',
        }),
      ]),
    ),
  },
  {
    ref: 'OrganizationMalwareProtectionConfigurationResult',
    description:
      'An object that contains information on the status of all Malware Protection data source for an organization.',
  },
)

export type OrganizationMalwareProtectionConfigurationResult = Static<
  typeof OrganizationMalwareProtectionConfigurationResultSchema
>

export const OrganizationDataSourceConfigurationsResultSchema = Type.Object(
  {
    S3Logs: Type.Intersect([
      OrganizationS3LogsConfigurationResultSchema,
      Type.Any({
        description: 'Describes whether S3 data event logs are enabled as a data source.',
      }),
    ]),
    Kubernetes: Type.Optional(
      Type.Intersect([
        OrganizationKubernetesConfigurationResultSchema,
        Type.Any({ description: 'Describes the configuration of Kubernetes data sources.' }),
      ]),
    ),
    MalwareProtection: Type.Optional(
      Type.Intersect([
        OrganizationMalwareProtectionConfigurationResultSchema,
        Type.Any({
          description:
            'Describes the configuration of Malware Protection data source for an organization.',
        }),
      ]),
    ),
  },
  {
    ref: 'OrganizationDataSourceConfigurationsResult',
    description:
      'An object that contains information on which data sources are automatically enabled for new members within the organization.',
  },
)

export type OrganizationDataSourceConfigurationsResult = Static<
  typeof OrganizationDataSourceConfigurationsResultSchema
>

export const OrgFeatureSchema = Type.Union(
  [
    Type.Literal('S3_DATA_EVENTS'),
    Type.Literal('EKS_AUDIT_LOGS'),
    Type.Literal('EBS_MALWARE_PROTECTION'),
    Type.Literal('RDS_LOGIN_EVENTS'),
    Type.Literal('EKS_RUNTIME_MONITORING'),
    Type.Literal('LAMBDA_NETWORK_LOGS'),
  ],
  { ref: 'OrgFeature' },
)

export type OrgFeature = Static<typeof OrgFeatureSchema>

export const OrgFeatureStatusSchema = Type.Union([Type.Literal('NEW'), Type.Literal('NONE')], {
  ref: 'OrgFeatureStatus',
})

export type OrgFeatureStatus = Static<typeof OrgFeatureStatusSchema>

export const OrgFeatureAdditionalConfigurationSchema = Type.Literal('EKS_ADDON_MANAGEMENT', {
  ref: 'OrgFeatureAdditionalConfiguration',
})

export type OrgFeatureAdditionalConfiguration = Static<
  typeof OrgFeatureAdditionalConfigurationSchema
>

export const OrganizationAdditionalConfigurationResultSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([
        OrgFeatureAdditionalConfigurationSchema,
        Type.Any({
          description:
            'The name of the additional configuration that is configured for the member accounts within the organization.',
        }),
      ]),
    ),
    AutoEnable: Type.Optional(
      Type.Intersect([
        OrgFeatureStatusSchema,
        Type.Any({
          description:
            '<p>Describes how The status of the additional configuration that are configured for the member accounts within the organization.</p> <p>If you set <code>AutoEnable</code> to <code>NEW</code>, a feature will be configured for only the new accounts when they join the organization.</p> <p>If you set <code>AutoEnable</code> to <code>NONE</code>, no feature will be configured for the accounts when they join the organization.</p>',
        }),
      ]),
    ),
  },
  {
    ref: 'OrganizationAdditionalConfigurationResult',
    description:
      'A list of additional configuration which will be configured for the organization.',
  },
)

export type OrganizationAdditionalConfigurationResult = Static<
  typeof OrganizationAdditionalConfigurationResultSchema
>

export const OrganizationAdditionalConfigurationResultsSchema = Type.Array(
  OrganizationAdditionalConfigurationResultSchema,
  { ref: 'OrganizationAdditionalConfigurationResults' },
)

export type OrganizationAdditionalConfigurationResults = Static<
  typeof OrganizationAdditionalConfigurationResultsSchema
>

export const OrganizationFeatureConfigurationResultSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([
        OrgFeatureSchema,
        Type.Any({
          description:
            'The name of the feature that is configured for the member accounts within the organization.',
        }),
      ]),
    ),
    AutoEnable: Type.Optional(
      Type.Intersect([
        OrgFeatureStatusSchema,
        Type.Any({
          description:
            '<p>Describes how The status of the feature that are configured for the member accounts within the organization.</p> <p>If you set <code>AutoEnable</code> to <code>NEW</code>, a feature will be configured for only the new accounts when they join the organization.</p> <p>If you set <code>AutoEnable</code> to <code>NONE</code>, no feature will be configured for the accounts when they join the organization.</p>',
        }),
      ]),
    ),
    AdditionalConfiguration: Type.Optional(
      Type.Intersect([
        OrganizationAdditionalConfigurationResultsSchema,
        Type.Any({
          description:
            'The additional configuration that is configured for the member accounts within the organization.',
        }),
      ]),
    ),
  },
  {
    ref: 'OrganizationFeatureConfigurationResult',
    description: 'A list of features which will be configured for the organization.',
  },
)

export type OrganizationFeatureConfigurationResult = Static<
  typeof OrganizationFeatureConfigurationResultSchema
>

export const OrganizationFeaturesConfigurationsResultsSchema = Type.Array(
  OrganizationFeatureConfigurationResultSchema,
  { ref: 'OrganizationFeaturesConfigurationsResults' },
)

export type OrganizationFeaturesConfigurationsResults = Static<
  typeof OrganizationFeaturesConfigurationsResultsSchema
>

export const AutoEnableMembersSchema = Type.Union(
  [Type.Literal('NEW'), Type.Literal('ALL'), Type.Literal('NONE')],
  { ref: 'AutoEnableMembers' },
)

export type AutoEnableMembers = Static<typeof AutoEnableMembersSchema>

export const DescribeOrganizationConfigurationResponseSchema = Type.Object(
  {
    AutoEnable: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            '<p>Indicates whether GuardDuty is automatically enabled for accounts added to the organization.</p> <p>Even though this is still supported, we recommend using <code>AutoEnableOrganizationMembers</code> to achieve the similar results.</p>This field is deprecated, use AutoEnableOrganizationMembers instead',
          deprecated: true,
        }),
      ]),
    ),
    MemberAccountLimitReached: Type.Intersect([
      BooleanSchema,
      Type.Any({
        description:
          'Indicates whether the maximum number of allowed member accounts are already associated with the delegated administrator account for your organization.',
      }),
    ]),
    DataSources: Type.Optional(
      Type.Intersect([
        OrganizationDataSourceConfigurationsResultSchema,
        Type.Any({
          description:
            'Describes which data sources are enabled automatically for member accounts.This parameter is deprecated, use Features instead',
          deprecated: true,
        }),
      ]),
    ),
    Features: Type.Optional(
      Type.Intersect([
        OrganizationFeaturesConfigurationsResultsSchema,
        Type.Any({ description: 'A list of features that are configured for this organization.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The pagination parameter to be used on the next list operation to retrieve more items.',
        }),
      ]),
    ),
    AutoEnableOrganizationMembers: Type.Optional(
      Type.Intersect([
        AutoEnableMembersSchema,
        Type.Any({
          description:
            '<p>Indicates the auto-enablement configuration of GuardDuty for the member accounts in the organization.</p> <ul> <li> <p> <code>NEW</code>: Indicates that when a new account joins the organization, they will have GuardDuty enabled automatically. </p> </li> <li> <p> <code>ALL</code>: Indicates that all accounts in the Amazon Web Services Organization have GuardDuty enabled automatically. This includes <code>NEW</code> accounts that join the organization and accounts that may have been suspended or removed from the organization in GuardDuty.</p> </li> <li> <p> <code>NONE</code>: Indicates that GuardDuty will not be automatically enabled for any accounts in the organization. GuardDuty must be managed for each account individually by the administrator.</p> </li> </ul>',
        }),
      ]),
    ),
  },
  { ref: 'DescribeOrganizationConfigurationResponse' },
)

export type DescribeOrganizationConfigurationResponse = Static<
  typeof DescribeOrganizationConfigurationResponseSchema
>

export const DestinationTypeSchema = Type.Literal('S3', { ref: 'DestinationType' })

export type DestinationType = Static<typeof DestinationTypeSchema>

export const PublishingStatusSchema = Type.Union(
  [
    Type.Literal('PENDING_VERIFICATION'),
    Type.Literal('PUBLISHING'),
    Type.Literal('UNABLE_TO_PUBLISH_FIX_DESTINATION_PROPERTY'),
    Type.Literal('STOPPED'),
  ],
  { ref: 'PublishingStatus' },
)

export type PublishingStatus = Static<typeof PublishingStatusSchema>

export const DestinationPropertiesSchema = Type.Object(
  {
    DestinationArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The ARN of the resource to publish to.</p> <p>To specify an S3 bucket folder use the following format: <code>arn:aws:s3:::DOC-EXAMPLE-BUCKET/myFolder/</code> </p>',
        }),
      ]),
    ),
    KmsKeyArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The ARN of the KMS key to use for encryption.' }),
      ]),
    ),
  },
  {
    ref: 'DestinationProperties',
    description:
      'Contains the Amazon Resource Name (ARN) of the resource to publish to, such as an S3 bucket, and the ARN of the KMS key to use to encrypt published findings.',
  },
)

export type DestinationProperties = Static<typeof DestinationPropertiesSchema>

export const DescribePublishingDestinationResponseSchema = Type.Object(
  {
    DestinationId: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The ID of the publishing destination.' }),
    ]),
    DestinationType: Type.Intersect([
      DestinationTypeSchema,
      Type.Any({
        description:
          'The type of publishing destination. Currently, only Amazon S3 buckets are supported.',
      }),
    ]),
    Status: Type.Intersect([
      PublishingStatusSchema,
      Type.Any({ description: 'The status of the publishing destination.' }),
    ]),
    PublishingFailureStartTimestamp: Type.Intersect([
      LongSchema,
      Type.Any({
        description:
          'The time, in epoch millisecond format, at which GuardDuty was first unable to publish findings to the destination.',
      }),
    ]),
    DestinationProperties: Type.Intersect([
      DestinationPropertiesSchema,
      Type.Any({
        description:
          'A <code>DestinationProperties</code> object that includes the <code>DestinationArn</code> and <code>KmsKeyArn</code> of the publishing destination.',
      }),
    ]),
  },
  { ref: 'DescribePublishingDestinationResponse' },
)

export type DescribePublishingDestinationResponse = Static<
  typeof DescribePublishingDestinationResponseSchema
>

export const DisableOrganizationAdminAccountResponseSchema = Type.Object(
  {},
  { ref: 'DisableOrganizationAdminAccountResponse' },
)

export type DisableOrganizationAdminAccountResponse = Static<
  typeof DisableOrganizationAdminAccountResponseSchema
>

export const DisassociateFromAdministratorAccountResponseSchema = Type.Object(
  {},
  { ref: 'DisassociateFromAdministratorAccountResponse' },
)

export type DisassociateFromAdministratorAccountResponse = Static<
  typeof DisassociateFromAdministratorAccountResponseSchema
>

export const DisassociateFromMasterAccountResponseSchema = Type.Object(
  {},
  {
    ref: 'DisassociateFromMasterAccountResponse',
    description:
      'This output is deprecated, use DisassociateFromAdministratorAccountResponse instead',
    deprecated: true,
  },
)

export type DisassociateFromMasterAccountResponse = Static<
  typeof DisassociateFromMasterAccountResponseSchema
>

export const DisassociateMembersResponseSchema = Type.Object(
  {
    UnprocessedAccounts: Type.Intersect([
      UnprocessedAccountsSchema,
      Type.Any({
        description:
          'A list of objects that contain the unprocessed account and a result string that explains why it was unprocessed.',
      }),
    ]),
  },
  { ref: 'DisassociateMembersResponse' },
)

export type DisassociateMembersResponse = Static<typeof DisassociateMembersResponseSchema>

export const EnableOrganizationAdminAccountResponseSchema = Type.Object(
  {},
  { ref: 'EnableOrganizationAdminAccountResponse' },
)

export type EnableOrganizationAdminAccountResponse = Static<
  typeof EnableOrganizationAdminAccountResponseSchema
>

export const AdministratorSchema = Type.Object(
  {
    AccountId: Type.Optional(
      Type.Intersect([
        AccountIdSchema,
        Type.Any({ description: 'The ID of the account used as the administrator account.' }),
      ]),
    ),
    InvitationId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The value that is used to validate the administrator account to the member account.',
        }),
      ]),
    ),
    RelationshipStatus: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The status of the relationship between the administrator and member accounts.',
        }),
      ]),
    ),
    InvitedAt: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The timestamp when the invitation was sent.' }),
      ]),
    ),
  },
  {
    ref: 'Administrator',
    description: 'Contains information about the administrator account and invitation.',
  },
)

export type Administrator = Static<typeof AdministratorSchema>

export const GetAdministratorAccountResponseSchema = Type.Object(
  {
    Administrator: Type.Intersect([
      AdministratorSchema,
      Type.Any({ description: 'The administrator account details.' }),
    ]),
  },
  { ref: 'GetAdministratorAccountResponse' },
)

export type GetAdministratorAccountResponse = Static<typeof GetAdministratorAccountResponseSchema>

export const CountByResourceTypeSchema = Type.Record(Type.String(), LongSchema, {
  ref: 'CountByResourceType',
})

export type CountByResourceType = Static<typeof CountByResourceTypeSchema>

export const CountByCoverageStatusSchema = Type.Record(Type.String(), LongSchema, {
  ref: 'CountByCoverageStatus',
})

export type CountByCoverageStatus = Static<typeof CountByCoverageStatusSchema>

export const CoverageStatisticsSchema = Type.Object(
  {
    CountByResourceType: Type.Optional(
      Type.Intersect([
        CountByResourceTypeSchema,
        Type.Any({
          description:
            'Represents coverage statistics for EKS clusters aggregated by resource type.',
        }),
      ]),
    ),
    CountByCoverageStatus: Type.Optional(
      Type.Intersect([
        CountByCoverageStatusSchema,
        Type.Any({
          description:
            'Represents coverage statistics for EKS clusters aggregated by coverage status.',
        }),
      ]),
    ),
  },
  {
    ref: 'CoverageStatistics',
    description: 'Information about the coverage statistics for a resource.',
  },
)

export type CoverageStatistics = Static<typeof CoverageStatisticsSchema>

export const GetCoverageStatisticsResponseSchema = Type.Object(
  {
    CoverageStatistics: Type.Optional(
      Type.Intersect([
        CoverageStatisticsSchema,
        Type.Any({
          description:
            'Represents the count aggregated by the <code>statusCode</code> and <code>resourceType</code>.',
        }),
      ]),
    ),
  },
  { ref: 'GetCoverageStatisticsResponse' },
)

export type GetCoverageStatisticsResponse = Static<typeof GetCoverageStatisticsResponseSchema>

export const CoverageFilterCriterionKeySchema = Type.Union(
  [
    Type.Literal('ACCOUNT_ID'),
    Type.Literal('CLUSTER_NAME'),
    Type.Literal('RESOURCE_TYPE'),
    Type.Literal('COVERAGE_STATUS'),
    Type.Literal('ADDON_VERSION'),
  ],
  { ref: 'CoverageFilterCriterionKey' },
)

export type CoverageFilterCriterionKey = Static<typeof CoverageFilterCriterionKeySchema>

export const CoverageFilterConditionSchema = Type.Object(
  {
    Equals: Type.Optional(
      Type.Intersect([
        EqualsSchema,
        Type.Any({
          description:
            'Represents an equal condition that is applied to a single field while retrieving the coverage details.',
        }),
      ]),
    ),
    NotEquals: Type.Optional(
      Type.Intersect([
        NotEqualsSchema,
        Type.Any({
          description:
            'Represents a not equal condition that is applied to a single field while retrieving the coverage details.',
        }),
      ]),
    ),
  },
  {
    ref: 'CoverageFilterCondition',
    description:
      'Represents a condition that when matched will be added to the response of the operation.',
  },
)

export type CoverageFilterCondition = Static<typeof CoverageFilterConditionSchema>

export const CoverageFilterCriterionSchema = Type.Object(
  {
    CriterionKey: Type.Optional(
      Type.Intersect([
        CoverageFilterCriterionKeySchema,
        Type.Any({ description: 'An enum value representing possible filter fields.' }),
      ]),
    ),
    FilterCondition: Type.Optional(
      Type.Intersect([
        CoverageFilterConditionSchema,
        Type.Any({ description: 'Contains information about the condition.' }),
      ]),
    ),
  },
  {
    ref: 'CoverageFilterCriterion',
    description:
      'Represents a condition that when matched will be added to the response of the operation.',
  },
)

export type CoverageFilterCriterion = Static<typeof CoverageFilterCriterionSchema>

export const CoverageFilterCriterionListSchema = Type.Array(CoverageFilterCriterionSchema, {
  ref: 'CoverageFilterCriterionList',
  minItems: 0,
  maxItems: 50,
})

export type CoverageFilterCriterionList = Static<typeof CoverageFilterCriterionListSchema>

export const CoverageStatisticsTypeSchema = Type.Union(
  [Type.Literal('COUNT_BY_RESOURCE_TYPE'), Type.Literal('COUNT_BY_COVERAGE_STATUS')],
  { ref: 'CoverageStatisticsType' },
)

export type CoverageStatisticsType = Static<typeof CoverageStatisticsTypeSchema>

export const FindingPublishingFrequencySchema = Type.Union(
  [Type.Literal('FIFTEEN_MINUTES'), Type.Literal('ONE_HOUR'), Type.Literal('SIX_HOURS')],
  { ref: 'FindingPublishingFrequency' },
)

export type FindingPublishingFrequency = Static<typeof FindingPublishingFrequencySchema>

export const DetectorStatusSchema = Type.Union(
  [Type.Literal('ENABLED'), Type.Literal('DISABLED')],
  { ref: 'DetectorStatus' },
)

export type DetectorStatus = Static<typeof DetectorStatusSchema>

export const CloudTrailConfigurationResultSchema = Type.Object(
  {
    Status: Type.Intersect([
      DataSourceStatusSchema,
      Type.Any({
        description: 'Describes whether CloudTrail is enabled as a data source for the detector.',
      }),
    ]),
  },
  {
    ref: 'CloudTrailConfigurationResult',
    description:
      'Contains information on the status of CloudTrail as a data source for the detector.',
  },
)

export type CloudTrailConfigurationResult = Static<typeof CloudTrailConfigurationResultSchema>

export const DNSLogsConfigurationResultSchema = Type.Object(
  {
    Status: Type.Intersect([
      DataSourceStatusSchema,
      Type.Any({ description: 'Denotes whether DNS logs is enabled as a data source.' }),
    ]),
  },
  {
    ref: 'DNSLogsConfigurationResult',
    description: 'Contains information on the status of DNS logs as a data source.',
  },
)

export type DNSLogsConfigurationResult = Static<typeof DNSLogsConfigurationResultSchema>

export const FlowLogsConfigurationResultSchema = Type.Object(
  {
    Status: Type.Intersect([
      DataSourceStatusSchema,
      Type.Any({ description: 'Denotes whether VPC flow logs is enabled as a data source.' }),
    ]),
  },
  {
    ref: 'FlowLogsConfigurationResult',
    description: 'Contains information on the status of VPC flow logs as a data source.',
  },
)

export type FlowLogsConfigurationResult = Static<typeof FlowLogsConfigurationResultSchema>

export const S3LogsConfigurationResultSchema = Type.Object(
  {
    Status: Type.Intersect([
      DataSourceStatusSchema,
      Type.Any({
        description:
          'A value that describes whether S3 data event logs are automatically enabled for new members of the organization.',
      }),
    ]),
  },
  {
    ref: 'S3LogsConfigurationResult',
    description: 'Describes whether S3 data event logs will be enabled as a data source.',
  },
)

export type S3LogsConfigurationResult = Static<typeof S3LogsConfigurationResultSchema>

export const KubernetesAuditLogsConfigurationResultSchema = Type.Object(
  {
    Status: Type.Intersect([
      DataSourceStatusSchema,
      Type.Any({
        description:
          'A value that describes whether Kubernetes audit logs are enabled as a data source.',
      }),
    ]),
  },
  {
    ref: 'KubernetesAuditLogsConfigurationResult',
    description: 'Describes whether Kubernetes audit logs are enabled as a data source.',
  },
)

export type KubernetesAuditLogsConfigurationResult = Static<
  typeof KubernetesAuditLogsConfigurationResultSchema
>

export const KubernetesConfigurationResultSchema = Type.Object(
  {
    AuditLogs: Type.Intersect([
      KubernetesAuditLogsConfigurationResultSchema,
      Type.Any({
        description: 'Describes whether Kubernetes audit logs are enabled as a data source.',
      }),
    ]),
  },
  {
    ref: 'KubernetesConfigurationResult',
    description: 'Describes whether any Kubernetes logs will be enabled as a data source.',
  },
)

export type KubernetesConfigurationResult = Static<typeof KubernetesConfigurationResultSchema>

export const DataSourceConfigurationsResultSchema = Type.Object(
  {
    CloudTrail: Type.Intersect([
      CloudTrailConfigurationResultSchema,
      Type.Any({
        description:
          'An object that contains information on the status of CloudTrail as a data source.',
      }),
    ]),
    DNSLogs: Type.Intersect([
      DNSLogsConfigurationResultSchema,
      Type.Any({
        description:
          'An object that contains information on the status of DNS logs as a data source.',
      }),
    ]),
    FlowLogs: Type.Intersect([
      FlowLogsConfigurationResultSchema,
      Type.Any({
        description:
          'An object that contains information on the status of VPC flow logs as a data source.',
      }),
    ]),
    S3Logs: Type.Intersect([
      S3LogsConfigurationResultSchema,
      Type.Any({
        description:
          'An object that contains information on the status of S3 Data event logs as a data source.',
      }),
    ]),
    Kubernetes: Type.Optional(
      Type.Intersect([
        KubernetesConfigurationResultSchema,
        Type.Any({
          description:
            'An object that contains information on the status of all Kubernetes data sources.',
        }),
      ]),
    ),
    MalwareProtection: Type.Optional(
      Type.Intersect([
        MalwareProtectionConfigurationResultSchema,
        Type.Any({
          description: 'Describes the configuration of Malware Protection data sources.',
        }),
      ]),
    ),
  },
  {
    ref: 'DataSourceConfigurationsResult',
    description: 'Contains information on the status of data sources for the detector.',
  },
)

export type DataSourceConfigurationsResult = Static<typeof DataSourceConfigurationsResultSchema>

export const TagMapSchema = Type.Record(Type.String(), TagValueSchema, {
  ref: 'TagMap',
  minProperties: 1,
  maxProperties: 200,
})

export type TagMap = Static<typeof TagMapSchema>

export const DetectorFeatureResultSchema = Type.Union(
  [
    Type.Literal('FLOW_LOGS'),
    Type.Literal('CLOUD_TRAIL'),
    Type.Literal('DNS_LOGS'),
    Type.Literal('S3_DATA_EVENTS'),
    Type.Literal('EKS_AUDIT_LOGS'),
    Type.Literal('EBS_MALWARE_PROTECTION'),
    Type.Literal('RDS_LOGIN_EVENTS'),
    Type.Literal('EKS_RUNTIME_MONITORING'),
    Type.Literal('LAMBDA_NETWORK_LOGS'),
  ],
  { ref: 'DetectorFeatureResult' },
)

export type DetectorFeatureResult = Static<typeof DetectorFeatureResultSchema>

export const DetectorAdditionalConfigurationResultSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([
        FeatureAdditionalConfigurationSchema,
        Type.Any({ description: 'Name of the additional configuration.' }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        FeatureStatusSchema,
        Type.Any({ description: 'Status of the additional configuration.' }),
      ]),
    ),
    UpdatedAt: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'The timestamp at which the additional configuration was last updated. This is in UTC format.',
        }),
      ]),
    ),
  },
  {
    ref: 'DetectorAdditionalConfigurationResult',
    description: 'Information about the additional configuration.',
  },
)

export type DetectorAdditionalConfigurationResult = Static<
  typeof DetectorAdditionalConfigurationResultSchema
>

export const DetectorAdditionalConfigurationResultsSchema = Type.Array(
  DetectorAdditionalConfigurationResultSchema,
  { ref: 'DetectorAdditionalConfigurationResults' },
)

export type DetectorAdditionalConfigurationResults = Static<
  typeof DetectorAdditionalConfigurationResultsSchema
>

export const DetectorFeatureConfigurationResultSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([
        DetectorFeatureResultSchema,
        Type.Any({
          description: 'Indicates the name of the feature that can be enabled for the detector.',
        }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        FeatureStatusSchema,
        Type.Any({
          description: 'Indicates the status of the feature that is enabled for the detector.',
        }),
      ]),
    ),
    UpdatedAt: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The timestamp at which the feature object was updated.' }),
      ]),
    ),
    AdditionalConfiguration: Type.Optional(
      Type.Intersect([
        DetectorAdditionalConfigurationResultsSchema,
        Type.Any({ description: 'Additional configuration for a resource.' }),
      ]),
    ),
  },
  {
    ref: 'DetectorFeatureConfigurationResult',
    description: 'Contains information about a GuardDuty feature.',
  },
)

export type DetectorFeatureConfigurationResult = Static<
  typeof DetectorFeatureConfigurationResultSchema
>

export const DetectorFeatureConfigurationsResultsSchema = Type.Array(
  DetectorFeatureConfigurationResultSchema,
  { ref: 'DetectorFeatureConfigurationsResults' },
)

export type DetectorFeatureConfigurationsResults = Static<
  typeof DetectorFeatureConfigurationsResultsSchema
>

export const GetDetectorResponseSchema = Type.Object(
  {
    CreatedAt: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The timestamp of when the detector was created.' }),
      ]),
    ),
    FindingPublishingFrequency: Type.Optional(
      Type.Intersect([
        FindingPublishingFrequencySchema,
        Type.Any({ description: 'The publishing frequency of the finding.' }),
      ]),
    ),
    ServiceRole: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The GuardDuty service role.' }),
    ]),
    Status: Type.Intersect([
      DetectorStatusSchema,
      Type.Any({ description: 'The detector status.' }),
    ]),
    UpdatedAt: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The last-updated timestamp for the detector.' }),
      ]),
    ),
    DataSources: Type.Optional(
      Type.Intersect([
        DataSourceConfigurationsResultSchema,
        Type.Any({
          description:
            'Describes which data sources are enabled for the detector.This parameter is deprecated, use Features instead',
          deprecated: true,
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagMapSchema,
        Type.Any({ description: 'The tags of the detector resource.' }),
      ]),
    ),
    Features: Type.Optional(
      Type.Intersect([
        DetectorFeatureConfigurationsResultsSchema,
        Type.Any({
          description: 'Describes the features that have been enabled for the detector.',
        }),
      ]),
    ),
  },
  { ref: 'GetDetectorResponse' },
)

export type GetDetectorResponse = Static<typeof GetDetectorResponseSchema>

export const FilterDescriptionSchema = Type.String({
  ref: 'FilterDescription',
  minLength: 0,
  maxLength: 512,
})

export type FilterDescription = Static<typeof FilterDescriptionSchema>

export const FilterActionSchema = Type.Union([Type.Literal('NOOP'), Type.Literal('ARCHIVE')], {
  ref: 'FilterAction',
})

export type FilterAction = Static<typeof FilterActionSchema>

export const FilterRankSchema = Type.Integer({ ref: 'FilterRank', minimum: 1, maximum: 100 })

export type FilterRank = Static<typeof FilterRankSchema>

export const FindingCriteriaSchema = Type.Object(
  {
    Criterion: Type.Optional(
      Type.Intersect([
        CriterionSchema,
        Type.Any({
          description:
            'Represents a map of finding properties that match specified conditions and values when querying findings.',
        }),
      ]),
    ),
  },
  {
    ref: 'FindingCriteria',
    description: 'Contains information about the criteria used for querying findings.',
  },
)

export type FindingCriteria = Static<typeof FindingCriteriaSchema>

export const GetFilterResponseSchema = Type.Object(
  {
    Name: Type.Intersect([FilterNameSchema, Type.Any({ description: 'The name of the filter.' })]),
    Description: Type.Optional(
      Type.Intersect([
        FilterDescriptionSchema,
        Type.Any({ description: 'The description of the filter.' }),
      ]),
    ),
    Action: Type.Intersect([
      FilterActionSchema,
      Type.Any({
        description:
          'Specifies the action that is to be applied to the findings that match the filter.',
      }),
    ]),
    Rank: Type.Optional(
      Type.Intersect([
        FilterRankSchema,
        Type.Any({
          description:
            'Specifies the position of the filter in the list of current filters. Also specifies the order in which this filter is applied to the findings.',
        }),
      ]),
    ),
    FindingCriteria: Type.Intersect([
      FindingCriteriaSchema,
      Type.Any({
        description: 'Represents the criteria to be used in the filter for querying findings.',
      }),
    ]),
    Tags: Type.Optional(
      Type.Intersect([TagMapSchema, Type.Any({ description: 'The tags of the filter resource.' })]),
    ),
  },
  { ref: 'GetFilterResponse' },
)

export type GetFilterResponse = Static<typeof GetFilterResponseSchema>

export const DoubleSchema = Type.Number({ ref: 'Double' })

export type Double = Static<typeof DoubleSchema>

export const AccessKeyDetailsSchema = Type.Object(
  {
    AccessKeyId: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The access key ID of the user.' })]),
    ),
    PrincipalId: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The principal ID of the user.' })]),
    ),
    UserName: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The name of the user.' })]),
    ),
    UserType: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The type of the user.' })]),
    ),
  },
  { ref: 'AccessKeyDetails', description: 'Contains information about the access keys.' },
)

export type AccessKeyDetails = Static<typeof AccessKeyDetailsSchema>

export const OwnerSchema = Type.Object(
  {
    Id: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The canonical user ID of the bucket owner. For information about locating your canonical user ID see <a href="https://docs.aws.amazon.com/general/latest/gr/acct-identifiers.html#FindingCanonicalId">Finding Your Account Canonical User ID.</a> ',
        }),
      ]),
    ),
  },
  { ref: 'Owner', description: 'Contains information on the owner of the bucket.' },
)

export type Owner = Static<typeof OwnerSchema>

export const TagSchema = Type.Object(
  {
    Key: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The EC2 instance tag key.' })]),
    ),
    Value: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The EC2 instance tag value.' })]),
    ),
  },
  { ref: 'Tag', description: 'Contains information about a tag associated with the EC2 instance.' },
)

export type Tag = Static<typeof TagSchema>

export const TagsSchema = Type.Array(TagSchema, { ref: 'Tags' })

export type Tags = Static<typeof TagsSchema>

export const DefaultServerSideEncryptionSchema = Type.Object(
  {
    EncryptionType: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The type of encryption used for objects within the S3 bucket.' }),
      ]),
    ),
    KmsMasterKeyArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the KMS encryption key. Only available if the bucket <code>EncryptionType</code> is <code>aws:kms</code>.',
        }),
      ]),
    ),
  },
  {
    ref: 'DefaultServerSideEncryption',
    description:
      'Contains information on the server side encryption method used in the S3 bucket. See <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/serv-side-encryption.html">S3 Server-Side Encryption</a> for more information.',
  },
)

export type DefaultServerSideEncryption = Static<typeof DefaultServerSideEncryptionSchema>

export const AccessControlListSchema = Type.Object(
  {
    AllowsPublicReadAccess: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'A value that indicates whether public read access for the bucket is enabled through an Access Control List (ACL).',
        }),
      ]),
    ),
    AllowsPublicWriteAccess: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'A value that indicates whether public write access for the bucket is enabled through an Access Control List (ACL).',
        }),
      ]),
    ),
  },
  {
    ref: 'AccessControlList',
    description: 'Contains information on the current access control policies for the bucket.',
  },
)

export type AccessControlList = Static<typeof AccessControlListSchema>

export const BucketPolicySchema = Type.Object(
  {
    AllowsPublicReadAccess: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'A value that indicates whether public read access for the bucket is enabled through a bucket policy.',
        }),
      ]),
    ),
    AllowsPublicWriteAccess: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'A value that indicates whether public write access for the bucket is enabled through a bucket policy.',
        }),
      ]),
    ),
  },
  {
    ref: 'BucketPolicy',
    description: 'Contains information on the current bucket policies for the S3 bucket.',
  },
)

export type BucketPolicy = Static<typeof BucketPolicySchema>

export const BlockPublicAccessSchema = Type.Object(
  {
    IgnorePublicAcls: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Indicates if S3 Block Public Access is set to <code>IgnorePublicAcls</code>.',
        }),
      ]),
    ),
    RestrictPublicBuckets: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Indicates if S3 Block Public Access is set to <code>RestrictPublicBuckets</code>.',
        }),
      ]),
    ),
    BlockPublicAcls: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Indicates if S3 Block Public Access is set to <code>BlockPublicAcls</code>.',
        }),
      ]),
    ),
    BlockPublicPolicy: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Indicates if S3 Block Public Access is set to <code>BlockPublicPolicy</code>.',
        }),
      ]),
    ),
  },
  {
    ref: 'BlockPublicAccess',
    description:
      'Contains information on how the bucker owner\'s S3 Block Public Access settings are being applied to the S3 bucket. See <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/access-control-block-public-access.html">S3 Block Public Access</a> for more information. ',
  },
)

export type BlockPublicAccess = Static<typeof BlockPublicAccessSchema>

export const BucketLevelPermissionsSchema = Type.Object(
  {
    AccessControlList: Type.Optional(
      Type.Intersect([
        AccessControlListSchema,
        Type.Any({
          description:
            'Contains information on how Access Control Policies are applied to the bucket.',
        }),
      ]),
    ),
    BucketPolicy: Type.Optional(
      Type.Intersect([
        BucketPolicySchema,
        Type.Any({ description: 'Contains information on the bucket policies for the S3 bucket.' }),
      ]),
    ),
    BlockPublicAccess: Type.Optional(
      Type.Intersect([
        BlockPublicAccessSchema,
        Type.Any({
          description:
            'Contains information on which account level S3 Block Public Access settings are applied to the S3 bucket.',
        }),
      ]),
    ),
  },
  {
    ref: 'BucketLevelPermissions',
    description: 'Contains information about the bucket level permissions for the S3 bucket.',
  },
)

export type BucketLevelPermissions = Static<typeof BucketLevelPermissionsSchema>

export const AccountLevelPermissionsSchema = Type.Object(
  {
    BlockPublicAccess: Type.Optional(
      Type.Intersect([
        BlockPublicAccessSchema,
        Type.Any({
          description:
            "Describes the S3 Block Public Access settings of the bucket's parent account.",
        }),
      ]),
    ),
  },
  {
    ref: 'AccountLevelPermissions',
    description: 'Contains information about the account level permissions on the S3 bucket.',
  },
)

export type AccountLevelPermissions = Static<typeof AccountLevelPermissionsSchema>

export const PermissionConfigurationSchema = Type.Object(
  {
    BucketLevelPermissions: Type.Optional(
      Type.Intersect([
        BucketLevelPermissionsSchema,
        Type.Any({
          description: 'Contains information about the bucket level permissions for the S3 bucket.',
        }),
      ]),
    ),
    AccountLevelPermissions: Type.Optional(
      Type.Intersect([
        AccountLevelPermissionsSchema,
        Type.Any({
          description: 'Contains information about the account level permissions on the S3 bucket.',
        }),
      ]),
    ),
  },
  {
    ref: 'PermissionConfiguration',
    description: 'Contains information about how permissions are configured for the S3 bucket.',
  },
)

export type PermissionConfiguration = Static<typeof PermissionConfigurationSchema>

export const PublicAccessSchema = Type.Object(
  {
    PermissionConfiguration: Type.Optional(
      Type.Intersect([
        PermissionConfigurationSchema,
        Type.Any({
          description:
            'Contains information about how permissions are configured for the S3 bucket.',
        }),
      ]),
    ),
    EffectivePermission: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Describes the effective permission on this bucket after factoring all attached policies.',
        }),
      ]),
    ),
  },
  {
    ref: 'PublicAccess',
    description: 'Describes the public access policies that apply to the S3 bucket.',
  },
)

export type PublicAccess = Static<typeof PublicAccessSchema>

export const S3BucketDetailSchema = Type.Object(
  {
    Arn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the S3 bucket.' }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The name of the S3 bucket.' })]),
    ),
    Type: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'Describes whether the bucket is a source or destination bucket.',
        }),
      ]),
    ),
    CreatedAt: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The date and time the bucket was created at.' }),
      ]),
    ),
    Owner: Type.Optional(
      Type.Intersect([OwnerSchema, Type.Any({ description: 'The owner of the S3 bucket.' })]),
    ),
    Tags: Type.Optional(
      Type.Intersect([TagsSchema, Type.Any({ description: 'All tags attached to the S3 bucket' })]),
    ),
    DefaultServerSideEncryption: Type.Optional(
      Type.Intersect([
        DefaultServerSideEncryptionSchema,
        Type.Any({
          description: 'Describes the server side encryption method used in the S3 bucket.',
        }),
      ]),
    ),
    PublicAccess: Type.Optional(
      Type.Intersect([
        PublicAccessSchema,
        Type.Any({
          description: 'Describes the public access policies that apply to the S3 bucket.',
        }),
      ]),
    ),
  },
  { ref: 'S3BucketDetail', description: 'Contains information on the S3 bucket.' },
)

export type S3BucketDetail = Static<typeof S3BucketDetailSchema>

export const S3BucketDetailsSchema = Type.Array(S3BucketDetailSchema, { ref: 'S3BucketDetails' })

export type S3BucketDetails = Static<typeof S3BucketDetailsSchema>

export const IamInstanceProfileSchema = Type.Object(
  {
    Arn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The profile ARN of the EC2 instance.' }),
      ]),
    ),
    Id: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The profile ID of the EC2 instance.' }),
      ]),
    ),
  },
  {
    ref: 'IamInstanceProfile',
    description: 'Contains information about the EC2 instance profile.',
  },
)

export type IamInstanceProfile = Static<typeof IamInstanceProfileSchema>

export const Ipv6AddressesSchema = Type.Array(StringSchema, { ref: 'Ipv6Addresses' })

export type Ipv6Addresses = Static<typeof Ipv6AddressesSchema>

export const PrivateIpAddressDetailsSchema = Type.Object(
  {
    PrivateDnsName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The private DNS name of the EC2 instance.' }),
      ]),
    ),
    PrivateIpAddress: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The private IP address of the EC2 instance.' }),
      ]),
    ),
  },
  {
    ref: 'PrivateIpAddressDetails',
    description: 'Contains other private IP address information of the EC2 instance.',
  },
)

export type PrivateIpAddressDetails = Static<typeof PrivateIpAddressDetailsSchema>

export const PrivateIpAddressesSchema = Type.Array(PrivateIpAddressDetailsSchema, {
  ref: 'PrivateIpAddresses',
})

export type PrivateIpAddresses = Static<typeof PrivateIpAddressesSchema>

export const SecurityGroupSchema = Type.Object(
  {
    GroupId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The security group ID of the EC2 instance.' }),
      ]),
    ),
    GroupName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The security group name of the EC2 instance.' }),
      ]),
    ),
  },
  {
    ref: 'SecurityGroup',
    description: 'Contains information about the security groups associated with the EC2 instance.',
  },
)

export type SecurityGroup = Static<typeof SecurityGroupSchema>

export const SecurityGroupsSchema = Type.Array(SecurityGroupSchema, { ref: 'SecurityGroups' })

export type SecurityGroups = Static<typeof SecurityGroupsSchema>

export const NetworkInterfaceSchema = Type.Object(
  {
    Ipv6Addresses: Type.Optional(
      Type.Intersect([
        Ipv6AddressesSchema,
        Type.Any({ description: 'A list of IPv6 addresses for the EC2 instance.' }),
      ]),
    ),
    NetworkInterfaceId: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The ID of the network interface.' })]),
    ),
    PrivateDnsName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The private DNS name of the EC2 instance.' }),
      ]),
    ),
    PrivateIpAddress: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The private IP address of the EC2 instance.' }),
      ]),
    ),
    PrivateIpAddresses: Type.Optional(
      Type.Intersect([
        PrivateIpAddressesSchema,
        Type.Any({ description: 'Other private IP address information of the EC2 instance.' }),
      ]),
    ),
    PublicDnsName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The public DNS name of the EC2 instance.' }),
      ]),
    ),
    PublicIp: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The public IP address of the EC2 instance.' }),
      ]),
    ),
    SecurityGroups: Type.Optional(
      Type.Intersect([
        SecurityGroupsSchema,
        Type.Any({ description: 'The security groups associated with the EC2 instance.' }),
      ]),
    ),
    SubnetId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The subnet ID of the EC2 instance.' }),
      ]),
    ),
    VpcId: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The VPC ID of the EC2 instance.' })]),
    ),
  },
  {
    ref: 'NetworkInterface',
    description: 'Contains information about the elastic network interface of the EC2 instance.',
  },
)

export type NetworkInterface = Static<typeof NetworkInterfaceSchema>

export const NetworkInterfacesSchema = Type.Array(NetworkInterfaceSchema, {
  ref: 'NetworkInterfaces',
})

export type NetworkInterfaces = Static<typeof NetworkInterfacesSchema>

export const ProductCodeSchema = Type.Object(
  {
    Code: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The product code information.' })]),
    ),
    ProductType: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The product code type.' })]),
    ),
  },
  {
    ref: 'ProductCode',
    description: 'Contains information about the product code for the EC2 instance.',
  },
)

export type ProductCode = Static<typeof ProductCodeSchema>

export const ProductCodesSchema = Type.Array(ProductCodeSchema, { ref: 'ProductCodes' })

export type ProductCodes = Static<typeof ProductCodesSchema>

export const InstanceDetailsSchema = Type.Object(
  {
    AvailabilityZone: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The Availability Zone of the EC2 instance.' }),
      ]),
    ),
    IamInstanceProfile: Type.Optional(
      Type.Intersect([
        IamInstanceProfileSchema,
        Type.Any({ description: 'The profile information of the EC2 instance.' }),
      ]),
    ),
    ImageDescription: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The image description of the EC2 instance.' }),
      ]),
    ),
    ImageId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The image ID of the EC2 instance.' }),
      ]),
    ),
    InstanceId: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The ID of the EC2 instance.' })]),
    ),
    InstanceState: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The state of the EC2 instance.' })]),
    ),
    InstanceType: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The type of the EC2 instance.' })]),
    ),
    OutpostArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the Amazon Web Services Outpost. Only applicable to Amazon Web Services Outposts instances.',
        }),
      ]),
    ),
    LaunchTime: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The launch time of the EC2 instance.' }),
      ]),
    ),
    NetworkInterfaces: Type.Optional(
      Type.Intersect([
        NetworkInterfacesSchema,
        Type.Any({ description: 'The elastic network interface information of the EC2 instance.' }),
      ]),
    ),
    Platform: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The platform of the EC2 instance.' }),
      ]),
    ),
    ProductCodes: Type.Optional(
      Type.Intersect([
        ProductCodesSchema,
        Type.Any({ description: 'The product code of the EC2 instance.' }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([TagsSchema, Type.Any({ description: 'The tags of the EC2 instance.' })]),
    ),
  },
  { ref: 'InstanceDetails', description: 'Contains information about the details of an instance.' },
)

export type InstanceDetails = Static<typeof InstanceDetailsSchema>

export const EksClusterDetailsSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'EKS cluster name.' })]),
    ),
    Arn: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'EKS cluster ARN.' })]),
    ),
    VpcId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The VPC ID to which the EKS cluster is attached.' }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The EKS cluster status.' })]),
    ),
    Tags: Type.Optional(
      Type.Intersect([TagsSchema, Type.Any({ description: 'The EKS cluster tags.' })]),
    ),
    CreatedAt: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The timestamp when the EKS cluster was created.' }),
      ]),
    ),
  },
  {
    ref: 'EksClusterDetails',
    description: 'Details about the EKS cluster involved in a Kubernetes finding.',
  },
)

export type EksClusterDetails = Static<typeof EksClusterDetailsSchema>

export const GroupsSchema = Type.Array(StringSchema, { ref: 'Groups' })

export type Groups = Static<typeof GroupsSchema>

export const KubernetesUserDetailsSchema = Type.Object(
  {
    Username: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The username of the user who called the Kubernetes API.' }),
      ]),
    ),
    Uid: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The user ID of the user who called the Kubernetes API.' }),
      ]),
    ),
    Groups: Type.Optional(
      Type.Intersect([
        GroupsSchema,
        Type.Any({
          description: 'The groups that include the user who called the Kubernetes API.',
        }),
      ]),
    ),
  },
  {
    ref: 'KubernetesUserDetails',
    description: 'Details about the Kubernetes user involved in a Kubernetes finding.',
  },
)

export type KubernetesUserDetails = Static<typeof KubernetesUserDetailsSchema>

export const VolumeMountSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'Volume mount name.' })]),
    ),
    MountPath: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'Volume mount path.' })]),
    ),
  },
  { ref: 'VolumeMount', description: 'Container volume mount.' },
)

export type VolumeMount = Static<typeof VolumeMountSchema>

export const VolumeMountsSchema = Type.Array(VolumeMountSchema, { ref: 'VolumeMounts' })

export type VolumeMounts = Static<typeof VolumeMountsSchema>

export const SecurityContextSchema = Type.Object(
  {
    Privileged: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({ description: 'Whether the container is privileged.' }),
      ]),
    ),
  },
  { ref: 'SecurityContext', description: 'Container security context.' },
)

export type SecurityContext = Static<typeof SecurityContextSchema>

export const ContainerSchema = Type.Object(
  {
    ContainerRuntime: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The container runtime (such as, Docker or containerd) used to run the container.',
        }),
      ]),
    ),
    Id: Type.Optional(Type.Intersect([StringSchema, Type.Any({ description: 'Container ID.' })])),
    Name: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'Container name.' })]),
    ),
    Image: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'Container image.' })]),
    ),
    ImagePrefix: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Part of the image name before the last slash. For example, imagePrefix for public.ecr.aws/amazonlinux/amazonlinux:latest would be public.ecr.aws/amazonlinux. If the image name is relative and does not have a slash, this field is empty.',
        }),
      ]),
    ),
    VolumeMounts: Type.Optional(
      Type.Intersect([VolumeMountsSchema, Type.Any({ description: 'Container volume mounts.' })]),
    ),
    SecurityContext: Type.Optional(
      Type.Intersect([
        SecurityContextSchema,
        Type.Any({ description: 'Container security context.' }),
      ]),
    ),
  },
  { ref: 'Container', description: 'Details of a container.' },
)

export type Container = Static<typeof ContainerSchema>

export const ContainersSchema = Type.Array(ContainerSchema, { ref: 'Containers' })

export type Containers = Static<typeof ContainersSchema>

export const HostPathSchema = Type.Object(
  {
    Path: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'Path of the file or directory on the host that the volume maps to.',
        }),
      ]),
    ),
  },
  {
    ref: 'HostPath',
    description:
      'Represents a pre-existing file or directory on the host machine that the volume maps to.',
  },
)

export type HostPath = Static<typeof HostPathSchema>

export const VolumeSchema = Type.Object(
  {
    Name: Type.Optional(Type.Intersect([StringSchema, Type.Any({ description: 'Volume name.' })])),
    HostPath: Type.Optional(
      Type.Intersect([
        HostPathSchema,
        Type.Any({
          description:
            'Represents a pre-existing file or directory on the host machine that the volume maps to.',
        }),
      ]),
    ),
  },
  { ref: 'Volume', description: 'Volume used by the Kubernetes workload.' },
)

export type Volume = Static<typeof VolumeSchema>

export const VolumesSchema = Type.Array(VolumeSchema, { ref: 'Volumes' })

export type Volumes = Static<typeof VolumesSchema>

export const KubernetesWorkloadDetailsSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'Kubernetes workload name.' })]),
    ),
    Type: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'Kubernetes workload type (e.g. Pod, Deployment, etc.).' }),
      ]),
    ),
    Uid: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'Kubernetes workload ID.' })]),
    ),
    Namespace: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'Kubernetes namespace that the workload is part of.' }),
      ]),
    ),
    HostNetwork: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Whether the hostNetwork flag is enabled for the pods included in the workload.',
        }),
      ]),
    ),
    Containers: Type.Optional(
      Type.Intersect([
        ContainersSchema,
        Type.Any({ description: 'Containers running as part of the Kubernetes workload.' }),
      ]),
    ),
    Volumes: Type.Optional(
      Type.Intersect([
        VolumesSchema,
        Type.Any({ description: 'Volumes used by the Kubernetes workload.' }),
      ]),
    ),
  },
  {
    ref: 'KubernetesWorkloadDetails',
    description: 'Details about the Kubernetes workload involved in a Kubernetes finding.',
  },
)

export type KubernetesWorkloadDetails = Static<typeof KubernetesWorkloadDetailsSchema>

export const KubernetesDetailsSchema = Type.Object(
  {
    KubernetesUserDetails: Type.Optional(
      Type.Intersect([
        KubernetesUserDetailsSchema,
        Type.Any({
          description: 'Details about the Kubernetes user involved in a Kubernetes finding.',
        }),
      ]),
    ),
    KubernetesWorkloadDetails: Type.Optional(
      Type.Intersect([
        KubernetesWorkloadDetailsSchema,
        Type.Any({
          description: 'Details about the Kubernetes workload involved in a Kubernetes finding.',
        }),
      ]),
    ),
  },
  {
    ref: 'KubernetesDetails',
    description:
      'Details about Kubernetes resources such as a Kubernetes user or workload resource involved in a Kubernetes finding.',
  },
)

export type KubernetesDetails = Static<typeof KubernetesDetailsSchema>

export const EbsVolumeDetailsSchema = Type.Object(
  {
    ScannedVolumeDetails: Type.Optional(
      Type.Intersect([
        VolumeDetailsSchema,
        Type.Any({ description: 'List of EBS volumes that were scanned.' }),
      ]),
    ),
    SkippedVolumeDetails: Type.Optional(
      Type.Intersect([
        VolumeDetailsSchema,
        Type.Any({ description: 'List of EBS volumes that were skipped from the malware scan.' }),
      ]),
    ),
  },
  {
    ref: 'EbsVolumeDetails',
    description: 'Contains list of scanned and skipped EBS volumes with details.',
  },
)

export type EbsVolumeDetails = Static<typeof EbsVolumeDetailsSchema>

export const EcsTaskDetailsSchema = Type.Object(
  {
    Arn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the task.' }),
      ]),
    ),
    DefinitionArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The ARN of the task definition that creates the task.' }),
      ]),
    ),
    Version: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The version counter for the task.' }),
      ]),
    ),
    TaskCreatedAt: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The Unix timestamp for the time when the task was created.' }),
      ]),
    ),
    StartedAt: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The Unix timestamp for the time when the task started.' }),
      ]),
    ),
    StartedBy: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'Contains the tag specified when a task is started.' }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([TagsSchema, Type.Any({ description: 'The tags of the ECS Task.' })]),
    ),
    Volumes: Type.Optional(
      Type.Intersect([
        VolumesSchema,
        Type.Any({ description: 'The list of data volume definitions for the task.' }),
      ]),
    ),
    Containers: Type.Optional(
      Type.Intersect([
        ContainersSchema,
        Type.Any({ description: "The containers that's associated with the task." }),
      ]),
    ),
    Group: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: "The name of the task group that's associated with the task." }),
      ]),
    ),
  },
  { ref: 'EcsTaskDetails', description: 'Contains information about the task in an ECS cluster.' },
)

export type EcsTaskDetails = Static<typeof EcsTaskDetailsSchema>

export const EcsClusterDetailsSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The name of the ECS Cluster.' })]),
    ),
    Arn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) that identifies the cluster.' }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The status of the ECS cluster.' })]),
    ),
    ActiveServicesCount: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description: 'The number of services that are running on the cluster in an ACTIVE state.',
        }),
      ]),
    ),
    RegisteredContainerInstancesCount: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({ description: 'The number of container instances registered into the cluster.' }),
      ]),
    ),
    RunningTasksCount: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description: 'The number of tasks in the cluster that are in the RUNNING state.',
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([TagsSchema, Type.Any({ description: 'The tags of the ECS Cluster.' })]),
    ),
    TaskDetails: Type.Optional(
      Type.Intersect([
        EcsTaskDetailsSchema,
        Type.Any({ description: 'Contains information about the details of the ECS Task.' }),
      ]),
    ),
  },
  {
    ref: 'EcsClusterDetails',
    description: 'Contains information about the details of the ECS Cluster.',
  },
)

export type EcsClusterDetails = Static<typeof EcsClusterDetailsSchema>

export const RdsDbInstanceDetailsSchema = Type.Object(
  {
    DbInstanceIdentifier: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The identifier associated to the database instance that was involved in the finding.',
        }),
      ]),
    ),
    Engine: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The database engine of the database instance involved in the finding.',
        }),
      ]),
    ),
    EngineVersion: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The version of the database engine that was involved in the finding.',
        }),
      ]),
    ),
    DbClusterIdentifier: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The identifier of the database cluster that contains the database instance ID involved in the finding.',
        }),
      ]),
    ),
    DbInstanceArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) that identifies the database instance involved in the finding.',
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagsSchema,
        Type.Any({
          description: 'Instance tag key-value pairs associated with the database instance ID.',
        }),
      ]),
    ),
  },
  {
    ref: 'RdsDbInstanceDetails',
    description:
      'Contains information about the resource type <code>RDSDBInstance</code> involved in a GuardDuty finding.',
  },
)

export type RdsDbInstanceDetails = Static<typeof RdsDbInstanceDetailsSchema>

export const RdsDbUserDetailsSchema = Type.Object(
  {
    User: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The user name used in the anomalous login attempt.' }),
      ]),
    ),
    Application: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The application name used in the anomalous login attempt.' }),
      ]),
    ),
    Database: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The name of the database instance involved in the anomalous login attempt.',
        }),
      ]),
    ),
    Ssl: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The version of the Secure Socket Layer (SSL) used for the network.',
        }),
      ]),
    ),
    AuthMethod: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The authentication method used by the user involved in the finding.',
        }),
      ]),
    ),
  },
  {
    ref: 'RdsDbUserDetails',
    description:
      'Contains information about the user and authentication details for a database instance involved in the finding.',
  },
)

export type RdsDbUserDetails = Static<typeof RdsDbUserDetailsSchema>

export const SubnetIdsSchema = Type.Array(StringSchema, { ref: 'SubnetIds' })

export type SubnetIds = Static<typeof SubnetIdsSchema>

export const VpcConfigSchema = Type.Object(
  {
    SubnetIds: Type.Optional(
      Type.Intersect([
        SubnetIdsSchema,
        Type.Any({
          description:
            'The identifiers of the subnets that are associated with your Lambda function.',
        }),
      ]),
    ),
    VpcId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The identifier of the Amazon Virtual Private Cloud.' }),
      ]),
    ),
    SecurityGroups: Type.Optional(
      Type.Intersect([
        SecurityGroupsSchema,
        Type.Any({
          description: 'The identifier of the security group attached to the Lambda function.',
        }),
      ]),
    ),
  },
  {
    ref: 'VpcConfig',
    description:
      'Amazon Virtual Private Cloud configuration details associated with your Lambda function.',
  },
)

export type VpcConfig = Static<typeof VpcConfigSchema>

export const LambdaDetailsSchema = Type.Object(
  {
    FunctionArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'Amazon Resource Name (ARN) of the Lambda function.' }),
      ]),
    ),
    FunctionName: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'Name of the Lambda function.' })]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'Description of the Lambda function.' }),
      ]),
    ),
    LastModifiedAt: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'The timestamp when the Lambda function was last modified. This field is in the UTC date string format <code>(2023-03-22T19:37:20.168Z)</code>.',
        }),
      ]),
    ),
    RevisionId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The revision ID of the Lambda function version.' }),
      ]),
    ),
    FunctionVersion: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The version of the Lambda function.' }),
      ]),
    ),
    Role: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The execution role of the Lambda function.' }),
      ]),
    ),
    VpcConfig: Type.Optional(
      Type.Intersect([
        VpcConfigSchema,
        Type.Any({
          description:
            'Amazon Virtual Private Cloud configuration details associated with your Lambda function.',
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagsSchema,
        Type.Any({
          description:
            'A list of tags attached to this resource, listed in the format of <code>key</code>:<code>value</code> pair.',
        }),
      ]),
    ),
  },
  {
    ref: 'LambdaDetails',
    description: 'Information about the Lambda function involved in the finding.',
  },
)

export type LambdaDetails = Static<typeof LambdaDetailsSchema>

export const ResourceSchema = Type.Object(
  {
    AccessKeyDetails: Type.Optional(
      Type.Intersect([
        AccessKeyDetailsSchema,
        Type.Any({
          description:
            'The IAM access key details (user information) of a user that engaged in the activity that prompted GuardDuty to generate a finding.',
        }),
      ]),
    ),
    S3BucketDetails: Type.Optional(
      Type.Intersect([
        S3BucketDetailsSchema,
        Type.Any({ description: 'Contains information on the S3 bucket.' }),
      ]),
    ),
    InstanceDetails: Type.Optional(
      Type.Intersect([
        InstanceDetailsSchema,
        Type.Any({
          description:
            'The information about the EC2 instance associated with the activity that prompted GuardDuty to generate a finding.',
        }),
      ]),
    ),
    EksClusterDetails: Type.Optional(
      Type.Intersect([
        EksClusterDetailsSchema,
        Type.Any({
          description: 'Details about the EKS cluster involved in a Kubernetes finding.',
        }),
      ]),
    ),
    KubernetesDetails: Type.Optional(
      Type.Intersect([
        KubernetesDetailsSchema,
        Type.Any({
          description:
            'Details about the Kubernetes user and workload involved in a Kubernetes finding.',
        }),
      ]),
    ),
    ResourceType: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The type of Amazon Web Services resource.' }),
      ]),
    ),
    EbsVolumeDetails: Type.Optional(
      Type.Intersect([
        EbsVolumeDetailsSchema,
        Type.Any({ description: 'Contains list of scanned and skipped EBS volumes with details.' }),
      ]),
    ),
    EcsClusterDetails: Type.Optional(
      Type.Intersect([
        EcsClusterDetailsSchema,
        Type.Any({ description: 'Contains information about the details of the ECS Cluster.' }),
      ]),
    ),
    ContainerDetails: Type.Optional(Type.Intersect([ContainerSchema, Type.Any()])),
    RdsDbInstanceDetails: Type.Optional(
      Type.Intersect([
        RdsDbInstanceDetailsSchema,
        Type.Any({
          description:
            'Contains information about the database instance to which an anomalous login attempt was made.',
        }),
      ]),
    ),
    RdsDbUserDetails: Type.Optional(
      Type.Intersect([
        RdsDbUserDetailsSchema,
        Type.Any({
          description:
            'Contains information about the user details through which anomalous login attempt was made.',
        }),
      ]),
    ),
    LambdaDetails: Type.Optional(
      Type.Intersect([
        LambdaDetailsSchema,
        Type.Any({
          description:
            'Contains information about the Lambda function that was involved in a finding.',
        }),
      ]),
    ),
  },
  {
    ref: 'Resource',
    description:
      'Contains information about the Amazon Web Services resource associated with the activity that prompted GuardDuty to generate a finding.',
  },
)

export type Resource = Static<typeof ResourceSchema>

export const DomainDetailsSchema = Type.Object(
  {
    Domain: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The domain information for the Amazon Web Services API call.' }),
      ]),
    ),
  },
  { ref: 'DomainDetails', description: 'Contains information about the domain.' },
)

export type DomainDetails = Static<typeof DomainDetailsSchema>

export const CitySchema = Type.Object(
  {
    CityName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The city name of the remote IP address.' }),
      ]),
    ),
  },
  {
    ref: 'City',
    description: 'Contains information about the city associated with the IP address.',
  },
)

export type City = Static<typeof CitySchema>

export const CountrySchema = Type.Object(
  {
    CountryCode: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The country code of the remote IP address.' }),
      ]),
    ),
    CountryName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The country name of the remote IP address.' }),
      ]),
    ),
  },
  {
    ref: 'Country',
    description: 'Contains information about the country where the remote IP address is located.',
  },
)

export type Country = Static<typeof CountrySchema>

export const GeoLocationSchema = Type.Object(
  {
    Lat: Type.Optional(
      Type.Intersect([
        DoubleSchema,
        Type.Any({ description: 'The latitude information of the remote IP address.' }),
      ]),
    ),
    Lon: Type.Optional(
      Type.Intersect([
        DoubleSchema,
        Type.Any({ description: 'The longitude information of the remote IP address.' }),
      ]),
    ),
  },
  {
    ref: 'GeoLocation',
    description: 'Contains information about the location of the remote IP address.',
  },
)

export type GeoLocation = Static<typeof GeoLocationSchema>

export const OrganizationSchema = Type.Object(
  {
    Asn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The Autonomous System Number (ASN) of the internet provider of the remote IP address.',
        }),
      ]),
    ),
    AsnOrg: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The organization that registered this ASN.' }),
      ]),
    ),
    Isp: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The ISP information for the internet provider.' }),
      ]),
    ),
    Org: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The name of the internet provider.' }),
      ]),
    ),
  },
  {
    ref: 'Organization',
    description: 'Contains information about the ISP organization of the remote IP address.',
  },
)

export type Organization = Static<typeof OrganizationSchema>

export const RemoteIpDetailsSchema = Type.Object(
  {
    City: Type.Optional(
      Type.Intersect([
        CitySchema,
        Type.Any({ description: 'The city information of the remote IP address.' }),
      ]),
    ),
    Country: Type.Optional(
      Type.Intersect([
        CountrySchema,
        Type.Any({ description: 'The country code of the remote IP address.' }),
      ]),
    ),
    GeoLocation: Type.Optional(
      Type.Intersect([
        GeoLocationSchema,
        Type.Any({ description: 'The location information of the remote IP address.' }),
      ]),
    ),
    IpAddressV4: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The IPv4 remote address of the connection.' }),
      ]),
    ),
    Organization: Type.Optional(
      Type.Intersect([
        OrganizationSchema,
        Type.Any({ description: 'The ISP organization information of the remote IP address.' }),
      ]),
    ),
  },
  {
    ref: 'RemoteIpDetails',
    description: 'Contains information about the remote IP address of the connection.',
  },
)

export type RemoteIpDetails = Static<typeof RemoteIpDetailsSchema>

export const RemoteAccountDetailsSchema = Type.Object(
  {
    AccountId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The Amazon Web Services account ID of the remote API caller.' }),
      ]),
    ),
    Affiliated: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Details on whether the Amazon Web Services account of the remote API caller is related to your GuardDuty environment. If this value is <code>True</code> the API caller is affiliated to your account in some way. If it is <code>False</code> the API caller is from outside your environment.',
        }),
      ]),
    ),
  },
  {
    ref: 'RemoteAccountDetails',
    description:
      'Contains details about the remote Amazon Web Services account that made the API call.',
  },
)

export type RemoteAccountDetails = Static<typeof RemoteAccountDetailsSchema>

export const AffectedResourcesSchema = Type.Record(Type.String(), StringSchema, {
  ref: 'AffectedResources',
})

export type AffectedResources = Static<typeof AffectedResourcesSchema>

export const AwsApiCallActionSchema = Type.Object(
  {
    Api: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The Amazon Web Services API name.' }),
      ]),
    ),
    CallerType: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The Amazon Web Services API caller type.' }),
      ]),
    ),
    DomainDetails: Type.Optional(
      Type.Intersect([
        DomainDetailsSchema,
        Type.Any({ description: 'The domain information for the Amazon Web Services API call.' }),
      ]),
    ),
    ErrorCode: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The error code of the failed Amazon Web Services API action.' }),
      ]),
    ),
    UserAgent: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The agent through which the API request was made.' }),
      ]),
    ),
    RemoteIpDetails: Type.Optional(
      Type.Intersect([
        RemoteIpDetailsSchema,
        Type.Any({
          description:
            'The remote IP information of the connection that initiated the Amazon Web Services API call.',
        }),
      ]),
    ),
    ServiceName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The Amazon Web Services service name whose API was invoked.' }),
      ]),
    ),
    RemoteAccountDetails: Type.Optional(
      Type.Intersect([
        RemoteAccountDetailsSchema,
        Type.Any({
          description:
            'The details of the Amazon Web Services account that made the API call. This field appears if the call was made from outside your account.',
        }),
      ]),
    ),
    AffectedResources: Type.Optional(
      Type.Intersect([
        AffectedResourcesSchema,
        Type.Any({
          description:
            'The details of the Amazon Web Services account that made the API call. This field identifies the resources that were affected by this API call.',
        }),
      ]),
    ),
  },
  { ref: 'AwsApiCallAction', description: 'Contains information about the API action.' },
)

export type AwsApiCallAction = Static<typeof AwsApiCallActionSchema>

export const DnsRequestActionSchema = Type.Object(
  {
    Domain: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The domain information for the API request.' }),
      ]),
    ),
    Protocol: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The network connection protocol observed in the activity that prompted GuardDuty to generate the finding.',
        }),
      ]),
    ),
    Blocked: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({ description: 'Indicates whether the targeted port is blocked.' }),
      ]),
    ),
  },
  {
    ref: 'DnsRequestAction',
    description: 'Contains information about the DNS_REQUEST action described in this finding.',
  },
)

export type DnsRequestAction = Static<typeof DnsRequestActionSchema>

export const LocalPortDetailsSchema = Type.Object(
  {
    Port: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({ description: 'The port number of the local connection.' }),
      ]),
    ),
    PortName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The port name of the local connection.' }),
      ]),
    ),
  },
  {
    ref: 'LocalPortDetails',
    description: 'Contains information about the port for the local connection.',
  },
)

export type LocalPortDetails = Static<typeof LocalPortDetailsSchema>

export const LocalIpDetailsSchema = Type.Object(
  {
    IpAddressV4: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The IPv4 local address of the connection.' }),
      ]),
    ),
  },
  {
    ref: 'LocalIpDetails',
    description: 'Contains information about the local IP address of the connection.',
  },
)

export type LocalIpDetails = Static<typeof LocalIpDetailsSchema>

export const RemotePortDetailsSchema = Type.Object(
  {
    Port: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({ description: 'The port number of the remote connection.' }),
      ]),
    ),
    PortName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The port name of the remote connection.' }),
      ]),
    ),
  },
  { ref: 'RemotePortDetails', description: 'Contains information about the remote port.' },
)

export type RemotePortDetails = Static<typeof RemotePortDetailsSchema>

export const NetworkConnectionActionSchema = Type.Object(
  {
    Blocked: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description: 'Indicates whether EC2 blocked the network connection to your instance.',
        }),
      ]),
    ),
    ConnectionDirection: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The network connection direction.' }),
      ]),
    ),
    LocalPortDetails: Type.Optional(
      Type.Intersect([
        LocalPortDetailsSchema,
        Type.Any({ description: 'The local port information of the connection.' }),
      ]),
    ),
    Protocol: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The network connection protocol.' })]),
    ),
    LocalIpDetails: Type.Optional(
      Type.Intersect([
        LocalIpDetailsSchema,
        Type.Any({ description: 'The local IP information of the connection.' }),
      ]),
    ),
    RemoteIpDetails: Type.Optional(
      Type.Intersect([
        RemoteIpDetailsSchema,
        Type.Any({ description: 'The remote IP information of the connection.' }),
      ]),
    ),
    RemotePortDetails: Type.Optional(
      Type.Intersect([
        RemotePortDetailsSchema,
        Type.Any({ description: 'The remote port information of the connection.' }),
      ]),
    ),
  },
  {
    ref: 'NetworkConnectionAction',
    description:
      'Contains information about the NETWORK_CONNECTION action described in the finding.',
  },
)

export type NetworkConnectionAction = Static<typeof NetworkConnectionActionSchema>

export const PortProbeDetailSchema = Type.Object(
  {
    LocalPortDetails: Type.Optional(
      Type.Intersect([
        LocalPortDetailsSchema,
        Type.Any({ description: 'The local port information of the connection.' }),
      ]),
    ),
    LocalIpDetails: Type.Optional(
      Type.Intersect([
        LocalIpDetailsSchema,
        Type.Any({ description: 'The local IP information of the connection.' }),
      ]),
    ),
    RemoteIpDetails: Type.Optional(
      Type.Intersect([
        RemoteIpDetailsSchema,
        Type.Any({ description: 'The remote IP information of the connection.' }),
      ]),
    ),
  },
  { ref: 'PortProbeDetail', description: 'Contains information about the port probe details.' },
)

export type PortProbeDetail = Static<typeof PortProbeDetailSchema>

export const PortProbeDetailsSchema = Type.Array(PortProbeDetailSchema, { ref: 'PortProbeDetails' })

export type PortProbeDetails = Static<typeof PortProbeDetailsSchema>

export const PortProbeActionSchema = Type.Object(
  {
    Blocked: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Indicates whether EC2 blocked the port probe to the instance, such as with an ACL.',
        }),
      ]),
    ),
    PortProbeDetails: Type.Optional(
      Type.Intersect([
        PortProbeDetailsSchema,
        Type.Any({ description: 'A list of objects related to port probe details.' }),
      ]),
    ),
  },
  {
    ref: 'PortProbeAction',
    description: 'Contains information about the PORT_PROBE action described in the finding.',
  },
)

export type PortProbeAction = Static<typeof PortProbeActionSchema>

export const SourceIpsSchema = Type.Array(StringSchema, { ref: 'SourceIps' })

export type SourceIps = Static<typeof SourceIpsSchema>

export const KubernetesApiCallActionSchema = Type.Object(
  {
    RequestUri: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The Kubernetes API request URI.' })]),
    ),
    Verb: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The Kubernetes API request HTTP verb.' }),
      ]),
    ),
    SourceIps: Type.Optional(
      Type.Intersect([
        SourceIpsSchema,
        Type.Any({
          description:
            'The IP of the Kubernetes API caller and the IPs of any proxies or load balancers between the caller and the API endpoint.',
        }),
      ]),
    ),
    UserAgent: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The user agent of the caller of the Kubernetes API.' }),
      ]),
    ),
    RemoteIpDetails: Type.Optional(Type.Intersect([RemoteIpDetailsSchema, Type.Any()])),
    StatusCode: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description: 'The resulting HTTP response code of the Kubernetes API call action.',
        }),
      ]),
    ),
    Parameters: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'Parameters related to the Kubernetes API call action.' }),
      ]),
    ),
  },
  {
    ref: 'KubernetesApiCallAction',
    description: 'Information about the Kubernetes API call action described in this finding.',
  },
)

export type KubernetesApiCallAction = Static<typeof KubernetesApiCallActionSchema>

export const LoginAttributeSchema = Type.Object(
  {
    User: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'Indicates the user name which attempted to log in.' }),
      ]),
    ),
    Application: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'Indicates the application name used to attempt log in.' }),
      ]),
    ),
    FailedLoginAttempts: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            'Represents the sum of failed (unsuccessful) login attempts made to establish a connection to the database instance.',
        }),
      ]),
    ),
    SuccessfulLoginAttempts: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            'Represents the sum of successful connections (a correct combination of login attributes) made to the database instance by the actor.',
        }),
      ]),
    ),
  },
  { ref: 'LoginAttribute', description: 'Information about the login attempts.' },
)

export type LoginAttribute = Static<typeof LoginAttributeSchema>

export const LoginAttributesSchema = Type.Array(LoginAttributeSchema, { ref: 'LoginAttributes' })

export type LoginAttributes = Static<typeof LoginAttributesSchema>

export const RdsLoginAttemptActionSchema = Type.Object(
  {
    RemoteIpDetails: Type.Optional(Type.Intersect([RemoteIpDetailsSchema, Type.Any()])),
    LoginAttributes: Type.Optional(
      Type.Intersect([
        LoginAttributesSchema,
        Type.Any({ description: 'Indicates the login attributes used in the login attempt.' }),
      ]),
    ),
  },
  {
    ref: 'RdsLoginAttemptAction',
    description:
      'Indicates that a login attempt was made to the potentially compromised database from a remote IP address.',
  },
)

export type RdsLoginAttemptAction = Static<typeof RdsLoginAttemptActionSchema>

export const ActionSchema = Type.Object(
  {
    ActionType: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The GuardDuty finding activity type.' }),
      ]),
    ),
    AwsApiCallAction: Type.Optional(
      Type.Intersect([
        AwsApiCallActionSchema,
        Type.Any({
          description: 'Information about the AWS_API_CALL action described in this finding.',
        }),
      ]),
    ),
    DnsRequestAction: Type.Optional(
      Type.Intersect([
        DnsRequestActionSchema,
        Type.Any({
          description: 'Information about the DNS_REQUEST action described in this finding.',
        }),
      ]),
    ),
    NetworkConnectionAction: Type.Optional(
      Type.Intersect([
        NetworkConnectionActionSchema,
        Type.Any({
          description: 'Information about the NETWORK_CONNECTION action described in this finding.',
        }),
      ]),
    ),
    PortProbeAction: Type.Optional(
      Type.Intersect([
        PortProbeActionSchema,
        Type.Any({
          description: 'Information about the PORT_PROBE action described in this finding.',
        }),
      ]),
    ),
    KubernetesApiCallAction: Type.Optional(
      Type.Intersect([
        KubernetesApiCallActionSchema,
        Type.Any({
          description:
            'Information about the Kubernetes API call action described in this finding.',
        }),
      ]),
    ),
    RdsLoginAttemptAction: Type.Optional(
      Type.Intersect([
        RdsLoginAttemptActionSchema,
        Type.Any({
          description:
            'Information about <code>RDS_LOGIN_ATTEMPT</code> action described in this finding.',
        }),
      ]),
    ),
  },
  { ref: 'Action', description: 'Contains information about actions.' },
)

export type Action = Static<typeof ActionSchema>

export const ThreatNamesSchema = Type.Array(StringSchema, { ref: 'ThreatNames' })

export type ThreatNames = Static<typeof ThreatNamesSchema>

export const ThreatIntelligenceDetailSchema = Type.Object(
  {
    ThreatListName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The name of the threat intelligence list that triggered the finding.',
        }),
      ]),
    ),
    ThreatNames: Type.Optional(
      Type.Intersect([
        ThreatNamesSchema,
        Type.Any({
          description:
            'A list of names of the threats in the threat intelligence list that triggered the finding.',
        }),
      ]),
    ),
  },
  {
    ref: 'ThreatIntelligenceDetail',
    description:
      'An instance of a threat intelligence detail that constitutes evidence for the finding.',
  },
)

export type ThreatIntelligenceDetail = Static<typeof ThreatIntelligenceDetailSchema>

export const ThreatIntelligenceDetailsSchema = Type.Array(ThreatIntelligenceDetailSchema, {
  ref: 'ThreatIntelligenceDetails',
})

export type ThreatIntelligenceDetails = Static<typeof ThreatIntelligenceDetailsSchema>

export const EvidenceSchema = Type.Object(
  {
    ThreatIntelligenceDetails: Type.Optional(
      Type.Intersect([
        ThreatIntelligenceDetailsSchema,
        Type.Any({ description: 'A list of threat intelligence details related to the evidence.' }),
      ]),
    ),
  },
  {
    ref: 'Evidence',
    description: 'Contains information about the reason that the finding was generated.',
  },
)

export type Evidence = Static<typeof EvidenceSchema>

export const ServiceAdditionalInfoSchema = Type.Object(
  {
    Value: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'This field specifies the value of the additional information.' }),
      ]),
    ),
    Type: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'Describes the type of the additional information.' }),
      ]),
    ),
  },
  {
    ref: 'ServiceAdditionalInfo',
    description: 'Additional information about the generated finding.',
  },
)

export type ServiceAdditionalInfo = Static<typeof ServiceAdditionalInfoSchema>

export const SourcesSchema = Type.Array(StringSchema, { ref: 'Sources' })

export type Sources = Static<typeof SourcesSchema>

export const ScannedItemCountSchema = Type.Object(
  {
    TotalGb: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({ description: 'Total GB of files scanned for malware.' }),
      ]),
    ),
    Files: Type.Optional(
      Type.Intersect([IntegerSchema, Type.Any({ description: 'Number of files scanned.' })]),
    ),
    Volumes: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({ description: 'Total number of scanned volumes.' }),
      ]),
    ),
  },
  { ref: 'ScannedItemCount', description: 'Total number of scanned files.' },
)

export type ScannedItemCount = Static<typeof ScannedItemCountSchema>

export const ThreatsDetectedItemCountSchema = Type.Object(
  {
    Files: Type.Optional(
      Type.Intersect([IntegerSchema, Type.Any({ description: 'Total number of infected files.' })]),
    ),
  },
  { ref: 'ThreatsDetectedItemCount', description: 'Contains total number of infected files.' },
)

export type ThreatsDetectedItemCount = Static<typeof ThreatsDetectedItemCountSchema>

export const HighestSeverityThreatDetailsSchema = Type.Object(
  {
    Severity: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'Severity level of the highest severity threat detected.' }),
      ]),
    ),
    ThreatName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Threat name of the highest severity threat detected as part of the malware scan.',
        }),
      ]),
    ),
    Count: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description: 'Total number of infected files with the highest severity threat detected.',
        }),
      ]),
    ),
  },
  {
    ref: 'HighestSeverityThreatDetails',
    description:
      'Contains details of the highest severity threat detected during scan and number of infected files.',
  },
)

export type HighestSeverityThreatDetails = Static<typeof HighestSeverityThreatDetailsSchema>

export const ScanFilePathSchema = Type.Object(
  {
    FilePath: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The file path of the infected file.' }),
      ]),
    ),
    VolumeArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'EBS volume Arn details of the infected file.' }),
      ]),
    ),
    Hash: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The hash value of the infected file.' }),
      ]),
    ),
    FileName: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'File name of the infected file.' })]),
    ),
  },
  {
    ref: 'ScanFilePath',
    description: 'Contains details of infected file including name, file path and hash.',
  },
)

export type ScanFilePath = Static<typeof ScanFilePathSchema>

export const FilePathsSchema = Type.Array(ScanFilePathSchema, { ref: 'FilePaths' })

export type FilePaths = Static<typeof FilePathsSchema>

export const ScanThreatNameSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The name of the identified threat.' }),
      ]),
    ),
    Severity: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'Severity of threat identified as part of the malware scan.' }),
      ]),
    ),
    ItemCount: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({ description: 'Total number of files infected with given threat.' }),
      ]),
    ),
    FilePaths: Type.Optional(
      Type.Intersect([
        FilePathsSchema,
        Type.Any({ description: 'List of infected files in EBS volume with details.' }),
      ]),
    ),
  },
  {
    ref: 'ScanThreatName',
    description:
      'Contains files infected with the given threat providing details of malware name and severity.',
  },
)

export type ScanThreatName = Static<typeof ScanThreatNameSchema>

export const ScanThreatNamesSchema = Type.Array(ScanThreatNameSchema, { ref: 'ScanThreatNames' })

export type ScanThreatNames = Static<typeof ScanThreatNamesSchema>

export const ThreatDetectedByNameSchema = Type.Object(
  {
    ItemCount: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({ description: 'Total number of infected files identified.' }),
      ]),
    ),
    UniqueThreatNameCount: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            'Total number of unique threats by name identified, as part of the malware scan.',
        }),
      ]),
    ),
    Shortened: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Flag to determine if the finding contains every single infected file-path and/or every threat.',
        }),
      ]),
    ),
    ThreatNames: Type.Optional(
      Type.Intersect([
        ScanThreatNamesSchema,
        Type.Any({
          description: 'List of identified threats with details, organized by threat name.',
        }),
      ]),
    ),
  },
  {
    ref: 'ThreatDetectedByName',
    description: 'Contains details about identified threats organized by threat name.',
  },
)

export type ThreatDetectedByName = Static<typeof ThreatDetectedByNameSchema>

export const ScanDetectionsSchema = Type.Object(
  {
    ScannedItemCount: Type.Optional(
      Type.Intersect([
        ScannedItemCountSchema,
        Type.Any({ description: 'Total number of scanned files.' }),
      ]),
    ),
    ThreatsDetectedItemCount: Type.Optional(
      Type.Intersect([
        ThreatsDetectedItemCountSchema,
        Type.Any({ description: 'Total number of infected files.' }),
      ]),
    ),
    HighestSeverityThreatDetails: Type.Optional(
      Type.Intersect([
        HighestSeverityThreatDetailsSchema,
        Type.Any({
          description:
            'Details of the highest severity threat detected during malware scan and number of infected files.',
        }),
      ]),
    ),
    ThreatDetectedByName: Type.Optional(
      Type.Intersect([
        ThreatDetectedByNameSchema,
        Type.Any({
          description: 'Contains details about identified threats organized by threat name.',
        }),
      ]),
    ),
  },
  {
    ref: 'ScanDetections',
    description: 'Contains a complete view providing malware scan result details.',
  },
)

export type ScanDetections = Static<typeof ScanDetectionsSchema>

export const EbsVolumeScanDetailsSchema = Type.Object(
  {
    ScanId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'Unique Id of the malware scan that generated the finding.' }),
      ]),
    ),
    ScanStartedAt: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'Returns the start date and time of the malware scan.' }),
      ]),
    ),
    ScanCompletedAt: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'Returns the completion date and time of the malware scan.' }),
      ]),
    ),
    TriggerFindingId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'GuardDuty finding ID that triggered a malware scan.' }),
      ]),
    ),
    Sources: Type.Optional(
      Type.Intersect([
        SourcesSchema,
        Type.Any({
          description: 'Contains list of threat intelligence sources used to detect threats.',
        }),
      ]),
    ),
    ScanDetections: Type.Optional(
      Type.Intersect([
        ScanDetectionsSchema,
        Type.Any({
          description: 'Contains a complete view providing malware scan result details.',
        }),
      ]),
    ),
  },
  {
    ref: 'EbsVolumeScanDetails',
    description: 'Contains details from the malware scan that created a finding.',
  },
)

export type EbsVolumeScanDetails = Static<typeof EbsVolumeScanDetailsSchema>

export const LineageObjectSchema = Type.Object(
  {
    StartTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The time when the process started. This is in UTC format.' }),
      ]),
    ),
    NamespacePid: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({ description: 'The process ID of the child process.' }),
      ]),
    ),
    UserId: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({ description: 'The user ID of the user that executed the process.' }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The name of the process.' })]),
    ),
    Pid: Type.Optional(
      Type.Intersect([IntegerSchema, Type.Any({ description: 'The ID of the process.' })]),
    ),
    Uuid: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The unique ID assigned to the process by GuardDuty.' }),
      ]),
    ),
    ExecutablePath: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The absolute path of the process executable file.' }),
      ]),
    ),
    Euid: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({ description: 'The effective user ID that was used to execute the process.' }),
      ]),
    ),
    ParentUuid: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The unique ID of the parent process. This ID is assigned to the parent process by GuardDuty.',
        }),
      ]),
    ),
  },
  { ref: 'LineageObject', description: 'Information about the runtime process details.' },
)

export type LineageObject = Static<typeof LineageObjectSchema>

export const LineageSchema = Type.Array(LineageObjectSchema, { ref: 'Lineage' })

export type Lineage = Static<typeof LineageSchema>

export const ProcessDetailsSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The name of the process.' })]),
    ),
    ExecutablePath: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The absolute path of the process executable file.' }),
      ]),
    ),
    ExecutableSha256: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The <code>SHA256</code> hash of the process executable.' }),
      ]),
    ),
    NamespacePid: Type.Optional(
      Type.Intersect([IntegerSchema, Type.Any({ description: 'The ID of the child process.' })]),
    ),
    Pwd: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The present working directory of the process.' }),
      ]),
    ),
    Pid: Type.Optional(
      Type.Intersect([IntegerSchema, Type.Any({ description: 'The ID of the process.' })]),
    ),
    StartTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The time when the process started. This is in UTC format.' }),
      ]),
    ),
    Uuid: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The unique ID assigned to the process by GuardDuty.' }),
      ]),
    ),
    ParentUuid: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The unique ID of the parent process. This ID is assigned to the parent process by GuardDuty.',
        }),
      ]),
    ),
    User: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The user that executed the process.' }),
      ]),
    ),
    UserId: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({ description: 'The unique ID of the user that executed the process.' }),
      ]),
    ),
    Euid: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({ description: 'The effective user ID of the user that executed the process.' }),
      ]),
    ),
    Lineage: Type.Optional(
      Type.Intersect([
        LineageSchema,
        Type.Any({ description: "Information about the process's lineage." }),
      ]),
    ),
  },
  { ref: 'ProcessDetails', description: 'Information about the observed process.' },
)

export type ProcessDetails = Static<typeof ProcessDetailsSchema>

export const FlagsListSchema = Type.Array(StringSchema, { ref: 'FlagsList' })

export type FlagsList = Static<typeof FlagsListSchema>

export const MemoryRegionsListSchema = Type.Array(StringSchema, { ref: 'MemoryRegionsList' })

export type MemoryRegionsList = Static<typeof MemoryRegionsListSchema>

export const RuntimeContextSchema = Type.Object(
  {
    ModifyingProcess: Type.Optional(
      Type.Intersect([
        ProcessDetailsSchema,
        Type.Any({
          description:
            'Information about the process that modified the current process. This is available for multiple finding types.',
        }),
      ]),
    ),
    ModifiedAt: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'The timestamp at which the process modified the current process. The timestamp is in UTC date string format.',
        }),
      ]),
    ),
    ScriptPath: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The path to the script that was executed.' }),
      ]),
    ),
    LibraryPath: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The path to the new library that was loaded.' }),
      ]),
    ),
    LdPreloadValue: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The value of the LD_PRELOAD environment variable.' }),
      ]),
    ),
    SocketPath: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The path to the docket socket that was accessed.' }),
      ]),
    ),
    RuncBinaryPath: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The path to the leveraged <code>runc</code> implementation.' }),
      ]),
    ),
    ReleaseAgentPath: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The path in the container that modified the release agent file.',
        }),
      ]),
    ),
    MountSource: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The path on the host that is mounted by the container.' }),
      ]),
    ),
    MountTarget: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The path in the container that is mapped to the host directory.',
        }),
      ]),
    ),
    FileSystemType: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'Represents the type of mounted fileSystem.' }),
      ]),
    ),
    Flags: Type.Optional(
      Type.Intersect([
        FlagsListSchema,
        Type.Any({
          description:
            'Represents options that control the behavior of a runtime operation or action. For example, a filesystem mount operation may contain a read-only flag.',
        }),
      ]),
    ),
    ModuleName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The name of the module loaded into the kernel.' }),
      ]),
    ),
    ModuleFilePath: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The path to the module loaded into the kernel.' }),
      ]),
    ),
    ModuleSha256: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The <code>SHA256</code> hash of the module.' }),
      ]),
    ),
    ShellHistoryFilePath: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The path to the modified shell history file.' }),
      ]),
    ),
    TargetProcess: Type.Optional(
      Type.Intersect([
        ProcessDetailsSchema,
        Type.Any({
          description:
            'Information about the process that had its memory overwritten by the current process.',
        }),
      ]),
    ),
    AddressFamily: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Represents the communication protocol associated with the address. For example, the address family <code>AF_INET</code> is used for IP version of 4 protocol.',
        }),
      ]),
    ),
    IanaProtocolNumber: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            'Specifies a particular protocol within the address family. Usually there is a single protocol in address families. For example, the address family <code>AF_INET</code> only has the IP protocol.',
        }),
      ]),
    ),
    MemoryRegions: Type.Optional(
      Type.Intersect([
        MemoryRegionsListSchema,
        Type.Any({
          description: "Specifies the Region of a process's address space such as stack and heap.",
        }),
      ]),
    ),
  },
  { ref: 'RuntimeContext', description: 'Additional information about the suspicious activity.' },
)

export type RuntimeContext = Static<typeof RuntimeContextSchema>

export const RuntimeDetailsSchema = Type.Object(
  {
    Process: Type.Optional(
      Type.Intersect([
        ProcessDetailsSchema,
        Type.Any({ description: 'Information about the observed process.' }),
      ]),
    ),
    Context: Type.Optional(
      Type.Intersect([
        RuntimeContextSchema,
        Type.Any({ description: 'Additional information about the suspicious activity.' }),
      ]),
    ),
  },
  {
    ref: 'RuntimeDetails',
    description:
      'Information about the process and any required context values for a specific finding.',
  },
)

export type RuntimeDetails = Static<typeof RuntimeDetailsSchema>

export const ServiceSchema = Type.Object(
  {
    Action: Type.Optional(
      Type.Intersect([
        ActionSchema,
        Type.Any({ description: 'Information about the activity that is described in a finding.' }),
      ]),
    ),
    Evidence: Type.Optional(
      Type.Intersect([
        EvidenceSchema,
        Type.Any({ description: 'An evidence object associated with the service.' }),
      ]),
    ),
    Archived: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({ description: 'Indicates whether this finding is archived.' }),
      ]),
    ),
    Count: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({ description: 'The total count of the occurrences of this finding type.' }),
      ]),
    ),
    DetectorId: Type.Optional(
      Type.Intersect([
        DetectorIdSchema,
        Type.Any({ description: 'The detector ID for the GuardDuty service.' }),
      ]),
    ),
    EventFirstSeen: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The first-seen timestamp of the activity that prompted GuardDuty to generate this finding.',
        }),
      ]),
    ),
    EventLastSeen: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The last-seen timestamp of the activity that prompted GuardDuty to generate this finding.',
        }),
      ]),
    ),
    ResourceRole: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The resource role information for this finding.' }),
      ]),
    ),
    ServiceName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The name of the Amazon Web Services service (GuardDuty) that generated a finding.',
        }),
      ]),
    ),
    UserFeedback: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'Feedback that was submitted about the finding.' }),
      ]),
    ),
    AdditionalInfo: Type.Optional(
      Type.Intersect([
        ServiceAdditionalInfoSchema,
        Type.Any({ description: 'Contains additional information about the generated finding.' }),
      ]),
    ),
    FeatureName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The name of the feature that generated a finding.' }),
      ]),
    ),
    EbsVolumeScanDetails: Type.Optional(
      Type.Intersect([
        EbsVolumeScanDetailsSchema,
        Type.Any({ description: 'Returns details from the malware scan that created a finding.' }),
      ]),
    ),
    RuntimeDetails: Type.Optional(
      Type.Intersect([
        RuntimeDetailsSchema,
        Type.Any({
          description:
            'Information about the process and any required context values for a specific finding',
        }),
      ]),
    ),
  },
  { ref: 'Service', description: 'Contains additional information about the generated finding.' },
)

export type Service = Static<typeof ServiceSchema>

export const FindingSchema = Type.Object(
  {
    AccountId: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The ID of the account in which the finding was generated.' }),
    ]),
    Arn: Type.Intersect([StringSchema, Type.Any({ description: 'The ARN of the finding.' })]),
    Confidence: Type.Optional(
      Type.Intersect([
        DoubleSchema,
        Type.Any({ description: 'The confidence score for the finding.' }),
      ]),
    ),
    CreatedAt: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The time and date when the finding was created.' }),
    ]),
    Description: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The description of the finding.' })]),
    ),
    Id: Type.Intersect([StringSchema, Type.Any({ description: 'The ID of the finding.' })]),
    Partition: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The partition associated with the finding.' }),
      ]),
    ),
    Region: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The Region where the finding was generated.' }),
    ]),
    Resource: Type.Intersect([ResourceSchema, Type.Any()]),
    SchemaVersion: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The version of the schema used for the finding.' }),
    ]),
    Service: Type.Optional(Type.Intersect([ServiceSchema, Type.Any()])),
    Severity: Type.Intersect([
      DoubleSchema,
      Type.Any({ description: 'The severity of the finding.' }),
    ]),
    Title: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The title of the finding.' })]),
    ),
    Type: Type.Intersect([FindingTypeSchema, Type.Any({ description: 'The type of finding.' })]),
    UpdatedAt: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The time and date when the finding was last updated.' }),
    ]),
  },
  {
    ref: 'Finding',
    description:
      'Contains information about the finding, which is generated when abnormal or suspicious activity is detected.',
  },
)

export type Finding = Static<typeof FindingSchema>

export const FindingsSchema = Type.Array(FindingSchema, {
  ref: 'Findings',
  minItems: 0,
  maxItems: 50,
})

export type Findings = Static<typeof FindingsSchema>

export const GetFindingsResponseSchema = Type.Object(
  { Findings: Type.Intersect([FindingsSchema, Type.Any({ description: 'A list of findings.' })]) },
  { ref: 'GetFindingsResponse' },
)

export type GetFindingsResponse = Static<typeof GetFindingsResponseSchema>

export const CountBySeveritySchema = Type.Record(Type.String(), IntegerSchema, {
  ref: 'CountBySeverity',
})

export type CountBySeverity = Static<typeof CountBySeveritySchema>

export const FindingStatisticsSchema = Type.Object(
  {
    CountBySeverity: Type.Optional(
      Type.Intersect([
        CountBySeveritySchema,
        Type.Any({
          description: 'Represents a map of severity to count statistics for a set of findings.',
        }),
      ]),
    ),
  },
  { ref: 'FindingStatistics', description: 'Contains information about finding statistics.' },
)

export type FindingStatistics = Static<typeof FindingStatisticsSchema>

export const GetFindingsStatisticsResponseSchema = Type.Object(
  {
    FindingStatistics: Type.Intersect([
      FindingStatisticsSchema,
      Type.Any({ description: 'The finding statistics object.' }),
    ]),
  },
  { ref: 'GetFindingsStatisticsResponse' },
)

export type GetFindingsStatisticsResponse = Static<typeof GetFindingsStatisticsResponseSchema>

export const FindingStatisticTypeSchema = Type.Literal('COUNT_BY_SEVERITY', {
  ref: 'FindingStatisticType',
})

export type FindingStatisticType = Static<typeof FindingStatisticTypeSchema>

export const NameSchema = Type.String({ ref: 'Name', minLength: 1, maxLength: 300 })

export type Name = Static<typeof NameSchema>

export const IpSetFormatSchema = Type.Union(
  [
    Type.Literal('TXT'),
    Type.Literal('STIX'),
    Type.Literal('OTX_CSV'),
    Type.Literal('ALIEN_VAULT'),
    Type.Literal('PROOF_POINT'),
    Type.Literal('FIRE_EYE'),
  ],
  { ref: 'IpSetFormat' },
)

export type IpSetFormat = Static<typeof IpSetFormatSchema>

export const LocationSchema = Type.String({ ref: 'Location', minLength: 1, maxLength: 300 })

export type Location = Static<typeof LocationSchema>

export const IpSetStatusSchema = Type.Union(
  [
    Type.Literal('INACTIVE'),
    Type.Literal('ACTIVATING'),
    Type.Literal('ACTIVE'),
    Type.Literal('DEACTIVATING'),
    Type.Literal('ERROR'),
    Type.Literal('DELETE_PENDING'),
    Type.Literal('DELETED'),
  ],
  { ref: 'IpSetStatus' },
)

export type IpSetStatus = Static<typeof IpSetStatusSchema>

export const GetIPSetResponseSchema = Type.Object(
  {
    Name: Type.Intersect([
      NameSchema,
      Type.Any({ description: 'The user-friendly name for the IPSet.' }),
    ]),
    Format: Type.Intersect([
      IpSetFormatSchema,
      Type.Any({ description: 'The format of the file that contains the IPSet.' }),
    ]),
    Location: Type.Intersect([
      LocationSchema,
      Type.Any({ description: 'The URI of the file that contains the IPSet.' }),
    ]),
    Status: Type.Intersect([
      IpSetStatusSchema,
      Type.Any({ description: 'The status of IPSet file that was uploaded.' }),
    ]),
    Tags: Type.Optional(
      Type.Intersect([TagMapSchema, Type.Any({ description: 'The tags of the IPSet resource.' })]),
    ),
  },
  { ref: 'GetIPSetResponse' },
)

export type GetIPSetResponse = Static<typeof GetIPSetResponseSchema>

export const GetInvitationsCountResponseSchema = Type.Object(
  {
    InvitationsCount: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({ description: 'The number of received invitations.' }),
      ]),
    ),
  },
  { ref: 'GetInvitationsCountResponse' },
)

export type GetInvitationsCountResponse = Static<typeof GetInvitationsCountResponseSchema>

export const TagKeySchema = Type.String({
  ref: 'TagKey',
  pattern: '^(?!aws:)[a-zA-Z+-=._:/]+$',
  minLength: 1,
  maxLength: 128,
})

export type TagKey = Static<typeof TagKeySchema>

export const ScanConditionPairSchema = Type.Object(
  {
    Key: Type.Intersect([
      TagKeySchema,
      Type.Any({ description: 'Represents <i>key</i> <b/> in the map condition.' }),
    ]),
    Value: Type.Optional(
      Type.Intersect([
        TagValueSchema,
        Type.Any({
          description:
            'Represents optional <i>value</i> <b/> in the map condition. If not specified, only <i>key</i> <b/> will be matched.',
        }),
      ]),
    ),
  },
  {
    ref: 'ScanConditionPair',
    description: 'Represents key, value pair to be matched against given resource property.',
  },
)

export type ScanConditionPair = Static<typeof ScanConditionPairSchema>

export const MapEqualsSchema = Type.Array(ScanConditionPairSchema, { ref: 'MapEquals' })

export type MapEquals = Static<typeof MapEqualsSchema>

export const ScanConditionSchema = Type.Object(
  {
    MapEquals: Type.Intersect([
      MapEqualsSchema,
      Type.Any({
        description:
          'Represents an <i>mapEqual</i> <b/> condition to be applied to a single field when triggering for malware scan.',
      }),
    ]),
  },
  { ref: 'ScanCondition', description: 'Contains information about the condition.' },
)

export type ScanCondition = Static<typeof ScanConditionSchema>

export const ScanCriterionSchema = Type.Record(Type.String(), ScanConditionSchema, {
  ref: 'ScanCriterion',
  description:
    'Represents a map of resource properties that match specified conditions and values when triggering malware scans.',
})

export type ScanCriterion = Static<typeof ScanCriterionSchema>

export const ScanResourceCriteriaSchema = Type.Object(
  {
    Include: Type.Optional(
      Type.Intersect([
        ScanCriterionSchema,
        Type.Any({
          description:
            'Represents condition that when matched will allow a malware scan for a certain resource.',
        }),
      ]),
    ),
    Exclude: Type.Optional(
      Type.Intersect([
        ScanCriterionSchema,
        Type.Any({
          description:
            'Represents condition that when matched will prevent a malware scan for a certain resource.',
        }),
      ]),
    ),
  },
  {
    ref: 'ScanResourceCriteria',
    description:
      'Contains information about criteria used to filter resources before triggering malware scan.',
  },
)

export type ScanResourceCriteria = Static<typeof ScanResourceCriteriaSchema>

export const EbsSnapshotPreservationSchema = Type.Union(
  [Type.Literal('NO_RETENTION'), Type.Literal('RETENTION_WITH_FINDING')],
  { ref: 'EbsSnapshotPreservation' },
)

export type EbsSnapshotPreservation = Static<typeof EbsSnapshotPreservationSchema>

export const GetMalwareScanSettingsResponseSchema = Type.Object(
  {
    ScanResourceCriteria: Type.Optional(
      Type.Intersect([
        ScanResourceCriteriaSchema,
        Type.Any({
          description: 'Represents the criteria to be used in the filter for scanning resources.',
        }),
      ]),
    ),
    EbsSnapshotPreservation: Type.Optional(
      Type.Intersect([
        EbsSnapshotPreservationSchema,
        Type.Any({
          description: 'An enum value representing possible snapshot preservation settings.',
        }),
      ]),
    ),
  },
  { ref: 'GetMalwareScanSettingsResponse' },
)

export type GetMalwareScanSettingsResponse = Static<typeof GetMalwareScanSettingsResponseSchema>

export const MasterSchema = Type.Object(
  {
    AccountId: Type.Optional(
      Type.Intersect([
        AccountIdSchema,
        Type.Any({ description: 'The ID of the account used as the administrator account.' }),
      ]),
    ),
    InvitationId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The value used to validate the administrator account to the member account.',
        }),
      ]),
    ),
    RelationshipStatus: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The status of the relationship between the administrator and member accounts.',
        }),
      ]),
    ),
    InvitedAt: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The timestamp when the invitation was sent.' }),
      ]),
    ),
  },
  {
    ref: 'Master',
    description: 'Contains information about the administrator account and invitation.',
  },
)

export type Master = Static<typeof MasterSchema>

export const GetMasterAccountResponseSchema = Type.Object(
  {
    Master: Type.Intersect([
      MasterSchema,
      Type.Any({ description: 'The administrator account details.' }),
    ]),
  },
  {
    ref: 'GetMasterAccountResponse',
    description: 'This output is deprecated, use GetAdministratorAccountResponse instead',
    deprecated: true,
  },
)

export type GetMasterAccountResponse = Static<typeof GetMasterAccountResponseSchema>

export const MemberAdditionalConfigurationResultSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([
        OrgFeatureAdditionalConfigurationSchema,
        Type.Any({
          description:
            'Indicates the name of the additional configuration that is set for the member account.',
        }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        FeatureStatusSchema,
        Type.Any({
          description:
            'Indicates the status of the additional configuration that is set for the member account.',
        }),
      ]),
    ),
    UpdatedAt: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'The timestamp at which the additional configuration was set for the member account. This is in UTC format.',
        }),
      ]),
    ),
  },
  {
    ref: 'MemberAdditionalConfigurationResult',
    description: 'Information about the additional configuration for the member account.',
  },
)

export type MemberAdditionalConfigurationResult = Static<
  typeof MemberAdditionalConfigurationResultSchema
>

export const MemberAdditionalConfigurationResultsSchema = Type.Array(
  MemberAdditionalConfigurationResultSchema,
  { ref: 'MemberAdditionalConfigurationResults' },
)

export type MemberAdditionalConfigurationResults = Static<
  typeof MemberAdditionalConfigurationResultsSchema
>

export const MemberFeaturesConfigurationResultSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([
        OrgFeatureSchema,
        Type.Any({
          description: 'Indicates the name of the feature that is enabled for the detector.',
        }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        FeatureStatusSchema,
        Type.Any({
          description: 'Indicates the status of the feature that is enabled for the detector.',
        }),
      ]),
    ),
    UpdatedAt: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The timestamp at which the feature object was updated.' }),
      ]),
    ),
    AdditionalConfiguration: Type.Optional(
      Type.Intersect([
        MemberAdditionalConfigurationResultsSchema,
        Type.Any({
          description:
            'Indicates the additional configuration of the feature that is configured for the member account.',
        }),
      ]),
    ),
  },
  {
    ref: 'MemberFeaturesConfigurationResult',
    description: 'Contains information about the features for the member account.',
  },
)

export type MemberFeaturesConfigurationResult = Static<
  typeof MemberFeaturesConfigurationResultSchema
>

export const MemberFeaturesConfigurationsResultsSchema = Type.Array(
  MemberFeaturesConfigurationResultSchema,
  { ref: 'MemberFeaturesConfigurationsResults' },
)

export type MemberFeaturesConfigurationsResults = Static<
  typeof MemberFeaturesConfigurationsResultsSchema
>

export const MemberDataSourceConfigurationSchema = Type.Object(
  {
    AccountId: Type.Intersect([
      AccountIdSchema,
      Type.Any({ description: 'The account ID for the member account.' }),
    ]),
    DataSources: Type.Optional(
      Type.Intersect([
        DataSourceConfigurationsResultSchema,
        Type.Any({
          description:
            'Contains information on the status of data sources for the account.This parameter is deprecated, use Features instead',
          deprecated: true,
        }),
      ]),
    ),
    Features: Type.Optional(
      Type.Intersect([
        MemberFeaturesConfigurationsResultsSchema,
        Type.Any({
          description:
            'Contains information about the status of the features for the member account.',
        }),
      ]),
    ),
  },
  {
    ref: 'MemberDataSourceConfiguration',
    description: 'Contains information on which data sources are enabled for a member account.',
  },
)

export type MemberDataSourceConfiguration = Static<typeof MemberDataSourceConfigurationSchema>

export const MemberDataSourceConfigurationsSchema = Type.Array(
  MemberDataSourceConfigurationSchema,
  { ref: 'MemberDataSourceConfigurations', minItems: 1, maxItems: 50 },
)

export type MemberDataSourceConfigurations = Static<typeof MemberDataSourceConfigurationsSchema>

export const GetMemberDetectorsResponseSchema = Type.Object(
  {
    MemberDataSourceConfigurations: Type.Intersect([
      MemberDataSourceConfigurationsSchema,
      Type.Any({
        description:
          'An object that describes which data sources are enabled for a member account.',
      }),
    ]),
    UnprocessedAccounts: Type.Intersect([
      UnprocessedAccountsSchema,
      Type.Any({
        description:
          'A list of member account IDs that were unable to be processed along with an explanation for why they were not processed.',
      }),
    ]),
  },
  { ref: 'GetMemberDetectorsResponse' },
)

export type GetMemberDetectorsResponse = Static<typeof GetMemberDetectorsResponseSchema>

export const MemberSchema = Type.Object(
  {
    AccountId: Type.Intersect([
      AccountIdSchema,
      Type.Any({ description: 'The ID of the member account.' }),
    ]),
    DetectorId: Type.Optional(
      Type.Intersect([
        DetectorIdSchema,
        Type.Any({ description: 'The detector ID of the member account.' }),
      ]),
    ),
    MasterId: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The administrator account ID.' }),
    ]),
    Email: Type.Intersect([
      EmailSchema,
      Type.Any({ description: 'The email address of the member account.' }),
    ]),
    RelationshipStatus: Type.Intersect([
      StringSchema,
      Type.Any({
        description: 'The status of the relationship between the member and the administrator.',
      }),
    ]),
    InvitedAt: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The timestamp when the invitation was sent.' }),
      ]),
    ),
    UpdatedAt: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The last-updated timestamp of the member.' }),
    ]),
    AdministratorId: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The administrator account ID.' })]),
    ),
  },
  { ref: 'Member', description: 'Contains information about the member account. ' },
)

export type Member = Static<typeof MemberSchema>

export const MembersSchema = Type.Array(MemberSchema, { ref: 'Members', minItems: 0, maxItems: 50 })

export type Members = Static<typeof MembersSchema>

export const GetMembersResponseSchema = Type.Object(
  {
    Members: Type.Intersect([MembersSchema, Type.Any({ description: 'A list of members.' })]),
    UnprocessedAccounts: Type.Intersect([
      UnprocessedAccountsSchema,
      Type.Any({
        description:
          'A list of objects that contain the unprocessed account and a result string that explains why it was unprocessed.',
      }),
    ]),
  },
  { ref: 'GetMembersResponse' },
)

export type GetMembersResponse = Static<typeof GetMembersResponseSchema>

export const DataSourceFreeTrialSchema = Type.Object(
  {
    FreeTrialDaysRemaining: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            'A value that specifies the number of days left to use each enabled data source.',
        }),
      ]),
    ),
  },
  {
    ref: 'DataSourceFreeTrial',
    description:
      'Contains information about which data sources are enabled for the GuardDuty member account.',
  },
)

export type DataSourceFreeTrial = Static<typeof DataSourceFreeTrialSchema>

export const KubernetesDataSourceFreeTrialSchema = Type.Object(
  {
    AuditLogs: Type.Optional(
      Type.Intersect([
        DataSourceFreeTrialSchema,
        Type.Any({
          description: 'Describes whether Kubernetes audit logs are enabled as a data source.',
        }),
      ]),
    ),
  },
  {
    ref: 'KubernetesDataSourceFreeTrial',
    description:
      'Provides details about the Kubernetes resources when it is enabled as a data source.',
  },
)

export type KubernetesDataSourceFreeTrial = Static<typeof KubernetesDataSourceFreeTrialSchema>

export const MalwareProtectionDataSourceFreeTrialSchema = Type.Object(
  {
    ScanEc2InstanceWithFindings: Type.Optional(
      Type.Intersect([
        DataSourceFreeTrialSchema,
        Type.Any({
          description:
            'Describes whether Malware Protection for EC2 instances with findings is enabled as a data source.',
        }),
      ]),
    ),
  },
  {
    ref: 'MalwareProtectionDataSourceFreeTrial',
    description: 'Provides details about Malware Protection when it is enabled as a data source.',
  },
)

export type MalwareProtectionDataSourceFreeTrial = Static<
  typeof MalwareProtectionDataSourceFreeTrialSchema
>

export const DataSourcesFreeTrialSchema = Type.Object(
  {
    CloudTrail: Type.Optional(
      Type.Intersect([
        DataSourceFreeTrialSchema,
        Type.Any({
          description:
            'Describes whether any Amazon Web Services CloudTrail management event logs are enabled as data sources.',
        }),
      ]),
    ),
    DnsLogs: Type.Optional(
      Type.Intersect([
        DataSourceFreeTrialSchema,
        Type.Any({ description: 'Describes whether any DNS logs are enabled as data sources.' }),
      ]),
    ),
    FlowLogs: Type.Optional(
      Type.Intersect([
        DataSourceFreeTrialSchema,
        Type.Any({
          description: 'Describes whether any VPC Flow logs are enabled as data sources.',
        }),
      ]),
    ),
    S3Logs: Type.Optional(
      Type.Intersect([
        DataSourceFreeTrialSchema,
        Type.Any({
          description: 'Describes whether any S3 data event logs are enabled as data sources.',
        }),
      ]),
    ),
    Kubernetes: Type.Optional(
      Type.Intersect([
        KubernetesDataSourceFreeTrialSchema,
        Type.Any({
          description: 'Describes whether any Kubernetes logs are enabled as data sources.',
        }),
      ]),
    ),
    MalwareProtection: Type.Optional(
      Type.Intersect([
        MalwareProtectionDataSourceFreeTrialSchema,
        Type.Any({
          description: 'Describes whether Malware Protection is enabled as a data source.',
        }),
      ]),
    ),
  },
  {
    ref: 'DataSourcesFreeTrial',
    description:
      'Contains information about which data sources are enabled for the GuardDuty member account.',
  },
)

export type DataSourcesFreeTrial = Static<typeof DataSourcesFreeTrialSchema>

export const FreeTrialFeatureResultSchema = Type.Union(
  [
    Type.Literal('FLOW_LOGS'),
    Type.Literal('CLOUD_TRAIL'),
    Type.Literal('DNS_LOGS'),
    Type.Literal('S3_DATA_EVENTS'),
    Type.Literal('EKS_AUDIT_LOGS'),
    Type.Literal('EBS_MALWARE_PROTECTION'),
    Type.Literal('RDS_LOGIN_EVENTS'),
    Type.Literal('EKS_RUNTIME_MONITORING'),
    Type.Literal('LAMBDA_NETWORK_LOGS'),
  ],
  { ref: 'FreeTrialFeatureResult' },
)

export type FreeTrialFeatureResult = Static<typeof FreeTrialFeatureResultSchema>

export const FreeTrialFeatureConfigurationResultSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([
        FreeTrialFeatureResultSchema,
        Type.Any({
          description: 'The name of the feature for which the free trial is configured.',
        }),
      ]),
    ),
    FreeTrialDaysRemaining: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({ description: 'The number of the remaining free trial days for the feature.' }),
      ]),
    ),
  },
  {
    ref: 'FreeTrialFeatureConfigurationResult',
    description: 'Contains information about the free trial period for a feature.',
  },
)

export type FreeTrialFeatureConfigurationResult = Static<
  typeof FreeTrialFeatureConfigurationResultSchema
>

export const FreeTrialFeatureConfigurationsResultsSchema = Type.Array(
  FreeTrialFeatureConfigurationResultSchema,
  { ref: 'FreeTrialFeatureConfigurationsResults' },
)

export type FreeTrialFeatureConfigurationsResults = Static<
  typeof FreeTrialFeatureConfigurationsResultsSchema
>

export const AccountFreeTrialInfoSchema = Type.Object(
  {
    AccountId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The account identifier of the GuardDuty member account.' }),
      ]),
    ),
    DataSources: Type.Optional(
      Type.Intersect([
        DataSourcesFreeTrialSchema,
        Type.Any({
          description:
            'Describes the data source enabled for the GuardDuty member account.This parameter is deprecated, use Features instead',
          deprecated: true,
        }),
      ]),
    ),
    Features: Type.Optional(
      Type.Intersect([
        FreeTrialFeatureConfigurationsResultsSchema,
        Type.Any({ description: 'A list of features enabled for the GuardDuty account.' }),
      ]),
    ),
  },
  {
    ref: 'AccountFreeTrialInfo',
    description: 'Provides details of the GuardDuty member account that uses a free trial service.',
  },
)

export type AccountFreeTrialInfo = Static<typeof AccountFreeTrialInfoSchema>

export const AccountFreeTrialInfosSchema = Type.Array(AccountFreeTrialInfoSchema, {
  ref: 'AccountFreeTrialInfos',
})

export type AccountFreeTrialInfos = Static<typeof AccountFreeTrialInfosSchema>

export const GetRemainingFreeTrialDaysResponseSchema = Type.Object(
  {
    Accounts: Type.Optional(
      Type.Intersect([
        AccountFreeTrialInfosSchema,
        Type.Any({
          description:
            'The member accounts which were included in a request and were processed successfully.',
        }),
      ]),
    ),
    UnprocessedAccounts: Type.Optional(
      Type.Intersect([
        UnprocessedAccountsSchema,
        Type.Any({
          description:
            'The member account that was included in a request but for which the request could not be processed.',
        }),
      ]),
    ),
  },
  { ref: 'GetRemainingFreeTrialDaysResponse' },
)

export type GetRemainingFreeTrialDaysResponse = Static<
  typeof GetRemainingFreeTrialDaysResponseSchema
>

export const ThreatIntelSetFormatSchema = Type.Union(
  [
    Type.Literal('TXT'),
    Type.Literal('STIX'),
    Type.Literal('OTX_CSV'),
    Type.Literal('ALIEN_VAULT'),
    Type.Literal('PROOF_POINT'),
    Type.Literal('FIRE_EYE'),
  ],
  { ref: 'ThreatIntelSetFormat' },
)

export type ThreatIntelSetFormat = Static<typeof ThreatIntelSetFormatSchema>

export const ThreatIntelSetStatusSchema = Type.Union(
  [
    Type.Literal('INACTIVE'),
    Type.Literal('ACTIVATING'),
    Type.Literal('ACTIVE'),
    Type.Literal('DEACTIVATING'),
    Type.Literal('ERROR'),
    Type.Literal('DELETE_PENDING'),
    Type.Literal('DELETED'),
  ],
  { ref: 'ThreatIntelSetStatus' },
)

export type ThreatIntelSetStatus = Static<typeof ThreatIntelSetStatusSchema>

export const GetThreatIntelSetResponseSchema = Type.Object(
  {
    Name: Type.Intersect([
      NameSchema,
      Type.Any({
        description:
          'A user-friendly ThreatIntelSet name displayed in all findings that are generated by activity that involves IP addresses included in this ThreatIntelSet.',
      }),
    ]),
    Format: Type.Intersect([
      ThreatIntelSetFormatSchema,
      Type.Any({ description: 'The format of the threatIntelSet.' }),
    ]),
    Location: Type.Intersect([
      LocationSchema,
      Type.Any({ description: 'The URI of the file that contains the ThreatIntelSet. ' }),
    ]),
    Status: Type.Intersect([
      ThreatIntelSetStatusSchema,
      Type.Any({ description: 'The status of threatIntelSet file uploaded.' }),
    ]),
    Tags: Type.Optional(
      Type.Intersect([
        TagMapSchema,
        Type.Any({ description: 'The tags of the threat list resource.' }),
      ]),
    ),
  },
  { ref: 'GetThreatIntelSetResponse' },
)

export type GetThreatIntelSetResponse = Static<typeof GetThreatIntelSetResponseSchema>

export const TotalSchema = Type.Object(
  {
    Amount: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The total usage.' })]),
    ),
    Unit: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The currency unit that the amount is given in.' }),
      ]),
    ),
  },
  {
    ref: 'Total',
    description: 'Contains the total usage with the corresponding currency unit for that value.',
  },
)

export type Total = Static<typeof TotalSchema>

export const UsageAccountResultSchema = Type.Object(
  {
    AccountId: Type.Optional(
      Type.Intersect([
        AccountIdSchema,
        Type.Any({ description: 'The Account ID that generated usage.' }),
      ]),
    ),
    Total: Type.Optional(
      Type.Intersect([
        TotalSchema,
        Type.Any({ description: 'Represents the total of usage for the Account ID.' }),
      ]),
    ),
  },
  {
    ref: 'UsageAccountResult',
    description: 'Contains information on the total of usage based on account IDs.',
  },
)

export type UsageAccountResult = Static<typeof UsageAccountResultSchema>

export const UsageAccountResultListSchema = Type.Array(UsageAccountResultSchema, {
  ref: 'UsageAccountResultList',
})

export type UsageAccountResultList = Static<typeof UsageAccountResultListSchema>

export const DataSourceSchema = Type.Union(
  [
    Type.Literal('FLOW_LOGS'),
    Type.Literal('CLOUD_TRAIL'),
    Type.Literal('DNS_LOGS'),
    Type.Literal('S3_LOGS'),
    Type.Literal('KUBERNETES_AUDIT_LOGS'),
    Type.Literal('EC2_MALWARE_SCAN'),
  ],
  { ref: 'DataSource' },
)

export type DataSource = Static<typeof DataSourceSchema>

export const UsageDataSourceResultSchema = Type.Object(
  {
    DataSource: Type.Optional(
      Type.Intersect([
        DataSourceSchema,
        Type.Any({ description: 'The data source type that generated usage.' }),
      ]),
    ),
    Total: Type.Optional(
      Type.Intersect([
        TotalSchema,
        Type.Any({ description: 'Represents the total of usage for the specified data source.' }),
      ]),
    ),
  },
  {
    ref: 'UsageDataSourceResult',
    description: 'Contains information on the result of usage based on data source type.',
  },
)

export type UsageDataSourceResult = Static<typeof UsageDataSourceResultSchema>

export const UsageDataSourceResultListSchema = Type.Array(UsageDataSourceResultSchema, {
  ref: 'UsageDataSourceResultList',
})

export type UsageDataSourceResultList = Static<typeof UsageDataSourceResultListSchema>

export const UsageResourceResultSchema = Type.Object(
  {
    Resource: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The Amazon Web Services resource that generated usage.' }),
      ]),
    ),
    Total: Type.Optional(
      Type.Intersect([
        TotalSchema,
        Type.Any({
          description: 'Represents the sum total of usage for the specified resource type.',
        }),
      ]),
    ),
  },
  {
    ref: 'UsageResourceResult',
    description:
      'Contains information on the sum of usage based on an Amazon Web Services resource.',
  },
)

export type UsageResourceResult = Static<typeof UsageResourceResultSchema>

export const UsageResourceResultListSchema = Type.Array(UsageResourceResultSchema, {
  ref: 'UsageResourceResultList',
})

export type UsageResourceResultList = Static<typeof UsageResourceResultListSchema>

export const UsageFeatureSchema = Type.Union(
  [
    Type.Literal('FLOW_LOGS'),
    Type.Literal('CLOUD_TRAIL'),
    Type.Literal('DNS_LOGS'),
    Type.Literal('S3_DATA_EVENTS'),
    Type.Literal('EKS_AUDIT_LOGS'),
    Type.Literal('EBS_MALWARE_PROTECTION'),
    Type.Literal('RDS_LOGIN_EVENTS'),
    Type.Literal('LAMBDA_NETWORK_LOGS'),
    Type.Literal('EKS_RUNTIME_MONITORING'),
  ],
  { ref: 'UsageFeature' },
)

export type UsageFeature = Static<typeof UsageFeatureSchema>

export const UsageFeatureResultSchema = Type.Object(
  {
    Feature: Type.Optional(
      Type.Intersect([
        UsageFeatureSchema,
        Type.Any({ description: 'The feature that generated the usage cost.' }),
      ]),
    ),
    Total: Type.Optional(Type.Intersect([TotalSchema, Type.Any()])),
  },
  {
    ref: 'UsageFeatureResult',
    description: 'Contains information about the result of the total usage based on the feature.',
  },
)

export type UsageFeatureResult = Static<typeof UsageFeatureResultSchema>

export const UsageFeatureResultListSchema = Type.Array(UsageFeatureResultSchema, {
  ref: 'UsageFeatureResultList',
})

export type UsageFeatureResultList = Static<typeof UsageFeatureResultListSchema>

export const UsageStatisticsSchema = Type.Object(
  {
    SumByAccount: Type.Optional(
      Type.Intersect([
        UsageAccountResultListSchema,
        Type.Any({ description: 'The usage statistic sum organized by account ID.' }),
      ]),
    ),
    SumByDataSource: Type.Optional(
      Type.Intersect([
        UsageDataSourceResultListSchema,
        Type.Any({ description: 'The usage statistic sum organized by on data source.' }),
      ]),
    ),
    SumByResource: Type.Optional(
      Type.Intersect([
        UsageResourceResultListSchema,
        Type.Any({ description: 'The usage statistic sum organized by resource.' }),
      ]),
    ),
    TopResources: Type.Optional(
      Type.Intersect([
        UsageResourceResultListSchema,
        Type.Any({
          description:
            'Lists the top 50 resources that have generated the most GuardDuty usage, in order from most to least expensive.',
        }),
      ]),
    ),
    SumByFeature: Type.Optional(
      Type.Intersect([
        UsageFeatureResultListSchema,
        Type.Any({ description: 'The usage statistic sum organized by feature.' }),
      ]),
    ),
  },
  {
    ref: 'UsageStatistics',
    description:
      'Contains the result of GuardDuty usage. If a UsageStatisticType is provided the result for other types will be null. ',
  },
)

export type UsageStatistics = Static<typeof UsageStatisticsSchema>

export const GetUsageStatisticsResponseSchema = Type.Object(
  {
    UsageStatistics: Type.Optional(
      Type.Intersect([
        UsageStatisticsSchema,
        Type.Any({
          description:
            'The usage statistics object. If a UsageStatisticType was provided, the objects representing other types will be null.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The pagination parameter to be used on the next list operation to retrieve more items.',
        }),
      ]),
    ),
  },
  { ref: 'GetUsageStatisticsResponse' },
)

export type GetUsageStatisticsResponse = Static<typeof GetUsageStatisticsResponseSchema>

export const AccountIdsSchema = Type.Array(AccountIdSchema, {
  ref: 'AccountIds',
  minItems: 1,
  maxItems: 50,
})

export type AccountIds = Static<typeof AccountIdsSchema>

export const DataSourceListSchema = Type.Array(DataSourceSchema, { ref: 'DataSourceList' })

export type DataSourceList = Static<typeof DataSourceListSchema>

export const ResourceListSchema = Type.Array(StringSchema, { ref: 'ResourceList' })

export type ResourceList = Static<typeof ResourceListSchema>

export const UsageFeatureListSchema = Type.Array(UsageFeatureSchema, { ref: 'UsageFeatureList' })

export type UsageFeatureList = Static<typeof UsageFeatureListSchema>

export const InviteMembersResponseSchema = Type.Object(
  {
    UnprocessedAccounts: Type.Intersect([
      UnprocessedAccountsSchema,
      Type.Any({
        description:
          'A list of objects that contain the unprocessed account and a result string that explains why it was unprocessed.',
      }),
    ]),
  },
  { ref: 'InviteMembersResponse' },
)

export type InviteMembersResponse = Static<typeof InviteMembersResponseSchema>

export const AddonDetailsSchema = Type.Object(
  {
    AddonVersion: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'Version of the installed EKS add-on.' }),
      ]),
    ),
    AddonStatus: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'Status of the installed EKS add-on.' }),
      ]),
    ),
  },
  {
    ref: 'AddonDetails',
    description: 'Information about the installed EKS add-on (GuardDuty security agent).',
  },
)

export type AddonDetails = Static<typeof AddonDetailsSchema>

export const CoverageEksClusterDetailsSchema = Type.Object(
  {
    ClusterName: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'Name of the EKS cluster.' })]),
    ),
    CoveredNodes: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({
          description:
            'Represents the nodes within the EKS cluster that have a <code>HEALTHY</code> coverage status.',
        }),
      ]),
    ),
    CompatibleNodes: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({
          description: 'Represents all the nodes within the EKS cluster in your account.',
        }),
      ]),
    ),
    AddonDetails: Type.Optional(
      Type.Intersect([
        AddonDetailsSchema,
        Type.Any({ description: 'Information about the installed EKS add-on.' }),
      ]),
    ),
  },
  {
    ref: 'CoverageEksClusterDetails',
    description: 'Information about the EKS cluster that has a coverage status.',
  },
)

export type CoverageEksClusterDetails = Static<typeof CoverageEksClusterDetailsSchema>

export const ResourceTypeSchema = Type.Literal('EKS', { ref: 'ResourceType' })

export type ResourceType = Static<typeof ResourceTypeSchema>

export const CoverageResourceDetailsSchema = Type.Object(
  {
    EksClusterDetails: Type.Optional(
      Type.Intersect([
        CoverageEksClusterDetailsSchema,
        Type.Any({ description: 'EKS cluster details involved in the coverage statistics.' }),
      ]),
    ),
    ResourceType: Type.Optional(
      Type.Intersect([
        ResourceTypeSchema,
        Type.Any({ description: 'The type of Amazon Web Services resource.' }),
      ]),
    ),
  },
  {
    ref: 'CoverageResourceDetails',
    description: 'Information about the resource for each individual EKS cluster.',
  },
)

export type CoverageResourceDetails = Static<typeof CoverageResourceDetailsSchema>

export const CoverageStatusSchema = Type.Union(
  [Type.Literal('HEALTHY'), Type.Literal('UNHEALTHY')],
  { ref: 'CoverageStatus' },
)

export type CoverageStatus = Static<typeof CoverageStatusSchema>

export const CoverageResourceSchema = Type.Object(
  {
    ResourceId: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The unique ID of the resource.' })]),
    ),
    DetectorId: Type.Optional(
      Type.Intersect([
        DetectorIdSchema,
        Type.Any({
          description: 'The unique ID of the GuardDuty detector associated with the resource.',
        }),
      ]),
    ),
    AccountId: Type.Optional(
      Type.Intersect([
        AccountIdSchema,
        Type.Any({ description: 'The unique ID of the Amazon Web Services account.' }),
      ]),
    ),
    ResourceDetails: Type.Optional(
      Type.Intersect([
        CoverageResourceDetailsSchema,
        Type.Any({
          description:
            'Information about the resource for which the coverage statistics are retrieved.',
        }),
      ]),
    ),
    CoverageStatus: Type.Optional(
      Type.Intersect([
        CoverageStatusSchema,
        Type.Any({ description: 'Represents the status of the EKS cluster coverage.' }),
      ]),
    ),
    Issue: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Represents the reason why a coverage status was <code>UNHEALTHY</code> for the EKS cluster.',
        }),
      ]),
    ),
    UpdatedAt: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'The timestamp at which the coverage details for the resource were last updated. This is in UTC format.',
        }),
      ]),
    ),
  },
  {
    ref: 'CoverageResource',
    description: 'Information about the resource of the GuardDuty account.',
  },
)

export type CoverageResource = Static<typeof CoverageResourceSchema>

export const CoverageResourcesSchema = Type.Array(CoverageResourceSchema, {
  ref: 'CoverageResources',
})

export type CoverageResources = Static<typeof CoverageResourcesSchema>

export const ListCoverageResponseSchema = Type.Object(
  {
    Resources: Type.Intersect([
      CoverageResourcesSchema,
      Type.Any({
        description: 'A list of resources and their attributes providing cluster details.',
      }),
    ]),
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The pagination parameter to be used on the next list operation to retrieve more items.',
        }),
      ]),
    ),
  },
  { ref: 'ListCoverageResponse' },
)

export type ListCoverageResponse = Static<typeof ListCoverageResponseSchema>

export const CoverageSortKeySchema = Type.Union(
  [
    Type.Literal('ACCOUNT_ID'),
    Type.Literal('CLUSTER_NAME'),
    Type.Literal('COVERAGE_STATUS'),
    Type.Literal('ISSUE'),
    Type.Literal('ADDON_VERSION'),
    Type.Literal('UPDATED_AT'),
  ],
  { ref: 'CoverageSortKey' },
)

export type CoverageSortKey = Static<typeof CoverageSortKeySchema>

export const DetectorIdsSchema = Type.Array(DetectorIdSchema, {
  ref: 'DetectorIds',
  minItems: 0,
  maxItems: 50,
})

export type DetectorIds = Static<typeof DetectorIdsSchema>

export const ListDetectorsResponseSchema = Type.Object(
  {
    DetectorIds: Type.Intersect([
      DetectorIdsSchema,
      Type.Any({ description: 'A list of detector IDs.' }),
    ]),
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The pagination parameter to be used on the next list operation to retrieve more items.',
        }),
      ]),
    ),
  },
  { ref: 'ListDetectorsResponse' },
)

export type ListDetectorsResponse = Static<typeof ListDetectorsResponseSchema>

export const FilterNamesSchema = Type.Array(FilterNameSchema, {
  ref: 'FilterNames',
  minItems: 0,
  maxItems: 50,
})

export type FilterNames = Static<typeof FilterNamesSchema>

export const ListFiltersResponseSchema = Type.Object(
  {
    FilterNames: Type.Intersect([
      FilterNamesSchema,
      Type.Any({ description: 'A list of filter names.' }),
    ]),
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The pagination parameter to be used on the next list operation to retrieve more items.',
        }),
      ]),
    ),
  },
  { ref: 'ListFiltersResponse' },
)

export type ListFiltersResponse = Static<typeof ListFiltersResponseSchema>

export const FindingIdsSchema = Type.Array(FindingIdSchema, {
  ref: 'FindingIds',
  minItems: 0,
  maxItems: 50,
})

export type FindingIds = Static<typeof FindingIdsSchema>

export const ListFindingsResponseSchema = Type.Object(
  {
    FindingIds: Type.Intersect([
      FindingIdsSchema,
      Type.Any({ description: "The IDs of the findings that you're listing." }),
    ]),
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The pagination parameter to be used on the next list operation to retrieve more items.',
        }),
      ]),
    ),
  },
  { ref: 'ListFindingsResponse' },
)

export type ListFindingsResponse = Static<typeof ListFindingsResponseSchema>

export const IpSetIdsSchema = Type.Array(StringSchema, {
  ref: 'IpSetIds',
  minItems: 0,
  maxItems: 50,
})

export type IpSetIds = Static<typeof IpSetIdsSchema>

export const ListIPSetsResponseSchema = Type.Object(
  {
    IpSetIds: Type.Intersect([
      IpSetIdsSchema,
      Type.Any({ description: 'The IDs of the IPSet resources.' }),
    ]),
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The pagination parameter to be used on the next list operation to retrieve more items.',
        }),
      ]),
    ),
  },
  { ref: 'ListIPSetsResponse' },
)

export type ListIPSetsResponse = Static<typeof ListIPSetsResponseSchema>

export const InvitationSchema = Type.Object(
  {
    AccountId: Type.Optional(
      Type.Intersect([
        AccountIdSchema,
        Type.Any({ description: 'The ID of the account that the invitation was sent from.' }),
      ]),
    ),
    InvitationId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The ID of the invitation. This value is used to validate the inviter account to the member account.',
        }),
      ]),
    ),
    RelationshipStatus: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The status of the relationship between the inviter and invitee accounts.',
        }),
      ]),
    ),
    InvitedAt: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The timestamp when the invitation was sent.' }),
      ]),
    ),
  },
  {
    ref: 'Invitation',
    description: 'Contains information about the invitation to become a member account.',
  },
)

export type Invitation = Static<typeof InvitationSchema>

export const InvitationsSchema = Type.Array(InvitationSchema, {
  ref: 'Invitations',
  minItems: 0,
  maxItems: 50,
})

export type Invitations = Static<typeof InvitationsSchema>

export const ListInvitationsResponseSchema = Type.Object(
  {
    Invitations: Type.Optional(
      Type.Intersect([
        InvitationsSchema,
        Type.Any({ description: 'A list of invitation descriptions.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The pagination parameter to be used on the next list operation to retrieve more items.',
        }),
      ]),
    ),
  },
  { ref: 'ListInvitationsResponse' },
)

export type ListInvitationsResponse = Static<typeof ListInvitationsResponseSchema>

export const ListMembersResponseSchema = Type.Object(
  {
    Members: Type.Optional(
      Type.Intersect([MembersSchema, Type.Any({ description: 'A list of members.' })]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The pagination parameter to be used on the next list operation to retrieve more items.',
        }),
      ]),
    ),
  },
  { ref: 'ListMembersResponse' },
)

export type ListMembersResponse = Static<typeof ListMembersResponseSchema>

export const AdminStatusSchema = Type.Union(
  [Type.Literal('ENABLED'), Type.Literal('DISABLE_IN_PROGRESS')],
  { ref: 'AdminStatus' },
)

export type AdminStatus = Static<typeof AdminStatusSchema>

export const AdminAccountSchema = Type.Object(
  {
    AdminAccountId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The Amazon Web Services account ID for the account.' }),
      ]),
    ),
    AdminStatus: Type.Optional(
      Type.Intersect([
        AdminStatusSchema,
        Type.Any({
          description: 'Indicates whether the account is enabled as the delegated administrator.',
        }),
      ]),
    ),
  },
  {
    ref: 'AdminAccount',
    description:
      'The account within the organization specified as the GuardDuty delegated administrator.',
  },
)

export type AdminAccount = Static<typeof AdminAccountSchema>

export const AdminAccountsSchema = Type.Array(AdminAccountSchema, {
  ref: 'AdminAccounts',
  minItems: 0,
  maxItems: 1,
})

export type AdminAccounts = Static<typeof AdminAccountsSchema>

export const ListOrganizationAdminAccountsResponseSchema = Type.Object(
  {
    AdminAccounts: Type.Optional(
      Type.Intersect([
        AdminAccountsSchema,
        Type.Any({
          description: 'A list of accounts configured as GuardDuty delegated administrators.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The pagination parameter to be used on the next list operation to retrieve more items.',
        }),
      ]),
    ),
  },
  { ref: 'ListOrganizationAdminAccountsResponse' },
)

export type ListOrganizationAdminAccountsResponse = Static<
  typeof ListOrganizationAdminAccountsResponseSchema
>

export const DestinationSchema = Type.Object(
  {
    DestinationId: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The unique ID of the publishing destination.' }),
    ]),
    DestinationType: Type.Intersect([
      DestinationTypeSchema,
      Type.Any({
        description:
          'The type of resource used for the publishing destination. Currently, only Amazon S3 buckets are supported.',
      }),
    ]),
    Status: Type.Intersect([
      PublishingStatusSchema,
      Type.Any({ description: 'The status of the publishing destination.' }),
    ]),
  },
  {
    ref: 'Destination',
    description:
      'Contains information about the publishing destination, including the ID, type, and status.',
  },
)

export type Destination = Static<typeof DestinationSchema>

export const DestinationsSchema = Type.Array(DestinationSchema, { ref: 'Destinations' })

export type Destinations = Static<typeof DestinationsSchema>

export const ListPublishingDestinationsResponseSchema = Type.Object(
  {
    Destinations: Type.Intersect([
      DestinationsSchema,
      Type.Any({
        description:
          'A <code>Destinations</code> object that includes information about each publishing destination returned.',
      }),
    ]),
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'A token to use for paginating results that are returned in the response. Set the value of this parameter to null for the first request to a list action. For subsequent calls, use the <code>NextToken</code> value returned from the previous request to continue listing results after the first page.',
        }),
      ]),
    ),
  },
  { ref: 'ListPublishingDestinationsResponse' },
)

export type ListPublishingDestinationsResponse = Static<
  typeof ListPublishingDestinationsResponseSchema
>

export const ListTagsForResourceResponseSchema = Type.Object(
  {
    Tags: Type.Optional(
      Type.Intersect([
        TagMapSchema,
        Type.Any({ description: 'The tags associated with the resource.' }),
      ]),
    ),
  },
  { ref: 'ListTagsForResourceResponse' },
)

export type ListTagsForResourceResponse = Static<typeof ListTagsForResourceResponseSchema>

export const ThreatIntelSetIdsSchema = Type.Array(StringSchema, {
  ref: 'ThreatIntelSetIds',
  minItems: 0,
  maxItems: 50,
})

export type ThreatIntelSetIds = Static<typeof ThreatIntelSetIdsSchema>

export const ListThreatIntelSetsResponseSchema = Type.Object(
  {
    ThreatIntelSetIds: Type.Intersect([
      ThreatIntelSetIdsSchema,
      Type.Any({ description: 'The IDs of the ThreatIntelSet resources.' }),
    ]),
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The pagination parameter to be used on the next list operation to retrieve more items.',
        }),
      ]),
    ),
  },
  { ref: 'ListThreatIntelSetsResponse' },
)

export type ListThreatIntelSetsResponse = Static<typeof ListThreatIntelSetsResponseSchema>

export const StartMonitoringMembersResponseSchema = Type.Object(
  {
    UnprocessedAccounts: Type.Intersect([
      UnprocessedAccountsSchema,
      Type.Any({
        description:
          'A list of objects that contain the unprocessed account and a result string that explains why it was unprocessed.',
      }),
    ]),
  },
  { ref: 'StartMonitoringMembersResponse' },
)

export type StartMonitoringMembersResponse = Static<typeof StartMonitoringMembersResponseSchema>

export const StopMonitoringMembersResponseSchema = Type.Object(
  {
    UnprocessedAccounts: Type.Intersect([
      UnprocessedAccountsSchema,
      Type.Any({
        description:
          'A list of objects that contain an accountId for each account that could not be processed, and a result string that indicates why the account was not processed. ',
      }),
    ]),
  },
  { ref: 'StopMonitoringMembersResponse' },
)

export type StopMonitoringMembersResponse = Static<typeof StopMonitoringMembersResponseSchema>

export const TagResourceResponseSchema = Type.Object({}, { ref: 'TagResourceResponse' })

export type TagResourceResponse = Static<typeof TagResourceResponseSchema>

export const UnarchiveFindingsResponseSchema = Type.Object({}, { ref: 'UnarchiveFindingsResponse' })

export type UnarchiveFindingsResponse = Static<typeof UnarchiveFindingsResponseSchema>

export const UntagResourceResponseSchema = Type.Object({}, { ref: 'UntagResourceResponse' })

export type UntagResourceResponse = Static<typeof UntagResourceResponseSchema>

export const UpdateDetectorResponseSchema = Type.Object({}, { ref: 'UpdateDetectorResponse' })

export type UpdateDetectorResponse = Static<typeof UpdateDetectorResponseSchema>

export const UpdateFilterResponseSchema = Type.Object(
  {
    Name: Type.Intersect([FilterNameSchema, Type.Any({ description: 'The name of the filter.' })]),
  },
  { ref: 'UpdateFilterResponse' },
)

export type UpdateFilterResponse = Static<typeof UpdateFilterResponseSchema>

export const UpdateFindingsFeedbackResponseSchema = Type.Object(
  {},
  { ref: 'UpdateFindingsFeedbackResponse' },
)

export type UpdateFindingsFeedbackResponse = Static<typeof UpdateFindingsFeedbackResponseSchema>

export const UpdateIPSetResponseSchema = Type.Object({}, { ref: 'UpdateIPSetResponse' })

export type UpdateIPSetResponse = Static<typeof UpdateIPSetResponseSchema>

export const UpdateMalwareScanSettingsResponseSchema = Type.Object(
  {},
  { ref: 'UpdateMalwareScanSettingsResponse' },
)

export type UpdateMalwareScanSettingsResponse = Static<
  typeof UpdateMalwareScanSettingsResponseSchema
>

export const UpdateMemberDetectorsResponseSchema = Type.Object(
  {
    UnprocessedAccounts: Type.Intersect([
      UnprocessedAccountsSchema,
      Type.Any({
        description:
          'A list of member account IDs that were unable to be processed along with an explanation for why they were not processed.',
      }),
    ]),
  },
  { ref: 'UpdateMemberDetectorsResponse' },
)

export type UpdateMemberDetectorsResponse = Static<typeof UpdateMemberDetectorsResponseSchema>

export const MemberAdditionalConfigurationSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([
        OrgFeatureAdditionalConfigurationSchema,
        Type.Any({ description: 'Name of the additional configuration.' }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        FeatureStatusSchema,
        Type.Any({ description: 'Status of the additional configuration.' }),
      ]),
    ),
  },
  {
    ref: 'MemberAdditionalConfiguration',
    description: 'Information about the additional configuration for the member account.',
  },
)

export type MemberAdditionalConfiguration = Static<typeof MemberAdditionalConfigurationSchema>

export const MemberAdditionalConfigurationsSchema = Type.Array(
  MemberAdditionalConfigurationSchema,
  { ref: 'MemberAdditionalConfigurations' },
)

export type MemberAdditionalConfigurations = Static<typeof MemberAdditionalConfigurationsSchema>

export const MemberFeaturesConfigurationSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([OrgFeatureSchema, Type.Any({ description: 'The name of the feature.' })]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        FeatureStatusSchema,
        Type.Any({ description: 'The status of the feature.' }),
      ]),
    ),
    AdditionalConfiguration: Type.Optional(
      Type.Intersect([
        MemberAdditionalConfigurationsSchema,
        Type.Any({
          description: 'Additional configuration of the feature for the member account.',
        }),
      ]),
    ),
  },
  {
    ref: 'MemberFeaturesConfiguration',
    description: 'Contains information about the features for the member account.',
  },
)

export type MemberFeaturesConfiguration = Static<typeof MemberFeaturesConfigurationSchema>

export const UpdateOrganizationConfigurationResponseSchema = Type.Object(
  {},
  { ref: 'UpdateOrganizationConfigurationResponse' },
)

export type UpdateOrganizationConfigurationResponse = Static<
  typeof UpdateOrganizationConfigurationResponseSchema
>

export const OrganizationS3LogsConfigurationSchema = Type.Object(
  {
    AutoEnable: Type.Intersect([
      BooleanSchema,
      Type.Any({
        description:
          'A value that contains information on whether S3 data event logs will be enabled automatically as a data source for the organization.',
      }),
    ]),
  },
  {
    ref: 'OrganizationS3LogsConfiguration',
    description:
      'Describes whether S3 data event logs will be automatically enabled for new members of the organization.',
  },
)

export type OrganizationS3LogsConfiguration = Static<typeof OrganizationS3LogsConfigurationSchema>

export const OrganizationKubernetesAuditLogsConfigurationSchema = Type.Object(
  {
    AutoEnable: Type.Intersect([
      BooleanSchema,
      Type.Any({
        description:
          'A value that contains information on whether Kubernetes audit logs should be enabled automatically as a data source for the organization.',
      }),
    ]),
  },
  {
    ref: 'OrganizationKubernetesAuditLogsConfiguration',
    description: 'Organization-wide Kubernetes audit logs configuration.',
  },
)

export type OrganizationKubernetesAuditLogsConfiguration = Static<
  typeof OrganizationKubernetesAuditLogsConfigurationSchema
>

export const OrganizationKubernetesConfigurationSchema = Type.Object(
  {
    AuditLogs: Type.Intersect([
      OrganizationKubernetesAuditLogsConfigurationSchema,
      Type.Any({
        description:
          'Whether Kubernetes audit logs data source should be auto-enabled for new members joining the organization.',
      }),
    ]),
  },
  {
    ref: 'OrganizationKubernetesConfiguration',
    description: 'Organization-wide Kubernetes data sources configurations.',
  },
)

export type OrganizationKubernetesConfiguration = Static<
  typeof OrganizationKubernetesConfigurationSchema
>

export const OrganizationEbsVolumesSchema = Type.Object(
  {
    AutoEnable: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Whether scanning EBS volumes should be auto-enabled for new members joining the organization.',
        }),
      ]),
    ),
  },
  {
    ref: 'OrganizationEbsVolumes',
    description: 'Organization-wide EBS volumes scan configuration.',
  },
)

export type OrganizationEbsVolumes = Static<typeof OrganizationEbsVolumesSchema>

export const OrganizationScanEc2InstanceWithFindingsSchema = Type.Object(
  {
    EbsVolumes: Type.Optional(
      Type.Intersect([
        OrganizationEbsVolumesSchema,
        Type.Any({
          description:
            'Whether scanning EBS volumes should be auto-enabled for new members joining the organization.',
        }),
      ]),
    ),
  },
  {
    ref: 'OrganizationScanEc2InstanceWithFindings',
    description: 'Organization-wide EC2 instances with findings scan configuration.',
  },
)

export type OrganizationScanEc2InstanceWithFindings = Static<
  typeof OrganizationScanEc2InstanceWithFindingsSchema
>

export const OrganizationMalwareProtectionConfigurationSchema = Type.Object(
  {
    ScanEc2InstanceWithFindings: Type.Optional(
      Type.Intersect([
        OrganizationScanEc2InstanceWithFindingsSchema,
        Type.Any({
          description:
            'Whether Malware Protection for EC2 instances with findings should be auto-enabled for new members joining the organization.',
        }),
      ]),
    ),
  },
  {
    ref: 'OrganizationMalwareProtectionConfiguration',
    description: 'Organization-wide Malware Protection configurations.',
  },
)

export type OrganizationMalwareProtectionConfiguration = Static<
  typeof OrganizationMalwareProtectionConfigurationSchema
>

export const OrganizationAdditionalConfigurationSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([
        OrgFeatureAdditionalConfigurationSchema,
        Type.Any({
          description:
            'The name of the additional configuration that will be configured for the organization.',
        }),
      ]),
    ),
    AutoEnable: Type.Optional(
      Type.Intersect([
        OrgFeatureStatusSchema,
        Type.Any({
          description:
            'The status of the additional configuration that will be configured for the organization.',
        }),
      ]),
    ),
  },
  {
    ref: 'OrganizationAdditionalConfiguration',
    description:
      'A list of additional configurations which will be configured for the organization.',
  },
)

export type OrganizationAdditionalConfiguration = Static<
  typeof OrganizationAdditionalConfigurationSchema
>

export const OrganizationAdditionalConfigurationsSchema = Type.Array(
  OrganizationAdditionalConfigurationSchema,
  { ref: 'OrganizationAdditionalConfigurations' },
)

export type OrganizationAdditionalConfigurations = Static<
  typeof OrganizationAdditionalConfigurationsSchema
>

export const OrganizationFeatureConfigurationSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([
        OrgFeatureSchema,
        Type.Any({
          description: 'The name of the feature that will be configured for the organization.',
        }),
      ]),
    ),
    AutoEnable: Type.Optional(
      Type.Intersect([
        OrgFeatureStatusSchema,
        Type.Any({
          description: 'The status of the feature that will be configured for the organization.',
        }),
      ]),
    ),
    AdditionalConfiguration: Type.Optional(
      Type.Intersect([
        OrganizationAdditionalConfigurationsSchema,
        Type.Any({
          description: 'The additional information that will be configured for the organization.',
        }),
      ]),
    ),
  },
  {
    ref: 'OrganizationFeatureConfiguration',
    description: 'A list of features which will be configured for the organization.',
  },
)

export type OrganizationFeatureConfiguration = Static<typeof OrganizationFeatureConfigurationSchema>

export const UpdatePublishingDestinationResponseSchema = Type.Object(
  {},
  { ref: 'UpdatePublishingDestinationResponse' },
)

export type UpdatePublishingDestinationResponse = Static<
  typeof UpdatePublishingDestinationResponseSchema
>

export const UpdateThreatIntelSetResponseSchema = Type.Object(
  {},
  { ref: 'UpdateThreatIntelSetResponse' },
)

export type UpdateThreatIntelSetResponse = Static<typeof UpdateThreatIntelSetResponseSchema>

export const AcceptAdministratorInvitationRequestSchema = Type.Object(
  {
    AdministratorId: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          "The account ID of the GuardDuty administrator account whose invitation you're accepting.",
      }),
    ]),
    InvitationId: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The value that is used to validate the administrator account to the member account.',
      }),
    ]),
  },
  { ref: 'AcceptAdministratorInvitationRequest' },
)

export type AcceptAdministratorInvitationRequest = Static<
  typeof AcceptAdministratorInvitationRequestSchema
>

export const AcceptInvitationRequestSchema = Type.Object(
  {
    MasterId: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          "The account ID of the GuardDuty administrator account whose invitation you're accepting.",
      }),
    ]),
    InvitationId: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The value that is used to validate the administrator account to the member account.',
      }),
    ]),
  },
  {
    ref: 'AcceptInvitationRequest',
    description: 'This input is deprecated, use AcceptAdministratorInvitationRequest instead',
    deprecated: true,
  },
)

export type AcceptInvitationRequest = Static<typeof AcceptInvitationRequestSchema>

export const AccountDetailsSchema = Type.Array(AccountDetailSchema, {
  ref: 'AccountDetails',
  minItems: 1,
  maxItems: 50,
})

export type AccountDetails = Static<typeof AccountDetailsSchema>

export const ArchiveFindingsRequestSchema = Type.Object(
  {
    FindingIds: Type.Intersect([
      FindingIdsSchema,
      Type.Any({ description: 'The IDs of the findings that you want to archive.' }),
    ]),
  },
  { ref: 'ArchiveFindingsRequest' },
)

export type ArchiveFindingsRequest = Static<typeof ArchiveFindingsRequestSchema>

export const ClientTokenSchema = Type.String({ ref: 'ClientToken', minLength: 0, maxLength: 64 })

export type ClientToken = Static<typeof ClientTokenSchema>

export const CoverageFilterCriteriaSchema = Type.Object(
  {
    FilterCriterion: Type.Optional(
      Type.Intersect([
        CoverageFilterCriterionListSchema,
        Type.Any({
          description:
            'Represents a condition that when matched will be added to the response of the operation.',
        }),
      ]),
    ),
  },
  { ref: 'CoverageFilterCriteria', description: 'Represents the criteria used in the filter.' },
)

export type CoverageFilterCriteria = Static<typeof CoverageFilterCriteriaSchema>

export const CoverageSortCriteriaSchema = Type.Object(
  {
    AttributeName: Type.Optional(
      Type.Intersect([
        CoverageSortKeySchema,
        Type.Any({ description: 'Represents the field name used to sort the coverage details.' }),
      ]),
    ),
    OrderBy: Type.Optional(
      Type.Intersect([
        OrderBySchema,
        Type.Any({ description: 'The order in which the sorted findings are to be displayed.' }),
      ]),
    ),
  },
  {
    ref: 'CoverageSortCriteria',
    description: 'Information about the sorting criteria used in the coverage statistics.',
  },
)

export type CoverageSortCriteria = Static<typeof CoverageSortCriteriaSchema>

export const CoverageStatisticsTypeListSchema = Type.Array(CoverageStatisticsTypeSchema, {
  ref: 'CoverageStatisticsTypeList',
})

export type CoverageStatisticsTypeList = Static<typeof CoverageStatisticsTypeListSchema>

export const DataSourceConfigurationsSchema = Type.Object(
  {
    S3Logs: Type.Optional(
      Type.Intersect([
        S3LogsConfigurationSchema,
        Type.Any({
          description: 'Describes whether S3 data event logs are enabled as a data source.',
        }),
      ]),
    ),
    Kubernetes: Type.Optional(
      Type.Intersect([
        KubernetesConfigurationSchema,
        Type.Any({
          description: 'Describes whether any Kubernetes logs are enabled as data sources.',
        }),
      ]),
    ),
    MalwareProtection: Type.Optional(
      Type.Intersect([
        MalwareProtectionConfigurationSchema,
        Type.Any({
          description: 'Describes whether Malware Protection is enabled as a data source.',
        }),
      ]),
    ),
  },
  {
    ref: 'DataSourceConfigurations',
    description: 'Contains information about which data sources are enabled.',
  },
)

export type DataSourceConfigurations = Static<typeof DataSourceConfigurationsSchema>

export const DetectorFeatureConfigurationsSchema = Type.Array(DetectorFeatureConfigurationSchema, {
  ref: 'DetectorFeatureConfigurations',
})

export type DetectorFeatureConfigurations = Static<typeof DetectorFeatureConfigurationsSchema>

export const CreateDetectorRequestSchema = Type.Object(
  {
    Enable: Type.Intersect([
      BooleanSchema,
      Type.Any({
        description: 'A Boolean value that specifies whether the detector is to be enabled.',
      }),
    ]),
    ClientToken: Type.Optional(
      Type.Intersect([
        ClientTokenSchema,
        Type.Any({ description: 'The idempotency token for the create request.' }),
      ]),
    ),
    FindingPublishingFrequency: Type.Optional(
      Type.Intersect([
        FindingPublishingFrequencySchema,
        Type.Any({
          description: 'A value that specifies how frequently updated findings are exported.',
        }),
      ]),
    ),
    DataSources: Type.Optional(
      Type.Intersect([
        DataSourceConfigurationsSchema,
        Type.Any({
          description:
            '<p>Describes which data sources will be enabled for the detector.</p> <p>There might be regional differences because some data sources might not be available in all the Amazon Web Services Regions where GuardDuty is presently supported. For more information, see <a href="https://docs.aws.amazon.com/guardduty/latest/ug/guardduty_regions.html">Regions and endpoints</a>.</p>This parameter is deprecated, use Features instead',
          deprecated: true,
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagMapSchema,
        Type.Any({ description: 'The tags to be added to a new detector resource.' }),
      ]),
    ),
    Features: Type.Optional(
      Type.Intersect([
        DetectorFeatureConfigurationsSchema,
        Type.Any({ description: 'A list of features that will be configured for the detector.' }),
      ]),
    ),
  },
  { ref: 'CreateDetectorRequest' },
)

export type CreateDetectorRequest = Static<typeof CreateDetectorRequestSchema>

export const CreateFilterRequestSchema = Type.Object(
  {
    Name: Type.Intersect([
      FilterNameSchema,
      Type.Any({
        description:
          'The name of the filter. Valid characters include period (.), underscore (_), dash (-), and alphanumeric characters. A whitespace is considered to be an invalid character.',
      }),
    ]),
    Description: Type.Optional(
      Type.Intersect([
        FilterDescriptionSchema,
        Type.Any({
          description:
            'The description of the filter. Valid characters include alphanumeric characters, and special characters such as hyphen, period, colon, underscore, parentheses (<code>{ }</code>, <code>[ ]</code>, and <code>( )</code>), forward slash, horizontal tab, vertical tab, newline, form feed, return, and whitespace.',
        }),
      ]),
    ),
    Action: Type.Optional(
      Type.Intersect([
        FilterActionSchema,
        Type.Any({
          description:
            'Specifies the action that is to be applied to the findings that match the filter.',
        }),
      ]),
    ),
    Rank: Type.Optional(
      Type.Intersect([
        FilterRankSchema,
        Type.Any({
          description:
            'Specifies the position of the filter in the list of current filters. Also specifies the order in which this filter is applied to the findings.',
        }),
      ]),
    ),
    FindingCriteria: Type.Intersect([
      FindingCriteriaSchema,
      Type.Any({
        description:
          '<p>Represents the criteria to be used in the filter for querying findings.</p> <p>You can only use the following attributes to query findings:</p> <ul> <li> <p>accountId</p> </li> <li> <p>region</p> </li> <li> <p>id</p> </li> <li> <p>resource.accessKeyDetails.accessKeyId</p> </li> <li> <p>resource.accessKeyDetails.principalId</p> </li> <li> <p>resource.accessKeyDetails.userName</p> </li> <li> <p>resource.accessKeyDetails.userType</p> </li> <li> <p>resource.instanceDetails.iamInstanceProfile.id</p> </li> <li> <p>resource.instanceDetails.imageId</p> </li> <li> <p>resource.instanceDetails.instanceId</p> </li> <li> <p>resource.instanceDetails.outpostArn</p> </li> <li> <p>resource.instanceDetails.networkInterfaces.ipv6Addresses</p> </li> <li> <p>resource.instanceDetails.networkInterfaces.privateIpAddresses.privateIpAddress</p> </li> <li> <p>resource.instanceDetails.networkInterfaces.publicDnsName</p> </li> <li> <p>resource.instanceDetails.networkInterfaces.publicIp</p> </li> <li> <p>resource.instanceDetails.networkInterfaces.securityGroups.groupId</p> </li> <li> <p>resource.instanceDetails.networkInterfaces.securityGroups.groupName</p> </li> <li> <p>resource.instanceDetails.networkInterfaces.subnetId</p> </li> <li> <p>resource.instanceDetails.networkInterfaces.vpcId</p> </li> <li> <p>resource.instanceDetails.tags.key</p> </li> <li> <p>resource.instanceDetails.tags.value</p> </li> <li> <p>resource.resourceType</p> </li> <li> <p>service.action.actionType</p> </li> <li> <p>service.action.awsApiCallAction.api</p> </li> <li> <p>service.action.awsApiCallAction.callerType</p> </li> <li> <p>service.action.awsApiCallAction.errorCode</p> </li> <li> <p>service.action.awsApiCallAction.userAgent</p> </li> <li> <p>service.action.awsApiCallAction.remoteIpDetails.city.cityName</p> </li> <li> <p>service.action.awsApiCallAction.remoteIpDetails.country.countryName</p> </li> <li> <p>service.action.awsApiCallAction.remoteIpDetails.ipAddressV4</p> </li> <li> <p>service.action.awsApiCallAction.remoteIpDetails.organization.asn</p> </li> <li> <p>service.action.awsApiCallAction.remoteIpDetails.organization.asnOrg</p> </li> <li> <p>service.action.awsApiCallAction.serviceName</p> </li> <li> <p>service.action.dnsRequestAction.domain</p> </li> <li> <p>service.action.networkConnectionAction.blocked</p> </li> <li> <p>service.action.networkConnectionAction.connectionDirection</p> </li> <li> <p>service.action.networkConnectionAction.localPortDetails.port</p> </li> <li> <p>service.action.networkConnectionAction.protocol</p> </li> <li> <p>service.action.networkConnectionAction.localIpDetails.ipAddressV4</p> </li> <li> <p>service.action.networkConnectionAction.remoteIpDetails.city.cityName</p> </li> <li> <p>service.action.networkConnectionAction.remoteIpDetails.country.countryName</p> </li> <li> <p>service.action.networkConnectionAction.remoteIpDetails.ipAddressV4</p> </li> <li> <p>service.action.networkConnectionAction.remoteIpDetails.organization.asn</p> </li> <li> <p>service.action.networkConnectionAction.remoteIpDetails.organization.asnOrg</p> </li> <li> <p>service.action.networkConnectionAction.remotePortDetails.port</p> </li> <li> <p>service.additionalInfo.threatListName</p> </li> <li> <p>resource.s3BucketDetails.publicAccess.effectivePermissions</p> </li> <li> <p>resource.s3BucketDetails.name</p> </li> <li> <p>resource.s3BucketDetails.tags.key</p> </li> <li> <p>resource.s3BucketDetails.tags.value</p> </li> <li> <p>resource.s3BucketDetails.type</p> </li> <li> <p>service.resourceRole</p> </li> <li> <p>severity</p> </li> <li> <p>type</p> </li> <li> <p>updatedAt</p> <p>Type: ISO 8601 string format: YYYY-MM-DDTHH:MM:SS.SSSZ or YYYY-MM-DDTHH:MM:SSZ depending on whether the value contains milliseconds.</p> </li> </ul>',
      }),
    ]),
    ClientToken: Type.Optional(
      Type.Intersect([
        ClientTokenSchema,
        Type.Any({ description: 'The idempotency token for the create request.' }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagMapSchema,
        Type.Any({ description: 'The tags to be added to a new filter resource.' }),
      ]),
    ),
  },
  { ref: 'CreateFilterRequest' },
)

export type CreateFilterRequest = Static<typeof CreateFilterRequestSchema>

export const CreateIPSetRequestSchema = Type.Object(
  {
    Name: Type.Intersect([
      NameSchema,
      Type.Any({
        description:
          '<p>The user-friendly name to identify the IPSet.</p> <p> Allowed characters are alphanumeric, whitespace, dash (-), and underscores (_).</p>',
      }),
    ]),
    Format: Type.Intersect([
      IpSetFormatSchema,
      Type.Any({ description: 'The format of the file that contains the IPSet.' }),
    ]),
    Location: Type.Intersect([
      LocationSchema,
      Type.Any({ description: 'The URI of the file that contains the IPSet. ' }),
    ]),
    Activate: Type.Intersect([
      BooleanSchema,
      Type.Any({
        description:
          'A Boolean value that indicates whether GuardDuty is to start using the uploaded IPSet.',
      }),
    ]),
    ClientToken: Type.Optional(
      Type.Intersect([
        ClientTokenSchema,
        Type.Any({ description: 'The idempotency token for the create request.' }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagMapSchema,
        Type.Any({ description: 'The tags to be added to a new IP set resource.' }),
      ]),
    ),
  },
  { ref: 'CreateIPSetRequest' },
)

export type CreateIPSetRequest = Static<typeof CreateIPSetRequestSchema>

export const CreateMembersRequestSchema = Type.Object(
  {
    AccountDetails: Type.Intersect([
      AccountDetailsSchema,
      Type.Any({
        description:
          'A list of account ID and email address pairs of the accounts that you want to associate with the GuardDuty administrator account.',
      }),
    ]),
  },
  { ref: 'CreateMembersRequest' },
)

export type CreateMembersRequest = Static<typeof CreateMembersRequestSchema>

export const CreatePublishingDestinationRequestSchema = Type.Object(
  {
    DestinationType: Type.Intersect([
      DestinationTypeSchema,
      Type.Any({
        description:
          'The type of resource for the publishing destination. Currently only Amazon S3 buckets are supported.',
      }),
    ]),
    DestinationProperties: Type.Intersect([
      DestinationPropertiesSchema,
      Type.Any({
        description:
          'The properties of the publishing destination, including the ARNs for the destination and the KMS key used for encryption.',
      }),
    ]),
    ClientToken: Type.Optional(
      Type.Intersect([
        ClientTokenSchema,
        Type.Any({ description: 'The idempotency token for the request.' }),
      ]),
    ),
  },
  { ref: 'CreatePublishingDestinationRequest' },
)

export type CreatePublishingDestinationRequest = Static<
  typeof CreatePublishingDestinationRequestSchema
>

export const FindingTypesSchema = Type.Array(FindingTypeSchema, {
  ref: 'FindingTypes',
  minItems: 0,
  maxItems: 50,
})

export type FindingTypes = Static<typeof FindingTypesSchema>

export const CreateSampleFindingsRequestSchema = Type.Object(
  {
    FindingTypes: Type.Optional(
      Type.Intersect([
        FindingTypesSchema,
        Type.Any({ description: 'The types of sample findings to generate.' }),
      ]),
    ),
  },
  { ref: 'CreateSampleFindingsRequest' },
)

export type CreateSampleFindingsRequest = Static<typeof CreateSampleFindingsRequestSchema>

export const CreateThreatIntelSetRequestSchema = Type.Object(
  {
    Name: Type.Intersect([
      NameSchema,
      Type.Any({
        description:
          'A user-friendly ThreatIntelSet name displayed in all findings that are generated by activity that involves IP addresses included in this ThreatIntelSet.',
      }),
    ]),
    Format: Type.Intersect([
      ThreatIntelSetFormatSchema,
      Type.Any({ description: 'The format of the file that contains the ThreatIntelSet.' }),
    ]),
    Location: Type.Intersect([
      LocationSchema,
      Type.Any({ description: 'The URI of the file that contains the ThreatIntelSet. ' }),
    ]),
    Activate: Type.Intersect([
      BooleanSchema,
      Type.Any({
        description:
          'A Boolean value that indicates whether GuardDuty is to start using the uploaded ThreatIntelSet.',
      }),
    ]),
    ClientToken: Type.Optional(
      Type.Intersect([
        ClientTokenSchema,
        Type.Any({ description: 'The idempotency token for the create request.' }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagMapSchema,
        Type.Any({ description: 'The tags to be added to a new threat list resource.' }),
      ]),
    ),
  },
  { ref: 'CreateThreatIntelSetRequest' },
)

export type CreateThreatIntelSetRequest = Static<typeof CreateThreatIntelSetRequestSchema>

export const DeclineInvitationsRequestSchema = Type.Object(
  {
    AccountIds: Type.Intersect([
      AccountIdsSchema,
      Type.Any({
        description:
          'A list of account IDs of the Amazon Web Services accounts that sent invitations to the current member account that you want to decline invitations from.',
      }),
    ]),
  },
  { ref: 'DeclineInvitationsRequest' },
)

export type DeclineInvitationsRequest = Static<typeof DeclineInvitationsRequestSchema>

export const DeleteDetectorRequestSchema = Type.Object({}, { ref: 'DeleteDetectorRequest' })

export type DeleteDetectorRequest = Static<typeof DeleteDetectorRequestSchema>

export const DeleteFilterRequestSchema = Type.Object({}, { ref: 'DeleteFilterRequest' })

export type DeleteFilterRequest = Static<typeof DeleteFilterRequestSchema>

export const DeleteIPSetRequestSchema = Type.Object({}, { ref: 'DeleteIPSetRequest' })

export type DeleteIPSetRequest = Static<typeof DeleteIPSetRequestSchema>

export const DeleteInvitationsRequestSchema = Type.Object(
  {
    AccountIds: Type.Intersect([
      AccountIdsSchema,
      Type.Any({
        description:
          'A list of account IDs of the Amazon Web Services accounts that sent invitations to the current member account that you want to delete invitations from.',
      }),
    ]),
  },
  { ref: 'DeleteInvitationsRequest' },
)

export type DeleteInvitationsRequest = Static<typeof DeleteInvitationsRequestSchema>

export const DeleteMembersRequestSchema = Type.Object(
  {
    AccountIds: Type.Intersect([
      AccountIdsSchema,
      Type.Any({
        description:
          'A list of account IDs of the GuardDuty member accounts that you want to delete.',
      }),
    ]),
  },
  { ref: 'DeleteMembersRequest' },
)

export type DeleteMembersRequest = Static<typeof DeleteMembersRequestSchema>

export const DeletePublishingDestinationRequestSchema = Type.Object(
  {},
  { ref: 'DeletePublishingDestinationRequest' },
)

export type DeletePublishingDestinationRequest = Static<
  typeof DeletePublishingDestinationRequestSchema
>

export const DeleteThreatIntelSetRequestSchema = Type.Object(
  {},
  { ref: 'DeleteThreatIntelSetRequest' },
)

export type DeleteThreatIntelSetRequest = Static<typeof DeleteThreatIntelSetRequestSchema>

export const IntegerValueWithMaxSchema = Type.Integer({
  ref: 'IntegerValueWithMax',
  minimum: 1,
  maximum: 50,
})

export type IntegerValueWithMax = Static<typeof IntegerValueWithMaxSchema>

export const FilterCriteriaSchema = Type.Object(
  {
    FilterCriterion: Type.Optional(
      Type.Intersect([
        FilterCriterionListSchema,
        Type.Any({
          description:
            'Represents a condition that when matched will be added to the response of the operation.',
        }),
      ]),
    ),
  },
  {
    ref: 'FilterCriteria',
    description: 'Represents the criteria to be used in the filter for describing scan entries.',
  },
)

export type FilterCriteria = Static<typeof FilterCriteriaSchema>

export const SortCriteriaSchema = Type.Object(
  {
    AttributeName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Represents the finding attribute, such as <code>accountId</code>, that sorts the findings.',
        }),
      ]),
    ),
    OrderBy: Type.Optional(
      Type.Intersect([
        OrderBySchema,
        Type.Any({ description: 'The order by which the sorted findings are to be displayed.' }),
      ]),
    ),
  },
  {
    ref: 'SortCriteria',
    description: 'Contains information about the criteria used for sorting findings.',
  },
)

export type SortCriteria = Static<typeof SortCriteriaSchema>

export const DescribeMalwareScansRequestSchema = Type.Object(
  {
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'You can use this parameter when paginating results. Set the value of this parameter to null on your first call to the list action. For subsequent calls to the action, fill nextToken in the request with the value of NextToken from the previous response to continue listing data.',
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        IntegerValueWithMaxSchema,
        Type.Any({
          description:
            'You can use this parameter to indicate the maximum number of items that you want in the response. The default value is 50. The maximum value is 50.',
        }),
      ]),
    ),
    FilterCriteria: Type.Optional(
      Type.Intersect([
        FilterCriteriaSchema,
        Type.Any({
          description:
            'Represents the criteria to be used in the filter for describing scan entries.',
        }),
      ]),
    ),
    SortCriteria: Type.Optional(
      Type.Intersect([
        SortCriteriaSchema,
        Type.Any({
          description:
            'Represents the criteria used for sorting scan entries. The <a href="https://docs.aws.amazon.com/guardduty/latest/APIReference/API_SortCriteria.html#guardduty-Type-SortCriteria-attributeName"> <code>attributeName</code> </a> is required and it must be <code>scanStartTime</code>.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeMalwareScansRequest' },
)

export type DescribeMalwareScansRequest = Static<typeof DescribeMalwareScansRequestSchema>

export const MaxResultsSchema = Type.Integer({ ref: 'MaxResults', minimum: 1, maximum: 50 })

export type MaxResults = Static<typeof MaxResultsSchema>

export const DescribeOrganizationConfigurationRequestSchema = Type.Object(
  {},
  { ref: 'DescribeOrganizationConfigurationRequest' },
)

export type DescribeOrganizationConfigurationRequest = Static<
  typeof DescribeOrganizationConfigurationRequestSchema
>

export const DescribePublishingDestinationRequestSchema = Type.Object(
  {},
  { ref: 'DescribePublishingDestinationRequest' },
)

export type DescribePublishingDestinationRequest = Static<
  typeof DescribePublishingDestinationRequestSchema
>

export const DisableOrganizationAdminAccountRequestSchema = Type.Object(
  {
    AdminAccountId: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The Amazon Web Services Account ID for the organizations account to be disabled as a GuardDuty delegated administrator.',
      }),
    ]),
  },
  { ref: 'DisableOrganizationAdminAccountRequest' },
)

export type DisableOrganizationAdminAccountRequest = Static<
  typeof DisableOrganizationAdminAccountRequestSchema
>

export const DisassociateFromAdministratorAccountRequestSchema = Type.Object(
  {},
  { ref: 'DisassociateFromAdministratorAccountRequest' },
)

export type DisassociateFromAdministratorAccountRequest = Static<
  typeof DisassociateFromAdministratorAccountRequestSchema
>

export const DisassociateFromMasterAccountRequestSchema = Type.Object(
  {},
  {
    ref: 'DisassociateFromMasterAccountRequest',
    description:
      'This input is deprecated, use DisassociateFromAdministratorAccountRequest instead',
    deprecated: true,
  },
)

export type DisassociateFromMasterAccountRequest = Static<
  typeof DisassociateFromMasterAccountRequestSchema
>

export const DisassociateMembersRequestSchema = Type.Object(
  {
    AccountIds: Type.Intersect([
      AccountIdsSchema,
      Type.Any({
        description:
          'A list of account IDs of the GuardDuty member accounts that you want to disassociate from the administrator account.',
      }),
    ]),
  },
  { ref: 'DisassociateMembersRequest' },
)

export type DisassociateMembersRequest = Static<typeof DisassociateMembersRequestSchema>

export const EnableOrganizationAdminAccountRequestSchema = Type.Object(
  {
    AdminAccountId: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The Amazon Web Services Account ID for the organization account to be enabled as a GuardDuty delegated administrator.',
      }),
    ]),
  },
  { ref: 'EnableOrganizationAdminAccountRequest' },
)

export type EnableOrganizationAdminAccountRequest = Static<
  typeof EnableOrganizationAdminAccountRequestSchema
>

export const FeedbackSchema = Type.Union([Type.Literal('USEFUL'), Type.Literal('NOT_USEFUL')], {
  ref: 'Feedback',
})

export type Feedback = Static<typeof FeedbackSchema>

export const FindingStatisticTypesSchema = Type.Array(FindingStatisticTypeSchema, {
  ref: 'FindingStatisticTypes',
  minItems: 0,
  maxItems: 10,
})

export type FindingStatisticTypes = Static<typeof FindingStatisticTypesSchema>

export const GetAdministratorAccountRequestSchema = Type.Object(
  {},
  { ref: 'GetAdministratorAccountRequest' },
)

export type GetAdministratorAccountRequest = Static<typeof GetAdministratorAccountRequestSchema>

export const GetCoverageStatisticsRequestSchema = Type.Object(
  {
    FilterCriteria: Type.Optional(
      Type.Intersect([
        CoverageFilterCriteriaSchema,
        Type.Any({ description: 'Represents the criteria used to filter the coverage statistics' }),
      ]),
    ),
    StatisticsType: Type.Intersect([
      CoverageStatisticsTypeListSchema,
      Type.Any({
        description: 'Represents the statistics type used to aggregate the coverage details.',
      }),
    ]),
  },
  { ref: 'GetCoverageStatisticsRequest' },
)

export type GetCoverageStatisticsRequest = Static<typeof GetCoverageStatisticsRequestSchema>

export const GetDetectorRequestSchema = Type.Object({}, { ref: 'GetDetectorRequest' })

export type GetDetectorRequest = Static<typeof GetDetectorRequestSchema>

export const GetFilterRequestSchema = Type.Object({}, { ref: 'GetFilterRequest' })

export type GetFilterRequest = Static<typeof GetFilterRequestSchema>

export const GetFindingsRequestSchema = Type.Object(
  {
    FindingIds: Type.Intersect([
      FindingIdsSchema,
      Type.Any({ description: 'The IDs of the findings that you want to retrieve.' }),
    ]),
    SortCriteria: Type.Optional(
      Type.Intersect([
        SortCriteriaSchema,
        Type.Any({ description: 'Represents the criteria used for sorting findings.' }),
      ]),
    ),
  },
  { ref: 'GetFindingsRequest' },
)

export type GetFindingsRequest = Static<typeof GetFindingsRequestSchema>

export const GetFindingsStatisticsRequestSchema = Type.Object(
  {
    FindingStatisticTypes: Type.Intersect([
      FindingStatisticTypesSchema,
      Type.Any({ description: 'The types of finding statistics to retrieve.' }),
    ]),
    FindingCriteria: Type.Optional(
      Type.Intersect([
        FindingCriteriaSchema,
        Type.Any({ description: 'Represents the criteria that is used for querying findings.' }),
      ]),
    ),
  },
  { ref: 'GetFindingsStatisticsRequest' },
)

export type GetFindingsStatisticsRequest = Static<typeof GetFindingsStatisticsRequestSchema>

export const GetIPSetRequestSchema = Type.Object({}, { ref: 'GetIPSetRequest' })

export type GetIPSetRequest = Static<typeof GetIPSetRequestSchema>

export const GetInvitationsCountRequestSchema = Type.Object(
  {},
  { ref: 'GetInvitationsCountRequest' },
)

export type GetInvitationsCountRequest = Static<typeof GetInvitationsCountRequestSchema>

export const GetMalwareScanSettingsRequestSchema = Type.Object(
  {},
  { ref: 'GetMalwareScanSettingsRequest' },
)

export type GetMalwareScanSettingsRequest = Static<typeof GetMalwareScanSettingsRequestSchema>

export const GetMasterAccountRequestSchema = Type.Object(
  {},
  {
    ref: 'GetMasterAccountRequest',
    description: 'This input is deprecated, use GetAdministratorAccountRequest instead',
    deprecated: true,
  },
)

export type GetMasterAccountRequest = Static<typeof GetMasterAccountRequestSchema>

export const GetMemberDetectorsRequestSchema = Type.Object(
  {
    AccountIds: Type.Intersect([
      AccountIdsSchema,
      Type.Any({ description: 'The account ID of the member account.' }),
    ]),
  },
  { ref: 'GetMemberDetectorsRequest' },
)

export type GetMemberDetectorsRequest = Static<typeof GetMemberDetectorsRequestSchema>

export const GetMembersRequestSchema = Type.Object(
  {
    AccountIds: Type.Intersect([
      AccountIdsSchema,
      Type.Any({
        description:
          'A list of account IDs of the GuardDuty member accounts that you want to describe.',
      }),
    ]),
  },
  { ref: 'GetMembersRequest' },
)

export type GetMembersRequest = Static<typeof GetMembersRequestSchema>

export const GetRemainingFreeTrialDaysRequestSchema = Type.Object(
  {
    AccountIds: Type.Optional(
      Type.Intersect([
        AccountIdsSchema,
        Type.Any({ description: 'A list of account identifiers of the GuardDuty member account.' }),
      ]),
    ),
  },
  { ref: 'GetRemainingFreeTrialDaysRequest' },
)

export type GetRemainingFreeTrialDaysRequest = Static<typeof GetRemainingFreeTrialDaysRequestSchema>

export const GetThreatIntelSetRequestSchema = Type.Object({}, { ref: 'GetThreatIntelSetRequest' })

export type GetThreatIntelSetRequest = Static<typeof GetThreatIntelSetRequestSchema>

export const UsageStatisticTypeSchema = Type.Union(
  [
    Type.Literal('SUM_BY_ACCOUNT'),
    Type.Literal('SUM_BY_DATA_SOURCE'),
    Type.Literal('SUM_BY_RESOURCE'),
    Type.Literal('TOP_RESOURCES'),
    Type.Literal('SUM_BY_FEATURES'),
  ],
  { ref: 'UsageStatisticType' },
)

export type UsageStatisticType = Static<typeof UsageStatisticTypeSchema>

export const UsageCriteriaSchema = Type.Object(
  {
    AccountIds: Type.Optional(
      Type.Intersect([
        AccountIdsSchema,
        Type.Any({ description: 'The account IDs to aggregate usage statistics from.' }),
      ]),
    ),
    DataSources: Type.Optional(
      Type.Intersect([
        DataSourceListSchema,
        Type.Any({
          description:
            'The data sources to aggregate usage statistics from.This parameter is deprecated, use Features instead',
          deprecated: true,
        }),
      ]),
    ),
    Resources: Type.Optional(
      Type.Intersect([
        ResourceListSchema,
        Type.Any({
          description:
            'The resources to aggregate usage statistics from. Only accepts exact resource names.',
        }),
      ]),
    ),
    Features: Type.Optional(
      Type.Intersect([
        UsageFeatureListSchema,
        Type.Any({ description: 'The features to aggregate usage statistics from.' }),
      ]),
    ),
  },
  {
    ref: 'UsageCriteria',
    description: 'Contains information about the criteria used to query usage statistics.',
  },
)

export type UsageCriteria = Static<typeof UsageCriteriaSchema>

export const GetUsageStatisticsRequestSchema = Type.Object(
  {
    UsageStatisticType: Type.Intersect([
      UsageStatisticTypeSchema,
      Type.Any({ description: 'The type of usage statistics to retrieve.' }),
    ]),
    UsageCriteria: Type.Intersect([
      UsageCriteriaSchema,
      Type.Any({ description: 'Represents the criteria used for querying usage.' }),
    ]),
    Unit: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The currency unit you would like to view your usage statistics in. Current valid values are USD.',
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({ description: 'The maximum number of results to return in the response.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'A token to use for paginating results that are returned in the response. Set the value of this parameter to null for the first request to a list action. For subsequent calls, use the NextToken value returned from the previous request to continue listing results after the first page.',
        }),
      ]),
    ),
  },
  { ref: 'GetUsageStatisticsRequest' },
)

export type GetUsageStatisticsRequest = Static<typeof GetUsageStatisticsRequestSchema>

export const GuardDutyArnSchema = Type.String({
  ref: 'GuardDutyArn',
  pattern:
    '^arn:[A-Za-z_.-]{1,20}:guardduty:[A-Za-z0-9_/.-]{0,63}:\\d+:detector/[A-Za-z0-9_/.-]{32,264}$',
})

export type GuardDutyArn = Static<typeof GuardDutyArnSchema>

export const InviteMembersRequestSchema = Type.Object(
  {
    AccountIds: Type.Intersect([
      AccountIdsSchema,
      Type.Any({
        description:
          'A list of account IDs of the accounts that you want to invite to GuardDuty as members.',
      }),
    ]),
    DisableEmailNotification: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'A Boolean value that specifies whether you want to disable email notification to the accounts that you are inviting to GuardDuty as members.',
        }),
      ]),
    ),
    Message: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "The invitation message that you want to send to the accounts that you're inviting to GuardDuty as members.",
        }),
      ]),
    ),
  },
  { ref: 'InviteMembersRequest' },
)

export type InviteMembersRequest = Static<typeof InviteMembersRequestSchema>

export const ListCoverageRequestSchema = Type.Object(
  {
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'A token to use for paginating results that are returned in the response. Set the value of this parameter to null for the first request to a list action. For subsequent calls, use the NextToken value returned from the previous request to continue listing results after the first page.',
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({ description: 'The maximum number of results to return in the response.' }),
      ]),
    ),
    FilterCriteria: Type.Optional(
      Type.Intersect([
        CoverageFilterCriteriaSchema,
        Type.Any({ description: 'Represents the criteria used to filter the coverage details.' }),
      ]),
    ),
    SortCriteria: Type.Optional(
      Type.Intersect([
        CoverageSortCriteriaSchema,
        Type.Any({ description: 'Represents the criteria used to sort the coverage details.' }),
      ]),
    ),
  },
  { ref: 'ListCoverageRequest' },
)

export type ListCoverageRequest = Static<typeof ListCoverageRequestSchema>

export const ListDetectorsRequestSchema = Type.Object({}, { ref: 'ListDetectorsRequest' })

export type ListDetectorsRequest = Static<typeof ListDetectorsRequestSchema>

export const ListFiltersRequestSchema = Type.Object({}, { ref: 'ListFiltersRequest' })

export type ListFiltersRequest = Static<typeof ListFiltersRequestSchema>

export const ListFindingsRequestSchema = Type.Object(
  {
    FindingCriteria: Type.Optional(
      Type.Intersect([
        FindingCriteriaSchema,
        Type.Any({
          description:
            "<p>Represents the criteria used for querying findings. Valid values include:</p> <ul> <li> <p>JSON field name</p> </li> <li> <p>accountId</p> </li> <li> <p>region</p> </li> <li> <p>confidence</p> </li> <li> <p>id</p> </li> <li> <p>resource.accessKeyDetails.accessKeyId</p> </li> <li> <p>resource.accessKeyDetails.principalId</p> </li> <li> <p>resource.accessKeyDetails.userName</p> </li> <li> <p>resource.accessKeyDetails.userType</p> </li> <li> <p>resource.instanceDetails.iamInstanceProfile.id</p> </li> <li> <p>resource.instanceDetails.imageId</p> </li> <li> <p>resource.instanceDetails.instanceId</p> </li> <li> <p>resource.instanceDetails.networkInterfaces.ipv6Addresses</p> </li> <li> <p>resource.instanceDetails.networkInterfaces.privateIpAddresses.privateIpAddress</p> </li> <li> <p>resource.instanceDetails.networkInterfaces.publicDnsName</p> </li> <li> <p>resource.instanceDetails.networkInterfaces.publicIp</p> </li> <li> <p>resource.instanceDetails.networkInterfaces.securityGroups.groupId</p> </li> <li> <p>resource.instanceDetails.networkInterfaces.securityGroups.groupName</p> </li> <li> <p>resource.instanceDetails.networkInterfaces.subnetId</p> </li> <li> <p>resource.instanceDetails.networkInterfaces.vpcId</p> </li> <li> <p>resource.instanceDetails.tags.key</p> </li> <li> <p>resource.instanceDetails.tags.value</p> </li> <li> <p>resource.resourceType</p> </li> <li> <p>service.action.actionType</p> </li> <li> <p>service.action.awsApiCallAction.api</p> </li> <li> <p>service.action.awsApiCallAction.callerType</p> </li> <li> <p>service.action.awsApiCallAction.remoteIpDetails.city.cityName</p> </li> <li> <p>service.action.awsApiCallAction.remoteIpDetails.country.countryName</p> </li> <li> <p>service.action.awsApiCallAction.remoteIpDetails.ipAddressV4</p> </li> <li> <p>service.action.awsApiCallAction.remoteIpDetails.organization.asn</p> </li> <li> <p>service.action.awsApiCallAction.remoteIpDetails.organization.asnOrg</p> </li> <li> <p>service.action.awsApiCallAction.serviceName</p> </li> <li> <p>service.action.dnsRequestAction.domain</p> </li> <li> <p>service.action.networkConnectionAction.blocked</p> </li> <li> <p>service.action.networkConnectionAction.connectionDirection</p> </li> <li> <p>service.action.networkConnectionAction.localPortDetails.port</p> </li> <li> <p>service.action.networkConnectionAction.protocol</p> </li> <li> <p>service.action.networkConnectionAction.remoteIpDetails.country.countryName</p> </li> <li> <p>service.action.networkConnectionAction.remoteIpDetails.ipAddressV4</p> </li> <li> <p>service.action.networkConnectionAction.remoteIpDetails.organization.asn</p> </li> <li> <p>service.action.networkConnectionAction.remoteIpDetails.organization.asnOrg</p> </li> <li> <p>service.action.networkConnectionAction.remotePortDetails.port</p> </li> <li> <p>service.additionalInfo.threatListName</p> </li> <li> <p>service.archived</p> <p>When this attribute is set to 'true', only archived findings are listed. When it's set to 'false', only unarchived findings are listed. When this attribute is not set, all existing findings are listed.</p> </li> <li> <p>service.resourceRole</p> </li> <li> <p>severity</p> </li> <li> <p>type</p> </li> <li> <p>updatedAt</p> <p>Type: Timestamp in Unix Epoch millisecond format: 1486685375000</p> </li> </ul>",
        }),
      ]),
    ),
    SortCriteria: Type.Optional(
      Type.Intersect([
        SortCriteriaSchema,
        Type.Any({ description: 'Represents the criteria used for sorting findings.' }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({
          description:
            'You can use this parameter to indicate the maximum number of items you want in the response. The default value is 50. The maximum value is 50.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'You can use this parameter when paginating results. Set the value of this parameter to null on your first call to the list action. For subsequent calls to the action, fill nextToken in the request with the value of NextToken from the previous response to continue listing data.',
        }),
      ]),
    ),
  },
  { ref: 'ListFindingsRequest' },
)

export type ListFindingsRequest = Static<typeof ListFindingsRequestSchema>

export const ListIPSetsRequestSchema = Type.Object({}, { ref: 'ListIPSetsRequest' })

export type ListIPSetsRequest = Static<typeof ListIPSetsRequestSchema>

export const ListInvitationsRequestSchema = Type.Object({}, { ref: 'ListInvitationsRequest' })

export type ListInvitationsRequest = Static<typeof ListInvitationsRequestSchema>

export const ListMembersRequestSchema = Type.Object({}, { ref: 'ListMembersRequest' })

export type ListMembersRequest = Static<typeof ListMembersRequestSchema>

export const ListOrganizationAdminAccountsRequestSchema = Type.Object(
  {},
  { ref: 'ListOrganizationAdminAccountsRequest' },
)

export type ListOrganizationAdminAccountsRequest = Static<
  typeof ListOrganizationAdminAccountsRequestSchema
>

export const ListPublishingDestinationsRequestSchema = Type.Object(
  {},
  { ref: 'ListPublishingDestinationsRequest' },
)

export type ListPublishingDestinationsRequest = Static<
  typeof ListPublishingDestinationsRequestSchema
>

export const ListTagsForResourceRequestSchema = Type.Object(
  {},
  { ref: 'ListTagsForResourceRequest' },
)

export type ListTagsForResourceRequest = Static<typeof ListTagsForResourceRequestSchema>

export const ListThreatIntelSetsRequestSchema = Type.Object(
  {},
  { ref: 'ListThreatIntelSetsRequest' },
)

export type ListThreatIntelSetsRequest = Static<typeof ListThreatIntelSetsRequestSchema>

export const MemberFeaturesConfigurationsSchema = Type.Array(MemberFeaturesConfigurationSchema, {
  ref: 'MemberFeaturesConfigurations',
})

export type MemberFeaturesConfigurations = Static<typeof MemberFeaturesConfigurationsSchema>

export const OrganizationDataSourceConfigurationsSchema = Type.Object(
  {
    S3Logs: Type.Optional(
      Type.Intersect([
        OrganizationS3LogsConfigurationSchema,
        Type.Any({
          description:
            'Describes whether S3 data event logs are enabled for new members of the organization.',
        }),
      ]),
    ),
    Kubernetes: Type.Optional(
      Type.Intersect([
        OrganizationKubernetesConfigurationSchema,
        Type.Any({
          description:
            'Describes the configuration of Kubernetes data sources for new members of the organization.',
        }),
      ]),
    ),
    MalwareProtection: Type.Optional(
      Type.Intersect([
        OrganizationMalwareProtectionConfigurationSchema,
        Type.Any({
          description:
            'Describes the configuration of Malware Protection for new members of the organization.',
        }),
      ]),
    ),
  },
  {
    ref: 'OrganizationDataSourceConfigurations',
    description:
      'An object that contains information on which data sources will be configured to be automatically enabled for new members within the organization.',
  },
)

export type OrganizationDataSourceConfigurations = Static<
  typeof OrganizationDataSourceConfigurationsSchema
>

export const OrganizationFeaturesConfigurationsSchema = Type.Array(
  OrganizationFeatureConfigurationSchema,
  { ref: 'OrganizationFeaturesConfigurations' },
)

export type OrganizationFeaturesConfigurations = Static<
  typeof OrganizationFeaturesConfigurationsSchema
>

export const ScanCriterionKeySchema = Type.Literal('EC2_INSTANCE_TAG', {
  ref: 'ScanCriterionKey',
  description:
    'An enum value representing possible resource properties to match with given scan condition.',
})

export type ScanCriterionKey = Static<typeof ScanCriterionKeySchema>

export const StartMonitoringMembersRequestSchema = Type.Object(
  {
    AccountIds: Type.Intersect([
      AccountIdsSchema,
      Type.Any({
        description: 'A list of account IDs of the GuardDuty member accounts to start monitoring.',
      }),
    ]),
  },
  { ref: 'StartMonitoringMembersRequest' },
)

export type StartMonitoringMembersRequest = Static<typeof StartMonitoringMembersRequestSchema>

export const StopMonitoringMembersRequestSchema = Type.Object(
  {
    AccountIds: Type.Intersect([
      AccountIdsSchema,
      Type.Any({
        description: 'A list of account IDs for the member accounts to stop monitoring.',
      }),
    ]),
  },
  { ref: 'StopMonitoringMembersRequest' },
)

export type StopMonitoringMembersRequest = Static<typeof StopMonitoringMembersRequestSchema>

export const TagKeyListSchema = Type.Array(TagKeySchema, {
  ref: 'TagKeyList',
  minItems: 1,
  maxItems: 200,
})

export type TagKeyList = Static<typeof TagKeyListSchema>

export const TagResourceRequestSchema = Type.Object(
  {
    Tags: Type.Intersect([
      TagMapSchema,
      Type.Any({ description: 'The tags to be added to a resource.' }),
    ]),
  },
  { ref: 'TagResourceRequest' },
)

export type TagResourceRequest = Static<typeof TagResourceRequestSchema>

export const UnarchiveFindingsRequestSchema = Type.Object(
  {
    FindingIds: Type.Intersect([
      FindingIdsSchema,
      Type.Any({ description: 'The IDs of the findings to unarchive.' }),
    ]),
  },
  { ref: 'UnarchiveFindingsRequest' },
)

export type UnarchiveFindingsRequest = Static<typeof UnarchiveFindingsRequestSchema>

export const UntagResourceRequestSchema = Type.Object({}, { ref: 'UntagResourceRequest' })

export type UntagResourceRequest = Static<typeof UntagResourceRequestSchema>

export const UpdateDetectorRequestSchema = Type.Object(
  {
    Enable: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({ description: 'Specifies whether the detector is enabled or not enabled.' }),
      ]),
    ),
    FindingPublishingFrequency: Type.Optional(
      Type.Intersect([
        FindingPublishingFrequencySchema,
        Type.Any({
          description:
            'An enum value that specifies how frequently findings are exported, such as to CloudWatch Events.',
        }),
      ]),
    ),
    DataSources: Type.Optional(
      Type.Intersect([
        DataSourceConfigurationsSchema,
        Type.Any({
          description:
            '<p>Describes which data sources will be updated.</p> <p>There might be regional differences because some data sources might not be available in all the Amazon Web Services Regions where GuardDuty is presently supported. For more information, see <a href="https://docs.aws.amazon.com/guardduty/latest/ug/guardduty_regions.html">Regions and endpoints</a>.</p>This parameter is deprecated, use Features instead',
          deprecated: true,
        }),
      ]),
    ),
    Features: Type.Optional(
      Type.Intersect([
        DetectorFeatureConfigurationsSchema,
        Type.Any({ description: 'Provides the features that will be updated for the detector.' }),
      ]),
    ),
  },
  { ref: 'UpdateDetectorRequest' },
)

export type UpdateDetectorRequest = Static<typeof UpdateDetectorRequestSchema>

export const UpdateFilterRequestSchema = Type.Object(
  {
    Description: Type.Optional(
      Type.Intersect([
        FilterDescriptionSchema,
        Type.Any({
          description:
            'The description of the filter. Valid characters include alphanumeric characters, and special characters such as hyphen, period, colon, underscore, parentheses (<code>{ }</code>, <code>[ ]</code>, and <code>( )</code>), forward slash, horizontal tab, vertical tab, newline, form feed, return, and whitespace.',
        }),
      ]),
    ),
    Action: Type.Optional(
      Type.Intersect([
        FilterActionSchema,
        Type.Any({
          description:
            'Specifies the action that is to be applied to the findings that match the filter.',
        }),
      ]),
    ),
    Rank: Type.Optional(
      Type.Intersect([
        FilterRankSchema,
        Type.Any({
          description:
            'Specifies the position of the filter in the list of current filters. Also specifies the order in which this filter is applied to the findings.',
        }),
      ]),
    ),
    FindingCriteria: Type.Optional(
      Type.Intersect([
        FindingCriteriaSchema,
        Type.Any({
          description: 'Represents the criteria to be used in the filter for querying findings.',
        }),
      ]),
    ),
  },
  { ref: 'UpdateFilterRequest' },
)

export type UpdateFilterRequest = Static<typeof UpdateFilterRequestSchema>

export const UpdateFindingsFeedbackRequestSchema = Type.Object(
  {
    FindingIds: Type.Intersect([
      FindingIdsSchema,
      Type.Any({
        description: 'The IDs of the findings that you want to mark as useful or not useful.',
      }),
    ]),
    Feedback: Type.Intersect([
      FeedbackSchema,
      Type.Any({ description: 'The feedback for the finding.' }),
    ]),
    Comments: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'Additional feedback about the GuardDuty findings.' }),
      ]),
    ),
  },
  { ref: 'UpdateFindingsFeedbackRequest' },
)

export type UpdateFindingsFeedbackRequest = Static<typeof UpdateFindingsFeedbackRequestSchema>

export const UpdateIPSetRequestSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([
        NameSchema,
        Type.Any({
          description: 'The unique ID that specifies the IPSet that you want to update.',
        }),
      ]),
    ),
    Location: Type.Optional(
      Type.Intersect([
        LocationSchema,
        Type.Any({ description: 'The updated URI of the file that contains the IPSet. ' }),
      ]),
    ),
    Activate: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'The updated Boolean value that specifies whether the IPSet is active or not.',
        }),
      ]),
    ),
  },
  { ref: 'UpdateIPSetRequest' },
)

export type UpdateIPSetRequest = Static<typeof UpdateIPSetRequestSchema>

export const UpdateMalwareScanSettingsRequestSchema = Type.Object(
  {
    ScanResourceCriteria: Type.Optional(
      Type.Intersect([
        ScanResourceCriteriaSchema,
        Type.Any({
          description:
            'Represents the criteria to be used in the filter for selecting resources to scan.',
        }),
      ]),
    ),
    EbsSnapshotPreservation: Type.Optional(
      Type.Intersect([
        EbsSnapshotPreservationSchema,
        Type.Any({
          description: 'An enum value representing possible snapshot preservation settings.',
        }),
      ]),
    ),
  },
  { ref: 'UpdateMalwareScanSettingsRequest' },
)

export type UpdateMalwareScanSettingsRequest = Static<typeof UpdateMalwareScanSettingsRequestSchema>

export const UpdateMemberDetectorsRequestSchema = Type.Object(
  {
    AccountIds: Type.Intersect([
      AccountIdsSchema,
      Type.Any({ description: 'A list of member account IDs to be updated.' }),
    ]),
    DataSources: Type.Optional(
      Type.Intersect([
        DataSourceConfigurationsSchema,
        Type.Any({
          description:
            'Describes which data sources will be updated.This parameter is deprecated, use Features instead',
          deprecated: true,
        }),
      ]),
    ),
    Features: Type.Optional(
      Type.Intersect([
        MemberFeaturesConfigurationsSchema,
        Type.Any({
          description: 'A list of features that will be updated for the specified member accounts.',
        }),
      ]),
    ),
  },
  { ref: 'UpdateMemberDetectorsRequest' },
)

export type UpdateMemberDetectorsRequest = Static<typeof UpdateMemberDetectorsRequestSchema>

export const UpdateOrganizationConfigurationRequestSchema = Type.Object(
  {
    AutoEnable: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            '<p>Indicates whether to automatically enable member accounts in the organization.</p> <p>Even though this is still supported, we recommend using <code>AutoEnableOrganizationMembers</code> to achieve the similar results.</p>This field is deprecated, use AutoEnableOrganizationMembers instead',
          deprecated: true,
        }),
      ]),
    ),
    DataSources: Type.Optional(
      Type.Intersect([
        OrganizationDataSourceConfigurationsSchema,
        Type.Any({
          description:
            'Describes which data sources will be updated.This parameter is deprecated, use Features instead',
          deprecated: true,
        }),
      ]),
    ),
    Features: Type.Optional(
      Type.Intersect([
        OrganizationFeaturesConfigurationsSchema,
        Type.Any({
          description: 'A list of features that will be configured for the organization.',
        }),
      ]),
    ),
    AutoEnableOrganizationMembers: Type.Optional(
      Type.Intersect([
        AutoEnableMembersSchema,
        Type.Any({
          description:
            '<p>Indicates the auto-enablement configuration of GuardDuty for the member accounts in the organization. </p> <ul> <li> <p> <code>NEW</code>: Indicates that when a new account joins the organization, they will have GuardDuty enabled automatically. </p> </li> <li> <p> <code>ALL</code>: Indicates that all accounts in the Amazon Web Services Organization have GuardDuty enabled automatically. This includes <code>NEW</code> accounts that join the organization and accounts that may have been suspended or removed from the organization in GuardDuty.</p> </li> <li> <p> <code>NONE</code>: Indicates that GuardDuty will not be automatically enabled for any accounts in the organization. GuardDuty must be managed for each account individually by the administrator.</p> </li> </ul>',
        }),
      ]),
    ),
  },
  { ref: 'UpdateOrganizationConfigurationRequest' },
)

export type UpdateOrganizationConfigurationRequest = Static<
  typeof UpdateOrganizationConfigurationRequestSchema
>

export const UpdatePublishingDestinationRequestSchema = Type.Object(
  {
    DestinationProperties: Type.Optional(
      Type.Intersect([
        DestinationPropertiesSchema,
        Type.Any({
          description:
            'A <code>DestinationProperties</code> object that includes the <code>DestinationArn</code> and <code>KmsKeyArn</code> of the publishing destination.',
        }),
      ]),
    ),
  },
  { ref: 'UpdatePublishingDestinationRequest' },
)

export type UpdatePublishingDestinationRequest = Static<
  typeof UpdatePublishingDestinationRequestSchema
>

export const UpdateThreatIntelSetRequestSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([
        NameSchema,
        Type.Any({
          description: 'The unique ID that specifies the ThreatIntelSet that you want to update.',
        }),
      ]),
    ),
    Location: Type.Optional(
      Type.Intersect([
        LocationSchema,
        Type.Any({ description: 'The updated URI of the file that contains the ThreateIntelSet.' }),
      ]),
    ),
    Activate: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'The updated Boolean value that specifies whether the ThreateIntelSet is active or not.',
        }),
      ]),
    ),
  },
  { ref: 'UpdateThreatIntelSetRequest' },
)

export type UpdateThreatIntelSetRequest = Static<typeof UpdateThreatIntelSetRequestSchema>

export const XAmzContentSha256ParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzDateParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzAlgorithmParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzCredentialParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzSecurityTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzSignatureParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzSignedHeadersParamsSchema = resolver(toStandardSchemaV1(Type.String()))

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
