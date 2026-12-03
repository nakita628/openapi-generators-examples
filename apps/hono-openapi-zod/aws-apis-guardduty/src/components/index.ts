import { resolver } from 'hono-openapi'
import * as z from 'zod'

export const AcceptAdministratorInvitationResponseSchema = z
  .object({})
  .meta({ ref: 'AcceptAdministratorInvitationResponse' })

export type AcceptAdministratorInvitationResponse = z.infer<
  typeof AcceptAdministratorInvitationResponseSchema
>

export const BadRequestExceptionSchema = z.any().meta({ ref: 'BadRequestException' })

export type BadRequestException = z.infer<typeof BadRequestExceptionSchema>

export const InternalServerErrorExceptionSchema = z
  .any()
  .meta({ ref: 'InternalServerErrorException' })

export type InternalServerErrorException = z.infer<typeof InternalServerErrorExceptionSchema>

export const AcceptInvitationResponseSchema = z
  .object({})
  .meta({
    description: 'This output is deprecated, use AcceptAdministratorInvitationResponse instead',
    deprecated: true,
  })
  .meta({ ref: 'AcceptInvitationResponse' })

export type AcceptInvitationResponse = z.infer<typeof AcceptInvitationResponseSchema>

export const ArchiveFindingsResponseSchema = z.object({}).meta({ ref: 'ArchiveFindingsResponse' })

export type ArchiveFindingsResponse = z.infer<typeof ArchiveFindingsResponseSchema>

export const FindingIdSchema = z.string().min(1).max(300).meta({ ref: 'FindingId' })

export type FindingId = z.infer<typeof FindingIdSchema>

export const DetectorIdSchema = z.string().min(1).max(300).meta({ ref: 'DetectorId' })

export type DetectorId = z.infer<typeof DetectorIdSchema>

export const DataSourceStatusSchema = z
  .enum(['ENABLED', 'DISABLED'])
  .meta({ ref: 'DataSourceStatus' })

export type DataSourceStatus = z.infer<typeof DataSourceStatusSchema>

export const StringSchema = z.string().meta({ ref: 'String' })

export type String = z.infer<typeof StringSchema>

export const EbsVolumesResultSchema = z
  .object({
    Status: z
      .intersection(
        DataSourceStatusSchema,
        z
          .any()
          .meta({
            description: 'Describes whether scanning EBS volumes is enabled as a data source.',
          }),
      )
      .exactOptional(),
    Reason: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'Specifies the reason why scanning EBS volumes (Malware Protection) was not enabled as a data source.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes the configuration of scanning EBS volumes as a data source.' })
  .meta({ ref: 'EbsVolumesResult' })

export type EbsVolumesResult = z.infer<typeof EbsVolumesResultSchema>

export const ScanEc2InstanceWithFindingsResultSchema = z
  .object({
    EbsVolumes: z
      .intersection(
        EbsVolumesResultSchema,
        z
          .any()
          .meta({
            description: 'Describes the configuration of scanning EBS volumes as a data source.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'An object that contains information on the status of whether Malware Protection for EC2 instances with findings will be enabled as a data source.',
  })
  .meta({ ref: 'ScanEc2InstanceWithFindingsResult' })

export type ScanEc2InstanceWithFindingsResult = z.infer<
  typeof ScanEc2InstanceWithFindingsResultSchema
>

export const MalwareProtectionConfigurationResultSchema = z
  .object({
    ScanEc2InstanceWithFindings: z
      .intersection(
        ScanEc2InstanceWithFindingsResultSchema,
        z
          .any()
          .meta({
            description:
              'Describes the configuration of Malware Protection for EC2 instances with findings.',
          }),
      )
      .exactOptional(),
    ServiceRole: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The GuardDuty Malware Protection service role.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'An object that contains information on the status of all Malware Protection data sources.',
  })
  .meta({ ref: 'MalwareProtectionConfigurationResult' })

export type MalwareProtectionConfigurationResult = z.infer<
  typeof MalwareProtectionConfigurationResultSchema
>

export const UnprocessedDataSourcesResultSchema = z
  .object({
    MalwareProtection: z
      .intersection(MalwareProtectionConfigurationResultSchema, z.any())
      .exactOptional(),
  })
  .meta({ description: "Specifies the names of the data sources that couldn't be enabled." })
  .meta({ ref: 'UnprocessedDataSourcesResult' })

export type UnprocessedDataSourcesResult = z.infer<typeof UnprocessedDataSourcesResultSchema>

export const CreateDetectorResponseSchema = z
  .object({
    DetectorId: z
      .intersection(
        DetectorIdSchema,
        z.any().meta({ description: 'The unique ID of the created detector.' }),
      )
      .exactOptional(),
    UnprocessedDataSources: z
      .intersection(
        UnprocessedDataSourcesResultSchema,
        z
          .any()
          .meta({
            description:
              "Specifies the data sources that couldn't be enabled when GuardDuty was enabled for the first time.",
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'CreateDetectorResponse' })

export type CreateDetectorResponse = z.infer<typeof CreateDetectorResponseSchema>

export const BooleanSchema = z.boolean().meta({ ref: 'Boolean' })

export type Boolean = z.infer<typeof BooleanSchema>

export const S3LogsConfigurationSchema = z
  .object({
    Enable: z.intersection(
      BooleanSchema,
      z.any().meta({ description: ' The status of S3 data event logs as a data source.' }),
    ),
  })
  .meta({ description: 'Describes whether S3 data event logs will be enabled as a data source.' })
  .meta({ ref: 'S3LogsConfiguration' })

export type S3LogsConfiguration = z.infer<typeof S3LogsConfigurationSchema>

export const KubernetesAuditLogsConfigurationSchema = z
  .object({
    Enable: z.intersection(
      BooleanSchema,
      z.any().meta({ description: 'The status of Kubernetes audit logs as a data source.' }),
    ),
  })
  .meta({ description: 'Describes whether Kubernetes audit logs are enabled as a data source.' })
  .meta({ ref: 'KubernetesAuditLogsConfiguration' })

export type KubernetesAuditLogsConfiguration = z.infer<
  typeof KubernetesAuditLogsConfigurationSchema
>

export const KubernetesConfigurationSchema = z
  .object({
    AuditLogs: z.intersection(
      KubernetesAuditLogsConfigurationSchema,
      z.any().meta({ description: 'The status of Kubernetes audit logs as a data source.' }),
    ),
  })
  .meta({ description: 'Describes whether any Kubernetes data sources are enabled.' })
  .meta({ ref: 'KubernetesConfiguration' })

export type KubernetesConfiguration = z.infer<typeof KubernetesConfigurationSchema>

export const ScanEc2InstanceWithFindingsSchema = z
  .object({
    EbsVolumes: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description: 'Describes the configuration for scanning EBS volumes as data source.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Describes whether Malware Protection for EC2 instances with findings will be enabled as a data source.',
  })
  .meta({ ref: 'ScanEc2InstanceWithFindings' })

export type ScanEc2InstanceWithFindings = z.infer<typeof ScanEc2InstanceWithFindingsSchema>

export const MalwareProtectionConfigurationSchema = z
  .object({
    ScanEc2InstanceWithFindings: z
      .intersection(
        ScanEc2InstanceWithFindingsSchema,
        z
          .any()
          .meta({
            description:
              'Describes the configuration of Malware Protection for EC2 instances with findings.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes whether Malware Protection will be enabled as a data source.' })
  .meta({ ref: 'MalwareProtectionConfiguration' })

export type MalwareProtectionConfiguration = z.infer<typeof MalwareProtectionConfigurationSchema>

export const TagValueSchema = z.string().max(256).meta({ ref: 'TagValue' })

export type TagValue = z.infer<typeof TagValueSchema>

export const DetectorFeatureSchema = z
  .enum([
    'S3_DATA_EVENTS',
    'EKS_AUDIT_LOGS',
    'EBS_MALWARE_PROTECTION',
    'RDS_LOGIN_EVENTS',
    'EKS_RUNTIME_MONITORING',
    'LAMBDA_NETWORK_LOGS',
  ])
  .meta({ ref: 'DetectorFeature' })

export type DetectorFeature = z.infer<typeof DetectorFeatureSchema>

export const FeatureStatusSchema = z.enum(['ENABLED', 'DISABLED']).meta({ ref: 'FeatureStatus' })

export type FeatureStatus = z.infer<typeof FeatureStatusSchema>

export const FeatureAdditionalConfigurationSchema = z
  .literal('EKS_ADDON_MANAGEMENT')
  .meta({ ref: 'FeatureAdditionalConfiguration' })

export type FeatureAdditionalConfiguration = z.infer<typeof FeatureAdditionalConfigurationSchema>

export const DetectorAdditionalConfigurationSchema = z
  .object({
    Name: z
      .intersection(
        FeatureAdditionalConfigurationSchema,
        z.any().meta({ description: 'Name of the additional configuration.' }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        FeatureStatusSchema,
        z.any().meta({ description: 'Status of the additional configuration.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Information about the additional configuration for a feature in your GuardDuty account.',
  })
  .meta({ ref: 'DetectorAdditionalConfiguration' })

export type DetectorAdditionalConfiguration = z.infer<typeof DetectorAdditionalConfigurationSchema>

export const DetectorAdditionalConfigurationsSchema = z
  .array(DetectorAdditionalConfigurationSchema)
  .meta({ ref: 'DetectorAdditionalConfigurations' })

export type DetectorAdditionalConfigurations = z.infer<
  typeof DetectorAdditionalConfigurationsSchema
>

export const DetectorFeatureConfigurationSchema = z
  .object({
    Name: z
      .intersection(
        DetectorFeatureSchema,
        z.any().meta({ description: 'The name of the feature.' }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        FeatureStatusSchema,
        z.any().meta({ description: 'The status of the feature.' }),
      )
      .exactOptional(),
    AdditionalConfiguration: z
      .intersection(
        DetectorAdditionalConfigurationsSchema,
        z.any().meta({ description: 'Additional configuration for a resource.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains information about a GuardDuty feature.' })
  .meta({ ref: 'DetectorFeatureConfiguration' })

export type DetectorFeatureConfiguration = z.infer<typeof DetectorFeatureConfigurationSchema>

export const FilterNameSchema = z.string().min(3).max(64).meta({ ref: 'FilterName' })

export type FilterName = z.infer<typeof FilterNameSchema>

export const CreateFilterResponseSchema = z
  .object({
    Name: z.intersection(
      FilterNameSchema,
      z.any().meta({ description: 'The name of the successfully created filter.' }),
    ),
  })
  .meta({ ref: 'CreateFilterResponse' })

export type CreateFilterResponse = z.infer<typeof CreateFilterResponseSchema>

export const EqSchema = z.array(StringSchema).meta({ ref: 'Eq' })

export type Eq = z.infer<typeof EqSchema>

export const NeqSchema = z.array(StringSchema).meta({ ref: 'Neq' })

export type Neq = z.infer<typeof NeqSchema>

export const IntegerSchema = z.int().meta({ ref: 'Integer' })

export type Integer = z.infer<typeof IntegerSchema>

export const EqualsSchema = z.array(StringSchema).meta({ ref: 'Equals' })

export type Equals = z.infer<typeof EqualsSchema>

export const NotEqualsSchema = z.array(StringSchema).meta({ ref: 'NotEquals' })

export type NotEquals = z.infer<typeof NotEqualsSchema>

export const LongSchema = z.int().meta({ ref: 'Long' })

export type Long = z.infer<typeof LongSchema>

export const ConditionSchema = z
  .object({
    Eq: z
      .intersection(
        EqSchema,
        z
          .any()
          .meta({
            description:
              'Represents the <i>equal</i> condition to be applied to a single field when querying for findings.',
            deprecated: true,
          }),
      )
      .exactOptional(),
    Neq: z
      .intersection(
        NeqSchema,
        z
          .any()
          .meta({
            description:
              'Represents the <i>not equal</i> condition to be applied to a single field when querying for findings.',
            deprecated: true,
          }),
      )
      .exactOptional(),
    Gt: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              'Represents a <i>greater than</i> condition to be applied to a single field when querying for findings.',
            deprecated: true,
          }),
      )
      .exactOptional(),
    Gte: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              'Represents a <i>greater than or equal</i> condition to be applied to a single field when querying for findings.',
            deprecated: true,
          }),
      )
      .exactOptional(),
    Lt: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              'Represents a <i>less than</i> condition to be applied to a single field when querying for findings.',
            deprecated: true,
          }),
      )
      .exactOptional(),
    Lte: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              'Represents a <i>less than or equal</i> condition to be applied to a single field when querying for findings.',
            deprecated: true,
          }),
      )
      .exactOptional(),
    Equals: z
      .intersection(
        EqualsSchema,
        z
          .any()
          .meta({
            description:
              'Represents an <i>equal</i> <b/> condition to be applied to a single field when querying for findings.',
          }),
      )
      .exactOptional(),
    NotEquals: z
      .intersection(
        NotEqualsSchema,
        z
          .any()
          .meta({
            description:
              'Represents a <i>not equal</i> <b/> condition to be applied to a single field when querying for findings.',
          }),
      )
      .exactOptional(),
    GreaterThan: z
      .intersection(
        LongSchema,
        z
          .any()
          .meta({
            description:
              'Represents a <i>greater than</i> condition to be applied to a single field when querying for findings.',
          }),
      )
      .exactOptional(),
    GreaterThanOrEqual: z
      .intersection(
        LongSchema,
        z
          .any()
          .meta({
            description:
              'Represents a <i>greater than or equal</i> condition to be applied to a single field when querying for findings.',
          }),
      )
      .exactOptional(),
    LessThan: z
      .intersection(
        LongSchema,
        z
          .any()
          .meta({
            description:
              'Represents a <i>less than</i> condition to be applied to a single field when querying for findings.',
          }),
      )
      .exactOptional(),
    LessThanOrEqual: z
      .intersection(
        LongSchema,
        z
          .any()
          .meta({
            description:
              'Represents a <i>less than or equal</i> condition to be applied to a single field when querying for findings.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains information about the condition.' })
  .meta({ ref: 'Condition' })

export type Condition = z.infer<typeof ConditionSchema>

export const CriterionSchema = z.record(z.string(), ConditionSchema).meta({ ref: 'Criterion' })

export type Criterion = z.infer<typeof CriterionSchema>

export const CreateIPSetResponseSchema = z
  .object({
    IpSetId: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The ID of the IPSet resource.' }),
    ),
  })
  .meta({ ref: 'CreateIPSetResponse' })

export type CreateIPSetResponse = z.infer<typeof CreateIPSetResponseSchema>

export const AccountIdSchema = z.string().length(12).meta({ ref: 'AccountId' })

export type AccountId = z.infer<typeof AccountIdSchema>

export const UnprocessedAccountSchema = z
  .object({
    AccountId: z.intersection(
      AccountIdSchema,
      z.any().meta({ description: 'The Amazon Web Services account ID.' }),
    ),
    Result: z.intersection(
      StringSchema,
      z.any().meta({ description: "A reason why the account hasn't been processed." }),
    ),
  })
  .meta({ description: "Contains information about the accounts that weren't processed." })
  .meta({ ref: 'UnprocessedAccount' })

export type UnprocessedAccount = z.infer<typeof UnprocessedAccountSchema>

export const UnprocessedAccountsSchema = z
  .array(UnprocessedAccountSchema)
  .min(0)
  .max(50)
  .meta({ ref: 'UnprocessedAccounts' })

export type UnprocessedAccounts = z.infer<typeof UnprocessedAccountsSchema>

export const CreateMembersResponseSchema = z
  .object({
    UnprocessedAccounts: z.intersection(
      UnprocessedAccountsSchema,
      z
        .any()
        .meta({
          description:
            'A list of objects that include the <code>accountIds</code> of the unprocessed accounts and a result string that explains why each was unprocessed.',
        }),
    ),
  })
  .meta({ ref: 'CreateMembersResponse' })

export type CreateMembersResponse = z.infer<typeof CreateMembersResponseSchema>

export const EmailSchema = z.string().min(1).max(64).meta({ ref: 'Email' })

export type Email = z.infer<typeof EmailSchema>

export const AccountDetailSchema = z
  .object({
    AccountId: z.intersection(
      AccountIdSchema,
      z.any().meta({ description: 'The member account ID.' }),
    ),
    Email: z.intersection(
      EmailSchema,
      z.any().meta({ description: 'The email address of the member account.' }),
    ),
  })
  .meta({ description: 'Contains information about the account.' })
  .meta({ ref: 'AccountDetail' })

export type AccountDetail = z.infer<typeof AccountDetailSchema>

export const CreatePublishingDestinationResponseSchema = z
  .object({
    DestinationId: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The ID of the publishing destination that is created.' }),
    ),
  })
  .meta({ ref: 'CreatePublishingDestinationResponse' })

export type CreatePublishingDestinationResponse = z.infer<
  typeof CreatePublishingDestinationResponseSchema
>

export const CreateSampleFindingsResponseSchema = z
  .object({})
  .meta({ ref: 'CreateSampleFindingsResponse' })

export type CreateSampleFindingsResponse = z.infer<typeof CreateSampleFindingsResponseSchema>

export const FindingTypeSchema = z.string().min(1).max(50).meta({ ref: 'FindingType' })

export type FindingType = z.infer<typeof FindingTypeSchema>

export const CreateThreatIntelSetResponseSchema = z
  .object({
    ThreatIntelSetId: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The ID of the ThreatIntelSet resource.' }),
    ),
  })
  .meta({ ref: 'CreateThreatIntelSetResponse' })

export type CreateThreatIntelSetResponse = z.infer<typeof CreateThreatIntelSetResponseSchema>

export const DeclineInvitationsResponseSchema = z
  .object({
    UnprocessedAccounts: z.intersection(
      UnprocessedAccountsSchema,
      z
        .any()
        .meta({
          description:
            'A list of objects that contain the unprocessed account and a result string that explains why it was unprocessed.',
        }),
    ),
  })
  .meta({ ref: 'DeclineInvitationsResponse' })

export type DeclineInvitationsResponse = z.infer<typeof DeclineInvitationsResponseSchema>

export const DeleteDetectorResponseSchema = z.object({}).meta({ ref: 'DeleteDetectorResponse' })

export type DeleteDetectorResponse = z.infer<typeof DeleteDetectorResponseSchema>

export const DeleteFilterResponseSchema = z.object({}).meta({ ref: 'DeleteFilterResponse' })

export type DeleteFilterResponse = z.infer<typeof DeleteFilterResponseSchema>

export const DeleteIPSetResponseSchema = z.object({}).meta({ ref: 'DeleteIPSetResponse' })

export type DeleteIPSetResponse = z.infer<typeof DeleteIPSetResponseSchema>

export const DeleteInvitationsResponseSchema = z
  .object({
    UnprocessedAccounts: z.intersection(
      UnprocessedAccountsSchema,
      z
        .any()
        .meta({
          description:
            'A list of objects that contain the unprocessed account and a result string that explains why it was unprocessed.',
        }),
    ),
  })
  .meta({ ref: 'DeleteInvitationsResponse' })

export type DeleteInvitationsResponse = z.infer<typeof DeleteInvitationsResponseSchema>

export const DeleteMembersResponseSchema = z
  .object({
    UnprocessedAccounts: z.intersection(
      UnprocessedAccountsSchema,
      z.any().meta({ description: 'The accounts that could not be processed.' }),
    ),
  })
  .meta({ ref: 'DeleteMembersResponse' })

export type DeleteMembersResponse = z.infer<typeof DeleteMembersResponseSchema>

export const DeletePublishingDestinationResponseSchema = z
  .object({})
  .meta({ ref: 'DeletePublishingDestinationResponse' })

export type DeletePublishingDestinationResponse = z.infer<
  typeof DeletePublishingDestinationResponseSchema
>

export const DeleteThreatIntelSetResponseSchema = z
  .object({})
  .meta({ ref: 'DeleteThreatIntelSetResponse' })

export type DeleteThreatIntelSetResponse = z.infer<typeof DeleteThreatIntelSetResponseSchema>

export const NonEmptyStringSchema = z.string().min(1).max(200).meta({ ref: 'NonEmptyString' })

export type NonEmptyString = z.infer<typeof NonEmptyStringSchema>

export const ScanStatusSchema = z
  .enum(['RUNNING', 'COMPLETED', 'FAILED'])
  .meta({ ref: 'ScanStatus' })

export type ScanStatus = z.infer<typeof ScanStatusSchema>

export const TimestampSchema = z.iso.datetime({ offset: true }).meta({ ref: 'Timestamp' })

export type Timestamp = z.infer<typeof TimestampSchema>

export const TriggerDetailsSchema = z
  .object({
    GuardDutyFindingId: z
      .intersection(
        NonEmptyStringSchema,
        z
          .any()
          .meta({
            description: 'The ID of the GuardDuty finding that triggered the malware scan.',
          }),
      )
      .exactOptional(),
    Description: z
      .intersection(
        NonEmptyStringSchema,
        z.any().meta({ description: 'The description of the scan trigger.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents the reason the scan was triggered.' })
  .meta({ ref: 'TriggerDetails' })

export type TriggerDetails = z.infer<typeof TriggerDetailsSchema>

export const InstanceArnSchema = z
  .string()
  .regex(
    /^arn:(aws|aws-cn|aws-us-gov):[a-z]+:[a-z]+(-[0-9]+|-[a-z]+)+:([0-9]{12}):[a-z\-]+\/[a-zA-Z0-9]*$/,
  )
  .meta({ ref: 'InstanceArn' })

export type InstanceArn = z.infer<typeof InstanceArnSchema>

export const ResourceDetailsSchema = z
  .object({
    InstanceArn: z
      .intersection(
        InstanceArnSchema,
        z.any().meta({ description: 'InstanceArn that was scanned in the scan entry.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents the resources that were scanned in the scan entry.' })
  .meta({ ref: 'ResourceDetails' })

export type ResourceDetails = z.infer<typeof ResourceDetailsSchema>

export const ScanResultSchema = z.enum(['CLEAN', 'INFECTED']).meta({ ref: 'ScanResult' })

export type ScanResult = z.infer<typeof ScanResultSchema>

export const ScanResultDetailsSchema = z
  .object({
    ScanResult: z
      .intersection(
        ScanResultSchema,
        z.any().meta({ description: 'An enum value representing possible scan results.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents the result of the scan.' })
  .meta({ ref: 'ScanResultDetails' })

export type ScanResultDetails = z.infer<typeof ScanResultDetailsSchema>

export const PositiveLongSchema = z.int().min(0).meta({ ref: 'PositiveLong' })

export type PositiveLong = z.infer<typeof PositiveLongSchema>

export const VolumeDetailSchema = z
  .object({
    VolumeArn: z
      .intersection(StringSchema, z.any().meta({ description: 'EBS volume Arn information.' }))
      .exactOptional(),
    VolumeType: z
      .intersection(StringSchema, z.any().meta({ description: 'The EBS volume type.' }))
      .exactOptional(),
    DeviceName: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The device name for the EBS volume.' }),
      )
      .exactOptional(),
    VolumeSizeInGB: z
      .intersection(IntegerSchema, z.any().meta({ description: 'EBS volume size in GB.' }))
      .exactOptional(),
    EncryptionType: z
      .intersection(StringSchema, z.any().meta({ description: 'EBS volume encryption type.' }))
      .exactOptional(),
    SnapshotArn: z
      .intersection(StringSchema, z.any().meta({ description: 'Snapshot Arn of the EBS volume.' }))
      .exactOptional(),
    KmsKeyArn: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'KMS key Arn used to encrypt the EBS volume.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains EBS volume details.' })
  .meta({ ref: 'VolumeDetail' })

export type VolumeDetail = z.infer<typeof VolumeDetailSchema>

export const VolumeDetailsSchema = z.array(VolumeDetailSchema).meta({ ref: 'VolumeDetails' })

export type VolumeDetails = z.infer<typeof VolumeDetailsSchema>

export const ScanSchema = z
  .object({
    DetectorId: z
      .intersection(
        DetectorIdSchema,
        z
          .any()
          .meta({
            description: 'The unique ID of the detector that the request is associated with.',
          }),
      )
      .exactOptional(),
    AdminDetectorId: z
      .intersection(
        DetectorIdSchema,
        z
          .any()
          .meta({
            description:
              'The unique detector ID of the administrator account that the request is associated with. Note that this value will be the same as the one used for <code>DetectorId</code> if the account is an administrator.',
          }),
      )
      .exactOptional(),
    ScanId: z
      .intersection(
        NonEmptyStringSchema,
        z.any().meta({ description: 'The unique scan ID associated with a scan entry.' }),
      )
      .exactOptional(),
    ScanStatus: z
      .intersection(
        ScanStatusSchema,
        z.any().meta({ description: 'An enum value representing possible scan statuses.' }),
      )
      .exactOptional(),
    FailureReason: z
      .intersection(
        NonEmptyStringSchema,
        z.any().meta({ description: 'Represents the reason for FAILED scan status.' }),
      )
      .exactOptional(),
    ScanStartTime: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The timestamp of when the scan was triggered.' }),
      )
      .exactOptional(),
    ScanEndTime: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The timestamp of when the scan was finished.' }),
      )
      .exactOptional(),
    TriggerDetails: z
      .intersection(
        TriggerDetailsSchema,
        z.any().meta({ description: 'Specifies the reason why the scan was initiated.' }),
      )
      .exactOptional(),
    ResourceDetails: z
      .intersection(
        ResourceDetailsSchema,
        z
          .any()
          .meta({ description: 'Represents the resources that were scanned in the scan entry.' }),
      )
      .exactOptional(),
    ScanResultDetails: z
      .intersection(
        ScanResultDetailsSchema,
        z.any().meta({ description: 'Represents the result of the scan.' }),
      )
      .exactOptional(),
    AccountId: z
      .intersection(
        AccountIdSchema,
        z.any().meta({ description: 'The ID for the account that belongs to the scan.' }),
      )
      .exactOptional(),
    TotalBytes: z
      .intersection(
        PositiveLongSchema,
        z.any().meta({ description: 'Represents total bytes that were scanned.' }),
      )
      .exactOptional(),
    FileCount: z
      .intersection(
        PositiveLongSchema,
        z.any().meta({ description: 'Represents the number of files that were scanned.' }),
      )
      .exactOptional(),
    AttachedVolumes: z
      .intersection(
        VolumeDetailsSchema,
        z
          .any()
          .meta({
            description:
              'List of volumes that were attached to the original instance to be scanned.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains information about a malware scan.' })
  .meta({ ref: 'Scan' })

export type Scan = z.infer<typeof ScanSchema>

export const ScansSchema = z.array(ScanSchema).meta({ ref: 'Scans' })

export type Scans = z.infer<typeof ScansSchema>

export const DescribeMalwareScansResponseSchema = z
  .object({
    Scans: z.intersection(
      ScansSchema,
      z.any().meta({ description: 'Contains information about malware scans.' }),
    ),
    NextToken: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The pagination parameter to be used on the next list operation to retrieve more items.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'DescribeMalwareScansResponse' })

export type DescribeMalwareScansResponse = z.infer<typeof DescribeMalwareScansResponseSchema>

export const CriterionKeySchema = z
  .enum([
    'EC2_INSTANCE_ARN',
    'SCAN_ID',
    'ACCOUNT_ID',
    'GUARDDUTY_FINDING_ID',
    'SCAN_START_TIME',
    'SCAN_STATUS',
  ])
  .meta({ ref: 'CriterionKey' })

export type CriterionKey = z.infer<typeof CriterionKeySchema>

export const LongValueSchema = z.int().meta({ ref: 'LongValue' })

export type LongValue = z.infer<typeof LongValueSchema>

export const FilterConditionSchema = z
  .object({
    EqualsValue: z
      .intersection(
        NonEmptyStringSchema,
        z
          .any()
          .meta({
            description:
              'Represents an <i>equal</i> <b/> condition to be applied to a single field when querying for scan entries.',
          }),
      )
      .exactOptional(),
    GreaterThan: z
      .intersection(
        LongValueSchema,
        z
          .any()
          .meta({
            description:
              'Represents a <i>greater than</i> condition to be applied to a single field when querying for scan entries.',
          }),
      )
      .exactOptional(),
    LessThan: z
      .intersection(
        LongValueSchema,
        z
          .any()
          .meta({
            description:
              'Represents a <i>less than</i> condition to be applied to a single field when querying for scan entries.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains information about the condition.' })
  .meta({ ref: 'FilterCondition' })

export type FilterCondition = z.infer<typeof FilterConditionSchema>

export const FilterCriterionSchema = z
  .object({
    CriterionKey: z
      .intersection(
        CriterionKeySchema,
        z
          .any()
          .meta({
            description:
              'An enum value representing possible scan properties to match with given scan entries.',
          }),
      )
      .exactOptional(),
    FilterCondition: z
      .intersection(
        FilterConditionSchema,
        z.any().meta({ description: 'Contains information about the condition.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Represents a condition that when matched will be added to the response of the operation. Irrespective of using any filter criteria, an administrator account can view the scan entries for all of its member accounts. However, each member account can view the scan entries only for their own account.',
  })
  .meta({ ref: 'FilterCriterion' })

export type FilterCriterion = z.infer<typeof FilterCriterionSchema>

export const FilterCriterionListSchema = z
  .array(FilterCriterionSchema)
  .min(0)
  .max(1)
  .meta({ ref: 'FilterCriterionList' })

export type FilterCriterionList = z.infer<typeof FilterCriterionListSchema>

export const OrderBySchema = z.enum(['ASC', 'DESC']).meta({ ref: 'OrderBy' })

export type OrderBy = z.infer<typeof OrderBySchema>

export const OrganizationS3LogsConfigurationResultSchema = z
  .object({
    AutoEnable: z.intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            'A value that describes whether S3 data event logs are automatically enabled for new members of the organization.',
        }),
    ),
  })
  .meta({
    description:
      'The current configuration of S3 data event logs as a data source for the organization.',
  })
  .meta({ ref: 'OrganizationS3LogsConfigurationResult' })

export type OrganizationS3LogsConfigurationResult = z.infer<
  typeof OrganizationS3LogsConfigurationResultSchema
>

export const OrganizationKubernetesAuditLogsConfigurationResultSchema = z
  .object({
    AutoEnable: z.intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            'Whether Kubernetes audit logs data source should be auto-enabled for new members joining the organization.',
        }),
    ),
  })
  .meta({
    description:
      'The current configuration of Kubernetes audit logs as a data source for the organization.',
  })
  .meta({ ref: 'OrganizationKubernetesAuditLogsConfigurationResult' })

export type OrganizationKubernetesAuditLogsConfigurationResult = z.infer<
  typeof OrganizationKubernetesAuditLogsConfigurationResultSchema
>

export const OrganizationKubernetesConfigurationResultSchema = z
  .object({
    AuditLogs: z.intersection(
      OrganizationKubernetesAuditLogsConfigurationResultSchema,
      z
        .any()
        .meta({
          description:
            'The current configuration of Kubernetes audit logs as a data source for the organization.',
        }),
    ),
  })
  .meta({
    description: 'The current configuration of all Kubernetes data sources for the organization.',
  })
  .meta({ ref: 'OrganizationKubernetesConfigurationResult' })

export type OrganizationKubernetesConfigurationResult = z.infer<
  typeof OrganizationKubernetesConfigurationResultSchema
>

export const OrganizationEbsVolumesResultSchema = z
  .object({
    AutoEnable: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'An object that contains the status of whether scanning EBS volumes should be auto-enabled for new members joining the organization.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'An object that contains information on the status of whether EBS volumes scanning will be enabled as a data source for an organization.',
  })
  .meta({ ref: 'OrganizationEbsVolumesResult' })

export type OrganizationEbsVolumesResult = z.infer<typeof OrganizationEbsVolumesResultSchema>

export const OrganizationScanEc2InstanceWithFindingsResultSchema = z
  .object({
    EbsVolumes: z
      .intersection(
        OrganizationEbsVolumesResultSchema,
        z
          .any()
          .meta({
            description:
              'Describes the configuration for scanning EBS volumes for an organization.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'An object that contains information on the status of scanning EC2 instances with findings for an organization.',
  })
  .meta({ ref: 'OrganizationScanEc2InstanceWithFindingsResult' })

export type OrganizationScanEc2InstanceWithFindingsResult = z.infer<
  typeof OrganizationScanEc2InstanceWithFindingsResultSchema
>

export const OrganizationMalwareProtectionConfigurationResultSchema = z
  .object({
    ScanEc2InstanceWithFindings: z
      .intersection(
        OrganizationScanEc2InstanceWithFindingsResultSchema,
        z
          .any()
          .meta({
            description:
              'Describes the configuration for scanning EC2 instances with findings for an organization.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'An object that contains information on the status of all Malware Protection data source for an organization.',
  })
  .meta({ ref: 'OrganizationMalwareProtectionConfigurationResult' })

export type OrganizationMalwareProtectionConfigurationResult = z.infer<
  typeof OrganizationMalwareProtectionConfigurationResultSchema
>

export const OrganizationDataSourceConfigurationsResultSchema = z
  .object({
    S3Logs: z.intersection(
      OrganizationS3LogsConfigurationResultSchema,
      z
        .any()
        .meta({
          description: 'Describes whether S3 data event logs are enabled as a data source.',
        }),
    ),
    Kubernetes: z
      .intersection(
        OrganizationKubernetesConfigurationResultSchema,
        z.any().meta({ description: 'Describes the configuration of Kubernetes data sources.' }),
      )
      .exactOptional(),
    MalwareProtection: z
      .intersection(
        OrganizationMalwareProtectionConfigurationResultSchema,
        z
          .any()
          .meta({
            description:
              'Describes the configuration of Malware Protection data source for an organization.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'An object that contains information on which data sources are automatically enabled for new members within the organization.',
  })
  .meta({ ref: 'OrganizationDataSourceConfigurationsResult' })

export type OrganizationDataSourceConfigurationsResult = z.infer<
  typeof OrganizationDataSourceConfigurationsResultSchema
>

export const OrgFeatureSchema = z
  .enum([
    'S3_DATA_EVENTS',
    'EKS_AUDIT_LOGS',
    'EBS_MALWARE_PROTECTION',
    'RDS_LOGIN_EVENTS',
    'EKS_RUNTIME_MONITORING',
    'LAMBDA_NETWORK_LOGS',
  ])
  .meta({ ref: 'OrgFeature' })

export type OrgFeature = z.infer<typeof OrgFeatureSchema>

export const OrgFeatureStatusSchema = z.enum(['NEW', 'NONE']).meta({ ref: 'OrgFeatureStatus' })

export type OrgFeatureStatus = z.infer<typeof OrgFeatureStatusSchema>

export const OrgFeatureAdditionalConfigurationSchema = z
  .literal('EKS_ADDON_MANAGEMENT')
  .meta({ ref: 'OrgFeatureAdditionalConfiguration' })

export type OrgFeatureAdditionalConfiguration = z.infer<
  typeof OrgFeatureAdditionalConfigurationSchema
>

export const OrganizationAdditionalConfigurationResultSchema = z
  .object({
    Name: z
      .intersection(
        OrgFeatureAdditionalConfigurationSchema,
        z
          .any()
          .meta({
            description:
              'The name of the additional configuration that is configured for the member accounts within the organization.',
          }),
      )
      .exactOptional(),
    AutoEnable: z
      .intersection(
        OrgFeatureStatusSchema,
        z
          .any()
          .meta({
            description:
              '<p>Describes how The status of the additional configuration that are configured for the member accounts within the organization.</p> <p>If you set <code>AutoEnable</code> to <code>NEW</code>, a feature will be configured for only the new accounts when they join the organization.</p> <p>If you set <code>AutoEnable</code> to <code>NONE</code>, no feature will be configured for the accounts when they join the organization.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A list of additional configuration which will be configured for the organization.',
  })
  .meta({ ref: 'OrganizationAdditionalConfigurationResult' })

export type OrganizationAdditionalConfigurationResult = z.infer<
  typeof OrganizationAdditionalConfigurationResultSchema
>

export const OrganizationAdditionalConfigurationResultsSchema = z
  .array(OrganizationAdditionalConfigurationResultSchema)
  .meta({ ref: 'OrganizationAdditionalConfigurationResults' })

export type OrganizationAdditionalConfigurationResults = z.infer<
  typeof OrganizationAdditionalConfigurationResultsSchema
>

export const OrganizationFeatureConfigurationResultSchema = z
  .object({
    Name: z
      .intersection(
        OrgFeatureSchema,
        z
          .any()
          .meta({
            description:
              'The name of the feature that is configured for the member accounts within the organization.',
          }),
      )
      .exactOptional(),
    AutoEnable: z
      .intersection(
        OrgFeatureStatusSchema,
        z
          .any()
          .meta({
            description:
              '<p>Describes how The status of the feature that are configured for the member accounts within the organization.</p> <p>If you set <code>AutoEnable</code> to <code>NEW</code>, a feature will be configured for only the new accounts when they join the organization.</p> <p>If you set <code>AutoEnable</code> to <code>NONE</code>, no feature will be configured for the accounts when they join the organization.</p>',
          }),
      )
      .exactOptional(),
    AdditionalConfiguration: z
      .intersection(
        OrganizationAdditionalConfigurationResultsSchema,
        z
          .any()
          .meta({
            description:
              'The additional configuration that is configured for the member accounts within the organization.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A list of features which will be configured for the organization.' })
  .meta({ ref: 'OrganizationFeatureConfigurationResult' })

export type OrganizationFeatureConfigurationResult = z.infer<
  typeof OrganizationFeatureConfigurationResultSchema
>

export const OrganizationFeaturesConfigurationsResultsSchema = z
  .array(OrganizationFeatureConfigurationResultSchema)
  .meta({ ref: 'OrganizationFeaturesConfigurationsResults' })

export type OrganizationFeaturesConfigurationsResults = z.infer<
  typeof OrganizationFeaturesConfigurationsResultsSchema
>

export const AutoEnableMembersSchema = z
  .enum(['NEW', 'ALL', 'NONE'])
  .meta({ ref: 'AutoEnableMembers' })

export type AutoEnableMembers = z.infer<typeof AutoEnableMembersSchema>

export const DescribeOrganizationConfigurationResponseSchema = z
  .object({
    AutoEnable: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              '<p>Indicates whether GuardDuty is automatically enabled for accounts added to the organization.</p> <p>Even though this is still supported, we recommend using <code>AutoEnableOrganizationMembers</code> to achieve the similar results.</p>This field is deprecated, use AutoEnableOrganizationMembers instead',
            deprecated: true,
          }),
      )
      .exactOptional(),
    MemberAccountLimitReached: z.intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            'Indicates whether the maximum number of allowed member accounts are already associated with the delegated administrator account for your organization.',
        }),
    ),
    DataSources: z
      .intersection(
        OrganizationDataSourceConfigurationsResultSchema,
        z
          .any()
          .meta({
            description:
              'Describes which data sources are enabled automatically for member accounts.This parameter is deprecated, use Features instead',
            deprecated: true,
          }),
      )
      .exactOptional(),
    Features: z
      .intersection(
        OrganizationFeaturesConfigurationsResultsSchema,
        z
          .any()
          .meta({ description: 'A list of features that are configured for this organization.' }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The pagination parameter to be used on the next list operation to retrieve more items.',
          }),
      )
      .exactOptional(),
    AutoEnableOrganizationMembers: z
      .intersection(
        AutoEnableMembersSchema,
        z
          .any()
          .meta({
            description:
              '<p>Indicates the auto-enablement configuration of GuardDuty for the member accounts in the organization.</p> <ul> <li> <p> <code>NEW</code>: Indicates that when a new account joins the organization, they will have GuardDuty enabled automatically. </p> </li> <li> <p> <code>ALL</code>: Indicates that all accounts in the Amazon Web Services Organization have GuardDuty enabled automatically. This includes <code>NEW</code> accounts that join the organization and accounts that may have been suspended or removed from the organization in GuardDuty.</p> </li> <li> <p> <code>NONE</code>: Indicates that GuardDuty will not be automatically enabled for any accounts in the organization. GuardDuty must be managed for each account individually by the administrator.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'DescribeOrganizationConfigurationResponse' })

export type DescribeOrganizationConfigurationResponse = z.infer<
  typeof DescribeOrganizationConfigurationResponseSchema
>

export const DestinationTypeSchema = z.literal('S3').meta({ ref: 'DestinationType' })

export type DestinationType = z.infer<typeof DestinationTypeSchema>

export const PublishingStatusSchema = z
  .enum([
    'PENDING_VERIFICATION',
    'PUBLISHING',
    'UNABLE_TO_PUBLISH_FIX_DESTINATION_PROPERTY',
    'STOPPED',
  ])
  .meta({ ref: 'PublishingStatus' })

export type PublishingStatus = z.infer<typeof PublishingStatusSchema>

export const DestinationPropertiesSchema = z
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
  .meta({ ref: 'DestinationProperties' })

export type DestinationProperties = z.infer<typeof DestinationPropertiesSchema>

export const DescribePublishingDestinationResponseSchema = z
  .object({
    DestinationId: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The ID of the publishing destination.' }),
    ),
    DestinationType: z.intersection(
      DestinationTypeSchema,
      z
        .any()
        .meta({
          description:
            'The type of publishing destination. Currently, only Amazon S3 buckets are supported.',
        }),
    ),
    Status: z.intersection(
      PublishingStatusSchema,
      z.any().meta({ description: 'The status of the publishing destination.' }),
    ),
    PublishingFailureStartTimestamp: z.intersection(
      LongSchema,
      z
        .any()
        .meta({
          description:
            'The time, in epoch millisecond format, at which GuardDuty was first unable to publish findings to the destination.',
        }),
    ),
    DestinationProperties: z.intersection(
      DestinationPropertiesSchema,
      z
        .any()
        .meta({
          description:
            'A <code>DestinationProperties</code> object that includes the <code>DestinationArn</code> and <code>KmsKeyArn</code> of the publishing destination.',
        }),
    ),
  })
  .meta({ ref: 'DescribePublishingDestinationResponse' })

export type DescribePublishingDestinationResponse = z.infer<
  typeof DescribePublishingDestinationResponseSchema
>

export const DisableOrganizationAdminAccountResponseSchema = z
  .object({})
  .meta({ ref: 'DisableOrganizationAdminAccountResponse' })

export type DisableOrganizationAdminAccountResponse = z.infer<
  typeof DisableOrganizationAdminAccountResponseSchema
>

export const DisassociateFromAdministratorAccountResponseSchema = z
  .object({})
  .meta({ ref: 'DisassociateFromAdministratorAccountResponse' })

export type DisassociateFromAdministratorAccountResponse = z.infer<
  typeof DisassociateFromAdministratorAccountResponseSchema
>

export const DisassociateFromMasterAccountResponseSchema = z
  .object({})
  .meta({
    description:
      'This output is deprecated, use DisassociateFromAdministratorAccountResponse instead',
    deprecated: true,
  })
  .meta({ ref: 'DisassociateFromMasterAccountResponse' })

export type DisassociateFromMasterAccountResponse = z.infer<
  typeof DisassociateFromMasterAccountResponseSchema
>

export const DisassociateMembersResponseSchema = z
  .object({
    UnprocessedAccounts: z.intersection(
      UnprocessedAccountsSchema,
      z
        .any()
        .meta({
          description:
            'A list of objects that contain the unprocessed account and a result string that explains why it was unprocessed.',
        }),
    ),
  })
  .meta({ ref: 'DisassociateMembersResponse' })

export type DisassociateMembersResponse = z.infer<typeof DisassociateMembersResponseSchema>

export const EnableOrganizationAdminAccountResponseSchema = z
  .object({})
  .meta({ ref: 'EnableOrganizationAdminAccountResponse' })

export type EnableOrganizationAdminAccountResponse = z.infer<
  typeof EnableOrganizationAdminAccountResponseSchema
>

export const AdministratorSchema = z
  .object({
    AccountId: z
      .intersection(
        AccountIdSchema,
        z.any().meta({ description: 'The ID of the account used as the administrator account.' }),
      )
      .exactOptional(),
    InvitationId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The value that is used to validate the administrator account to the member account.',
          }),
      )
      .exactOptional(),
    RelationshipStatus: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The status of the relationship between the administrator and member accounts.',
          }),
      )
      .exactOptional(),
    InvitedAt: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The timestamp when the invitation was sent.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains information about the administrator account and invitation.' })
  .meta({ ref: 'Administrator' })

export type Administrator = z.infer<typeof AdministratorSchema>

export const GetAdministratorAccountResponseSchema = z
  .object({
    Administrator: z.intersection(
      AdministratorSchema,
      z.any().meta({ description: 'The administrator account details.' }),
    ),
  })
  .meta({ ref: 'GetAdministratorAccountResponse' })

export type GetAdministratorAccountResponse = z.infer<typeof GetAdministratorAccountResponseSchema>

export const CountByResourceTypeSchema = z
  .record(z.string(), LongSchema)
  .meta({ ref: 'CountByResourceType' })

export type CountByResourceType = z.infer<typeof CountByResourceTypeSchema>

export const CountByCoverageStatusSchema = z
  .record(z.string(), LongSchema)
  .meta({ ref: 'CountByCoverageStatus' })

export type CountByCoverageStatus = z.infer<typeof CountByCoverageStatusSchema>

export const CoverageStatisticsSchema = z
  .object({
    CountByResourceType: z
      .intersection(
        CountByResourceTypeSchema,
        z
          .any()
          .meta({
            description:
              'Represents coverage statistics for EKS clusters aggregated by resource type.',
          }),
      )
      .exactOptional(),
    CountByCoverageStatus: z
      .intersection(
        CountByCoverageStatusSchema,
        z
          .any()
          .meta({
            description:
              'Represents coverage statistics for EKS clusters aggregated by coverage status.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about the coverage statistics for a resource.' })
  .meta({ ref: 'CoverageStatistics' })

export type CoverageStatistics = z.infer<typeof CoverageStatisticsSchema>

export const GetCoverageStatisticsResponseSchema = z
  .object({
    CoverageStatistics: z
      .intersection(
        CoverageStatisticsSchema,
        z
          .any()
          .meta({
            description:
              'Represents the count aggregated by the <code>statusCode</code> and <code>resourceType</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'GetCoverageStatisticsResponse' })

export type GetCoverageStatisticsResponse = z.infer<typeof GetCoverageStatisticsResponseSchema>

export const CoverageFilterCriterionKeySchema = z
  .enum(['ACCOUNT_ID', 'CLUSTER_NAME', 'RESOURCE_TYPE', 'COVERAGE_STATUS', 'ADDON_VERSION'])
  .meta({ ref: 'CoverageFilterCriterionKey' })

export type CoverageFilterCriterionKey = z.infer<typeof CoverageFilterCriterionKeySchema>

export const CoverageFilterConditionSchema = z
  .object({
    Equals: z
      .intersection(
        EqualsSchema,
        z
          .any()
          .meta({
            description:
              'Represents an equal condition that is applied to a single field while retrieving the coverage details.',
          }),
      )
      .exactOptional(),
    NotEquals: z
      .intersection(
        NotEqualsSchema,
        z
          .any()
          .meta({
            description:
              'Represents a not equal condition that is applied to a single field while retrieving the coverage details.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Represents a condition that when matched will be added to the response of the operation.',
  })
  .meta({ ref: 'CoverageFilterCondition' })

export type CoverageFilterCondition = z.infer<typeof CoverageFilterConditionSchema>

export const CoverageFilterCriterionSchema = z
  .object({
    CriterionKey: z
      .intersection(
        CoverageFilterCriterionKeySchema,
        z.any().meta({ description: 'An enum value representing possible filter fields.' }),
      )
      .exactOptional(),
    FilterCondition: z
      .intersection(
        CoverageFilterConditionSchema,
        z.any().meta({ description: 'Contains information about the condition.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Represents a condition that when matched will be added to the response of the operation.',
  })
  .meta({ ref: 'CoverageFilterCriterion' })

export type CoverageFilterCriterion = z.infer<typeof CoverageFilterCriterionSchema>

export const CoverageFilterCriterionListSchema = z
  .array(CoverageFilterCriterionSchema)
  .min(0)
  .max(50)
  .meta({ ref: 'CoverageFilterCriterionList' })

export type CoverageFilterCriterionList = z.infer<typeof CoverageFilterCriterionListSchema>

export const CoverageStatisticsTypeSchema = z
  .enum(['COUNT_BY_RESOURCE_TYPE', 'COUNT_BY_COVERAGE_STATUS'])
  .meta({ ref: 'CoverageStatisticsType' })

export type CoverageStatisticsType = z.infer<typeof CoverageStatisticsTypeSchema>

export const FindingPublishingFrequencySchema = z
  .enum(['FIFTEEN_MINUTES', 'ONE_HOUR', 'SIX_HOURS'])
  .meta({ ref: 'FindingPublishingFrequency' })

export type FindingPublishingFrequency = z.infer<typeof FindingPublishingFrequencySchema>

export const DetectorStatusSchema = z.enum(['ENABLED', 'DISABLED']).meta({ ref: 'DetectorStatus' })

export type DetectorStatus = z.infer<typeof DetectorStatusSchema>

export const CloudTrailConfigurationResultSchema = z
  .object({
    Status: z.intersection(
      DataSourceStatusSchema,
      z
        .any()
        .meta({
          description: 'Describes whether CloudTrail is enabled as a data source for the detector.',
        }),
    ),
  })
  .meta({
    description:
      'Contains information on the status of CloudTrail as a data source for the detector.',
  })
  .meta({ ref: 'CloudTrailConfigurationResult' })

export type CloudTrailConfigurationResult = z.infer<typeof CloudTrailConfigurationResultSchema>

export const DNSLogsConfigurationResultSchema = z
  .object({
    Status: z.intersection(
      DataSourceStatusSchema,
      z.any().meta({ description: 'Denotes whether DNS logs is enabled as a data source.' }),
    ),
  })
  .meta({ description: 'Contains information on the status of DNS logs as a data source.' })
  .meta({ ref: 'DNSLogsConfigurationResult' })

export type DNSLogsConfigurationResult = z.infer<typeof DNSLogsConfigurationResultSchema>

export const FlowLogsConfigurationResultSchema = z
  .object({
    Status: z.intersection(
      DataSourceStatusSchema,
      z.any().meta({ description: 'Denotes whether VPC flow logs is enabled as a data source.' }),
    ),
  })
  .meta({ description: 'Contains information on the status of VPC flow logs as a data source.' })
  .meta({ ref: 'FlowLogsConfigurationResult' })

export type FlowLogsConfigurationResult = z.infer<typeof FlowLogsConfigurationResultSchema>

export const S3LogsConfigurationResultSchema = z
  .object({
    Status: z.intersection(
      DataSourceStatusSchema,
      z
        .any()
        .meta({
          description:
            'A value that describes whether S3 data event logs are automatically enabled for new members of the organization.',
        }),
    ),
  })
  .meta({ description: 'Describes whether S3 data event logs will be enabled as a data source.' })
  .meta({ ref: 'S3LogsConfigurationResult' })

export type S3LogsConfigurationResult = z.infer<typeof S3LogsConfigurationResultSchema>

export const KubernetesAuditLogsConfigurationResultSchema = z
  .object({
    Status: z.intersection(
      DataSourceStatusSchema,
      z
        .any()
        .meta({
          description:
            'A value that describes whether Kubernetes audit logs are enabled as a data source.',
        }),
    ),
  })
  .meta({ description: 'Describes whether Kubernetes audit logs are enabled as a data source.' })
  .meta({ ref: 'KubernetesAuditLogsConfigurationResult' })

export type KubernetesAuditLogsConfigurationResult = z.infer<
  typeof KubernetesAuditLogsConfigurationResultSchema
>

export const KubernetesConfigurationResultSchema = z
  .object({
    AuditLogs: z.intersection(
      KubernetesAuditLogsConfigurationResultSchema,
      z
        .any()
        .meta({
          description: 'Describes whether Kubernetes audit logs are enabled as a data source.',
        }),
    ),
  })
  .meta({ description: 'Describes whether any Kubernetes logs will be enabled as a data source.' })
  .meta({ ref: 'KubernetesConfigurationResult' })

export type KubernetesConfigurationResult = z.infer<typeof KubernetesConfigurationResultSchema>

export const DataSourceConfigurationsResultSchema = z
  .object({
    CloudTrail: z.intersection(
      CloudTrailConfigurationResultSchema,
      z
        .any()
        .meta({
          description:
            'An object that contains information on the status of CloudTrail as a data source.',
        }),
    ),
    DNSLogs: z.intersection(
      DNSLogsConfigurationResultSchema,
      z
        .any()
        .meta({
          description:
            'An object that contains information on the status of DNS logs as a data source.',
        }),
    ),
    FlowLogs: z.intersection(
      FlowLogsConfigurationResultSchema,
      z
        .any()
        .meta({
          description:
            'An object that contains information on the status of VPC flow logs as a data source.',
        }),
    ),
    S3Logs: z.intersection(
      S3LogsConfigurationResultSchema,
      z
        .any()
        .meta({
          description:
            'An object that contains information on the status of S3 Data event logs as a data source.',
        }),
    ),
    Kubernetes: z
      .intersection(
        KubernetesConfigurationResultSchema,
        z
          .any()
          .meta({
            description:
              'An object that contains information on the status of all Kubernetes data sources.',
          }),
      )
      .exactOptional(),
    MalwareProtection: z
      .intersection(
        MalwareProtectionConfigurationResultSchema,
        z
          .any()
          .meta({ description: 'Describes the configuration of Malware Protection data sources.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains information on the status of data sources for the detector.' })
  .meta({ ref: 'DataSourceConfigurationsResult' })

export type DataSourceConfigurationsResult = z.infer<typeof DataSourceConfigurationsResultSchema>

export const TagMapSchema = z.record(z.string(), TagValueSchema).meta({ ref: 'TagMap' })

export type TagMap = z.infer<typeof TagMapSchema>

export const DetectorFeatureResultSchema = z
  .enum([
    'FLOW_LOGS',
    'CLOUD_TRAIL',
    'DNS_LOGS',
    'S3_DATA_EVENTS',
    'EKS_AUDIT_LOGS',
    'EBS_MALWARE_PROTECTION',
    'RDS_LOGIN_EVENTS',
    'EKS_RUNTIME_MONITORING',
    'LAMBDA_NETWORK_LOGS',
  ])
  .meta({ ref: 'DetectorFeatureResult' })

export type DetectorFeatureResult = z.infer<typeof DetectorFeatureResultSchema>

export const DetectorAdditionalConfigurationResultSchema = z
  .object({
    Name: z
      .intersection(
        FeatureAdditionalConfigurationSchema,
        z.any().meta({ description: 'Name of the additional configuration.' }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        FeatureStatusSchema,
        z.any().meta({ description: 'Status of the additional configuration.' }),
      )
      .exactOptional(),
    UpdatedAt: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'The timestamp at which the additional configuration was last updated. This is in UTC format.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about the additional configuration.' })
  .meta({ ref: 'DetectorAdditionalConfigurationResult' })

export type DetectorAdditionalConfigurationResult = z.infer<
  typeof DetectorAdditionalConfigurationResultSchema
>

export const DetectorAdditionalConfigurationResultsSchema = z
  .array(DetectorAdditionalConfigurationResultSchema)
  .meta({ ref: 'DetectorAdditionalConfigurationResults' })

export type DetectorAdditionalConfigurationResults = z.infer<
  typeof DetectorAdditionalConfigurationResultsSchema
>

export const DetectorFeatureConfigurationResultSchema = z
  .object({
    Name: z
      .intersection(
        DetectorFeatureResultSchema,
        z
          .any()
          .meta({
            description: 'Indicates the name of the feature that can be enabled for the detector.',
          }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        FeatureStatusSchema,
        z
          .any()
          .meta({
            description: 'Indicates the status of the feature that is enabled for the detector.',
          }),
      )
      .exactOptional(),
    UpdatedAt: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The timestamp at which the feature object was updated.' }),
      )
      .exactOptional(),
    AdditionalConfiguration: z
      .intersection(
        DetectorAdditionalConfigurationResultsSchema,
        z.any().meta({ description: 'Additional configuration for a resource.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains information about a GuardDuty feature.' })
  .meta({ ref: 'DetectorFeatureConfigurationResult' })

export type DetectorFeatureConfigurationResult = z.infer<
  typeof DetectorFeatureConfigurationResultSchema
>

export const DetectorFeatureConfigurationsResultsSchema = z
  .array(DetectorFeatureConfigurationResultSchema)
  .meta({ ref: 'DetectorFeatureConfigurationsResults' })

export type DetectorFeatureConfigurationsResults = z.infer<
  typeof DetectorFeatureConfigurationsResultsSchema
>

export const GetDetectorResponseSchema = z
  .object({
    CreatedAt: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The timestamp of when the detector was created.' }),
      )
      .exactOptional(),
    FindingPublishingFrequency: z
      .intersection(
        FindingPublishingFrequencySchema,
        z.any().meta({ description: 'The publishing frequency of the finding.' }),
      )
      .exactOptional(),
    ServiceRole: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The GuardDuty service role.' }),
    ),
    Status: z.intersection(
      DetectorStatusSchema,
      z.any().meta({ description: 'The detector status.' }),
    ),
    UpdatedAt: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The last-updated timestamp for the detector.' }),
      )
      .exactOptional(),
    DataSources: z
      .intersection(
        DataSourceConfigurationsResultSchema,
        z
          .any()
          .meta({
            description:
              'Describes which data sources are enabled for the detector.This parameter is deprecated, use Features instead',
            deprecated: true,
          }),
      )
      .exactOptional(),
    Tags: z
      .intersection(
        TagMapSchema,
        z.any().meta({ description: 'The tags of the detector resource.' }),
      )
      .exactOptional(),
    Features: z
      .intersection(
        DetectorFeatureConfigurationsResultsSchema,
        z
          .any()
          .meta({ description: 'Describes the features that have been enabled for the detector.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'GetDetectorResponse' })

export type GetDetectorResponse = z.infer<typeof GetDetectorResponseSchema>

export const FilterDescriptionSchema = z.string().min(0).max(512).meta({ ref: 'FilterDescription' })

export type FilterDescription = z.infer<typeof FilterDescriptionSchema>

export const FilterActionSchema = z.enum(['NOOP', 'ARCHIVE']).meta({ ref: 'FilterAction' })

export type FilterAction = z.infer<typeof FilterActionSchema>

export const FilterRankSchema = z.int().min(1).max(100).meta({ ref: 'FilterRank' })

export type FilterRank = z.infer<typeof FilterRankSchema>

export const FindingCriteriaSchema = z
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
  .meta({ description: 'Contains information about the criteria used for querying findings.' })
  .meta({ ref: 'FindingCriteria' })

export type FindingCriteria = z.infer<typeof FindingCriteriaSchema>

export const GetFilterResponseSchema = z
  .object({
    Name: z.intersection(
      FilterNameSchema,
      z.any().meta({ description: 'The name of the filter.' }),
    ),
    Description: z
      .intersection(
        FilterDescriptionSchema,
        z.any().meta({ description: 'The description of the filter.' }),
      )
      .exactOptional(),
    Action: z.intersection(
      FilterActionSchema,
      z
        .any()
        .meta({
          description:
            'Specifies the action that is to be applied to the findings that match the filter.',
        }),
    ),
    Rank: z
      .intersection(
        FilterRankSchema,
        z
          .any()
          .meta({
            description:
              'Specifies the position of the filter in the list of current filters. Also specifies the order in which this filter is applied to the findings.',
          }),
      )
      .exactOptional(),
    FindingCriteria: z.intersection(
      FindingCriteriaSchema,
      z
        .any()
        .meta({
          description: 'Represents the criteria to be used in the filter for querying findings.',
        }),
    ),
    Tags: z
      .intersection(TagMapSchema, z.any().meta({ description: 'The tags of the filter resource.' }))
      .exactOptional(),
  })
  .meta({ ref: 'GetFilterResponse' })

export type GetFilterResponse = z.infer<typeof GetFilterResponseSchema>

export const DoubleSchema = z.number().meta({ ref: 'Double' })

export type Double = z.infer<typeof DoubleSchema>

export const AccessKeyDetailsSchema = z
  .object({
    AccessKeyId: z
      .intersection(StringSchema, z.any().meta({ description: 'The access key ID of the user.' }))
      .exactOptional(),
    PrincipalId: z
      .intersection(StringSchema, z.any().meta({ description: 'The principal ID of the user.' }))
      .exactOptional(),
    UserName: z
      .intersection(StringSchema, z.any().meta({ description: 'The name of the user.' }))
      .exactOptional(),
    UserType: z
      .intersection(StringSchema, z.any().meta({ description: 'The type of the user.' }))
      .exactOptional(),
  })
  .meta({ description: 'Contains information about the access keys.' })
  .meta({ ref: 'AccessKeyDetails' })

export type AccessKeyDetails = z.infer<typeof AccessKeyDetailsSchema>

export const OwnerSchema = z
  .object({
    Id: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The canonical user ID of the bucket owner. For information about locating your canonical user ID see <a href="https://docs.aws.amazon.com/general/latest/gr/acct-identifiers.html#FindingCanonicalId">Finding Your Account Canonical User ID.</a> ',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains information on the owner of the bucket.' })
  .meta({ ref: 'Owner' })

export type Owner = z.infer<typeof OwnerSchema>

export const TagSchema = z
  .object({
    Key: z
      .intersection(StringSchema, z.any().meta({ description: 'The EC2 instance tag key.' }))
      .exactOptional(),
    Value: z
      .intersection(StringSchema, z.any().meta({ description: 'The EC2 instance tag value.' }))
      .exactOptional(),
  })
  .meta({ description: 'Contains information about a tag associated with the EC2 instance.' })
  .meta({ ref: 'Tag' })

export type Tag = z.infer<typeof TagSchema>

export const TagsSchema = z.array(TagSchema).meta({ ref: 'Tags' })

export type Tags = z.infer<typeof TagsSchema>

export const DefaultServerSideEncryptionSchema = z
  .object({
    EncryptionType: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({ description: 'The type of encryption used for objects within the S3 bucket.' }),
      )
      .exactOptional(),
    KmsMasterKeyArn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the KMS encryption key. Only available if the bucket <code>EncryptionType</code> is <code>aws:kms</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Contains information on the server side encryption method used in the S3 bucket. See <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/serv-side-encryption.html">S3 Server-Side Encryption</a> for more information.',
  })
  .meta({ ref: 'DefaultServerSideEncryption' })

export type DefaultServerSideEncryption = z.infer<typeof DefaultServerSideEncryptionSchema>

export const AccessControlListSchema = z
  .object({
    AllowsPublicReadAccess: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'A value that indicates whether public read access for the bucket is enabled through an Access Control List (ACL).',
          }),
      )
      .exactOptional(),
    AllowsPublicWriteAccess: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'A value that indicates whether public write access for the bucket is enabled through an Access Control List (ACL).',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Contains information on the current access control policies for the bucket.',
  })
  .meta({ ref: 'AccessControlList' })

export type AccessControlList = z.infer<typeof AccessControlListSchema>

export const BucketPolicySchema = z
  .object({
    AllowsPublicReadAccess: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'A value that indicates whether public read access for the bucket is enabled through a bucket policy.',
          }),
      )
      .exactOptional(),
    AllowsPublicWriteAccess: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'A value that indicates whether public write access for the bucket is enabled through a bucket policy.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains information on the current bucket policies for the S3 bucket.' })
  .meta({ ref: 'BucketPolicy' })

export type BucketPolicy = z.infer<typeof BucketPolicySchema>

export const BlockPublicAccessSchema = z
  .object({
    IgnorePublicAcls: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'Indicates if S3 Block Public Access is set to <code>IgnorePublicAcls</code>.',
          }),
      )
      .exactOptional(),
    RestrictPublicBuckets: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'Indicates if S3 Block Public Access is set to <code>RestrictPublicBuckets</code>.',
          }),
      )
      .exactOptional(),
    BlockPublicAcls: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'Indicates if S3 Block Public Access is set to <code>BlockPublicAcls</code>.',
          }),
      )
      .exactOptional(),
    BlockPublicPolicy: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'Indicates if S3 Block Public Access is set to <code>BlockPublicPolicy</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Contains information on how the bucker owner\'s S3 Block Public Access settings are being applied to the S3 bucket. See <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/access-control-block-public-access.html">S3 Block Public Access</a> for more information. ',
  })
  .meta({ ref: 'BlockPublicAccess' })

export type BlockPublicAccess = z.infer<typeof BlockPublicAccessSchema>

export const BucketLevelPermissionsSchema = z
  .object({
    AccessControlList: z
      .intersection(
        AccessControlListSchema,
        z
          .any()
          .meta({
            description:
              'Contains information on how Access Control Policies are applied to the bucket.',
          }),
      )
      .exactOptional(),
    BucketPolicy: z
      .intersection(
        BucketPolicySchema,
        z
          .any()
          .meta({ description: 'Contains information on the bucket policies for the S3 bucket.' }),
      )
      .exactOptional(),
    BlockPublicAccess: z
      .intersection(
        BlockPublicAccessSchema,
        z
          .any()
          .meta({
            description:
              'Contains information on which account level S3 Block Public Access settings are applied to the S3 bucket.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Contains information about the bucket level permissions for the S3 bucket.',
  })
  .meta({ ref: 'BucketLevelPermissions' })

export type BucketLevelPermissions = z.infer<typeof BucketLevelPermissionsSchema>

export const AccountLevelPermissionsSchema = z
  .object({
    BlockPublicAccess: z
      .intersection(
        BlockPublicAccessSchema,
        z
          .any()
          .meta({
            description:
              "Describes the S3 Block Public Access settings of the bucket's parent account.",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Contains information about the account level permissions on the S3 bucket.',
  })
  .meta({ ref: 'AccountLevelPermissions' })

export type AccountLevelPermissions = z.infer<typeof AccountLevelPermissionsSchema>

export const PermissionConfigurationSchema = z
  .object({
    BucketLevelPermissions: z
      .intersection(
        BucketLevelPermissionsSchema,
        z
          .any()
          .meta({
            description:
              'Contains information about the bucket level permissions for the S3 bucket.',
          }),
      )
      .exactOptional(),
    AccountLevelPermissions: z
      .intersection(
        AccountLevelPermissionsSchema,
        z
          .any()
          .meta({
            description:
              'Contains information about the account level permissions on the S3 bucket.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Contains information about how permissions are configured for the S3 bucket.',
  })
  .meta({ ref: 'PermissionConfiguration' })

export type PermissionConfiguration = z.infer<typeof PermissionConfigurationSchema>

export const PublicAccessSchema = z
  .object({
    PermissionConfiguration: z
      .intersection(
        PermissionConfigurationSchema,
        z
          .any()
          .meta({
            description:
              'Contains information about how permissions are configured for the S3 bucket.',
          }),
      )
      .exactOptional(),
    EffectivePermission: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'Describes the effective permission on this bucket after factoring all attached policies.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes the public access policies that apply to the S3 bucket.' })
  .meta({ ref: 'PublicAccess' })

export type PublicAccess = z.infer<typeof PublicAccessSchema>

export const S3BucketDetailSchema = z
  .object({
    Arn: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the S3 bucket.' }),
      )
      .exactOptional(),
    Name: z
      .intersection(StringSchema, z.any().meta({ description: 'The name of the S3 bucket.' }))
      .exactOptional(),
    Type: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({ description: 'Describes whether the bucket is a source or destination bucket.' }),
      )
      .exactOptional(),
    CreatedAt: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The date and time the bucket was created at.' }),
      )
      .exactOptional(),
    Owner: z
      .intersection(OwnerSchema, z.any().meta({ description: 'The owner of the S3 bucket.' }))
      .exactOptional(),
    Tags: z
      .intersection(TagsSchema, z.any().meta({ description: 'All tags attached to the S3 bucket' }))
      .exactOptional(),
    DefaultServerSideEncryption: z
      .intersection(
        DefaultServerSideEncryptionSchema,
        z
          .any()
          .meta({
            description: 'Describes the server side encryption method used in the S3 bucket.',
          }),
      )
      .exactOptional(),
    PublicAccess: z
      .intersection(
        PublicAccessSchema,
        z
          .any()
          .meta({
            description: 'Describes the public access policies that apply to the S3 bucket.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains information on the S3 bucket.' })
  .meta({ ref: 'S3BucketDetail' })

export type S3BucketDetail = z.infer<typeof S3BucketDetailSchema>

export const S3BucketDetailsSchema = z.array(S3BucketDetailSchema).meta({ ref: 'S3BucketDetails' })

export type S3BucketDetails = z.infer<typeof S3BucketDetailsSchema>

export const IamInstanceProfileSchema = z
  .object({
    Arn: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The profile ARN of the EC2 instance.' }),
      )
      .exactOptional(),
    Id: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The profile ID of the EC2 instance.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains information about the EC2 instance profile.' })
  .meta({ ref: 'IamInstanceProfile' })

export type IamInstanceProfile = z.infer<typeof IamInstanceProfileSchema>

export const Ipv6AddressesSchema = z.array(StringSchema).meta({ ref: 'Ipv6Addresses' })

export type Ipv6Addresses = z.infer<typeof Ipv6AddressesSchema>

export const PrivateIpAddressDetailsSchema = z
  .object({
    PrivateDnsName: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The private DNS name of the EC2 instance.' }),
      )
      .exactOptional(),
    PrivateIpAddress: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The private IP address of the EC2 instance.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains other private IP address information of the EC2 instance.' })
  .meta({ ref: 'PrivateIpAddressDetails' })

export type PrivateIpAddressDetails = z.infer<typeof PrivateIpAddressDetailsSchema>

export const PrivateIpAddressesSchema = z
  .array(PrivateIpAddressDetailsSchema)
  .meta({ ref: 'PrivateIpAddresses' })

export type PrivateIpAddresses = z.infer<typeof PrivateIpAddressesSchema>

export const SecurityGroupSchema = z
  .object({
    GroupId: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The security group ID of the EC2 instance.' }),
      )
      .exactOptional(),
    GroupName: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The security group name of the EC2 instance.' }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Contains information about the security groups associated with the EC2 instance.',
  })
  .meta({ ref: 'SecurityGroup' })

export type SecurityGroup = z.infer<typeof SecurityGroupSchema>

export const SecurityGroupsSchema = z.array(SecurityGroupSchema).meta({ ref: 'SecurityGroups' })

export type SecurityGroups = z.infer<typeof SecurityGroupsSchema>

export const NetworkInterfaceSchema = z
  .object({
    Ipv6Addresses: z
      .intersection(
        Ipv6AddressesSchema,
        z.any().meta({ description: 'A list of IPv6 addresses for the EC2 instance.' }),
      )
      .exactOptional(),
    NetworkInterfaceId: z
      .intersection(StringSchema, z.any().meta({ description: 'The ID of the network interface.' }))
      .exactOptional(),
    PrivateDnsName: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The private DNS name of the EC2 instance.' }),
      )
      .exactOptional(),
    PrivateIpAddress: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The private IP address of the EC2 instance.' }),
      )
      .exactOptional(),
    PrivateIpAddresses: z
      .intersection(
        PrivateIpAddressesSchema,
        z.any().meta({ description: 'Other private IP address information of the EC2 instance.' }),
      )
      .exactOptional(),
    PublicDnsName: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The public DNS name of the EC2 instance.' }),
      )
      .exactOptional(),
    PublicIp: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The public IP address of the EC2 instance.' }),
      )
      .exactOptional(),
    SecurityGroups: z
      .intersection(
        SecurityGroupsSchema,
        z.any().meta({ description: 'The security groups associated with the EC2 instance.' }),
      )
      .exactOptional(),
    SubnetId: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The subnet ID of the EC2 instance.' }),
      )
      .exactOptional(),
    VpcId: z
      .intersection(StringSchema, z.any().meta({ description: 'The VPC ID of the EC2 instance.' }))
      .exactOptional(),
  })
  .meta({
    description: 'Contains information about the elastic network interface of the EC2 instance.',
  })
  .meta({ ref: 'NetworkInterface' })

export type NetworkInterface = z.infer<typeof NetworkInterfaceSchema>

export const NetworkInterfacesSchema = z
  .array(NetworkInterfaceSchema)
  .meta({ ref: 'NetworkInterfaces' })

export type NetworkInterfaces = z.infer<typeof NetworkInterfacesSchema>

export const ProductCodeSchema = z
  .object({
    Code: z
      .intersection(StringSchema, z.any().meta({ description: 'The product code information.' }))
      .exactOptional(),
    ProductType: z
      .intersection(StringSchema, z.any().meta({ description: 'The product code type.' }))
      .exactOptional(),
  })
  .meta({ description: 'Contains information about the product code for the EC2 instance.' })
  .meta({ ref: 'ProductCode' })

export type ProductCode = z.infer<typeof ProductCodeSchema>

export const ProductCodesSchema = z.array(ProductCodeSchema).meta({ ref: 'ProductCodes' })

export type ProductCodes = z.infer<typeof ProductCodesSchema>

export const InstanceDetailsSchema = z
  .object({
    AvailabilityZone: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The Availability Zone of the EC2 instance.' }),
      )
      .exactOptional(),
    IamInstanceProfile: z
      .intersection(
        IamInstanceProfileSchema,
        z.any().meta({ description: 'The profile information of the EC2 instance.' }),
      )
      .exactOptional(),
    ImageDescription: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The image description of the EC2 instance.' }),
      )
      .exactOptional(),
    ImageId: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The image ID of the EC2 instance.' }),
      )
      .exactOptional(),
    InstanceId: z
      .intersection(StringSchema, z.any().meta({ description: 'The ID of the EC2 instance.' }))
      .exactOptional(),
    InstanceState: z
      .intersection(StringSchema, z.any().meta({ description: 'The state of the EC2 instance.' }))
      .exactOptional(),
    InstanceType: z
      .intersection(StringSchema, z.any().meta({ description: 'The type of the EC2 instance.' }))
      .exactOptional(),
    OutpostArn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the Amazon Web Services Outpost. Only applicable to Amazon Web Services Outposts instances.',
          }),
      )
      .exactOptional(),
    LaunchTime: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The launch time of the EC2 instance.' }),
      )
      .exactOptional(),
    NetworkInterfaces: z
      .intersection(
        NetworkInterfacesSchema,
        z
          .any()
          .meta({ description: 'The elastic network interface information of the EC2 instance.' }),
      )
      .exactOptional(),
    Platform: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The platform of the EC2 instance.' }),
      )
      .exactOptional(),
    ProductCodes: z
      .intersection(
        ProductCodesSchema,
        z.any().meta({ description: 'The product code of the EC2 instance.' }),
      )
      .exactOptional(),
    Tags: z
      .intersection(TagsSchema, z.any().meta({ description: 'The tags of the EC2 instance.' }))
      .exactOptional(),
  })
  .meta({ description: 'Contains information about the details of an instance.' })
  .meta({ ref: 'InstanceDetails' })

export type InstanceDetails = z.infer<typeof InstanceDetailsSchema>

export const EksClusterDetailsSchema = z
  .object({
    Name: z
      .intersection(StringSchema, z.any().meta({ description: 'EKS cluster name.' }))
      .exactOptional(),
    Arn: z
      .intersection(StringSchema, z.any().meta({ description: 'EKS cluster ARN.' }))
      .exactOptional(),
    VpcId: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The VPC ID to which the EKS cluster is attached.' }),
      )
      .exactOptional(),
    Status: z
      .intersection(StringSchema, z.any().meta({ description: 'The EKS cluster status.' }))
      .exactOptional(),
    Tags: z
      .intersection(TagsSchema, z.any().meta({ description: 'The EKS cluster tags.' }))
      .exactOptional(),
    CreatedAt: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The timestamp when the EKS cluster was created.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Details about the EKS cluster involved in a Kubernetes finding.' })
  .meta({ ref: 'EksClusterDetails' })

export type EksClusterDetails = z.infer<typeof EksClusterDetailsSchema>

export const GroupsSchema = z.array(StringSchema).meta({ ref: 'Groups' })

export type Groups = z.infer<typeof GroupsSchema>

export const KubernetesUserDetailsSchema = z
  .object({
    Username: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The username of the user who called the Kubernetes API.' }),
      )
      .exactOptional(),
    Uid: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The user ID of the user who called the Kubernetes API.' }),
      )
      .exactOptional(),
    Groups: z
      .intersection(
        GroupsSchema,
        z
          .any()
          .meta({ description: 'The groups that include the user who called the Kubernetes API.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Details about the Kubernetes user involved in a Kubernetes finding.' })
  .meta({ ref: 'KubernetesUserDetails' })

export type KubernetesUserDetails = z.infer<typeof KubernetesUserDetailsSchema>

export const VolumeMountSchema = z
  .object({
    Name: z
      .intersection(StringSchema, z.any().meta({ description: 'Volume mount name.' }))
      .exactOptional(),
    MountPath: z
      .intersection(StringSchema, z.any().meta({ description: 'Volume mount path.' }))
      .exactOptional(),
  })
  .meta({ description: 'Container volume mount.' })
  .meta({ ref: 'VolumeMount' })

export type VolumeMount = z.infer<typeof VolumeMountSchema>

export const VolumeMountsSchema = z.array(VolumeMountSchema).meta({ ref: 'VolumeMounts' })

export type VolumeMounts = z.infer<typeof VolumeMountsSchema>

export const SecurityContextSchema = z
  .object({
    Privileged: z
      .intersection(
        BooleanSchema,
        z.any().meta({ description: 'Whether the container is privileged.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Container security context.' })
  .meta({ ref: 'SecurityContext' })

export type SecurityContext = z.infer<typeof SecurityContextSchema>

export const ContainerSchema = z
  .object({
    ContainerRuntime: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The container runtime (such as, Docker or containerd) used to run the container.',
          }),
      )
      .exactOptional(),
    Id: z
      .intersection(StringSchema, z.any().meta({ description: 'Container ID.' }))
      .exactOptional(),
    Name: z
      .intersection(StringSchema, z.any().meta({ description: 'Container name.' }))
      .exactOptional(),
    Image: z
      .intersection(StringSchema, z.any().meta({ description: 'Container image.' }))
      .exactOptional(),
    ImagePrefix: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'Part of the image name before the last slash. For example, imagePrefix for public.ecr.aws/amazonlinux/amazonlinux:latest would be public.ecr.aws/amazonlinux. If the image name is relative and does not have a slash, this field is empty.',
          }),
      )
      .exactOptional(),
    VolumeMounts: z
      .intersection(VolumeMountsSchema, z.any().meta({ description: 'Container volume mounts.' }))
      .exactOptional(),
    SecurityContext: z
      .intersection(
        SecurityContextSchema,
        z.any().meta({ description: 'Container security context.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Details of a container.' })
  .meta({ ref: 'Container' })

export type Container = z.infer<typeof ContainerSchema>

export const ContainersSchema = z.array(ContainerSchema).meta({ ref: 'Containers' })

export type Containers = z.infer<typeof ContainersSchema>

export const HostPathSchema = z
  .object({
    Path: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'Path of the file or directory on the host that the volume maps to.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Represents a pre-existing file or directory on the host machine that the volume maps to.',
  })
  .meta({ ref: 'HostPath' })

export type HostPath = z.infer<typeof HostPathSchema>

export const VolumeSchema = z
  .object({
    Name: z
      .intersection(StringSchema, z.any().meta({ description: 'Volume name.' }))
      .exactOptional(),
    HostPath: z
      .intersection(
        HostPathSchema,
        z
          .any()
          .meta({
            description:
              'Represents a pre-existing file or directory on the host machine that the volume maps to.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Volume used by the Kubernetes workload.' })
  .meta({ ref: 'Volume' })

export type Volume = z.infer<typeof VolumeSchema>

export const VolumesSchema = z.array(VolumeSchema).meta({ ref: 'Volumes' })

export type Volumes = z.infer<typeof VolumesSchema>

export const KubernetesWorkloadDetailsSchema = z
  .object({
    Name: z
      .intersection(StringSchema, z.any().meta({ description: 'Kubernetes workload name.' }))
      .exactOptional(),
    Type: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'Kubernetes workload type (e.g. Pod, Deployment, etc.).' }),
      )
      .exactOptional(),
    Uid: z
      .intersection(StringSchema, z.any().meta({ description: 'Kubernetes workload ID.' }))
      .exactOptional(),
    Namespace: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'Kubernetes namespace that the workload is part of.' }),
      )
      .exactOptional(),
    HostNetwork: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'Whether the hostNetwork flag is enabled for the pods included in the workload.',
          }),
      )
      .exactOptional(),
    Containers: z
      .intersection(
        ContainersSchema,
        z.any().meta({ description: 'Containers running as part of the Kubernetes workload.' }),
      )
      .exactOptional(),
    Volumes: z
      .intersection(
        VolumesSchema,
        z.any().meta({ description: 'Volumes used by the Kubernetes workload.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Details about the Kubernetes workload involved in a Kubernetes finding.' })
  .meta({ ref: 'KubernetesWorkloadDetails' })

export type KubernetesWorkloadDetails = z.infer<typeof KubernetesWorkloadDetailsSchema>

export const KubernetesDetailsSchema = z
  .object({
    KubernetesUserDetails: z
      .intersection(
        KubernetesUserDetailsSchema,
        z
          .any()
          .meta({
            description: 'Details about the Kubernetes user involved in a Kubernetes finding.',
          }),
      )
      .exactOptional(),
    KubernetesWorkloadDetails: z
      .intersection(
        KubernetesWorkloadDetailsSchema,
        z
          .any()
          .meta({
            description: 'Details about the Kubernetes workload involved in a Kubernetes finding.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Details about Kubernetes resources such as a Kubernetes user or workload resource involved in a Kubernetes finding.',
  })
  .meta({ ref: 'KubernetesDetails' })

export type KubernetesDetails = z.infer<typeof KubernetesDetailsSchema>

export const EbsVolumeDetailsSchema = z
  .object({
    ScannedVolumeDetails: z
      .intersection(
        VolumeDetailsSchema,
        z.any().meta({ description: 'List of EBS volumes that were scanned.' }),
      )
      .exactOptional(),
    SkippedVolumeDetails: z
      .intersection(
        VolumeDetailsSchema,
        z
          .any()
          .meta({ description: 'List of EBS volumes that were skipped from the malware scan.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains list of scanned and skipped EBS volumes with details.' })
  .meta({ ref: 'EbsVolumeDetails' })

export type EbsVolumeDetails = z.infer<typeof EbsVolumeDetailsSchema>

export const EcsTaskDetailsSchema = z
  .object({
    Arn: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the task.' }),
      )
      .exactOptional(),
    DefinitionArn: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The ARN of the task definition that creates the task.' }),
      )
      .exactOptional(),
    Version: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The version counter for the task.' }),
      )
      .exactOptional(),
    TaskCreatedAt: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The Unix timestamp for the time when the task was created.' }),
      )
      .exactOptional(),
    StartedAt: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The Unix timestamp for the time when the task started.' }),
      )
      .exactOptional(),
    StartedBy: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'Contains the tag specified when a task is started.' }),
      )
      .exactOptional(),
    Tags: z
      .intersection(TagsSchema, z.any().meta({ description: 'The tags of the ECS Task.' }))
      .exactOptional(),
    Volumes: z
      .intersection(
        VolumesSchema,
        z.any().meta({ description: 'The list of data volume definitions for the task.' }),
      )
      .exactOptional(),
    Containers: z
      .intersection(
        ContainersSchema,
        z.any().meta({ description: "The containers that's associated with the task." }),
      )
      .exactOptional(),
    Group: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({ description: "The name of the task group that's associated with the task." }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains information about the task in an ECS cluster.' })
  .meta({ ref: 'EcsTaskDetails' })

export type EcsTaskDetails = z.infer<typeof EcsTaskDetailsSchema>

export const EcsClusterDetailsSchema = z
  .object({
    Name: z
      .intersection(StringSchema, z.any().meta({ description: 'The name of the ECS Cluster.' }))
      .exactOptional(),
    Arn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({ description: 'The Amazon Resource Name (ARN) that identifies the cluster.' }),
      )
      .exactOptional(),
    Status: z
      .intersection(StringSchema, z.any().meta({ description: 'The status of the ECS cluster.' }))
      .exactOptional(),
    ActiveServicesCount: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              'The number of services that are running on the cluster in an ACTIVE state.',
          }),
      )
      .exactOptional(),
    RegisteredContainerInstancesCount: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({ description: 'The number of container instances registered into the cluster.' }),
      )
      .exactOptional(),
    RunningTasksCount: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description: 'The number of tasks in the cluster that are in the RUNNING state.',
          }),
      )
      .exactOptional(),
    Tags: z
      .intersection(TagsSchema, z.any().meta({ description: 'The tags of the ECS Cluster.' }))
      .exactOptional(),
    TaskDetails: z
      .intersection(
        EcsTaskDetailsSchema,
        z.any().meta({ description: 'Contains information about the details of the ECS Task.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains information about the details of the ECS Cluster.' })
  .meta({ ref: 'EcsClusterDetails' })

export type EcsClusterDetails = z.infer<typeof EcsClusterDetailsSchema>

export const RdsDbInstanceDetailsSchema = z
  .object({
    DbInstanceIdentifier: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The identifier associated to the database instance that was involved in the finding.',
          }),
      )
      .exactOptional(),
    Engine: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'The database engine of the database instance involved in the finding.',
          }),
      )
      .exactOptional(),
    EngineVersion: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'The version of the database engine that was involved in the finding.',
          }),
      )
      .exactOptional(),
    DbClusterIdentifier: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The identifier of the database cluster that contains the database instance ID involved in the finding.',
          }),
      )
      .exactOptional(),
    DbInstanceArn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) that identifies the database instance involved in the finding.',
          }),
      )
      .exactOptional(),
    Tags: z
      .intersection(
        TagsSchema,
        z
          .any()
          .meta({
            description: 'Instance tag key-value pairs associated with the database instance ID.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Contains information about the resource type <code>RDSDBInstance</code> involved in a GuardDuty finding.',
  })
  .meta({ ref: 'RdsDbInstanceDetails' })

export type RdsDbInstanceDetails = z.infer<typeof RdsDbInstanceDetailsSchema>

export const RdsDbUserDetailsSchema = z
  .object({
    User: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The user name used in the anomalous login attempt.' }),
      )
      .exactOptional(),
    Application: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The application name used in the anomalous login attempt.' }),
      )
      .exactOptional(),
    Database: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The name of the database instance involved in the anomalous login attempt.',
          }),
      )
      .exactOptional(),
    Ssl: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'The version of the Secure Socket Layer (SSL) used for the network.',
          }),
      )
      .exactOptional(),
    AuthMethod: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'The authentication method used by the user involved in the finding.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Contains information about the user and authentication details for a database instance involved in the finding.',
  })
  .meta({ ref: 'RdsDbUserDetails' })

export type RdsDbUserDetails = z.infer<typeof RdsDbUserDetailsSchema>

export const SubnetIdsSchema = z.array(StringSchema).meta({ ref: 'SubnetIds' })

export type SubnetIds = z.infer<typeof SubnetIdsSchema>

export const VpcConfigSchema = z
  .object({
    SubnetIds: z
      .intersection(
        SubnetIdsSchema,
        z
          .any()
          .meta({
            description:
              'The identifiers of the subnets that are associated with your Lambda function.',
          }),
      )
      .exactOptional(),
    VpcId: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The identifier of the Amazon Virtual Private Cloud.' }),
      )
      .exactOptional(),
    SecurityGroups: z
      .intersection(
        SecurityGroupsSchema,
        z
          .any()
          .meta({
            description: 'The identifier of the security group attached to the Lambda function.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Amazon Virtual Private Cloud configuration details associated with your Lambda function.',
  })
  .meta({ ref: 'VpcConfig' })

export type VpcConfig = z.infer<typeof VpcConfigSchema>

export const LambdaDetailsSchema = z
  .object({
    FunctionArn: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'Amazon Resource Name (ARN) of the Lambda function.' }),
      )
      .exactOptional(),
    FunctionName: z
      .intersection(StringSchema, z.any().meta({ description: 'Name of the Lambda function.' }))
      .exactOptional(),
    Description: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'Description of the Lambda function.' }),
      )
      .exactOptional(),
    LastModifiedAt: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'The timestamp when the Lambda function was last modified. This field is in the UTC date string format <code>(2023-03-22T19:37:20.168Z)</code>.',
          }),
      )
      .exactOptional(),
    RevisionId: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The revision ID of the Lambda function version.' }),
      )
      .exactOptional(),
    FunctionVersion: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The version of the Lambda function.' }),
      )
      .exactOptional(),
    Role: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The execution role of the Lambda function.' }),
      )
      .exactOptional(),
    VpcConfig: z
      .intersection(
        VpcConfigSchema,
        z
          .any()
          .meta({
            description:
              'Amazon Virtual Private Cloud configuration details associated with your Lambda function.',
          }),
      )
      .exactOptional(),
    Tags: z
      .intersection(
        TagsSchema,
        z
          .any()
          .meta({
            description:
              'A list of tags attached to this resource, listed in the format of <code>key</code>:<code>value</code> pair.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about the Lambda function involved in the finding.' })
  .meta({ ref: 'LambdaDetails' })

export type LambdaDetails = z.infer<typeof LambdaDetailsSchema>

export const ResourceSchema = z
  .object({
    AccessKeyDetails: z
      .intersection(
        AccessKeyDetailsSchema,
        z
          .any()
          .meta({
            description:
              'The IAM access key details (user information) of a user that engaged in the activity that prompted GuardDuty to generate a finding.',
          }),
      )
      .exactOptional(),
    S3BucketDetails: z
      .intersection(
        S3BucketDetailsSchema,
        z.any().meta({ description: 'Contains information on the S3 bucket.' }),
      )
      .exactOptional(),
    InstanceDetails: z
      .intersection(
        InstanceDetailsSchema,
        z
          .any()
          .meta({
            description:
              'The information about the EC2 instance associated with the activity that prompted GuardDuty to generate a finding.',
          }),
      )
      .exactOptional(),
    EksClusterDetails: z
      .intersection(
        EksClusterDetailsSchema,
        z
          .any()
          .meta({ description: 'Details about the EKS cluster involved in a Kubernetes finding.' }),
      )
      .exactOptional(),
    KubernetesDetails: z
      .intersection(
        KubernetesDetailsSchema,
        z
          .any()
          .meta({
            description:
              'Details about the Kubernetes user and workload involved in a Kubernetes finding.',
          }),
      )
      .exactOptional(),
    ResourceType: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The type of Amazon Web Services resource.' }),
      )
      .exactOptional(),
    EbsVolumeDetails: z
      .intersection(
        EbsVolumeDetailsSchema,
        z
          .any()
          .meta({ description: 'Contains list of scanned and skipped EBS volumes with details.' }),
      )
      .exactOptional(),
    EcsClusterDetails: z
      .intersection(
        EcsClusterDetailsSchema,
        z.any().meta({ description: 'Contains information about the details of the ECS Cluster.' }),
      )
      .exactOptional(),
    ContainerDetails: z.intersection(ContainerSchema, z.any()).exactOptional(),
    RdsDbInstanceDetails: z
      .intersection(
        RdsDbInstanceDetailsSchema,
        z
          .any()
          .meta({
            description:
              'Contains information about the database instance to which an anomalous login attempt was made.',
          }),
      )
      .exactOptional(),
    RdsDbUserDetails: z
      .intersection(
        RdsDbUserDetailsSchema,
        z
          .any()
          .meta({
            description:
              'Contains information about the user details through which anomalous login attempt was made.',
          }),
      )
      .exactOptional(),
    LambdaDetails: z
      .intersection(
        LambdaDetailsSchema,
        z
          .any()
          .meta({
            description:
              'Contains information about the Lambda function that was involved in a finding.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Contains information about the Amazon Web Services resource associated with the activity that prompted GuardDuty to generate a finding.',
  })
  .meta({ ref: 'Resource' })

export type Resource = z.infer<typeof ResourceSchema>

export const DomainDetailsSchema = z
  .object({
    Domain: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({ description: 'The domain information for the Amazon Web Services API call.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains information about the domain.' })
  .meta({ ref: 'DomainDetails' })

export type DomainDetails = z.infer<typeof DomainDetailsSchema>

export const CitySchema = z
  .object({
    CityName: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The city name of the remote IP address.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains information about the city associated with the IP address.' })
  .meta({ ref: 'City' })

export type City = z.infer<typeof CitySchema>

export const CountrySchema = z
  .object({
    CountryCode: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The country code of the remote IP address.' }),
      )
      .exactOptional(),
    CountryName: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The country name of the remote IP address.' }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Contains information about the country where the remote IP address is located.',
  })
  .meta({ ref: 'Country' })

export type Country = z.infer<typeof CountrySchema>

export const GeoLocationSchema = z
  .object({
    Lat: z
      .intersection(
        DoubleSchema,
        z.any().meta({ description: 'The latitude information of the remote IP address.' }),
      )
      .exactOptional(),
    Lon: z
      .intersection(
        DoubleSchema,
        z.any().meta({ description: 'The longitude information of the remote IP address.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains information about the location of the remote IP address.' })
  .meta({ ref: 'GeoLocation' })

export type GeoLocation = z.infer<typeof GeoLocationSchema>

export const OrganizationSchema = z
  .object({
    Asn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The Autonomous System Number (ASN) of the internet provider of the remote IP address.',
          }),
      )
      .exactOptional(),
    AsnOrg: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The organization that registered this ASN.' }),
      )
      .exactOptional(),
    Isp: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The ISP information for the internet provider.' }),
      )
      .exactOptional(),
    Org: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The name of the internet provider.' }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Contains information about the ISP organization of the remote IP address.',
  })
  .meta({ ref: 'Organization' })

export type Organization = z.infer<typeof OrganizationSchema>

export const RemoteIpDetailsSchema = z
  .object({
    City: z
      .intersection(
        CitySchema,
        z.any().meta({ description: 'The city information of the remote IP address.' }),
      )
      .exactOptional(),
    Country: z
      .intersection(
        CountrySchema,
        z.any().meta({ description: 'The country code of the remote IP address.' }),
      )
      .exactOptional(),
    GeoLocation: z
      .intersection(
        GeoLocationSchema,
        z.any().meta({ description: 'The location information of the remote IP address.' }),
      )
      .exactOptional(),
    IpAddressV4: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The IPv4 remote address of the connection.' }),
      )
      .exactOptional(),
    Organization: z
      .intersection(
        OrganizationSchema,
        z.any().meta({ description: 'The ISP organization information of the remote IP address.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains information about the remote IP address of the connection.' })
  .meta({ ref: 'RemoteIpDetails' })

export type RemoteIpDetails = z.infer<typeof RemoteIpDetailsSchema>

export const RemoteAccountDetailsSchema = z
  .object({
    AccountId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({ description: 'The Amazon Web Services account ID of the remote API caller.' }),
      )
      .exactOptional(),
    Affiliated: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'Details on whether the Amazon Web Services account of the remote API caller is related to your GuardDuty environment. If this value is <code>True</code> the API caller is affiliated to your account in some way. If it is <code>False</code> the API caller is from outside your environment.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Contains details about the remote Amazon Web Services account that made the API call.',
  })
  .meta({ ref: 'RemoteAccountDetails' })

export type RemoteAccountDetails = z.infer<typeof RemoteAccountDetailsSchema>

export const AffectedResourcesSchema = z
  .record(z.string(), StringSchema)
  .meta({ ref: 'AffectedResources' })

export type AffectedResources = z.infer<typeof AffectedResourcesSchema>

export const AwsApiCallActionSchema = z
  .object({
    Api: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The Amazon Web Services API name.' }),
      )
      .exactOptional(),
    CallerType: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The Amazon Web Services API caller type.' }),
      )
      .exactOptional(),
    DomainDetails: z
      .intersection(
        DomainDetailsSchema,
        z
          .any()
          .meta({ description: 'The domain information for the Amazon Web Services API call.' }),
      )
      .exactOptional(),
    ErrorCode: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({ description: 'The error code of the failed Amazon Web Services API action.' }),
      )
      .exactOptional(),
    UserAgent: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The agent through which the API request was made.' }),
      )
      .exactOptional(),
    RemoteIpDetails: z
      .intersection(
        RemoteIpDetailsSchema,
        z
          .any()
          .meta({
            description:
              'The remote IP information of the connection that initiated the Amazon Web Services API call.',
          }),
      )
      .exactOptional(),
    ServiceName: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({ description: 'The Amazon Web Services service name whose API was invoked.' }),
      )
      .exactOptional(),
    RemoteAccountDetails: z
      .intersection(
        RemoteAccountDetailsSchema,
        z
          .any()
          .meta({
            description:
              'The details of the Amazon Web Services account that made the API call. This field appears if the call was made from outside your account.',
          }),
      )
      .exactOptional(),
    AffectedResources: z
      .intersection(
        AffectedResourcesSchema,
        z
          .any()
          .meta({
            description:
              'The details of the Amazon Web Services account that made the API call. This field identifies the resources that were affected by this API call.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains information about the API action.' })
  .meta({ ref: 'AwsApiCallAction' })

export type AwsApiCallAction = z.infer<typeof AwsApiCallActionSchema>

export const DnsRequestActionSchema = z
  .object({
    Domain: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The domain information for the API request.' }),
      )
      .exactOptional(),
    Protocol: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The network connection protocol observed in the activity that prompted GuardDuty to generate the finding.',
          }),
      )
      .exactOptional(),
    Blocked: z
      .intersection(
        BooleanSchema,
        z.any().meta({ description: 'Indicates whether the targeted port is blocked.' }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Contains information about the DNS_REQUEST action described in this finding.',
  })
  .meta({ ref: 'DnsRequestAction' })

export type DnsRequestAction = z.infer<typeof DnsRequestActionSchema>

export const LocalPortDetailsSchema = z
  .object({
    Port: z
      .intersection(
        IntegerSchema,
        z.any().meta({ description: 'The port number of the local connection.' }),
      )
      .exactOptional(),
    PortName: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The port name of the local connection.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains information about the port for the local connection.' })
  .meta({ ref: 'LocalPortDetails' })

export type LocalPortDetails = z.infer<typeof LocalPortDetailsSchema>

export const LocalIpDetailsSchema = z
  .object({
    IpAddressV4: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The IPv4 local address of the connection.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains information about the local IP address of the connection.' })
  .meta({ ref: 'LocalIpDetails' })

export type LocalIpDetails = z.infer<typeof LocalIpDetailsSchema>

export const RemotePortDetailsSchema = z
  .object({
    Port: z
      .intersection(
        IntegerSchema,
        z.any().meta({ description: 'The port number of the remote connection.' }),
      )
      .exactOptional(),
    PortName: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The port name of the remote connection.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains information about the remote port.' })
  .meta({ ref: 'RemotePortDetails' })

export type RemotePortDetails = z.infer<typeof RemotePortDetailsSchema>

export const NetworkConnectionActionSchema = z
  .object({
    Blocked: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description: 'Indicates whether EC2 blocked the network connection to your instance.',
          }),
      )
      .exactOptional(),
    ConnectionDirection: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The network connection direction.' }),
      )
      .exactOptional(),
    LocalPortDetails: z
      .intersection(
        LocalPortDetailsSchema,
        z.any().meta({ description: 'The local port information of the connection.' }),
      )
      .exactOptional(),
    Protocol: z
      .intersection(StringSchema, z.any().meta({ description: 'The network connection protocol.' }))
      .exactOptional(),
    LocalIpDetails: z
      .intersection(
        LocalIpDetailsSchema,
        z.any().meta({ description: 'The local IP information of the connection.' }),
      )
      .exactOptional(),
    RemoteIpDetails: z
      .intersection(
        RemoteIpDetailsSchema,
        z.any().meta({ description: 'The remote IP information of the connection.' }),
      )
      .exactOptional(),
    RemotePortDetails: z
      .intersection(
        RemotePortDetailsSchema,
        z.any().meta({ description: 'The remote port information of the connection.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Contains information about the NETWORK_CONNECTION action described in the finding.',
  })
  .meta({ ref: 'NetworkConnectionAction' })

export type NetworkConnectionAction = z.infer<typeof NetworkConnectionActionSchema>

export const PortProbeDetailSchema = z
  .object({
    LocalPortDetails: z
      .intersection(
        LocalPortDetailsSchema,
        z.any().meta({ description: 'The local port information of the connection.' }),
      )
      .exactOptional(),
    LocalIpDetails: z
      .intersection(
        LocalIpDetailsSchema,
        z.any().meta({ description: 'The local IP information of the connection.' }),
      )
      .exactOptional(),
    RemoteIpDetails: z
      .intersection(
        RemoteIpDetailsSchema,
        z.any().meta({ description: 'The remote IP information of the connection.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains information about the port probe details.' })
  .meta({ ref: 'PortProbeDetail' })

export type PortProbeDetail = z.infer<typeof PortProbeDetailSchema>

export const PortProbeDetailsSchema = z
  .array(PortProbeDetailSchema)
  .meta({ ref: 'PortProbeDetails' })

export type PortProbeDetails = z.infer<typeof PortProbeDetailsSchema>

export const PortProbeActionSchema = z
  .object({
    Blocked: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'Indicates whether EC2 blocked the port probe to the instance, such as with an ACL.',
          }),
      )
      .exactOptional(),
    PortProbeDetails: z
      .intersection(
        PortProbeDetailsSchema,
        z.any().meta({ description: 'A list of objects related to port probe details.' }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Contains information about the PORT_PROBE action described in the finding.',
  })
  .meta({ ref: 'PortProbeAction' })

export type PortProbeAction = z.infer<typeof PortProbeActionSchema>

export const SourceIpsSchema = z.array(StringSchema).meta({ ref: 'SourceIps' })

export type SourceIps = z.infer<typeof SourceIpsSchema>

export const KubernetesApiCallActionSchema = z
  .object({
    RequestUri: z
      .intersection(StringSchema, z.any().meta({ description: 'The Kubernetes API request URI.' }))
      .exactOptional(),
    Verb: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The Kubernetes API request HTTP verb.' }),
      )
      .exactOptional(),
    SourceIps: z
      .intersection(
        SourceIpsSchema,
        z
          .any()
          .meta({
            description:
              'The IP of the Kubernetes API caller and the IPs of any proxies or load balancers between the caller and the API endpoint.',
          }),
      )
      .exactOptional(),
    UserAgent: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The user agent of the caller of the Kubernetes API.' }),
      )
      .exactOptional(),
    RemoteIpDetails: z.intersection(RemoteIpDetailsSchema, z.any()).exactOptional(),
    StatusCode: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description: 'The resulting HTTP response code of the Kubernetes API call action.',
          }),
      )
      .exactOptional(),
    Parameters: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'Parameters related to the Kubernetes API call action.' }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Information about the Kubernetes API call action described in this finding.',
  })
  .meta({ ref: 'KubernetesApiCallAction' })

export type KubernetesApiCallAction = z.infer<typeof KubernetesApiCallActionSchema>

export const LoginAttributeSchema = z
  .object({
    User: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'Indicates the user name which attempted to log in.' }),
      )
      .exactOptional(),
    Application: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'Indicates the application name used to attempt log in.' }),
      )
      .exactOptional(),
    FailedLoginAttempts: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              'Represents the sum of failed (unsuccessful) login attempts made to establish a connection to the database instance.',
          }),
      )
      .exactOptional(),
    SuccessfulLoginAttempts: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              'Represents the sum of successful connections (a correct combination of login attributes) made to the database instance by the actor.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about the login attempts.' })
  .meta({ ref: 'LoginAttribute' })

export type LoginAttribute = z.infer<typeof LoginAttributeSchema>

export const LoginAttributesSchema = z.array(LoginAttributeSchema).meta({ ref: 'LoginAttributes' })

export type LoginAttributes = z.infer<typeof LoginAttributesSchema>

export const RdsLoginAttemptActionSchema = z
  .object({
    RemoteIpDetails: z.intersection(RemoteIpDetailsSchema, z.any()).exactOptional(),
    LoginAttributes: z
      .intersection(
        LoginAttributesSchema,
        z.any().meta({ description: 'Indicates the login attributes used in the login attempt.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Indicates that a login attempt was made to the potentially compromised database from a remote IP address.',
  })
  .meta({ ref: 'RdsLoginAttemptAction' })

export type RdsLoginAttemptAction = z.infer<typeof RdsLoginAttemptActionSchema>

export const ActionSchema = z
  .object({
    ActionType: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The GuardDuty finding activity type.' }),
      )
      .exactOptional(),
    AwsApiCallAction: z
      .intersection(
        AwsApiCallActionSchema,
        z
          .any()
          .meta({
            description: 'Information about the AWS_API_CALL action described in this finding.',
          }),
      )
      .exactOptional(),
    DnsRequestAction: z
      .intersection(
        DnsRequestActionSchema,
        z
          .any()
          .meta({
            description: 'Information about the DNS_REQUEST action described in this finding.',
          }),
      )
      .exactOptional(),
    NetworkConnectionAction: z
      .intersection(
        NetworkConnectionActionSchema,
        z
          .any()
          .meta({
            description:
              'Information about the NETWORK_CONNECTION action described in this finding.',
          }),
      )
      .exactOptional(),
    PortProbeAction: z
      .intersection(
        PortProbeActionSchema,
        z
          .any()
          .meta({
            description: 'Information about the PORT_PROBE action described in this finding.',
          }),
      )
      .exactOptional(),
    KubernetesApiCallAction: z
      .intersection(
        KubernetesApiCallActionSchema,
        z
          .any()
          .meta({
            description:
              'Information about the Kubernetes API call action described in this finding.',
          }),
      )
      .exactOptional(),
    RdsLoginAttemptAction: z
      .intersection(
        RdsLoginAttemptActionSchema,
        z
          .any()
          .meta({
            description:
              'Information about <code>RDS_LOGIN_ATTEMPT</code> action described in this finding.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains information about actions.' })
  .meta({ ref: 'Action' })

export type Action = z.infer<typeof ActionSchema>

export const ThreatNamesSchema = z.array(StringSchema).meta({ ref: 'ThreatNames' })

export type ThreatNames = z.infer<typeof ThreatNamesSchema>

export const ThreatIntelligenceDetailSchema = z
  .object({
    ThreatListName: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'The name of the threat intelligence list that triggered the finding.',
          }),
      )
      .exactOptional(),
    ThreatNames: z
      .intersection(
        ThreatNamesSchema,
        z
          .any()
          .meta({
            description:
              'A list of names of the threats in the threat intelligence list that triggered the finding.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'An instance of a threat intelligence detail that constitutes evidence for the finding.',
  })
  .meta({ ref: 'ThreatIntelligenceDetail' })

export type ThreatIntelligenceDetail = z.infer<typeof ThreatIntelligenceDetailSchema>

export const ThreatIntelligenceDetailsSchema = z
  .array(ThreatIntelligenceDetailSchema)
  .meta({ ref: 'ThreatIntelligenceDetails' })

export type ThreatIntelligenceDetails = z.infer<typeof ThreatIntelligenceDetailsSchema>

export const EvidenceSchema = z
  .object({
    ThreatIntelligenceDetails: z
      .intersection(
        ThreatIntelligenceDetailsSchema,
        z
          .any()
          .meta({ description: 'A list of threat intelligence details related to the evidence.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains information about the reason that the finding was generated.' })
  .meta({ ref: 'Evidence' })

export type Evidence = z.infer<typeof EvidenceSchema>

export const ServiceAdditionalInfoSchema = z
  .object({
    Value: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({ description: 'This field specifies the value of the additional information.' }),
      )
      .exactOptional(),
    Type: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'Describes the type of the additional information.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Additional information about the generated finding.' })
  .meta({ ref: 'ServiceAdditionalInfo' })

export type ServiceAdditionalInfo = z.infer<typeof ServiceAdditionalInfoSchema>

export const SourcesSchema = z.array(StringSchema).meta({ ref: 'Sources' })

export type Sources = z.infer<typeof SourcesSchema>

export const ScannedItemCountSchema = z
  .object({
    TotalGb: z
      .intersection(
        IntegerSchema,
        z.any().meta({ description: 'Total GB of files scanned for malware.' }),
      )
      .exactOptional(),
    Files: z
      .intersection(IntegerSchema, z.any().meta({ description: 'Number of files scanned.' }))
      .exactOptional(),
    Volumes: z
      .intersection(
        IntegerSchema,
        z.any().meta({ description: 'Total number of scanned volumes.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Total number of scanned files.' })
  .meta({ ref: 'ScannedItemCount' })

export type ScannedItemCount = z.infer<typeof ScannedItemCountSchema>

export const ThreatsDetectedItemCountSchema = z
  .object({
    Files: z
      .intersection(IntegerSchema, z.any().meta({ description: 'Total number of infected files.' }))
      .exactOptional(),
  })
  .meta({ description: 'Contains total number of infected files.' })
  .meta({ ref: 'ThreatsDetectedItemCount' })

export type ThreatsDetectedItemCount = z.infer<typeof ThreatsDetectedItemCountSchema>

export const HighestSeverityThreatDetailsSchema = z
  .object({
    Severity: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'Severity level of the highest severity threat detected.' }),
      )
      .exactOptional(),
    ThreatName: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'Threat name of the highest severity threat detected as part of the malware scan.',
          }),
      )
      .exactOptional(),
    Count: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              'Total number of infected files with the highest severity threat detected.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Contains details of the highest severity threat detected during scan and number of infected files.',
  })
  .meta({ ref: 'HighestSeverityThreatDetails' })

export type HighestSeverityThreatDetails = z.infer<typeof HighestSeverityThreatDetailsSchema>

export const ScanFilePathSchema = z
  .object({
    FilePath: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The file path of the infected file.' }),
      )
      .exactOptional(),
    VolumeArn: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'EBS volume Arn details of the infected file.' }),
      )
      .exactOptional(),
    Hash: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The hash value of the infected file.' }),
      )
      .exactOptional(),
    FileName: z
      .intersection(StringSchema, z.any().meta({ description: 'File name of the infected file.' }))
      .exactOptional(),
  })
  .meta({ description: 'Contains details of infected file including name, file path and hash.' })
  .meta({ ref: 'ScanFilePath' })

export type ScanFilePath = z.infer<typeof ScanFilePathSchema>

export const FilePathsSchema = z.array(ScanFilePathSchema).meta({ ref: 'FilePaths' })

export type FilePaths = z.infer<typeof FilePathsSchema>

export const ScanThreatNameSchema = z
  .object({
    Name: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The name of the identified threat.' }),
      )
      .exactOptional(),
    Severity: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'Severity of threat identified as part of the malware scan.' }),
      )
      .exactOptional(),
    ItemCount: z
      .intersection(
        IntegerSchema,
        z.any().meta({ description: 'Total number of files infected with given threat.' }),
      )
      .exactOptional(),
    FilePaths: z
      .intersection(
        FilePathsSchema,
        z.any().meta({ description: 'List of infected files in EBS volume with details.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Contains files infected with the given threat providing details of malware name and severity.',
  })
  .meta({ ref: 'ScanThreatName' })

export type ScanThreatName = z.infer<typeof ScanThreatNameSchema>

export const ScanThreatNamesSchema = z.array(ScanThreatNameSchema).meta({ ref: 'ScanThreatNames' })

export type ScanThreatNames = z.infer<typeof ScanThreatNamesSchema>

export const ThreatDetectedByNameSchema = z
  .object({
    ItemCount: z
      .intersection(
        IntegerSchema,
        z.any().meta({ description: 'Total number of infected files identified.' }),
      )
      .exactOptional(),
    UniqueThreatNameCount: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              'Total number of unique threats by name identified, as part of the malware scan.',
          }),
      )
      .exactOptional(),
    Shortened: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'Flag to determine if the finding contains every single infected file-path and/or every threat.',
          }),
      )
      .exactOptional(),
    ThreatNames: z
      .intersection(
        ScanThreatNamesSchema,
        z
          .any()
          .meta({
            description: 'List of identified threats with details, organized by threat name.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains details about identified threats organized by threat name.' })
  .meta({ ref: 'ThreatDetectedByName' })

export type ThreatDetectedByName = z.infer<typeof ThreatDetectedByNameSchema>

export const ScanDetectionsSchema = z
  .object({
    ScannedItemCount: z
      .intersection(
        ScannedItemCountSchema,
        z.any().meta({ description: 'Total number of scanned files.' }),
      )
      .exactOptional(),
    ThreatsDetectedItemCount: z
      .intersection(
        ThreatsDetectedItemCountSchema,
        z.any().meta({ description: 'Total number of infected files.' }),
      )
      .exactOptional(),
    HighestSeverityThreatDetails: z
      .intersection(
        HighestSeverityThreatDetailsSchema,
        z
          .any()
          .meta({
            description:
              'Details of the highest severity threat detected during malware scan and number of infected files.',
          }),
      )
      .exactOptional(),
    ThreatDetectedByName: z
      .intersection(
        ThreatDetectedByNameSchema,
        z
          .any()
          .meta({
            description: 'Contains details about identified threats organized by threat name.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains a complete view providing malware scan result details.' })
  .meta({ ref: 'ScanDetections' })

export type ScanDetections = z.infer<typeof ScanDetectionsSchema>

export const EbsVolumeScanDetailsSchema = z
  .object({
    ScanId: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'Unique Id of the malware scan that generated the finding.' }),
      )
      .exactOptional(),
    ScanStartedAt: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'Returns the start date and time of the malware scan.' }),
      )
      .exactOptional(),
    ScanCompletedAt: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'Returns the completion date and time of the malware scan.' }),
      )
      .exactOptional(),
    TriggerFindingId: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'GuardDuty finding ID that triggered a malware scan.' }),
      )
      .exactOptional(),
    Sources: z
      .intersection(
        SourcesSchema,
        z
          .any()
          .meta({
            description: 'Contains list of threat intelligence sources used to detect threats.',
          }),
      )
      .exactOptional(),
    ScanDetections: z
      .intersection(
        ScanDetectionsSchema,
        z
          .any()
          .meta({ description: 'Contains a complete view providing malware scan result details.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains details from the malware scan that created a finding.' })
  .meta({ ref: 'EbsVolumeScanDetails' })

export type EbsVolumeScanDetails = z.infer<typeof EbsVolumeScanDetailsSchema>

export const LineageObjectSchema = z
  .object({
    StartTime: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The time when the process started. This is in UTC format.' }),
      )
      .exactOptional(),
    NamespacePid: z
      .intersection(
        IntegerSchema,
        z.any().meta({ description: 'The process ID of the child process.' }),
      )
      .exactOptional(),
    UserId: z
      .intersection(
        IntegerSchema,
        z.any().meta({ description: 'The user ID of the user that executed the process.' }),
      )
      .exactOptional(),
    Name: z
      .intersection(StringSchema, z.any().meta({ description: 'The name of the process.' }))
      .exactOptional(),
    Pid: z
      .intersection(IntegerSchema, z.any().meta({ description: 'The ID of the process.' }))
      .exactOptional(),
    Uuid: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The unique ID assigned to the process by GuardDuty.' }),
      )
      .exactOptional(),
    ExecutablePath: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The absolute path of the process executable file.' }),
      )
      .exactOptional(),
    Euid: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({ description: 'The effective user ID that was used to execute the process.' }),
      )
      .exactOptional(),
    ParentUuid: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The unique ID of the parent process. This ID is assigned to the parent process by GuardDuty.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about the runtime process details.' })
  .meta({ ref: 'LineageObject' })

export type LineageObject = z.infer<typeof LineageObjectSchema>

export const LineageSchema = z.array(LineageObjectSchema).meta({ ref: 'Lineage' })

export type Lineage = z.infer<typeof LineageSchema>

export const ProcessDetailsSchema = z
  .object({
    Name: z
      .intersection(StringSchema, z.any().meta({ description: 'The name of the process.' }))
      .exactOptional(),
    ExecutablePath: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The absolute path of the process executable file.' }),
      )
      .exactOptional(),
    ExecutableSha256: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The <code>SHA256</code> hash of the process executable.' }),
      )
      .exactOptional(),
    NamespacePid: z
      .intersection(IntegerSchema, z.any().meta({ description: 'The ID of the child process.' }))
      .exactOptional(),
    Pwd: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The present working directory of the process.' }),
      )
      .exactOptional(),
    Pid: z
      .intersection(IntegerSchema, z.any().meta({ description: 'The ID of the process.' }))
      .exactOptional(),
    StartTime: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The time when the process started. This is in UTC format.' }),
      )
      .exactOptional(),
    Uuid: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The unique ID assigned to the process by GuardDuty.' }),
      )
      .exactOptional(),
    ParentUuid: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The unique ID of the parent process. This ID is assigned to the parent process by GuardDuty.',
          }),
      )
      .exactOptional(),
    User: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The user that executed the process.' }),
      )
      .exactOptional(),
    UserId: z
      .intersection(
        IntegerSchema,
        z.any().meta({ description: 'The unique ID of the user that executed the process.' }),
      )
      .exactOptional(),
    Euid: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({ description: 'The effective user ID of the user that executed the process.' }),
      )
      .exactOptional(),
    Lineage: z
      .intersection(
        LineageSchema,
        z.any().meta({ description: "Information about the process's lineage." }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about the observed process.' })
  .meta({ ref: 'ProcessDetails' })

export type ProcessDetails = z.infer<typeof ProcessDetailsSchema>

export const FlagsListSchema = z.array(StringSchema).meta({ ref: 'FlagsList' })

export type FlagsList = z.infer<typeof FlagsListSchema>

export const MemoryRegionsListSchema = z.array(StringSchema).meta({ ref: 'MemoryRegionsList' })

export type MemoryRegionsList = z.infer<typeof MemoryRegionsListSchema>

export const RuntimeContextSchema = z
  .object({
    ModifyingProcess: z
      .intersection(
        ProcessDetailsSchema,
        z
          .any()
          .meta({
            description:
              'Information about the process that modified the current process. This is available for multiple finding types.',
          }),
      )
      .exactOptional(),
    ModifiedAt: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'The timestamp at which the process modified the current process. The timestamp is in UTC date string format.',
          }),
      )
      .exactOptional(),
    ScriptPath: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The path to the script that was executed.' }),
      )
      .exactOptional(),
    LibraryPath: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The path to the new library that was loaded.' }),
      )
      .exactOptional(),
    LdPreloadValue: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The value of the LD_PRELOAD environment variable.' }),
      )
      .exactOptional(),
    SocketPath: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The path to the docket socket that was accessed.' }),
      )
      .exactOptional(),
    RuncBinaryPath: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({ description: 'The path to the leveraged <code>runc</code> implementation.' }),
      )
      .exactOptional(),
    ReleaseAgentPath: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({ description: 'The path in the container that modified the release agent file.' }),
      )
      .exactOptional(),
    MountSource: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The path on the host that is mounted by the container.' }),
      )
      .exactOptional(),
    MountTarget: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({ description: 'The path in the container that is mapped to the host directory.' }),
      )
      .exactOptional(),
    FileSystemType: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'Represents the type of mounted fileSystem.' }),
      )
      .exactOptional(),
    Flags: z
      .intersection(
        FlagsListSchema,
        z
          .any()
          .meta({
            description:
              'Represents options that control the behavior of a runtime operation or action. For example, a filesystem mount operation may contain a read-only flag.',
          }),
      )
      .exactOptional(),
    ModuleName: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The name of the module loaded into the kernel.' }),
      )
      .exactOptional(),
    ModuleFilePath: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The path to the module loaded into the kernel.' }),
      )
      .exactOptional(),
    ModuleSha256: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The <code>SHA256</code> hash of the module.' }),
      )
      .exactOptional(),
    ShellHistoryFilePath: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The path to the modified shell history file.' }),
      )
      .exactOptional(),
    TargetProcess: z
      .intersection(
        ProcessDetailsSchema,
        z
          .any()
          .meta({
            description:
              'Information about the process that had its memory overwritten by the current process.',
          }),
      )
      .exactOptional(),
    AddressFamily: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'Represents the communication protocol associated with the address. For example, the address family <code>AF_INET</code> is used for IP version of 4 protocol.',
          }),
      )
      .exactOptional(),
    IanaProtocolNumber: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              'Specifies a particular protocol within the address family. Usually there is a single protocol in address families. For example, the address family <code>AF_INET</code> only has the IP protocol.',
          }),
      )
      .exactOptional(),
    MemoryRegions: z
      .intersection(
        MemoryRegionsListSchema,
        z
          .any()
          .meta({
            description:
              "Specifies the Region of a process's address space such as stack and heap.",
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Additional information about the suspicious activity.' })
  .meta({ ref: 'RuntimeContext' })

export type RuntimeContext = z.infer<typeof RuntimeContextSchema>

export const RuntimeDetailsSchema = z
  .object({
    Process: z
      .intersection(
        ProcessDetailsSchema,
        z.any().meta({ description: 'Information about the observed process.' }),
      )
      .exactOptional(),
    Context: z
      .intersection(
        RuntimeContextSchema,
        z.any().meta({ description: 'Additional information about the suspicious activity.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Information about the process and any required context values for a specific finding.',
  })
  .meta({ ref: 'RuntimeDetails' })

export type RuntimeDetails = z.infer<typeof RuntimeDetailsSchema>

export const ServiceSchema = z
  .object({
    Action: z
      .intersection(
        ActionSchema,
        z
          .any()
          .meta({ description: 'Information about the activity that is described in a finding.' }),
      )
      .exactOptional(),
    Evidence: z
      .intersection(
        EvidenceSchema,
        z.any().meta({ description: 'An evidence object associated with the service.' }),
      )
      .exactOptional(),
    Archived: z
      .intersection(
        BooleanSchema,
        z.any().meta({ description: 'Indicates whether this finding is archived.' }),
      )
      .exactOptional(),
    Count: z
      .intersection(
        IntegerSchema,
        z.any().meta({ description: 'The total count of the occurrences of this finding type.' }),
      )
      .exactOptional(),
    DetectorId: z
      .intersection(
        DetectorIdSchema,
        z.any().meta({ description: 'The detector ID for the GuardDuty service.' }),
      )
      .exactOptional(),
    EventFirstSeen: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The first-seen timestamp of the activity that prompted GuardDuty to generate this finding.',
          }),
      )
      .exactOptional(),
    EventLastSeen: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The last-seen timestamp of the activity that prompted GuardDuty to generate this finding.',
          }),
      )
      .exactOptional(),
    ResourceRole: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The resource role information for this finding.' }),
      )
      .exactOptional(),
    ServiceName: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The name of the Amazon Web Services service (GuardDuty) that generated a finding.',
          }),
      )
      .exactOptional(),
    UserFeedback: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'Feedback that was submitted about the finding.' }),
      )
      .exactOptional(),
    AdditionalInfo: z
      .intersection(
        ServiceAdditionalInfoSchema,
        z
          .any()
          .meta({ description: 'Contains additional information about the generated finding.' }),
      )
      .exactOptional(),
    FeatureName: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The name of the feature that generated a finding.' }),
      )
      .exactOptional(),
    EbsVolumeScanDetails: z
      .intersection(
        EbsVolumeScanDetailsSchema,
        z
          .any()
          .meta({ description: 'Returns details from the malware scan that created a finding.' }),
      )
      .exactOptional(),
    RuntimeDetails: z
      .intersection(
        RuntimeDetailsSchema,
        z
          .any()
          .meta({
            description:
              'Information about the process and any required context values for a specific finding',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains additional information about the generated finding.' })
  .meta({ ref: 'Service' })

export type Service = z.infer<typeof ServiceSchema>

export const FindingSchema = z
  .object({
    AccountId: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The ID of the account in which the finding was generated.' }),
    ),
    Arn: z.intersection(StringSchema, z.any().meta({ description: 'The ARN of the finding.' })),
    Confidence: z
      .intersection(
        DoubleSchema,
        z.any().meta({ description: 'The confidence score for the finding.' }),
      )
      .exactOptional(),
    CreatedAt: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The time and date when the finding was created.' }),
    ),
    Description: z
      .intersection(StringSchema, z.any().meta({ description: 'The description of the finding.' }))
      .exactOptional(),
    Id: z.intersection(StringSchema, z.any().meta({ description: 'The ID of the finding.' })),
    Partition: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The partition associated with the finding.' }),
      )
      .exactOptional(),
    Region: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The Region where the finding was generated.' }),
    ),
    Resource: z.intersection(ResourceSchema, z.any()),
    SchemaVersion: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The version of the schema used for the finding.' }),
    ),
    Service: z.intersection(ServiceSchema, z.any()).exactOptional(),
    Severity: z.intersection(
      DoubleSchema,
      z.any().meta({ description: 'The severity of the finding.' }),
    ),
    Title: z
      .intersection(StringSchema, z.any().meta({ description: 'The title of the finding.' }))
      .exactOptional(),
    Type: z.intersection(FindingTypeSchema, z.any().meta({ description: 'The type of finding.' })),
    UpdatedAt: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The time and date when the finding was last updated.' }),
    ),
  })
  .meta({
    description:
      'Contains information about the finding, which is generated when abnormal or suspicious activity is detected.',
  })
  .meta({ ref: 'Finding' })

export type Finding = z.infer<typeof FindingSchema>

export const FindingsSchema = z.array(FindingSchema).min(0).max(50).meta({ ref: 'Findings' })

export type Findings = z.infer<typeof FindingsSchema>

export const GetFindingsResponseSchema = z
  .object({
    Findings: z.intersection(FindingsSchema, z.any().meta({ description: 'A list of findings.' })),
  })
  .meta({ ref: 'GetFindingsResponse' })

export type GetFindingsResponse = z.infer<typeof GetFindingsResponseSchema>

export const CountBySeveritySchema = z
  .record(z.string(), IntegerSchema)
  .meta({ ref: 'CountBySeverity' })

export type CountBySeverity = z.infer<typeof CountBySeveritySchema>

export const FindingStatisticsSchema = z
  .object({
    CountBySeverity: z
      .intersection(
        CountBySeveritySchema,
        z
          .any()
          .meta({
            description: 'Represents a map of severity to count statistics for a set of findings.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains information about finding statistics.' })
  .meta({ ref: 'FindingStatistics' })

export type FindingStatistics = z.infer<typeof FindingStatisticsSchema>

export const GetFindingsStatisticsResponseSchema = z
  .object({
    FindingStatistics: z.intersection(
      FindingStatisticsSchema,
      z.any().meta({ description: 'The finding statistics object.' }),
    ),
  })
  .meta({ ref: 'GetFindingsStatisticsResponse' })

export type GetFindingsStatisticsResponse = z.infer<typeof GetFindingsStatisticsResponseSchema>

export const FindingStatisticTypeSchema = z
  .literal('COUNT_BY_SEVERITY')
  .meta({ ref: 'FindingStatisticType' })

export type FindingStatisticType = z.infer<typeof FindingStatisticTypeSchema>

export const NameSchema = z.string().min(1).max(300).meta({ ref: 'Name' })

export type Name = z.infer<typeof NameSchema>

export const IpSetFormatSchema = z
  .enum(['TXT', 'STIX', 'OTX_CSV', 'ALIEN_VAULT', 'PROOF_POINT', 'FIRE_EYE'])
  .meta({ ref: 'IpSetFormat' })

export type IpSetFormat = z.infer<typeof IpSetFormatSchema>

export const LocationSchema = z.string().min(1).max(300).meta({ ref: 'Location' })

export type Location = z.infer<typeof LocationSchema>

export const IpSetStatusSchema = z
  .enum(['INACTIVE', 'ACTIVATING', 'ACTIVE', 'DEACTIVATING', 'ERROR', 'DELETE_PENDING', 'DELETED'])
  .meta({ ref: 'IpSetStatus' })

export type IpSetStatus = z.infer<typeof IpSetStatusSchema>

export const GetIPSetResponseSchema = z
  .object({
    Name: z.intersection(
      NameSchema,
      z.any().meta({ description: 'The user-friendly name for the IPSet.' }),
    ),
    Format: z.intersection(
      IpSetFormatSchema,
      z.any().meta({ description: 'The format of the file that contains the IPSet.' }),
    ),
    Location: z.intersection(
      LocationSchema,
      z.any().meta({ description: 'The URI of the file that contains the IPSet.' }),
    ),
    Status: z.intersection(
      IpSetStatusSchema,
      z.any().meta({ description: 'The status of IPSet file that was uploaded.' }),
    ),
    Tags: z
      .intersection(TagMapSchema, z.any().meta({ description: 'The tags of the IPSet resource.' }))
      .exactOptional(),
  })
  .meta({ ref: 'GetIPSetResponse' })

export type GetIPSetResponse = z.infer<typeof GetIPSetResponseSchema>

export const GetInvitationsCountResponseSchema = z
  .object({
    InvitationsCount: z
      .intersection(
        IntegerSchema,
        z.any().meta({ description: 'The number of received invitations.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'GetInvitationsCountResponse' })

export type GetInvitationsCountResponse = z.infer<typeof GetInvitationsCountResponseSchema>

export const TagKeySchema = z
  .string()
  .regex(/^(?!aws:)[a-zA-Z+-=._:\/]+$/)
  .min(1)
  .max(128)
  .meta({ ref: 'TagKey' })

export type TagKey = z.infer<typeof TagKeySchema>

export const ScanConditionPairSchema = z
  .object({
    Key: z.intersection(
      TagKeySchema,
      z.any().meta({ description: 'Represents <i>key</i> <b/> in the map condition.' }),
    ),
    Value: z
      .intersection(
        TagValueSchema,
        z
          .any()
          .meta({
            description:
              'Represents optional <i>value</i> <b/> in the map condition. If not specified, only <i>key</i> <b/> will be matched.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Represents key, value pair to be matched against given resource property.',
  })
  .meta({ ref: 'ScanConditionPair' })

export type ScanConditionPair = z.infer<typeof ScanConditionPairSchema>

export const MapEqualsSchema = z.array(ScanConditionPairSchema).meta({ ref: 'MapEquals' })

export type MapEquals = z.infer<typeof MapEqualsSchema>

export const ScanConditionSchema = z
  .object({
    MapEquals: z.intersection(
      MapEqualsSchema,
      z
        .any()
        .meta({
          description:
            'Represents an <i>mapEqual</i> <b/> condition to be applied to a single field when triggering for malware scan.',
        }),
    ),
  })
  .meta({ description: 'Contains information about the condition.' })
  .meta({ ref: 'ScanCondition' })

export type ScanCondition = z.infer<typeof ScanConditionSchema>

export const ScanCriterionSchema = z
  .record(z.string(), ScanConditionSchema)
  .meta({
    description:
      'Represents a map of resource properties that match specified conditions and values when triggering malware scans.',
  })
  .meta({ ref: 'ScanCriterion' })

export type ScanCriterion = z.infer<typeof ScanCriterionSchema>

export const ScanResourceCriteriaSchema = z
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
  .meta({ ref: 'ScanResourceCriteria' })

export type ScanResourceCriteria = z.infer<typeof ScanResourceCriteriaSchema>

export const EbsSnapshotPreservationSchema = z
  .enum(['NO_RETENTION', 'RETENTION_WITH_FINDING'])
  .meta({ ref: 'EbsSnapshotPreservation' })

export type EbsSnapshotPreservation = z.infer<typeof EbsSnapshotPreservationSchema>

export const GetMalwareScanSettingsResponseSchema = z
  .object({
    ScanResourceCriteria: z
      .intersection(
        ScanResourceCriteriaSchema,
        z
          .any()
          .meta({
            description: 'Represents the criteria to be used in the filter for scanning resources.',
          }),
      )
      .exactOptional(),
    EbsSnapshotPreservation: z
      .intersection(
        EbsSnapshotPreservationSchema,
        z
          .any()
          .meta({
            description: 'An enum value representing possible snapshot preservation settings.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'GetMalwareScanSettingsResponse' })

export type GetMalwareScanSettingsResponse = z.infer<typeof GetMalwareScanSettingsResponseSchema>

export const MasterSchema = z
  .object({
    AccountId: z
      .intersection(
        AccountIdSchema,
        z.any().meta({ description: 'The ID of the account used as the administrator account.' }),
      )
      .exactOptional(),
    InvitationId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The value used to validate the administrator account to the member account.',
          }),
      )
      .exactOptional(),
    RelationshipStatus: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The status of the relationship between the administrator and member accounts.',
          }),
      )
      .exactOptional(),
    InvitedAt: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The timestamp when the invitation was sent.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains information about the administrator account and invitation.' })
  .meta({ ref: 'Master' })

export type Master = z.infer<typeof MasterSchema>

export const GetMasterAccountResponseSchema = z
  .object({
    Master: z.intersection(
      MasterSchema,
      z.any().meta({ description: 'The administrator account details.' }),
    ),
  })
  .meta({
    description: 'This output is deprecated, use GetAdministratorAccountResponse instead',
    deprecated: true,
  })
  .meta({ ref: 'GetMasterAccountResponse' })

export type GetMasterAccountResponse = z.infer<typeof GetMasterAccountResponseSchema>

export const MemberAdditionalConfigurationResultSchema = z
  .object({
    Name: z
      .intersection(
        OrgFeatureAdditionalConfigurationSchema,
        z
          .any()
          .meta({
            description:
              'Indicates the name of the additional configuration that is set for the member account.',
          }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        FeatureStatusSchema,
        z
          .any()
          .meta({
            description:
              'Indicates the status of the additional configuration that is set for the member account.',
          }),
      )
      .exactOptional(),
    UpdatedAt: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'The timestamp at which the additional configuration was set for the member account. This is in UTC format.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about the additional configuration for the member account.' })
  .meta({ ref: 'MemberAdditionalConfigurationResult' })

export type MemberAdditionalConfigurationResult = z.infer<
  typeof MemberAdditionalConfigurationResultSchema
>

export const MemberAdditionalConfigurationResultsSchema = z
  .array(MemberAdditionalConfigurationResultSchema)
  .meta({ ref: 'MemberAdditionalConfigurationResults' })

export type MemberAdditionalConfigurationResults = z.infer<
  typeof MemberAdditionalConfigurationResultsSchema
>

export const MemberFeaturesConfigurationResultSchema = z
  .object({
    Name: z
      .intersection(
        OrgFeatureSchema,
        z
          .any()
          .meta({
            description: 'Indicates the name of the feature that is enabled for the detector.',
          }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        FeatureStatusSchema,
        z
          .any()
          .meta({
            description: 'Indicates the status of the feature that is enabled for the detector.',
          }),
      )
      .exactOptional(),
    UpdatedAt: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The timestamp at which the feature object was updated.' }),
      )
      .exactOptional(),
    AdditionalConfiguration: z
      .intersection(
        MemberAdditionalConfigurationResultsSchema,
        z
          .any()
          .meta({
            description:
              'Indicates the additional configuration of the feature that is configured for the member account.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains information about the features for the member account.' })
  .meta({ ref: 'MemberFeaturesConfigurationResult' })

export type MemberFeaturesConfigurationResult = z.infer<
  typeof MemberFeaturesConfigurationResultSchema
>

export const MemberFeaturesConfigurationsResultsSchema = z
  .array(MemberFeaturesConfigurationResultSchema)
  .meta({ ref: 'MemberFeaturesConfigurationsResults' })

export type MemberFeaturesConfigurationsResults = z.infer<
  typeof MemberFeaturesConfigurationsResultsSchema
>

export const MemberDataSourceConfigurationSchema = z
  .object({
    AccountId: z.intersection(
      AccountIdSchema,
      z.any().meta({ description: 'The account ID for the member account.' }),
    ),
    DataSources: z
      .intersection(
        DataSourceConfigurationsResultSchema,
        z
          .any()
          .meta({
            description:
              'Contains information on the status of data sources for the account.This parameter is deprecated, use Features instead',
            deprecated: true,
          }),
      )
      .exactOptional(),
    Features: z
      .intersection(
        MemberFeaturesConfigurationsResultsSchema,
        z
          .any()
          .meta({
            description:
              'Contains information about the status of the features for the member account.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Contains information on which data sources are enabled for a member account.',
  })
  .meta({ ref: 'MemberDataSourceConfiguration' })

export type MemberDataSourceConfiguration = z.infer<typeof MemberDataSourceConfigurationSchema>

export const MemberDataSourceConfigurationsSchema = z
  .array(MemberDataSourceConfigurationSchema)
  .min(1)
  .max(50)
  .meta({ ref: 'MemberDataSourceConfigurations' })

export type MemberDataSourceConfigurations = z.infer<typeof MemberDataSourceConfigurationsSchema>

export const GetMemberDetectorsResponseSchema = z
  .object({
    MemberDataSourceConfigurations: z.intersection(
      MemberDataSourceConfigurationsSchema,
      z
        .any()
        .meta({
          description:
            'An object that describes which data sources are enabled for a member account.',
        }),
    ),
    UnprocessedAccounts: z.intersection(
      UnprocessedAccountsSchema,
      z
        .any()
        .meta({
          description:
            'A list of member account IDs that were unable to be processed along with an explanation for why they were not processed.',
        }),
    ),
  })
  .meta({ ref: 'GetMemberDetectorsResponse' })

export type GetMemberDetectorsResponse = z.infer<typeof GetMemberDetectorsResponseSchema>

export const MemberSchema = z
  .object({
    AccountId: z.intersection(
      AccountIdSchema,
      z.any().meta({ description: 'The ID of the member account.' }),
    ),
    DetectorId: z
      .intersection(
        DetectorIdSchema,
        z.any().meta({ description: 'The detector ID of the member account.' }),
      )
      .exactOptional(),
    MasterId: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The administrator account ID.' }),
    ),
    Email: z.intersection(
      EmailSchema,
      z.any().meta({ description: 'The email address of the member account.' }),
    ),
    RelationshipStatus: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description: 'The status of the relationship between the member and the administrator.',
        }),
    ),
    InvitedAt: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The timestamp when the invitation was sent.' }),
      )
      .exactOptional(),
    UpdatedAt: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The last-updated timestamp of the member.' }),
    ),
    AdministratorId: z
      .intersection(StringSchema, z.any().meta({ description: 'The administrator account ID.' }))
      .exactOptional(),
  })
  .meta({ description: 'Contains information about the member account. ' })
  .meta({ ref: 'Member' })

export type Member = z.infer<typeof MemberSchema>

export const MembersSchema = z.array(MemberSchema).min(0).max(50).meta({ ref: 'Members' })

export type Members = z.infer<typeof MembersSchema>

export const GetMembersResponseSchema = z
  .object({
    Members: z.intersection(MembersSchema, z.any().meta({ description: 'A list of members.' })),
    UnprocessedAccounts: z.intersection(
      UnprocessedAccountsSchema,
      z
        .any()
        .meta({
          description:
            'A list of objects that contain the unprocessed account and a result string that explains why it was unprocessed.',
        }),
    ),
  })
  .meta({ ref: 'GetMembersResponse' })

export type GetMembersResponse = z.infer<typeof GetMembersResponseSchema>

export const DataSourceFreeTrialSchema = z
  .object({
    FreeTrialDaysRemaining: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              'A value that specifies the number of days left to use each enabled data source.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Contains information about which data sources are enabled for the GuardDuty member account.',
  })
  .meta({ ref: 'DataSourceFreeTrial' })

export type DataSourceFreeTrial = z.infer<typeof DataSourceFreeTrialSchema>

export const KubernetesDataSourceFreeTrialSchema = z
  .object({
    AuditLogs: z
      .intersection(
        DataSourceFreeTrialSchema,
        z
          .any()
          .meta({
            description: 'Describes whether Kubernetes audit logs are enabled as a data source.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Provides details about the Kubernetes resources when it is enabled as a data source.',
  })
  .meta({ ref: 'KubernetesDataSourceFreeTrial' })

export type KubernetesDataSourceFreeTrial = z.infer<typeof KubernetesDataSourceFreeTrialSchema>

export const MalwareProtectionDataSourceFreeTrialSchema = z
  .object({
    ScanEc2InstanceWithFindings: z
      .intersection(
        DataSourceFreeTrialSchema,
        z
          .any()
          .meta({
            description:
              'Describes whether Malware Protection for EC2 instances with findings is enabled as a data source.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Provides details about Malware Protection when it is enabled as a data source.',
  })
  .meta({ ref: 'MalwareProtectionDataSourceFreeTrial' })

export type MalwareProtectionDataSourceFreeTrial = z.infer<
  typeof MalwareProtectionDataSourceFreeTrialSchema
>

export const DataSourcesFreeTrialSchema = z
  .object({
    CloudTrail: z
      .intersection(
        DataSourceFreeTrialSchema,
        z
          .any()
          .meta({
            description:
              'Describes whether any Amazon Web Services CloudTrail management event logs are enabled as data sources.',
          }),
      )
      .exactOptional(),
    DnsLogs: z
      .intersection(
        DataSourceFreeTrialSchema,
        z
          .any()
          .meta({ description: 'Describes whether any DNS logs are enabled as data sources.' }),
      )
      .exactOptional(),
    FlowLogs: z
      .intersection(
        DataSourceFreeTrialSchema,
        z
          .any()
          .meta({
            description: 'Describes whether any VPC Flow logs are enabled as data sources.',
          }),
      )
      .exactOptional(),
    S3Logs: z
      .intersection(
        DataSourceFreeTrialSchema,
        z
          .any()
          .meta({
            description: 'Describes whether any S3 data event logs are enabled as data sources.',
          }),
      )
      .exactOptional(),
    Kubernetes: z
      .intersection(
        KubernetesDataSourceFreeTrialSchema,
        z
          .any()
          .meta({
            description: 'Describes whether any Kubernetes logs are enabled as data sources.',
          }),
      )
      .exactOptional(),
    MalwareProtection: z
      .intersection(
        MalwareProtectionDataSourceFreeTrialSchema,
        z
          .any()
          .meta({
            description: 'Describes whether Malware Protection is enabled as a data source.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Contains information about which data sources are enabled for the GuardDuty member account.',
  })
  .meta({ ref: 'DataSourcesFreeTrial' })

export type DataSourcesFreeTrial = z.infer<typeof DataSourcesFreeTrialSchema>

export const FreeTrialFeatureResultSchema = z
  .enum([
    'FLOW_LOGS',
    'CLOUD_TRAIL',
    'DNS_LOGS',
    'S3_DATA_EVENTS',
    'EKS_AUDIT_LOGS',
    'EBS_MALWARE_PROTECTION',
    'RDS_LOGIN_EVENTS',
    'EKS_RUNTIME_MONITORING',
    'LAMBDA_NETWORK_LOGS',
  ])
  .meta({ ref: 'FreeTrialFeatureResult' })

export type FreeTrialFeatureResult = z.infer<typeof FreeTrialFeatureResultSchema>

export const FreeTrialFeatureConfigurationResultSchema = z
  .object({
    Name: z
      .intersection(
        FreeTrialFeatureResultSchema,
        z
          .any()
          .meta({ description: 'The name of the feature for which the free trial is configured.' }),
      )
      .exactOptional(),
    FreeTrialDaysRemaining: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({ description: 'The number of the remaining free trial days for the feature.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains information about the free trial period for a feature.' })
  .meta({ ref: 'FreeTrialFeatureConfigurationResult' })

export type FreeTrialFeatureConfigurationResult = z.infer<
  typeof FreeTrialFeatureConfigurationResultSchema
>

export const FreeTrialFeatureConfigurationsResultsSchema = z
  .array(FreeTrialFeatureConfigurationResultSchema)
  .meta({ ref: 'FreeTrialFeatureConfigurationsResults' })

export type FreeTrialFeatureConfigurationsResults = z.infer<
  typeof FreeTrialFeatureConfigurationsResultsSchema
>

export const AccountFreeTrialInfoSchema = z
  .object({
    AccountId: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The account identifier of the GuardDuty member account.' }),
      )
      .exactOptional(),
    DataSources: z
      .intersection(
        DataSourcesFreeTrialSchema,
        z
          .any()
          .meta({
            description:
              'Describes the data source enabled for the GuardDuty member account.This parameter is deprecated, use Features instead',
            deprecated: true,
          }),
      )
      .exactOptional(),
    Features: z
      .intersection(
        FreeTrialFeatureConfigurationsResultsSchema,
        z.any().meta({ description: 'A list of features enabled for the GuardDuty account.' }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Provides details of the GuardDuty member account that uses a free trial service.',
  })
  .meta({ ref: 'AccountFreeTrialInfo' })

export type AccountFreeTrialInfo = z.infer<typeof AccountFreeTrialInfoSchema>

export const AccountFreeTrialInfosSchema = z
  .array(AccountFreeTrialInfoSchema)
  .meta({ ref: 'AccountFreeTrialInfos' })

export type AccountFreeTrialInfos = z.infer<typeof AccountFreeTrialInfosSchema>

export const GetRemainingFreeTrialDaysResponseSchema = z
  .object({
    Accounts: z
      .intersection(
        AccountFreeTrialInfosSchema,
        z
          .any()
          .meta({
            description:
              'The member accounts which were included in a request and were processed successfully.',
          }),
      )
      .exactOptional(),
    UnprocessedAccounts: z
      .intersection(
        UnprocessedAccountsSchema,
        z
          .any()
          .meta({
            description:
              'The member account that was included in a request but for which the request could not be processed.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'GetRemainingFreeTrialDaysResponse' })

export type GetRemainingFreeTrialDaysResponse = z.infer<
  typeof GetRemainingFreeTrialDaysResponseSchema
>

export const ThreatIntelSetFormatSchema = z
  .enum(['TXT', 'STIX', 'OTX_CSV', 'ALIEN_VAULT', 'PROOF_POINT', 'FIRE_EYE'])
  .meta({ ref: 'ThreatIntelSetFormat' })

export type ThreatIntelSetFormat = z.infer<typeof ThreatIntelSetFormatSchema>

export const ThreatIntelSetStatusSchema = z
  .enum(['INACTIVE', 'ACTIVATING', 'ACTIVE', 'DEACTIVATING', 'ERROR', 'DELETE_PENDING', 'DELETED'])
  .meta({ ref: 'ThreatIntelSetStatus' })

export type ThreatIntelSetStatus = z.infer<typeof ThreatIntelSetStatusSchema>

export const GetThreatIntelSetResponseSchema = z
  .object({
    Name: z.intersection(
      NameSchema,
      z
        .any()
        .meta({
          description:
            'A user-friendly ThreatIntelSet name displayed in all findings that are generated by activity that involves IP addresses included in this ThreatIntelSet.',
        }),
    ),
    Format: z.intersection(
      ThreatIntelSetFormatSchema,
      z.any().meta({ description: 'The format of the threatIntelSet.' }),
    ),
    Location: z.intersection(
      LocationSchema,
      z.any().meta({ description: 'The URI of the file that contains the ThreatIntelSet. ' }),
    ),
    Status: z.intersection(
      ThreatIntelSetStatusSchema,
      z.any().meta({ description: 'The status of threatIntelSet file uploaded.' }),
    ),
    Tags: z
      .intersection(
        TagMapSchema,
        z.any().meta({ description: 'The tags of the threat list resource.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'GetThreatIntelSetResponse' })

export type GetThreatIntelSetResponse = z.infer<typeof GetThreatIntelSetResponseSchema>

export const TotalSchema = z
  .object({
    Amount: z
      .intersection(StringSchema, z.any().meta({ description: 'The total usage.' }))
      .exactOptional(),
    Unit: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The currency unit that the amount is given in.' }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Contains the total usage with the corresponding currency unit for that value.',
  })
  .meta({ ref: 'Total' })

export type Total = z.infer<typeof TotalSchema>

export const UsageAccountResultSchema = z
  .object({
    AccountId: z
      .intersection(
        AccountIdSchema,
        z.any().meta({ description: 'The Account ID that generated usage.' }),
      )
      .exactOptional(),
    Total: z
      .intersection(
        TotalSchema,
        z.any().meta({ description: 'Represents the total of usage for the Account ID.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains information on the total of usage based on account IDs.' })
  .meta({ ref: 'UsageAccountResult' })

export type UsageAccountResult = z.infer<typeof UsageAccountResultSchema>

export const UsageAccountResultListSchema = z
  .array(UsageAccountResultSchema)
  .meta({ ref: 'UsageAccountResultList' })

export type UsageAccountResultList = z.infer<typeof UsageAccountResultListSchema>

export const DataSourceSchema = z
  .enum([
    'FLOW_LOGS',
    'CLOUD_TRAIL',
    'DNS_LOGS',
    'S3_LOGS',
    'KUBERNETES_AUDIT_LOGS',
    'EC2_MALWARE_SCAN',
  ])
  .meta({ ref: 'DataSource' })

export type DataSource = z.infer<typeof DataSourceSchema>

export const UsageDataSourceResultSchema = z
  .object({
    DataSource: z
      .intersection(
        DataSourceSchema,
        z.any().meta({ description: 'The data source type that generated usage.' }),
      )
      .exactOptional(),
    Total: z
      .intersection(
        TotalSchema,
        z
          .any()
          .meta({ description: 'Represents the total of usage for the specified data source.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains information on the result of usage based on data source type.' })
  .meta({ ref: 'UsageDataSourceResult' })

export type UsageDataSourceResult = z.infer<typeof UsageDataSourceResultSchema>

export const UsageDataSourceResultListSchema = z
  .array(UsageDataSourceResultSchema)
  .meta({ ref: 'UsageDataSourceResultList' })

export type UsageDataSourceResultList = z.infer<typeof UsageDataSourceResultListSchema>

export const UsageResourceResultSchema = z
  .object({
    Resource: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The Amazon Web Services resource that generated usage.' }),
      )
      .exactOptional(),
    Total: z
      .intersection(
        TotalSchema,
        z
          .any()
          .meta({
            description: 'Represents the sum total of usage for the specified resource type.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Contains information on the sum of usage based on an Amazon Web Services resource.',
  })
  .meta({ ref: 'UsageResourceResult' })

export type UsageResourceResult = z.infer<typeof UsageResourceResultSchema>

export const UsageResourceResultListSchema = z
  .array(UsageResourceResultSchema)
  .meta({ ref: 'UsageResourceResultList' })

export type UsageResourceResultList = z.infer<typeof UsageResourceResultListSchema>

export const UsageFeatureSchema = z
  .enum([
    'FLOW_LOGS',
    'CLOUD_TRAIL',
    'DNS_LOGS',
    'S3_DATA_EVENTS',
    'EKS_AUDIT_LOGS',
    'EBS_MALWARE_PROTECTION',
    'RDS_LOGIN_EVENTS',
    'LAMBDA_NETWORK_LOGS',
    'EKS_RUNTIME_MONITORING',
  ])
  .meta({ ref: 'UsageFeature' })

export type UsageFeature = z.infer<typeof UsageFeatureSchema>

export const UsageFeatureResultSchema = z
  .object({
    Feature: z
      .intersection(
        UsageFeatureSchema,
        z.any().meta({ description: 'The feature that generated the usage cost.' }),
      )
      .exactOptional(),
    Total: z.intersection(TotalSchema, z.any()).exactOptional(),
  })
  .meta({
    description: 'Contains information about the result of the total usage based on the feature.',
  })
  .meta({ ref: 'UsageFeatureResult' })

export type UsageFeatureResult = z.infer<typeof UsageFeatureResultSchema>

export const UsageFeatureResultListSchema = z
  .array(UsageFeatureResultSchema)
  .meta({ ref: 'UsageFeatureResultList' })

export type UsageFeatureResultList = z.infer<typeof UsageFeatureResultListSchema>

export const UsageStatisticsSchema = z
  .object({
    SumByAccount: z
      .intersection(
        UsageAccountResultListSchema,
        z.any().meta({ description: 'The usage statistic sum organized by account ID.' }),
      )
      .exactOptional(),
    SumByDataSource: z
      .intersection(
        UsageDataSourceResultListSchema,
        z.any().meta({ description: 'The usage statistic sum organized by on data source.' }),
      )
      .exactOptional(),
    SumByResource: z
      .intersection(
        UsageResourceResultListSchema,
        z.any().meta({ description: 'The usage statistic sum organized by resource.' }),
      )
      .exactOptional(),
    TopResources: z
      .intersection(
        UsageResourceResultListSchema,
        z
          .any()
          .meta({
            description:
              'Lists the top 50 resources that have generated the most GuardDuty usage, in order from most to least expensive.',
          }),
      )
      .exactOptional(),
    SumByFeature: z
      .intersection(
        UsageFeatureResultListSchema,
        z.any().meta({ description: 'The usage statistic sum organized by feature.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Contains the result of GuardDuty usage. If a UsageStatisticType is provided the result for other types will be null. ',
  })
  .meta({ ref: 'UsageStatistics' })

export type UsageStatistics = z.infer<typeof UsageStatisticsSchema>

export const GetUsageStatisticsResponseSchema = z
  .object({
    UsageStatistics: z
      .intersection(
        UsageStatisticsSchema,
        z
          .any()
          .meta({
            description:
              'The usage statistics object. If a UsageStatisticType was provided, the objects representing other types will be null.',
          }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The pagination parameter to be used on the next list operation to retrieve more items.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'GetUsageStatisticsResponse' })

export type GetUsageStatisticsResponse = z.infer<typeof GetUsageStatisticsResponseSchema>

export const AccountIdsSchema = z.array(AccountIdSchema).min(1).max(50).meta({ ref: 'AccountIds' })

export type AccountIds = z.infer<typeof AccountIdsSchema>

export const DataSourceListSchema = z.array(DataSourceSchema).meta({ ref: 'DataSourceList' })

export type DataSourceList = z.infer<typeof DataSourceListSchema>

export const ResourceListSchema = z.array(StringSchema).meta({ ref: 'ResourceList' })

export type ResourceList = z.infer<typeof ResourceListSchema>

export const UsageFeatureListSchema = z.array(UsageFeatureSchema).meta({ ref: 'UsageFeatureList' })

export type UsageFeatureList = z.infer<typeof UsageFeatureListSchema>

export const InviteMembersResponseSchema = z
  .object({
    UnprocessedAccounts: z.intersection(
      UnprocessedAccountsSchema,
      z
        .any()
        .meta({
          description:
            'A list of objects that contain the unprocessed account and a result string that explains why it was unprocessed.',
        }),
    ),
  })
  .meta({ ref: 'InviteMembersResponse' })

export type InviteMembersResponse = z.infer<typeof InviteMembersResponseSchema>

export const AddonDetailsSchema = z
  .object({
    AddonVersion: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'Version of the installed EKS add-on.' }),
      )
      .exactOptional(),
    AddonStatus: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'Status of the installed EKS add-on.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about the installed EKS add-on (GuardDuty security agent).' })
  .meta({ ref: 'AddonDetails' })

export type AddonDetails = z.infer<typeof AddonDetailsSchema>

export const CoverageEksClusterDetailsSchema = z
  .object({
    ClusterName: z
      .intersection(StringSchema, z.any().meta({ description: 'Name of the EKS cluster.' }))
      .exactOptional(),
    CoveredNodes: z
      .intersection(
        LongSchema,
        z
          .any()
          .meta({
            description:
              'Represents the nodes within the EKS cluster that have a <code>HEALTHY</code> coverage status.',
          }),
      )
      .exactOptional(),
    CompatibleNodes: z
      .intersection(
        LongSchema,
        z
          .any()
          .meta({
            description: 'Represents all the nodes within the EKS cluster in your account.',
          }),
      )
      .exactOptional(),
    AddonDetails: z
      .intersection(
        AddonDetailsSchema,
        z.any().meta({ description: 'Information about the installed EKS add-on.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about the EKS cluster that has a coverage status.' })
  .meta({ ref: 'CoverageEksClusterDetails' })

export type CoverageEksClusterDetails = z.infer<typeof CoverageEksClusterDetailsSchema>

export const ResourceTypeSchema = z.literal('EKS').meta({ ref: 'ResourceType' })

export type ResourceType = z.infer<typeof ResourceTypeSchema>

export const CoverageResourceDetailsSchema = z
  .object({
    EksClusterDetails: z
      .intersection(
        CoverageEksClusterDetailsSchema,
        z.any().meta({ description: 'EKS cluster details involved in the coverage statistics.' }),
      )
      .exactOptional(),
    ResourceType: z
      .intersection(
        ResourceTypeSchema,
        z.any().meta({ description: 'The type of Amazon Web Services resource.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about the resource for each individual EKS cluster.' })
  .meta({ ref: 'CoverageResourceDetails' })

export type CoverageResourceDetails = z.infer<typeof CoverageResourceDetailsSchema>

export const CoverageStatusSchema = z.enum(['HEALTHY', 'UNHEALTHY']).meta({ ref: 'CoverageStatus' })

export type CoverageStatus = z.infer<typeof CoverageStatusSchema>

export const CoverageResourceSchema = z
  .object({
    ResourceId: z
      .intersection(StringSchema, z.any().meta({ description: 'The unique ID of the resource.' }))
      .exactOptional(),
    DetectorId: z
      .intersection(
        DetectorIdSchema,
        z
          .any()
          .meta({
            description: 'The unique ID of the GuardDuty detector associated with the resource.',
          }),
      )
      .exactOptional(),
    AccountId: z
      .intersection(
        AccountIdSchema,
        z.any().meta({ description: 'The unique ID of the Amazon Web Services account.' }),
      )
      .exactOptional(),
    ResourceDetails: z
      .intersection(
        CoverageResourceDetailsSchema,
        z
          .any()
          .meta({
            description:
              'Information about the resource for which the coverage statistics are retrieved.',
          }),
      )
      .exactOptional(),
    CoverageStatus: z
      .intersection(
        CoverageStatusSchema,
        z.any().meta({ description: 'Represents the status of the EKS cluster coverage.' }),
      )
      .exactOptional(),
    Issue: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'Represents the reason why a coverage status was <code>UNHEALTHY</code> for the EKS cluster.',
          }),
      )
      .exactOptional(),
    UpdatedAt: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'The timestamp at which the coverage details for the resource were last updated. This is in UTC format.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about the resource of the GuardDuty account.' })
  .meta({ ref: 'CoverageResource' })

export type CoverageResource = z.infer<typeof CoverageResourceSchema>

export const CoverageResourcesSchema = z
  .array(CoverageResourceSchema)
  .meta({ ref: 'CoverageResources' })

export type CoverageResources = z.infer<typeof CoverageResourcesSchema>

export const ListCoverageResponseSchema = z
  .object({
    Resources: z.intersection(
      CoverageResourcesSchema,
      z
        .any()
        .meta({
          description: 'A list of resources and their attributes providing cluster details.',
        }),
    ),
    NextToken: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The pagination parameter to be used on the next list operation to retrieve more items.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListCoverageResponse' })

export type ListCoverageResponse = z.infer<typeof ListCoverageResponseSchema>

export const CoverageSortKeySchema = z
  .enum(['ACCOUNT_ID', 'CLUSTER_NAME', 'COVERAGE_STATUS', 'ISSUE', 'ADDON_VERSION', 'UPDATED_AT'])
  .meta({ ref: 'CoverageSortKey' })

export type CoverageSortKey = z.infer<typeof CoverageSortKeySchema>

export const DetectorIdsSchema = z
  .array(DetectorIdSchema)
  .min(0)
  .max(50)
  .meta({ ref: 'DetectorIds' })

export type DetectorIds = z.infer<typeof DetectorIdsSchema>

export const ListDetectorsResponseSchema = z
  .object({
    DetectorIds: z.intersection(
      DetectorIdsSchema,
      z.any().meta({ description: 'A list of detector IDs.' }),
    ),
    NextToken: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The pagination parameter to be used on the next list operation to retrieve more items.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListDetectorsResponse' })

export type ListDetectorsResponse = z.infer<typeof ListDetectorsResponseSchema>

export const FilterNamesSchema = z
  .array(FilterNameSchema)
  .min(0)
  .max(50)
  .meta({ ref: 'FilterNames' })

export type FilterNames = z.infer<typeof FilterNamesSchema>

export const ListFiltersResponseSchema = z
  .object({
    FilterNames: z.intersection(
      FilterNamesSchema,
      z.any().meta({ description: 'A list of filter names.' }),
    ),
    NextToken: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The pagination parameter to be used on the next list operation to retrieve more items.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListFiltersResponse' })

export type ListFiltersResponse = z.infer<typeof ListFiltersResponseSchema>

export const FindingIdsSchema = z.array(FindingIdSchema).min(0).max(50).meta({ ref: 'FindingIds' })

export type FindingIds = z.infer<typeof FindingIdsSchema>

export const ListFindingsResponseSchema = z
  .object({
    FindingIds: z.intersection(
      FindingIdsSchema,
      z.any().meta({ description: "The IDs of the findings that you're listing." }),
    ),
    NextToken: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The pagination parameter to be used on the next list operation to retrieve more items.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListFindingsResponse' })

export type ListFindingsResponse = z.infer<typeof ListFindingsResponseSchema>

export const IpSetIdsSchema = z.array(StringSchema).min(0).max(50).meta({ ref: 'IpSetIds' })

export type IpSetIds = z.infer<typeof IpSetIdsSchema>

export const ListIPSetsResponseSchema = z
  .object({
    IpSetIds: z.intersection(
      IpSetIdsSchema,
      z.any().meta({ description: 'The IDs of the IPSet resources.' }),
    ),
    NextToken: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The pagination parameter to be used on the next list operation to retrieve more items.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListIPSetsResponse' })

export type ListIPSetsResponse = z.infer<typeof ListIPSetsResponseSchema>

export const InvitationSchema = z
  .object({
    AccountId: z
      .intersection(
        AccountIdSchema,
        z.any().meta({ description: 'The ID of the account that the invitation was sent from.' }),
      )
      .exactOptional(),
    InvitationId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The ID of the invitation. This value is used to validate the inviter account to the member account.',
          }),
      )
      .exactOptional(),
    RelationshipStatus: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'The status of the relationship between the inviter and invitee accounts.',
          }),
      )
      .exactOptional(),
    InvitedAt: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The timestamp when the invitation was sent.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains information about the invitation to become a member account.' })
  .meta({ ref: 'Invitation' })

export type Invitation = z.infer<typeof InvitationSchema>

export const InvitationsSchema = z
  .array(InvitationSchema)
  .min(0)
  .max(50)
  .meta({ ref: 'Invitations' })

export type Invitations = z.infer<typeof InvitationsSchema>

export const ListInvitationsResponseSchema = z
  .object({
    Invitations: z
      .intersection(
        InvitationsSchema,
        z.any().meta({ description: 'A list of invitation descriptions.' }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The pagination parameter to be used on the next list operation to retrieve more items.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListInvitationsResponse' })

export type ListInvitationsResponse = z.infer<typeof ListInvitationsResponseSchema>

export const ListMembersResponseSchema = z
  .object({
    Members: z
      .intersection(MembersSchema, z.any().meta({ description: 'A list of members.' }))
      .exactOptional(),
    NextToken: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The pagination parameter to be used on the next list operation to retrieve more items.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListMembersResponse' })

export type ListMembersResponse = z.infer<typeof ListMembersResponseSchema>

export const AdminStatusSchema = z
  .enum(['ENABLED', 'DISABLE_IN_PROGRESS'])
  .meta({ ref: 'AdminStatus' })

export type AdminStatus = z.infer<typeof AdminStatusSchema>

export const AdminAccountSchema = z
  .object({
    AdminAccountId: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The Amazon Web Services account ID for the account.' }),
      )
      .exactOptional(),
    AdminStatus: z
      .intersection(
        AdminStatusSchema,
        z
          .any()
          .meta({
            description: 'Indicates whether the account is enabled as the delegated administrator.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The account within the organization specified as the GuardDuty delegated administrator.',
  })
  .meta({ ref: 'AdminAccount' })

export type AdminAccount = z.infer<typeof AdminAccountSchema>

export const AdminAccountsSchema = z
  .array(AdminAccountSchema)
  .min(0)
  .max(1)
  .meta({ ref: 'AdminAccounts' })

export type AdminAccounts = z.infer<typeof AdminAccountsSchema>

export const ListOrganizationAdminAccountsResponseSchema = z
  .object({
    AdminAccounts: z
      .intersection(
        AdminAccountsSchema,
        z
          .any()
          .meta({
            description: 'A list of accounts configured as GuardDuty delegated administrators.',
          }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The pagination parameter to be used on the next list operation to retrieve more items.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListOrganizationAdminAccountsResponse' })

export type ListOrganizationAdminAccountsResponse = z.infer<
  typeof ListOrganizationAdminAccountsResponseSchema
>

export const DestinationSchema = z
  .object({
    DestinationId: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The unique ID of the publishing destination.' }),
    ),
    DestinationType: z.intersection(
      DestinationTypeSchema,
      z
        .any()
        .meta({
          description:
            'The type of resource used for the publishing destination. Currently, only Amazon S3 buckets are supported.',
        }),
    ),
    Status: z.intersection(
      PublishingStatusSchema,
      z.any().meta({ description: 'The status of the publishing destination.' }),
    ),
  })
  .meta({
    description:
      'Contains information about the publishing destination, including the ID, type, and status.',
  })
  .meta({ ref: 'Destination' })

export type Destination = z.infer<typeof DestinationSchema>

export const DestinationsSchema = z.array(DestinationSchema).meta({ ref: 'Destinations' })

export type Destinations = z.infer<typeof DestinationsSchema>

export const ListPublishingDestinationsResponseSchema = z
  .object({
    Destinations: z.intersection(
      DestinationsSchema,
      z
        .any()
        .meta({
          description:
            'A <code>Destinations</code> object that includes information about each publishing destination returned.',
        }),
    ),
    NextToken: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'A token to use for paginating results that are returned in the response. Set the value of this parameter to null for the first request to a list action. For subsequent calls, use the <code>NextToken</code> value returned from the previous request to continue listing results after the first page.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListPublishingDestinationsResponse' })

export type ListPublishingDestinationsResponse = z.infer<
  typeof ListPublishingDestinationsResponseSchema
>

export const ListTagsForResourceResponseSchema = z
  .object({
    Tags: z
      .intersection(
        TagMapSchema,
        z.any().meta({ description: 'The tags associated with the resource.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListTagsForResourceResponse' })

export type ListTagsForResourceResponse = z.infer<typeof ListTagsForResourceResponseSchema>

export const ThreatIntelSetIdsSchema = z
  .array(StringSchema)
  .min(0)
  .max(50)
  .meta({ ref: 'ThreatIntelSetIds' })

export type ThreatIntelSetIds = z.infer<typeof ThreatIntelSetIdsSchema>

export const ListThreatIntelSetsResponseSchema = z
  .object({
    ThreatIntelSetIds: z.intersection(
      ThreatIntelSetIdsSchema,
      z.any().meta({ description: 'The IDs of the ThreatIntelSet resources.' }),
    ),
    NextToken: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The pagination parameter to be used on the next list operation to retrieve more items.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListThreatIntelSetsResponse' })

export type ListThreatIntelSetsResponse = z.infer<typeof ListThreatIntelSetsResponseSchema>

export const StartMonitoringMembersResponseSchema = z
  .object({
    UnprocessedAccounts: z.intersection(
      UnprocessedAccountsSchema,
      z
        .any()
        .meta({
          description:
            'A list of objects that contain the unprocessed account and a result string that explains why it was unprocessed.',
        }),
    ),
  })
  .meta({ ref: 'StartMonitoringMembersResponse' })

export type StartMonitoringMembersResponse = z.infer<typeof StartMonitoringMembersResponseSchema>

export const StopMonitoringMembersResponseSchema = z
  .object({
    UnprocessedAccounts: z.intersection(
      UnprocessedAccountsSchema,
      z
        .any()
        .meta({
          description:
            'A list of objects that contain an accountId for each account that could not be processed, and a result string that indicates why the account was not processed. ',
        }),
    ),
  })
  .meta({ ref: 'StopMonitoringMembersResponse' })

export type StopMonitoringMembersResponse = z.infer<typeof StopMonitoringMembersResponseSchema>

export const TagResourceResponseSchema = z.object({}).meta({ ref: 'TagResourceResponse' })

export type TagResourceResponse = z.infer<typeof TagResourceResponseSchema>

export const UnarchiveFindingsResponseSchema = z
  .object({})
  .meta({ ref: 'UnarchiveFindingsResponse' })

export type UnarchiveFindingsResponse = z.infer<typeof UnarchiveFindingsResponseSchema>

export const UntagResourceResponseSchema = z.object({}).meta({ ref: 'UntagResourceResponse' })

export type UntagResourceResponse = z.infer<typeof UntagResourceResponseSchema>

export const UpdateDetectorResponseSchema = z.object({}).meta({ ref: 'UpdateDetectorResponse' })

export type UpdateDetectorResponse = z.infer<typeof UpdateDetectorResponseSchema>

export const UpdateFilterResponseSchema = z
  .object({
    Name: z.intersection(
      FilterNameSchema,
      z.any().meta({ description: 'The name of the filter.' }),
    ),
  })
  .meta({ ref: 'UpdateFilterResponse' })

export type UpdateFilterResponse = z.infer<typeof UpdateFilterResponseSchema>

export const UpdateFindingsFeedbackResponseSchema = z
  .object({})
  .meta({ ref: 'UpdateFindingsFeedbackResponse' })

export type UpdateFindingsFeedbackResponse = z.infer<typeof UpdateFindingsFeedbackResponseSchema>

export const UpdateIPSetResponseSchema = z.object({}).meta({ ref: 'UpdateIPSetResponse' })

export type UpdateIPSetResponse = z.infer<typeof UpdateIPSetResponseSchema>

export const UpdateMalwareScanSettingsResponseSchema = z
  .object({})
  .meta({ ref: 'UpdateMalwareScanSettingsResponse' })

export type UpdateMalwareScanSettingsResponse = z.infer<
  typeof UpdateMalwareScanSettingsResponseSchema
>

export const UpdateMemberDetectorsResponseSchema = z
  .object({
    UnprocessedAccounts: z.intersection(
      UnprocessedAccountsSchema,
      z
        .any()
        .meta({
          description:
            'A list of member account IDs that were unable to be processed along with an explanation for why they were not processed.',
        }),
    ),
  })
  .meta({ ref: 'UpdateMemberDetectorsResponse' })

export type UpdateMemberDetectorsResponse = z.infer<typeof UpdateMemberDetectorsResponseSchema>

export const MemberAdditionalConfigurationSchema = z
  .object({
    Name: z
      .intersection(
        OrgFeatureAdditionalConfigurationSchema,
        z.any().meta({ description: 'Name of the additional configuration.' }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        FeatureStatusSchema,
        z.any().meta({ description: 'Status of the additional configuration.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about the additional configuration for the member account.' })
  .meta({ ref: 'MemberAdditionalConfiguration' })

export type MemberAdditionalConfiguration = z.infer<typeof MemberAdditionalConfigurationSchema>

export const MemberAdditionalConfigurationsSchema = z
  .array(MemberAdditionalConfigurationSchema)
  .meta({ ref: 'MemberAdditionalConfigurations' })

export type MemberAdditionalConfigurations = z.infer<typeof MemberAdditionalConfigurationsSchema>

export const MemberFeaturesConfigurationSchema = z
  .object({
    Name: z
      .intersection(OrgFeatureSchema, z.any().meta({ description: 'The name of the feature.' }))
      .exactOptional(),
    Status: z
      .intersection(
        FeatureStatusSchema,
        z.any().meta({ description: 'The status of the feature.' }),
      )
      .exactOptional(),
    AdditionalConfiguration: z
      .intersection(
        MemberAdditionalConfigurationsSchema,
        z
          .any()
          .meta({ description: 'Additional configuration of the feature for the member account.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains information about the features for the member account.' })
  .meta({ ref: 'MemberFeaturesConfiguration' })

export type MemberFeaturesConfiguration = z.infer<typeof MemberFeaturesConfigurationSchema>

export const UpdateOrganizationConfigurationResponseSchema = z
  .object({})
  .meta({ ref: 'UpdateOrganizationConfigurationResponse' })

export type UpdateOrganizationConfigurationResponse = z.infer<
  typeof UpdateOrganizationConfigurationResponseSchema
>

export const OrganizationS3LogsConfigurationSchema = z
  .object({
    AutoEnable: z.intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            'A value that contains information on whether S3 data event logs will be enabled automatically as a data source for the organization.',
        }),
    ),
  })
  .meta({
    description:
      'Describes whether S3 data event logs will be automatically enabled for new members of the organization.',
  })
  .meta({ ref: 'OrganizationS3LogsConfiguration' })

export type OrganizationS3LogsConfiguration = z.infer<typeof OrganizationS3LogsConfigurationSchema>

export const OrganizationKubernetesAuditLogsConfigurationSchema = z
  .object({
    AutoEnable: z.intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            'A value that contains information on whether Kubernetes audit logs should be enabled automatically as a data source for the organization.',
        }),
    ),
  })
  .meta({ description: 'Organization-wide Kubernetes audit logs configuration.' })
  .meta({ ref: 'OrganizationKubernetesAuditLogsConfiguration' })

export type OrganizationKubernetesAuditLogsConfiguration = z.infer<
  typeof OrganizationKubernetesAuditLogsConfigurationSchema
>

export const OrganizationKubernetesConfigurationSchema = z
  .object({
    AuditLogs: z.intersection(
      OrganizationKubernetesAuditLogsConfigurationSchema,
      z
        .any()
        .meta({
          description:
            'Whether Kubernetes audit logs data source should be auto-enabled for new members joining the organization.',
        }),
    ),
  })
  .meta({ description: 'Organization-wide Kubernetes data sources configurations.' })
  .meta({ ref: 'OrganizationKubernetesConfiguration' })

export type OrganizationKubernetesConfiguration = z.infer<
  typeof OrganizationKubernetesConfigurationSchema
>

export const OrganizationEbsVolumesSchema = z
  .object({
    AutoEnable: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'Whether scanning EBS volumes should be auto-enabled for new members joining the organization.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Organization-wide EBS volumes scan configuration.' })
  .meta({ ref: 'OrganizationEbsVolumes' })

export type OrganizationEbsVolumes = z.infer<typeof OrganizationEbsVolumesSchema>

export const OrganizationScanEc2InstanceWithFindingsSchema = z
  .object({
    EbsVolumes: z
      .intersection(
        OrganizationEbsVolumesSchema,
        z
          .any()
          .meta({
            description:
              'Whether scanning EBS volumes should be auto-enabled for new members joining the organization.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Organization-wide EC2 instances with findings scan configuration.' })
  .meta({ ref: 'OrganizationScanEc2InstanceWithFindings' })

export type OrganizationScanEc2InstanceWithFindings = z.infer<
  typeof OrganizationScanEc2InstanceWithFindingsSchema
>

export const OrganizationMalwareProtectionConfigurationSchema = z
  .object({
    ScanEc2InstanceWithFindings: z
      .intersection(
        OrganizationScanEc2InstanceWithFindingsSchema,
        z
          .any()
          .meta({
            description:
              'Whether Malware Protection for EC2 instances with findings should be auto-enabled for new members joining the organization.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Organization-wide Malware Protection configurations.' })
  .meta({ ref: 'OrganizationMalwareProtectionConfiguration' })

export type OrganizationMalwareProtectionConfiguration = z.infer<
  typeof OrganizationMalwareProtectionConfigurationSchema
>

export const OrganizationAdditionalConfigurationSchema = z
  .object({
    Name: z
      .intersection(
        OrgFeatureAdditionalConfigurationSchema,
        z
          .any()
          .meta({
            description:
              'The name of the additional configuration that will be configured for the organization.',
          }),
      )
      .exactOptional(),
    AutoEnable: z
      .intersection(
        OrgFeatureStatusSchema,
        z
          .any()
          .meta({
            description:
              'The status of the additional configuration that will be configured for the organization.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A list of additional configurations which will be configured for the organization.',
  })
  .meta({ ref: 'OrganizationAdditionalConfiguration' })

export type OrganizationAdditionalConfiguration = z.infer<
  typeof OrganizationAdditionalConfigurationSchema
>

export const OrganizationAdditionalConfigurationsSchema = z
  .array(OrganizationAdditionalConfigurationSchema)
  .meta({ ref: 'OrganizationAdditionalConfigurations' })

export type OrganizationAdditionalConfigurations = z.infer<
  typeof OrganizationAdditionalConfigurationsSchema
>

export const OrganizationFeatureConfigurationSchema = z
  .object({
    Name: z
      .intersection(
        OrgFeatureSchema,
        z
          .any()
          .meta({
            description: 'The name of the feature that will be configured for the organization.',
          }),
      )
      .exactOptional(),
    AutoEnable: z
      .intersection(
        OrgFeatureStatusSchema,
        z
          .any()
          .meta({
            description: 'The status of the feature that will be configured for the organization.',
          }),
      )
      .exactOptional(),
    AdditionalConfiguration: z
      .intersection(
        OrganizationAdditionalConfigurationsSchema,
        z
          .any()
          .meta({
            description: 'The additional information that will be configured for the organization.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A list of features which will be configured for the organization.' })
  .meta({ ref: 'OrganizationFeatureConfiguration' })

export type OrganizationFeatureConfiguration = z.infer<
  typeof OrganizationFeatureConfigurationSchema
>

export const UpdatePublishingDestinationResponseSchema = z
  .object({})
  .meta({ ref: 'UpdatePublishingDestinationResponse' })

export type UpdatePublishingDestinationResponse = z.infer<
  typeof UpdatePublishingDestinationResponseSchema
>

export const UpdateThreatIntelSetResponseSchema = z
  .object({})
  .meta({ ref: 'UpdateThreatIntelSetResponse' })

export type UpdateThreatIntelSetResponse = z.infer<typeof UpdateThreatIntelSetResponseSchema>

export const AcceptAdministratorInvitationRequestSchema = z
  .object({
    AdministratorId: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            "The account ID of the GuardDuty administrator account whose invitation you're accepting.",
        }),
    ),
    InvitationId: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The value that is used to validate the administrator account to the member account.',
        }),
    ),
  })
  .meta({ ref: 'AcceptAdministratorInvitationRequest' })

export type AcceptAdministratorInvitationRequest = z.infer<
  typeof AcceptAdministratorInvitationRequestSchema
>

export const AcceptInvitationRequestSchema = z
  .object({
    MasterId: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            "The account ID of the GuardDuty administrator account whose invitation you're accepting.",
        }),
    ),
    InvitationId: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The value that is used to validate the administrator account to the member account.',
        }),
    ),
  })
  .meta({
    description: 'This input is deprecated, use AcceptAdministratorInvitationRequest instead',
    deprecated: true,
  })
  .meta({ ref: 'AcceptInvitationRequest' })

export type AcceptInvitationRequest = z.infer<typeof AcceptInvitationRequestSchema>

export const AccountDetailsSchema = z
  .array(AccountDetailSchema)
  .min(1)
  .max(50)
  .meta({ ref: 'AccountDetails' })

export type AccountDetails = z.infer<typeof AccountDetailsSchema>

export const ArchiveFindingsRequestSchema = z
  .object({
    FindingIds: z.intersection(
      FindingIdsSchema,
      z.any().meta({ description: 'The IDs of the findings that you want to archive.' }),
    ),
  })
  .meta({ ref: 'ArchiveFindingsRequest' })

export type ArchiveFindingsRequest = z.infer<typeof ArchiveFindingsRequestSchema>

export const ClientTokenSchema = z.string().min(0).max(64).meta({ ref: 'ClientToken' })

export type ClientToken = z.infer<typeof ClientTokenSchema>

export const CoverageFilterCriteriaSchema = z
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
  .meta({ ref: 'CoverageFilterCriteria' })

export type CoverageFilterCriteria = z.infer<typeof CoverageFilterCriteriaSchema>

export const CoverageSortCriteriaSchema = z
  .object({
    AttributeName: z
      .intersection(
        CoverageSortKeySchema,
        z
          .any()
          .meta({ description: 'Represents the field name used to sort the coverage details.' }),
      )
      .exactOptional(),
    OrderBy: z
      .intersection(
        OrderBySchema,
        z
          .any()
          .meta({ description: 'The order in which the sorted findings are to be displayed.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about the sorting criteria used in the coverage statistics.' })
  .meta({ ref: 'CoverageSortCriteria' })

export type CoverageSortCriteria = z.infer<typeof CoverageSortCriteriaSchema>

export const CoverageStatisticsTypeListSchema = z
  .array(CoverageStatisticsTypeSchema)
  .meta({ ref: 'CoverageStatisticsTypeList' })

export type CoverageStatisticsTypeList = z.infer<typeof CoverageStatisticsTypeListSchema>

export const DataSourceConfigurationsSchema = z
  .object({
    S3Logs: z
      .intersection(
        S3LogsConfigurationSchema,
        z
          .any()
          .meta({
            description: 'Describes whether S3 data event logs are enabled as a data source.',
          }),
      )
      .exactOptional(),
    Kubernetes: z
      .intersection(
        KubernetesConfigurationSchema,
        z
          .any()
          .meta({
            description: 'Describes whether any Kubernetes logs are enabled as data sources.',
          }),
      )
      .exactOptional(),
    MalwareProtection: z
      .intersection(
        MalwareProtectionConfigurationSchema,
        z
          .any()
          .meta({
            description: 'Describes whether Malware Protection is enabled as a data source.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains information about which data sources are enabled.' })
  .meta({ ref: 'DataSourceConfigurations' })

export type DataSourceConfigurations = z.infer<typeof DataSourceConfigurationsSchema>

export const DetectorFeatureConfigurationsSchema = z
  .array(DetectorFeatureConfigurationSchema)
  .meta({ ref: 'DetectorFeatureConfigurations' })

export type DetectorFeatureConfigurations = z.infer<typeof DetectorFeatureConfigurationsSchema>

export const CreateDetectorRequestSchema = z
  .object({
    Enable: z.intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description: 'A Boolean value that specifies whether the detector is to be enabled.',
        }),
    ),
    ClientToken: z
      .intersection(
        ClientTokenSchema,
        z.any().meta({ description: 'The idempotency token for the create request.' }),
      )
      .exactOptional(),
    FindingPublishingFrequency: z
      .intersection(
        FindingPublishingFrequencySchema,
        z
          .any()
          .meta({
            description: 'A value that specifies how frequently updated findings are exported.',
          }),
      )
      .exactOptional(),
    DataSources: z
      .intersection(
        DataSourceConfigurationsSchema,
        z
          .any()
          .meta({
            description:
              '<p>Describes which data sources will be enabled for the detector.</p> <p>There might be regional differences because some data sources might not be available in all the Amazon Web Services Regions where GuardDuty is presently supported. For more information, see <a href="https://docs.aws.amazon.com/guardduty/latest/ug/guardduty_regions.html">Regions and endpoints</a>.</p>This parameter is deprecated, use Features instead',
            deprecated: true,
          }),
      )
      .exactOptional(),
    Tags: z
      .intersection(
        TagMapSchema,
        z.any().meta({ description: 'The tags to be added to a new detector resource.' }),
      )
      .exactOptional(),
    Features: z
      .intersection(
        DetectorFeatureConfigurationsSchema,
        z
          .any()
          .meta({ description: 'A list of features that will be configured for the detector.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'CreateDetectorRequest' })

export type CreateDetectorRequest = z.infer<typeof CreateDetectorRequestSchema>

export const CreateFilterRequestSchema = z
  .object({
    Name: z.intersection(
      FilterNameSchema,
      z
        .any()
        .meta({
          description:
            'The name of the filter. Valid characters include period (.), underscore (_), dash (-), and alphanumeric characters. A whitespace is considered to be an invalid character.',
        }),
    ),
    Description: z
      .intersection(
        FilterDescriptionSchema,
        z
          .any()
          .meta({
            description:
              'The description of the filter. Valid characters include alphanumeric characters, and special characters such as hyphen, period, colon, underscore, parentheses (<code>{ }</code>, <code>[ ]</code>, and <code>( )</code>), forward slash, horizontal tab, vertical tab, newline, form feed, return, and whitespace.',
          }),
      )
      .exactOptional(),
    Action: z
      .intersection(
        FilterActionSchema,
        z
          .any()
          .meta({
            description:
              'Specifies the action that is to be applied to the findings that match the filter.',
          }),
      )
      .exactOptional(),
    Rank: z
      .intersection(
        FilterRankSchema,
        z
          .any()
          .meta({
            description:
              'Specifies the position of the filter in the list of current filters. Also specifies the order in which this filter is applied to the findings.',
          }),
      )
      .exactOptional(),
    FindingCriteria: z.intersection(
      FindingCriteriaSchema,
      z
        .any()
        .meta({
          description:
            '<p>Represents the criteria to be used in the filter for querying findings.</p> <p>You can only use the following attributes to query findings:</p> <ul> <li> <p>accountId</p> </li> <li> <p>region</p> </li> <li> <p>id</p> </li> <li> <p>resource.accessKeyDetails.accessKeyId</p> </li> <li> <p>resource.accessKeyDetails.principalId</p> </li> <li> <p>resource.accessKeyDetails.userName</p> </li> <li> <p>resource.accessKeyDetails.userType</p> </li> <li> <p>resource.instanceDetails.iamInstanceProfile.id</p> </li> <li> <p>resource.instanceDetails.imageId</p> </li> <li> <p>resource.instanceDetails.instanceId</p> </li> <li> <p>resource.instanceDetails.outpostArn</p> </li> <li> <p>resource.instanceDetails.networkInterfaces.ipv6Addresses</p> </li> <li> <p>resource.instanceDetails.networkInterfaces.privateIpAddresses.privateIpAddress</p> </li> <li> <p>resource.instanceDetails.networkInterfaces.publicDnsName</p> </li> <li> <p>resource.instanceDetails.networkInterfaces.publicIp</p> </li> <li> <p>resource.instanceDetails.networkInterfaces.securityGroups.groupId</p> </li> <li> <p>resource.instanceDetails.networkInterfaces.securityGroups.groupName</p> </li> <li> <p>resource.instanceDetails.networkInterfaces.subnetId</p> </li> <li> <p>resource.instanceDetails.networkInterfaces.vpcId</p> </li> <li> <p>resource.instanceDetails.tags.key</p> </li> <li> <p>resource.instanceDetails.tags.value</p> </li> <li> <p>resource.resourceType</p> </li> <li> <p>service.action.actionType</p> </li> <li> <p>service.action.awsApiCallAction.api</p> </li> <li> <p>service.action.awsApiCallAction.callerType</p> </li> <li> <p>service.action.awsApiCallAction.errorCode</p> </li> <li> <p>service.action.awsApiCallAction.userAgent</p> </li> <li> <p>service.action.awsApiCallAction.remoteIpDetails.city.cityName</p> </li> <li> <p>service.action.awsApiCallAction.remoteIpDetails.country.countryName</p> </li> <li> <p>service.action.awsApiCallAction.remoteIpDetails.ipAddressV4</p> </li> <li> <p>service.action.awsApiCallAction.remoteIpDetails.organization.asn</p> </li> <li> <p>service.action.awsApiCallAction.remoteIpDetails.organization.asnOrg</p> </li> <li> <p>service.action.awsApiCallAction.serviceName</p> </li> <li> <p>service.action.dnsRequestAction.domain</p> </li> <li> <p>service.action.networkConnectionAction.blocked</p> </li> <li> <p>service.action.networkConnectionAction.connectionDirection</p> </li> <li> <p>service.action.networkConnectionAction.localPortDetails.port</p> </li> <li> <p>service.action.networkConnectionAction.protocol</p> </li> <li> <p>service.action.networkConnectionAction.localIpDetails.ipAddressV4</p> </li> <li> <p>service.action.networkConnectionAction.remoteIpDetails.city.cityName</p> </li> <li> <p>service.action.networkConnectionAction.remoteIpDetails.country.countryName</p> </li> <li> <p>service.action.networkConnectionAction.remoteIpDetails.ipAddressV4</p> </li> <li> <p>service.action.networkConnectionAction.remoteIpDetails.organization.asn</p> </li> <li> <p>service.action.networkConnectionAction.remoteIpDetails.organization.asnOrg</p> </li> <li> <p>service.action.networkConnectionAction.remotePortDetails.port</p> </li> <li> <p>service.additionalInfo.threatListName</p> </li> <li> <p>resource.s3BucketDetails.publicAccess.effectivePermissions</p> </li> <li> <p>resource.s3BucketDetails.name</p> </li> <li> <p>resource.s3BucketDetails.tags.key</p> </li> <li> <p>resource.s3BucketDetails.tags.value</p> </li> <li> <p>resource.s3BucketDetails.type</p> </li> <li> <p>service.resourceRole</p> </li> <li> <p>severity</p> </li> <li> <p>type</p> </li> <li> <p>updatedAt</p> <p>Type: ISO 8601 string format: YYYY-MM-DDTHH:MM:SS.SSSZ or YYYY-MM-DDTHH:MM:SSZ depending on whether the value contains milliseconds.</p> </li> </ul>',
        }),
    ),
    ClientToken: z
      .intersection(
        ClientTokenSchema,
        z.any().meta({ description: 'The idempotency token for the create request.' }),
      )
      .exactOptional(),
    Tags: z
      .intersection(
        TagMapSchema,
        z.any().meta({ description: 'The tags to be added to a new filter resource.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'CreateFilterRequest' })

export type CreateFilterRequest = z.infer<typeof CreateFilterRequestSchema>

export const CreateIPSetRequestSchema = z
  .object({
    Name: z.intersection(
      NameSchema,
      z
        .any()
        .meta({
          description:
            '<p>The user-friendly name to identify the IPSet.</p> <p> Allowed characters are alphanumeric, whitespace, dash (-), and underscores (_).</p>',
        }),
    ),
    Format: z.intersection(
      IpSetFormatSchema,
      z.any().meta({ description: 'The format of the file that contains the IPSet.' }),
    ),
    Location: z.intersection(
      LocationSchema,
      z.any().meta({ description: 'The URI of the file that contains the IPSet. ' }),
    ),
    Activate: z.intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            'A Boolean value that indicates whether GuardDuty is to start using the uploaded IPSet.',
        }),
    ),
    ClientToken: z
      .intersection(
        ClientTokenSchema,
        z.any().meta({ description: 'The idempotency token for the create request.' }),
      )
      .exactOptional(),
    Tags: z
      .intersection(
        TagMapSchema,
        z.any().meta({ description: 'The tags to be added to a new IP set resource.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'CreateIPSetRequest' })

export type CreateIPSetRequest = z.infer<typeof CreateIPSetRequestSchema>

export const CreateMembersRequestSchema = z
  .object({
    AccountDetails: z.intersection(
      AccountDetailsSchema,
      z
        .any()
        .meta({
          description:
            'A list of account ID and email address pairs of the accounts that you want to associate with the GuardDuty administrator account.',
        }),
    ),
  })
  .meta({ ref: 'CreateMembersRequest' })

export type CreateMembersRequest = z.infer<typeof CreateMembersRequestSchema>

export const CreatePublishingDestinationRequestSchema = z
  .object({
    DestinationType: z.intersection(
      DestinationTypeSchema,
      z
        .any()
        .meta({
          description:
            'The type of resource for the publishing destination. Currently only Amazon S3 buckets are supported.',
        }),
    ),
    DestinationProperties: z.intersection(
      DestinationPropertiesSchema,
      z
        .any()
        .meta({
          description:
            'The properties of the publishing destination, including the ARNs for the destination and the KMS key used for encryption.',
        }),
    ),
    ClientToken: z
      .intersection(
        ClientTokenSchema,
        z.any().meta({ description: 'The idempotency token for the request.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'CreatePublishingDestinationRequest' })

export type CreatePublishingDestinationRequest = z.infer<
  typeof CreatePublishingDestinationRequestSchema
>

export const FindingTypesSchema = z
  .array(FindingTypeSchema)
  .min(0)
  .max(50)
  .meta({ ref: 'FindingTypes' })

export type FindingTypes = z.infer<typeof FindingTypesSchema>

export const CreateSampleFindingsRequestSchema = z
  .object({
    FindingTypes: z
      .intersection(
        FindingTypesSchema,
        z.any().meta({ description: 'The types of sample findings to generate.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'CreateSampleFindingsRequest' })

export type CreateSampleFindingsRequest = z.infer<typeof CreateSampleFindingsRequestSchema>

export const CreateThreatIntelSetRequestSchema = z
  .object({
    Name: z.intersection(
      NameSchema,
      z
        .any()
        .meta({
          description:
            'A user-friendly ThreatIntelSet name displayed in all findings that are generated by activity that involves IP addresses included in this ThreatIntelSet.',
        }),
    ),
    Format: z.intersection(
      ThreatIntelSetFormatSchema,
      z.any().meta({ description: 'The format of the file that contains the ThreatIntelSet.' }),
    ),
    Location: z.intersection(
      LocationSchema,
      z.any().meta({ description: 'The URI of the file that contains the ThreatIntelSet. ' }),
    ),
    Activate: z.intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            'A Boolean value that indicates whether GuardDuty is to start using the uploaded ThreatIntelSet.',
        }),
    ),
    ClientToken: z
      .intersection(
        ClientTokenSchema,
        z.any().meta({ description: 'The idempotency token for the create request.' }),
      )
      .exactOptional(),
    Tags: z
      .intersection(
        TagMapSchema,
        z.any().meta({ description: 'The tags to be added to a new threat list resource.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'CreateThreatIntelSetRequest' })

export type CreateThreatIntelSetRequest = z.infer<typeof CreateThreatIntelSetRequestSchema>

export const DeclineInvitationsRequestSchema = z
  .object({
    AccountIds: z.intersection(
      AccountIdsSchema,
      z
        .any()
        .meta({
          description:
            'A list of account IDs of the Amazon Web Services accounts that sent invitations to the current member account that you want to decline invitations from.',
        }),
    ),
  })
  .meta({ ref: 'DeclineInvitationsRequest' })

export type DeclineInvitationsRequest = z.infer<typeof DeclineInvitationsRequestSchema>

export const DeleteDetectorRequestSchema = z.object({}).meta({ ref: 'DeleteDetectorRequest' })

export type DeleteDetectorRequest = z.infer<typeof DeleteDetectorRequestSchema>

export const DeleteFilterRequestSchema = z.object({}).meta({ ref: 'DeleteFilterRequest' })

export type DeleteFilterRequest = z.infer<typeof DeleteFilterRequestSchema>

export const DeleteIPSetRequestSchema = z.object({}).meta({ ref: 'DeleteIPSetRequest' })

export type DeleteIPSetRequest = z.infer<typeof DeleteIPSetRequestSchema>

export const DeleteInvitationsRequestSchema = z
  .object({
    AccountIds: z.intersection(
      AccountIdsSchema,
      z
        .any()
        .meta({
          description:
            'A list of account IDs of the Amazon Web Services accounts that sent invitations to the current member account that you want to delete invitations from.',
        }),
    ),
  })
  .meta({ ref: 'DeleteInvitationsRequest' })

export type DeleteInvitationsRequest = z.infer<typeof DeleteInvitationsRequestSchema>

export const DeleteMembersRequestSchema = z
  .object({
    AccountIds: z.intersection(
      AccountIdsSchema,
      z
        .any()
        .meta({
          description:
            'A list of account IDs of the GuardDuty member accounts that you want to delete.',
        }),
    ),
  })
  .meta({ ref: 'DeleteMembersRequest' })

export type DeleteMembersRequest = z.infer<typeof DeleteMembersRequestSchema>

export const DeletePublishingDestinationRequestSchema = z
  .object({})
  .meta({ ref: 'DeletePublishingDestinationRequest' })

export type DeletePublishingDestinationRequest = z.infer<
  typeof DeletePublishingDestinationRequestSchema
>

export const DeleteThreatIntelSetRequestSchema = z
  .object({})
  .meta({ ref: 'DeleteThreatIntelSetRequest' })

export type DeleteThreatIntelSetRequest = z.infer<typeof DeleteThreatIntelSetRequestSchema>

export const IntegerValueWithMaxSchema = z.int().min(1).max(50).meta({ ref: 'IntegerValueWithMax' })

export type IntegerValueWithMax = z.infer<typeof IntegerValueWithMaxSchema>

export const FilterCriteriaSchema = z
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
    description: 'Represents the criteria to be used in the filter for describing scan entries.',
  })
  .meta({ ref: 'FilterCriteria' })

export type FilterCriteria = z.infer<typeof FilterCriteriaSchema>

export const SortCriteriaSchema = z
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
          .meta({ description: 'The order by which the sorted findings are to be displayed.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains information about the criteria used for sorting findings.' })
  .meta({ ref: 'SortCriteria' })

export type SortCriteria = z.infer<typeof SortCriteriaSchema>

export const DescribeMalwareScansRequestSchema = z
  .object({
    NextToken: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'You can use this parameter when paginating results. Set the value of this parameter to null on your first call to the list action. For subsequent calls to the action, fill nextToken in the request with the value of NextToken from the previous response to continue listing data.',
          }),
      )
      .exactOptional(),
    MaxResults: z
      .intersection(
        IntegerValueWithMaxSchema,
        z
          .any()
          .meta({
            description:
              'You can use this parameter to indicate the maximum number of items that you want in the response. The default value is 50. The maximum value is 50.',
          }),
      )
      .exactOptional(),
    FilterCriteria: z
      .intersection(
        FilterCriteriaSchema,
        z
          .any()
          .meta({
            description:
              'Represents the criteria to be used in the filter for describing scan entries.',
          }),
      )
      .exactOptional(),
    SortCriteria: z
      .intersection(
        SortCriteriaSchema,
        z
          .any()
          .meta({
            description:
              'Represents the criteria used for sorting scan entries. The <a href="https://docs.aws.amazon.com/guardduty/latest/APIReference/API_SortCriteria.html#guardduty-Type-SortCriteria-attributeName"> <code>attributeName</code> </a> is required and it must be <code>scanStartTime</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'DescribeMalwareScansRequest' })

export type DescribeMalwareScansRequest = z.infer<typeof DescribeMalwareScansRequestSchema>

export const MaxResultsSchema = z.int().min(1).max(50).meta({ ref: 'MaxResults' })

export type MaxResults = z.infer<typeof MaxResultsSchema>

export const DescribeOrganizationConfigurationRequestSchema = z
  .object({})
  .meta({ ref: 'DescribeOrganizationConfigurationRequest' })

export type DescribeOrganizationConfigurationRequest = z.infer<
  typeof DescribeOrganizationConfigurationRequestSchema
>

export const DescribePublishingDestinationRequestSchema = z
  .object({})
  .meta({ ref: 'DescribePublishingDestinationRequest' })

export type DescribePublishingDestinationRequest = z.infer<
  typeof DescribePublishingDestinationRequestSchema
>

export const DisableOrganizationAdminAccountRequestSchema = z
  .object({
    AdminAccountId: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Web Services Account ID for the organizations account to be disabled as a GuardDuty delegated administrator.',
        }),
    ),
  })
  .meta({ ref: 'DisableOrganizationAdminAccountRequest' })

export type DisableOrganizationAdminAccountRequest = z.infer<
  typeof DisableOrganizationAdminAccountRequestSchema
>

export const DisassociateFromAdministratorAccountRequestSchema = z
  .object({})
  .meta({ ref: 'DisassociateFromAdministratorAccountRequest' })

export type DisassociateFromAdministratorAccountRequest = z.infer<
  typeof DisassociateFromAdministratorAccountRequestSchema
>

export const DisassociateFromMasterAccountRequestSchema = z
  .object({})
  .meta({
    description:
      'This input is deprecated, use DisassociateFromAdministratorAccountRequest instead',
    deprecated: true,
  })
  .meta({ ref: 'DisassociateFromMasterAccountRequest' })

export type DisassociateFromMasterAccountRequest = z.infer<
  typeof DisassociateFromMasterAccountRequestSchema
>

export const DisassociateMembersRequestSchema = z
  .object({
    AccountIds: z.intersection(
      AccountIdsSchema,
      z
        .any()
        .meta({
          description:
            'A list of account IDs of the GuardDuty member accounts that you want to disassociate from the administrator account.',
        }),
    ),
  })
  .meta({ ref: 'DisassociateMembersRequest' })

export type DisassociateMembersRequest = z.infer<typeof DisassociateMembersRequestSchema>

export const EnableOrganizationAdminAccountRequestSchema = z
  .object({
    AdminAccountId: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Web Services Account ID for the organization account to be enabled as a GuardDuty delegated administrator.',
        }),
    ),
  })
  .meta({ ref: 'EnableOrganizationAdminAccountRequest' })

export type EnableOrganizationAdminAccountRequest = z.infer<
  typeof EnableOrganizationAdminAccountRequestSchema
>

export const FeedbackSchema = z.enum(['USEFUL', 'NOT_USEFUL']).meta({ ref: 'Feedback' })

export type Feedback = z.infer<typeof FeedbackSchema>

export const FindingStatisticTypesSchema = z
  .array(FindingStatisticTypeSchema)
  .min(0)
  .max(10)
  .meta({ ref: 'FindingStatisticTypes' })

export type FindingStatisticTypes = z.infer<typeof FindingStatisticTypesSchema>

export const GetAdministratorAccountRequestSchema = z
  .object({})
  .meta({ ref: 'GetAdministratorAccountRequest' })

export type GetAdministratorAccountRequest = z.infer<typeof GetAdministratorAccountRequestSchema>

export const GetCoverageStatisticsRequestSchema = z
  .object({
    FilterCriteria: z
      .intersection(
        CoverageFilterCriteriaSchema,
        z
          .any()
          .meta({ description: 'Represents the criteria used to filter the coverage statistics' }),
      )
      .exactOptional(),
    StatisticsType: z.intersection(
      CoverageStatisticsTypeListSchema,
      z
        .any()
        .meta({
          description: 'Represents the statistics type used to aggregate the coverage details.',
        }),
    ),
  })
  .meta({ ref: 'GetCoverageStatisticsRequest' })

export type GetCoverageStatisticsRequest = z.infer<typeof GetCoverageStatisticsRequestSchema>

export const GetDetectorRequestSchema = z.object({}).meta({ ref: 'GetDetectorRequest' })

export type GetDetectorRequest = z.infer<typeof GetDetectorRequestSchema>

export const GetFilterRequestSchema = z.object({}).meta({ ref: 'GetFilterRequest' })

export type GetFilterRequest = z.infer<typeof GetFilterRequestSchema>

export const GetFindingsRequestSchema = z
  .object({
    FindingIds: z.intersection(
      FindingIdsSchema,
      z.any().meta({ description: 'The IDs of the findings that you want to retrieve.' }),
    ),
    SortCriteria: z
      .intersection(
        SortCriteriaSchema,
        z.any().meta({ description: 'Represents the criteria used for sorting findings.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'GetFindingsRequest' })

export type GetFindingsRequest = z.infer<typeof GetFindingsRequestSchema>

export const GetFindingsStatisticsRequestSchema = z
  .object({
    FindingStatisticTypes: z.intersection(
      FindingStatisticTypesSchema,
      z.any().meta({ description: 'The types of finding statistics to retrieve.' }),
    ),
    FindingCriteria: z
      .intersection(
        FindingCriteriaSchema,
        z
          .any()
          .meta({ description: 'Represents the criteria that is used for querying findings.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'GetFindingsStatisticsRequest' })

export type GetFindingsStatisticsRequest = z.infer<typeof GetFindingsStatisticsRequestSchema>

export const GetIPSetRequestSchema = z.object({}).meta({ ref: 'GetIPSetRequest' })

export type GetIPSetRequest = z.infer<typeof GetIPSetRequestSchema>

export const GetInvitationsCountRequestSchema = z
  .object({})
  .meta({ ref: 'GetInvitationsCountRequest' })

export type GetInvitationsCountRequest = z.infer<typeof GetInvitationsCountRequestSchema>

export const GetMalwareScanSettingsRequestSchema = z
  .object({})
  .meta({ ref: 'GetMalwareScanSettingsRequest' })

export type GetMalwareScanSettingsRequest = z.infer<typeof GetMalwareScanSettingsRequestSchema>

export const GetMasterAccountRequestSchema = z
  .object({})
  .meta({
    description: 'This input is deprecated, use GetAdministratorAccountRequest instead',
    deprecated: true,
  })
  .meta({ ref: 'GetMasterAccountRequest' })

export type GetMasterAccountRequest = z.infer<typeof GetMasterAccountRequestSchema>

export const GetMemberDetectorsRequestSchema = z
  .object({
    AccountIds: z.intersection(
      AccountIdsSchema,
      z.any().meta({ description: 'The account ID of the member account.' }),
    ),
  })
  .meta({ ref: 'GetMemberDetectorsRequest' })

export type GetMemberDetectorsRequest = z.infer<typeof GetMemberDetectorsRequestSchema>

export const GetMembersRequestSchema = z
  .object({
    AccountIds: z.intersection(
      AccountIdsSchema,
      z
        .any()
        .meta({
          description:
            'A list of account IDs of the GuardDuty member accounts that you want to describe.',
        }),
    ),
  })
  .meta({ ref: 'GetMembersRequest' })

export type GetMembersRequest = z.infer<typeof GetMembersRequestSchema>

export const GetRemainingFreeTrialDaysRequestSchema = z
  .object({
    AccountIds: z
      .intersection(
        AccountIdsSchema,
        z
          .any()
          .meta({ description: 'A list of account identifiers of the GuardDuty member account.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'GetRemainingFreeTrialDaysRequest' })

export type GetRemainingFreeTrialDaysRequest = z.infer<
  typeof GetRemainingFreeTrialDaysRequestSchema
>

export const GetThreatIntelSetRequestSchema = z.object({}).meta({ ref: 'GetThreatIntelSetRequest' })

export type GetThreatIntelSetRequest = z.infer<typeof GetThreatIntelSetRequestSchema>

export const UsageStatisticTypeSchema = z
  .enum([
    'SUM_BY_ACCOUNT',
    'SUM_BY_DATA_SOURCE',
    'SUM_BY_RESOURCE',
    'TOP_RESOURCES',
    'SUM_BY_FEATURES',
  ])
  .meta({ ref: 'UsageStatisticType' })

export type UsageStatisticType = z.infer<typeof UsageStatisticTypeSchema>

export const UsageCriteriaSchema = z
  .object({
    AccountIds: z
      .intersection(
        AccountIdsSchema,
        z.any().meta({ description: 'The account IDs to aggregate usage statistics from.' }),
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
  .meta({ description: 'Contains information about the criteria used to query usage statistics.' })
  .meta({ ref: 'UsageCriteria' })

export type UsageCriteria = z.infer<typeof UsageCriteriaSchema>

export const GetUsageStatisticsRequestSchema = z
  .object({
    UsageStatisticType: z.intersection(
      UsageStatisticTypeSchema,
      z.any().meta({ description: 'The type of usage statistics to retrieve.' }),
    ),
    UsageCriteria: z.intersection(
      UsageCriteriaSchema,
      z.any().meta({ description: 'Represents the criteria used for querying usage.' }),
    ),
    Unit: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The currency unit you would like to view your usage statistics in. Current valid values are USD.',
          }),
      )
      .exactOptional(),
    MaxResults: z
      .intersection(
        MaxResultsSchema,
        z.any().meta({ description: 'The maximum number of results to return in the response.' }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'A token to use for paginating results that are returned in the response. Set the value of this parameter to null for the first request to a list action. For subsequent calls, use the NextToken value returned from the previous request to continue listing results after the first page.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'GetUsageStatisticsRequest' })

export type GetUsageStatisticsRequest = z.infer<typeof GetUsageStatisticsRequestSchema>

export const GuardDutyArnSchema = z
  .string()
  .regex(
    /^arn:[A-Za-z_.-]{1,20}:guardduty:[A-Za-z0-9_\/.-]{0,63}:\d+:detector\/[A-Za-z0-9_\/.-]{32,264}$/,
  )
  .meta({ ref: 'GuardDutyArn' })

export type GuardDutyArn = z.infer<typeof GuardDutyArnSchema>

export const InviteMembersRequestSchema = z
  .object({
    AccountIds: z.intersection(
      AccountIdsSchema,
      z
        .any()
        .meta({
          description:
            'A list of account IDs of the accounts that you want to invite to GuardDuty as members.',
        }),
    ),
    DisableEmailNotification: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'A Boolean value that specifies whether you want to disable email notification to the accounts that you are inviting to GuardDuty as members.',
          }),
      )
      .exactOptional(),
    Message: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "The invitation message that you want to send to the accounts that you're inviting to GuardDuty as members.",
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'InviteMembersRequest' })

export type InviteMembersRequest = z.infer<typeof InviteMembersRequestSchema>

export const ListCoverageRequestSchema = z
  .object({
    NextToken: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'A token to use for paginating results that are returned in the response. Set the value of this parameter to null for the first request to a list action. For subsequent calls, use the NextToken value returned from the previous request to continue listing results after the first page.',
          }),
      )
      .exactOptional(),
    MaxResults: z
      .intersection(
        MaxResultsSchema,
        z.any().meta({ description: 'The maximum number of results to return in the response.' }),
      )
      .exactOptional(),
    FilterCriteria: z
      .intersection(
        CoverageFilterCriteriaSchema,
        z
          .any()
          .meta({ description: 'Represents the criteria used to filter the coverage details.' }),
      )
      .exactOptional(),
    SortCriteria: z
      .intersection(
        CoverageSortCriteriaSchema,
        z.any().meta({ description: 'Represents the criteria used to sort the coverage details.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListCoverageRequest' })

export type ListCoverageRequest = z.infer<typeof ListCoverageRequestSchema>

export const ListDetectorsRequestSchema = z.object({}).meta({ ref: 'ListDetectorsRequest' })

export type ListDetectorsRequest = z.infer<typeof ListDetectorsRequestSchema>

export const ListFiltersRequestSchema = z.object({}).meta({ ref: 'ListFiltersRequest' })

export type ListFiltersRequest = z.infer<typeof ListFiltersRequestSchema>

export const ListFindingsRequestSchema = z
  .object({
    FindingCriteria: z
      .intersection(
        FindingCriteriaSchema,
        z
          .any()
          .meta({
            description:
              "<p>Represents the criteria used for querying findings. Valid values include:</p> <ul> <li> <p>JSON field name</p> </li> <li> <p>accountId</p> </li> <li> <p>region</p> </li> <li> <p>confidence</p> </li> <li> <p>id</p> </li> <li> <p>resource.accessKeyDetails.accessKeyId</p> </li> <li> <p>resource.accessKeyDetails.principalId</p> </li> <li> <p>resource.accessKeyDetails.userName</p> </li> <li> <p>resource.accessKeyDetails.userType</p> </li> <li> <p>resource.instanceDetails.iamInstanceProfile.id</p> </li> <li> <p>resource.instanceDetails.imageId</p> </li> <li> <p>resource.instanceDetails.instanceId</p> </li> <li> <p>resource.instanceDetails.networkInterfaces.ipv6Addresses</p> </li> <li> <p>resource.instanceDetails.networkInterfaces.privateIpAddresses.privateIpAddress</p> </li> <li> <p>resource.instanceDetails.networkInterfaces.publicDnsName</p> </li> <li> <p>resource.instanceDetails.networkInterfaces.publicIp</p> </li> <li> <p>resource.instanceDetails.networkInterfaces.securityGroups.groupId</p> </li> <li> <p>resource.instanceDetails.networkInterfaces.securityGroups.groupName</p> </li> <li> <p>resource.instanceDetails.networkInterfaces.subnetId</p> </li> <li> <p>resource.instanceDetails.networkInterfaces.vpcId</p> </li> <li> <p>resource.instanceDetails.tags.key</p> </li> <li> <p>resource.instanceDetails.tags.value</p> </li> <li> <p>resource.resourceType</p> </li> <li> <p>service.action.actionType</p> </li> <li> <p>service.action.awsApiCallAction.api</p> </li> <li> <p>service.action.awsApiCallAction.callerType</p> </li> <li> <p>service.action.awsApiCallAction.remoteIpDetails.city.cityName</p> </li> <li> <p>service.action.awsApiCallAction.remoteIpDetails.country.countryName</p> </li> <li> <p>service.action.awsApiCallAction.remoteIpDetails.ipAddressV4</p> </li> <li> <p>service.action.awsApiCallAction.remoteIpDetails.organization.asn</p> </li> <li> <p>service.action.awsApiCallAction.remoteIpDetails.organization.asnOrg</p> </li> <li> <p>service.action.awsApiCallAction.serviceName</p> </li> <li> <p>service.action.dnsRequestAction.domain</p> </li> <li> <p>service.action.networkConnectionAction.blocked</p> </li> <li> <p>service.action.networkConnectionAction.connectionDirection</p> </li> <li> <p>service.action.networkConnectionAction.localPortDetails.port</p> </li> <li> <p>service.action.networkConnectionAction.protocol</p> </li> <li> <p>service.action.networkConnectionAction.remoteIpDetails.country.countryName</p> </li> <li> <p>service.action.networkConnectionAction.remoteIpDetails.ipAddressV4</p> </li> <li> <p>service.action.networkConnectionAction.remoteIpDetails.organization.asn</p> </li> <li> <p>service.action.networkConnectionAction.remoteIpDetails.organization.asnOrg</p> </li> <li> <p>service.action.networkConnectionAction.remotePortDetails.port</p> </li> <li> <p>service.additionalInfo.threatListName</p> </li> <li> <p>service.archived</p> <p>When this attribute is set to 'true', only archived findings are listed. When it's set to 'false', only unarchived findings are listed. When this attribute is not set, all existing findings are listed.</p> </li> <li> <p>service.resourceRole</p> </li> <li> <p>severity</p> </li> <li> <p>type</p> </li> <li> <p>updatedAt</p> <p>Type: Timestamp in Unix Epoch millisecond format: 1486685375000</p> </li> </ul>",
          }),
      )
      .exactOptional(),
    SortCriteria: z
      .intersection(
        SortCriteriaSchema,
        z.any().meta({ description: 'Represents the criteria used for sorting findings.' }),
      )
      .exactOptional(),
    MaxResults: z
      .intersection(
        MaxResultsSchema,
        z
          .any()
          .meta({
            description:
              'You can use this parameter to indicate the maximum number of items you want in the response. The default value is 50. The maximum value is 50.',
          }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'You can use this parameter when paginating results. Set the value of this parameter to null on your first call to the list action. For subsequent calls to the action, fill nextToken in the request with the value of NextToken from the previous response to continue listing data.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListFindingsRequest' })

export type ListFindingsRequest = z.infer<typeof ListFindingsRequestSchema>

export const ListIPSetsRequestSchema = z.object({}).meta({ ref: 'ListIPSetsRequest' })

export type ListIPSetsRequest = z.infer<typeof ListIPSetsRequestSchema>

export const ListInvitationsRequestSchema = z.object({}).meta({ ref: 'ListInvitationsRequest' })

export type ListInvitationsRequest = z.infer<typeof ListInvitationsRequestSchema>

export const ListMembersRequestSchema = z.object({}).meta({ ref: 'ListMembersRequest' })

export type ListMembersRequest = z.infer<typeof ListMembersRequestSchema>

export const ListOrganizationAdminAccountsRequestSchema = z
  .object({})
  .meta({ ref: 'ListOrganizationAdminAccountsRequest' })

export type ListOrganizationAdminAccountsRequest = z.infer<
  typeof ListOrganizationAdminAccountsRequestSchema
>

export const ListPublishingDestinationsRequestSchema = z
  .object({})
  .meta({ ref: 'ListPublishingDestinationsRequest' })

export type ListPublishingDestinationsRequest = z.infer<
  typeof ListPublishingDestinationsRequestSchema
>

export const ListTagsForResourceRequestSchema = z
  .object({})
  .meta({ ref: 'ListTagsForResourceRequest' })

export type ListTagsForResourceRequest = z.infer<typeof ListTagsForResourceRequestSchema>

export const ListThreatIntelSetsRequestSchema = z
  .object({})
  .meta({ ref: 'ListThreatIntelSetsRequest' })

export type ListThreatIntelSetsRequest = z.infer<typeof ListThreatIntelSetsRequestSchema>

export const MemberFeaturesConfigurationsSchema = z
  .array(MemberFeaturesConfigurationSchema)
  .meta({ ref: 'MemberFeaturesConfigurations' })

export type MemberFeaturesConfigurations = z.infer<typeof MemberFeaturesConfigurationsSchema>

export const OrganizationDataSourceConfigurationsSchema = z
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
  .meta({ ref: 'OrganizationDataSourceConfigurations' })

export type OrganizationDataSourceConfigurations = z.infer<
  typeof OrganizationDataSourceConfigurationsSchema
>

export const OrganizationFeaturesConfigurationsSchema = z
  .array(OrganizationFeatureConfigurationSchema)
  .meta({ ref: 'OrganizationFeaturesConfigurations' })

export type OrganizationFeaturesConfigurations = z.infer<
  typeof OrganizationFeaturesConfigurationsSchema
>

export const ScanCriterionKeySchema = z
  .literal('EC2_INSTANCE_TAG')
  .meta({
    description:
      'An enum value representing possible resource properties to match with given scan condition.',
  })
  .meta({ ref: 'ScanCriterionKey' })

export type ScanCriterionKey = z.infer<typeof ScanCriterionKeySchema>

export const StartMonitoringMembersRequestSchema = z
  .object({
    AccountIds: z.intersection(
      AccountIdsSchema,
      z
        .any()
        .meta({
          description:
            'A list of account IDs of the GuardDuty member accounts to start monitoring.',
        }),
    ),
  })
  .meta({ ref: 'StartMonitoringMembersRequest' })

export type StartMonitoringMembersRequest = z.infer<typeof StartMonitoringMembersRequestSchema>

export const StopMonitoringMembersRequestSchema = z
  .object({
    AccountIds: z.intersection(
      AccountIdsSchema,
      z
        .any()
        .meta({ description: 'A list of account IDs for the member accounts to stop monitoring.' }),
    ),
  })
  .meta({ ref: 'StopMonitoringMembersRequest' })

export type StopMonitoringMembersRequest = z.infer<typeof StopMonitoringMembersRequestSchema>

export const TagKeyListSchema = z.array(TagKeySchema).min(1).max(200).meta({ ref: 'TagKeyList' })

export type TagKeyList = z.infer<typeof TagKeyListSchema>

export const TagResourceRequestSchema = z
  .object({
    Tags: z.intersection(
      TagMapSchema,
      z.any().meta({ description: 'The tags to be added to a resource.' }),
    ),
  })
  .meta({ ref: 'TagResourceRequest' })

export type TagResourceRequest = z.infer<typeof TagResourceRequestSchema>

export const UnarchiveFindingsRequestSchema = z
  .object({
    FindingIds: z.intersection(
      FindingIdsSchema,
      z.any().meta({ description: 'The IDs of the findings to unarchive.' }),
    ),
  })
  .meta({ ref: 'UnarchiveFindingsRequest' })

export type UnarchiveFindingsRequest = z.infer<typeof UnarchiveFindingsRequestSchema>

export const UntagResourceRequestSchema = z.object({}).meta({ ref: 'UntagResourceRequest' })

export type UntagResourceRequest = z.infer<typeof UntagResourceRequestSchema>

export const UpdateDetectorRequestSchema = z
  .object({
    Enable: z
      .intersection(
        BooleanSchema,
        z.any().meta({ description: 'Specifies whether the detector is enabled or not enabled.' }),
      )
      .exactOptional(),
    FindingPublishingFrequency: z
      .intersection(
        FindingPublishingFrequencySchema,
        z
          .any()
          .meta({
            description:
              'An enum value that specifies how frequently findings are exported, such as to CloudWatch Events.',
          }),
      )
      .exactOptional(),
    DataSources: z
      .intersection(
        DataSourceConfigurationsSchema,
        z
          .any()
          .meta({
            description:
              '<p>Describes which data sources will be updated.</p> <p>There might be regional differences because some data sources might not be available in all the Amazon Web Services Regions where GuardDuty is presently supported. For more information, see <a href="https://docs.aws.amazon.com/guardduty/latest/ug/guardduty_regions.html">Regions and endpoints</a>.</p>This parameter is deprecated, use Features instead',
            deprecated: true,
          }),
      )
      .exactOptional(),
    Features: z
      .intersection(
        DetectorFeatureConfigurationsSchema,
        z
          .any()
          .meta({ description: 'Provides the features that will be updated for the detector.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'UpdateDetectorRequest' })

export type UpdateDetectorRequest = z.infer<typeof UpdateDetectorRequestSchema>

export const UpdateFilterRequestSchema = z
  .object({
    Description: z
      .intersection(
        FilterDescriptionSchema,
        z
          .any()
          .meta({
            description:
              'The description of the filter. Valid characters include alphanumeric characters, and special characters such as hyphen, period, colon, underscore, parentheses (<code>{ }</code>, <code>[ ]</code>, and <code>( )</code>), forward slash, horizontal tab, vertical tab, newline, form feed, return, and whitespace.',
          }),
      )
      .exactOptional(),
    Action: z
      .intersection(
        FilterActionSchema,
        z
          .any()
          .meta({
            description:
              'Specifies the action that is to be applied to the findings that match the filter.',
          }),
      )
      .exactOptional(),
    Rank: z
      .intersection(
        FilterRankSchema,
        z
          .any()
          .meta({
            description:
              'Specifies the position of the filter in the list of current filters. Also specifies the order in which this filter is applied to the findings.',
          }),
      )
      .exactOptional(),
    FindingCriteria: z
      .intersection(
        FindingCriteriaSchema,
        z
          .any()
          .meta({
            description: 'Represents the criteria to be used in the filter for querying findings.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'UpdateFilterRequest' })

export type UpdateFilterRequest = z.infer<typeof UpdateFilterRequestSchema>

export const UpdateFindingsFeedbackRequestSchema = z
  .object({
    FindingIds: z.intersection(
      FindingIdsSchema,
      z
        .any()
        .meta({
          description: 'The IDs of the findings that you want to mark as useful or not useful.',
        }),
    ),
    Feedback: z.intersection(
      FeedbackSchema,
      z.any().meta({ description: 'The feedback for the finding.' }),
    ),
    Comments: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'Additional feedback about the GuardDuty findings.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'UpdateFindingsFeedbackRequest' })

export type UpdateFindingsFeedbackRequest = z.infer<typeof UpdateFindingsFeedbackRequestSchema>

export const UpdateIPSetRequestSchema = z
  .object({
    Name: z
      .intersection(
        NameSchema,
        z
          .any()
          .meta({ description: 'The unique ID that specifies the IPSet that you want to update.' }),
      )
      .exactOptional(),
    Location: z
      .intersection(
        LocationSchema,
        z.any().meta({ description: 'The updated URI of the file that contains the IPSet. ' }),
      )
      .exactOptional(),
    Activate: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'The updated Boolean value that specifies whether the IPSet is active or not.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'UpdateIPSetRequest' })

export type UpdateIPSetRequest = z.infer<typeof UpdateIPSetRequestSchema>

export const UpdateMalwareScanSettingsRequestSchema = z
  .object({
    ScanResourceCriteria: z
      .intersection(
        ScanResourceCriteriaSchema,
        z
          .any()
          .meta({
            description:
              'Represents the criteria to be used in the filter for selecting resources to scan.',
          }),
      )
      .exactOptional(),
    EbsSnapshotPreservation: z
      .intersection(
        EbsSnapshotPreservationSchema,
        z
          .any()
          .meta({
            description: 'An enum value representing possible snapshot preservation settings.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'UpdateMalwareScanSettingsRequest' })

export type UpdateMalwareScanSettingsRequest = z.infer<
  typeof UpdateMalwareScanSettingsRequestSchema
>

export const UpdateMemberDetectorsRequestSchema = z
  .object({
    AccountIds: z.intersection(
      AccountIdsSchema,
      z.any().meta({ description: 'A list of member account IDs to be updated.' }),
    ),
    DataSources: z
      .intersection(
        DataSourceConfigurationsSchema,
        z
          .any()
          .meta({
            description:
              'Describes which data sources will be updated.This parameter is deprecated, use Features instead',
            deprecated: true,
          }),
      )
      .exactOptional(),
    Features: z
      .intersection(
        MemberFeaturesConfigurationsSchema,
        z
          .any()
          .meta({
            description:
              'A list of features that will be updated for the specified member accounts.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'UpdateMemberDetectorsRequest' })

export type UpdateMemberDetectorsRequest = z.infer<typeof UpdateMemberDetectorsRequestSchema>

export const UpdateOrganizationConfigurationRequestSchema = z
  .object({
    AutoEnable: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              '<p>Indicates whether to automatically enable member accounts in the organization.</p> <p>Even though this is still supported, we recommend using <code>AutoEnableOrganizationMembers</code> to achieve the similar results.</p>This field is deprecated, use AutoEnableOrganizationMembers instead',
            deprecated: true,
          }),
      )
      .exactOptional(),
    DataSources: z
      .intersection(
        OrganizationDataSourceConfigurationsSchema,
        z
          .any()
          .meta({
            description:
              'Describes which data sources will be updated.This parameter is deprecated, use Features instead',
            deprecated: true,
          }),
      )
      .exactOptional(),
    Features: z
      .intersection(
        OrganizationFeaturesConfigurationsSchema,
        z
          .any()
          .meta({
            description: 'A list of features that will be configured for the organization.',
          }),
      )
      .exactOptional(),
    AutoEnableOrganizationMembers: z
      .intersection(
        AutoEnableMembersSchema,
        z
          .any()
          .meta({
            description:
              '<p>Indicates the auto-enablement configuration of GuardDuty for the member accounts in the organization. </p> <ul> <li> <p> <code>NEW</code>: Indicates that when a new account joins the organization, they will have GuardDuty enabled automatically. </p> </li> <li> <p> <code>ALL</code>: Indicates that all accounts in the Amazon Web Services Organization have GuardDuty enabled automatically. This includes <code>NEW</code> accounts that join the organization and accounts that may have been suspended or removed from the organization in GuardDuty.</p> </li> <li> <p> <code>NONE</code>: Indicates that GuardDuty will not be automatically enabled for any accounts in the organization. GuardDuty must be managed for each account individually by the administrator.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'UpdateOrganizationConfigurationRequest' })

export type UpdateOrganizationConfigurationRequest = z.infer<
  typeof UpdateOrganizationConfigurationRequestSchema
>

export const UpdatePublishingDestinationRequestSchema = z
  .object({
    DestinationProperties: z
      .intersection(
        DestinationPropertiesSchema,
        z
          .any()
          .meta({
            description:
              'A <code>DestinationProperties</code> object that includes the <code>DestinationArn</code> and <code>KmsKeyArn</code> of the publishing destination.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'UpdatePublishingDestinationRequest' })

export type UpdatePublishingDestinationRequest = z.infer<
  typeof UpdatePublishingDestinationRequestSchema
>

export const UpdateThreatIntelSetRequestSchema = z
  .object({
    Name: z
      .intersection(
        NameSchema,
        z
          .any()
          .meta({
            description: 'The unique ID that specifies the ThreatIntelSet that you want to update.',
          }),
      )
      .exactOptional(),
    Location: z
      .intersection(
        LocationSchema,
        z
          .any()
          .meta({ description: 'The updated URI of the file that contains the ThreateIntelSet.' }),
      )
      .exactOptional(),
    Activate: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'The updated Boolean value that specifies whether the ThreateIntelSet is active or not.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'UpdateThreatIntelSetRequest' })

export type UpdateThreatIntelSetRequest = z.infer<typeof UpdateThreatIntelSetRequestSchema>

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
