import { t } from 'elysia'

export const DeleteRecommendationPreferencesResponseSchema = t.Object({})

export const ResourceTypeSchema = t.UnionEnum(
  ['Ec2Instance', 'AutoScalingGroup', 'EbsVolume', 'LambdaFunction', 'NotApplicable', 'EcsService'],
  { default: undefined },
)

export const ScopeNameSchema = t.UnionEnum(['Organization', 'AccountId', 'ResourceArn'], {
  default: undefined,
})

export const ScopeValueSchema = t.String()

export const ScopeSchema = t.Object(
  {
    name: t.Optional(t.Intersect([ScopeNameSchema, t.Unknown()])),
    value: t.Optional(t.Intersect([ScopeValueSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Describes the scope of a recommendation preference.</p> <p>Recommendation preferences can be created at the organization level (for management accounts of an organization only), account level, and resource level. For more information, see <a href="https://docs.aws.amazon.com/compute-optimizer/latest/ug/enhanced-infrastructure-metrics.html">Activating enhanced infrastructure metrics</a> in the <i>Compute Optimizer User Guide</i>.</p> <note> <p>You cannot create recommendation preferences for Auto Scaling groups at the organization and account levels. You can create recommendation preferences for Auto Scaling groups only at the resource level by specifying a scope name of <code>ResourceArn</code> and a scope value of the Auto Scaling group Amazon Resource Name (ARN). This will configure the preference for all instances that are part of the specified Auto Scaling group. You also cannot create recommendation preferences at the resource level for instances that are part of an Auto Scaling group. You can create recommendation preferences at the resource level only for standalone instances.</p> </note>',
  },
)

export const RecommendationPreferenceNameSchema = t.UnionEnum(
  ['EnhancedInfrastructureMetrics', 'InferredWorkloadTypes', 'ExternalMetricsPreference'],
  { default: undefined },
)

export const RecommendationPreferenceNamesSchema = t.Array(RecommendationPreferenceNameSchema)

export const DeleteRecommendationPreferencesRequestSchema = t.Object(
  {
    resourceType: t.Intersect([ResourceTypeSchema, t.Unknown()]),
    scope: t.Optional(t.Intersect([ScopeSchema, t.Unknown()])),
    recommendationPreferenceNames: t.Intersect([RecommendationPreferenceNamesSchema, t.Unknown()]),
  },
  { title: 'DeleteRecommendationPreferencesRequest' },
)

export const OptInRequiredExceptionSchema = t.Unknown()

export const InternalServerExceptionSchema = t.Unknown()

export const ServiceUnavailableExceptionSchema = t.Unknown()

export const AccessDeniedExceptionSchema = t.Unknown()

export const InvalidParameterValueExceptionSchema = t.Unknown()

export const ResourceNotFoundExceptionSchema = t.Unknown()

export const MissingAuthenticationTokenSchema = t.Unknown()

export const ThrottlingExceptionSchema = t.Unknown()

export const JobIdSchema = t.String()

export const DestinationBucketSchema = t.String()

export const DestinationKeySchema = t.String()

export const MetadataKeySchema = t.String()

export const S3DestinationSchema = t.Object(
  {
    bucket: t.Optional(t.Intersect([DestinationBucketSchema, t.Unknown()])),
    key: t.Optional(t.Intersect([DestinationKeySchema, t.Unknown()])),
    metadataKey: t.Optional(t.Intersect([MetadataKeySchema, t.Unknown()])),
  },
  {
    description:
      'Describes the destination Amazon Simple Storage Service (Amazon S3) bucket name and object keys of a recommendations export file, and its associated metadata file.',
  },
)

export const ExportDestinationSchema = t.Object(
  { s3: t.Optional(t.Intersect([S3DestinationSchema, t.Unknown()])) },
  { description: 'Describes the destination of the recommendations export and metadata files.' },
)

export const JobStatusSchema = t.UnionEnum(['Queued', 'InProgress', 'Complete', 'Failed'], {
  default: undefined,
})

export const CreationTimestampSchema = t.Date()

export const LastUpdatedTimestampSchema = t.Date()

export const FailureReasonSchema = t.String()

export const RecommendationExportJobSchema = t.Object(
  {
    jobId: t.Optional(t.Intersect([JobIdSchema, t.Unknown()])),
    destination: t.Optional(t.Intersect([ExportDestinationSchema, t.Unknown()])),
    resourceType: t.Optional(t.Intersect([ResourceTypeSchema, t.Unknown()])),
    status: t.Optional(t.Intersect([JobStatusSchema, t.Unknown()])),
    creationTimestamp: t.Optional(t.Intersect([CreationTimestampSchema, t.Unknown()])),
    lastUpdatedTimestamp: t.Optional(t.Intersect([LastUpdatedTimestampSchema, t.Unknown()])),
    failureReason: t.Optional(t.Intersect([FailureReasonSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Describes a recommendation export job.</p> <p>Use the <a>DescribeRecommendationExportJobs</a> action to view your recommendation export jobs.</p> <p>Use the <a>ExportAutoScalingGroupRecommendations</a> or <a>ExportEC2InstanceRecommendations</a> actions to request an export of your recommendations.</p>',
  },
)

export const RecommendationExportJobsSchema = t.Array(RecommendationExportJobSchema)

export const NextTokenSchema = t.String()

export const DescribeRecommendationExportJobsResponseSchema = t.Object({
  recommendationExportJobs: t.Optional(t.Intersect([RecommendationExportJobsSchema, t.Unknown()])),
  nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const JobIdsSchema = t.Array(JobIdSchema)

export const JobFilterNameSchema = t.UnionEnum(['ResourceType', 'JobStatus'], {
  default: undefined,
})

export const FilterValueSchema = t.String()

export const FilterValuesSchema = t.Array(FilterValueSchema)

export const JobFilterSchema = t.Object(
  {
    name: t.Optional(t.Intersect([JobFilterNameSchema, t.Unknown()])),
    values: t.Optional(t.Intersect([FilterValuesSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Describes a filter that returns a more specific list of recommendation export jobs. Use this filter with the <a>DescribeRecommendationExportJobs</a> action.</p> <p>You can use <code>EBSFilter</code> with the <a>GetEBSVolumeRecommendations</a> action, <code>LambdaFunctionRecommendationFilter</code> with the <a>GetLambdaFunctionRecommendations</a> action, and <code>Filter</code> with the <a>GetAutoScalingGroupRecommendations</a> and <a>GetEC2InstanceRecommendations</a> actions.</p>',
  },
)

export const JobFiltersSchema = t.Array(JobFilterSchema)

export const MaxResultsSchema = t.Integer({ minimum: 0, maximum: 1000 })

export const DescribeRecommendationExportJobsRequestSchema = t.Object(
  {
    jobIds: t.Optional(t.Intersect([JobIdsSchema, t.Unknown()])),
    filters: t.Optional(t.Intersect([JobFiltersSchema, t.Unknown()])),
    nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    maxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
  },
  { title: 'DescribeRecommendationExportJobsRequest' },
)

export const ExportAutoScalingGroupRecommendationsResponseSchema = t.Object({
  jobId: t.Optional(t.Intersect([JobIdSchema, t.Unknown()])),
  s3Destination: t.Optional(t.Intersect([S3DestinationSchema, t.Unknown()])),
})

export const AccountIdSchema = t.String()

export const AccountIdsSchema = t.Array(AccountIdSchema)

export const FilterNameSchema = t.UnionEnum(
  ['Finding', 'FindingReasonCodes', 'RecommendationSourceType'],
  { default: undefined },
)

export const FilterSchema = t.Object(
  {
    name: t.Optional(t.Intersect([FilterNameSchema, t.Unknown()])),
    values: t.Optional(t.Intersect([FilterValuesSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Describes a filter that returns a more specific list of recommendations. Use this filter with the <a>GetAutoScalingGroupRecommendations</a> and <a>GetEC2InstanceRecommendations</a> actions.</p> <p>You can use <code>EBSFilter</code> with the <a>GetEBSVolumeRecommendations</a> action, <code>LambdaFunctionRecommendationFilter</code> with the <a>GetLambdaFunctionRecommendations</a> action, and <code>JobFilter</code> with the <a>DescribeRecommendationExportJobs</a> action.</p>',
  },
)

export const FiltersSchema = t.Array(FilterSchema)

export const ExportableAutoScalingGroupFieldSchema = t.UnionEnum(
  [
    'AccountId',
    'AutoScalingGroupArn',
    'AutoScalingGroupName',
    'Finding',
    'UtilizationMetricsCpuMaximum',
    'UtilizationMetricsMemoryMaximum',
    'UtilizationMetricsEbsReadOpsPerSecondMaximum',
    'UtilizationMetricsEbsWriteOpsPerSecondMaximum',
    'UtilizationMetricsEbsReadBytesPerSecondMaximum',
    'UtilizationMetricsEbsWriteBytesPerSecondMaximum',
    'UtilizationMetricsDiskReadOpsPerSecondMaximum',
    'UtilizationMetricsDiskWriteOpsPerSecondMaximum',
    'UtilizationMetricsDiskReadBytesPerSecondMaximum',
    'UtilizationMetricsDiskWriteBytesPerSecondMaximum',
    'UtilizationMetricsNetworkInBytesPerSecondMaximum',
    'UtilizationMetricsNetworkOutBytesPerSecondMaximum',
    'UtilizationMetricsNetworkPacketsInPerSecondMaximum',
    'UtilizationMetricsNetworkPacketsOutPerSecondMaximum',
    'LookbackPeriodInDays',
    'CurrentConfigurationInstanceType',
    'CurrentConfigurationDesiredCapacity',
    'CurrentConfigurationMinSize',
    'CurrentConfigurationMaxSize',
    'CurrentOnDemandPrice',
    'CurrentStandardOneYearNoUpfrontReservedPrice',
    'CurrentStandardThreeYearNoUpfrontReservedPrice',
    'CurrentVCpus',
    'CurrentMemory',
    'CurrentStorage',
    'CurrentNetwork',
    'RecommendationOptionsConfigurationInstanceType',
    'RecommendationOptionsConfigurationDesiredCapacity',
    'RecommendationOptionsConfigurationMinSize',
    'RecommendationOptionsConfigurationMaxSize',
    'RecommendationOptionsProjectedUtilizationMetricsCpuMaximum',
    'RecommendationOptionsProjectedUtilizationMetricsMemoryMaximum',
    'RecommendationOptionsPerformanceRisk',
    'RecommendationOptionsOnDemandPrice',
    'RecommendationOptionsStandardOneYearNoUpfrontReservedPrice',
    'RecommendationOptionsStandardThreeYearNoUpfrontReservedPrice',
    'RecommendationOptionsVcpus',
    'RecommendationOptionsMemory',
    'RecommendationOptionsStorage',
    'RecommendationOptionsNetwork',
    'LastRefreshTimestamp',
    'CurrentPerformanceRisk',
    'RecommendationOptionsSavingsOpportunityPercentage',
    'RecommendationOptionsEstimatedMonthlySavingsCurrency',
    'RecommendationOptionsEstimatedMonthlySavingsValue',
    'EffectiveRecommendationPreferencesCpuVendorArchitectures',
    'EffectiveRecommendationPreferencesEnhancedInfrastructureMetrics',
    'EffectiveRecommendationPreferencesInferredWorkloadTypes',
    'InferredWorkloadTypes',
    'RecommendationOptionsMigrationEffort',
  ],
  { default: undefined },
)

export const ExportableAutoScalingGroupFieldsSchema = t.Array(ExportableAutoScalingGroupFieldSchema)

export const DestinationKeyPrefixSchema = t.String()

export const S3DestinationConfigSchema = t.Object(
  {
    bucket: t.Optional(t.Intersect([DestinationBucketSchema, t.Unknown()])),
    keyPrefix: t.Optional(t.Intersect([DestinationKeyPrefixSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Describes the destination Amazon Simple Storage Service (Amazon S3) bucket name and key prefix for a recommendations export job.</p> <p>You must create the destination Amazon S3 bucket for your recommendations export before you create the export job. Compute Optimizer does not create the S3 bucket for you. After you create the S3 bucket, ensure that it has the required permission policy to allow Compute Optimizer to write the export file to it. If you plan to specify an object prefix when you create the export job, you must include the object prefix in the policy that you add to the S3 bucket. For more information, see <a href="https://docs.aws.amazon.com/compute-optimizer/latest/ug/create-s3-bucket-policy-for-compute-optimizer.html">Amazon S3 Bucket Policy for Compute Optimizer</a> in the <i>Compute Optimizer User Guide</i>.</p>',
  },
)

export const FileFormatSchema = t.Literal('Csv')

export const IncludeMemberAccountsSchema = t.Boolean()

export const CpuVendorArchitectureSchema = t.UnionEnum(['AWS_ARM64', 'CURRENT'], {
  default: undefined,
})

export const CpuVendorArchitecturesSchema = t.Array(CpuVendorArchitectureSchema)

export const RecommendationPreferencesSchema = t.Object(
  { cpuVendorArchitectures: t.Optional(t.Intersect([CpuVendorArchitecturesSchema, t.Unknown()])) },
  {
    description:
      'Describes the recommendation preferences to return in the response of a <a>GetAutoScalingGroupRecommendations</a>, <a>GetEC2InstanceRecommendations</a>, and <a>GetEC2RecommendationProjectedMetrics</a> request.',
  },
)

export const ExportAutoScalingGroupRecommendationsRequestSchema = t.Object(
  {
    accountIds: t.Optional(t.Intersect([AccountIdsSchema, t.Unknown()])),
    filters: t.Optional(t.Intersect([FiltersSchema, t.Unknown()])),
    fieldsToExport: t.Optional(t.Intersect([ExportableAutoScalingGroupFieldsSchema, t.Unknown()])),
    s3DestinationConfig: t.Intersect([S3DestinationConfigSchema, t.Unknown()]),
    fileFormat: t.Optional(t.Intersect([FileFormatSchema, t.Unknown()])),
    includeMemberAccounts: t.Optional(t.Intersect([IncludeMemberAccountsSchema, t.Unknown()])),
    recommendationPreferences: t.Optional(
      t.Intersect([RecommendationPreferencesSchema, t.Unknown()]),
    ),
  },
  { title: 'ExportAutoScalingGroupRecommendationsRequest' },
)

export const LimitExceededExceptionSchema = t.Unknown()

export const ExportEBSVolumeRecommendationsResponseSchema = t.Object({
  jobId: t.Optional(t.Intersect([JobIdSchema, t.Unknown()])),
  s3Destination: t.Optional(S3DestinationSchema),
})

export const EBSFilterNameSchema = t.Literal('Finding')

export const EBSFilterSchema = t.Object(
  {
    name: t.Optional(t.Intersect([EBSFilterNameSchema, t.Unknown()])),
    values: t.Optional(t.Intersect([FilterValuesSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Describes a filter that returns a more specific list of Amazon Elastic Block Store (Amazon EBS) volume recommendations. Use this filter with the <a>GetEBSVolumeRecommendations</a> action.</p> <p>You can use <code>LambdaFunctionRecommendationFilter</code> with the <a>GetLambdaFunctionRecommendations</a> action, <code>JobFilter</code> with the <a>DescribeRecommendationExportJobs</a> action, and <code>Filter</code> with the <a>GetAutoScalingGroupRecommendations</a> and <a>GetEC2InstanceRecommendations</a> actions.</p>',
  },
)

export const EBSFiltersSchema = t.Array(EBSFilterSchema)

export const ExportableVolumeFieldSchema = t.UnionEnum(
  [
    'AccountId',
    'VolumeArn',
    'Finding',
    'UtilizationMetricsVolumeReadOpsPerSecondMaximum',
    'UtilizationMetricsVolumeWriteOpsPerSecondMaximum',
    'UtilizationMetricsVolumeReadBytesPerSecondMaximum',
    'UtilizationMetricsVolumeWriteBytesPerSecondMaximum',
    'LookbackPeriodInDays',
    'CurrentConfigurationVolumeType',
    'CurrentConfigurationVolumeBaselineIOPS',
    'CurrentConfigurationVolumeBaselineThroughput',
    'CurrentConfigurationVolumeBurstIOPS',
    'CurrentConfigurationVolumeBurstThroughput',
    'CurrentConfigurationVolumeSize',
    'CurrentMonthlyPrice',
    'RecommendationOptionsConfigurationVolumeType',
    'RecommendationOptionsConfigurationVolumeBaselineIOPS',
    'RecommendationOptionsConfigurationVolumeBaselineThroughput',
    'RecommendationOptionsConfigurationVolumeBurstIOPS',
    'RecommendationOptionsConfigurationVolumeBurstThroughput',
    'RecommendationOptionsConfigurationVolumeSize',
    'RecommendationOptionsMonthlyPrice',
    'RecommendationOptionsPerformanceRisk',
    'LastRefreshTimestamp',
    'CurrentPerformanceRisk',
    'RecommendationOptionsSavingsOpportunityPercentage',
    'RecommendationOptionsEstimatedMonthlySavingsCurrency',
    'RecommendationOptionsEstimatedMonthlySavingsValue',
    'RootVolume',
  ],
  { default: undefined },
)

export const ExportableVolumeFieldsSchema = t.Array(ExportableVolumeFieldSchema)

export const ExportEBSVolumeRecommendationsRequestSchema = t.Object(
  {
    accountIds: t.Optional(t.Intersect([AccountIdsSchema, t.Unknown()])),
    filters: t.Optional(t.Intersect([EBSFiltersSchema, t.Unknown()])),
    fieldsToExport: t.Optional(t.Intersect([ExportableVolumeFieldsSchema, t.Unknown()])),
    s3DestinationConfig: S3DestinationConfigSchema,
    fileFormat: t.Optional(t.Intersect([FileFormatSchema, t.Unknown()])),
    includeMemberAccounts: t.Optional(t.Intersect([IncludeMemberAccountsSchema, t.Unknown()])),
  },
  { title: 'ExportEBSVolumeRecommendationsRequest' },
)

export const ExportEC2InstanceRecommendationsResponseSchema = t.Object({
  jobId: t.Optional(t.Intersect([JobIdSchema, t.Unknown()])),
  s3Destination: t.Optional(t.Intersect([S3DestinationSchema, t.Unknown()])),
})

export const ExportableInstanceFieldSchema = t.UnionEnum(
  [
    'AccountId',
    'InstanceArn',
    'InstanceName',
    'Finding',
    'FindingReasonCodes',
    'LookbackPeriodInDays',
    'CurrentInstanceType',
    'UtilizationMetricsCpuMaximum',
    'UtilizationMetricsMemoryMaximum',
    'UtilizationMetricsEbsReadOpsPerSecondMaximum',
    'UtilizationMetricsEbsWriteOpsPerSecondMaximum',
    'UtilizationMetricsEbsReadBytesPerSecondMaximum',
    'UtilizationMetricsEbsWriteBytesPerSecondMaximum',
    'UtilizationMetricsDiskReadOpsPerSecondMaximum',
    'UtilizationMetricsDiskWriteOpsPerSecondMaximum',
    'UtilizationMetricsDiskReadBytesPerSecondMaximum',
    'UtilizationMetricsDiskWriteBytesPerSecondMaximum',
    'UtilizationMetricsNetworkInBytesPerSecondMaximum',
    'UtilizationMetricsNetworkOutBytesPerSecondMaximum',
    'UtilizationMetricsNetworkPacketsInPerSecondMaximum',
    'UtilizationMetricsNetworkPacketsOutPerSecondMaximum',
    'CurrentOnDemandPrice',
    'CurrentStandardOneYearNoUpfrontReservedPrice',
    'CurrentStandardThreeYearNoUpfrontReservedPrice',
    'CurrentVCpus',
    'CurrentMemory',
    'CurrentStorage',
    'CurrentNetwork',
    'RecommendationOptionsInstanceType',
    'RecommendationOptionsProjectedUtilizationMetricsCpuMaximum',
    'RecommendationOptionsProjectedUtilizationMetricsMemoryMaximum',
    'RecommendationOptionsPlatformDifferences',
    'RecommendationOptionsPerformanceRisk',
    'RecommendationOptionsVcpus',
    'RecommendationOptionsMemory',
    'RecommendationOptionsStorage',
    'RecommendationOptionsNetwork',
    'RecommendationOptionsOnDemandPrice',
    'RecommendationOptionsStandardOneYearNoUpfrontReservedPrice',
    'RecommendationOptionsStandardThreeYearNoUpfrontReservedPrice',
    'RecommendationsSourcesRecommendationSourceArn',
    'RecommendationsSourcesRecommendationSourceType',
    'LastRefreshTimestamp',
    'CurrentPerformanceRisk',
    'RecommendationOptionsSavingsOpportunityPercentage',
    'RecommendationOptionsEstimatedMonthlySavingsCurrency',
    'RecommendationOptionsEstimatedMonthlySavingsValue',
    'EffectiveRecommendationPreferencesCpuVendorArchitectures',
    'EffectiveRecommendationPreferencesEnhancedInfrastructureMetrics',
    'EffectiveRecommendationPreferencesInferredWorkloadTypes',
    'InferredWorkloadTypes',
    'RecommendationOptionsMigrationEffort',
    'EffectiveRecommendationPreferencesExternalMetricsSource',
    'InstanceState',
  ],
  { default: undefined },
)

export const ExportableInstanceFieldsSchema = t.Array(ExportableInstanceFieldSchema)

export const ExportEC2InstanceRecommendationsRequestSchema = t.Object(
  {
    accountIds: t.Optional(t.Intersect([AccountIdsSchema, t.Unknown()])),
    filters: t.Optional(t.Intersect([FiltersSchema, t.Unknown()])),
    fieldsToExport: t.Optional(t.Intersect([ExportableInstanceFieldsSchema, t.Unknown()])),
    s3DestinationConfig: t.Intersect([S3DestinationConfigSchema, t.Unknown()]),
    fileFormat: t.Optional(t.Intersect([FileFormatSchema, t.Unknown()])),
    includeMemberAccounts: t.Optional(t.Intersect([IncludeMemberAccountsSchema, t.Unknown()])),
    recommendationPreferences: t.Optional(
      t.Intersect([RecommendationPreferencesSchema, t.Unknown()]),
    ),
  },
  { title: 'ExportEC2InstanceRecommendationsRequest' },
)

export const ExportECSServiceRecommendationsResponseSchema = t.Object({
  jobId: t.Optional(t.Intersect([JobIdSchema, t.Unknown()])),
  s3Destination: t.Optional(S3DestinationSchema),
})

export const ECSServiceRecommendationFilterNameSchema = t.UnionEnum(
  ['Finding', 'FindingReasonCode'],
  { default: undefined },
)

export const ECSServiceRecommendationFilterSchema = t.Object(
  {
    name: t.Optional(t.Intersect([ECSServiceRecommendationFilterNameSchema, t.Unknown()])),
    values: t.Optional(t.Intersect([FilterValuesSchema, t.Unknown()])),
  },
  {
    description:
      ' Describes a filter that returns a more specific list of Amazon ECS service recommendations. Use this filter with the <a>GetECSServiceRecommendations</a> action. ',
  },
)

export const ECSServiceRecommendationFiltersSchema = t.Array(ECSServiceRecommendationFilterSchema)

export const ExportableECSServiceFieldSchema = t.UnionEnum(
  [
    'AccountId',
    'ServiceArn',
    'LookbackPeriodInDays',
    'LastRefreshTimestamp',
    'LaunchType',
    'CurrentPerformanceRisk',
    'CurrentServiceConfigurationMemory',
    'CurrentServiceConfigurationCpu',
    'CurrentServiceConfigurationTaskDefinitionArn',
    'CurrentServiceConfigurationAutoScalingConfiguration',
    'CurrentServiceContainerConfigurations',
    'UtilizationMetricsCpuMaximum',
    'UtilizationMetricsMemoryMaximum',
    'Finding',
    'FindingReasonCodes',
    'RecommendationOptionsMemory',
    'RecommendationOptionsCpu',
    'RecommendationOptionsSavingsOpportunityPercentage',
    'RecommendationOptionsEstimatedMonthlySavingsCurrency',
    'RecommendationOptionsEstimatedMonthlySavingsValue',
    'RecommendationOptionsContainerRecommendations',
    'RecommendationOptionsProjectedUtilizationMetricsCpuMaximum',
    'RecommendationOptionsProjectedUtilizationMetricsMemoryMaximum',
  ],
  { default: undefined },
)

export const ExportableECSServiceFieldsSchema = t.Array(ExportableECSServiceFieldSchema)

export const ExportECSServiceRecommendationsRequestSchema = t.Object(
  {
    accountIds: t.Optional(t.Intersect([AccountIdsSchema, t.Unknown()])),
    filters: t.Optional(t.Intersect([ECSServiceRecommendationFiltersSchema, t.Unknown()])),
    fieldsToExport: t.Optional(t.Intersect([ExportableECSServiceFieldsSchema, t.Unknown()])),
    s3DestinationConfig: S3DestinationConfigSchema,
    fileFormat: t.Optional(t.Intersect([FileFormatSchema, t.Unknown()])),
    includeMemberAccounts: t.Optional(t.Intersect([IncludeMemberAccountsSchema, t.Unknown()])),
  },
  { title: 'ExportECSServiceRecommendationsRequest' },
)

export const ExportLambdaFunctionRecommendationsResponseSchema = t.Object({
  jobId: t.Optional(t.Intersect([JobIdSchema, t.Unknown()])),
  s3Destination: t.Optional(S3DestinationSchema),
})

export const LambdaFunctionRecommendationFilterNameSchema = t.UnionEnum(
  ['Finding', 'FindingReasonCode'],
  { default: undefined },
)

export const LambdaFunctionRecommendationFilterSchema = t.Object(
  {
    name: t.Optional(t.Intersect([LambdaFunctionRecommendationFilterNameSchema, t.Unknown()])),
    values: t.Optional(t.Intersect([FilterValuesSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Describes a filter that returns a more specific list of Lambda function recommendations. Use this filter with the <a>GetLambdaFunctionRecommendations</a> action.</p> <p>You can use <code>EBSFilter</code> with the <a>GetEBSVolumeRecommendations</a> action, <code>JobFilter</code> with the <a>DescribeRecommendationExportJobs</a> action, and <code>Filter</code> with the <a>GetAutoScalingGroupRecommendations</a> and <a>GetEC2InstanceRecommendations</a> actions.</p>',
  },
)

export const LambdaFunctionRecommendationFiltersSchema = t.Array(
  LambdaFunctionRecommendationFilterSchema,
)

export const ExportableLambdaFunctionFieldSchema = t.UnionEnum(
  [
    'AccountId',
    'FunctionArn',
    'FunctionVersion',
    'Finding',
    'FindingReasonCodes',
    'NumberOfInvocations',
    'UtilizationMetricsDurationMaximum',
    'UtilizationMetricsDurationAverage',
    'UtilizationMetricsMemoryMaximum',
    'UtilizationMetricsMemoryAverage',
    'LookbackPeriodInDays',
    'CurrentConfigurationMemorySize',
    'CurrentConfigurationTimeout',
    'CurrentCostTotal',
    'CurrentCostAverage',
    'RecommendationOptionsConfigurationMemorySize',
    'RecommendationOptionsCostLow',
    'RecommendationOptionsCostHigh',
    'RecommendationOptionsProjectedUtilizationMetricsDurationLowerBound',
    'RecommendationOptionsProjectedUtilizationMetricsDurationUpperBound',
    'RecommendationOptionsProjectedUtilizationMetricsDurationExpected',
    'LastRefreshTimestamp',
    'CurrentPerformanceRisk',
    'RecommendationOptionsSavingsOpportunityPercentage',
    'RecommendationOptionsEstimatedMonthlySavingsCurrency',
    'RecommendationOptionsEstimatedMonthlySavingsValue',
  ],
  { default: undefined },
)

export const ExportableLambdaFunctionFieldsSchema = t.Array(ExportableLambdaFunctionFieldSchema)

export const ExportLambdaFunctionRecommendationsRequestSchema = t.Object(
  {
    accountIds: t.Optional(t.Intersect([AccountIdsSchema, t.Unknown()])),
    filters: t.Optional(t.Intersect([LambdaFunctionRecommendationFiltersSchema, t.Unknown()])),
    fieldsToExport: t.Optional(t.Intersect([ExportableLambdaFunctionFieldsSchema, t.Unknown()])),
    s3DestinationConfig: S3DestinationConfigSchema,
    fileFormat: t.Optional(t.Intersect([FileFormatSchema, t.Unknown()])),
    includeMemberAccounts: t.Optional(t.Intersect([IncludeMemberAccountsSchema, t.Unknown()])),
  },
  { title: 'ExportLambdaFunctionRecommendationsRequest' },
)

export const AutoScalingGroupArnSchema = t.String()

export const AutoScalingGroupNameSchema = t.String()

export const FindingSchema = t.UnionEnum(
  ['Underprovisioned', 'Overprovisioned', 'Optimized', 'NotOptimized'],
  { default: undefined },
)

export const MetricNameSchema = t.UnionEnum(
  [
    'Cpu',
    'Memory',
    'EBS_READ_OPS_PER_SECOND',
    'EBS_WRITE_OPS_PER_SECOND',
    'EBS_READ_BYTES_PER_SECOND',
    'EBS_WRITE_BYTES_PER_SECOND',
    'DISK_READ_OPS_PER_SECOND',
    'DISK_WRITE_OPS_PER_SECOND',
    'DISK_READ_BYTES_PER_SECOND',
    'DISK_WRITE_BYTES_PER_SECOND',
    'NETWORK_IN_BYTES_PER_SECOND',
    'NETWORK_OUT_BYTES_PER_SECOND',
    'NETWORK_PACKETS_IN_PER_SECOND',
    'NETWORK_PACKETS_OUT_PER_SECOND',
  ],
  { default: undefined },
)

export const MetricStatisticSchema = t.UnionEnum(['Maximum', 'Average'], { default: undefined })

export const MetricValueSchema = t.Number({ format: 'double' })

export const UtilizationMetricSchema = t.Object(
  {
    name: t.Optional(t.Intersect([MetricNameSchema, t.Unknown()])),
    statistic: t.Optional(t.Intersect([MetricStatisticSchema, t.Unknown()])),
    value: t.Optional(t.Intersect([MetricValueSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Describes a utilization metric of a resource, such as an Amazon EC2 instance.</p> <p>Compare the utilization metric data of your resource against its projected utilization metric data to determine the performance difference between your current resource and the recommended option.</p>',
  },
)

export const UtilizationMetricsSchema = t.Array(UtilizationMetricSchema)

export const LookBackPeriodInDaysSchema = t.Number({ format: 'double' })

export const DesiredCapacitySchema = t.Integer({ maximum: 9007199254740991 })

export const MinSizeSchema = t.Integer({ maximum: 9007199254740991 })

export const MaxSizeSchema = t.Integer({ maximum: 9007199254740991 })

export const InstanceTypeSchema = t.String()

export const AutoScalingGroupConfigurationSchema = t.Object(
  {
    desiredCapacity: t.Optional(t.Intersect([DesiredCapacitySchema, t.Unknown()])),
    minSize: t.Optional(t.Intersect([MinSizeSchema, t.Unknown()])),
    maxSize: t.Optional(t.Intersect([MaxSizeSchema, t.Unknown()])),
    instanceType: t.Optional(t.Intersect([InstanceTypeSchema, t.Unknown()])),
  },
  { description: 'Describes the configuration of an Auto Scaling group.' },
)

export const ProjectedUtilizationMetricsSchema = t.Array(UtilizationMetricSchema)

export const PerformanceRiskSchema = t.Number({ format: 'double', minimum: 0, maximum: 4 })

export const RankSchema = t.Integer({ maximum: 9007199254740991 })

export const SavingsOpportunityPercentageSchema = t.Number({ format: 'double' })

export const CurrencySchema = t.UnionEnum(['USD', 'CNY'], { default: undefined })

export const ValueSchema = t.Number({ format: 'double' })

export const EstimatedMonthlySavingsSchema = t.Object(
  {
    currency: t.Optional(t.Intersect([CurrencySchema, t.Unknown()])),
    value: t.Optional(t.Intersect([ValueSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Describes the estimated monthly savings amount possible, based on On-Demand instance pricing, by adopting Compute Optimizer recommendations for a given resource.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/compute-optimizer/latest/ug/view-ec2-recommendations.html#ec2-savings-calculation">Estimated monthly savings and savings opportunities</a> in the <i>Compute Optimizer User Guide</i>.</p>',
  },
)

export const SavingsOpportunitySchema = t.Object(
  {
    savingsOpportunityPercentage: t.Optional(
      t.Intersect([SavingsOpportunityPercentageSchema, t.Unknown()]),
    ),
    estimatedMonthlySavings: t.Optional(t.Intersect([EstimatedMonthlySavingsSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Describes the savings opportunity for recommendations of a given resource type or for the recommendation option of an individual resource.</p> <p>Savings opportunity represents the estimated monthly savings you can achieve by implementing a given Compute Optimizer recommendation.</p> <important> <p>Savings opportunity data requires that you opt in to Cost Explorer, as well as activate <b>Receive Amazon EC2 resource recommendations</b> in the Cost Explorer preferences page. That creates a connection between Cost Explorer and Compute Optimizer. With this connection, Cost Explorer generates savings estimates considering the price of existing resources, the price of recommended resources, and historical usage data. Estimated monthly savings reflects the projected dollar savings associated with each of the recommendations generated. For more information, see <a href="https://docs.aws.amazon.com/cost-management/latest/userguide/ce-enable.html">Enabling Cost Explorer</a> and <a href="https://docs.aws.amazon.com/cost-management/latest/userguide/ce-rightsizing.html">Optimizing your cost with Rightsizing Recommendations</a> in the <i>Cost Management User Guide</i>.</p> </important>',
  },
)

export const MigrationEffortSchema = t.UnionEnum(['VeryLow', 'Low', 'Medium', 'High'], {
  default: undefined,
})

export const AutoScalingGroupRecommendationOptionSchema = t.Object(
  {
    configuration: t.Optional(t.Intersect([AutoScalingGroupConfigurationSchema, t.Unknown()])),
    projectedUtilizationMetrics: t.Optional(
      t.Intersect([ProjectedUtilizationMetricsSchema, t.Unknown()]),
    ),
    performanceRisk: t.Optional(t.Intersect([PerformanceRiskSchema, t.Unknown()])),
    rank: t.Optional(t.Intersect([RankSchema, t.Unknown()])),
    savingsOpportunity: t.Optional(t.Intersect([SavingsOpportunitySchema, t.Unknown()])),
    migrationEffort: t.Optional(t.Intersect([MigrationEffortSchema, t.Unknown()])),
  },
  { description: 'Describes a recommendation option for an Auto Scaling group.' },
)

export const AutoScalingGroupRecommendationOptionsSchema = t.Array(
  AutoScalingGroupRecommendationOptionSchema,
)

export const LastRefreshTimestampSchema = t.Date()

export const CurrentPerformanceRiskSchema = t.UnionEnum(['VeryLow', 'Low', 'Medium', 'High'], {
  default: undefined,
})

export const EnhancedInfrastructureMetricsSchema = t.UnionEnum(['Active', 'Inactive'], {
  default: undefined,
})

export const InferredWorkloadTypesPreferenceSchema = t.UnionEnum(['Active', 'Inactive'], {
  default: undefined,
})

export const ExternalMetricsSourceSchema = t.UnionEnum(
  ['Datadog', 'Dynatrace', 'NewRelic', 'Instana'],
  { default: undefined },
)

export const ExternalMetricsPreferenceSchema = t.Object(
  { source: t.Optional(t.Intersect([ExternalMetricsSourceSchema, t.Unknown()])) },
  {
    description:
      ' Describes the external metrics preferences for EC2 rightsizing recommendations. ',
  },
)

export const EffectiveRecommendationPreferencesSchema = t.Object(
  {
    cpuVendorArchitectures: t.Optional(t.Intersect([CpuVendorArchitecturesSchema, t.Unknown()])),
    enhancedInfrastructureMetrics: t.Optional(
      t.Intersect([EnhancedInfrastructureMetricsSchema, t.Unknown()]),
    ),
    inferredWorkloadTypes: t.Optional(
      t.Intersect([InferredWorkloadTypesPreferenceSchema, t.Unknown()]),
    ),
    externalMetricsPreference: t.Optional(
      t.Intersect([ExternalMetricsPreferenceSchema, t.Unknown()]),
    ),
  },
  { description: 'Describes the effective recommendation preferences for a resource.' },
)

export const InferredWorkloadTypeSchema = t.UnionEnum(
  [
    'AmazonEmr',
    'ApacheCassandra',
    'ApacheHadoop',
    'Memcached',
    'Nginx',
    'PostgreSql',
    'Redis',
    'Kafka',
  ],
  { default: undefined },
)

export const InferredWorkloadTypesSchema = t.Array(InferredWorkloadTypeSchema)

export const AutoScalingGroupRecommendationSchema = t.Object(
  {
    accountId: t.Optional(t.Intersect([AccountIdSchema, t.Unknown()])),
    autoScalingGroupArn: t.Optional(t.Intersect([AutoScalingGroupArnSchema, t.Unknown()])),
    autoScalingGroupName: t.Optional(t.Intersect([AutoScalingGroupNameSchema, t.Unknown()])),
    finding: t.Optional(t.Intersect([FindingSchema, t.Unknown()])),
    utilizationMetrics: t.Optional(t.Intersect([UtilizationMetricsSchema, t.Unknown()])),
    lookBackPeriodInDays: t.Optional(t.Intersect([LookBackPeriodInDaysSchema, t.Unknown()])),
    currentConfiguration: t.Optional(
      t.Intersect([AutoScalingGroupConfigurationSchema, t.Unknown()]),
    ),
    recommendationOptions: t.Optional(
      t.Intersect([AutoScalingGroupRecommendationOptionsSchema, t.Unknown()]),
    ),
    lastRefreshTimestamp: t.Optional(t.Intersect([LastRefreshTimestampSchema, t.Unknown()])),
    currentPerformanceRisk: t.Optional(t.Intersect([CurrentPerformanceRiskSchema, t.Unknown()])),
    effectiveRecommendationPreferences: t.Optional(
      t.Intersect([EffectiveRecommendationPreferencesSchema, t.Unknown()]),
    ),
    inferredWorkloadTypes: t.Optional(t.Intersect([InferredWorkloadTypesSchema, t.Unknown()])),
  },
  { description: 'Describes an Auto Scaling group recommendation.' },
)

export const AutoScalingGroupRecommendationsSchema = t.Array(AutoScalingGroupRecommendationSchema)

export const IdentifierSchema = t.String()

export const CodeSchema = t.String()

export const MessageSchema = t.String()

export const GetRecommendationErrorSchema = t.Object(
  {
    identifier: t.Optional(t.Intersect([IdentifierSchema, t.Unknown()])),
    code: t.Optional(t.Intersect([CodeSchema, t.Unknown()])),
    message: t.Optional(t.Intersect([MessageSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Describes an error experienced when getting recommendations.</p> <p>For example, an error is returned if you request recommendations for an unsupported Auto Scaling group, or if you request recommendations for an instance of an unsupported instance family.</p>',
  },
)

export const GetRecommendationErrorsSchema = t.Array(GetRecommendationErrorSchema)

export const GetAutoScalingGroupRecommendationsResponseSchema = t.Object({
  nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  autoScalingGroupRecommendations: t.Optional(
    t.Intersect([AutoScalingGroupRecommendationsSchema, t.Unknown()]),
  ),
  errors: t.Optional(t.Intersect([GetRecommendationErrorsSchema, t.Unknown()])),
})

export const AutoScalingGroupArnsSchema = t.Array(AutoScalingGroupArnSchema)

export const GetAutoScalingGroupRecommendationsRequestSchema = t.Object(
  {
    accountIds: t.Optional(t.Intersect([AccountIdsSchema, t.Unknown()])),
    autoScalingGroupArns: t.Optional(t.Intersect([AutoScalingGroupArnsSchema, t.Unknown()])),
    nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    maxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
    filters: t.Optional(t.Intersect([FiltersSchema, t.Unknown()])),
    recommendationPreferences: t.Optional(
      t.Intersect([RecommendationPreferencesSchema, t.Unknown()]),
    ),
  },
  { title: 'GetAutoScalingGroupRecommendationsRequest' },
)

export const VolumeArnSchema = t.String()

export const VolumeTypeSchema = t.String()

export const VolumeSizeSchema = t.Integer({ maximum: 9007199254740991 })

export const VolumeBaselineIOPSSchema = t.Integer({ maximum: 9007199254740991 })

export const VolumeBurstIOPSSchema = t.Integer({ maximum: 9007199254740991 })

export const VolumeBaselineThroughputSchema = t.Integer({ maximum: 9007199254740991 })

export const VolumeBurstThroughputSchema = t.Integer({ maximum: 9007199254740991 })

export const RootVolumeSchema = t.Boolean()

export const VolumeConfigurationSchema = t.Object(
  {
    volumeType: t.Optional(t.Intersect([VolumeTypeSchema, t.Unknown()])),
    volumeSize: t.Optional(t.Intersect([VolumeSizeSchema, t.Unknown()])),
    volumeBaselineIOPS: t.Optional(t.Intersect([VolumeBaselineIOPSSchema, t.Unknown()])),
    volumeBurstIOPS: t.Optional(t.Intersect([VolumeBurstIOPSSchema, t.Unknown()])),
    volumeBaselineThroughput: t.Optional(
      t.Intersect([VolumeBaselineThroughputSchema, t.Unknown()]),
    ),
    volumeBurstThroughput: t.Optional(t.Intersect([VolumeBurstThroughputSchema, t.Unknown()])),
    rootVolume: t.Optional(t.Intersect([RootVolumeSchema, t.Unknown()])),
  },
  {
    description:
      'Describes the configuration of an Amazon Elastic Block Store (Amazon EBS) volume.',
  },
)

export const EBSFindingSchema = t.UnionEnum(['Optimized', 'NotOptimized'], { default: undefined })

export const EBSMetricNameSchema = t.UnionEnum(
  [
    'VolumeReadOpsPerSecond',
    'VolumeWriteOpsPerSecond',
    'VolumeReadBytesPerSecond',
    'VolumeWriteBytesPerSecond',
  ],
  { default: undefined },
)

export const EBSUtilizationMetricSchema = t.Object(
  {
    name: t.Optional(t.Intersect([EBSMetricNameSchema, t.Unknown()])),
    statistic: t.Optional(t.Intersect([MetricStatisticSchema, t.Unknown()])),
    value: t.Optional(t.Intersect([MetricValueSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Describes a utilization metric of an Amazon Elastic Block Store (Amazon EBS) volume.</p> <p>Compare the utilization metric data of your resource against its projected utilization metric data to determine the performance difference between your current resource and the recommended option.</p>',
  },
)

export const EBSUtilizationMetricsSchema = t.Array(EBSUtilizationMetricSchema)

export const VolumeRecommendationOptionSchema = t.Object(
  {
    configuration: t.Optional(t.Intersect([VolumeConfigurationSchema, t.Unknown()])),
    performanceRisk: t.Optional(t.Intersect([PerformanceRiskSchema, t.Unknown()])),
    rank: t.Optional(t.Intersect([RankSchema, t.Unknown()])),
    savingsOpportunity: t.Optional(t.Intersect([SavingsOpportunitySchema, t.Unknown()])),
  },
  {
    description:
      'Describes a recommendation option for an Amazon Elastic Block Store (Amazon EBS) instance.',
  },
)

export const VolumeRecommendationOptionsSchema = t.Array(VolumeRecommendationOptionSchema)

export const VolumeRecommendationSchema = t.Object(
  {
    volumeArn: t.Optional(t.Intersect([VolumeArnSchema, t.Unknown()])),
    accountId: t.Optional(t.Intersect([AccountIdSchema, t.Unknown()])),
    currentConfiguration: t.Optional(t.Intersect([VolumeConfigurationSchema, t.Unknown()])),
    finding: t.Optional(t.Intersect([EBSFindingSchema, t.Unknown()])),
    utilizationMetrics: t.Optional(t.Intersect([EBSUtilizationMetricsSchema, t.Unknown()])),
    lookBackPeriodInDays: t.Optional(t.Intersect([LookBackPeriodInDaysSchema, t.Unknown()])),
    volumeRecommendationOptions: t.Optional(
      t.Intersect([VolumeRecommendationOptionsSchema, t.Unknown()]),
    ),
    lastRefreshTimestamp: t.Optional(t.Intersect([LastRefreshTimestampSchema, t.Unknown()])),
    currentPerformanceRisk: t.Optional(t.Intersect([CurrentPerformanceRiskSchema, t.Unknown()])),
  },
  { description: 'Describes an Amazon Elastic Block Store (Amazon EBS) volume recommendation.' },
)

export const VolumeRecommendationsSchema = t.Array(VolumeRecommendationSchema)

export const GetEBSVolumeRecommendationsResponseSchema = t.Object({
  nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  volumeRecommendations: t.Optional(t.Intersect([VolumeRecommendationsSchema, t.Unknown()])),
  errors: t.Optional(t.Intersect([GetRecommendationErrorsSchema, t.Unknown()])),
})

export const VolumeArnsSchema = t.Array(VolumeArnSchema)

export const GetEBSVolumeRecommendationsRequestSchema = t.Object(
  {
    volumeArns: t.Optional(t.Intersect([VolumeArnsSchema, t.Unknown()])),
    nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    maxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
    filters: t.Optional(t.Intersect([EBSFiltersSchema, t.Unknown()])),
    accountIds: t.Optional(t.Intersect([AccountIdsSchema, t.Unknown()])),
  },
  { title: 'GetEBSVolumeRecommendationsRequest' },
)

export const InstanceArnSchema = t.String()

export const InstanceNameSchema = t.String()

export const CurrentInstanceTypeSchema = t.String()

export const InstanceRecommendationFindingReasonCodeSchema = t.UnionEnum(
  [
    'CPUOverprovisioned',
    'CPUUnderprovisioned',
    'MemoryOverprovisioned',
    'MemoryUnderprovisioned',
    'EBSThroughputOverprovisioned',
    'EBSThroughputUnderprovisioned',
    'EBSIOPSOverprovisioned',
    'EBSIOPSUnderprovisioned',
    'NetworkBandwidthOverprovisioned',
    'NetworkBandwidthUnderprovisioned',
    'NetworkPPSOverprovisioned',
    'NetworkPPSUnderprovisioned',
    'DiskIOPSOverprovisioned',
    'DiskIOPSUnderprovisioned',
    'DiskThroughputOverprovisioned',
    'DiskThroughputUnderprovisioned',
  ],
  { default: undefined },
)

export const InstanceRecommendationFindingReasonCodesSchema = t.Array(
  InstanceRecommendationFindingReasonCodeSchema,
)

export const PlatformDifferenceSchema = t.UnionEnum(
  [
    'Hypervisor',
    'NetworkInterface',
    'StorageInterface',
    'InstanceStoreAvailability',
    'VirtualizationType',
    'Architecture',
  ],
  { default: undefined },
)

export const PlatformDifferencesSchema = t.Array(PlatformDifferenceSchema)

export const InstanceRecommendationOptionSchema = t.Object(
  {
    instanceType: t.Optional(t.Intersect([InstanceTypeSchema, t.Unknown()])),
    projectedUtilizationMetrics: t.Optional(
      t.Intersect([ProjectedUtilizationMetricsSchema, t.Unknown()]),
    ),
    platformDifferences: t.Optional(t.Intersect([PlatformDifferencesSchema, t.Unknown()])),
    performanceRisk: t.Optional(t.Intersect([PerformanceRiskSchema, t.Unknown()])),
    rank: t.Optional(t.Intersect([RankSchema, t.Unknown()])),
    savingsOpportunity: t.Optional(t.Intersect([SavingsOpportunitySchema, t.Unknown()])),
    migrationEffort: t.Optional(t.Intersect([MigrationEffortSchema, t.Unknown()])),
  },
  { description: 'Describes a recommendation option for an Amazon EC2 instance.' },
)

export const RecommendationOptionsSchema = t.Array(InstanceRecommendationOptionSchema)

export const RecommendationSourceArnSchema = t.String()

export const RecommendationSourceTypeSchema = t.UnionEnum(
  ['Ec2Instance', 'AutoScalingGroup', 'EbsVolume', 'LambdaFunction', 'EcsService'],
  { default: undefined },
)

export const RecommendationSourceSchema = t.Object(
  {
    recommendationSourceArn: t.Optional(t.Intersect([RecommendationSourceArnSchema, t.Unknown()])),
    recommendationSourceType: t.Optional(
      t.Intersect([RecommendationSourceTypeSchema, t.Unknown()]),
    ),
  },
  {
    description:
      'Describes the source of a recommendation, such as an Amazon EC2 instance or Auto Scaling group.',
  },
)

export const RecommendationSourcesSchema = t.Array(RecommendationSourceSchema)

export const InstanceStateSchema = t.UnionEnum(
  ['pending', 'running', 'shutting-down', 'terminated', 'stopping', 'stopped'],
  { default: undefined },
)

export const InstanceRecommendationSchema = t.Object(
  {
    instanceArn: t.Optional(t.Intersect([InstanceArnSchema, t.Unknown()])),
    accountId: t.Optional(t.Intersect([AccountIdSchema, t.Unknown()])),
    instanceName: t.Optional(t.Intersect([InstanceNameSchema, t.Unknown()])),
    currentInstanceType: t.Optional(t.Intersect([CurrentInstanceTypeSchema, t.Unknown()])),
    finding: t.Optional(t.Intersect([FindingSchema, t.Unknown()])),
    findingReasonCodes: t.Optional(
      t.Intersect([InstanceRecommendationFindingReasonCodesSchema, t.Unknown()]),
    ),
    utilizationMetrics: t.Optional(t.Intersect([UtilizationMetricsSchema, t.Unknown()])),
    lookBackPeriodInDays: t.Optional(t.Intersect([LookBackPeriodInDaysSchema, t.Unknown()])),
    recommendationOptions: t.Optional(t.Intersect([RecommendationOptionsSchema, t.Unknown()])),
    recommendationSources: t.Optional(t.Intersect([RecommendationSourcesSchema, t.Unknown()])),
    lastRefreshTimestamp: t.Optional(t.Intersect([LastRefreshTimestampSchema, t.Unknown()])),
    currentPerformanceRisk: t.Optional(t.Intersect([CurrentPerformanceRiskSchema, t.Unknown()])),
    effectiveRecommendationPreferences: t.Optional(
      t.Intersect([EffectiveRecommendationPreferencesSchema, t.Unknown()]),
    ),
    inferredWorkloadTypes: t.Optional(t.Intersect([InferredWorkloadTypesSchema, t.Unknown()])),
    instanceState: t.Optional(t.Intersect([InstanceStateSchema, t.Unknown()])),
  },
  { description: 'Describes an Amazon EC2 instance recommendation.' },
)

export const InstanceRecommendationsSchema = t.Array(InstanceRecommendationSchema)

export const GetEC2InstanceRecommendationsResponseSchema = t.Object({
  nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  instanceRecommendations: t.Optional(t.Intersect([InstanceRecommendationsSchema, t.Unknown()])),
  errors: t.Optional(t.Intersect([GetRecommendationErrorsSchema, t.Unknown()])),
})

export const InstanceArnsSchema = t.Array(InstanceArnSchema)

export const GetEC2InstanceRecommendationsRequestSchema = t.Object(
  {
    instanceArns: t.Optional(t.Intersect([InstanceArnsSchema, t.Unknown()])),
    nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    maxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
    filters: t.Optional(t.Intersect([FiltersSchema, t.Unknown()])),
    accountIds: t.Optional(t.Intersect([AccountIdsSchema, t.Unknown()])),
    recommendationPreferences: t.Optional(
      t.Intersect([RecommendationPreferencesSchema, t.Unknown()]),
    ),
  },
  { title: 'GetEC2InstanceRecommendationsRequest' },
)

export const RecommendedInstanceTypeSchema = t.String()

export const TimestampSchema = t.Date()

export const TimestampsSchema = t.Array(TimestampSchema)

export const MetricValuesSchema = t.Array(MetricValueSchema)

export const ProjectedMetricSchema = t.Object(
  {
    name: t.Optional(t.Intersect([MetricNameSchema, t.Unknown()])),
    timestamps: t.Optional(t.Intersect([TimestampsSchema, t.Unknown()])),
    values: t.Optional(t.Intersect([MetricValuesSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Describes a projected utilization metric of a recommendation option, such as an Amazon EC2 instance. This represents the projected utilization of a recommendation option had you used that resource during the analyzed period.</p> <p>Compare the utilization metric data of your resource against its projected utilization metric data to determine the performance difference between your current resource and the recommended option.</p> <note> <p>The <code>Cpu</code> and <code>Memory</code> metrics are the only projected utilization metrics returned when you run the <a>GetEC2RecommendationProjectedMetrics</a> action. Additionally, the <code>Memory</code> metric is returned only for resources that have the unified CloudWatch agent installed on them. For more information, see <a href="https://docs.aws.amazon.com/compute-optimizer/latest/ug/metrics.html#cw-agent">Enabling Memory Utilization with the CloudWatch Agent</a>.</p> </note>',
  },
)

export const ProjectedMetricsSchema = t.Array(ProjectedMetricSchema)

export const RecommendedOptionProjectedMetricSchema = t.Object(
  {
    recommendedInstanceType: t.Optional(t.Intersect([RecommendedInstanceTypeSchema, t.Unknown()])),
    rank: t.Optional(t.Intersect([RankSchema, t.Unknown()])),
    projectedMetrics: t.Optional(t.Intersect([ProjectedMetricsSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Describes a projected utilization metric of a recommendation option.</p> <note> <p>The <code>Cpu</code> and <code>Memory</code> metrics are the only projected utilization metrics returned when you run the <a>GetEC2RecommendationProjectedMetrics</a> action. Additionally, the <code>Memory</code> metric is returned only for resources that have the unified CloudWatch agent installed on them. For more information, see <a href="https://docs.aws.amazon.com/compute-optimizer/latest/ug/metrics.html#cw-agent">Enabling Memory Utilization with the CloudWatch Agent</a>.</p> </note>',
  },
)

export const RecommendedOptionProjectedMetricsSchema = t.Array(
  RecommendedOptionProjectedMetricSchema,
)

export const GetEC2RecommendationProjectedMetricsResponseSchema = t.Object({
  recommendedOptionProjectedMetrics: t.Optional(
    t.Intersect([RecommendedOptionProjectedMetricsSchema, t.Unknown()]),
  ),
})

export const PeriodSchema = t.Integer({ maximum: 9007199254740991 })

export const GetEC2RecommendationProjectedMetricsRequestSchema = t.Object(
  {
    instanceArn: t.Intersect([InstanceArnSchema, t.Unknown()]),
    stat: t.Intersect([MetricStatisticSchema, t.Unknown()]),
    period: t.Intersect([PeriodSchema, t.Unknown()]),
    startTime: t.Intersect([TimestampSchema, t.Unknown()]),
    endTime: t.Intersect([TimestampSchema, t.Unknown()]),
    recommendationPreferences: t.Optional(
      t.Intersect([RecommendationPreferencesSchema, t.Unknown()]),
    ),
  },
  { title: 'GetEC2RecommendationProjectedMetricsRequest' },
)

export const CpuSizeSchema = t.Integer({ maximum: 9007199254740991 })

export const MemorySizeSchema = t.Integer({ maximum: 9007199254740991 })

export const ECSServiceMetricNameSchema = t.UnionEnum(['Cpu', 'Memory'], { default: undefined })

export const ECSServiceProjectedMetricSchema = t.Object(
  {
    name: t.Optional(t.Intersect([ECSServiceMetricNameSchema, t.Unknown()])),
    timestamps: t.Optional(t.Intersect([TimestampsSchema, t.Unknown()])),
    upperBoundValues: t.Optional(t.Intersect([MetricValuesSchema, t.Unknown()])),
    lowerBoundValues: t.Optional(t.Intersect([MetricValuesSchema, t.Unknown()])),
  },
  {
    description:
      '<p> Describes the projected metrics of an Amazon ECS service recommendation option. </p> <p>To determine the performance difference between your current Amazon ECS service and the recommended option, compare the metric data of your service against its projected metric data.</p>',
  },
)

export const ECSServiceProjectedMetricsSchema = t.Array(ECSServiceProjectedMetricSchema)

export const ECSServiceRecommendedOptionProjectedMetricSchema = t.Object(
  {
    recommendedCpuUnits: t.Optional(t.Intersect([CpuSizeSchema, t.Unknown()])),
    recommendedMemorySize: t.Optional(t.Intersect([MemorySizeSchema, t.Unknown()])),
    projectedMetrics: t.Optional(t.Intersect([ECSServiceProjectedMetricsSchema, t.Unknown()])),
  },
  {
    description:
      '<p> Describes the projected metrics of an Amazon ECS service recommendation option. </p> <p>To determine the performance difference between your current Amazon ECS service and the recommended option, compare the metric data of your service against its projected metric data.</p>',
  },
)

export const ECSServiceRecommendedOptionProjectedMetricsSchema = t.Array(
  ECSServiceRecommendedOptionProjectedMetricSchema,
)

export const GetECSServiceRecommendationProjectedMetricsResponseSchema = t.Object({
  recommendedOptionProjectedMetrics: t.Optional(
    t.Intersect([ECSServiceRecommendedOptionProjectedMetricsSchema, t.Unknown()]),
  ),
})

export const ServiceArnSchema = t.String()

export const GetECSServiceRecommendationProjectedMetricsRequestSchema = t.Object(
  {
    serviceArn: t.Intersect([ServiceArnSchema, t.Unknown()]),
    stat: t.Intersect([MetricStatisticSchema, t.Unknown()]),
    period: t.Intersect([PeriodSchema, t.Unknown()]),
    startTime: t.Intersect([TimestampSchema, t.Unknown()]),
    endTime: t.Intersect([TimestampSchema, t.Unknown()]),
  },
  { title: 'GetECSServiceRecommendationProjectedMetricsRequest' },
)

export const NullableMemorySchema = t.Integer({ maximum: 9007199254740991 })

export const NullableCpuSchema = t.Integer({ maximum: 9007199254740991 })

export const ContainerNameSchema = t.String()

export const NullableMemoryReservationSchema = t.Integer({ maximum: 9007199254740991 })

export const MemorySizeConfigurationSchema = t.Object(
  {
    memory: t.Optional(t.Intersect([NullableMemorySchema, t.Unknown()])),
    memoryReservation: t.Optional(t.Intersect([NullableMemoryReservationSchema, t.Unknown()])),
  },
  { description: ' The memory size configurations of a container. ' },
)

export const ContainerConfigurationSchema = t.Object(
  {
    containerName: t.Optional(t.Intersect([ContainerNameSchema, t.Unknown()])),
    memorySizeConfiguration: t.Optional(t.Intersect([MemorySizeConfigurationSchema, t.Unknown()])),
    cpu: t.Optional(t.Intersect([NullableCpuSchema, t.Unknown()])),
  },
  {
    description:
      ' Describes the container configurations within the tasks of your Amazon ECS service. ',
  },
)

export const ContainerConfigurationsSchema = t.Array(ContainerConfigurationSchema)

export const AutoScalingConfigurationSchema = t.UnionEnum(
  ['TargetTrackingScalingCpu', 'TargetTrackingScalingMemory'],
  { default: undefined },
)

export const TaskDefinitionArnSchema = t.String()

export const ServiceConfigurationSchema = t.Object(
  {
    memory: t.Optional(t.Intersect([NullableMemorySchema, t.Unknown()])),
    cpu: t.Optional(t.Intersect([NullableCpuSchema, t.Unknown()])),
    containerConfigurations: t.Optional(t.Intersect([ContainerConfigurationsSchema, t.Unknown()])),
    autoScalingConfiguration: t.Optional(
      t.Intersect([AutoScalingConfigurationSchema, t.Unknown()]),
    ),
    taskDefinitionArn: t.Optional(t.Intersect([TaskDefinitionArnSchema, t.Unknown()])),
  },
  { description: ' The Amazon ECS service configurations used for recommendations. ' },
)

export const ECSServiceMetricStatisticSchema = t.UnionEnum(['Maximum', 'Average'], {
  default: undefined,
})

export const ECSServiceUtilizationMetricSchema = t.Object(
  {
    name: t.Optional(t.Intersect([ECSServiceMetricNameSchema, t.Unknown()])),
    statistic: t.Optional(t.Intersect([ECSServiceMetricStatisticSchema, t.Unknown()])),
    value: t.Optional(t.Intersect([MetricValueSchema, t.Unknown()])),
  },
  {
    description:
      '<p> Describes the utilization metric of an Amazon ECS service. </p> <p>To determine the performance difference between your current Amazon ECS service and the recommended option, compare the utilization metric data of your service against its projected utilization metric data.</p>',
  },
)

export const ECSServiceUtilizationMetricsSchema = t.Array(ECSServiceUtilizationMetricSchema)

export const ECSServiceLaunchTypeSchema = t.UnionEnum(['EC2', 'Fargate'], { default: undefined })

export const ECSServiceRecommendationFindingSchema = t.UnionEnum(
  ['Optimized', 'Underprovisioned', 'Overprovisioned'],
  { default: undefined },
)

export const ECSServiceRecommendationFindingReasonCodeSchema = t.UnionEnum(
  ['MemoryOverprovisioned', 'MemoryUnderprovisioned', 'CPUOverprovisioned', 'CPUUnderprovisioned'],
  { default: undefined },
)

export const ECSServiceRecommendationFindingReasonCodesSchema = t.Array(
  ECSServiceRecommendationFindingReasonCodeSchema,
)

export const LowerBoundValueSchema = t.Number({ format: 'double' })

export const UpperBoundValueSchema = t.Number({ format: 'double' })

export const ECSServiceProjectedUtilizationMetricSchema = t.Object(
  {
    name: t.Optional(t.Intersect([ECSServiceMetricNameSchema, t.Unknown()])),
    statistic: t.Optional(t.Intersect([ECSServiceMetricStatisticSchema, t.Unknown()])),
    lowerBoundValue: t.Optional(t.Intersect([LowerBoundValueSchema, t.Unknown()])),
    upperBoundValue: t.Optional(t.Intersect([UpperBoundValueSchema, t.Unknown()])),
  },
  {
    description:
      '<p> Describes the projected utilization metrics of an Amazon ECS service recommendation option. </p> <p>To determine the performance difference between your current Amazon ECS service and the recommended option, compare the utilization metric data of your service against its projected utilization metric data.</p>',
  },
)

export const ECSServiceProjectedUtilizationMetricsSchema = t.Array(
  ECSServiceProjectedUtilizationMetricSchema,
)

export const ContainerRecommendationSchema = t.Object(
  {
    containerName: t.Optional(t.Intersect([ContainerNameSchema, t.Unknown()])),
    memorySizeConfiguration: t.Optional(t.Intersect([MemorySizeConfigurationSchema, t.Unknown()])),
    cpu: t.Optional(t.Intersect([NullableCpuSchema, t.Unknown()])),
  },
  {
    description:
      ' The CPU and memory recommendations for a container within the tasks of your Amazon ECS service. ',
  },
)

export const ContainerRecommendationsSchema = t.Array(ContainerRecommendationSchema)

export const ECSServiceRecommendationOptionSchema = t.Object(
  {
    memory: t.Optional(t.Intersect([NullableMemorySchema, t.Unknown()])),
    cpu: t.Optional(t.Intersect([NullableCpuSchema, t.Unknown()])),
    savingsOpportunity: t.Optional(SavingsOpportunitySchema),
    projectedUtilizationMetrics: t.Optional(
      t.Intersect([ECSServiceProjectedUtilizationMetricsSchema, t.Unknown()]),
    ),
    containerRecommendations: t.Optional(
      t.Intersect([ContainerRecommendationsSchema, t.Unknown()]),
    ),
  },
  { description: ' Describes the recommendation options for an Amazon ECS service. ' },
)

export const ECSServiceRecommendationOptionsSchema = t.Array(ECSServiceRecommendationOptionSchema)

export const ECSServiceRecommendationSchema = t.Object(
  {
    serviceArn: t.Optional(t.Intersect([ServiceArnSchema, t.Unknown()])),
    accountId: t.Optional(t.Intersect([AccountIdSchema, t.Unknown()])),
    currentServiceConfiguration: t.Optional(t.Intersect([ServiceConfigurationSchema, t.Unknown()])),
    utilizationMetrics: t.Optional(t.Intersect([ECSServiceUtilizationMetricsSchema, t.Unknown()])),
    lookbackPeriodInDays: t.Optional(t.Intersect([LookBackPeriodInDaysSchema, t.Unknown()])),
    launchType: t.Optional(t.Intersect([ECSServiceLaunchTypeSchema, t.Unknown()])),
    lastRefreshTimestamp: t.Optional(t.Intersect([LastRefreshTimestampSchema, t.Unknown()])),
    finding: t.Optional(t.Intersect([ECSServiceRecommendationFindingSchema, t.Unknown()])),
    findingReasonCodes: t.Optional(
      t.Intersect([ECSServiceRecommendationFindingReasonCodesSchema, t.Unknown()]),
    ),
    serviceRecommendationOptions: t.Optional(
      t.Intersect([ECSServiceRecommendationOptionsSchema, t.Unknown()]),
    ),
    currentPerformanceRisk: t.Optional(t.Intersect([CurrentPerformanceRiskSchema, t.Unknown()])),
  },
  { description: ' Describes an Amazon ECS service recommendation. ' },
)

export const ECSServiceRecommendationsSchema = t.Array(ECSServiceRecommendationSchema)

export const GetECSServiceRecommendationsResponseSchema = t.Object({
  nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  ecsServiceRecommendations: t.Optional(
    t.Intersect([ECSServiceRecommendationsSchema, t.Unknown()]),
  ),
  errors: t.Optional(t.Intersect([GetRecommendationErrorsSchema, t.Unknown()])),
})

export const ServiceArnsSchema = t.Array(ServiceArnSchema)

export const GetECSServiceRecommendationsRequestSchema = t.Object(
  {
    serviceArns: t.Optional(t.Intersect([ServiceArnsSchema, t.Unknown()])),
    nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    maxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
    filters: t.Optional(t.Intersect([ECSServiceRecommendationFiltersSchema, t.Unknown()])),
    accountIds: t.Optional(t.Intersect([AccountIdsSchema, t.Unknown()])),
  },
  { title: 'GetECSServiceRecommendationsRequest' },
)

export const GetEffectiveRecommendationPreferencesResponseSchema = t.Object({
  enhancedInfrastructureMetrics: t.Optional(
    t.Intersect([EnhancedInfrastructureMetricsSchema, t.Unknown()]),
  ),
  externalMetricsPreference: t.Optional(
    t.Intersect([ExternalMetricsPreferenceSchema, t.Unknown()]),
  ),
})

export const ResourceArnSchema = t.String()

export const GetEffectiveRecommendationPreferencesRequestSchema = t.Object(
  { resourceArn: t.Intersect([ResourceArnSchema, t.Unknown()]) },
  { title: 'GetEffectiveRecommendationPreferencesRequest' },
)

export const StatusSchema = t.UnionEnum(['Active', 'Inactive', 'Pending', 'Failed'], {
  default: undefined,
})

export const StatusReasonSchema = t.String()

export const MemberAccountsEnrolledSchema = t.Boolean()

export const NumberOfMemberAccountsOptedInSchema = t.Integer({ maximum: 9007199254740991 })

export const GetEnrollmentStatusResponseSchema = t.Object({
  status: t.Optional(t.Intersect([StatusSchema, t.Unknown()])),
  statusReason: t.Optional(t.Intersect([StatusReasonSchema, t.Unknown()])),
  memberAccountsEnrolled: t.Optional(t.Intersect([MemberAccountsEnrolledSchema, t.Unknown()])),
  lastUpdatedTimestamp: t.Optional(t.Intersect([LastUpdatedTimestampSchema, t.Unknown()])),
  numberOfMemberAccountsOptedIn: t.Optional(
    t.Intersect([NumberOfMemberAccountsOptedInSchema, t.Unknown()]),
  ),
})

export const GetEnrollmentStatusRequestSchema = t.Object(
  {},
  { title: 'GetEnrollmentStatusRequest' },
)

export const AccountEnrollmentStatusSchema = t.Object(
  {
    accountId: t.Optional(t.Intersect([AccountIdSchema, t.Unknown()])),
    status: t.Optional(t.Intersect([StatusSchema, t.Unknown()])),
    statusReason: t.Optional(t.Intersect([StatusReasonSchema, t.Unknown()])),
    lastUpdatedTimestamp: t.Optional(t.Intersect([LastUpdatedTimestampSchema, t.Unknown()])),
  },
  {
    description:
      "Describes the enrollment status of an organization's member accounts in Compute Optimizer.",
  },
)

export const AccountEnrollmentStatusesSchema = t.Array(AccountEnrollmentStatusSchema)

export const GetEnrollmentStatusesForOrganizationResponseSchema = t.Object({
  accountEnrollmentStatuses: t.Optional(
    t.Intersect([AccountEnrollmentStatusesSchema, t.Unknown()]),
  ),
  nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const EnrollmentFilterNameSchema = t.Literal('Status')

export const EnrollmentFilterSchema = t.Object(
  {
    name: t.Optional(t.Intersect([EnrollmentFilterNameSchema, t.Unknown()])),
    values: t.Optional(t.Intersect([FilterValuesSchema, t.Unknown()])),
  },
  {
    description:
      'Describes a filter that returns a more specific list of account enrollment statuses. Use this filter with the <a>GetEnrollmentStatusesForOrganization</a> action.',
  },
)

export const EnrollmentFiltersSchema = t.Array(EnrollmentFilterSchema)

export const GetEnrollmentStatusesForOrganizationRequestSchema = t.Object(
  {
    filters: t.Optional(t.Intersect([EnrollmentFiltersSchema, t.Unknown()])),
    nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    maxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
  },
  { title: 'GetEnrollmentStatusesForOrganizationRequest' },
)

export const FunctionArnSchema = t.String()

export const FunctionVersionSchema = t.String()

export const NumberOfInvocationsSchema = t.Integer({ maximum: 9007199254740991 })

export const LambdaFunctionMetricNameSchema = t.UnionEnum(['Duration', 'Memory'], {
  default: undefined,
})

export const LambdaFunctionMetricStatisticSchema = t.UnionEnum(['Maximum', 'Average'], {
  default: undefined,
})

export const LambdaFunctionUtilizationMetricSchema = t.Object(
  {
    name: t.Optional(t.Intersect([LambdaFunctionMetricNameSchema, t.Unknown()])),
    statistic: t.Optional(t.Intersect([LambdaFunctionMetricStatisticSchema, t.Unknown()])),
    value: t.Optional(t.Intersect([MetricValueSchema, t.Unknown()])),
  },
  { description: 'Describes a utilization metric of an Lambda function.' },
)

export const LambdaFunctionUtilizationMetricsSchema = t.Array(LambdaFunctionUtilizationMetricSchema)

export const LambdaFunctionRecommendationFindingSchema = t.UnionEnum(
  ['Optimized', 'NotOptimized', 'Unavailable'],
  { default: undefined },
)

export const LambdaFunctionRecommendationFindingReasonCodeSchema = t.UnionEnum(
  ['MemoryOverprovisioned', 'MemoryUnderprovisioned', 'InsufficientData', 'Inconclusive'],
  { default: undefined },
)

export const LambdaFunctionRecommendationFindingReasonCodesSchema = t.Array(
  LambdaFunctionRecommendationFindingReasonCodeSchema,
)

export const LambdaFunctionMemoryMetricNameSchema = t.Literal('Duration')

export const LambdaFunctionMemoryMetricStatisticSchema = t.UnionEnum(
  ['LowerBound', 'UpperBound', 'Expected'],
  { default: undefined },
)

export const LambdaFunctionMemoryProjectedMetricSchema = t.Object(
  {
    name: t.Optional(t.Intersect([LambdaFunctionMemoryMetricNameSchema, t.Unknown()])),
    statistic: t.Optional(t.Intersect([LambdaFunctionMemoryMetricStatisticSchema, t.Unknown()])),
    value: t.Optional(t.Intersect([MetricValueSchema, t.Unknown()])),
  },
  {
    description:
      'Describes a projected utilization metric of an Lambda function recommendation option.',
  },
)

export const LambdaFunctionMemoryProjectedMetricsSchema = t.Array(
  LambdaFunctionMemoryProjectedMetricSchema,
)

export const LambdaFunctionMemoryRecommendationOptionSchema = t.Object(
  {
    rank: t.Optional(t.Intersect([RankSchema, t.Unknown()])),
    memorySize: t.Optional(t.Intersect([MemorySizeSchema, t.Unknown()])),
    projectedUtilizationMetrics: t.Optional(
      t.Intersect([LambdaFunctionMemoryProjectedMetricsSchema, t.Unknown()]),
    ),
    savingsOpportunity: t.Optional(t.Intersect([SavingsOpportunitySchema, t.Unknown()])),
  },
  { description: 'Describes a recommendation option for an Lambda function.' },
)

export const LambdaFunctionMemoryRecommendationOptionsSchema = t.Array(
  LambdaFunctionMemoryRecommendationOptionSchema,
)

export const LambdaFunctionRecommendationSchema = t.Object(
  {
    functionArn: t.Optional(t.Intersect([FunctionArnSchema, t.Unknown()])),
    functionVersion: t.Optional(t.Intersect([FunctionVersionSchema, t.Unknown()])),
    accountId: t.Optional(t.Intersect([AccountIdSchema, t.Unknown()])),
    currentMemorySize: t.Optional(t.Intersect([MemorySizeSchema, t.Unknown()])),
    numberOfInvocations: t.Optional(t.Intersect([NumberOfInvocationsSchema, t.Unknown()])),
    utilizationMetrics: t.Optional(
      t.Intersect([LambdaFunctionUtilizationMetricsSchema, t.Unknown()]),
    ),
    lookbackPeriodInDays: t.Optional(t.Intersect([LookBackPeriodInDaysSchema, t.Unknown()])),
    lastRefreshTimestamp: t.Optional(t.Intersect([LastRefreshTimestampSchema, t.Unknown()])),
    finding: t.Optional(t.Intersect([LambdaFunctionRecommendationFindingSchema, t.Unknown()])),
    findingReasonCodes: t.Optional(
      t.Intersect([LambdaFunctionRecommendationFindingReasonCodesSchema, t.Unknown()]),
    ),
    memorySizeRecommendationOptions: t.Optional(
      t.Intersect([LambdaFunctionMemoryRecommendationOptionsSchema, t.Unknown()]),
    ),
    currentPerformanceRisk: t.Optional(t.Intersect([CurrentPerformanceRiskSchema, t.Unknown()])),
  },
  { description: 'Describes an Lambda function recommendation.' },
)

export const LambdaFunctionRecommendationsSchema = t.Array(LambdaFunctionRecommendationSchema)

export const GetLambdaFunctionRecommendationsResponseSchema = t.Object({
  nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  lambdaFunctionRecommendations: t.Optional(
    t.Intersect([LambdaFunctionRecommendationsSchema, t.Unknown()]),
  ),
})

export const FunctionArnsSchema = t.Array(FunctionArnSchema)

export const GetLambdaFunctionRecommendationsRequestSchema = t.Object(
  {
    functionArns: t.Optional(t.Intersect([FunctionArnsSchema, t.Unknown()])),
    accountIds: t.Optional(t.Intersect([AccountIdsSchema, t.Unknown()])),
    filters: t.Optional(t.Intersect([LambdaFunctionRecommendationFiltersSchema, t.Unknown()])),
    nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    maxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
  },
  { title: 'GetLambdaFunctionRecommendationsRequest' },
)

export const RecommendationPreferencesDetailSchema = t.Object(
  {
    scope: t.Optional(t.Intersect([ScopeSchema, t.Unknown()])),
    resourceType: t.Optional(t.Intersect([ResourceTypeSchema, t.Unknown()])),
    enhancedInfrastructureMetrics: t.Optional(
      t.Intersect([EnhancedInfrastructureMetricsSchema, t.Unknown()]),
    ),
    inferredWorkloadTypes: t.Optional(
      t.Intersect([InferredWorkloadTypesPreferenceSchema, t.Unknown()]),
    ),
    externalMetricsPreference: t.Optional(
      t.Intersect([ExternalMetricsPreferenceSchema, t.Unknown()]),
    ),
  },
  { description: 'Describes a recommendation preference.' },
)

export const RecommendationPreferencesDetailsSchema = t.Array(RecommendationPreferencesDetailSchema)

export const GetRecommendationPreferencesResponseSchema = t.Object({
  nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  recommendationPreferencesDetails: t.Optional(
    t.Intersect([RecommendationPreferencesDetailsSchema, t.Unknown()]),
  ),
})

export const GetRecommendationPreferencesRequestSchema = t.Object(
  {
    resourceType: t.Intersect([ResourceTypeSchema, t.Unknown()]),
    scope: t.Optional(t.Intersect([ScopeSchema, t.Unknown()])),
    nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    maxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
  },
  { title: 'GetRecommendationPreferencesRequest' },
)

export const SummaryValueSchema = t.Number({ format: 'double' })

export const FindingReasonCodeSchema = t.UnionEnum(
  ['MemoryOverprovisioned', 'MemoryUnderprovisioned'],
  { default: undefined },
)

export const ReasonCodeSummarySchema = t.Object(
  {
    name: t.Optional(t.Intersect([FindingReasonCodeSchema, t.Unknown()])),
    value: t.Optional(t.Intersect([SummaryValueSchema, t.Unknown()])),
  },
  { description: 'A summary of a finding reason code.' },
)

export const ReasonCodeSummariesSchema = t.Array(ReasonCodeSummarySchema)

export const SummarySchema = t.Object(
  {
    name: t.Optional(t.Intersect([FindingSchema, t.Unknown()])),
    value: t.Optional(t.Intersect([SummaryValueSchema, t.Unknown()])),
    reasonCodeSummaries: t.Optional(t.Intersect([ReasonCodeSummariesSchema, t.Unknown()])),
  },
  { description: 'The summary of a recommendation.' },
)

export const SummariesSchema = t.Array(SummarySchema)

export const HighSchema = t.Integer({ maximum: 9007199254740991 })

export const MediumSchema = t.Integer({ maximum: 9007199254740991 })

export const LowSchema = t.Integer({ maximum: 9007199254740991 })

export const VeryLowSchema = t.Integer({ maximum: 9007199254740991 })

export const CurrentPerformanceRiskRatingsSchema = t.Object(
  {
    high: t.Optional(t.Intersect([HighSchema, t.Unknown()])),
    medium: t.Optional(t.Intersect([MediumSchema, t.Unknown()])),
    low: t.Optional(t.Intersect([LowSchema, t.Unknown()])),
    veryLow: t.Optional(t.Intersect([VeryLowSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Describes the performance risk ratings for a given resource type.</p> <p>Resources with a <code>high</code> or <code>medium</code> rating are at risk of not meeting the performance needs of their workloads, while resources with a <code>low</code> rating are performing well in their workloads.</p>',
  },
)

export const RecommendationSummarySchema = t.Object(
  {
    summaries: t.Optional(t.Intersect([SummariesSchema, t.Unknown()])),
    recommendationResourceType: t.Optional(
      t.Intersect([RecommendationSourceTypeSchema, t.Unknown()]),
    ),
    accountId: t.Optional(t.Intersect([AccountIdSchema, t.Unknown()])),
    savingsOpportunity: t.Optional(t.Intersect([SavingsOpportunitySchema, t.Unknown()])),
    currentPerformanceRiskRatings: t.Optional(
      t.Intersect([CurrentPerformanceRiskRatingsSchema, t.Unknown()]),
    ),
  },
  { description: 'A summary of a recommendation.' },
)

export const RecommendationSummariesSchema = t.Array(RecommendationSummarySchema)

export const GetRecommendationSummariesResponseSchema = t.Object({
  nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  recommendationSummaries: t.Optional(t.Intersect([RecommendationSummariesSchema, t.Unknown()])),
})

export const GetRecommendationSummariesRequestSchema = t.Object(
  {
    accountIds: t.Optional(t.Intersect([AccountIdsSchema, t.Unknown()])),
    nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    maxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
  },
  { title: 'GetRecommendationSummariesRequest' },
)

export const PutRecommendationPreferencesResponseSchema = t.Object({})

export const PutRecommendationPreferencesRequestSchema = t.Object(
  {
    resourceType: t.Intersect([ResourceTypeSchema, t.Unknown()]),
    scope: t.Optional(t.Intersect([ScopeSchema, t.Unknown()])),
    enhancedInfrastructureMetrics: t.Optional(
      t.Intersect([EnhancedInfrastructureMetricsSchema, t.Unknown()]),
    ),
    inferredWorkloadTypes: t.Optional(
      t.Intersect([InferredWorkloadTypesPreferenceSchema, t.Unknown()]),
    ),
    externalMetricsPreference: t.Optional(
      t.Intersect([ExternalMetricsPreferenceSchema, t.Unknown()]),
    ),
  },
  { title: 'PutRecommendationPreferencesRequest' },
)

export const UpdateEnrollmentStatusResponseSchema = t.Object({
  status: t.Optional(t.Intersect([StatusSchema, t.Unknown()])),
  statusReason: t.Optional(t.Intersect([StatusReasonSchema, t.Unknown()])),
})

export const UpdateEnrollmentStatusRequestSchema = t.Object(
  {
    status: t.Intersect([StatusSchema, t.Unknown()]),
    includeMemberAccounts: t.Optional(t.Intersect([IncludeMemberAccountsSchema, t.Unknown()])),
  },
  { title: 'UpdateEnrollmentStatusRequest' },
)
