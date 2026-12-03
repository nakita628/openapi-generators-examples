import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const DeleteRecommendationPreferencesResponseSchema = type({})

export type DeleteRecommendationPreferencesResponse =
  typeof DeleteRecommendationPreferencesResponseSchema.infer

export const ResourceTypeSchema = type(
  "'Ec2Instance' | 'AutoScalingGroup' | 'EbsVolume' | 'LambdaFunction' | 'NotApplicable' | 'EcsService'",
)

export type ResourceType = typeof ResourceTypeSchema.infer

export const ScopeNameSchema = type("'Organization' | 'AccountId' | 'ResourceArn'")

export type ScopeName = typeof ScopeNameSchema.infer

export const ScopeValueSchema = type('string')

export type ScopeValue = typeof ScopeValueSchema.infer

export const ScopeSchema = type({
  'name?': type(ScopeNameSchema).and(
    type('unknown').describe(
      '<p>The name of the scope.</p> <p>The following scopes are possible:</p> <ul> <li> <p> <code>Organization</code> - Specifies that the recommendation preference applies at the organization level, for all member accounts of an organization.</p> </li> <li> <p> <code>AccountId</code> - Specifies that the recommendation preference applies at the account level, for all resources of a given resource type in an account.</p> </li> <li> <p> <code>ResourceArn</code> - Specifies that the recommendation preference applies at the individual resource level.</p> </li> </ul>',
    ),
  ),
  'value?': type(ScopeValueSchema).and(
    type('unknown').describe(
      '<p>The value of the scope.</p> <p>If you specified the <code>name</code> of the scope as:</p> <ul> <li> <p> <code>Organization</code> - The <code>value</code> must be <code>ALL_ACCOUNTS</code>.</p> </li> <li> <p> <code>AccountId</code> - The <code>value</code> must be a 12-digit Amazon Web Services account ID.</p> </li> <li> <p> <code>ResourceArn</code> - The <code>value</code> must be the Amazon Resource Name (ARN) of an EC2 instance or an Auto Scaling group.</p> </li> </ul> <p>Only EC2 instance and Auto Scaling group ARNs are currently supported.</p>',
    ),
  ),
}).describe(
  '<p>Describes the scope of a recommendation preference.</p> <p>Recommendation preferences can be created at the organization level (for management accounts of an organization only), account level, and resource level. For more information, see <a href="https://docs.aws.amazon.com/compute-optimizer/latest/ug/enhanced-infrastructure-metrics.html">Activating enhanced infrastructure metrics</a> in the <i>Compute Optimizer User Guide</i>.</p> <note> <p>You cannot create recommendation preferences for Auto Scaling groups at the organization and account levels. You can create recommendation preferences for Auto Scaling groups only at the resource level by specifying a scope name of <code>ResourceArn</code> and a scope value of the Auto Scaling group Amazon Resource Name (ARN). This will configure the preference for all instances that are part of the specified Auto Scaling group. You also cannot create recommendation preferences at the resource level for instances that are part of an Auto Scaling group. You can create recommendation preferences at the resource level only for standalone instances.</p> </note>',
)

export type Scope = typeof ScopeSchema.infer

export const RecommendationPreferenceNameSchema = type(
  "'EnhancedInfrastructureMetrics' | 'InferredWorkloadTypes' | 'ExternalMetricsPreference'",
)

export type RecommendationPreferenceName = typeof RecommendationPreferenceNameSchema.infer

export const RecommendationPreferenceNamesSchema = type(RecommendationPreferenceNameSchema).array()

export type RecommendationPreferenceNames = typeof RecommendationPreferenceNamesSchema.infer

export const DeleteRecommendationPreferencesRequestSchema = type({
  resourceType: type(ResourceTypeSchema).and(
    type('unknown').describe(
      '<p>The target resource type of the recommendation preference to delete.</p> <p>The <code>Ec2Instance</code> option encompasses standalone instances and instances that are part of Auto Scaling groups. The <code>AutoScalingGroup</code> option encompasses only instances that are part of an Auto Scaling group.</p> <note> <p>The valid values for this parameter are <code>Ec2Instance</code> and <code>AutoScalingGroup</code>.</p> </note>',
    ),
  ),
  'scope?': type(ScopeSchema).and(
    type('unknown').describe(
      '<p>An object that describes the scope of the recommendation preference to delete.</p> <p>You can delete recommendation preferences that are created at the organization level (for management accounts of an organization only), account level, and resource level. For more information, see <a href="https://docs.aws.amazon.com/compute-optimizer/latest/ug/enhanced-infrastructure-metrics.html">Activating enhanced infrastructure metrics</a> in the <i>Compute Optimizer User Guide</i>.</p>',
    ),
  ),
  recommendationPreferenceNames: type(RecommendationPreferenceNamesSchema).and(
    type('unknown').describe('The name of the recommendation preference to delete.'),
  ),
})

export type DeleteRecommendationPreferencesRequest =
  typeof DeleteRecommendationPreferencesRequestSchema.infer

export const OptInRequiredExceptionSchema = type('unknown')

export type OptInRequiredException = typeof OptInRequiredExceptionSchema.infer

export const InternalServerExceptionSchema = type('unknown')

export type InternalServerException = typeof InternalServerExceptionSchema.infer

export const ServiceUnavailableExceptionSchema = type('unknown')

export type ServiceUnavailableException = typeof ServiceUnavailableExceptionSchema.infer

export const AccessDeniedExceptionSchema = type('unknown')

export type AccessDeniedException = typeof AccessDeniedExceptionSchema.infer

export const InvalidParameterValueExceptionSchema = type('unknown')

export type InvalidParameterValueException = typeof InvalidParameterValueExceptionSchema.infer

export const ResourceNotFoundExceptionSchema = type('unknown')

export type ResourceNotFoundException = typeof ResourceNotFoundExceptionSchema.infer

export const MissingAuthenticationTokenSchema = type('unknown')

export type MissingAuthenticationToken = typeof MissingAuthenticationTokenSchema.infer

export const ThrottlingExceptionSchema = type('unknown')

export type ThrottlingException = typeof ThrottlingExceptionSchema.infer

export const JobIdSchema = type('string')

export type JobId = typeof JobIdSchema.infer

export const DestinationBucketSchema = type('string')

export type DestinationBucket = typeof DestinationBucketSchema.infer

export const DestinationKeySchema = type('string')

export type DestinationKey = typeof DestinationKeySchema.infer

export const MetadataKeySchema = type('string')

export type MetadataKey = typeof MetadataKeySchema.infer

export const S3DestinationSchema = type({
  'bucket?': type(DestinationBucketSchema).and(
    type('unknown').describe(
      'The name of the Amazon S3 bucket used as the destination of an export file.',
    ),
  ),
  'key?': type(DestinationKeySchema).and(
    type('unknown').describe(
      '<p>The Amazon S3 bucket key of an export file.</p> <p>The key uniquely identifies the object, or export file, in the S3 bucket.</p>',
    ),
  ),
  'metadataKey?': type(MetadataKeySchema).and(
    type('unknown').describe(
      '<p>The Amazon S3 bucket key of a metadata file.</p> <p>The key uniquely identifies the object, or metadata file, in the S3 bucket.</p>',
    ),
  ),
}).describe(
  'Describes the destination Amazon Simple Storage Service (Amazon S3) bucket name and object keys of a recommendations export file, and its associated metadata file.',
)

export type S3Destination = typeof S3DestinationSchema.infer

export const ExportDestinationSchema = type({
  's3?': type(S3DestinationSchema).and(
    type('unknown').describe(
      'An object that describes the destination Amazon Simple Storage Service (Amazon S3) bucket name and object keys of a recommendations export file, and its associated metadata file.',
    ),
  ),
}).describe('Describes the destination of the recommendations export and metadata files.')

export type ExportDestination = typeof ExportDestinationSchema.infer

export const JobStatusSchema = type("'Queued' | 'InProgress' | 'Complete' | 'Failed'")

export type JobStatus = typeof JobStatusSchema.infer

export const CreationTimestampSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type CreationTimestamp = typeof CreationTimestampSchema.infer

export const LastUpdatedTimestampSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type LastUpdatedTimestamp = typeof LastUpdatedTimestampSchema.infer

export const FailureReasonSchema = type('string')

export type FailureReason = typeof FailureReasonSchema.infer

export const RecommendationExportJobSchema = type({
  'jobId?': type(JobIdSchema).and(
    type('unknown').describe('The identification number of the export job.'),
  ),
  'destination?': type(ExportDestinationSchema).and(
    type('unknown').describe('An object that describes the destination of the export file.'),
  ),
  'resourceType?': type(ResourceTypeSchema).and(
    type('unknown').describe('The resource type of the exported recommendations.'),
  ),
  'status?': type(JobStatusSchema).and(type('unknown').describe('The status of the export job.')),
  'creationTimestamp?': type(CreationTimestampSchema).and(
    type('unknown').describe('The timestamp of when the export job was created.'),
  ),
  'lastUpdatedTimestamp?': type(LastUpdatedTimestampSchema).and(
    type('unknown').describe('The timestamp of when the export job was last updated.'),
  ),
  'failureReason?': type(FailureReasonSchema).and(
    type('unknown').describe('The reason for an export job failure.'),
  ),
}).describe(
  '<p>Describes a recommendation export job.</p> <p>Use the <a>DescribeRecommendationExportJobs</a> action to view your recommendation export jobs.</p> <p>Use the <a>ExportAutoScalingGroupRecommendations</a> or <a>ExportEC2InstanceRecommendations</a> actions to request an export of your recommendations.</p>',
)

export type RecommendationExportJob = typeof RecommendationExportJobSchema.infer

export const RecommendationExportJobsSchema = type(RecommendationExportJobSchema).array()

export type RecommendationExportJobs = typeof RecommendationExportJobsSchema.infer

export const NextTokenSchema = type('string')

export type NextToken = typeof NextTokenSchema.infer

export const DescribeRecommendationExportJobsResponseSchema = type({
  'recommendationExportJobs?': type(RecommendationExportJobsSchema).and(
    type('unknown').describe('An array of objects that describe recommendation export jobs.'),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      '<p>The token to use to advance to the next page of export jobs.</p> <p>This value is null when there are no more pages of export jobs to return.</p>',
    ),
  ),
})

export type DescribeRecommendationExportJobsResponse =
  typeof DescribeRecommendationExportJobsResponseSchema.infer

export const JobIdsSchema = type(JobIdSchema).array()

export type JobIds = typeof JobIdsSchema.infer

export const JobFilterNameSchema = type("'ResourceType' | 'JobStatus'")

export type JobFilterName = typeof JobFilterNameSchema.infer

export const FilterValueSchema = type('string')

export type FilterValue = typeof FilterValueSchema.infer

export const FilterValuesSchema = type(FilterValueSchema).array()

export type FilterValues = typeof FilterValuesSchema.infer

export const JobFilterSchema = type({
  'name?': type(JobFilterNameSchema).and(
    type('unknown').describe(
      '<p>The name of the filter.</p> <p>Specify <code>ResourceType</code> to return export jobs of a specific resource type (for example, <code>Ec2Instance</code>).</p> <p>Specify <code>JobStatus</code> to return export jobs with a specific status (e.g, <code>Complete</code>).</p>',
    ),
  ),
  'values?': type(FilterValuesSchema).and(
    type('unknown').describe(
      '<p>The value of the filter.</p> <p>The valid values for this parameter are as follows, depending on what you specify for the <code>name</code> parameter:</p> <ul> <li> <p>Specify <code>Ec2Instance</code> or <code>AutoScalingGroup</code> if you specify the <code>name</code> parameter as <code>ResourceType</code>. There is no filter for EBS volumes because volume recommendations cannot be exported at this time.</p> </li> <li> <p>Specify <code>Queued</code>, <code>InProgress</code>, <code>Complete</code>, or <code>Failed</code> if you specify the <code>name</code> parameter as <code>JobStatus</code>.</p> </li> </ul>',
    ),
  ),
}).describe(
  '<p>Describes a filter that returns a more specific list of recommendation export jobs. Use this filter with the <a>DescribeRecommendationExportJobs</a> action.</p> <p>You can use <code>EBSFilter</code> with the <a>GetEBSVolumeRecommendations</a> action, <code>LambdaFunctionRecommendationFilter</code> with the <a>GetLambdaFunctionRecommendations</a> action, and <code>Filter</code> with the <a>GetAutoScalingGroupRecommendations</a> and <a>GetEC2InstanceRecommendations</a> actions.</p>',
)

export type JobFilter = typeof JobFilterSchema.infer

export const JobFiltersSchema = type(JobFilterSchema).array()

export type JobFilters = typeof JobFiltersSchema.infer

export const MaxResultsSchema = type('number.integer >= 0 & number.integer <= 1000')

export type MaxResults = typeof MaxResultsSchema.infer

export const DescribeRecommendationExportJobsRequestSchema = type({
  'jobIds?': type(JobIdsSchema).and(
    type('unknown').describe(
      '<p>The identification numbers of the export jobs to return.</p> <p>An export job ID is returned when you create an export using the <a>ExportAutoScalingGroupRecommendations</a> or <a>ExportEC2InstanceRecommendations</a> actions.</p> <p>All export jobs created in the last seven days are returned if this parameter is omitted.</p>',
    ),
  ),
  'filters?': type(JobFiltersSchema).and(
    type('unknown').describe(
      'An array of objects to specify a filter that returns a more specific list of export jobs.',
    ),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe('The token to advance to the next page of export jobs.'),
  ),
  'maxResults?': type(MaxResultsSchema).and(
    type('unknown').describe(
      '<p>The maximum number of export jobs to return with a single request.</p> <p>To retrieve the remaining results, make another request with the returned <code>nextToken</code> value.</p>',
    ),
  ),
})

export type DescribeRecommendationExportJobsRequest =
  typeof DescribeRecommendationExportJobsRequestSchema.infer

export const ExportAutoScalingGroupRecommendationsResponseSchema = type({
  'jobId?': type(JobIdSchema).and(
    type('unknown').describe(
      '<p>The identification number of the export job.</p> <p>Use the <a>DescribeRecommendationExportJobs</a> action, and specify the job ID to view the status of an export job.</p>',
    ),
  ),
  's3Destination?': type(S3DestinationSchema).and(
    type('unknown').describe(
      'An object that describes the destination Amazon S3 bucket of a recommendations export file.',
    ),
  ),
})

export type ExportAutoScalingGroupRecommendationsResponse =
  typeof ExportAutoScalingGroupRecommendationsResponseSchema.infer

export const AccountIdSchema = type('string')

export type AccountId = typeof AccountIdSchema.infer

export const AccountIdsSchema = type(AccountIdSchema).array()

export type AccountIds = typeof AccountIdsSchema.infer

export const FilterNameSchema = type(
  "'Finding' | 'FindingReasonCodes' | 'RecommendationSourceType'",
)

export type FilterName = typeof FilterNameSchema.infer

export const FilterSchema = type({
  'name?': type(FilterNameSchema).and(
    type('unknown').describe(
      '<p>The name of the filter.</p> <p>Specify <code>Finding</code> to return recommendations with a specific finding classification (for example, <code>Underprovisioned</code>).</p> <p>Specify <code>RecommendationSourceType</code> to return recommendations of a specific resource type (for example, <code>Ec2Instance</code>).</p> <p>Specify <code>FindingReasonCodes</code> to return recommendations with a specific finding reason code (for example, <code>CPUUnderprovisioned</code>).</p>',
    ),
  ),
  'values?': type(FilterValuesSchema).and(
    type('unknown').describe(
      "<p>The value of the filter.</p> <p>The valid values for this parameter are as follows, depending on what you specify for the <code>name</code> parameter and the resource type that you wish to filter results for:</p> <ul> <li> <p>Specify <code>Optimized</code> or <code>NotOptimized</code> if you specify the <code>name</code> parameter as <code>Finding</code> and you want to filter results for Auto Scaling groups.</p> </li> <li> <p>Specify <code>Underprovisioned</code>, <code>Overprovisioned</code>, or <code>Optimized</code> if you specify the <code>name</code> parameter as <code>Finding</code> and you want to filter results for EC2 instances.</p> </li> <li> <p>Specify <code>Ec2Instance</code> or <code>AutoScalingGroup</code> if you specify the <code>name</code> parameter as <code>RecommendationSourceType</code>.</p> </li> <li> <p>Specify one of the following options if you specify the <code>name</code> parameter as <code>FindingReasonCodes</code>:</p> <ul> <li> <p> <b> <code>CPUOverprovisioned</code> </b> — The instance’s CPU configuration can be sized down while still meeting the performance requirements of your workload.</p> </li> <li> <p> <b> <code>CPUUnderprovisioned</code> </b> — The instance’s CPU configuration doesn't meet the performance requirements of your workload and there is an alternative instance type that provides better CPU performance.</p> </li> <li> <p> <b> <code>MemoryOverprovisioned</code> </b> — The instance’s memory configuration can be sized down while still meeting the performance requirements of your workload.</p> </li> <li> <p> <b> <code>MemoryUnderprovisioned</code> </b> — The instance’s memory configuration doesn't meet the performance requirements of your workload and there is an alternative instance type that provides better memory performance.</p> </li> <li> <p> <b> <code>EBSThroughputOverprovisioned</code> </b> — The instance’s EBS throughput configuration can be sized down while still meeting the performance requirements of your workload.</p> </li> <li> <p> <b> <code>EBSThroughputUnderprovisioned</code> </b> — The instance’s EBS throughput configuration doesn't meet the performance requirements of your workload and there is an alternative instance type that provides better EBS throughput performance.</p> </li> <li> <p> <b> <code>EBSIOPSOverprovisioned</code> </b> — The instance’s EBS IOPS configuration can be sized down while still meeting the performance requirements of your workload.</p> </li> <li> <p> <b> <code>EBSIOPSUnderprovisioned</code> </b> — The instance’s EBS IOPS configuration doesn't meet the performance requirements of your workload and there is an alternative instance type that provides better EBS IOPS performance.</p> </li> <li> <p> <b> <code>NetworkBandwidthOverprovisioned</code> </b> — The instance’s network bandwidth configuration can be sized down while still meeting the performance requirements of your workload.</p> </li> <li> <p> <b> <code>NetworkBandwidthUnderprovisioned</code> </b> — The instance’s network bandwidth configuration doesn't meet the performance requirements of your workload and there is an alternative instance type that provides better network bandwidth performance. This finding reason happens when the <code>NetworkIn</code> or <code>NetworkOut</code> performance of an instance is impacted.</p> </li> <li> <p> <b> <code>NetworkPPSOverprovisioned</code> </b> — The instance’s network PPS (packets per second) configuration can be sized down while still meeting the performance requirements of your workload.</p> </li> <li> <p> <b> <code>NetworkPPSUnderprovisioned</code> </b> — The instance’s network PPS (packets per second) configuration doesn't meet the performance requirements of your workload and there is an alternative instance type that provides better network PPS performance.</p> </li> <li> <p> <b> <code>DiskIOPSOverprovisioned</code> </b> — The instance’s disk IOPS configuration can be sized down while still meeting the performance requirements of your workload.</p> </li> <li> <p> <b> <code>DiskIOPSUnderprovisioned</code> </b> — The instance’s disk IOPS configuration doesn't meet the performance requirements of your workload and there is an alternative instance type that provides better disk IOPS performance.</p> </li> <li> <p> <b> <code>DiskThroughputOverprovisioned</code> </b> — The instance’s disk throughput configuration can be sized down while still meeting the performance requirements of your workload.</p> </li> <li> <p> <b> <code>DiskThroughputUnderprovisioned</code> </b> — The instance’s disk throughput configuration doesn't meet the performance requirements of your workload and there is an alternative instance type that provides better disk throughput performance.</p> </li> </ul> </li> </ul>",
    ),
  ),
}).describe(
  '<p>Describes a filter that returns a more specific list of recommendations. Use this filter with the <a>GetAutoScalingGroupRecommendations</a> and <a>GetEC2InstanceRecommendations</a> actions.</p> <p>You can use <code>EBSFilter</code> with the <a>GetEBSVolumeRecommendations</a> action, <code>LambdaFunctionRecommendationFilter</code> with the <a>GetLambdaFunctionRecommendations</a> action, and <code>JobFilter</code> with the <a>DescribeRecommendationExportJobs</a> action.</p>',
)

export type Filter = typeof FilterSchema.infer

export const FiltersSchema = type(FilterSchema).array()

export type Filters = typeof FiltersSchema.infer

export const ExportableAutoScalingGroupFieldSchema = type.enumerated(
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
)

export type ExportableAutoScalingGroupField = typeof ExportableAutoScalingGroupFieldSchema.infer

export const ExportableAutoScalingGroupFieldsSchema = type(
  ExportableAutoScalingGroupFieldSchema,
).array()

export type ExportableAutoScalingGroupFields = typeof ExportableAutoScalingGroupFieldsSchema.infer

export const DestinationKeyPrefixSchema = type('string')

export type DestinationKeyPrefix = typeof DestinationKeyPrefixSchema.infer

export const S3DestinationConfigSchema = type({
  'bucket?': type(DestinationBucketSchema).and(
    type('unknown').describe(
      'The name of the Amazon S3 bucket to use as the destination for an export job.',
    ),
  ),
  'keyPrefix?': type(DestinationKeyPrefixSchema).and(
    type('unknown').describe('The Amazon S3 bucket prefix for an export job.'),
  ),
}).describe(
  '<p>Describes the destination Amazon Simple Storage Service (Amazon S3) bucket name and key prefix for a recommendations export job.</p> <p>You must create the destination Amazon S3 bucket for your recommendations export before you create the export job. Compute Optimizer does not create the S3 bucket for you. After you create the S3 bucket, ensure that it has the required permission policy to allow Compute Optimizer to write the export file to it. If you plan to specify an object prefix when you create the export job, you must include the object prefix in the policy that you add to the S3 bucket. For more information, see <a href="https://docs.aws.amazon.com/compute-optimizer/latest/ug/create-s3-bucket-policy-for-compute-optimizer.html">Amazon S3 Bucket Policy for Compute Optimizer</a> in the <i>Compute Optimizer User Guide</i>.</p>',
)

export type S3DestinationConfig = typeof S3DestinationConfigSchema.infer

export const FileFormatSchema = type("'Csv'")

export type FileFormat = typeof FileFormatSchema.infer

export const IncludeMemberAccountsSchema = type('boolean')

export type IncludeMemberAccounts = typeof IncludeMemberAccountsSchema.infer

export const CpuVendorArchitectureSchema = type("'AWS_ARM64' | 'CURRENT'")

export type CpuVendorArchitecture = typeof CpuVendorArchitectureSchema.infer

export const CpuVendorArchitecturesSchema = type(CpuVendorArchitectureSchema).array()

export type CpuVendorArchitectures = typeof CpuVendorArchitecturesSchema.infer

export const RecommendationPreferencesSchema = type({
  'cpuVendorArchitectures?': type(CpuVendorArchitecturesSchema).and(
    type('unknown').describe(
      '<p>Specifies the CPU vendor and architecture for Amazon EC2 instance and Auto Scaling group recommendations.</p> <p>For example, when you specify <code>AWS_ARM64</code> with:</p> <ul> <li> <p>A <a>GetEC2InstanceRecommendations</a> or <a>GetAutoScalingGroupRecommendations</a> request, Compute Optimizer returns recommendations that consist of Graviton2 instance types only.</p> </li> <li> <p>A <a>GetEC2RecommendationProjectedMetrics</a> request, Compute Optimizer returns projected utilization metrics for Graviton2 instance type recommendations only.</p> </li> <li> <p>A <a>ExportEC2InstanceRecommendations</a> or <a>ExportAutoScalingGroupRecommendations</a> request, Compute Optimizer exports recommendations that consist of Graviton2 instance types only.</p> </li> </ul>',
    ),
  ),
}).describe(
  'Describes the recommendation preferences to return in the response of a <a>GetAutoScalingGroupRecommendations</a>, <a>GetEC2InstanceRecommendations</a>, and <a>GetEC2RecommendationProjectedMetrics</a> request.',
)

export type RecommendationPreferences = typeof RecommendationPreferencesSchema.infer

export const ExportAutoScalingGroupRecommendationsRequestSchema = type({
  'accountIds?': type(AccountIdsSchema).and(
    type('unknown').describe(
      '<p>The IDs of the Amazon Web Services accounts for which to export Auto Scaling group recommendations.</p> <p>If your account is the management account of an organization, use this parameter to specify the member account for which you want to export recommendations.</p> <p>This parameter cannot be specified together with the include member accounts parameter. The parameters are mutually exclusive.</p> <p>Recommendations for member accounts are not included in the export if this parameter, or the include member accounts parameter, is omitted.</p> <p>You can specify multiple account IDs per request.</p>',
    ),
  ),
  'filters?': type(FiltersSchema).and(
    type('unknown').describe(
      'An array of objects to specify a filter that exports a more specific set of Auto Scaling group recommendations.',
    ),
  ),
  'fieldsToExport?': type(ExportableAutoScalingGroupFieldsSchema).and(
    type('unknown').describe(
      'The recommendations data to include in the export file. For more information about the fields that can be exported, see <a href="https://docs.aws.amazon.com/compute-optimizer/latest/ug/exporting-recommendations.html#exported-files">Exported files</a> in the <i>Compute Optimizer User Guide</i>.',
    ),
  ),
  s3DestinationConfig: type(S3DestinationConfigSchema).and(
    type('unknown').describe(
      '<p>An object to specify the destination Amazon Simple Storage Service (Amazon S3) bucket name and key prefix for the export job.</p> <p>You must create the destination Amazon S3 bucket for your recommendations export before you create the export job. Compute Optimizer does not create the S3 bucket for you. After you create the S3 bucket, ensure that it has the required permissions policy to allow Compute Optimizer to write the export file to it. If you plan to specify an object prefix when you create the export job, you must include the object prefix in the policy that you add to the S3 bucket. For more information, see <a href="https://docs.aws.amazon.com/compute-optimizer/latest/ug/create-s3-bucket-policy-for-compute-optimizer.html">Amazon S3 Bucket Policy for Compute Optimizer</a> in the <i>Compute Optimizer User Guide</i>.</p>',
    ),
  ),
  'fileFormat?': type(FileFormatSchema).and(
    type('unknown').describe(
      '<p>The format of the export file.</p> <p>The only export file format currently supported is <code>Csv</code>.</p>',
    ),
  ),
  'includeMemberAccounts?': type(IncludeMemberAccountsSchema).and(
    type('unknown').describe(
      '<p>Indicates whether to include recommendations for resources in all member accounts of the organization if your account is the management account of an organization.</p> <p>The member accounts must also be opted in to Compute Optimizer, and trusted access for Compute Optimizer must be enabled in the organization account. For more information, see <a href="https://docs.aws.amazon.com/compute-optimizer/latest/ug/security-iam.html#trusted-service-access">Compute Optimizer and Amazon Web Services Organizations trusted access</a> in the <i>Compute Optimizer User Guide</i>.</p> <p>Recommendations for member accounts of the organization are not included in the export file if this parameter is omitted.</p> <p>This parameter cannot be specified together with the account IDs parameter. The parameters are mutually exclusive.</p> <p>Recommendations for member accounts are not included in the export if this parameter, or the account IDs parameter, is omitted.</p>',
    ),
  ),
  'recommendationPreferences?': type(RecommendationPreferencesSchema).and(
    type('unknown').describe(
      'An object to specify the preferences for the Auto Scaling group recommendations to export.',
    ),
  ),
})

export type ExportAutoScalingGroupRecommendationsRequest =
  typeof ExportAutoScalingGroupRecommendationsRequestSchema.infer

export const LimitExceededExceptionSchema = type('unknown')

export type LimitExceededException = typeof LimitExceededExceptionSchema.infer

export const ExportEBSVolumeRecommendationsResponseSchema = type({
  'jobId?': type(JobIdSchema).and(
    type('unknown').describe(
      '<p>The identification number of the export job.</p> <p>Use the <a>DescribeRecommendationExportJobs</a> action, and specify the job ID to view the status of an export job.</p>',
    ),
  ),
  's3Destination?': S3DestinationSchema,
})

export type ExportEBSVolumeRecommendationsResponse =
  typeof ExportEBSVolumeRecommendationsResponseSchema.infer

export const EBSFilterNameSchema = type("'Finding'")

export type EBSFilterName = typeof EBSFilterNameSchema.infer

export const EBSFilterSchema = type({
  'name?': type(EBSFilterNameSchema).and(
    type('unknown').describe(
      '<p>The name of the filter.</p> <p>Specify <code>Finding</code> to return recommendations with a specific finding classification (for example, <code>NotOptimized</code>).</p>',
    ),
  ),
  'values?': type(FilterValuesSchema).and(
    type('unknown').describe(
      '<p>The value of the filter.</p> <p>The valid values are <code>Optimized</code>, or <code>NotOptimized</code>.</p>',
    ),
  ),
}).describe(
  '<p>Describes a filter that returns a more specific list of Amazon Elastic Block Store (Amazon EBS) volume recommendations. Use this filter with the <a>GetEBSVolumeRecommendations</a> action.</p> <p>You can use <code>LambdaFunctionRecommendationFilter</code> with the <a>GetLambdaFunctionRecommendations</a> action, <code>JobFilter</code> with the <a>DescribeRecommendationExportJobs</a> action, and <code>Filter</code> with the <a>GetAutoScalingGroupRecommendations</a> and <a>GetEC2InstanceRecommendations</a> actions.</p>',
)

export type EBSFilter = typeof EBSFilterSchema.infer

export const EBSFiltersSchema = type(EBSFilterSchema).array()

export type EBSFilters = typeof EBSFiltersSchema.infer

export const ExportableVolumeFieldSchema = type.enumerated(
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
)

export type ExportableVolumeField = typeof ExportableVolumeFieldSchema.infer

export const ExportableVolumeFieldsSchema = type(ExportableVolumeFieldSchema).array()

export type ExportableVolumeFields = typeof ExportableVolumeFieldsSchema.infer

export const ExportEBSVolumeRecommendationsRequestSchema = type({
  'accountIds?': type(AccountIdsSchema).and(
    type('unknown').describe(
      '<p>The IDs of the Amazon Web Services accounts for which to export Amazon EBS volume recommendations.</p> <p>If your account is the management account of an organization, use this parameter to specify the member account for which you want to export recommendations.</p> <p>This parameter cannot be specified together with the include member accounts parameter. The parameters are mutually exclusive.</p> <p>Recommendations for member accounts are not included in the export if this parameter, or the include member accounts parameter, is omitted.</p> <p>You can specify multiple account IDs per request.</p>',
    ),
  ),
  'filters?': type(EBSFiltersSchema).and(
    type('unknown').describe(
      'An array of objects to specify a filter that exports a more specific set of Amazon EBS volume recommendations.',
    ),
  ),
  'fieldsToExport?': type(ExportableVolumeFieldsSchema).and(
    type('unknown').describe(
      'The recommendations data to include in the export file. For more information about the fields that can be exported, see <a href="https://docs.aws.amazon.com/compute-optimizer/latest/ug/exporting-recommendations.html#exported-files">Exported files</a> in the <i>Compute Optimizer User Guide</i>.',
    ),
  ),
  s3DestinationConfig: S3DestinationConfigSchema,
  'fileFormat?': type(FileFormatSchema).and(
    type('unknown').describe(
      '<p>The format of the export file.</p> <p>The only export file format currently supported is <code>Csv</code>.</p>',
    ),
  ),
  'includeMemberAccounts?': type(IncludeMemberAccountsSchema).and(
    type('unknown').describe(
      '<p>Indicates whether to include recommendations for resources in all member accounts of the organization if your account is the management account of an organization.</p> <p>The member accounts must also be opted in to Compute Optimizer, and trusted access for Compute Optimizer must be enabled in the organization account. For more information, see <a href="https://docs.aws.amazon.com/compute-optimizer/latest/ug/security-iam.html#trusted-service-access">Compute Optimizer and Amazon Web Services Organizations trusted access</a> in the <i>Compute Optimizer User Guide</i>.</p> <p>Recommendations for member accounts of the organization are not included in the export file if this parameter is omitted.</p> <p>This parameter cannot be specified together with the account IDs parameter. The parameters are mutually exclusive.</p> <p>Recommendations for member accounts are not included in the export if this parameter, or the account IDs parameter, is omitted.</p>',
    ),
  ),
})

export type ExportEBSVolumeRecommendationsRequest =
  typeof ExportEBSVolumeRecommendationsRequestSchema.infer

export const ExportEC2InstanceRecommendationsResponseSchema = type({
  'jobId?': type(JobIdSchema).and(
    type('unknown').describe(
      '<p>The identification number of the export job.</p> <p>Use the <a>DescribeRecommendationExportJobs</a> action, and specify the job ID to view the status of an export job.</p>',
    ),
  ),
  's3Destination?': type(S3DestinationSchema).and(
    type('unknown').describe(
      'An object that describes the destination Amazon S3 bucket of a recommendations export file.',
    ),
  ),
})

export type ExportEC2InstanceRecommendationsResponse =
  typeof ExportEC2InstanceRecommendationsResponseSchema.infer

export const ExportableInstanceFieldSchema = type.enumerated(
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
)

export type ExportableInstanceField = typeof ExportableInstanceFieldSchema.infer

export const ExportableInstanceFieldsSchema = type(ExportableInstanceFieldSchema).array()

export type ExportableInstanceFields = typeof ExportableInstanceFieldsSchema.infer

export const ExportEC2InstanceRecommendationsRequestSchema = type({
  'accountIds?': type(AccountIdsSchema).and(
    type('unknown').describe(
      '<p>The IDs of the Amazon Web Services accounts for which to export instance recommendations.</p> <p>If your account is the management account of an organization, use this parameter to specify the member account for which you want to export recommendations.</p> <p>This parameter cannot be specified together with the include member accounts parameter. The parameters are mutually exclusive.</p> <p>Recommendations for member accounts are not included in the export if this parameter, or the include member accounts parameter, is omitted.</p> <p>You can specify multiple account IDs per request.</p>',
    ),
  ),
  'filters?': type(FiltersSchema).and(
    type('unknown').describe(
      'An array of objects to specify a filter that exports a more specific set of instance recommendations.',
    ),
  ),
  'fieldsToExport?': type(ExportableInstanceFieldsSchema).and(
    type('unknown').describe(
      'The recommendations data to include in the export file. For more information about the fields that can be exported, see <a href="https://docs.aws.amazon.com/compute-optimizer/latest/ug/exporting-recommendations.html#exported-files">Exported files</a> in the <i>Compute Optimizer User Guide</i>.',
    ),
  ),
  s3DestinationConfig: type(S3DestinationConfigSchema).and(
    type('unknown').describe(
      '<p>An object to specify the destination Amazon Simple Storage Service (Amazon S3) bucket name and key prefix for the export job.</p> <p>You must create the destination Amazon S3 bucket for your recommendations export before you create the export job. Compute Optimizer does not create the S3 bucket for you. After you create the S3 bucket, ensure that it has the required permissions policy to allow Compute Optimizer to write the export file to it. If you plan to specify an object prefix when you create the export job, you must include the object prefix in the policy that you add to the S3 bucket. For more information, see <a href="https://docs.aws.amazon.com/compute-optimizer/latest/ug/create-s3-bucket-policy-for-compute-optimizer.html">Amazon S3 Bucket Policy for Compute Optimizer</a> in the <i>Compute Optimizer User Guide</i>.</p>',
    ),
  ),
  'fileFormat?': type(FileFormatSchema).and(
    type('unknown').describe(
      '<p>The format of the export file.</p> <p>The only export file format currently supported is <code>Csv</code>.</p>',
    ),
  ),
  'includeMemberAccounts?': type(IncludeMemberAccountsSchema).and(
    type('unknown').describe(
      '<p>Indicates whether to include recommendations for resources in all member accounts of the organization if your account is the management account of an organization.</p> <p>The member accounts must also be opted in to Compute Optimizer, and trusted access for Compute Optimizer must be enabled in the organization account. For more information, see <a href="https://docs.aws.amazon.com/compute-optimizer/latest/ug/security-iam.html#trusted-service-access">Compute Optimizer and Amazon Web Services Organizations trusted access</a> in the <i>Compute Optimizer User Guide</i>.</p> <p>Recommendations for member accounts of the organization are not included in the export file if this parameter is omitted.</p> <p>Recommendations for member accounts are not included in the export if this parameter, or the account IDs parameter, is omitted.</p>',
    ),
  ),
  'recommendationPreferences?': type(RecommendationPreferencesSchema).and(
    type('unknown').describe(
      'An object to specify the preferences for the Amazon EC2 instance recommendations to export.',
    ),
  ),
})

export type ExportEC2InstanceRecommendationsRequest =
  typeof ExportEC2InstanceRecommendationsRequestSchema.infer

export const ExportECSServiceRecommendationsResponseSchema = type({
  'jobId?': type(JobIdSchema).and(
    type('unknown').describe(
      '<p> The identification number of the export job. </p> <p>To view the status of an export job, use the <a>DescribeRecommendationExportJobs</a> action and specify the job ID. </p>',
    ),
  ),
  's3Destination?': S3DestinationSchema,
})

export type ExportECSServiceRecommendationsResponse =
  typeof ExportECSServiceRecommendationsResponseSchema.infer

export const ECSServiceRecommendationFilterNameSchema = type("'Finding' | 'FindingReasonCode'")

export type ECSServiceRecommendationFilterName =
  typeof ECSServiceRecommendationFilterNameSchema.infer

export const ECSServiceRecommendationFilterSchema = type({
  'name?': type(ECSServiceRecommendationFilterNameSchema).and(
    type('unknown').describe(
      '<p> The name of the filter. </p> <p> Specify <code>Finding</code> to return recommendations with a specific finding classification. </p> <p> Specify <code>FindingReasonCode</code> to return recommendations with a specific finding reason code. </p>',
    ),
  ),
  'values?': type(FilterValuesSchema).and(
    type('unknown').describe(
      '<p> The value of the filter. </p> <p>The valid values for this parameter are as follows:</p> <ul> <li> <p>If you specify the <code>name</code> parameter as <code>Finding</code>, specify <code>Optimized</code>, <code>NotOptimized</code>, or <code>Unavailable</code>.</p> </li> <li> <p>If you specify the <code>name</code> parameter as <code>FindingReasonCode</code>, specify <code>CPUUnderprovisioned</code>, <code>CPUOverprovisioned</code>, <code>MemoryUnderprovisioned</code>, or <code>MemoryOverprovisioned</code>.</p> </li> </ul>',
    ),
  ),
}).describe(
  ' Describes a filter that returns a more specific list of Amazon ECS service recommendations. Use this filter with the <a>GetECSServiceRecommendations</a> action. ',
)

export type ECSServiceRecommendationFilter = typeof ECSServiceRecommendationFilterSchema.infer

export const ECSServiceRecommendationFiltersSchema = type(
  ECSServiceRecommendationFilterSchema,
).array()

export type ECSServiceRecommendationFilters = typeof ECSServiceRecommendationFiltersSchema.infer

export const ExportableECSServiceFieldSchema = type.enumerated(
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
)

export type ExportableECSServiceField = typeof ExportableECSServiceFieldSchema.infer

export const ExportableECSServiceFieldsSchema = type(ExportableECSServiceFieldSchema).array()

export type ExportableECSServiceFields = typeof ExportableECSServiceFieldsSchema.infer

export const ExportECSServiceRecommendationsRequestSchema = type({
  'accountIds?': type(AccountIdsSchema).and(
    type('unknown').describe(
      "<p> The Amazon Web Services account IDs for the export Amazon ECS service recommendations. </p> <p>If your account is the management account or the delegated administrator of an organization, use this parameter to specify the member account you want to export recommendations to.</p> <p>This parameter can't be specified together with the include member accounts parameter. The parameters are mutually exclusive.</p> <p>If this parameter or the include member accounts parameter is omitted, the recommendations for member accounts aren't included in the export.</p> <p>You can specify multiple account IDs per request.</p>",
    ),
  ),
  'filters?': type(ECSServiceRecommendationFiltersSchema).and(
    type('unknown').describe(
      ' An array of objects to specify a filter that exports a more specific set of Amazon ECS service recommendations. ',
    ),
  ),
  'fieldsToExport?': type(ExportableECSServiceFieldsSchema).and(
    type('unknown').describe(
      'The recommendations data to include in the export file. For more information about the fields that can be exported, see <a href="https://docs.aws.amazon.com/compute-optimizer/latest/ug/exporting-recommendations.html#exported-files">Exported files</a> in the <i>Compute Optimizer User Guide</i>.',
    ),
  ),
  s3DestinationConfig: S3DestinationConfigSchema,
  'fileFormat?': type(FileFormatSchema).and(
    type('unknown').describe(
      '<p> The format of the export file. </p> <p>The CSV file is the only export file format currently supported.</p>',
    ),
  ),
  'includeMemberAccounts?': type(IncludeMemberAccountsSchema).and(
    type('unknown').describe(
      '<p>If your account is the management account or the delegated administrator of an organization, this parameter indicates whether to include recommendations for resources in all member accounts of the organization.</p> <p>The member accounts must also be opted in to Compute Optimizer, and trusted access for Compute Optimizer must be enabled in the organization account. For more information, see <a href="https://docs.aws.amazon.com/compute-optimizer/latest/ug/security-iam.html#trusted-service-access">Compute Optimizer and Amazon Web Services Organizations trusted access</a> in the <i>Compute Optimizer User Guide</i>.</p> <p>If this parameter is omitted, recommendations for member accounts of the organization aren\'t included in the export file.</p> <p>If this parameter or the account ID parameter is omitted, recommendations for member accounts aren\'t included in the export.</p>',
    ),
  ),
})

export type ExportECSServiceRecommendationsRequest =
  typeof ExportECSServiceRecommendationsRequestSchema.infer

export const ExportLambdaFunctionRecommendationsResponseSchema = type({
  'jobId?': type(JobIdSchema).and(
    type('unknown').describe(
      '<p>The identification number of the export job.</p> <p>Use the <a>DescribeRecommendationExportJobs</a> action, and specify the job ID to view the status of an export job.</p>',
    ),
  ),
  's3Destination?': S3DestinationSchema,
})

export type ExportLambdaFunctionRecommendationsResponse =
  typeof ExportLambdaFunctionRecommendationsResponseSchema.infer

export const LambdaFunctionRecommendationFilterNameSchema = type("'Finding' | 'FindingReasonCode'")

export type LambdaFunctionRecommendationFilterName =
  typeof LambdaFunctionRecommendationFilterNameSchema.infer

export const LambdaFunctionRecommendationFilterSchema = type({
  'name?': type(LambdaFunctionRecommendationFilterNameSchema).and(
    type('unknown').describe(
      '<p>The name of the filter.</p> <p>Specify <code>Finding</code> to return recommendations with a specific finding classification (for example, <code>NotOptimized</code>).</p> <p>Specify <code>FindingReasonCode</code> to return recommendations with a specific finding reason code (for example, <code>MemoryUnderprovisioned</code>).</p>',
    ),
  ),
  'values?': type(FilterValuesSchema).and(
    type('unknown').describe(
      '<p>The value of the filter.</p> <p>The valid values for this parameter are as follows, depending on what you specify for the <code>name</code> parameter:</p> <ul> <li> <p>Specify <code>Optimized</code>, <code>NotOptimized</code>, or <code>Unavailable</code> if you specify the <code>name</code> parameter as <code>Finding</code>.</p> </li> <li> <p>Specify <code>MemoryOverprovisioned</code>, <code>MemoryUnderprovisioned</code>, <code>InsufficientData</code>, or <code>Inconclusive</code> if you specify the <code>name</code> parameter as <code>FindingReasonCode</code>.</p> </li> </ul>',
    ),
  ),
}).describe(
  '<p>Describes a filter that returns a more specific list of Lambda function recommendations. Use this filter with the <a>GetLambdaFunctionRecommendations</a> action.</p> <p>You can use <code>EBSFilter</code> with the <a>GetEBSVolumeRecommendations</a> action, <code>JobFilter</code> with the <a>DescribeRecommendationExportJobs</a> action, and <code>Filter</code> with the <a>GetAutoScalingGroupRecommendations</a> and <a>GetEC2InstanceRecommendations</a> actions.</p>',
)

export type LambdaFunctionRecommendationFilter =
  typeof LambdaFunctionRecommendationFilterSchema.infer

export const LambdaFunctionRecommendationFiltersSchema = type(
  LambdaFunctionRecommendationFilterSchema,
).array()

export type LambdaFunctionRecommendationFilters =
  typeof LambdaFunctionRecommendationFiltersSchema.infer

export const ExportableLambdaFunctionFieldSchema = type.enumerated(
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
)

export type ExportableLambdaFunctionField = typeof ExportableLambdaFunctionFieldSchema.infer

export const ExportableLambdaFunctionFieldsSchema = type(
  ExportableLambdaFunctionFieldSchema,
).array()

export type ExportableLambdaFunctionFields = typeof ExportableLambdaFunctionFieldsSchema.infer

export const ExportLambdaFunctionRecommendationsRequestSchema = type({
  'accountIds?': type(AccountIdsSchema).and(
    type('unknown').describe(
      '<p>The IDs of the Amazon Web Services accounts for which to export Lambda function recommendations.</p> <p>If your account is the management account of an organization, use this parameter to specify the member account for which you want to export recommendations.</p> <p>This parameter cannot be specified together with the include member accounts parameter. The parameters are mutually exclusive.</p> <p>Recommendations for member accounts are not included in the export if this parameter, or the include member accounts parameter, is omitted.</p> <p>You can specify multiple account IDs per request.</p>',
    ),
  ),
  'filters?': type(LambdaFunctionRecommendationFiltersSchema).and(
    type('unknown').describe(
      'An array of objects to specify a filter that exports a more specific set of Lambda function recommendations.',
    ),
  ),
  'fieldsToExport?': type(ExportableLambdaFunctionFieldsSchema).and(
    type('unknown').describe(
      'The recommendations data to include in the export file. For more information about the fields that can be exported, see <a href="https://docs.aws.amazon.com/compute-optimizer/latest/ug/exporting-recommendations.html#exported-files">Exported files</a> in the <i>Compute Optimizer User Guide</i>.',
    ),
  ),
  s3DestinationConfig: S3DestinationConfigSchema,
  'fileFormat?': type(FileFormatSchema).and(
    type('unknown').describe(
      '<p>The format of the export file.</p> <p>The only export file format currently supported is <code>Csv</code>.</p>',
    ),
  ),
  'includeMemberAccounts?': type(IncludeMemberAccountsSchema).and(
    type('unknown').describe(
      '<p>Indicates whether to include recommendations for resources in all member accounts of the organization if your account is the management account of an organization.</p> <p>The member accounts must also be opted in to Compute Optimizer, and trusted access for Compute Optimizer must be enabled in the organization account. For more information, see <a href="https://docs.aws.amazon.com/compute-optimizer/latest/ug/security-iam.html#trusted-service-access">Compute Optimizer and Amazon Web Services Organizations trusted access</a> in the <i>Compute Optimizer User Guide</i>.</p> <p>Recommendations for member accounts of the organization are not included in the export file if this parameter is omitted.</p> <p>This parameter cannot be specified together with the account IDs parameter. The parameters are mutually exclusive.</p> <p>Recommendations for member accounts are not included in the export if this parameter, or the account IDs parameter, is omitted.</p>',
    ),
  ),
})

export type ExportLambdaFunctionRecommendationsRequest =
  typeof ExportLambdaFunctionRecommendationsRequestSchema.infer

export const AutoScalingGroupArnSchema = type('string')

export type AutoScalingGroupArn = typeof AutoScalingGroupArnSchema.infer

export const AutoScalingGroupNameSchema = type('string')

export type AutoScalingGroupName = typeof AutoScalingGroupNameSchema.infer

export const FindingSchema = type(
  "'Underprovisioned' | 'Overprovisioned' | 'Optimized' | 'NotOptimized'",
)

export type Finding = typeof FindingSchema.infer

export const MetricNameSchema = type(
  "'Cpu' | 'Memory' | 'EBS_READ_OPS_PER_SECOND' | 'EBS_WRITE_OPS_PER_SECOND' | 'EBS_READ_BYTES_PER_SECOND' | 'EBS_WRITE_BYTES_PER_SECOND' | 'DISK_READ_OPS_PER_SECOND' | 'DISK_WRITE_OPS_PER_SECOND' | 'DISK_READ_BYTES_PER_SECOND' | 'DISK_WRITE_BYTES_PER_SECOND' | 'NETWORK_IN_BYTES_PER_SECOND' | 'NETWORK_OUT_BYTES_PER_SECOND' | 'NETWORK_PACKETS_IN_PER_SECOND' | 'NETWORK_PACKETS_OUT_PER_SECOND'",
)

export type MetricName = typeof MetricNameSchema.infer

export const MetricStatisticSchema = type("'Maximum' | 'Average'")

export type MetricStatistic = typeof MetricStatisticSchema.infer

export const MetricValueSchema = type('number')

export type MetricValue = typeof MetricValueSchema.infer

export const UtilizationMetricSchema = type({
  'name?': type(MetricNameSchema).and(
    type('unknown').describe(
      '<p>The name of the utilization metric.</p> <p>The following utilization metrics are available:</p> <ul> <li> <p> <code>Cpu</code> - The percentage of allocated EC2 compute units that are currently in use on the instance. This metric identifies the processing power required to run an application on the instance.</p> <p>Depending on the instance type, tools in your operating system can show a lower percentage than CloudWatch when the instance is not allocated a full processor core.</p> <p>Units: Percent</p> </li> <li> <p> <code>Memory</code> - The percentage of memory that is currently in use on the instance. This metric identifies the amount of memory required to run an application on the instance.</p> <p>Units: Percent</p> <note> <p>The <code>Memory</code> metric is returned only for resources that have the unified CloudWatch agent installed on them. For more information, see <a href="https://docs.aws.amazon.com/compute-optimizer/latest/ug/metrics.html#cw-agent">Enabling Memory Utilization with the CloudWatch Agent</a>.</p> </note> </li> <li> <p> <code>EBS_READ_OPS_PER_SECOND</code> - The completed read operations from all EBS volumes attached to the instance in a specified period of time.</p> <p>Unit: Count</p> </li> <li> <p> <code>EBS_WRITE_OPS_PER_SECOND</code> - The completed write operations to all EBS volumes attached to the instance in a specified period of time.</p> <p>Unit: Count</p> </li> <li> <p> <code>EBS_READ_BYTES_PER_SECOND</code> - The bytes read from all EBS volumes attached to the instance in a specified period of time.</p> <p>Unit: Bytes</p> </li> <li> <p> <code>EBS_WRITE_BYTES_PER_SECOND</code> - The bytes written to all EBS volumes attached to the instance in a specified period of time.</p> <p>Unit: Bytes</p> </li> <li> <p> <code>DISK_READ_OPS_PER_SECOND</code> - The completed read operations from all instance store volumes available to the instance in a specified period of time.</p> <p>If there are no instance store volumes, either the value is <code>0</code> or the metric is not reported.</p> </li> <li> <p> <code>DISK_WRITE_OPS_PER_SECOND</code> - The completed write operations from all instance store volumes available to the instance in a specified period of time.</p> <p>If there are no instance store volumes, either the value is <code>0</code> or the metric is not reported.</p> </li> <li> <p> <code>DISK_READ_BYTES_PER_SECOND</code> - The bytes read from all instance store volumes available to the instance. This metric is used to determine the volume of the data the application reads from the disk of the instance. This can be used to determine the speed of the application.</p> <p>If there are no instance store volumes, either the value is <code>0</code> or the metric is not reported.</p> </li> <li> <p> <code>DISK_WRITE_BYTES_PER_SECOND</code> - The bytes written to all instance store volumes available to the instance. This metric is used to determine the volume of the data the application writes onto the disk of the instance. This can be used to determine the speed of the application.</p> <p>If there are no instance store volumes, either the value is <code>0</code> or the metric is not reported.</p> </li> <li> <p> <code>NETWORK_IN_BYTES_PER_SECOND</code> - The number of bytes received by the instance on all network interfaces. This metric identifies the volume of incoming network traffic to a single instance.</p> </li> <li> <p> <code>NETWORK_OUT_BYTES_PER_SECOND</code> - The number of bytes sent out by the instance on all network interfaces. This metric identifies the volume of outgoing network traffic from a single instance.</p> </li> <li> <p> <code>NETWORK_PACKETS_IN_PER_SECOND</code> - The number of packets received by the instance on all network interfaces. This metric identifies the volume of incoming traffic in terms of the number of packets on a single instance.</p> </li> <li> <p> <code>NETWORK_PACKETS_OUT_PER_SECOND</code> - The number of packets sent out by the instance on all network interfaces. This metric identifies the volume of outgoing traffic in terms of the number of packets on a single instance.</p> </li> </ul>',
    ),
  ),
  'statistic?': type(MetricStatisticSchema).and(
    type('unknown').describe(
      '<p>The statistic of the utilization metric.</p> <p>The Compute Optimizer API, Command Line Interface (CLI), and SDKs return utilization metrics using only the <code>Maximum</code> statistic, which is the highest value observed during the specified period.</p> <p>The Compute Optimizer console displays graphs for some utilization metrics using the <code>Average</code> statistic, which is the value of <code>Sum</code> / <code>SampleCount</code> during the specified period. For more information, see <a href="https://docs.aws.amazon.com/compute-optimizer/latest/ug/viewing-recommendations.html">Viewing resource recommendations</a> in the <i>Compute Optimizer User Guide</i>. You can also get averaged utilization metric data for your resources using Amazon CloudWatch. For more information, see the <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/WhatIsCloudWatch.html">Amazon CloudWatch User Guide</a>.</p>',
    ),
  ),
  'value?': type(MetricValueSchema).and(
    type('unknown').describe('The value of the utilization metric.'),
  ),
}).describe(
  '<p>Describes a utilization metric of a resource, such as an Amazon EC2 instance.</p> <p>Compare the utilization metric data of your resource against its projected utilization metric data to determine the performance difference between your current resource and the recommended option.</p>',
)

export type UtilizationMetric = typeof UtilizationMetricSchema.infer

export const UtilizationMetricsSchema = type(UtilizationMetricSchema).array()

export type UtilizationMetrics = typeof UtilizationMetricsSchema.infer

export const LookBackPeriodInDaysSchema = type('number')

export type LookBackPeriodInDays = typeof LookBackPeriodInDaysSchema.infer

export const DesiredCapacitySchema = type('number.integer')

export type DesiredCapacity = typeof DesiredCapacitySchema.infer

export const MinSizeSchema = type('number.integer')

export type MinSize = typeof MinSizeSchema.infer

export const MaxSizeSchema = type('number.integer')

export type MaxSize = typeof MaxSizeSchema.infer

export const InstanceTypeSchema = type('string')

export type InstanceType = typeof InstanceTypeSchema.infer

export const AutoScalingGroupConfigurationSchema = type({
  'desiredCapacity?': type(DesiredCapacitySchema).and(
    type('unknown').describe(
      'The desired capacity, or number of instances, for the Auto Scaling group.',
    ),
  ),
  'minSize?': type(MinSizeSchema).and(
    type('unknown').describe(
      'The minimum size, or minimum number of instances, for the Auto Scaling group.',
    ),
  ),
  'maxSize?': type(MaxSizeSchema).and(
    type('unknown').describe(
      'The maximum size, or maximum number of instances, for the Auto Scaling group.',
    ),
  ),
  'instanceType?': type(InstanceTypeSchema).and(
    type('unknown').describe('The instance type for the Auto Scaling group.'),
  ),
}).describe('Describes the configuration of an Auto Scaling group.')

export type AutoScalingGroupConfiguration = typeof AutoScalingGroupConfigurationSchema.infer

export const ProjectedUtilizationMetricsSchema = type(UtilizationMetricSchema).array()

export type ProjectedUtilizationMetrics = typeof ProjectedUtilizationMetricsSchema.infer

export const PerformanceRiskSchema = type('number >= 0 & number <= 4')

export type PerformanceRisk = typeof PerformanceRiskSchema.infer

export const RankSchema = type('number.integer')

export type Rank = typeof RankSchema.infer

export const SavingsOpportunityPercentageSchema = type('number')

export type SavingsOpportunityPercentage = typeof SavingsOpportunityPercentageSchema.infer

export const CurrencySchema = type("'USD' | 'CNY'")

export type Currency = typeof CurrencySchema.infer

export const ValueSchema = type('number')

export type Value = typeof ValueSchema.infer

export const EstimatedMonthlySavingsSchema = type({
  'currency?': type(CurrencySchema).and(
    type('unknown').describe('The currency of the estimated monthly savings.'),
  ),
  'value?': type(ValueSchema).and(
    type('unknown').describe('The value of the estimated monthly savings.'),
  ),
}).describe(
  '<p>Describes the estimated monthly savings amount possible, based on On-Demand instance pricing, by adopting Compute Optimizer recommendations for a given resource.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/compute-optimizer/latest/ug/view-ec2-recommendations.html#ec2-savings-calculation">Estimated monthly savings and savings opportunities</a> in the <i>Compute Optimizer User Guide</i>.</p>',
)

export type EstimatedMonthlySavings = typeof EstimatedMonthlySavingsSchema.infer

export const SavingsOpportunitySchema = type({
  'savingsOpportunityPercentage?': type(SavingsOpportunityPercentageSchema).and(
    type('unknown').describe(
      'The estimated monthly savings possible as a percentage of monthly cost by adopting Compute Optimizer recommendations for a given resource.',
    ),
  ),
  'estimatedMonthlySavings?': type(EstimatedMonthlySavingsSchema).and(
    type('unknown').describe(
      'An object that describes the estimated monthly savings amount possible, based on On-Demand instance pricing, by adopting Compute Optimizer recommendations for a given resource.',
    ),
  ),
}).describe(
  '<p>Describes the savings opportunity for recommendations of a given resource type or for the recommendation option of an individual resource.</p> <p>Savings opportunity represents the estimated monthly savings you can achieve by implementing a given Compute Optimizer recommendation.</p> <important> <p>Savings opportunity data requires that you opt in to Cost Explorer, as well as activate <b>Receive Amazon EC2 resource recommendations</b> in the Cost Explorer preferences page. That creates a connection between Cost Explorer and Compute Optimizer. With this connection, Cost Explorer generates savings estimates considering the price of existing resources, the price of recommended resources, and historical usage data. Estimated monthly savings reflects the projected dollar savings associated with each of the recommendations generated. For more information, see <a href="https://docs.aws.amazon.com/cost-management/latest/userguide/ce-enable.html">Enabling Cost Explorer</a> and <a href="https://docs.aws.amazon.com/cost-management/latest/userguide/ce-rightsizing.html">Optimizing your cost with Rightsizing Recommendations</a> in the <i>Cost Management User Guide</i>.</p> </important>',
)

export type SavingsOpportunity = typeof SavingsOpportunitySchema.infer

export const MigrationEffortSchema = type("'VeryLow' | 'Low' | 'Medium' | 'High'")

export type MigrationEffort = typeof MigrationEffortSchema.infer

export const AutoScalingGroupRecommendationOptionSchema = type({
  'configuration?': type(AutoScalingGroupConfigurationSchema).and(
    type('unknown').describe(
      'An array of objects that describe an Auto Scaling group configuration.',
    ),
  ),
  'projectedUtilizationMetrics?': type(ProjectedUtilizationMetricsSchema).and(
    type('unknown').describe(
      '<p>An array of objects that describe the projected utilization metrics of the Auto Scaling group recommendation option.</p> <note> <p>The <code>Cpu</code> and <code>Memory</code> metrics are the only projected utilization metrics returned. Additionally, the <code>Memory</code> metric is returned only for resources that have the unified CloudWatch agent installed on them. For more information, see <a href="https://docs.aws.amazon.com/compute-optimizer/latest/ug/metrics.html#cw-agent">Enabling Memory Utilization with the CloudWatch Agent</a>.</p> </note>',
    ),
  ),
  'performanceRisk?': type(PerformanceRiskSchema).and(
    type('unknown').describe(
      '<p>The performance risk of the Auto Scaling group configuration recommendation.</p> <p>Performance risk indicates the likelihood of the recommended instance type not meeting the resource needs of your workload. Compute Optimizer calculates an individual performance risk score for each specification of the recommended instance, including CPU, memory, EBS throughput, EBS IOPS, disk throughput, disk IOPS, network throughput, and network PPS. The performance risk of the recommended instance is calculated as the maximum performance risk score across the analyzed resource specifications.</p> <p>The value ranges from <code>0</code> - <code>4</code>, with <code>0</code> meaning that the recommended resource is predicted to always provide enough hardware capability. The higher the performance risk is, the more likely you should validate whether the recommendation will meet the performance requirements of your workload before migrating your resource.</p>',
    ),
  ),
  'rank?': type(RankSchema).and(
    type('unknown').describe(
      '<p>The rank of the Auto Scaling group recommendation option.</p> <p>The top recommendation option is ranked as <code>1</code>.</p>',
    ),
  ),
  'savingsOpportunity?': type(SavingsOpportunitySchema).and(
    type('unknown').describe(
      'An object that describes the savings opportunity for the Auto Scaling group recommendation option. Savings opportunity includes the estimated monthly savings amount and percentage.',
    ),
  ),
  'migrationEffort?': type(MigrationEffortSchema).and(
    type('unknown').describe(
      "<p>The level of effort required to migrate from the current instance type to the recommended instance type.</p> <p>For example, the migration effort is <code>Low</code> if Amazon EMR is the inferred workload type and an Amazon Web Services Graviton instance type is recommended. The migration effort is <code>Medium</code> if a workload type couldn't be inferred but an Amazon Web Services Graviton instance type is recommended. The migration effort is <code>VeryLow</code> if both the current and recommended instance types are of the same CPU architecture.</p>",
    ),
  ),
}).describe('Describes a recommendation option for an Auto Scaling group.')

export type AutoScalingGroupRecommendationOption =
  typeof AutoScalingGroupRecommendationOptionSchema.infer

export const AutoScalingGroupRecommendationOptionsSchema = type(
  AutoScalingGroupRecommendationOptionSchema,
).array()

export type AutoScalingGroupRecommendationOptions =
  typeof AutoScalingGroupRecommendationOptionsSchema.infer

export const LastRefreshTimestampSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type LastRefreshTimestamp = typeof LastRefreshTimestampSchema.infer

export const CurrentPerformanceRiskSchema = type("'VeryLow' | 'Low' | 'Medium' | 'High'")

export type CurrentPerformanceRisk = typeof CurrentPerformanceRiskSchema.infer

export const EnhancedInfrastructureMetricsSchema = type("'Active' | 'Inactive'")

export type EnhancedInfrastructureMetrics = typeof EnhancedInfrastructureMetricsSchema.infer

export const InferredWorkloadTypesPreferenceSchema = type("'Active' | 'Inactive'")

export type InferredWorkloadTypesPreference = typeof InferredWorkloadTypesPreferenceSchema.infer

export const ExternalMetricsSourceSchema = type("'Datadog' | 'Dynatrace' | 'NewRelic' | 'Instana'")

export type ExternalMetricsSource = typeof ExternalMetricsSourceSchema.infer

export const ExternalMetricsPreferenceSchema = type({
  'source?': type(ExternalMetricsSourceSchema).and(
    type('unknown').describe(' Contains the source options for external metrics preferences. '),
  ),
}).describe(' Describes the external metrics preferences for EC2 rightsizing recommendations. ')

export type ExternalMetricsPreference = typeof ExternalMetricsPreferenceSchema.infer

export const EffectiveRecommendationPreferencesSchema = type({
  'cpuVendorArchitectures?': type(CpuVendorArchitecturesSchema).and(
    type('unknown').describe(
      '<p>Describes the CPU vendor and architecture for an instance or Auto Scaling group recommendations.</p> <p>For example, when you specify <code>AWS_ARM64</code> with:</p> <ul> <li> <p>A <a>GetEC2InstanceRecommendations</a> or <a>GetAutoScalingGroupRecommendations</a> request, Compute Optimizer returns recommendations that consist of Graviton2 instance types only.</p> </li> <li> <p>A <a>GetEC2RecommendationProjectedMetrics</a> request, Compute Optimizer returns projected utilization metrics for Graviton2 instance type recommendations only.</p> </li> <li> <p>A <a>ExportEC2InstanceRecommendations</a> or <a>ExportAutoScalingGroupRecommendations</a> request, Compute Optimizer exports recommendations that consist of Graviton2 instance types only.</p> </li> </ul>',
    ),
  ),
  'enhancedInfrastructureMetrics?': type(EnhancedInfrastructureMetricsSchema).and(
    type('unknown').describe(
      '<p>Describes the activation status of the enhanced infrastructure metrics preference.</p> <p>A status of <code>Active</code> confirms that the preference is applied in the latest recommendation refresh, and a status of <code>Inactive</code> confirms that it\'s not yet applied to recommendations.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/compute-optimizer/latest/ug/enhanced-infrastructure-metrics.html">Enhanced infrastructure metrics</a> in the <i>Compute Optimizer User Guide</i>.</p>',
    ),
  ),
  'inferredWorkloadTypes?': type(InferredWorkloadTypesPreferenceSchema).and(
    type('unknown').describe(
      "<p>Describes the activation status of the inferred workload types preference.</p> <p>A status of <code>Active</code> confirms that the preference is applied in the latest recommendation refresh. A status of <code>Inactive</code> confirms that it's not yet applied to recommendations.</p>",
    ),
  ),
  'externalMetricsPreference?': type(ExternalMetricsPreferenceSchema).and(
    type('unknown').describe(
      "<p> An object that describes the external metrics recommendation preference. </p> <p> If the preference is applied in the latest recommendation refresh, an object with a valid <code>source</code> value appears in the response. If the preference isn't applied to the recommendations already, then this object doesn't appear in the response. </p>",
    ),
  ),
}).describe('Describes the effective recommendation preferences for a resource.')

export type EffectiveRecommendationPreferences =
  typeof EffectiveRecommendationPreferencesSchema.infer

export const InferredWorkloadTypeSchema = type(
  "'AmazonEmr' | 'ApacheCassandra' | 'ApacheHadoop' | 'Memcached' | 'Nginx' | 'PostgreSql' | 'Redis' | 'Kafka'",
)

export type InferredWorkloadType = typeof InferredWorkloadTypeSchema.infer

export const InferredWorkloadTypesSchema = type(InferredWorkloadTypeSchema).array()

export type InferredWorkloadTypes = typeof InferredWorkloadTypesSchema.infer

export const AutoScalingGroupRecommendationSchema = type({
  'accountId?': type(AccountIdSchema).and(
    type('unknown').describe('The Amazon Web Services account ID of the Auto Scaling group.'),
  ),
  'autoScalingGroupArn?': type(AutoScalingGroupArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the Auto Scaling group.'),
  ),
  'autoScalingGroupName?': type(AutoScalingGroupNameSchema).and(
    type('unknown').describe('The name of the Auto Scaling group.'),
  ),
  'finding?': type(FindingSchema).and(
    type('unknown').describe(
      '<p>The finding classification of the Auto Scaling group.</p> <p>Findings for Auto Scaling groups include:</p> <ul> <li> <p> <b> <code>NotOptimized</code> </b>—An Auto Scaling group is considered not optimized when Compute Optimizer identifies a recommendation that can provide better performance for your workload.</p> </li> <li> <p> <b> <code>Optimized</code> </b>—An Auto Scaling group is considered optimized when Compute Optimizer determines that the group is correctly provisioned to run your workload based on the chosen instance type. For optimized resources, Compute Optimizer might recommend a new generation instance type.</p> </li> </ul>',
    ),
  ),
  'utilizationMetrics?': type(UtilizationMetricsSchema).and(
    type('unknown').describe(
      'An array of objects that describe the utilization metrics of the Auto Scaling group.',
    ),
  ),
  'lookBackPeriodInDays?': type(LookBackPeriodInDaysSchema).and(
    type('unknown').describe(
      'The number of days for which utilization metrics were analyzed for the Auto Scaling group.',
    ),
  ),
  'currentConfiguration?': type(AutoScalingGroupConfigurationSchema).and(
    type('unknown').describe(
      'An array of objects that describe the current configuration of the Auto Scaling group.',
    ),
  ),
  'recommendationOptions?': type(AutoScalingGroupRecommendationOptionsSchema).and(
    type('unknown').describe(
      'An array of objects that describe the recommendation options for the Auto Scaling group.',
    ),
  ),
  'lastRefreshTimestamp?': type(LastRefreshTimestampSchema).and(
    type('unknown').describe(
      'The timestamp of when the Auto Scaling group recommendation was last generated.',
    ),
  ),
  'currentPerformanceRisk?': type(CurrentPerformanceRiskSchema).and(
    type('unknown').describe(
      'The risk of the current Auto Scaling group not meeting the performance needs of its workloads. The higher the risk, the more likely the current Auto Scaling group configuration has insufficient capacity and cannot meet workload requirements.',
    ),
  ),
  'effectiveRecommendationPreferences?': type(EffectiveRecommendationPreferencesSchema).and(
    type('unknown').describe(
      'An object that describes the effective recommendation preferences for the Auto Scaling group.',
    ),
  ),
  'inferredWorkloadTypes?': type(InferredWorkloadTypesSchema).and(
    type('unknown').describe(
      '<p>The applications that might be running on the instances in the Auto Scaling group as inferred by Compute Optimizer.</p> <p>Compute Optimizer can infer if one of the following applications might be running on the instances:</p> <ul> <li> <p> <code>AmazonEmr</code> - Infers that Amazon EMR might be running on the instances.</p> </li> <li> <p> <code>ApacheCassandra</code> - Infers that Apache Cassandra might be running on the instances.</p> </li> <li> <p> <code>ApacheHadoop</code> - Infers that Apache Hadoop might be running on the instances.</p> </li> <li> <p> <code>Memcached</code> - Infers that Memcached might be running on the instances.</p> </li> <li> <p> <code>NGINX</code> - Infers that NGINX might be running on the instances.</p> </li> <li> <p> <code>PostgreSql</code> - Infers that PostgreSQL might be running on the instances.</p> </li> <li> <p> <code>Redis</code> - Infers that Redis might be running on the instances.</p> </li> </ul>',
    ),
  ),
}).describe('Describes an Auto Scaling group recommendation.')

export type AutoScalingGroupRecommendation = typeof AutoScalingGroupRecommendationSchema.infer

export const AutoScalingGroupRecommendationsSchema = type(
  AutoScalingGroupRecommendationSchema,
).array()

export type AutoScalingGroupRecommendations = typeof AutoScalingGroupRecommendationsSchema.infer

export const IdentifierSchema = type('string')

export type Identifier = typeof IdentifierSchema.infer

export const CodeSchema = type('string')

export type Code = typeof CodeSchema.infer

export const MessageSchema = type('string')

export type Message = typeof MessageSchema.infer

export const GetRecommendationErrorSchema = type({
  'identifier?': type(IdentifierSchema).and(type('unknown').describe('The ID of the error.')),
  'code?': type(CodeSchema).and(type('unknown').describe('The error code.')),
  'message?': type(MessageSchema).and(
    type('unknown').describe('The message, or reason, for the error.'),
  ),
}).describe(
  '<p>Describes an error experienced when getting recommendations.</p> <p>For example, an error is returned if you request recommendations for an unsupported Auto Scaling group, or if you request recommendations for an instance of an unsupported instance family.</p>',
)

export type GetRecommendationError = typeof GetRecommendationErrorSchema.infer

export const GetRecommendationErrorsSchema = type(GetRecommendationErrorSchema).array()

export type GetRecommendationErrors = typeof GetRecommendationErrorsSchema.infer

export const GetAutoScalingGroupRecommendationsResponseSchema = type({
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      '<p>The token to use to advance to the next page of Auto Scaling group recommendations.</p> <p>This value is null when there are no more pages of Auto Scaling group recommendations to return.</p>',
    ),
  ),
  'autoScalingGroupRecommendations?': type(AutoScalingGroupRecommendationsSchema).and(
    type('unknown').describe(
      'An array of objects that describe Auto Scaling group recommendations.',
    ),
  ),
  'errors?': type(GetRecommendationErrorsSchema).and(
    type('unknown').describe(
      '<p>An array of objects that describe errors of the request.</p> <p>For example, an error is returned if you request recommendations for an unsupported Auto Scaling group.</p>',
    ),
  ),
})

export type GetAutoScalingGroupRecommendationsResponse =
  typeof GetAutoScalingGroupRecommendationsResponseSchema.infer

export const AutoScalingGroupArnsSchema = type(AutoScalingGroupArnSchema).array()

export type AutoScalingGroupArns = typeof AutoScalingGroupArnsSchema.infer

export const GetAutoScalingGroupRecommendationsRequestSchema = type({
  'accountIds?': type(AccountIdsSchema).and(
    type('unknown').describe(
      '<p>The ID of the Amazon Web Services account for which to return Auto Scaling group recommendations.</p> <p>If your account is the management account of an organization, use this parameter to specify the member account for which you want to return Auto Scaling group recommendations.</p> <p>Only one account ID can be specified per request.</p>',
    ),
  ),
  'autoScalingGroupArns?': type(AutoScalingGroupArnsSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the Auto Scaling groups for which to return recommendations.',
    ),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The token to advance to the next page of Auto Scaling group recommendations.',
    ),
  ),
  'maxResults?': type(MaxResultsSchema).and(
    type('unknown').describe(
      '<p>The maximum number of Auto Scaling group recommendations to return with a single request.</p> <p>To retrieve the remaining results, make another request with the returned <code>nextToken</code> value.</p>',
    ),
  ),
  'filters?': type(FiltersSchema).and(
    type('unknown').describe(
      'An array of objects to specify a filter that returns a more specific list of Auto Scaling group recommendations.',
    ),
  ),
  'recommendationPreferences?': type(RecommendationPreferencesSchema).and(
    type('unknown').describe(
      'An object to specify the preferences for the Auto Scaling group recommendations to return in the response.',
    ),
  ),
})

export type GetAutoScalingGroupRecommendationsRequest =
  typeof GetAutoScalingGroupRecommendationsRequestSchema.infer

export const VolumeArnSchema = type('string')

export type VolumeArn = typeof VolumeArnSchema.infer

export const VolumeTypeSchema = type('string')

export type VolumeType = typeof VolumeTypeSchema.infer

export const VolumeSizeSchema = type('number.integer')

export type VolumeSize = typeof VolumeSizeSchema.infer

export const VolumeBaselineIOPSSchema = type('number.integer')

export type VolumeBaselineIOPS = typeof VolumeBaselineIOPSSchema.infer

export const VolumeBurstIOPSSchema = type('number.integer')

export type VolumeBurstIOPS = typeof VolumeBurstIOPSSchema.infer

export const VolumeBaselineThroughputSchema = type('number.integer')

export type VolumeBaselineThroughput = typeof VolumeBaselineThroughputSchema.infer

export const VolumeBurstThroughputSchema = type('number.integer')

export type VolumeBurstThroughput = typeof VolumeBurstThroughputSchema.infer

export const RootVolumeSchema = type('boolean')

export type RootVolume = typeof RootVolumeSchema.infer

export const VolumeConfigurationSchema = type({
  'volumeType?': type(VolumeTypeSchema).and(
    type('unknown').describe(
      '<p>The volume type.</p> <p>This can be <code>gp2</code> for General Purpose SSD, <code>io1</code> or <code>io2</code> for Provisioned IOPS SSD, <code>st1</code> for Throughput Optimized HDD, <code>sc1</code> for Cold HDD, or <code>standard</code> for Magnetic volumes.</p>',
    ),
  ),
  'volumeSize?': type(VolumeSizeSchema).and(
    type('unknown').describe('The size of the volume, in GiB.'),
  ),
  'volumeBaselineIOPS?': type(VolumeBaselineIOPSSchema).and(
    type('unknown').describe('The baseline IOPS of the volume.'),
  ),
  'volumeBurstIOPS?': type(VolumeBurstIOPSSchema).and(
    type('unknown').describe('The burst IOPS of the volume.'),
  ),
  'volumeBaselineThroughput?': type(VolumeBaselineThroughputSchema).and(
    type('unknown').describe('The baseline throughput of the volume.'),
  ),
  'volumeBurstThroughput?': type(VolumeBurstThroughputSchema).and(
    type('unknown').describe('The burst throughput of the volume.'),
  ),
  'rootVolume?': type(RootVolumeSchema).and(
    type('unknown').describe(' Contains the image used to boot the instance during launch. '),
  ),
}).describe('Describes the configuration of an Amazon Elastic Block Store (Amazon EBS) volume.')

export type VolumeConfiguration = typeof VolumeConfigurationSchema.infer

export const EBSFindingSchema = type("'Optimized' | 'NotOptimized'")

export type EBSFinding = typeof EBSFindingSchema.infer

export const EBSMetricNameSchema = type(
  "'VolumeReadOpsPerSecond' | 'VolumeWriteOpsPerSecond' | 'VolumeReadBytesPerSecond' | 'VolumeWriteBytesPerSecond'",
)

export type EBSMetricName = typeof EBSMetricNameSchema.infer

export const EBSUtilizationMetricSchema = type({
  'name?': type(EBSMetricNameSchema).and(
    type('unknown').describe(
      '<p>The name of the utilization metric.</p> <p>The following utilization metrics are available:</p> <ul> <li> <p> <code>VolumeReadOpsPerSecond</code> - The completed read operations per second from the volume in a specified period of time.</p> <p>Unit: Count</p> </li> <li> <p> <code>VolumeWriteOpsPerSecond</code> - The completed write operations per second to the volume in a specified period of time.</p> <p>Unit: Count</p> </li> <li> <p> <code>VolumeReadBytesPerSecond</code> - The bytes read per second from the volume in a specified period of time.</p> <p>Unit: Bytes</p> </li> <li> <p> <code>VolumeWriteBytesPerSecond</code> - The bytes written to the volume in a specified period of time.</p> <p>Unit: Bytes</p> </li> </ul>',
    ),
  ),
  'statistic?': type(MetricStatisticSchema).and(
    type('unknown').describe(
      '<p>The statistic of the utilization metric.</p> <p>The Compute Optimizer API, Command Line Interface (CLI), and SDKs return utilization metrics using only the <code>Maximum</code> statistic, which is the highest value observed during the specified period.</p> <p>The Compute Optimizer console displays graphs for some utilization metrics using the <code>Average</code> statistic, which is the value of <code>Sum</code> / <code>SampleCount</code> during the specified period. For more information, see <a href="https://docs.aws.amazon.com/compute-optimizer/latest/ug/viewing-recommendations.html">Viewing resource recommendations</a> in the <i>Compute Optimizer User Guide</i>. You can also get averaged utilization metric data for your resources using Amazon CloudWatch. For more information, see the <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/WhatIsCloudWatch.html">Amazon CloudWatch User Guide</a>.</p>',
    ),
  ),
  'value?': type(MetricValueSchema).and(
    type('unknown').describe('The value of the utilization metric.'),
  ),
}).describe(
  '<p>Describes a utilization metric of an Amazon Elastic Block Store (Amazon EBS) volume.</p> <p>Compare the utilization metric data of your resource against its projected utilization metric data to determine the performance difference between your current resource and the recommended option.</p>',
)

export type EBSUtilizationMetric = typeof EBSUtilizationMetricSchema.infer

export const EBSUtilizationMetricsSchema = type(EBSUtilizationMetricSchema).array()

export type EBSUtilizationMetrics = typeof EBSUtilizationMetricsSchema.infer

export const VolumeRecommendationOptionSchema = type({
  'configuration?': type(VolumeConfigurationSchema).and(
    type('unknown').describe('An array of objects that describe a volume configuration.'),
  ),
  'performanceRisk?': type(PerformanceRiskSchema).and(
    type('unknown').describe(
      '<p>The performance risk of the volume recommendation option.</p> <p>Performance risk is the likelihood of the recommended volume type meeting the performance requirement of your workload.</p> <p>The value ranges from <code>0</code> - <code>4</code>, with <code>0</code> meaning that the recommended resource is predicted to always provide enough hardware capability. The higher the performance risk is, the more likely you should validate whether the recommendation will meet the performance requirements of your workload before migrating your resource.</p>',
    ),
  ),
  'rank?': type(RankSchema).and(
    type('unknown').describe(
      '<p>The rank of the volume recommendation option.</p> <p>The top recommendation option is ranked as <code>1</code>.</p>',
    ),
  ),
  'savingsOpportunity?': type(SavingsOpportunitySchema).and(
    type('unknown').describe(
      'An object that describes the savings opportunity for the EBS volume recommendation option. Savings opportunity includes the estimated monthly savings amount and percentage.',
    ),
  ),
}).describe(
  'Describes a recommendation option for an Amazon Elastic Block Store (Amazon EBS) instance.',
)

export type VolumeRecommendationOption = typeof VolumeRecommendationOptionSchema.infer

export const VolumeRecommendationOptionsSchema = type(VolumeRecommendationOptionSchema).array()

export type VolumeRecommendationOptions = typeof VolumeRecommendationOptionsSchema.infer

export const VolumeRecommendationSchema = type({
  'volumeArn?': type(VolumeArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the current volume.'),
  ),
  'accountId?': type(AccountIdSchema).and(
    type('unknown').describe('The Amazon Web Services account ID of the volume.'),
  ),
  'currentConfiguration?': type(VolumeConfigurationSchema).and(
    type('unknown').describe(
      'An array of objects that describe the current configuration of the volume.',
    ),
  ),
  'finding?': type(EBSFindingSchema).and(
    type('unknown').describe(
      '<p>The finding classification of the volume.</p> <p>Findings for volumes include:</p> <ul> <li> <p> <b> <code>NotOptimized</code> </b>—A volume is considered not optimized when Compute Optimizer identifies a recommendation that can provide better performance for your workload.</p> </li> <li> <p> <b> <code>Optimized</code> </b>—An volume is considered optimized when Compute Optimizer determines that the volume is correctly provisioned to run your workload based on the chosen volume type. For optimized resources, Compute Optimizer might recommend a new generation volume type.</p> </li> </ul>',
    ),
  ),
  'utilizationMetrics?': type(EBSUtilizationMetricsSchema).and(
    type('unknown').describe(
      'An array of objects that describe the utilization metrics of the volume.',
    ),
  ),
  'lookBackPeriodInDays?': type(LookBackPeriodInDaysSchema).and(
    type('unknown').describe(
      'The number of days for which utilization metrics were analyzed for the volume.',
    ),
  ),
  'volumeRecommendationOptions?': type(VolumeRecommendationOptionsSchema).and(
    type('unknown').describe(
      'An array of objects that describe the recommendation options for the volume.',
    ),
  ),
  'lastRefreshTimestamp?': type(LastRefreshTimestampSchema).and(
    type('unknown').describe('The timestamp of when the volume recommendation was last generated.'),
  ),
  'currentPerformanceRisk?': type(CurrentPerformanceRiskSchema).and(
    type('unknown').describe(
      "The risk of the current EBS volume not meeting the performance needs of its workloads. The higher the risk, the more likely the current EBS volume doesn't have sufficient capacity.",
    ),
  ),
}).describe('Describes an Amazon Elastic Block Store (Amazon EBS) volume recommendation.')

export type VolumeRecommendation = typeof VolumeRecommendationSchema.infer

export const VolumeRecommendationsSchema = type(VolumeRecommendationSchema).array()

export type VolumeRecommendations = typeof VolumeRecommendationsSchema.infer

export const GetEBSVolumeRecommendationsResponseSchema = type({
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      '<p>The token to use to advance to the next page of volume recommendations.</p> <p>This value is null when there are no more pages of volume recommendations to return.</p>',
    ),
  ),
  'volumeRecommendations?': type(VolumeRecommendationsSchema).and(
    type('unknown').describe('An array of objects that describe volume recommendations.'),
  ),
  'errors?': type(GetRecommendationErrorsSchema).and(
    type('unknown').describe(
      '<p>An array of objects that describe errors of the request.</p> <p>For example, an error is returned if you request recommendations for an unsupported volume.</p>',
    ),
  ),
})

export type GetEBSVolumeRecommendationsResponse =
  typeof GetEBSVolumeRecommendationsResponseSchema.infer

export const VolumeArnsSchema = type(VolumeArnSchema).array()

export type VolumeArns = typeof VolumeArnsSchema.infer

export const GetEBSVolumeRecommendationsRequestSchema = type({
  'volumeArns?': type(VolumeArnsSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the volumes for which to return recommendations.',
    ),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe('The token to advance to the next page of volume recommendations.'),
  ),
  'maxResults?': type(MaxResultsSchema).and(
    type('unknown').describe(
      '<p>The maximum number of volume recommendations to return with a single request.</p> <p>To retrieve the remaining results, make another request with the returned <code>nextToken</code> value.</p>',
    ),
  ),
  'filters?': type(EBSFiltersSchema).and(
    type('unknown').describe(
      'An array of objects to specify a filter that returns a more specific list of volume recommendations.',
    ),
  ),
  'accountIds?': type(AccountIdsSchema).and(
    type('unknown').describe(
      '<p>The ID of the Amazon Web Services account for which to return volume recommendations.</p> <p>If your account is the management account of an organization, use this parameter to specify the member account for which you want to return volume recommendations.</p> <p>Only one account ID can be specified per request.</p>',
    ),
  ),
})

export type GetEBSVolumeRecommendationsRequest =
  typeof GetEBSVolumeRecommendationsRequestSchema.infer

export const InstanceArnSchema = type('string')

export type InstanceArn = typeof InstanceArnSchema.infer

export const InstanceNameSchema = type('string')

export type InstanceName = typeof InstanceNameSchema.infer

export const CurrentInstanceTypeSchema = type('string')

export type CurrentInstanceType = typeof CurrentInstanceTypeSchema.infer

export const InstanceRecommendationFindingReasonCodeSchema = type(
  "'CPUOverprovisioned' | 'CPUUnderprovisioned' | 'MemoryOverprovisioned' | 'MemoryUnderprovisioned' | 'EBSThroughputOverprovisioned' | 'EBSThroughputUnderprovisioned' | 'EBSIOPSOverprovisioned' | 'EBSIOPSUnderprovisioned' | 'NetworkBandwidthOverprovisioned' | 'NetworkBandwidthUnderprovisioned' | 'NetworkPPSOverprovisioned' | 'NetworkPPSUnderprovisioned' | 'DiskIOPSOverprovisioned' | 'DiskIOPSUnderprovisioned' | 'DiskThroughputOverprovisioned' | 'DiskThroughputUnderprovisioned'",
)

export type InstanceRecommendationFindingReasonCode =
  typeof InstanceRecommendationFindingReasonCodeSchema.infer

export const InstanceRecommendationFindingReasonCodesSchema = type(
  InstanceRecommendationFindingReasonCodeSchema,
).array()

export type InstanceRecommendationFindingReasonCodes =
  typeof InstanceRecommendationFindingReasonCodesSchema.infer

export const PlatformDifferenceSchema = type(
  "'Hypervisor' | 'NetworkInterface' | 'StorageInterface' | 'InstanceStoreAvailability' | 'VirtualizationType' | 'Architecture'",
)

export type PlatformDifference = typeof PlatformDifferenceSchema.infer

export const PlatformDifferencesSchema = type(PlatformDifferenceSchema).array()

export type PlatformDifferences = typeof PlatformDifferencesSchema.infer

export const InstanceRecommendationOptionSchema = type({
  'instanceType?': type(InstanceTypeSchema).and(
    type('unknown').describe('The instance type of the instance recommendation.'),
  ),
  'projectedUtilizationMetrics?': type(ProjectedUtilizationMetricsSchema).and(
    type('unknown').describe(
      '<p>An array of objects that describe the projected utilization metrics of the instance recommendation option.</p> <note> <p>The <code>Cpu</code> and <code>Memory</code> metrics are the only projected utilization metrics returned. Additionally, the <code>Memory</code> metric is returned only for resources that have the unified CloudWatch agent installed on them. For more information, see <a href="https://docs.aws.amazon.com/compute-optimizer/latest/ug/metrics.html#cw-agent">Enabling Memory Utilization with the CloudWatch Agent</a>.</p> </note>',
    ),
  ),
  'platformDifferences?': type(PlatformDifferencesSchema).and(
    type('unknown').describe(
      '<p>Describes the configuration differences between the current instance and the recommended instance type. You should consider the configuration differences before migrating your workloads from the current instance to the recommended instance type. The <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-instance-resize.html">Change the instance type guide for Linux</a> and <a href="https://docs.aws.amazon.com/AWSEC2/latest/WindowsGuide/ec2-instance-resize.html">Change the instance type guide for Windows</a> provide general guidance for getting started with an instance migration.</p> <p>Platform differences include:</p> <ul> <li> <p> <b> <code>Hypervisor</code> </b> — The hypervisor of the recommended instance type is different than that of the current instance. For example, the recommended instance type uses a Nitro hypervisor and the current instance uses a Xen hypervisor. The differences that you should consider between these hypervisors are covered in the <a href="http://aws.amazon.com/ec2/faqs/#Nitro_Hypervisor">Nitro Hypervisor</a> section of the Amazon EC2 frequently asked questions. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/instance-types.html#ec2-nitro-instances">Instances built on the Nitro System</a> in the <i>Amazon EC2 User Guide for Linux</i>, or <a href="https://docs.aws.amazon.com/AWSEC2/latest/WindowsGuide/instance-types.html#ec2-nitro-instances">Instances built on the Nitro System</a> in the <i>Amazon EC2 User Guide for Windows</i>.</p> </li> <li> <p> <b> <code>NetworkInterface</code> </b> — The network interface of the recommended instance type is different than that of the current instance. For example, the recommended instance type supports enhanced networking and the current instance might not. To enable enhanced networking for the recommended instance type, you must install the Elastic Network Adapter (ENA) driver or the Intel 82599 Virtual Function driver. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/instance-types.html#instance-networking-storage">Networking and storage features</a> and <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/enhanced-networking.html">Enhanced networking on Linux</a> in the <i>Amazon EC2 User Guide for Linux</i>, or <a href="https://docs.aws.amazon.com/AWSEC2/latest/WindowsGuide/instance-types.html#instance-networking-storage">Networking and storage features</a> and <a href="https://docs.aws.amazon.com/AWSEC2/latest/WindowsGuide/enhanced-networking.html">Enhanced networking on Windows</a> in the <i>Amazon EC2 User Guide for Windows</i>.</p> </li> <li> <p> <b> <code>StorageInterface</code> </b> — The storage interface of the recommended instance type is different than that of the current instance. For example, the recommended instance type uses an NVMe storage interface and the current instance does not. To access NVMe volumes for the recommended instance type, you will need to install or upgrade the NVMe driver. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/instance-types.html#instance-networking-storage">Networking and storage features</a> and <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/nvme-ebs-volumes.html">Amazon EBS and NVMe on Linux instances</a> in the <i>Amazon EC2 User Guide for Linux</i>, or <a href="https://docs.aws.amazon.com/AWSEC2/latest/WindowsGuide/instance-types.html#instance-networking-storage">Networking and storage features</a> and <a href="https://docs.aws.amazon.com/AWSEC2/latest/WindowsGuide/nvme-ebs-volumes.html">Amazon EBS and NVMe on Windows instances</a> in the <i>Amazon EC2 User Guide for Windows</i>.</p> </li> <li> <p> <b> <code>InstanceStoreAvailability</code> </b> — The recommended instance type does not support instance store volumes and the current instance does. Before migrating, you might need to back up the data on your instance store volumes if you want to preserve them. For more information, see <a href="https://aws.amazon.com/premiumsupport/knowledge-center/back-up-instance-store-ebs/">How do I back up an instance store volume on my Amazon EC2 instance to Amazon EBS?</a> in the <i>Amazon Web Services Premium Support Knowledge Base</i>. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/instance-types.html#instance-networking-storage">Networking and storage features</a> and <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/InstanceStorage.html">Amazon EC2 instance store</a> in the <i>Amazon EC2 User Guide for Linux</i>, or see <a href="https://docs.aws.amazon.com/AWSEC2/latest/WindowsGuide/instance-types.html#instance-networking-storage">Networking and storage features</a> and <a href="https://docs.aws.amazon.com/AWSEC2/latest/WindowsGuide/InstanceStorage.html">Amazon EC2 instance store</a> in the <i>Amazon EC2 User Guide for Windows</i>.</p> </li> <li> <p> <b> <code>VirtualizationType</code> </b> — The recommended instance type uses the hardware virtual machine (HVM) virtualization type and the current instance uses the paravirtual (PV) virtualization type. For more information about the differences between these virtualization types, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/virtualization_types.html">Linux AMI virtualization types</a> in the <i>Amazon EC2 User Guide for Linux</i>, or <a href="https://docs.aws.amazon.com/AWSEC2/latest/WindowsGuide/windows-ami-version-history.html#virtualization-types">Windows AMI virtualization types</a> in the <i>Amazon EC2 User Guide for Windows</i>.</p> </li> <li> <p> <b> <code>Architecture</code> </b> — The CPU architecture between the recommended instance type and the current instance is different. For example, the recommended instance type might use an Arm CPU architecture and the current instance type might use a different one, such as x86. Before migrating, you should consider recompiling the software on your instance for the new architecture. Alternatively, you might switch to an Amazon Machine Image (AMI) that supports the new architecture. For more information about the CPU architecture for each instance type, see <a href="http://aws.amazon.com/ec2/instance-types/">Amazon EC2 Instance Types</a>.</p> </li> </ul>',
    ),
  ),
  'performanceRisk?': type(PerformanceRiskSchema).and(
    type('unknown').describe(
      '<p>The performance risk of the instance recommendation option.</p> <p>Performance risk indicates the likelihood of the recommended instance type not meeting the resource needs of your workload. Compute Optimizer calculates an individual performance risk score for each specification of the recommended instance, including CPU, memory, EBS throughput, EBS IOPS, disk throughput, disk IOPS, network throughput, and network PPS. The performance risk of the recommended instance is calculated as the maximum performance risk score across the analyzed resource specifications.</p> <p>The value ranges from <code>0</code> - <code>4</code>, with <code>0</code> meaning that the recommended resource is predicted to always provide enough hardware capability. The higher the performance risk is, the more likely you should validate whether the recommendation will meet the performance requirements of your workload before migrating your resource.</p>',
    ),
  ),
  'rank?': type(RankSchema).and(
    type('unknown').describe(
      '<p>The rank of the instance recommendation option.</p> <p>The top recommendation option is ranked as <code>1</code>.</p>',
    ),
  ),
  'savingsOpportunity?': type(SavingsOpportunitySchema).and(
    type('unknown').describe(
      'An object that describes the savings opportunity for the instance recommendation option. Savings opportunity includes the estimated monthly savings amount and percentage.',
    ),
  ),
  'migrationEffort?': type(MigrationEffortSchema).and(
    type('unknown').describe(
      "<p>The level of effort required to migrate from the current instance type to the recommended instance type.</p> <p>For example, the migration effort is <code>Low</code> if Amazon EMR is the inferred workload type and an Amazon Web Services Graviton instance type is recommended. The migration effort is <code>Medium</code> if a workload type couldn't be inferred but an Amazon Web Services Graviton instance type is recommended. The migration effort is <code>VeryLow</code> if both the current and recommended instance types are of the same CPU architecture.</p>",
    ),
  ),
}).describe('Describes a recommendation option for an Amazon EC2 instance.')

export type InstanceRecommendationOption = typeof InstanceRecommendationOptionSchema.infer

export const RecommendationOptionsSchema = type(InstanceRecommendationOptionSchema).array()

export type RecommendationOptions = typeof RecommendationOptionsSchema.infer

export const RecommendationSourceArnSchema = type('string')

export type RecommendationSourceArn = typeof RecommendationSourceArnSchema.infer

export const RecommendationSourceTypeSchema = type(
  "'Ec2Instance' | 'AutoScalingGroup' | 'EbsVolume' | 'LambdaFunction' | 'EcsService'",
)

export type RecommendationSourceType = typeof RecommendationSourceTypeSchema.infer

export const RecommendationSourceSchema = type({
  'recommendationSourceArn?': type(RecommendationSourceArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the recommendation source.'),
  ),
  'recommendationSourceType?': type(RecommendationSourceTypeSchema).and(
    type('unknown').describe('The resource type of the recommendation source.'),
  ),
}).describe(
  'Describes the source of a recommendation, such as an Amazon EC2 instance or Auto Scaling group.',
)

export type RecommendationSource = typeof RecommendationSourceSchema.infer

export const RecommendationSourcesSchema = type(RecommendationSourceSchema).array()

export type RecommendationSources = typeof RecommendationSourcesSchema.infer

export const InstanceStateSchema = type(
  "'pending' | 'running' | 'shutting-down' | 'terminated' | 'stopping' | 'stopped'",
)

export type InstanceState = typeof InstanceStateSchema.infer

export const InstanceRecommendationSchema = type({
  'instanceArn?': type(InstanceArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the current instance.'),
  ),
  'accountId?': type(AccountIdSchema).and(
    type('unknown').describe('The Amazon Web Services account ID of the instance.'),
  ),
  'instanceName?': type(InstanceNameSchema).and(
    type('unknown').describe('The name of the current instance.'),
  ),
  'currentInstanceType?': type(CurrentInstanceTypeSchema).and(
    type('unknown').describe('The instance type of the current instance.'),
  ),
  'finding?': type(FindingSchema).and(
    type('unknown').describe(
      '<p>The finding classification of the instance.</p> <p>Findings for instances include:</p> <ul> <li> <p> <b> <code>Underprovisioned</code> </b>—An instance is considered under-provisioned when at least one specification of your instance, such as CPU, memory, or network, does not meet the performance requirements of your workload. Under-provisioned instances may lead to poor application performance.</p> </li> <li> <p> <b> <code>Overprovisioned</code> </b>—An instance is considered over-provisioned when at least one specification of your instance, such as CPU, memory, or network, can be sized down while still meeting the performance requirements of your workload, and no specification is under-provisioned. Over-provisioned instances may lead to unnecessary infrastructure cost.</p> </li> <li> <p> <b> <code>Optimized</code> </b>—An instance is considered optimized when all specifications of your instance, such as CPU, memory, and network, meet the performance requirements of your workload and is not over provisioned. For optimized resources, Compute Optimizer might recommend a new generation instance type.</p> </li> </ul>',
    ),
  ),
  'findingReasonCodes?': type(InstanceRecommendationFindingReasonCodesSchema).and(
    type('unknown').describe(
      "<p>The reason for the finding classification of the instance.</p> <p>Finding reason codes for instances include:</p> <ul> <li> <p> <b> <code>CPUOverprovisioned</code> </b> — The instance’s CPU configuration can be sized down while still meeting the performance requirements of your workload. This is identified by analyzing the <code>CPUUtilization</code> metric of the current instance during the look-back period.</p> </li> <li> <p> <b> <code>CPUUnderprovisioned</code> </b> — The instance’s CPU configuration doesn't meet the performance requirements of your workload and there is an alternative instance type that provides better CPU performance. This is identified by analyzing the <code>CPUUtilization</code> metric of the current instance during the look-back period.</p> </li> <li> <p> <b> <code>MemoryOverprovisioned</code> </b> — The instance’s memory configuration can be sized down while still meeting the performance requirements of your workload. This is identified by analyzing the memory utilization metric of the current instance during the look-back period.</p> </li> <li> <p> <b> <code>MemoryUnderprovisioned</code> </b> — The instance’s memory configuration doesn't meet the performance requirements of your workload and there is an alternative instance type that provides better memory performance. This is identified by analyzing the memory utilization metric of the current instance during the look-back period.</p> <note> <p>Memory utilization is analyzed only for resources that have the unified CloudWatch agent installed on them. For more information, see <a href=\"https://docs.aws.amazon.com/compute-optimizer/latest/ug/metrics.html#cw-agent\">Enabling memory utilization with the Amazon CloudWatch Agent</a> in the <i>Compute Optimizer User Guide</i>. On Linux instances, Compute Optimizer analyses the <code>mem_used_percent</code> metric in the <code>CWAgent</code> namespace, or the legacy <code>MemoryUtilization</code> metric in the <code>System/Linux</code> namespace. On Windows instances, Compute Optimizer analyses the <code>Memory % Committed Bytes In Use</code> metric in the <code>CWAgent</code> namespace.</p> </note> </li> <li> <p> <b> <code>EBSThroughputOverprovisioned</code> </b> — The instance’s EBS throughput configuration can be sized down while still meeting the performance requirements of your workload. This is identified by analyzing the <code>VolumeReadBytes</code> and <code>VolumeWriteBytes</code> metrics of EBS volumes attached to the current instance during the look-back period.</p> </li> <li> <p> <b> <code>EBSThroughputUnderprovisioned</code> </b> — The instance’s EBS throughput configuration doesn't meet the performance requirements of your workload and there is an alternative instance type that provides better EBS throughput performance. This is identified by analyzing the <code>VolumeReadBytes</code> and <code>VolumeWriteBytes</code>&gt; metrics of EBS volumes attached to the current instance during the look-back period.</p> </li> <li> <p> <b> <code>EBSIOPSOverprovisioned</code> </b> — The instance’s EBS IOPS configuration can be sized down while still meeting the performance requirements of your workload. This is identified by analyzing the <code>VolumeReadOps</code> and <code>VolumeWriteOps</code> metric of EBS volumes attached to the current instance during the look-back period.</p> </li> <li> <p> <b> <code>EBSIOPSUnderprovisioned</code> </b> — The instance’s EBS IOPS configuration doesn't meet the performance requirements of your workload and there is an alternative instance type that provides better EBS IOPS performance. This is identified by analyzing the <code>VolumeReadOps</code> and <code>VolumeWriteOps</code> metric of EBS volumes attached to the current instance during the look-back period.</p> </li> <li> <p> <b> <code>NetworkBandwidthOverprovisioned</code> </b> — The instance’s network bandwidth configuration can be sized down while still meeting the performance requirements of your workload. This is identified by analyzing the <code>NetworkIn</code> and <code>NetworkOut</code> metrics of the current instance during the look-back period.</p> </li> <li> <p> <b> <code>NetworkBandwidthUnderprovisioned</code> </b> — The instance’s network bandwidth configuration doesn't meet the performance requirements of your workload and there is an alternative instance type that provides better network bandwidth performance. This is identified by analyzing the <code>NetworkIn</code> and <code>NetworkOut</code> metrics of the current instance during the look-back period. This finding reason happens when the <code>NetworkIn</code> or <code>NetworkOut</code> performance of an instance is impacted.</p> </li> <li> <p> <b> <code>NetworkPPSOverprovisioned</code> </b> — The instance’s network PPS (packets per second) configuration can be sized down while still meeting the performance requirements of your workload. This is identified by analyzing the <code>NetworkPacketsIn</code> and <code>NetworkPacketsIn</code> metrics of the current instance during the look-back period.</p> </li> <li> <p> <b> <code>NetworkPPSUnderprovisioned</code> </b> — The instance’s network PPS (packets per second) configuration doesn't meet the performance requirements of your workload and there is an alternative instance type that provides better network PPS performance. This is identified by analyzing the <code>NetworkPacketsIn</code> and <code>NetworkPacketsIn</code> metrics of the current instance during the look-back period.</p> </li> <li> <p> <b> <code>DiskIOPSOverprovisioned</code> </b> — The instance’s disk IOPS configuration can be sized down while still meeting the performance requirements of your workload. This is identified by analyzing the <code>DiskReadOps</code> and <code>DiskWriteOps</code> metrics of the current instance during the look-back period.</p> </li> <li> <p> <b> <code>DiskIOPSUnderprovisioned</code> </b> — The instance’s disk IOPS configuration doesn't meet the performance requirements of your workload and there is an alternative instance type that provides better disk IOPS performance. This is identified by analyzing the <code>DiskReadOps</code> and <code>DiskWriteOps</code> metrics of the current instance during the look-back period.</p> </li> <li> <p> <b> <code>DiskThroughputOverprovisioned</code> </b> — The instance’s disk throughput configuration can be sized down while still meeting the performance requirements of your workload. This is identified by analyzing the <code>DiskReadBytes</code> and <code>DiskWriteBytes</code> metrics of the current instance during the look-back period.</p> </li> <li> <p> <b> <code>DiskThroughputUnderprovisioned</code> </b> — The instance’s disk throughput configuration doesn't meet the performance requirements of your workload and there is an alternative instance type that provides better disk throughput performance. This is identified by analyzing the <code>DiskReadBytes</code> and <code>DiskWriteBytes</code> metrics of the current instance during the look-back period.</p> </li> </ul> <note> <p>For more information about instance metrics, see <a href=\"https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/viewing_metrics_with_cloudwatch.html\">List the available CloudWatch metrics for your instances</a> in the <i>Amazon Elastic Compute Cloud User Guide</i>. For more information about EBS volume metrics, see <a href=\"https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/using_cloudwatch_ebs.html\">Amazon CloudWatch metrics for Amazon EBS</a> in the <i>Amazon Elastic Compute Cloud User Guide</i>.</p> </note>",
    ),
  ),
  'utilizationMetrics?': type(UtilizationMetricsSchema).and(
    type('unknown').describe(
      'An array of objects that describe the utilization metrics of the instance.',
    ),
  ),
  'lookBackPeriodInDays?': type(LookBackPeriodInDaysSchema).and(
    type('unknown').describe(
      'The number of days for which utilization metrics were analyzed for the instance.',
    ),
  ),
  'recommendationOptions?': type(RecommendationOptionsSchema).and(
    type('unknown').describe(
      'An array of objects that describe the recommendation options for the instance.',
    ),
  ),
  'recommendationSources?': type(RecommendationSourcesSchema).and(
    type('unknown').describe(
      'An array of objects that describe the source resource of the recommendation.',
    ),
  ),
  'lastRefreshTimestamp?': type(LastRefreshTimestampSchema).and(
    type('unknown').describe(
      'The timestamp of when the instance recommendation was last generated.',
    ),
  ),
  'currentPerformanceRisk?': type(CurrentPerformanceRiskSchema).and(
    type('unknown').describe(
      'The risk of the current instance not meeting the performance needs of its workloads. The higher the risk, the more likely the current instance cannot meet the performance requirements of its workload.',
    ),
  ),
  'effectiveRecommendationPreferences?': type(EffectiveRecommendationPreferencesSchema).and(
    type('unknown').describe(
      'An object that describes the effective recommendation preferences for the instance.',
    ),
  ),
  'inferredWorkloadTypes?': type(InferredWorkloadTypesSchema).and(
    type('unknown').describe(
      '<p>The applications that might be running on the instance as inferred by Compute Optimizer.</p> <p>Compute Optimizer can infer if one of the following applications might be running on the instance:</p> <ul> <li> <p> <code>AmazonEmr</code> - Infers that Amazon EMR might be running on the instance.</p> </li> <li> <p> <code>ApacheCassandra</code> - Infers that Apache Cassandra might be running on the instance.</p> </li> <li> <p> <code>ApacheHadoop</code> - Infers that Apache Hadoop might be running on the instance.</p> </li> <li> <p> <code>Memcached</code> - Infers that Memcached might be running on the instance.</p> </li> <li> <p> <code>NGINX</code> - Infers that NGINX might be running on the instance.</p> </li> <li> <p> <code>PostgreSql</code> - Infers that PostgreSQL might be running on the instance.</p> </li> <li> <p> <code>Redis</code> - Infers that Redis might be running on the instance.</p> </li> <li> <p> <code>Kafka</code> - Infers that Kafka might be running on the instance.</p> </li> </ul>',
    ),
  ),
  'instanceState?': type(InstanceStateSchema).and(
    type('unknown').describe(' The state of the instance when the recommendation was generated. '),
  ),
}).describe('Describes an Amazon EC2 instance recommendation.')

export type InstanceRecommendation = typeof InstanceRecommendationSchema.infer

export const InstanceRecommendationsSchema = type(InstanceRecommendationSchema).array()

export type InstanceRecommendations = typeof InstanceRecommendationsSchema.infer

export const GetEC2InstanceRecommendationsResponseSchema = type({
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      '<p>The token to use to advance to the next page of instance recommendations.</p> <p>This value is null when there are no more pages of instance recommendations to return.</p>',
    ),
  ),
  'instanceRecommendations?': type(InstanceRecommendationsSchema).and(
    type('unknown').describe('An array of objects that describe instance recommendations.'),
  ),
  'errors?': type(GetRecommendationErrorsSchema).and(
    type('unknown').describe(
      '<p>An array of objects that describe errors of the request.</p> <p>For example, an error is returned if you request recommendations for an instance of an unsupported instance family.</p>',
    ),
  ),
})

export type GetEC2InstanceRecommendationsResponse =
  typeof GetEC2InstanceRecommendationsResponseSchema.infer

export const InstanceArnsSchema = type(InstanceArnSchema).array()

export type InstanceArns = typeof InstanceArnsSchema.infer

export const GetEC2InstanceRecommendationsRequestSchema = type({
  'instanceArns?': type(InstanceArnsSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the instances for which to return recommendations.',
    ),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe('The token to advance to the next page of instance recommendations.'),
  ),
  'maxResults?': type(MaxResultsSchema).and(
    type('unknown').describe(
      '<p>The maximum number of instance recommendations to return with a single request.</p> <p>To retrieve the remaining results, make another request with the returned <code>nextToken</code> value.</p>',
    ),
  ),
  'filters?': type(FiltersSchema).and(
    type('unknown').describe(
      'An array of objects to specify a filter that returns a more specific list of instance recommendations.',
    ),
  ),
  'accountIds?': type(AccountIdsSchema).and(
    type('unknown').describe(
      '<p>The ID of the Amazon Web Services account for which to return instance recommendations.</p> <p>If your account is the management account of an organization, use this parameter to specify the member account for which you want to return instance recommendations.</p> <p>Only one account ID can be specified per request.</p>',
    ),
  ),
  'recommendationPreferences?': type(RecommendationPreferencesSchema).and(
    type('unknown').describe(
      'An object to specify the preferences for the Amazon EC2 instance recommendations to return in the response.',
    ),
  ),
})

export type GetEC2InstanceRecommendationsRequest =
  typeof GetEC2InstanceRecommendationsRequestSchema.infer

export const RecommendedInstanceTypeSchema = type('string')

export type RecommendedInstanceType = typeof RecommendedInstanceTypeSchema.infer

export const TimestampSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type Timestamp = typeof TimestampSchema.infer

export const TimestampsSchema = type(TimestampSchema).array()

export type Timestamps = typeof TimestampsSchema.infer

export const MetricValuesSchema = type(MetricValueSchema).array()

export type MetricValues = typeof MetricValuesSchema.infer

export const ProjectedMetricSchema = type({
  'name?': type(MetricNameSchema).and(
    type('unknown').describe(
      '<p>The name of the projected utilization metric.</p> <p>The following projected utilization metrics are returned:</p> <ul> <li> <p> <code>Cpu</code> - The projected percentage of allocated EC2 compute units that would be in use on the recommendation option had you used that resource during the analyzed period. This metric identifies the processing power required to run an application on the recommendation option.</p> <p>Depending on the instance type, tools in your operating system can show a lower percentage than CloudWatch when the instance is not allocated a full processor core.</p> <p>Units: Percent</p> </li> <li> <p> <code>Memory</code> - The percentage of memory that would be in use on the recommendation option had you used that resource during the analyzed period. This metric identifies the amount of memory required to run an application on the recommendation option.</p> <p>Units: Percent</p> <note> <p>The <code>Memory</code> metric is returned only for resources that have the unified CloudWatch agent installed on them. For more information, see <a href="https://docs.aws.amazon.com/compute-optimizer/latest/ug/metrics.html#cw-agent">Enabling Memory Utilization with the CloudWatch Agent</a>.</p> </note> </li> </ul>',
    ),
  ),
  'timestamps?': type(TimestampsSchema).and(
    type('unknown').describe('The timestamps of the projected utilization metric.'),
  ),
  'values?': type(MetricValuesSchema).and(
    type('unknown').describe('The values of the projected utilization metrics.'),
  ),
}).describe(
  '<p>Describes a projected utilization metric of a recommendation option, such as an Amazon EC2 instance. This represents the projected utilization of a recommendation option had you used that resource during the analyzed period.</p> <p>Compare the utilization metric data of your resource against its projected utilization metric data to determine the performance difference between your current resource and the recommended option.</p> <note> <p>The <code>Cpu</code> and <code>Memory</code> metrics are the only projected utilization metrics returned when you run the <a>GetEC2RecommendationProjectedMetrics</a> action. Additionally, the <code>Memory</code> metric is returned only for resources that have the unified CloudWatch agent installed on them. For more information, see <a href="https://docs.aws.amazon.com/compute-optimizer/latest/ug/metrics.html#cw-agent">Enabling Memory Utilization with the CloudWatch Agent</a>.</p> </note>',
)

export type ProjectedMetric = typeof ProjectedMetricSchema.infer

export const ProjectedMetricsSchema = type(ProjectedMetricSchema).array()

export type ProjectedMetrics = typeof ProjectedMetricsSchema.infer

export const RecommendedOptionProjectedMetricSchema = type({
  'recommendedInstanceType?': type(RecommendedInstanceTypeSchema).and(
    type('unknown').describe('The recommended instance type.'),
  ),
  'rank?': type(RankSchema).and(
    type('unknown').describe(
      '<p>The rank of the recommendation option projected metric.</p> <p>The top recommendation option is ranked as <code>1</code>.</p> <p>The projected metric rank correlates to the recommendation option rank. For example, the projected metric ranked as <code>1</code> is related to the recommendation option that is also ranked as <code>1</code> in the same response.</p>',
    ),
  ),
  'projectedMetrics?': type(ProjectedMetricsSchema).and(
    type('unknown').describe('An array of objects that describe a projected utilization metric.'),
  ),
}).describe(
  '<p>Describes a projected utilization metric of a recommendation option.</p> <note> <p>The <code>Cpu</code> and <code>Memory</code> metrics are the only projected utilization metrics returned when you run the <a>GetEC2RecommendationProjectedMetrics</a> action. Additionally, the <code>Memory</code> metric is returned only for resources that have the unified CloudWatch agent installed on them. For more information, see <a href="https://docs.aws.amazon.com/compute-optimizer/latest/ug/metrics.html#cw-agent">Enabling Memory Utilization with the CloudWatch Agent</a>.</p> </note>',
)

export type RecommendedOptionProjectedMetric = typeof RecommendedOptionProjectedMetricSchema.infer

export const RecommendedOptionProjectedMetricsSchema = type(
  RecommendedOptionProjectedMetricSchema,
).array()

export type RecommendedOptionProjectedMetrics = typeof RecommendedOptionProjectedMetricsSchema.infer

export const GetEC2RecommendationProjectedMetricsResponseSchema = type({
  'recommendedOptionProjectedMetrics?': type(RecommendedOptionProjectedMetricsSchema).and(
    type('unknown').describe('An array of objects that describes projected metrics.'),
  ),
})

export type GetEC2RecommendationProjectedMetricsResponse =
  typeof GetEC2RecommendationProjectedMetricsResponseSchema.infer

export const PeriodSchema = type('number.integer')

export type Period = typeof PeriodSchema.infer

export const GetEC2RecommendationProjectedMetricsRequestSchema = type({
  instanceArn: type(InstanceArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the instances for which to return recommendation projected metrics.',
    ),
  ),
  stat: type(MetricStatisticSchema).and(
    type('unknown').describe('The statistic of the projected metrics.'),
  ),
  period: type(PeriodSchema).and(
    type('unknown').describe('The granularity, in seconds, of the projected metrics data points.'),
  ),
  startTime: type(TimestampSchema).and(
    type('unknown').describe('The timestamp of the first projected metrics data point to return.'),
  ),
  endTime: type(TimestampSchema).and(
    type('unknown').describe('The timestamp of the last projected metrics data point to return.'),
  ),
  'recommendationPreferences?': type(RecommendationPreferencesSchema).and(
    type('unknown').describe(
      'An object to specify the preferences for the Amazon EC2 recommendation projected metrics to return in the response.',
    ),
  ),
})

export type GetEC2RecommendationProjectedMetricsRequest =
  typeof GetEC2RecommendationProjectedMetricsRequestSchema.infer

export const CpuSizeSchema = type('number.integer')

export type CpuSize = typeof CpuSizeSchema.infer

export const MemorySizeSchema = type('number.integer')

export type MemorySize = typeof MemorySizeSchema.infer

export const ECSServiceMetricNameSchema = type("'Cpu' | 'Memory'")

export type ECSServiceMetricName = typeof ECSServiceMetricNameSchema.infer

export const ECSServiceProjectedMetricSchema = type({
  'name?': type(ECSServiceMetricNameSchema).and(
    type('unknown').describe(
      "<p> The name of the projected metric. </p> <p>The following metrics are available:</p> <ul> <li> <p> <code>Cpu</code> — The percentage of allocated compute units that are currently in use on the service tasks.</p> </li> <li> <p> <code>Memory</code> — The percentage of memory that's currently in use on the service tasks.</p> </li> </ul>",
    ),
  ),
  'timestamps?': type(TimestampsSchema).and(
    type('unknown').describe(' The timestamps of the projected metric. '),
  ),
  'upperBoundValues?': type(MetricValuesSchema).and(
    type('unknown').describe(' The upper bound values for the projected metric. '),
  ),
  'lowerBoundValues?': type(MetricValuesSchema).and(
    type('unknown').describe(' The lower bound values for the projected metric. '),
  ),
}).describe(
  '<p> Describes the projected metrics of an Amazon ECS service recommendation option. </p> <p>To determine the performance difference between your current Amazon ECS service and the recommended option, compare the metric data of your service against its projected metric data.</p>',
)

export type ECSServiceProjectedMetric = typeof ECSServiceProjectedMetricSchema.infer

export const ECSServiceProjectedMetricsSchema = type(ECSServiceProjectedMetricSchema).array()

export type ECSServiceProjectedMetrics = typeof ECSServiceProjectedMetricsSchema.infer

export const ECSServiceRecommendedOptionProjectedMetricSchema = type({
  'recommendedCpuUnits?': type(CpuSizeSchema).and(
    type('unknown').describe(' The recommended CPU size for the Amazon ECS service. '),
  ),
  'recommendedMemorySize?': type(MemorySizeSchema).and(
    type('unknown').describe(' The recommended memory size for the Amazon ECS service. '),
  ),
  'projectedMetrics?': type(ECSServiceProjectedMetricsSchema).and(
    type('unknown').describe(' An array of objects that describe the projected metric. '),
  ),
}).describe(
  '<p> Describes the projected metrics of an Amazon ECS service recommendation option. </p> <p>To determine the performance difference between your current Amazon ECS service and the recommended option, compare the metric data of your service against its projected metric data.</p>',
)

export type ECSServiceRecommendedOptionProjectedMetric =
  typeof ECSServiceRecommendedOptionProjectedMetricSchema.infer

export const ECSServiceRecommendedOptionProjectedMetricsSchema = type(
  ECSServiceRecommendedOptionProjectedMetricSchema,
).array()

export type ECSServiceRecommendedOptionProjectedMetrics =
  typeof ECSServiceRecommendedOptionProjectedMetricsSchema.infer

export const GetECSServiceRecommendationProjectedMetricsResponseSchema = type({
  'recommendedOptionProjectedMetrics?': type(ECSServiceRecommendedOptionProjectedMetricsSchema).and(
    type('unknown').describe(' An array of objects that describes the projected metrics. '),
  ),
})

export type GetECSServiceRecommendationProjectedMetricsResponse =
  typeof GetECSServiceRecommendationProjectedMetricsResponseSchema.infer

export const ServiceArnSchema = type('string')

export type ServiceArn = typeof ServiceArnSchema.infer

export const GetECSServiceRecommendationProjectedMetricsRequestSchema = type({
  serviceArn: type(ServiceArnSchema).and(
    type('unknown').describe(
      '<p> The ARN that identifies the Amazon ECS service. </p> <p> The following is the format of the ARN: </p> <p> <code>arn:aws:ecs:region:aws_account_id:service/cluster-name/service-name</code> </p>',
    ),
  ),
  stat: type(MetricStatisticSchema).and(
    type('unknown').describe(' The statistic of the projected metrics. '),
  ),
  period: type(PeriodSchema).and(
    type('unknown').describe(
      ' The granularity, in seconds, of the projected metrics data points. ',
    ),
  ),
  startTime: type(TimestampSchema).and(
    type('unknown').describe(
      ' The timestamp of the first projected metrics data point to return. ',
    ),
  ),
  endTime: type(TimestampSchema).and(
    type('unknown').describe(' The timestamp of the last projected metrics data point to return. '),
  ),
})

export type GetECSServiceRecommendationProjectedMetricsRequest =
  typeof GetECSServiceRecommendationProjectedMetricsRequestSchema.infer

export const NullableMemorySchema = type('number.integer')

export type NullableMemory = typeof NullableMemorySchema.infer

export const NullableCpuSchema = type('number.integer')

export type NullableCpu = typeof NullableCpuSchema.infer

export const ContainerNameSchema = type('string')

export type ContainerName = typeof ContainerNameSchema.infer

export const NullableMemoryReservationSchema = type('number.integer')

export type NullableMemoryReservation = typeof NullableMemoryReservationSchema.infer

export const MemorySizeConfigurationSchema = type({
  'memory?': type(NullableMemorySchema).and(
    type('unknown').describe(' The amount of memory in the container. '),
  ),
  'memoryReservation?': type(NullableMemoryReservationSchema).and(
    type('unknown').describe(' The limit of memory reserve for the container. '),
  ),
}).describe(' The memory size configurations of a container. ')

export type MemorySizeConfiguration = typeof MemorySizeConfigurationSchema.infer

export const ContainerConfigurationSchema = type({
  'containerName?': type(ContainerNameSchema).and(
    type('unknown').describe(' The name of the container. '),
  ),
  'memorySizeConfiguration?': type(MemorySizeConfigurationSchema).and(
    type('unknown').describe(' The memory size configurations for the container. '),
  ),
  'cpu?': type(NullableCpuSchema).and(
    type('unknown').describe(' The number of CPU units reserved for the container. '),
  ),
}).describe(' Describes the container configurations within the tasks of your Amazon ECS service. ')

export type ContainerConfiguration = typeof ContainerConfigurationSchema.infer

export const ContainerConfigurationsSchema = type(ContainerConfigurationSchema).array()

export type ContainerConfigurations = typeof ContainerConfigurationsSchema.infer

export const AutoScalingConfigurationSchema = type(
  "'TargetTrackingScalingCpu' | 'TargetTrackingScalingMemory'",
)

export type AutoScalingConfiguration = typeof AutoScalingConfigurationSchema.infer

export const TaskDefinitionArnSchema = type('string')

export type TaskDefinitionArn = typeof TaskDefinitionArnSchema.infer

export const ServiceConfigurationSchema = type({
  'memory?': type(NullableMemorySchema).and(
    type('unknown').describe(' The amount of memory used by the tasks in the Amazon ECS service. '),
  ),
  'cpu?': type(NullableCpuSchema).and(
    type('unknown').describe(
      ' The number of CPU units used by the tasks in the Amazon ECS service. ',
    ),
  ),
  'containerConfigurations?': type(ContainerConfigurationsSchema).and(
    type('unknown').describe(
      ' The container configurations within a task of an Amazon ECS service. ',
    ),
  ),
  'autoScalingConfiguration?': type(AutoScalingConfigurationSchema).and(
    type('unknown').describe(
      '<p> Describes the Auto Scaling configuration methods for an Amazon ECS service. This affects the generated recommendations. For example, if Auto Scaling is configured on a service’s CPU, then Compute Optimizer doesn’t generate CPU size recommendations. </p> <p>The Auto Scaling configuration methods include:</p> <ul> <li> <p> <code>TARGET_TRACKING_SCALING_CPU</code> — If the Amazon ECS service is configured to use target scaling on CPU, Compute Optimizer doesn\'t generate CPU recommendations.</p> </li> <li> <p> <code>TARGET_TRACKING_SCALING_MEMORY</code> — If the Amazon ECS service is configured to use target scaling on memory, Compute Optimizer doesn\'t generate memory recommendations.</p> </li> </ul> <p>For more information about step scaling and target scaling, see <a href="https://docs.aws.amazon.com/autoscaling/application/userguide/application-auto-scaling-step-scaling-policies.html"> Step scaling policies for Application Auto Scaling</a> and <a href="https://docs.aws.amazon.com/autoscaling/application/userguide/application-auto-scaling-target-tracking.html"> Target tracking scaling policies for Application Auto Scaling</a> in the <i>Application Auto Scaling User Guide</i>.</p>',
    ),
  ),
  'taskDefinitionArn?': type(TaskDefinitionArnSchema).and(
    type('unknown').describe(
      ' The task definition ARN used by the tasks in the Amazon ECS service. ',
    ),
  ),
}).describe(' The Amazon ECS service configurations used for recommendations. ')

export type ServiceConfiguration = typeof ServiceConfigurationSchema.infer

export const ECSServiceMetricStatisticSchema = type("'Maximum' | 'Average'")

export type ECSServiceMetricStatistic = typeof ECSServiceMetricStatisticSchema.infer

export const ECSServiceUtilizationMetricSchema = type({
  'name?': type(ECSServiceMetricNameSchema).and(
    type('unknown').describe(
      "<p> The name of the utilization metric. </p> <p>The following utilization metrics are available:</p> <ul> <li> <p> <code>Cpu</code> — The amount of CPU capacity that's used in the service.</p> </li> <li> <p> <code>Memory</code> — The amount of memory that's used in the service.</p> </li> </ul>",
    ),
  ),
  'statistic?': type(ECSServiceMetricStatisticSchema).and(
    type('unknown').describe(
      '<p>The statistic of the utilization metric.</p> <p>The Compute Optimizer API, Command Line Interface (CLI), and SDKs return utilization metrics using only the <code>Maximum</code> statistic, which is the highest value observed during the specified period.</p> <p>The Compute Optimizer console displays graphs for some utilization metrics using the <code>Average</code> statistic, which is the value of <code>Sum</code> / <code>SampleCount</code> during the specified period. For more information, see <a href="https://docs.aws.amazon.com/compute-optimizer/latest/ug/viewing-recommendations.html">Viewing resource recommendations</a> in the <i>Compute Optimizer User Guide</i>. You can also get averaged utilization metric data for your resources using Amazon CloudWatch. For more information, see the <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/WhatIsCloudWatch.html">Amazon CloudWatch User Guide</a>.</p>',
    ),
  ),
  'value?': type(MetricValueSchema).and(
    type('unknown').describe(' The value of the utilization metric. '),
  ),
}).describe(
  '<p> Describes the utilization metric of an Amazon ECS service. </p> <p>To determine the performance difference between your current Amazon ECS service and the recommended option, compare the utilization metric data of your service against its projected utilization metric data.</p>',
)

export type ECSServiceUtilizationMetric = typeof ECSServiceUtilizationMetricSchema.infer

export const ECSServiceUtilizationMetricsSchema = type(ECSServiceUtilizationMetricSchema).array()

export type ECSServiceUtilizationMetrics = typeof ECSServiceUtilizationMetricsSchema.infer

export const ECSServiceLaunchTypeSchema = type("'EC2' | 'Fargate'")

export type ECSServiceLaunchType = typeof ECSServiceLaunchTypeSchema.infer

export const ECSServiceRecommendationFindingSchema = type(
  "'Optimized' | 'Underprovisioned' | 'Overprovisioned'",
)

export type ECSServiceRecommendationFinding = typeof ECSServiceRecommendationFindingSchema.infer

export const ECSServiceRecommendationFindingReasonCodeSchema = type(
  "'MemoryOverprovisioned' | 'MemoryUnderprovisioned' | 'CPUOverprovisioned' | 'CPUUnderprovisioned'",
)

export type ECSServiceRecommendationFindingReasonCode =
  typeof ECSServiceRecommendationFindingReasonCodeSchema.infer

export const ECSServiceRecommendationFindingReasonCodesSchema = type(
  ECSServiceRecommendationFindingReasonCodeSchema,
).array()

export type ECSServiceRecommendationFindingReasonCodes =
  typeof ECSServiceRecommendationFindingReasonCodesSchema.infer

export const LowerBoundValueSchema = type('number')

export type LowerBoundValue = typeof LowerBoundValueSchema.infer

export const UpperBoundValueSchema = type('number')

export type UpperBoundValue = typeof UpperBoundValueSchema.infer

export const ECSServiceProjectedUtilizationMetricSchema = type({
  'name?': type(ECSServiceMetricNameSchema).and(
    type('unknown').describe(
      "<p> The name of the projected utilization metric. </p> <p>The following utilization metrics are available:</p> <ul> <li> <p> <code>Cpu</code> — The percentage of allocated compute units that are currently in use on the service tasks.</p> </li> <li> <p> <code>Memory</code> — The percentage of memory that's currently in use on the service tasks.</p> </li> </ul>",
    ),
  ),
  'statistic?': type(ECSServiceMetricStatisticSchema).and(
    type('unknown').describe(
      '<p>The statistic of the projected utilization metric.</p> <p>The Compute Optimizer API, Command Line Interface (CLI), and SDKs return utilization metrics using only the <code>Maximum</code> statistic, which is the highest value observed during the specified period.</p> <p>The Compute Optimizer console displays graphs for some utilization metrics using the <code>Average</code> statistic, which is the value of <code>Sum</code> / <code>SampleCount</code> during the specified period. For more information, see <a href="https://docs.aws.amazon.com/compute-optimizer/latest/ug/viewing-recommendations.html">Viewing resource recommendations</a> in the <i>Compute Optimizer User Guide</i>. You can also get averaged utilization metric data for your resources using Amazon CloudWatch. For more information, see the <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/WhatIsCloudWatch.html">Amazon CloudWatch User Guide</a>.</p>',
    ),
  ),
  'lowerBoundValue?': type(LowerBoundValueSchema).and(
    type('unknown').describe(' The lower bound values for the projected utilization metrics. '),
  ),
  'upperBoundValue?': type(UpperBoundValueSchema).and(
    type('unknown').describe(' The upper bound values for the projected utilization metrics. '),
  ),
}).describe(
  '<p> Describes the projected utilization metrics of an Amazon ECS service recommendation option. </p> <p>To determine the performance difference between your current Amazon ECS service and the recommended option, compare the utilization metric data of your service against its projected utilization metric data.</p>',
)

export type ECSServiceProjectedUtilizationMetric =
  typeof ECSServiceProjectedUtilizationMetricSchema.infer

export const ECSServiceProjectedUtilizationMetricsSchema = type(
  ECSServiceProjectedUtilizationMetricSchema,
).array()

export type ECSServiceProjectedUtilizationMetrics =
  typeof ECSServiceProjectedUtilizationMetricsSchema.infer

export const ContainerRecommendationSchema = type({
  'containerName?': type(ContainerNameSchema).and(
    type('unknown').describe(' The name of the container. '),
  ),
  'memorySizeConfiguration?': type(MemorySizeConfigurationSchema).and(
    type('unknown').describe(' The recommended memory size configurations for the container. '),
  ),
  'cpu?': type(NullableCpuSchema).and(
    type('unknown').describe(' The recommended number of CPU units reserved for the container. '),
  ),
}).describe(
  ' The CPU and memory recommendations for a container within the tasks of your Amazon ECS service. ',
)

export type ContainerRecommendation = typeof ContainerRecommendationSchema.infer

export const ContainerRecommendationsSchema = type(ContainerRecommendationSchema).array()

export type ContainerRecommendations = typeof ContainerRecommendationsSchema.infer

export const ECSServiceRecommendationOptionSchema = type({
  'memory?': type(NullableMemorySchema).and(
    type('unknown').describe(' The memory size of the Amazon ECS service recommendation option. '),
  ),
  'cpu?': type(NullableCpuSchema).and(
    type('unknown').describe(' The CPU size of the Amazon ECS service recommendation option. '),
  ),
  'savingsOpportunity?': SavingsOpportunitySchema,
  'projectedUtilizationMetrics?': type(ECSServiceProjectedUtilizationMetricsSchema).and(
    type('unknown').describe(
      ' An array of objects that describe the projected utilization metrics of the Amazon ECS service recommendation option. ',
    ),
  ),
  'containerRecommendations?': type(ContainerRecommendationsSchema).and(
    type('unknown').describe(
      ' The CPU and memory size recommendations for the containers within the task of your Amazon ECS service. ',
    ),
  ),
}).describe(' Describes the recommendation options for an Amazon ECS service. ')

export type ECSServiceRecommendationOption = typeof ECSServiceRecommendationOptionSchema.infer

export const ECSServiceRecommendationOptionsSchema = type(
  ECSServiceRecommendationOptionSchema,
).array()

export type ECSServiceRecommendationOptions = typeof ECSServiceRecommendationOptionsSchema.infer

export const ECSServiceRecommendationSchema = type({
  'serviceArn?': type(ServiceArnSchema).and(
    type('unknown').describe(
      '<p> The Amazon Resource Name (ARN) of the current Amazon ECS service. </p> <p> The following is the format of the ARN: </p> <p> <code>arn:aws:ecs:region:aws_account_id:service/cluster-name/service-name</code> </p>',
    ),
  ),
  'accountId?': type(AccountIdSchema).and(
    type('unknown').describe(' The Amazon Web Services account ID of the Amazon ECS service. '),
  ),
  'currentServiceConfiguration?': type(ServiceConfigurationSchema).and(
    type('unknown').describe(' The configuration of the current Amazon ECS service. '),
  ),
  'utilizationMetrics?': type(ECSServiceUtilizationMetricsSchema).and(
    type('unknown').describe(
      ' An array of objects that describe the utilization metrics of the Amazon ECS service. ',
    ),
  ),
  'lookbackPeriodInDays?': type(LookBackPeriodInDaysSchema).and(
    type('unknown').describe(
      ' The number of days the Amazon ECS service utilization metrics were analyzed. ',
    ),
  ),
  'launchType?': type(ECSServiceLaunchTypeSchema).and(
    type('unknown').describe(
      '<p> The launch type the Amazon ECS service is using. </p> <note> <p>Compute Optimizer only supports the Fargate launch type.</p> </note>',
    ),
  ),
  'lastRefreshTimestamp?': type(LastRefreshTimestampSchema).and(
    type('unknown').describe(
      ' The timestamp of when the Amazon ECS service recommendation was last generated. ',
    ),
  ),
  'finding?': type(ECSServiceRecommendationFindingSchema).and(
    type('unknown').describe(
      '<p> The finding classification of an Amazon ECS service. </p> <p>Findings for Amazon ECS services include:</p> <ul> <li> <p> <b> <code>Underprovisioned</code> </b> — When Compute Optimizer detects that there’s not enough memory or CPU, an Amazon ECS service is considered under-provisioned. An under-provisioned service might result in poor application performance.</p> </li> <li> <p> <b> <code>Overprovisioned</code> </b> — When Compute Optimizer detects that there’s excessive memory or CPU, an Amazon ECS service is considered over-provisioned. An over-provisioned service might result in additional infrastructure costs. </p> </li> <li> <p> <b> <code>Optimized</code> </b> — When both the CPU and memory of your Amazon ECS service meet the performance requirements of your workload, the service is considered optimized.</p> </li> </ul>',
    ),
  ),
  'findingReasonCodes?': type(ECSServiceRecommendationFindingReasonCodesSchema).and(
    type('unknown').describe(
      '<p> The reason for the finding classification of an Amazon ECS service. </p> <p>Finding reason codes for Amazon ECS services include:</p> <ul> <li> <p> <b> <code>CPUUnderprovisioned</code> </b> — The service CPU configuration can be sized up to enhance the performance of your workload. This is identified by analyzing the <code>CPUUtilization</code> metric of the current service during the look-back period.</p> </li> <li> <p> <b> <code>CPUOverprovisioned</code> </b> — The service CPU configuration can be sized down while still meeting the performance requirements of your workload. This is identified by analyzing the <code>CPUUtilization</code> metric of the current service during the look-back period. </p> </li> <li> <p> <b> <code>MemoryUnderprovisioned</code> </b> — The service memory configuration can be sized up to enhance the performance of your workload. This is identified by analyzing the <code>MemoryUtilization</code> metric of the current service during the look-back period.</p> </li> <li> <p> <b> <code>MemoryOverprovisioned</code> </b> — The service memory configuration can be sized down while still meeting the performance requirements of your workload. This is identified by analyzing the <code>MemoryUtilization</code> metric of the current service during the look-back period.</p> </li> </ul>',
    ),
  ),
  'serviceRecommendationOptions?': type(ECSServiceRecommendationOptionsSchema).and(
    type('unknown').describe(
      ' An array of objects that describe the recommendation options for the Amazon ECS service. ',
    ),
  ),
  'currentPerformanceRisk?': type(CurrentPerformanceRiskSchema).and(
    type('unknown').describe(
      " The risk of the current Amazon ECS service not meeting the performance needs of its workloads. The higher the risk, the more likely the current service can't meet the performance requirements of its workload. ",
    ),
  ),
}).describe(' Describes an Amazon ECS service recommendation. ')

export type ECSServiceRecommendation = typeof ECSServiceRecommendationSchema.infer

export const ECSServiceRecommendationsSchema = type(ECSServiceRecommendationSchema).array()

export type ECSServiceRecommendations = typeof ECSServiceRecommendationsSchema.infer

export const GetECSServiceRecommendationsResponseSchema = type({
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      ' The token to advance to the next page of Amazon ECS service recommendations. ',
    ),
  ),
  'ecsServiceRecommendations?': type(ECSServiceRecommendationsSchema).and(
    type('unknown').describe(
      ' An array of objects that describe the Amazon ECS service recommendations. ',
    ),
  ),
  'errors?': type(GetRecommendationErrorsSchema).and(
    type('unknown').describe(' An array of objects that describe errors of the request. '),
  ),
})

export type GetECSServiceRecommendationsResponse =
  typeof GetECSServiceRecommendationsResponseSchema.infer

export const ServiceArnsSchema = type(ServiceArnSchema).array()

export type ServiceArns = typeof ServiceArnsSchema.infer

export const GetECSServiceRecommendationsRequestSchema = type({
  'serviceArns?': type(ServiceArnsSchema).and(
    type('unknown').describe(
      '<p> The ARN that identifies the Amazon ECS service. </p> <p> The following is the format of the ARN: </p> <p> <code>arn:aws:ecs:region:aws_account_id:service/cluster-name/service-name</code> </p>',
    ),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      ' The token to advance to the next page of Amazon ECS service recommendations. ',
    ),
  ),
  'maxResults?': type(MaxResultsSchema).and(
    type('unknown').describe(
      '<p> The maximum number of Amazon ECS service recommendations to return with a single request. </p> <p>To retrieve the remaining results, make another request with the returned <code>nextToken</code> value.</p>',
    ),
  ),
  'filters?': type(ECSServiceRecommendationFiltersSchema).and(
    type('unknown').describe(
      ' An array of objects to specify a filter that returns a more specific list of Amazon ECS service recommendations. ',
    ),
  ),
  'accountIds?': type(AccountIdsSchema).and(
    type('unknown').describe(
      '<p> Return the Amazon ECS service recommendations to the specified Amazon Web Services account IDs. </p> <p>If your account is the management account or the delegated administrator of an organization, use this parameter to return the Amazon ECS service recommendations to specific member accounts.</p> <p>You can only specify one account ID per request.</p>',
    ),
  ),
})

export type GetECSServiceRecommendationsRequest =
  typeof GetECSServiceRecommendationsRequestSchema.infer

export const GetEffectiveRecommendationPreferencesResponseSchema = type({
  'enhancedInfrastructureMetrics?': type(EnhancedInfrastructureMetricsSchema).and(
    type('unknown').describe(
      '<p>The status of the enhanced infrastructure metrics recommendation preference. Considers all applicable preferences that you might have set at the resource, account, and organization level.</p> <p>A status of <code>Active</code> confirms that the preference is applied in the latest recommendation refresh, and a status of <code>Inactive</code> confirms that it\'s not yet applied to recommendations.</p> <p>To validate whether the preference is applied to your last generated set of recommendations, review the <code>effectiveRecommendationPreferences</code> value in the response of the <a>GetAutoScalingGroupRecommendations</a> and <a>GetEC2InstanceRecommendations</a> actions.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/compute-optimizer/latest/ug/enhanced-infrastructure-metrics.html">Enhanced infrastructure metrics</a> in the <i>Compute Optimizer User Guide</i>.</p>',
    ),
  ),
  'externalMetricsPreference?': type(ExternalMetricsPreferenceSchema).and(
    type('unknown').describe(
      '<p>The provider of the external metrics recommendation preference. Considers all applicable preferences that you might have set at the account and organization level.</p> <p>If the preference is applied in the latest recommendation refresh, an object with a valid <code>source</code> value appears in the response. If the preference isn\'t applied to the recommendations already, then this object doesn\'t appear in the response.</p> <p>To validate whether the preference is applied to your last generated set of recommendations, review the <code>effectiveRecommendationPreferences</code> value in the response of the <a>GetEC2InstanceRecommendations</a> actions.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/compute-optimizer/latest/ug/external-metrics-ingestion.html">Enhanced infrastructure metrics</a> in the <i>Compute Optimizer User Guide</i>.</p>',
    ),
  ),
})

export type GetEffectiveRecommendationPreferencesResponse =
  typeof GetEffectiveRecommendationPreferencesResponseSchema.infer

export const ResourceArnSchema = type('string')

export type ResourceArn = typeof ResourceArnSchema.infer

export const GetEffectiveRecommendationPreferencesRequestSchema = type({
  resourceArn: type(ResourceArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the resource for which to confirm effective recommendation preferences. Only EC2 instance and Auto Scaling group ARNs are currently supported.',
    ),
  ),
})

export type GetEffectiveRecommendationPreferencesRequest =
  typeof GetEffectiveRecommendationPreferencesRequestSchema.infer

export const StatusSchema = type("'Active' | 'Inactive' | 'Pending' | 'Failed'")

export type Status = typeof StatusSchema.infer

export const StatusReasonSchema = type('string')

export type StatusReason = typeof StatusReasonSchema.infer

export const MemberAccountsEnrolledSchema = type('boolean')

export type MemberAccountsEnrolled = typeof MemberAccountsEnrolledSchema.infer

export const NumberOfMemberAccountsOptedInSchema = type('number.integer')

export type NumberOfMemberAccountsOptedIn = typeof NumberOfMemberAccountsOptedInSchema.infer

export const GetEnrollmentStatusResponseSchema = type({
  'status?': type(StatusSchema).and(
    type('unknown').describe('The enrollment status of the account.'),
  ),
  'statusReason?': type(StatusReasonSchema).and(
    type('unknown').describe(
      '<p>The reason for the enrollment status of the account.</p> <p>For example, an account might show a status of <code>Pending</code> because member accounts of an organization require more time to be enrolled in the service.</p>',
    ),
  ),
  'memberAccountsEnrolled?': type(MemberAccountsEnrolledSchema).and(
    type('unknown').describe(
      'Confirms the enrollment status of member accounts of the organization, if the account is a management account of an organization.',
    ),
  ),
  'lastUpdatedTimestamp?': type(LastUpdatedTimestampSchema).and(
    type('unknown').describe(
      'The Unix epoch timestamp, in seconds, of when the account enrollment status was last updated.',
    ),
  ),
  'numberOfMemberAccountsOptedIn?': type(NumberOfMemberAccountsOptedInSchema).and(
    type('unknown').describe(
      'The count of organization member accounts that are opted in to the service, if your account is an organization management account.',
    ),
  ),
})

export type GetEnrollmentStatusResponse = typeof GetEnrollmentStatusResponseSchema.infer

export const GetEnrollmentStatusRequestSchema = type({})

export type GetEnrollmentStatusRequest = typeof GetEnrollmentStatusRequestSchema.infer

export const AccountEnrollmentStatusSchema = type({
  'accountId?': type(AccountIdSchema).and(
    type('unknown').describe('The Amazon Web Services account ID.'),
  ),
  'status?': type(StatusSchema).and(type('unknown').describe('The account enrollment status.')),
  'statusReason?': type(StatusReasonSchema).and(
    type('unknown').describe(
      '<p>The reason for the account enrollment status.</p> <p>For example, an account might show a status of <code>Pending</code> because member accounts of an organization require more time to be enrolled in the service.</p>',
    ),
  ),
  'lastUpdatedTimestamp?': type(LastUpdatedTimestampSchema).and(
    type('unknown').describe(
      'The Unix epoch timestamp, in seconds, of when the account enrollment status was last updated.',
    ),
  ),
}).describe(
  "Describes the enrollment status of an organization's member accounts in Compute Optimizer.",
)

export type AccountEnrollmentStatus = typeof AccountEnrollmentStatusSchema.infer

export const AccountEnrollmentStatusesSchema = type(AccountEnrollmentStatusSchema).array()

export type AccountEnrollmentStatuses = typeof AccountEnrollmentStatusesSchema.infer

export const GetEnrollmentStatusesForOrganizationResponseSchema = type({
  'accountEnrollmentStatuses?': type(AccountEnrollmentStatusesSchema).and(
    type('unknown').describe(
      'An array of objects that describe the enrollment statuses of organization member accounts.',
    ),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      '<p>The token to use to advance to the next page of account enrollment statuses.</p> <p>This value is null when there are no more pages of account enrollment statuses to return.</p>',
    ),
  ),
})

export type GetEnrollmentStatusesForOrganizationResponse =
  typeof GetEnrollmentStatusesForOrganizationResponseSchema.infer

export const EnrollmentFilterNameSchema = type("'Status'")

export type EnrollmentFilterName = typeof EnrollmentFilterNameSchema.infer

export const EnrollmentFilterSchema = type({
  'name?': type(EnrollmentFilterNameSchema).and(
    type('unknown').describe(
      '<p>The name of the filter.</p> <p>Specify <code>Status</code> to return accounts with a specific enrollment status (for example, <code>Active</code>).</p>',
    ),
  ),
  'values?': type(FilterValuesSchema).and(
    type('unknown').describe(
      '<p>The value of the filter.</p> <p>The valid values are <code>Active</code>, <code>Inactive</code>, <code>Pending</code>, and <code>Failed</code>.</p>',
    ),
  ),
}).describe(
  'Describes a filter that returns a more specific list of account enrollment statuses. Use this filter with the <a>GetEnrollmentStatusesForOrganization</a> action.',
)

export type EnrollmentFilter = typeof EnrollmentFilterSchema.infer

export const EnrollmentFiltersSchema = type(EnrollmentFilterSchema).array()

export type EnrollmentFilters = typeof EnrollmentFiltersSchema.infer

export const GetEnrollmentStatusesForOrganizationRequestSchema = type({
  'filters?': type(EnrollmentFiltersSchema).and(
    type('unknown').describe(
      'An array of objects to specify a filter that returns a more specific list of account enrollment statuses.',
    ),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The token to advance to the next page of account enrollment statuses.',
    ),
  ),
  'maxResults?': type(MaxResultsSchema).and(
    type('unknown').describe(
      '<p>The maximum number of account enrollment statuses to return with a single request. You can specify up to 100 statuses to return with each request.</p> <p>To retrieve the remaining results, make another request with the returned <code>nextToken</code> value.</p>',
    ),
  ),
})

export type GetEnrollmentStatusesForOrganizationRequest =
  typeof GetEnrollmentStatusesForOrganizationRequestSchema.infer

export const FunctionArnSchema = type('string')

export type FunctionArn = typeof FunctionArnSchema.infer

export const FunctionVersionSchema = type('string')

export type FunctionVersion = typeof FunctionVersionSchema.infer

export const NumberOfInvocationsSchema = type('number.integer')

export type NumberOfInvocations = typeof NumberOfInvocationsSchema.infer

export const LambdaFunctionMetricNameSchema = type("'Duration' | 'Memory'")

export type LambdaFunctionMetricName = typeof LambdaFunctionMetricNameSchema.infer

export const LambdaFunctionMetricStatisticSchema = type("'Maximum' | 'Average'")

export type LambdaFunctionMetricStatistic = typeof LambdaFunctionMetricStatisticSchema.infer

export const LambdaFunctionUtilizationMetricSchema = type({
  'name?': type(LambdaFunctionMetricNameSchema).and(
    type('unknown').describe(
      '<p>The name of the utilization metric.</p> <p>The following utilization metrics are available:</p> <ul> <li> <p> <code>Duration</code> - The amount of time that your function code spends processing an event.</p> </li> <li> <p> <code>Memory</code> - The amount of memory used per invocation.</p> </li> </ul>',
    ),
  ),
  'statistic?': type(LambdaFunctionMetricStatisticSchema).and(
    type('unknown').describe(
      '<p>The statistic of the utilization metric.</p> <p>The Compute Optimizer API, Command Line Interface (CLI), and SDKs return utilization metrics using only the <code>Maximum</code> statistic, which is the highest value observed during the specified period.</p> <p>The Compute Optimizer console displays graphs for some utilization metrics using the <code>Average</code> statistic, which is the value of <code>Sum</code> / <code>SampleCount</code> during the specified period. For more information, see <a href="https://docs.aws.amazon.com/compute-optimizer/latest/ug/viewing-recommendations.html">Viewing resource recommendations</a> in the <i>Compute Optimizer User Guide</i>. You can also get averaged utilization metric data for your resources using Amazon CloudWatch. For more information, see the <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/WhatIsCloudWatch.html">Amazon CloudWatch User Guide</a>.</p>',
    ),
  ),
  'value?': type(MetricValueSchema).and(
    type('unknown').describe('The value of the utilization metric.'),
  ),
}).describe('Describes a utilization metric of an Lambda function.')

export type LambdaFunctionUtilizationMetric = typeof LambdaFunctionUtilizationMetricSchema.infer

export const LambdaFunctionUtilizationMetricsSchema = type(
  LambdaFunctionUtilizationMetricSchema,
).array()

export type LambdaFunctionUtilizationMetrics = typeof LambdaFunctionUtilizationMetricsSchema.infer

export const LambdaFunctionRecommendationFindingSchema = type(
  "'Optimized' | 'NotOptimized' | 'Unavailable'",
)

export type LambdaFunctionRecommendationFinding =
  typeof LambdaFunctionRecommendationFindingSchema.infer

export const LambdaFunctionRecommendationFindingReasonCodeSchema = type(
  "'MemoryOverprovisioned' | 'MemoryUnderprovisioned' | 'InsufficientData' | 'Inconclusive'",
)

export type LambdaFunctionRecommendationFindingReasonCode =
  typeof LambdaFunctionRecommendationFindingReasonCodeSchema.infer

export const LambdaFunctionRecommendationFindingReasonCodesSchema = type(
  LambdaFunctionRecommendationFindingReasonCodeSchema,
).array()

export type LambdaFunctionRecommendationFindingReasonCodes =
  typeof LambdaFunctionRecommendationFindingReasonCodesSchema.infer

export const LambdaFunctionMemoryMetricNameSchema = type("'Duration'")

export type LambdaFunctionMemoryMetricName = typeof LambdaFunctionMemoryMetricNameSchema.infer

export const LambdaFunctionMemoryMetricStatisticSchema = type(
  "'LowerBound' | 'UpperBound' | 'Expected'",
)

export type LambdaFunctionMemoryMetricStatistic =
  typeof LambdaFunctionMemoryMetricStatisticSchema.infer

export const LambdaFunctionMemoryProjectedMetricSchema = type({
  'name?': type(LambdaFunctionMemoryMetricNameSchema).and(
    type('unknown').describe('The name of the projected utilization metric.'),
  ),
  'statistic?': type(LambdaFunctionMemoryMetricStatisticSchema).and(
    type('unknown').describe('The statistic of the projected utilization metric.'),
  ),
  'value?': type(MetricValueSchema).and(
    type('unknown').describe('The values of the projected utilization metrics.'),
  ),
}).describe('Describes a projected utilization metric of an Lambda function recommendation option.')

export type LambdaFunctionMemoryProjectedMetric =
  typeof LambdaFunctionMemoryProjectedMetricSchema.infer

export const LambdaFunctionMemoryProjectedMetricsSchema = type(
  LambdaFunctionMemoryProjectedMetricSchema,
).array()

export type LambdaFunctionMemoryProjectedMetrics =
  typeof LambdaFunctionMemoryProjectedMetricsSchema.infer

export const LambdaFunctionMemoryRecommendationOptionSchema = type({
  'rank?': type(RankSchema).and(
    type('unknown').describe(
      '<p>The rank of the function recommendation option.</p> <p>The top recommendation option is ranked as <code>1</code>.</p>',
    ),
  ),
  'memorySize?': type(MemorySizeSchema).and(
    type('unknown').describe('The memory size, in MB, of the function recommendation option.'),
  ),
  'projectedUtilizationMetrics?': type(LambdaFunctionMemoryProjectedMetricsSchema).and(
    type('unknown').describe(
      'An array of objects that describe the projected utilization metrics of the function recommendation option.',
    ),
  ),
  'savingsOpportunity?': type(SavingsOpportunitySchema).and(
    type('unknown').describe(
      'An object that describes the savings opportunity for the Lambda function recommendation option. Savings opportunity includes the estimated monthly savings amount and percentage.',
    ),
  ),
}).describe('Describes a recommendation option for an Lambda function.')

export type LambdaFunctionMemoryRecommendationOption =
  typeof LambdaFunctionMemoryRecommendationOptionSchema.infer

export const LambdaFunctionMemoryRecommendationOptionsSchema = type(
  LambdaFunctionMemoryRecommendationOptionSchema,
).array()

export type LambdaFunctionMemoryRecommendationOptions =
  typeof LambdaFunctionMemoryRecommendationOptionsSchema.infer

export const LambdaFunctionRecommendationSchema = type({
  'functionArn?': type(FunctionArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the current function.'),
  ),
  'functionVersion?': type(FunctionVersionSchema).and(
    type('unknown').describe('The version number of the current function.'),
  ),
  'accountId?': type(AccountIdSchema).and(
    type('unknown').describe('The Amazon Web Services account ID of the function.'),
  ),
  'currentMemorySize?': type(MemorySizeSchema).and(
    type('unknown').describe(
      "The amount of memory, in MB, that's allocated to the current function.",
    ),
  ),
  'numberOfInvocations?': type(NumberOfInvocationsSchema).and(
    type('unknown').describe(
      'The number of times your function code was applied during the look-back period.',
    ),
  ),
  'utilizationMetrics?': type(LambdaFunctionUtilizationMetricsSchema).and(
    type('unknown').describe(
      'An array of objects that describe the utilization metrics of the function.',
    ),
  ),
  'lookbackPeriodInDays?': type(LookBackPeriodInDaysSchema).and(
    type('unknown').describe(
      'The number of days for which utilization metrics were analyzed for the function.',
    ),
  ),
  'lastRefreshTimestamp?': type(LastRefreshTimestampSchema).and(
    type('unknown').describe(
      'The timestamp of when the function recommendation was last generated.',
    ),
  ),
  'finding?': type(LambdaFunctionRecommendationFindingSchema).and(
    type('unknown').describe(
      '<p>The finding classification of the function.</p> <p>Findings for functions include:</p> <ul> <li> <p> <b> <code>Optimized</code> </b> — The function is correctly provisioned to run your workload based on its current configuration and its utilization history. This finding classification does not include finding reason codes.</p> </li> <li> <p> <b> <code>NotOptimized</code> </b> — The function is performing at a higher level (over-provisioned) or at a lower level (under-provisioned) than required for your workload because its current configuration is not optimal. Over-provisioned resources might lead to unnecessary infrastructure cost, and under-provisioned resources might lead to poor application performance. This finding classification can include the <code>MemoryUnderprovisioned</code> and <code>MemoryUnderprovisioned</code> finding reason codes.</p> </li> <li> <p> <b> <code>Unavailable</code> </b> — Compute Optimizer was unable to generate a recommendation for the function. This could be because the function has not accumulated sufficient metric data, or the function does not qualify for a recommendation. This finding classification can include the <code>InsufficientData</code> and <code>Inconclusive</code> finding reason codes.</p> <note> <p>Functions with a finding of unavailable are not returned unless you specify the <code>filter</code> parameter with a value of <code>Unavailable</code> in your <code>GetLambdaFunctionRecommendations</code> request.</p> </note> </li> </ul>',
    ),
  ),
  'findingReasonCodes?': type(LambdaFunctionRecommendationFindingReasonCodesSchema).and(
    type('unknown').describe(
      '<p>The reason for the finding classification of the function.</p> <note> <p>Functions that have a finding classification of <code>Optimized</code> don\'t have a finding reason code.</p> </note> <p>Finding reason codes for functions include:</p> <ul> <li> <p> <b> <code>MemoryOverprovisioned</code> </b> — The function is over-provisioned when its memory configuration can be sized down while still meeting the performance requirements of your workload. An over-provisioned function might lead to unnecessary infrastructure cost. This finding reason code is part of the <code>NotOptimized</code> finding classification.</p> </li> <li> <p> <b> <code>MemoryUnderprovisioned</code> </b> — The function is under-provisioned when its memory configuration doesn\'t meet the performance requirements of the workload. An under-provisioned function might lead to poor application performance. This finding reason code is part of the <code>NotOptimized</code> finding classification.</p> </li> <li> <p> <b> <code>InsufficientData</code> </b> — The function does not have sufficient metric data for Compute Optimizer to generate a recommendation. For more information, see the <a href="https://docs.aws.amazon.com/compute-optimizer/latest/ug/requirements.html">Supported resources and requirements</a> in the <i>Compute Optimizer User Guide</i>. This finding reason code is part of the <code>Unavailable</code> finding classification.</p> </li> <li> <p> <b> <code>Inconclusive</code> </b> — The function does not qualify for a recommendation because Compute Optimizer cannot generate a recommendation with a high degree of confidence. This finding reason code is part of the <code>Unavailable</code> finding classification.</p> </li> </ul>',
    ),
  ),
  'memorySizeRecommendationOptions?': type(LambdaFunctionMemoryRecommendationOptionsSchema).and(
    type('unknown').describe(
      'An array of objects that describe the memory configuration recommendation options for the function.',
    ),
  ),
  'currentPerformanceRisk?': type(CurrentPerformanceRiskSchema).and(
    type('unknown').describe(
      'The risk of the current Lambda function not meeting the performance needs of its workloads. The higher the risk, the more likely the current Lambda function requires more memory.',
    ),
  ),
}).describe('Describes an Lambda function recommendation.')

export type LambdaFunctionRecommendation = typeof LambdaFunctionRecommendationSchema.infer

export const LambdaFunctionRecommendationsSchema = type(LambdaFunctionRecommendationSchema).array()

export type LambdaFunctionRecommendations = typeof LambdaFunctionRecommendationsSchema.infer

export const GetLambdaFunctionRecommendationsResponseSchema = type({
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      '<p>The token to use to advance to the next page of function recommendations.</p> <p>This value is null when there are no more pages of function recommendations to return.</p>',
    ),
  ),
  'lambdaFunctionRecommendations?': type(LambdaFunctionRecommendationsSchema).and(
    type('unknown').describe('An array of objects that describe function recommendations.'),
  ),
})

export type GetLambdaFunctionRecommendationsResponse =
  typeof GetLambdaFunctionRecommendationsResponseSchema.infer

export const FunctionArnsSchema = type(FunctionArnSchema).array()

export type FunctionArns = typeof FunctionArnsSchema.infer

export const GetLambdaFunctionRecommendationsRequestSchema = type({
  'functionArns?': type(FunctionArnsSchema).and(
    type('unknown').describe(
      '<p>The Amazon Resource Name (ARN) of the functions for which to return recommendations.</p> <p>You can specify a qualified or unqualified ARN. If you specify an unqualified ARN without a function version suffix, Compute Optimizer will return recommendations for the latest (<code>$LATEST</code>) version of the function. If you specify a qualified ARN with a version suffix, Compute Optimizer will return recommendations for the specified function version. For more information about using function versions, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/configuration-versions.html#versioning-versions-using">Using versions</a> in the <i>Lambda Developer Guide</i>.</p>',
    ),
  ),
  'accountIds?': type(AccountIdsSchema).and(
    type('unknown').describe(
      '<p>The ID of the Amazon Web Services account for which to return function recommendations.</p> <p>If your account is the management account of an organization, use this parameter to specify the member account for which you want to return function recommendations.</p> <p>Only one account ID can be specified per request.</p>',
    ),
  ),
  'filters?': type(LambdaFunctionRecommendationFiltersSchema).and(
    type('unknown').describe(
      'An array of objects to specify a filter that returns a more specific list of function recommendations.',
    ),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe('The token to advance to the next page of function recommendations.'),
  ),
  'maxResults?': type(MaxResultsSchema).and(
    type('unknown').describe(
      '<p>The maximum number of function recommendations to return with a single request.</p> <p>To retrieve the remaining results, make another request with the returned <code>nextToken</code> value.</p>',
    ),
  ),
})

export type GetLambdaFunctionRecommendationsRequest =
  typeof GetLambdaFunctionRecommendationsRequestSchema.infer

export const RecommendationPreferencesDetailSchema = type({
  'scope?': type(ScopeSchema).and(
    type('unknown').describe(
      '<p>An object that describes the scope of the recommendation preference.</p> <p>Recommendation preferences can be created at the organization level (for management accounts of an organization only), account level, and resource level. For more information, see <a href="https://docs.aws.amazon.com/compute-optimizer/latest/ug/enhanced-infrastructure-metrics.html">Activating enhanced infrastructure metrics</a> in the <i>Compute Optimizer User Guide</i>.</p>',
    ),
  ),
  'resourceType?': type(ResourceTypeSchema).and(
    type('unknown').describe(
      '<p>The target resource type of the recommendation preference to create.</p> <p>The <code>Ec2Instance</code> option encompasses standalone instances and instances that are part of Auto Scaling groups. The <code>AutoScalingGroup</code> option encompasses only instances that are part of an Auto Scaling group.</p>',
    ),
  ),
  'enhancedInfrastructureMetrics?': type(EnhancedInfrastructureMetricsSchema).and(
    type('unknown').describe(
      '<p>The status of the enhanced infrastructure metrics recommendation preference.</p> <p>When the recommendations page is refreshed, a status of <code>Active</code> confirms that the preference is applied to the recommendations, and a status of <code>Inactive</code> confirms that the preference isn\'t yet applied to recommendations.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/compute-optimizer/latest/ug/enhanced-infrastructure-metrics.html">Enhanced infrastructure metrics</a> in the <i>Compute Optimizer User Guide</i>.</p>',
    ),
  ),
  'inferredWorkloadTypes?': type(InferredWorkloadTypesPreferenceSchema).and(
    type('unknown').describe(
      "<p>The status of the inferred workload types recommendation preference.</p> <p>When the recommendations page is refreshed, a status of <code>Active</code> confirms that the preference is applied to the recommendations, and a status of <code>Inactive</code> confirms that the preference isn't yet applied to recommendations.</p>",
    ),
  ),
  'externalMetricsPreference?': type(ExternalMetricsPreferenceSchema).and(
    type('unknown').describe(
      "<p> An object that describes the external metrics recommendation preference. </p> <p> If the preference is applied in the latest recommendation refresh, an object with a valid <code>source</code> value appears in the response. If the preference isn't applied to the recommendations already, then this object doesn't appear in the response. </p>",
    ),
  ),
}).describe('Describes a recommendation preference.')

export type RecommendationPreferencesDetail = typeof RecommendationPreferencesDetailSchema.infer

export const RecommendationPreferencesDetailsSchema = type(
  RecommendationPreferencesDetailSchema,
).array()

export type RecommendationPreferencesDetails = typeof RecommendationPreferencesDetailsSchema.infer

export const GetRecommendationPreferencesResponseSchema = type({
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      '<p>The token to use to advance to the next page of recommendation preferences.</p> <p>This value is null when there are no more pages of recommendation preferences to return.</p>',
    ),
  ),
  'recommendationPreferencesDetails?': type(RecommendationPreferencesDetailsSchema).and(
    type('unknown').describe('An array of objects that describe recommendation preferences.'),
  ),
})

export type GetRecommendationPreferencesResponse =
  typeof GetRecommendationPreferencesResponseSchema.infer

export const GetRecommendationPreferencesRequestSchema = type({
  resourceType: type(ResourceTypeSchema).and(
    type('unknown').describe(
      '<p>The target resource type of the recommendation preference for which to return preferences.</p> <p>The <code>Ec2Instance</code> option encompasses standalone instances and instances that are part of Auto Scaling groups. The <code>AutoScalingGroup</code> option encompasses only instances that are part of an Auto Scaling group.</p> <note> <p>The valid values for this parameter are <code>Ec2Instance</code> and <code>AutoScalingGroup</code>.</p> </note>',
    ),
  ),
  'scope?': type(ScopeSchema).and(
    type('unknown').describe(
      '<p>An object that describes the scope of the recommendation preference to return.</p> <p>You can return recommendation preferences that are created at the organization level (for management accounts of an organization only), account level, and resource level. For more information, see <a href="https://docs.aws.amazon.com/compute-optimizer/latest/ug/enhanced-infrastructure-metrics.html">Activating enhanced infrastructure metrics</a> in the <i>Compute Optimizer User Guide</i>.</p>',
    ),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The token to advance to the next page of recommendation preferences.',
    ),
  ),
  'maxResults?': type(MaxResultsSchema).and(
    type('unknown').describe(
      '<p>The maximum number of recommendation preferences to return with a single request.</p> <p>To retrieve the remaining results, make another request with the returned <code>nextToken</code> value.</p>',
    ),
  ),
})

export type GetRecommendationPreferencesRequest =
  typeof GetRecommendationPreferencesRequestSchema.infer

export const SummaryValueSchema = type('number')

export type SummaryValue = typeof SummaryValueSchema.infer

export const FindingReasonCodeSchema = type("'MemoryOverprovisioned' | 'MemoryUnderprovisioned'")

export type FindingReasonCode = typeof FindingReasonCodeSchema.infer

export const ReasonCodeSummarySchema = type({
  'name?': type(FindingReasonCodeSchema).and(
    type('unknown').describe('The name of the finding reason code.'),
  ),
  'value?': type(SummaryValueSchema).and(
    type('unknown').describe('The value of the finding reason code summary.'),
  ),
}).describe('A summary of a finding reason code.')

export type ReasonCodeSummary = typeof ReasonCodeSummarySchema.infer

export const ReasonCodeSummariesSchema = type(ReasonCodeSummarySchema).array()

export type ReasonCodeSummaries = typeof ReasonCodeSummariesSchema.infer

export const SummarySchema = type({
  'name?': type(FindingSchema).and(
    type('unknown').describe('The finding classification of the recommendation.'),
  ),
  'value?': type(SummaryValueSchema).and(
    type('unknown').describe('The value of the recommendation summary.'),
  ),
  'reasonCodeSummaries?': type(ReasonCodeSummariesSchema).and(
    type('unknown').describe('An array of objects that summarize a finding reason code.'),
  ),
}).describe('The summary of a recommendation.')

export type Summary = typeof SummarySchema.infer

export const SummariesSchema = type(SummarySchema).array()

export type Summaries = typeof SummariesSchema.infer

export const HighSchema = type('number.integer')

export type High = typeof HighSchema.infer

export const MediumSchema = type('number.integer')

export type Medium = typeof MediumSchema.infer

export const LowSchema = type('number.integer')

export type Low = typeof LowSchema.infer

export const VeryLowSchema = type('number.integer')

export type VeryLow = typeof VeryLowSchema.infer

export const CurrentPerformanceRiskRatingsSchema = type({
  'high?': type(HighSchema).and(
    type('unknown').describe(
      'A count of the applicable resource types with a high performance risk rating.',
    ),
  ),
  'medium?': type(MediumSchema).and(
    type('unknown').describe(
      'A count of the applicable resource types with a medium performance risk rating.',
    ),
  ),
  'low?': type(LowSchema).and(
    type('unknown').describe(
      'A count of the applicable resource types with a low performance risk rating.',
    ),
  ),
  'veryLow?': type(VeryLowSchema).and(
    type('unknown').describe(
      'A count of the applicable resource types with a very low performance risk rating.',
    ),
  ),
}).describe(
  '<p>Describes the performance risk ratings for a given resource type.</p> <p>Resources with a <code>high</code> or <code>medium</code> rating are at risk of not meeting the performance needs of their workloads, while resources with a <code>low</code> rating are performing well in their workloads.</p>',
)

export type CurrentPerformanceRiskRatings = typeof CurrentPerformanceRiskRatingsSchema.infer

export const RecommendationSummarySchema = type({
  'summaries?': type(SummariesSchema).and(
    type('unknown').describe('An array of objects that describe a recommendation summary.'),
  ),
  'recommendationResourceType?': type(RecommendationSourceTypeSchema).and(
    type('unknown').describe('The resource type that the recommendation summary applies to.'),
  ),
  'accountId?': type(AccountIdSchema).and(
    type('unknown').describe('The Amazon Web Services account ID of the recommendation summary.'),
  ),
  'savingsOpportunity?': type(SavingsOpportunitySchema).and(
    type('unknown').describe(
      'An object that describes the savings opportunity for a given resource type. Savings opportunity includes the estimated monthly savings amount and percentage.',
    ),
  ),
  'currentPerformanceRiskRatings?': type(CurrentPerformanceRiskRatingsSchema).and(
    type('unknown').describe(
      'An object that describes the performance risk ratings for a given resource type.',
    ),
  ),
}).describe('A summary of a recommendation.')

export type RecommendationSummary = typeof RecommendationSummarySchema.infer

export const RecommendationSummariesSchema = type(RecommendationSummarySchema).array()

export type RecommendationSummaries = typeof RecommendationSummariesSchema.infer

export const GetRecommendationSummariesResponseSchema = type({
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      '<p>The token to use to advance to the next page of recommendation summaries.</p> <p>This value is null when there are no more pages of recommendation summaries to return.</p>',
    ),
  ),
  'recommendationSummaries?': type(RecommendationSummariesSchema).and(
    type('unknown').describe('An array of objects that summarize a recommendation.'),
  ),
})

export type GetRecommendationSummariesResponse =
  typeof GetRecommendationSummariesResponseSchema.infer

export const GetRecommendationSummariesRequestSchema = type({
  'accountIds?': type(AccountIdsSchema).and(
    type('unknown').describe(
      '<p>The ID of the Amazon Web Services account for which to return recommendation summaries.</p> <p>If your account is the management account of an organization, use this parameter to specify the member account for which you want to return recommendation summaries.</p> <p>Only one account ID can be specified per request.</p>',
    ),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe('The token to advance to the next page of recommendation summaries.'),
  ),
  'maxResults?': type(MaxResultsSchema).and(
    type('unknown').describe(
      '<p>The maximum number of recommendation summaries to return with a single request.</p> <p>To retrieve the remaining results, make another request with the returned <code>nextToken</code> value.</p>',
    ),
  ),
})

export type GetRecommendationSummariesRequest = typeof GetRecommendationSummariesRequestSchema.infer

export const PutRecommendationPreferencesResponseSchema = type({})

export type PutRecommendationPreferencesResponse =
  typeof PutRecommendationPreferencesResponseSchema.infer

export const PutRecommendationPreferencesRequestSchema = type({
  resourceType: type(ResourceTypeSchema).and(
    type('unknown').describe(
      '<p>The target resource type of the recommendation preference to create.</p> <p>The <code>Ec2Instance</code> option encompasses standalone instances and instances that are part of Auto Scaling groups. The <code>AutoScalingGroup</code> option encompasses only instances that are part of an Auto Scaling group.</p> <note> <p>The valid values for this parameter are <code>Ec2Instance</code> and <code>AutoScalingGroup</code>.</p> </note>',
    ),
  ),
  'scope?': type(ScopeSchema).and(
    type('unknown').describe(
      '<p>An object that describes the scope of the recommendation preference to create.</p> <p>You can create recommendation preferences at the organization level (for management accounts of an organization only), account level, and resource level. For more information, see <a href="https://docs.aws.amazon.com/compute-optimizer/latest/ug/enhanced-infrastructure-metrics.html">Activating enhanced infrastructure metrics</a> in the <i>Compute Optimizer User Guide</i>.</p> <note> <p>You cannot create recommendation preferences for Auto Scaling groups at the organization and account levels. You can create recommendation preferences for Auto Scaling groups only at the resource level by specifying a scope name of <code>ResourceArn</code> and a scope value of the Auto Scaling group Amazon Resource Name (ARN). This will configure the preference for all instances that are part of the specified Auto Scaling group. You also cannot create recommendation preferences at the resource level for instances that are part of an Auto Scaling group. You can create recommendation preferences at the resource level only for standalone instances.</p> </note>',
    ),
  ),
  'enhancedInfrastructureMetrics?': type(EnhancedInfrastructureMetricsSchema).and(
    type('unknown').describe(
      '<p>The status of the enhanced infrastructure metrics recommendation preference to create or update.</p> <p>Specify the <code>Active</code> status to activate the preference, or specify <code>Inactive</code> to deactivate the preference.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/compute-optimizer/latest/ug/enhanced-infrastructure-metrics.html">Enhanced infrastructure metrics</a> in the <i>Compute Optimizer User Guide</i>.</p>',
    ),
  ),
  'inferredWorkloadTypes?': type(InferredWorkloadTypesPreferenceSchema).and(
    type('unknown').describe(
      '<p>The status of the inferred workload types recommendation preference to create or update.</p> <note> <p>The inferred workload type feature is active by default. To deactivate it, create a recommendation preference.</p> </note> <p>Specify the <code>Inactive</code> status to deactivate the feature, or specify <code>Active</code> to activate it.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/compute-optimizer/latest/ug/inferred-workload-types.html">Inferred workload types</a> in the <i>Compute Optimizer User Guide</i>.</p>',
    ),
  ),
  'externalMetricsPreference?': type(ExternalMetricsPreferenceSchema).and(
    type('unknown').describe(
      '<p>The provider of the external metrics recommendation preference to create or update.</p> <p>Specify a valid provider in the <code>source</code> field to activate the preference. To delete this preference, see the <a>DeleteRecommendationPreferences</a> action.</p> <p>This preference can only be set for the <code>Ec2Instance</code> resource type.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/compute-optimizer/latest/ug/external-metrics-ingestion.html">External metrics ingestion</a> in the <i>Compute Optimizer User Guide</i>.</p>',
    ),
  ),
})

export type PutRecommendationPreferencesRequest =
  typeof PutRecommendationPreferencesRequestSchema.infer

export const UpdateEnrollmentStatusResponseSchema = type({
  'status?': type(StatusSchema).and(
    type('unknown').describe('The enrollment status of the account.'),
  ),
  'statusReason?': type(StatusReasonSchema).and(
    type('unknown').describe(
      'The reason for the enrollment status of the account. For example, an account might show a status of <code>Pending</code> because member accounts of an organization require more time to be enrolled in the service.',
    ),
  ),
})

export type UpdateEnrollmentStatusResponse = typeof UpdateEnrollmentStatusResponseSchema.infer

export const UpdateEnrollmentStatusRequestSchema = type({
  status: type(StatusSchema).and(
    type('unknown').describe(
      '<p>The new enrollment status of the account.</p> <p>The following status options are available:</p> <ul> <li> <p> <code>Active</code> - Opts in your account to the Compute Optimizer service. Compute Optimizer begins analyzing the configuration and utilization metrics of your Amazon Web Services resources after you opt in. For more information, see <a href="https://docs.aws.amazon.com/compute-optimizer/latest/ug/metrics.html">Metrics analyzed by Compute Optimizer</a> in the <i>Compute Optimizer User Guide</i>.</p> </li> <li> <p> <code>Inactive</code> - Opts out your account from the Compute Optimizer service. Your account\'s recommendations and related metrics data will be deleted from Compute Optimizer after you opt out.</p> </li> </ul> <note> <p>The <code>Pending</code> and <code>Failed</code> options cannot be used to update the enrollment status of an account. They are returned in the response of a request to update the enrollment status of an account.</p> </note>',
    ),
  ),
  'includeMemberAccounts?': type(IncludeMemberAccountsSchema).and(
    type('unknown').describe(
      'Indicates whether to enroll member accounts of the organization if the account is the management account of an organization.',
    ),
  ),
})

export type UpdateEnrollmentStatusRequest = typeof UpdateEnrollmentStatusRequestSchema.infer

export const XAmzContentSha256ParamsSchema = type('string')
export const XAmzDateParamsSchema = type('string')
export const XAmzAlgorithmParamsSchema = type('string')
export const XAmzCredentialParamsSchema = type('string')
export const XAmzSecurityTokenParamsSchema = type('string')
export const XAmzSignatureParamsSchema = type('string')
export const XAmzSignedHeadersParamsSchema = type('string')

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}

export const postXAmzTargetComputeOptimizerServiceDeleteRecommendationPreferencesHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'ComputeOptimizerService.DeleteRecommendationPreferences'",
      })['~standard'],
    },
    json: { '~standard': DeleteRecommendationPreferencesRequestSchema['~standard'] },
    response: { '~standard': DeleteRecommendationPreferencesResponseSchema['~standard'] },
  })

export const postXAmzTargetComputeOptimizerServiceDescribeRecommendationExportJobsHandler =
  defineHandler({
    query: { '~standard': type({ 'maxResults?': 'string', 'nextToken?': 'string' })['~standard'] },
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'ComputeOptimizerService.DescribeRecommendationExportJobs'",
      })['~standard'],
    },
    json: { '~standard': DescribeRecommendationExportJobsRequestSchema['~standard'] },
    response: { '~standard': DescribeRecommendationExportJobsResponseSchema['~standard'] },
  })

export const postXAmzTargetComputeOptimizerServiceExportAutoScalingGroupRecommendationsHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'ComputeOptimizerService.ExportAutoScalingGroupRecommendations'",
      })['~standard'],
    },
    json: { '~standard': ExportAutoScalingGroupRecommendationsRequestSchema['~standard'] },
    response: { '~standard': ExportAutoScalingGroupRecommendationsResponseSchema['~standard'] },
  })

export const postXAmzTargetComputeOptimizerServiceExportEBSVolumeRecommendationsHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'ComputeOptimizerService.ExportEBSVolumeRecommendations'",
      })['~standard'],
    },
    json: { '~standard': ExportEBSVolumeRecommendationsRequestSchema['~standard'] },
    response: { '~standard': ExportEBSVolumeRecommendationsResponseSchema['~standard'] },
  })

export const postXAmzTargetComputeOptimizerServiceExportEC2InstanceRecommendationsHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'ComputeOptimizerService.ExportEC2InstanceRecommendations'",
      })['~standard'],
    },
    json: { '~standard': ExportEC2InstanceRecommendationsRequestSchema['~standard'] },
    response: { '~standard': ExportEC2InstanceRecommendationsResponseSchema['~standard'] },
  })

export const postXAmzTargetComputeOptimizerServiceExportECSServiceRecommendationsHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'ComputeOptimizerService.ExportECSServiceRecommendations'",
      })['~standard'],
    },
    json: { '~standard': ExportECSServiceRecommendationsRequestSchema['~standard'] },
    response: { '~standard': ExportECSServiceRecommendationsResponseSchema['~standard'] },
  })

export const postXAmzTargetComputeOptimizerServiceExportLambdaFunctionRecommendationsHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'ComputeOptimizerService.ExportLambdaFunctionRecommendations'",
      })['~standard'],
    },
    json: { '~standard': ExportLambdaFunctionRecommendationsRequestSchema['~standard'] },
    response: { '~standard': ExportLambdaFunctionRecommendationsResponseSchema['~standard'] },
  })

export const postXAmzTargetComputeOptimizerServiceGetAutoScalingGroupRecommendationsHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'ComputeOptimizerService.GetAutoScalingGroupRecommendations'",
      })['~standard'],
    },
    json: { '~standard': GetAutoScalingGroupRecommendationsRequestSchema['~standard'] },
    response: { '~standard': GetAutoScalingGroupRecommendationsResponseSchema['~standard'] },
  })

export const postXAmzTargetComputeOptimizerServiceGetEBSVolumeRecommendationsHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'ComputeOptimizerService.GetEBSVolumeRecommendations'",
      })['~standard'],
    },
    json: { '~standard': GetEBSVolumeRecommendationsRequestSchema['~standard'] },
    response: { '~standard': GetEBSVolumeRecommendationsResponseSchema['~standard'] },
  })

export const postXAmzTargetComputeOptimizerServiceGetEC2InstanceRecommendationsHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'ComputeOptimizerService.GetEC2InstanceRecommendations'",
      })['~standard'],
    },
    json: { '~standard': GetEC2InstanceRecommendationsRequestSchema['~standard'] },
    response: { '~standard': GetEC2InstanceRecommendationsResponseSchema['~standard'] },
  })

export const postXAmzTargetComputeOptimizerServiceGetEC2RecommendationProjectedMetricsHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'ComputeOptimizerService.GetEC2RecommendationProjectedMetrics'",
      })['~standard'],
    },
    json: { '~standard': GetEC2RecommendationProjectedMetricsRequestSchema['~standard'] },
    response: { '~standard': GetEC2RecommendationProjectedMetricsResponseSchema['~standard'] },
  })

export const postXAmzTargetComputeOptimizerServiceGetECSServiceRecommendationProjectedMetricsHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'ComputeOptimizerService.GetECSServiceRecommendationProjectedMetrics'",
      })['~standard'],
    },
    json: { '~standard': GetECSServiceRecommendationProjectedMetricsRequestSchema['~standard'] },
    response: {
      '~standard': GetECSServiceRecommendationProjectedMetricsResponseSchema['~standard'],
    },
  })

export const postXAmzTargetComputeOptimizerServiceGetECSServiceRecommendationsHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'ComputeOptimizerService.GetECSServiceRecommendations'",
      })['~standard'],
    },
    json: { '~standard': GetECSServiceRecommendationsRequestSchema['~standard'] },
    response: { '~standard': GetECSServiceRecommendationsResponseSchema['~standard'] },
  })

export const postXAmzTargetComputeOptimizerServiceGetEffectiveRecommendationPreferencesHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'ComputeOptimizerService.GetEffectiveRecommendationPreferences'",
      })['~standard'],
    },
    json: { '~standard': GetEffectiveRecommendationPreferencesRequestSchema['~standard'] },
    response: { '~standard': GetEffectiveRecommendationPreferencesResponseSchema['~standard'] },
  })

export const postXAmzTargetComputeOptimizerServiceGetEnrollmentStatusHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'ComputeOptimizerService.GetEnrollmentStatus'",
    })['~standard'],
  },
  json: { '~standard': GetEnrollmentStatusRequestSchema['~standard'] },
  response: { '~standard': GetEnrollmentStatusResponseSchema['~standard'] },
})

export const postXAmzTargetComputeOptimizerServiceGetEnrollmentStatusesForOrganizationHandler =
  defineHandler({
    query: { '~standard': type({ 'maxResults?': 'string', 'nextToken?': 'string' })['~standard'] },
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'ComputeOptimizerService.GetEnrollmentStatusesForOrganization'",
      })['~standard'],
    },
    json: { '~standard': GetEnrollmentStatusesForOrganizationRequestSchema['~standard'] },
    response: { '~standard': GetEnrollmentStatusesForOrganizationResponseSchema['~standard'] },
  })

export const postXAmzTargetComputeOptimizerServiceGetLambdaFunctionRecommendationsHandler =
  defineHandler({
    query: { '~standard': type({ 'maxResults?': 'string', 'nextToken?': 'string' })['~standard'] },
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'ComputeOptimizerService.GetLambdaFunctionRecommendations'",
      })['~standard'],
    },
    json: { '~standard': GetLambdaFunctionRecommendationsRequestSchema['~standard'] },
    response: { '~standard': GetLambdaFunctionRecommendationsResponseSchema['~standard'] },
  })

export const postXAmzTargetComputeOptimizerServiceGetRecommendationPreferencesHandler =
  defineHandler({
    query: { '~standard': type({ 'maxResults?': 'string', 'nextToken?': 'string' })['~standard'] },
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'ComputeOptimizerService.GetRecommendationPreferences'",
      })['~standard'],
    },
    json: { '~standard': GetRecommendationPreferencesRequestSchema['~standard'] },
    response: { '~standard': GetRecommendationPreferencesResponseSchema['~standard'] },
  })

export const postXAmzTargetComputeOptimizerServiceGetRecommendationSummariesHandler = defineHandler(
  {
    query: { '~standard': type({ 'maxResults?': 'string', 'nextToken?': 'string' })['~standard'] },
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'ComputeOptimizerService.GetRecommendationSummaries'",
      })['~standard'],
    },
    json: { '~standard': GetRecommendationSummariesRequestSchema['~standard'] },
    response: { '~standard': GetRecommendationSummariesResponseSchema['~standard'] },
  },
)

export const postXAmzTargetComputeOptimizerServicePutRecommendationPreferencesHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'ComputeOptimizerService.PutRecommendationPreferences'",
      })['~standard'],
    },
    json: { '~standard': PutRecommendationPreferencesRequestSchema['~standard'] },
    response: { '~standard': PutRecommendationPreferencesResponseSchema['~standard'] },
  })

export const postXAmzTargetComputeOptimizerServiceUpdateEnrollmentStatusHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'ComputeOptimizerService.UpdateEnrollmentStatus'",
    })['~standard'],
  },
  json: { '~standard': UpdateEnrollmentStatusRequestSchema['~standard'] },
  response: { '~standard': UpdateEnrollmentStatusResponseSchema['~standard'] },
})
