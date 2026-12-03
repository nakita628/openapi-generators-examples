import { t } from 'elysia'

export const AcceptAdministratorInvitationResponseSchema = t.Object({})

export const InternalExceptionSchema = t.Unknown()

export const InvalidInputExceptionSchema = t.Unknown()

export const LimitExceededExceptionSchema = t.Unknown()

export const ResourceNotFoundExceptionSchema = t.Unknown()

export const InvalidAccessExceptionSchema = t.Unknown()

export const AcceptInvitationResponseSchema = t.Object({})

export const NonEmptyStringSchema = t.String({ pattern: '.*\\S.*' })

export const StandardsInputParameterMapSchema = t.Record(t.String(), NonEmptyStringSchema)

export const StandardsStatusSchema = t.UnionEnum(
  ['PENDING', 'READY', 'FAILED', 'DELETING', 'INCOMPLETE'],
  { default: undefined },
)

export const StatusReasonCodeSchema = t.UnionEnum(
  ['NO_AVAILABLE_CONFIGURATION_RECORDER', 'INTERNAL_ERROR'],
  { default: undefined },
)

export const StandardsStatusReasonSchema = t.Object(
  { StatusReasonCode: t.Intersect([StatusReasonCodeSchema, t.Unknown()]) },
  { description: 'The reason for the current status of a standard subscription.' },
)

export const StandardsSubscriptionSchema = t.Object(
  {
    StandardsSubscriptionArn: t.Intersect([NonEmptyStringSchema, t.Unknown()]),
    StandardsArn: t.Intersect([NonEmptyStringSchema, t.Unknown()]),
    StandardsInput: t.Intersect([StandardsInputParameterMapSchema, t.Unknown()]),
    StandardsStatus: t.Intersect([StandardsStatusSchema, t.Unknown()]),
    StandardsStatusReason: t.Optional(t.Intersect([StandardsStatusReasonSchema, t.Unknown()])),
  },
  { description: 'A resource that represents your subscription to a supported standard.' },
)

export const StandardsSubscriptionsSchema = t.Array(StandardsSubscriptionSchema)

export const BatchDisableStandardsResponseSchema = t.Object(
  { StandardsSubscriptions: t.Optional(t.Intersect([StandardsSubscriptionsSchema, t.Unknown()])) },
  {
    example: {
      StandardsSubscriptions: [
        {
          StandardsArn: 'arn:aws:securityhub:eu-central-1::standards/pci-dss/v/3.2.1',
          StandardsInput: {},
          StandardsStatus: 'DELETING',
          StandardsSubscriptionArn:
            'arn:aws:securityhub:us-west-1:123456789012:subscription/pci-dss/v/3.2.1',
        },
      ],
    },
  },
)

export const BatchEnableStandardsResponseSchema = t.Object(
  { StandardsSubscriptions: t.Optional(t.Intersect([StandardsSubscriptionsSchema, t.Unknown()])) },
  {
    example: {
      StandardsSubscriptions: [
        {
          StandardsArn: 'arn:aws:securityhub:us-west-1::standards/pci-dss/v/3.2.1',
          StandardsInput: {},
          StandardsStatus: 'PENDING',
          StandardsSubscriptionArn:
            'arn:aws:securityhub:us-west-1:123456789012:subscription/pci-dss/v/3.2.1',
        },
      ],
    },
  },
)

export const StandardsSubscriptionRequestSchema = t.Object(
  {
    StandardsArn: t.Intersect([NonEmptyStringSchema, t.Unknown()]),
    StandardsInput: t.Optional(t.Intersect([StandardsInputParameterMapSchema, t.Unknown()])),
  },
  { description: 'The standard that you want to enable.' },
)

export const SeverityRatingSchema = t.UnionEnum(['LOW', 'MEDIUM', 'HIGH', 'CRITICAL'], {
  default: undefined,
})

export const ControlStatusSchema = t.UnionEnum(['ENABLED', 'DISABLED'], { default: undefined })

export const SecurityControlSchema = t.Object(
  {
    SecurityControlId: t.Intersect([NonEmptyStringSchema, t.Unknown()]),
    SecurityControlArn: t.Intersect([NonEmptyStringSchema, t.Unknown()]),
    Title: t.Intersect([NonEmptyStringSchema, t.Unknown()]),
    Description: t.Intersect([NonEmptyStringSchema, t.Unknown()]),
    RemediationUrl: t.Intersect([NonEmptyStringSchema, t.Unknown()]),
    SeverityRating: t.Intersect([SeverityRatingSchema, t.Unknown()]),
    SecurityControlStatus: t.Intersect([ControlStatusSchema, t.Unknown()]),
  },
  {
    description:
      ' A security control in Security Hub describes a security best practice related to a specific resource. ',
  },
)

export const SecurityControlsSchema = t.Array(SecurityControlSchema)

export const UnprocessedErrorCodeSchema = t.UnionEnum(
  ['INVALID_INPUT', 'ACCESS_DENIED', 'NOT_FOUND', 'LIMIT_EXCEEDED'],
  { default: undefined },
)

export const UnprocessedSecurityControlSchema = t.Object(
  {
    SecurityControlId: t.Intersect([NonEmptyStringSchema, t.Unknown()]),
    ErrorCode: t.Intersect([UnprocessedErrorCodeSchema, t.Unknown()]),
    ErrorReason: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  },
  {
    description:
      " Provides details about a security control for which a response couldn't be returned. ",
  },
)

export const UnprocessedSecurityControlsSchema = t.Array(UnprocessedSecurityControlSchema)

export const BatchGetSecurityControlsResponseSchema = t.Object({
  SecurityControls: t.Intersect([SecurityControlsSchema, t.Unknown()]),
  UnprocessedIds: t.Optional(t.Intersect([UnprocessedSecurityControlsSchema, t.Unknown()])),
})

export const AssociationStatusSchema = t.UnionEnum(['ENABLED', 'DISABLED'], { default: undefined })

export const RelatedRequirementsListSchema = t.Array(NonEmptyStringSchema)

export const TimestampSchema = t.Date()

export const StandardsControlArnListSchema = t.Array(NonEmptyStringSchema)

export const StandardsControlAssociationDetailSchema = t.Object(
  {
    StandardsArn: t.Intersect([NonEmptyStringSchema, t.Unknown()]),
    SecurityControlId: t.Intersect([NonEmptyStringSchema, t.Unknown()]),
    SecurityControlArn: t.Intersect([NonEmptyStringSchema, t.Unknown()]),
    AssociationStatus: t.Intersect([AssociationStatusSchema, t.Unknown()]),
    RelatedRequirements: t.Optional(t.Intersect([RelatedRequirementsListSchema, t.Unknown()])),
    UpdatedAt: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    UpdatedReason: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    StandardsControlTitle: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    StandardsControlDescription: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    StandardsControlArns: t.Optional(t.Intersect([StandardsControlArnListSchema, t.Unknown()])),
  },
  {
    description: " Provides details about a control's enablement status in a specified standard. ",
  },
)

export const StandardsControlAssociationDetailsSchema = t.Array(
  StandardsControlAssociationDetailSchema,
)

export const StandardsControlAssociationIdSchema = t.Object(
  {
    SecurityControlId: t.Intersect([NonEmptyStringSchema, t.Unknown()]),
    StandardsArn: t.Intersect([NonEmptyStringSchema, t.Unknown()]),
  },
  {
    description:
      ' An array with one or more objects that includes a security control (identified with <code>SecurityControlId</code>, <code>SecurityControlArn</code>, or a mix of both parameters) and the Amazon Resource Name (ARN) of a standard. The security control ID or ARN is the same across standards. ',
  },
)

export const UnprocessedStandardsControlAssociationSchema = t.Object(
  {
    StandardsControlAssociationId: t.Intersect([StandardsControlAssociationIdSchema, t.Unknown()]),
    ErrorCode: t.Intersect([UnprocessedErrorCodeSchema, t.Unknown()]),
    ErrorReason: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  },
  {
    description:
      ' Provides details about which control\'s enablement status couldn\'t be retrieved in a specified standard when calling <a href="https://docs.aws.amazon.com/securityhub/1.0/APIReference/API_BatchUpdateStandardsControlAssociations.html">BatchUpdateStandardsControlAssociations</a>. This parameter also provides details about why the request was unprocessed. ',
  },
)

export const UnprocessedStandardsControlAssociationsSchema = t.Array(
  UnprocessedStandardsControlAssociationSchema,
)

export const BatchGetStandardsControlAssociationsResponseSchema = t.Object({
  StandardsControlAssociationDetails: t.Intersect([
    StandardsControlAssociationDetailsSchema,
    t.Unknown(),
  ]),
  UnprocessedAssociations: t.Optional(
    t.Intersect([UnprocessedStandardsControlAssociationsSchema, t.Unknown()]),
  ),
})

export const IntegerSchema = t.Integer({ maximum: 9007199254740991 })

export const ImportFindingsErrorSchema = t.Object(
  {
    Id: t.Intersect([NonEmptyStringSchema, t.Unknown()]),
    ErrorCode: t.Intersect([NonEmptyStringSchema, t.Unknown()]),
    ErrorMessage: t.Intersect([NonEmptyStringSchema, t.Unknown()]),
  },
  {
    description:
      'The list of the findings that cannot be imported. For each finding, the list provides the error.',
  },
)

export const ImportFindingsErrorListSchema = t.Array(ImportFindingsErrorSchema)

export const BatchImportFindingsResponseSchema = t.Object(
  {
    FailedCount: t.Intersect([IntegerSchema, t.Unknown()]),
    SuccessCount: t.Intersect([IntegerSchema, t.Unknown()]),
    FailedFindings: t.Optional(t.Intersect([ImportFindingsErrorListSchema, t.Unknown()])),
  },
  { example: { FailedCount: 123, FailedFindings: [], SuccessCount: 123 } },
)

export const TypeListSchema = t.Array(NonEmptyStringSchema)

export const DoubleSchema = t.Number({ format: 'double' })

export const SeverityLabelSchema = t.UnionEnum(
  ['INFORMATIONAL', 'LOW', 'MEDIUM', 'HIGH', 'CRITICAL'],
  { default: undefined },
)

export const SeveritySchema = t.Object(
  {
    Product: t.Optional(t.Intersect([DoubleSchema, t.Unknown()])),
    Label: t.Optional(t.Intersect([SeverityLabelSchema, t.Unknown()])),
    Normalized: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    Original: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  },
  {
    description:
      "<p>The severity of the finding.</p> <p>The finding provider can provide the initial severity. The finding provider can only update the severity if it hasn't been updated using <code>BatchUpdateFindings</code>.</p> <p>The finding must have either <code>Label</code> or <code>Normalized</code> populated. If only one of these attributes is populated, then Security Hub automatically populates the other one. If neither attribute is populated, then the finding is invalid. <code>Label</code> is the preferred attribute.</p>",
  },
)

export const RecommendationSchema = t.Object(
  {
    Text: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    Url: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  },
  { description: 'A recommendation on how to remediate the issue identified in a finding.' },
)

export const RemediationSchema = t.Object(
  { Recommendation: t.Optional(t.Intersect([RecommendationSchema, t.Unknown()])) },
  { description: 'Details about the remediation steps for a finding.' },
)

export const FieldMapSchema = t.Record(t.String(), NonEmptyStringSchema)

export const MalwareTypeSchema = t.UnionEnum(
  [
    'ADWARE',
    'BLENDED_THREAT',
    'BOTNET_AGENT',
    'COIN_MINER',
    'EXPLOIT_KIT',
    'KEYLOGGER',
    'MACRO',
    'POTENTIALLY_UNWANTED',
    'SPYWARE',
    'RANSOMWARE',
    'REMOTE_ACCESS',
    'ROOTKIT',
    'TROJAN',
    'VIRUS',
    'WORM',
  ],
  { default: undefined },
)

export const MalwareStateSchema = t.UnionEnum(['OBSERVED', 'REMOVAL_FAILED', 'REMOVED'], {
  default: undefined,
})

export const MalwareSchema = t.Object(
  {
    Name: t.Intersect([NonEmptyStringSchema, t.Unknown()]),
    Type: t.Optional(t.Intersect([MalwareTypeSchema, t.Unknown()])),
    Path: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    State: t.Optional(t.Intersect([MalwareStateSchema, t.Unknown()])),
  },
  { description: 'A list of malware related to a finding.' },
)

export const MalwareListSchema = t.Array(MalwareSchema)

export const NetworkDirectionSchema = t.UnionEnum(['IN', 'OUT'], { default: undefined })

export const PortRangeSchema = t.Object(
  {
    Begin: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    End: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
  },
  { description: 'A range of ports.' },
)

export const NetworkSchema = t.Object(
  {
    Direction: t.Optional(t.Intersect([NetworkDirectionSchema, t.Unknown()])),
    Protocol: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    OpenPortRange: t.Optional(t.Intersect([PortRangeSchema, t.Unknown()])),
    SourceIpV4: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    SourceIpV6: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    SourcePort: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    SourceDomain: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    SourceMac: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    DestinationIpV4: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    DestinationIpV6: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    DestinationPort: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    DestinationDomain: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  },
  { description: 'The details of network-related information about a finding.' },
)

export const StringListSchema = t.Array(NonEmptyStringSchema)

export const PortRangeListSchema = t.Array(PortRangeSchema)

export const NetworkPathComponentDetailsSchema = t.Object(
  {
    Address: t.Optional(t.Intersect([StringListSchema, t.Unknown()])),
    PortRanges: t.Optional(t.Intersect([PortRangeListSchema, t.Unknown()])),
  },
  { description: 'Information about the destination of the next component in the network path.' },
)

export const NetworkHeaderSchema = t.Object(
  {
    Protocol: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    Destination: t.Optional(t.Intersect([NetworkPathComponentDetailsSchema, t.Unknown()])),
    Source: t.Optional(t.Intersect([NetworkPathComponentDetailsSchema, t.Unknown()])),
  },
  {
    description:
      'Details about a network path component that occurs before or after the current component.',
  },
)

export const NetworkPathComponentSchema = t.Object(
  {
    ComponentId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    ComponentType: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    Egress: t.Optional(t.Intersect([NetworkHeaderSchema, t.Unknown()])),
    Ingress: t.Optional(t.Intersect([NetworkHeaderSchema, t.Unknown()])),
  },
  { description: 'Information about a network path component.' },
)

export const NetworkPathListSchema = t.Array(NetworkPathComponentSchema)

export const ProcessDetailsSchema = t.Object(
  {
    Name: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    Path: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    Pid: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    ParentPid: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    LaunchedAt: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    TerminatedAt: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  },
  { description: 'The details of process-related information about a finding.' },
)

export const FilePathsSchema = t.Object(
  {
    FilePath: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    FileName: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    ResourceId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    Hash: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  },
  { description: 'Provides information about the file paths that were affected by the threat. ' },
)

export const FilePathListSchema = t.Array(FilePathsSchema)

export const ThreatSchema = t.Object(
  {
    Name: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    Severity: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    ItemCount: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    FilePaths: t.Optional(t.Intersect([FilePathListSchema, t.Unknown()])),
  },
  {
    description:
      'Provides information about the threat detected in a security finding and the file paths that were affected by the threat. ',
  },
)

export const ThreatListSchema = t.Array(ThreatSchema)

export const ThreatIntelIndicatorTypeSchema = t.UnionEnum(
  [
    'DOMAIN',
    'EMAIL_ADDRESS',
    'HASH_MD5',
    'HASH_SHA1',
    'HASH_SHA256',
    'HASH_SHA512',
    'IPV4_ADDRESS',
    'IPV6_ADDRESS',
    'MUTEX',
    'PROCESS',
    'URL',
  ],
  { default: undefined },
)

export const ThreatIntelIndicatorCategorySchema = t.UnionEnum(
  ['BACKDOOR', 'CARD_STEALER', 'COMMAND_AND_CONTROL', 'DROP_SITE', 'EXPLOIT_SITE', 'KEYLOGGER'],
  { default: undefined },
)

export const ThreatIntelIndicatorSchema = t.Object(
  {
    Type: t.Optional(t.Intersect([ThreatIntelIndicatorTypeSchema, t.Unknown()])),
    Value: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    Category: t.Optional(t.Intersect([ThreatIntelIndicatorCategorySchema, t.Unknown()])),
    LastObservedAt: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    Source: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    SourceUrl: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  },
  { description: 'Details about the threat intelligence related to a finding.' },
)

export const ThreatIntelIndicatorListSchema = t.Array(ThreatIntelIndicatorSchema)

export const PartitionSchema = t.UnionEnum(['aws', 'aws-cn', 'aws-us-gov'], { default: undefined })

export const LongSchema = t.Integer({ maximum: 9007199254740991 })

export const BooleanSchema = t.Boolean()

export const ClassificationStatusSchema = t.Object(
  {
    Code: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    Reason: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  },
  { description: 'Provides details about the current status of the sensitive data detection.' },
)

export const RangeSchema = t.Object(
  {
    Start: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    End: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    StartColumn: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
  },
  { description: 'Identifies where the sensitive data begins and ends.' },
)

export const RangesSchema = t.Array(RangeSchema)

export const PageSchema = t.Object(
  {
    PageNumber: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    LineRange: t.Optional(t.Intersect([RangeSchema, t.Unknown()])),
    OffsetRange: t.Optional(t.Intersect([RangeSchema, t.Unknown()])),
  },
  {
    description: 'An occurrence of sensitive data in an Adobe Portable Document Format (PDF) file.',
  },
)

export const PagesSchema = t.Array(PageSchema)

export const RecordSchema = t.Object(
  {
    JsonPath: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    RecordIndex: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
  },
  {
    description:
      'An occurrence of sensitive data in an Apache Avro object container or an Apache Parquet file.',
  },
)

export const RecordsSchema = t.Array(RecordSchema)

export const CellSchema = t.Object(
  {
    Column: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    Row: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    ColumnName: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    CellReference: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  },
  {
    description:
      'An occurrence of sensitive data detected in a Microsoft Excel workbook, comma-separated value (CSV) file, or tab-separated value (TSV) file.',
  },
)

export const CellsSchema = t.Array(CellSchema)

export const OccurrencesSchema = t.Object(
  {
    LineRanges: t.Optional(t.Intersect([RangesSchema, t.Unknown()])),
    OffsetRanges: t.Optional(t.Intersect([RangesSchema, t.Unknown()])),
    Pages: t.Optional(t.Intersect([PagesSchema, t.Unknown()])),
    Records: t.Optional(t.Intersect([RecordsSchema, t.Unknown()])),
    Cells: t.Optional(t.Intersect([CellsSchema, t.Unknown()])),
  },
  { description: 'The detected occurrences of sensitive data.' },
)

export const SensitiveDataDetectionsSchema = t.Object(
  {
    Count: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    Type: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    Occurrences: t.Optional(t.Intersect([OccurrencesSchema, t.Unknown()])),
  },
  { description: 'The list of detected instances of sensitive data.' },
)

export const SensitiveDataDetectionsListSchema = t.Array(SensitiveDataDetectionsSchema)

export const SensitiveDataResultSchema = t.Object(
  {
    Category: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    Detections: t.Optional(t.Intersect([SensitiveDataDetectionsListSchema, t.Unknown()])),
    TotalCount: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
  },
  {
    description:
      'Contains a detected instance of sensitive data that are based on built-in identifiers.',
  },
)

export const SensitiveDataResultListSchema = t.Array(SensitiveDataResultSchema)

export const CustomDataIdentifiersDetectionsSchema = t.Object(
  {
    Count: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    Arn: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    Occurrences: t.Optional(t.Intersect([OccurrencesSchema, t.Unknown()])),
  },
  { description: 'The list of detected instances of sensitive data.' },
)

export const CustomDataIdentifiersDetectionsListSchema = t.Array(
  CustomDataIdentifiersDetectionsSchema,
)

export const CustomDataIdentifiersResultSchema = t.Object(
  {
    Detections: t.Optional(t.Intersect([CustomDataIdentifiersDetectionsListSchema, t.Unknown()])),
    TotalCount: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
  },
  {
    description:
      'Contains an instance of sensitive data that was detected by a customer-defined identifier.',
  },
)

export const ClassificationResultSchema = t.Object(
  {
    MimeType: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    SizeClassified: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    AdditionalOccurrences: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([ClassificationStatusSchema, t.Unknown()])),
    SensitiveData: t.Optional(t.Intersect([SensitiveDataResultListSchema, t.Unknown()])),
    CustomDataIdentifiers: t.Optional(
      t.Intersect([CustomDataIdentifiersResultSchema, t.Unknown()]),
    ),
  },
  { description: 'Details about the sensitive data that was detected on the resource.' },
)

export const DataClassificationDetailsSchema = t.Object(
  {
    DetailedResultsLocation: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    Result: t.Optional(t.Intersect([ClassificationResultSchema, t.Unknown()])),
  },
  { description: 'Provides details about sensitive data that was detected on a resource.' },
)

export const AwsAutoScalingAutoScalingGroupMixedInstancesPolicyInstancesDistributionDetailsSchema =
  t.Object(
    {
      OnDemandAllocationStrategy: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
      OnDemandBaseCapacity: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
      OnDemandPercentageAboveBaseCapacity: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
      SpotAllocationStrategy: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
      SpotInstancePools: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
      SpotMaxPrice: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    },
    { description: 'Information about the instances distribution.' },
  )

export const AwsAutoScalingAutoScalingGroupMixedInstancesPolicyLaunchTemplateLaunchTemplateSpecificationSchema =
  t.Object(
    {
      LaunchTemplateId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
      LaunchTemplateName: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
      Version: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    },
    { description: 'Details about the launch template to use for a mixed instances policy.' },
  )

export const AwsAutoScalingAutoScalingGroupMixedInstancesPolicyLaunchTemplateOverridesListDetailsSchema =
  t.Object(
    {
      InstanceType: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
      WeightedCapacity: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    },
    { description: 'Property values to use to override the values in the launch template.' },
  )

export const AwsAutoScalingAutoScalingGroupMixedInstancesPolicyLaunchTemplateOverridesListSchema =
  t.Array(
    AwsAutoScalingAutoScalingGroupMixedInstancesPolicyLaunchTemplateOverridesListDetailsSchema,
  )

export const AwsAutoScalingAutoScalingGroupMixedInstancesPolicyLaunchTemplateDetailsSchema =
  t.Object(
    {
      LaunchTemplateSpecification: t.Optional(
        t.Intersect([
          AwsAutoScalingAutoScalingGroupMixedInstancesPolicyLaunchTemplateLaunchTemplateSpecificationSchema,
          t.Unknown(),
        ]),
      ),
      Overrides: t.Optional(
        t.Intersect([
          AwsAutoScalingAutoScalingGroupMixedInstancesPolicyLaunchTemplateOverridesListSchema,
          t.Unknown(),
        ]),
      ),
    },
    { description: 'Describes a launch template and overrides for a mixed instances policy.' },
  )

export const AwsAutoScalingAutoScalingGroupMixedInstancesPolicyDetailsSchema = t.Object(
  {
    InstancesDistribution: t.Optional(
      t.Intersect([
        AwsAutoScalingAutoScalingGroupMixedInstancesPolicyInstancesDistributionDetailsSchema,
        t.Unknown(),
      ]),
    ),
    LaunchTemplate: t.Optional(
      t.Intersect([
        AwsAutoScalingAutoScalingGroupMixedInstancesPolicyLaunchTemplateDetailsSchema,
        t.Unknown(),
      ]),
    ),
  },
  { description: 'The mixed instances policy for the automatic scaling group.' },
)

export const AwsAutoScalingAutoScalingGroupAvailabilityZonesListDetailsSchema = t.Object(
  { Value: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])) },
  { description: 'An Availability Zone for the automatic scaling group.' },
)

export const AwsAutoScalingAutoScalingGroupAvailabilityZonesListSchema = t.Array(
  AwsAutoScalingAutoScalingGroupAvailabilityZonesListDetailsSchema,
)

export const AwsAutoScalingAutoScalingGroupLaunchTemplateLaunchTemplateSpecificationSchema =
  t.Object(
    {
      LaunchTemplateId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
      LaunchTemplateName: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
      Version: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    },
    { description: 'Details about the launch template to use.' },
  )

export const AwsAutoScalingAutoScalingGroupDetailsSchema = t.Object(
  {
    LaunchConfigurationName: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    LoadBalancerNames: t.Optional(t.Intersect([StringListSchema, t.Unknown()])),
    HealthCheckType: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    HealthCheckGracePeriod: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    CreatedTime: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    MixedInstancesPolicy: t.Optional(
      t.Intersect([AwsAutoScalingAutoScalingGroupMixedInstancesPolicyDetailsSchema, t.Unknown()]),
    ),
    AvailabilityZones: t.Optional(
      t.Intersect([AwsAutoScalingAutoScalingGroupAvailabilityZonesListSchema, t.Unknown()]),
    ),
    LaunchTemplate: t.Optional(
      t.Intersect([
        AwsAutoScalingAutoScalingGroupLaunchTemplateLaunchTemplateSpecificationSchema,
        t.Unknown(),
      ]),
    ),
    CapacityRebalance: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { description: 'Provides details about an auto scaling group.' },
)

export const AwsCodeBuildProjectArtifactsDetailsSchema = t.Object(
  {
    ArtifactIdentifier: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    EncryptionDisabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    Location: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    NamespaceType: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    OverrideArtifactName: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    Packaging: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    Path: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    Type: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  },
  { description: 'Information about the build artifacts for the CodeBuild project.' },
)

export const AwsCodeBuildProjectArtifactsListSchema = t.Array(
  AwsCodeBuildProjectArtifactsDetailsSchema,
)

export const AwsCodeBuildProjectEnvironmentEnvironmentVariablesDetailsSchema = t.Object(
  {
    Name: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    Type: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    Value: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  },
  {
    description:
      'Information about an environment variable that is available to builds for the build project.',
  },
)

export const AwsCodeBuildProjectEnvironmentEnvironmentVariablesListSchema = t.Array(
  AwsCodeBuildProjectEnvironmentEnvironmentVariablesDetailsSchema,
)

export const AwsCodeBuildProjectEnvironmentRegistryCredentialSchema = t.Object(
  {
    Credential: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    CredentialProvider: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  },
  { description: 'The credentials for access to a private registry.' },
)

export const AwsCodeBuildProjectEnvironmentSchema = t.Object(
  {
    Certificate: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    EnvironmentVariables: t.Optional(
      t.Intersect([AwsCodeBuildProjectEnvironmentEnvironmentVariablesListSchema, t.Unknown()]),
    ),
    PrivilegedMode: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    ImagePullCredentialsType: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    RegistryCredential: t.Optional(
      t.Intersect([AwsCodeBuildProjectEnvironmentRegistryCredentialSchema, t.Unknown()]),
    ),
    Type: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  },
  { description: 'Information about the build environment for this build project.' },
)

export const AwsCodeBuildProjectSourceSchema = t.Object(
  {
    Type: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    Location: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    GitCloneDepth: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    InsecureSsl: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { description: 'Information about the build input source code for this build project.' },
)

export const AwsCodeBuildProjectLogsConfigCloudWatchLogsDetailsSchema = t.Object(
  {
    GroupName: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    StreamName: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  },
  { description: 'Information about CloudWatch Logs for the build project.' },
)

export const AwsCodeBuildProjectLogsConfigS3LogsDetailsSchema = t.Object(
  {
    EncryptionDisabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    Location: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  },
  { description: 'Information about logs built to an S3 bucket for a build project.' },
)

export const AwsCodeBuildProjectLogsConfigDetailsSchema = t.Object(
  {
    CloudWatchLogs: t.Optional(
      t.Intersect([AwsCodeBuildProjectLogsConfigCloudWatchLogsDetailsSchema, t.Unknown()]),
    ),
    S3Logs: t.Optional(
      t.Intersect([AwsCodeBuildProjectLogsConfigS3LogsDetailsSchema, t.Unknown()]),
    ),
  },
  { description: 'Information about logs for the build project.' },
)

export const NonEmptyStringListSchema = t.Array(NonEmptyStringSchema)

export const AwsCodeBuildProjectVpcConfigSchema = t.Object(
  {
    VpcId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    Subnets: t.Optional(t.Intersect([NonEmptyStringListSchema, t.Unknown()])),
    SecurityGroupIds: t.Optional(t.Intersect([NonEmptyStringListSchema, t.Unknown()])),
  },
  { description: 'Information about the VPC configuration that CodeBuild accesses.' },
)

export const AwsCodeBuildProjectDetailsSchema = t.Object(
  {
    EncryptionKey: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    Artifacts: t.Optional(t.Intersect([AwsCodeBuildProjectArtifactsListSchema, t.Unknown()])),
    Environment: t.Optional(t.Intersect([AwsCodeBuildProjectEnvironmentSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    Source: t.Optional(t.Intersect([AwsCodeBuildProjectSourceSchema, t.Unknown()])),
    ServiceRole: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    LogsConfig: t.Optional(t.Intersect([AwsCodeBuildProjectLogsConfigDetailsSchema, t.Unknown()])),
    VpcConfig: t.Optional(t.Intersect([AwsCodeBuildProjectVpcConfigSchema, t.Unknown()])),
    SecondaryArtifacts: t.Optional(
      t.Intersect([AwsCodeBuildProjectArtifactsListSchema, t.Unknown()]),
    ),
  },
  { description: 'Information about an CodeBuild project.' },
)

export const AwsCloudFrontDistributionCacheBehaviorSchema = t.Object(
  { ViewerProtocolPolicy: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])) },
  { description: 'Information about a cache behavior for the distribution.' },
)

export const AwsCloudFrontDistributionCacheBehaviorsItemListSchema = t.Array(
  AwsCloudFrontDistributionCacheBehaviorSchema,
)

export const AwsCloudFrontDistributionCacheBehaviorsSchema = t.Object(
  {
    Items: t.Optional(
      t.Intersect([AwsCloudFrontDistributionCacheBehaviorsItemListSchema, t.Unknown()]),
    ),
  },
  { description: 'Provides information about caching for the CloudFront distribution.' },
)

export const AwsCloudFrontDistributionDefaultCacheBehaviorSchema = t.Object(
  { ViewerProtocolPolicy: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])) },
  {
    description:
      'Contains information about the default cache configuration for the CloudFront distribution.',
  },
)

export const AwsCloudFrontDistributionLoggingSchema = t.Object(
  {
    Bucket: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    Enabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    IncludeCookies: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    Prefix: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  },
  {
    description:
      'A complex type that controls whether access logs are written for the CloudFront distribution.',
  },
)

export const AwsCloudFrontDistributionOriginS3OriginConfigSchema = t.Object(
  { OriginAccessIdentity: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])) },
  {
    description:
      'Information about an origin that is an Amazon S3 bucket that is not configured with static website hosting.',
  },
)

export const AwsCloudFrontDistributionOriginSslProtocolsSchema = t.Object(
  {
    Items: t.Optional(t.Intersect([NonEmptyStringListSchema, t.Unknown()])),
    Quantity: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
  },
  {
    description:
      'A complex type that contains information about the SSL/TLS protocols that CloudFront can use when establishing an HTTPS connection with your origin. ',
  },
)

export const AwsCloudFrontDistributionOriginCustomOriginConfigSchema = t.Object(
  {
    HttpPort: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    HttpsPort: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    OriginKeepaliveTimeout: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    OriginProtocolPolicy: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    OriginReadTimeout: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    OriginSslProtocols: t.Optional(
      t.Intersect([AwsCloudFrontDistributionOriginSslProtocolsSchema, t.Unknown()]),
    ),
  },
  {
    description:
      'A custom origin. A custom origin is any origin that is not an Amazon S3 bucket, with one exception. An Amazon S3 bucket that is <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/WebsiteHosting.html">configured with static website hosting</a> is a custom origin. ',
  },
)

export const AwsCloudFrontDistributionOriginItemSchema = t.Object(
  {
    DomainName: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    Id: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    OriginPath: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    S3OriginConfig: t.Optional(
      t.Intersect([AwsCloudFrontDistributionOriginS3OriginConfigSchema, t.Unknown()]),
    ),
    CustomOriginConfig: t.Optional(
      t.Intersect([AwsCloudFrontDistributionOriginCustomOriginConfigSchema, t.Unknown()]),
    ),
  },
  {
    description:
      'A complex type that describes the Amazon S3 bucket, HTTP server (for example, a web server), AWS Elemental MediaStore, or other server from which CloudFront gets your files.',
  },
)

export const AwsCloudFrontDistributionOriginItemListSchema = t.Array(
  AwsCloudFrontDistributionOriginItemSchema,
)

export const AwsCloudFrontDistributionOriginsSchema = t.Object(
  { Items: t.Optional(t.Intersect([AwsCloudFrontDistributionOriginItemListSchema, t.Unknown()])) },
  {
    description:
      'A complex type that contains information about origins and origin groups for this CloudFront distribution.',
  },
)

export const AwsCloudFrontDistributionOriginGroupFailoverStatusCodesItemListSchema =
  t.Array(IntegerSchema)

export const AwsCloudFrontDistributionOriginGroupFailoverStatusCodesSchema = t.Object(
  {
    Items: t.Optional(
      t.Intersect([
        AwsCloudFrontDistributionOriginGroupFailoverStatusCodesItemListSchema,
        t.Unknown(),
      ]),
    ),
    Quantity: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
  },
  { description: 'The status codes that cause an origin group to fail over.' },
)

export const AwsCloudFrontDistributionOriginGroupFailoverSchema = t.Object(
  {
    StatusCodes: t.Optional(
      t.Intersect([AwsCloudFrontDistributionOriginGroupFailoverStatusCodesSchema, t.Unknown()]),
    ),
  },
  { description: 'Provides information about when an origin group fails over.' },
)

export const AwsCloudFrontDistributionOriginGroupSchema = t.Object(
  {
    FailoverCriteria: t.Optional(
      t.Intersect([AwsCloudFrontDistributionOriginGroupFailoverSchema, t.Unknown()]),
    ),
  },
  { description: 'Information about an origin group for the CloudFront distribution.' },
)

export const AwsCloudFrontDistributionOriginGroupsItemListSchema = t.Array(
  AwsCloudFrontDistributionOriginGroupSchema,
)

export const AwsCloudFrontDistributionOriginGroupsSchema = t.Object(
  {
    Items: t.Optional(
      t.Intersect([AwsCloudFrontDistributionOriginGroupsItemListSchema, t.Unknown()]),
    ),
  },
  {
    description:
      'Provides information about origin groups that are associated with the CloudFront distribution.',
  },
)

export const AwsCloudFrontDistributionViewerCertificateSchema = t.Object(
  {
    AcmCertificateArn: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    Certificate: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    CertificateSource: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    CloudFrontDefaultCertificate: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    IamCertificateId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    MinimumProtocolVersion: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    SslSupportMethod: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  },
  {
    description:
      'Provides information about the TLS/SSL configuration that the CloudFront distribution uses to communicate with viewers.',
  },
)

export const AwsCloudFrontDistributionDetailsSchema = t.Object(
  {
    CacheBehaviors: t.Optional(
      t.Intersect([AwsCloudFrontDistributionCacheBehaviorsSchema, t.Unknown()]),
    ),
    DefaultCacheBehavior: t.Optional(
      t.Intersect([AwsCloudFrontDistributionDefaultCacheBehaviorSchema, t.Unknown()]),
    ),
    DefaultRootObject: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    DomainName: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    ETag: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    LastModifiedTime: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    Logging: t.Optional(t.Intersect([AwsCloudFrontDistributionLoggingSchema, t.Unknown()])),
    Origins: t.Optional(t.Intersect([AwsCloudFrontDistributionOriginsSchema, t.Unknown()])),
    OriginGroups: t.Optional(
      t.Intersect([AwsCloudFrontDistributionOriginGroupsSchema, t.Unknown()]),
    ),
    ViewerCertificate: t.Optional(
      t.Intersect([AwsCloudFrontDistributionViewerCertificateSchema, t.Unknown()]),
    ),
    Status: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    WebAclId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  },
  { description: 'A CloudFront distribution configuration.' },
)

export const AwsEc2InstanceNetworkInterfacesDetailsSchema = t.Object(
  { NetworkInterfaceId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])) },
  { description: 'Identifies a network interface for the Amazon EC2 instance.' },
)

export const AwsEc2InstanceNetworkInterfacesListSchema = t.Array(
  AwsEc2InstanceNetworkInterfacesDetailsSchema,
)

export const AwsEc2InstanceMetadataOptionsSchema = t.Object(
  {
    HttpEndpoint: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    HttpProtocolIpv6: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    HttpPutResponseHopLimit: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    HttpTokens: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    InstanceMetadataTags: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  },
  {
    description: 'Metadata options that allow you to configure and secure the Amazon EC2 instance.',
  },
)

export const AwsEc2InstanceMonitoringDetailsSchema = t.Object(
  { State: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])) },
  { description: ' The type of monitoring that’s turned on for an Amazon EC2 instance. ' },
)

export const AwsEc2InstanceDetailsSchema = t.Object(
  {
    Type: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    ImageId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    IpV4Addresses: t.Optional(t.Intersect([StringListSchema, t.Unknown()])),
    IpV6Addresses: t.Optional(t.Intersect([StringListSchema, t.Unknown()])),
    KeyName: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    IamInstanceProfileArn: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    VpcId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    SubnetId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    LaunchedAt: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    NetworkInterfaces: t.Optional(
      t.Intersect([AwsEc2InstanceNetworkInterfacesListSchema, t.Unknown()]),
    ),
    VirtualizationType: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    MetadataOptions: t.Optional(t.Intersect([AwsEc2InstanceMetadataOptionsSchema, t.Unknown()])),
    Monitoring: t.Optional(t.Intersect([AwsEc2InstanceMonitoringDetailsSchema, t.Unknown()])),
  },
  { description: 'The details of an Amazon EC2 instance.' },
)

export const AwsEc2NetworkInterfaceAttachmentSchema = t.Object(
  {
    AttachTime: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    AttachmentId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    DeleteOnTermination: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    DeviceIndex: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    InstanceId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    InstanceOwnerId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  },
  { description: 'Information about the network interface attachment.' },
)

export const AwsEc2NetworkInterfaceSecurityGroupSchema = t.Object(
  {
    GroupName: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    GroupId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  },
  { description: 'A security group associated with the network interface.' },
)

export const AwsEc2NetworkInterfaceSecurityGroupListSchema = t.Array(
  AwsEc2NetworkInterfaceSecurityGroupSchema,
)

export const AwsEc2NetworkInterfaceIpV6AddressDetailSchema = t.Object(
  { IpV6Address: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])) },
  {
    description:
      'Provides information about an IPV6 address that is associated with the network interface.',
  },
)

export const AwsEc2NetworkInterfaceIpV6AddressListSchema = t.Array(
  AwsEc2NetworkInterfaceIpV6AddressDetailSchema,
)

export const AwsEc2NetworkInterfacePrivateIpAddressDetailSchema = t.Object(
  {
    PrivateIpAddress: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    PrivateDnsName: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  },
  {
    description:
      'Provides information about a private IPv4 address that is with the network interface.',
  },
)

export const AwsEc2NetworkInterfacePrivateIpAddressListSchema = t.Array(
  AwsEc2NetworkInterfacePrivateIpAddressDetailSchema,
)

export const AwsEc2NetworkInterfaceDetailsSchema = t.Object(
  {
    Attachment: t.Optional(t.Intersect([AwsEc2NetworkInterfaceAttachmentSchema, t.Unknown()])),
    NetworkInterfaceId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    SecurityGroups: t.Optional(
      t.Intersect([AwsEc2NetworkInterfaceSecurityGroupListSchema, t.Unknown()]),
    ),
    SourceDestCheck: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    IpV6Addresses: t.Optional(
      t.Intersect([AwsEc2NetworkInterfaceIpV6AddressListSchema, t.Unknown()]),
    ),
    PrivateIpAddresses: t.Optional(
      t.Intersect([AwsEc2NetworkInterfacePrivateIpAddressListSchema, t.Unknown()]),
    ),
    PublicDnsName: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    PublicIp: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  },
  { description: 'Details about the network interface' },
)

export const AwsEc2SecurityGroupUserIdGroupPairSchema = t.Object(
  {
    GroupId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    GroupName: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    PeeringStatus: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    UserId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    VpcId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    VpcPeeringConnectionId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  },
  { description: 'A relationship between a security group and a user.' },
)

export const AwsEc2SecurityGroupUserIdGroupPairListSchema = t.Array(
  AwsEc2SecurityGroupUserIdGroupPairSchema,
)

export const AwsEc2SecurityGroupIpRangeSchema = t.Object(
  { CidrIp: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])) },
  { description: 'A range of IPv4 addresses.' },
)

export const AwsEc2SecurityGroupIpRangeListSchema = t.Array(AwsEc2SecurityGroupIpRangeSchema)

export const AwsEc2SecurityGroupIpv6RangeSchema = t.Object(
  { CidrIpv6: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])) },
  { description: 'A range of IPv6 addresses.' },
)

export const AwsEc2SecurityGroupIpv6RangeListSchema = t.Array(AwsEc2SecurityGroupIpv6RangeSchema)

export const AwsEc2SecurityGroupPrefixListIdSchema = t.Object(
  { PrefixListId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])) },
  { description: 'A prefix list ID.' },
)

export const AwsEc2SecurityGroupPrefixListIdListSchema = t.Array(
  AwsEc2SecurityGroupPrefixListIdSchema,
)

export const AwsEc2SecurityGroupIpPermissionSchema = t.Object(
  {
    IpProtocol: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    FromPort: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    ToPort: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    UserIdGroupPairs: t.Optional(
      t.Intersect([AwsEc2SecurityGroupUserIdGroupPairListSchema, t.Unknown()]),
    ),
    IpRanges: t.Optional(t.Intersect([AwsEc2SecurityGroupIpRangeListSchema, t.Unknown()])),
    Ipv6Ranges: t.Optional(t.Intersect([AwsEc2SecurityGroupIpv6RangeListSchema, t.Unknown()])),
    PrefixListIds: t.Optional(
      t.Intersect([AwsEc2SecurityGroupPrefixListIdListSchema, t.Unknown()]),
    ),
  },
  { description: 'An IP permission for an EC2 security group.' },
)

export const AwsEc2SecurityGroupIpPermissionListSchema = t.Array(
  AwsEc2SecurityGroupIpPermissionSchema,
)

export const AwsEc2SecurityGroupDetailsSchema = t.Object(
  {
    GroupName: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    GroupId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    OwnerId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    VpcId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    IpPermissions: t.Optional(
      t.Intersect([AwsEc2SecurityGroupIpPermissionListSchema, t.Unknown()]),
    ),
    IpPermissionsEgress: t.Optional(
      t.Intersect([AwsEc2SecurityGroupIpPermissionListSchema, t.Unknown()]),
    ),
  },
  { description: 'Details about an Amazon EC2 security group.' },
)

export const AwsEc2VolumeAttachmentSchema = t.Object(
  {
    AttachTime: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    DeleteOnTermination: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    InstanceId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  },
  { description: 'An attachment to an Amazon EC2 volume.' },
)

export const AwsEc2VolumeAttachmentListSchema = t.Array(AwsEc2VolumeAttachmentSchema)

export const AwsEc2VolumeDetailsSchema = t.Object(
  {
    CreateTime: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    DeviceName: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    Encrypted: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    Size: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    SnapshotId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    KmsKeyId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    Attachments: t.Optional(t.Intersect([AwsEc2VolumeAttachmentListSchema, t.Unknown()])),
    VolumeId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    VolumeType: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    VolumeScanStatus: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  },
  { description: 'Details about an EC2 volume.' },
)

export const CidrBlockAssociationSchema = t.Object(
  {
    AssociationId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    CidrBlock: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    CidrBlockState: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  },
  { description: 'An IPv4 CIDR block association.' },
)

export const CidrBlockAssociationListSchema = t.Array(CidrBlockAssociationSchema)

export const Ipv6CidrBlockAssociationSchema = t.Object(
  {
    AssociationId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    Ipv6CidrBlock: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    CidrBlockState: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  },
  { description: 'An IPV6 CIDR block association.' },
)

export const Ipv6CidrBlockAssociationListSchema = t.Array(Ipv6CidrBlockAssociationSchema)

export const AwsEc2VpcDetailsSchema = t.Object(
  {
    CidrBlockAssociationSet: t.Optional(t.Intersect([CidrBlockAssociationListSchema, t.Unknown()])),
    Ipv6CidrBlockAssociationSet: t.Optional(
      t.Intersect([Ipv6CidrBlockAssociationListSchema, t.Unknown()]),
    ),
    DhcpOptionsId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    State: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  },
  { description: 'Details about an EC2 VPC.' },
)

export const AwsEc2EipDetailsSchema = t.Object(
  {
    InstanceId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    PublicIp: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    AllocationId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    AssociationId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    Domain: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    PublicIpv4Pool: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    NetworkBorderGroup: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    NetworkInterfaceId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    NetworkInterfaceOwnerId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    PrivateIpAddress: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  },
  { description: 'Information about an Elastic IP address.' },
)

export const AwsEc2SubnetDetailsSchema = t.Object(
  {
    AssignIpv6AddressOnCreation: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    AvailabilityZone: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    AvailabilityZoneId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    AvailableIpAddressCount: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    CidrBlock: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    DefaultForAz: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    MapPublicIpOnLaunch: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    OwnerId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    State: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    SubnetArn: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    SubnetId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    VpcId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    Ipv6CidrBlockAssociationSet: t.Optional(
      t.Intersect([Ipv6CidrBlockAssociationListSchema, t.Unknown()]),
    ),
  },
  { description: 'Contains information about a subnet in Amazon EC2.' },
)

export const AwsEc2NetworkAclAssociationSchema = t.Object(
  {
    NetworkAclAssociationId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    NetworkAclId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    SubnetId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  },
  { description: 'An association between the network ACL and a subnet.' },
)

export const AwsEc2NetworkAclAssociationListSchema = t.Array(AwsEc2NetworkAclAssociationSchema)

export const IcmpTypeCodeSchema = t.Object(
  {
    Code: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    Type: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
  },
  { description: 'An Internet Control Message Protocol (ICMP) type and code.' },
)

export const PortRangeFromToSchema = t.Object(
  {
    From: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    To: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
  },
  { description: 'A range of ports.' },
)

export const AwsEc2NetworkAclEntrySchema = t.Object(
  {
    CidrBlock: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    Egress: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    IcmpTypeCode: t.Optional(t.Intersect([IcmpTypeCodeSchema, t.Unknown()])),
    Ipv6CidrBlock: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    PortRange: t.Optional(t.Intersect([PortRangeFromToSchema, t.Unknown()])),
    Protocol: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    RuleAction: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    RuleNumber: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
  },
  {
    description:
      'A rule for the network ACL. Each rule allows or denies access based on the IP address, traffic direction, port, and protocol.',
  },
)

export const AwsEc2NetworkAclEntryListSchema = t.Array(AwsEc2NetworkAclEntrySchema)

export const AwsEc2NetworkAclDetailsSchema = t.Object(
  {
    IsDefault: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    NetworkAclId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    OwnerId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    VpcId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    Associations: t.Optional(t.Intersect([AwsEc2NetworkAclAssociationListSchema, t.Unknown()])),
    Entries: t.Optional(t.Intersect([AwsEc2NetworkAclEntryListSchema, t.Unknown()])),
  },
  { description: 'Contains details about an Amazon EC2 network access control list (ACL).' },
)

export const AvailabilityZoneSchema = t.Object(
  {
    ZoneName: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    SubnetId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  },
  { description: 'Information about an Availability Zone.' },
)

export const AvailabilityZonesSchema = t.Array(AvailabilityZoneSchema)

export const SecurityGroupsSchema = t.Array(NonEmptyStringSchema)

export const LoadBalancerStateSchema = t.Object(
  {
    Code: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    Reason: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  },
  { description: 'Information about the state of the load balancer.' },
)

export const AwsElbv2LoadBalancerAttributeSchema = t.Object(
  {
    Key: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    Value: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  },
  { description: 'A load balancer attribute.' },
)

export const AwsElbv2LoadBalancerAttributesSchema = t.Array(AwsElbv2LoadBalancerAttributeSchema)

export const AwsElbv2LoadBalancerDetailsSchema = t.Object(
  {
    AvailabilityZones: t.Optional(t.Intersect([AvailabilityZonesSchema, t.Unknown()])),
    CanonicalHostedZoneId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    CreatedTime: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    DNSName: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    IpAddressType: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    Scheme: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    SecurityGroups: t.Optional(t.Intersect([SecurityGroupsSchema, t.Unknown()])),
    State: t.Optional(t.Intersect([LoadBalancerStateSchema, t.Unknown()])),
    Type: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    VpcId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    LoadBalancerAttributes: t.Optional(
      t.Intersect([AwsElbv2LoadBalancerAttributesSchema, t.Unknown()]),
    ),
  },
  { description: 'Information about a load balancer.' },
)

export const AwsElasticBeanstalkEnvironmentEnvironmentLinkSchema = t.Object(
  {
    EnvironmentName: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    LinkName: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  },
  {
    description:
      'Contains information about a link to another environment that is in the same group.',
  },
)

export const AwsElasticBeanstalkEnvironmentEnvironmentLinksSchema = t.Array(
  AwsElasticBeanstalkEnvironmentEnvironmentLinkSchema,
)

export const AwsElasticBeanstalkEnvironmentOptionSettingSchema = t.Object(
  {
    Namespace: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    OptionName: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    ResourceName: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    Value: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  },
  { description: 'A configuration option setting for the environment.' },
)

export const AwsElasticBeanstalkEnvironmentOptionSettingsSchema = t.Array(
  AwsElasticBeanstalkEnvironmentOptionSettingSchema,
)

export const AwsElasticBeanstalkEnvironmentTierSchema = t.Object(
  {
    Name: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    Type: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    Version: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  },
  { description: 'Contains information about the tier of the environment.' },
)

export const AwsElasticBeanstalkEnvironmentDetailsSchema = t.Object(
  {
    ApplicationName: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    Cname: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    DateCreated: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    DateUpdated: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    EndpointUrl: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    EnvironmentArn: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    EnvironmentId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    EnvironmentLinks: t.Optional(
      t.Intersect([AwsElasticBeanstalkEnvironmentEnvironmentLinksSchema, t.Unknown()]),
    ),
    EnvironmentName: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    OptionSettings: t.Optional(
      t.Intersect([AwsElasticBeanstalkEnvironmentOptionSettingsSchema, t.Unknown()]),
    ),
    PlatformArn: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    SolutionStackName: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    Tier: t.Optional(t.Intersect([AwsElasticBeanstalkEnvironmentTierSchema, t.Unknown()])),
    VersionLabel: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  },
  { description: 'Contains details about an Elastic Beanstalk environment.' },
)

export const AwsElasticsearchDomainDomainEndpointOptionsSchema = t.Object(
  {
    EnforceHTTPS: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    TLSSecurityPolicy: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  },
  {
    description:
      'Additional options for the domain endpoint, such as whether to require HTTPS for all traffic.',
  },
)

export const AwsElasticsearchDomainElasticsearchClusterConfigZoneAwarenessConfigDetailsSchema =
  t.Object(
    { AvailabilityZoneCount: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])) },
    { description: 'Configuration options for zone awareness.' },
  )

export const AwsElasticsearchDomainElasticsearchClusterConfigDetailsSchema = t.Object(
  {
    DedicatedMasterCount: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    DedicatedMasterEnabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    DedicatedMasterType: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    InstanceCount: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    InstanceType: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    ZoneAwarenessConfig: t.Optional(
      t.Intersect([
        AwsElasticsearchDomainElasticsearchClusterConfigZoneAwarenessConfigDetailsSchema,
        t.Unknown(),
      ]),
    ),
    ZoneAwarenessEnabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { description: 'details about the configuration of an OpenSearch cluster.' },
)

export const AwsElasticsearchDomainEncryptionAtRestOptionsSchema = t.Object(
  {
    Enabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    KmsKeyId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  },
  { description: 'Details about the configuration for encryption at rest.' },
)

export const AwsElasticsearchDomainLogPublishingOptionsLogConfigSchema = t.Object(
  {
    CloudWatchLogsLogGroupArn: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    Enabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { description: 'The log configuration.' },
)

export const AwsElasticsearchDomainLogPublishingOptionsSchema = t.Object(
  {
    IndexSlowLogs: t.Optional(
      t.Intersect([AwsElasticsearchDomainLogPublishingOptionsLogConfigSchema, t.Unknown()]),
    ),
    SearchSlowLogs: t.Optional(
      t.Intersect([AwsElasticsearchDomainLogPublishingOptionsLogConfigSchema, t.Unknown()]),
    ),
    AuditLogs: t.Optional(AwsElasticsearchDomainLogPublishingOptionsLogConfigSchema),
  },
  { description: 'configures the CloudWatch Logs to publish for the Elasticsearch domain.' },
)

export const AwsElasticsearchDomainNodeToNodeEncryptionOptionsSchema = t.Object(
  { Enabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])) },
  { description: 'Details about the configuration for node-to-node encryption.' },
)

export const AwsElasticsearchDomainServiceSoftwareOptionsSchema = t.Object(
  {
    AutomatedUpdateDate: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    Cancellable: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    CurrentVersion: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    NewVersion: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    UpdateAvailable: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    UpdateStatus: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  },
  {
    description:
      'Information about the state of the domain relative to the latest service software.',
  },
)

export const AwsElasticsearchDomainVPCOptionsSchema = t.Object(
  {
    AvailabilityZones: t.Optional(t.Intersect([NonEmptyStringListSchema, t.Unknown()])),
    SecurityGroupIds: t.Optional(t.Intersect([NonEmptyStringListSchema, t.Unknown()])),
    SubnetIds: t.Optional(t.Intersect([NonEmptyStringListSchema, t.Unknown()])),
    VPCId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  },
  {
    description:
      'Information that OpenSearch derives based on <code>VPCOptions</code> for the domain.',
  },
)

export const AwsElasticsearchDomainDetailsSchema = t.Object(
  {
    AccessPolicies: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    DomainEndpointOptions: t.Optional(
      t.Intersect([AwsElasticsearchDomainDomainEndpointOptionsSchema, t.Unknown()]),
    ),
    DomainId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    DomainName: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    Endpoint: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    Endpoints: t.Optional(t.Intersect([FieldMapSchema, t.Unknown()])),
    ElasticsearchVersion: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    ElasticsearchClusterConfig: t.Optional(
      t.Intersect([AwsElasticsearchDomainElasticsearchClusterConfigDetailsSchema, t.Unknown()]),
    ),
    EncryptionAtRestOptions: t.Optional(
      t.Intersect([AwsElasticsearchDomainEncryptionAtRestOptionsSchema, t.Unknown()]),
    ),
    LogPublishingOptions: t.Optional(
      t.Intersect([AwsElasticsearchDomainLogPublishingOptionsSchema, t.Unknown()]),
    ),
    NodeToNodeEncryptionOptions: t.Optional(
      t.Intersect([AwsElasticsearchDomainNodeToNodeEncryptionOptionsSchema, t.Unknown()]),
    ),
    ServiceSoftwareOptions: t.Optional(
      t.Intersect([AwsElasticsearchDomainServiceSoftwareOptionsSchema, t.Unknown()]),
    ),
    VPCOptions: t.Optional(t.Intersect([AwsElasticsearchDomainVPCOptionsSchema, t.Unknown()])),
  },
  { description: 'Information about an Elasticsearch domain.' },
)

export const AwsS3BucketServerSideEncryptionByDefaultSchema = t.Object(
  {
    SSEAlgorithm: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    KMSMasterKeyID: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  },
  {
    description:
      'Specifies the default server-side encryption to apply to new objects in the bucket.',
  },
)

export const AwsS3BucketServerSideEncryptionRuleSchema = t.Object(
  {
    ApplyServerSideEncryptionByDefault: t.Optional(
      t.Intersect([AwsS3BucketServerSideEncryptionByDefaultSchema, t.Unknown()]),
    ),
  },
  { description: 'An encryption rule to apply to the S3 bucket.' },
)

export const AwsS3BucketServerSideEncryptionRulesSchema = t.Array(
  AwsS3BucketServerSideEncryptionRuleSchema,
)

export const AwsS3BucketServerSideEncryptionConfigurationSchema = t.Object(
  { Rules: t.Optional(t.Intersect([AwsS3BucketServerSideEncryptionRulesSchema, t.Unknown()])) },
  { description: 'The encryption configuration for the S3 bucket.' },
)

export const AwsS3BucketBucketLifecycleConfigurationRulesAbortIncompleteMultipartUploadDetailsSchema =
  t.Object(
    { DaysAfterInitiation: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])) },
    { description: 'Information about what Amazon S3 does when a multipart upload is incomplete.' },
  )

export const AwsS3BucketBucketLifecycleConfigurationRulesFilterPredicateOperandsTagDetailsSchema =
  t.Object(
    {
      Key: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
      Value: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    },
    { description: 'A tag that is assigned to matching objects.' },
  )

export const AwsS3BucketBucketLifecycleConfigurationRulesFilterPredicateOperandsDetailsSchema =
  t.Object(
    {
      Prefix: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
      Tag: t.Optional(
        t.Intersect([
          AwsS3BucketBucketLifecycleConfigurationRulesFilterPredicateOperandsTagDetailsSchema,
          t.Unknown(),
        ]),
      ),
      Type: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    },
    { description: 'A value to use for the filter.' },
  )

export const AwsS3BucketBucketLifecycleConfigurationRulesFilterPredicateOperandsListSchema =
  t.Array(AwsS3BucketBucketLifecycleConfigurationRulesFilterPredicateOperandsDetailsSchema)

export const AwsS3BucketBucketLifecycleConfigurationRulesFilterPredicateTagDetailsSchema = t.Object(
  {
    Key: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    Value: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  },
  { description: 'A tag filter.' },
)

export const AwsS3BucketBucketLifecycleConfigurationRulesFilterPredicateDetailsSchema = t.Object(
  {
    Operands: t.Optional(
      t.Intersect([
        AwsS3BucketBucketLifecycleConfigurationRulesFilterPredicateOperandsListSchema,
        t.Unknown(),
      ]),
    ),
    Prefix: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    Tag: t.Optional(
      t.Intersect([
        AwsS3BucketBucketLifecycleConfigurationRulesFilterPredicateTagDetailsSchema,
        t.Unknown(),
      ]),
    ),
    Type: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  },
  { description: 'The configuration for the filter.' },
)

export const AwsS3BucketBucketLifecycleConfigurationRulesFilterDetailsSchema = t.Object(
  {
    Predicate: t.Optional(
      t.Intersect([
        AwsS3BucketBucketLifecycleConfigurationRulesFilterPredicateDetailsSchema,
        t.Unknown(),
      ]),
    ),
  },
  { description: 'Identifies the objects that a rule applies to.' },
)

export const AwsS3BucketBucketLifecycleConfigurationRulesNoncurrentVersionTransitionsDetailsSchema =
  t.Object(
    {
      Days: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
      StorageClass: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    },
    {
      description:
        'A transition rule that describes when noncurrent objects transition to a specified storage class.',
    },
  )

export const AwsS3BucketBucketLifecycleConfigurationRulesNoncurrentVersionTransitionsListSchema =
  t.Array(AwsS3BucketBucketLifecycleConfigurationRulesNoncurrentVersionTransitionsDetailsSchema)

export const AwsS3BucketBucketLifecycleConfigurationRulesTransitionsDetailsSchema = t.Object(
  {
    Date: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    Days: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    StorageClass: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  },
  { description: 'A rule for when objects transition to specific storage classes.' },
)

export const AwsS3BucketBucketLifecycleConfigurationRulesTransitionsListSchema = t.Array(
  AwsS3BucketBucketLifecycleConfigurationRulesTransitionsDetailsSchema,
)

export const AwsS3BucketBucketLifecycleConfigurationRulesDetailsSchema = t.Object(
  {
    AbortIncompleteMultipartUpload: t.Optional(
      t.Intersect([
        AwsS3BucketBucketLifecycleConfigurationRulesAbortIncompleteMultipartUploadDetailsSchema,
        t.Unknown(),
      ]),
    ),
    ExpirationDate: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    ExpirationInDays: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    ExpiredObjectDeleteMarker: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    Filter: t.Optional(
      t.Intersect([AwsS3BucketBucketLifecycleConfigurationRulesFilterDetailsSchema, t.Unknown()]),
    ),
    ID: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    NoncurrentVersionExpirationInDays: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    NoncurrentVersionTransitions: t.Optional(
      t.Intersect([
        AwsS3BucketBucketLifecycleConfigurationRulesNoncurrentVersionTransitionsListSchema,
        t.Unknown(),
      ]),
    ),
    Prefix: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    Transitions: t.Optional(
      t.Intersect([AwsS3BucketBucketLifecycleConfigurationRulesTransitionsListSchema, t.Unknown()]),
    ),
  },
  { description: 'Configuration for a lifecycle rule.' },
)

export const AwsS3BucketBucketLifecycleConfigurationRulesListSchema = t.Array(
  AwsS3BucketBucketLifecycleConfigurationRulesDetailsSchema,
)

export const AwsS3BucketBucketLifecycleConfigurationDetailsSchema = t.Object(
  {
    Rules: t.Optional(
      t.Intersect([AwsS3BucketBucketLifecycleConfigurationRulesListSchema, t.Unknown()]),
    ),
  },
  { description: 'The lifecycle configuration for the objects in the S3 bucket.' },
)

export const AwsS3AccountPublicAccessBlockDetailsSchema = t.Object(
  {
    BlockPublicAcls: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    BlockPublicPolicy: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    IgnorePublicAcls: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    RestrictPublicBuckets: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  {
    description:
      'provides information about the Amazon S3 Public Access Block configuration for accounts.',
  },
)

export const AwsS3BucketLoggingConfigurationSchema = t.Object(
  {
    DestinationBucketName: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    LogFilePrefix: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  },
  { description: 'Information about logging for the S3 bucket' },
)

export const AwsS3BucketWebsiteConfigurationRedirectToSchema = t.Object(
  {
    Hostname: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    Protocol: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  },
  { description: 'The redirect behavior for requests to the website.' },
)

export const AwsS3BucketWebsiteConfigurationRoutingRuleConditionSchema = t.Object(
  {
    HttpErrorCodeReturnedEquals: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    KeyPrefixEquals: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  },
  { description: 'The condition that must be met in order to apply the routing rule.' },
)

export const AwsS3BucketWebsiteConfigurationRoutingRuleRedirectSchema = t.Object(
  {
    Hostname: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    HttpRedirectCode: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    Protocol: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    ReplaceKeyPrefixWith: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    ReplaceKeyWith: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  },
  {
    description:
      'The rules to redirect the request if the condition in <code>Condition</code> is met.',
  },
)

export const AwsS3BucketWebsiteConfigurationRoutingRuleSchema = t.Object(
  {
    Condition: t.Optional(
      t.Intersect([AwsS3BucketWebsiteConfigurationRoutingRuleConditionSchema, t.Unknown()]),
    ),
    Redirect: t.Optional(
      t.Intersect([AwsS3BucketWebsiteConfigurationRoutingRuleRedirectSchema, t.Unknown()]),
    ),
  },
  { description: 'A rule for redirecting requests to the website.' },
)

export const AwsS3BucketWebsiteConfigurationRoutingRulesSchema = t.Array(
  AwsS3BucketWebsiteConfigurationRoutingRuleSchema,
)

export const AwsS3BucketWebsiteConfigurationSchema = t.Object(
  {
    ErrorDocument: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    IndexDocumentSuffix: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    RedirectAllRequestsTo: t.Optional(
      t.Intersect([AwsS3BucketWebsiteConfigurationRedirectToSchema, t.Unknown()]),
    ),
    RoutingRules: t.Optional(
      t.Intersect([AwsS3BucketWebsiteConfigurationRoutingRulesSchema, t.Unknown()]),
    ),
  },
  { description: 'Website parameters for the S3 bucket.' },
)

export const AwsS3BucketNotificationConfigurationEventsSchema = t.Array(NonEmptyStringSchema)

export const AwsS3BucketNotificationConfigurationS3KeyFilterRuleNameSchema = t.UnionEnum(
  ['Prefix', 'Suffix'],
  { default: undefined },
)

export const AwsS3BucketNotificationConfigurationS3KeyFilterRuleSchema = t.Object(
  {
    Name: t.Optional(
      t.Intersect([AwsS3BucketNotificationConfigurationS3KeyFilterRuleNameSchema, t.Unknown()]),
    ),
    Value: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  },
  { description: 'Details for a filter rule.' },
)

export const AwsS3BucketNotificationConfigurationS3KeyFilterRulesSchema = t.Array(
  AwsS3BucketNotificationConfigurationS3KeyFilterRuleSchema,
)

export const AwsS3BucketNotificationConfigurationS3KeyFilterSchema = t.Object(
  {
    FilterRules: t.Optional(
      t.Intersect([AwsS3BucketNotificationConfigurationS3KeyFilterRulesSchema, t.Unknown()]),
    ),
  },
  { description: 'Details for an Amazon S3 filter.' },
)

export const AwsS3BucketNotificationConfigurationFilterSchema = t.Object(
  {
    S3KeyFilter: t.Optional(
      t.Intersect([AwsS3BucketNotificationConfigurationS3KeyFilterSchema, t.Unknown()]),
    ),
  },
  {
    description:
      'Filtering information for the notifications. The filtering is based on Amazon S3 key names.',
  },
)

export const AwsS3BucketNotificationConfigurationDetailSchema = t.Object(
  {
    Events: t.Optional(
      t.Intersect([AwsS3BucketNotificationConfigurationEventsSchema, t.Unknown()]),
    ),
    Filter: t.Optional(
      t.Intersect([AwsS3BucketNotificationConfigurationFilterSchema, t.Unknown()]),
    ),
    Destination: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    Type: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  },
  { description: 'Details for an S3 bucket notification configuration.' },
)

export const AwsS3BucketNotificationConfigurationDetailsSchema = t.Array(
  AwsS3BucketNotificationConfigurationDetailSchema,
)

export const AwsS3BucketNotificationConfigurationSchema = t.Object(
  {
    Configurations: t.Optional(
      t.Intersect([AwsS3BucketNotificationConfigurationDetailsSchema, t.Unknown()]),
    ),
  },
  { description: 'The notification configuration for the S3 bucket.' },
)

export const AwsS3BucketBucketVersioningConfigurationSchema = t.Object(
  {
    IsMfaDeleteEnabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  },
  { description: 'Describes the versioning state of an S3 bucket.' },
)

export const AwsS3BucketObjectLockConfigurationRuleDefaultRetentionDetailsSchema = t.Object(
  {
    Days: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    Mode: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    Years: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
  },
  {
    description:
      ' The default S3 Object Lock retention mode and period that you want to apply to new objects placed in the specified Amazon S3 bucket. ',
  },
)

export const AwsS3BucketObjectLockConfigurationRuleDetailsSchema = t.Object(
  {
    DefaultRetention: t.Optional(
      t.Intersect([
        AwsS3BucketObjectLockConfigurationRuleDefaultRetentionDetailsSchema,
        t.Unknown(),
      ]),
    ),
  },
  {
    description:
      ' Specifies the S3 Object Lock rule for the specified object. In Amazon S3, Object Lock can help prevent objects from being deleted or overwritten for a fixed amount of time or indefinitely. ',
  },
)

export const AwsS3BucketObjectLockConfigurationSchema = t.Object(
  {
    ObjectLockEnabled: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    Rule: t.Optional(
      t.Intersect([AwsS3BucketObjectLockConfigurationRuleDetailsSchema, t.Unknown()]),
    ),
  },
  {
    description:
      ' The container element for S3 Object Lock configuration parameters. In Amazon S3, Object Lock can help prevent objects from being deleted or overwritten for a fixed amount of time or indefinitely. ',
  },
)

export const AwsS3BucketDetailsSchema = t.Object(
  {
    OwnerId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    OwnerName: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    OwnerAccountId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    CreatedAt: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    ServerSideEncryptionConfiguration: t.Optional(
      t.Intersect([AwsS3BucketServerSideEncryptionConfigurationSchema, t.Unknown()]),
    ),
    BucketLifecycleConfiguration: t.Optional(
      t.Intersect([AwsS3BucketBucketLifecycleConfigurationDetailsSchema, t.Unknown()]),
    ),
    PublicAccessBlockConfiguration: t.Optional(
      t.Intersect([AwsS3AccountPublicAccessBlockDetailsSchema, t.Unknown()]),
    ),
    AccessControlList: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    BucketLoggingConfiguration: t.Optional(
      t.Intersect([AwsS3BucketLoggingConfigurationSchema, t.Unknown()]),
    ),
    BucketWebsiteConfiguration: t.Optional(
      t.Intersect([AwsS3BucketWebsiteConfigurationSchema, t.Unknown()]),
    ),
    BucketNotificationConfiguration: t.Optional(
      t.Intersect([AwsS3BucketNotificationConfigurationSchema, t.Unknown()]),
    ),
    BucketVersioningConfiguration: t.Optional(
      t.Intersect([AwsS3BucketBucketVersioningConfigurationSchema, t.Unknown()]),
    ),
    ObjectLockConfiguration: t.Optional(
      t.Intersect([AwsS3BucketObjectLockConfigurationSchema, t.Unknown()]),
    ),
  },
  { description: 'The details of an Amazon S3 bucket.' },
)

export const AwsS3ObjectDetailsSchema = t.Object(
  {
    LastModified: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    ETag: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    VersionId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    ContentType: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    ServerSideEncryption: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    SSEKMSKeyId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  },
  { description: 'Details about an Amazon S3 object.' },
)

export const AwsSecretsManagerSecretRotationRulesSchema = t.Object(
  { AutomaticallyAfterDays: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])) },
  { description: 'Defines the rotation schedule for the secret.' },
)

export const AwsSecretsManagerSecretDetailsSchema = t.Object(
  {
    RotationRules: t.Optional(
      t.Intersect([AwsSecretsManagerSecretRotationRulesSchema, t.Unknown()]),
    ),
    RotationOccurredWithinFrequency: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    KmsKeyId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    RotationEnabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    RotationLambdaArn: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    Deleted: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  },
  { description: 'Details about an Secrets Manager secret.' },
)

export const AwsIamAccessKeyStatusSchema = t.UnionEnum(['Active', 'Inactive'], {
  default: undefined,
})

export const AwsIamAccessKeySessionContextAttributesSchema = t.Object(
  {
    MfaAuthenticated: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    CreationDate: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  },
  { description: 'Attributes of the session that the key was used for.' },
)

export const AwsIamAccessKeySessionContextSessionIssuerSchema = t.Object(
  {
    Type: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    PrincipalId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    Arn: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    AccountId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    UserName: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  },
  { description: 'Information about the entity that created the session.' },
)

export const AwsIamAccessKeySessionContextSchema = t.Object(
  {
    Attributes: t.Optional(
      t.Intersect([AwsIamAccessKeySessionContextAttributesSchema, t.Unknown()]),
    ),
    SessionIssuer: t.Optional(
      t.Intersect([AwsIamAccessKeySessionContextSessionIssuerSchema, t.Unknown()]),
    ),
  },
  { description: 'Provides information about the session that the key was used for.' },
)

export const AwsIamAccessKeyDetailsSchema = t.Object(
  {
    UserName: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([AwsIamAccessKeyStatusSchema, t.Unknown()])),
    CreatedAt: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    PrincipalId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    PrincipalType: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    PrincipalName: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    AccountId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    AccessKeyId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    SessionContext: t.Optional(t.Intersect([AwsIamAccessKeySessionContextSchema, t.Unknown()])),
  },
  { description: 'IAM access key details related to a finding.' },
)

export const AwsIamAttachedManagedPolicySchema = t.Object(
  {
    PolicyName: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    PolicyArn: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  },
  { description: 'A managed policy that is attached to an IAM principal.' },
)

export const AwsIamAttachedManagedPolicyListSchema = t.Array(AwsIamAttachedManagedPolicySchema)

export const AwsIamPermissionsBoundarySchema = t.Object(
  {
    PermissionsBoundaryArn: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    PermissionsBoundaryType: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  },
  {
    description:
      'Information about the policy used to set the permissions boundary for an IAM principal.',
  },
)

export const AwsIamUserPolicySchema = t.Object(
  { PolicyName: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])) },
  { description: 'Information about an inline policy that is embedded in the user.' },
)

export const AwsIamUserPolicyListSchema = t.Array(AwsIamUserPolicySchema)

export const AwsIamUserDetailsSchema = t.Object(
  {
    AttachedManagedPolicies: t.Optional(
      t.Intersect([AwsIamAttachedManagedPolicyListSchema, t.Unknown()]),
    ),
    CreateDate: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    GroupList: t.Optional(t.Intersect([StringListSchema, t.Unknown()])),
    Path: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    PermissionsBoundary: t.Optional(t.Intersect([AwsIamPermissionsBoundarySchema, t.Unknown()])),
    UserId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    UserName: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    UserPolicyList: t.Optional(t.Intersect([AwsIamUserPolicyListSchema, t.Unknown()])),
  },
  { description: 'Information about an IAM user.' },
)

export const AwsIamPolicyVersionSchema = t.Object(
  {
    VersionId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    IsDefaultVersion: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    CreateDate: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  },
  { description: 'A version of an IAM policy.' },
)

export const AwsIamPolicyVersionListSchema = t.Array(AwsIamPolicyVersionSchema)

export const AwsIamPolicyDetailsSchema = t.Object(
  {
    AttachmentCount: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    CreateDate: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    DefaultVersionId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    IsAttachable: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    Path: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    PermissionsBoundaryUsageCount: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    PolicyId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    PolicyName: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    PolicyVersionList: t.Optional(t.Intersect([AwsIamPolicyVersionListSchema, t.Unknown()])),
    UpdateDate: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  },
  { description: 'Represents an IAM permissions policy.' },
)

export const AwsApiGatewayV2RouteSettingsSchema = t.Object(
  {
    DetailedMetricsEnabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    LoggingLevel: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    DataTraceEnabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    ThrottlingBurstLimit: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    ThrottlingRateLimit: t.Optional(t.Intersect([DoubleSchema, t.Unknown()])),
  },
  { description: 'Contains route settings for a stage.' },
)

export const AwsApiGatewayAccessLogSettingsSchema = t.Object(
  {
    Format: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    DestinationArn: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  },
  { description: 'Contains information about settings for logging access for the stage.' },
)

export const AwsApiGatewayV2StageDetailsSchema = t.Object(
  {
    ClientCertificateId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    CreatedDate: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    DefaultRouteSettings: t.Optional(
      t.Intersect([AwsApiGatewayV2RouteSettingsSchema, t.Unknown()]),
    ),
    DeploymentId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    LastUpdatedDate: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    RouteSettings: t.Optional(t.Intersect([AwsApiGatewayV2RouteSettingsSchema, t.Unknown()])),
    StageName: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    StageVariables: t.Optional(t.Intersect([FieldMapSchema, t.Unknown()])),
    AccessLogSettings: t.Optional(t.Intersect([AwsApiGatewayAccessLogSettingsSchema, t.Unknown()])),
    AutoDeploy: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    LastDeploymentStatusMessage: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    ApiGatewayManaged: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { description: 'Contains information about a version 2 stage for Amazon API Gateway.' },
)

export const AwsCorsConfigurationSchema = t.Object(
  {
    AllowOrigins: t.Optional(t.Intersect([NonEmptyStringListSchema, t.Unknown()])),
    AllowCredentials: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    ExposeHeaders: t.Optional(t.Intersect([NonEmptyStringListSchema, t.Unknown()])),
    MaxAge: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    AllowMethods: t.Optional(t.Intersect([NonEmptyStringListSchema, t.Unknown()])),
    AllowHeaders: t.Optional(t.Intersect([NonEmptyStringListSchema, t.Unknown()])),
  },
  {
    description:
      'Contains the cross-origin resource sharing (CORS) configuration for the API. CORS is only supported for HTTP APIs.',
  },
)

export const AwsApiGatewayV2ApiDetailsSchema = t.Object(
  {
    ApiEndpoint: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    ApiId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    ApiKeySelectionExpression: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    CreatedDate: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    Version: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    ProtocolType: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    RouteSelectionExpression: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    CorsConfiguration: t.Optional(t.Intersect([AwsCorsConfigurationSchema, t.Unknown()])),
  },
  { description: 'Contains information about a version 2 API in Amazon API Gateway.' },
)

export const AwsDynamoDbTableAttributeDefinitionSchema = t.Object(
  {
    AttributeName: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    AttributeType: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  },
  { description: 'Contains a definition of an attribute for the table.' },
)

export const AwsDynamoDbTableAttributeDefinitionListSchema = t.Array(
  AwsDynamoDbTableAttributeDefinitionSchema,
)

export const AwsDynamoDbTableBillingModeSummarySchema = t.Object(
  {
    BillingMode: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    LastUpdateToPayPerRequestDateTime: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  },
  { description: 'Provides information about the billing for read/write capacity on the table.' },
)

export const SizeBytesSchema = t.Integer({ maximum: 9007199254740991 })

export const AwsDynamoDbTableKeySchemaSchema = t.Object(
  {
    AttributeName: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    KeyType: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  },
  {
    description:
      'A component of the key schema for the DynamoDB table, a global secondary index, or a local secondary index.',
  },
)

export const AwsDynamoDbTableKeySchemaListSchema = t.Array(AwsDynamoDbTableKeySchemaSchema)

export const AwsDynamoDbTableProjectionSchema = t.Object(
  {
    NonKeyAttributes: t.Optional(t.Intersect([StringListSchema, t.Unknown()])),
    ProjectionType: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  },
  {
    description:
      'For global and local secondary indexes, identifies the attributes that are copied from the table into the index.',
  },
)

export const AwsDynamoDbTableProvisionedThroughputSchema = t.Object(
  {
    LastDecreaseDateTime: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    LastIncreaseDateTime: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    NumberOfDecreasesToday: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    ReadCapacityUnits: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    WriteCapacityUnits: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
  },
  {
    description:
      'Information about the provisioned throughput for the table or for a global secondary index.',
  },
)

export const AwsDynamoDbTableGlobalSecondaryIndexSchema = t.Object(
  {
    Backfilling: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    IndexArn: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    IndexName: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    IndexSizeBytes: t.Optional(t.Intersect([SizeBytesSchema, t.Unknown()])),
    IndexStatus: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    ItemCount: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    KeySchema: t.Optional(t.Intersect([AwsDynamoDbTableKeySchemaListSchema, t.Unknown()])),
    Projection: t.Optional(t.Intersect([AwsDynamoDbTableProjectionSchema, t.Unknown()])),
    ProvisionedThroughput: t.Optional(
      t.Intersect([AwsDynamoDbTableProvisionedThroughputSchema, t.Unknown()]),
    ),
  },
  { description: 'Information abut a global secondary index for the table.' },
)

export const AwsDynamoDbTableGlobalSecondaryIndexListSchema = t.Array(
  AwsDynamoDbTableGlobalSecondaryIndexSchema,
)

export const AwsDynamoDbTableLocalSecondaryIndexSchema = t.Object(
  {
    IndexArn: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    IndexName: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    KeySchema: t.Optional(t.Intersect([AwsDynamoDbTableKeySchemaListSchema, t.Unknown()])),
    Projection: t.Optional(t.Intersect([AwsDynamoDbTableProjectionSchema, t.Unknown()])),
  },
  { description: 'Information about a local secondary index for a DynamoDB table.' },
)

export const AwsDynamoDbTableLocalSecondaryIndexListSchema = t.Array(
  AwsDynamoDbTableLocalSecondaryIndexSchema,
)

export const AwsDynamoDbTableProvisionedThroughputOverrideSchema = t.Object(
  { ReadCapacityUnits: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])) },
  { description: 'Replica-specific configuration for the provisioned throughput.' },
)

export const AwsDynamoDbTableReplicaGlobalSecondaryIndexSchema = t.Object(
  {
    IndexName: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    ProvisionedThroughputOverride: t.Optional(
      t.Intersect([AwsDynamoDbTableProvisionedThroughputOverrideSchema, t.Unknown()]),
    ),
  },
  { description: 'Information about a global secondary index for a DynamoDB table replica.' },
)

export const AwsDynamoDbTableReplicaGlobalSecondaryIndexListSchema = t.Array(
  AwsDynamoDbTableReplicaGlobalSecondaryIndexSchema,
)

export const AwsDynamoDbTableReplicaSchema = t.Object(
  {
    GlobalSecondaryIndexes: t.Optional(
      t.Intersect([AwsDynamoDbTableReplicaGlobalSecondaryIndexListSchema, t.Unknown()]),
    ),
    KmsMasterKeyId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    ProvisionedThroughputOverride: t.Optional(
      t.Intersect([AwsDynamoDbTableProvisionedThroughputOverrideSchema, t.Unknown()]),
    ),
    RegionName: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    ReplicaStatus: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    ReplicaStatusDescription: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  },
  { description: 'Information about a replica of a DynamoDB table.' },
)

export const AwsDynamoDbTableReplicaListSchema = t.Array(AwsDynamoDbTableReplicaSchema)

export const AwsDynamoDbTableRestoreSummarySchema = t.Object(
  {
    SourceBackupArn: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    SourceTableArn: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    RestoreDateTime: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    RestoreInProgress: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { description: 'Information about the restore for the table.' },
)

export const AwsDynamoDbTableSseDescriptionSchema = t.Object(
  {
    InaccessibleEncryptionDateTime: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    SseType: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    KmsMasterKeyArn: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  },
  { description: 'Information about the server-side encryption for the table.' },
)

export const AwsDynamoDbTableStreamSpecificationSchema = t.Object(
  {
    StreamEnabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    StreamViewType: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  },
  { description: 'The current DynamoDB Streams configuration for the table.' },
)

export const AwsDynamoDbTableDetailsSchema = t.Object(
  {
    AttributeDefinitions: t.Optional(
      t.Intersect([AwsDynamoDbTableAttributeDefinitionListSchema, t.Unknown()]),
    ),
    BillingModeSummary: t.Optional(
      t.Intersect([AwsDynamoDbTableBillingModeSummarySchema, t.Unknown()]),
    ),
    CreationDateTime: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    GlobalSecondaryIndexes: t.Optional(
      t.Intersect([AwsDynamoDbTableGlobalSecondaryIndexListSchema, t.Unknown()]),
    ),
    GlobalTableVersion: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    ItemCount: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    KeySchema: t.Optional(t.Intersect([AwsDynamoDbTableKeySchemaListSchema, t.Unknown()])),
    LatestStreamArn: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    LatestStreamLabel: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    LocalSecondaryIndexes: t.Optional(
      t.Intersect([AwsDynamoDbTableLocalSecondaryIndexListSchema, t.Unknown()]),
    ),
    ProvisionedThroughput: t.Optional(
      t.Intersect([AwsDynamoDbTableProvisionedThroughputSchema, t.Unknown()]),
    ),
    Replicas: t.Optional(t.Intersect([AwsDynamoDbTableReplicaListSchema, t.Unknown()])),
    RestoreSummary: t.Optional(t.Intersect([AwsDynamoDbTableRestoreSummarySchema, t.Unknown()])),
    SseDescription: t.Optional(t.Intersect([AwsDynamoDbTableSseDescriptionSchema, t.Unknown()])),
    StreamSpecification: t.Optional(
      t.Intersect([AwsDynamoDbTableStreamSpecificationSchema, t.Unknown()]),
    ),
    TableId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    TableName: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    TableSizeBytes: t.Optional(t.Intersect([SizeBytesSchema, t.Unknown()])),
    TableStatus: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  },
  { description: 'Provides details about a DynamoDB table.' },
)

export const AwsApiGatewayMethodSettingsSchema = t.Object(
  {
    MetricsEnabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    LoggingLevel: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    DataTraceEnabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    ThrottlingBurstLimit: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    ThrottlingRateLimit: t.Optional(t.Intersect([DoubleSchema, t.Unknown()])),
    CachingEnabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    CacheTtlInSeconds: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    CacheDataEncrypted: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    RequireAuthorizationForCacheControl: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    UnauthorizedCacheControlHeaderStrategy: t.Optional(
      t.Intersect([NonEmptyStringSchema, t.Unknown()]),
    ),
    HttpMethod: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    ResourcePath: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  },
  { description: 'Defines settings for a method for the stage.' },
)

export const AwsApiGatewayMethodSettingsListSchema = t.Array(AwsApiGatewayMethodSettingsSchema)

export const AwsApiGatewayCanarySettingsSchema = t.Object(
  {
    PercentTraffic: t.Optional(t.Intersect([DoubleSchema, t.Unknown()])),
    DeploymentId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    StageVariableOverrides: t.Optional(t.Intersect([FieldMapSchema, t.Unknown()])),
    UseStageCache: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { description: 'Contains information about settings for canary deployment in the stage.' },
)

export const AwsApiGatewayStageDetailsSchema = t.Object(
  {
    DeploymentId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    ClientCertificateId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    StageName: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    CacheClusterEnabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    CacheClusterSize: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    CacheClusterStatus: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    MethodSettings: t.Optional(t.Intersect([AwsApiGatewayMethodSettingsListSchema, t.Unknown()])),
    Variables: t.Optional(t.Intersect([FieldMapSchema, t.Unknown()])),
    DocumentationVersion: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    AccessLogSettings: t.Optional(t.Intersect([AwsApiGatewayAccessLogSettingsSchema, t.Unknown()])),
    CanarySettings: t.Optional(t.Intersect([AwsApiGatewayCanarySettingsSchema, t.Unknown()])),
    TracingEnabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    CreatedDate: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    LastUpdatedDate: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    WebAclArn: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  },
  { description: 'Provides information about a version 1 Amazon API Gateway stage.' },
)

export const AwsApiGatewayEndpointConfigurationSchema = t.Object(
  { Types: t.Optional(t.Intersect([NonEmptyStringListSchema, t.Unknown()])) },
  { description: 'Contains information about the endpoints for the API.' },
)

export const AwsApiGatewayRestApiDetailsSchema = t.Object(
  {
    Id: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    CreatedDate: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    Version: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    BinaryMediaTypes: t.Optional(t.Intersect([NonEmptyStringListSchema, t.Unknown()])),
    MinimumCompressionSize: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    ApiKeySource: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    EndpointConfiguration: t.Optional(
      t.Intersect([AwsApiGatewayEndpointConfigurationSchema, t.Unknown()]),
    ),
  },
  { description: 'Contains information about a REST API in version 1 of Amazon API Gateway.' },
)

export const AwsCloudTrailTrailDetailsSchema = t.Object(
  {
    CloudWatchLogsLogGroupArn: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    CloudWatchLogsRoleArn: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    HasCustomEventSelectors: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    HomeRegion: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    IncludeGlobalServiceEvents: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    IsMultiRegionTrail: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    IsOrganizationTrail: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    KmsKeyId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    LogFileValidationEnabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    S3BucketName: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    S3KeyPrefix: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    SnsTopicArn: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    SnsTopicName: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    TrailArn: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  },
  { description: 'Provides details about a CloudTrail trail.' },
)

export const AwsSsmComplianceSummarySchema = t.Object(
  {
    Status: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    CompliantCriticalCount: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    CompliantHighCount: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    CompliantMediumCount: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    ExecutionType: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    NonCompliantCriticalCount: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    CompliantInformationalCount: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    NonCompliantInformationalCount: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    CompliantUnspecifiedCount: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    NonCompliantLowCount: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    NonCompliantHighCount: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    CompliantLowCount: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    ComplianceType: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    PatchBaselineId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    OverallSeverity: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    NonCompliantMediumCount: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    NonCompliantUnspecifiedCount: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    PatchGroup: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  },
  { description: 'Provides the details about the compliance status for a patch.' },
)

export const AwsSsmPatchSchema = t.Object(
  { ComplianceSummary: t.Optional(t.Intersect([AwsSsmComplianceSummarySchema, t.Unknown()])) },
  { description: 'Provides details about the compliance for a patch.' },
)

export const AwsSsmPatchComplianceDetailsSchema = t.Object(
  { Patch: t.Optional(t.Intersect([AwsSsmPatchSchema, t.Unknown()])) },
  {
    description:
      'Provides information about the state of a patch on an instance based on the patch baseline that was used to patch the instance.',
  },
)

export const AwsCertificateManagerCertificateResourceRecordSchema = t.Object(
  {
    Name: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    Type: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    Value: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  },
  {
    description:
      'Provides details about the CNAME record that is added to the DNS database for domain validation.',
  },
)

export const AwsCertificateManagerCertificateDomainValidationOptionSchema = t.Object(
  {
    DomainName: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    ResourceRecord: t.Optional(
      t.Intersect([AwsCertificateManagerCertificateResourceRecordSchema, t.Unknown()]),
    ),
    ValidationDomain: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    ValidationEmails: t.Optional(t.Intersect([StringListSchema, t.Unknown()])),
    ValidationMethod: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    ValidationStatus: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Contains information about one of the following:</p> <ul> <li> <p>The initial validation of each domain name that occurs as a result of the <code>RequestCertificate</code> request</p> </li> <li> <p>The validation of each domain name in the certificate, as it pertains to Certificate Manager managed renewal</p> </li> </ul>',
  },
)

export const AwsCertificateManagerCertificateDomainValidationOptionsSchema = t.Array(
  AwsCertificateManagerCertificateDomainValidationOptionSchema,
)

export const AwsCertificateManagerCertificateExtendedKeyUsageSchema = t.Object(
  {
    Name: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    OId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  },
  { description: 'Contains information about an extended key usage X.509 v3 extension object.' },
)

export const AwsCertificateManagerCertificateExtendedKeyUsagesSchema = t.Array(
  AwsCertificateManagerCertificateExtendedKeyUsageSchema,
)

export const AwsCertificateManagerCertificateKeyUsageSchema = t.Object(
  { Name: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])) },
  { description: 'Contains information about a key usage X.509 v3 extension object.' },
)

export const AwsCertificateManagerCertificateKeyUsagesSchema = t.Array(
  AwsCertificateManagerCertificateKeyUsageSchema,
)

export const AwsCertificateManagerCertificateOptionsSchema = t.Object(
  {
    CertificateTransparencyLoggingPreference: t.Optional(
      t.Intersect([NonEmptyStringSchema, t.Unknown()]),
    ),
  },
  { description: 'Contains other options for the certificate.' },
)

export const AwsCertificateManagerCertificateRenewalSummarySchema = t.Object(
  {
    DomainValidationOptions: t.Optional(
      t.Intersect([AwsCertificateManagerCertificateDomainValidationOptionsSchema, t.Unknown()]),
    ),
    RenewalStatus: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    RenewalStatusReason: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    UpdatedAt: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  },
  {
    description:
      'Contains information about the Certificate Manager managed renewal for an <code>AMAZON_ISSUED</code> certificate.',
  },
)

export const AwsCertificateManagerCertificateDetailsSchema = t.Object(
  {
    CertificateAuthorityArn: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    CreatedAt: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    DomainName: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    DomainValidationOptions: t.Optional(
      t.Intersect([AwsCertificateManagerCertificateDomainValidationOptionsSchema, t.Unknown()]),
    ),
    ExtendedKeyUsages: t.Optional(
      t.Intersect([AwsCertificateManagerCertificateExtendedKeyUsagesSchema, t.Unknown()]),
    ),
    FailureReason: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    ImportedAt: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    InUseBy: t.Optional(t.Intersect([StringListSchema, t.Unknown()])),
    IssuedAt: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    Issuer: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    KeyAlgorithm: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    KeyUsages: t.Optional(
      t.Intersect([AwsCertificateManagerCertificateKeyUsagesSchema, t.Unknown()]),
    ),
    NotAfter: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    NotBefore: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    Options: t.Optional(t.Intersect([AwsCertificateManagerCertificateOptionsSchema, t.Unknown()])),
    RenewalEligibility: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    RenewalSummary: t.Optional(
      t.Intersect([AwsCertificateManagerCertificateRenewalSummarySchema, t.Unknown()]),
    ),
    Serial: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    SignatureAlgorithm: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    Subject: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    SubjectAlternativeNames: t.Optional(t.Intersect([StringListSchema, t.Unknown()])),
    Type: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  },
  { description: 'Provides details about an Certificate Manager certificate.' },
)

export const AwsRedshiftClusterClusterNodeSchema = t.Object(
  {
    NodeRole: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    PrivateIpAddress: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    PublicIpAddress: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  },
  { description: 'A node in an Amazon Redshift cluster.' },
)

export const AwsRedshiftClusterClusterNodesSchema = t.Array(AwsRedshiftClusterClusterNodeSchema)

export const AwsRedshiftClusterClusterParameterStatusSchema = t.Object(
  {
    ParameterName: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    ParameterApplyStatus: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    ParameterApplyErrorDescription: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  },
  {
    description:
      'The status of a parameter in a cluster parameter group for an Amazon Redshift cluster.',
  },
)

export const AwsRedshiftClusterClusterParameterStatusListSchema = t.Array(
  AwsRedshiftClusterClusterParameterStatusSchema,
)

export const AwsRedshiftClusterClusterParameterGroupSchema = t.Object(
  {
    ClusterParameterStatusList: t.Optional(
      t.Intersect([AwsRedshiftClusterClusterParameterStatusListSchema, t.Unknown()]),
    ),
    ParameterApplyStatus: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    ParameterGroupName: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  },
  { description: 'A cluster parameter group that is associated with an Amazon Redshift cluster.' },
)

export const AwsRedshiftClusterClusterParameterGroupsSchema = t.Array(
  AwsRedshiftClusterClusterParameterGroupSchema,
)

export const AwsRedshiftClusterClusterSecurityGroupSchema = t.Object(
  {
    ClusterSecurityGroupName: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  },
  { description: 'A security group that is associated with the cluster.' },
)

export const AwsRedshiftClusterClusterSecurityGroupsSchema = t.Array(
  AwsRedshiftClusterClusterSecurityGroupSchema,
)

export const AwsRedshiftClusterClusterSnapshotCopyStatusSchema = t.Object(
  {
    DestinationRegion: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    ManualSnapshotRetentionPeriod: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    RetentionPeriod: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    SnapshotCopyGrantName: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  },
  {
    description:
      'You can configure Amazon Redshift to copy snapshots for a cluster to another Amazon Web Services Region. This parameter provides information about a cross-Region snapshot copy.',
  },
)

export const AwsRedshiftClusterDeferredMaintenanceWindowSchema = t.Object(
  {
    DeferMaintenanceEndTime: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    DeferMaintenanceIdentifier: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    DeferMaintenanceStartTime: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  },
  {
    description:
      'A time windows during which maintenance was deferred for an Amazon Redshift cluster.',
  },
)

export const AwsRedshiftClusterDeferredMaintenanceWindowsSchema = t.Array(
  AwsRedshiftClusterDeferredMaintenanceWindowSchema,
)

export const AwsRedshiftClusterElasticIpStatusSchema = t.Object(
  {
    ElasticIp: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  },
  { description: 'The status of the elastic IP (EIP) address for an Amazon Redshift cluster.' },
)

export const AwsRedshiftClusterEndpointSchema = t.Object(
  {
    Address: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    Port: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
  },
  { description: 'The connection endpoint for an Amazon Redshift cluster.' },
)

export const AwsRedshiftClusterHsmStatusSchema = t.Object(
  {
    HsmClientCertificateIdentifier: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    HsmConfigurationIdentifier: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  },
  {
    description:
      'Information about whether an Amazon Redshift cluster finished applying any hardware changes to security module (HSM) settings that were specified in a modify cluster command.',
  },
)

export const AwsRedshiftClusterIamRoleSchema = t.Object(
  {
    ApplyStatus: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    IamRoleArn: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  },
  {
    description:
      'An IAM role that the cluster can use to access other Amazon Web Services services.',
  },
)

export const AwsRedshiftClusterIamRolesSchema = t.Array(AwsRedshiftClusterIamRoleSchema)

export const AwsRedshiftClusterPendingModifiedValuesSchema = t.Object(
  {
    AutomatedSnapshotRetentionPeriod: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    ClusterIdentifier: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    ClusterType: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    ClusterVersion: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    EncryptionType: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    EnhancedVpcRouting: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    MaintenanceTrackName: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    MasterUserPassword: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    NodeType: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    NumberOfNodes: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    PubliclyAccessible: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { description: 'Changes to the Amazon Redshift cluster that are currently pending.' },
)

export const AwsRedshiftClusterResizeInfoSchema = t.Object(
  {
    AllowCancelResize: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    ResizeType: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  },
  { description: 'Information about the resize operation for the cluster.' },
)

export const AwsRedshiftClusterRestoreStatusSchema = t.Object(
  {
    CurrentRestoreRateInMegaBytesPerSecond: t.Optional(t.Intersect([DoubleSchema, t.Unknown()])),
    ElapsedTimeInSeconds: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    EstimatedTimeToCompletionInSeconds: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    ProgressInMegaBytes: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    SnapshotSizeInMegaBytes: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  },
  {
    description:
      'Information about the status of a cluster restore action. It only applies if the cluster was created by restoring a snapshot.',
  },
)

export const AwsRedshiftClusterVpcSecurityGroupSchema = t.Object(
  {
    Status: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    VpcSecurityGroupId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  },
  { description: 'A VPC security group that the cluster belongs to, if the cluster is in a VPC.' },
)

export const AwsRedshiftClusterVpcSecurityGroupsSchema = t.Array(
  AwsRedshiftClusterVpcSecurityGroupSchema,
)

export const AwsRedshiftClusterLoggingStatusSchema = t.Object(
  {
    BucketName: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    LastFailureMessage: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    LastFailureTime: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    LastSuccessfulDeliveryTime: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    LoggingEnabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    S3KeyPrefix: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  },
  { description: 'Provides information about the logging status of the cluster.' },
)

export const AwsRedshiftClusterDetailsSchema = t.Object(
  {
    AllowVersionUpgrade: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    AutomatedSnapshotRetentionPeriod: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    AvailabilityZone: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    ClusterAvailabilityStatus: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    ClusterCreateTime: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    ClusterIdentifier: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    ClusterNodes: t.Optional(t.Intersect([AwsRedshiftClusterClusterNodesSchema, t.Unknown()])),
    ClusterParameterGroups: t.Optional(
      t.Intersect([AwsRedshiftClusterClusterParameterGroupsSchema, t.Unknown()]),
    ),
    ClusterPublicKey: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    ClusterRevisionNumber: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    ClusterSecurityGroups: t.Optional(
      t.Intersect([AwsRedshiftClusterClusterSecurityGroupsSchema, t.Unknown()]),
    ),
    ClusterSnapshotCopyStatus: t.Optional(
      t.Intersect([AwsRedshiftClusterClusterSnapshotCopyStatusSchema, t.Unknown()]),
    ),
    ClusterStatus: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    ClusterSubnetGroupName: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    ClusterVersion: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    DBName: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    DeferredMaintenanceWindows: t.Optional(
      t.Intersect([AwsRedshiftClusterDeferredMaintenanceWindowsSchema, t.Unknown()]),
    ),
    ElasticIpStatus: t.Optional(
      t.Intersect([AwsRedshiftClusterElasticIpStatusSchema, t.Unknown()]),
    ),
    ElasticResizeNumberOfNodeOptions: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    Encrypted: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    Endpoint: t.Optional(t.Intersect([AwsRedshiftClusterEndpointSchema, t.Unknown()])),
    EnhancedVpcRouting: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    ExpectedNextSnapshotScheduleTime: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    ExpectedNextSnapshotScheduleTimeStatus: t.Optional(
      t.Intersect([NonEmptyStringSchema, t.Unknown()]),
    ),
    HsmStatus: t.Optional(t.Intersect([AwsRedshiftClusterHsmStatusSchema, t.Unknown()])),
    IamRoles: t.Optional(t.Intersect([AwsRedshiftClusterIamRolesSchema, t.Unknown()])),
    KmsKeyId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    MaintenanceTrackName: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    ManualSnapshotRetentionPeriod: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    MasterUsername: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    NextMaintenanceWindowStartTime: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    NodeType: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    NumberOfNodes: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    PendingActions: t.Optional(t.Intersect([StringListSchema, t.Unknown()])),
    PendingModifiedValues: t.Optional(
      t.Intersect([AwsRedshiftClusterPendingModifiedValuesSchema, t.Unknown()]),
    ),
    PreferredMaintenanceWindow: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    PubliclyAccessible: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    ResizeInfo: t.Optional(t.Intersect([AwsRedshiftClusterResizeInfoSchema, t.Unknown()])),
    RestoreStatus: t.Optional(t.Intersect([AwsRedshiftClusterRestoreStatusSchema, t.Unknown()])),
    SnapshotScheduleIdentifier: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    SnapshotScheduleState: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    VpcId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    VpcSecurityGroups: t.Optional(
      t.Intersect([AwsRedshiftClusterVpcSecurityGroupsSchema, t.Unknown()]),
    ),
    LoggingStatus: t.Optional(t.Intersect([AwsRedshiftClusterLoggingStatusSchema, t.Unknown()])),
  },
  { description: 'Details about an Amazon Redshift cluster.' },
)

export const AwsElbLoadBalancerBackendServerDescriptionSchema = t.Object(
  {
    InstancePort: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    PolicyNames: t.Optional(t.Intersect([StringListSchema, t.Unknown()])),
  },
  {
    description:
      'Provides information about the configuration of an EC2 instance for the load balancer.',
  },
)

export const AwsElbLoadBalancerBackendServerDescriptionsSchema = t.Array(
  AwsElbLoadBalancerBackendServerDescriptionSchema,
)

export const AwsElbLoadBalancerHealthCheckSchema = t.Object(
  {
    HealthyThreshold: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    Interval: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    Target: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    Timeout: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    UnhealthyThreshold: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
  },
  {
    description:
      'Contains information about the health checks that are conducted on the load balancer.',
  },
)

export const AwsElbLoadBalancerInstanceSchema = t.Object(
  { InstanceId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])) },
  { description: 'Provides information about an EC2 instance for a load balancer.' },
)

export const AwsElbLoadBalancerInstancesSchema = t.Array(AwsElbLoadBalancerInstanceSchema)

export const AwsElbLoadBalancerListenerSchema = t.Object(
  {
    InstancePort: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    InstanceProtocol: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    LoadBalancerPort: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    Protocol: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    SslCertificateId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  },
  { description: 'Information about a load balancer listener.' },
)

export const AwsElbLoadBalancerListenerDescriptionSchema = t.Object(
  {
    Listener: t.Optional(t.Intersect([AwsElbLoadBalancerListenerSchema, t.Unknown()])),
    PolicyNames: t.Optional(t.Intersect([StringListSchema, t.Unknown()])),
  },
  { description: 'Lists the policies that are enabled for a load balancer listener.' },
)

export const AwsElbLoadBalancerListenerDescriptionsSchema = t.Array(
  AwsElbLoadBalancerListenerDescriptionSchema,
)

export const AwsElbLoadBalancerAccessLogSchema = t.Object(
  {
    EmitInterval: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    Enabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    S3BucketName: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    S3BucketPrefix: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  },
  { description: 'Contains information about the access log configuration for the load balancer.' },
)

export const AwsElbLoadBalancerConnectionDrainingSchema = t.Object(
  {
    Enabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    Timeout: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
  },
  {
    description:
      'Contains information about the connection draining configuration for the load balancer.',
  },
)

export const AwsElbLoadBalancerConnectionSettingsSchema = t.Object(
  { IdleTimeout: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])) },
  { description: 'Contains connection settings for the load balancer.' },
)

export const AwsElbLoadBalancerCrossZoneLoadBalancingSchema = t.Object(
  { Enabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])) },
  { description: 'Contains cross-zone load balancing settings for the load balancer.' },
)

export const AwsElbLoadBalancerAdditionalAttributeSchema = t.Object(
  {
    Key: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    Value: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  },
  { description: 'Provides information about additional attributes for the load balancer.' },
)

export const AwsElbLoadBalancerAdditionalAttributeListSchema = t.Array(
  AwsElbLoadBalancerAdditionalAttributeSchema,
)

export const AwsElbLoadBalancerAttributesSchema = t.Object(
  {
    AccessLog: t.Optional(t.Intersect([AwsElbLoadBalancerAccessLogSchema, t.Unknown()])),
    ConnectionDraining: t.Optional(
      t.Intersect([AwsElbLoadBalancerConnectionDrainingSchema, t.Unknown()]),
    ),
    ConnectionSettings: t.Optional(
      t.Intersect([AwsElbLoadBalancerConnectionSettingsSchema, t.Unknown()]),
    ),
    CrossZoneLoadBalancing: t.Optional(
      t.Intersect([AwsElbLoadBalancerCrossZoneLoadBalancingSchema, t.Unknown()]),
    ),
    AdditionalAttributes: t.Optional(
      t.Intersect([AwsElbLoadBalancerAdditionalAttributeListSchema, t.Unknown()]),
    ),
  },
  { description: 'Contains attributes for the load balancer.' },
)

export const AwsElbAppCookieStickinessPolicySchema = t.Object(
  {
    CookieName: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    PolicyName: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  },
  {
    description:
      'Contains information about a stickiness policy that was created using <code>CreateAppCookieStickinessPolicy</code>.',
  },
)

export const AwsElbAppCookieStickinessPoliciesSchema = t.Array(
  AwsElbAppCookieStickinessPolicySchema,
)

export const AwsElbLbCookieStickinessPolicySchema = t.Object(
  {
    CookieExpirationPeriod: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    PolicyName: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  },
  {
    description:
      'Contains information about a stickiness policy that was created using <code>CreateLBCookieStickinessPolicy</code>.',
  },
)

export const AwsElbLbCookieStickinessPoliciesSchema = t.Array(AwsElbLbCookieStickinessPolicySchema)

export const AwsElbLoadBalancerPoliciesSchema = t.Object(
  {
    AppCookieStickinessPolicies: t.Optional(
      t.Intersect([AwsElbAppCookieStickinessPoliciesSchema, t.Unknown()]),
    ),
    LbCookieStickinessPolicies: t.Optional(
      t.Intersect([AwsElbLbCookieStickinessPoliciesSchema, t.Unknown()]),
    ),
    OtherPolicies: t.Optional(t.Intersect([StringListSchema, t.Unknown()])),
  },
  { description: 'Contains information about the policies for a load balancer.' },
)

export const AwsElbLoadBalancerSourceSecurityGroupSchema = t.Object(
  {
    GroupName: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    OwnerAlias: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  },
  { description: 'Contains information about the security group for the load balancer.' },
)

export const AwsElbLoadBalancerDetailsSchema = t.Object(
  {
    AvailabilityZones: t.Optional(t.Intersect([StringListSchema, t.Unknown()])),
    BackendServerDescriptions: t.Optional(
      t.Intersect([AwsElbLoadBalancerBackendServerDescriptionsSchema, t.Unknown()]),
    ),
    CanonicalHostedZoneName: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    CanonicalHostedZoneNameID: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    CreatedTime: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    DnsName: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    HealthCheck: t.Optional(t.Intersect([AwsElbLoadBalancerHealthCheckSchema, t.Unknown()])),
    Instances: t.Optional(t.Intersect([AwsElbLoadBalancerInstancesSchema, t.Unknown()])),
    ListenerDescriptions: t.Optional(
      t.Intersect([AwsElbLoadBalancerListenerDescriptionsSchema, t.Unknown()]),
    ),
    LoadBalancerAttributes: t.Optional(
      t.Intersect([AwsElbLoadBalancerAttributesSchema, t.Unknown()]),
    ),
    LoadBalancerName: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    Policies: t.Optional(t.Intersect([AwsElbLoadBalancerPoliciesSchema, t.Unknown()])),
    Scheme: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    SecurityGroups: t.Optional(t.Intersect([StringListSchema, t.Unknown()])),
    SourceSecurityGroup: t.Optional(
      t.Intersect([AwsElbLoadBalancerSourceSecurityGroupSchema, t.Unknown()]),
    ),
    Subnets: t.Optional(t.Intersect([StringListSchema, t.Unknown()])),
    VpcId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  },
  { description: 'Contains details about a Classic Load Balancer.' },
)

export const AwsIamGroupPolicySchema = t.Object(
  { PolicyName: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])) },
  { description: 'A managed policy that is attached to the IAM group.' },
)

export const AwsIamGroupPolicyListSchema = t.Array(AwsIamGroupPolicySchema)

export const AwsIamGroupDetailsSchema = t.Object(
  {
    AttachedManagedPolicies: t.Optional(
      t.Intersect([AwsIamAttachedManagedPolicyListSchema, t.Unknown()]),
    ),
    CreateDate: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    GroupId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    GroupName: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    GroupPolicyList: t.Optional(t.Intersect([AwsIamGroupPolicyListSchema, t.Unknown()])),
    Path: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  },
  { description: 'Contains details about an IAM group.' },
)

export const AwsIamRoleAssumeRolePolicyDocumentSchema = t.String({
  pattern: '[\\u0009\\u000A\\u000D\\u0020-\\u007E\\u00A1-\\u00FF]+',
  minLength: 1,
  maxLength: 131072,
})

export const AwsIamInstanceProfileRoleSchema = t.Object(
  {
    Arn: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    AssumeRolePolicyDocument: t.Optional(
      t.Intersect([AwsIamRoleAssumeRolePolicyDocumentSchema, t.Unknown()]),
    ),
    CreateDate: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    Path: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    RoleId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    RoleName: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  },
  { description: 'Information about a role associated with an instance profile.' },
)

export const AwsIamInstanceProfileRolesSchema = t.Array(AwsIamInstanceProfileRoleSchema)

export const AwsIamInstanceProfileSchema = t.Object(
  {
    Arn: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    CreateDate: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    InstanceProfileId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    InstanceProfileName: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    Path: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    Roles: t.Optional(t.Intersect([AwsIamInstanceProfileRolesSchema, t.Unknown()])),
  },
  { description: 'Information about an instance profile.' },
)

export const AwsIamInstanceProfileListSchema = t.Array(AwsIamInstanceProfileSchema)

export const AwsIamRolePolicySchema = t.Object(
  { PolicyName: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])) },
  { description: 'An inline policy that is embedded in the role.' },
)

export const AwsIamRolePolicyListSchema = t.Array(AwsIamRolePolicySchema)

export const AwsIamRoleDetailsSchema = t.Object(
  {
    AssumeRolePolicyDocument: t.Optional(
      t.Intersect([AwsIamRoleAssumeRolePolicyDocumentSchema, t.Unknown()]),
    ),
    AttachedManagedPolicies: t.Optional(
      t.Intersect([AwsIamAttachedManagedPolicyListSchema, t.Unknown()]),
    ),
    CreateDate: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    InstanceProfileList: t.Optional(t.Intersect([AwsIamInstanceProfileListSchema, t.Unknown()])),
    PermissionsBoundary: t.Optional(AwsIamPermissionsBoundarySchema),
    RoleId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    RoleName: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    RolePolicyList: t.Optional(t.Intersect([AwsIamRolePolicyListSchema, t.Unknown()])),
    MaxSessionDuration: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    Path: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  },
  { description: "Contains information about an IAM role, including all of the role's policies." },
)

export const AwsKmsKeyDetailsSchema = t.Object(
  {
    AWSAccountId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    CreationDate: t.Optional(t.Intersect([DoubleSchema, t.Unknown()])),
    KeyId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    KeyManager: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    KeyState: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    Origin: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    KeyRotationStatus: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { description: 'Contains metadata about an KMS key.' },
)

export const AwsLambdaFunctionCodeSchema = t.Object(
  {
    S3Bucket: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    S3Key: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    S3ObjectVersion: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    ZipFile: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  },
  {
    description:
      'The code for the Lambda function. You can specify either an object in Amazon S3, or upload a deployment package directly.',
  },
)

export const AwsLambdaFunctionDeadLetterConfigSchema = t.Object(
  { TargetArn: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])) },
  { description: 'The dead-letter queue for failed asynchronous invocations.' },
)

export const AwsLambdaFunctionEnvironmentErrorSchema = t.Object(
  {
    ErrorCode: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    Message: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  },
  { description: 'Error messages for environment variables that could not be applied.' },
)

export const AwsLambdaFunctionEnvironmentSchema = t.Object(
  {
    Variables: t.Optional(t.Intersect([FieldMapSchema, t.Unknown()])),
    Error: t.Optional(t.Intersect([AwsLambdaFunctionEnvironmentErrorSchema, t.Unknown()])),
  },
  { description: "A function's environment variable settings." },
)

export const AwsLambdaFunctionLayerSchema = t.Object(
  {
    Arn: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    CodeSize: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
  },
  { description: 'An Lambda layer.' },
)

export const AwsLambdaFunctionLayerListSchema = t.Array(AwsLambdaFunctionLayerSchema)

export const AwsLambdaFunctionTracingConfigSchema = t.Object(
  { Mode: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])) },
  { description: "The function's X-Ray tracing configuration." },
)

export const AwsLambdaFunctionVpcConfigSchema = t.Object(
  {
    SecurityGroupIds: t.Optional(t.Intersect([NonEmptyStringListSchema, t.Unknown()])),
    SubnetIds: t.Optional(t.Intersect([NonEmptyStringListSchema, t.Unknown()])),
    VpcId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  },
  { description: 'The VPC security groups and subnets that are attached to a Lambda function.' },
)

export const AwsLambdaFunctionDetailsSchema = t.Object(
  {
    Code: t.Optional(t.Intersect([AwsLambdaFunctionCodeSchema, t.Unknown()])),
    CodeSha256: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    DeadLetterConfig: t.Optional(
      t.Intersect([AwsLambdaFunctionDeadLetterConfigSchema, t.Unknown()]),
    ),
    Environment: t.Optional(t.Intersect([AwsLambdaFunctionEnvironmentSchema, t.Unknown()])),
    FunctionName: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    Handler: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    KmsKeyArn: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    LastModified: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    Layers: t.Optional(t.Intersect([AwsLambdaFunctionLayerListSchema, t.Unknown()])),
    MasterArn: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    MemorySize: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    RevisionId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    Role: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    Runtime: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    Timeout: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    TracingConfig: t.Optional(t.Intersect([AwsLambdaFunctionTracingConfigSchema, t.Unknown()])),
    VpcConfig: t.Optional(t.Intersect([AwsLambdaFunctionVpcConfigSchema, t.Unknown()])),
    Version: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    Architectures: t.Optional(t.Intersect([NonEmptyStringListSchema, t.Unknown()])),
    PackageType: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  },
  { description: "Details about an Lambda function's configuration." },
)

export const AwsLambdaLayerVersionNumberSchema = t.Integer({ maximum: 9007199254740991 })

export const AwsLambdaLayerVersionDetailsSchema = t.Object(
  {
    Version: t.Optional(t.Intersect([AwsLambdaLayerVersionNumberSchema, t.Unknown()])),
    CompatibleRuntimes: t.Optional(t.Intersect([NonEmptyStringListSchema, t.Unknown()])),
    CreatedDate: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  },
  { description: 'Details about a Lambda layer version.' },
)

export const AwsRdsDbInstanceAssociatedRoleSchema = t.Object(
  {
    RoleArn: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    FeatureName: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  },
  { description: 'An IAM role associated with the DB instance.' },
)

export const AwsRdsDbInstanceAssociatedRolesSchema = t.Array(AwsRdsDbInstanceAssociatedRoleSchema)

export const AwsRdsDbInstanceEndpointSchema = t.Object(
  {
    Address: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    Port: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    HostedZoneId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  },
  { description: 'Specifies the connection endpoint.' },
)

export const AwsRdsDbInstanceVpcSecurityGroupSchema = t.Object(
  {
    VpcSecurityGroupId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  },
  { description: 'A VPC security groups that the DB instance belongs to.' },
)

export const AwsRdsDbInstanceVpcSecurityGroupsSchema = t.Array(
  AwsRdsDbInstanceVpcSecurityGroupSchema,
)

export const AwsRdsDbParameterGroupSchema = t.Object(
  {
    DbParameterGroupName: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    ParameterApplyStatus: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  },
  { description: 'Provides information about a parameter group for a DB instance.' },
)

export const AwsRdsDbParameterGroupsSchema = t.Array(AwsRdsDbParameterGroupSchema)

export const AwsRdsDbSubnetGroupSubnetAvailabilityZoneSchema = t.Object(
  { Name: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])) },
  { description: 'An Availability Zone for a subnet in a subnet group.' },
)

export const AwsRdsDbSubnetGroupSubnetSchema = t.Object(
  {
    SubnetIdentifier: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    SubnetAvailabilityZone: t.Optional(
      t.Intersect([AwsRdsDbSubnetGroupSubnetAvailabilityZoneSchema, t.Unknown()]),
    ),
    SubnetStatus: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  },
  { description: 'Information about a subnet in a subnet group.' },
)

export const AwsRdsDbSubnetGroupSubnetsSchema = t.Array(AwsRdsDbSubnetGroupSubnetSchema)

export const AwsRdsDbSubnetGroupSchema = t.Object(
  {
    DbSubnetGroupName: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    DbSubnetGroupDescription: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    VpcId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    SubnetGroupStatus: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    Subnets: t.Optional(t.Intersect([AwsRdsDbSubnetGroupSubnetsSchema, t.Unknown()])),
    DbSubnetGroupArn: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  },
  { description: 'Information about the subnet group for the database instance.' },
)

export const AwsRdsPendingCloudWatchLogsExportsSchema = t.Object(
  {
    LogTypesToEnable: t.Optional(t.Intersect([StringListSchema, t.Unknown()])),
    LogTypesToDisable: t.Optional(t.Intersect([StringListSchema, t.Unknown()])),
  },
  { description: 'Identifies the log types to enable and disable.' },
)

export const AwsRdsDbProcessorFeatureSchema = t.Object(
  {
    Name: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    Value: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  },
  { description: 'A processor feature.' },
)

export const AwsRdsDbProcessorFeaturesSchema = t.Array(AwsRdsDbProcessorFeatureSchema)

export const AwsRdsDbPendingModifiedValuesSchema = t.Object(
  {
    DbInstanceClass: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    AllocatedStorage: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    MasterUserPassword: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    Port: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    BackupRetentionPeriod: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    MultiAZ: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    EngineVersion: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    LicenseModel: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    Iops: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    DbInstanceIdentifier: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    StorageType: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    CaCertificateIdentifier: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    DbSubnetGroupName: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    PendingCloudWatchLogsExports: t.Optional(
      t.Intersect([AwsRdsPendingCloudWatchLogsExportsSchema, t.Unknown()]),
    ),
    ProcessorFeatures: t.Optional(t.Intersect([AwsRdsDbProcessorFeaturesSchema, t.Unknown()])),
  },
  { description: 'Changes to a DB instance that are currently pending.' },
)

export const AwsRdsDbOptionGroupMembershipSchema = t.Object(
  {
    OptionGroupName: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  },
  { description: 'An option group membership.' },
)

export const AwsRdsDbOptionGroupMembershipsSchema = t.Array(AwsRdsDbOptionGroupMembershipSchema)

export const AwsRdsDbStatusInfoSchema = t.Object(
  {
    StatusType: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    Normal: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    Message: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  },
  { description: 'Information about the status of a read replica.' },
)

export const AwsRdsDbStatusInfosSchema = t.Array(AwsRdsDbStatusInfoSchema)

export const AwsRdsDbDomainMembershipSchema = t.Object(
  {
    Domain: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    Fqdn: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    IamRoleName: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  },
  {
    description:
      'Information about an Active Directory domain membership record associated with the DB instance.',
  },
)

export const AwsRdsDbDomainMembershipsSchema = t.Array(AwsRdsDbDomainMembershipSchema)

export const AwsRdsDbInstanceDetailsSchema = t.Object(
  {
    AssociatedRoles: t.Optional(t.Intersect([AwsRdsDbInstanceAssociatedRolesSchema, t.Unknown()])),
    CACertificateIdentifier: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    DBClusterIdentifier: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    DBInstanceIdentifier: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    DBInstanceClass: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    DbInstancePort: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    DbiResourceId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    DBName: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    DeletionProtection: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    Endpoint: t.Optional(t.Intersect([AwsRdsDbInstanceEndpointSchema, t.Unknown()])),
    Engine: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    EngineVersion: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    IAMDatabaseAuthenticationEnabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    InstanceCreateTime: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    KmsKeyId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    PubliclyAccessible: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    StorageEncrypted: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    TdeCredentialArn: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    VpcSecurityGroups: t.Optional(
      t.Intersect([AwsRdsDbInstanceVpcSecurityGroupsSchema, t.Unknown()]),
    ),
    MultiAz: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    EnhancedMonitoringResourceArn: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    DbInstanceStatus: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    MasterUsername: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    AllocatedStorage: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    PreferredBackupWindow: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    BackupRetentionPeriod: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    DbSecurityGroups: t.Optional(t.Intersect([StringListSchema, t.Unknown()])),
    DbParameterGroups: t.Optional(t.Intersect([AwsRdsDbParameterGroupsSchema, t.Unknown()])),
    AvailabilityZone: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    DbSubnetGroup: t.Optional(t.Intersect([AwsRdsDbSubnetGroupSchema, t.Unknown()])),
    PreferredMaintenanceWindow: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    PendingModifiedValues: t.Optional(
      t.Intersect([AwsRdsDbPendingModifiedValuesSchema, t.Unknown()]),
    ),
    LatestRestorableTime: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    AutoMinorVersionUpgrade: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    ReadReplicaSourceDBInstanceIdentifier: t.Optional(
      t.Intersect([NonEmptyStringSchema, t.Unknown()]),
    ),
    ReadReplicaDBInstanceIdentifiers: t.Optional(t.Intersect([StringListSchema, t.Unknown()])),
    ReadReplicaDBClusterIdentifiers: t.Optional(t.Intersect([StringListSchema, t.Unknown()])),
    LicenseModel: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    Iops: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    OptionGroupMemberships: t.Optional(
      t.Intersect([AwsRdsDbOptionGroupMembershipsSchema, t.Unknown()]),
    ),
    CharacterSetName: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    SecondaryAvailabilityZone: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    StatusInfos: t.Optional(t.Intersect([AwsRdsDbStatusInfosSchema, t.Unknown()])),
    StorageType: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    DomainMemberships: t.Optional(t.Intersect([AwsRdsDbDomainMembershipsSchema, t.Unknown()])),
    CopyTagsToSnapshot: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    MonitoringInterval: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    MonitoringRoleArn: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    PromotionTier: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    Timezone: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    PerformanceInsightsEnabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    PerformanceInsightsKmsKeyId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    PerformanceInsightsRetentionPeriod: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    EnabledCloudWatchLogsExports: t.Optional(t.Intersect([StringListSchema, t.Unknown()])),
    ProcessorFeatures: t.Optional(t.Intersect([AwsRdsDbProcessorFeaturesSchema, t.Unknown()])),
    ListenerEndpoint: t.Optional(AwsRdsDbInstanceEndpointSchema),
    MaxAllocatedStorage: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
  },
  { description: 'Contains the details of an Amazon RDS DB instance.' },
)

export const AwsSnsTopicSubscriptionSchema = t.Object(
  {
    Endpoint: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    Protocol: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  },
  { description: 'A wrapper type for the attributes of an Amazon SNS subscription.' },
)

export const AwsSnsTopicSubscriptionListSchema = t.Array(AwsSnsTopicSubscriptionSchema)

export const AwsSnsTopicDetailsSchema = t.Object(
  {
    KmsMasterKeyId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    Subscription: t.Optional(t.Intersect([AwsSnsTopicSubscriptionListSchema, t.Unknown()])),
    TopicName: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    Owner: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    SqsSuccessFeedbackRoleArn: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    SqsFailureFeedbackRoleArn: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    ApplicationSuccessFeedbackRoleArn: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    FirehoseSuccessFeedbackRoleArn: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    FirehoseFailureFeedbackRoleArn: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    HttpSuccessFeedbackRoleArn: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    HttpFailureFeedbackRoleArn: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  },
  {
    description:
      'Provides information about an Amazon SNS topic to which notifications can be published.',
  },
)

export const AwsSqsQueueDetailsSchema = t.Object(
  {
    KmsDataKeyReusePeriodSeconds: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    KmsMasterKeyId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    QueueName: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    DeadLetterTargetArn: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  },
  { description: 'Data about a queue.' },
)

export const WafActionSchema = t.Object(
  { Type: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])) },
  {
    description:
      'Details about the action that CloudFront or WAF takes when a web request matches the conditions in the rule. ',
  },
)

export const WafExcludedRuleSchema = t.Object(
  { RuleId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])) },
  { description: 'Details about a rule to exclude from a rule group.' },
)

export const WafExcludedRuleListSchema = t.Array(WafExcludedRuleSchema)

export const WafOverrideActionSchema = t.Object(
  { Type: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])) },
  { description: 'Details about an override action for a rule.' },
)

export const AwsWafWebAclRuleSchema = t.Object(
  {
    Action: t.Optional(t.Intersect([WafActionSchema, t.Unknown()])),
    ExcludedRules: t.Optional(t.Intersect([WafExcludedRuleListSchema, t.Unknown()])),
    OverrideAction: t.Optional(t.Intersect([WafOverrideActionSchema, t.Unknown()])),
    Priority: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    RuleId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    Type: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  },
  { description: 'Details for a rule in an WAF web ACL.' },
)

export const AwsWafWebAclRuleListSchema = t.Array(AwsWafWebAclRuleSchema)

export const AwsWafWebAclDetailsSchema = t.Object(
  {
    Name: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    DefaultAction: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    Rules: t.Optional(t.Intersect([AwsWafWebAclRuleListSchema, t.Unknown()])),
    WebAclId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  },
  { description: 'Provides information about an WAF web access control list (web ACL).' },
)

export const AwsRdsDbSnapshotDetailsSchema = t.Object(
  {
    DbSnapshotIdentifier: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    DbInstanceIdentifier: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    SnapshotCreateTime: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    Engine: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    AllocatedStorage: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    Port: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    AvailabilityZone: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    VpcId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    InstanceCreateTime: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    MasterUsername: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    EngineVersion: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    LicenseModel: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    SnapshotType: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    Iops: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    OptionGroupName: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    PercentProgress: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    SourceRegion: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    SourceDbSnapshotIdentifier: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    StorageType: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    TdeCredentialArn: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    Encrypted: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    KmsKeyId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    Timezone: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    IamDatabaseAuthenticationEnabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    ProcessorFeatures: t.Optional(t.Intersect([AwsRdsDbProcessorFeaturesSchema, t.Unknown()])),
    DbiResourceId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  },
  { description: 'Provides details about an Amazon RDS DB cluster snapshot.' },
)

export const AwsRdsDbClusterSnapshotDetailsSchema = t.Object(
  {
    AvailabilityZones: t.Optional(t.Intersect([StringListSchema, t.Unknown()])),
    SnapshotCreateTime: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    Engine: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    AllocatedStorage: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    Port: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    VpcId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    ClusterCreateTime: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    MasterUsername: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    EngineVersion: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    LicenseModel: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    SnapshotType: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    PercentProgress: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    StorageEncrypted: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    KmsKeyId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    DbClusterIdentifier: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    DbClusterSnapshotIdentifier: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    IamDatabaseAuthenticationEnabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { description: 'Information about an Amazon RDS DB cluster snapshot.' },
)

export const AwsRdsDbClusterAssociatedRoleSchema = t.Object(
  {
    RoleArn: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  },
  { description: 'An IAM role that is associated with the Amazon RDS DB cluster.' },
)

export const AwsRdsDbClusterAssociatedRolesSchema = t.Array(AwsRdsDbClusterAssociatedRoleSchema)

export const AwsRdsDbClusterOptionGroupMembershipSchema = t.Object(
  {
    DbClusterOptionGroupName: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  },
  { description: 'Information about an option group membership for a DB cluster.' },
)

export const AwsRdsDbClusterOptionGroupMembershipsSchema = t.Array(
  AwsRdsDbClusterOptionGroupMembershipSchema,
)

export const AwsRdsDbClusterMemberSchema = t.Object(
  {
    IsClusterWriter: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    PromotionTier: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    DbInstanceIdentifier: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    DbClusterParameterGroupStatus: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  },
  { description: 'Information about an instance in the DB cluster.' },
)

export const AwsRdsDbClusterMembersSchema = t.Array(AwsRdsDbClusterMemberSchema)

export const AwsRdsDbClusterDetailsSchema = t.Object(
  {
    AllocatedStorage: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    AvailabilityZones: t.Optional(t.Intersect([StringListSchema, t.Unknown()])),
    BackupRetentionPeriod: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    DatabaseName: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    Endpoint: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    ReaderEndpoint: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    CustomEndpoints: t.Optional(t.Intersect([StringListSchema, t.Unknown()])),
    MultiAz: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    Engine: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    EngineVersion: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    Port: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    MasterUsername: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    PreferredBackupWindow: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    PreferredMaintenanceWindow: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    ReadReplicaIdentifiers: t.Optional(t.Intersect([StringListSchema, t.Unknown()])),
    VpcSecurityGroups: t.Optional(
      t.Intersect([AwsRdsDbInstanceVpcSecurityGroupsSchema, t.Unknown()]),
    ),
    HostedZoneId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    StorageEncrypted: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    KmsKeyId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    DbClusterResourceId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    AssociatedRoles: t.Optional(t.Intersect([AwsRdsDbClusterAssociatedRolesSchema, t.Unknown()])),
    ClusterCreateTime: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    EnabledCloudWatchLogsExports: t.Optional(t.Intersect([StringListSchema, t.Unknown()])),
    EngineMode: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    DeletionProtection: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    HttpEndpointEnabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    ActivityStreamStatus: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    CopyTagsToSnapshot: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    CrossAccountClone: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    DomainMemberships: t.Optional(t.Intersect([AwsRdsDbDomainMembershipsSchema, t.Unknown()])),
    DbClusterParameterGroup: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    DbSubnetGroup: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    DbClusterOptionGroupMemberships: t.Optional(
      t.Intersect([AwsRdsDbClusterOptionGroupMembershipsSchema, t.Unknown()]),
    ),
    DbClusterIdentifier: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    DbClusterMembers: t.Optional(t.Intersect([AwsRdsDbClusterMembersSchema, t.Unknown()])),
    IamDatabaseAuthenticationEnabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { description: 'Information about an Amazon RDS DB cluster.' },
)

export const AwsEcsClusterClusterSettingsDetailsSchema = t.Object(
  {
    Name: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    Value: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  },
  { description: 'Indicates whether to enable CloudWatch Container Insights for the ECS cluster.' },
)

export const AwsEcsClusterClusterSettingsListSchema = t.Array(
  AwsEcsClusterClusterSettingsDetailsSchema,
)

export const AwsEcsClusterConfigurationExecuteCommandConfigurationLogConfigurationDetailsSchema =
  t.Object(
    {
      CloudWatchEncryptionEnabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
      CloudWatchLogGroupName: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
      S3BucketName: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
      S3EncryptionEnabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
      S3KeyPrefix: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    },
    { description: 'The log configuration for the results of the run command actions.' },
  )

export const AwsEcsClusterConfigurationExecuteCommandConfigurationDetailsSchema = t.Object(
  {
    KmsKeyId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    LogConfiguration: t.Optional(
      t.Intersect([
        AwsEcsClusterConfigurationExecuteCommandConfigurationLogConfigurationDetailsSchema,
        t.Unknown(),
      ]),
    ),
    Logging: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  },
  { description: 'Contains the run command configuration for the cluster.' },
)

export const AwsEcsClusterConfigurationDetailsSchema = t.Object(
  {
    ExecuteCommandConfiguration: t.Optional(
      t.Intersect([
        AwsEcsClusterConfigurationExecuteCommandConfigurationDetailsSchema,
        t.Unknown(),
      ]),
    ),
  },
  { description: 'The run command configuration for the cluster.' },
)

export const AwsEcsClusterDefaultCapacityProviderStrategyDetailsSchema = t.Object(
  {
    Base: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    CapacityProvider: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    Weight: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
  },
  {
    description:
      'The default capacity provider strategy for the cluster. The default capacity provider strategy is used when services or tasks are run without a specified launch type or capacity provider strategy.',
  },
)

export const AwsEcsClusterDefaultCapacityProviderStrategyListSchema = t.Array(
  AwsEcsClusterDefaultCapacityProviderStrategyDetailsSchema,
)

export const AwsEcsClusterDetailsSchema = t.Object(
  {
    ClusterArn: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    ActiveServicesCount: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    CapacityProviders: t.Optional(t.Intersect([NonEmptyStringListSchema, t.Unknown()])),
    ClusterSettings: t.Optional(t.Intersect([AwsEcsClusterClusterSettingsListSchema, t.Unknown()])),
    Configuration: t.Optional(t.Intersect([AwsEcsClusterConfigurationDetailsSchema, t.Unknown()])),
    DefaultCapacityProviderStrategy: t.Optional(
      t.Intersect([AwsEcsClusterDefaultCapacityProviderStrategyListSchema, t.Unknown()]),
    ),
    ClusterName: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    RegisteredContainerInstancesCount: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    RunningTasksCount: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  },
  { description: 'Provides details about an Amazon ECS cluster.' },
)

export const AwsMountPointSchema = t.Object(
  {
    SourceVolume: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    ContainerPath: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  },
  { description: "Details for a volume mount point that's used in a container definition. " },
)

export const AwsMountPointListSchema = t.Array(AwsMountPointSchema)

export const AwsEcsContainerDetailsSchema = t.Object(
  {
    Name: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    Image: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    MountPoints: t.Optional(t.Intersect([AwsMountPointListSchema, t.Unknown()])),
    Privileged: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { description: 'Provides information about an Amazon ECS container. ' },
)

export const AwsEcsTaskDefinitionContainerDefinitionsDependsOnDetailsSchema = t.Object(
  {
    Condition: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    ContainerName: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  },
  { description: 'A dependency that is defined for container startup and shutdown.' },
)

export const AwsEcsTaskDefinitionContainerDefinitionsDependsOnListSchema = t.Array(
  AwsEcsTaskDefinitionContainerDefinitionsDependsOnDetailsSchema,
)

export const AwsEcsTaskDefinitionContainerDefinitionsEnvironmentDetailsSchema = t.Object(
  {
    Name: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    Value: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  },
  { description: 'An environment variable to pass to the container.' },
)

export const AwsEcsTaskDefinitionContainerDefinitionsEnvironmentListSchema = t.Array(
  AwsEcsTaskDefinitionContainerDefinitionsEnvironmentDetailsSchema,
)

export const AwsEcsTaskDefinitionContainerDefinitionsEnvironmentFilesDetailsSchema = t.Object(
  {
    Type: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    Value: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  },
  { description: 'A file that contain environment variables to pass to a container.' },
)

export const AwsEcsTaskDefinitionContainerDefinitionsEnvironmentFilesListSchema = t.Array(
  AwsEcsTaskDefinitionContainerDefinitionsEnvironmentFilesDetailsSchema,
)

export const AwsEcsTaskDefinitionContainerDefinitionsExtraHostsDetailsSchema = t.Object(
  {
    Hostname: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    IpAddress: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  },
  {
    description:
      'A hostname and IP address mapping to append to the <b>/etc/hosts</b> file on the container.',
  },
)

export const AwsEcsTaskDefinitionContainerDefinitionsExtraHostsListSchema = t.Array(
  AwsEcsTaskDefinitionContainerDefinitionsExtraHostsDetailsSchema,
)

export const AwsEcsTaskDefinitionContainerDefinitionsFirelensConfigurationDetailsSchema = t.Object(
  {
    Options: t.Optional(t.Intersect([FieldMapSchema, t.Unknown()])),
    Type: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  },
  {
    description:
      'The FireLens configuration for the container. The configuration specifies and configures a log router for container logs.',
  },
)

export const AwsEcsTaskDefinitionContainerDefinitionsHealthCheckDetailsSchema = t.Object(
  {
    Command: t.Optional(t.Intersect([NonEmptyStringListSchema, t.Unknown()])),
    Interval: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    Retries: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    StartPeriod: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    Timeout: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
  },
  {
    description:
      'The container health check command and associated configuration parameters for the container.',
  },
)

export const AwsEcsTaskDefinitionContainerDefinitionsLinuxParametersCapabilitiesDetailsSchema =
  t.Object(
    {
      Add: t.Optional(t.Intersect([NonEmptyStringListSchema, t.Unknown()])),
      Drop: t.Optional(t.Intersect([NonEmptyStringListSchema, t.Unknown()])),
    },
    {
      description:
        'The Linux capabilities for the container that are added to or dropped from the default configuration provided by Docker.',
    },
  )

export const AwsEcsTaskDefinitionContainerDefinitionsLinuxParametersDevicesDetailsSchema = t.Object(
  {
    ContainerPath: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    HostPath: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    Permissions: t.Optional(t.Intersect([NonEmptyStringListSchema, t.Unknown()])),
  },
  { description: 'A host device to expose to the container.' },
)

export const AwsEcsTaskDefinitionContainerDefinitionsLinuxParametersDevicesListSchema = t.Array(
  AwsEcsTaskDefinitionContainerDefinitionsLinuxParametersDevicesDetailsSchema,
)

export const AwsEcsTaskDefinitionContainerDefinitionsLinuxParametersTmpfsDetailsSchema = t.Object(
  {
    ContainerPath: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    MountOptions: t.Optional(t.Intersect([NonEmptyStringListSchema, t.Unknown()])),
    Size: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
  },
  { description: 'The container path, mount options, and size (in MiB) of a tmpfs mount.' },
)

export const AwsEcsTaskDefinitionContainerDefinitionsLinuxParametersTmpfsListSchema = t.Array(
  AwsEcsTaskDefinitionContainerDefinitionsLinuxParametersTmpfsDetailsSchema,
)

export const AwsEcsTaskDefinitionContainerDefinitionsLinuxParametersDetailsSchema = t.Object(
  {
    Capabilities: t.Optional(
      t.Intersect([
        AwsEcsTaskDefinitionContainerDefinitionsLinuxParametersCapabilitiesDetailsSchema,
        t.Unknown(),
      ]),
    ),
    Devices: t.Optional(
      t.Intersect([
        AwsEcsTaskDefinitionContainerDefinitionsLinuxParametersDevicesListSchema,
        t.Unknown(),
      ]),
    ),
    InitProcessEnabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    MaxSwap: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    SharedMemorySize: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    Swappiness: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    Tmpfs: t.Optional(
      t.Intersect([
        AwsEcsTaskDefinitionContainerDefinitionsLinuxParametersTmpfsListSchema,
        t.Unknown(),
      ]),
    ),
  },
  {
    description:
      '&gt;Linux-specific modifications that are applied to the container, such as Linux kernel capabilities.',
  },
)

export const AwsEcsTaskDefinitionContainerDefinitionsLogConfigurationSecretOptionsDetailsSchema =
  t.Object(
    {
      Name: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
      ValueFrom: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    },
    { description: 'A secret to pass to the log configuration.' },
  )

export const AwsEcsTaskDefinitionContainerDefinitionsLogConfigurationSecretOptionsListSchema =
  t.Array(AwsEcsTaskDefinitionContainerDefinitionsLogConfigurationSecretOptionsDetailsSchema)

export const AwsEcsTaskDefinitionContainerDefinitionsLogConfigurationDetailsSchema = t.Object(
  {
    LogDriver: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    Options: t.Optional(t.Intersect([FieldMapSchema, t.Unknown()])),
    SecretOptions: t.Optional(
      t.Intersect([
        AwsEcsTaskDefinitionContainerDefinitionsLogConfigurationSecretOptionsListSchema,
        t.Unknown(),
      ]),
    ),
  },
  { description: 'The log configuration specification for the container.' },
)

export const AwsEcsTaskDefinitionContainerDefinitionsMountPointsDetailsSchema = t.Object(
  {
    ContainerPath: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    ReadOnly: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    SourceVolume: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  },
  { description: 'A mount point for the data volumes in the container.' },
)

export const AwsEcsTaskDefinitionContainerDefinitionsMountPointsListSchema = t.Array(
  AwsEcsTaskDefinitionContainerDefinitionsMountPointsDetailsSchema,
)

export const AwsEcsTaskDefinitionContainerDefinitionsPortMappingsDetailsSchema = t.Object(
  {
    ContainerPort: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    HostPort: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    Protocol: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  },
  { description: 'A port mapping for the container.' },
)

export const AwsEcsTaskDefinitionContainerDefinitionsPortMappingsListSchema = t.Array(
  AwsEcsTaskDefinitionContainerDefinitionsPortMappingsDetailsSchema,
)

export const AwsEcsTaskDefinitionContainerDefinitionsRepositoryCredentialsDetailsSchema = t.Object(
  { CredentialsParameter: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])) },
  { description: 'The private repository authentication credentials to use.' },
)

export const AwsEcsTaskDefinitionContainerDefinitionsResourceRequirementsDetailsSchema = t.Object(
  {
    Type: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    Value: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  },
  { description: 'A resource to assign to a container.' },
)

export const AwsEcsTaskDefinitionContainerDefinitionsResourceRequirementsListSchema = t.Array(
  AwsEcsTaskDefinitionContainerDefinitionsResourceRequirementsDetailsSchema,
)

export const AwsEcsTaskDefinitionContainerDefinitionsSecretsDetailsSchema = t.Object(
  {
    Name: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    ValueFrom: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  },
  { description: 'A secret to pass to the container.' },
)

export const AwsEcsTaskDefinitionContainerDefinitionsSecretsListSchema = t.Array(
  AwsEcsTaskDefinitionContainerDefinitionsSecretsDetailsSchema,
)

export const AwsEcsTaskDefinitionContainerDefinitionsSystemControlsDetailsSchema = t.Object(
  {
    Namespace: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    Value: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  },
  { description: 'A namespaced kernel parameter to set in the container.' },
)

export const AwsEcsTaskDefinitionContainerDefinitionsSystemControlsListSchema = t.Array(
  AwsEcsTaskDefinitionContainerDefinitionsSystemControlsDetailsSchema,
)

export const AwsEcsTaskDefinitionContainerDefinitionsUlimitsDetailsSchema = t.Object(
  {
    HardLimit: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    SoftLimit: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
  },
  { description: 'A ulimit to set in the container.' },
)

export const AwsEcsTaskDefinitionContainerDefinitionsUlimitsListSchema = t.Array(
  AwsEcsTaskDefinitionContainerDefinitionsUlimitsDetailsSchema,
)

export const AwsEcsTaskDefinitionContainerDefinitionsVolumesFromDetailsSchema = t.Object(
  {
    ReadOnly: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    SourceContainer: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  },
  { description: 'A data volume to mount from another container.' },
)

export const AwsEcsTaskDefinitionContainerDefinitionsVolumesFromListSchema = t.Array(
  AwsEcsTaskDefinitionContainerDefinitionsVolumesFromDetailsSchema,
)

export const AwsEcsTaskDefinitionContainerDefinitionsDetailsSchema = t.Object(
  {
    Command: t.Optional(t.Intersect([NonEmptyStringListSchema, t.Unknown()])),
    Cpu: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    DependsOn: t.Optional(
      t.Intersect([AwsEcsTaskDefinitionContainerDefinitionsDependsOnListSchema, t.Unknown()]),
    ),
    DisableNetworking: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    DnsSearchDomains: t.Optional(t.Intersect([NonEmptyStringListSchema, t.Unknown()])),
    DnsServers: t.Optional(t.Intersect([NonEmptyStringListSchema, t.Unknown()])),
    DockerLabels: t.Optional(t.Intersect([FieldMapSchema, t.Unknown()])),
    DockerSecurityOptions: t.Optional(t.Intersect([NonEmptyStringListSchema, t.Unknown()])),
    EntryPoint: t.Optional(t.Intersect([NonEmptyStringListSchema, t.Unknown()])),
    Environment: t.Optional(
      t.Intersect([AwsEcsTaskDefinitionContainerDefinitionsEnvironmentListSchema, t.Unknown()]),
    ),
    EnvironmentFiles: t.Optional(
      t.Intersect([
        AwsEcsTaskDefinitionContainerDefinitionsEnvironmentFilesListSchema,
        t.Unknown(),
      ]),
    ),
    Essential: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    ExtraHosts: t.Optional(
      t.Intersect([AwsEcsTaskDefinitionContainerDefinitionsExtraHostsListSchema, t.Unknown()]),
    ),
    FirelensConfiguration: t.Optional(
      t.Intersect([
        AwsEcsTaskDefinitionContainerDefinitionsFirelensConfigurationDetailsSchema,
        t.Unknown(),
      ]),
    ),
    HealthCheck: t.Optional(
      t.Intersect([AwsEcsTaskDefinitionContainerDefinitionsHealthCheckDetailsSchema, t.Unknown()]),
    ),
    Hostname: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    Image: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    Interactive: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    Links: t.Optional(t.Intersect([NonEmptyStringListSchema, t.Unknown()])),
    LinuxParameters: t.Optional(
      t.Intersect([
        AwsEcsTaskDefinitionContainerDefinitionsLinuxParametersDetailsSchema,
        t.Unknown(),
      ]),
    ),
    LogConfiguration: t.Optional(
      t.Intersect([
        AwsEcsTaskDefinitionContainerDefinitionsLogConfigurationDetailsSchema,
        t.Unknown(),
      ]),
    ),
    Memory: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    MemoryReservation: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    MountPoints: t.Optional(
      t.Intersect([AwsEcsTaskDefinitionContainerDefinitionsMountPointsListSchema, t.Unknown()]),
    ),
    Name: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    PortMappings: t.Optional(
      t.Intersect([AwsEcsTaskDefinitionContainerDefinitionsPortMappingsListSchema, t.Unknown()]),
    ),
    Privileged: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    PseudoTerminal: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    ReadonlyRootFilesystem: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    RepositoryCredentials: t.Optional(
      t.Intersect([
        AwsEcsTaskDefinitionContainerDefinitionsRepositoryCredentialsDetailsSchema,
        t.Unknown(),
      ]),
    ),
    ResourceRequirements: t.Optional(
      t.Intersect([
        AwsEcsTaskDefinitionContainerDefinitionsResourceRequirementsListSchema,
        t.Unknown(),
      ]),
    ),
    Secrets: t.Optional(
      t.Intersect([AwsEcsTaskDefinitionContainerDefinitionsSecretsListSchema, t.Unknown()]),
    ),
    StartTimeout: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    StopTimeout: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    SystemControls: t.Optional(
      t.Intersect([AwsEcsTaskDefinitionContainerDefinitionsSystemControlsListSchema, t.Unknown()]),
    ),
    Ulimits: t.Optional(
      t.Intersect([AwsEcsTaskDefinitionContainerDefinitionsUlimitsListSchema, t.Unknown()]),
    ),
    User: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    VolumesFrom: t.Optional(
      t.Intersect([AwsEcsTaskDefinitionContainerDefinitionsVolumesFromListSchema, t.Unknown()]),
    ),
    WorkingDirectory: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  },
  { description: 'A container definition that describes a container in the task.' },
)

export const AwsEcsTaskDefinitionContainerDefinitionsListSchema = t.Array(
  AwsEcsTaskDefinitionContainerDefinitionsDetailsSchema,
)

export const AwsEcsTaskDefinitionInferenceAcceleratorsDetailsSchema = t.Object(
  {
    DeviceName: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    DeviceType: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  },
  { description: 'An Elastic Inference accelerator to use for the containers in the task.' },
)

export const AwsEcsTaskDefinitionInferenceAcceleratorsListSchema = t.Array(
  AwsEcsTaskDefinitionInferenceAcceleratorsDetailsSchema,
)

export const AwsEcsTaskDefinitionPlacementConstraintsDetailsSchema = t.Object(
  {
    Expression: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    Type: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  },
  { description: 'A placement constraint object to use for tasks.' },
)

export const AwsEcsTaskDefinitionPlacementConstraintsListSchema = t.Array(
  AwsEcsTaskDefinitionPlacementConstraintsDetailsSchema,
)

export const AwsEcsTaskDefinitionProxyConfigurationProxyConfigurationPropertiesDetailsSchema =
  t.Object(
    {
      Name: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
      Value: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    },
    {
      description:
        'A network configuration parameter to provide to the Container Network Interface (CNI) plugin.',
    },
  )

export const AwsEcsTaskDefinitionProxyConfigurationProxyConfigurationPropertiesListSchema = t.Array(
  AwsEcsTaskDefinitionProxyConfigurationProxyConfigurationPropertiesDetailsSchema,
)

export const AwsEcsTaskDefinitionProxyConfigurationDetailsSchema = t.Object(
  {
    ContainerName: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    ProxyConfigurationProperties: t.Optional(
      t.Intersect([
        AwsEcsTaskDefinitionProxyConfigurationProxyConfigurationPropertiesListSchema,
        t.Unknown(),
      ]),
    ),
    Type: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  },
  { description: 'The configuration details for the App Mesh proxy.' },
)

export const AwsEcsTaskDefinitionVolumesDockerVolumeConfigurationDetailsSchema = t.Object(
  {
    Autoprovision: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    Driver: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    DriverOpts: t.Optional(t.Intersect([FieldMapSchema, t.Unknown()])),
    Labels: t.Optional(t.Intersect([FieldMapSchema, t.Unknown()])),
    Scope: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  },
  { description: 'Information about a Docker volume.' },
)

export const AwsEcsTaskDefinitionVolumesEfsVolumeConfigurationAuthorizationConfigDetailsSchema =
  t.Object(
    {
      AccessPointId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
      Iam: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    },
    { description: '<p/>' },
  )

export const AwsEcsTaskDefinitionVolumesEfsVolumeConfigurationDetailsSchema = t.Object(
  {
    AuthorizationConfig: t.Optional(
      t.Intersect([
        AwsEcsTaskDefinitionVolumesEfsVolumeConfigurationAuthorizationConfigDetailsSchema,
        t.Unknown(),
      ]),
    ),
    FilesystemId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    RootDirectory: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    TransitEncryption: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    TransitEncryptionPort: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
  },
  {
    description:
      'Information about the Amazon Elastic File System file system that is used for task storage.',
  },
)

export const AwsEcsTaskDefinitionVolumesHostDetailsSchema = t.Object(
  { SourcePath: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])) },
  { description: 'Information about a bind mount host volume.' },
)

export const AwsEcsTaskDefinitionVolumesDetailsSchema = t.Object(
  {
    DockerVolumeConfiguration: t.Optional(
      t.Intersect([AwsEcsTaskDefinitionVolumesDockerVolumeConfigurationDetailsSchema, t.Unknown()]),
    ),
    EfsVolumeConfiguration: t.Optional(
      t.Intersect([AwsEcsTaskDefinitionVolumesEfsVolumeConfigurationDetailsSchema, t.Unknown()]),
    ),
    Host: t.Optional(t.Intersect([AwsEcsTaskDefinitionVolumesHostDetailsSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  },
  { description: 'A data volume to mount from another container.' },
)

export const AwsEcsTaskDefinitionVolumesListSchema = t.Array(
  AwsEcsTaskDefinitionVolumesDetailsSchema,
)

export const AwsEcsTaskDefinitionDetailsSchema = t.Object(
  {
    ContainerDefinitions: t.Optional(
      t.Intersect([AwsEcsTaskDefinitionContainerDefinitionsListSchema, t.Unknown()]),
    ),
    Cpu: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    ExecutionRoleArn: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    Family: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    InferenceAccelerators: t.Optional(
      t.Intersect([AwsEcsTaskDefinitionInferenceAcceleratorsListSchema, t.Unknown()]),
    ),
    IpcMode: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    Memory: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    NetworkMode: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    PidMode: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    PlacementConstraints: t.Optional(
      t.Intersect([AwsEcsTaskDefinitionPlacementConstraintsListSchema, t.Unknown()]),
    ),
    ProxyConfiguration: t.Optional(
      t.Intersect([AwsEcsTaskDefinitionProxyConfigurationDetailsSchema, t.Unknown()]),
    ),
    RequiresCompatibilities: t.Optional(t.Intersect([NonEmptyStringListSchema, t.Unknown()])),
    TaskRoleArn: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    Volumes: t.Optional(t.Intersect([AwsEcsTaskDefinitionVolumesListSchema, t.Unknown()])),
  },
  {
    description:
      'Details about a task definition. A task definition describes the container and volume definitions of an Amazon Elastic Container Service task.',
  },
)

export const VolumeMountSchema = t.Object(
  {
    Name: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    MountPath: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  },
  { description: 'Describes the mounting of a volume in a container. ' },
)

export const VolumeMountListSchema = t.Array(VolumeMountSchema)

export const ContainerDetailsSchema = t.Object(
  {
    ContainerRuntime: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    ImageId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    ImageName: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    LaunchedAt: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    VolumeMounts: t.Optional(t.Intersect([VolumeMountListSchema, t.Unknown()])),
    Privileged: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { description: 'Container details related to a finding.' },
)

export const AwsRdsEventSubscriptionDetailsSchema = t.Object(
  {
    CustSubscriptionId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    CustomerAwsId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    Enabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    EventCategoriesList: t.Optional(t.Intersect([NonEmptyStringListSchema, t.Unknown()])),
    EventSubscriptionArn: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    SnsTopicArn: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    SourceIdsList: t.Optional(t.Intersect([NonEmptyStringListSchema, t.Unknown()])),
    SourceType: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    SubscriptionCreationTime: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  },
  {
    description:
      'Details about an Amazon RDS event notification subscription. The subscription allows Amazon RDS to post events to an SNS topic.',
  },
)

export const AwsEcsServiceCapacityProviderStrategyDetailsSchema = t.Object(
  {
    Base: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    CapacityProvider: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    Weight: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
  },
  { description: 'Strategy item for the capacity provider strategy that the service uses.' },
)

export const AwsEcsServiceCapacityProviderStrategyListSchema = t.Array(
  AwsEcsServiceCapacityProviderStrategyDetailsSchema,
)

export const AwsEcsServiceDeploymentConfigurationDeploymentCircuitBreakerDetailsSchema = t.Object(
  {
    Enable: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    Rollback: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  {
    description:
      'Determines whether a service deployment fails if a service cannot reach a steady state.',
  },
)

export const AwsEcsServiceDeploymentConfigurationDetailsSchema = t.Object(
  {
    DeploymentCircuitBreaker: t.Optional(
      t.Intersect([
        AwsEcsServiceDeploymentConfigurationDeploymentCircuitBreakerDetailsSchema,
        t.Unknown(),
      ]),
    ),
    MaximumPercent: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    MinimumHealthyPercent: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
  },
  { description: 'Optional deployment parameters for the service.' },
)

export const AwsEcsServiceDeploymentControllerDetailsSchema = t.Object(
  { Type: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])) },
  { description: 'Information about the deployment controller type that the service uses.' },
)

export const AwsEcsServiceLoadBalancersDetailsSchema = t.Object(
  {
    ContainerName: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    ContainerPort: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    LoadBalancerName: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    TargetGroupArn: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  },
  { description: 'Information about a load balancer that the service uses.' },
)

export const AwsEcsServiceLoadBalancersListSchema = t.Array(AwsEcsServiceLoadBalancersDetailsSchema)

export const AwsEcsServiceNetworkConfigurationAwsVpcConfigurationDetailsSchema = t.Object(
  {
    AssignPublicIp: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    SecurityGroups: t.Optional(t.Intersect([NonEmptyStringListSchema, t.Unknown()])),
    Subnets: t.Optional(t.Intersect([NonEmptyStringListSchema, t.Unknown()])),
  },
  {
    description:
      'For tasks that use the <code>awsvpc</code> networking mode, the VPC subnet and security group configuration.',
  },
)

export const AwsEcsServiceNetworkConfigurationDetailsSchema = t.Object(
  {
    AwsVpcConfiguration: t.Optional(
      t.Intersect([AwsEcsServiceNetworkConfigurationAwsVpcConfigurationDetailsSchema, t.Unknown()]),
    ),
  },
  {
    description:
      'For tasks that use the <code>awsvpc</code> networking mode, the VPC subnet and security group configuration.',
  },
)

export const AwsEcsServicePlacementConstraintsDetailsSchema = t.Object(
  {
    Expression: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    Type: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  },
  { description: 'A placement constraint for the tasks in the service.' },
)

export const AwsEcsServicePlacementConstraintsListSchema = t.Array(
  AwsEcsServicePlacementConstraintsDetailsSchema,
)

export const AwsEcsServicePlacementStrategiesDetailsSchema = t.Object(
  {
    Field: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    Type: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  },
  { description: 'A placement strategy that determines how to place the tasks for the service.' },
)

export const AwsEcsServicePlacementStrategiesListSchema = t.Array(
  AwsEcsServicePlacementStrategiesDetailsSchema,
)

export const AwsEcsServiceServiceRegistriesDetailsSchema = t.Object(
  {
    ContainerName: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    ContainerPort: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    Port: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    RegistryArn: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  },
  { description: 'Information about a service discovery registry to assign to the service.' },
)

export const AwsEcsServiceServiceRegistriesListSchema = t.Array(
  AwsEcsServiceServiceRegistriesDetailsSchema,
)

export const AwsEcsServiceDetailsSchema = t.Object(
  {
    CapacityProviderStrategy: t.Optional(
      t.Intersect([AwsEcsServiceCapacityProviderStrategyListSchema, t.Unknown()]),
    ),
    Cluster: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    DeploymentConfiguration: t.Optional(
      t.Intersect([AwsEcsServiceDeploymentConfigurationDetailsSchema, t.Unknown()]),
    ),
    DeploymentController: t.Optional(
      t.Intersect([AwsEcsServiceDeploymentControllerDetailsSchema, t.Unknown()]),
    ),
    DesiredCount: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    EnableEcsManagedTags: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    EnableExecuteCommand: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    HealthCheckGracePeriodSeconds: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    LaunchType: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    LoadBalancers: t.Optional(t.Intersect([AwsEcsServiceLoadBalancersListSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    NetworkConfiguration: t.Optional(
      t.Intersect([AwsEcsServiceNetworkConfigurationDetailsSchema, t.Unknown()]),
    ),
    PlacementConstraints: t.Optional(
      t.Intersect([AwsEcsServicePlacementConstraintsListSchema, t.Unknown()]),
    ),
    PlacementStrategies: t.Optional(
      t.Intersect([AwsEcsServicePlacementStrategiesListSchema, t.Unknown()]),
    ),
    PlatformVersion: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    PropagateTags: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    Role: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    SchedulingStrategy: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    ServiceArn: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    ServiceName: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    ServiceRegistries: t.Optional(
      t.Intersect([AwsEcsServiceServiceRegistriesListSchema, t.Unknown()]),
    ),
    TaskDefinition: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  },
  { description: 'Provides details about a service within an ECS cluster.' },
)

export const AwsAutoScalingLaunchConfigurationBlockDeviceMappingsEbsDetailsSchema = t.Object(
  {
    DeleteOnTermination: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    Encrypted: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    Iops: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    SnapshotId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    VolumeSize: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    VolumeType: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  },
  {
    description:
      'Parameters that are used to automatically set up EBS volumes when an instance is launched.',
  },
)

export const AwsAutoScalingLaunchConfigurationBlockDeviceMappingsDetailsSchema = t.Object(
  {
    DeviceName: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    Ebs: t.Optional(
      t.Intersect([
        AwsAutoScalingLaunchConfigurationBlockDeviceMappingsEbsDetailsSchema,
        t.Unknown(),
      ]),
    ),
    NoDevice: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    VirtualName: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  },
  { description: 'A block device for the instance.' },
)

export const AwsAutoScalingLaunchConfigurationBlockDeviceMappingsListSchema = t.Array(
  AwsAutoScalingLaunchConfigurationBlockDeviceMappingsDetailsSchema,
)

export const AwsAutoScalingLaunchConfigurationInstanceMonitoringDetailsSchema = t.Object(
  { Enabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])) },
  { description: 'Information about the type of monitoring for instances in the group.' },
)

export const AwsAutoScalingLaunchConfigurationMetadataOptionsSchema = t.Object(
  {
    HttpEndpoint: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    HttpPutResponseHopLimit: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    HttpTokens: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  },
  { description: 'The metadata options for the instances.' },
)

export const AwsAutoScalingLaunchConfigurationDetailsSchema = t.Object(
  {
    AssociatePublicIpAddress: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    BlockDeviceMappings: t.Optional(
      t.Intersect([AwsAutoScalingLaunchConfigurationBlockDeviceMappingsListSchema, t.Unknown()]),
    ),
    ClassicLinkVpcId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    ClassicLinkVpcSecurityGroups: t.Optional(t.Intersect([NonEmptyStringListSchema, t.Unknown()])),
    CreatedTime: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    EbsOptimized: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    IamInstanceProfile: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    ImageId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    InstanceMonitoring: t.Optional(
      t.Intersect([AwsAutoScalingLaunchConfigurationInstanceMonitoringDetailsSchema, t.Unknown()]),
    ),
    InstanceType: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    KernelId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    KeyName: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    LaunchConfigurationName: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    PlacementTenancy: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    RamdiskId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    SecurityGroups: t.Optional(t.Intersect([NonEmptyStringListSchema, t.Unknown()])),
    SpotPrice: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    UserData: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    MetadataOptions: t.Optional(
      t.Intersect([AwsAutoScalingLaunchConfigurationMetadataOptionsSchema, t.Unknown()]),
    ),
  },
  { description: 'Details about a launch configuration.' },
)

export const AwsEc2VpnConnectionVgwTelemetryDetailsSchema = t.Object(
  {
    AcceptedRouteCount: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    CertificateArn: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    LastStatusChange: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    OutsideIpAddress: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    StatusMessage: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  },
  { description: 'Information about the VPN tunnel.' },
)

export const AwsEc2VpnConnectionVgwTelemetryListSchema = t.Array(
  AwsEc2VpnConnectionVgwTelemetryDetailsSchema,
)

export const IntegerListSchema = t.Array(IntegerSchema)

export const AwsEc2VpnConnectionOptionsTunnelOptionsDetailsSchema = t.Object(
  {
    DpdTimeoutSeconds: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    IkeVersions: t.Optional(t.Intersect([NonEmptyStringListSchema, t.Unknown()])),
    OutsideIpAddress: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    Phase1DhGroupNumbers: t.Optional(t.Intersect([IntegerListSchema, t.Unknown()])),
    Phase1EncryptionAlgorithms: t.Optional(t.Intersect([NonEmptyStringListSchema, t.Unknown()])),
    Phase1IntegrityAlgorithms: t.Optional(t.Intersect([NonEmptyStringListSchema, t.Unknown()])),
    Phase1LifetimeSeconds: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    Phase2DhGroupNumbers: t.Optional(t.Intersect([IntegerListSchema, t.Unknown()])),
    Phase2EncryptionAlgorithms: t.Optional(t.Intersect([NonEmptyStringListSchema, t.Unknown()])),
    Phase2IntegrityAlgorithms: t.Optional(t.Intersect([NonEmptyStringListSchema, t.Unknown()])),
    Phase2LifetimeSeconds: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    PreSharedKey: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    RekeyFuzzPercentage: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    RekeyMarginTimeSeconds: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    ReplayWindowSize: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    TunnelInsideCidr: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  },
  { description: 'The VPN tunnel options.' },
)

export const AwsEc2VpnConnectionOptionsTunnelOptionsListSchema = t.Array(
  AwsEc2VpnConnectionOptionsTunnelOptionsDetailsSchema,
)

export const AwsEc2VpnConnectionOptionsDetailsSchema = t.Object(
  {
    StaticRoutesOnly: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    TunnelOptions: t.Optional(
      t.Intersect([AwsEc2VpnConnectionOptionsTunnelOptionsListSchema, t.Unknown()]),
    ),
  },
  { description: 'VPN connection options.' },
)

export const AwsEc2VpnConnectionRoutesDetailsSchema = t.Object(
  {
    DestinationCidrBlock: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    State: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  },
  { description: 'A static routes associated with the VPN connection.' },
)

export const AwsEc2VpnConnectionRoutesListSchema = t.Array(AwsEc2VpnConnectionRoutesDetailsSchema)

export const AwsEc2VpnConnectionDetailsSchema = t.Object(
  {
    VpnConnectionId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    State: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    CustomerGatewayId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    CustomerGatewayConfiguration: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    Type: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    VpnGatewayId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    Category: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    VgwTelemetry: t.Optional(t.Intersect([AwsEc2VpnConnectionVgwTelemetryListSchema, t.Unknown()])),
    Options: t.Optional(t.Intersect([AwsEc2VpnConnectionOptionsDetailsSchema, t.Unknown()])),
    Routes: t.Optional(t.Intersect([AwsEc2VpnConnectionRoutesListSchema, t.Unknown()])),
    TransitGatewayId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  },
  { description: 'Details about an Amazon EC2 VPN connection.' },
)

export const AwsEcrContainerImageDetailsSchema = t.Object(
  {
    RegistryId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    RepositoryName: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    Architecture: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    ImageDigest: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    ImageTags: t.Optional(t.Intersect([NonEmptyStringListSchema, t.Unknown()])),
    ImagePublishedAt: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  },
  { description: 'Information about an Amazon ECR image.' },
)

export const AwsOpenSearchServiceDomainEncryptionAtRestOptionsDetailsSchema = t.Object(
  {
    Enabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    KmsKeyId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  },
  {
    description:
      'Details about the configuration for encryption at rest for the OpenSearch domain.',
  },
)

export const AwsOpenSearchServiceDomainNodeToNodeEncryptionOptionsDetailsSchema = t.Object(
  { Enabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])) },
  { description: 'Provides details about the configuration for node-to-node encryption.' },
)

export const AwsOpenSearchServiceDomainServiceSoftwareOptionsDetailsSchema = t.Object(
  {
    AutomatedUpdateDate: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    Cancellable: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    CurrentVersion: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    NewVersion: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    UpdateAvailable: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    UpdateStatus: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    OptionalDeployment: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  {
    description:
      'Provides information about the state of the domain relative to the latest service software.',
  },
)

export const AwsOpenSearchServiceDomainClusterConfigZoneAwarenessConfigDetailsSchema = t.Object(
  { AvailabilityZoneCount: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])) },
  { description: 'Configuration options for zone awareness.' },
)

export const AwsOpenSearchServiceDomainClusterConfigDetailsSchema = t.Object(
  {
    InstanceCount: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    WarmEnabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    WarmCount: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    DedicatedMasterEnabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    ZoneAwarenessConfig: t.Optional(
      t.Intersect([
        AwsOpenSearchServiceDomainClusterConfigZoneAwarenessConfigDetailsSchema,
        t.Unknown(),
      ]),
    ),
    DedicatedMasterCount: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    InstanceType: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    WarmType: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    ZoneAwarenessEnabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    DedicatedMasterType: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  },
  { description: 'Details about the configuration of an OpenSearch cluster.' },
)

export const AwsOpenSearchServiceDomainDomainEndpointOptionsDetailsSchema = t.Object(
  {
    CustomEndpointCertificateArn: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    CustomEndpointEnabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    EnforceHTTPS: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    CustomEndpoint: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    TLSSecurityPolicy: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  },
  { description: 'Information about additional options for the domain endpoint.' },
)

export const AwsOpenSearchServiceDomainVpcOptionsDetailsSchema = t.Object(
  {
    SecurityGroupIds: t.Optional(t.Intersect([NonEmptyStringListSchema, t.Unknown()])),
    SubnetIds: t.Optional(t.Intersect([NonEmptyStringListSchema, t.Unknown()])),
  },
  {
    description:
      'Contains information that OpenSearch Service derives based on the <code>VPCOptions</code> for the domain.',
  },
)

export const AwsOpenSearchServiceDomainLogPublishingOptionSchema = t.Object(
  {
    CloudWatchLogsLogGroupArn: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    Enabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { description: 'Configuration details for a log publishing option.' },
)

export const AwsOpenSearchServiceDomainLogPublishingOptionsDetailsSchema = t.Object(
  {
    IndexSlowLogs: t.Optional(
      t.Intersect([AwsOpenSearchServiceDomainLogPublishingOptionSchema, t.Unknown()]),
    ),
    SearchSlowLogs: t.Optional(
      t.Intersect([AwsOpenSearchServiceDomainLogPublishingOptionSchema, t.Unknown()]),
    ),
    AuditLogs: t.Optional(
      t.Intersect([AwsOpenSearchServiceDomainLogPublishingOptionSchema, t.Unknown()]),
    ),
  },
  { description: 'Configures the CloudWatch Logs to publish for the OpenSearch domain.' },
)

export const AwsOpenSearchServiceDomainMasterUserOptionsDetailsSchema = t.Object(
  {
    MasterUserArn: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    MasterUserName: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    MasterUserPassword: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  },
  { description: 'Specifies information about the master user of the domain. ' },
)

export const AwsOpenSearchServiceDomainAdvancedSecurityOptionsDetailsSchema = t.Object(
  {
    Enabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    InternalUserDatabaseEnabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    MasterUserOptions: t.Optional(
      t.Intersect([AwsOpenSearchServiceDomainMasterUserOptionsDetailsSchema, t.Unknown()]),
    ),
  },
  { description: 'Provides information about domain access control options. ' },
)

export const AwsOpenSearchServiceDomainDetailsSchema = t.Object(
  {
    Arn: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    AccessPolicies: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    DomainName: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    Id: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    DomainEndpoint: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    EngineVersion: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    EncryptionAtRestOptions: t.Optional(
      t.Intersect([AwsOpenSearchServiceDomainEncryptionAtRestOptionsDetailsSchema, t.Unknown()]),
    ),
    NodeToNodeEncryptionOptions: t.Optional(
      t.Intersect([
        AwsOpenSearchServiceDomainNodeToNodeEncryptionOptionsDetailsSchema,
        t.Unknown(),
      ]),
    ),
    ServiceSoftwareOptions: t.Optional(
      t.Intersect([AwsOpenSearchServiceDomainServiceSoftwareOptionsDetailsSchema, t.Unknown()]),
    ),
    ClusterConfig: t.Optional(
      t.Intersect([AwsOpenSearchServiceDomainClusterConfigDetailsSchema, t.Unknown()]),
    ),
    DomainEndpointOptions: t.Optional(
      t.Intersect([AwsOpenSearchServiceDomainDomainEndpointOptionsDetailsSchema, t.Unknown()]),
    ),
    VpcOptions: t.Optional(
      t.Intersect([AwsOpenSearchServiceDomainVpcOptionsDetailsSchema, t.Unknown()]),
    ),
    LogPublishingOptions: t.Optional(
      t.Intersect([AwsOpenSearchServiceDomainLogPublishingOptionsDetailsSchema, t.Unknown()]),
    ),
    DomainEndpoints: t.Optional(t.Intersect([FieldMapSchema, t.Unknown()])),
    AdvancedSecurityOptions: t.Optional(
      t.Intersect([AwsOpenSearchServiceDomainAdvancedSecurityOptionsDetailsSchema, t.Unknown()]),
    ),
  },
  { description: 'Information about an Amazon OpenSearch Service domain.' },
)

export const AwsEc2VpcEndpointServiceServiceTypeDetailsSchema = t.Object(
  { ServiceType: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])) },
  { description: 'The service type information for a VPC endpoint service.' },
)

export const AwsEc2VpcEndpointServiceServiceTypeListSchema = t.Array(
  AwsEc2VpcEndpointServiceServiceTypeDetailsSchema,
)

export const AwsEc2VpcEndpointServiceDetailsSchema = t.Object(
  {
    AcceptanceRequired: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    AvailabilityZones: t.Optional(t.Intersect([NonEmptyStringListSchema, t.Unknown()])),
    BaseEndpointDnsNames: t.Optional(t.Intersect([NonEmptyStringListSchema, t.Unknown()])),
    ManagesVpcEndpoints: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    GatewayLoadBalancerArns: t.Optional(t.Intersect([NonEmptyStringListSchema, t.Unknown()])),
    NetworkLoadBalancerArns: t.Optional(t.Intersect([NonEmptyStringListSchema, t.Unknown()])),
    PrivateDnsName: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    ServiceId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    ServiceName: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    ServiceState: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    ServiceType: t.Optional(
      t.Intersect([AwsEc2VpcEndpointServiceServiceTypeListSchema, t.Unknown()]),
    ),
  },
  { description: 'Contains details about the service configuration for a VPC endpoint service.' },
)

export const AwsXrayEncryptionConfigDetailsSchema = t.Object(
  {
    KeyId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    Type: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  },
  { description: 'Information about the encryption configuration for X-Ray.' },
)

export const AwsWafRateBasedRuleMatchPredicateSchema = t.Object(
  {
    DataId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    Negated: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    Type: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  },
  {
    description:
      'A match predicate. A predicate might look for characteristics such as specific IP addresses, geographic locations, or sizes.',
  },
)

export const AwsWafRateBasedRuleMatchPredicateListSchema = t.Array(
  AwsWafRateBasedRuleMatchPredicateSchema,
)

export const AwsWafRateBasedRuleDetailsSchema = t.Object(
  {
    MetricName: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    RateKey: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    RateLimit: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    RuleId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    MatchPredicates: t.Optional(
      t.Intersect([AwsWafRateBasedRuleMatchPredicateListSchema, t.Unknown()]),
    ),
  },
  {
    description:
      'Details about a rate-based rule for global resources. A rate-based rule provides settings to indicate when to allow, block, or count a request. Rate-based rules include the number of requests that arrive over a specified period of time.',
  },
)

export const AwsWafRegionalRateBasedRuleMatchPredicateSchema = t.Object(
  {
    DataId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    Negated: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    Type: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  },
  {
    description:
      'Details for a match predicate. A predicate might look for characteristics such as specific IP addresses, geographic locations, or sizes.',
  },
)

export const AwsWafRegionalRateBasedRuleMatchPredicateListSchema = t.Array(
  AwsWafRegionalRateBasedRuleMatchPredicateSchema,
)

export const AwsWafRegionalRateBasedRuleDetailsSchema = t.Object(
  {
    MetricName: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    RateKey: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    RateLimit: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    RuleId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    MatchPredicates: t.Optional(
      t.Intersect([AwsWafRegionalRateBasedRuleMatchPredicateListSchema, t.Unknown()]),
    ),
  },
  {
    description:
      'contains details about a rate-based rule for Regional resources. A rate-based rule provides settings to indicate when to allow, block, or count a request. Rate-based rules include the number of requests that arrive over a specified period of time.',
  },
)

export const AwsEcrRepositoryImageScanningConfigurationDetailsSchema = t.Object(
  { ScanOnPush: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])) },
  { description: 'The image scanning configuration for a repository.' },
)

export const AwsEcrRepositoryLifecyclePolicyDetailsSchema = t.Object(
  {
    LifecyclePolicyText: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    RegistryId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  },
  { description: 'Information about the lifecycle policy for the repository.' },
)

export const AwsEcrRepositoryDetailsSchema = t.Object(
  {
    Arn: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    ImageScanningConfiguration: t.Optional(
      t.Intersect([AwsEcrRepositoryImageScanningConfigurationDetailsSchema, t.Unknown()]),
    ),
    ImageTagMutability: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    LifecyclePolicy: t.Optional(
      t.Intersect([AwsEcrRepositoryLifecyclePolicyDetailsSchema, t.Unknown()]),
    ),
    RepositoryName: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    RepositoryPolicyText: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  },
  { description: 'Provides information about an Amazon Elastic Container Registry repository.' },
)

export const AwsEksClusterResourcesVpcConfigDetailsSchema = t.Object(
  {
    SecurityGroupIds: t.Optional(t.Intersect([NonEmptyStringListSchema, t.Unknown()])),
    SubnetIds: t.Optional(t.Intersect([NonEmptyStringListSchema, t.Unknown()])),
    EndpointPublicAccess: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { description: 'Information about the VPC configuration used by the cluster control plane.' },
)

export const AwsEksClusterLoggingClusterLoggingDetailsSchema = t.Object(
  {
    Enabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    Types: t.Optional(t.Intersect([NonEmptyStringListSchema, t.Unknown()])),
  },
  { description: 'Details for a cluster logging configuration.' },
)

export const AwsEksClusterLoggingClusterLoggingListSchema = t.Array(
  AwsEksClusterLoggingClusterLoggingDetailsSchema,
)

export const AwsEksClusterLoggingDetailsSchema = t.Object(
  {
    ClusterLogging: t.Optional(
      t.Intersect([AwsEksClusterLoggingClusterLoggingListSchema, t.Unknown()]),
    ),
  },
  { description: 'The logging configuration for an Amazon EKS cluster.' },
)

export const AwsEksClusterDetailsSchema = t.Object(
  {
    Arn: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    CertificateAuthorityData: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    ClusterStatus: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    Endpoint: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    ResourcesVpcConfig: t.Optional(
      t.Intersect([AwsEksClusterResourcesVpcConfigDetailsSchema, t.Unknown()]),
    ),
    RoleArn: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    Version: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    Logging: t.Optional(t.Intersect([AwsEksClusterLoggingDetailsSchema, t.Unknown()])),
  },
  { description: 'Provides details about an Amazon EKS cluster.' },
)

export const FirewallPolicyStatefulRuleGroupReferencesDetailsSchema = t.Object(
  { ResourceArn: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])) },
  { description: 'A stateful rule group that is used by the firewall policy.' },
)

export const FirewallPolicyStatefulRuleGroupReferencesListSchema = t.Array(
  FirewallPolicyStatefulRuleGroupReferencesDetailsSchema,
)

export const StatelessCustomPublishMetricActionDimensionSchema = t.Object(
  { Value: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])) },
  { description: 'Defines a CloudWatch dimension value to publish.' },
)

export const StatelessCustomPublishMetricActionDimensionsListSchema = t.Array(
  StatelessCustomPublishMetricActionDimensionSchema,
)

export const StatelessCustomPublishMetricActionSchema = t.Object(
  {
    Dimensions: t.Optional(
      t.Intersect([StatelessCustomPublishMetricActionDimensionsListSchema, t.Unknown()]),
    ),
  },
  { description: 'Information about metrics to publish to CloudWatch.' },
)

export const StatelessCustomActionDefinitionSchema = t.Object(
  {
    PublishMetricAction: t.Optional(
      t.Intersect([StatelessCustomPublishMetricActionSchema, t.Unknown()]),
    ),
  },
  {
    description:
      'The definition of a custom action that can be used for stateless packet handling.',
  },
)

export const FirewallPolicyStatelessCustomActionsDetailsSchema = t.Object(
  {
    ActionDefinition: t.Optional(t.Intersect([StatelessCustomActionDefinitionSchema, t.Unknown()])),
    ActionName: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  },
  { description: 'A custom action that can be used for stateless packet handling.' },
)

export const FirewallPolicyStatelessCustomActionsListSchema = t.Array(
  FirewallPolicyStatelessCustomActionsDetailsSchema,
)

export const FirewallPolicyStatelessRuleGroupReferencesDetailsSchema = t.Object(
  {
    Priority: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    ResourceArn: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  },
  { description: 'A stateless rule group that is used by the firewall policy.' },
)

export const FirewallPolicyStatelessRuleGroupReferencesListSchema = t.Array(
  FirewallPolicyStatelessRuleGroupReferencesDetailsSchema,
)

export const FirewallPolicyDetailsSchema = t.Object(
  {
    StatefulRuleGroupReferences: t.Optional(
      t.Intersect([FirewallPolicyStatefulRuleGroupReferencesListSchema, t.Unknown()]),
    ),
    StatelessCustomActions: t.Optional(
      t.Intersect([FirewallPolicyStatelessCustomActionsListSchema, t.Unknown()]),
    ),
    StatelessDefaultActions: t.Optional(t.Intersect([NonEmptyStringListSchema, t.Unknown()])),
    StatelessFragmentDefaultActions: t.Optional(
      t.Intersect([NonEmptyStringListSchema, t.Unknown()]),
    ),
    StatelessRuleGroupReferences: t.Optional(
      t.Intersect([FirewallPolicyStatelessRuleGroupReferencesListSchema, t.Unknown()]),
    ),
  },
  { description: 'Defines the behavior of the firewall.' },
)

export const AwsNetworkFirewallFirewallPolicyDetailsSchema = t.Object(
  {
    FirewallPolicy: t.Optional(t.Intersect([FirewallPolicyDetailsSchema, t.Unknown()])),
    FirewallPolicyArn: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    FirewallPolicyId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    FirewallPolicyName: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  },
  {
    description:
      'Details about a firewall policy. A firewall policy defines the behavior of a network firewall.',
  },
)

export const AwsNetworkFirewallFirewallSubnetMappingsDetailsSchema = t.Object(
  { SubnetId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])) },
  { description: 'A public subnet that Network Firewall uses for the firewall.' },
)

export const AwsNetworkFirewallFirewallSubnetMappingsListSchema = t.Array(
  AwsNetworkFirewallFirewallSubnetMappingsDetailsSchema,
)

export const AwsNetworkFirewallFirewallDetailsSchema = t.Object(
  {
    DeleteProtection: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    FirewallArn: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    FirewallId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    FirewallName: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    FirewallPolicyArn: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    FirewallPolicyChangeProtection: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    SubnetChangeProtection: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    SubnetMappings: t.Optional(
      t.Intersect([AwsNetworkFirewallFirewallSubnetMappingsListSchema, t.Unknown()]),
    ),
    VpcId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  },
  { description: 'Details about an Network Firewall firewall.' },
)

export const RuleGroupVariablesIpSetsDetailsSchema = t.Object(
  { Definition: t.Optional(t.Intersect([NonEmptyStringListSchema, t.Unknown()])) },
  { description: 'A list of IP addresses and address ranges, in CIDR notation.' },
)

export const RuleGroupVariablesPortSetsDetailsSchema = t.Object(
  { Definition: t.Optional(t.Intersect([NonEmptyStringListSchema, t.Unknown()])) },
  { description: 'A list of port ranges.' },
)

export const RuleGroupVariablesSchema = t.Object(
  {
    IpSets: t.Optional(t.Intersect([RuleGroupVariablesIpSetsDetailsSchema, t.Unknown()])),
    PortSets: t.Optional(t.Intersect([RuleGroupVariablesPortSetsDetailsSchema, t.Unknown()])),
  },
  { description: 'Additional settings to use in the specified rules.' },
)

export const RuleGroupSourceListDetailsSchema = t.Object(
  {
    GeneratedRulesType: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    TargetTypes: t.Optional(t.Intersect([NonEmptyStringListSchema, t.Unknown()])),
    Targets: t.Optional(t.Intersect([NonEmptyStringListSchema, t.Unknown()])),
  },
  { description: 'Stateful inspection criteria for a domain list rule group.' },
)

export const RuleGroupSourceStatefulRulesHeaderDetailsSchema = t.Object(
  {
    Destination: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    DestinationPort: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    Direction: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    Protocol: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    Source: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    SourcePort: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  },
  { description: 'The inspection criteria for a stateful rule.' },
)

export const RuleGroupSourceStatefulRulesRuleOptionsSettingsListSchema =
  t.Array(NonEmptyStringSchema)

export const RuleGroupSourceStatefulRulesOptionsDetailsSchema = t.Object(
  {
    Keyword: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    Settings: t.Optional(
      t.Intersect([RuleGroupSourceStatefulRulesRuleOptionsSettingsListSchema, t.Unknown()]),
    ),
  },
  { description: 'A rule option for a stateful rule.' },
)

export const RuleGroupSourceStatefulRulesOptionsListSchema = t.Array(
  RuleGroupSourceStatefulRulesOptionsDetailsSchema,
)

export const RuleGroupSourceStatefulRulesDetailsSchema = t.Object(
  {
    Action: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    Header: t.Optional(t.Intersect([RuleGroupSourceStatefulRulesHeaderDetailsSchema, t.Unknown()])),
    RuleOptions: t.Optional(
      t.Intersect([RuleGroupSourceStatefulRulesOptionsListSchema, t.Unknown()]),
    ),
  },
  { description: 'A Suricata rule specification.' },
)

export const RuleGroupSourceStatefulRulesListSchema = t.Array(
  RuleGroupSourceStatefulRulesDetailsSchema,
)

export const RuleGroupSourceCustomActionsDetailsSchema = t.Object(
  {
    ActionDefinition: t.Optional(t.Intersect([StatelessCustomActionDefinitionSchema, t.Unknown()])),
    ActionName: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  },
  {
    description:
      'A custom action definition. A custom action is an optional, non-standard action to use for stateless packet handling.',
  },
)

export const RuleGroupSourceCustomActionsListSchema = t.Array(
  RuleGroupSourceCustomActionsDetailsSchema,
)

export const RuleGroupSourceStatelessRuleMatchAttributesDestinationPortsSchema = t.Object(
  {
    FromPort: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    ToPort: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
  },
  { description: 'A port range to specify the destination ports to inspect for.' },
)

export const RuleGroupSourceStatelessRuleMatchAttributesDestinationPortsListSchema = t.Array(
  RuleGroupSourceStatelessRuleMatchAttributesDestinationPortsSchema,
)

export const RuleGroupSourceStatelessRuleMatchAttributesDestinationsSchema = t.Object(
  { AddressDefinition: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])) },
  { description: 'A destination IP address or range.' },
)

export const RuleGroupSourceStatelessRuleMatchAttributesDestinationsListSchema = t.Array(
  RuleGroupSourceStatelessRuleMatchAttributesDestinationsSchema,
)

export const RuleGroupSourceStatelessRuleMatchAttributesProtocolsListSchema = t.Array(IntegerSchema)

export const RuleGroupSourceStatelessRuleMatchAttributesSourcePortsSchema = t.Object(
  {
    FromPort: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    ToPort: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
  },
  { description: 'A port range to specify the source ports to inspect for.' },
)

export const RuleGroupSourceStatelessRuleMatchAttributesSourcePortsListSchema = t.Array(
  RuleGroupSourceStatelessRuleMatchAttributesSourcePortsSchema,
)

export const RuleGroupSourceStatelessRuleMatchAttributesSourcesSchema = t.Object(
  { AddressDefinition: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])) },
  { description: 'A source IP addresses and address range to inspect for.' },
)

export const RuleGroupSourceStatelessRuleMatchAttributesSourcesListSchema = t.Array(
  RuleGroupSourceStatelessRuleMatchAttributesSourcesSchema,
)

export const RuleGroupSourceStatelessRuleMatchAttributesTcpFlagsSchema = t.Object(
  {
    Flags: t.Optional(t.Intersect([NonEmptyStringListSchema, t.Unknown()])),
    Masks: t.Optional(t.Intersect([NonEmptyStringListSchema, t.Unknown()])),
  },
  { description: 'A set of TCP flags and masks to inspect for.' },
)

export const RuleGroupSourceStatelessRuleMatchAttributesTcpFlagsListSchema = t.Array(
  RuleGroupSourceStatelessRuleMatchAttributesTcpFlagsSchema,
)

export const RuleGroupSourceStatelessRuleMatchAttributesSchema = t.Object(
  {
    DestinationPorts: t.Optional(
      t.Intersect([
        RuleGroupSourceStatelessRuleMatchAttributesDestinationPortsListSchema,
        t.Unknown(),
      ]),
    ),
    Destinations: t.Optional(
      t.Intersect([RuleGroupSourceStatelessRuleMatchAttributesDestinationsListSchema, t.Unknown()]),
    ),
    Protocols: t.Optional(
      t.Intersect([RuleGroupSourceStatelessRuleMatchAttributesProtocolsListSchema, t.Unknown()]),
    ),
    SourcePorts: t.Optional(
      t.Intersect([RuleGroupSourceStatelessRuleMatchAttributesSourcePortsListSchema, t.Unknown()]),
    ),
    Sources: t.Optional(
      t.Intersect([RuleGroupSourceStatelessRuleMatchAttributesSourcesListSchema, t.Unknown()]),
    ),
    TcpFlags: t.Optional(
      t.Intersect([RuleGroupSourceStatelessRuleMatchAttributesTcpFlagsListSchema, t.Unknown()]),
    ),
  },
  { description: 'Criteria for the stateless rule.' },
)

export const RuleGroupSourceStatelessRuleDefinitionSchema = t.Object(
  {
    Actions: t.Optional(t.Intersect([NonEmptyStringListSchema, t.Unknown()])),
    MatchAttributes: t.Optional(
      t.Intersect([RuleGroupSourceStatelessRuleMatchAttributesSchema, t.Unknown()]),
    ),
  },
  { description: 'The definition of the stateless rule.' },
)

export const RuleGroupSourceStatelessRulesDetailsSchema = t.Object(
  {
    Priority: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    RuleDefinition: t.Optional(
      t.Intersect([RuleGroupSourceStatelessRuleDefinitionSchema, t.Unknown()]),
    ),
  },
  { description: 'A stateless rule in the rule group.' },
)

export const RuleGroupSourceStatelessRulesListSchema = t.Array(
  RuleGroupSourceStatelessRulesDetailsSchema,
)

export const RuleGroupSourceStatelessRulesAndCustomActionsDetailsSchema = t.Object(
  {
    CustomActions: t.Optional(t.Intersect([RuleGroupSourceCustomActionsListSchema, t.Unknown()])),
    StatelessRules: t.Optional(t.Intersect([RuleGroupSourceStatelessRulesListSchema, t.Unknown()])),
  },
  { description: 'Stateless rules and custom actions for a stateless rule group.' },
)

export const RuleGroupSourceSchema = t.Object(
  {
    RulesSourceList: t.Optional(t.Intersect([RuleGroupSourceListDetailsSchema, t.Unknown()])),
    RulesString: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    StatefulRules: t.Optional(t.Intersect([RuleGroupSourceStatefulRulesListSchema, t.Unknown()])),
    StatelessRulesAndCustomActions: t.Optional(
      t.Intersect([RuleGroupSourceStatelessRulesAndCustomActionsDetailsSchema, t.Unknown()]),
    ),
  },
  { description: 'The rules and actions for the rule group.' },
)

export const RuleGroupDetailsSchema = t.Object(
  {
    RuleVariables: t.Optional(t.Intersect([RuleGroupVariablesSchema, t.Unknown()])),
    RulesSource: t.Optional(t.Intersect([RuleGroupSourceSchema, t.Unknown()])),
  },
  { description: 'Details about the rule group.' },
)

export const AwsNetworkFirewallRuleGroupDetailsSchema = t.Object(
  {
    Capacity: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    RuleGroup: t.Optional(t.Intersect([RuleGroupDetailsSchema, t.Unknown()])),
    RuleGroupArn: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    RuleGroupId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    RuleGroupName: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    Type: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Details about an Network Firewall rule group. Rule groups are used to inspect and control network traffic. Stateless rule groups apply to individual packets. Stateful rule groups apply to packets in the context of their traffic flow.</p> <p>Rule groups are referenced in firewall policies. </p>',
  },
)

export const AwsRdsDbSecurityGroupEc2SecurityGroupSchema = t.Object(
  {
    Ec2SecurityGroupId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    Ec2SecurityGroupName: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    Ec2SecurityGroupOwnerId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  },
  { description: 'EC2 security group information for an RDS DB security group.' },
)

export const AwsRdsDbSecurityGroupEc2SecurityGroupsSchema = t.Array(
  AwsRdsDbSecurityGroupEc2SecurityGroupSchema,
)

export const AwsRdsDbSecurityGroupIpRangeSchema = t.Object(
  {
    CidrIp: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  },
  { description: 'IP range information for an RDS DB security group.' },
)

export const AwsRdsDbSecurityGroupIpRangesSchema = t.Array(AwsRdsDbSecurityGroupIpRangeSchema)

export const AwsRdsDbSecurityGroupDetailsSchema = t.Object(
  {
    DbSecurityGroupArn: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    DbSecurityGroupDescription: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    DbSecurityGroupName: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    Ec2SecurityGroups: t.Optional(
      t.Intersect([AwsRdsDbSecurityGroupEc2SecurityGroupsSchema, t.Unknown()]),
    ),
    IpRanges: t.Optional(t.Intersect([AwsRdsDbSecurityGroupIpRangesSchema, t.Unknown()])),
    OwnerId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    VpcId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  },
  { description: 'Provides information about an Amazon RDS DB security group.' },
)

export const AwsKinesisStreamStreamEncryptionDetailsSchema = t.Object(
  {
    EncryptionType: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    KeyId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  },
  { description: 'Provides information about stream encryption. ' },
)

export const AwsKinesisStreamDetailsSchema = t.Object(
  {
    Name: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    Arn: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    StreamEncryption: t.Optional(
      t.Intersect([AwsKinesisStreamStreamEncryptionDetailsSchema, t.Unknown()]),
    ),
    ShardCount: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    RetentionPeriodHours: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
  },
  { description: 'Provides information about an Amazon Kinesis data stream. ' },
)

export const AwsEc2TransitGatewayDetailsSchema = t.Object(
  {
    Id: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    DefaultRouteTablePropagation: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    AutoAcceptSharedAttachments: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    DefaultRouteTableAssociation: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    TransitGatewayCidrBlocks: t.Optional(t.Intersect([NonEmptyStringListSchema, t.Unknown()])),
    AssociationDefaultRouteTableId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    PropagationDefaultRouteTableId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    VpnEcmpSupport: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    DnsSupport: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    MulticastSupport: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    AmazonSideAsn: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
  },
  {
    description:
      'Information about an Amazon Web Services Amazon EC2 Transit Gateway that interconnects virtual private clouds (VPCs) and on-premises networks. ',
  },
)

export const AwsEfsAccessPointPosixUserDetailsSchema = t.Object(
  {
    Gid: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    SecondaryGids: t.Optional(t.Intersect([NonEmptyStringListSchema, t.Unknown()])),
    Uid: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  },
  {
    description:
      'Provides details for all file system operations using this Amazon EFS access point. ',
  },
)

export const AwsEfsAccessPointRootDirectoryCreationInfoDetailsSchema = t.Object(
  {
    OwnerGid: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    OwnerUid: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    Permissions: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  },
  {
    description:
      'Provides information about the settings that Amazon EFS uses to create the root directory when a client connects to an access point. ',
  },
)

export const AwsEfsAccessPointRootDirectoryDetailsSchema = t.Object(
  {
    CreationInfo: t.Optional(
      t.Intersect([AwsEfsAccessPointRootDirectoryCreationInfoDetailsSchema, t.Unknown()]),
    ),
    Path: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  },
  {
    description:
      'Provides information about the directory on the Amazon EFS file system that the access point exposes as the root directory to NFS clients using the access point. ',
  },
)

export const AwsEfsAccessPointDetailsSchema = t.Object(
  {
    AccessPointId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    Arn: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    ClientToken: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    FileSystemId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    PosixUser: t.Optional(t.Intersect([AwsEfsAccessPointPosixUserDetailsSchema, t.Unknown()])),
    RootDirectory: t.Optional(
      t.Intersect([AwsEfsAccessPointRootDirectoryDetailsSchema, t.Unknown()]),
    ),
  },
  { description: 'Provides information about an Amazon EFS access point. ' },
)

export const AwsCloudFormationStackDriftInformationDetailsSchema = t.Object(
  { StackDriftStatus: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])) },
  {
    description:
      "Provides information about the stack's conformity to its expected template configuration. ",
  },
)

export const AwsCloudFormationStackOutputsDetailsSchema = t.Object(
  {
    Description: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    OutputKey: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    OutputValue: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  },
  { description: 'Provides information about the CloudFormation stack output. ' },
)

export const AwsCloudFormationStackOutputsListSchema = t.Array(
  AwsCloudFormationStackOutputsDetailsSchema,
)

export const AwsCloudFormationStackDetailsSchema = t.Object(
  {
    Capabilities: t.Optional(t.Intersect([NonEmptyStringListSchema, t.Unknown()])),
    CreationTime: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    DisableRollback: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    DriftInformation: t.Optional(
      t.Intersect([AwsCloudFormationStackDriftInformationDetailsSchema, t.Unknown()]),
    ),
    EnableTerminationProtection: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    LastUpdatedTime: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    NotificationArns: t.Optional(t.Intersect([NonEmptyStringListSchema, t.Unknown()])),
    Outputs: t.Optional(t.Intersect([AwsCloudFormationStackOutputsListSchema, t.Unknown()])),
    RoleArn: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    StackId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    StackName: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    StackStatus: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    StackStatusReason: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    TimeoutInMinutes: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
  },
  {
    description:
      'Nests a stack as a resource in a top-level template. Nested stacks are stacks created as resources for another stack.',
  },
)

export const AwsCloudWatchAlarmDimensionsDetailsSchema = t.Object(
  {
    Name: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    Value: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  },
  { description: 'Details about the dimensions for the metric associated with the alarm. ' },
)

export const AwsCloudWatchAlarmDimensionsListSchema = t.Array(
  AwsCloudWatchAlarmDimensionsDetailsSchema,
)

export const AwsCloudWatchAlarmDetailsSchema = t.Object(
  {
    ActionsEnabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    AlarmActions: t.Optional(t.Intersect([NonEmptyStringListSchema, t.Unknown()])),
    AlarmArn: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    AlarmConfigurationUpdatedTimestamp: t.Optional(
      t.Intersect([NonEmptyStringSchema, t.Unknown()]),
    ),
    AlarmDescription: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    AlarmName: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    ComparisonOperator: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    DatapointsToAlarm: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    Dimensions: t.Optional(t.Intersect([AwsCloudWatchAlarmDimensionsListSchema, t.Unknown()])),
    EvaluateLowSampleCountPercentile: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    EvaluationPeriods: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    ExtendedStatistic: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    InsufficientDataActions: t.Optional(t.Intersect([NonEmptyStringListSchema, t.Unknown()])),
    MetricName: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    Namespace: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    OkActions: t.Optional(t.Intersect([NonEmptyStringListSchema, t.Unknown()])),
    Period: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    Statistic: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    Threshold: t.Optional(t.Intersect([DoubleSchema, t.Unknown()])),
    ThresholdMetricId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    TreatMissingData: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    Unit: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  },
  {
    description:
      'Specifies an alarm and associates it with the specified metric or metric math expression. ',
  },
)

export const VpcInfoCidrBlockSetDetailsSchema = t.Object(
  { CidrBlock: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])) },
  { description: 'Provides details about the IPv4 CIDR blocks for the VPC. ' },
)

export const VpcInfoCidrBlockSetListSchema = t.Array(VpcInfoCidrBlockSetDetailsSchema)

export const VpcInfoIpv6CidrBlockSetDetailsSchema = t.Object(
  { Ipv6CidrBlock: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])) },
  { description: 'Provides details about the IPv6 CIDR blocks for the VPC. ' },
)

export const VpcInfoIpv6CidrBlockSetListSchema = t.Array(VpcInfoIpv6CidrBlockSetDetailsSchema)

export const VpcInfoPeeringOptionsDetailsSchema = t.Object(
  {
    AllowDnsResolutionFromRemoteVpc: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    AllowEgressFromLocalClassicLinkToRemoteVpc: t.Optional(
      t.Intersect([BooleanSchema, t.Unknown()]),
    ),
    AllowEgressFromLocalVpcToRemoteClassicLink: t.Optional(
      t.Intersect([BooleanSchema, t.Unknown()]),
    ),
  },
  {
    description:
      'Provides information about the VPC peering connection options for the accepter or requester VPC. ',
  },
)

export const AwsEc2VpcPeeringConnectionVpcInfoDetailsSchema = t.Object(
  {
    CidrBlock: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    CidrBlockSet: t.Optional(t.Intersect([VpcInfoCidrBlockSetListSchema, t.Unknown()])),
    Ipv6CidrBlockSet: t.Optional(t.Intersect([VpcInfoIpv6CidrBlockSetListSchema, t.Unknown()])),
    OwnerId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    PeeringOptions: t.Optional(t.Intersect([VpcInfoPeeringOptionsDetailsSchema, t.Unknown()])),
    Region: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    VpcId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  },
  { description: 'Describes a VPC in a VPC peering connection. ' },
)

export const AwsEc2VpcPeeringConnectionStatusDetailsSchema = t.Object(
  {
    Code: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    Message: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  },
  { description: 'Details about the status of the VPC peering connection. ' },
)

export const AwsEc2VpcPeeringConnectionDetailsSchema = t.Object(
  {
    AccepterVpcInfo: t.Optional(
      t.Intersect([AwsEc2VpcPeeringConnectionVpcInfoDetailsSchema, t.Unknown()]),
    ),
    ExpirationTime: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    RequesterVpcInfo: t.Optional(
      t.Intersect([AwsEc2VpcPeeringConnectionVpcInfoDetailsSchema, t.Unknown()]),
    ),
    Status: t.Optional(t.Intersect([AwsEc2VpcPeeringConnectionStatusDetailsSchema, t.Unknown()])),
    VpcPeeringConnectionId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  },
  {
    description:
      'Provides information about a VPC peering connection between two VPCs: a requester VPC that you own and an accepter VPC with which to create the connection. ',
  },
)

export const AwsWafRegionalRuleGroupRulesActionDetailsSchema = t.Object(
  { Type: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])) },
  {
    description:
      'Describes the action that WAF should take on a web request when it matches the criteria defined in the rule. ',
  },
)

export const AwsWafRegionalRuleGroupRulesDetailsSchema = t.Object(
  {
    Action: t.Optional(t.Intersect([AwsWafRegionalRuleGroupRulesActionDetailsSchema, t.Unknown()])),
    Priority: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    RuleId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    Type: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  },
  { description: 'Provides information about the rules attached to a rule group ' },
)

export const AwsWafRegionalRuleGroupRulesListSchema = t.Array(
  AwsWafRegionalRuleGroupRulesDetailsSchema,
)

export const AwsWafRegionalRuleGroupDetailsSchema = t.Object(
  {
    MetricName: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    RuleGroupId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    Rules: t.Optional(t.Intersect([AwsWafRegionalRuleGroupRulesListSchema, t.Unknown()])),
  },
  {
    description:
      'Provides information about an WAF Regional rule group. The rule group is a collection of rules for inspecting and controlling web requests. ',
  },
)

export const AwsWafRegionalRulePredicateListDetailsSchema = t.Object(
  {
    DataId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    Negated: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    Type: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  },
  {
    description:
      'Provides details about the <code>ByteMatchSet</code>, <code>IPSet</code>, <code>SqlInjectionMatchSet</code>, <code>XssMatchSet</code>, <code>RegexMatchSet</code>, <code>GeoMatchSet</code>, and <code>SizeConstraintSet</code> objects that you want to add to a rule and, for each object, indicates whether you want to negate the settings. ',
  },
)

export const AwsWafRegionalRulePredicateListSchema = t.Array(
  AwsWafRegionalRulePredicateListDetailsSchema,
)

export const AwsWafRegionalRuleDetailsSchema = t.Object(
  {
    MetricName: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    PredicateList: t.Optional(t.Intersect([AwsWafRegionalRulePredicateListSchema, t.Unknown()])),
    RuleId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  },
  {
    description:
      'Provides information about an WAF Regional rule. This rule identifies the web requests that you want to allow, block, or count. ',
  },
)

export const AwsWafRegionalWebAclRulesListActionDetailsSchema = t.Object(
  { Type: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])) },
  {
    description:
      'The action that WAF takes when a web request matches all conditions in the rule, such as allow, block, or count the request. ',
  },
)

export const AwsWafRegionalWebAclRulesListOverrideActionDetailsSchema = t.Object(
  { Type: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])) },
  {
    description:
      'Provides details about the action to use in the place of the action that results from the rule group evaluation. ',
  },
)

export const AwsWafRegionalWebAclRulesListDetailsSchema = t.Object(
  {
    Action: t.Optional(
      t.Intersect([AwsWafRegionalWebAclRulesListActionDetailsSchema, t.Unknown()]),
    ),
    OverrideAction: t.Optional(
      t.Intersect([AwsWafRegionalWebAclRulesListOverrideActionDetailsSchema, t.Unknown()]),
    ),
    Priority: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    RuleId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    Type: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  },
  {
    description:
      'A combination of <code>ByteMatchSet</code>, <code>IPSet</code>, and/or <code>SqlInjectionMatchSet</code> objects that identify the web requests that you want to allow, block, or count. ',
  },
)

export const AwsWafRegionalWebAclRulesListSchema = t.Array(
  AwsWafRegionalWebAclRulesListDetailsSchema,
)

export const AwsWafRegionalWebAclDetailsSchema = t.Object(
  {
    DefaultAction: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    MetricName: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    RulesList: t.Optional(t.Intersect([AwsWafRegionalWebAclRulesListSchema, t.Unknown()])),
    WebAclId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  },
  {
    description:
      'Provides information about the web access control list (web ACL). The web ACL contains the rules that identify the requests that you want to allow, block, or count. ',
  },
)

export const AwsWafRulePredicateListDetailsSchema = t.Object(
  {
    DataId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    Negated: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    Type: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  },
  {
    description:
      'Provides details about the <code>ByteMatchSet</code>, <code>IPSet</code>, <code>SqlInjectionMatchSet</code>, <code>XssMatchSet</code>, <code>RegexMatchSet</code>, <code>GeoMatchSet</code>, and <code>SizeConstraintSet</code> objects that you want to add to a rule and, for each object, indicates whether you want to negate the settings. ',
  },
)

export const AwsWafRulePredicateListSchema = t.Array(AwsWafRulePredicateListDetailsSchema)

export const AwsWafRuleDetailsSchema = t.Object(
  {
    MetricName: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    PredicateList: t.Optional(t.Intersect([AwsWafRulePredicateListSchema, t.Unknown()])),
    RuleId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  },
  {
    description:
      'Provides information about a WAF rule. This rule specifies the web requests that you want to allow, block, or count. ',
  },
)

export const AwsWafRuleGroupRulesActionDetailsSchema = t.Object(
  { Type: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])) },
  {
    description:
      'Provides information about what action WAF should take on a web request when it matches the criteria defined in the rule. ',
  },
)

export const AwsWafRuleGroupRulesDetailsSchema = t.Object(
  {
    Action: t.Optional(t.Intersect([AwsWafRuleGroupRulesActionDetailsSchema, t.Unknown()])),
    Priority: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    RuleId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    Type: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  },
  {
    description:
      'Provides information about the rules attached to the rule group. These rules identify the web requests that you want to allow, block, or count. ',
  },
)

export const AwsWafRuleGroupRulesListSchema = t.Array(AwsWafRuleGroupRulesDetailsSchema)

export const AwsWafRuleGroupDetailsSchema = t.Object(
  {
    MetricName: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    RuleGroupId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    Rules: t.Optional(t.Intersect([AwsWafRuleGroupRulesListSchema, t.Unknown()])),
  },
  {
    description:
      'Provides information about an WAF rule group. A rule group is a collection of rules for inspecting and controlling web requests. ',
  },
)

export const AwsEcsTaskVolumeHostDetailsSchema = t.Object(
  { SourcePath: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])) },
  { description: 'Provides details on a container instance bind mount host volume. ' },
)

export const AwsEcsTaskVolumeDetailsSchema = t.Object(
  {
    Name: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    Host: t.Optional(t.Intersect([AwsEcsTaskVolumeHostDetailsSchema, t.Unknown()])),
  },
  { description: "Provides information about a data volume that's used in a task definition. " },
)

export const AwsEcsTaskVolumeDetailsListSchema = t.Array(AwsEcsTaskVolumeDetailsSchema)

export const AwsEcsContainerDetailsListSchema = t.Array(AwsEcsContainerDetailsSchema)

export const AwsEcsTaskDetailsSchema = t.Object(
  {
    ClusterArn: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    TaskDefinitionArn: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    Version: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    CreatedAt: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    StartedAt: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    StartedBy: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    Group: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    Volumes: t.Optional(t.Intersect([AwsEcsTaskVolumeDetailsListSchema, t.Unknown()])),
    Containers: t.Optional(t.Intersect([AwsEcsContainerDetailsListSchema, t.Unknown()])),
  },
  { description: 'Provides details about a task in a cluster. ' },
)

export const AwsBackupBackupVaultNotificationsDetailsSchema = t.Object(
  {
    BackupVaultEvents: t.Optional(t.Intersect([NonEmptyStringListSchema, t.Unknown()])),
    SnsTopicArn: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  },
  {
    description:
      'Provides details about the Amazon SNS event notifications for the specified backup vault. ',
  },
)

export const AwsBackupBackupVaultDetailsSchema = t.Object(
  {
    BackupVaultArn: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    BackupVaultName: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    EncryptionKeyArn: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    Notifications: t.Optional(
      t.Intersect([AwsBackupBackupVaultNotificationsDetailsSchema, t.Unknown()]),
    ),
    AccessPolicy: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  },
  {
    description:
      'Provides details about an Backup backup vault. In Backup, a backup vault is a container that stores and organizes your backups. ',
  },
)

export const AwsBackupBackupPlanAdvancedBackupSettingsDetailsSchema = t.Object(
  {
    BackupOptions: t.Optional(t.Intersect([FieldMapSchema, t.Unknown()])),
    ResourceType: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  },
  { description: 'Provides a list of backup options for each resource type. ' },
)

export const AwsBackupBackupPlanAdvancedBackupSettingsListSchema = t.Array(
  AwsBackupBackupPlanAdvancedBackupSettingsDetailsSchema,
)

export const AwsBackupBackupPlanLifecycleDetailsSchema = t.Object(
  {
    DeleteAfterDays: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    MoveToColdStorageAfterDays: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
  },
  {
    description:
      'Provides lifecycle details for the backup plan. A lifecycle defines when a backup is transitioned to cold storage and when it expires. ',
  },
)

export const AwsBackupBackupPlanRuleCopyActionsDetailsSchema = t.Object(
  {
    DestinationBackupVaultArn: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    Lifecycle: t.Optional(t.Intersect([AwsBackupBackupPlanLifecycleDetailsSchema, t.Unknown()])),
  },
  {
    description:
      'An array of <code>CopyAction</code> objects, each of which contains details of the copy operation. ',
  },
)

export const AwsBackupBackupPlanRuleCopyActionsListSchema = t.Array(
  AwsBackupBackupPlanRuleCopyActionsDetailsSchema,
)

export const AwsBackupBackupPlanRuleDetailsSchema = t.Object(
  {
    TargetBackupVault: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    StartWindowMinutes: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    ScheduleExpression: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    RuleName: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    RuleId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    EnableContinuousBackup: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    CompletionWindowMinutes: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    CopyActions: t.Optional(
      t.Intersect([AwsBackupBackupPlanRuleCopyActionsListSchema, t.Unknown()]),
    ),
    Lifecycle: t.Optional(t.Intersect([AwsBackupBackupPlanLifecycleDetailsSchema, t.Unknown()])),
  },
  {
    description:
      'Provides details about an array of <code>BackupRule</code> objects, each of which specifies a scheduled task that is used to back up a selection of resources. ',
  },
)

export const AwsBackupBackupPlanRuleListSchema = t.Array(AwsBackupBackupPlanRuleDetailsSchema)

export const AwsBackupBackupPlanBackupPlanDetailsSchema = t.Object(
  {
    BackupPlanName: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    AdvancedBackupSettings: t.Optional(
      t.Intersect([AwsBackupBackupPlanAdvancedBackupSettingsListSchema, t.Unknown()]),
    ),
    BackupPlanRule: t.Optional(t.Intersect([AwsBackupBackupPlanRuleListSchema, t.Unknown()])),
  },
  {
    description:
      'Provides details about an Backup backup plan and an array of <code>BackupRule</code> objects, each of which specifies a backup rule. ',
  },
)

export const AwsBackupBackupPlanDetailsSchema = t.Object(
  {
    BackupPlan: t.Optional(t.Intersect([AwsBackupBackupPlanBackupPlanDetailsSchema, t.Unknown()])),
    BackupPlanArn: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    BackupPlanId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    VersionId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  },
  {
    description:
      'Provides details about an Backup backup plan and an array of <code>BackupRule</code> objects, each of which specifies a backup rule. ',
  },
)

export const AwsBackupRecoveryPointCalculatedLifecycleDetailsSchema = t.Object(
  {
    DeleteAt: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    MoveToColdStorageAt: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  },
  {
    description:
      'Specifies how long in days before a recovery point transitions to cold storage or is deleted. ',
  },
)

export const AwsBackupRecoveryPointCreatedByDetailsSchema = t.Object(
  {
    BackupPlanArn: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    BackupPlanId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    BackupPlanVersion: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    BackupRuleId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  },
  {
    description:
      'Contains information about the backup plan and rule that Backup used to initiate the recovery point backup. ',
  },
)

export const AwsBackupRecoveryPointLifecycleDetailsSchema = t.Object(
  {
    DeleteAfterDays: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    MoveToColdStorageAfterDays: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
  },
  {
    description:
      'Contains an array of Transition objects specifying how long in days before a recovery point transitions to cold storage or is deleted. ',
  },
)

export const AwsBackupRecoveryPointDetailsSchema = t.Object(
  {
    BackupSizeInBytes: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    BackupVaultArn: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    BackupVaultName: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    CalculatedLifecycle: t.Optional(
      t.Intersect([AwsBackupRecoveryPointCalculatedLifecycleDetailsSchema, t.Unknown()]),
    ),
    CompletionDate: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    CreatedBy: t.Optional(t.Intersect([AwsBackupRecoveryPointCreatedByDetailsSchema, t.Unknown()])),
    CreationDate: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    EncryptionKeyArn: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    IamRoleArn: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    IsEncrypted: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    LastRestoreTime: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    Lifecycle: t.Optional(t.Intersect([AwsBackupRecoveryPointLifecycleDetailsSchema, t.Unknown()])),
    RecoveryPointArn: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    ResourceArn: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    ResourceType: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    SourceBackupVaultArn: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    StatusMessage: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    StorageClass: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  },
  {
    description:
      'Contains detailed information about the recovery points stored in an Backup backup vault. A backup, or recovery point, represents the content of a resource at a specified time. ',
  },
)

export const AwsEc2LaunchTemplateDataBlockDeviceMappingSetEbsDetailsSchema = t.Object(
  {
    DeleteOnTermination: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    Encrypted: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    Iops: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    KmsKeyId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    SnapshotId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    Throughput: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    VolumeSize: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    VolumeType: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  },
  {
    description:
      ' Parameters for a block device for an Amazon Elastic Block Store (Amazon EBS) volume in an Amazon EC2 launch template. ',
  },
)

export const AwsEc2LaunchTemplateDataBlockDeviceMappingSetDetailsSchema = t.Object(
  {
    DeviceName: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    Ebs: t.Optional(
      t.Intersect([AwsEc2LaunchTemplateDataBlockDeviceMappingSetEbsDetailsSchema, t.Unknown()]),
    ),
    NoDevice: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    VirtualName: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  },
  {
    description:
      ' Information about a block device mapping for an Amazon Elastic Compute Cloud (Amazon EC2) launch template. ',
  },
)

export const AwsEc2LaunchTemplateDataBlockDeviceMappingSetListSchema = t.Array(
  AwsEc2LaunchTemplateDataBlockDeviceMappingSetDetailsSchema,
)

export const AwsEc2LaunchTemplateDataCapacityReservationSpecificationCapacityReservationTargetDetailsSchema =
  t.Object(
    {
      CapacityReservationId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
      CapacityReservationResourceGroupArn: t.Optional(
        t.Intersect([NonEmptyStringSchema, t.Unknown()]),
      ),
    },
    {
      description:
        ' Information about the target Capacity Reservation or Capacity Reservation group in which to run an Amazon EC2 instance. ',
    },
  )

export const AwsEc2LaunchTemplateDataCapacityReservationSpecificationDetailsSchema = t.Object(
  {
    CapacityReservationPreference: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    CapacityReservationTarget: t.Optional(
      t.Intersect([
        AwsEc2LaunchTemplateDataCapacityReservationSpecificationCapacityReservationTargetDetailsSchema,
        t.Unknown(),
      ]),
    ),
  },
  {
    description: ' Specifies the Capacity Reservation targeting option of an Amazon EC2 instance. ',
  },
)

export const AwsEc2LaunchTemplateDataCpuOptionsDetailsSchema = t.Object(
  {
    CoreCount: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    ThreadsPerCore: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
  },
  {
    description:
      ' Specifies the CPU options for an Amazon EC2 instance. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/instance-optimize-cpu.html">Optimize CPU options</a> in the <i>Amazon Elastic Compute Cloud User Guide</i>. ',
  },
)

export const AwsEc2LaunchTemplateDataCreditSpecificationDetailsSchema = t.Object(
  { CpuCredits: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])) },
  {
    description:
      ' Specifies the credit option for CPU usage of a T2, T3, or T3a Amazon EC2 instance. ',
  },
)

export const AwsEc2LaunchTemplateDataElasticGpuSpecificationSetDetailsSchema = t.Object(
  { Type: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])) },
  {
    description:
      ' Provides details about an Elastic Graphics specification for an Amazon EC2 launch template. ',
  },
)

export const AwsEc2LaunchTemplateDataElasticGpuSpecificationSetListSchema = t.Array(
  AwsEc2LaunchTemplateDataElasticGpuSpecificationSetDetailsSchema,
)

export const AwsEc2LaunchTemplateDataElasticInferenceAcceleratorSetDetailsSchema = t.Object(
  {
    Count: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    Type: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  },
  { description: ' Provides details for an Amazon Elastic Inference accelerator. ' },
)

export const AwsEc2LaunchTemplateDataElasticInferenceAcceleratorSetListSchema = t.Array(
  AwsEc2LaunchTemplateDataElasticInferenceAcceleratorSetDetailsSchema,
)

export const AwsEc2LaunchTemplateDataEnclaveOptionsDetailsSchema = t.Object(
  { Enabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])) },
  {
    description:
      ' Indicates whether the instance is enabled for Amazon Web Services Nitro Enclaves. ',
  },
)

export const AwsEc2LaunchTemplateDataHibernationOptionsDetailsSchema = t.Object(
  { Configured: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])) },
  { description: ' Specifies whether your Amazon EC2 instance is configured for hibernation. ' },
)

export const AwsEc2LaunchTemplateDataIamInstanceProfileDetailsSchema = t.Object(
  {
    Arn: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  },
  {
    description:
      ' Provides details for an Identity and Access Management (IAM) instance profile, which is a container for an IAM role for your instance. ',
  },
)

export const AwsEc2LaunchTemplateDataInstanceMarketOptionsSpotOptionsDetailsSchema = t.Object(
  {
    BlockDurationMinutes: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    InstanceInterruptionBehavior: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    MaxPrice: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    SpotInstanceType: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    ValidUntil: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  },
  { description: ' Provides details about the market (purchasing) options for Spot Instances. ' },
)

export const AwsEc2LaunchTemplateDataInstanceMarketOptionsDetailsSchema = t.Object(
  {
    MarketType: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    SpotOptions: t.Optional(
      t.Intersect([
        AwsEc2LaunchTemplateDataInstanceMarketOptionsSpotOptionsDetailsSchema,
        t.Unknown(),
      ]),
    ),
  },
  {
    description:
      ' Provides details about the market (purchasing) option for an Amazon EC2 instance. ',
  },
)

export const AwsEc2LaunchTemplateDataInstanceRequirementsAcceleratorCountDetailsSchema = t.Object(
  {
    Max: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    Min: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
  },
  {
    description:
      ' The minimum and maximum number of accelerators (GPUs, FPGAs, or Amazon Web Services Inferentia chips) on an Amazon EC2 instance. ',
  },
)

export const AwsEc2LaunchTemplateDataInstanceRequirementsAcceleratorTotalMemoryMiBDetailsSchema =
  t.Object(
    {
      Max: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
      Min: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    },
    {
      description:
        ' The minimum and maximum amount of memory, in MiB, for the accelerators on an Amazon EC2 instance. ',
    },
  )

export const AwsEc2LaunchTemplateDataInstanceRequirementsBaselineEbsBandwidthMbpsDetailsSchema =
  t.Object(
    {
      Max: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
      Min: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    },
    {
      description:
        ' The minimum and maximum baseline bandwidth to Amazon Elastic Block Store (Amazon EBS), in Mbps. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ebs-optimized.html">Amazon EBS–optimized instances </a> in the <i>Amazon EC2 User Guide</i>. ',
    },
  )

export const AwsEc2LaunchTemplateDataInstanceRequirementsMemoryGiBPerVCpuDetailsSchema = t.Object(
  {
    Max: t.Optional(t.Intersect([DoubleSchema, t.Unknown()])),
    Min: t.Optional(t.Intersect([DoubleSchema, t.Unknown()])),
  },
  { description: ' The minimum and maximum amount of memory per vCPU, in GiB. ' },
)

export const AwsEc2LaunchTemplateDataInstanceRequirementsMemoryMiBDetailsSchema = t.Object(
  {
    Max: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    Min: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
  },
  {
    description: ' The minimum and maximum amount of memory, in MiB, for an Amazon EC2 instance. ',
  },
)

export const AwsEc2LaunchTemplateDataInstanceRequirementsNetworkInterfaceCountDetailsSchema =
  t.Object(
    {
      Max: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
      Min: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    },
    {
      description:
        ' The minimum and maximum number of network interfaces to be attached to an Amazon EC2 instance. ',
    },
  )

export const AwsEc2LaunchTemplateDataInstanceRequirementsTotalLocalStorageGBDetailsSchema =
  t.Object(
    {
      Max: t.Optional(t.Intersect([DoubleSchema, t.Unknown()])),
      Min: t.Optional(t.Intersect([DoubleSchema, t.Unknown()])),
    },
    {
      description:
        ' The minimum and maximum amount of total local storage, in GB, that an Amazon EC2 instance uses. ',
    },
  )

export const AwsEc2LaunchTemplateDataInstanceRequirementsVCpuCountDetailsSchema = t.Object(
  {
    Max: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    Min: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
  },
  { description: ' The minimum and maximum number of vCPUs for an Amazon EC2 instance. ' },
)

export const AwsEc2LaunchTemplateDataInstanceRequirementsDetailsSchema = t.Object(
  {
    AcceleratorCount: t.Optional(
      t.Intersect([
        AwsEc2LaunchTemplateDataInstanceRequirementsAcceleratorCountDetailsSchema,
        t.Unknown(),
      ]),
    ),
    AcceleratorManufacturers: t.Optional(t.Intersect([NonEmptyStringListSchema, t.Unknown()])),
    AcceleratorNames: t.Optional(t.Intersect([NonEmptyStringListSchema, t.Unknown()])),
    AcceleratorTotalMemoryMiB: t.Optional(
      t.Intersect([
        AwsEc2LaunchTemplateDataInstanceRequirementsAcceleratorTotalMemoryMiBDetailsSchema,
        t.Unknown(),
      ]),
    ),
    AcceleratorTypes: t.Optional(t.Intersect([NonEmptyStringListSchema, t.Unknown()])),
    BareMetal: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    BaselineEbsBandwidthMbps: t.Optional(
      t.Intersect([
        AwsEc2LaunchTemplateDataInstanceRequirementsBaselineEbsBandwidthMbpsDetailsSchema,
        t.Unknown(),
      ]),
    ),
    BurstablePerformance: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    CpuManufacturers: t.Optional(t.Intersect([NonEmptyStringListSchema, t.Unknown()])),
    ExcludedInstanceTypes: t.Optional(t.Intersect([NonEmptyStringListSchema, t.Unknown()])),
    InstanceGenerations: t.Optional(t.Intersect([NonEmptyStringListSchema, t.Unknown()])),
    LocalStorage: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    LocalStorageTypes: t.Optional(t.Intersect([NonEmptyStringListSchema, t.Unknown()])),
    MemoryGiBPerVCpu: t.Optional(
      t.Intersect([
        AwsEc2LaunchTemplateDataInstanceRequirementsMemoryGiBPerVCpuDetailsSchema,
        t.Unknown(),
      ]),
    ),
    MemoryMiB: t.Optional(
      t.Intersect([
        AwsEc2LaunchTemplateDataInstanceRequirementsMemoryMiBDetailsSchema,
        t.Unknown(),
      ]),
    ),
    NetworkInterfaceCount: t.Optional(
      t.Intersect([
        AwsEc2LaunchTemplateDataInstanceRequirementsNetworkInterfaceCountDetailsSchema,
        t.Unknown(),
      ]),
    ),
    OnDemandMaxPricePercentageOverLowestPrice: t.Optional(
      t.Intersect([IntegerSchema, t.Unknown()]),
    ),
    RequireHibernateSupport: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    SpotMaxPricePercentageOverLowestPrice: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    TotalLocalStorageGB: t.Optional(
      t.Intersect([
        AwsEc2LaunchTemplateDataInstanceRequirementsTotalLocalStorageGBDetailsSchema,
        t.Unknown(),
      ]),
    ),
    VCpuCount: t.Optional(
      t.Intersect([
        AwsEc2LaunchTemplateDataInstanceRequirementsVCpuCountDetailsSchema,
        t.Unknown(),
      ]),
    ),
  },
  { description: ' The attributes for the Amazon EC2 instance types. ' },
)

export const AwsEc2LaunchTemplateDataLicenseSetDetailsSchema = t.Object(
  { LicenseConfigurationArn: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])) },
  { description: ' Provides details about the license configuration for an Amazon EC2 instance. ' },
)

export const AwsEc2LaunchTemplateDataLicenseSetListSchema = t.Array(
  AwsEc2LaunchTemplateDataLicenseSetDetailsSchema,
)

export const AwsEc2LaunchTemplateDataMaintenanceOptionsDetailsSchema = t.Object(
  { AutoRecovery: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])) },
  { description: ' The maintenance options of an Amazon EC2 instance. ' },
)

export const AwsEc2LaunchTemplateDataMetadataOptionsDetailsSchema = t.Object(
  {
    HttpEndpoint: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    HttpProtocolIpv6: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    HttpTokens: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    HttpPutResponseHopLimit: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    InstanceMetadataTags: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  },
  { description: ' Specifies the metadata options for an Amazon EC2 instance. ' },
)

export const AwsEc2LaunchTemplateDataMonitoringDetailsSchema = t.Object(
  { Enabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])) },
  { description: ' The monitoring for an Amazon EC2 instance. ' },
)

export const AwsEc2LaunchTemplateDataNetworkInterfaceSetIpv4PrefixesDetailsSchema = t.Object(
  { Ipv4Prefix: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])) },
  { description: ' Provides details on one or more IPv4 prefixes for a network interface. ' },
)

export const AwsEc2LaunchTemplateDataNetworkInterfaceSetIpv4PrefixesListSchema = t.Array(
  AwsEc2LaunchTemplateDataNetworkInterfaceSetIpv4PrefixesDetailsSchema,
)

export const AwsEc2LaunchTemplateDataNetworkInterfaceSetIpv6AddressesDetailsSchema = t.Object(
  { Ipv6Address: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])) },
  { description: ' Specifies an IPv6 address in an Amazon EC2 launch template. ' },
)

export const AwsEc2LaunchTemplateDataNetworkInterfaceSetIpv6AddressesListSchema = t.Array(
  AwsEc2LaunchTemplateDataNetworkInterfaceSetIpv6AddressesDetailsSchema,
)

export const AwsEc2LaunchTemplateDataNetworkInterfaceSetIpv6PrefixesDetailsSchema = t.Object(
  { Ipv6Prefix: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])) },
  {
    description:
      ' Provides details on one or more IPv6 prefixes to be assigned to the network interface. ',
  },
)

export const AwsEc2LaunchTemplateDataNetworkInterfaceSetIpv6PrefixesListSchema = t.Array(
  AwsEc2LaunchTemplateDataNetworkInterfaceSetIpv6PrefixesDetailsSchema,
)

export const AwsEc2LaunchTemplateDataNetworkInterfaceSetPrivateIpAddressesDetailsSchema = t.Object(
  {
    Primary: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    PrivateIpAddress: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  },
  { description: ' One or more private IPv4 addresses. ' },
)

export const AwsEc2LaunchTemplateDataNetworkInterfaceSetPrivateIpAddressesListSchema = t.Array(
  AwsEc2LaunchTemplateDataNetworkInterfaceSetPrivateIpAddressesDetailsSchema,
)

export const AwsEc2LaunchTemplateDataNetworkInterfaceSetDetailsSchema = t.Object(
  {
    AssociateCarrierIpAddress: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    AssociatePublicIpAddress: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    DeleteOnTermination: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    DeviceIndex: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    Groups: t.Optional(t.Intersect([NonEmptyStringListSchema, t.Unknown()])),
    InterfaceType: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    Ipv4PrefixCount: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    Ipv4Prefixes: t.Optional(
      t.Intersect([AwsEc2LaunchTemplateDataNetworkInterfaceSetIpv4PrefixesListSchema, t.Unknown()]),
    ),
    Ipv6AddressCount: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    Ipv6Addresses: t.Optional(
      t.Intersect([
        AwsEc2LaunchTemplateDataNetworkInterfaceSetIpv6AddressesListSchema,
        t.Unknown(),
      ]),
    ),
    Ipv6PrefixCount: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    Ipv6Prefixes: t.Optional(
      t.Intersect([AwsEc2LaunchTemplateDataNetworkInterfaceSetIpv6PrefixesListSchema, t.Unknown()]),
    ),
    NetworkCardIndex: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    NetworkInterfaceId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    PrivateIpAddress: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    PrivateIpAddresses: t.Optional(
      t.Intersect([
        AwsEc2LaunchTemplateDataNetworkInterfaceSetPrivateIpAddressesListSchema,
        t.Unknown(),
      ]),
    ),
    SecondaryPrivateIpAddressCount: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    SubnetId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  },
  {
    description:
      ' One or more network interfaces to attach to an Amazon EC2 instance. If you specify a network interface, you must specify security groups and subnets as part of the network interface. ',
  },
)

export const AwsEc2LaunchTemplateDataNetworkInterfaceSetListSchema = t.Array(
  AwsEc2LaunchTemplateDataNetworkInterfaceSetDetailsSchema,
)

export const AwsEc2LaunchTemplateDataPlacementDetailsSchema = t.Object(
  {
    Affinity: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    AvailabilityZone: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    GroupName: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    HostId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    HostResourceGroupArn: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    PartitionNumber: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    SpreadDomain: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    Tenancy: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  },
  { description: ' Provides details about the placement of an Amazon EC2 instance. ' },
)

export const AwsEc2LaunchTemplateDataPrivateDnsNameOptionsDetailsSchema = t.Object(
  {
    EnableResourceNameDnsAAAARecord: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    EnableResourceNameDnsARecord: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    HostnameType: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  },
  { description: ' Describes the options for Amazon EC2 instance hostnames. ' },
)

export const AwsEc2LaunchTemplateDataDetailsSchema = t.Object(
  {
    BlockDeviceMappingSet: t.Optional(
      t.Intersect([AwsEc2LaunchTemplateDataBlockDeviceMappingSetListSchema, t.Unknown()]),
    ),
    CapacityReservationSpecification: t.Optional(
      t.Intersect([
        AwsEc2LaunchTemplateDataCapacityReservationSpecificationDetailsSchema,
        t.Unknown(),
      ]),
    ),
    CpuOptions: t.Optional(
      t.Intersect([AwsEc2LaunchTemplateDataCpuOptionsDetailsSchema, t.Unknown()]),
    ),
    CreditSpecification: t.Optional(
      t.Intersect([AwsEc2LaunchTemplateDataCreditSpecificationDetailsSchema, t.Unknown()]),
    ),
    DisableApiStop: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    DisableApiTermination: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    EbsOptimized: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    ElasticGpuSpecificationSet: t.Optional(
      t.Intersect([AwsEc2LaunchTemplateDataElasticGpuSpecificationSetListSchema, t.Unknown()]),
    ),
    ElasticInferenceAcceleratorSet: t.Optional(
      t.Intersect([AwsEc2LaunchTemplateDataElasticInferenceAcceleratorSetListSchema, t.Unknown()]),
    ),
    EnclaveOptions: t.Optional(
      t.Intersect([AwsEc2LaunchTemplateDataEnclaveOptionsDetailsSchema, t.Unknown()]),
    ),
    HibernationOptions: t.Optional(
      t.Intersect([AwsEc2LaunchTemplateDataHibernationOptionsDetailsSchema, t.Unknown()]),
    ),
    IamInstanceProfile: t.Optional(
      t.Intersect([AwsEc2LaunchTemplateDataIamInstanceProfileDetailsSchema, t.Unknown()]),
    ),
    ImageId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    InstanceInitiatedShutdownBehavior: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    InstanceMarketOptions: t.Optional(
      t.Intersect([AwsEc2LaunchTemplateDataInstanceMarketOptionsDetailsSchema, t.Unknown()]),
    ),
    InstanceRequirements: t.Optional(
      t.Intersect([AwsEc2LaunchTemplateDataInstanceRequirementsDetailsSchema, t.Unknown()]),
    ),
    InstanceType: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    KernelId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    KeyName: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    LicenseSet: t.Optional(
      t.Intersect([AwsEc2LaunchTemplateDataLicenseSetListSchema, t.Unknown()]),
    ),
    MaintenanceOptions: t.Optional(
      t.Intersect([AwsEc2LaunchTemplateDataMaintenanceOptionsDetailsSchema, t.Unknown()]),
    ),
    MetadataOptions: t.Optional(
      t.Intersect([AwsEc2LaunchTemplateDataMetadataOptionsDetailsSchema, t.Unknown()]),
    ),
    Monitoring: t.Optional(
      t.Intersect([AwsEc2LaunchTemplateDataMonitoringDetailsSchema, t.Unknown()]),
    ),
    NetworkInterfaceSet: t.Optional(
      t.Intersect([AwsEc2LaunchTemplateDataNetworkInterfaceSetListSchema, t.Unknown()]),
    ),
    Placement: t.Optional(
      t.Intersect([AwsEc2LaunchTemplateDataPlacementDetailsSchema, t.Unknown()]),
    ),
    PrivateDnsNameOptions: t.Optional(
      t.Intersect([AwsEc2LaunchTemplateDataPrivateDnsNameOptionsDetailsSchema, t.Unknown()]),
    ),
    RamDiskId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    SecurityGroupIdSet: t.Optional(t.Intersect([NonEmptyStringListSchema, t.Unknown()])),
    SecurityGroupSet: t.Optional(t.Intersect([NonEmptyStringListSchema, t.Unknown()])),
    UserData: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  },
  {
    description:
      ' The information to include in an Amazon Elastic Compute Cloud (Amazon EC2) launch template. ',
  },
)

export const AwsEc2LaunchTemplateDetailsSchema = t.Object(
  {
    LaunchTemplateName: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    Id: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    LaunchTemplateData: t.Optional(
      t.Intersect([AwsEc2LaunchTemplateDataDetailsSchema, t.Unknown()]),
    ),
    DefaultVersionNumber: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    LatestVersionNumber: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
  },
  {
    description:
      ' Specifies the properties for creating an Amazon Elastic Compute Cloud (Amazon EC2) launch template. ',
  },
)

export const AwsSageMakerNotebookInstanceMetadataServiceConfigurationDetailsSchema = t.Object(
  {
    MinimumInstanceMetadataServiceVersion: t.Optional(
      t.Intersect([NonEmptyStringSchema, t.Unknown()]),
    ),
  },
  {
    description:
      ' Information on the instance metadata service (IMDS) configuration of the notebook instance. ',
  },
)

export const AwsSageMakerNotebookInstanceDetailsSchema = t.Object(
  {
    AcceleratorTypes: t.Optional(t.Intersect([NonEmptyStringListSchema, t.Unknown()])),
    AdditionalCodeRepositories: t.Optional(t.Intersect([NonEmptyStringListSchema, t.Unknown()])),
    DefaultCodeRepository: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    DirectInternetAccess: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    FailureReason: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    InstanceMetadataServiceConfiguration: t.Optional(
      t.Intersect([
        AwsSageMakerNotebookInstanceMetadataServiceConfigurationDetailsSchema,
        t.Unknown(),
      ]),
    ),
    InstanceType: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    KmsKeyId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    NetworkInterfaceId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    NotebookInstanceArn: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    NotebookInstanceLifecycleConfigName: t.Optional(
      t.Intersect([NonEmptyStringSchema, t.Unknown()]),
    ),
    NotebookInstanceName: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    NotebookInstanceStatus: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    PlatformIdentifier: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    RoleArn: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    RootAccess: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    SecurityGroups: t.Optional(t.Intersect([NonEmptyStringListSchema, t.Unknown()])),
    SubnetId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    Url: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    VolumeSizeInGB: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
  },
  { description: ' Provides details about an Amazon SageMaker notebook instance. ' },
)

export const AwsWafv2WebAclCaptchaConfigImmunityTimePropertyDetailsSchema = t.Object(
  { ImmunityTime: t.Optional(t.Intersect([LongSchema, t.Unknown()])) },
  {
    description:
      ' Used for CAPTCHA and challenge token settings. Determines how long a CAPTCHA or challenge timestamp remains valid after WAF updates it for a successful CAPTCHA or challenge response. ',
  },
)

export const AwsWafv2WebAclCaptchaConfigDetailsSchema = t.Object(
  {
    ImmunityTimeProperty: t.Optional(
      t.Intersect([AwsWafv2WebAclCaptchaConfigImmunityTimePropertyDetailsSchema, t.Unknown()]),
    ),
  },
  {
    description:
      " Specifies how WAF should handle CAPTCHA evaluations for rules that don't have their own <code>CaptchaConfig</code> settings. ",
  },
)

export const AwsWafv2CustomHttpHeaderSchema = t.Object(
  {
    Name: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    Value: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  },
  { description: ' A custom header for custom request and response handling. ' },
)

export const AwsWafv2InsertHeadersListSchema = t.Array(AwsWafv2CustomHttpHeaderSchema)

export const AwsWafv2CustomRequestHandlingDetailsSchema = t.Object(
  { InsertHeaders: t.Optional(t.Intersect([AwsWafv2InsertHeadersListSchema, t.Unknown()])) },
  {
    description:
      " Custom request handling behavior that inserts custom headers into a web request. WAF uses custom request handling when the rule action doesn't block the request. ",
  },
)

export const AwsWafv2ActionAllowDetailsSchema = t.Object(
  {
    CustomRequestHandling: t.Optional(
      t.Intersect([AwsWafv2CustomRequestHandlingDetailsSchema, t.Unknown()]),
    ),
  },
  {
    description:
      ' Specifies that WAF should allow the request and optionally defines additional custom handling for the request. ',
  },
)

export const AwsWafv2CustomResponseDetailsSchema = t.Object(
  {
    CustomResponseBodyKey: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    ResponseCode: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    ResponseHeaders: t.Optional(t.Intersect([AwsWafv2InsertHeadersListSchema, t.Unknown()])),
  },
  {
    description:
      ' A custom response to send to the client. You can define a custom response for rule actions and default web ACL actions that are set to block. ',
  },
)

export const AwsWafv2ActionBlockDetailsSchema = t.Object(
  { CustomResponse: t.Optional(t.Intersect([AwsWafv2CustomResponseDetailsSchema, t.Unknown()])) },
  {
    description:
      ' Specifies that WAF should block the request and optionally defines additional custom handling for the response to the web request. ',
  },
)

export const AwsWafv2WebAclActionDetailsSchema = t.Object(
  {
    Allow: t.Optional(t.Intersect([AwsWafv2ActionAllowDetailsSchema, t.Unknown()])),
    Block: t.Optional(t.Intersect([AwsWafv2ActionBlockDetailsSchema, t.Unknown()])),
  },
  {
    description:
      ' Specifies the action that Amazon CloudFront or WAF takes when a web request matches the conditions in the rule. ',
  },
)

export const AwsWafv2RulesActionCaptchaDetailsSchema = t.Object(
  {
    CustomRequestHandling: t.Optional(
      t.Intersect([AwsWafv2CustomRequestHandlingDetailsSchema, t.Unknown()]),
    ),
  },
  { description: ' Specifies that WAF should run a CAPTCHA check against the request. ' },
)

export const AwsWafv2RulesActionCountDetailsSchema = t.Object(
  {
    CustomRequestHandling: t.Optional(
      t.Intersect([AwsWafv2CustomRequestHandlingDetailsSchema, t.Unknown()]),
    ),
  },
  { description: ' Specifies that WAF should count the request. ' },
)

export const AwsWafv2RulesActionDetailsSchema = t.Object(
  {
    Allow: t.Optional(t.Intersect([AwsWafv2ActionAllowDetailsSchema, t.Unknown()])),
    Block: t.Optional(t.Intersect([AwsWafv2ActionBlockDetailsSchema, t.Unknown()])),
    Captcha: t.Optional(t.Intersect([AwsWafv2RulesActionCaptchaDetailsSchema, t.Unknown()])),
    Count: t.Optional(t.Intersect([AwsWafv2RulesActionCountDetailsSchema, t.Unknown()])),
  },
  {
    description:
      " The action that WAF should take on a web request when it matches a rule's statement. Settings at the web ACL level can override the rule action setting. ",
  },
)

export const AwsWafv2VisibilityConfigDetailsSchema = t.Object(
  {
    CloudWatchMetricsEnabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    MetricName: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    SampledRequestsEnabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  {
    description:
      ' Defines and enables Amazon CloudWatch metrics and web request sample collection. ',
  },
)

export const AwsWafv2RulesDetailsSchema = t.Object(
  {
    Action: t.Optional(t.Intersect([AwsWafv2RulesActionDetailsSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    OverrideAction: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    Priority: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    VisibilityConfig: t.Optional(t.Intersect([AwsWafv2VisibilityConfigDetailsSchema, t.Unknown()])),
  },
  {
    description:
      ' Provides details about rules in a rule group. A rule identifies web requests that you want to allow, block, or count. Each rule includes one top-level Statement that WAF uses to identify matching web requests, and parameters that govern how WAF handles them. ',
  },
)

export const AwsWafv2RulesListSchema = t.Array(AwsWafv2RulesDetailsSchema)

export const AwsWafv2WebAclDetailsSchema = t.Object(
  {
    Name: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    Arn: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    ManagedbyFirewallManager: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    Id: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    Capacity: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    CaptchaConfig: t.Optional(t.Intersect([AwsWafv2WebAclCaptchaConfigDetailsSchema, t.Unknown()])),
    DefaultAction: t.Optional(t.Intersect([AwsWafv2WebAclActionDetailsSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    Rules: t.Optional(t.Intersect([AwsWafv2RulesListSchema, t.Unknown()])),
    VisibilityConfig: t.Optional(t.Intersect([AwsWafv2VisibilityConfigDetailsSchema, t.Unknown()])),
  },
  { description: ' Details about an WAFv2 web Access Control List (ACL). ' },
)

export const AwsWafv2RuleGroupDetailsSchema = t.Object(
  {
    Capacity: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    Id: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    Arn: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    Rules: t.Optional(t.Intersect([AwsWafv2RulesListSchema, t.Unknown()])),
    Scope: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    VisibilityConfig: t.Optional(t.Intersect([AwsWafv2VisibilityConfigDetailsSchema, t.Unknown()])),
  },
  { description: ' Details about an WAFv2 rule group. ' },
)

export const AssociationStateDetailsSchema = t.Object(
  {
    State: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    StatusMessage: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  },
  {
    description:
      ' Describes the state of an association between a route table and a subnet or gateway. ',
  },
)

export const AssociationSetDetailsSchema = t.Object(
  {
    AssociationState: t.Optional(t.Intersect([AssociationStateDetailsSchema, t.Unknown()])),
    GatewayId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    Main: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    RouteTableAssociationId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    RouteTableId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    SubnetId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  },
  { description: ' The associations between a route table and one or more subnets or a gateway. ' },
)

export const AssociationSetListSchema = t.Array(AssociationSetDetailsSchema)

export const PropagatingVgwSetDetailsSchema = t.Object(
  { GatewayId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])) },
  { description: ' Describes a virtual private gateway propagating route. ' },
)

export const PropagatingVgwSetListSchema = t.Array(PropagatingVgwSetDetailsSchema)

export const RouteSetDetailsSchema = t.Object(
  {
    CarrierGatewayId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    CoreNetworkArn: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    DestinationCidrBlock: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    DestinationIpv6CidrBlock: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    DestinationPrefixListId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    EgressOnlyInternetGatewayId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    GatewayId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    InstanceId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    InstanceOwnerId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    LocalGatewayId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    NatGatewayId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    NetworkInterfaceId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    Origin: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    State: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    TransitGatewayId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    VpcPeeringConnectionId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  },
  { description: ' Provides details about the routes in the route table. ' },
)

export const RouteSetListSchema = t.Array(RouteSetDetailsSchema)

export const AwsEc2RouteTableDetailsSchema = t.Object(
  {
    AssociationSet: t.Optional(t.Intersect([AssociationSetListSchema, t.Unknown()])),
    OwnerId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    PropagatingVgwSet: t.Optional(t.Intersect([PropagatingVgwSetListSchema, t.Unknown()])),
    RouteTableId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    RouteSet: t.Optional(t.Intersect([RouteSetListSchema, t.Unknown()])),
    VpcId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  },
  { description: ' Provides details about a route table for the specified VPC. ' },
)

export const ResourceDetailsSchema = t.Object(
  {
    AwsAutoScalingAutoScalingGroup: t.Optional(
      t.Intersect([AwsAutoScalingAutoScalingGroupDetailsSchema, t.Unknown()]),
    ),
    AwsCodeBuildProject: t.Optional(t.Intersect([AwsCodeBuildProjectDetailsSchema, t.Unknown()])),
    AwsCloudFrontDistribution: t.Optional(
      t.Intersect([AwsCloudFrontDistributionDetailsSchema, t.Unknown()]),
    ),
    AwsEc2Instance: t.Optional(t.Intersect([AwsEc2InstanceDetailsSchema, t.Unknown()])),
    AwsEc2NetworkInterface: t.Optional(
      t.Intersect([AwsEc2NetworkInterfaceDetailsSchema, t.Unknown()]),
    ),
    AwsEc2SecurityGroup: t.Optional(t.Intersect([AwsEc2SecurityGroupDetailsSchema, t.Unknown()])),
    AwsEc2Volume: t.Optional(t.Intersect([AwsEc2VolumeDetailsSchema, t.Unknown()])),
    AwsEc2Vpc: t.Optional(t.Intersect([AwsEc2VpcDetailsSchema, t.Unknown()])),
    AwsEc2Eip: t.Optional(t.Intersect([AwsEc2EipDetailsSchema, t.Unknown()])),
    AwsEc2Subnet: t.Optional(t.Intersect([AwsEc2SubnetDetailsSchema, t.Unknown()])),
    AwsEc2NetworkAcl: t.Optional(t.Intersect([AwsEc2NetworkAclDetailsSchema, t.Unknown()])),
    AwsElbv2LoadBalancer: t.Optional(t.Intersect([AwsElbv2LoadBalancerDetailsSchema, t.Unknown()])),
    AwsElasticBeanstalkEnvironment: t.Optional(
      t.Intersect([AwsElasticBeanstalkEnvironmentDetailsSchema, t.Unknown()]),
    ),
    AwsElasticsearchDomain: t.Optional(
      t.Intersect([AwsElasticsearchDomainDetailsSchema, t.Unknown()]),
    ),
    AwsS3Bucket: t.Optional(t.Intersect([AwsS3BucketDetailsSchema, t.Unknown()])),
    AwsS3AccountPublicAccessBlock: t.Optional(
      t.Intersect([AwsS3AccountPublicAccessBlockDetailsSchema, t.Unknown()]),
    ),
    AwsS3Object: t.Optional(t.Intersect([AwsS3ObjectDetailsSchema, t.Unknown()])),
    AwsSecretsManagerSecret: t.Optional(
      t.Intersect([AwsSecretsManagerSecretDetailsSchema, t.Unknown()]),
    ),
    AwsIamAccessKey: t.Optional(t.Intersect([AwsIamAccessKeyDetailsSchema, t.Unknown()])),
    AwsIamUser: t.Optional(t.Intersect([AwsIamUserDetailsSchema, t.Unknown()])),
    AwsIamPolicy: t.Optional(t.Intersect([AwsIamPolicyDetailsSchema, t.Unknown()])),
    AwsApiGatewayV2Stage: t.Optional(t.Intersect([AwsApiGatewayV2StageDetailsSchema, t.Unknown()])),
    AwsApiGatewayV2Api: t.Optional(t.Intersect([AwsApiGatewayV2ApiDetailsSchema, t.Unknown()])),
    AwsDynamoDbTable: t.Optional(t.Intersect([AwsDynamoDbTableDetailsSchema, t.Unknown()])),
    AwsApiGatewayStage: t.Optional(t.Intersect([AwsApiGatewayStageDetailsSchema, t.Unknown()])),
    AwsApiGatewayRestApi: t.Optional(t.Intersect([AwsApiGatewayRestApiDetailsSchema, t.Unknown()])),
    AwsCloudTrailTrail: t.Optional(t.Intersect([AwsCloudTrailTrailDetailsSchema, t.Unknown()])),
    AwsSsmPatchCompliance: t.Optional(
      t.Intersect([AwsSsmPatchComplianceDetailsSchema, t.Unknown()]),
    ),
    AwsCertificateManagerCertificate: t.Optional(
      t.Intersect([AwsCertificateManagerCertificateDetailsSchema, t.Unknown()]),
    ),
    AwsRedshiftCluster: t.Optional(t.Intersect([AwsRedshiftClusterDetailsSchema, t.Unknown()])),
    AwsElbLoadBalancer: t.Optional(t.Intersect([AwsElbLoadBalancerDetailsSchema, t.Unknown()])),
    AwsIamGroup: t.Optional(t.Intersect([AwsIamGroupDetailsSchema, t.Unknown()])),
    AwsIamRole: t.Optional(t.Intersect([AwsIamRoleDetailsSchema, t.Unknown()])),
    AwsKmsKey: t.Optional(t.Intersect([AwsKmsKeyDetailsSchema, t.Unknown()])),
    AwsLambdaFunction: t.Optional(t.Intersect([AwsLambdaFunctionDetailsSchema, t.Unknown()])),
    AwsLambdaLayerVersion: t.Optional(
      t.Intersect([AwsLambdaLayerVersionDetailsSchema, t.Unknown()]),
    ),
    AwsRdsDbInstance: t.Optional(t.Intersect([AwsRdsDbInstanceDetailsSchema, t.Unknown()])),
    AwsSnsTopic: t.Optional(t.Intersect([AwsSnsTopicDetailsSchema, t.Unknown()])),
    AwsSqsQueue: t.Optional(t.Intersect([AwsSqsQueueDetailsSchema, t.Unknown()])),
    AwsWafWebAcl: t.Optional(t.Intersect([AwsWafWebAclDetailsSchema, t.Unknown()])),
    AwsRdsDbSnapshot: t.Optional(t.Intersect([AwsRdsDbSnapshotDetailsSchema, t.Unknown()])),
    AwsRdsDbClusterSnapshot: t.Optional(
      t.Intersect([AwsRdsDbClusterSnapshotDetailsSchema, t.Unknown()]),
    ),
    AwsRdsDbCluster: t.Optional(t.Intersect([AwsRdsDbClusterDetailsSchema, t.Unknown()])),
    AwsEcsCluster: t.Optional(t.Intersect([AwsEcsClusterDetailsSchema, t.Unknown()])),
    AwsEcsContainer: t.Optional(t.Intersect([AwsEcsContainerDetailsSchema, t.Unknown()])),
    AwsEcsTaskDefinition: t.Optional(t.Intersect([AwsEcsTaskDefinitionDetailsSchema, t.Unknown()])),
    Container: t.Optional(t.Intersect([ContainerDetailsSchema, t.Unknown()])),
    Other: t.Optional(t.Intersect([FieldMapSchema, t.Unknown()])),
    AwsRdsEventSubscription: t.Optional(
      t.Intersect([AwsRdsEventSubscriptionDetailsSchema, t.Unknown()]),
    ),
    AwsEcsService: t.Optional(t.Intersect([AwsEcsServiceDetailsSchema, t.Unknown()])),
    AwsAutoScalingLaunchConfiguration: t.Optional(
      t.Intersect([AwsAutoScalingLaunchConfigurationDetailsSchema, t.Unknown()]),
    ),
    AwsEc2VpnConnection: t.Optional(t.Intersect([AwsEc2VpnConnectionDetailsSchema, t.Unknown()])),
    AwsEcrContainerImage: t.Optional(t.Intersect([AwsEcrContainerImageDetailsSchema, t.Unknown()])),
    AwsOpenSearchServiceDomain: t.Optional(
      t.Intersect([AwsOpenSearchServiceDomainDetailsSchema, t.Unknown()]),
    ),
    AwsEc2VpcEndpointService: t.Optional(
      t.Intersect([AwsEc2VpcEndpointServiceDetailsSchema, t.Unknown()]),
    ),
    AwsXrayEncryptionConfig: t.Optional(
      t.Intersect([AwsXrayEncryptionConfigDetailsSchema, t.Unknown()]),
    ),
    AwsWafRateBasedRule: t.Optional(t.Intersect([AwsWafRateBasedRuleDetailsSchema, t.Unknown()])),
    AwsWafRegionalRateBasedRule: t.Optional(
      t.Intersect([AwsWafRegionalRateBasedRuleDetailsSchema, t.Unknown()]),
    ),
    AwsEcrRepository: t.Optional(t.Intersect([AwsEcrRepositoryDetailsSchema, t.Unknown()])),
    AwsEksCluster: t.Optional(t.Intersect([AwsEksClusterDetailsSchema, t.Unknown()])),
    AwsNetworkFirewallFirewallPolicy: t.Optional(
      t.Intersect([AwsNetworkFirewallFirewallPolicyDetailsSchema, t.Unknown()]),
    ),
    AwsNetworkFirewallFirewall: t.Optional(
      t.Intersect([AwsNetworkFirewallFirewallDetailsSchema, t.Unknown()]),
    ),
    AwsNetworkFirewallRuleGroup: t.Optional(
      t.Intersect([AwsNetworkFirewallRuleGroupDetailsSchema, t.Unknown()]),
    ),
    AwsRdsDbSecurityGroup: t.Optional(
      t.Intersect([AwsRdsDbSecurityGroupDetailsSchema, t.Unknown()]),
    ),
    AwsKinesisStream: t.Optional(t.Intersect([AwsKinesisStreamDetailsSchema, t.Unknown()])),
    AwsEc2TransitGateway: t.Optional(t.Intersect([AwsEc2TransitGatewayDetailsSchema, t.Unknown()])),
    AwsEfsAccessPoint: t.Optional(t.Intersect([AwsEfsAccessPointDetailsSchema, t.Unknown()])),
    AwsCloudFormationStack: t.Optional(
      t.Intersect([AwsCloudFormationStackDetailsSchema, t.Unknown()]),
    ),
    AwsCloudWatchAlarm: t.Optional(t.Intersect([AwsCloudWatchAlarmDetailsSchema, t.Unknown()])),
    AwsEc2VpcPeeringConnection: t.Optional(
      t.Intersect([AwsEc2VpcPeeringConnectionDetailsSchema, t.Unknown()]),
    ),
    AwsWafRegionalRuleGroup: t.Optional(
      t.Intersect([AwsWafRegionalRuleGroupDetailsSchema, t.Unknown()]),
    ),
    AwsWafRegionalRule: t.Optional(t.Intersect([AwsWafRegionalRuleDetailsSchema, t.Unknown()])),
    AwsWafRegionalWebAcl: t.Optional(t.Intersect([AwsWafRegionalWebAclDetailsSchema, t.Unknown()])),
    AwsWafRule: t.Optional(t.Intersect([AwsWafRuleDetailsSchema, t.Unknown()])),
    AwsWafRuleGroup: t.Optional(t.Intersect([AwsWafRuleGroupDetailsSchema, t.Unknown()])),
    AwsEcsTask: t.Optional(t.Intersect([AwsEcsTaskDetailsSchema, t.Unknown()])),
    AwsBackupBackupVault: t.Optional(t.Intersect([AwsBackupBackupVaultDetailsSchema, t.Unknown()])),
    AwsBackupBackupPlan: t.Optional(t.Intersect([AwsBackupBackupPlanDetailsSchema, t.Unknown()])),
    AwsBackupRecoveryPoint: t.Optional(
      t.Intersect([AwsBackupRecoveryPointDetailsSchema, t.Unknown()]),
    ),
    AwsEc2LaunchTemplate: t.Optional(AwsEc2LaunchTemplateDetailsSchema),
    AwsSageMakerNotebookInstance: t.Optional(AwsSageMakerNotebookInstanceDetailsSchema),
    AwsWafv2WebAcl: t.Optional(AwsWafv2WebAclDetailsSchema),
    AwsWafv2RuleGroup: t.Optional(AwsWafv2RuleGroupDetailsSchema),
    AwsEc2RouteTable: t.Optional(t.Intersect([AwsEc2RouteTableDetailsSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Additional details about a resource related to a finding.</p> <p>To provide the details, use the object that corresponds to the resource type. For example, if the resource type is <code>AwsEc2Instance</code>, then you use the <code>AwsEc2Instance</code> object to provide the details.</p> <p>If the type-specific object does not contain all of the fields you want to populate, then you use the <code>Other</code> object to populate those additional fields.</p> <p>You also use the <code>Other</code> object to populate the details when the selected type does not have a corresponding object.</p>',
  },
)

export const ResourceSchema = t.Object(
  {
    Type: t.Intersect([NonEmptyStringSchema, t.Unknown()]),
    Id: t.Intersect([NonEmptyStringSchema, t.Unknown()]),
    Partition: t.Optional(t.Intersect([PartitionSchema, t.Unknown()])),
    Region: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    ResourceRole: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([FieldMapSchema, t.Unknown()])),
    DataClassification: t.Optional(t.Intersect([DataClassificationDetailsSchema, t.Unknown()])),
    Details: t.Optional(t.Intersect([ResourceDetailsSchema, t.Unknown()])),
  },
  { description: 'A resource related to a finding.' },
)

export const ResourceListSchema = t.Array(ResourceSchema)

export const ComplianceStatusSchema = t.UnionEnum(
  ['PASSED', 'WARNING', 'FAILED', 'NOT_AVAILABLE'],
  { default: undefined },
)

export const StatusReasonSchema = t.Object(
  {
    ReasonCode: t.Intersect([NonEmptyStringSchema, t.Unknown()]),
    Description: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  },
  { description: 'Provides additional context for the value of <code>Compliance.Status</code>.' },
)

export const StatusReasonsListSchema = t.Array(StatusReasonSchema)

export const AssociatedStandardSchema = t.Object(
  { StandardsId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])) },
  {
    description:
      ' Information about an enabled security standard in which a security control is enabled. ',
  },
)

export const AssociatedStandardsListSchema = t.Array(AssociatedStandardSchema)

export const ComplianceSchema = t.Object(
  {
    Status: t.Optional(t.Intersect([ComplianceStatusSchema, t.Unknown()])),
    RelatedRequirements: t.Optional(t.Intersect([RelatedRequirementsListSchema, t.Unknown()])),
    StatusReasons: t.Optional(t.Intersect([StatusReasonsListSchema, t.Unknown()])),
    SecurityControlId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    AssociatedStandards: t.Optional(t.Intersect([AssociatedStandardsListSchema, t.Unknown()])),
  },
  {
    description:
      'Contains finding details that are specific to control-based findings. Only returned for findings generated from controls.',
  },
)

export const VerificationStateSchema = t.UnionEnum(
  ['UNKNOWN', 'TRUE_POSITIVE', 'FALSE_POSITIVE', 'BENIGN_POSITIVE'],
  { default: undefined },
)

export const WorkflowStateSchema = t.UnionEnum(
  ['NEW', 'ASSIGNED', 'IN_PROGRESS', 'DEFERRED', 'RESOLVED'],
  {
    description:
      'This filter is deprecated. Instead, use SeverityLabel or FindingProviderFieldsSeverityLabel.',
    deprecated: true,
    default: undefined,
  },
)

export const WorkflowStatusSchema = t.UnionEnum(['NEW', 'NOTIFIED', 'RESOLVED', 'SUPPRESSED'], {
  default: undefined,
})

export const WorkflowSchema = t.Object(
  { Status: t.Optional(t.Intersect([WorkflowStatusSchema, t.Unknown()])) },
  { description: 'Provides information about the status of the investigation into a finding.' },
)

export const RecordStateSchema = t.UnionEnum(['ACTIVE', 'ARCHIVED'], { default: undefined })

export const RelatedFindingSchema = t.Object(
  {
    ProductArn: t.Intersect([NonEmptyStringSchema, t.Unknown()]),
    Id: t.Intersect([NonEmptyStringSchema, t.Unknown()]),
  },
  { description: 'Details about a related finding.' },
)

export const RelatedFindingListSchema = t.Array(RelatedFindingSchema)

export const NoteSchema = t.Object(
  {
    Text: t.Intersect([NonEmptyStringSchema, t.Unknown()]),
    UpdatedBy: t.Intersect([NonEmptyStringSchema, t.Unknown()]),
    UpdatedAt: t.Intersect([NonEmptyStringSchema, t.Unknown()]),
  },
  { description: 'A user-defined note added to a finding.' },
)

export const SoftwarePackageSchema = t.Object(
  {
    Name: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    Version: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    Epoch: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    Release: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    Architecture: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    PackageManager: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    FilePath: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    FixedInVersion: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    Remediation: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    SourceLayerHash: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    SourceLayerArn: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  },
  { description: 'Information about a software package.' },
)

export const SoftwarePackageListSchema = t.Array(SoftwarePackageSchema)

export const AdjustmentSchema = t.Object(
  {
    Metric: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    Reason: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  },
  { description: 'An adjustment to the CVSS metric.' },
)

export const AdjustmentListSchema = t.Array(AdjustmentSchema)

export const CvssSchema = t.Object(
  {
    Version: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    BaseScore: t.Optional(t.Intersect([DoubleSchema, t.Unknown()])),
    BaseVector: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    Source: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    Adjustments: t.Optional(t.Intersect([AdjustmentListSchema, t.Unknown()])),
  },
  { description: 'CVSS scores from the advisory related to the vulnerability.' },
)

export const CvssListSchema = t.Array(CvssSchema)

export const VulnerabilityVendorSchema = t.Object(
  {
    Name: t.Intersect([NonEmptyStringSchema, t.Unknown()]),
    Url: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    VendorSeverity: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    VendorCreatedAt: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    VendorUpdatedAt: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  },
  { description: 'A vendor that generates a vulnerability report.' },
)

export const VulnerabilityFixAvailableSchema = t.UnionEnum(['YES', 'NO', 'PARTIAL'], {
  default: undefined,
})

export const VulnerabilitySchema = t.Object(
  {
    Id: t.Intersect([NonEmptyStringSchema, t.Unknown()]),
    VulnerablePackages: t.Optional(t.Intersect([SoftwarePackageListSchema, t.Unknown()])),
    Cvss: t.Optional(t.Intersect([CvssListSchema, t.Unknown()])),
    RelatedVulnerabilities: t.Optional(t.Intersect([StringListSchema, t.Unknown()])),
    Vendor: t.Optional(t.Intersect([VulnerabilityVendorSchema, t.Unknown()])),
    ReferenceUrls: t.Optional(t.Intersect([StringListSchema, t.Unknown()])),
    FixAvailable: t.Optional(t.Intersect([VulnerabilityFixAvailableSchema, t.Unknown()])),
  },
  { description: 'A vulnerability associated with a finding.' },
)

export const VulnerabilityListSchema = t.Array(VulnerabilitySchema)

export const PatchSummarySchema = t.Object(
  {
    Id: t.Intersect([NonEmptyStringSchema, t.Unknown()]),
    InstalledCount: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    MissingCount: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    FailedCount: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    InstalledOtherCount: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    InstalledRejectedCount: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    InstalledPendingReboot: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    OperationStartTime: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    OperationEndTime: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    RebootOption: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    Operation: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  },
  {
    description:
      'Provides an overview of the patch compliance status for an instance against a selected compliance standard.',
  },
)

export const IpOrganizationDetailsSchema = t.Object(
  {
    Asn: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    AsnOrg: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    Isp: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    Org: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  },
  { description: 'Provides information about an internet provider.' },
)

export const CountrySchema = t.Object(
  {
    CountryCode: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    CountryName: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  },
  { description: 'Information about a country.' },
)

export const CitySchema = t.Object(
  { CityName: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])) },
  { description: 'Information about a city.' },
)

export const GeoLocationSchema = t.Object(
  {
    Lon: t.Optional(t.Intersect([DoubleSchema, t.Unknown()])),
    Lat: t.Optional(t.Intersect([DoubleSchema, t.Unknown()])),
  },
  { description: 'Provides the latitude and longitude coordinates of a location.' },
)

export const ActionRemoteIpDetailsSchema = t.Object(
  {
    IpAddressV4: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    Organization: t.Optional(t.Intersect([IpOrganizationDetailsSchema, t.Unknown()])),
    Country: t.Optional(t.Intersect([CountrySchema, t.Unknown()])),
    City: t.Optional(t.Intersect([CitySchema, t.Unknown()])),
    GeoLocation: t.Optional(t.Intersect([GeoLocationSchema, t.Unknown()])),
  },
  {
    description:
      'For <code>AwsApiAction</code>, <code>NetworkConnectionAction</code>, and <code>PortProbeAction</code>, <code>RemoteIpDetails</code> provides information about the remote IP address that was involved in the action.',
  },
)

export const ActionRemotePortDetailsSchema = t.Object(
  {
    Port: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    PortName: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  },
  {
    description:
      'Provides information about the remote port that was involved in an attempted network connection.',
  },
)

export const ActionLocalPortDetailsSchema = t.Object(
  {
    Port: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    PortName: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  },
  {
    description:
      'For <code>NetworkConnectionAction</code> and <code>PortProbeDetails</code>, <code>LocalPortDetails</code> provides information about the local port that was involved in the action.',
  },
)

export const NetworkConnectionActionSchema = t.Object(
  {
    ConnectionDirection: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    RemoteIpDetails: t.Optional(t.Intersect([ActionRemoteIpDetailsSchema, t.Unknown()])),
    RemotePortDetails: t.Optional(t.Intersect([ActionRemotePortDetailsSchema, t.Unknown()])),
    LocalPortDetails: t.Optional(t.Intersect([ActionLocalPortDetailsSchema, t.Unknown()])),
    Protocol: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    Blocked: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  {
    description:
      'Provided if <code>ActionType</code> is <code>NETWORK_CONNECTION</code>. It provides details about the attempted network connection that was detected.',
  },
)

export const AwsApiCallActionDomainDetailsSchema = t.Object(
  { Domain: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])) },
  {
    description:
      'Provided if <code>CallerType</code> is <code>domain</code>. It provides information about the DNS domain that issued the API call.',
  },
)

export const AwsApiCallActionSchema = t.Object(
  {
    Api: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    ServiceName: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    CallerType: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    RemoteIpDetails: t.Optional(t.Intersect([ActionRemoteIpDetailsSchema, t.Unknown()])),
    DomainDetails: t.Optional(t.Intersect([AwsApiCallActionDomainDetailsSchema, t.Unknown()])),
    AffectedResources: t.Optional(t.Intersect([FieldMapSchema, t.Unknown()])),
    FirstSeen: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    LastSeen: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  },
  {
    description:
      'Provided if <code>ActionType</code> is <code>AWS_API_CALL</code>. It provides details about the API call that was detected.',
  },
)

export const DnsRequestActionSchema = t.Object(
  {
    Domain: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    Protocol: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    Blocked: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  {
    description:
      'Provided if <code>ActionType</code> is <code>DNS_REQUEST</code>. It provides details about the DNS request that was detected.',
  },
)

export const ActionLocalIpDetailsSchema = t.Object(
  { IpAddressV4: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])) },
  { description: 'Provides information about the IP address where the scanned port is located.' },
)

export const PortProbeDetailSchema = t.Object(
  {
    LocalPortDetails: t.Optional(t.Intersect([ActionLocalPortDetailsSchema, t.Unknown()])),
    LocalIpDetails: t.Optional(t.Intersect([ActionLocalIpDetailsSchema, t.Unknown()])),
    RemoteIpDetails: t.Optional(t.Intersect([ActionRemoteIpDetailsSchema, t.Unknown()])),
  },
  {
    description:
      'A port scan that was part of the port probe. For each scan, PortProbeDetails provides information about the local IP address and port that were scanned, and the remote IP address that the scan originated from.',
  },
)

export const PortProbeDetailListSchema = t.Array(PortProbeDetailSchema)

export const PortProbeActionSchema = t.Object(
  {
    PortProbeDetails: t.Optional(t.Intersect([PortProbeDetailListSchema, t.Unknown()])),
    Blocked: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  {
    description:
      'Provided if <code>ActionType</code> is <code>PORT_PROBE</code>. It provides details about the attempted port probe that was detected.',
  },
)

export const ActionSchema = t.Object(
  {
    ActionType: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    NetworkConnectionAction: t.Optional(t.Intersect([NetworkConnectionActionSchema, t.Unknown()])),
    AwsApiCallAction: t.Optional(t.Intersect([AwsApiCallActionSchema, t.Unknown()])),
    DnsRequestAction: t.Optional(t.Intersect([DnsRequestActionSchema, t.Unknown()])),
    PortProbeAction: t.Optional(t.Intersect([PortProbeActionSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Provides details about one of the following actions that affects or that was taken on a resource:</p> <ul> <li> <p>A remote IP address issued an Amazon Web Services API call</p> </li> <li> <p>A DNS request was received</p> </li> <li> <p>A remote IP address attempted to connect to an EC2 instance</p> </li> <li> <p>A remote IP address attempted a port probe on an EC2 instance</p> </li> </ul>',
  },
)

export const RatioScaleSchema = t.Integer({ minimum: 0, maximum: 100 })

export const FindingProviderSeveritySchema = t.Object(
  {
    Label: t.Optional(t.Intersect([SeverityLabelSchema, t.Unknown()])),
    Original: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  },
  { description: 'The severity assigned to the finding by the finding provider.' },
)

export const FindingProviderFieldsSchema = t.Object(
  {
    Confidence: t.Optional(t.Intersect([RatioScaleSchema, t.Unknown()])),
    Criticality: t.Optional(t.Intersect([RatioScaleSchema, t.Unknown()])),
    RelatedFindings: t.Optional(t.Intersect([RelatedFindingListSchema, t.Unknown()])),
    Severity: t.Optional(t.Intersect([FindingProviderSeveritySchema, t.Unknown()])),
    Types: t.Optional(t.Intersect([TypeListSchema, t.Unknown()])),
  },
  {
    description:
      'In a <code>BatchImportFindings</code> request, finding providers use <code>FindingProviderFields</code> to provide and update values for confidence, criticality, related findings, severity, and types.',
  },
)

export const AwsSecurityFindingSchema = t.Object(
  {
    SchemaVersion: t.Intersect([NonEmptyStringSchema, t.Unknown()]),
    Id: t.Intersect([NonEmptyStringSchema, t.Unknown()]),
    ProductArn: t.Intersect([NonEmptyStringSchema, t.Unknown()]),
    ProductName: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    CompanyName: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    Region: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    GeneratorId: t.Intersect([NonEmptyStringSchema, t.Unknown()]),
    AwsAccountId: t.Intersect([NonEmptyStringSchema, t.Unknown()]),
    Types: t.Optional(t.Intersect([TypeListSchema, t.Unknown()])),
    FirstObservedAt: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    LastObservedAt: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    CreatedAt: t.Intersect([NonEmptyStringSchema, t.Unknown()]),
    UpdatedAt: t.Intersect([NonEmptyStringSchema, t.Unknown()]),
    Severity: t.Optional(t.Intersect([SeveritySchema, t.Unknown()])),
    Confidence: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    Criticality: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    Title: t.Intersect([NonEmptyStringSchema, t.Unknown()]),
    Description: t.Intersect([NonEmptyStringSchema, t.Unknown()]),
    Remediation: t.Optional(t.Intersect([RemediationSchema, t.Unknown()])),
    SourceUrl: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    ProductFields: t.Optional(t.Intersect([FieldMapSchema, t.Unknown()])),
    UserDefinedFields: t.Optional(t.Intersect([FieldMapSchema, t.Unknown()])),
    Malware: t.Optional(t.Intersect([MalwareListSchema, t.Unknown()])),
    Network: t.Optional(t.Intersect([NetworkSchema, t.Unknown()])),
    NetworkPath: t.Optional(t.Intersect([NetworkPathListSchema, t.Unknown()])),
    Process: t.Optional(t.Intersect([ProcessDetailsSchema, t.Unknown()])),
    Threats: t.Optional(t.Intersect([ThreatListSchema, t.Unknown()])),
    ThreatIntelIndicators: t.Optional(t.Intersect([ThreatIntelIndicatorListSchema, t.Unknown()])),
    Resources: t.Intersect([ResourceListSchema, t.Unknown()]),
    Compliance: t.Optional(t.Intersect([ComplianceSchema, t.Unknown()])),
    VerificationState: t.Optional(t.Intersect([VerificationStateSchema, t.Unknown()])),
    WorkflowState: t.Optional(t.Intersect([WorkflowStateSchema, t.Unknown()])),
    Workflow: t.Optional(t.Intersect([WorkflowSchema, t.Unknown()])),
    RecordState: t.Optional(t.Intersect([RecordStateSchema, t.Unknown()])),
    RelatedFindings: t.Optional(t.Intersect([RelatedFindingListSchema, t.Unknown()])),
    Note: t.Optional(t.Intersect([NoteSchema, t.Unknown()])),
    Vulnerabilities: t.Optional(t.Intersect([VulnerabilityListSchema, t.Unknown()])),
    PatchSummary: t.Optional(t.Intersect([PatchSummarySchema, t.Unknown()])),
    Action: t.Optional(t.Intersect([ActionSchema, t.Unknown()])),
    FindingProviderFields: t.Optional(t.Intersect([FindingProviderFieldsSchema, t.Unknown()])),
    Sample: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Provides a consistent format for Security Hub findings. <code>AwsSecurityFinding</code> format allows you to share findings between Amazon Web Services security services and third-party solutions.</p> <note> <p>A finding is a potential security issue generated either by Amazon Web Services services or by the integrated third-party solutions and standards checks.</p> </note>',
  },
)

export const AwsSecurityFindingIdentifierSchema = t.Object(
  {
    Id: t.Intersect([NonEmptyStringSchema, t.Unknown()]),
    ProductArn: t.Intersect([NonEmptyStringSchema, t.Unknown()]),
  },
  { description: 'Identifies a finding to update using <code>BatchUpdateFindings</code>.' },
)

export const AwsSecurityFindingIdentifierListSchema = t.Array(AwsSecurityFindingIdentifierSchema)

export const BatchUpdateFindingsUnprocessedFindingSchema = t.Object(
  {
    FindingIdentifier: t.Intersect([AwsSecurityFindingIdentifierSchema, t.Unknown()]),
    ErrorCode: t.Intersect([NonEmptyStringSchema, t.Unknown()]),
    ErrorMessage: t.Intersect([NonEmptyStringSchema, t.Unknown()]),
  },
  {
    description:
      'A finding from a <code>BatchUpdateFindings</code> request that Security Hub was unable to update.',
  },
)

export const BatchUpdateFindingsUnprocessedFindingsListSchema = t.Array(
  BatchUpdateFindingsUnprocessedFindingSchema,
)

export const BatchUpdateFindingsResponseSchema = t.Object(
  {
    ProcessedFindings: t.Intersect([AwsSecurityFindingIdentifierListSchema, t.Unknown()]),
    UnprocessedFindings: t.Intersect([
      BatchUpdateFindingsUnprocessedFindingsListSchema,
      t.Unknown(),
    ]),
  },
  {
    example: {
      ProcessedFindings: [
        {
          Id: 'arn:aws:securityhub:us-west-1:123456789012:subscription/pci-dss/v/3.2.1/PCI.Lambda.2/finding/a1b2c3d4-5678-90ab-cdef-EXAMPLE11111',
          ProductArn: 'arn:aws:securityhub:us-west-1::product/aws/securityhub',
        },
        {
          Id: 'arn:aws:securityhub:us-west-1:123456789012:subscription/pci-dss/v/3.2.1/PCI.Lambda.2/finding/a1b2c3d4-5678-90ab-cdef-EXAMPLE22222',
          ProductArn: 'arn:aws:securityhub:us-west-1::product/aws/securityhub',
        },
      ],
      UnprocessedFindings: [],
    },
  },
)

export const StandardsControlAssociationUpdateSchema = t.Object(
  {
    StandardsArn: t.Intersect([NonEmptyStringSchema, t.Unknown()]),
    SecurityControlId: t.Intersect([NonEmptyStringSchema, t.Unknown()]),
    AssociationStatus: t.Intersect([AssociationStatusSchema, t.Unknown()]),
    UpdatedReason: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  },
  {
    description:
      'An array of requested updates to the enablement status of controls in specified standards. The objects in the array include a security control ID, the Amazon Resource Name (ARN) of the standard, the requested enablement status, and the reason for updating the enablement status.',
  },
)

export const UnprocessedStandardsControlAssociationUpdateSchema = t.Object(
  {
    StandardsControlAssociationUpdate: t.Intersect([
      StandardsControlAssociationUpdateSchema,
      t.Unknown(),
    ]),
    ErrorCode: t.Intersect([UnprocessedErrorCodeSchema, t.Unknown()]),
    ErrorReason: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  },
  {
    description:
      'Provides details about which control\'s enablement status could not be updated in a specified standard when calling the <a href="https://docs.aws.amazon.com/securityhub/1.0/APIReference/API_BatchUpdateStandardsControlAssociations.html">BatchUpdateStandardsControlAssociations</a> API. This parameter also provides details about why the request was unprocessed. ',
  },
)

export const UnprocessedStandardsControlAssociationUpdatesSchema = t.Array(
  UnprocessedStandardsControlAssociationUpdateSchema,
)

export const BatchUpdateStandardsControlAssociationsResponseSchema = t.Object({
  UnprocessedAssociationUpdates: t.Optional(
    t.Intersect([UnprocessedStandardsControlAssociationUpdatesSchema, t.Unknown()]),
  ),
})

export const CreateActionTargetResponseSchema = t.Object(
  { ActionTargetArn: t.Intersect([NonEmptyStringSchema, t.Unknown()]) },
  {
    example: {
      ActionTargetArn: 'arn:aws:securityhub:us-west-1:123456789012:action/custom/Remediation',
    },
  },
)

export const ResourceConflictExceptionSchema = t.Unknown()

export const CreateFindingAggregatorResponseSchema = t.Object(
  {
    FindingAggregatorArn: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    FindingAggregationRegion: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    RegionLinkingMode: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    Regions: t.Optional(t.Intersect([StringListSchema, t.Unknown()])),
  },
  {
    example: {
      FindingAggregationRegion: 'us-east-1',
      FindingAggregatorArn:
        'arn:aws:securityhub:us-east-1:222222222222:finding-aggregator/a1b2c3d4-5678-90ab-cdef-EXAMPLE11111',
      RegionLinkingMode: 'SPECIFIED_REGIONS',
      Regions: ['us-west-1', 'us-west-2'],
    },
  },
)

export const AccessDeniedExceptionSchema = t.Unknown()

export const CreateInsightResponseSchema = t.Object(
  { InsightArn: t.Intersect([NonEmptyStringSchema, t.Unknown()]) },
  {
    example: {
      InsightArn:
        'arn:aws:securityhub:us-west-1:123456789012:insight/123456789012/custom/a1b2c3d4-5678-90ab-cdef-EXAMPLE11111',
    },
  },
)

export const StringFilterComparisonSchema = t.UnionEnum(
  ['EQUALS', 'PREFIX', 'NOT_EQUALS', 'PREFIX_NOT_EQUALS'],
  { default: undefined },
)

export const StringFilterSchema = t.Object(
  {
    Value: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    Comparison: t.Optional(t.Intersect([StringFilterComparisonSchema, t.Unknown()])),
  },
  { description: 'A string filter for querying findings.' },
)

export const StringFilterListSchema = t.Array(StringFilterSchema)

export const DateRangeUnitSchema = t.Literal('DAYS')

export const DateRangeSchema = t.Object(
  {
    Value: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    Unit: t.Optional(t.Intersect([DateRangeUnitSchema, t.Unknown()])),
  },
  { description: 'A date range for the date filter.' },
)

export const DateFilterSchema = t.Object(
  {
    Start: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    End: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    DateRange: t.Optional(t.Intersect([DateRangeSchema, t.Unknown()])),
  },
  { description: 'A date filter for querying findings.' },
)

export const DateFilterListSchema = t.Array(DateFilterSchema)

export const NumberFilterSchema = t.Object(
  {
    Gte: t.Optional(t.Intersect([DoubleSchema, t.Unknown()])),
    Lte: t.Optional(t.Intersect([DoubleSchema, t.Unknown()])),
    Eq: t.Optional(t.Intersect([DoubleSchema, t.Unknown()])),
  },
  { description: 'A number filter for querying findings.' },
)

export const NumberFilterListSchema = t.Array(NumberFilterSchema)

export const MapFilterComparisonSchema = t.UnionEnum(['EQUALS', 'NOT_EQUALS'], {
  default: undefined,
})

export const MapFilterSchema = t.Object(
  {
    Key: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    Value: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    Comparison: t.Optional(t.Intersect([MapFilterComparisonSchema, t.Unknown()])),
  },
  {
    description:
      'A map filter for querying findings. Each map filter provides the field to check, the value to look for, and the comparison operator.',
  },
)

export const MapFilterListSchema = t.Array(MapFilterSchema)

export const IpFilterSchema = t.Object(
  { Cidr: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])) },
  { description: 'The IP filter for querying findings.' },
)

export const IpFilterListSchema = t.Array(IpFilterSchema)

export const KeywordFilterSchema = t.Object(
  { Value: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])) },
  { description: 'A keyword filter for querying findings.' },
)

export const KeywordFilterListSchema = t.Array(KeywordFilterSchema)

export const BooleanFilterSchema = t.Object(
  { Value: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])) },
  { description: 'Boolean filter for querying findings.' },
)

export const BooleanFilterListSchema = t.Array(BooleanFilterSchema)

export const AccountIdSchema = t.String()

export const ResultSchema = t.Object(
  {
    AccountId: t.Optional(t.Intersect([AccountIdSchema, t.Unknown()])),
    ProcessingResult: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  },
  { description: 'Details about the account that was not processed.' },
)

export const ResultListSchema = t.Array(ResultSchema)

export const CreateMembersResponseSchema = t.Object(
  { UnprocessedAccounts: t.Optional(t.Intersect([ResultListSchema, t.Unknown()])) },
  { example: { UnprocessedAccounts: [] } },
)

export const AccountDetailsSchema = t.Object(
  {
    AccountId: t.Intersect([AccountIdSchema, t.Unknown()]),
    Email: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  },
  { description: 'The details of an Amazon Web Services account.' },
)

export const DeclineInvitationsResponseSchema = t.Object(
  { UnprocessedAccounts: t.Optional(t.Intersect([ResultListSchema, t.Unknown()])) },
  { example: { UnprocessedAccounts: [] } },
)

export const DeleteActionTargetResponseSchema = t.Object(
  { ActionTargetArn: t.Intersect([NonEmptyStringSchema, t.Unknown()]) },
  {
    example: {
      ActionTargetArn: 'arn:aws:securityhub:us-west-1:123456789012:action/custom/Remediation',
    },
  },
)

export const DeleteFindingAggregatorResponseSchema = t.Object({})

export const DeleteInsightResponseSchema = t.Object(
  { InsightArn: t.Intersect([NonEmptyStringSchema, t.Unknown()]) },
  {
    example: {
      InsightArn:
        'arn:aws:securityhub:eu-central-1:123456789012:insight/123456789012/custom/a1b2c3d4-5678-90ab-cdef-EXAMPLE11111',
    },
  },
)

export const DeleteInvitationsResponseSchema = t.Object(
  { UnprocessedAccounts: t.Optional(t.Intersect([ResultListSchema, t.Unknown()])) },
  { example: { UnprocessedAccounts: [] } },
)

export const DeleteMembersResponseSchema = t.Object(
  { UnprocessedAccounts: t.Optional(t.Intersect([ResultListSchema, t.Unknown()])) },
  { example: { UnprocessedAccounts: [] } },
)

export const ActionTargetSchema = t.Object(
  {
    ActionTargetArn: t.Intersect([NonEmptyStringSchema, t.Unknown()]),
    Name: t.Intersect([NonEmptyStringSchema, t.Unknown()]),
    Description: t.Intersect([NonEmptyStringSchema, t.Unknown()]),
  },
  { description: 'An <code>ActionTarget</code> object.' },
)

export const ActionTargetListSchema = t.Array(ActionTargetSchema)

export const NextTokenSchema = t.String()

export const DescribeActionTargetsResponseSchema = t.Object(
  {
    ActionTargets: t.Intersect([ActionTargetListSchema, t.Unknown()]),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  {
    example: {
      ActionTargets: [
        {
          ActionTargetArn: 'arn:aws:securityhub:us-west-1:123456789012:action/custom/Remediation',
          Description: 'Action to send the finding for remediation tracking',
          Name: 'Send to remediation',
        },
      ],
    },
  },
)

export const ControlFindingGeneratorSchema = t.UnionEnum(['STANDARD_CONTROL', 'SECURITY_CONTROL'], {
  default: undefined,
})

export const DescribeHubResponseSchema = t.Object(
  {
    HubArn: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    SubscribedAt: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    AutoEnableControls: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    ControlFindingGenerator: t.Optional(t.Intersect([ControlFindingGeneratorSchema, t.Unknown()])),
  },
  {
    example: {
      AutoEnableControls: true,
      ControlFindingGenerator: 'SECURITY_CONTROL',
      HubArn: 'arn:aws:securityhub:us-west-1:123456789012:hub/default',
      SubscribedAt: '2019-11-19T23:15:10.046Z',
    },
  },
)

export const AutoEnableStandardsSchema = t.UnionEnum(['NONE', 'DEFAULT'], { default: undefined })

export const DescribeOrganizationConfigurationResponseSchema = t.Object(
  {
    AutoEnable: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    MemberAccountLimitReached: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    AutoEnableStandards: t.Optional(t.Intersect([AutoEnableStandardsSchema, t.Unknown()])),
  },
  {
    example: { AutoEnable: true, AutoEnableStandards: 'DEFAULT', MemberAccountLimitReached: true },
  },
)

export const CategoryListSchema = t.Array(NonEmptyStringSchema)

export const IntegrationTypeSchema = t.UnionEnum(
  [
    'SEND_FINDINGS_TO_SECURITY_HUB',
    'RECEIVE_FINDINGS_FROM_SECURITY_HUB',
    'UPDATE_FINDINGS_IN_SECURITY_HUB',
  ],
  { default: undefined },
)

export const IntegrationTypeListSchema = t.Array(IntegrationTypeSchema)

export const ProductSchema = t.Object(
  {
    ProductArn: t.Intersect([NonEmptyStringSchema, t.Unknown()]),
    ProductName: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    CompanyName: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    Categories: t.Optional(t.Intersect([CategoryListSchema, t.Unknown()])),
    IntegrationTypes: t.Optional(t.Intersect([IntegrationTypeListSchema, t.Unknown()])),
    MarketplaceUrl: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    ActivationUrl: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    ProductSubscriptionResourcePolicy: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  },
  { description: 'Contains details about a product.' },
)

export const ProductsListSchema = t.Array(ProductSchema)

export const DescribeProductsResponseSchema = t.Object(
  {
    Products: t.Intersect([ProductsListSchema, t.Unknown()]),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  {
    example: {
      NextToken:
        'U2FsdGVkX18vvPlOqb7RDrWRWVFBJI46MOIAb+nZmRJmR15NoRi2gm13sdQEn3O/pq/78dGs+bKpgA+7HMPHO0qX33/zoRI+uIG/F9yLNhcOrOWzFUdy36JcXLQji3Rpnn/cD1SVkGA98qI3zPOSDg==',
      Products: [
        {
          ActivationUrl: 'https://falcon.crowdstrike.com/support/documentation',
          Categories: [
            'Endpoint Detection and Response (EDR)',
            'AV Scanning and Sandboxing',
            'Threat Intelligence Feeds and Reports',
            'Endpoint Forensics',
            'Network Forensics',
          ],
          CompanyName: 'CrowdStrike',
          Description:
            "CrowdStrike Falcon's single lightweight sensor unifies next-gen antivirus, endpoint detection and response, and 24/7 managed hunting, via the cloud.",
          IntegrationTypes: ['SEND_FINDINGS_TO_SECURITY_HUB'],
          MarketplaceUrl:
            'https://aws.amazon.com/marketplace/seller-profile?id=a1b2c3d4-5678-90ab-cdef-EXAMPLE11111',
          ProductArn:
            'arn:aws:securityhub:us-east-1:517716713836:product/crowdstrike/crowdstrike-falcon',
          ProductName: 'CrowdStrike Falcon',
          ProductSubscriptionResourcePolicy:
            '{"Version":"2012-10-17","Statement":[{"Effect":"Allow","Principal":{"AWS":"123456789333"},"Action":["securityhub:BatchImportFindings"],"Resource":"arn:aws:securityhub:us-west-1:123456789012:product-subscription/crowdstrike/crowdstrike-falcon","Condition":{"StringEquals":{"securityhub:TargetAccount":"123456789012"}}},{"Effect":"Allow","Principal":{"AWS":"123456789012"},"Action":["securityhub:BatchImportFindings"],"Resource":"arn:aws:securityhub:us-west-1:123456789333:product/crowdstrike/crowdstrike-falcon","Condition":{"StringEquals":{"securityhub:TargetAccount":"123456789012"}}}]}',
        },
      ],
    },
  },
)

export const StandardsManagedBySchema = t.Object(
  {
    Company: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    Product: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  },
  { description: 'Provides details about the management of a security standard.' },
)

export const StandardSchema = t.Object(
  {
    StandardsArn: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    EnabledByDefault: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    StandardsManagedBy: t.Optional(t.Intersect([StandardsManagedBySchema, t.Unknown()])),
  },
  { description: 'Provides information about a specific security standard.' },
)

export const StandardsSchema = t.Array(StandardSchema)

export const DescribeStandardsResponseSchema = t.Object(
  {
    Standards: t.Optional(t.Intersect([StandardsSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  {
    example: {
      Standards: [
        {
          Description:
            "The AWS Foundational Security Best Practices standard is a set of automated security checks that detect when AWS accounts and deployed resources do not align to security best practices. The standard is defined by AWS security experts. This curated set of controls helps improve your security posture in AWS, and cover AWS's most popular and foundational services.",
          EnabledByDefault: true,
          Name: 'AWS Foundational Security Best Practices v1.0.0',
          StandardsArn:
            'arn:aws:securityhub:us-west-1::standards/aws-foundational-security-best-practices/v/1.0.0',
        },
        {
          Description:
            'The Center for Internet Security (CIS) AWS Foundations Benchmark v1.2.0 is a set of security configuration best practices for AWS. This Security Hub standard automatically checks for your compliance readiness against a subset of CIS requirements.',
          EnabledByDefault: true,
          Name: 'CIS AWS Foundations Benchmark v1.2.0',
          StandardsArn:
            'arn:aws:securityhub:us-west-1::ruleset/cis-aws-foundations-benchmark/v/1.2.0',
        },
        {
          Description:
            'The Center for Internet Security (CIS) AWS Foundations Benchmark v1.4.0 is a set of security configuration best practices for AWS. This Security Hub standard automatically checks for your compliance readiness against a subset of CIS requirements.',
          EnabledByDefault: false,
          Name: 'CIS AWS Foundations Benchmark v1.4.0',
          StandardsArn:
            'arn:aws::securityhub:us-west-1::standards/cis-aws-foundations-benchmark/v/1.4.0',
        },
        {
          Description:
            'The Payment Card Industry Data Security Standard (PCI DSS) v3.2.1 is an information security standard for entities that store, process, and/or transmit cardholder data. This Security Hub standard automatically checks for your compliance readiness against a subset of PCI DSS requirements.',
          EnabledByDefault: false,
          Name: 'PCI DSS v3.2.1',
          StandardsArn: 'arn:aws:securityhub:us-west-1::standards/pci-dss/v/3.2.1',
        },
      ],
    },
  },
)

export const StandardsControlSchema = t.Object(
  {
    StandardsControlArn: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    ControlStatus: t.Optional(t.Intersect([ControlStatusSchema, t.Unknown()])),
    DisabledReason: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    ControlStatusUpdatedAt: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    ControlId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    Title: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    RemediationUrl: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    SeverityRating: t.Optional(t.Intersect([SeverityRatingSchema, t.Unknown()])),
    RelatedRequirements: t.Optional(t.Intersect([RelatedRequirementsListSchema, t.Unknown()])),
  },
  { description: 'Details for an individual security standard control.' },
)

export const StandardsControlsSchema = t.Array(StandardsControlSchema)

export const DescribeStandardsControlsResponseSchema = t.Object(
  {
    Controls: t.Optional(t.Intersect([StandardsControlsSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  {
    example: {
      Controls: [
        {
          ControlId: 'PCI.AutoScaling.1',
          ControlStatus: 'ENABLED',
          ControlStatusUpdatedAt: '2020-05-15T18:49:04.473000+00:00',
          Description:
            'This AWS control checks whether your Auto Scaling groups that are associated with a load balancer are using Elastic Load Balancing health checks.',
          RelatedRequirements: ['PCI DSS 2.2'],
          RemediationUrl:
            'https://docs.aws.amazon.com/console/securityhub/PCI.AutoScaling.1/remediation',
          SeverityRating: 'LOW',
          StandardsControlArn:
            'arn:aws:securityhub:us-west-1:123456789012:control/pci-dss/v/3.2.1/PCI.AutoScaling.1',
          Title: 'Auto scaling groups associated with a load balancer should use health checks',
        },
        {
          ControlId: 'PCI.CW.1',
          ControlStatus: 'ENABLED',
          ControlStatusUpdatedAt: '2020-05-15T18:49:04.498000+00:00',
          Description:
            'This control checks for the CloudWatch metric filters using the following pattern { $.userIdentity.type = "Root" && $.userIdentity.invokedBy NOT EXISTS && $.eventType != "AwsServiceEvent" } It checks that the log group name is configured for use with active multi-region CloudTrail, that there is at least one Event Selector for a Trail with IncludeManagementEvents set to true and ReadWriteType set to All, and that there is at least one active subscriber to an SNS topic associated with the alarm.',
          RelatedRequirements: ['PCI DSS 7.2.1'],
          RemediationUrl: 'https://docs.aws.amazon.com/console/securityhub/PCI.CW.1/remediation',
          SeverityRating: 'MEDIUM',
          StandardsControlArn:
            'arn:aws:securityhub:us-west-1:123456789012:control/pci-dss/v/3.2.1/PCI.CW.1',
          Title: 'A log metric filter and alarm should exist for usage of the "root" user',
        },
      ],
      NextToken:
        'U2FsdGVkX1+eNkPoZHVl11ip5HUYQPWSWZGmftcmJiHL8JoKEsCDuaKayiPDyLK+LiTkShveoOdvfxXCkOBaGhohIXhsIedN+LSjQV/l7kfCfJcq4PziNC1N9xe9aq2pjlLVZnznTfSImrodT5bRNHe4fELCQq/z+5ka+5Lzmc11axcwTd5lKgQyQqmUVoeriHZhyIiBgWKf7oNYdBVG8OEortVWvSkoUTt+B2ThcnC7l43kI0UNxlkZ6sc64AsW',
    },
  },
)

export const DisableImportFindingsForProductResponseSchema = t.Object({})

export const DisableOrganizationAdminAccountResponseSchema = t.Object({})

export const DisableSecurityHubResponseSchema = t.Object({})

export const DisassociateFromAdministratorAccountResponseSchema = t.Object({})

export const DisassociateFromMasterAccountResponseSchema = t.Object({})

export const DisassociateMembersResponseSchema = t.Object({})

export const EnableImportFindingsForProductResponseSchema = t.Object(
  { ProductSubscriptionArn: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])) },
  {
    example: {
      ProductSubscriptionArn:
        'arn:aws:securityhub:us-east-1:517716713836:product-subscription/crowdstrike/crowdstrike-falcon',
    },
  },
)

export const EnableOrganizationAdminAccountResponseSchema = t.Object({})

export const EnableSecurityHubResponseSchema = t.Object({})

export const TagValueSchema = t.String({ maxLength: 256 })

export const InvitationSchema = t.Object(
  {
    AccountId: t.Optional(t.Intersect([AccountIdSchema, t.Unknown()])),
    InvitationId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    InvitedAt: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    MemberStatus: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  },
  { description: 'Details about an invitation.' },
)

export const GetAdministratorAccountResponseSchema = t.Object(
  { Administrator: t.Optional(InvitationSchema) },
  {
    example: {
      Administrator: {
        AccountId: '123456789012',
        InvitationId: '7ab938c5d52d7904ad09f9e7c20cc4eb',
        InvitedAt: '2020-06-01T20:21:18.042000+00:00',
        MemberStatus: 'ASSOCIATED',
      },
    },
  },
)

export const GetEnabledStandardsResponseSchema = t.Object(
  {
    StandardsSubscriptions: t.Optional(t.Intersect([StandardsSubscriptionsSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  {
    example: {
      StandardsSubscriptions: [
        {
          StandardsArn: 'arn:aws:securityhub:us-west-1::standards/pci-dss/v/3.2.1',
          StandardsInput: {},
          StandardsStatus: 'READY',
          StandardsSubscriptionArn:
            'arn:aws:securityhub:us-west-1:123456789012:subscription/pci-dss/v/3.2.1',
        },
      ],
    },
  },
)

export const GetFindingAggregatorResponseSchema = t.Object(
  {
    FindingAggregatorArn: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    FindingAggregationRegion: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    RegionLinkingMode: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    Regions: t.Optional(t.Intersect([StringListSchema, t.Unknown()])),
  },
  {
    example: {
      FindingAggregationRegion: 'us-east-1',
      FindingAggregatorArn:
        'arn:aws:securityhub:us-east-1:123456789012:finding-aggregator/a1b2c3d4-5678-90ab-cdef-EXAMPLE11111',
      RegionLinkingMode: 'SPECIFIED_REGIONS',
      Regions: ['us-west-1', 'us-west-2'],
    },
  },
)

export const AwsSecurityFindingListSchema = t.Array(AwsSecurityFindingSchema)

export const GetFindingsResponseSchema = t.Object(
  {
    Findings: t.Intersect([AwsSecurityFindingListSchema, t.Unknown()]),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  {
    example: {
      Findings: [
        {
          AwsAccountId: '123456789012',
          CompanyName: 'AWS',
          Compliance: {
            AssociatedStandards: [
              { StandardsId: 'standards/aws-foundational-security-best-practices/v/1.0.0' },
              { StandardsId: 'standards/pci-dss/v/3.2.1' },
              { StandardsId: 'ruleset/cis-aws-foundations-benchmark/v/1.2.0' },
              { StandardsId: 'standards/cis-aws-foundations-benchmark/v/1.4.0' },
              { StandardsId: 'standards/service-managed-aws-control-tower/v/1.0.0' },
            ],
            RelatedRequirements: [
              'PCI DSS v3.2.1/3.4',
              'CIS AWS Foundations Benchmark v1.2.0/2.7',
              'CIS AWS Foundations Benchmark v1.4.0/3.7',
            ],
            SecurityControlId: 'CloudTrail.2',
            Status: 'FAILED',
          },
          CreatedAt: '2022-10-06T02:18:23.076Z',
          Description:
            'This AWS control checks whether AWS CloudTrail is configured to use the server side encryption (SSE) AWS Key Management Service (AWS KMS) customer master key (CMK) encryption. The check will pass if the KmsKeyId is defined.',
          FindingProviderFields: {
            Severity: { Label: 'MEDIUM', Original: 'MEDIUM' },
            Types: ['Software and Configuration Checks/Industry and Regulatory Standards'],
          },
          FirstObservedAt: '2022-10-06T02:18:23.076Z',
          GeneratorId: 'security-control/CloudTrail.2',
          Id: 'arn:aws:securityhub:us-east-2:123456789012:security-control/CloudTrail.2/finding/a1b2c3d4-5678-90ab-cdef-EXAMPLE11111',
          LastObservedAt: '2022-10-28T16:10:06.956Z',
          ProductArn: 'arn:aws:securityhub:us-east-2::product/aws/securityhub',
          ProductFields: {
            'RelatedAWSResources:0/name': 'securityhub-cloud-trail-encryption-enabled-fe95bf3f',
            'RelatedAWSResources:0/type': 'AWS::Config::ConfigRule',
            'Resources:0/Id':
              'arn:aws:cloudtrail:us-east-2:123456789012:trail/AWSMacieTrail-DO-NOT-EDIT',
            'aws/securityhub/CompanyName': 'AWS',
            'aws/securityhub/FindingId':
              'arn:aws:securityhub:us-east-2::product/aws/securityhub/arn:aws:securityhub:us-east-2:123456789012:security-control/CloudTrail.2/finding/a1b2c3d4-5678-90ab-cdef-EXAMPLE11111',
            'aws/securityhub/ProductName': 'Security Hub',
          },
          ProductName: 'Security Hub',
          RecordState: 'ACTIVE',
          Region: 'us-east-2',
          Remediation: {
            Recommendation: {
              Text: 'For directions on how to correct this issue, consult the AWS Security Hub controls documentation.',
              Url: 'https://docs.aws.amazon.com/console/securityhub/CloudTrail.2/remediation',
            },
          },
          Resources: [
            {
              Id: 'arn:aws:cloudtrail:us-east-2:123456789012:trail/AWSMacieTrail-DO-NOT-EDIT',
              Partition: 'aws',
              Region: 'us-east-2',
              Type: 'AwsCloudTrailTrail',
            },
          ],
          SchemaVersion: '2018-10-08',
          Severity: { Label: 'MEDIUM', Normalized: 40, Original: 'MEDIUM' },
          Title: 'CloudTrail should have encryption at-rest enabled',
          Types: ['Software and Configuration Checks/Industry and Regulatory Standards'],
          UpdatedAt: '2022-10-28T16:10:00.093Z',
          Workflow: { Status: 'NEW' },
          WorkflowState: 'NEW',
        },
      ],
    },
  },
)

export const SortOrderSchema = t.UnionEnum(['asc', 'desc'], { default: undefined })

export const SortCriterionSchema = t.Object(
  {
    Field: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    SortOrder: t.Optional(t.Intersect([SortOrderSchema, t.Unknown()])),
  },
  { description: 'A collection of finding attributes used to sort findings.' },
)

export const InsightResultValueSchema = t.Object(
  {
    GroupByAttributeValue: t.Intersect([NonEmptyStringSchema, t.Unknown()]),
    Count: t.Intersect([IntegerSchema, t.Unknown()]),
  },
  {
    description:
      'The insight result values returned by the <code>GetInsightResults</code> operation.',
  },
)

export const InsightResultValueListSchema = t.Array(InsightResultValueSchema)

export const InsightResultsSchema = t.Object(
  {
    InsightArn: t.Intersect([NonEmptyStringSchema, t.Unknown()]),
    GroupByAttribute: t.Intersect([NonEmptyStringSchema, t.Unknown()]),
    ResultValues: t.Intersect([InsightResultValueListSchema, t.Unknown()]),
  },
  { description: 'The insight results returned by the <code>GetInsightResults</code> operation.' },
)

export const GetInsightResultsResponseSchema = t.Object(
  { InsightResults: t.Intersect([InsightResultsSchema, t.Unknown()]) },
  {
    example: {
      InsightResults: {
        GroupByAttribute: 'ResourceId',
        InsightArn:
          'arn:aws:securityhub:us-west-1:123456789012:insight/123456789012/custom/a1b2c3d4-5678-90ab-cdef-EXAMPLE11111',
        ResultValues: [
          { Count: 10, GroupByAttributeValue: 'AWS::::Account:111122223333' },
          { Count: 3, GroupByAttributeValue: 'AWS::::Account:444455556666' },
        ],
      },
    },
  },
)

export const AwsSecurityFindingFiltersSchema = t.Object(
  {
    ProductArn: t.Optional(t.Intersect([StringFilterListSchema, t.Unknown()])),
    AwsAccountId: t.Optional(t.Intersect([StringFilterListSchema, t.Unknown()])),
    Id: t.Optional(t.Intersect([StringFilterListSchema, t.Unknown()])),
    GeneratorId: t.Optional(t.Intersect([StringFilterListSchema, t.Unknown()])),
    Region: t.Optional(t.Intersect([StringFilterListSchema, t.Unknown()])),
    Type: t.Optional(t.Intersect([StringFilterListSchema, t.Unknown()])),
    FirstObservedAt: t.Optional(t.Intersect([DateFilterListSchema, t.Unknown()])),
    LastObservedAt: t.Optional(t.Intersect([DateFilterListSchema, t.Unknown()])),
    CreatedAt: t.Optional(t.Intersect([DateFilterListSchema, t.Unknown()])),
    UpdatedAt: t.Optional(t.Intersect([DateFilterListSchema, t.Unknown()])),
    SeverityProduct: t.Optional(t.Intersect([NumberFilterListSchema, t.Unknown()])),
    SeverityNormalized: t.Optional(t.Intersect([NumberFilterListSchema, t.Unknown()])),
    SeverityLabel: t.Optional(t.Intersect([StringFilterListSchema, t.Unknown()])),
    Confidence: t.Optional(t.Intersect([NumberFilterListSchema, t.Unknown()])),
    Criticality: t.Optional(t.Intersect([NumberFilterListSchema, t.Unknown()])),
    Title: t.Optional(t.Intersect([StringFilterListSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([StringFilterListSchema, t.Unknown()])),
    RecommendationText: t.Optional(t.Intersect([StringFilterListSchema, t.Unknown()])),
    SourceUrl: t.Optional(t.Intersect([StringFilterListSchema, t.Unknown()])),
    ProductFields: t.Optional(t.Intersect([MapFilterListSchema, t.Unknown()])),
    ProductName: t.Optional(t.Intersect([StringFilterListSchema, t.Unknown()])),
    CompanyName: t.Optional(t.Intersect([StringFilterListSchema, t.Unknown()])),
    UserDefinedFields: t.Optional(t.Intersect([MapFilterListSchema, t.Unknown()])),
    MalwareName: t.Optional(t.Intersect([StringFilterListSchema, t.Unknown()])),
    MalwareType: t.Optional(t.Intersect([StringFilterListSchema, t.Unknown()])),
    MalwarePath: t.Optional(t.Intersect([StringFilterListSchema, t.Unknown()])),
    MalwareState: t.Optional(t.Intersect([StringFilterListSchema, t.Unknown()])),
    NetworkDirection: t.Optional(t.Intersect([StringFilterListSchema, t.Unknown()])),
    NetworkProtocol: t.Optional(t.Intersect([StringFilterListSchema, t.Unknown()])),
    NetworkSourceIpV4: t.Optional(t.Intersect([IpFilterListSchema, t.Unknown()])),
    NetworkSourceIpV6: t.Optional(t.Intersect([IpFilterListSchema, t.Unknown()])),
    NetworkSourcePort: t.Optional(t.Intersect([NumberFilterListSchema, t.Unknown()])),
    NetworkSourceDomain: t.Optional(t.Intersect([StringFilterListSchema, t.Unknown()])),
    NetworkSourceMac: t.Optional(t.Intersect([StringFilterListSchema, t.Unknown()])),
    NetworkDestinationIpV4: t.Optional(t.Intersect([IpFilterListSchema, t.Unknown()])),
    NetworkDestinationIpV6: t.Optional(t.Intersect([IpFilterListSchema, t.Unknown()])),
    NetworkDestinationPort: t.Optional(t.Intersect([NumberFilterListSchema, t.Unknown()])),
    NetworkDestinationDomain: t.Optional(t.Intersect([StringFilterListSchema, t.Unknown()])),
    ProcessName: t.Optional(t.Intersect([StringFilterListSchema, t.Unknown()])),
    ProcessPath: t.Optional(t.Intersect([StringFilterListSchema, t.Unknown()])),
    ProcessPid: t.Optional(t.Intersect([NumberFilterListSchema, t.Unknown()])),
    ProcessParentPid: t.Optional(t.Intersect([NumberFilterListSchema, t.Unknown()])),
    ProcessLaunchedAt: t.Optional(t.Intersect([DateFilterListSchema, t.Unknown()])),
    ProcessTerminatedAt: t.Optional(t.Intersect([DateFilterListSchema, t.Unknown()])),
    ThreatIntelIndicatorType: t.Optional(t.Intersect([StringFilterListSchema, t.Unknown()])),
    ThreatIntelIndicatorValue: t.Optional(t.Intersect([StringFilterListSchema, t.Unknown()])),
    ThreatIntelIndicatorCategory: t.Optional(t.Intersect([StringFilterListSchema, t.Unknown()])),
    ThreatIntelIndicatorLastObservedAt: t.Optional(
      t.Intersect([DateFilterListSchema, t.Unknown()]),
    ),
    ThreatIntelIndicatorSource: t.Optional(t.Intersect([StringFilterListSchema, t.Unknown()])),
    ThreatIntelIndicatorSourceUrl: t.Optional(t.Intersect([StringFilterListSchema, t.Unknown()])),
    ResourceType: t.Optional(t.Intersect([StringFilterListSchema, t.Unknown()])),
    ResourceId: t.Optional(t.Intersect([StringFilterListSchema, t.Unknown()])),
    ResourcePartition: t.Optional(t.Intersect([StringFilterListSchema, t.Unknown()])),
    ResourceRegion: t.Optional(t.Intersect([StringFilterListSchema, t.Unknown()])),
    ResourceTags: t.Optional(t.Intersect([MapFilterListSchema, t.Unknown()])),
    ResourceAwsEc2InstanceType: t.Optional(t.Intersect([StringFilterListSchema, t.Unknown()])),
    ResourceAwsEc2InstanceImageId: t.Optional(t.Intersect([StringFilterListSchema, t.Unknown()])),
    ResourceAwsEc2InstanceIpV4Addresses: t.Optional(t.Intersect([IpFilterListSchema, t.Unknown()])),
    ResourceAwsEc2InstanceIpV6Addresses: t.Optional(t.Intersect([IpFilterListSchema, t.Unknown()])),
    ResourceAwsEc2InstanceKeyName: t.Optional(t.Intersect([StringFilterListSchema, t.Unknown()])),
    ResourceAwsEc2InstanceIamInstanceProfileArn: t.Optional(
      t.Intersect([StringFilterListSchema, t.Unknown()]),
    ),
    ResourceAwsEc2InstanceVpcId: t.Optional(t.Intersect([StringFilterListSchema, t.Unknown()])),
    ResourceAwsEc2InstanceSubnetId: t.Optional(t.Intersect([StringFilterListSchema, t.Unknown()])),
    ResourceAwsEc2InstanceLaunchedAt: t.Optional(t.Intersect([DateFilterListSchema, t.Unknown()])),
    ResourceAwsS3BucketOwnerId: t.Optional(t.Intersect([StringFilterListSchema, t.Unknown()])),
    ResourceAwsS3BucketOwnerName: t.Optional(t.Intersect([StringFilterListSchema, t.Unknown()])),
    ResourceAwsIamAccessKeyUserName: t.Optional(t.Intersect([StringFilterListSchema, t.Unknown()])),
    ResourceAwsIamAccessKeyPrincipalName: t.Optional(
      t.Intersect([StringFilterListSchema, t.Unknown()]),
    ),
    ResourceAwsIamAccessKeyStatus: t.Optional(t.Intersect([StringFilterListSchema, t.Unknown()])),
    ResourceAwsIamAccessKeyCreatedAt: t.Optional(t.Intersect([DateFilterListSchema, t.Unknown()])),
    ResourceAwsIamUserUserName: t.Optional(t.Intersect([StringFilterListSchema, t.Unknown()])),
    ResourceContainerName: t.Optional(t.Intersect([StringFilterListSchema, t.Unknown()])),
    ResourceContainerImageId: t.Optional(t.Intersect([StringFilterListSchema, t.Unknown()])),
    ResourceContainerImageName: t.Optional(t.Intersect([StringFilterListSchema, t.Unknown()])),
    ResourceContainerLaunchedAt: t.Optional(t.Intersect([DateFilterListSchema, t.Unknown()])),
    ResourceDetailsOther: t.Optional(t.Intersect([MapFilterListSchema, t.Unknown()])),
    ComplianceStatus: t.Optional(t.Intersect([StringFilterListSchema, t.Unknown()])),
    VerificationState: t.Optional(t.Intersect([StringFilterListSchema, t.Unknown()])),
    WorkflowState: t.Optional(t.Intersect([StringFilterListSchema, t.Unknown()])),
    WorkflowStatus: t.Optional(t.Intersect([StringFilterListSchema, t.Unknown()])),
    RecordState: t.Optional(t.Intersect([StringFilterListSchema, t.Unknown()])),
    RelatedFindingsProductArn: t.Optional(t.Intersect([StringFilterListSchema, t.Unknown()])),
    RelatedFindingsId: t.Optional(t.Intersect([StringFilterListSchema, t.Unknown()])),
    NoteText: t.Optional(t.Intersect([StringFilterListSchema, t.Unknown()])),
    NoteUpdatedAt: t.Optional(t.Intersect([DateFilterListSchema, t.Unknown()])),
    NoteUpdatedBy: t.Optional(t.Intersect([StringFilterListSchema, t.Unknown()])),
    Keyword: t.Optional(t.Intersect([KeywordFilterListSchema, t.Unknown()])),
    FindingProviderFieldsConfidence: t.Optional(t.Intersect([NumberFilterListSchema, t.Unknown()])),
    FindingProviderFieldsCriticality: t.Optional(
      t.Intersect([NumberFilterListSchema, t.Unknown()]),
    ),
    FindingProviderFieldsRelatedFindingsId: t.Optional(
      t.Intersect([StringFilterListSchema, t.Unknown()]),
    ),
    FindingProviderFieldsRelatedFindingsProductArn: t.Optional(
      t.Intersect([StringFilterListSchema, t.Unknown()]),
    ),
    FindingProviderFieldsSeverityLabel: t.Optional(
      t.Intersect([StringFilterListSchema, t.Unknown()]),
    ),
    FindingProviderFieldsSeverityOriginal: t.Optional(
      t.Intersect([StringFilterListSchema, t.Unknown()]),
    ),
    FindingProviderFieldsTypes: t.Optional(t.Intersect([StringFilterListSchema, t.Unknown()])),
    Sample: t.Optional(t.Intersect([BooleanFilterListSchema, t.Unknown()])),
    ComplianceSecurityControlId: t.Optional(t.Intersect([StringFilterListSchema, t.Unknown()])),
    ComplianceAssociatedStandardsId: t.Optional(t.Intersect([StringFilterListSchema, t.Unknown()])),
  },
  {
    description:
      '<p>A collection of attributes that are applied to all active Security Hub-aggregated findings and that result in a subset of findings that are included in this insight.</p> <p>You can filter by up to 10 finding attributes. For each attribute, you can provide up to 20 filter values.</p>',
  },
)

export const InsightSchema = t.Object(
  {
    InsightArn: t.Intersect([NonEmptyStringSchema, t.Unknown()]),
    Name: t.Intersect([NonEmptyStringSchema, t.Unknown()]),
    Filters: t.Intersect([AwsSecurityFindingFiltersSchema, t.Unknown()]),
    GroupByAttribute: t.Intersect([NonEmptyStringSchema, t.Unknown()]),
  },
  { description: 'Contains information about a Security Hub insight.' },
)

export const InsightListSchema = t.Array(InsightSchema)

export const GetInsightsResponseSchema = t.Object(
  {
    Insights: t.Intersect([InsightListSchema, t.Unknown()]),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  {
    example: {
      Insights: [
        {
          Filters: {
            ResourceType: [{ Comparison: 'EQUALS', Value: 'AwsIamRole' }],
            SeverityLabel: [{ Comparison: 'EQUALS', Value: 'CRITICAL' }],
          },
          GroupByAttribute: 'ResourceId',
          InsightArn:
            'arn:aws:securityhub:us-west-1:123456789012:insight/123456789012/custom/a1b2c3d4-5678-90ab-cdef-EXAMPLE11111',
          Name: 'Critical role findings',
        },
      ],
    },
  },
)

export const GetInvitationsCountResponseSchema = t.Object(
  { InvitationsCount: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])) },
  { example: { InvitationsCount: 3 } },
)

export const GetMasterAccountResponseSchema = t.Object({
  Master: t.Optional(t.Intersect([InvitationSchema, t.Unknown()])),
})

export const MemberSchema = t.Object(
  {
    AccountId: t.Optional(t.Intersect([AccountIdSchema, t.Unknown()])),
    Email: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    MasterId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    AdministratorId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    MemberStatus: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    InvitedAt: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    UpdatedAt: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  },
  { description: 'The details about a member account.' },
)

export const MemberListSchema = t.Array(MemberSchema)

export const GetMembersResponseSchema = t.Object(
  {
    Members: t.Optional(t.Intersect([MemberListSchema, t.Unknown()])),
    UnprocessedAccounts: t.Optional(t.Intersect([ResultListSchema, t.Unknown()])),
  },
  {
    example: {
      Members: [
        {
          AccountId: '444455556666',
          AdministratorId: '123456789012',
          InvitedAt: '2020-06-01T20:15:15.289000+00:00',
          MasterId: '123456789012',
          MemberStatus: 'ASSOCIATED',
          UpdatedAt: '2020-06-01T20:15:15.289000+00:00',
        },
        {
          AccountId: '777788889999',
          AdministratorId: '123456789012',
          InvitedAt: '2020-06-01T20:15:15.289000+00:00',
          MasterId: '123456789012',
          MemberStatus: 'ASSOCIATED',
          UpdatedAt: '2020-06-01T20:15:15.289000+00:00',
        },
      ],
      UnprocessedAccounts: [],
    },
  },
)

export const InviteMembersResponseSchema = t.Object(
  { UnprocessedAccounts: t.Optional(t.Intersect([ResultListSchema, t.Unknown()])) },
  { example: { UnprocessedAccounts: [] } },
)

export const ProductSubscriptionArnListSchema = t.Array(NonEmptyStringSchema)

export const ListEnabledProductsForImportResponseSchema = t.Object(
  {
    ProductSubscriptions: t.Optional(t.Intersect([ProductSubscriptionArnListSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  {
    example: {
      ProductSubscriptions: [
        'arn:aws:securityhub:us-east-1:517716713836:product-subscription/crowdstrike/crowdstrike-falcon',
        'arn:aws:securityhub:us-east-1::product/3coresec/3coresec',
      ],
    },
  },
)

export const FindingAggregatorSchema = t.Object(
  { FindingAggregatorArn: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])) },
  {
    description:
      'A finding aggregator. A finding aggregator contains the configuration for finding aggregation.',
  },
)

export const FindingAggregatorListSchema = t.Array(FindingAggregatorSchema)

export const ListFindingAggregatorsResponseSchema = t.Object(
  {
    FindingAggregators: t.Optional(t.Intersect([FindingAggregatorListSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  {
    example: {
      FindingAggregators: [
        {
          FindingAggregatorArn:
            'arn:aws:securityhub:us-east-1:222222222222:finding-aggregator/a1b2c3d4-5678-90ab-cdef-EXAMPLE11111',
        },
      ],
    },
  },
)

export const InvitationListSchema = t.Array(InvitationSchema)

export const ListInvitationsResponseSchema = t.Object(
  {
    Invitations: t.Optional(t.Intersect([InvitationListSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  },
  {
    example: {
      Invitations: [
        {
          AccountId: '123456789012',
          InvitationId: '7ab938c5d52d7904ad09f9e7c20cc4eb',
          InvitedAt: '2020-06-01T20:21:18.042000+00:00',
          MemberStatus: 'ASSOCIATED',
        },
      ],
    },
  },
)

export const ListMembersResponseSchema = t.Object(
  {
    Members: t.Optional(t.Intersect([MemberListSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  },
  {
    example: {
      Members: [
        {
          AccountId: '111122223333',
          AdministratorId: '123456789012',
          InvitedAt: '2020-06-01T20:15:15.289000+00:00',
          MasterId: '123456789012',
          MemberStatus: 'ASSOCIATED',
          UpdatedAt: '2020-06-01T20:15:15.289000+00:00',
        },
        {
          AccountId: '444455556666',
          AdministratorId: '123456789012',
          InvitedAt: '2020-06-01T20:15:15.289000+00:00',
          MasterId: '123456789012',
          MemberStatus: 'ASSOCIATED',
          UpdatedAt: '2020-06-01T20:15:15.289000+00:00',
        },
      ],
    },
  },
)

export const AdminStatusSchema = t.UnionEnum(['ENABLED', 'DISABLE_IN_PROGRESS'], {
  default: undefined,
})

export const AdminAccountSchema = t.Object(
  {
    AccountId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([AdminStatusSchema, t.Unknown()])),
  },
  {
    description:
      'Represents a Security Hub administrator account designated by an organization management account.',
  },
)

export const AdminAccountsSchema = t.Array(AdminAccountSchema)

export const ListOrganizationAdminAccountsResponseSchema = t.Object(
  {
    AdminAccounts: t.Optional(t.Intersect([AdminAccountsSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  { example: { AdminAccounts: [{ AccountId: '777788889999' }, { Status: 'ENABLED' }] } },
)

export const RegionAvailabilityStatusSchema = t.UnionEnum(['AVAILABLE', 'UNAVAILABLE'], {
  default: undefined,
})

export const SecurityControlDefinitionSchema = t.Object(
  {
    SecurityControlId: t.Intersect([NonEmptyStringSchema, t.Unknown()]),
    Title: t.Intersect([NonEmptyStringSchema, t.Unknown()]),
    Description: t.Intersect([NonEmptyStringSchema, t.Unknown()]),
    RemediationUrl: t.Intersect([NonEmptyStringSchema, t.Unknown()]),
    SeverityRating: t.Intersect([SeverityRatingSchema, t.Unknown()]),
    CurrentRegionAvailability: t.Intersect([RegionAvailabilityStatusSchema, t.Unknown()]),
  },
  {
    description:
      ' Provides metadata for a security control, including its unique standard-agnostic identifier, title, description, severity, availability in Amazon Web Services Regions, and a link to remediation steps. ',
  },
)

export const SecurityControlDefinitionsSchema = t.Array(SecurityControlDefinitionSchema)

export const ListSecurityControlDefinitionsResponseSchema = t.Object(
  {
    SecurityControlDefinitions: t.Intersect([SecurityControlDefinitionsSchema, t.Unknown()]),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  {
    example: {
      NextToken: 'U2FsdGVkX1...',
      SecurityControlDefinitions: [
        {
          CurrentRegionAvailability: 'AVAILABLE',
          Description:
            'This AWS control checks whether ACM Certificates in your account are marked for expiration within a specified time period. Certificates provided by ACM are automatically renewed. ACM does not automatically renew certificates that you import.',
          RemediationUrl: 'https://docs.aws.amazon.com/console/securityhub/ACM.1/remediation',
          SecurityControlId: 'ACM.1',
          SeverityRating: 'MEDIUM',
          Title:
            'Imported and ACM-issued certificates should be renewed after a specified time period',
        },
        {
          CurrentRegionAvailability: 'AVAILABLE',
          Description:
            'This control checks whether all stages of Amazon API Gateway REST and WebSocket APIs have logging enabled. The control fails if logging is not enabled for all methods of a stage or if loggingLevel is neither ERROR nor INFO.',
          RemediationUrl:
            'https://docs.aws.amazon.com/console/securityhub/APIGateway.1/remediation',
          SecurityControlId: 'APIGateway.1',
          SeverityRating: 'MEDIUM',
          Title: 'API Gateway REST and WebSocket API execution logging should be enabled',
        },
        {
          CurrentRegionAvailability: 'AVAILABLE',
          Description:
            'This control checks whether Amazon API Gateway REST API stages have SSL certificates configured that backend systems can use to authenticate that incoming requests are from the API Gateway.',
          RemediationUrl:
            'https://docs.aws.amazon.com/console/securityhub/APIGateway.2/remediation',
          SecurityControlId: 'APIGateway.2',
          SeverityRating: 'MEDIUM',
          Title:
            'API Gateway REST API stages should be configured to use SSL certificates for backend authentication',
        },
      ],
    },
  },
)

export const StandardsControlAssociationSummarySchema = t.Object(
  {
    StandardsArn: t.Intersect([NonEmptyStringSchema, t.Unknown()]),
    SecurityControlId: t.Intersect([NonEmptyStringSchema, t.Unknown()]),
    SecurityControlArn: t.Intersect([NonEmptyStringSchema, t.Unknown()]),
    AssociationStatus: t.Intersect([AssociationStatusSchema, t.Unknown()]),
    RelatedRequirements: t.Optional(t.Intersect([RelatedRequirementsListSchema, t.Unknown()])),
    UpdatedAt: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    UpdatedReason: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    StandardsControlTitle: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    StandardsControlDescription: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  },
  {
    description:
      ' An array that provides the enablement status and other details for each control that applies to each enabled standard. ',
  },
)

export const StandardsControlAssociationSummariesSchema = t.Array(
  StandardsControlAssociationSummarySchema,
)

export const ListStandardsControlAssociationsResponseSchema = t.Object(
  {
    StandardsControlAssociationSummaries: t.Intersect([
      StandardsControlAssociationSummariesSchema,
      t.Unknown(),
    ]),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  {
    example: {
      StandardsControlAssociationSummaries: [
        {
          AssociationStatus: 'ENABLED',
          RelatedRequirements: [
            'PCI DSS 1.2.1',
            'PCI DSS 1.3.1',
            'PCI DSS 1.3.2',
            'PCI DSS 1.3.4',
            'PCI DSS 1.3.6',
          ],
          SecurityControlArn: 'arn:aws:securityhub:us-west-2:110479873537:security-control/S3.1',
          SecurityControlId: 'S3.1',
          StandardsArn: 'arn:aws:securityhub:us-west-2::standards/pci-dss/v/3.2.1',
          StandardsControlDescription:
            'This AWS control checks whether the following public access block settings are configured from account level: ignorePublicAcls: True, blockPublicPolicy: True, blockPublicAcls: True, restrictPublicBuckets: True.',
          StandardsControlTitle: 'S3 Block Public Access setting should be enabled',
          UpdatedAt: '2022-01-13T23:03:46.648000+00:00',
        },
        {
          AssociationStatus: 'DISABLED',
          RelatedRequirements: [],
          SecurityControlArn: 'arn:aws:securityhub:us-west-2:110479873537:security-control/S3.1',
          SecurityControlId: 'S3.1',
          StandardsArn:
            'arn:aws:securityhub:us-west-2::standards/aws-foundational-security-best-practices/v/1.0.0',
          StandardsControlDescription:
            'This AWS control checks whether the following public access block settings are configured from account level: ignorePublicAcls: True, blockPublicPolicy: True, blockPublicAcls: True, restrictPublicBuckets: True.',
          StandardsControlTitle: 'S3 Block Public Access setting should be enabled',
          UpdatedAt: '2022-08-12T22:59:04.924000+00:00',
          UpdatedReason: 'Not relevant to environment',
        },
      ],
    },
  },
)

export const TagMapSchema = t.Record(t.String(), TagValueSchema, {
  minProperties: 1,
  maxProperties: 50,
})

export const ListTagsForResourceResponseSchema = t.Object(
  { Tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])) },
  { example: { Tags: { Area: 'USMidwest', Department: 'Operations' } } },
)

export const TagResourceResponseSchema = t.Object({})

export const UntagResourceResponseSchema = t.Object({})

export const TagKeySchema = t.String({
  pattern: '^(?!aws:)[a-zA-Z+-=._:/]+$',
  minLength: 1,
  maxLength: 128,
})

export const UpdateActionTargetResponseSchema = t.Object({})

export const UpdateFindingAggregatorResponseSchema = t.Object(
  {
    FindingAggregatorArn: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    FindingAggregationRegion: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    RegionLinkingMode: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    Regions: t.Optional(t.Intersect([StringListSchema, t.Unknown()])),
  },
  {
    example: {
      FindingAggregationRegion: 'us-east-1',
      FindingAggregatorArn:
        'arn:aws:securityhub:us-east-1:123456789012:finding-aggregator/a1b2c3d4-5678-90ab-cdef-EXAMPLE11111',
      RegionLinkingMode: 'SPECIFIED_REGIONS',
      Regions: ['us-west-1', 'us-west-2'],
    },
  },
)

export const UpdateFindingsResponseSchema = t.Object({})

export const UpdateInsightResponseSchema = t.Object({})

export const UpdateOrganizationConfigurationResponseSchema = t.Object({})

export const UpdateSecurityHubConfigurationResponseSchema = t.Object({})

export const UpdateStandardsControlResponseSchema = t.Object({})

export const AcceptAdministratorInvitationRequestSchema = t.Object(
  {
    AdministratorId: t.Intersect([NonEmptyStringSchema, t.Unknown()]),
    InvitationId: t.Intersect([NonEmptyStringSchema, t.Unknown()]),
  },
  { title: 'AcceptAdministratorInvitationRequest' },
)

export const AcceptInvitationRequestSchema = t.Object(
  {
    MasterId: t.Intersect([NonEmptyStringSchema, t.Unknown()]),
    InvitationId: t.Intersect([NonEmptyStringSchema, t.Unknown()]),
  },
  { title: 'AcceptInvitationRequest' },
)

export const AccountDetailsListSchema = t.Array(AccountDetailsSchema)

export const AccountIdListSchema = t.Array(NonEmptyStringSchema)

export const AdminsMaxResultsSchema = t.Integer({ minimum: 1, maximum: 10 })

export const ArnListSchema = t.Array(NonEmptyStringSchema)

export const StandardsSubscriptionArnsSchema = t.Array(NonEmptyStringSchema, {
  minItems: 1,
  maxItems: 25,
})

export const BatchDisableStandardsRequestSchema = t.Object(
  { StandardsSubscriptionArns: t.Intersect([StandardsSubscriptionArnsSchema, t.Unknown()]) },
  { title: 'BatchDisableStandardsRequest' },
)

export const StandardsSubscriptionRequestsSchema = t.Array(StandardsSubscriptionRequestSchema, {
  minItems: 1,
  maxItems: 25,
})

export const BatchEnableStandardsRequestSchema = t.Object(
  {
    StandardsSubscriptionRequests: t.Intersect([StandardsSubscriptionRequestsSchema, t.Unknown()]),
  },
  { title: 'BatchEnableStandardsRequest' },
)

export const BatchGetSecurityControlsRequestSchema = t.Object(
  { SecurityControlIds: t.Intersect([StringListSchema, t.Unknown()]) },
  { title: 'BatchGetSecurityControlsRequest' },
)

export const StandardsControlAssociationIdsSchema = t.Array(StandardsControlAssociationIdSchema)

export const BatchGetStandardsControlAssociationsRequestSchema = t.Object(
  {
    StandardsControlAssociationIds: t.Intersect([
      StandardsControlAssociationIdsSchema,
      t.Unknown(),
    ]),
  },
  { title: 'BatchGetStandardsControlAssociationsRequest' },
)

export const BatchImportFindingsRequestFindingListSchema = t.Array(AwsSecurityFindingSchema, {
  minItems: 1,
  maxItems: 100,
})

export const BatchImportFindingsRequestSchema = t.Object(
  { Findings: t.Intersect([BatchImportFindingsRequestFindingListSchema, t.Unknown()]) },
  { title: 'BatchImportFindingsRequest' },
)

export const NoteUpdateSchema = t.Object(
  {
    Text: t.Intersect([NonEmptyStringSchema, t.Unknown()]),
    UpdatedBy: t.Intersect([NonEmptyStringSchema, t.Unknown()]),
  },
  { description: 'The updated note.' },
)

export const SeverityUpdateSchema = t.Object(
  {
    Normalized: t.Optional(t.Intersect([RatioScaleSchema, t.Unknown()])),
    Product: t.Optional(t.Intersect([DoubleSchema, t.Unknown()])),
    Label: t.Optional(t.Intersect([SeverityLabelSchema, t.Unknown()])),
  },
  { description: 'Updates to the severity information for a finding.' },
)

export const WorkflowUpdateSchema = t.Object(
  { Status: t.Optional(t.Intersect([WorkflowStatusSchema, t.Unknown()])) },
  { description: 'Used to update information about the investigation into the finding.' },
)

export const BatchUpdateFindingsRequestSchema = t.Object(
  {
    FindingIdentifiers: t.Intersect([AwsSecurityFindingIdentifierListSchema, t.Unknown()]),
    Note: t.Optional(NoteUpdateSchema),
    Severity: t.Optional(t.Intersect([SeverityUpdateSchema, t.Unknown()])),
    VerificationState: t.Optional(t.Intersect([VerificationStateSchema, t.Unknown()])),
    Confidence: t.Optional(t.Intersect([RatioScaleSchema, t.Unknown()])),
    Criticality: t.Optional(t.Intersect([RatioScaleSchema, t.Unknown()])),
    Types: t.Optional(t.Intersect([TypeListSchema, t.Unknown()])),
    UserDefinedFields: t.Optional(t.Intersect([FieldMapSchema, t.Unknown()])),
    Workflow: t.Optional(t.Intersect([WorkflowUpdateSchema, t.Unknown()])),
    RelatedFindings: t.Optional(t.Intersect([RelatedFindingListSchema, t.Unknown()])),
  },
  { title: 'BatchUpdateFindingsRequest' },
)

export const StandardsControlAssociationUpdatesSchema = t.Array(
  StandardsControlAssociationUpdateSchema,
)

export const BatchUpdateStandardsControlAssociationsRequestSchema = t.Object(
  {
    StandardsControlAssociationUpdates: t.Intersect([
      StandardsControlAssociationUpdatesSchema,
      t.Unknown(),
    ]),
  },
  { title: 'BatchUpdateStandardsControlAssociationsRequest' },
)

export const CreateActionTargetRequestSchema = t.Object(
  {
    Name: t.Intersect([NonEmptyStringSchema, t.Unknown()]),
    Description: t.Intersect([NonEmptyStringSchema, t.Unknown()]),
    Id: t.Intersect([NonEmptyStringSchema, t.Unknown()]),
  },
  { title: 'CreateActionTargetRequest' },
)

export const CreateFindingAggregatorRequestSchema = t.Object(
  {
    RegionLinkingMode: t.Intersect([NonEmptyStringSchema, t.Unknown()]),
    Regions: t.Optional(t.Intersect([StringListSchema, t.Unknown()])),
  },
  { title: 'CreateFindingAggregatorRequest' },
)

export const CreateInsightRequestSchema = t.Object(
  {
    Name: t.Intersect([NonEmptyStringSchema, t.Unknown()]),
    Filters: t.Intersect([AwsSecurityFindingFiltersSchema, t.Unknown()]),
    GroupByAttribute: t.Intersect([NonEmptyStringSchema, t.Unknown()]),
  },
  { title: 'CreateInsightRequest' },
)

export const CreateMembersRequestSchema = t.Object(
  { AccountDetails: t.Intersect([AccountDetailsListSchema, t.Unknown()]) },
  { title: 'CreateMembersRequest' },
)

export const CrossAccountMaxResultsSchema = t.Integer({ minimum: 1, maximum: 50 })

export const DeclineInvitationsRequestSchema = t.Object(
  { AccountIds: t.Intersect([AccountIdListSchema, t.Unknown()]) },
  { title: 'DeclineInvitationsRequest' },
)

export const DeleteActionTargetRequestSchema = t.Object({}, { title: 'DeleteActionTargetRequest' })

export const DeleteFindingAggregatorRequestSchema = t.Object(
  {},
  { title: 'DeleteFindingAggregatorRequest' },
)

export const DeleteInsightRequestSchema = t.Object({}, { title: 'DeleteInsightRequest' })

export const DeleteInvitationsRequestSchema = t.Object(
  { AccountIds: t.Intersect([AccountIdListSchema, t.Unknown()]) },
  { title: 'DeleteInvitationsRequest' },
)

export const DeleteMembersRequestSchema = t.Object(
  { AccountIds: t.Intersect([AccountIdListSchema, t.Unknown()]) },
  { title: 'DeleteMembersRequest' },
)

export const MaxResultsSchema = t.Integer({ minimum: 1, maximum: 100 })

export const DescribeActionTargetsRequestSchema = t.Object(
  {
    ActionTargetArns: t.Optional(t.Intersect([ArnListSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
  },
  { title: 'DescribeActionTargetsRequest' },
)

export const DescribeHubRequestSchema = t.Object({}, { title: 'DescribeHubRequest' })

export const DescribeOrganizationConfigurationRequestSchema = t.Object(
  {},
  { title: 'DescribeOrganizationConfigurationRequest' },
)

export const DescribeProductsRequestSchema = t.Object({}, { title: 'DescribeProductsRequest' })

export const DescribeStandardsControlsRequestSchema = t.Object(
  {},
  { title: 'DescribeStandardsControlsRequest' },
)

export const DescribeStandardsRequestSchema = t.Object({}, { title: 'DescribeStandardsRequest' })

export const DisableImportFindingsForProductRequestSchema = t.Object(
  {},
  { title: 'DisableImportFindingsForProductRequest' },
)

export const DisableOrganizationAdminAccountRequestSchema = t.Object(
  { AdminAccountId: t.Intersect([NonEmptyStringSchema, t.Unknown()]) },
  { title: 'DisableOrganizationAdminAccountRequest' },
)

export const DisableSecurityHubRequestSchema = t.Object({}, { title: 'DisableSecurityHubRequest' })

export const DisassociateFromAdministratorAccountRequestSchema = t.Object(
  {},
  { title: 'DisassociateFromAdministratorAccountRequest' },
)

export const DisassociateFromMasterAccountRequestSchema = t.Object(
  {},
  { title: 'DisassociateFromMasterAccountRequest' },
)

export const DisassociateMembersRequestSchema = t.Object(
  { AccountIds: t.Intersect([AccountIdListSchema, t.Unknown()]) },
  { title: 'DisassociateMembersRequest' },
)

export const EnableImportFindingsForProductRequestSchema = t.Object(
  { ProductArn: t.Intersect([NonEmptyStringSchema, t.Unknown()]) },
  { title: 'EnableImportFindingsForProductRequest' },
)

export const EnableOrganizationAdminAccountRequestSchema = t.Object(
  { AdminAccountId: t.Intersect([NonEmptyStringSchema, t.Unknown()]) },
  { title: 'EnableOrganizationAdminAccountRequest' },
)

export const EnableSecurityHubRequestSchema = t.Object(
  {
    Tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
    EnableDefaultStandards: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    ControlFindingGenerator: t.Optional(t.Intersect([ControlFindingGeneratorSchema, t.Unknown()])),
  },
  { title: 'EnableSecurityHubRequest' },
)

export const GetAdministratorAccountRequestSchema = t.Object(
  {},
  { title: 'GetAdministratorAccountRequest' },
)

export const GetEnabledStandardsRequestSchema = t.Object(
  {
    StandardsSubscriptionArns: t.Optional(
      t.Intersect([StandardsSubscriptionArnsSchema, t.Unknown()]),
    ),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
  },
  { title: 'GetEnabledStandardsRequest' },
)

export const GetFindingAggregatorRequestSchema = t.Object(
  {},
  { title: 'GetFindingAggregatorRequest' },
)

export const SortCriteriaSchema = t.Array(SortCriterionSchema)

export const GetFindingsRequestSchema = t.Object(
  {
    Filters: t.Optional(t.Intersect([AwsSecurityFindingFiltersSchema, t.Unknown()])),
    SortCriteria: t.Optional(t.Intersect([SortCriteriaSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
  },
  { title: 'GetFindingsRequest' },
)

export const GetInsightResultsRequestSchema = t.Object({}, { title: 'GetInsightResultsRequest' })

export const GetInsightsRequestSchema = t.Object(
  {
    InsightArns: t.Optional(t.Intersect([ArnListSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
  },
  { title: 'GetInsightsRequest' },
)

export const GetInvitationsCountRequestSchema = t.Object(
  {},
  { title: 'GetInvitationsCountRequest' },
)

export const GetMasterAccountRequestSchema = t.Object({}, { title: 'GetMasterAccountRequest' })

export const GetMembersRequestSchema = t.Object(
  { AccountIds: t.Intersect([AccountIdListSchema, t.Unknown()]) },
  { title: 'GetMembersRequest' },
)

export const InviteMembersRequestSchema = t.Object(
  { AccountIds: t.Intersect([AccountIdListSchema, t.Unknown()]) },
  { title: 'InviteMembersRequest' },
)

export const ListEnabledProductsForImportRequestSchema = t.Object(
  {},
  { title: 'ListEnabledProductsForImportRequest' },
)

export const ListFindingAggregatorsRequestSchema = t.Object(
  {},
  { title: 'ListFindingAggregatorsRequest' },
)

export const ListInvitationsRequestSchema = t.Object({}, { title: 'ListInvitationsRequest' })

export const ListMembersRequestSchema = t.Object({}, { title: 'ListMembersRequest' })

export const ListOrganizationAdminAccountsRequestSchema = t.Object(
  {},
  { title: 'ListOrganizationAdminAccountsRequest' },
)

export const ListSecurityControlDefinitionsRequestSchema = t.Object(
  {},
  { title: 'ListSecurityControlDefinitionsRequest' },
)

export const ListStandardsControlAssociationsRequestSchema = t.Object(
  {},
  { title: 'ListStandardsControlAssociationsRequest' },
)

export const ResourceArnSchema = t.String({ pattern: '^arn:aws:securityhub:.*' })

export const ListTagsForResourceRequestSchema = t.Object(
  {},
  { title: 'ListTagsForResourceRequest' },
)

export const TagKeyListSchema = t.Array(TagKeySchema, { minItems: 1, maxItems: 50 })

export const TagResourceRequestSchema = t.Object(
  { Tags: t.Intersect([TagMapSchema, t.Unknown()]) },
  { title: 'TagResourceRequest' },
)

export const UntagResourceRequestSchema = t.Object({}, { title: 'UntagResourceRequest' })

export const UpdateActionTargetRequestSchema = t.Object(
  {
    Name: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  },
  { title: 'UpdateActionTargetRequest' },
)

export const UpdateFindingAggregatorRequestSchema = t.Object(
  {
    FindingAggregatorArn: t.Intersect([NonEmptyStringSchema, t.Unknown()]),
    RegionLinkingMode: t.Intersect([NonEmptyStringSchema, t.Unknown()]),
    Regions: t.Optional(t.Intersect([StringListSchema, t.Unknown()])),
  },
  { title: 'UpdateFindingAggregatorRequest' },
)

export const UpdateFindingsRequestSchema = t.Object(
  {
    Filters: t.Intersect([AwsSecurityFindingFiltersSchema, t.Unknown()]),
    Note: t.Optional(t.Intersect([NoteUpdateSchema, t.Unknown()])),
    RecordState: t.Optional(t.Intersect([RecordStateSchema, t.Unknown()])),
  },
  { title: 'UpdateFindingsRequest' },
)

export const UpdateInsightRequestSchema = t.Object(
  {
    Name: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    Filters: t.Optional(t.Intersect([AwsSecurityFindingFiltersSchema, t.Unknown()])),
    GroupByAttribute: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  },
  { title: 'UpdateInsightRequest' },
)

export const UpdateOrganizationConfigurationRequestSchema = t.Object(
  {
    AutoEnable: t.Intersect([BooleanSchema, t.Unknown()]),
    AutoEnableStandards: t.Optional(t.Intersect([AutoEnableStandardsSchema, t.Unknown()])),
  },
  { title: 'UpdateOrganizationConfigurationRequest' },
)

export const UpdateSecurityHubConfigurationRequestSchema = t.Object(
  {
    AutoEnableControls: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    ControlFindingGenerator: t.Optional(t.Intersect([ControlFindingGeneratorSchema, t.Unknown()])),
  },
  { title: 'UpdateSecurityHubConfigurationRequest' },
)

export const UpdateStandardsControlRequestSchema = t.Object(
  {
    ControlStatus: t.Optional(t.Intersect([ControlStatusSchema, t.Unknown()])),
    DisabledReason: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  },
  { title: 'UpdateStandardsControlRequest' },
)
