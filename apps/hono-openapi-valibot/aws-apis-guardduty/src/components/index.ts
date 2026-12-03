import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const AcceptAdministratorInvitationResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'AcceptAdministratorInvitationResponse' }),
)

export type AcceptAdministratorInvitationResponse = v.InferOutput<
  typeof AcceptAdministratorInvitationResponseSchema
>

export const BadRequestExceptionSchema = v.pipe(v.any(), v.metadata({ ref: 'BadRequestException' }))

export type BadRequestException = v.InferOutput<typeof BadRequestExceptionSchema>

export const InternalServerErrorExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InternalServerErrorException' }),
)

export type InternalServerErrorException = v.InferOutput<typeof InternalServerErrorExceptionSchema>

export const AcceptInvitationResponseSchema = v.pipe(
  v.pipe(
    v.partial(v.object({})),
    v.description('This output is deprecated, use AcceptAdministratorInvitationResponse instead'),
    v.metadata({ deprecated: true }),
  ),
  v.metadata({ ref: 'AcceptInvitationResponse' }),
)

export type AcceptInvitationResponse = v.InferOutput<typeof AcceptInvitationResponseSchema>

export const ArchiveFindingsResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ArchiveFindingsResponse' }),
)

export type ArchiveFindingsResponse = v.InferOutput<typeof ArchiveFindingsResponseSchema>

export const FindingIdSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(300)),
  v.metadata({ ref: 'FindingId' }),
)

export type FindingId = v.InferOutput<typeof FindingIdSchema>

export const DetectorIdSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(300)),
  v.metadata({ ref: 'DetectorId' }),
)

export type DetectorId = v.InferOutput<typeof DetectorIdSchema>

export const DataSourceStatusSchema = v.pipe(
  v.picklist(['ENABLED', 'DISABLED']),
  v.metadata({ ref: 'DataSourceStatus' }),
)

export type DataSourceStatus = v.InferOutput<typeof DataSourceStatusSchema>

export const StringSchema = v.pipe(v.string(), v.metadata({ ref: 'String' }))

export type String = v.InferOutput<typeof StringSchema>

export const EbsVolumesResultSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Status: v.intersect([
          DataSourceStatusSchema,
          v.pipe(
            v.any(),
            v.description('Describes whether scanning EBS volumes is enabled as a data source.'),
          ),
        ]),
        Reason: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'Specifies the reason why scanning EBS volumes (Malware Protection) was not enabled as a data source.',
            ),
          ),
        ]),
      }),
    ),
    v.description('Describes the configuration of scanning EBS volumes as a data source.'),
  ),
  v.metadata({ ref: 'EbsVolumesResult' }),
)

export type EbsVolumesResult = v.InferOutput<typeof EbsVolumesResultSchema>

export const ScanEc2InstanceWithFindingsResultSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        EbsVolumes: v.intersect([
          EbsVolumesResultSchema,
          v.pipe(
            v.any(),
            v.description('Describes the configuration of scanning EBS volumes as a data source.'),
          ),
        ]),
      }),
    ),
    v.description(
      'An object that contains information on the status of whether Malware Protection for EC2 instances with findings will be enabled as a data source.',
    ),
  ),
  v.metadata({ ref: 'ScanEc2InstanceWithFindingsResult' }),
)

export type ScanEc2InstanceWithFindingsResult = v.InferOutput<
  typeof ScanEc2InstanceWithFindingsResultSchema
>

export const MalwareProtectionConfigurationResultSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ScanEc2InstanceWithFindings: v.intersect([
          ScanEc2InstanceWithFindingsResultSchema,
          v.pipe(
            v.any(),
            v.description(
              'Describes the configuration of Malware Protection for EC2 instances with findings.',
            ),
          ),
        ]),
        ServiceRole: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The GuardDuty Malware Protection service role.')),
        ]),
      }),
    ),
    v.description(
      'An object that contains information on the status of all Malware Protection data sources.',
    ),
  ),
  v.metadata({ ref: 'MalwareProtectionConfigurationResult' }),
)

export type MalwareProtectionConfigurationResult = v.InferOutput<
  typeof MalwareProtectionConfigurationResultSchema
>

export const UnprocessedDataSourcesResultSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        MalwareProtection: v.intersect([MalwareProtectionConfigurationResultSchema, v.any()]),
      }),
    ),
    v.description("Specifies the names of the data sources that couldn't be enabled."),
  ),
  v.metadata({ ref: 'UnprocessedDataSourcesResult' }),
)

export type UnprocessedDataSourcesResult = v.InferOutput<typeof UnprocessedDataSourcesResultSchema>

export const CreateDetectorResponseSchema = v.pipe(
  v.partial(
    v.object({
      DetectorId: v.intersect([
        DetectorIdSchema,
        v.pipe(v.any(), v.description('The unique ID of the created detector.')),
      ]),
      UnprocessedDataSources: v.intersect([
        UnprocessedDataSourcesResultSchema,
        v.pipe(
          v.any(),
          v.description(
            "Specifies the data sources that couldn't be enabled when GuardDuty was enabled for the first time.",
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'CreateDetectorResponse' }),
)

export type CreateDetectorResponse = v.InferOutput<typeof CreateDetectorResponseSchema>

export const BooleanSchema = v.pipe(v.boolean(), v.metadata({ ref: 'Boolean' }))

export type Boolean = v.InferOutput<typeof BooleanSchema>

export const S3LogsConfigurationSchema = v.pipe(
  v.pipe(
    v.object({
      Enable: v.intersect([
        BooleanSchema,
        v.pipe(v.any(), v.description(' The status of S3 data event logs as a data source.')),
      ]),
    }),
    v.description('Describes whether S3 data event logs will be enabled as a data source.'),
  ),
  v.metadata({ ref: 'S3LogsConfiguration' }),
)

export type S3LogsConfiguration = v.InferOutput<typeof S3LogsConfigurationSchema>

export const KubernetesAuditLogsConfigurationSchema = v.pipe(
  v.pipe(
    v.object({
      Enable: v.intersect([
        BooleanSchema,
        v.pipe(v.any(), v.description('The status of Kubernetes audit logs as a data source.')),
      ]),
    }),
    v.description('Describes whether Kubernetes audit logs are enabled as a data source.'),
  ),
  v.metadata({ ref: 'KubernetesAuditLogsConfiguration' }),
)

export type KubernetesAuditLogsConfiguration = v.InferOutput<
  typeof KubernetesAuditLogsConfigurationSchema
>

export const KubernetesConfigurationSchema = v.pipe(
  v.pipe(
    v.object({
      AuditLogs: v.intersect([
        KubernetesAuditLogsConfigurationSchema,
        v.pipe(v.any(), v.description('The status of Kubernetes audit logs as a data source.')),
      ]),
    }),
    v.description('Describes whether any Kubernetes data sources are enabled.'),
  ),
  v.metadata({ ref: 'KubernetesConfiguration' }),
)

export type KubernetesConfiguration = v.InferOutput<typeof KubernetesConfigurationSchema>

export const ScanEc2InstanceWithFindingsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        EbsVolumes: v.intersect([
          BooleanSchema,
          v.pipe(
            v.any(),
            v.description('Describes the configuration for scanning EBS volumes as data source.'),
          ),
        ]),
      }),
    ),
    v.description(
      'Describes whether Malware Protection for EC2 instances with findings will be enabled as a data source.',
    ),
  ),
  v.metadata({ ref: 'ScanEc2InstanceWithFindings' }),
)

export type ScanEc2InstanceWithFindings = v.InferOutput<typeof ScanEc2InstanceWithFindingsSchema>

export const MalwareProtectionConfigurationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ScanEc2InstanceWithFindings: v.intersect([
          ScanEc2InstanceWithFindingsSchema,
          v.pipe(
            v.any(),
            v.description(
              'Describes the configuration of Malware Protection for EC2 instances with findings.',
            ),
          ),
        ]),
      }),
    ),
    v.description('Describes whether Malware Protection will be enabled as a data source.'),
  ),
  v.metadata({ ref: 'MalwareProtectionConfiguration' }),
)

export type MalwareProtectionConfiguration = v.InferOutput<
  typeof MalwareProtectionConfigurationSchema
>

export const TagValueSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(256)),
  v.metadata({ ref: 'TagValue' }),
)

export type TagValue = v.InferOutput<typeof TagValueSchema>

export const DetectorFeatureSchema = v.pipe(
  v.picklist([
    'S3_DATA_EVENTS',
    'EKS_AUDIT_LOGS',
    'EBS_MALWARE_PROTECTION',
    'RDS_LOGIN_EVENTS',
    'EKS_RUNTIME_MONITORING',
    'LAMBDA_NETWORK_LOGS',
  ]),
  v.metadata({ ref: 'DetectorFeature' }),
)

export type DetectorFeature = v.InferOutput<typeof DetectorFeatureSchema>

export const FeatureStatusSchema = v.pipe(
  v.picklist(['ENABLED', 'DISABLED']),
  v.metadata({ ref: 'FeatureStatus' }),
)

export type FeatureStatus = v.InferOutput<typeof FeatureStatusSchema>

export const FeatureAdditionalConfigurationSchema = v.pipe(
  v.literal('EKS_ADDON_MANAGEMENT'),
  v.metadata({ ref: 'FeatureAdditionalConfiguration' }),
)

export type FeatureAdditionalConfiguration = v.InferOutput<
  typeof FeatureAdditionalConfigurationSchema
>

export const DetectorAdditionalConfigurationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Name: v.intersect([
          FeatureAdditionalConfigurationSchema,
          v.pipe(v.any(), v.description('Name of the additional configuration.')),
        ]),
        Status: v.intersect([
          FeatureStatusSchema,
          v.pipe(v.any(), v.description('Status of the additional configuration.')),
        ]),
      }),
    ),
    v.description(
      'Information about the additional configuration for a feature in your GuardDuty account.',
    ),
  ),
  v.metadata({ ref: 'DetectorAdditionalConfiguration' }),
)

export type DetectorAdditionalConfiguration = v.InferOutput<
  typeof DetectorAdditionalConfigurationSchema
>

export const DetectorAdditionalConfigurationsSchema = v.pipe(
  v.array(DetectorAdditionalConfigurationSchema),
  v.metadata({ ref: 'DetectorAdditionalConfigurations' }),
)

export type DetectorAdditionalConfigurations = v.InferOutput<
  typeof DetectorAdditionalConfigurationsSchema
>

export const DetectorFeatureConfigurationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Name: v.intersect([
          DetectorFeatureSchema,
          v.pipe(v.any(), v.description('The name of the feature.')),
        ]),
        Status: v.intersect([
          FeatureStatusSchema,
          v.pipe(v.any(), v.description('The status of the feature.')),
        ]),
        AdditionalConfiguration: v.intersect([
          DetectorAdditionalConfigurationsSchema,
          v.pipe(v.any(), v.description('Additional configuration for a resource.')),
        ]),
      }),
    ),
    v.description('Contains information about a GuardDuty feature.'),
  ),
  v.metadata({ ref: 'DetectorFeatureConfiguration' }),
)

export type DetectorFeatureConfiguration = v.InferOutput<typeof DetectorFeatureConfigurationSchema>

export const FilterNameSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(64)),
  v.metadata({ ref: 'FilterName' }),
)

export type FilterName = v.InferOutput<typeof FilterNameSchema>

export const CreateFilterResponseSchema = v.pipe(
  v.object({
    Name: v.intersect([
      FilterNameSchema,
      v.pipe(v.any(), v.description('The name of the successfully created filter.')),
    ]),
  }),
  v.metadata({ ref: 'CreateFilterResponse' }),
)

export type CreateFilterResponse = v.InferOutput<typeof CreateFilterResponseSchema>

export const EqSchema = v.pipe(v.array(StringSchema), v.metadata({ ref: 'Eq' }))

export type Eq = v.InferOutput<typeof EqSchema>

export const NeqSchema = v.pipe(v.array(StringSchema), v.metadata({ ref: 'Neq' }))

export type Neq = v.InferOutput<typeof NeqSchema>

export const IntegerSchema = v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ ref: 'Integer' }))

export type Integer = v.InferOutput<typeof IntegerSchema>

export const EqualsSchema = v.pipe(v.array(StringSchema), v.metadata({ ref: 'Equals' }))

export type Equals = v.InferOutput<typeof EqualsSchema>

export const NotEqualsSchema = v.pipe(v.array(StringSchema), v.metadata({ ref: 'NotEquals' }))

export type NotEquals = v.InferOutput<typeof NotEqualsSchema>

export const LongSchema = v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ ref: 'Long' }))

export type Long = v.InferOutput<typeof LongSchema>

export const ConditionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Eq: v.intersect([
          EqSchema,
          v.pipe(
            v.any(),
            v.description(
              'Represents the <i>equal</i> condition to be applied to a single field when querying for findings.',
            ),
            v.metadata({ deprecated: true }),
          ),
        ]),
        Neq: v.intersect([
          NeqSchema,
          v.pipe(
            v.any(),
            v.description(
              'Represents the <i>not equal</i> condition to be applied to a single field when querying for findings.',
            ),
            v.metadata({ deprecated: true }),
          ),
        ]),
        Gt: v.intersect([
          IntegerSchema,
          v.pipe(
            v.any(),
            v.description(
              'Represents a <i>greater than</i> condition to be applied to a single field when querying for findings.',
            ),
            v.metadata({ deprecated: true }),
          ),
        ]),
        Gte: v.intersect([
          IntegerSchema,
          v.pipe(
            v.any(),
            v.description(
              'Represents a <i>greater than or equal</i> condition to be applied to a single field when querying for findings.',
            ),
            v.metadata({ deprecated: true }),
          ),
        ]),
        Lt: v.intersect([
          IntegerSchema,
          v.pipe(
            v.any(),
            v.description(
              'Represents a <i>less than</i> condition to be applied to a single field when querying for findings.',
            ),
            v.metadata({ deprecated: true }),
          ),
        ]),
        Lte: v.intersect([
          IntegerSchema,
          v.pipe(
            v.any(),
            v.description(
              'Represents a <i>less than or equal</i> condition to be applied to a single field when querying for findings.',
            ),
            v.metadata({ deprecated: true }),
          ),
        ]),
        Equals: v.intersect([
          EqualsSchema,
          v.pipe(
            v.any(),
            v.description(
              'Represents an <i>equal</i> <b/> condition to be applied to a single field when querying for findings.',
            ),
          ),
        ]),
        NotEquals: v.intersect([
          NotEqualsSchema,
          v.pipe(
            v.any(),
            v.description(
              'Represents a <i>not equal</i> <b/> condition to be applied to a single field when querying for findings.',
            ),
          ),
        ]),
        GreaterThan: v.intersect([
          LongSchema,
          v.pipe(
            v.any(),
            v.description(
              'Represents a <i>greater than</i> condition to be applied to a single field when querying for findings.',
            ),
          ),
        ]),
        GreaterThanOrEqual: v.intersect([
          LongSchema,
          v.pipe(
            v.any(),
            v.description(
              'Represents a <i>greater than or equal</i> condition to be applied to a single field when querying for findings.',
            ),
          ),
        ]),
        LessThan: v.intersect([
          LongSchema,
          v.pipe(
            v.any(),
            v.description(
              'Represents a <i>less than</i> condition to be applied to a single field when querying for findings.',
            ),
          ),
        ]),
        LessThanOrEqual: v.intersect([
          LongSchema,
          v.pipe(
            v.any(),
            v.description(
              'Represents a <i>less than or equal</i> condition to be applied to a single field when querying for findings.',
            ),
          ),
        ]),
      }),
    ),
    v.description('Contains information about the condition.'),
  ),
  v.metadata({ ref: 'Condition' }),
)

export type Condition = v.InferOutput<typeof ConditionSchema>

export const CriterionSchema = v.pipe(
  v.record(v.string(), ConditionSchema),
  v.metadata({ ref: 'Criterion' }),
)

export type Criterion = v.InferOutput<typeof CriterionSchema>

export const CreateIPSetResponseSchema = v.pipe(
  v.object({
    IpSetId: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The ID of the IPSet resource.')),
    ]),
  }),
  v.metadata({ ref: 'CreateIPSetResponse' }),
)

export type CreateIPSetResponse = v.InferOutput<typeof CreateIPSetResponseSchema>

export const AccountIdSchema = v.pipe(
  v.pipe(v.string(), v.codePoints(12)),
  v.metadata({ ref: 'AccountId' }),
)

export type AccountId = v.InferOutput<typeof AccountIdSchema>

export const UnprocessedAccountSchema = v.pipe(
  v.pipe(
    v.object({
      AccountId: v.intersect([
        AccountIdSchema,
        v.pipe(v.any(), v.description('The Amazon Web Services account ID.')),
      ]),
      Result: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description("A reason why the account hasn't been processed.")),
      ]),
    }),
    v.description("Contains information about the accounts that weren't processed."),
  ),
  v.metadata({ ref: 'UnprocessedAccount' }),
)

export type UnprocessedAccount = v.InferOutput<typeof UnprocessedAccountSchema>

export const UnprocessedAccountsSchema = v.pipe(
  v.pipe(v.array(UnprocessedAccountSchema), v.minLength(0), v.maxLength(50)),
  v.metadata({ ref: 'UnprocessedAccounts' }),
)

export type UnprocessedAccounts = v.InferOutput<typeof UnprocessedAccountsSchema>

export const CreateMembersResponseSchema = v.pipe(
  v.object({
    UnprocessedAccounts: v.intersect([
      UnprocessedAccountsSchema,
      v.pipe(
        v.any(),
        v.description(
          'A list of objects that include the <code>accountIds</code> of the unprocessed accounts and a result string that explains why each was unprocessed.',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'CreateMembersResponse' }),
)

export type CreateMembersResponse = v.InferOutput<typeof CreateMembersResponseSchema>

export const EmailSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
  v.metadata({ ref: 'Email' }),
)

export type Email = v.InferOutput<typeof EmailSchema>

export const AccountDetailSchema = v.pipe(
  v.pipe(
    v.object({
      AccountId: v.intersect([
        AccountIdSchema,
        v.pipe(v.any(), v.description('The member account ID.')),
      ]),
      Email: v.intersect([
        EmailSchema,
        v.pipe(v.any(), v.description('The email address of the member account.')),
      ]),
    }),
    v.description('Contains information about the account.'),
  ),
  v.metadata({ ref: 'AccountDetail' }),
)

export type AccountDetail = v.InferOutput<typeof AccountDetailSchema>

export const CreatePublishingDestinationResponseSchema = v.pipe(
  v.object({
    DestinationId: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The ID of the publishing destination that is created.')),
    ]),
  }),
  v.metadata({ ref: 'CreatePublishingDestinationResponse' }),
)

export type CreatePublishingDestinationResponse = v.InferOutput<
  typeof CreatePublishingDestinationResponseSchema
>

export const CreateSampleFindingsResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'CreateSampleFindingsResponse' }),
)

export type CreateSampleFindingsResponse = v.InferOutput<typeof CreateSampleFindingsResponseSchema>

export const FindingTypeSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
  v.metadata({ ref: 'FindingType' }),
)

export type FindingType = v.InferOutput<typeof FindingTypeSchema>

export const CreateThreatIntelSetResponseSchema = v.pipe(
  v.object({
    ThreatIntelSetId: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The ID of the ThreatIntelSet resource.')),
    ]),
  }),
  v.metadata({ ref: 'CreateThreatIntelSetResponse' }),
)

export type CreateThreatIntelSetResponse = v.InferOutput<typeof CreateThreatIntelSetResponseSchema>

export const DeclineInvitationsResponseSchema = v.pipe(
  v.object({
    UnprocessedAccounts: v.intersect([
      UnprocessedAccountsSchema,
      v.pipe(
        v.any(),
        v.description(
          'A list of objects that contain the unprocessed account and a result string that explains why it was unprocessed.',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'DeclineInvitationsResponse' }),
)

export type DeclineInvitationsResponse = v.InferOutput<typeof DeclineInvitationsResponseSchema>

export const DeleteDetectorResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteDetectorResponse' }),
)

export type DeleteDetectorResponse = v.InferOutput<typeof DeleteDetectorResponseSchema>

export const DeleteFilterResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteFilterResponse' }),
)

export type DeleteFilterResponse = v.InferOutput<typeof DeleteFilterResponseSchema>

export const DeleteIPSetResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteIPSetResponse' }),
)

export type DeleteIPSetResponse = v.InferOutput<typeof DeleteIPSetResponseSchema>

export const DeleteInvitationsResponseSchema = v.pipe(
  v.object({
    UnprocessedAccounts: v.intersect([
      UnprocessedAccountsSchema,
      v.pipe(
        v.any(),
        v.description(
          'A list of objects that contain the unprocessed account and a result string that explains why it was unprocessed.',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'DeleteInvitationsResponse' }),
)

export type DeleteInvitationsResponse = v.InferOutput<typeof DeleteInvitationsResponseSchema>

export const DeleteMembersResponseSchema = v.pipe(
  v.object({
    UnprocessedAccounts: v.intersect([
      UnprocessedAccountsSchema,
      v.pipe(v.any(), v.description('The accounts that could not be processed.')),
    ]),
  }),
  v.metadata({ ref: 'DeleteMembersResponse' }),
)

export type DeleteMembersResponse = v.InferOutput<typeof DeleteMembersResponseSchema>

export const DeletePublishingDestinationResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeletePublishingDestinationResponse' }),
)

export type DeletePublishingDestinationResponse = v.InferOutput<
  typeof DeletePublishingDestinationResponseSchema
>

export const DeleteThreatIntelSetResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteThreatIntelSetResponse' }),
)

export type DeleteThreatIntelSetResponse = v.InferOutput<typeof DeleteThreatIntelSetResponseSchema>

export const NonEmptyStringSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(200)),
  v.metadata({ ref: 'NonEmptyString' }),
)

export type NonEmptyString = v.InferOutput<typeof NonEmptyStringSchema>

export const ScanStatusSchema = v.pipe(
  v.picklist(['RUNNING', 'COMPLETED', 'FAILED']),
  v.metadata({ ref: 'ScanStatus' }),
)

export type ScanStatus = v.InferOutput<typeof ScanStatusSchema>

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

export const TriggerDetailsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        GuardDutyFindingId: v.intersect([
          NonEmptyStringSchema,
          v.pipe(
            v.any(),
            v.description('The ID of the GuardDuty finding that triggered the malware scan.'),
          ),
        ]),
        Description: v.intersect([
          NonEmptyStringSchema,
          v.pipe(v.any(), v.description('The description of the scan trigger.')),
        ]),
      }),
    ),
    v.description('Represents the reason the scan was triggered.'),
  ),
  v.metadata({ ref: 'TriggerDetails' }),
)

export type TriggerDetails = v.InferOutput<typeof TriggerDetailsSchema>

export const InstanceArnSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^arn:(aws|aws-cn|aws-us-gov):[a-z]+:[a-z]+(-[0-9]+|-[a-z]+)+:([0-9]{12}):[a-z\-]+\/[a-zA-Z0-9]*$/,
    ),
  ),
  v.metadata({ ref: 'InstanceArn' }),
)

export type InstanceArn = v.InferOutput<typeof InstanceArnSchema>

export const ResourceDetailsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        InstanceArn: v.intersect([
          InstanceArnSchema,
          v.pipe(v.any(), v.description('InstanceArn that was scanned in the scan entry.')),
        ]),
      }),
    ),
    v.description('Represents the resources that were scanned in the scan entry.'),
  ),
  v.metadata({ ref: 'ResourceDetails' }),
)

export type ResourceDetails = v.InferOutput<typeof ResourceDetailsSchema>

export const ScanResultSchema = v.pipe(
  v.picklist(['CLEAN', 'INFECTED']),
  v.metadata({ ref: 'ScanResult' }),
)

export type ScanResult = v.InferOutput<typeof ScanResultSchema>

export const ScanResultDetailsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ScanResult: v.intersect([
          ScanResultSchema,
          v.pipe(v.any(), v.description('An enum value representing possible scan results.')),
        ]),
      }),
    ),
    v.description('Represents the result of the scan.'),
  ),
  v.metadata({ ref: 'ScanResultDetails' }),
)

export type ScanResultDetails = v.InferOutput<typeof ScanResultDetailsSchema>

export const PositiveLongSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(0)),
  v.metadata({ ref: 'PositiveLong' }),
)

export type PositiveLong = v.InferOutput<typeof PositiveLongSchema>

export const VolumeDetailSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        VolumeArn: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('EBS volume Arn information.')),
        ]),
        VolumeType: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The EBS volume type.')),
        ]),
        DeviceName: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The device name for the EBS volume.')),
        ]),
        VolumeSizeInGB: v.intersect([
          IntegerSchema,
          v.pipe(v.any(), v.description('EBS volume size in GB.')),
        ]),
        EncryptionType: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('EBS volume encryption type.')),
        ]),
        SnapshotArn: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('Snapshot Arn of the EBS volume.')),
        ]),
        KmsKeyArn: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('KMS key Arn used to encrypt the EBS volume.')),
        ]),
      }),
    ),
    v.description('Contains EBS volume details.'),
  ),
  v.metadata({ ref: 'VolumeDetail' }),
)

export type VolumeDetail = v.InferOutput<typeof VolumeDetailSchema>

export const VolumeDetailsSchema = v.pipe(
  v.array(VolumeDetailSchema),
  v.metadata({ ref: 'VolumeDetails' }),
)

export type VolumeDetails = v.InferOutput<typeof VolumeDetailsSchema>

export const ScanSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        DetectorId: v.intersect([
          DetectorIdSchema,
          v.pipe(
            v.any(),
            v.description('The unique ID of the detector that the request is associated with.'),
          ),
        ]),
        AdminDetectorId: v.intersect([
          DetectorIdSchema,
          v.pipe(
            v.any(),
            v.description(
              'The unique detector ID of the administrator account that the request is associated with. Note that this value will be the same as the one used for <code>DetectorId</code> if the account is an administrator.',
            ),
          ),
        ]),
        ScanId: v.intersect([
          NonEmptyStringSchema,
          v.pipe(v.any(), v.description('The unique scan ID associated with a scan entry.')),
        ]),
        ScanStatus: v.intersect([
          ScanStatusSchema,
          v.pipe(v.any(), v.description('An enum value representing possible scan statuses.')),
        ]),
        FailureReason: v.intersect([
          NonEmptyStringSchema,
          v.pipe(v.any(), v.description('Represents the reason for FAILED scan status.')),
        ]),
        ScanStartTime: v.intersect([
          TimestampSchema,
          v.pipe(v.any(), v.description('The timestamp of when the scan was triggered.')),
        ]),
        ScanEndTime: v.intersect([
          TimestampSchema,
          v.pipe(v.any(), v.description('The timestamp of when the scan was finished.')),
        ]),
        TriggerDetails: v.intersect([
          TriggerDetailsSchema,
          v.pipe(v.any(), v.description('Specifies the reason why the scan was initiated.')),
        ]),
        ResourceDetails: v.intersect([
          ResourceDetailsSchema,
          v.pipe(
            v.any(),
            v.description('Represents the resources that were scanned in the scan entry.'),
          ),
        ]),
        ScanResultDetails: v.intersect([
          ScanResultDetailsSchema,
          v.pipe(v.any(), v.description('Represents the result of the scan.')),
        ]),
        AccountId: v.intersect([
          AccountIdSchema,
          v.pipe(v.any(), v.description('The ID for the account that belongs to the scan.')),
        ]),
        TotalBytes: v.intersect([
          PositiveLongSchema,
          v.pipe(v.any(), v.description('Represents total bytes that were scanned.')),
        ]),
        FileCount: v.intersect([
          PositiveLongSchema,
          v.pipe(v.any(), v.description('Represents the number of files that were scanned.')),
        ]),
        AttachedVolumes: v.intersect([
          VolumeDetailsSchema,
          v.pipe(
            v.any(),
            v.description(
              'List of volumes that were attached to the original instance to be scanned.',
            ),
          ),
        ]),
      }),
    ),
    v.description('Contains information about a malware scan.'),
  ),
  v.metadata({ ref: 'Scan' }),
)

export type Scan = v.InferOutput<typeof ScanSchema>

export const ScansSchema = v.pipe(v.array(ScanSchema), v.metadata({ ref: 'Scans' }))

export type Scans = v.InferOutput<typeof ScansSchema>

export const DescribeMalwareScansResponseSchema = v.pipe(
  v.object({
    Scans: v.intersect([
      ScansSchema,
      v.pipe(v.any(), v.description('Contains information about malware scans.')),
    ]),
    NextToken: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The pagination parameter to be used on the next list operation to retrieve more items.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'DescribeMalwareScansResponse' }),
)

export type DescribeMalwareScansResponse = v.InferOutput<typeof DescribeMalwareScansResponseSchema>

export const CriterionKeySchema = v.pipe(
  v.picklist([
    'EC2_INSTANCE_ARN',
    'SCAN_ID',
    'ACCOUNT_ID',
    'GUARDDUTY_FINDING_ID',
    'SCAN_START_TIME',
    'SCAN_STATUS',
  ]),
  v.metadata({ ref: 'CriterionKey' }),
)

export type CriterionKey = v.InferOutput<typeof CriterionKeySchema>

export const LongValueSchema = v.pipe(
  v.pipe(v.number(), v.integer()),
  v.metadata({ ref: 'LongValue' }),
)

export type LongValue = v.InferOutput<typeof LongValueSchema>

export const FilterConditionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        EqualsValue: v.intersect([
          NonEmptyStringSchema,
          v.pipe(
            v.any(),
            v.description(
              'Represents an <i>equal</i> <b/> condition to be applied to a single field when querying for scan entries.',
            ),
          ),
        ]),
        GreaterThan: v.intersect([
          LongValueSchema,
          v.pipe(
            v.any(),
            v.description(
              'Represents a <i>greater than</i> condition to be applied to a single field when querying for scan entries.',
            ),
          ),
        ]),
        LessThan: v.intersect([
          LongValueSchema,
          v.pipe(
            v.any(),
            v.description(
              'Represents a <i>less than</i> condition to be applied to a single field when querying for scan entries.',
            ),
          ),
        ]),
      }),
    ),
    v.description('Contains information about the condition.'),
  ),
  v.metadata({ ref: 'FilterCondition' }),
)

export type FilterCondition = v.InferOutput<typeof FilterConditionSchema>

export const FilterCriterionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        CriterionKey: v.intersect([
          CriterionKeySchema,
          v.pipe(
            v.any(),
            v.description(
              'An enum value representing possible scan properties to match with given scan entries.',
            ),
          ),
        ]),
        FilterCondition: v.intersect([
          FilterConditionSchema,
          v.pipe(v.any(), v.description('Contains information about the condition.')),
        ]),
      }),
    ),
    v.description(
      'Represents a condition that when matched will be added to the response of the operation. Irrespective of using any filter criteria, an administrator account can view the scan entries for all of its member accounts. However, each member account can view the scan entries only for their own account.',
    ),
  ),
  v.metadata({ ref: 'FilterCriterion' }),
)

export type FilterCriterion = v.InferOutput<typeof FilterCriterionSchema>

export const FilterCriterionListSchema = v.pipe(
  v.pipe(v.array(FilterCriterionSchema), v.minLength(0), v.maxLength(1)),
  v.metadata({ ref: 'FilterCriterionList' }),
)

export type FilterCriterionList = v.InferOutput<typeof FilterCriterionListSchema>

export const OrderBySchema = v.pipe(v.picklist(['ASC', 'DESC']), v.metadata({ ref: 'OrderBy' }))

export type OrderBy = v.InferOutput<typeof OrderBySchema>

export const OrganizationS3LogsConfigurationResultSchema = v.pipe(
  v.pipe(
    v.object({
      AutoEnable: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'A value that describes whether S3 data event logs are automatically enabled for new members of the organization.',
          ),
        ),
      ]),
    }),
    v.description(
      'The current configuration of S3 data event logs as a data source for the organization.',
    ),
  ),
  v.metadata({ ref: 'OrganizationS3LogsConfigurationResult' }),
)

export type OrganizationS3LogsConfigurationResult = v.InferOutput<
  typeof OrganizationS3LogsConfigurationResultSchema
>

export const OrganizationKubernetesAuditLogsConfigurationResultSchema = v.pipe(
  v.pipe(
    v.object({
      AutoEnable: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'Whether Kubernetes audit logs data source should be auto-enabled for new members joining the organization.',
          ),
        ),
      ]),
    }),
    v.description(
      'The current configuration of Kubernetes audit logs as a data source for the organization.',
    ),
  ),
  v.metadata({ ref: 'OrganizationKubernetesAuditLogsConfigurationResult' }),
)

export type OrganizationKubernetesAuditLogsConfigurationResult = v.InferOutput<
  typeof OrganizationKubernetesAuditLogsConfigurationResultSchema
>

export const OrganizationKubernetesConfigurationResultSchema = v.pipe(
  v.pipe(
    v.object({
      AuditLogs: v.intersect([
        OrganizationKubernetesAuditLogsConfigurationResultSchema,
        v.pipe(
          v.any(),
          v.description(
            'The current configuration of Kubernetes audit logs as a data source for the organization.',
          ),
        ),
      ]),
    }),
    v.description('The current configuration of all Kubernetes data sources for the organization.'),
  ),
  v.metadata({ ref: 'OrganizationKubernetesConfigurationResult' }),
)

export type OrganizationKubernetesConfigurationResult = v.InferOutput<
  typeof OrganizationKubernetesConfigurationResultSchema
>

export const OrganizationEbsVolumesResultSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        AutoEnable: v.intersect([
          BooleanSchema,
          v.pipe(
            v.any(),
            v.description(
              'An object that contains the status of whether scanning EBS volumes should be auto-enabled for new members joining the organization.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'An object that contains information on the status of whether EBS volumes scanning will be enabled as a data source for an organization.',
    ),
  ),
  v.metadata({ ref: 'OrganizationEbsVolumesResult' }),
)

export type OrganizationEbsVolumesResult = v.InferOutput<typeof OrganizationEbsVolumesResultSchema>

export const OrganizationScanEc2InstanceWithFindingsResultSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        EbsVolumes: v.intersect([
          OrganizationEbsVolumesResultSchema,
          v.pipe(
            v.any(),
            v.description(
              'Describes the configuration for scanning EBS volumes for an organization.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'An object that contains information on the status of scanning EC2 instances with findings for an organization.',
    ),
  ),
  v.metadata({ ref: 'OrganizationScanEc2InstanceWithFindingsResult' }),
)

export type OrganizationScanEc2InstanceWithFindingsResult = v.InferOutput<
  typeof OrganizationScanEc2InstanceWithFindingsResultSchema
>

export const OrganizationMalwareProtectionConfigurationResultSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ScanEc2InstanceWithFindings: v.intersect([
          OrganizationScanEc2InstanceWithFindingsResultSchema,
          v.pipe(
            v.any(),
            v.description(
              'Describes the configuration for scanning EC2 instances with findings for an organization.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'An object that contains information on the status of all Malware Protection data source for an organization.',
    ),
  ),
  v.metadata({ ref: 'OrganizationMalwareProtectionConfigurationResult' }),
)

export type OrganizationMalwareProtectionConfigurationResult = v.InferOutput<
  typeof OrganizationMalwareProtectionConfigurationResultSchema
>

export const OrganizationDataSourceConfigurationsResultSchema = v.pipe(
  v.pipe(
    v.object({
      S3Logs: v.intersect([
        OrganizationS3LogsConfigurationResultSchema,
        v.pipe(
          v.any(),
          v.description('Describes whether S3 data event logs are enabled as a data source.'),
        ),
      ]),
      Kubernetes: v.optional(
        v.intersect([
          OrganizationKubernetesConfigurationResultSchema,
          v.pipe(v.any(), v.description('Describes the configuration of Kubernetes data sources.')),
        ]),
      ),
      MalwareProtection: v.optional(
        v.intersect([
          OrganizationMalwareProtectionConfigurationResultSchema,
          v.pipe(
            v.any(),
            v.description(
              'Describes the configuration of Malware Protection data source for an organization.',
            ),
          ),
        ]),
      ),
    }),
    v.description(
      'An object that contains information on which data sources are automatically enabled for new members within the organization.',
    ),
  ),
  v.metadata({ ref: 'OrganizationDataSourceConfigurationsResult' }),
)

export type OrganizationDataSourceConfigurationsResult = v.InferOutput<
  typeof OrganizationDataSourceConfigurationsResultSchema
>

export const OrgFeatureSchema = v.pipe(
  v.picklist([
    'S3_DATA_EVENTS',
    'EKS_AUDIT_LOGS',
    'EBS_MALWARE_PROTECTION',
    'RDS_LOGIN_EVENTS',
    'EKS_RUNTIME_MONITORING',
    'LAMBDA_NETWORK_LOGS',
  ]),
  v.metadata({ ref: 'OrgFeature' }),
)

export type OrgFeature = v.InferOutput<typeof OrgFeatureSchema>

export const OrgFeatureStatusSchema = v.pipe(
  v.picklist(['NEW', 'NONE']),
  v.metadata({ ref: 'OrgFeatureStatus' }),
)

export type OrgFeatureStatus = v.InferOutput<typeof OrgFeatureStatusSchema>

export const OrgFeatureAdditionalConfigurationSchema = v.pipe(
  v.literal('EKS_ADDON_MANAGEMENT'),
  v.metadata({ ref: 'OrgFeatureAdditionalConfiguration' }),
)

export type OrgFeatureAdditionalConfiguration = v.InferOutput<
  typeof OrgFeatureAdditionalConfigurationSchema
>

export const OrganizationAdditionalConfigurationResultSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Name: v.intersect([
          OrgFeatureAdditionalConfigurationSchema,
          v.pipe(
            v.any(),
            v.description(
              'The name of the additional configuration that is configured for the member accounts within the organization.',
            ),
          ),
        ]),
        AutoEnable: v.intersect([
          OrgFeatureStatusSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>Describes how The status of the additional configuration that are configured for the member accounts within the organization.</p> <p>If you set <code>AutoEnable</code> to <code>NEW</code>, a feature will be configured for only the new accounts when they join the organization.</p> <p>If you set <code>AutoEnable</code> to <code>NONE</code>, no feature will be configured for the accounts when they join the organization.</p>',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'A list of additional configuration which will be configured for the organization.',
    ),
  ),
  v.metadata({ ref: 'OrganizationAdditionalConfigurationResult' }),
)

export type OrganizationAdditionalConfigurationResult = v.InferOutput<
  typeof OrganizationAdditionalConfigurationResultSchema
>

export const OrganizationAdditionalConfigurationResultsSchema = v.pipe(
  v.array(OrganizationAdditionalConfigurationResultSchema),
  v.metadata({ ref: 'OrganizationAdditionalConfigurationResults' }),
)

export type OrganizationAdditionalConfigurationResults = v.InferOutput<
  typeof OrganizationAdditionalConfigurationResultsSchema
>

export const OrganizationFeatureConfigurationResultSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Name: v.intersect([
          OrgFeatureSchema,
          v.pipe(
            v.any(),
            v.description(
              'The name of the feature that is configured for the member accounts within the organization.',
            ),
          ),
        ]),
        AutoEnable: v.intersect([
          OrgFeatureStatusSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>Describes how The status of the feature that are configured for the member accounts within the organization.</p> <p>If you set <code>AutoEnable</code> to <code>NEW</code>, a feature will be configured for only the new accounts when they join the organization.</p> <p>If you set <code>AutoEnable</code> to <code>NONE</code>, no feature will be configured for the accounts when they join the organization.</p>',
            ),
          ),
        ]),
        AdditionalConfiguration: v.intersect([
          OrganizationAdditionalConfigurationResultsSchema,
          v.pipe(
            v.any(),
            v.description(
              'The additional configuration that is configured for the member accounts within the organization.',
            ),
          ),
        ]),
      }),
    ),
    v.description('A list of features which will be configured for the organization.'),
  ),
  v.metadata({ ref: 'OrganizationFeatureConfigurationResult' }),
)

export type OrganizationFeatureConfigurationResult = v.InferOutput<
  typeof OrganizationFeatureConfigurationResultSchema
>

export const OrganizationFeaturesConfigurationsResultsSchema = v.pipe(
  v.array(OrganizationFeatureConfigurationResultSchema),
  v.metadata({ ref: 'OrganizationFeaturesConfigurationsResults' }),
)

export type OrganizationFeaturesConfigurationsResults = v.InferOutput<
  typeof OrganizationFeaturesConfigurationsResultsSchema
>

export const AutoEnableMembersSchema = v.pipe(
  v.picklist(['NEW', 'ALL', 'NONE']),
  v.metadata({ ref: 'AutoEnableMembers' }),
)

export type AutoEnableMembers = v.InferOutput<typeof AutoEnableMembersSchema>

export const DescribeOrganizationConfigurationResponseSchema = v.pipe(
  v.object({
    AutoEnable: v.optional(
      v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Indicates whether GuardDuty is automatically enabled for accounts added to the organization.</p> <p>Even though this is still supported, we recommend using <code>AutoEnableOrganizationMembers</code> to achieve the similar results.</p>This field is deprecated, use AutoEnableOrganizationMembers instead',
          ),
          v.metadata({ deprecated: true }),
        ),
      ]),
    ),
    MemberAccountLimitReached: v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          'Indicates whether the maximum number of allowed member accounts are already associated with the delegated administrator account for your organization.',
        ),
      ),
    ]),
    DataSources: v.optional(
      v.intersect([
        OrganizationDataSourceConfigurationsResultSchema,
        v.pipe(
          v.any(),
          v.description(
            'Describes which data sources are enabled automatically for member accounts.This parameter is deprecated, use Features instead',
          ),
          v.metadata({ deprecated: true }),
        ),
      ]),
    ),
    Features: v.optional(
      v.intersect([
        OrganizationFeaturesConfigurationsResultsSchema,
        v.pipe(
          v.any(),
          v.description('A list of features that are configured for this organization.'),
        ),
      ]),
    ),
    NextToken: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The pagination parameter to be used on the next list operation to retrieve more items.',
          ),
        ),
      ]),
    ),
    AutoEnableOrganizationMembers: v.optional(
      v.intersect([
        AutoEnableMembersSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Indicates the auto-enablement configuration of GuardDuty for the member accounts in the organization.</p> <ul> <li> <p> <code>NEW</code>: Indicates that when a new account joins the organization, they will have GuardDuty enabled automatically. </p> </li> <li> <p> <code>ALL</code>: Indicates that all accounts in the Amazon Web Services Organization have GuardDuty enabled automatically. This includes <code>NEW</code> accounts that join the organization and accounts that may have been suspended or removed from the organization in GuardDuty.</p> </li> <li> <p> <code>NONE</code>: Indicates that GuardDuty will not be automatically enabled for any accounts in the organization. GuardDuty must be managed for each account individually by the administrator.</p> </li> </ul>',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'DescribeOrganizationConfigurationResponse' }),
)

export type DescribeOrganizationConfigurationResponse = v.InferOutput<
  typeof DescribeOrganizationConfigurationResponseSchema
>

export const DestinationTypeSchema = v.pipe(v.literal('S3'), v.metadata({ ref: 'DestinationType' }))

export type DestinationType = v.InferOutput<typeof DestinationTypeSchema>

export const PublishingStatusSchema = v.pipe(
  v.picklist([
    'PENDING_VERIFICATION',
    'PUBLISHING',
    'UNABLE_TO_PUBLISH_FIX_DESTINATION_PROPERTY',
    'STOPPED',
  ]),
  v.metadata({ ref: 'PublishingStatus' }),
)

export type PublishingStatus = v.InferOutput<typeof PublishingStatusSchema>

export const DestinationPropertiesSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        DestinationArn: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The ARN of the resource to publish to.</p> <p>To specify an S3 bucket folder use the following format: <code>arn:aws:s3:::DOC-EXAMPLE-BUCKET/myFolder/</code> </p>',
            ),
          ),
        ]),
        KmsKeyArn: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The ARN of the KMS key to use for encryption.')),
        ]),
      }),
    ),
    v.description(
      'Contains the Amazon Resource Name (ARN) of the resource to publish to, such as an S3 bucket, and the ARN of the KMS key to use to encrypt published findings.',
    ),
  ),
  v.metadata({ ref: 'DestinationProperties' }),
)

export type DestinationProperties = v.InferOutput<typeof DestinationPropertiesSchema>

export const DescribePublishingDestinationResponseSchema = v.pipe(
  v.object({
    DestinationId: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The ID of the publishing destination.')),
    ]),
    DestinationType: v.intersect([
      DestinationTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'The type of publishing destination. Currently, only Amazon S3 buckets are supported.',
        ),
      ),
    ]),
    Status: v.intersect([
      PublishingStatusSchema,
      v.pipe(v.any(), v.description('The status of the publishing destination.')),
    ]),
    PublishingFailureStartTimestamp: v.intersect([
      LongSchema,
      v.pipe(
        v.any(),
        v.description(
          'The time, in epoch millisecond format, at which GuardDuty was first unable to publish findings to the destination.',
        ),
      ),
    ]),
    DestinationProperties: v.intersect([
      DestinationPropertiesSchema,
      v.pipe(
        v.any(),
        v.description(
          'A <code>DestinationProperties</code> object that includes the <code>DestinationArn</code> and <code>KmsKeyArn</code> of the publishing destination.',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'DescribePublishingDestinationResponse' }),
)

export type DescribePublishingDestinationResponse = v.InferOutput<
  typeof DescribePublishingDestinationResponseSchema
>

export const DisableOrganizationAdminAccountResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DisableOrganizationAdminAccountResponse' }),
)

export type DisableOrganizationAdminAccountResponse = v.InferOutput<
  typeof DisableOrganizationAdminAccountResponseSchema
>

export const DisassociateFromAdministratorAccountResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DisassociateFromAdministratorAccountResponse' }),
)

export type DisassociateFromAdministratorAccountResponse = v.InferOutput<
  typeof DisassociateFromAdministratorAccountResponseSchema
>

export const DisassociateFromMasterAccountResponseSchema = v.pipe(
  v.pipe(
    v.partial(v.object({})),
    v.description(
      'This output is deprecated, use DisassociateFromAdministratorAccountResponse instead',
    ),
    v.metadata({ deprecated: true }),
  ),
  v.metadata({ ref: 'DisassociateFromMasterAccountResponse' }),
)

export type DisassociateFromMasterAccountResponse = v.InferOutput<
  typeof DisassociateFromMasterAccountResponseSchema
>

export const DisassociateMembersResponseSchema = v.pipe(
  v.object({
    UnprocessedAccounts: v.intersect([
      UnprocessedAccountsSchema,
      v.pipe(
        v.any(),
        v.description(
          'A list of objects that contain the unprocessed account and a result string that explains why it was unprocessed.',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'DisassociateMembersResponse' }),
)

export type DisassociateMembersResponse = v.InferOutput<typeof DisassociateMembersResponseSchema>

export const EnableOrganizationAdminAccountResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'EnableOrganizationAdminAccountResponse' }),
)

export type EnableOrganizationAdminAccountResponse = v.InferOutput<
  typeof EnableOrganizationAdminAccountResponseSchema
>

export const AdministratorSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        AccountId: v.intersect([
          AccountIdSchema,
          v.pipe(
            v.any(),
            v.description('The ID of the account used as the administrator account.'),
          ),
        ]),
        InvitationId: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The value that is used to validate the administrator account to the member account.',
            ),
          ),
        ]),
        RelationshipStatus: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The status of the relationship between the administrator and member accounts.',
            ),
          ),
        ]),
        InvitedAt: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The timestamp when the invitation was sent.')),
        ]),
      }),
    ),
    v.description('Contains information about the administrator account and invitation.'),
  ),
  v.metadata({ ref: 'Administrator' }),
)

export type Administrator = v.InferOutput<typeof AdministratorSchema>

export const GetAdministratorAccountResponseSchema = v.pipe(
  v.object({
    Administrator: v.intersect([
      AdministratorSchema,
      v.pipe(v.any(), v.description('The administrator account details.')),
    ]),
  }),
  v.metadata({ ref: 'GetAdministratorAccountResponse' }),
)

export type GetAdministratorAccountResponse = v.InferOutput<
  typeof GetAdministratorAccountResponseSchema
>

export const CountByResourceTypeSchema = v.pipe(
  v.record(v.string(), LongSchema),
  v.metadata({ ref: 'CountByResourceType' }),
)

export type CountByResourceType = v.InferOutput<typeof CountByResourceTypeSchema>

export const CountByCoverageStatusSchema = v.pipe(
  v.record(v.string(), LongSchema),
  v.metadata({ ref: 'CountByCoverageStatus' }),
)

export type CountByCoverageStatus = v.InferOutput<typeof CountByCoverageStatusSchema>

export const CoverageStatisticsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        CountByResourceType: v.intersect([
          CountByResourceTypeSchema,
          v.pipe(
            v.any(),
            v.description(
              'Represents coverage statistics for EKS clusters aggregated by resource type.',
            ),
          ),
        ]),
        CountByCoverageStatus: v.intersect([
          CountByCoverageStatusSchema,
          v.pipe(
            v.any(),
            v.description(
              'Represents coverage statistics for EKS clusters aggregated by coverage status.',
            ),
          ),
        ]),
      }),
    ),
    v.description('Information about the coverage statistics for a resource.'),
  ),
  v.metadata({ ref: 'CoverageStatistics' }),
)

export type CoverageStatistics = v.InferOutput<typeof CoverageStatisticsSchema>

export const GetCoverageStatisticsResponseSchema = v.pipe(
  v.partial(
    v.object({
      CoverageStatistics: v.intersect([
        CoverageStatisticsSchema,
        v.pipe(
          v.any(),
          v.description(
            'Represents the count aggregated by the <code>statusCode</code> and <code>resourceType</code>.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetCoverageStatisticsResponse' }),
)

export type GetCoverageStatisticsResponse = v.InferOutput<
  typeof GetCoverageStatisticsResponseSchema
>

export const CoverageFilterCriterionKeySchema = v.pipe(
  v.picklist(['ACCOUNT_ID', 'CLUSTER_NAME', 'RESOURCE_TYPE', 'COVERAGE_STATUS', 'ADDON_VERSION']),
  v.metadata({ ref: 'CoverageFilterCriterionKey' }),
)

export type CoverageFilterCriterionKey = v.InferOutput<typeof CoverageFilterCriterionKeySchema>

export const CoverageFilterConditionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Equals: v.intersect([
          EqualsSchema,
          v.pipe(
            v.any(),
            v.description(
              'Represents an equal condition that is applied to a single field while retrieving the coverage details.',
            ),
          ),
        ]),
        NotEquals: v.intersect([
          NotEqualsSchema,
          v.pipe(
            v.any(),
            v.description(
              'Represents a not equal condition that is applied to a single field while retrieving the coverage details.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'Represents a condition that when matched will be added to the response of the operation.',
    ),
  ),
  v.metadata({ ref: 'CoverageFilterCondition' }),
)

export type CoverageFilterCondition = v.InferOutput<typeof CoverageFilterConditionSchema>

export const CoverageFilterCriterionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        CriterionKey: v.intersect([
          CoverageFilterCriterionKeySchema,
          v.pipe(v.any(), v.description('An enum value representing possible filter fields.')),
        ]),
        FilterCondition: v.intersect([
          CoverageFilterConditionSchema,
          v.pipe(v.any(), v.description('Contains information about the condition.')),
        ]),
      }),
    ),
    v.description(
      'Represents a condition that when matched will be added to the response of the operation.',
    ),
  ),
  v.metadata({ ref: 'CoverageFilterCriterion' }),
)

export type CoverageFilterCriterion = v.InferOutput<typeof CoverageFilterCriterionSchema>

export const CoverageFilterCriterionListSchema = v.pipe(
  v.pipe(v.array(CoverageFilterCriterionSchema), v.minLength(0), v.maxLength(50)),
  v.metadata({ ref: 'CoverageFilterCriterionList' }),
)

export type CoverageFilterCriterionList = v.InferOutput<typeof CoverageFilterCriterionListSchema>

export const CoverageStatisticsTypeSchema = v.pipe(
  v.picklist(['COUNT_BY_RESOURCE_TYPE', 'COUNT_BY_COVERAGE_STATUS']),
  v.metadata({ ref: 'CoverageStatisticsType' }),
)

export type CoverageStatisticsType = v.InferOutput<typeof CoverageStatisticsTypeSchema>

export const FindingPublishingFrequencySchema = v.pipe(
  v.picklist(['FIFTEEN_MINUTES', 'ONE_HOUR', 'SIX_HOURS']),
  v.metadata({ ref: 'FindingPublishingFrequency' }),
)

export type FindingPublishingFrequency = v.InferOutput<typeof FindingPublishingFrequencySchema>

export const DetectorStatusSchema = v.pipe(
  v.picklist(['ENABLED', 'DISABLED']),
  v.metadata({ ref: 'DetectorStatus' }),
)

export type DetectorStatus = v.InferOutput<typeof DetectorStatusSchema>

export const CloudTrailConfigurationResultSchema = v.pipe(
  v.pipe(
    v.object({
      Status: v.intersect([
        DataSourceStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            'Describes whether CloudTrail is enabled as a data source for the detector.',
          ),
        ),
      ]),
    }),
    v.description(
      'Contains information on the status of CloudTrail as a data source for the detector.',
    ),
  ),
  v.metadata({ ref: 'CloudTrailConfigurationResult' }),
)

export type CloudTrailConfigurationResult = v.InferOutput<
  typeof CloudTrailConfigurationResultSchema
>

export const DNSLogsConfigurationResultSchema = v.pipe(
  v.pipe(
    v.object({
      Status: v.intersect([
        DataSourceStatusSchema,
        v.pipe(v.any(), v.description('Denotes whether DNS logs is enabled as a data source.')),
      ]),
    }),
    v.description('Contains information on the status of DNS logs as a data source.'),
  ),
  v.metadata({ ref: 'DNSLogsConfigurationResult' }),
)

export type DNSLogsConfigurationResult = v.InferOutput<typeof DNSLogsConfigurationResultSchema>

export const FlowLogsConfigurationResultSchema = v.pipe(
  v.pipe(
    v.object({
      Status: v.intersect([
        DataSourceStatusSchema,
        v.pipe(
          v.any(),
          v.description('Denotes whether VPC flow logs is enabled as a data source.'),
        ),
      ]),
    }),
    v.description('Contains information on the status of VPC flow logs as a data source.'),
  ),
  v.metadata({ ref: 'FlowLogsConfigurationResult' }),
)

export type FlowLogsConfigurationResult = v.InferOutput<typeof FlowLogsConfigurationResultSchema>

export const S3LogsConfigurationResultSchema = v.pipe(
  v.pipe(
    v.object({
      Status: v.intersect([
        DataSourceStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            'A value that describes whether S3 data event logs are automatically enabled for new members of the organization.',
          ),
        ),
      ]),
    }),
    v.description('Describes whether S3 data event logs will be enabled as a data source.'),
  ),
  v.metadata({ ref: 'S3LogsConfigurationResult' }),
)

export type S3LogsConfigurationResult = v.InferOutput<typeof S3LogsConfigurationResultSchema>

export const KubernetesAuditLogsConfigurationResultSchema = v.pipe(
  v.pipe(
    v.object({
      Status: v.intersect([
        DataSourceStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            'A value that describes whether Kubernetes audit logs are enabled as a data source.',
          ),
        ),
      ]),
    }),
    v.description('Describes whether Kubernetes audit logs are enabled as a data source.'),
  ),
  v.metadata({ ref: 'KubernetesAuditLogsConfigurationResult' }),
)

export type KubernetesAuditLogsConfigurationResult = v.InferOutput<
  typeof KubernetesAuditLogsConfigurationResultSchema
>

export const KubernetesConfigurationResultSchema = v.pipe(
  v.pipe(
    v.object({
      AuditLogs: v.intersect([
        KubernetesAuditLogsConfigurationResultSchema,
        v.pipe(
          v.any(),
          v.description('Describes whether Kubernetes audit logs are enabled as a data source.'),
        ),
      ]),
    }),
    v.description('Describes whether any Kubernetes logs will be enabled as a data source.'),
  ),
  v.metadata({ ref: 'KubernetesConfigurationResult' }),
)

export type KubernetesConfigurationResult = v.InferOutput<
  typeof KubernetesConfigurationResultSchema
>

export const DataSourceConfigurationsResultSchema = v.pipe(
  v.pipe(
    v.object({
      CloudTrail: v.intersect([
        CloudTrailConfigurationResultSchema,
        v.pipe(
          v.any(),
          v.description(
            'An object that contains information on the status of CloudTrail as a data source.',
          ),
        ),
      ]),
      DNSLogs: v.intersect([
        DNSLogsConfigurationResultSchema,
        v.pipe(
          v.any(),
          v.description(
            'An object that contains information on the status of DNS logs as a data source.',
          ),
        ),
      ]),
      FlowLogs: v.intersect([
        FlowLogsConfigurationResultSchema,
        v.pipe(
          v.any(),
          v.description(
            'An object that contains information on the status of VPC flow logs as a data source.',
          ),
        ),
      ]),
      S3Logs: v.intersect([
        S3LogsConfigurationResultSchema,
        v.pipe(
          v.any(),
          v.description(
            'An object that contains information on the status of S3 Data event logs as a data source.',
          ),
        ),
      ]),
      Kubernetes: v.optional(
        v.intersect([
          KubernetesConfigurationResultSchema,
          v.pipe(
            v.any(),
            v.description(
              'An object that contains information on the status of all Kubernetes data sources.',
            ),
          ),
        ]),
      ),
      MalwareProtection: v.optional(
        v.intersect([
          MalwareProtectionConfigurationResultSchema,
          v.pipe(
            v.any(),
            v.description('Describes the configuration of Malware Protection data sources.'),
          ),
        ]),
      ),
    }),
    v.description('Contains information on the status of data sources for the detector.'),
  ),
  v.metadata({ ref: 'DataSourceConfigurationsResult' }),
)

export type DataSourceConfigurationsResult = v.InferOutput<
  typeof DataSourceConfigurationsResultSchema
>

export const TagMapSchema = v.pipe(
  v.record(v.string(), TagValueSchema),
  v.metadata({ ref: 'TagMap' }),
)

export type TagMap = v.InferOutput<typeof TagMapSchema>

export const DetectorFeatureResultSchema = v.pipe(
  v.picklist([
    'FLOW_LOGS',
    'CLOUD_TRAIL',
    'DNS_LOGS',
    'S3_DATA_EVENTS',
    'EKS_AUDIT_LOGS',
    'EBS_MALWARE_PROTECTION',
    'RDS_LOGIN_EVENTS',
    'EKS_RUNTIME_MONITORING',
    'LAMBDA_NETWORK_LOGS',
  ]),
  v.metadata({ ref: 'DetectorFeatureResult' }),
)

export type DetectorFeatureResult = v.InferOutput<typeof DetectorFeatureResultSchema>

export const DetectorAdditionalConfigurationResultSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Name: v.intersect([
          FeatureAdditionalConfigurationSchema,
          v.pipe(v.any(), v.description('Name of the additional configuration.')),
        ]),
        Status: v.intersect([
          FeatureStatusSchema,
          v.pipe(v.any(), v.description('Status of the additional configuration.')),
        ]),
        UpdatedAt: v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description(
              'The timestamp at which the additional configuration was last updated. This is in UTC format.',
            ),
          ),
        ]),
      }),
    ),
    v.description('Information about the additional configuration.'),
  ),
  v.metadata({ ref: 'DetectorAdditionalConfigurationResult' }),
)

export type DetectorAdditionalConfigurationResult = v.InferOutput<
  typeof DetectorAdditionalConfigurationResultSchema
>

export const DetectorAdditionalConfigurationResultsSchema = v.pipe(
  v.array(DetectorAdditionalConfigurationResultSchema),
  v.metadata({ ref: 'DetectorAdditionalConfigurationResults' }),
)

export type DetectorAdditionalConfigurationResults = v.InferOutput<
  typeof DetectorAdditionalConfigurationResultsSchema
>

export const DetectorFeatureConfigurationResultSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Name: v.intersect([
          DetectorFeatureResultSchema,
          v.pipe(
            v.any(),
            v.description(
              'Indicates the name of the feature that can be enabled for the detector.',
            ),
          ),
        ]),
        Status: v.intersect([
          FeatureStatusSchema,
          v.pipe(
            v.any(),
            v.description('Indicates the status of the feature that is enabled for the detector.'),
          ),
        ]),
        UpdatedAt: v.intersect([
          TimestampSchema,
          v.pipe(v.any(), v.description('The timestamp at which the feature object was updated.')),
        ]),
        AdditionalConfiguration: v.intersect([
          DetectorAdditionalConfigurationResultsSchema,
          v.pipe(v.any(), v.description('Additional configuration for a resource.')),
        ]),
      }),
    ),
    v.description('Contains information about a GuardDuty feature.'),
  ),
  v.metadata({ ref: 'DetectorFeatureConfigurationResult' }),
)

export type DetectorFeatureConfigurationResult = v.InferOutput<
  typeof DetectorFeatureConfigurationResultSchema
>

export const DetectorFeatureConfigurationsResultsSchema = v.pipe(
  v.array(DetectorFeatureConfigurationResultSchema),
  v.metadata({ ref: 'DetectorFeatureConfigurationsResults' }),
)

export type DetectorFeatureConfigurationsResults = v.InferOutput<
  typeof DetectorFeatureConfigurationsResultsSchema
>

export const GetDetectorResponseSchema = v.pipe(
  v.object({
    CreatedAt: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The timestamp of when the detector was created.')),
      ]),
    ),
    FindingPublishingFrequency: v.optional(
      v.intersect([
        FindingPublishingFrequencySchema,
        v.pipe(v.any(), v.description('The publishing frequency of the finding.')),
      ]),
    ),
    ServiceRole: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The GuardDuty service role.')),
    ]),
    Status: v.intersect([
      DetectorStatusSchema,
      v.pipe(v.any(), v.description('The detector status.')),
    ]),
    UpdatedAt: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The last-updated timestamp for the detector.')),
      ]),
    ),
    DataSources: v.optional(
      v.intersect([
        DataSourceConfigurationsResultSchema,
        v.pipe(
          v.any(),
          v.description(
            'Describes which data sources are enabled for the detector.This parameter is deprecated, use Features instead',
          ),
          v.metadata({ deprecated: true }),
        ),
      ]),
    ),
    Tags: v.optional(
      v.intersect([
        TagMapSchema,
        v.pipe(v.any(), v.description('The tags of the detector resource.')),
      ]),
    ),
    Features: v.optional(
      v.intersect([
        DetectorFeatureConfigurationsResultsSchema,
        v.pipe(
          v.any(),
          v.description('Describes the features that have been enabled for the detector.'),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'GetDetectorResponse' }),
)

export type GetDetectorResponse = v.InferOutput<typeof GetDetectorResponseSchema>

export const FilterDescriptionSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(512)),
  v.metadata({ ref: 'FilterDescription' }),
)

export type FilterDescription = v.InferOutput<typeof FilterDescriptionSchema>

export const FilterActionSchema = v.pipe(
  v.picklist(['NOOP', 'ARCHIVE']),
  v.metadata({ ref: 'FilterAction' }),
)

export type FilterAction = v.InferOutput<typeof FilterActionSchema>

export const FilterRankSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
  v.metadata({ ref: 'FilterRank' }),
)

export type FilterRank = v.InferOutput<typeof FilterRankSchema>

export const FindingCriteriaSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Criterion: v.intersect([
          CriterionSchema,
          v.pipe(
            v.any(),
            v.description(
              'Represents a map of finding properties that match specified conditions and values when querying findings.',
            ),
          ),
        ]),
      }),
    ),
    v.description('Contains information about the criteria used for querying findings.'),
  ),
  v.metadata({ ref: 'FindingCriteria' }),
)

export type FindingCriteria = v.InferOutput<typeof FindingCriteriaSchema>

export const GetFilterResponseSchema = v.pipe(
  v.object({
    Name: v.intersect([
      FilterNameSchema,
      v.pipe(v.any(), v.description('The name of the filter.')),
    ]),
    Description: v.optional(
      v.intersect([
        FilterDescriptionSchema,
        v.pipe(v.any(), v.description('The description of the filter.')),
      ]),
    ),
    Action: v.intersect([
      FilterActionSchema,
      v.pipe(
        v.any(),
        v.description(
          'Specifies the action that is to be applied to the findings that match the filter.',
        ),
      ),
    ]),
    Rank: v.optional(
      v.intersect([
        FilterRankSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies the position of the filter in the list of current filters. Also specifies the order in which this filter is applied to the findings.',
          ),
        ),
      ]),
    ),
    FindingCriteria: v.intersect([
      FindingCriteriaSchema,
      v.pipe(
        v.any(),
        v.description('Represents the criteria to be used in the filter for querying findings.'),
      ),
    ]),
    Tags: v.optional(
      v.intersect([
        TagMapSchema,
        v.pipe(v.any(), v.description('The tags of the filter resource.')),
      ]),
    ),
  }),
  v.metadata({ ref: 'GetFilterResponse' }),
)

export type GetFilterResponse = v.InferOutput<typeof GetFilterResponseSchema>

export const DoubleSchema = v.pipe(v.number(), v.metadata({ ref: 'Double' }))

export type Double = v.InferOutput<typeof DoubleSchema>

export const AccessKeyDetailsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        AccessKeyId: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The access key ID of the user.')),
        ]),
        PrincipalId: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The principal ID of the user.')),
        ]),
        UserName: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The name of the user.')),
        ]),
        UserType: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The type of the user.')),
        ]),
      }),
    ),
    v.description('Contains information about the access keys.'),
  ),
  v.metadata({ ref: 'AccessKeyDetails' }),
)

export type AccessKeyDetails = v.InferOutput<typeof AccessKeyDetailsSchema>

export const OwnerSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Id: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The canonical user ID of the bucket owner. For information about locating your canonical user ID see <a href="https://docs.aws.amazon.com/general/latest/gr/acct-identifiers.html#FindingCanonicalId">Finding Your Account Canonical User ID.</a> ',
            ),
          ),
        ]),
      }),
    ),
    v.description('Contains information on the owner of the bucket.'),
  ),
  v.metadata({ ref: 'Owner' }),
)

export type Owner = v.InferOutput<typeof OwnerSchema>

export const TagSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Key: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The EC2 instance tag key.')),
        ]),
        Value: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The EC2 instance tag value.')),
        ]),
      }),
    ),
    v.description('Contains information about a tag associated with the EC2 instance.'),
  ),
  v.metadata({ ref: 'Tag' }),
)

export type Tag = v.InferOutput<typeof TagSchema>

export const TagsSchema = v.pipe(v.array(TagSchema), v.metadata({ ref: 'Tags' }))

export type Tags = v.InferOutput<typeof TagsSchema>

export const DefaultServerSideEncryptionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        EncryptionType: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description('The type of encryption used for objects within the S3 bucket.'),
          ),
        ]),
        KmsMasterKeyArn: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The Amazon Resource Name (ARN) of the KMS encryption key. Only available if the bucket <code>EncryptionType</code> is <code>aws:kms</code>.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'Contains information on the server side encryption method used in the S3 bucket. See <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/serv-side-encryption.html">S3 Server-Side Encryption</a> for more information.',
    ),
  ),
  v.metadata({ ref: 'DefaultServerSideEncryption' }),
)

export type DefaultServerSideEncryption = v.InferOutput<typeof DefaultServerSideEncryptionSchema>

export const AccessControlListSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        AllowsPublicReadAccess: v.intersect([
          BooleanSchema,
          v.pipe(
            v.any(),
            v.description(
              'A value that indicates whether public read access for the bucket is enabled through an Access Control List (ACL).',
            ),
          ),
        ]),
        AllowsPublicWriteAccess: v.intersect([
          BooleanSchema,
          v.pipe(
            v.any(),
            v.description(
              'A value that indicates whether public write access for the bucket is enabled through an Access Control List (ACL).',
            ),
          ),
        ]),
      }),
    ),
    v.description('Contains information on the current access control policies for the bucket.'),
  ),
  v.metadata({ ref: 'AccessControlList' }),
)

export type AccessControlList = v.InferOutput<typeof AccessControlListSchema>

export const BucketPolicySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        AllowsPublicReadAccess: v.intersect([
          BooleanSchema,
          v.pipe(
            v.any(),
            v.description(
              'A value that indicates whether public read access for the bucket is enabled through a bucket policy.',
            ),
          ),
        ]),
        AllowsPublicWriteAccess: v.intersect([
          BooleanSchema,
          v.pipe(
            v.any(),
            v.description(
              'A value that indicates whether public write access for the bucket is enabled through a bucket policy.',
            ),
          ),
        ]),
      }),
    ),
    v.description('Contains information on the current bucket policies for the S3 bucket.'),
  ),
  v.metadata({ ref: 'BucketPolicy' }),
)

export type BucketPolicy = v.InferOutput<typeof BucketPolicySchema>

export const BlockPublicAccessSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        IgnorePublicAcls: v.intersect([
          BooleanSchema,
          v.pipe(
            v.any(),
            v.description(
              'Indicates if S3 Block Public Access is set to <code>IgnorePublicAcls</code>.',
            ),
          ),
        ]),
        RestrictPublicBuckets: v.intersect([
          BooleanSchema,
          v.pipe(
            v.any(),
            v.description(
              'Indicates if S3 Block Public Access is set to <code>RestrictPublicBuckets</code>.',
            ),
          ),
        ]),
        BlockPublicAcls: v.intersect([
          BooleanSchema,
          v.pipe(
            v.any(),
            v.description(
              'Indicates if S3 Block Public Access is set to <code>BlockPublicAcls</code>.',
            ),
          ),
        ]),
        BlockPublicPolicy: v.intersect([
          BooleanSchema,
          v.pipe(
            v.any(),
            v.description(
              'Indicates if S3 Block Public Access is set to <code>BlockPublicPolicy</code>.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'Contains information on how the bucker owner\'s S3 Block Public Access settings are being applied to the S3 bucket. See <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/access-control-block-public-access.html">S3 Block Public Access</a> for more information. ',
    ),
  ),
  v.metadata({ ref: 'BlockPublicAccess' }),
)

export type BlockPublicAccess = v.InferOutput<typeof BlockPublicAccessSchema>

export const BucketLevelPermissionsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        AccessControlList: v.intersect([
          AccessControlListSchema,
          v.pipe(
            v.any(),
            v.description(
              'Contains information on how Access Control Policies are applied to the bucket.',
            ),
          ),
        ]),
        BucketPolicy: v.intersect([
          BucketPolicySchema,
          v.pipe(
            v.any(),
            v.description('Contains information on the bucket policies for the S3 bucket.'),
          ),
        ]),
        BlockPublicAccess: v.intersect([
          BlockPublicAccessSchema,
          v.pipe(
            v.any(),
            v.description(
              'Contains information on which account level S3 Block Public Access settings are applied to the S3 bucket.',
            ),
          ),
        ]),
      }),
    ),
    v.description('Contains information about the bucket level permissions for the S3 bucket.'),
  ),
  v.metadata({ ref: 'BucketLevelPermissions' }),
)

export type BucketLevelPermissions = v.InferOutput<typeof BucketLevelPermissionsSchema>

export const AccountLevelPermissionsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        BlockPublicAccess: v.intersect([
          BlockPublicAccessSchema,
          v.pipe(
            v.any(),
            v.description(
              "Describes the S3 Block Public Access settings of the bucket's parent account.",
            ),
          ),
        ]),
      }),
    ),
    v.description('Contains information about the account level permissions on the S3 bucket.'),
  ),
  v.metadata({ ref: 'AccountLevelPermissions' }),
)

export type AccountLevelPermissions = v.InferOutput<typeof AccountLevelPermissionsSchema>

export const PermissionConfigurationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        BucketLevelPermissions: v.intersect([
          BucketLevelPermissionsSchema,
          v.pipe(
            v.any(),
            v.description(
              'Contains information about the bucket level permissions for the S3 bucket.',
            ),
          ),
        ]),
        AccountLevelPermissions: v.intersect([
          AccountLevelPermissionsSchema,
          v.pipe(
            v.any(),
            v.description(
              'Contains information about the account level permissions on the S3 bucket.',
            ),
          ),
        ]),
      }),
    ),
    v.description('Contains information about how permissions are configured for the S3 bucket.'),
  ),
  v.metadata({ ref: 'PermissionConfiguration' }),
)

export type PermissionConfiguration = v.InferOutput<typeof PermissionConfigurationSchema>

export const PublicAccessSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        PermissionConfiguration: v.intersect([
          PermissionConfigurationSchema,
          v.pipe(
            v.any(),
            v.description(
              'Contains information about how permissions are configured for the S3 bucket.',
            ),
          ),
        ]),
        EffectivePermission: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'Describes the effective permission on this bucket after factoring all attached policies.',
            ),
          ),
        ]),
      }),
    ),
    v.description('Describes the public access policies that apply to the S3 bucket.'),
  ),
  v.metadata({ ref: 'PublicAccess' }),
)

export type PublicAccess = v.InferOutput<typeof PublicAccessSchema>

export const S3BucketDetailSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Arn: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the S3 bucket.')),
        ]),
        Name: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The name of the S3 bucket.')),
        ]),
        Type: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description('Describes whether the bucket is a source or destination bucket.'),
          ),
        ]),
        CreatedAt: v.intersect([
          TimestampSchema,
          v.pipe(v.any(), v.description('The date and time the bucket was created at.')),
        ]),
        Owner: v.intersect([
          OwnerSchema,
          v.pipe(v.any(), v.description('The owner of the S3 bucket.')),
        ]),
        Tags: v.intersect([
          TagsSchema,
          v.pipe(v.any(), v.description('All tags attached to the S3 bucket')),
        ]),
        DefaultServerSideEncryption: v.intersect([
          DefaultServerSideEncryptionSchema,
          v.pipe(
            v.any(),
            v.description('Describes the server side encryption method used in the S3 bucket.'),
          ),
        ]),
        PublicAccess: v.intersect([
          PublicAccessSchema,
          v.pipe(
            v.any(),
            v.description('Describes the public access policies that apply to the S3 bucket.'),
          ),
        ]),
      }),
    ),
    v.description('Contains information on the S3 bucket.'),
  ),
  v.metadata({ ref: 'S3BucketDetail' }),
)

export type S3BucketDetail = v.InferOutput<typeof S3BucketDetailSchema>

export const S3BucketDetailsSchema = v.pipe(
  v.array(S3BucketDetailSchema),
  v.metadata({ ref: 'S3BucketDetails' }),
)

export type S3BucketDetails = v.InferOutput<typeof S3BucketDetailsSchema>

export const IamInstanceProfileSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Arn: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The profile ARN of the EC2 instance.')),
        ]),
        Id: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The profile ID of the EC2 instance.')),
        ]),
      }),
    ),
    v.description('Contains information about the EC2 instance profile.'),
  ),
  v.metadata({ ref: 'IamInstanceProfile' }),
)

export type IamInstanceProfile = v.InferOutput<typeof IamInstanceProfileSchema>

export const Ipv6AddressesSchema = v.pipe(
  v.array(StringSchema),
  v.metadata({ ref: 'Ipv6Addresses' }),
)

export type Ipv6Addresses = v.InferOutput<typeof Ipv6AddressesSchema>

export const PrivateIpAddressDetailsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        PrivateDnsName: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The private DNS name of the EC2 instance.')),
        ]),
        PrivateIpAddress: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The private IP address of the EC2 instance.')),
        ]),
      }),
    ),
    v.description('Contains other private IP address information of the EC2 instance.'),
  ),
  v.metadata({ ref: 'PrivateIpAddressDetails' }),
)

export type PrivateIpAddressDetails = v.InferOutput<typeof PrivateIpAddressDetailsSchema>

export const PrivateIpAddressesSchema = v.pipe(
  v.array(PrivateIpAddressDetailsSchema),
  v.metadata({ ref: 'PrivateIpAddresses' }),
)

export type PrivateIpAddresses = v.InferOutput<typeof PrivateIpAddressesSchema>

export const SecurityGroupSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        GroupId: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The security group ID of the EC2 instance.')),
        ]),
        GroupName: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The security group name of the EC2 instance.')),
        ]),
      }),
    ),
    v.description(
      'Contains information about the security groups associated with the EC2 instance.',
    ),
  ),
  v.metadata({ ref: 'SecurityGroup' }),
)

export type SecurityGroup = v.InferOutput<typeof SecurityGroupSchema>

export const SecurityGroupsSchema = v.pipe(
  v.array(SecurityGroupSchema),
  v.metadata({ ref: 'SecurityGroups' }),
)

export type SecurityGroups = v.InferOutput<typeof SecurityGroupsSchema>

export const NetworkInterfaceSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Ipv6Addresses: v.intersect([
          Ipv6AddressesSchema,
          v.pipe(v.any(), v.description('A list of IPv6 addresses for the EC2 instance.')),
        ]),
        NetworkInterfaceId: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The ID of the network interface.')),
        ]),
        PrivateDnsName: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The private DNS name of the EC2 instance.')),
        ]),
        PrivateIpAddress: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The private IP address of the EC2 instance.')),
        ]),
        PrivateIpAddresses: v.intersect([
          PrivateIpAddressesSchema,
          v.pipe(
            v.any(),
            v.description('Other private IP address information of the EC2 instance.'),
          ),
        ]),
        PublicDnsName: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The public DNS name of the EC2 instance.')),
        ]),
        PublicIp: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The public IP address of the EC2 instance.')),
        ]),
        SecurityGroups: v.intersect([
          SecurityGroupsSchema,
          v.pipe(v.any(), v.description('The security groups associated with the EC2 instance.')),
        ]),
        SubnetId: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The subnet ID of the EC2 instance.')),
        ]),
        VpcId: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The VPC ID of the EC2 instance.')),
        ]),
      }),
    ),
    v.description('Contains information about the elastic network interface of the EC2 instance.'),
  ),
  v.metadata({ ref: 'NetworkInterface' }),
)

export type NetworkInterface = v.InferOutput<typeof NetworkInterfaceSchema>

export const NetworkInterfacesSchema = v.pipe(
  v.array(NetworkInterfaceSchema),
  v.metadata({ ref: 'NetworkInterfaces' }),
)

export type NetworkInterfaces = v.InferOutput<typeof NetworkInterfacesSchema>

export const ProductCodeSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Code: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The product code information.')),
        ]),
        ProductType: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The product code type.')),
        ]),
      }),
    ),
    v.description('Contains information about the product code for the EC2 instance.'),
  ),
  v.metadata({ ref: 'ProductCode' }),
)

export type ProductCode = v.InferOutput<typeof ProductCodeSchema>

export const ProductCodesSchema = v.pipe(
  v.array(ProductCodeSchema),
  v.metadata({ ref: 'ProductCodes' }),
)

export type ProductCodes = v.InferOutput<typeof ProductCodesSchema>

export const InstanceDetailsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        AvailabilityZone: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The Availability Zone of the EC2 instance.')),
        ]),
        IamInstanceProfile: v.intersect([
          IamInstanceProfileSchema,
          v.pipe(v.any(), v.description('The profile information of the EC2 instance.')),
        ]),
        ImageDescription: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The image description of the EC2 instance.')),
        ]),
        ImageId: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The image ID of the EC2 instance.')),
        ]),
        InstanceId: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The ID of the EC2 instance.')),
        ]),
        InstanceState: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The state of the EC2 instance.')),
        ]),
        InstanceType: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The type of the EC2 instance.')),
        ]),
        OutpostArn: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The Amazon Resource Name (ARN) of the Amazon Web Services Outpost. Only applicable to Amazon Web Services Outposts instances.',
            ),
          ),
        ]),
        LaunchTime: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The launch time of the EC2 instance.')),
        ]),
        NetworkInterfaces: v.intersect([
          NetworkInterfacesSchema,
          v.pipe(
            v.any(),
            v.description('The elastic network interface information of the EC2 instance.'),
          ),
        ]),
        Platform: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The platform of the EC2 instance.')),
        ]),
        ProductCodes: v.intersect([
          ProductCodesSchema,
          v.pipe(v.any(), v.description('The product code of the EC2 instance.')),
        ]),
        Tags: v.intersect([
          TagsSchema,
          v.pipe(v.any(), v.description('The tags of the EC2 instance.')),
        ]),
      }),
    ),
    v.description('Contains information about the details of an instance.'),
  ),
  v.metadata({ ref: 'InstanceDetails' }),
)

export type InstanceDetails = v.InferOutput<typeof InstanceDetailsSchema>

export const EksClusterDetailsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Name: v.intersect([StringSchema, v.pipe(v.any(), v.description('EKS cluster name.'))]),
        Arn: v.intersect([StringSchema, v.pipe(v.any(), v.description('EKS cluster ARN.'))]),
        VpcId: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The VPC ID to which the EKS cluster is attached.')),
        ]),
        Status: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The EKS cluster status.')),
        ]),
        Tags: v.intersect([TagsSchema, v.pipe(v.any(), v.description('The EKS cluster tags.'))]),
        CreatedAt: v.intersect([
          TimestampSchema,
          v.pipe(v.any(), v.description('The timestamp when the EKS cluster was created.')),
        ]),
      }),
    ),
    v.description('Details about the EKS cluster involved in a Kubernetes finding.'),
  ),
  v.metadata({ ref: 'EksClusterDetails' }),
)

export type EksClusterDetails = v.InferOutput<typeof EksClusterDetailsSchema>

export const GroupsSchema = v.pipe(v.array(StringSchema), v.metadata({ ref: 'Groups' }))

export type Groups = v.InferOutput<typeof GroupsSchema>

export const KubernetesUserDetailsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Username: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The username of the user who called the Kubernetes API.')),
        ]),
        Uid: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The user ID of the user who called the Kubernetes API.')),
        ]),
        Groups: v.intersect([
          GroupsSchema,
          v.pipe(
            v.any(),
            v.description('The groups that include the user who called the Kubernetes API.'),
          ),
        ]),
      }),
    ),
    v.description('Details about the Kubernetes user involved in a Kubernetes finding.'),
  ),
  v.metadata({ ref: 'KubernetesUserDetails' }),
)

export type KubernetesUserDetails = v.InferOutput<typeof KubernetesUserDetailsSchema>

export const VolumeMountSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Name: v.intersect([StringSchema, v.pipe(v.any(), v.description('Volume mount name.'))]),
        MountPath: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('Volume mount path.')),
        ]),
      }),
    ),
    v.description('Container volume mount.'),
  ),
  v.metadata({ ref: 'VolumeMount' }),
)

export type VolumeMount = v.InferOutput<typeof VolumeMountSchema>

export const VolumeMountsSchema = v.pipe(
  v.array(VolumeMountSchema),
  v.metadata({ ref: 'VolumeMounts' }),
)

export type VolumeMounts = v.InferOutput<typeof VolumeMountsSchema>

export const SecurityContextSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Privileged: v.intersect([
          BooleanSchema,
          v.pipe(v.any(), v.description('Whether the container is privileged.')),
        ]),
      }),
    ),
    v.description('Container security context.'),
  ),
  v.metadata({ ref: 'SecurityContext' }),
)

export type SecurityContext = v.InferOutput<typeof SecurityContextSchema>

export const ContainerSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ContainerRuntime: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The container runtime (such as, Docker or containerd) used to run the container.',
            ),
          ),
        ]),
        Id: v.intersect([StringSchema, v.pipe(v.any(), v.description('Container ID.'))]),
        Name: v.intersect([StringSchema, v.pipe(v.any(), v.description('Container name.'))]),
        Image: v.intersect([StringSchema, v.pipe(v.any(), v.description('Container image.'))]),
        ImagePrefix: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'Part of the image name before the last slash. For example, imagePrefix for public.ecr.aws/amazonlinux/amazonlinux:latest would be public.ecr.aws/amazonlinux. If the image name is relative and does not have a slash, this field is empty.',
            ),
          ),
        ]),
        VolumeMounts: v.intersect([
          VolumeMountsSchema,
          v.pipe(v.any(), v.description('Container volume mounts.')),
        ]),
        SecurityContext: v.intersect([
          SecurityContextSchema,
          v.pipe(v.any(), v.description('Container security context.')),
        ]),
      }),
    ),
    v.description('Details of a container.'),
  ),
  v.metadata({ ref: 'Container' }),
)

export type Container = v.InferOutput<typeof ContainerSchema>

export const ContainersSchema = v.pipe(v.array(ContainerSchema), v.metadata({ ref: 'Containers' }))

export type Containers = v.InferOutput<typeof ContainersSchema>

export const HostPathSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Path: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description('Path of the file or directory on the host that the volume maps to.'),
          ),
        ]),
      }),
    ),
    v.description(
      'Represents a pre-existing file or directory on the host machine that the volume maps to.',
    ),
  ),
  v.metadata({ ref: 'HostPath' }),
)

export type HostPath = v.InferOutput<typeof HostPathSchema>

export const VolumeSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Name: v.intersect([StringSchema, v.pipe(v.any(), v.description('Volume name.'))]),
        HostPath: v.intersect([
          HostPathSchema,
          v.pipe(
            v.any(),
            v.description(
              'Represents a pre-existing file or directory on the host machine that the volume maps to.',
            ),
          ),
        ]),
      }),
    ),
    v.description('Volume used by the Kubernetes workload.'),
  ),
  v.metadata({ ref: 'Volume' }),
)

export type Volume = v.InferOutput<typeof VolumeSchema>

export const VolumesSchema = v.pipe(v.array(VolumeSchema), v.metadata({ ref: 'Volumes' }))

export type Volumes = v.InferOutput<typeof VolumesSchema>

export const KubernetesWorkloadDetailsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Name: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('Kubernetes workload name.')),
        ]),
        Type: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('Kubernetes workload type (e.g. Pod, Deployment, etc.).')),
        ]),
        Uid: v.intersect([StringSchema, v.pipe(v.any(), v.description('Kubernetes workload ID.'))]),
        Namespace: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('Kubernetes namespace that the workload is part of.')),
        ]),
        HostNetwork: v.intersect([
          BooleanSchema,
          v.pipe(
            v.any(),
            v.description(
              'Whether the hostNetwork flag is enabled for the pods included in the workload.',
            ),
          ),
        ]),
        Containers: v.intersect([
          ContainersSchema,
          v.pipe(v.any(), v.description('Containers running as part of the Kubernetes workload.')),
        ]),
        Volumes: v.intersect([
          VolumesSchema,
          v.pipe(v.any(), v.description('Volumes used by the Kubernetes workload.')),
        ]),
      }),
    ),
    v.description('Details about the Kubernetes workload involved in a Kubernetes finding.'),
  ),
  v.metadata({ ref: 'KubernetesWorkloadDetails' }),
)

export type KubernetesWorkloadDetails = v.InferOutput<typeof KubernetesWorkloadDetailsSchema>

export const KubernetesDetailsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        KubernetesUserDetails: v.intersect([
          KubernetesUserDetailsSchema,
          v.pipe(
            v.any(),
            v.description('Details about the Kubernetes user involved in a Kubernetes finding.'),
          ),
        ]),
        KubernetesWorkloadDetails: v.intersect([
          KubernetesWorkloadDetailsSchema,
          v.pipe(
            v.any(),
            v.description(
              'Details about the Kubernetes workload involved in a Kubernetes finding.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'Details about Kubernetes resources such as a Kubernetes user or workload resource involved in a Kubernetes finding.',
    ),
  ),
  v.metadata({ ref: 'KubernetesDetails' }),
)

export type KubernetesDetails = v.InferOutput<typeof KubernetesDetailsSchema>

export const EbsVolumeDetailsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ScannedVolumeDetails: v.intersect([
          VolumeDetailsSchema,
          v.pipe(v.any(), v.description('List of EBS volumes that were scanned.')),
        ]),
        SkippedVolumeDetails: v.intersect([
          VolumeDetailsSchema,
          v.pipe(
            v.any(),
            v.description('List of EBS volumes that were skipped from the malware scan.'),
          ),
        ]),
      }),
    ),
    v.description('Contains list of scanned and skipped EBS volumes with details.'),
  ),
  v.metadata({ ref: 'EbsVolumeDetails' }),
)

export type EbsVolumeDetails = v.InferOutput<typeof EbsVolumeDetailsSchema>

export const EcsTaskDetailsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Arn: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the task.')),
        ]),
        DefinitionArn: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The ARN of the task definition that creates the task.')),
        ]),
        Version: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The version counter for the task.')),
        ]),
        TaskCreatedAt: v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description('The Unix timestamp for the time when the task was created.'),
          ),
        ]),
        StartedAt: v.intersect([
          TimestampSchema,
          v.pipe(v.any(), v.description('The Unix timestamp for the time when the task started.')),
        ]),
        StartedBy: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('Contains the tag specified when a task is started.')),
        ]),
        Tags: v.intersect([
          TagsSchema,
          v.pipe(v.any(), v.description('The tags of the ECS Task.')),
        ]),
        Volumes: v.intersect([
          VolumesSchema,
          v.pipe(v.any(), v.description('The list of data volume definitions for the task.')),
        ]),
        Containers: v.intersect([
          ContainersSchema,
          v.pipe(v.any(), v.description("The containers that's associated with the task.")),
        ]),
        Group: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description("The name of the task group that's associated with the task."),
          ),
        ]),
      }),
    ),
    v.description('Contains information about the task in an ECS cluster.'),
  ),
  v.metadata({ ref: 'EcsTaskDetails' }),
)

export type EcsTaskDetails = v.InferOutput<typeof EcsTaskDetailsSchema>

export const EcsClusterDetailsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Name: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The name of the ECS Cluster.')),
        ]),
        Arn: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description('The Amazon Resource Name (ARN) that identifies the cluster.'),
          ),
        ]),
        Status: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The status of the ECS cluster.')),
        ]),
        ActiveServicesCount: v.intersect([
          IntegerSchema,
          v.pipe(
            v.any(),
            v.description(
              'The number of services that are running on the cluster in an ACTIVE state.',
            ),
          ),
        ]),
        RegisteredContainerInstancesCount: v.intersect([
          IntegerSchema,
          v.pipe(
            v.any(),
            v.description('The number of container instances registered into the cluster.'),
          ),
        ]),
        RunningTasksCount: v.intersect([
          IntegerSchema,
          v.pipe(
            v.any(),
            v.description('The number of tasks in the cluster that are in the RUNNING state.'),
          ),
        ]),
        Tags: v.intersect([
          TagsSchema,
          v.pipe(v.any(), v.description('The tags of the ECS Cluster.')),
        ]),
        TaskDetails: v.intersect([
          EcsTaskDetailsSchema,
          v.pipe(v.any(), v.description('Contains information about the details of the ECS Task.')),
        ]),
      }),
    ),
    v.description('Contains information about the details of the ECS Cluster.'),
  ),
  v.metadata({ ref: 'EcsClusterDetails' }),
)

export type EcsClusterDetails = v.InferOutput<typeof EcsClusterDetailsSchema>

export const RdsDbInstanceDetailsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        DbInstanceIdentifier: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The identifier associated to the database instance that was involved in the finding.',
            ),
          ),
        ]),
        Engine: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description('The database engine of the database instance involved in the finding.'),
          ),
        ]),
        EngineVersion: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description('The version of the database engine that was involved in the finding.'),
          ),
        ]),
        DbClusterIdentifier: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The identifier of the database cluster that contains the database instance ID involved in the finding.',
            ),
          ),
        ]),
        DbInstanceArn: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The Amazon Resource Name (ARN) that identifies the database instance involved in the finding.',
            ),
          ),
        ]),
        Tags: v.intersect([
          TagsSchema,
          v.pipe(
            v.any(),
            v.description('Instance tag key-value pairs associated with the database instance ID.'),
          ),
        ]),
      }),
    ),
    v.description(
      'Contains information about the resource type <code>RDSDBInstance</code> involved in a GuardDuty finding.',
    ),
  ),
  v.metadata({ ref: 'RdsDbInstanceDetails' }),
)

export type RdsDbInstanceDetails = v.InferOutput<typeof RdsDbInstanceDetailsSchema>

export const RdsDbUserDetailsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        User: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The user name used in the anomalous login attempt.')),
        ]),
        Application: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description('The application name used in the anomalous login attempt.'),
          ),
        ]),
        Database: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The name of the database instance involved in the anomalous login attempt.',
            ),
          ),
        ]),
        Ssl: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description('The version of the Secure Socket Layer (SSL) used for the network.'),
          ),
        ]),
        AuthMethod: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description('The authentication method used by the user involved in the finding.'),
          ),
        ]),
      }),
    ),
    v.description(
      'Contains information about the user and authentication details for a database instance involved in the finding.',
    ),
  ),
  v.metadata({ ref: 'RdsDbUserDetails' }),
)

export type RdsDbUserDetails = v.InferOutput<typeof RdsDbUserDetailsSchema>

export const SubnetIdsSchema = v.pipe(v.array(StringSchema), v.metadata({ ref: 'SubnetIds' }))

export type SubnetIds = v.InferOutput<typeof SubnetIdsSchema>

export const VpcConfigSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        SubnetIds: v.intersect([
          SubnetIdsSchema,
          v.pipe(
            v.any(),
            v.description(
              'The identifiers of the subnets that are associated with your Lambda function.',
            ),
          ),
        ]),
        VpcId: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The identifier of the Amazon Virtual Private Cloud.')),
        ]),
        SecurityGroups: v.intersect([
          SecurityGroupsSchema,
          v.pipe(
            v.any(),
            v.description('The identifier of the security group attached to the Lambda function.'),
          ),
        ]),
      }),
    ),
    v.description(
      'Amazon Virtual Private Cloud configuration details associated with your Lambda function.',
    ),
  ),
  v.metadata({ ref: 'VpcConfig' }),
)

export type VpcConfig = v.InferOutput<typeof VpcConfigSchema>

export const LambdaDetailsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        FunctionArn: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('Amazon Resource Name (ARN) of the Lambda function.')),
        ]),
        FunctionName: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('Name of the Lambda function.')),
        ]),
        Description: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('Description of the Lambda function.')),
        ]),
        LastModifiedAt: v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description(
              'The timestamp when the Lambda function was last modified. This field is in the UTC date string format <code>(2023-03-22T19:37:20.168Z)</code>.',
            ),
          ),
        ]),
        RevisionId: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The revision ID of the Lambda function version.')),
        ]),
        FunctionVersion: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The version of the Lambda function.')),
        ]),
        Role: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The execution role of the Lambda function.')),
        ]),
        VpcConfig: v.intersect([
          VpcConfigSchema,
          v.pipe(
            v.any(),
            v.description(
              'Amazon Virtual Private Cloud configuration details associated with your Lambda function.',
            ),
          ),
        ]),
        Tags: v.intersect([
          TagsSchema,
          v.pipe(
            v.any(),
            v.description(
              'A list of tags attached to this resource, listed in the format of <code>key</code>:<code>value</code> pair.',
            ),
          ),
        ]),
      }),
    ),
    v.description('Information about the Lambda function involved in the finding.'),
  ),
  v.metadata({ ref: 'LambdaDetails' }),
)

export type LambdaDetails = v.InferOutput<typeof LambdaDetailsSchema>

export const ResourceSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        AccessKeyDetails: v.intersect([
          AccessKeyDetailsSchema,
          v.pipe(
            v.any(),
            v.description(
              'The IAM access key details (user information) of a user that engaged in the activity that prompted GuardDuty to generate a finding.',
            ),
          ),
        ]),
        S3BucketDetails: v.intersect([
          S3BucketDetailsSchema,
          v.pipe(v.any(), v.description('Contains information on the S3 bucket.')),
        ]),
        InstanceDetails: v.intersect([
          InstanceDetailsSchema,
          v.pipe(
            v.any(),
            v.description(
              'The information about the EC2 instance associated with the activity that prompted GuardDuty to generate a finding.',
            ),
          ),
        ]),
        EksClusterDetails: v.intersect([
          EksClusterDetailsSchema,
          v.pipe(
            v.any(),
            v.description('Details about the EKS cluster involved in a Kubernetes finding.'),
          ),
        ]),
        KubernetesDetails: v.intersect([
          KubernetesDetailsSchema,
          v.pipe(
            v.any(),
            v.description(
              'Details about the Kubernetes user and workload involved in a Kubernetes finding.',
            ),
          ),
        ]),
        ResourceType: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The type of Amazon Web Services resource.')),
        ]),
        EbsVolumeDetails: v.intersect([
          EbsVolumeDetailsSchema,
          v.pipe(
            v.any(),
            v.description('Contains list of scanned and skipped EBS volumes with details.'),
          ),
        ]),
        EcsClusterDetails: v.intersect([
          EcsClusterDetailsSchema,
          v.pipe(
            v.any(),
            v.description('Contains information about the details of the ECS Cluster.'),
          ),
        ]),
        ContainerDetails: v.intersect([ContainerSchema, v.any()]),
        RdsDbInstanceDetails: v.intersect([
          RdsDbInstanceDetailsSchema,
          v.pipe(
            v.any(),
            v.description(
              'Contains information about the database instance to which an anomalous login attempt was made.',
            ),
          ),
        ]),
        RdsDbUserDetails: v.intersect([
          RdsDbUserDetailsSchema,
          v.pipe(
            v.any(),
            v.description(
              'Contains information about the user details through which anomalous login attempt was made.',
            ),
          ),
        ]),
        LambdaDetails: v.intersect([
          LambdaDetailsSchema,
          v.pipe(
            v.any(),
            v.description(
              'Contains information about the Lambda function that was involved in a finding.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'Contains information about the Amazon Web Services resource associated with the activity that prompted GuardDuty to generate a finding.',
    ),
  ),
  v.metadata({ ref: 'Resource' }),
)

export type Resource = v.InferOutput<typeof ResourceSchema>

export const DomainDetailsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Domain: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description('The domain information for the Amazon Web Services API call.'),
          ),
        ]),
      }),
    ),
    v.description('Contains information about the domain.'),
  ),
  v.metadata({ ref: 'DomainDetails' }),
)

export type DomainDetails = v.InferOutput<typeof DomainDetailsSchema>

export const CitySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        CityName: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The city name of the remote IP address.')),
        ]),
      }),
    ),
    v.description('Contains information about the city associated with the IP address.'),
  ),
  v.metadata({ ref: 'City' }),
)

export type City = v.InferOutput<typeof CitySchema>

export const CountrySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        CountryCode: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The country code of the remote IP address.')),
        ]),
        CountryName: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The country name of the remote IP address.')),
        ]),
      }),
    ),
    v.description('Contains information about the country where the remote IP address is located.'),
  ),
  v.metadata({ ref: 'Country' }),
)

export type Country = v.InferOutput<typeof CountrySchema>

export const GeoLocationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Lat: v.intersect([
          DoubleSchema,
          v.pipe(v.any(), v.description('The latitude information of the remote IP address.')),
        ]),
        Lon: v.intersect([
          DoubleSchema,
          v.pipe(v.any(), v.description('The longitude information of the remote IP address.')),
        ]),
      }),
    ),
    v.description('Contains information about the location of the remote IP address.'),
  ),
  v.metadata({ ref: 'GeoLocation' }),
)

export type GeoLocation = v.InferOutput<typeof GeoLocationSchema>

export const OrganizationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Asn: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The Autonomous System Number (ASN) of the internet provider of the remote IP address.',
            ),
          ),
        ]),
        AsnOrg: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The organization that registered this ASN.')),
        ]),
        Isp: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The ISP information for the internet provider.')),
        ]),
        Org: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The name of the internet provider.')),
        ]),
      }),
    ),
    v.description('Contains information about the ISP organization of the remote IP address.'),
  ),
  v.metadata({ ref: 'Organization' }),
)

export type Organization = v.InferOutput<typeof OrganizationSchema>

export const RemoteIpDetailsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        City: v.intersect([
          CitySchema,
          v.pipe(v.any(), v.description('The city information of the remote IP address.')),
        ]),
        Country: v.intersect([
          CountrySchema,
          v.pipe(v.any(), v.description('The country code of the remote IP address.')),
        ]),
        GeoLocation: v.intersect([
          GeoLocationSchema,
          v.pipe(v.any(), v.description('The location information of the remote IP address.')),
        ]),
        IpAddressV4: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The IPv4 remote address of the connection.')),
        ]),
        Organization: v.intersect([
          OrganizationSchema,
          v.pipe(
            v.any(),
            v.description('The ISP organization information of the remote IP address.'),
          ),
        ]),
      }),
    ),
    v.description('Contains information about the remote IP address of the connection.'),
  ),
  v.metadata({ ref: 'RemoteIpDetails' }),
)

export type RemoteIpDetails = v.InferOutput<typeof RemoteIpDetailsSchema>

export const RemoteAccountDetailsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        AccountId: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description('The Amazon Web Services account ID of the remote API caller.'),
          ),
        ]),
        Affiliated: v.intersect([
          BooleanSchema,
          v.pipe(
            v.any(),
            v.description(
              'Details on whether the Amazon Web Services account of the remote API caller is related to your GuardDuty environment. If this value is <code>True</code> the API caller is affiliated to your account in some way. If it is <code>False</code> the API caller is from outside your environment.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'Contains details about the remote Amazon Web Services account that made the API call.',
    ),
  ),
  v.metadata({ ref: 'RemoteAccountDetails' }),
)

export type RemoteAccountDetails = v.InferOutput<typeof RemoteAccountDetailsSchema>

export const AffectedResourcesSchema = v.pipe(
  v.record(v.string(), StringSchema),
  v.metadata({ ref: 'AffectedResources' }),
)

export type AffectedResources = v.InferOutput<typeof AffectedResourcesSchema>

export const AwsApiCallActionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Api: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The Amazon Web Services API name.')),
        ]),
        CallerType: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The Amazon Web Services API caller type.')),
        ]),
        DomainDetails: v.intersect([
          DomainDetailsSchema,
          v.pipe(
            v.any(),
            v.description('The domain information for the Amazon Web Services API call.'),
          ),
        ]),
        ErrorCode: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description('The error code of the failed Amazon Web Services API action.'),
          ),
        ]),
        UserAgent: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The agent through which the API request was made.')),
        ]),
        RemoteIpDetails: v.intersect([
          RemoteIpDetailsSchema,
          v.pipe(
            v.any(),
            v.description(
              'The remote IP information of the connection that initiated the Amazon Web Services API call.',
            ),
          ),
        ]),
        ServiceName: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description('The Amazon Web Services service name whose API was invoked.'),
          ),
        ]),
        RemoteAccountDetails: v.intersect([
          RemoteAccountDetailsSchema,
          v.pipe(
            v.any(),
            v.description(
              'The details of the Amazon Web Services account that made the API call. This field appears if the call was made from outside your account.',
            ),
          ),
        ]),
        AffectedResources: v.intersect([
          AffectedResourcesSchema,
          v.pipe(
            v.any(),
            v.description(
              'The details of the Amazon Web Services account that made the API call. This field identifies the resources that were affected by this API call.',
            ),
          ),
        ]),
      }),
    ),
    v.description('Contains information about the API action.'),
  ),
  v.metadata({ ref: 'AwsApiCallAction' }),
)

export type AwsApiCallAction = v.InferOutput<typeof AwsApiCallActionSchema>

export const DnsRequestActionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Domain: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The domain information for the API request.')),
        ]),
        Protocol: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The network connection protocol observed in the activity that prompted GuardDuty to generate the finding.',
            ),
          ),
        ]),
        Blocked: v.intersect([
          BooleanSchema,
          v.pipe(v.any(), v.description('Indicates whether the targeted port is blocked.')),
        ]),
      }),
    ),
    v.description('Contains information about the DNS_REQUEST action described in this finding.'),
  ),
  v.metadata({ ref: 'DnsRequestAction' }),
)

export type DnsRequestAction = v.InferOutput<typeof DnsRequestActionSchema>

export const LocalPortDetailsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Port: v.intersect([
          IntegerSchema,
          v.pipe(v.any(), v.description('The port number of the local connection.')),
        ]),
        PortName: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The port name of the local connection.')),
        ]),
      }),
    ),
    v.description('Contains information about the port for the local connection.'),
  ),
  v.metadata({ ref: 'LocalPortDetails' }),
)

export type LocalPortDetails = v.InferOutput<typeof LocalPortDetailsSchema>

export const LocalIpDetailsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        IpAddressV4: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The IPv4 local address of the connection.')),
        ]),
      }),
    ),
    v.description('Contains information about the local IP address of the connection.'),
  ),
  v.metadata({ ref: 'LocalIpDetails' }),
)

export type LocalIpDetails = v.InferOutput<typeof LocalIpDetailsSchema>

export const RemotePortDetailsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Port: v.intersect([
          IntegerSchema,
          v.pipe(v.any(), v.description('The port number of the remote connection.')),
        ]),
        PortName: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The port name of the remote connection.')),
        ]),
      }),
    ),
    v.description('Contains information about the remote port.'),
  ),
  v.metadata({ ref: 'RemotePortDetails' }),
)

export type RemotePortDetails = v.InferOutput<typeof RemotePortDetailsSchema>

export const NetworkConnectionActionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Blocked: v.intersect([
          BooleanSchema,
          v.pipe(
            v.any(),
            v.description('Indicates whether EC2 blocked the network connection to your instance.'),
          ),
        ]),
        ConnectionDirection: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The network connection direction.')),
        ]),
        LocalPortDetails: v.intersect([
          LocalPortDetailsSchema,
          v.pipe(v.any(), v.description('The local port information of the connection.')),
        ]),
        Protocol: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The network connection protocol.')),
        ]),
        LocalIpDetails: v.intersect([
          LocalIpDetailsSchema,
          v.pipe(v.any(), v.description('The local IP information of the connection.')),
        ]),
        RemoteIpDetails: v.intersect([
          RemoteIpDetailsSchema,
          v.pipe(v.any(), v.description('The remote IP information of the connection.')),
        ]),
        RemotePortDetails: v.intersect([
          RemotePortDetailsSchema,
          v.pipe(v.any(), v.description('The remote port information of the connection.')),
        ]),
      }),
    ),
    v.description(
      'Contains information about the NETWORK_CONNECTION action described in the finding.',
    ),
  ),
  v.metadata({ ref: 'NetworkConnectionAction' }),
)

export type NetworkConnectionAction = v.InferOutput<typeof NetworkConnectionActionSchema>

export const PortProbeDetailSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        LocalPortDetails: v.intersect([
          LocalPortDetailsSchema,
          v.pipe(v.any(), v.description('The local port information of the connection.')),
        ]),
        LocalIpDetails: v.intersect([
          LocalIpDetailsSchema,
          v.pipe(v.any(), v.description('The local IP information of the connection.')),
        ]),
        RemoteIpDetails: v.intersect([
          RemoteIpDetailsSchema,
          v.pipe(v.any(), v.description('The remote IP information of the connection.')),
        ]),
      }),
    ),
    v.description('Contains information about the port probe details.'),
  ),
  v.metadata({ ref: 'PortProbeDetail' }),
)

export type PortProbeDetail = v.InferOutput<typeof PortProbeDetailSchema>

export const PortProbeDetailsSchema = v.pipe(
  v.array(PortProbeDetailSchema),
  v.metadata({ ref: 'PortProbeDetails' }),
)

export type PortProbeDetails = v.InferOutput<typeof PortProbeDetailsSchema>

export const PortProbeActionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Blocked: v.intersect([
          BooleanSchema,
          v.pipe(
            v.any(),
            v.description(
              'Indicates whether EC2 blocked the port probe to the instance, such as with an ACL.',
            ),
          ),
        ]),
        PortProbeDetails: v.intersect([
          PortProbeDetailsSchema,
          v.pipe(v.any(), v.description('A list of objects related to port probe details.')),
        ]),
      }),
    ),
    v.description('Contains information about the PORT_PROBE action described in the finding.'),
  ),
  v.metadata({ ref: 'PortProbeAction' }),
)

export type PortProbeAction = v.InferOutput<typeof PortProbeActionSchema>

export const SourceIpsSchema = v.pipe(v.array(StringSchema), v.metadata({ ref: 'SourceIps' }))

export type SourceIps = v.InferOutput<typeof SourceIpsSchema>

export const KubernetesApiCallActionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        RequestUri: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The Kubernetes API request URI.')),
        ]),
        Verb: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The Kubernetes API request HTTP verb.')),
        ]),
        SourceIps: v.intersect([
          SourceIpsSchema,
          v.pipe(
            v.any(),
            v.description(
              'The IP of the Kubernetes API caller and the IPs of any proxies or load balancers between the caller and the API endpoint.',
            ),
          ),
        ]),
        UserAgent: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The user agent of the caller of the Kubernetes API.')),
        ]),
        RemoteIpDetails: v.intersect([RemoteIpDetailsSchema, v.any()]),
        StatusCode: v.intersect([
          IntegerSchema,
          v.pipe(
            v.any(),
            v.description('The resulting HTTP response code of the Kubernetes API call action.'),
          ),
        ]),
        Parameters: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('Parameters related to the Kubernetes API call action.')),
        ]),
      }),
    ),
    v.description('Information about the Kubernetes API call action described in this finding.'),
  ),
  v.metadata({ ref: 'KubernetesApiCallAction' }),
)

export type KubernetesApiCallAction = v.InferOutput<typeof KubernetesApiCallActionSchema>

export const LoginAttributeSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        User: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('Indicates the user name which attempted to log in.')),
        ]),
        Application: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('Indicates the application name used to attempt log in.')),
        ]),
        FailedLoginAttempts: v.intersect([
          IntegerSchema,
          v.pipe(
            v.any(),
            v.description(
              'Represents the sum of failed (unsuccessful) login attempts made to establish a connection to the database instance.',
            ),
          ),
        ]),
        SuccessfulLoginAttempts: v.intersect([
          IntegerSchema,
          v.pipe(
            v.any(),
            v.description(
              'Represents the sum of successful connections (a correct combination of login attributes) made to the database instance by the actor.',
            ),
          ),
        ]),
      }),
    ),
    v.description('Information about the login attempts.'),
  ),
  v.metadata({ ref: 'LoginAttribute' }),
)

export type LoginAttribute = v.InferOutput<typeof LoginAttributeSchema>

export const LoginAttributesSchema = v.pipe(
  v.array(LoginAttributeSchema),
  v.metadata({ ref: 'LoginAttributes' }),
)

export type LoginAttributes = v.InferOutput<typeof LoginAttributesSchema>

export const RdsLoginAttemptActionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        RemoteIpDetails: v.intersect([RemoteIpDetailsSchema, v.any()]),
        LoginAttributes: v.intersect([
          LoginAttributesSchema,
          v.pipe(
            v.any(),
            v.description('Indicates the login attributes used in the login attempt.'),
          ),
        ]),
      }),
    ),
    v.description(
      'Indicates that a login attempt was made to the potentially compromised database from a remote IP address.',
    ),
  ),
  v.metadata({ ref: 'RdsLoginAttemptAction' }),
)

export type RdsLoginAttemptAction = v.InferOutput<typeof RdsLoginAttemptActionSchema>

export const ActionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ActionType: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The GuardDuty finding activity type.')),
        ]),
        AwsApiCallAction: v.intersect([
          AwsApiCallActionSchema,
          v.pipe(
            v.any(),
            v.description('Information about the AWS_API_CALL action described in this finding.'),
          ),
        ]),
        DnsRequestAction: v.intersect([
          DnsRequestActionSchema,
          v.pipe(
            v.any(),
            v.description('Information about the DNS_REQUEST action described in this finding.'),
          ),
        ]),
        NetworkConnectionAction: v.intersect([
          NetworkConnectionActionSchema,
          v.pipe(
            v.any(),
            v.description(
              'Information about the NETWORK_CONNECTION action described in this finding.',
            ),
          ),
        ]),
        PortProbeAction: v.intersect([
          PortProbeActionSchema,
          v.pipe(
            v.any(),
            v.description('Information about the PORT_PROBE action described in this finding.'),
          ),
        ]),
        KubernetesApiCallAction: v.intersect([
          KubernetesApiCallActionSchema,
          v.pipe(
            v.any(),
            v.description(
              'Information about the Kubernetes API call action described in this finding.',
            ),
          ),
        ]),
        RdsLoginAttemptAction: v.intersect([
          RdsLoginAttemptActionSchema,
          v.pipe(
            v.any(),
            v.description(
              'Information about <code>RDS_LOGIN_ATTEMPT</code> action described in this finding.',
            ),
          ),
        ]),
      }),
    ),
    v.description('Contains information about actions.'),
  ),
  v.metadata({ ref: 'Action' }),
)

export type Action = v.InferOutput<typeof ActionSchema>

export const ThreatNamesSchema = v.pipe(v.array(StringSchema), v.metadata({ ref: 'ThreatNames' }))

export type ThreatNames = v.InferOutput<typeof ThreatNamesSchema>

export const ThreatIntelligenceDetailSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ThreatListName: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description('The name of the threat intelligence list that triggered the finding.'),
          ),
        ]),
        ThreatNames: v.intersect([
          ThreatNamesSchema,
          v.pipe(
            v.any(),
            v.description(
              'A list of names of the threats in the threat intelligence list that triggered the finding.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'An instance of a threat intelligence detail that constitutes evidence for the finding.',
    ),
  ),
  v.metadata({ ref: 'ThreatIntelligenceDetail' }),
)

export type ThreatIntelligenceDetail = v.InferOutput<typeof ThreatIntelligenceDetailSchema>

export const ThreatIntelligenceDetailsSchema = v.pipe(
  v.array(ThreatIntelligenceDetailSchema),
  v.metadata({ ref: 'ThreatIntelligenceDetails' }),
)

export type ThreatIntelligenceDetails = v.InferOutput<typeof ThreatIntelligenceDetailsSchema>

export const EvidenceSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ThreatIntelligenceDetails: v.intersect([
          ThreatIntelligenceDetailsSchema,
          v.pipe(
            v.any(),
            v.description('A list of threat intelligence details related to the evidence.'),
          ),
        ]),
      }),
    ),
    v.description('Contains information about the reason that the finding was generated.'),
  ),
  v.metadata({ ref: 'Evidence' }),
)

export type Evidence = v.InferOutput<typeof EvidenceSchema>

export const ServiceAdditionalInfoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Value: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description('This field specifies the value of the additional information.'),
          ),
        ]),
        Type: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('Describes the type of the additional information.')),
        ]),
      }),
    ),
    v.description('Additional information about the generated finding.'),
  ),
  v.metadata({ ref: 'ServiceAdditionalInfo' }),
)

export type ServiceAdditionalInfo = v.InferOutput<typeof ServiceAdditionalInfoSchema>

export const SourcesSchema = v.pipe(v.array(StringSchema), v.metadata({ ref: 'Sources' }))

export type Sources = v.InferOutput<typeof SourcesSchema>

export const ScannedItemCountSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        TotalGb: v.intersect([
          IntegerSchema,
          v.pipe(v.any(), v.description('Total GB of files scanned for malware.')),
        ]),
        Files: v.intersect([
          IntegerSchema,
          v.pipe(v.any(), v.description('Number of files scanned.')),
        ]),
        Volumes: v.intersect([
          IntegerSchema,
          v.pipe(v.any(), v.description('Total number of scanned volumes.')),
        ]),
      }),
    ),
    v.description('Total number of scanned files.'),
  ),
  v.metadata({ ref: 'ScannedItemCount' }),
)

export type ScannedItemCount = v.InferOutput<typeof ScannedItemCountSchema>

export const ThreatsDetectedItemCountSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Files: v.intersect([
          IntegerSchema,
          v.pipe(v.any(), v.description('Total number of infected files.')),
        ]),
      }),
    ),
    v.description('Contains total number of infected files.'),
  ),
  v.metadata({ ref: 'ThreatsDetectedItemCount' }),
)

export type ThreatsDetectedItemCount = v.InferOutput<typeof ThreatsDetectedItemCountSchema>

export const HighestSeverityThreatDetailsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Severity: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('Severity level of the highest severity threat detected.')),
        ]),
        ThreatName: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'Threat name of the highest severity threat detected as part of the malware scan.',
            ),
          ),
        ]),
        Count: v.intersect([
          IntegerSchema,
          v.pipe(
            v.any(),
            v.description(
              'Total number of infected files with the highest severity threat detected.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'Contains details of the highest severity threat detected during scan and number of infected files.',
    ),
  ),
  v.metadata({ ref: 'HighestSeverityThreatDetails' }),
)

export type HighestSeverityThreatDetails = v.InferOutput<typeof HighestSeverityThreatDetailsSchema>

export const ScanFilePathSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        FilePath: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The file path of the infected file.')),
        ]),
        VolumeArn: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('EBS volume Arn details of the infected file.')),
        ]),
        Hash: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The hash value of the infected file.')),
        ]),
        FileName: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('File name of the infected file.')),
        ]),
      }),
    ),
    v.description('Contains details of infected file including name, file path and hash.'),
  ),
  v.metadata({ ref: 'ScanFilePath' }),
)

export type ScanFilePath = v.InferOutput<typeof ScanFilePathSchema>

export const FilePathsSchema = v.pipe(v.array(ScanFilePathSchema), v.metadata({ ref: 'FilePaths' }))

export type FilePaths = v.InferOutput<typeof FilePathsSchema>

export const ScanThreatNameSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Name: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The name of the identified threat.')),
        ]),
        Severity: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description('Severity of threat identified as part of the malware scan.'),
          ),
        ]),
        ItemCount: v.intersect([
          IntegerSchema,
          v.pipe(v.any(), v.description('Total number of files infected with given threat.')),
        ]),
        FilePaths: v.intersect([
          FilePathsSchema,
          v.pipe(v.any(), v.description('List of infected files in EBS volume with details.')),
        ]),
      }),
    ),
    v.description(
      'Contains files infected with the given threat providing details of malware name and severity.',
    ),
  ),
  v.metadata({ ref: 'ScanThreatName' }),
)

export type ScanThreatName = v.InferOutput<typeof ScanThreatNameSchema>

export const ScanThreatNamesSchema = v.pipe(
  v.array(ScanThreatNameSchema),
  v.metadata({ ref: 'ScanThreatNames' }),
)

export type ScanThreatNames = v.InferOutput<typeof ScanThreatNamesSchema>

export const ThreatDetectedByNameSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ItemCount: v.intersect([
          IntegerSchema,
          v.pipe(v.any(), v.description('Total number of infected files identified.')),
        ]),
        UniqueThreatNameCount: v.intersect([
          IntegerSchema,
          v.pipe(
            v.any(),
            v.description(
              'Total number of unique threats by name identified, as part of the malware scan.',
            ),
          ),
        ]),
        Shortened: v.intersect([
          BooleanSchema,
          v.pipe(
            v.any(),
            v.description(
              'Flag to determine if the finding contains every single infected file-path and/or every threat.',
            ),
          ),
        ]),
        ThreatNames: v.intersect([
          ScanThreatNamesSchema,
          v.pipe(
            v.any(),
            v.description('List of identified threats with details, organized by threat name.'),
          ),
        ]),
      }),
    ),
    v.description('Contains details about identified threats organized by threat name.'),
  ),
  v.metadata({ ref: 'ThreatDetectedByName' }),
)

export type ThreatDetectedByName = v.InferOutput<typeof ThreatDetectedByNameSchema>

export const ScanDetectionsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ScannedItemCount: v.intersect([
          ScannedItemCountSchema,
          v.pipe(v.any(), v.description('Total number of scanned files.')),
        ]),
        ThreatsDetectedItemCount: v.intersect([
          ThreatsDetectedItemCountSchema,
          v.pipe(v.any(), v.description('Total number of infected files.')),
        ]),
        HighestSeverityThreatDetails: v.intersect([
          HighestSeverityThreatDetailsSchema,
          v.pipe(
            v.any(),
            v.description(
              'Details of the highest severity threat detected during malware scan and number of infected files.',
            ),
          ),
        ]),
        ThreatDetectedByName: v.intersect([
          ThreatDetectedByNameSchema,
          v.pipe(
            v.any(),
            v.description('Contains details about identified threats organized by threat name.'),
          ),
        ]),
      }),
    ),
    v.description('Contains a complete view providing malware scan result details.'),
  ),
  v.metadata({ ref: 'ScanDetections' }),
)

export type ScanDetections = v.InferOutput<typeof ScanDetectionsSchema>

export const EbsVolumeScanDetailsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ScanId: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description('Unique Id of the malware scan that generated the finding.'),
          ),
        ]),
        ScanStartedAt: v.intersect([
          TimestampSchema,
          v.pipe(v.any(), v.description('Returns the start date and time of the malware scan.')),
        ]),
        ScanCompletedAt: v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description('Returns the completion date and time of the malware scan.'),
          ),
        ]),
        TriggerFindingId: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('GuardDuty finding ID that triggered a malware scan.')),
        ]),
        Sources: v.intersect([
          SourcesSchema,
          v.pipe(
            v.any(),
            v.description('Contains list of threat intelligence sources used to detect threats.'),
          ),
        ]),
        ScanDetections: v.intersect([
          ScanDetectionsSchema,
          v.pipe(
            v.any(),
            v.description('Contains a complete view providing malware scan result details.'),
          ),
        ]),
      }),
    ),
    v.description('Contains details from the malware scan that created a finding.'),
  ),
  v.metadata({ ref: 'EbsVolumeScanDetails' }),
)

export type EbsVolumeScanDetails = v.InferOutput<typeof EbsVolumeScanDetailsSchema>

export const LineageObjectSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        StartTime: v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description('The time when the process started. This is in UTC format.'),
          ),
        ]),
        NamespacePid: v.intersect([
          IntegerSchema,
          v.pipe(v.any(), v.description('The process ID of the child process.')),
        ]),
        UserId: v.intersect([
          IntegerSchema,
          v.pipe(v.any(), v.description('The user ID of the user that executed the process.')),
        ]),
        Name: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The name of the process.')),
        ]),
        Pid: v.intersect([IntegerSchema, v.pipe(v.any(), v.description('The ID of the process.'))]),
        Uuid: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The unique ID assigned to the process by GuardDuty.')),
        ]),
        ExecutablePath: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The absolute path of the process executable file.')),
        ]),
        Euid: v.intersect([
          IntegerSchema,
          v.pipe(
            v.any(),
            v.description('The effective user ID that was used to execute the process.'),
          ),
        ]),
        ParentUuid: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The unique ID of the parent process. This ID is assigned to the parent process by GuardDuty.',
            ),
          ),
        ]),
      }),
    ),
    v.description('Information about the runtime process details.'),
  ),
  v.metadata({ ref: 'LineageObject' }),
)

export type LineageObject = v.InferOutput<typeof LineageObjectSchema>

export const LineageSchema = v.pipe(v.array(LineageObjectSchema), v.metadata({ ref: 'Lineage' }))

export type Lineage = v.InferOutput<typeof LineageSchema>

export const ProcessDetailsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Name: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The name of the process.')),
        ]),
        ExecutablePath: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The absolute path of the process executable file.')),
        ]),
        ExecutableSha256: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The <code>SHA256</code> hash of the process executable.')),
        ]),
        NamespacePid: v.intersect([
          IntegerSchema,
          v.pipe(v.any(), v.description('The ID of the child process.')),
        ]),
        Pwd: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The present working directory of the process.')),
        ]),
        Pid: v.intersect([IntegerSchema, v.pipe(v.any(), v.description('The ID of the process.'))]),
        StartTime: v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description('The time when the process started. This is in UTC format.'),
          ),
        ]),
        Uuid: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The unique ID assigned to the process by GuardDuty.')),
        ]),
        ParentUuid: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The unique ID of the parent process. This ID is assigned to the parent process by GuardDuty.',
            ),
          ),
        ]),
        User: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The user that executed the process.')),
        ]),
        UserId: v.intersect([
          IntegerSchema,
          v.pipe(v.any(), v.description('The unique ID of the user that executed the process.')),
        ]),
        Euid: v.intersect([
          IntegerSchema,
          v.pipe(
            v.any(),
            v.description('The effective user ID of the user that executed the process.'),
          ),
        ]),
        Lineage: v.intersect([
          LineageSchema,
          v.pipe(v.any(), v.description("Information about the process's lineage.")),
        ]),
      }),
    ),
    v.description('Information about the observed process.'),
  ),
  v.metadata({ ref: 'ProcessDetails' }),
)

export type ProcessDetails = v.InferOutput<typeof ProcessDetailsSchema>

export const FlagsListSchema = v.pipe(v.array(StringSchema), v.metadata({ ref: 'FlagsList' }))

export type FlagsList = v.InferOutput<typeof FlagsListSchema>

export const MemoryRegionsListSchema = v.pipe(
  v.array(StringSchema),
  v.metadata({ ref: 'MemoryRegionsList' }),
)

export type MemoryRegionsList = v.InferOutput<typeof MemoryRegionsListSchema>

export const RuntimeContextSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ModifyingProcess: v.intersect([
          ProcessDetailsSchema,
          v.pipe(
            v.any(),
            v.description(
              'Information about the process that modified the current process. This is available for multiple finding types.',
            ),
          ),
        ]),
        ModifiedAt: v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description(
              'The timestamp at which the process modified the current process. The timestamp is in UTC date string format.',
            ),
          ),
        ]),
        ScriptPath: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The path to the script that was executed.')),
        ]),
        LibraryPath: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The path to the new library that was loaded.')),
        ]),
        LdPreloadValue: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The value of the LD_PRELOAD environment variable.')),
        ]),
        SocketPath: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The path to the docket socket that was accessed.')),
        ]),
        RuncBinaryPath: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description('The path to the leveraged <code>runc</code> implementation.'),
          ),
        ]),
        ReleaseAgentPath: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description('The path in the container that modified the release agent file.'),
          ),
        ]),
        MountSource: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The path on the host that is mounted by the container.')),
        ]),
        MountTarget: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description('The path in the container that is mapped to the host directory.'),
          ),
        ]),
        FileSystemType: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('Represents the type of mounted fileSystem.')),
        ]),
        Flags: v.intersect([
          FlagsListSchema,
          v.pipe(
            v.any(),
            v.description(
              'Represents options that control the behavior of a runtime operation or action. For example, a filesystem mount operation may contain a read-only flag.',
            ),
          ),
        ]),
        ModuleName: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The name of the module loaded into the kernel.')),
        ]),
        ModuleFilePath: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The path to the module loaded into the kernel.')),
        ]),
        ModuleSha256: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The <code>SHA256</code> hash of the module.')),
        ]),
        ShellHistoryFilePath: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The path to the modified shell history file.')),
        ]),
        TargetProcess: v.intersect([
          ProcessDetailsSchema,
          v.pipe(
            v.any(),
            v.description(
              'Information about the process that had its memory overwritten by the current process.',
            ),
          ),
        ]),
        AddressFamily: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'Represents the communication protocol associated with the address. For example, the address family <code>AF_INET</code> is used for IP version of 4 protocol.',
            ),
          ),
        ]),
        IanaProtocolNumber: v.intersect([
          IntegerSchema,
          v.pipe(
            v.any(),
            v.description(
              'Specifies a particular protocol within the address family. Usually there is a single protocol in address families. For example, the address family <code>AF_INET</code> only has the IP protocol.',
            ),
          ),
        ]),
        MemoryRegions: v.intersect([
          MemoryRegionsListSchema,
          v.pipe(
            v.any(),
            v.description(
              "Specifies the Region of a process's address space such as stack and heap.",
            ),
          ),
        ]),
      }),
    ),
    v.description('Additional information about the suspicious activity.'),
  ),
  v.metadata({ ref: 'RuntimeContext' }),
)

export type RuntimeContext = v.InferOutput<typeof RuntimeContextSchema>

export const RuntimeDetailsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Process: v.intersect([
          ProcessDetailsSchema,
          v.pipe(v.any(), v.description('Information about the observed process.')),
        ]),
        Context: v.intersect([
          RuntimeContextSchema,
          v.pipe(v.any(), v.description('Additional information about the suspicious activity.')),
        ]),
      }),
    ),
    v.description(
      'Information about the process and any required context values for a specific finding.',
    ),
  ),
  v.metadata({ ref: 'RuntimeDetails' }),
)

export type RuntimeDetails = v.InferOutput<typeof RuntimeDetailsSchema>

export const ServiceSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Action: v.intersect([
          ActionSchema,
          v.pipe(
            v.any(),
            v.description('Information about the activity that is described in a finding.'),
          ),
        ]),
        Evidence: v.intersect([
          EvidenceSchema,
          v.pipe(v.any(), v.description('An evidence object associated with the service.')),
        ]),
        Archived: v.intersect([
          BooleanSchema,
          v.pipe(v.any(), v.description('Indicates whether this finding is archived.')),
        ]),
        Count: v.intersect([
          IntegerSchema,
          v.pipe(
            v.any(),
            v.description('The total count of the occurrences of this finding type.'),
          ),
        ]),
        DetectorId: v.intersect([
          DetectorIdSchema,
          v.pipe(v.any(), v.description('The detector ID for the GuardDuty service.')),
        ]),
        EventFirstSeen: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The first-seen timestamp of the activity that prompted GuardDuty to generate this finding.',
            ),
          ),
        ]),
        EventLastSeen: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The last-seen timestamp of the activity that prompted GuardDuty to generate this finding.',
            ),
          ),
        ]),
        ResourceRole: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The resource role information for this finding.')),
        ]),
        ServiceName: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The name of the Amazon Web Services service (GuardDuty) that generated a finding.',
            ),
          ),
        ]),
        UserFeedback: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('Feedback that was submitted about the finding.')),
        ]),
        AdditionalInfo: v.intersect([
          ServiceAdditionalInfoSchema,
          v.pipe(
            v.any(),
            v.description('Contains additional information about the generated finding.'),
          ),
        ]),
        FeatureName: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The name of the feature that generated a finding.')),
        ]),
        EbsVolumeScanDetails: v.intersect([
          EbsVolumeScanDetailsSchema,
          v.pipe(
            v.any(),
            v.description('Returns details from the malware scan that created a finding.'),
          ),
        ]),
        RuntimeDetails: v.intersect([
          RuntimeDetailsSchema,
          v.pipe(
            v.any(),
            v.description(
              'Information about the process and any required context values for a specific finding',
            ),
          ),
        ]),
      }),
    ),
    v.description('Contains additional information about the generated finding.'),
  ),
  v.metadata({ ref: 'Service' }),
)

export type Service = v.InferOutput<typeof ServiceSchema>

export const FindingSchema = v.pipe(
  v.pipe(
    v.object({
      AccountId: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The ID of the account in which the finding was generated.')),
      ]),
      Arn: v.intersect([StringSchema, v.pipe(v.any(), v.description('The ARN of the finding.'))]),
      Confidence: v.optional(
        v.intersect([
          DoubleSchema,
          v.pipe(v.any(), v.description('The confidence score for the finding.')),
        ]),
      ),
      CreatedAt: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The time and date when the finding was created.')),
      ]),
      Description: v.optional(
        v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The description of the finding.')),
        ]),
      ),
      Id: v.intersect([StringSchema, v.pipe(v.any(), v.description('The ID of the finding.'))]),
      Partition: v.optional(
        v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The partition associated with the finding.')),
        ]),
      ),
      Region: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The Region where the finding was generated.')),
      ]),
      Resource: v.intersect([ResourceSchema, v.any()]),
      SchemaVersion: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The version of the schema used for the finding.')),
      ]),
      Service: v.optional(v.intersect([ServiceSchema, v.any()])),
      Severity: v.intersect([
        DoubleSchema,
        v.pipe(v.any(), v.description('The severity of the finding.')),
      ]),
      Title: v.optional(
        v.intersect([StringSchema, v.pipe(v.any(), v.description('The title of the finding.'))]),
      ),
      Type: v.intersect([
        FindingTypeSchema,
        v.pipe(v.any(), v.description('The type of finding.')),
      ]),
      UpdatedAt: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The time and date when the finding was last updated.')),
      ]),
    }),
    v.description(
      'Contains information about the finding, which is generated when abnormal or suspicious activity is detected.',
    ),
  ),
  v.metadata({ ref: 'Finding' }),
)

export type Finding = v.InferOutput<typeof FindingSchema>

export const FindingsSchema = v.pipe(
  v.pipe(v.array(FindingSchema), v.minLength(0), v.maxLength(50)),
  v.metadata({ ref: 'Findings' }),
)

export type Findings = v.InferOutput<typeof FindingsSchema>

export const GetFindingsResponseSchema = v.pipe(
  v.object({
    Findings: v.intersect([FindingsSchema, v.pipe(v.any(), v.description('A list of findings.'))]),
  }),
  v.metadata({ ref: 'GetFindingsResponse' }),
)

export type GetFindingsResponse = v.InferOutput<typeof GetFindingsResponseSchema>

export const CountBySeveritySchema = v.pipe(
  v.record(v.string(), IntegerSchema),
  v.metadata({ ref: 'CountBySeverity' }),
)

export type CountBySeverity = v.InferOutput<typeof CountBySeveritySchema>

export const FindingStatisticsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        CountBySeverity: v.intersect([
          CountBySeveritySchema,
          v.pipe(
            v.any(),
            v.description(
              'Represents a map of severity to count statistics for a set of findings.',
            ),
          ),
        ]),
      }),
    ),
    v.description('Contains information about finding statistics.'),
  ),
  v.metadata({ ref: 'FindingStatistics' }),
)

export type FindingStatistics = v.InferOutput<typeof FindingStatisticsSchema>

export const GetFindingsStatisticsResponseSchema = v.pipe(
  v.object({
    FindingStatistics: v.intersect([
      FindingStatisticsSchema,
      v.pipe(v.any(), v.description('The finding statistics object.')),
    ]),
  }),
  v.metadata({ ref: 'GetFindingsStatisticsResponse' }),
)

export type GetFindingsStatisticsResponse = v.InferOutput<
  typeof GetFindingsStatisticsResponseSchema
>

export const FindingStatisticTypeSchema = v.pipe(
  v.literal('COUNT_BY_SEVERITY'),
  v.metadata({ ref: 'FindingStatisticType' }),
)

export type FindingStatisticType = v.InferOutput<typeof FindingStatisticTypeSchema>

export const NameSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(300)),
  v.metadata({ ref: 'Name' }),
)

export type Name = v.InferOutput<typeof NameSchema>

export const IpSetFormatSchema = v.pipe(
  v.picklist(['TXT', 'STIX', 'OTX_CSV', 'ALIEN_VAULT', 'PROOF_POINT', 'FIRE_EYE']),
  v.metadata({ ref: 'IpSetFormat' }),
)

export type IpSetFormat = v.InferOutput<typeof IpSetFormatSchema>

export const LocationSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(300)),
  v.metadata({ ref: 'Location' }),
)

export type Location = v.InferOutput<typeof LocationSchema>

export const IpSetStatusSchema = v.pipe(
  v.picklist([
    'INACTIVE',
    'ACTIVATING',
    'ACTIVE',
    'DEACTIVATING',
    'ERROR',
    'DELETE_PENDING',
    'DELETED',
  ]),
  v.metadata({ ref: 'IpSetStatus' }),
)

export type IpSetStatus = v.InferOutput<typeof IpSetStatusSchema>

export const GetIPSetResponseSchema = v.pipe(
  v.object({
    Name: v.intersect([
      NameSchema,
      v.pipe(v.any(), v.description('The user-friendly name for the IPSet.')),
    ]),
    Format: v.intersect([
      IpSetFormatSchema,
      v.pipe(v.any(), v.description('The format of the file that contains the IPSet.')),
    ]),
    Location: v.intersect([
      LocationSchema,
      v.pipe(v.any(), v.description('The URI of the file that contains the IPSet.')),
    ]),
    Status: v.intersect([
      IpSetStatusSchema,
      v.pipe(v.any(), v.description('The status of IPSet file that was uploaded.')),
    ]),
    Tags: v.optional(
      v.intersect([
        TagMapSchema,
        v.pipe(v.any(), v.description('The tags of the IPSet resource.')),
      ]),
    ),
  }),
  v.metadata({ ref: 'GetIPSetResponse' }),
)

export type GetIPSetResponse = v.InferOutput<typeof GetIPSetResponseSchema>

export const GetInvitationsCountResponseSchema = v.pipe(
  v.partial(
    v.object({
      InvitationsCount: v.intersect([
        IntegerSchema,
        v.pipe(v.any(), v.description('The number of received invitations.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetInvitationsCountResponse' }),
)

export type GetInvitationsCountResponse = v.InferOutput<typeof GetInvitationsCountResponseSchema>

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

export const ScanConditionPairSchema = v.pipe(
  v.pipe(
    v.object({
      Key: v.intersect([
        TagKeySchema,
        v.pipe(v.any(), v.description('Represents <i>key</i> <b/> in the map condition.')),
      ]),
      Value: v.optional(
        v.intersect([
          TagValueSchema,
          v.pipe(
            v.any(),
            v.description(
              'Represents optional <i>value</i> <b/> in the map condition. If not specified, only <i>key</i> <b/> will be matched.',
            ),
          ),
        ]),
      ),
    }),
    v.description('Represents key, value pair to be matched against given resource property.'),
  ),
  v.metadata({ ref: 'ScanConditionPair' }),
)

export type ScanConditionPair = v.InferOutput<typeof ScanConditionPairSchema>

export const MapEqualsSchema = v.pipe(
  v.array(ScanConditionPairSchema),
  v.metadata({ ref: 'MapEquals' }),
)

export type MapEquals = v.InferOutput<typeof MapEqualsSchema>

export const ScanConditionSchema = v.pipe(
  v.pipe(
    v.object({
      MapEquals: v.intersect([
        MapEqualsSchema,
        v.pipe(
          v.any(),
          v.description(
            'Represents an <i>mapEqual</i> <b/> condition to be applied to a single field when triggering for malware scan.',
          ),
        ),
      ]),
    }),
    v.description('Contains information about the condition.'),
  ),
  v.metadata({ ref: 'ScanCondition' }),
)

export type ScanCondition = v.InferOutput<typeof ScanConditionSchema>

export const ScanCriterionSchema = v.pipe(
  v.pipe(
    v.record(v.string(), ScanConditionSchema),
    v.description(
      'Represents a map of resource properties that match specified conditions and values when triggering malware scans.',
    ),
  ),
  v.metadata({ ref: 'ScanCriterion' }),
)

export type ScanCriterion = v.InferOutput<typeof ScanCriterionSchema>

export const ScanResourceCriteriaSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Include: v.intersect([
          ScanCriterionSchema,
          v.pipe(
            v.any(),
            v.description(
              'Represents condition that when matched will allow a malware scan for a certain resource.',
            ),
          ),
        ]),
        Exclude: v.intersect([
          ScanCriterionSchema,
          v.pipe(
            v.any(),
            v.description(
              'Represents condition that when matched will prevent a malware scan for a certain resource.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'Contains information about criteria used to filter resources before triggering malware scan.',
    ),
  ),
  v.metadata({ ref: 'ScanResourceCriteria' }),
)

export type ScanResourceCriteria = v.InferOutput<typeof ScanResourceCriteriaSchema>

export const EbsSnapshotPreservationSchema = v.pipe(
  v.picklist(['NO_RETENTION', 'RETENTION_WITH_FINDING']),
  v.metadata({ ref: 'EbsSnapshotPreservation' }),
)

export type EbsSnapshotPreservation = v.InferOutput<typeof EbsSnapshotPreservationSchema>

export const GetMalwareScanSettingsResponseSchema = v.pipe(
  v.partial(
    v.object({
      ScanResourceCriteria: v.intersect([
        ScanResourceCriteriaSchema,
        v.pipe(
          v.any(),
          v.description('Represents the criteria to be used in the filter for scanning resources.'),
        ),
      ]),
      EbsSnapshotPreservation: v.intersect([
        EbsSnapshotPreservationSchema,
        v.pipe(
          v.any(),
          v.description('An enum value representing possible snapshot preservation settings.'),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetMalwareScanSettingsResponse' }),
)

export type GetMalwareScanSettingsResponse = v.InferOutput<
  typeof GetMalwareScanSettingsResponseSchema
>

export const MasterSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        AccountId: v.intersect([
          AccountIdSchema,
          v.pipe(
            v.any(),
            v.description('The ID of the account used as the administrator account.'),
          ),
        ]),
        InvitationId: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The value used to validate the administrator account to the member account.',
            ),
          ),
        ]),
        RelationshipStatus: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The status of the relationship between the administrator and member accounts.',
            ),
          ),
        ]),
        InvitedAt: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The timestamp when the invitation was sent.')),
        ]),
      }),
    ),
    v.description('Contains information about the administrator account and invitation.'),
  ),
  v.metadata({ ref: 'Master' }),
)

export type Master = v.InferOutput<typeof MasterSchema>

export const GetMasterAccountResponseSchema = v.pipe(
  v.pipe(
    v.object({
      Master: v.intersect([
        MasterSchema,
        v.pipe(v.any(), v.description('The administrator account details.')),
      ]),
    }),
    v.description('This output is deprecated, use GetAdministratorAccountResponse instead'),
    v.metadata({ deprecated: true }),
  ),
  v.metadata({ ref: 'GetMasterAccountResponse' }),
)

export type GetMasterAccountResponse = v.InferOutput<typeof GetMasterAccountResponseSchema>

export const MemberAdditionalConfigurationResultSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Name: v.intersect([
          OrgFeatureAdditionalConfigurationSchema,
          v.pipe(
            v.any(),
            v.description(
              'Indicates the name of the additional configuration that is set for the member account.',
            ),
          ),
        ]),
        Status: v.intersect([
          FeatureStatusSchema,
          v.pipe(
            v.any(),
            v.description(
              'Indicates the status of the additional configuration that is set for the member account.',
            ),
          ),
        ]),
        UpdatedAt: v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description(
              'The timestamp at which the additional configuration was set for the member account. This is in UTC format.',
            ),
          ),
        ]),
      }),
    ),
    v.description('Information about the additional configuration for the member account.'),
  ),
  v.metadata({ ref: 'MemberAdditionalConfigurationResult' }),
)

export type MemberAdditionalConfigurationResult = v.InferOutput<
  typeof MemberAdditionalConfigurationResultSchema
>

export const MemberAdditionalConfigurationResultsSchema = v.pipe(
  v.array(MemberAdditionalConfigurationResultSchema),
  v.metadata({ ref: 'MemberAdditionalConfigurationResults' }),
)

export type MemberAdditionalConfigurationResults = v.InferOutput<
  typeof MemberAdditionalConfigurationResultsSchema
>

export const MemberFeaturesConfigurationResultSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Name: v.intersect([
          OrgFeatureSchema,
          v.pipe(
            v.any(),
            v.description('Indicates the name of the feature that is enabled for the detector.'),
          ),
        ]),
        Status: v.intersect([
          FeatureStatusSchema,
          v.pipe(
            v.any(),
            v.description('Indicates the status of the feature that is enabled for the detector.'),
          ),
        ]),
        UpdatedAt: v.intersect([
          TimestampSchema,
          v.pipe(v.any(), v.description('The timestamp at which the feature object was updated.')),
        ]),
        AdditionalConfiguration: v.intersect([
          MemberAdditionalConfigurationResultsSchema,
          v.pipe(
            v.any(),
            v.description(
              'Indicates the additional configuration of the feature that is configured for the member account.',
            ),
          ),
        ]),
      }),
    ),
    v.description('Contains information about the features for the member account.'),
  ),
  v.metadata({ ref: 'MemberFeaturesConfigurationResult' }),
)

export type MemberFeaturesConfigurationResult = v.InferOutput<
  typeof MemberFeaturesConfigurationResultSchema
>

export const MemberFeaturesConfigurationsResultsSchema = v.pipe(
  v.array(MemberFeaturesConfigurationResultSchema),
  v.metadata({ ref: 'MemberFeaturesConfigurationsResults' }),
)

export type MemberFeaturesConfigurationsResults = v.InferOutput<
  typeof MemberFeaturesConfigurationsResultsSchema
>

export const MemberDataSourceConfigurationSchema = v.pipe(
  v.pipe(
    v.object({
      AccountId: v.intersect([
        AccountIdSchema,
        v.pipe(v.any(), v.description('The account ID for the member account.')),
      ]),
      DataSources: v.optional(
        v.intersect([
          DataSourceConfigurationsResultSchema,
          v.pipe(
            v.any(),
            v.description(
              'Contains information on the status of data sources for the account.This parameter is deprecated, use Features instead',
            ),
            v.metadata({ deprecated: true }),
          ),
        ]),
      ),
      Features: v.optional(
        v.intersect([
          MemberFeaturesConfigurationsResultsSchema,
          v.pipe(
            v.any(),
            v.description(
              'Contains information about the status of the features for the member account.',
            ),
          ),
        ]),
      ),
    }),
    v.description('Contains information on which data sources are enabled for a member account.'),
  ),
  v.metadata({ ref: 'MemberDataSourceConfiguration' }),
)

export type MemberDataSourceConfiguration = v.InferOutput<
  typeof MemberDataSourceConfigurationSchema
>

export const MemberDataSourceConfigurationsSchema = v.pipe(
  v.pipe(v.array(MemberDataSourceConfigurationSchema), v.minLength(1), v.maxLength(50)),
  v.metadata({ ref: 'MemberDataSourceConfigurations' }),
)

export type MemberDataSourceConfigurations = v.InferOutput<
  typeof MemberDataSourceConfigurationsSchema
>

export const GetMemberDetectorsResponseSchema = v.pipe(
  v.object({
    MemberDataSourceConfigurations: v.intersect([
      MemberDataSourceConfigurationsSchema,
      v.pipe(
        v.any(),
        v.description(
          'An object that describes which data sources are enabled for a member account.',
        ),
      ),
    ]),
    UnprocessedAccounts: v.intersect([
      UnprocessedAccountsSchema,
      v.pipe(
        v.any(),
        v.description(
          'A list of member account IDs that were unable to be processed along with an explanation for why they were not processed.',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'GetMemberDetectorsResponse' }),
)

export type GetMemberDetectorsResponse = v.InferOutput<typeof GetMemberDetectorsResponseSchema>

export const MemberSchema = v.pipe(
  v.pipe(
    v.object({
      AccountId: v.intersect([
        AccountIdSchema,
        v.pipe(v.any(), v.description('The ID of the member account.')),
      ]),
      DetectorId: v.optional(
        v.intersect([
          DetectorIdSchema,
          v.pipe(v.any(), v.description('The detector ID of the member account.')),
        ]),
      ),
      MasterId: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The administrator account ID.')),
      ]),
      Email: v.intersect([
        EmailSchema,
        v.pipe(v.any(), v.description('The email address of the member account.')),
      ]),
      RelationshipStatus: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The status of the relationship between the member and the administrator.'),
        ),
      ]),
      InvitedAt: v.optional(
        v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The timestamp when the invitation was sent.')),
        ]),
      ),
      UpdatedAt: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The last-updated timestamp of the member.')),
      ]),
      AdministratorId: v.optional(
        v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The administrator account ID.')),
        ]),
      ),
    }),
    v.description('Contains information about the member account. '),
  ),
  v.metadata({ ref: 'Member' }),
)

export type Member = v.InferOutput<typeof MemberSchema>

export const MembersSchema = v.pipe(
  v.pipe(v.array(MemberSchema), v.minLength(0), v.maxLength(50)),
  v.metadata({ ref: 'Members' }),
)

export type Members = v.InferOutput<typeof MembersSchema>

export const GetMembersResponseSchema = v.pipe(
  v.object({
    Members: v.intersect([MembersSchema, v.pipe(v.any(), v.description('A list of members.'))]),
    UnprocessedAccounts: v.intersect([
      UnprocessedAccountsSchema,
      v.pipe(
        v.any(),
        v.description(
          'A list of objects that contain the unprocessed account and a result string that explains why it was unprocessed.',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'GetMembersResponse' }),
)

export type GetMembersResponse = v.InferOutput<typeof GetMembersResponseSchema>

export const DataSourceFreeTrialSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        FreeTrialDaysRemaining: v.intersect([
          IntegerSchema,
          v.pipe(
            v.any(),
            v.description(
              'A value that specifies the number of days left to use each enabled data source.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'Contains information about which data sources are enabled for the GuardDuty member account.',
    ),
  ),
  v.metadata({ ref: 'DataSourceFreeTrial' }),
)

export type DataSourceFreeTrial = v.InferOutput<typeof DataSourceFreeTrialSchema>

export const KubernetesDataSourceFreeTrialSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        AuditLogs: v.intersect([
          DataSourceFreeTrialSchema,
          v.pipe(
            v.any(),
            v.description('Describes whether Kubernetes audit logs are enabled as a data source.'),
          ),
        ]),
      }),
    ),
    v.description(
      'Provides details about the Kubernetes resources when it is enabled as a data source.',
    ),
  ),
  v.metadata({ ref: 'KubernetesDataSourceFreeTrial' }),
)

export type KubernetesDataSourceFreeTrial = v.InferOutput<
  typeof KubernetesDataSourceFreeTrialSchema
>

export const MalwareProtectionDataSourceFreeTrialSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ScanEc2InstanceWithFindings: v.intersect([
          DataSourceFreeTrialSchema,
          v.pipe(
            v.any(),
            v.description(
              'Describes whether Malware Protection for EC2 instances with findings is enabled as a data source.',
            ),
          ),
        ]),
      }),
    ),
    v.description('Provides details about Malware Protection when it is enabled as a data source.'),
  ),
  v.metadata({ ref: 'MalwareProtectionDataSourceFreeTrial' }),
)

export type MalwareProtectionDataSourceFreeTrial = v.InferOutput<
  typeof MalwareProtectionDataSourceFreeTrialSchema
>

export const DataSourcesFreeTrialSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        CloudTrail: v.intersect([
          DataSourceFreeTrialSchema,
          v.pipe(
            v.any(),
            v.description(
              'Describes whether any Amazon Web Services CloudTrail management event logs are enabled as data sources.',
            ),
          ),
        ]),
        DnsLogs: v.intersect([
          DataSourceFreeTrialSchema,
          v.pipe(
            v.any(),
            v.description('Describes whether any DNS logs are enabled as data sources.'),
          ),
        ]),
        FlowLogs: v.intersect([
          DataSourceFreeTrialSchema,
          v.pipe(
            v.any(),
            v.description('Describes whether any VPC Flow logs are enabled as data sources.'),
          ),
        ]),
        S3Logs: v.intersect([
          DataSourceFreeTrialSchema,
          v.pipe(
            v.any(),
            v.description('Describes whether any S3 data event logs are enabled as data sources.'),
          ),
        ]),
        Kubernetes: v.intersect([
          KubernetesDataSourceFreeTrialSchema,
          v.pipe(
            v.any(),
            v.description('Describes whether any Kubernetes logs are enabled as data sources.'),
          ),
        ]),
        MalwareProtection: v.intersect([
          MalwareProtectionDataSourceFreeTrialSchema,
          v.pipe(
            v.any(),
            v.description('Describes whether Malware Protection is enabled as a data source.'),
          ),
        ]),
      }),
    ),
    v.description(
      'Contains information about which data sources are enabled for the GuardDuty member account.',
    ),
  ),
  v.metadata({ ref: 'DataSourcesFreeTrial' }),
)

export type DataSourcesFreeTrial = v.InferOutput<typeof DataSourcesFreeTrialSchema>

export const FreeTrialFeatureResultSchema = v.pipe(
  v.picklist([
    'FLOW_LOGS',
    'CLOUD_TRAIL',
    'DNS_LOGS',
    'S3_DATA_EVENTS',
    'EKS_AUDIT_LOGS',
    'EBS_MALWARE_PROTECTION',
    'RDS_LOGIN_EVENTS',
    'EKS_RUNTIME_MONITORING',
    'LAMBDA_NETWORK_LOGS',
  ]),
  v.metadata({ ref: 'FreeTrialFeatureResult' }),
)

export type FreeTrialFeatureResult = v.InferOutput<typeof FreeTrialFeatureResultSchema>

export const FreeTrialFeatureConfigurationResultSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Name: v.intersect([
          FreeTrialFeatureResultSchema,
          v.pipe(
            v.any(),
            v.description('The name of the feature for which the free trial is configured.'),
          ),
        ]),
        FreeTrialDaysRemaining: v.intersect([
          IntegerSchema,
          v.pipe(
            v.any(),
            v.description('The number of the remaining free trial days for the feature.'),
          ),
        ]),
      }),
    ),
    v.description('Contains information about the free trial period for a feature.'),
  ),
  v.metadata({ ref: 'FreeTrialFeatureConfigurationResult' }),
)

export type FreeTrialFeatureConfigurationResult = v.InferOutput<
  typeof FreeTrialFeatureConfigurationResultSchema
>

export const FreeTrialFeatureConfigurationsResultsSchema = v.pipe(
  v.array(FreeTrialFeatureConfigurationResultSchema),
  v.metadata({ ref: 'FreeTrialFeatureConfigurationsResults' }),
)

export type FreeTrialFeatureConfigurationsResults = v.InferOutput<
  typeof FreeTrialFeatureConfigurationsResultsSchema
>

export const AccountFreeTrialInfoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        AccountId: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The account identifier of the GuardDuty member account.')),
        ]),
        DataSources: v.intersect([
          DataSourcesFreeTrialSchema,
          v.pipe(
            v.any(),
            v.description(
              'Describes the data source enabled for the GuardDuty member account.This parameter is deprecated, use Features instead',
            ),
            v.metadata({ deprecated: true }),
          ),
        ]),
        Features: v.intersect([
          FreeTrialFeatureConfigurationsResultsSchema,
          v.pipe(v.any(), v.description('A list of features enabled for the GuardDuty account.')),
        ]),
      }),
    ),
    v.description(
      'Provides details of the GuardDuty member account that uses a free trial service.',
    ),
  ),
  v.metadata({ ref: 'AccountFreeTrialInfo' }),
)

export type AccountFreeTrialInfo = v.InferOutput<typeof AccountFreeTrialInfoSchema>

export const AccountFreeTrialInfosSchema = v.pipe(
  v.array(AccountFreeTrialInfoSchema),
  v.metadata({ ref: 'AccountFreeTrialInfos' }),
)

export type AccountFreeTrialInfos = v.InferOutput<typeof AccountFreeTrialInfosSchema>

export const GetRemainingFreeTrialDaysResponseSchema = v.pipe(
  v.partial(
    v.object({
      Accounts: v.intersect([
        AccountFreeTrialInfosSchema,
        v.pipe(
          v.any(),
          v.description(
            'The member accounts which were included in a request and were processed successfully.',
          ),
        ),
      ]),
      UnprocessedAccounts: v.intersect([
        UnprocessedAccountsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The member account that was included in a request but for which the request could not be processed.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetRemainingFreeTrialDaysResponse' }),
)

export type GetRemainingFreeTrialDaysResponse = v.InferOutput<
  typeof GetRemainingFreeTrialDaysResponseSchema
>

export const ThreatIntelSetFormatSchema = v.pipe(
  v.picklist(['TXT', 'STIX', 'OTX_CSV', 'ALIEN_VAULT', 'PROOF_POINT', 'FIRE_EYE']),
  v.metadata({ ref: 'ThreatIntelSetFormat' }),
)

export type ThreatIntelSetFormat = v.InferOutput<typeof ThreatIntelSetFormatSchema>

export const ThreatIntelSetStatusSchema = v.pipe(
  v.picklist([
    'INACTIVE',
    'ACTIVATING',
    'ACTIVE',
    'DEACTIVATING',
    'ERROR',
    'DELETE_PENDING',
    'DELETED',
  ]),
  v.metadata({ ref: 'ThreatIntelSetStatus' }),
)

export type ThreatIntelSetStatus = v.InferOutput<typeof ThreatIntelSetStatusSchema>

export const GetThreatIntelSetResponseSchema = v.pipe(
  v.object({
    Name: v.intersect([
      NameSchema,
      v.pipe(
        v.any(),
        v.description(
          'A user-friendly ThreatIntelSet name displayed in all findings that are generated by activity that involves IP addresses included in this ThreatIntelSet.',
        ),
      ),
    ]),
    Format: v.intersect([
      ThreatIntelSetFormatSchema,
      v.pipe(v.any(), v.description('The format of the threatIntelSet.')),
    ]),
    Location: v.intersect([
      LocationSchema,
      v.pipe(v.any(), v.description('The URI of the file that contains the ThreatIntelSet. ')),
    ]),
    Status: v.intersect([
      ThreatIntelSetStatusSchema,
      v.pipe(v.any(), v.description('The status of threatIntelSet file uploaded.')),
    ]),
    Tags: v.optional(
      v.intersect([
        TagMapSchema,
        v.pipe(v.any(), v.description('The tags of the threat list resource.')),
      ]),
    ),
  }),
  v.metadata({ ref: 'GetThreatIntelSetResponse' }),
)

export type GetThreatIntelSetResponse = v.InferOutput<typeof GetThreatIntelSetResponseSchema>

export const TotalSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Amount: v.intersect([StringSchema, v.pipe(v.any(), v.description('The total usage.'))]),
        Unit: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The currency unit that the amount is given in.')),
        ]),
      }),
    ),
    v.description('Contains the total usage with the corresponding currency unit for that value.'),
  ),
  v.metadata({ ref: 'Total' }),
)

export type Total = v.InferOutput<typeof TotalSchema>

export const UsageAccountResultSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        AccountId: v.intersect([
          AccountIdSchema,
          v.pipe(v.any(), v.description('The Account ID that generated usage.')),
        ]),
        Total: v.intersect([
          TotalSchema,
          v.pipe(v.any(), v.description('Represents the total of usage for the Account ID.')),
        ]),
      }),
    ),
    v.description('Contains information on the total of usage based on account IDs.'),
  ),
  v.metadata({ ref: 'UsageAccountResult' }),
)

export type UsageAccountResult = v.InferOutput<typeof UsageAccountResultSchema>

export const UsageAccountResultListSchema = v.pipe(
  v.array(UsageAccountResultSchema),
  v.metadata({ ref: 'UsageAccountResultList' }),
)

export type UsageAccountResultList = v.InferOutput<typeof UsageAccountResultListSchema>

export const DataSourceSchema = v.pipe(
  v.picklist([
    'FLOW_LOGS',
    'CLOUD_TRAIL',
    'DNS_LOGS',
    'S3_LOGS',
    'KUBERNETES_AUDIT_LOGS',
    'EC2_MALWARE_SCAN',
  ]),
  v.metadata({ ref: 'DataSource' }),
)

export type DataSource = v.InferOutput<typeof DataSourceSchema>

export const UsageDataSourceResultSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        DataSource: v.intersect([
          DataSourceSchema,
          v.pipe(v.any(), v.description('The data source type that generated usage.')),
        ]),
        Total: v.intersect([
          TotalSchema,
          v.pipe(
            v.any(),
            v.description('Represents the total of usage for the specified data source.'),
          ),
        ]),
      }),
    ),
    v.description('Contains information on the result of usage based on data source type.'),
  ),
  v.metadata({ ref: 'UsageDataSourceResult' }),
)

export type UsageDataSourceResult = v.InferOutput<typeof UsageDataSourceResultSchema>

export const UsageDataSourceResultListSchema = v.pipe(
  v.array(UsageDataSourceResultSchema),
  v.metadata({ ref: 'UsageDataSourceResultList' }),
)

export type UsageDataSourceResultList = v.InferOutput<typeof UsageDataSourceResultListSchema>

export const UsageResourceResultSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Resource: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The Amazon Web Services resource that generated usage.')),
        ]),
        Total: v.intersect([
          TotalSchema,
          v.pipe(
            v.any(),
            v.description('Represents the sum total of usage for the specified resource type.'),
          ),
        ]),
      }),
    ),
    v.description(
      'Contains information on the sum of usage based on an Amazon Web Services resource.',
    ),
  ),
  v.metadata({ ref: 'UsageResourceResult' }),
)

export type UsageResourceResult = v.InferOutput<typeof UsageResourceResultSchema>

export const UsageResourceResultListSchema = v.pipe(
  v.array(UsageResourceResultSchema),
  v.metadata({ ref: 'UsageResourceResultList' }),
)

export type UsageResourceResultList = v.InferOutput<typeof UsageResourceResultListSchema>

export const UsageFeatureSchema = v.pipe(
  v.picklist([
    'FLOW_LOGS',
    'CLOUD_TRAIL',
    'DNS_LOGS',
    'S3_DATA_EVENTS',
    'EKS_AUDIT_LOGS',
    'EBS_MALWARE_PROTECTION',
    'RDS_LOGIN_EVENTS',
    'LAMBDA_NETWORK_LOGS',
    'EKS_RUNTIME_MONITORING',
  ]),
  v.metadata({ ref: 'UsageFeature' }),
)

export type UsageFeature = v.InferOutput<typeof UsageFeatureSchema>

export const UsageFeatureResultSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Feature: v.intersect([
          UsageFeatureSchema,
          v.pipe(v.any(), v.description('The feature that generated the usage cost.')),
        ]),
        Total: v.intersect([TotalSchema, v.any()]),
      }),
    ),
    v.description('Contains information about the result of the total usage based on the feature.'),
  ),
  v.metadata({ ref: 'UsageFeatureResult' }),
)

export type UsageFeatureResult = v.InferOutput<typeof UsageFeatureResultSchema>

export const UsageFeatureResultListSchema = v.pipe(
  v.array(UsageFeatureResultSchema),
  v.metadata({ ref: 'UsageFeatureResultList' }),
)

export type UsageFeatureResultList = v.InferOutput<typeof UsageFeatureResultListSchema>

export const UsageStatisticsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        SumByAccount: v.intersect([
          UsageAccountResultListSchema,
          v.pipe(v.any(), v.description('The usage statistic sum organized by account ID.')),
        ]),
        SumByDataSource: v.intersect([
          UsageDataSourceResultListSchema,
          v.pipe(v.any(), v.description('The usage statistic sum organized by on data source.')),
        ]),
        SumByResource: v.intersect([
          UsageResourceResultListSchema,
          v.pipe(v.any(), v.description('The usage statistic sum organized by resource.')),
        ]),
        TopResources: v.intersect([
          UsageResourceResultListSchema,
          v.pipe(
            v.any(),
            v.description(
              'Lists the top 50 resources that have generated the most GuardDuty usage, in order from most to least expensive.',
            ),
          ),
        ]),
        SumByFeature: v.intersect([
          UsageFeatureResultListSchema,
          v.pipe(v.any(), v.description('The usage statistic sum organized by feature.')),
        ]),
      }),
    ),
    v.description(
      'Contains the result of GuardDuty usage. If a UsageStatisticType is provided the result for other types will be null. ',
    ),
  ),
  v.metadata({ ref: 'UsageStatistics' }),
)

export type UsageStatistics = v.InferOutput<typeof UsageStatisticsSchema>

export const GetUsageStatisticsResponseSchema = v.pipe(
  v.partial(
    v.object({
      UsageStatistics: v.intersect([
        UsageStatisticsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The usage statistics object. If a UsageStatisticType was provided, the objects representing other types will be null.',
          ),
        ),
      ]),
      NextToken: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The pagination parameter to be used on the next list operation to retrieve more items.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetUsageStatisticsResponse' }),
)

export type GetUsageStatisticsResponse = v.InferOutput<typeof GetUsageStatisticsResponseSchema>

export const AccountIdsSchema = v.pipe(
  v.pipe(v.array(AccountIdSchema), v.minLength(1), v.maxLength(50)),
  v.metadata({ ref: 'AccountIds' }),
)

export type AccountIds = v.InferOutput<typeof AccountIdsSchema>

export const DataSourceListSchema = v.pipe(
  v.array(DataSourceSchema),
  v.metadata({ ref: 'DataSourceList' }),
)

export type DataSourceList = v.InferOutput<typeof DataSourceListSchema>

export const ResourceListSchema = v.pipe(v.array(StringSchema), v.metadata({ ref: 'ResourceList' }))

export type ResourceList = v.InferOutput<typeof ResourceListSchema>

export const UsageFeatureListSchema = v.pipe(
  v.array(UsageFeatureSchema),
  v.metadata({ ref: 'UsageFeatureList' }),
)

export type UsageFeatureList = v.InferOutput<typeof UsageFeatureListSchema>

export const InviteMembersResponseSchema = v.pipe(
  v.object({
    UnprocessedAccounts: v.intersect([
      UnprocessedAccountsSchema,
      v.pipe(
        v.any(),
        v.description(
          'A list of objects that contain the unprocessed account and a result string that explains why it was unprocessed.',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'InviteMembersResponse' }),
)

export type InviteMembersResponse = v.InferOutput<typeof InviteMembersResponseSchema>

export const AddonDetailsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        AddonVersion: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('Version of the installed EKS add-on.')),
        ]),
        AddonStatus: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('Status of the installed EKS add-on.')),
        ]),
      }),
    ),
    v.description('Information about the installed EKS add-on (GuardDuty security agent).'),
  ),
  v.metadata({ ref: 'AddonDetails' }),
)

export type AddonDetails = v.InferOutput<typeof AddonDetailsSchema>

export const CoverageEksClusterDetailsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ClusterName: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('Name of the EKS cluster.')),
        ]),
        CoveredNodes: v.intersect([
          LongSchema,
          v.pipe(
            v.any(),
            v.description(
              'Represents the nodes within the EKS cluster that have a <code>HEALTHY</code> coverage status.',
            ),
          ),
        ]),
        CompatibleNodes: v.intersect([
          LongSchema,
          v.pipe(
            v.any(),
            v.description('Represents all the nodes within the EKS cluster in your account.'),
          ),
        ]),
        AddonDetails: v.intersect([
          AddonDetailsSchema,
          v.pipe(v.any(), v.description('Information about the installed EKS add-on.')),
        ]),
      }),
    ),
    v.description('Information about the EKS cluster that has a coverage status.'),
  ),
  v.metadata({ ref: 'CoverageEksClusterDetails' }),
)

export type CoverageEksClusterDetails = v.InferOutput<typeof CoverageEksClusterDetailsSchema>

export const ResourceTypeSchema = v.pipe(v.literal('EKS'), v.metadata({ ref: 'ResourceType' }))

export type ResourceType = v.InferOutput<typeof ResourceTypeSchema>

export const CoverageResourceDetailsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        EksClusterDetails: v.intersect([
          CoverageEksClusterDetailsSchema,
          v.pipe(
            v.any(),
            v.description('EKS cluster details involved in the coverage statistics.'),
          ),
        ]),
        ResourceType: v.intersect([
          ResourceTypeSchema,
          v.pipe(v.any(), v.description('The type of Amazon Web Services resource.')),
        ]),
      }),
    ),
    v.description('Information about the resource for each individual EKS cluster.'),
  ),
  v.metadata({ ref: 'CoverageResourceDetails' }),
)

export type CoverageResourceDetails = v.InferOutput<typeof CoverageResourceDetailsSchema>

export const CoverageStatusSchema = v.pipe(
  v.picklist(['HEALTHY', 'UNHEALTHY']),
  v.metadata({ ref: 'CoverageStatus' }),
)

export type CoverageStatus = v.InferOutput<typeof CoverageStatusSchema>

export const CoverageResourceSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ResourceId: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The unique ID of the resource.')),
        ]),
        DetectorId: v.intersect([
          DetectorIdSchema,
          v.pipe(
            v.any(),
            v.description('The unique ID of the GuardDuty detector associated with the resource.'),
          ),
        ]),
        AccountId: v.intersect([
          AccountIdSchema,
          v.pipe(v.any(), v.description('The unique ID of the Amazon Web Services account.')),
        ]),
        ResourceDetails: v.intersect([
          CoverageResourceDetailsSchema,
          v.pipe(
            v.any(),
            v.description(
              'Information about the resource for which the coverage statistics are retrieved.',
            ),
          ),
        ]),
        CoverageStatus: v.intersect([
          CoverageStatusSchema,
          v.pipe(v.any(), v.description('Represents the status of the EKS cluster coverage.')),
        ]),
        Issue: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'Represents the reason why a coverage status was <code>UNHEALTHY</code> for the EKS cluster.',
            ),
          ),
        ]),
        UpdatedAt: v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description(
              'The timestamp at which the coverage details for the resource were last updated. This is in UTC format.',
            ),
          ),
        ]),
      }),
    ),
    v.description('Information about the resource of the GuardDuty account.'),
  ),
  v.metadata({ ref: 'CoverageResource' }),
)

export type CoverageResource = v.InferOutput<typeof CoverageResourceSchema>

export const CoverageResourcesSchema = v.pipe(
  v.array(CoverageResourceSchema),
  v.metadata({ ref: 'CoverageResources' }),
)

export type CoverageResources = v.InferOutput<typeof CoverageResourcesSchema>

export const ListCoverageResponseSchema = v.pipe(
  v.object({
    Resources: v.intersect([
      CoverageResourcesSchema,
      v.pipe(
        v.any(),
        v.description('A list of resources and their attributes providing cluster details.'),
      ),
    ]),
    NextToken: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The pagination parameter to be used on the next list operation to retrieve more items.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'ListCoverageResponse' }),
)

export type ListCoverageResponse = v.InferOutput<typeof ListCoverageResponseSchema>

export const CoverageSortKeySchema = v.pipe(
  v.picklist([
    'ACCOUNT_ID',
    'CLUSTER_NAME',
    'COVERAGE_STATUS',
    'ISSUE',
    'ADDON_VERSION',
    'UPDATED_AT',
  ]),
  v.metadata({ ref: 'CoverageSortKey' }),
)

export type CoverageSortKey = v.InferOutput<typeof CoverageSortKeySchema>

export const DetectorIdsSchema = v.pipe(
  v.pipe(v.array(DetectorIdSchema), v.minLength(0), v.maxLength(50)),
  v.metadata({ ref: 'DetectorIds' }),
)

export type DetectorIds = v.InferOutput<typeof DetectorIdsSchema>

export const ListDetectorsResponseSchema = v.pipe(
  v.object({
    DetectorIds: v.intersect([
      DetectorIdsSchema,
      v.pipe(v.any(), v.description('A list of detector IDs.')),
    ]),
    NextToken: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The pagination parameter to be used on the next list operation to retrieve more items.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'ListDetectorsResponse' }),
)

export type ListDetectorsResponse = v.InferOutput<typeof ListDetectorsResponseSchema>

export const FilterNamesSchema = v.pipe(
  v.pipe(v.array(FilterNameSchema), v.minLength(0), v.maxLength(50)),
  v.metadata({ ref: 'FilterNames' }),
)

export type FilterNames = v.InferOutput<typeof FilterNamesSchema>

export const ListFiltersResponseSchema = v.pipe(
  v.object({
    FilterNames: v.intersect([
      FilterNamesSchema,
      v.pipe(v.any(), v.description('A list of filter names.')),
    ]),
    NextToken: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The pagination parameter to be used on the next list operation to retrieve more items.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'ListFiltersResponse' }),
)

export type ListFiltersResponse = v.InferOutput<typeof ListFiltersResponseSchema>

export const FindingIdsSchema = v.pipe(
  v.pipe(v.array(FindingIdSchema), v.minLength(0), v.maxLength(50)),
  v.metadata({ ref: 'FindingIds' }),
)

export type FindingIds = v.InferOutput<typeof FindingIdsSchema>

export const ListFindingsResponseSchema = v.pipe(
  v.object({
    FindingIds: v.intersect([
      FindingIdsSchema,
      v.pipe(v.any(), v.description("The IDs of the findings that you're listing.")),
    ]),
    NextToken: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The pagination parameter to be used on the next list operation to retrieve more items.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'ListFindingsResponse' }),
)

export type ListFindingsResponse = v.InferOutput<typeof ListFindingsResponseSchema>

export const IpSetIdsSchema = v.pipe(
  v.pipe(v.array(StringSchema), v.minLength(0), v.maxLength(50)),
  v.metadata({ ref: 'IpSetIds' }),
)

export type IpSetIds = v.InferOutput<typeof IpSetIdsSchema>

export const ListIPSetsResponseSchema = v.pipe(
  v.object({
    IpSetIds: v.intersect([
      IpSetIdsSchema,
      v.pipe(v.any(), v.description('The IDs of the IPSet resources.')),
    ]),
    NextToken: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The pagination parameter to be used on the next list operation to retrieve more items.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'ListIPSetsResponse' }),
)

export type ListIPSetsResponse = v.InferOutput<typeof ListIPSetsResponseSchema>

export const InvitationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        AccountId: v.intersect([
          AccountIdSchema,
          v.pipe(
            v.any(),
            v.description('The ID of the account that the invitation was sent from.'),
          ),
        ]),
        InvitationId: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The ID of the invitation. This value is used to validate the inviter account to the member account.',
            ),
          ),
        ]),
        RelationshipStatus: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The status of the relationship between the inviter and invitee accounts.',
            ),
          ),
        ]),
        InvitedAt: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The timestamp when the invitation was sent.')),
        ]),
      }),
    ),
    v.description('Contains information about the invitation to become a member account.'),
  ),
  v.metadata({ ref: 'Invitation' }),
)

export type Invitation = v.InferOutput<typeof InvitationSchema>

export const InvitationsSchema = v.pipe(
  v.pipe(v.array(InvitationSchema), v.minLength(0), v.maxLength(50)),
  v.metadata({ ref: 'Invitations' }),
)

export type Invitations = v.InferOutput<typeof InvitationsSchema>

export const ListInvitationsResponseSchema = v.pipe(
  v.partial(
    v.object({
      Invitations: v.intersect([
        InvitationsSchema,
        v.pipe(v.any(), v.description('A list of invitation descriptions.')),
      ]),
      NextToken: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The pagination parameter to be used on the next list operation to retrieve more items.',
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
      Members: v.intersect([MembersSchema, v.pipe(v.any(), v.description('A list of members.'))]),
      NextToken: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The pagination parameter to be used on the next list operation to retrieve more items.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListMembersResponse' }),
)

export type ListMembersResponse = v.InferOutput<typeof ListMembersResponseSchema>

export const AdminStatusSchema = v.pipe(
  v.picklist(['ENABLED', 'DISABLE_IN_PROGRESS']),
  v.metadata({ ref: 'AdminStatus' }),
)

export type AdminStatus = v.InferOutput<typeof AdminStatusSchema>

export const AdminAccountSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        AdminAccountId: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The Amazon Web Services account ID for the account.')),
        ]),
        AdminStatus: v.intersect([
          AdminStatusSchema,
          v.pipe(
            v.any(),
            v.description(
              'Indicates whether the account is enabled as the delegated administrator.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'The account within the organization specified as the GuardDuty delegated administrator.',
    ),
  ),
  v.metadata({ ref: 'AdminAccount' }),
)

export type AdminAccount = v.InferOutput<typeof AdminAccountSchema>

export const AdminAccountsSchema = v.pipe(
  v.pipe(v.array(AdminAccountSchema), v.minLength(0), v.maxLength(1)),
  v.metadata({ ref: 'AdminAccounts' }),
)

export type AdminAccounts = v.InferOutput<typeof AdminAccountsSchema>

export const ListOrganizationAdminAccountsResponseSchema = v.pipe(
  v.partial(
    v.object({
      AdminAccounts: v.intersect([
        AdminAccountsSchema,
        v.pipe(
          v.any(),
          v.description('A list of accounts configured as GuardDuty delegated administrators.'),
        ),
      ]),
      NextToken: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The pagination parameter to be used on the next list operation to retrieve more items.',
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

export const DestinationSchema = v.pipe(
  v.pipe(
    v.object({
      DestinationId: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The unique ID of the publishing destination.')),
      ]),
      DestinationType: v.intersect([
        DestinationTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The type of resource used for the publishing destination. Currently, only Amazon S3 buckets are supported.',
          ),
        ),
      ]),
      Status: v.intersect([
        PublishingStatusSchema,
        v.pipe(v.any(), v.description('The status of the publishing destination.')),
      ]),
    }),
    v.description(
      'Contains information about the publishing destination, including the ID, type, and status.',
    ),
  ),
  v.metadata({ ref: 'Destination' }),
)

export type Destination = v.InferOutput<typeof DestinationSchema>

export const DestinationsSchema = v.pipe(
  v.array(DestinationSchema),
  v.metadata({ ref: 'Destinations' }),
)

export type Destinations = v.InferOutput<typeof DestinationsSchema>

export const ListPublishingDestinationsResponseSchema = v.pipe(
  v.object({
    Destinations: v.intersect([
      DestinationsSchema,
      v.pipe(
        v.any(),
        v.description(
          'A <code>Destinations</code> object that includes information about each publishing destination returned.',
        ),
      ),
    ]),
    NextToken: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'A token to use for paginating results that are returned in the response. Set the value of this parameter to null for the first request to a list action. For subsequent calls, use the <code>NextToken</code> value returned from the previous request to continue listing results after the first page.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'ListPublishingDestinationsResponse' }),
)

export type ListPublishingDestinationsResponse = v.InferOutput<
  typeof ListPublishingDestinationsResponseSchema
>

export const ListTagsForResourceResponseSchema = v.pipe(
  v.partial(
    v.object({
      Tags: v.intersect([
        TagMapSchema,
        v.pipe(v.any(), v.description('The tags associated with the resource.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListTagsForResourceResponse' }),
)

export type ListTagsForResourceResponse = v.InferOutput<typeof ListTagsForResourceResponseSchema>

export const ThreatIntelSetIdsSchema = v.pipe(
  v.pipe(v.array(StringSchema), v.minLength(0), v.maxLength(50)),
  v.metadata({ ref: 'ThreatIntelSetIds' }),
)

export type ThreatIntelSetIds = v.InferOutput<typeof ThreatIntelSetIdsSchema>

export const ListThreatIntelSetsResponseSchema = v.pipe(
  v.object({
    ThreatIntelSetIds: v.intersect([
      ThreatIntelSetIdsSchema,
      v.pipe(v.any(), v.description('The IDs of the ThreatIntelSet resources.')),
    ]),
    NextToken: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The pagination parameter to be used on the next list operation to retrieve more items.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'ListThreatIntelSetsResponse' }),
)

export type ListThreatIntelSetsResponse = v.InferOutput<typeof ListThreatIntelSetsResponseSchema>

export const StartMonitoringMembersResponseSchema = v.pipe(
  v.object({
    UnprocessedAccounts: v.intersect([
      UnprocessedAccountsSchema,
      v.pipe(
        v.any(),
        v.description(
          'A list of objects that contain the unprocessed account and a result string that explains why it was unprocessed.',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'StartMonitoringMembersResponse' }),
)

export type StartMonitoringMembersResponse = v.InferOutput<
  typeof StartMonitoringMembersResponseSchema
>

export const StopMonitoringMembersResponseSchema = v.pipe(
  v.object({
    UnprocessedAccounts: v.intersect([
      UnprocessedAccountsSchema,
      v.pipe(
        v.any(),
        v.description(
          'A list of objects that contain an accountId for each account that could not be processed, and a result string that indicates why the account was not processed. ',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'StopMonitoringMembersResponse' }),
)

export type StopMonitoringMembersResponse = v.InferOutput<
  typeof StopMonitoringMembersResponseSchema
>

export const TagResourceResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'TagResourceResponse' }),
)

export type TagResourceResponse = v.InferOutput<typeof TagResourceResponseSchema>

export const UnarchiveFindingsResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'UnarchiveFindingsResponse' }),
)

export type UnarchiveFindingsResponse = v.InferOutput<typeof UnarchiveFindingsResponseSchema>

export const UntagResourceResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'UntagResourceResponse' }),
)

export type UntagResourceResponse = v.InferOutput<typeof UntagResourceResponseSchema>

export const UpdateDetectorResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'UpdateDetectorResponse' }),
)

export type UpdateDetectorResponse = v.InferOutput<typeof UpdateDetectorResponseSchema>

export const UpdateFilterResponseSchema = v.pipe(
  v.object({
    Name: v.intersect([
      FilterNameSchema,
      v.pipe(v.any(), v.description('The name of the filter.')),
    ]),
  }),
  v.metadata({ ref: 'UpdateFilterResponse' }),
)

export type UpdateFilterResponse = v.InferOutput<typeof UpdateFilterResponseSchema>

export const UpdateFindingsFeedbackResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'UpdateFindingsFeedbackResponse' }),
)

export type UpdateFindingsFeedbackResponse = v.InferOutput<
  typeof UpdateFindingsFeedbackResponseSchema
>

export const UpdateIPSetResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'UpdateIPSetResponse' }),
)

export type UpdateIPSetResponse = v.InferOutput<typeof UpdateIPSetResponseSchema>

export const UpdateMalwareScanSettingsResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'UpdateMalwareScanSettingsResponse' }),
)

export type UpdateMalwareScanSettingsResponse = v.InferOutput<
  typeof UpdateMalwareScanSettingsResponseSchema
>

export const UpdateMemberDetectorsResponseSchema = v.pipe(
  v.object({
    UnprocessedAccounts: v.intersect([
      UnprocessedAccountsSchema,
      v.pipe(
        v.any(),
        v.description(
          'A list of member account IDs that were unable to be processed along with an explanation for why they were not processed.',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'UpdateMemberDetectorsResponse' }),
)

export type UpdateMemberDetectorsResponse = v.InferOutput<
  typeof UpdateMemberDetectorsResponseSchema
>

export const MemberAdditionalConfigurationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Name: v.intersect([
          OrgFeatureAdditionalConfigurationSchema,
          v.pipe(v.any(), v.description('Name of the additional configuration.')),
        ]),
        Status: v.intersect([
          FeatureStatusSchema,
          v.pipe(v.any(), v.description('Status of the additional configuration.')),
        ]),
      }),
    ),
    v.description('Information about the additional configuration for the member account.'),
  ),
  v.metadata({ ref: 'MemberAdditionalConfiguration' }),
)

export type MemberAdditionalConfiguration = v.InferOutput<
  typeof MemberAdditionalConfigurationSchema
>

export const MemberAdditionalConfigurationsSchema = v.pipe(
  v.array(MemberAdditionalConfigurationSchema),
  v.metadata({ ref: 'MemberAdditionalConfigurations' }),
)

export type MemberAdditionalConfigurations = v.InferOutput<
  typeof MemberAdditionalConfigurationsSchema
>

export const MemberFeaturesConfigurationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Name: v.intersect([
          OrgFeatureSchema,
          v.pipe(v.any(), v.description('The name of the feature.')),
        ]),
        Status: v.intersect([
          FeatureStatusSchema,
          v.pipe(v.any(), v.description('The status of the feature.')),
        ]),
        AdditionalConfiguration: v.intersect([
          MemberAdditionalConfigurationsSchema,
          v.pipe(
            v.any(),
            v.description('Additional configuration of the feature for the member account.'),
          ),
        ]),
      }),
    ),
    v.description('Contains information about the features for the member account.'),
  ),
  v.metadata({ ref: 'MemberFeaturesConfiguration' }),
)

export type MemberFeaturesConfiguration = v.InferOutput<typeof MemberFeaturesConfigurationSchema>

export const UpdateOrganizationConfigurationResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'UpdateOrganizationConfigurationResponse' }),
)

export type UpdateOrganizationConfigurationResponse = v.InferOutput<
  typeof UpdateOrganizationConfigurationResponseSchema
>

export const OrganizationS3LogsConfigurationSchema = v.pipe(
  v.pipe(
    v.object({
      AutoEnable: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'A value that contains information on whether S3 data event logs will be enabled automatically as a data source for the organization.',
          ),
        ),
      ]),
    }),
    v.description(
      'Describes whether S3 data event logs will be automatically enabled for new members of the organization.',
    ),
  ),
  v.metadata({ ref: 'OrganizationS3LogsConfiguration' }),
)

export type OrganizationS3LogsConfiguration = v.InferOutput<
  typeof OrganizationS3LogsConfigurationSchema
>

export const OrganizationKubernetesAuditLogsConfigurationSchema = v.pipe(
  v.pipe(
    v.object({
      AutoEnable: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'A value that contains information on whether Kubernetes audit logs should be enabled automatically as a data source for the organization.',
          ),
        ),
      ]),
    }),
    v.description('Organization-wide Kubernetes audit logs configuration.'),
  ),
  v.metadata({ ref: 'OrganizationKubernetesAuditLogsConfiguration' }),
)

export type OrganizationKubernetesAuditLogsConfiguration = v.InferOutput<
  typeof OrganizationKubernetesAuditLogsConfigurationSchema
>

export const OrganizationKubernetesConfigurationSchema = v.pipe(
  v.pipe(
    v.object({
      AuditLogs: v.intersect([
        OrganizationKubernetesAuditLogsConfigurationSchema,
        v.pipe(
          v.any(),
          v.description(
            'Whether Kubernetes audit logs data source should be auto-enabled for new members joining the organization.',
          ),
        ),
      ]),
    }),
    v.description('Organization-wide Kubernetes data sources configurations.'),
  ),
  v.metadata({ ref: 'OrganizationKubernetesConfiguration' }),
)

export type OrganizationKubernetesConfiguration = v.InferOutput<
  typeof OrganizationKubernetesConfigurationSchema
>

export const OrganizationEbsVolumesSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        AutoEnable: v.intersect([
          BooleanSchema,
          v.pipe(
            v.any(),
            v.description(
              'Whether scanning EBS volumes should be auto-enabled for new members joining the organization.',
            ),
          ),
        ]),
      }),
    ),
    v.description('Organization-wide EBS volumes scan configuration.'),
  ),
  v.metadata({ ref: 'OrganizationEbsVolumes' }),
)

export type OrganizationEbsVolumes = v.InferOutput<typeof OrganizationEbsVolumesSchema>

export const OrganizationScanEc2InstanceWithFindingsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        EbsVolumes: v.intersect([
          OrganizationEbsVolumesSchema,
          v.pipe(
            v.any(),
            v.description(
              'Whether scanning EBS volumes should be auto-enabled for new members joining the organization.',
            ),
          ),
        ]),
      }),
    ),
    v.description('Organization-wide EC2 instances with findings scan configuration.'),
  ),
  v.metadata({ ref: 'OrganizationScanEc2InstanceWithFindings' }),
)

export type OrganizationScanEc2InstanceWithFindings = v.InferOutput<
  typeof OrganizationScanEc2InstanceWithFindingsSchema
>

export const OrganizationMalwareProtectionConfigurationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ScanEc2InstanceWithFindings: v.intersect([
          OrganizationScanEc2InstanceWithFindingsSchema,
          v.pipe(
            v.any(),
            v.description(
              'Whether Malware Protection for EC2 instances with findings should be auto-enabled for new members joining the organization.',
            ),
          ),
        ]),
      }),
    ),
    v.description('Organization-wide Malware Protection configurations.'),
  ),
  v.metadata({ ref: 'OrganizationMalwareProtectionConfiguration' }),
)

export type OrganizationMalwareProtectionConfiguration = v.InferOutput<
  typeof OrganizationMalwareProtectionConfigurationSchema
>

export const OrganizationAdditionalConfigurationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Name: v.intersect([
          OrgFeatureAdditionalConfigurationSchema,
          v.pipe(
            v.any(),
            v.description(
              'The name of the additional configuration that will be configured for the organization.',
            ),
          ),
        ]),
        AutoEnable: v.intersect([
          OrgFeatureStatusSchema,
          v.pipe(
            v.any(),
            v.description(
              'The status of the additional configuration that will be configured for the organization.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'A list of additional configurations which will be configured for the organization.',
    ),
  ),
  v.metadata({ ref: 'OrganizationAdditionalConfiguration' }),
)

export type OrganizationAdditionalConfiguration = v.InferOutput<
  typeof OrganizationAdditionalConfigurationSchema
>

export const OrganizationAdditionalConfigurationsSchema = v.pipe(
  v.array(OrganizationAdditionalConfigurationSchema),
  v.metadata({ ref: 'OrganizationAdditionalConfigurations' }),
)

export type OrganizationAdditionalConfigurations = v.InferOutput<
  typeof OrganizationAdditionalConfigurationsSchema
>

export const OrganizationFeatureConfigurationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Name: v.intersect([
          OrgFeatureSchema,
          v.pipe(
            v.any(),
            v.description('The name of the feature that will be configured for the organization.'),
          ),
        ]),
        AutoEnable: v.intersect([
          OrgFeatureStatusSchema,
          v.pipe(
            v.any(),
            v.description(
              'The status of the feature that will be configured for the organization.',
            ),
          ),
        ]),
        AdditionalConfiguration: v.intersect([
          OrganizationAdditionalConfigurationsSchema,
          v.pipe(
            v.any(),
            v.description(
              'The additional information that will be configured for the organization.',
            ),
          ),
        ]),
      }),
    ),
    v.description('A list of features which will be configured for the organization.'),
  ),
  v.metadata({ ref: 'OrganizationFeatureConfiguration' }),
)

export type OrganizationFeatureConfiguration = v.InferOutput<
  typeof OrganizationFeatureConfigurationSchema
>

export const UpdatePublishingDestinationResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'UpdatePublishingDestinationResponse' }),
)

export type UpdatePublishingDestinationResponse = v.InferOutput<
  typeof UpdatePublishingDestinationResponseSchema
>

export const UpdateThreatIntelSetResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'UpdateThreatIntelSetResponse' }),
)

export type UpdateThreatIntelSetResponse = v.InferOutput<typeof UpdateThreatIntelSetResponseSchema>

export const AcceptAdministratorInvitationRequestSchema = v.pipe(
  v.object({
    AdministratorId: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          "The account ID of the GuardDuty administrator account whose invitation you're accepting.",
        ),
      ),
    ]),
    InvitationId: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The value that is used to validate the administrator account to the member account.',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'AcceptAdministratorInvitationRequest' }),
)

export type AcceptAdministratorInvitationRequest = v.InferOutput<
  typeof AcceptAdministratorInvitationRequestSchema
>

export const AcceptInvitationRequestSchema = v.pipe(
  v.pipe(
    v.object({
      MasterId: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "The account ID of the GuardDuty administrator account whose invitation you're accepting.",
          ),
        ),
      ]),
      InvitationId: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The value that is used to validate the administrator account to the member account.',
          ),
        ),
      ]),
    }),
    v.description('This input is deprecated, use AcceptAdministratorInvitationRequest instead'),
    v.metadata({ deprecated: true }),
  ),
  v.metadata({ ref: 'AcceptInvitationRequest' }),
)

export type AcceptInvitationRequest = v.InferOutput<typeof AcceptInvitationRequestSchema>

export const AccountDetailsSchema = v.pipe(
  v.pipe(v.array(AccountDetailSchema), v.minLength(1), v.maxLength(50)),
  v.metadata({ ref: 'AccountDetails' }),
)

export type AccountDetails = v.InferOutput<typeof AccountDetailsSchema>

export const ArchiveFindingsRequestSchema = v.pipe(
  v.object({
    FindingIds: v.intersect([
      FindingIdsSchema,
      v.pipe(v.any(), v.description('The IDs of the findings that you want to archive.')),
    ]),
  }),
  v.metadata({ ref: 'ArchiveFindingsRequest' }),
)

export type ArchiveFindingsRequest = v.InferOutput<typeof ArchiveFindingsRequestSchema>

export const ClientTokenSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(64)),
  v.metadata({ ref: 'ClientToken' }),
)

export type ClientToken = v.InferOutput<typeof ClientTokenSchema>

export const CoverageFilterCriteriaSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        FilterCriterion: v.intersect([
          CoverageFilterCriterionListSchema,
          v.pipe(
            v.any(),
            v.description(
              'Represents a condition that when matched will be added to the response of the operation.',
            ),
          ),
        ]),
      }),
    ),
    v.description('Represents the criteria used in the filter.'),
  ),
  v.metadata({ ref: 'CoverageFilterCriteria' }),
)

export type CoverageFilterCriteria = v.InferOutput<typeof CoverageFilterCriteriaSchema>

export const CoverageSortCriteriaSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        AttributeName: v.intersect([
          CoverageSortKeySchema,
          v.pipe(
            v.any(),
            v.description('Represents the field name used to sort the coverage details.'),
          ),
        ]),
        OrderBy: v.intersect([
          OrderBySchema,
          v.pipe(
            v.any(),
            v.description('The order in which the sorted findings are to be displayed.'),
          ),
        ]),
      }),
    ),
    v.description('Information about the sorting criteria used in the coverage statistics.'),
  ),
  v.metadata({ ref: 'CoverageSortCriteria' }),
)

export type CoverageSortCriteria = v.InferOutput<typeof CoverageSortCriteriaSchema>

export const CoverageStatisticsTypeListSchema = v.pipe(
  v.array(CoverageStatisticsTypeSchema),
  v.metadata({ ref: 'CoverageStatisticsTypeList' }),
)

export type CoverageStatisticsTypeList = v.InferOutput<typeof CoverageStatisticsTypeListSchema>

export const DataSourceConfigurationsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        S3Logs: v.intersect([
          S3LogsConfigurationSchema,
          v.pipe(
            v.any(),
            v.description('Describes whether S3 data event logs are enabled as a data source.'),
          ),
        ]),
        Kubernetes: v.intersect([
          KubernetesConfigurationSchema,
          v.pipe(
            v.any(),
            v.description('Describes whether any Kubernetes logs are enabled as data sources.'),
          ),
        ]),
        MalwareProtection: v.intersect([
          MalwareProtectionConfigurationSchema,
          v.pipe(
            v.any(),
            v.description('Describes whether Malware Protection is enabled as a data source.'),
          ),
        ]),
      }),
    ),
    v.description('Contains information about which data sources are enabled.'),
  ),
  v.metadata({ ref: 'DataSourceConfigurations' }),
)

export type DataSourceConfigurations = v.InferOutput<typeof DataSourceConfigurationsSchema>

export const DetectorFeatureConfigurationsSchema = v.pipe(
  v.array(DetectorFeatureConfigurationSchema),
  v.metadata({ ref: 'DetectorFeatureConfigurations' }),
)

export type DetectorFeatureConfigurations = v.InferOutput<
  typeof DetectorFeatureConfigurationsSchema
>

export const CreateDetectorRequestSchema = v.pipe(
  v.object({
    Enable: v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description('A Boolean value that specifies whether the detector is to be enabled.'),
      ),
    ]),
    ClientToken: v.optional(
      v.intersect([
        ClientTokenSchema,
        v.pipe(v.any(), v.description('The idempotency token for the create request.')),
      ]),
    ),
    FindingPublishingFrequency: v.optional(
      v.intersect([
        FindingPublishingFrequencySchema,
        v.pipe(
          v.any(),
          v.description('A value that specifies how frequently updated findings are exported.'),
        ),
      ]),
    ),
    DataSources: v.optional(
      v.intersect([
        DataSourceConfigurationsSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Describes which data sources will be enabled for the detector.</p> <p>There might be regional differences because some data sources might not be available in all the Amazon Web Services Regions where GuardDuty is presently supported. For more information, see <a href="https://docs.aws.amazon.com/guardduty/latest/ug/guardduty_regions.html">Regions and endpoints</a>.</p>This parameter is deprecated, use Features instead',
          ),
          v.metadata({ deprecated: true }),
        ),
      ]),
    ),
    Tags: v.optional(
      v.intersect([
        TagMapSchema,
        v.pipe(v.any(), v.description('The tags to be added to a new detector resource.')),
      ]),
    ),
    Features: v.optional(
      v.intersect([
        DetectorFeatureConfigurationsSchema,
        v.pipe(
          v.any(),
          v.description('A list of features that will be configured for the detector.'),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'CreateDetectorRequest' }),
)

export type CreateDetectorRequest = v.InferOutput<typeof CreateDetectorRequestSchema>

export const CreateFilterRequestSchema = v.pipe(
  v.object({
    Name: v.intersect([
      FilterNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of the filter. Valid characters include period (.), underscore (_), dash (-), and alphanumeric characters. A whitespace is considered to be an invalid character.',
        ),
      ),
    ]),
    Description: v.optional(
      v.intersect([
        FilterDescriptionSchema,
        v.pipe(
          v.any(),
          v.description(
            'The description of the filter. Valid characters include alphanumeric characters, and special characters such as hyphen, period, colon, underscore, parentheses (<code>{ }</code>, <code>[ ]</code>, and <code>( )</code>), forward slash, horizontal tab, vertical tab, newline, form feed, return, and whitespace.',
          ),
        ),
      ]),
    ),
    Action: v.optional(
      v.intersect([
        FilterActionSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies the action that is to be applied to the findings that match the filter.',
          ),
        ),
      ]),
    ),
    Rank: v.optional(
      v.intersect([
        FilterRankSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies the position of the filter in the list of current filters. Also specifies the order in which this filter is applied to the findings.',
          ),
        ),
      ]),
    ),
    FindingCriteria: v.intersect([
      FindingCriteriaSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Represents the criteria to be used in the filter for querying findings.</p> <p>You can only use the following attributes to query findings:</p> <ul> <li> <p>accountId</p> </li> <li> <p>region</p> </li> <li> <p>id</p> </li> <li> <p>resource.accessKeyDetails.accessKeyId</p> </li> <li> <p>resource.accessKeyDetails.principalId</p> </li> <li> <p>resource.accessKeyDetails.userName</p> </li> <li> <p>resource.accessKeyDetails.userType</p> </li> <li> <p>resource.instanceDetails.iamInstanceProfile.id</p> </li> <li> <p>resource.instanceDetails.imageId</p> </li> <li> <p>resource.instanceDetails.instanceId</p> </li> <li> <p>resource.instanceDetails.outpostArn</p> </li> <li> <p>resource.instanceDetails.networkInterfaces.ipv6Addresses</p> </li> <li> <p>resource.instanceDetails.networkInterfaces.privateIpAddresses.privateIpAddress</p> </li> <li> <p>resource.instanceDetails.networkInterfaces.publicDnsName</p> </li> <li> <p>resource.instanceDetails.networkInterfaces.publicIp</p> </li> <li> <p>resource.instanceDetails.networkInterfaces.securityGroups.groupId</p> </li> <li> <p>resource.instanceDetails.networkInterfaces.securityGroups.groupName</p> </li> <li> <p>resource.instanceDetails.networkInterfaces.subnetId</p> </li> <li> <p>resource.instanceDetails.networkInterfaces.vpcId</p> </li> <li> <p>resource.instanceDetails.tags.key</p> </li> <li> <p>resource.instanceDetails.tags.value</p> </li> <li> <p>resource.resourceType</p> </li> <li> <p>service.action.actionType</p> </li> <li> <p>service.action.awsApiCallAction.api</p> </li> <li> <p>service.action.awsApiCallAction.callerType</p> </li> <li> <p>service.action.awsApiCallAction.errorCode</p> </li> <li> <p>service.action.awsApiCallAction.userAgent</p> </li> <li> <p>service.action.awsApiCallAction.remoteIpDetails.city.cityName</p> </li> <li> <p>service.action.awsApiCallAction.remoteIpDetails.country.countryName</p> </li> <li> <p>service.action.awsApiCallAction.remoteIpDetails.ipAddressV4</p> </li> <li> <p>service.action.awsApiCallAction.remoteIpDetails.organization.asn</p> </li> <li> <p>service.action.awsApiCallAction.remoteIpDetails.organization.asnOrg</p> </li> <li> <p>service.action.awsApiCallAction.serviceName</p> </li> <li> <p>service.action.dnsRequestAction.domain</p> </li> <li> <p>service.action.networkConnectionAction.blocked</p> </li> <li> <p>service.action.networkConnectionAction.connectionDirection</p> </li> <li> <p>service.action.networkConnectionAction.localPortDetails.port</p> </li> <li> <p>service.action.networkConnectionAction.protocol</p> </li> <li> <p>service.action.networkConnectionAction.localIpDetails.ipAddressV4</p> </li> <li> <p>service.action.networkConnectionAction.remoteIpDetails.city.cityName</p> </li> <li> <p>service.action.networkConnectionAction.remoteIpDetails.country.countryName</p> </li> <li> <p>service.action.networkConnectionAction.remoteIpDetails.ipAddressV4</p> </li> <li> <p>service.action.networkConnectionAction.remoteIpDetails.organization.asn</p> </li> <li> <p>service.action.networkConnectionAction.remoteIpDetails.organization.asnOrg</p> </li> <li> <p>service.action.networkConnectionAction.remotePortDetails.port</p> </li> <li> <p>service.additionalInfo.threatListName</p> </li> <li> <p>resource.s3BucketDetails.publicAccess.effectivePermissions</p> </li> <li> <p>resource.s3BucketDetails.name</p> </li> <li> <p>resource.s3BucketDetails.tags.key</p> </li> <li> <p>resource.s3BucketDetails.tags.value</p> </li> <li> <p>resource.s3BucketDetails.type</p> </li> <li> <p>service.resourceRole</p> </li> <li> <p>severity</p> </li> <li> <p>type</p> </li> <li> <p>updatedAt</p> <p>Type: ISO 8601 string format: YYYY-MM-DDTHH:MM:SS.SSSZ or YYYY-MM-DDTHH:MM:SSZ depending on whether the value contains milliseconds.</p> </li> </ul>',
        ),
      ),
    ]),
    ClientToken: v.optional(
      v.intersect([
        ClientTokenSchema,
        v.pipe(v.any(), v.description('The idempotency token for the create request.')),
      ]),
    ),
    Tags: v.optional(
      v.intersect([
        TagMapSchema,
        v.pipe(v.any(), v.description('The tags to be added to a new filter resource.')),
      ]),
    ),
  }),
  v.metadata({ ref: 'CreateFilterRequest' }),
)

export type CreateFilterRequest = v.InferOutput<typeof CreateFilterRequestSchema>

export const CreateIPSetRequestSchema = v.pipe(
  v.object({
    Name: v.intersect([
      NameSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The user-friendly name to identify the IPSet.</p> <p> Allowed characters are alphanumeric, whitespace, dash (-), and underscores (_).</p>',
        ),
      ),
    ]),
    Format: v.intersect([
      IpSetFormatSchema,
      v.pipe(v.any(), v.description('The format of the file that contains the IPSet.')),
    ]),
    Location: v.intersect([
      LocationSchema,
      v.pipe(v.any(), v.description('The URI of the file that contains the IPSet. ')),
    ]),
    Activate: v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          'A Boolean value that indicates whether GuardDuty is to start using the uploaded IPSet.',
        ),
      ),
    ]),
    ClientToken: v.optional(
      v.intersect([
        ClientTokenSchema,
        v.pipe(v.any(), v.description('The idempotency token for the create request.')),
      ]),
    ),
    Tags: v.optional(
      v.intersect([
        TagMapSchema,
        v.pipe(v.any(), v.description('The tags to be added to a new IP set resource.')),
      ]),
    ),
  }),
  v.metadata({ ref: 'CreateIPSetRequest' }),
)

export type CreateIPSetRequest = v.InferOutput<typeof CreateIPSetRequestSchema>

export const CreateMembersRequestSchema = v.pipe(
  v.object({
    AccountDetails: v.intersect([
      AccountDetailsSchema,
      v.pipe(
        v.any(),
        v.description(
          'A list of account ID and email address pairs of the accounts that you want to associate with the GuardDuty administrator account.',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'CreateMembersRequest' }),
)

export type CreateMembersRequest = v.InferOutput<typeof CreateMembersRequestSchema>

export const CreatePublishingDestinationRequestSchema = v.pipe(
  v.object({
    DestinationType: v.intersect([
      DestinationTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'The type of resource for the publishing destination. Currently only Amazon S3 buckets are supported.',
        ),
      ),
    ]),
    DestinationProperties: v.intersect([
      DestinationPropertiesSchema,
      v.pipe(
        v.any(),
        v.description(
          'The properties of the publishing destination, including the ARNs for the destination and the KMS key used for encryption.',
        ),
      ),
    ]),
    ClientToken: v.optional(
      v.intersect([
        ClientTokenSchema,
        v.pipe(v.any(), v.description('The idempotency token for the request.')),
      ]),
    ),
  }),
  v.metadata({ ref: 'CreatePublishingDestinationRequest' }),
)

export type CreatePublishingDestinationRequest = v.InferOutput<
  typeof CreatePublishingDestinationRequestSchema
>

export const FindingTypesSchema = v.pipe(
  v.pipe(v.array(FindingTypeSchema), v.minLength(0), v.maxLength(50)),
  v.metadata({ ref: 'FindingTypes' }),
)

export type FindingTypes = v.InferOutput<typeof FindingTypesSchema>

export const CreateSampleFindingsRequestSchema = v.pipe(
  v.partial(
    v.object({
      FindingTypes: v.intersect([
        FindingTypesSchema,
        v.pipe(v.any(), v.description('The types of sample findings to generate.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'CreateSampleFindingsRequest' }),
)

export type CreateSampleFindingsRequest = v.InferOutput<typeof CreateSampleFindingsRequestSchema>

export const CreateThreatIntelSetRequestSchema = v.pipe(
  v.object({
    Name: v.intersect([
      NameSchema,
      v.pipe(
        v.any(),
        v.description(
          'A user-friendly ThreatIntelSet name displayed in all findings that are generated by activity that involves IP addresses included in this ThreatIntelSet.',
        ),
      ),
    ]),
    Format: v.intersect([
      ThreatIntelSetFormatSchema,
      v.pipe(v.any(), v.description('The format of the file that contains the ThreatIntelSet.')),
    ]),
    Location: v.intersect([
      LocationSchema,
      v.pipe(v.any(), v.description('The URI of the file that contains the ThreatIntelSet. ')),
    ]),
    Activate: v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          'A Boolean value that indicates whether GuardDuty is to start using the uploaded ThreatIntelSet.',
        ),
      ),
    ]),
    ClientToken: v.optional(
      v.intersect([
        ClientTokenSchema,
        v.pipe(v.any(), v.description('The idempotency token for the create request.')),
      ]),
    ),
    Tags: v.optional(
      v.intersect([
        TagMapSchema,
        v.pipe(v.any(), v.description('The tags to be added to a new threat list resource.')),
      ]),
    ),
  }),
  v.metadata({ ref: 'CreateThreatIntelSetRequest' }),
)

export type CreateThreatIntelSetRequest = v.InferOutput<typeof CreateThreatIntelSetRequestSchema>

export const DeclineInvitationsRequestSchema = v.pipe(
  v.object({
    AccountIds: v.intersect([
      AccountIdsSchema,
      v.pipe(
        v.any(),
        v.description(
          'A list of account IDs of the Amazon Web Services accounts that sent invitations to the current member account that you want to decline invitations from.',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'DeclineInvitationsRequest' }),
)

export type DeclineInvitationsRequest = v.InferOutput<typeof DeclineInvitationsRequestSchema>

export const DeleteDetectorRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteDetectorRequest' }),
)

export type DeleteDetectorRequest = v.InferOutput<typeof DeleteDetectorRequestSchema>

export const DeleteFilterRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteFilterRequest' }),
)

export type DeleteFilterRequest = v.InferOutput<typeof DeleteFilterRequestSchema>

export const DeleteIPSetRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteIPSetRequest' }),
)

export type DeleteIPSetRequest = v.InferOutput<typeof DeleteIPSetRequestSchema>

export const DeleteInvitationsRequestSchema = v.pipe(
  v.object({
    AccountIds: v.intersect([
      AccountIdsSchema,
      v.pipe(
        v.any(),
        v.description(
          'A list of account IDs of the Amazon Web Services accounts that sent invitations to the current member account that you want to delete invitations from.',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'DeleteInvitationsRequest' }),
)

export type DeleteInvitationsRequest = v.InferOutput<typeof DeleteInvitationsRequestSchema>

export const DeleteMembersRequestSchema = v.pipe(
  v.object({
    AccountIds: v.intersect([
      AccountIdsSchema,
      v.pipe(
        v.any(),
        v.description(
          'A list of account IDs of the GuardDuty member accounts that you want to delete.',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'DeleteMembersRequest' }),
)

export type DeleteMembersRequest = v.InferOutput<typeof DeleteMembersRequestSchema>

export const DeletePublishingDestinationRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeletePublishingDestinationRequest' }),
)

export type DeletePublishingDestinationRequest = v.InferOutput<
  typeof DeletePublishingDestinationRequestSchema
>

export const DeleteThreatIntelSetRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteThreatIntelSetRequest' }),
)

export type DeleteThreatIntelSetRequest = v.InferOutput<typeof DeleteThreatIntelSetRequestSchema>

export const IntegerValueWithMaxSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(50)),
  v.metadata({ ref: 'IntegerValueWithMax' }),
)

export type IntegerValueWithMax = v.InferOutput<typeof IntegerValueWithMaxSchema>

export const FilterCriteriaSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        FilterCriterion: v.intersect([
          FilterCriterionListSchema,
          v.pipe(
            v.any(),
            v.description(
              'Represents a condition that when matched will be added to the response of the operation.',
            ),
          ),
        ]),
      }),
    ),
    v.description('Represents the criteria to be used in the filter for describing scan entries.'),
  ),
  v.metadata({ ref: 'FilterCriteria' }),
)

export type FilterCriteria = v.InferOutput<typeof FilterCriteriaSchema>

export const SortCriteriaSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        AttributeName: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'Represents the finding attribute, such as <code>accountId</code>, that sorts the findings.',
            ),
          ),
        ]),
        OrderBy: v.intersect([
          OrderBySchema,
          v.pipe(
            v.any(),
            v.description('The order by which the sorted findings are to be displayed.'),
          ),
        ]),
      }),
    ),
    v.description('Contains information about the criteria used for sorting findings.'),
  ),
  v.metadata({ ref: 'SortCriteria' }),
)

export type SortCriteria = v.InferOutput<typeof SortCriteriaSchema>

export const DescribeMalwareScansRequestSchema = v.pipe(
  v.partial(
    v.object({
      NextToken: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'You can use this parameter when paginating results. Set the value of this parameter to null on your first call to the list action. For subsequent calls to the action, fill nextToken in the request with the value of NextToken from the previous response to continue listing data.',
          ),
        ),
      ]),
      MaxResults: v.intersect([
        IntegerValueWithMaxSchema,
        v.pipe(
          v.any(),
          v.description(
            'You can use this parameter to indicate the maximum number of items that you want in the response. The default value is 50. The maximum value is 50.',
          ),
        ),
      ]),
      FilterCriteria: v.intersect([
        FilterCriteriaSchema,
        v.pipe(
          v.any(),
          v.description(
            'Represents the criteria to be used in the filter for describing scan entries.',
          ),
        ),
      ]),
      SortCriteria: v.intersect([
        SortCriteriaSchema,
        v.pipe(
          v.any(),
          v.description(
            'Represents the criteria used for sorting scan entries. The <a href="https://docs.aws.amazon.com/guardduty/latest/APIReference/API_SortCriteria.html#guardduty-Type-SortCriteria-attributeName"> <code>attributeName</code> </a> is required and it must be <code>scanStartTime</code>.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribeMalwareScansRequest' }),
)

export type DescribeMalwareScansRequest = v.InferOutput<typeof DescribeMalwareScansRequestSchema>

export const MaxResultsSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(50)),
  v.metadata({ ref: 'MaxResults' }),
)

export type MaxResults = v.InferOutput<typeof MaxResultsSchema>

export const DescribeOrganizationConfigurationRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DescribeOrganizationConfigurationRequest' }),
)

export type DescribeOrganizationConfigurationRequest = v.InferOutput<
  typeof DescribeOrganizationConfigurationRequestSchema
>

export const DescribePublishingDestinationRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DescribePublishingDestinationRequest' }),
)

export type DescribePublishingDestinationRequest = v.InferOutput<
  typeof DescribePublishingDestinationRequestSchema
>

export const DisableOrganizationAdminAccountRequestSchema = v.pipe(
  v.object({
    AdminAccountId: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Web Services Account ID for the organizations account to be disabled as a GuardDuty delegated administrator.',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'DisableOrganizationAdminAccountRequest' }),
)

export type DisableOrganizationAdminAccountRequest = v.InferOutput<
  typeof DisableOrganizationAdminAccountRequestSchema
>

export const DisassociateFromAdministratorAccountRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DisassociateFromAdministratorAccountRequest' }),
)

export type DisassociateFromAdministratorAccountRequest = v.InferOutput<
  typeof DisassociateFromAdministratorAccountRequestSchema
>

export const DisassociateFromMasterAccountRequestSchema = v.pipe(
  v.pipe(
    v.partial(v.object({})),
    v.description(
      'This input is deprecated, use DisassociateFromAdministratorAccountRequest instead',
    ),
    v.metadata({ deprecated: true }),
  ),
  v.metadata({ ref: 'DisassociateFromMasterAccountRequest' }),
)

export type DisassociateFromMasterAccountRequest = v.InferOutput<
  typeof DisassociateFromMasterAccountRequestSchema
>

export const DisassociateMembersRequestSchema = v.pipe(
  v.object({
    AccountIds: v.intersect([
      AccountIdsSchema,
      v.pipe(
        v.any(),
        v.description(
          'A list of account IDs of the GuardDuty member accounts that you want to disassociate from the administrator account.',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'DisassociateMembersRequest' }),
)

export type DisassociateMembersRequest = v.InferOutput<typeof DisassociateMembersRequestSchema>

export const EnableOrganizationAdminAccountRequestSchema = v.pipe(
  v.object({
    AdminAccountId: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Web Services Account ID for the organization account to be enabled as a GuardDuty delegated administrator.',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'EnableOrganizationAdminAccountRequest' }),
)

export type EnableOrganizationAdminAccountRequest = v.InferOutput<
  typeof EnableOrganizationAdminAccountRequestSchema
>

export const FeedbackSchema = v.pipe(
  v.picklist(['USEFUL', 'NOT_USEFUL']),
  v.metadata({ ref: 'Feedback' }),
)

export type Feedback = v.InferOutput<typeof FeedbackSchema>

export const FindingStatisticTypesSchema = v.pipe(
  v.pipe(v.array(FindingStatisticTypeSchema), v.minLength(0), v.maxLength(10)),
  v.metadata({ ref: 'FindingStatisticTypes' }),
)

export type FindingStatisticTypes = v.InferOutput<typeof FindingStatisticTypesSchema>

export const GetAdministratorAccountRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'GetAdministratorAccountRequest' }),
)

export type GetAdministratorAccountRequest = v.InferOutput<
  typeof GetAdministratorAccountRequestSchema
>

export const GetCoverageStatisticsRequestSchema = v.pipe(
  v.object({
    FilterCriteria: v.optional(
      v.intersect([
        CoverageFilterCriteriaSchema,
        v.pipe(
          v.any(),
          v.description('Represents the criteria used to filter the coverage statistics'),
        ),
      ]),
    ),
    StatisticsType: v.intersect([
      CoverageStatisticsTypeListSchema,
      v.pipe(
        v.any(),
        v.description('Represents the statistics type used to aggregate the coverage details.'),
      ),
    ]),
  }),
  v.metadata({ ref: 'GetCoverageStatisticsRequest' }),
)

export type GetCoverageStatisticsRequest = v.InferOutput<typeof GetCoverageStatisticsRequestSchema>

export const GetDetectorRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'GetDetectorRequest' }),
)

export type GetDetectorRequest = v.InferOutput<typeof GetDetectorRequestSchema>

export const GetFilterRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'GetFilterRequest' }),
)

export type GetFilterRequest = v.InferOutput<typeof GetFilterRequestSchema>

export const GetFindingsRequestSchema = v.pipe(
  v.object({
    FindingIds: v.intersect([
      FindingIdsSchema,
      v.pipe(v.any(), v.description('The IDs of the findings that you want to retrieve.')),
    ]),
    SortCriteria: v.optional(
      v.intersect([
        SortCriteriaSchema,
        v.pipe(v.any(), v.description('Represents the criteria used for sorting findings.')),
      ]),
    ),
  }),
  v.metadata({ ref: 'GetFindingsRequest' }),
)

export type GetFindingsRequest = v.InferOutput<typeof GetFindingsRequestSchema>

export const GetFindingsStatisticsRequestSchema = v.pipe(
  v.object({
    FindingStatisticTypes: v.intersect([
      FindingStatisticTypesSchema,
      v.pipe(v.any(), v.description('The types of finding statistics to retrieve.')),
    ]),
    FindingCriteria: v.optional(
      v.intersect([
        FindingCriteriaSchema,
        v.pipe(
          v.any(),
          v.description('Represents the criteria that is used for querying findings.'),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'GetFindingsStatisticsRequest' }),
)

export type GetFindingsStatisticsRequest = v.InferOutput<typeof GetFindingsStatisticsRequestSchema>

export const GetIPSetRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'GetIPSetRequest' }),
)

export type GetIPSetRequest = v.InferOutput<typeof GetIPSetRequestSchema>

export const GetInvitationsCountRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'GetInvitationsCountRequest' }),
)

export type GetInvitationsCountRequest = v.InferOutput<typeof GetInvitationsCountRequestSchema>

export const GetMalwareScanSettingsRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'GetMalwareScanSettingsRequest' }),
)

export type GetMalwareScanSettingsRequest = v.InferOutput<
  typeof GetMalwareScanSettingsRequestSchema
>

export const GetMasterAccountRequestSchema = v.pipe(
  v.pipe(
    v.partial(v.object({})),
    v.description('This input is deprecated, use GetAdministratorAccountRequest instead'),
    v.metadata({ deprecated: true }),
  ),
  v.metadata({ ref: 'GetMasterAccountRequest' }),
)

export type GetMasterAccountRequest = v.InferOutput<typeof GetMasterAccountRequestSchema>

export const GetMemberDetectorsRequestSchema = v.pipe(
  v.object({
    AccountIds: v.intersect([
      AccountIdsSchema,
      v.pipe(v.any(), v.description('The account ID of the member account.')),
    ]),
  }),
  v.metadata({ ref: 'GetMemberDetectorsRequest' }),
)

export type GetMemberDetectorsRequest = v.InferOutput<typeof GetMemberDetectorsRequestSchema>

export const GetMembersRequestSchema = v.pipe(
  v.object({
    AccountIds: v.intersect([
      AccountIdsSchema,
      v.pipe(
        v.any(),
        v.description(
          'A list of account IDs of the GuardDuty member accounts that you want to describe.',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'GetMembersRequest' }),
)

export type GetMembersRequest = v.InferOutput<typeof GetMembersRequestSchema>

export const GetRemainingFreeTrialDaysRequestSchema = v.pipe(
  v.partial(
    v.object({
      AccountIds: v.intersect([
        AccountIdsSchema,
        v.pipe(
          v.any(),
          v.description('A list of account identifiers of the GuardDuty member account.'),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetRemainingFreeTrialDaysRequest' }),
)

export type GetRemainingFreeTrialDaysRequest = v.InferOutput<
  typeof GetRemainingFreeTrialDaysRequestSchema
>

export const GetThreatIntelSetRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'GetThreatIntelSetRequest' }),
)

export type GetThreatIntelSetRequest = v.InferOutput<typeof GetThreatIntelSetRequestSchema>

export const UsageStatisticTypeSchema = v.pipe(
  v.picklist([
    'SUM_BY_ACCOUNT',
    'SUM_BY_DATA_SOURCE',
    'SUM_BY_RESOURCE',
    'TOP_RESOURCES',
    'SUM_BY_FEATURES',
  ]),
  v.metadata({ ref: 'UsageStatisticType' }),
)

export type UsageStatisticType = v.InferOutput<typeof UsageStatisticTypeSchema>

export const UsageCriteriaSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        AccountIds: v.intersect([
          AccountIdsSchema,
          v.pipe(v.any(), v.description('The account IDs to aggregate usage statistics from.')),
        ]),
        DataSources: v.intersect([
          DataSourceListSchema,
          v.pipe(
            v.any(),
            v.description(
              'The data sources to aggregate usage statistics from.This parameter is deprecated, use Features instead',
            ),
            v.metadata({ deprecated: true }),
          ),
        ]),
        Resources: v.intersect([
          ResourceListSchema,
          v.pipe(
            v.any(),
            v.description(
              'The resources to aggregate usage statistics from. Only accepts exact resource names.',
            ),
          ),
        ]),
        Features: v.intersect([
          UsageFeatureListSchema,
          v.pipe(v.any(), v.description('The features to aggregate usage statistics from.')),
        ]),
      }),
    ),
    v.description('Contains information about the criteria used to query usage statistics.'),
  ),
  v.metadata({ ref: 'UsageCriteria' }),
)

export type UsageCriteria = v.InferOutput<typeof UsageCriteriaSchema>

export const GetUsageStatisticsRequestSchema = v.pipe(
  v.object({
    UsageStatisticType: v.intersect([
      UsageStatisticTypeSchema,
      v.pipe(v.any(), v.description('The type of usage statistics to retrieve.')),
    ]),
    UsageCriteria: v.intersect([
      UsageCriteriaSchema,
      v.pipe(v.any(), v.description('Represents the criteria used for querying usage.')),
    ]),
    Unit: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The currency unit you would like to view your usage statistics in. Current valid values are USD.',
          ),
        ),
      ]),
    ),
    MaxResults: v.optional(
      v.intersect([
        MaxResultsSchema,
        v.pipe(v.any(), v.description('The maximum number of results to return in the response.')),
      ]),
    ),
    NextToken: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'A token to use for paginating results that are returned in the response. Set the value of this parameter to null for the first request to a list action. For subsequent calls, use the NextToken value returned from the previous request to continue listing results after the first page.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'GetUsageStatisticsRequest' }),
)

export type GetUsageStatisticsRequest = v.InferOutput<typeof GetUsageStatisticsRequestSchema>

export const GuardDutyArnSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^arn:[A-Za-z_.-]{1,20}:guardduty:[A-Za-z0-9_\/.-]{0,63}:\d+:detector\/[A-Za-z0-9_\/.-]{32,264}$/,
    ),
  ),
  v.metadata({ ref: 'GuardDutyArn' }),
)

export type GuardDutyArn = v.InferOutput<typeof GuardDutyArnSchema>

export const InviteMembersRequestSchema = v.pipe(
  v.object({
    AccountIds: v.intersect([
      AccountIdsSchema,
      v.pipe(
        v.any(),
        v.description(
          'A list of account IDs of the accounts that you want to invite to GuardDuty as members.',
        ),
      ),
    ]),
    DisableEmailNotification: v.optional(
      v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'A Boolean value that specifies whether you want to disable email notification to the accounts that you are inviting to GuardDuty as members.',
          ),
        ),
      ]),
    ),
    Message: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "The invitation message that you want to send to the accounts that you're inviting to GuardDuty as members.",
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'InviteMembersRequest' }),
)

export type InviteMembersRequest = v.InferOutput<typeof InviteMembersRequestSchema>

export const ListCoverageRequestSchema = v.pipe(
  v.partial(
    v.object({
      NextToken: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'A token to use for paginating results that are returned in the response. Set the value of this parameter to null for the first request to a list action. For subsequent calls, use the NextToken value returned from the previous request to continue listing results after the first page.',
          ),
        ),
      ]),
      MaxResults: v.intersect([
        MaxResultsSchema,
        v.pipe(v.any(), v.description('The maximum number of results to return in the response.')),
      ]),
      FilterCriteria: v.intersect([
        CoverageFilterCriteriaSchema,
        v.pipe(
          v.any(),
          v.description('Represents the criteria used to filter the coverage details.'),
        ),
      ]),
      SortCriteria: v.intersect([
        CoverageSortCriteriaSchema,
        v.pipe(
          v.any(),
          v.description('Represents the criteria used to sort the coverage details.'),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListCoverageRequest' }),
)

export type ListCoverageRequest = v.InferOutput<typeof ListCoverageRequestSchema>

export const ListDetectorsRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ListDetectorsRequest' }),
)

export type ListDetectorsRequest = v.InferOutput<typeof ListDetectorsRequestSchema>

export const ListFiltersRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ListFiltersRequest' }),
)

export type ListFiltersRequest = v.InferOutput<typeof ListFiltersRequestSchema>

export const ListFindingsRequestSchema = v.pipe(
  v.partial(
    v.object({
      FindingCriteria: v.intersect([
        FindingCriteriaSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>Represents the criteria used for querying findings. Valid values include:</p> <ul> <li> <p>JSON field name</p> </li> <li> <p>accountId</p> </li> <li> <p>region</p> </li> <li> <p>confidence</p> </li> <li> <p>id</p> </li> <li> <p>resource.accessKeyDetails.accessKeyId</p> </li> <li> <p>resource.accessKeyDetails.principalId</p> </li> <li> <p>resource.accessKeyDetails.userName</p> </li> <li> <p>resource.accessKeyDetails.userType</p> </li> <li> <p>resource.instanceDetails.iamInstanceProfile.id</p> </li> <li> <p>resource.instanceDetails.imageId</p> </li> <li> <p>resource.instanceDetails.instanceId</p> </li> <li> <p>resource.instanceDetails.networkInterfaces.ipv6Addresses</p> </li> <li> <p>resource.instanceDetails.networkInterfaces.privateIpAddresses.privateIpAddress</p> </li> <li> <p>resource.instanceDetails.networkInterfaces.publicDnsName</p> </li> <li> <p>resource.instanceDetails.networkInterfaces.publicIp</p> </li> <li> <p>resource.instanceDetails.networkInterfaces.securityGroups.groupId</p> </li> <li> <p>resource.instanceDetails.networkInterfaces.securityGroups.groupName</p> </li> <li> <p>resource.instanceDetails.networkInterfaces.subnetId</p> </li> <li> <p>resource.instanceDetails.networkInterfaces.vpcId</p> </li> <li> <p>resource.instanceDetails.tags.key</p> </li> <li> <p>resource.instanceDetails.tags.value</p> </li> <li> <p>resource.resourceType</p> </li> <li> <p>service.action.actionType</p> </li> <li> <p>service.action.awsApiCallAction.api</p> </li> <li> <p>service.action.awsApiCallAction.callerType</p> </li> <li> <p>service.action.awsApiCallAction.remoteIpDetails.city.cityName</p> </li> <li> <p>service.action.awsApiCallAction.remoteIpDetails.country.countryName</p> </li> <li> <p>service.action.awsApiCallAction.remoteIpDetails.ipAddressV4</p> </li> <li> <p>service.action.awsApiCallAction.remoteIpDetails.organization.asn</p> </li> <li> <p>service.action.awsApiCallAction.remoteIpDetails.organization.asnOrg</p> </li> <li> <p>service.action.awsApiCallAction.serviceName</p> </li> <li> <p>service.action.dnsRequestAction.domain</p> </li> <li> <p>service.action.networkConnectionAction.blocked</p> </li> <li> <p>service.action.networkConnectionAction.connectionDirection</p> </li> <li> <p>service.action.networkConnectionAction.localPortDetails.port</p> </li> <li> <p>service.action.networkConnectionAction.protocol</p> </li> <li> <p>service.action.networkConnectionAction.remoteIpDetails.country.countryName</p> </li> <li> <p>service.action.networkConnectionAction.remoteIpDetails.ipAddressV4</p> </li> <li> <p>service.action.networkConnectionAction.remoteIpDetails.organization.asn</p> </li> <li> <p>service.action.networkConnectionAction.remoteIpDetails.organization.asnOrg</p> </li> <li> <p>service.action.networkConnectionAction.remotePortDetails.port</p> </li> <li> <p>service.additionalInfo.threatListName</p> </li> <li> <p>service.archived</p> <p>When this attribute is set to 'true', only archived findings are listed. When it's set to 'false', only unarchived findings are listed. When this attribute is not set, all existing findings are listed.</p> </li> <li> <p>service.resourceRole</p> </li> <li> <p>severity</p> </li> <li> <p>type</p> </li> <li> <p>updatedAt</p> <p>Type: Timestamp in Unix Epoch millisecond format: 1486685375000</p> </li> </ul>",
          ),
        ),
      ]),
      SortCriteria: v.intersect([
        SortCriteriaSchema,
        v.pipe(v.any(), v.description('Represents the criteria used for sorting findings.')),
      ]),
      MaxResults: v.intersect([
        MaxResultsSchema,
        v.pipe(
          v.any(),
          v.description(
            'You can use this parameter to indicate the maximum number of items you want in the response. The default value is 50. The maximum value is 50.',
          ),
        ),
      ]),
      NextToken: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'You can use this parameter when paginating results. Set the value of this parameter to null on your first call to the list action. For subsequent calls to the action, fill nextToken in the request with the value of NextToken from the previous response to continue listing data.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListFindingsRequest' }),
)

export type ListFindingsRequest = v.InferOutput<typeof ListFindingsRequestSchema>

export const ListIPSetsRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ListIPSetsRequest' }),
)

export type ListIPSetsRequest = v.InferOutput<typeof ListIPSetsRequestSchema>

export const ListInvitationsRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ListInvitationsRequest' }),
)

export type ListInvitationsRequest = v.InferOutput<typeof ListInvitationsRequestSchema>

export const ListMembersRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ListMembersRequest' }),
)

export type ListMembersRequest = v.InferOutput<typeof ListMembersRequestSchema>

export const ListOrganizationAdminAccountsRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ListOrganizationAdminAccountsRequest' }),
)

export type ListOrganizationAdminAccountsRequest = v.InferOutput<
  typeof ListOrganizationAdminAccountsRequestSchema
>

export const ListPublishingDestinationsRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ListPublishingDestinationsRequest' }),
)

export type ListPublishingDestinationsRequest = v.InferOutput<
  typeof ListPublishingDestinationsRequestSchema
>

export const ListTagsForResourceRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ListTagsForResourceRequest' }),
)

export type ListTagsForResourceRequest = v.InferOutput<typeof ListTagsForResourceRequestSchema>

export const ListThreatIntelSetsRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ListThreatIntelSetsRequest' }),
)

export type ListThreatIntelSetsRequest = v.InferOutput<typeof ListThreatIntelSetsRequestSchema>

export const MemberFeaturesConfigurationsSchema = v.pipe(
  v.array(MemberFeaturesConfigurationSchema),
  v.metadata({ ref: 'MemberFeaturesConfigurations' }),
)

export type MemberFeaturesConfigurations = v.InferOutput<typeof MemberFeaturesConfigurationsSchema>

export const OrganizationDataSourceConfigurationsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        S3Logs: v.intersect([
          OrganizationS3LogsConfigurationSchema,
          v.pipe(
            v.any(),
            v.description(
              'Describes whether S3 data event logs are enabled for new members of the organization.',
            ),
          ),
        ]),
        Kubernetes: v.intersect([
          OrganizationKubernetesConfigurationSchema,
          v.pipe(
            v.any(),
            v.description(
              'Describes the configuration of Kubernetes data sources for new members of the organization.',
            ),
          ),
        ]),
        MalwareProtection: v.intersect([
          OrganizationMalwareProtectionConfigurationSchema,
          v.pipe(
            v.any(),
            v.description(
              'Describes the configuration of Malware Protection for new members of the organization.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'An object that contains information on which data sources will be configured to be automatically enabled for new members within the organization.',
    ),
  ),
  v.metadata({ ref: 'OrganizationDataSourceConfigurations' }),
)

export type OrganizationDataSourceConfigurations = v.InferOutput<
  typeof OrganizationDataSourceConfigurationsSchema
>

export const OrganizationFeaturesConfigurationsSchema = v.pipe(
  v.array(OrganizationFeatureConfigurationSchema),
  v.metadata({ ref: 'OrganizationFeaturesConfigurations' }),
)

export type OrganizationFeaturesConfigurations = v.InferOutput<
  typeof OrganizationFeaturesConfigurationsSchema
>

export const ScanCriterionKeySchema = v.pipe(
  v.pipe(
    v.literal('EC2_INSTANCE_TAG'),
    v.description(
      'An enum value representing possible resource properties to match with given scan condition.',
    ),
  ),
  v.metadata({ ref: 'ScanCriterionKey' }),
)

export type ScanCriterionKey = v.InferOutput<typeof ScanCriterionKeySchema>

export const StartMonitoringMembersRequestSchema = v.pipe(
  v.object({
    AccountIds: v.intersect([
      AccountIdsSchema,
      v.pipe(
        v.any(),
        v.description(
          'A list of account IDs of the GuardDuty member accounts to start monitoring.',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'StartMonitoringMembersRequest' }),
)

export type StartMonitoringMembersRequest = v.InferOutput<
  typeof StartMonitoringMembersRequestSchema
>

export const StopMonitoringMembersRequestSchema = v.pipe(
  v.object({
    AccountIds: v.intersect([
      AccountIdsSchema,
      v.pipe(
        v.any(),
        v.description('A list of account IDs for the member accounts to stop monitoring.'),
      ),
    ]),
  }),
  v.metadata({ ref: 'StopMonitoringMembersRequest' }),
)

export type StopMonitoringMembersRequest = v.InferOutput<typeof StopMonitoringMembersRequestSchema>

export const TagKeyListSchema = v.pipe(
  v.pipe(v.array(TagKeySchema), v.minLength(1), v.maxLength(200)),
  v.metadata({ ref: 'TagKeyList' }),
)

export type TagKeyList = v.InferOutput<typeof TagKeyListSchema>

export const TagResourceRequestSchema = v.pipe(
  v.object({
    Tags: v.intersect([
      TagMapSchema,
      v.pipe(v.any(), v.description('The tags to be added to a resource.')),
    ]),
  }),
  v.metadata({ ref: 'TagResourceRequest' }),
)

export type TagResourceRequest = v.InferOutput<typeof TagResourceRequestSchema>

export const UnarchiveFindingsRequestSchema = v.pipe(
  v.object({
    FindingIds: v.intersect([
      FindingIdsSchema,
      v.pipe(v.any(), v.description('The IDs of the findings to unarchive.')),
    ]),
  }),
  v.metadata({ ref: 'UnarchiveFindingsRequest' }),
)

export type UnarchiveFindingsRequest = v.InferOutput<typeof UnarchiveFindingsRequestSchema>

export const UntagResourceRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'UntagResourceRequest' }),
)

export type UntagResourceRequest = v.InferOutput<typeof UntagResourceRequestSchema>

export const UpdateDetectorRequestSchema = v.pipe(
  v.partial(
    v.object({
      Enable: v.intersect([
        BooleanSchema,
        v.pipe(v.any(), v.description('Specifies whether the detector is enabled or not enabled.')),
      ]),
      FindingPublishingFrequency: v.intersect([
        FindingPublishingFrequencySchema,
        v.pipe(
          v.any(),
          v.description(
            'An enum value that specifies how frequently findings are exported, such as to CloudWatch Events.',
          ),
        ),
      ]),
      DataSources: v.intersect([
        DataSourceConfigurationsSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Describes which data sources will be updated.</p> <p>There might be regional differences because some data sources might not be available in all the Amazon Web Services Regions where GuardDuty is presently supported. For more information, see <a href="https://docs.aws.amazon.com/guardduty/latest/ug/guardduty_regions.html">Regions and endpoints</a>.</p>This parameter is deprecated, use Features instead',
          ),
          v.metadata({ deprecated: true }),
        ),
      ]),
      Features: v.intersect([
        DetectorFeatureConfigurationsSchema,
        v.pipe(
          v.any(),
          v.description('Provides the features that will be updated for the detector.'),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'UpdateDetectorRequest' }),
)

export type UpdateDetectorRequest = v.InferOutput<typeof UpdateDetectorRequestSchema>

export const UpdateFilterRequestSchema = v.pipe(
  v.partial(
    v.object({
      Description: v.intersect([
        FilterDescriptionSchema,
        v.pipe(
          v.any(),
          v.description(
            'The description of the filter. Valid characters include alphanumeric characters, and special characters such as hyphen, period, colon, underscore, parentheses (<code>{ }</code>, <code>[ ]</code>, and <code>( )</code>), forward slash, horizontal tab, vertical tab, newline, form feed, return, and whitespace.',
          ),
        ),
      ]),
      Action: v.intersect([
        FilterActionSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies the action that is to be applied to the findings that match the filter.',
          ),
        ),
      ]),
      Rank: v.intersect([
        FilterRankSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies the position of the filter in the list of current filters. Also specifies the order in which this filter is applied to the findings.',
          ),
        ),
      ]),
      FindingCriteria: v.intersect([
        FindingCriteriaSchema,
        v.pipe(
          v.any(),
          v.description('Represents the criteria to be used in the filter for querying findings.'),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'UpdateFilterRequest' }),
)

export type UpdateFilterRequest = v.InferOutput<typeof UpdateFilterRequestSchema>

export const UpdateFindingsFeedbackRequestSchema = v.pipe(
  v.object({
    FindingIds: v.intersect([
      FindingIdsSchema,
      v.pipe(
        v.any(),
        v.description('The IDs of the findings that you want to mark as useful or not useful.'),
      ),
    ]),
    Feedback: v.intersect([
      FeedbackSchema,
      v.pipe(v.any(), v.description('The feedback for the finding.')),
    ]),
    Comments: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('Additional feedback about the GuardDuty findings.')),
      ]),
    ),
  }),
  v.metadata({ ref: 'UpdateFindingsFeedbackRequest' }),
)

export type UpdateFindingsFeedbackRequest = v.InferOutput<
  typeof UpdateFindingsFeedbackRequestSchema
>

export const UpdateIPSetRequestSchema = v.pipe(
  v.partial(
    v.object({
      Name: v.intersect([
        NameSchema,
        v.pipe(
          v.any(),
          v.description('The unique ID that specifies the IPSet that you want to update.'),
        ),
      ]),
      Location: v.intersect([
        LocationSchema,
        v.pipe(v.any(), v.description('The updated URI of the file that contains the IPSet. ')),
      ]),
      Activate: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'The updated Boolean value that specifies whether the IPSet is active or not.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'UpdateIPSetRequest' }),
)

export type UpdateIPSetRequest = v.InferOutput<typeof UpdateIPSetRequestSchema>

export const UpdateMalwareScanSettingsRequestSchema = v.pipe(
  v.partial(
    v.object({
      ScanResourceCriteria: v.intersect([
        ScanResourceCriteriaSchema,
        v.pipe(
          v.any(),
          v.description(
            'Represents the criteria to be used in the filter for selecting resources to scan.',
          ),
        ),
      ]),
      EbsSnapshotPreservation: v.intersect([
        EbsSnapshotPreservationSchema,
        v.pipe(
          v.any(),
          v.description('An enum value representing possible snapshot preservation settings.'),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'UpdateMalwareScanSettingsRequest' }),
)

export type UpdateMalwareScanSettingsRequest = v.InferOutput<
  typeof UpdateMalwareScanSettingsRequestSchema
>

export const UpdateMemberDetectorsRequestSchema = v.pipe(
  v.object({
    AccountIds: v.intersect([
      AccountIdsSchema,
      v.pipe(v.any(), v.description('A list of member account IDs to be updated.')),
    ]),
    DataSources: v.optional(
      v.intersect([
        DataSourceConfigurationsSchema,
        v.pipe(
          v.any(),
          v.description(
            'Describes which data sources will be updated.This parameter is deprecated, use Features instead',
          ),
          v.metadata({ deprecated: true }),
        ),
      ]),
    ),
    Features: v.optional(
      v.intersect([
        MemberFeaturesConfigurationsSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of features that will be updated for the specified member accounts.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'UpdateMemberDetectorsRequest' }),
)

export type UpdateMemberDetectorsRequest = v.InferOutput<typeof UpdateMemberDetectorsRequestSchema>

export const UpdateOrganizationConfigurationRequestSchema = v.pipe(
  v.partial(
    v.object({
      AutoEnable: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Indicates whether to automatically enable member accounts in the organization.</p> <p>Even though this is still supported, we recommend using <code>AutoEnableOrganizationMembers</code> to achieve the similar results.</p>This field is deprecated, use AutoEnableOrganizationMembers instead',
          ),
          v.metadata({ deprecated: true }),
        ),
      ]),
      DataSources: v.intersect([
        OrganizationDataSourceConfigurationsSchema,
        v.pipe(
          v.any(),
          v.description(
            'Describes which data sources will be updated.This parameter is deprecated, use Features instead',
          ),
          v.metadata({ deprecated: true }),
        ),
      ]),
      Features: v.intersect([
        OrganizationFeaturesConfigurationsSchema,
        v.pipe(
          v.any(),
          v.description('A list of features that will be configured for the organization.'),
        ),
      ]),
      AutoEnableOrganizationMembers: v.intersect([
        AutoEnableMembersSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Indicates the auto-enablement configuration of GuardDuty for the member accounts in the organization. </p> <ul> <li> <p> <code>NEW</code>: Indicates that when a new account joins the organization, they will have GuardDuty enabled automatically. </p> </li> <li> <p> <code>ALL</code>: Indicates that all accounts in the Amazon Web Services Organization have GuardDuty enabled automatically. This includes <code>NEW</code> accounts that join the organization and accounts that may have been suspended or removed from the organization in GuardDuty.</p> </li> <li> <p> <code>NONE</code>: Indicates that GuardDuty will not be automatically enabled for any accounts in the organization. GuardDuty must be managed for each account individually by the administrator.</p> </li> </ul>',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'UpdateOrganizationConfigurationRequest' }),
)

export type UpdateOrganizationConfigurationRequest = v.InferOutput<
  typeof UpdateOrganizationConfigurationRequestSchema
>

export const UpdatePublishingDestinationRequestSchema = v.pipe(
  v.partial(
    v.object({
      DestinationProperties: v.intersect([
        DestinationPropertiesSchema,
        v.pipe(
          v.any(),
          v.description(
            'A <code>DestinationProperties</code> object that includes the <code>DestinationArn</code> and <code>KmsKeyArn</code> of the publishing destination.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'UpdatePublishingDestinationRequest' }),
)

export type UpdatePublishingDestinationRequest = v.InferOutput<
  typeof UpdatePublishingDestinationRequestSchema
>

export const UpdateThreatIntelSetRequestSchema = v.pipe(
  v.partial(
    v.object({
      Name: v.intersect([
        NameSchema,
        v.pipe(
          v.any(),
          v.description('The unique ID that specifies the ThreatIntelSet that you want to update.'),
        ),
      ]),
      Location: v.intersect([
        LocationSchema,
        v.pipe(
          v.any(),
          v.description('The updated URI of the file that contains the ThreateIntelSet.'),
        ),
      ]),
      Activate: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'The updated Boolean value that specifies whether the ThreateIntelSet is active or not.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'UpdateThreatIntelSetRequest' }),
)

export type UpdateThreatIntelSetRequest = v.InferOutput<typeof UpdateThreatIntelSetRequestSchema>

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
