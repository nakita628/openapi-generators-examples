import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const DeleteRecommendationPreferencesResponseSchema = z.object({})

export type DeleteRecommendationPreferencesResponse = z.infer<
  typeof DeleteRecommendationPreferencesResponseSchema
>

export const ResourceTypeSchema = z.enum([
  'Ec2Instance',
  'AutoScalingGroup',
  'EbsVolume',
  'LambdaFunction',
  'NotApplicable',
  'EcsService',
])

export type ResourceType = z.infer<typeof ResourceTypeSchema>

export const ScopeNameSchema = z.enum(['Organization', 'AccountId', 'ResourceArn'])

export type ScopeName = z.infer<typeof ScopeNameSchema>

export const ScopeValueSchema = z.string()

export type ScopeValue = z.infer<typeof ScopeValueSchema>

export const ScopeSchema = z
  .object({
    name: z
      .intersection(
        ScopeNameSchema,
        z
          .any()
          .meta({
            description:
              '<p>The name of the scope.</p> <p>The following scopes are possible:</p> <ul> <li> <p> <code>Organization</code> - Specifies that the recommendation preference applies at the organization level, for all member accounts of an organization.</p> </li> <li> <p> <code>AccountId</code> - Specifies that the recommendation preference applies at the account level, for all resources of a given resource type in an account.</p> </li> <li> <p> <code>ResourceArn</code> - Specifies that the recommendation preference applies at the individual resource level.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    value: z
      .intersection(
        ScopeValueSchema,
        z
          .any()
          .meta({
            description:
              '<p>The value of the scope.</p> <p>If you specified the <code>name</code> of the scope as:</p> <ul> <li> <p> <code>Organization</code> - The <code>value</code> must be <code>ALL_ACCOUNTS</code>.</p> </li> <li> <p> <code>AccountId</code> - The <code>value</code> must be a 12-digit Amazon Web Services account ID.</p> </li> <li> <p> <code>ResourceArn</code> - The <code>value</code> must be the Amazon Resource Name (ARN) of an EC2 instance or an Auto Scaling group.</p> </li> </ul> <p>Only EC2 instance and Auto Scaling group ARNs are currently supported.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Describes the scope of a recommendation preference.</p> <p>Recommendation preferences can be created at the organization level (for management accounts of an organization only), account level, and resource level. For more information, see <a href="https://docs.aws.amazon.com/compute-optimizer/latest/ug/enhanced-infrastructure-metrics.html">Activating enhanced infrastructure metrics</a> in the <i>Compute Optimizer User Guide</i>.</p> <note> <p>You cannot create recommendation preferences for Auto Scaling groups at the organization and account levels. You can create recommendation preferences for Auto Scaling groups only at the resource level by specifying a scope name of <code>ResourceArn</code> and a scope value of the Auto Scaling group Amazon Resource Name (ARN). This will configure the preference for all instances that are part of the specified Auto Scaling group. You also cannot create recommendation preferences at the resource level for instances that are part of an Auto Scaling group. You can create recommendation preferences at the resource level only for standalone instances.</p> </note>',
  })

export type Scope = z.infer<typeof ScopeSchema>

export const RecommendationPreferenceNameSchema = z.enum([
  'EnhancedInfrastructureMetrics',
  'InferredWorkloadTypes',
  'ExternalMetricsPreference',
])

export type RecommendationPreferenceName = z.infer<typeof RecommendationPreferenceNameSchema>

export const RecommendationPreferenceNamesSchema = z.array(RecommendationPreferenceNameSchema)

export type RecommendationPreferenceNames = z.infer<typeof RecommendationPreferenceNamesSchema>

export const DeleteRecommendationPreferencesRequestSchema = z.object({
  resourceType: z.intersection(
    ResourceTypeSchema,
    z
      .any()
      .meta({
        description:
          '<p>The target resource type of the recommendation preference to delete.</p> <p>The <code>Ec2Instance</code> option encompasses standalone instances and instances that are part of Auto Scaling groups. The <code>AutoScalingGroup</code> option encompasses only instances that are part of an Auto Scaling group.</p> <note> <p>The valid values for this parameter are <code>Ec2Instance</code> and <code>AutoScalingGroup</code>.</p> </note>',
      }),
  ),
  scope: z
    .intersection(
      ScopeSchema,
      z
        .any()
        .meta({
          description:
            '<p>An object that describes the scope of the recommendation preference to delete.</p> <p>You can delete recommendation preferences that are created at the organization level (for management accounts of an organization only), account level, and resource level. For more information, see <a href="https://docs.aws.amazon.com/compute-optimizer/latest/ug/enhanced-infrastructure-metrics.html">Activating enhanced infrastructure metrics</a> in the <i>Compute Optimizer User Guide</i>.</p>',
        }),
    )
    .exactOptional(),
  recommendationPreferenceNames: z.intersection(
    RecommendationPreferenceNamesSchema,
    z.any().meta({ description: 'The name of the recommendation preference to delete.' }),
  ),
})

export type DeleteRecommendationPreferencesRequest = z.infer<
  typeof DeleteRecommendationPreferencesRequestSchema
>

export const OptInRequiredExceptionSchema = z.any()

export type OptInRequiredException = z.infer<typeof OptInRequiredExceptionSchema>

export const InternalServerExceptionSchema = z.any()

export type InternalServerException = z.infer<typeof InternalServerExceptionSchema>

export const ServiceUnavailableExceptionSchema = z.any()

export type ServiceUnavailableException = z.infer<typeof ServiceUnavailableExceptionSchema>

export const AccessDeniedExceptionSchema = z.any()

export type AccessDeniedException = z.infer<typeof AccessDeniedExceptionSchema>

export const InvalidParameterValueExceptionSchema = z.any()

export type InvalidParameterValueException = z.infer<typeof InvalidParameterValueExceptionSchema>

export const ResourceNotFoundExceptionSchema = z.any()

export type ResourceNotFoundException = z.infer<typeof ResourceNotFoundExceptionSchema>

export const MissingAuthenticationTokenSchema = z.any()

export type MissingAuthenticationToken = z.infer<typeof MissingAuthenticationTokenSchema>

export const ThrottlingExceptionSchema = z.any()

export type ThrottlingException = z.infer<typeof ThrottlingExceptionSchema>

export const JobIdSchema = z.string()

export type JobId = z.infer<typeof JobIdSchema>

export const DestinationBucketSchema = z.string()

export type DestinationBucket = z.infer<typeof DestinationBucketSchema>

export const DestinationKeySchema = z.string()

export type DestinationKey = z.infer<typeof DestinationKeySchema>

export const MetadataKeySchema = z.string()

export type MetadataKey = z.infer<typeof MetadataKeySchema>

export const S3DestinationSchema = z
  .object({
    bucket: z
      .intersection(
        DestinationBucketSchema,
        z
          .any()
          .meta({
            description:
              'The name of the Amazon S3 bucket used as the destination of an export file.',
          }),
      )
      .exactOptional(),
    key: z
      .intersection(
        DestinationKeySchema,
        z
          .any()
          .meta({
            description:
              '<p>The Amazon S3 bucket key of an export file.</p> <p>The key uniquely identifies the object, or export file, in the S3 bucket.</p>',
          }),
      )
      .exactOptional(),
    metadataKey: z
      .intersection(
        MetadataKeySchema,
        z
          .any()
          .meta({
            description:
              '<p>The Amazon S3 bucket key of a metadata file.</p> <p>The key uniquely identifies the object, or metadata file, in the S3 bucket.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Describes the destination Amazon Simple Storage Service (Amazon S3) bucket name and object keys of a recommendations export file, and its associated metadata file.',
  })

export type S3Destination = z.infer<typeof S3DestinationSchema>

export const ExportDestinationSchema = z
  .object({
    s3: z
      .intersection(
        S3DestinationSchema,
        z
          .any()
          .meta({
            description:
              'An object that describes the destination Amazon Simple Storage Service (Amazon S3) bucket name and object keys of a recommendations export file, and its associated metadata file.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Describes the destination of the recommendations export and metadata files.',
  })

export type ExportDestination = z.infer<typeof ExportDestinationSchema>

export const JobStatusSchema = z.enum(['Queued', 'InProgress', 'Complete', 'Failed'])

export type JobStatus = z.infer<typeof JobStatusSchema>

export const CreationTimestampSchema = z.iso.datetime({ offset: true })

export type CreationTimestamp = z.infer<typeof CreationTimestampSchema>

export const LastUpdatedTimestampSchema = z.iso.datetime({ offset: true })

export type LastUpdatedTimestamp = z.infer<typeof LastUpdatedTimestampSchema>

export const FailureReasonSchema = z.string()

export type FailureReason = z.infer<typeof FailureReasonSchema>

export const RecommendationExportJobSchema = z
  .object({
    jobId: z
      .intersection(
        JobIdSchema,
        z.any().meta({ description: 'The identification number of the export job.' }),
      )
      .exactOptional(),
    destination: z
      .intersection(
        ExportDestinationSchema,
        z
          .any()
          .meta({ description: 'An object that describes the destination of the export file.' }),
      )
      .exactOptional(),
    resourceType: z
      .intersection(
        ResourceTypeSchema,
        z.any().meta({ description: 'The resource type of the exported recommendations.' }),
      )
      .exactOptional(),
    status: z
      .intersection(JobStatusSchema, z.any().meta({ description: 'The status of the export job.' }))
      .exactOptional(),
    creationTimestamp: z
      .intersection(
        CreationTimestampSchema,
        z.any().meta({ description: 'The timestamp of when the export job was created.' }),
      )
      .exactOptional(),
    lastUpdatedTimestamp: z
      .intersection(
        LastUpdatedTimestampSchema,
        z.any().meta({ description: 'The timestamp of when the export job was last updated.' }),
      )
      .exactOptional(),
    failureReason: z
      .intersection(
        FailureReasonSchema,
        z.any().meta({ description: 'The reason for an export job failure.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Describes a recommendation export job.</p> <p>Use the <a>DescribeRecommendationExportJobs</a> action to view your recommendation export jobs.</p> <p>Use the <a>ExportAutoScalingGroupRecommendations</a> or <a>ExportEC2InstanceRecommendations</a> actions to request an export of your recommendations.</p>',
  })

export type RecommendationExportJob = z.infer<typeof RecommendationExportJobSchema>

export const RecommendationExportJobsSchema = z.array(RecommendationExportJobSchema)

export type RecommendationExportJobs = z.infer<typeof RecommendationExportJobsSchema>

export const NextTokenSchema = z.string()

export type NextToken = z.infer<typeof NextTokenSchema>

export const DescribeRecommendationExportJobsResponseSchema = z.object({
  recommendationExportJobs: z
    .intersection(
      RecommendationExportJobsSchema,
      z
        .any()
        .meta({ description: 'An array of objects that describe recommendation export jobs.' }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            '<p>The token to use to advance to the next page of export jobs.</p> <p>This value is null when there are no more pages of export jobs to return.</p>',
        }),
    )
    .exactOptional(),
})

export type DescribeRecommendationExportJobsResponse = z.infer<
  typeof DescribeRecommendationExportJobsResponseSchema
>

export const JobIdsSchema = z.array(JobIdSchema)

export type JobIds = z.infer<typeof JobIdsSchema>

export const JobFilterNameSchema = z.enum(['ResourceType', 'JobStatus'])

export type JobFilterName = z.infer<typeof JobFilterNameSchema>

export const FilterValueSchema = z.string()

export type FilterValue = z.infer<typeof FilterValueSchema>

export const FilterValuesSchema = z.array(FilterValueSchema)

export type FilterValues = z.infer<typeof FilterValuesSchema>

export const JobFilterSchema = z
  .object({
    name: z
      .intersection(
        JobFilterNameSchema,
        z
          .any()
          .meta({
            description:
              '<p>The name of the filter.</p> <p>Specify <code>ResourceType</code> to return export jobs of a specific resource type (for example, <code>Ec2Instance</code>).</p> <p>Specify <code>JobStatus</code> to return export jobs with a specific status (e.g, <code>Complete</code>).</p>',
          }),
      )
      .exactOptional(),
    values: z
      .intersection(
        FilterValuesSchema,
        z
          .any()
          .meta({
            description:
              '<p>The value of the filter.</p> <p>The valid values for this parameter are as follows, depending on what you specify for the <code>name</code> parameter:</p> <ul> <li> <p>Specify <code>Ec2Instance</code> or <code>AutoScalingGroup</code> if you specify the <code>name</code> parameter as <code>ResourceType</code>. There is no filter for EBS volumes because volume recommendations cannot be exported at this time.</p> </li> <li> <p>Specify <code>Queued</code>, <code>InProgress</code>, <code>Complete</code>, or <code>Failed</code> if you specify the <code>name</code> parameter as <code>JobStatus</code>.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Describes a filter that returns a more specific list of recommendation export jobs. Use this filter with the <a>DescribeRecommendationExportJobs</a> action.</p> <p>You can use <code>EBSFilter</code> with the <a>GetEBSVolumeRecommendations</a> action, <code>LambdaFunctionRecommendationFilter</code> with the <a>GetLambdaFunctionRecommendations</a> action, and <code>Filter</code> with the <a>GetAutoScalingGroupRecommendations</a> and <a>GetEC2InstanceRecommendations</a> actions.</p>',
  })

export type JobFilter = z.infer<typeof JobFilterSchema>

export const JobFiltersSchema = z.array(JobFilterSchema)

export type JobFilters = z.infer<typeof JobFiltersSchema>

export const MaxResultsSchema = z.int().min(0).max(1000)

export type MaxResults = z.infer<typeof MaxResultsSchema>

export const DescribeRecommendationExportJobsRequestSchema = z.object({
  jobIds: z
    .intersection(
      JobIdsSchema,
      z
        .any()
        .meta({
          description:
            '<p>The identification numbers of the export jobs to return.</p> <p>An export job ID is returned when you create an export using the <a>ExportAutoScalingGroupRecommendations</a> or <a>ExportEC2InstanceRecommendations</a> actions.</p> <p>All export jobs created in the last seven days are returned if this parameter is omitted.</p>',
        }),
    )
    .exactOptional(),
  filters: z
    .intersection(
      JobFiltersSchema,
      z
        .any()
        .meta({
          description:
            'An array of objects to specify a filter that returns a more specific list of export jobs.',
        }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      NextTokenSchema,
      z.any().meta({ description: 'The token to advance to the next page of export jobs.' }),
    )
    .exactOptional(),
  maxResults: z
    .intersection(
      MaxResultsSchema,
      z
        .any()
        .meta({
          description:
            '<p>The maximum number of export jobs to return with a single request.</p> <p>To retrieve the remaining results, make another request with the returned <code>nextToken</code> value.</p>',
        }),
    )
    .exactOptional(),
})

export type DescribeRecommendationExportJobsRequest = z.infer<
  typeof DescribeRecommendationExportJobsRequestSchema
>

export const ExportAutoScalingGroupRecommendationsResponseSchema = z.object({
  jobId: z
    .intersection(
      JobIdSchema,
      z
        .any()
        .meta({
          description:
            '<p>The identification number of the export job.</p> <p>Use the <a>DescribeRecommendationExportJobs</a> action, and specify the job ID to view the status of an export job.</p>',
        }),
    )
    .exactOptional(),
  s3Destination: z
    .intersection(
      S3DestinationSchema,
      z
        .any()
        .meta({
          description:
            'An object that describes the destination Amazon S3 bucket of a recommendations export file.',
        }),
    )
    .exactOptional(),
})

export type ExportAutoScalingGroupRecommendationsResponse = z.infer<
  typeof ExportAutoScalingGroupRecommendationsResponseSchema
>

export const AccountIdSchema = z.string()

export type AccountId = z.infer<typeof AccountIdSchema>

export const AccountIdsSchema = z.array(AccountIdSchema)

export type AccountIds = z.infer<typeof AccountIdsSchema>

export const FilterNameSchema = z.enum([
  'Finding',
  'FindingReasonCodes',
  'RecommendationSourceType',
])

export type FilterName = z.infer<typeof FilterNameSchema>

export const FilterSchema = z
  .object({
    name: z
      .intersection(
        FilterNameSchema,
        z
          .any()
          .meta({
            description:
              '<p>The name of the filter.</p> <p>Specify <code>Finding</code> to return recommendations with a specific finding classification (for example, <code>Underprovisioned</code>).</p> <p>Specify <code>RecommendationSourceType</code> to return recommendations of a specific resource type (for example, <code>Ec2Instance</code>).</p> <p>Specify <code>FindingReasonCodes</code> to return recommendations with a specific finding reason code (for example, <code>CPUUnderprovisioned</code>).</p>',
          }),
      )
      .exactOptional(),
    values: z
      .intersection(
        FilterValuesSchema,
        z
          .any()
          .meta({
            description:
              "<p>The value of the filter.</p> <p>The valid values for this parameter are as follows, depending on what you specify for the <code>name</code> parameter and the resource type that you wish to filter results for:</p> <ul> <li> <p>Specify <code>Optimized</code> or <code>NotOptimized</code> if you specify the <code>name</code> parameter as <code>Finding</code> and you want to filter results for Auto Scaling groups.</p> </li> <li> <p>Specify <code>Underprovisioned</code>, <code>Overprovisioned</code>, or <code>Optimized</code> if you specify the <code>name</code> parameter as <code>Finding</code> and you want to filter results for EC2 instances.</p> </li> <li> <p>Specify <code>Ec2Instance</code> or <code>AutoScalingGroup</code> if you specify the <code>name</code> parameter as <code>RecommendationSourceType</code>.</p> </li> <li> <p>Specify one of the following options if you specify the <code>name</code> parameter as <code>FindingReasonCodes</code>:</p> <ul> <li> <p> <b> <code>CPUOverprovisioned</code> </b> — The instance’s CPU configuration can be sized down while still meeting the performance requirements of your workload.</p> </li> <li> <p> <b> <code>CPUUnderprovisioned</code> </b> — The instance’s CPU configuration doesn't meet the performance requirements of your workload and there is an alternative instance type that provides better CPU performance.</p> </li> <li> <p> <b> <code>MemoryOverprovisioned</code> </b> — The instance’s memory configuration can be sized down while still meeting the performance requirements of your workload.</p> </li> <li> <p> <b> <code>MemoryUnderprovisioned</code> </b> — The instance’s memory configuration doesn't meet the performance requirements of your workload and there is an alternative instance type that provides better memory performance.</p> </li> <li> <p> <b> <code>EBSThroughputOverprovisioned</code> </b> — The instance’s EBS throughput configuration can be sized down while still meeting the performance requirements of your workload.</p> </li> <li> <p> <b> <code>EBSThroughputUnderprovisioned</code> </b> — The instance’s EBS throughput configuration doesn't meet the performance requirements of your workload and there is an alternative instance type that provides better EBS throughput performance.</p> </li> <li> <p> <b> <code>EBSIOPSOverprovisioned</code> </b> — The instance’s EBS IOPS configuration can be sized down while still meeting the performance requirements of your workload.</p> </li> <li> <p> <b> <code>EBSIOPSUnderprovisioned</code> </b> — The instance’s EBS IOPS configuration doesn't meet the performance requirements of your workload and there is an alternative instance type that provides better EBS IOPS performance.</p> </li> <li> <p> <b> <code>NetworkBandwidthOverprovisioned</code> </b> — The instance’s network bandwidth configuration can be sized down while still meeting the performance requirements of your workload.</p> </li> <li> <p> <b> <code>NetworkBandwidthUnderprovisioned</code> </b> — The instance’s network bandwidth configuration doesn't meet the performance requirements of your workload and there is an alternative instance type that provides better network bandwidth performance. This finding reason happens when the <code>NetworkIn</code> or <code>NetworkOut</code> performance of an instance is impacted.</p> </li> <li> <p> <b> <code>NetworkPPSOverprovisioned</code> </b> — The instance’s network PPS (packets per second) configuration can be sized down while still meeting the performance requirements of your workload.</p> </li> <li> <p> <b> <code>NetworkPPSUnderprovisioned</code> </b> — The instance’s network PPS (packets per second) configuration doesn't meet the performance requirements of your workload and there is an alternative instance type that provides better network PPS performance.</p> </li> <li> <p> <b> <code>DiskIOPSOverprovisioned</code> </b> — The instance’s disk IOPS configuration can be sized down while still meeting the performance requirements of your workload.</p> </li> <li> <p> <b> <code>DiskIOPSUnderprovisioned</code> </b> — The instance’s disk IOPS configuration doesn't meet the performance requirements of your workload and there is an alternative instance type that provides better disk IOPS performance.</p> </li> <li> <p> <b> <code>DiskThroughputOverprovisioned</code> </b> — The instance’s disk throughput configuration can be sized down while still meeting the performance requirements of your workload.</p> </li> <li> <p> <b> <code>DiskThroughputUnderprovisioned</code> </b> — The instance’s disk throughput configuration doesn't meet the performance requirements of your workload and there is an alternative instance type that provides better disk throughput performance.</p> </li> </ul> </li> </ul>",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Describes a filter that returns a more specific list of recommendations. Use this filter with the <a>GetAutoScalingGroupRecommendations</a> and <a>GetEC2InstanceRecommendations</a> actions.</p> <p>You can use <code>EBSFilter</code> with the <a>GetEBSVolumeRecommendations</a> action, <code>LambdaFunctionRecommendationFilter</code> with the <a>GetLambdaFunctionRecommendations</a> action, and <code>JobFilter</code> with the <a>DescribeRecommendationExportJobs</a> action.</p>',
  })

export type Filter = z.infer<typeof FilterSchema>

export const FiltersSchema = z.array(FilterSchema)

export type Filters = z.infer<typeof FiltersSchema>

export const ExportableAutoScalingGroupFieldSchema = z.enum([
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
])

export type ExportableAutoScalingGroupField = z.infer<typeof ExportableAutoScalingGroupFieldSchema>

export const ExportableAutoScalingGroupFieldsSchema = z.array(ExportableAutoScalingGroupFieldSchema)

export type ExportableAutoScalingGroupFields = z.infer<
  typeof ExportableAutoScalingGroupFieldsSchema
>

export const DestinationKeyPrefixSchema = z.string()

export type DestinationKeyPrefix = z.infer<typeof DestinationKeyPrefixSchema>

export const S3DestinationConfigSchema = z
  .object({
    bucket: z
      .intersection(
        DestinationBucketSchema,
        z
          .any()
          .meta({
            description:
              'The name of the Amazon S3 bucket to use as the destination for an export job.',
          }),
      )
      .exactOptional(),
    keyPrefix: z
      .intersection(
        DestinationKeyPrefixSchema,
        z.any().meta({ description: 'The Amazon S3 bucket prefix for an export job.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Describes the destination Amazon Simple Storage Service (Amazon S3) bucket name and key prefix for a recommendations export job.</p> <p>You must create the destination Amazon S3 bucket for your recommendations export before you create the export job. Compute Optimizer does not create the S3 bucket for you. After you create the S3 bucket, ensure that it has the required permission policy to allow Compute Optimizer to write the export file to it. If you plan to specify an object prefix when you create the export job, you must include the object prefix in the policy that you add to the S3 bucket. For more information, see <a href="https://docs.aws.amazon.com/compute-optimizer/latest/ug/create-s3-bucket-policy-for-compute-optimizer.html">Amazon S3 Bucket Policy for Compute Optimizer</a> in the <i>Compute Optimizer User Guide</i>.</p>',
  })

export type S3DestinationConfig = z.infer<typeof S3DestinationConfigSchema>

export const FileFormatSchema = z.literal('Csv')

export type FileFormat = z.infer<typeof FileFormatSchema>

export const IncludeMemberAccountsSchema = z.boolean()

export type IncludeMemberAccounts = z.infer<typeof IncludeMemberAccountsSchema>

export const CpuVendorArchitectureSchema = z.enum(['AWS_ARM64', 'CURRENT'])

export type CpuVendorArchitecture = z.infer<typeof CpuVendorArchitectureSchema>

export const CpuVendorArchitecturesSchema = z.array(CpuVendorArchitectureSchema)

export type CpuVendorArchitectures = z.infer<typeof CpuVendorArchitecturesSchema>

export const RecommendationPreferencesSchema = z
  .object({
    cpuVendorArchitectures: z
      .intersection(
        CpuVendorArchitecturesSchema,
        z
          .any()
          .meta({
            description:
              '<p>Specifies the CPU vendor and architecture for Amazon EC2 instance and Auto Scaling group recommendations.</p> <p>For example, when you specify <code>AWS_ARM64</code> with:</p> <ul> <li> <p>A <a>GetEC2InstanceRecommendations</a> or <a>GetAutoScalingGroupRecommendations</a> request, Compute Optimizer returns recommendations that consist of Graviton2 instance types only.</p> </li> <li> <p>A <a>GetEC2RecommendationProjectedMetrics</a> request, Compute Optimizer returns projected utilization metrics for Graviton2 instance type recommendations only.</p> </li> <li> <p>A <a>ExportEC2InstanceRecommendations</a> or <a>ExportAutoScalingGroupRecommendations</a> request, Compute Optimizer exports recommendations that consist of Graviton2 instance types only.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Describes the recommendation preferences to return in the response of a <a>GetAutoScalingGroupRecommendations</a>, <a>GetEC2InstanceRecommendations</a>, and <a>GetEC2RecommendationProjectedMetrics</a> request.',
  })

export type RecommendationPreferences = z.infer<typeof RecommendationPreferencesSchema>

export const ExportAutoScalingGroupRecommendationsRequestSchema = z.object({
  accountIds: z
    .intersection(
      AccountIdsSchema,
      z
        .any()
        .meta({
          description:
            '<p>The IDs of the Amazon Web Services accounts for which to export Auto Scaling group recommendations.</p> <p>If your account is the management account of an organization, use this parameter to specify the member account for which you want to export recommendations.</p> <p>This parameter cannot be specified together with the include member accounts parameter. The parameters are mutually exclusive.</p> <p>Recommendations for member accounts are not included in the export if this parameter, or the include member accounts parameter, is omitted.</p> <p>You can specify multiple account IDs per request.</p>',
        }),
    )
    .exactOptional(),
  filters: z
    .intersection(
      FiltersSchema,
      z
        .any()
        .meta({
          description:
            'An array of objects to specify a filter that exports a more specific set of Auto Scaling group recommendations.',
        }),
    )
    .exactOptional(),
  fieldsToExport: z
    .intersection(
      ExportableAutoScalingGroupFieldsSchema,
      z
        .any()
        .meta({
          description:
            'The recommendations data to include in the export file. For more information about the fields that can be exported, see <a href="https://docs.aws.amazon.com/compute-optimizer/latest/ug/exporting-recommendations.html#exported-files">Exported files</a> in the <i>Compute Optimizer User Guide</i>.',
        }),
    )
    .exactOptional(),
  s3DestinationConfig: z.intersection(
    S3DestinationConfigSchema,
    z
      .any()
      .meta({
        description:
          '<p>An object to specify the destination Amazon Simple Storage Service (Amazon S3) bucket name and key prefix for the export job.</p> <p>You must create the destination Amazon S3 bucket for your recommendations export before you create the export job. Compute Optimizer does not create the S3 bucket for you. After you create the S3 bucket, ensure that it has the required permissions policy to allow Compute Optimizer to write the export file to it. If you plan to specify an object prefix when you create the export job, you must include the object prefix in the policy that you add to the S3 bucket. For more information, see <a href="https://docs.aws.amazon.com/compute-optimizer/latest/ug/create-s3-bucket-policy-for-compute-optimizer.html">Amazon S3 Bucket Policy for Compute Optimizer</a> in the <i>Compute Optimizer User Guide</i>.</p>',
      }),
  ),
  fileFormat: z
    .intersection(
      FileFormatSchema,
      z
        .any()
        .meta({
          description:
            '<p>The format of the export file.</p> <p>The only export file format currently supported is <code>Csv</code>.</p>',
        }),
    )
    .exactOptional(),
  includeMemberAccounts: z
    .intersection(
      IncludeMemberAccountsSchema,
      z
        .any()
        .meta({
          description:
            '<p>Indicates whether to include recommendations for resources in all member accounts of the organization if your account is the management account of an organization.</p> <p>The member accounts must also be opted in to Compute Optimizer, and trusted access for Compute Optimizer must be enabled in the organization account. For more information, see <a href="https://docs.aws.amazon.com/compute-optimizer/latest/ug/security-iam.html#trusted-service-access">Compute Optimizer and Amazon Web Services Organizations trusted access</a> in the <i>Compute Optimizer User Guide</i>.</p> <p>Recommendations for member accounts of the organization are not included in the export file if this parameter is omitted.</p> <p>This parameter cannot be specified together with the account IDs parameter. The parameters are mutually exclusive.</p> <p>Recommendations for member accounts are not included in the export if this parameter, or the account IDs parameter, is omitted.</p>',
        }),
    )
    .exactOptional(),
  recommendationPreferences: z
    .intersection(
      RecommendationPreferencesSchema,
      z
        .any()
        .meta({
          description:
            'An object to specify the preferences for the Auto Scaling group recommendations to export.',
        }),
    )
    .exactOptional(),
})

export type ExportAutoScalingGroupRecommendationsRequest = z.infer<
  typeof ExportAutoScalingGroupRecommendationsRequestSchema
>

export const LimitExceededExceptionSchema = z.any()

export type LimitExceededException = z.infer<typeof LimitExceededExceptionSchema>

export const ExportEBSVolumeRecommendationsResponseSchema = z.object({
  jobId: z
    .intersection(
      JobIdSchema,
      z
        .any()
        .meta({
          description:
            '<p>The identification number of the export job.</p> <p>Use the <a>DescribeRecommendationExportJobs</a> action, and specify the job ID to view the status of an export job.</p>',
        }),
    )
    .exactOptional(),
  s3Destination: S3DestinationSchema.exactOptional(),
})

export type ExportEBSVolumeRecommendationsResponse = z.infer<
  typeof ExportEBSVolumeRecommendationsResponseSchema
>

export const EBSFilterNameSchema = z.literal('Finding')

export type EBSFilterName = z.infer<typeof EBSFilterNameSchema>

export const EBSFilterSchema = z
  .object({
    name: z
      .intersection(
        EBSFilterNameSchema,
        z
          .any()
          .meta({
            description:
              '<p>The name of the filter.</p> <p>Specify <code>Finding</code> to return recommendations with a specific finding classification (for example, <code>NotOptimized</code>).</p>',
          }),
      )
      .exactOptional(),
    values: z
      .intersection(
        FilterValuesSchema,
        z
          .any()
          .meta({
            description:
              '<p>The value of the filter.</p> <p>The valid values are <code>Optimized</code>, or <code>NotOptimized</code>.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Describes a filter that returns a more specific list of Amazon Elastic Block Store (Amazon EBS) volume recommendations. Use this filter with the <a>GetEBSVolumeRecommendations</a> action.</p> <p>You can use <code>LambdaFunctionRecommendationFilter</code> with the <a>GetLambdaFunctionRecommendations</a> action, <code>JobFilter</code> with the <a>DescribeRecommendationExportJobs</a> action, and <code>Filter</code> with the <a>GetAutoScalingGroupRecommendations</a> and <a>GetEC2InstanceRecommendations</a> actions.</p>',
  })

export type EBSFilter = z.infer<typeof EBSFilterSchema>

export const EBSFiltersSchema = z.array(EBSFilterSchema)

export type EBSFilters = z.infer<typeof EBSFiltersSchema>

export const ExportableVolumeFieldSchema = z.enum([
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
])

export type ExportableVolumeField = z.infer<typeof ExportableVolumeFieldSchema>

export const ExportableVolumeFieldsSchema = z.array(ExportableVolumeFieldSchema)

export type ExportableVolumeFields = z.infer<typeof ExportableVolumeFieldsSchema>

export const ExportEBSVolumeRecommendationsRequestSchema = z.object({
  accountIds: z
    .intersection(
      AccountIdsSchema,
      z
        .any()
        .meta({
          description:
            '<p>The IDs of the Amazon Web Services accounts for which to export Amazon EBS volume recommendations.</p> <p>If your account is the management account of an organization, use this parameter to specify the member account for which you want to export recommendations.</p> <p>This parameter cannot be specified together with the include member accounts parameter. The parameters are mutually exclusive.</p> <p>Recommendations for member accounts are not included in the export if this parameter, or the include member accounts parameter, is omitted.</p> <p>You can specify multiple account IDs per request.</p>',
        }),
    )
    .exactOptional(),
  filters: z
    .intersection(
      EBSFiltersSchema,
      z
        .any()
        .meta({
          description:
            'An array of objects to specify a filter that exports a more specific set of Amazon EBS volume recommendations.',
        }),
    )
    .exactOptional(),
  fieldsToExport: z
    .intersection(
      ExportableVolumeFieldsSchema,
      z
        .any()
        .meta({
          description:
            'The recommendations data to include in the export file. For more information about the fields that can be exported, see <a href="https://docs.aws.amazon.com/compute-optimizer/latest/ug/exporting-recommendations.html#exported-files">Exported files</a> in the <i>Compute Optimizer User Guide</i>.',
        }),
    )
    .exactOptional(),
  s3DestinationConfig: S3DestinationConfigSchema,
  fileFormat: z
    .intersection(
      FileFormatSchema,
      z
        .any()
        .meta({
          description:
            '<p>The format of the export file.</p> <p>The only export file format currently supported is <code>Csv</code>.</p>',
        }),
    )
    .exactOptional(),
  includeMemberAccounts: z
    .intersection(
      IncludeMemberAccountsSchema,
      z
        .any()
        .meta({
          description:
            '<p>Indicates whether to include recommendations for resources in all member accounts of the organization if your account is the management account of an organization.</p> <p>The member accounts must also be opted in to Compute Optimizer, and trusted access for Compute Optimizer must be enabled in the organization account. For more information, see <a href="https://docs.aws.amazon.com/compute-optimizer/latest/ug/security-iam.html#trusted-service-access">Compute Optimizer and Amazon Web Services Organizations trusted access</a> in the <i>Compute Optimizer User Guide</i>.</p> <p>Recommendations for member accounts of the organization are not included in the export file if this parameter is omitted.</p> <p>This parameter cannot be specified together with the account IDs parameter. The parameters are mutually exclusive.</p> <p>Recommendations for member accounts are not included in the export if this parameter, or the account IDs parameter, is omitted.</p>',
        }),
    )
    .exactOptional(),
})

export type ExportEBSVolumeRecommendationsRequest = z.infer<
  typeof ExportEBSVolumeRecommendationsRequestSchema
>

export const ExportEC2InstanceRecommendationsResponseSchema = z.object({
  jobId: z
    .intersection(
      JobIdSchema,
      z
        .any()
        .meta({
          description:
            '<p>The identification number of the export job.</p> <p>Use the <a>DescribeRecommendationExportJobs</a> action, and specify the job ID to view the status of an export job.</p>',
        }),
    )
    .exactOptional(),
  s3Destination: z
    .intersection(
      S3DestinationSchema,
      z
        .any()
        .meta({
          description:
            'An object that describes the destination Amazon S3 bucket of a recommendations export file.',
        }),
    )
    .exactOptional(),
})

export type ExportEC2InstanceRecommendationsResponse = z.infer<
  typeof ExportEC2InstanceRecommendationsResponseSchema
>

export const ExportableInstanceFieldSchema = z.enum([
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
])

export type ExportableInstanceField = z.infer<typeof ExportableInstanceFieldSchema>

export const ExportableInstanceFieldsSchema = z.array(ExportableInstanceFieldSchema)

export type ExportableInstanceFields = z.infer<typeof ExportableInstanceFieldsSchema>

export const ExportEC2InstanceRecommendationsRequestSchema = z.object({
  accountIds: z
    .intersection(
      AccountIdsSchema,
      z
        .any()
        .meta({
          description:
            '<p>The IDs of the Amazon Web Services accounts for which to export instance recommendations.</p> <p>If your account is the management account of an organization, use this parameter to specify the member account for which you want to export recommendations.</p> <p>This parameter cannot be specified together with the include member accounts parameter. The parameters are mutually exclusive.</p> <p>Recommendations for member accounts are not included in the export if this parameter, or the include member accounts parameter, is omitted.</p> <p>You can specify multiple account IDs per request.</p>',
        }),
    )
    .exactOptional(),
  filters: z
    .intersection(
      FiltersSchema,
      z
        .any()
        .meta({
          description:
            'An array of objects to specify a filter that exports a more specific set of instance recommendations.',
        }),
    )
    .exactOptional(),
  fieldsToExport: z
    .intersection(
      ExportableInstanceFieldsSchema,
      z
        .any()
        .meta({
          description:
            'The recommendations data to include in the export file. For more information about the fields that can be exported, see <a href="https://docs.aws.amazon.com/compute-optimizer/latest/ug/exporting-recommendations.html#exported-files">Exported files</a> in the <i>Compute Optimizer User Guide</i>.',
        }),
    )
    .exactOptional(),
  s3DestinationConfig: z.intersection(
    S3DestinationConfigSchema,
    z
      .any()
      .meta({
        description:
          '<p>An object to specify the destination Amazon Simple Storage Service (Amazon S3) bucket name and key prefix for the export job.</p> <p>You must create the destination Amazon S3 bucket for your recommendations export before you create the export job. Compute Optimizer does not create the S3 bucket for you. After you create the S3 bucket, ensure that it has the required permissions policy to allow Compute Optimizer to write the export file to it. If you plan to specify an object prefix when you create the export job, you must include the object prefix in the policy that you add to the S3 bucket. For more information, see <a href="https://docs.aws.amazon.com/compute-optimizer/latest/ug/create-s3-bucket-policy-for-compute-optimizer.html">Amazon S3 Bucket Policy for Compute Optimizer</a> in the <i>Compute Optimizer User Guide</i>.</p>',
      }),
  ),
  fileFormat: z
    .intersection(
      FileFormatSchema,
      z
        .any()
        .meta({
          description:
            '<p>The format of the export file.</p> <p>The only export file format currently supported is <code>Csv</code>.</p>',
        }),
    )
    .exactOptional(),
  includeMemberAccounts: z
    .intersection(
      IncludeMemberAccountsSchema,
      z
        .any()
        .meta({
          description:
            '<p>Indicates whether to include recommendations for resources in all member accounts of the organization if your account is the management account of an organization.</p> <p>The member accounts must also be opted in to Compute Optimizer, and trusted access for Compute Optimizer must be enabled in the organization account. For more information, see <a href="https://docs.aws.amazon.com/compute-optimizer/latest/ug/security-iam.html#trusted-service-access">Compute Optimizer and Amazon Web Services Organizations trusted access</a> in the <i>Compute Optimizer User Guide</i>.</p> <p>Recommendations for member accounts of the organization are not included in the export file if this parameter is omitted.</p> <p>Recommendations for member accounts are not included in the export if this parameter, or the account IDs parameter, is omitted.</p>',
        }),
    )
    .exactOptional(),
  recommendationPreferences: z
    .intersection(
      RecommendationPreferencesSchema,
      z
        .any()
        .meta({
          description:
            'An object to specify the preferences for the Amazon EC2 instance recommendations to export.',
        }),
    )
    .exactOptional(),
})

export type ExportEC2InstanceRecommendationsRequest = z.infer<
  typeof ExportEC2InstanceRecommendationsRequestSchema
>

export const ExportECSServiceRecommendationsResponseSchema = z.object({
  jobId: z
    .intersection(
      JobIdSchema,
      z
        .any()
        .meta({
          description:
            '<p> The identification number of the export job. </p> <p>To view the status of an export job, use the <a>DescribeRecommendationExportJobs</a> action and specify the job ID. </p>',
        }),
    )
    .exactOptional(),
  s3Destination: S3DestinationSchema.exactOptional(),
})

export type ExportECSServiceRecommendationsResponse = z.infer<
  typeof ExportECSServiceRecommendationsResponseSchema
>

export const ECSServiceRecommendationFilterNameSchema = z.enum(['Finding', 'FindingReasonCode'])

export type ECSServiceRecommendationFilterName = z.infer<
  typeof ECSServiceRecommendationFilterNameSchema
>

export const ECSServiceRecommendationFilterSchema = z
  .object({
    name: z
      .intersection(
        ECSServiceRecommendationFilterNameSchema,
        z
          .any()
          .meta({
            description:
              '<p> The name of the filter. </p> <p> Specify <code>Finding</code> to return recommendations with a specific finding classification. </p> <p> Specify <code>FindingReasonCode</code> to return recommendations with a specific finding reason code. </p>',
          }),
      )
      .exactOptional(),
    values: z
      .intersection(
        FilterValuesSchema,
        z
          .any()
          .meta({
            description:
              '<p> The value of the filter. </p> <p>The valid values for this parameter are as follows:</p> <ul> <li> <p>If you specify the <code>name</code> parameter as <code>Finding</code>, specify <code>Optimized</code>, <code>NotOptimized</code>, or <code>Unavailable</code>.</p> </li> <li> <p>If you specify the <code>name</code> parameter as <code>FindingReasonCode</code>, specify <code>CPUUnderprovisioned</code>, <code>CPUOverprovisioned</code>, <code>MemoryUnderprovisioned</code>, or <code>MemoryOverprovisioned</code>.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      ' Describes a filter that returns a more specific list of Amazon ECS service recommendations. Use this filter with the <a>GetECSServiceRecommendations</a> action. ',
  })

export type ECSServiceRecommendationFilter = z.infer<typeof ECSServiceRecommendationFilterSchema>

export const ECSServiceRecommendationFiltersSchema = z.array(ECSServiceRecommendationFilterSchema)

export type ECSServiceRecommendationFilters = z.infer<typeof ECSServiceRecommendationFiltersSchema>

export const ExportableECSServiceFieldSchema = z.enum([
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
])

export type ExportableECSServiceField = z.infer<typeof ExportableECSServiceFieldSchema>

export const ExportableECSServiceFieldsSchema = z.array(ExportableECSServiceFieldSchema)

export type ExportableECSServiceFields = z.infer<typeof ExportableECSServiceFieldsSchema>

export const ExportECSServiceRecommendationsRequestSchema = z.object({
  accountIds: z
    .intersection(
      AccountIdsSchema,
      z
        .any()
        .meta({
          description:
            "<p> The Amazon Web Services account IDs for the export Amazon ECS service recommendations. </p> <p>If your account is the management account or the delegated administrator of an organization, use this parameter to specify the member account you want to export recommendations to.</p> <p>This parameter can't be specified together with the include member accounts parameter. The parameters are mutually exclusive.</p> <p>If this parameter or the include member accounts parameter is omitted, the recommendations for member accounts aren't included in the export.</p> <p>You can specify multiple account IDs per request.</p>",
        }),
    )
    .exactOptional(),
  filters: z
    .intersection(
      ECSServiceRecommendationFiltersSchema,
      z
        .any()
        .meta({
          description:
            ' An array of objects to specify a filter that exports a more specific set of Amazon ECS service recommendations. ',
        }),
    )
    .exactOptional(),
  fieldsToExport: z
    .intersection(
      ExportableECSServiceFieldsSchema,
      z
        .any()
        .meta({
          description:
            'The recommendations data to include in the export file. For more information about the fields that can be exported, see <a href="https://docs.aws.amazon.com/compute-optimizer/latest/ug/exporting-recommendations.html#exported-files">Exported files</a> in the <i>Compute Optimizer User Guide</i>.',
        }),
    )
    .exactOptional(),
  s3DestinationConfig: S3DestinationConfigSchema,
  fileFormat: z
    .intersection(
      FileFormatSchema,
      z
        .any()
        .meta({
          description:
            '<p> The format of the export file. </p> <p>The CSV file is the only export file format currently supported.</p>',
        }),
    )
    .exactOptional(),
  includeMemberAccounts: z
    .intersection(
      IncludeMemberAccountsSchema,
      z
        .any()
        .meta({
          description:
            '<p>If your account is the management account or the delegated administrator of an organization, this parameter indicates whether to include recommendations for resources in all member accounts of the organization.</p> <p>The member accounts must also be opted in to Compute Optimizer, and trusted access for Compute Optimizer must be enabled in the organization account. For more information, see <a href="https://docs.aws.amazon.com/compute-optimizer/latest/ug/security-iam.html#trusted-service-access">Compute Optimizer and Amazon Web Services Organizations trusted access</a> in the <i>Compute Optimizer User Guide</i>.</p> <p>If this parameter is omitted, recommendations for member accounts of the organization aren\'t included in the export file.</p> <p>If this parameter or the account ID parameter is omitted, recommendations for member accounts aren\'t included in the export.</p>',
        }),
    )
    .exactOptional(),
})

export type ExportECSServiceRecommendationsRequest = z.infer<
  typeof ExportECSServiceRecommendationsRequestSchema
>

export const ExportLambdaFunctionRecommendationsResponseSchema = z.object({
  jobId: z
    .intersection(
      JobIdSchema,
      z
        .any()
        .meta({
          description:
            '<p>The identification number of the export job.</p> <p>Use the <a>DescribeRecommendationExportJobs</a> action, and specify the job ID to view the status of an export job.</p>',
        }),
    )
    .exactOptional(),
  s3Destination: S3DestinationSchema.exactOptional(),
})

export type ExportLambdaFunctionRecommendationsResponse = z.infer<
  typeof ExportLambdaFunctionRecommendationsResponseSchema
>

export const LambdaFunctionRecommendationFilterNameSchema = z.enum(['Finding', 'FindingReasonCode'])

export type LambdaFunctionRecommendationFilterName = z.infer<
  typeof LambdaFunctionRecommendationFilterNameSchema
>

export const LambdaFunctionRecommendationFilterSchema = z
  .object({
    name: z
      .intersection(
        LambdaFunctionRecommendationFilterNameSchema,
        z
          .any()
          .meta({
            description:
              '<p>The name of the filter.</p> <p>Specify <code>Finding</code> to return recommendations with a specific finding classification (for example, <code>NotOptimized</code>).</p> <p>Specify <code>FindingReasonCode</code> to return recommendations with a specific finding reason code (for example, <code>MemoryUnderprovisioned</code>).</p>',
          }),
      )
      .exactOptional(),
    values: z
      .intersection(
        FilterValuesSchema,
        z
          .any()
          .meta({
            description:
              '<p>The value of the filter.</p> <p>The valid values for this parameter are as follows, depending on what you specify for the <code>name</code> parameter:</p> <ul> <li> <p>Specify <code>Optimized</code>, <code>NotOptimized</code>, or <code>Unavailable</code> if you specify the <code>name</code> parameter as <code>Finding</code>.</p> </li> <li> <p>Specify <code>MemoryOverprovisioned</code>, <code>MemoryUnderprovisioned</code>, <code>InsufficientData</code>, or <code>Inconclusive</code> if you specify the <code>name</code> parameter as <code>FindingReasonCode</code>.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Describes a filter that returns a more specific list of Lambda function recommendations. Use this filter with the <a>GetLambdaFunctionRecommendations</a> action.</p> <p>You can use <code>EBSFilter</code> with the <a>GetEBSVolumeRecommendations</a> action, <code>JobFilter</code> with the <a>DescribeRecommendationExportJobs</a> action, and <code>Filter</code> with the <a>GetAutoScalingGroupRecommendations</a> and <a>GetEC2InstanceRecommendations</a> actions.</p>',
  })

export type LambdaFunctionRecommendationFilter = z.infer<
  typeof LambdaFunctionRecommendationFilterSchema
>

export const LambdaFunctionRecommendationFiltersSchema = z.array(
  LambdaFunctionRecommendationFilterSchema,
)

export type LambdaFunctionRecommendationFilters = z.infer<
  typeof LambdaFunctionRecommendationFiltersSchema
>

export const ExportableLambdaFunctionFieldSchema = z.enum([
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
])

export type ExportableLambdaFunctionField = z.infer<typeof ExportableLambdaFunctionFieldSchema>

export const ExportableLambdaFunctionFieldsSchema = z.array(ExportableLambdaFunctionFieldSchema)

export type ExportableLambdaFunctionFields = z.infer<typeof ExportableLambdaFunctionFieldsSchema>

export const ExportLambdaFunctionRecommendationsRequestSchema = z.object({
  accountIds: z
    .intersection(
      AccountIdsSchema,
      z
        .any()
        .meta({
          description:
            '<p>The IDs of the Amazon Web Services accounts for which to export Lambda function recommendations.</p> <p>If your account is the management account of an organization, use this parameter to specify the member account for which you want to export recommendations.</p> <p>This parameter cannot be specified together with the include member accounts parameter. The parameters are mutually exclusive.</p> <p>Recommendations for member accounts are not included in the export if this parameter, or the include member accounts parameter, is omitted.</p> <p>You can specify multiple account IDs per request.</p>',
        }),
    )
    .exactOptional(),
  filters: z
    .intersection(
      LambdaFunctionRecommendationFiltersSchema,
      z
        .any()
        .meta({
          description:
            'An array of objects to specify a filter that exports a more specific set of Lambda function recommendations.',
        }),
    )
    .exactOptional(),
  fieldsToExport: z
    .intersection(
      ExportableLambdaFunctionFieldsSchema,
      z
        .any()
        .meta({
          description:
            'The recommendations data to include in the export file. For more information about the fields that can be exported, see <a href="https://docs.aws.amazon.com/compute-optimizer/latest/ug/exporting-recommendations.html#exported-files">Exported files</a> in the <i>Compute Optimizer User Guide</i>.',
        }),
    )
    .exactOptional(),
  s3DestinationConfig: S3DestinationConfigSchema,
  fileFormat: z
    .intersection(
      FileFormatSchema,
      z
        .any()
        .meta({
          description:
            '<p>The format of the export file.</p> <p>The only export file format currently supported is <code>Csv</code>.</p>',
        }),
    )
    .exactOptional(),
  includeMemberAccounts: z
    .intersection(
      IncludeMemberAccountsSchema,
      z
        .any()
        .meta({
          description:
            '<p>Indicates whether to include recommendations for resources in all member accounts of the organization if your account is the management account of an organization.</p> <p>The member accounts must also be opted in to Compute Optimizer, and trusted access for Compute Optimizer must be enabled in the organization account. For more information, see <a href="https://docs.aws.amazon.com/compute-optimizer/latest/ug/security-iam.html#trusted-service-access">Compute Optimizer and Amazon Web Services Organizations trusted access</a> in the <i>Compute Optimizer User Guide</i>.</p> <p>Recommendations for member accounts of the organization are not included in the export file if this parameter is omitted.</p> <p>This parameter cannot be specified together with the account IDs parameter. The parameters are mutually exclusive.</p> <p>Recommendations for member accounts are not included in the export if this parameter, or the account IDs parameter, is omitted.</p>',
        }),
    )
    .exactOptional(),
})

export type ExportLambdaFunctionRecommendationsRequest = z.infer<
  typeof ExportLambdaFunctionRecommendationsRequestSchema
>

export const AutoScalingGroupArnSchema = z.string()

export type AutoScalingGroupArn = z.infer<typeof AutoScalingGroupArnSchema>

export const AutoScalingGroupNameSchema = z.string()

export type AutoScalingGroupName = z.infer<typeof AutoScalingGroupNameSchema>

export const FindingSchema = z.enum([
  'Underprovisioned',
  'Overprovisioned',
  'Optimized',
  'NotOptimized',
])

export type Finding = z.infer<typeof FindingSchema>

export const MetricNameSchema = z.enum([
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
])

export type MetricName = z.infer<typeof MetricNameSchema>

export const MetricStatisticSchema = z.enum(['Maximum', 'Average'])

export type MetricStatistic = z.infer<typeof MetricStatisticSchema>

export const MetricValueSchema = z.number()

export type MetricValue = z.infer<typeof MetricValueSchema>

export const UtilizationMetricSchema = z
  .object({
    name: z
      .intersection(
        MetricNameSchema,
        z
          .any()
          .meta({
            description:
              '<p>The name of the utilization metric.</p> <p>The following utilization metrics are available:</p> <ul> <li> <p> <code>Cpu</code> - The percentage of allocated EC2 compute units that are currently in use on the instance. This metric identifies the processing power required to run an application on the instance.</p> <p>Depending on the instance type, tools in your operating system can show a lower percentage than CloudWatch when the instance is not allocated a full processor core.</p> <p>Units: Percent</p> </li> <li> <p> <code>Memory</code> - The percentage of memory that is currently in use on the instance. This metric identifies the amount of memory required to run an application on the instance.</p> <p>Units: Percent</p> <note> <p>The <code>Memory</code> metric is returned only for resources that have the unified CloudWatch agent installed on them. For more information, see <a href="https://docs.aws.amazon.com/compute-optimizer/latest/ug/metrics.html#cw-agent">Enabling Memory Utilization with the CloudWatch Agent</a>.</p> </note> </li> <li> <p> <code>EBS_READ_OPS_PER_SECOND</code> - The completed read operations from all EBS volumes attached to the instance in a specified period of time.</p> <p>Unit: Count</p> </li> <li> <p> <code>EBS_WRITE_OPS_PER_SECOND</code> - The completed write operations to all EBS volumes attached to the instance in a specified period of time.</p> <p>Unit: Count</p> </li> <li> <p> <code>EBS_READ_BYTES_PER_SECOND</code> - The bytes read from all EBS volumes attached to the instance in a specified period of time.</p> <p>Unit: Bytes</p> </li> <li> <p> <code>EBS_WRITE_BYTES_PER_SECOND</code> - The bytes written to all EBS volumes attached to the instance in a specified period of time.</p> <p>Unit: Bytes</p> </li> <li> <p> <code>DISK_READ_OPS_PER_SECOND</code> - The completed read operations from all instance store volumes available to the instance in a specified period of time.</p> <p>If there are no instance store volumes, either the value is <code>0</code> or the metric is not reported.</p> </li> <li> <p> <code>DISK_WRITE_OPS_PER_SECOND</code> - The completed write operations from all instance store volumes available to the instance in a specified period of time.</p> <p>If there are no instance store volumes, either the value is <code>0</code> or the metric is not reported.</p> </li> <li> <p> <code>DISK_READ_BYTES_PER_SECOND</code> - The bytes read from all instance store volumes available to the instance. This metric is used to determine the volume of the data the application reads from the disk of the instance. This can be used to determine the speed of the application.</p> <p>If there are no instance store volumes, either the value is <code>0</code> or the metric is not reported.</p> </li> <li> <p> <code>DISK_WRITE_BYTES_PER_SECOND</code> - The bytes written to all instance store volumes available to the instance. This metric is used to determine the volume of the data the application writes onto the disk of the instance. This can be used to determine the speed of the application.</p> <p>If there are no instance store volumes, either the value is <code>0</code> or the metric is not reported.</p> </li> <li> <p> <code>NETWORK_IN_BYTES_PER_SECOND</code> - The number of bytes received by the instance on all network interfaces. This metric identifies the volume of incoming network traffic to a single instance.</p> </li> <li> <p> <code>NETWORK_OUT_BYTES_PER_SECOND</code> - The number of bytes sent out by the instance on all network interfaces. This metric identifies the volume of outgoing network traffic from a single instance.</p> </li> <li> <p> <code>NETWORK_PACKETS_IN_PER_SECOND</code> - The number of packets received by the instance on all network interfaces. This metric identifies the volume of incoming traffic in terms of the number of packets on a single instance.</p> </li> <li> <p> <code>NETWORK_PACKETS_OUT_PER_SECOND</code> - The number of packets sent out by the instance on all network interfaces. This metric identifies the volume of outgoing traffic in terms of the number of packets on a single instance.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    statistic: z
      .intersection(
        MetricStatisticSchema,
        z
          .any()
          .meta({
            description:
              '<p>The statistic of the utilization metric.</p> <p>The Compute Optimizer API, Command Line Interface (CLI), and SDKs return utilization metrics using only the <code>Maximum</code> statistic, which is the highest value observed during the specified period.</p> <p>The Compute Optimizer console displays graphs for some utilization metrics using the <code>Average</code> statistic, which is the value of <code>Sum</code> / <code>SampleCount</code> during the specified period. For more information, see <a href="https://docs.aws.amazon.com/compute-optimizer/latest/ug/viewing-recommendations.html">Viewing resource recommendations</a> in the <i>Compute Optimizer User Guide</i>. You can also get averaged utilization metric data for your resources using Amazon CloudWatch. For more information, see the <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/WhatIsCloudWatch.html">Amazon CloudWatch User Guide</a>.</p>',
          }),
      )
      .exactOptional(),
    value: z
      .intersection(
        MetricValueSchema,
        z.any().meta({ description: 'The value of the utilization metric.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Describes a utilization metric of a resource, such as an Amazon EC2 instance.</p> <p>Compare the utilization metric data of your resource against its projected utilization metric data to determine the performance difference between your current resource and the recommended option.</p>',
  })

export type UtilizationMetric = z.infer<typeof UtilizationMetricSchema>

export const UtilizationMetricsSchema = z.array(UtilizationMetricSchema)

export type UtilizationMetrics = z.infer<typeof UtilizationMetricsSchema>

export const LookBackPeriodInDaysSchema = z.number()

export type LookBackPeriodInDays = z.infer<typeof LookBackPeriodInDaysSchema>

export const DesiredCapacitySchema = z.int()

export type DesiredCapacity = z.infer<typeof DesiredCapacitySchema>

export const MinSizeSchema = z.int()

export type MinSize = z.infer<typeof MinSizeSchema>

export const MaxSizeSchema = z.int()

export type MaxSize = z.infer<typeof MaxSizeSchema>

export const InstanceTypeSchema = z.string()

export type InstanceType = z.infer<typeof InstanceTypeSchema>

export const AutoScalingGroupConfigurationSchema = z
  .object({
    desiredCapacity: z
      .intersection(
        DesiredCapacitySchema,
        z
          .any()
          .meta({
            description:
              'The desired capacity, or number of instances, for the Auto Scaling group.',
          }),
      )
      .exactOptional(),
    minSize: z
      .intersection(
        MinSizeSchema,
        z
          .any()
          .meta({
            description:
              'The minimum size, or minimum number of instances, for the Auto Scaling group.',
          }),
      )
      .exactOptional(),
    maxSize: z
      .intersection(
        MaxSizeSchema,
        z
          .any()
          .meta({
            description:
              'The maximum size, or maximum number of instances, for the Auto Scaling group.',
          }),
      )
      .exactOptional(),
    instanceType: z
      .intersection(
        InstanceTypeSchema,
        z.any().meta({ description: 'The instance type for the Auto Scaling group.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes the configuration of an Auto Scaling group.' })

export type AutoScalingGroupConfiguration = z.infer<typeof AutoScalingGroupConfigurationSchema>

export const ProjectedUtilizationMetricsSchema = z.array(UtilizationMetricSchema)

export type ProjectedUtilizationMetrics = z.infer<typeof ProjectedUtilizationMetricsSchema>

export const PerformanceRiskSchema = z.number().min(0).max(4)

export type PerformanceRisk = z.infer<typeof PerformanceRiskSchema>

export const RankSchema = z.int()

export type Rank = z.infer<typeof RankSchema>

export const SavingsOpportunityPercentageSchema = z.number()

export type SavingsOpportunityPercentage = z.infer<typeof SavingsOpportunityPercentageSchema>

export const CurrencySchema = z.enum(['USD', 'CNY'])

export type Currency = z.infer<typeof CurrencySchema>

export const ValueSchema = z.number()

export type Value = z.infer<typeof ValueSchema>

export const EstimatedMonthlySavingsSchema = z
  .object({
    currency: z
      .intersection(
        CurrencySchema,
        z.any().meta({ description: 'The currency of the estimated monthly savings.' }),
      )
      .exactOptional(),
    value: z
      .intersection(
        ValueSchema,
        z.any().meta({ description: 'The value of the estimated monthly savings.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Describes the estimated monthly savings amount possible, based on On-Demand instance pricing, by adopting Compute Optimizer recommendations for a given resource.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/compute-optimizer/latest/ug/view-ec2-recommendations.html#ec2-savings-calculation">Estimated monthly savings and savings opportunities</a> in the <i>Compute Optimizer User Guide</i>.</p>',
  })

export type EstimatedMonthlySavings = z.infer<typeof EstimatedMonthlySavingsSchema>

export const SavingsOpportunitySchema = z
  .object({
    savingsOpportunityPercentage: z
      .intersection(
        SavingsOpportunityPercentageSchema,
        z
          .any()
          .meta({
            description:
              'The estimated monthly savings possible as a percentage of monthly cost by adopting Compute Optimizer recommendations for a given resource.',
          }),
      )
      .exactOptional(),
    estimatedMonthlySavings: z
      .intersection(
        EstimatedMonthlySavingsSchema,
        z
          .any()
          .meta({
            description:
              'An object that describes the estimated monthly savings amount possible, based on On-Demand instance pricing, by adopting Compute Optimizer recommendations for a given resource.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Describes the savings opportunity for recommendations of a given resource type or for the recommendation option of an individual resource.</p> <p>Savings opportunity represents the estimated monthly savings you can achieve by implementing a given Compute Optimizer recommendation.</p> <important> <p>Savings opportunity data requires that you opt in to Cost Explorer, as well as activate <b>Receive Amazon EC2 resource recommendations</b> in the Cost Explorer preferences page. That creates a connection between Cost Explorer and Compute Optimizer. With this connection, Cost Explorer generates savings estimates considering the price of existing resources, the price of recommended resources, and historical usage data. Estimated monthly savings reflects the projected dollar savings associated with each of the recommendations generated. For more information, see <a href="https://docs.aws.amazon.com/cost-management/latest/userguide/ce-enable.html">Enabling Cost Explorer</a> and <a href="https://docs.aws.amazon.com/cost-management/latest/userguide/ce-rightsizing.html">Optimizing your cost with Rightsizing Recommendations</a> in the <i>Cost Management User Guide</i>.</p> </important>',
  })

export type SavingsOpportunity = z.infer<typeof SavingsOpportunitySchema>

export const MigrationEffortSchema = z.enum(['VeryLow', 'Low', 'Medium', 'High'])

export type MigrationEffort = z.infer<typeof MigrationEffortSchema>

export const AutoScalingGroupRecommendationOptionSchema = z
  .object({
    configuration: z
      .intersection(
        AutoScalingGroupConfigurationSchema,
        z
          .any()
          .meta({
            description: 'An array of objects that describe an Auto Scaling group configuration.',
          }),
      )
      .exactOptional(),
    projectedUtilizationMetrics: z
      .intersection(
        ProjectedUtilizationMetricsSchema,
        z
          .any()
          .meta({
            description:
              '<p>An array of objects that describe the projected utilization metrics of the Auto Scaling group recommendation option.</p> <note> <p>The <code>Cpu</code> and <code>Memory</code> metrics are the only projected utilization metrics returned. Additionally, the <code>Memory</code> metric is returned only for resources that have the unified CloudWatch agent installed on them. For more information, see <a href="https://docs.aws.amazon.com/compute-optimizer/latest/ug/metrics.html#cw-agent">Enabling Memory Utilization with the CloudWatch Agent</a>.</p> </note>',
          }),
      )
      .exactOptional(),
    performanceRisk: z
      .intersection(
        PerformanceRiskSchema,
        z
          .any()
          .meta({
            description:
              '<p>The performance risk of the Auto Scaling group configuration recommendation.</p> <p>Performance risk indicates the likelihood of the recommended instance type not meeting the resource needs of your workload. Compute Optimizer calculates an individual performance risk score for each specification of the recommended instance, including CPU, memory, EBS throughput, EBS IOPS, disk throughput, disk IOPS, network throughput, and network PPS. The performance risk of the recommended instance is calculated as the maximum performance risk score across the analyzed resource specifications.</p> <p>The value ranges from <code>0</code> - <code>4</code>, with <code>0</code> meaning that the recommended resource is predicted to always provide enough hardware capability. The higher the performance risk is, the more likely you should validate whether the recommendation will meet the performance requirements of your workload before migrating your resource.</p>',
          }),
      )
      .exactOptional(),
    rank: z
      .intersection(
        RankSchema,
        z
          .any()
          .meta({
            description:
              '<p>The rank of the Auto Scaling group recommendation option.</p> <p>The top recommendation option is ranked as <code>1</code>.</p>',
          }),
      )
      .exactOptional(),
    savingsOpportunity: z
      .intersection(
        SavingsOpportunitySchema,
        z
          .any()
          .meta({
            description:
              'An object that describes the savings opportunity for the Auto Scaling group recommendation option. Savings opportunity includes the estimated monthly savings amount and percentage.',
          }),
      )
      .exactOptional(),
    migrationEffort: z
      .intersection(
        MigrationEffortSchema,
        z
          .any()
          .meta({
            description:
              "<p>The level of effort required to migrate from the current instance type to the recommended instance type.</p> <p>For example, the migration effort is <code>Low</code> if Amazon EMR is the inferred workload type and an Amazon Web Services Graviton instance type is recommended. The migration effort is <code>Medium</code> if a workload type couldn't be inferred but an Amazon Web Services Graviton instance type is recommended. The migration effort is <code>VeryLow</code> if both the current and recommended instance types are of the same CPU architecture.</p>",
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes a recommendation option for an Auto Scaling group.' })

export type AutoScalingGroupRecommendationOption = z.infer<
  typeof AutoScalingGroupRecommendationOptionSchema
>

export const AutoScalingGroupRecommendationOptionsSchema = z.array(
  AutoScalingGroupRecommendationOptionSchema,
)

export type AutoScalingGroupRecommendationOptions = z.infer<
  typeof AutoScalingGroupRecommendationOptionsSchema
>

export const LastRefreshTimestampSchema = z.iso.datetime({ offset: true })

export type LastRefreshTimestamp = z.infer<typeof LastRefreshTimestampSchema>

export const CurrentPerformanceRiskSchema = z.enum(['VeryLow', 'Low', 'Medium', 'High'])

export type CurrentPerformanceRisk = z.infer<typeof CurrentPerformanceRiskSchema>

export const EnhancedInfrastructureMetricsSchema = z.enum(['Active', 'Inactive'])

export type EnhancedInfrastructureMetrics = z.infer<typeof EnhancedInfrastructureMetricsSchema>

export const InferredWorkloadTypesPreferenceSchema = z.enum(['Active', 'Inactive'])

export type InferredWorkloadTypesPreference = z.infer<typeof InferredWorkloadTypesPreferenceSchema>

export const ExternalMetricsSourceSchema = z.enum(['Datadog', 'Dynatrace', 'NewRelic', 'Instana'])

export type ExternalMetricsSource = z.infer<typeof ExternalMetricsSourceSchema>

export const ExternalMetricsPreferenceSchema = z
  .object({
    source: z
      .intersection(
        ExternalMetricsSourceSchema,
        z
          .any()
          .meta({ description: ' Contains the source options for external metrics preferences. ' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      ' Describes the external metrics preferences for EC2 rightsizing recommendations. ',
  })

export type ExternalMetricsPreference = z.infer<typeof ExternalMetricsPreferenceSchema>

export const EffectiveRecommendationPreferencesSchema = z
  .object({
    cpuVendorArchitectures: z
      .intersection(
        CpuVendorArchitecturesSchema,
        z
          .any()
          .meta({
            description:
              '<p>Describes the CPU vendor and architecture for an instance or Auto Scaling group recommendations.</p> <p>For example, when you specify <code>AWS_ARM64</code> with:</p> <ul> <li> <p>A <a>GetEC2InstanceRecommendations</a> or <a>GetAutoScalingGroupRecommendations</a> request, Compute Optimizer returns recommendations that consist of Graviton2 instance types only.</p> </li> <li> <p>A <a>GetEC2RecommendationProjectedMetrics</a> request, Compute Optimizer returns projected utilization metrics for Graviton2 instance type recommendations only.</p> </li> <li> <p>A <a>ExportEC2InstanceRecommendations</a> or <a>ExportAutoScalingGroupRecommendations</a> request, Compute Optimizer exports recommendations that consist of Graviton2 instance types only.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    enhancedInfrastructureMetrics: z
      .intersection(
        EnhancedInfrastructureMetricsSchema,
        z
          .any()
          .meta({
            description:
              '<p>Describes the activation status of the enhanced infrastructure metrics preference.</p> <p>A status of <code>Active</code> confirms that the preference is applied in the latest recommendation refresh, and a status of <code>Inactive</code> confirms that it\'s not yet applied to recommendations.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/compute-optimizer/latest/ug/enhanced-infrastructure-metrics.html">Enhanced infrastructure metrics</a> in the <i>Compute Optimizer User Guide</i>.</p>',
          }),
      )
      .exactOptional(),
    inferredWorkloadTypes: z
      .intersection(
        InferredWorkloadTypesPreferenceSchema,
        z
          .any()
          .meta({
            description:
              "<p>Describes the activation status of the inferred workload types preference.</p> <p>A status of <code>Active</code> confirms that the preference is applied in the latest recommendation refresh. A status of <code>Inactive</code> confirms that it's not yet applied to recommendations.</p>",
          }),
      )
      .exactOptional(),
    externalMetricsPreference: z
      .intersection(
        ExternalMetricsPreferenceSchema,
        z
          .any()
          .meta({
            description:
              "<p> An object that describes the external metrics recommendation preference. </p> <p> If the preference is applied in the latest recommendation refresh, an object with a valid <code>source</code> value appears in the response. If the preference isn't applied to the recommendations already, then this object doesn't appear in the response. </p>",
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes the effective recommendation preferences for a resource.' })

export type EffectiveRecommendationPreferences = z.infer<
  typeof EffectiveRecommendationPreferencesSchema
>

export const InferredWorkloadTypeSchema = z.enum([
  'AmazonEmr',
  'ApacheCassandra',
  'ApacheHadoop',
  'Memcached',
  'Nginx',
  'PostgreSql',
  'Redis',
  'Kafka',
])

export type InferredWorkloadType = z.infer<typeof InferredWorkloadTypeSchema>

export const InferredWorkloadTypesSchema = z.array(InferredWorkloadTypeSchema)

export type InferredWorkloadTypes = z.infer<typeof InferredWorkloadTypesSchema>

export const AutoScalingGroupRecommendationSchema = z
  .object({
    accountId: z
      .intersection(
        AccountIdSchema,
        z
          .any()
          .meta({ description: 'The Amazon Web Services account ID of the Auto Scaling group.' }),
      )
      .exactOptional(),
    autoScalingGroupArn: z
      .intersection(
        AutoScalingGroupArnSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the Auto Scaling group.' }),
      )
      .exactOptional(),
    autoScalingGroupName: z
      .intersection(
        AutoScalingGroupNameSchema,
        z.any().meta({ description: 'The name of the Auto Scaling group.' }),
      )
      .exactOptional(),
    finding: z
      .intersection(
        FindingSchema,
        z
          .any()
          .meta({
            description:
              '<p>The finding classification of the Auto Scaling group.</p> <p>Findings for Auto Scaling groups include:</p> <ul> <li> <p> <b> <code>NotOptimized</code> </b>—An Auto Scaling group is considered not optimized when Compute Optimizer identifies a recommendation that can provide better performance for your workload.</p> </li> <li> <p> <b> <code>Optimized</code> </b>—An Auto Scaling group is considered optimized when Compute Optimizer determines that the group is correctly provisioned to run your workload based on the chosen instance type. For optimized resources, Compute Optimizer might recommend a new generation instance type.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    utilizationMetrics: z
      .intersection(
        UtilizationMetricsSchema,
        z
          .any()
          .meta({
            description:
              'An array of objects that describe the utilization metrics of the Auto Scaling group.',
          }),
      )
      .exactOptional(),
    lookBackPeriodInDays: z
      .intersection(
        LookBackPeriodInDaysSchema,
        z
          .any()
          .meta({
            description:
              'The number of days for which utilization metrics were analyzed for the Auto Scaling group.',
          }),
      )
      .exactOptional(),
    currentConfiguration: z
      .intersection(
        AutoScalingGroupConfigurationSchema,
        z
          .any()
          .meta({
            description:
              'An array of objects that describe the current configuration of the Auto Scaling group.',
          }),
      )
      .exactOptional(),
    recommendationOptions: z
      .intersection(
        AutoScalingGroupRecommendationOptionsSchema,
        z
          .any()
          .meta({
            description:
              'An array of objects that describe the recommendation options for the Auto Scaling group.',
          }),
      )
      .exactOptional(),
    lastRefreshTimestamp: z
      .intersection(
        LastRefreshTimestampSchema,
        z
          .any()
          .meta({
            description:
              'The timestamp of when the Auto Scaling group recommendation was last generated.',
          }),
      )
      .exactOptional(),
    currentPerformanceRisk: z
      .intersection(
        CurrentPerformanceRiskSchema,
        z
          .any()
          .meta({
            description:
              'The risk of the current Auto Scaling group not meeting the performance needs of its workloads. The higher the risk, the more likely the current Auto Scaling group configuration has insufficient capacity and cannot meet workload requirements.',
          }),
      )
      .exactOptional(),
    effectiveRecommendationPreferences: z
      .intersection(
        EffectiveRecommendationPreferencesSchema,
        z
          .any()
          .meta({
            description:
              'An object that describes the effective recommendation preferences for the Auto Scaling group.',
          }),
      )
      .exactOptional(),
    inferredWorkloadTypes: z
      .intersection(
        InferredWorkloadTypesSchema,
        z
          .any()
          .meta({
            description:
              '<p>The applications that might be running on the instances in the Auto Scaling group as inferred by Compute Optimizer.</p> <p>Compute Optimizer can infer if one of the following applications might be running on the instances:</p> <ul> <li> <p> <code>AmazonEmr</code> - Infers that Amazon EMR might be running on the instances.</p> </li> <li> <p> <code>ApacheCassandra</code> - Infers that Apache Cassandra might be running on the instances.</p> </li> <li> <p> <code>ApacheHadoop</code> - Infers that Apache Hadoop might be running on the instances.</p> </li> <li> <p> <code>Memcached</code> - Infers that Memcached might be running on the instances.</p> </li> <li> <p> <code>NGINX</code> - Infers that NGINX might be running on the instances.</p> </li> <li> <p> <code>PostgreSql</code> - Infers that PostgreSQL might be running on the instances.</p> </li> <li> <p> <code>Redis</code> - Infers that Redis might be running on the instances.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes an Auto Scaling group recommendation.' })

export type AutoScalingGroupRecommendation = z.infer<typeof AutoScalingGroupRecommendationSchema>

export const AutoScalingGroupRecommendationsSchema = z.array(AutoScalingGroupRecommendationSchema)

export type AutoScalingGroupRecommendations = z.infer<typeof AutoScalingGroupRecommendationsSchema>

export const IdentifierSchema = z.string()

export type Identifier = z.infer<typeof IdentifierSchema>

export const CodeSchema = z.string()

export type Code = z.infer<typeof CodeSchema>

export const MessageSchema = z.string()

export type Message = z.infer<typeof MessageSchema>

export const GetRecommendationErrorSchema = z
  .object({
    identifier: z
      .intersection(IdentifierSchema, z.any().meta({ description: 'The ID of the error.' }))
      .exactOptional(),
    code: z
      .intersection(CodeSchema, z.any().meta({ description: 'The error code.' }))
      .exactOptional(),
    message: z
      .intersection(
        MessageSchema,
        z.any().meta({ description: 'The message, or reason, for the error.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Describes an error experienced when getting recommendations.</p> <p>For example, an error is returned if you request recommendations for an unsupported Auto Scaling group, or if you request recommendations for an instance of an unsupported instance family.</p>',
  })

export type GetRecommendationError = z.infer<typeof GetRecommendationErrorSchema>

export const GetRecommendationErrorsSchema = z.array(GetRecommendationErrorSchema)

export type GetRecommendationErrors = z.infer<typeof GetRecommendationErrorsSchema>

export const GetAutoScalingGroupRecommendationsResponseSchema = z.object({
  nextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            '<p>The token to use to advance to the next page of Auto Scaling group recommendations.</p> <p>This value is null when there are no more pages of Auto Scaling group recommendations to return.</p>',
        }),
    )
    .exactOptional(),
  autoScalingGroupRecommendations: z
    .intersection(
      AutoScalingGroupRecommendationsSchema,
      z
        .any()
        .meta({
          description: 'An array of objects that describe Auto Scaling group recommendations.',
        }),
    )
    .exactOptional(),
  errors: z
    .intersection(
      GetRecommendationErrorsSchema,
      z
        .any()
        .meta({
          description:
            '<p>An array of objects that describe errors of the request.</p> <p>For example, an error is returned if you request recommendations for an unsupported Auto Scaling group.</p>',
        }),
    )
    .exactOptional(),
})

export type GetAutoScalingGroupRecommendationsResponse = z.infer<
  typeof GetAutoScalingGroupRecommendationsResponseSchema
>

export const AutoScalingGroupArnsSchema = z.array(AutoScalingGroupArnSchema)

export type AutoScalingGroupArns = z.infer<typeof AutoScalingGroupArnsSchema>

export const GetAutoScalingGroupRecommendationsRequestSchema = z.object({
  accountIds: z
    .intersection(
      AccountIdsSchema,
      z
        .any()
        .meta({
          description:
            '<p>The ID of the Amazon Web Services account for which to return Auto Scaling group recommendations.</p> <p>If your account is the management account of an organization, use this parameter to specify the member account for which you want to return Auto Scaling group recommendations.</p> <p>Only one account ID can be specified per request.</p>',
        }),
    )
    .exactOptional(),
  autoScalingGroupArns: z
    .intersection(
      AutoScalingGroupArnsSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the Auto Scaling groups for which to return recommendations.',
        }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The token to advance to the next page of Auto Scaling group recommendations.',
        }),
    )
    .exactOptional(),
  maxResults: z
    .intersection(
      MaxResultsSchema,
      z
        .any()
        .meta({
          description:
            '<p>The maximum number of Auto Scaling group recommendations to return with a single request.</p> <p>To retrieve the remaining results, make another request with the returned <code>nextToken</code> value.</p>',
        }),
    )
    .exactOptional(),
  filters: z
    .intersection(
      FiltersSchema,
      z
        .any()
        .meta({
          description:
            'An array of objects to specify a filter that returns a more specific list of Auto Scaling group recommendations.',
        }),
    )
    .exactOptional(),
  recommendationPreferences: z
    .intersection(
      RecommendationPreferencesSchema,
      z
        .any()
        .meta({
          description:
            'An object to specify the preferences for the Auto Scaling group recommendations to return in the response.',
        }),
    )
    .exactOptional(),
})

export type GetAutoScalingGroupRecommendationsRequest = z.infer<
  typeof GetAutoScalingGroupRecommendationsRequestSchema
>

export const VolumeArnSchema = z.string()

export type VolumeArn = z.infer<typeof VolumeArnSchema>

export const VolumeTypeSchema = z.string()

export type VolumeType = z.infer<typeof VolumeTypeSchema>

export const VolumeSizeSchema = z.int()

export type VolumeSize = z.infer<typeof VolumeSizeSchema>

export const VolumeBaselineIOPSSchema = z.int()

export type VolumeBaselineIOPS = z.infer<typeof VolumeBaselineIOPSSchema>

export const VolumeBurstIOPSSchema = z.int()

export type VolumeBurstIOPS = z.infer<typeof VolumeBurstIOPSSchema>

export const VolumeBaselineThroughputSchema = z.int()

export type VolumeBaselineThroughput = z.infer<typeof VolumeBaselineThroughputSchema>

export const VolumeBurstThroughputSchema = z.int()

export type VolumeBurstThroughput = z.infer<typeof VolumeBurstThroughputSchema>

export const RootVolumeSchema = z.boolean()

export type RootVolume = z.infer<typeof RootVolumeSchema>

export const VolumeConfigurationSchema = z
  .object({
    volumeType: z
      .intersection(
        VolumeTypeSchema,
        z
          .any()
          .meta({
            description:
              '<p>The volume type.</p> <p>This can be <code>gp2</code> for General Purpose SSD, <code>io1</code> or <code>io2</code> for Provisioned IOPS SSD, <code>st1</code> for Throughput Optimized HDD, <code>sc1</code> for Cold HDD, or <code>standard</code> for Magnetic volumes.</p>',
          }),
      )
      .exactOptional(),
    volumeSize: z
      .intersection(
        VolumeSizeSchema,
        z.any().meta({ description: 'The size of the volume, in GiB.' }),
      )
      .exactOptional(),
    volumeBaselineIOPS: z
      .intersection(
        VolumeBaselineIOPSSchema,
        z.any().meta({ description: 'The baseline IOPS of the volume.' }),
      )
      .exactOptional(),
    volumeBurstIOPS: z
      .intersection(
        VolumeBurstIOPSSchema,
        z.any().meta({ description: 'The burst IOPS of the volume.' }),
      )
      .exactOptional(),
    volumeBaselineThroughput: z
      .intersection(
        VolumeBaselineThroughputSchema,
        z.any().meta({ description: 'The baseline throughput of the volume.' }),
      )
      .exactOptional(),
    volumeBurstThroughput: z
      .intersection(
        VolumeBurstThroughputSchema,
        z.any().meta({ description: 'The burst throughput of the volume.' }),
      )
      .exactOptional(),
    rootVolume: z
      .intersection(
        RootVolumeSchema,
        z
          .any()
          .meta({ description: ' Contains the image used to boot the instance during launch. ' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Describes the configuration of an Amazon Elastic Block Store (Amazon EBS) volume.',
  })

export type VolumeConfiguration = z.infer<typeof VolumeConfigurationSchema>

export const EBSFindingSchema = z.enum(['Optimized', 'NotOptimized'])

export type EBSFinding = z.infer<typeof EBSFindingSchema>

export const EBSMetricNameSchema = z.enum([
  'VolumeReadOpsPerSecond',
  'VolumeWriteOpsPerSecond',
  'VolumeReadBytesPerSecond',
  'VolumeWriteBytesPerSecond',
])

export type EBSMetricName = z.infer<typeof EBSMetricNameSchema>

export const EBSUtilizationMetricSchema = z
  .object({
    name: z
      .intersection(
        EBSMetricNameSchema,
        z
          .any()
          .meta({
            description:
              '<p>The name of the utilization metric.</p> <p>The following utilization metrics are available:</p> <ul> <li> <p> <code>VolumeReadOpsPerSecond</code> - The completed read operations per second from the volume in a specified period of time.</p> <p>Unit: Count</p> </li> <li> <p> <code>VolumeWriteOpsPerSecond</code> - The completed write operations per second to the volume in a specified period of time.</p> <p>Unit: Count</p> </li> <li> <p> <code>VolumeReadBytesPerSecond</code> - The bytes read per second from the volume in a specified period of time.</p> <p>Unit: Bytes</p> </li> <li> <p> <code>VolumeWriteBytesPerSecond</code> - The bytes written to the volume in a specified period of time.</p> <p>Unit: Bytes</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    statistic: z
      .intersection(
        MetricStatisticSchema,
        z
          .any()
          .meta({
            description:
              '<p>The statistic of the utilization metric.</p> <p>The Compute Optimizer API, Command Line Interface (CLI), and SDKs return utilization metrics using only the <code>Maximum</code> statistic, which is the highest value observed during the specified period.</p> <p>The Compute Optimizer console displays graphs for some utilization metrics using the <code>Average</code> statistic, which is the value of <code>Sum</code> / <code>SampleCount</code> during the specified period. For more information, see <a href="https://docs.aws.amazon.com/compute-optimizer/latest/ug/viewing-recommendations.html">Viewing resource recommendations</a> in the <i>Compute Optimizer User Guide</i>. You can also get averaged utilization metric data for your resources using Amazon CloudWatch. For more information, see the <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/WhatIsCloudWatch.html">Amazon CloudWatch User Guide</a>.</p>',
          }),
      )
      .exactOptional(),
    value: z
      .intersection(
        MetricValueSchema,
        z.any().meta({ description: 'The value of the utilization metric.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Describes a utilization metric of an Amazon Elastic Block Store (Amazon EBS) volume.</p> <p>Compare the utilization metric data of your resource against its projected utilization metric data to determine the performance difference between your current resource and the recommended option.</p>',
  })

export type EBSUtilizationMetric = z.infer<typeof EBSUtilizationMetricSchema>

export const EBSUtilizationMetricsSchema = z.array(EBSUtilizationMetricSchema)

export type EBSUtilizationMetrics = z.infer<typeof EBSUtilizationMetricsSchema>

export const VolumeRecommendationOptionSchema = z
  .object({
    configuration: z
      .intersection(
        VolumeConfigurationSchema,
        z.any().meta({ description: 'An array of objects that describe a volume configuration.' }),
      )
      .exactOptional(),
    performanceRisk: z
      .intersection(
        PerformanceRiskSchema,
        z
          .any()
          .meta({
            description:
              '<p>The performance risk of the volume recommendation option.</p> <p>Performance risk is the likelihood of the recommended volume type meeting the performance requirement of your workload.</p> <p>The value ranges from <code>0</code> - <code>4</code>, with <code>0</code> meaning that the recommended resource is predicted to always provide enough hardware capability. The higher the performance risk is, the more likely you should validate whether the recommendation will meet the performance requirements of your workload before migrating your resource.</p>',
          }),
      )
      .exactOptional(),
    rank: z
      .intersection(
        RankSchema,
        z
          .any()
          .meta({
            description:
              '<p>The rank of the volume recommendation option.</p> <p>The top recommendation option is ranked as <code>1</code>.</p>',
          }),
      )
      .exactOptional(),
    savingsOpportunity: z
      .intersection(
        SavingsOpportunitySchema,
        z
          .any()
          .meta({
            description:
              'An object that describes the savings opportunity for the EBS volume recommendation option. Savings opportunity includes the estimated monthly savings amount and percentage.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Describes a recommendation option for an Amazon Elastic Block Store (Amazon EBS) instance.',
  })

export type VolumeRecommendationOption = z.infer<typeof VolumeRecommendationOptionSchema>

export const VolumeRecommendationOptionsSchema = z.array(VolumeRecommendationOptionSchema)

export type VolumeRecommendationOptions = z.infer<typeof VolumeRecommendationOptionsSchema>

export const VolumeRecommendationSchema = z
  .object({
    volumeArn: z
      .intersection(
        VolumeArnSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the current volume.' }),
      )
      .exactOptional(),
    accountId: z
      .intersection(
        AccountIdSchema,
        z.any().meta({ description: 'The Amazon Web Services account ID of the volume.' }),
      )
      .exactOptional(),
    currentConfiguration: z
      .intersection(
        VolumeConfigurationSchema,
        z
          .any()
          .meta({
            description:
              'An array of objects that describe the current configuration of the volume.',
          }),
      )
      .exactOptional(),
    finding: z
      .intersection(
        EBSFindingSchema,
        z
          .any()
          .meta({
            description:
              '<p>The finding classification of the volume.</p> <p>Findings for volumes include:</p> <ul> <li> <p> <b> <code>NotOptimized</code> </b>—A volume is considered not optimized when Compute Optimizer identifies a recommendation that can provide better performance for your workload.</p> </li> <li> <p> <b> <code>Optimized</code> </b>—An volume is considered optimized when Compute Optimizer determines that the volume is correctly provisioned to run your workload based on the chosen volume type. For optimized resources, Compute Optimizer might recommend a new generation volume type.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    utilizationMetrics: z
      .intersection(
        EBSUtilizationMetricsSchema,
        z
          .any()
          .meta({
            description: 'An array of objects that describe the utilization metrics of the volume.',
          }),
      )
      .exactOptional(),
    lookBackPeriodInDays: z
      .intersection(
        LookBackPeriodInDaysSchema,
        z
          .any()
          .meta({
            description:
              'The number of days for which utilization metrics were analyzed for the volume.',
          }),
      )
      .exactOptional(),
    volumeRecommendationOptions: z
      .intersection(
        VolumeRecommendationOptionsSchema,
        z
          .any()
          .meta({
            description:
              'An array of objects that describe the recommendation options for the volume.',
          }),
      )
      .exactOptional(),
    lastRefreshTimestamp: z
      .intersection(
        LastRefreshTimestampSchema,
        z
          .any()
          .meta({
            description: 'The timestamp of when the volume recommendation was last generated.',
          }),
      )
      .exactOptional(),
    currentPerformanceRisk: z
      .intersection(
        CurrentPerformanceRiskSchema,
        z
          .any()
          .meta({
            description:
              "The risk of the current EBS volume not meeting the performance needs of its workloads. The higher the risk, the more likely the current EBS volume doesn't have sufficient capacity.",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Describes an Amazon Elastic Block Store (Amazon EBS) volume recommendation.',
  })

export type VolumeRecommendation = z.infer<typeof VolumeRecommendationSchema>

export const VolumeRecommendationsSchema = z.array(VolumeRecommendationSchema)

export type VolumeRecommendations = z.infer<typeof VolumeRecommendationsSchema>

export const GetEBSVolumeRecommendationsResponseSchema = z.object({
  nextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            '<p>The token to use to advance to the next page of volume recommendations.</p> <p>This value is null when there are no more pages of volume recommendations to return.</p>',
        }),
    )
    .exactOptional(),
  volumeRecommendations: z
    .intersection(
      VolumeRecommendationsSchema,
      z.any().meta({ description: 'An array of objects that describe volume recommendations.' }),
    )
    .exactOptional(),
  errors: z
    .intersection(
      GetRecommendationErrorsSchema,
      z
        .any()
        .meta({
          description:
            '<p>An array of objects that describe errors of the request.</p> <p>For example, an error is returned if you request recommendations for an unsupported volume.</p>',
        }),
    )
    .exactOptional(),
})

export type GetEBSVolumeRecommendationsResponse = z.infer<
  typeof GetEBSVolumeRecommendationsResponseSchema
>

export const VolumeArnsSchema = z.array(VolumeArnSchema)

export type VolumeArns = z.infer<typeof VolumeArnsSchema>

export const GetEBSVolumeRecommendationsRequestSchema = z.object({
  volumeArns: z
    .intersection(
      VolumeArnsSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the volumes for which to return recommendations.',
        }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({ description: 'The token to advance to the next page of volume recommendations.' }),
    )
    .exactOptional(),
  maxResults: z
    .intersection(
      MaxResultsSchema,
      z
        .any()
        .meta({
          description:
            '<p>The maximum number of volume recommendations to return with a single request.</p> <p>To retrieve the remaining results, make another request with the returned <code>nextToken</code> value.</p>',
        }),
    )
    .exactOptional(),
  filters: z
    .intersection(
      EBSFiltersSchema,
      z
        .any()
        .meta({
          description:
            'An array of objects to specify a filter that returns a more specific list of volume recommendations.',
        }),
    )
    .exactOptional(),
  accountIds: z
    .intersection(
      AccountIdsSchema,
      z
        .any()
        .meta({
          description:
            '<p>The ID of the Amazon Web Services account for which to return volume recommendations.</p> <p>If your account is the management account of an organization, use this parameter to specify the member account for which you want to return volume recommendations.</p> <p>Only one account ID can be specified per request.</p>',
        }),
    )
    .exactOptional(),
})

export type GetEBSVolumeRecommendationsRequest = z.infer<
  typeof GetEBSVolumeRecommendationsRequestSchema
>

export const InstanceArnSchema = z.string()

export type InstanceArn = z.infer<typeof InstanceArnSchema>

export const InstanceNameSchema = z.string()

export type InstanceName = z.infer<typeof InstanceNameSchema>

export const CurrentInstanceTypeSchema = z.string()

export type CurrentInstanceType = z.infer<typeof CurrentInstanceTypeSchema>

export const InstanceRecommendationFindingReasonCodeSchema = z.enum([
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
])

export type InstanceRecommendationFindingReasonCode = z.infer<
  typeof InstanceRecommendationFindingReasonCodeSchema
>

export const InstanceRecommendationFindingReasonCodesSchema = z.array(
  InstanceRecommendationFindingReasonCodeSchema,
)

export type InstanceRecommendationFindingReasonCodes = z.infer<
  typeof InstanceRecommendationFindingReasonCodesSchema
>

export const PlatformDifferenceSchema = z.enum([
  'Hypervisor',
  'NetworkInterface',
  'StorageInterface',
  'InstanceStoreAvailability',
  'VirtualizationType',
  'Architecture',
])

export type PlatformDifference = z.infer<typeof PlatformDifferenceSchema>

export const PlatformDifferencesSchema = z.array(PlatformDifferenceSchema)

export type PlatformDifferences = z.infer<typeof PlatformDifferencesSchema>

export const InstanceRecommendationOptionSchema = z
  .object({
    instanceType: z
      .intersection(
        InstanceTypeSchema,
        z.any().meta({ description: 'The instance type of the instance recommendation.' }),
      )
      .exactOptional(),
    projectedUtilizationMetrics: z
      .intersection(
        ProjectedUtilizationMetricsSchema,
        z
          .any()
          .meta({
            description:
              '<p>An array of objects that describe the projected utilization metrics of the instance recommendation option.</p> <note> <p>The <code>Cpu</code> and <code>Memory</code> metrics are the only projected utilization metrics returned. Additionally, the <code>Memory</code> metric is returned only for resources that have the unified CloudWatch agent installed on them. For more information, see <a href="https://docs.aws.amazon.com/compute-optimizer/latest/ug/metrics.html#cw-agent">Enabling Memory Utilization with the CloudWatch Agent</a>.</p> </note>',
          }),
      )
      .exactOptional(),
    platformDifferences: z
      .intersection(
        PlatformDifferencesSchema,
        z
          .any()
          .meta({
            description:
              '<p>Describes the configuration differences between the current instance and the recommended instance type. You should consider the configuration differences before migrating your workloads from the current instance to the recommended instance type. The <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-instance-resize.html">Change the instance type guide for Linux</a> and <a href="https://docs.aws.amazon.com/AWSEC2/latest/WindowsGuide/ec2-instance-resize.html">Change the instance type guide for Windows</a> provide general guidance for getting started with an instance migration.</p> <p>Platform differences include:</p> <ul> <li> <p> <b> <code>Hypervisor</code> </b> — The hypervisor of the recommended instance type is different than that of the current instance. For example, the recommended instance type uses a Nitro hypervisor and the current instance uses a Xen hypervisor. The differences that you should consider between these hypervisors are covered in the <a href="http://aws.amazon.com/ec2/faqs/#Nitro_Hypervisor">Nitro Hypervisor</a> section of the Amazon EC2 frequently asked questions. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/instance-types.html#ec2-nitro-instances">Instances built on the Nitro System</a> in the <i>Amazon EC2 User Guide for Linux</i>, or <a href="https://docs.aws.amazon.com/AWSEC2/latest/WindowsGuide/instance-types.html#ec2-nitro-instances">Instances built on the Nitro System</a> in the <i>Amazon EC2 User Guide for Windows</i>.</p> </li> <li> <p> <b> <code>NetworkInterface</code> </b> — The network interface of the recommended instance type is different than that of the current instance. For example, the recommended instance type supports enhanced networking and the current instance might not. To enable enhanced networking for the recommended instance type, you must install the Elastic Network Adapter (ENA) driver or the Intel 82599 Virtual Function driver. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/instance-types.html#instance-networking-storage">Networking and storage features</a> and <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/enhanced-networking.html">Enhanced networking on Linux</a> in the <i>Amazon EC2 User Guide for Linux</i>, or <a href="https://docs.aws.amazon.com/AWSEC2/latest/WindowsGuide/instance-types.html#instance-networking-storage">Networking and storage features</a> and <a href="https://docs.aws.amazon.com/AWSEC2/latest/WindowsGuide/enhanced-networking.html">Enhanced networking on Windows</a> in the <i>Amazon EC2 User Guide for Windows</i>.</p> </li> <li> <p> <b> <code>StorageInterface</code> </b> — The storage interface of the recommended instance type is different than that of the current instance. For example, the recommended instance type uses an NVMe storage interface and the current instance does not. To access NVMe volumes for the recommended instance type, you will need to install or upgrade the NVMe driver. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/instance-types.html#instance-networking-storage">Networking and storage features</a> and <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/nvme-ebs-volumes.html">Amazon EBS and NVMe on Linux instances</a> in the <i>Amazon EC2 User Guide for Linux</i>, or <a href="https://docs.aws.amazon.com/AWSEC2/latest/WindowsGuide/instance-types.html#instance-networking-storage">Networking and storage features</a> and <a href="https://docs.aws.amazon.com/AWSEC2/latest/WindowsGuide/nvme-ebs-volumes.html">Amazon EBS and NVMe on Windows instances</a> in the <i>Amazon EC2 User Guide for Windows</i>.</p> </li> <li> <p> <b> <code>InstanceStoreAvailability</code> </b> — The recommended instance type does not support instance store volumes and the current instance does. Before migrating, you might need to back up the data on your instance store volumes if you want to preserve them. For more information, see <a href="https://aws.amazon.com/premiumsupport/knowledge-center/back-up-instance-store-ebs/">How do I back up an instance store volume on my Amazon EC2 instance to Amazon EBS?</a> in the <i>Amazon Web Services Premium Support Knowledge Base</i>. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/instance-types.html#instance-networking-storage">Networking and storage features</a> and <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/InstanceStorage.html">Amazon EC2 instance store</a> in the <i>Amazon EC2 User Guide for Linux</i>, or see <a href="https://docs.aws.amazon.com/AWSEC2/latest/WindowsGuide/instance-types.html#instance-networking-storage">Networking and storage features</a> and <a href="https://docs.aws.amazon.com/AWSEC2/latest/WindowsGuide/InstanceStorage.html">Amazon EC2 instance store</a> in the <i>Amazon EC2 User Guide for Windows</i>.</p> </li> <li> <p> <b> <code>VirtualizationType</code> </b> — The recommended instance type uses the hardware virtual machine (HVM) virtualization type and the current instance uses the paravirtual (PV) virtualization type. For more information about the differences between these virtualization types, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/virtualization_types.html">Linux AMI virtualization types</a> in the <i>Amazon EC2 User Guide for Linux</i>, or <a href="https://docs.aws.amazon.com/AWSEC2/latest/WindowsGuide/windows-ami-version-history.html#virtualization-types">Windows AMI virtualization types</a> in the <i>Amazon EC2 User Guide for Windows</i>.</p> </li> <li> <p> <b> <code>Architecture</code> </b> — The CPU architecture between the recommended instance type and the current instance is different. For example, the recommended instance type might use an Arm CPU architecture and the current instance type might use a different one, such as x86. Before migrating, you should consider recompiling the software on your instance for the new architecture. Alternatively, you might switch to an Amazon Machine Image (AMI) that supports the new architecture. For more information about the CPU architecture for each instance type, see <a href="http://aws.amazon.com/ec2/instance-types/">Amazon EC2 Instance Types</a>.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    performanceRisk: z
      .intersection(
        PerformanceRiskSchema,
        z
          .any()
          .meta({
            description:
              '<p>The performance risk of the instance recommendation option.</p> <p>Performance risk indicates the likelihood of the recommended instance type not meeting the resource needs of your workload. Compute Optimizer calculates an individual performance risk score for each specification of the recommended instance, including CPU, memory, EBS throughput, EBS IOPS, disk throughput, disk IOPS, network throughput, and network PPS. The performance risk of the recommended instance is calculated as the maximum performance risk score across the analyzed resource specifications.</p> <p>The value ranges from <code>0</code> - <code>4</code>, with <code>0</code> meaning that the recommended resource is predicted to always provide enough hardware capability. The higher the performance risk is, the more likely you should validate whether the recommendation will meet the performance requirements of your workload before migrating your resource.</p>',
          }),
      )
      .exactOptional(),
    rank: z
      .intersection(
        RankSchema,
        z
          .any()
          .meta({
            description:
              '<p>The rank of the instance recommendation option.</p> <p>The top recommendation option is ranked as <code>1</code>.</p>',
          }),
      )
      .exactOptional(),
    savingsOpportunity: z
      .intersection(
        SavingsOpportunitySchema,
        z
          .any()
          .meta({
            description:
              'An object that describes the savings opportunity for the instance recommendation option. Savings opportunity includes the estimated monthly savings amount and percentage.',
          }),
      )
      .exactOptional(),
    migrationEffort: z
      .intersection(
        MigrationEffortSchema,
        z
          .any()
          .meta({
            description:
              "<p>The level of effort required to migrate from the current instance type to the recommended instance type.</p> <p>For example, the migration effort is <code>Low</code> if Amazon EMR is the inferred workload type and an Amazon Web Services Graviton instance type is recommended. The migration effort is <code>Medium</code> if a workload type couldn't be inferred but an Amazon Web Services Graviton instance type is recommended. The migration effort is <code>VeryLow</code> if both the current and recommended instance types are of the same CPU architecture.</p>",
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes a recommendation option for an Amazon EC2 instance.' })

export type InstanceRecommendationOption = z.infer<typeof InstanceRecommendationOptionSchema>

export const RecommendationOptionsSchema = z.array(InstanceRecommendationOptionSchema)

export type RecommendationOptions = z.infer<typeof RecommendationOptionsSchema>

export const RecommendationSourceArnSchema = z.string()

export type RecommendationSourceArn = z.infer<typeof RecommendationSourceArnSchema>

export const RecommendationSourceTypeSchema = z.enum([
  'Ec2Instance',
  'AutoScalingGroup',
  'EbsVolume',
  'LambdaFunction',
  'EcsService',
])

export type RecommendationSourceType = z.infer<typeof RecommendationSourceTypeSchema>

export const RecommendationSourceSchema = z
  .object({
    recommendationSourceArn: z
      .intersection(
        RecommendationSourceArnSchema,
        z
          .any()
          .meta({ description: 'The Amazon Resource Name (ARN) of the recommendation source.' }),
      )
      .exactOptional(),
    recommendationSourceType: z
      .intersection(
        RecommendationSourceTypeSchema,
        z.any().meta({ description: 'The resource type of the recommendation source.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Describes the source of a recommendation, such as an Amazon EC2 instance or Auto Scaling group.',
  })

export type RecommendationSource = z.infer<typeof RecommendationSourceSchema>

export const RecommendationSourcesSchema = z.array(RecommendationSourceSchema)

export type RecommendationSources = z.infer<typeof RecommendationSourcesSchema>

export const InstanceStateSchema = z.enum([
  'pending',
  'running',
  'shutting-down',
  'terminated',
  'stopping',
  'stopped',
])

export type InstanceState = z.infer<typeof InstanceStateSchema>

export const InstanceRecommendationSchema = z
  .object({
    instanceArn: z
      .intersection(
        InstanceArnSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the current instance.' }),
      )
      .exactOptional(),
    accountId: z
      .intersection(
        AccountIdSchema,
        z.any().meta({ description: 'The Amazon Web Services account ID of the instance.' }),
      )
      .exactOptional(),
    instanceName: z
      .intersection(
        InstanceNameSchema,
        z.any().meta({ description: 'The name of the current instance.' }),
      )
      .exactOptional(),
    currentInstanceType: z
      .intersection(
        CurrentInstanceTypeSchema,
        z.any().meta({ description: 'The instance type of the current instance.' }),
      )
      .exactOptional(),
    finding: z
      .intersection(
        FindingSchema,
        z
          .any()
          .meta({
            description:
              '<p>The finding classification of the instance.</p> <p>Findings for instances include:</p> <ul> <li> <p> <b> <code>Underprovisioned</code> </b>—An instance is considered under-provisioned when at least one specification of your instance, such as CPU, memory, or network, does not meet the performance requirements of your workload. Under-provisioned instances may lead to poor application performance.</p> </li> <li> <p> <b> <code>Overprovisioned</code> </b>—An instance is considered over-provisioned when at least one specification of your instance, such as CPU, memory, or network, can be sized down while still meeting the performance requirements of your workload, and no specification is under-provisioned. Over-provisioned instances may lead to unnecessary infrastructure cost.</p> </li> <li> <p> <b> <code>Optimized</code> </b>—An instance is considered optimized when all specifications of your instance, such as CPU, memory, and network, meet the performance requirements of your workload and is not over provisioned. For optimized resources, Compute Optimizer might recommend a new generation instance type.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    findingReasonCodes: z
      .intersection(
        InstanceRecommendationFindingReasonCodesSchema,
        z
          .any()
          .meta({
            description:
              "<p>The reason for the finding classification of the instance.</p> <p>Finding reason codes for instances include:</p> <ul> <li> <p> <b> <code>CPUOverprovisioned</code> </b> — The instance’s CPU configuration can be sized down while still meeting the performance requirements of your workload. This is identified by analyzing the <code>CPUUtilization</code> metric of the current instance during the look-back period.</p> </li> <li> <p> <b> <code>CPUUnderprovisioned</code> </b> — The instance’s CPU configuration doesn't meet the performance requirements of your workload and there is an alternative instance type that provides better CPU performance. This is identified by analyzing the <code>CPUUtilization</code> metric of the current instance during the look-back period.</p> </li> <li> <p> <b> <code>MemoryOverprovisioned</code> </b> — The instance’s memory configuration can be sized down while still meeting the performance requirements of your workload. This is identified by analyzing the memory utilization metric of the current instance during the look-back period.</p> </li> <li> <p> <b> <code>MemoryUnderprovisioned</code> </b> — The instance’s memory configuration doesn't meet the performance requirements of your workload and there is an alternative instance type that provides better memory performance. This is identified by analyzing the memory utilization metric of the current instance during the look-back period.</p> <note> <p>Memory utilization is analyzed only for resources that have the unified CloudWatch agent installed on them. For more information, see <a href=\"https://docs.aws.amazon.com/compute-optimizer/latest/ug/metrics.html#cw-agent\">Enabling memory utilization with the Amazon CloudWatch Agent</a> in the <i>Compute Optimizer User Guide</i>. On Linux instances, Compute Optimizer analyses the <code>mem_used_percent</code> metric in the <code>CWAgent</code> namespace, or the legacy <code>MemoryUtilization</code> metric in the <code>System/Linux</code> namespace. On Windows instances, Compute Optimizer analyses the <code>Memory % Committed Bytes In Use</code> metric in the <code>CWAgent</code> namespace.</p> </note> </li> <li> <p> <b> <code>EBSThroughputOverprovisioned</code> </b> — The instance’s EBS throughput configuration can be sized down while still meeting the performance requirements of your workload. This is identified by analyzing the <code>VolumeReadBytes</code> and <code>VolumeWriteBytes</code> metrics of EBS volumes attached to the current instance during the look-back period.</p> </li> <li> <p> <b> <code>EBSThroughputUnderprovisioned</code> </b> — The instance’s EBS throughput configuration doesn't meet the performance requirements of your workload and there is an alternative instance type that provides better EBS throughput performance. This is identified by analyzing the <code>VolumeReadBytes</code> and <code>VolumeWriteBytes</code>&gt; metrics of EBS volumes attached to the current instance during the look-back period.</p> </li> <li> <p> <b> <code>EBSIOPSOverprovisioned</code> </b> — The instance’s EBS IOPS configuration can be sized down while still meeting the performance requirements of your workload. This is identified by analyzing the <code>VolumeReadOps</code> and <code>VolumeWriteOps</code> metric of EBS volumes attached to the current instance during the look-back period.</p> </li> <li> <p> <b> <code>EBSIOPSUnderprovisioned</code> </b> — The instance’s EBS IOPS configuration doesn't meet the performance requirements of your workload and there is an alternative instance type that provides better EBS IOPS performance. This is identified by analyzing the <code>VolumeReadOps</code> and <code>VolumeWriteOps</code> metric of EBS volumes attached to the current instance during the look-back period.</p> </li> <li> <p> <b> <code>NetworkBandwidthOverprovisioned</code> </b> — The instance’s network bandwidth configuration can be sized down while still meeting the performance requirements of your workload. This is identified by analyzing the <code>NetworkIn</code> and <code>NetworkOut</code> metrics of the current instance during the look-back period.</p> </li> <li> <p> <b> <code>NetworkBandwidthUnderprovisioned</code> </b> — The instance’s network bandwidth configuration doesn't meet the performance requirements of your workload and there is an alternative instance type that provides better network bandwidth performance. This is identified by analyzing the <code>NetworkIn</code> and <code>NetworkOut</code> metrics of the current instance during the look-back period. This finding reason happens when the <code>NetworkIn</code> or <code>NetworkOut</code> performance of an instance is impacted.</p> </li> <li> <p> <b> <code>NetworkPPSOverprovisioned</code> </b> — The instance’s network PPS (packets per second) configuration can be sized down while still meeting the performance requirements of your workload. This is identified by analyzing the <code>NetworkPacketsIn</code> and <code>NetworkPacketsIn</code> metrics of the current instance during the look-back period.</p> </li> <li> <p> <b> <code>NetworkPPSUnderprovisioned</code> </b> — The instance’s network PPS (packets per second) configuration doesn't meet the performance requirements of your workload and there is an alternative instance type that provides better network PPS performance. This is identified by analyzing the <code>NetworkPacketsIn</code> and <code>NetworkPacketsIn</code> metrics of the current instance during the look-back period.</p> </li> <li> <p> <b> <code>DiskIOPSOverprovisioned</code> </b> — The instance’s disk IOPS configuration can be sized down while still meeting the performance requirements of your workload. This is identified by analyzing the <code>DiskReadOps</code> and <code>DiskWriteOps</code> metrics of the current instance during the look-back period.</p> </li> <li> <p> <b> <code>DiskIOPSUnderprovisioned</code> </b> — The instance’s disk IOPS configuration doesn't meet the performance requirements of your workload and there is an alternative instance type that provides better disk IOPS performance. This is identified by analyzing the <code>DiskReadOps</code> and <code>DiskWriteOps</code> metrics of the current instance during the look-back period.</p> </li> <li> <p> <b> <code>DiskThroughputOverprovisioned</code> </b> — The instance’s disk throughput configuration can be sized down while still meeting the performance requirements of your workload. This is identified by analyzing the <code>DiskReadBytes</code> and <code>DiskWriteBytes</code> metrics of the current instance during the look-back period.</p> </li> <li> <p> <b> <code>DiskThroughputUnderprovisioned</code> </b> — The instance’s disk throughput configuration doesn't meet the performance requirements of your workload and there is an alternative instance type that provides better disk throughput performance. This is identified by analyzing the <code>DiskReadBytes</code> and <code>DiskWriteBytes</code> metrics of the current instance during the look-back period.</p> </li> </ul> <note> <p>For more information about instance metrics, see <a href=\"https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/viewing_metrics_with_cloudwatch.html\">List the available CloudWatch metrics for your instances</a> in the <i>Amazon Elastic Compute Cloud User Guide</i>. For more information about EBS volume metrics, see <a href=\"https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/using_cloudwatch_ebs.html\">Amazon CloudWatch metrics for Amazon EBS</a> in the <i>Amazon Elastic Compute Cloud User Guide</i>.</p> </note>",
          }),
      )
      .exactOptional(),
    utilizationMetrics: z
      .intersection(
        UtilizationMetricsSchema,
        z
          .any()
          .meta({
            description:
              'An array of objects that describe the utilization metrics of the instance.',
          }),
      )
      .exactOptional(),
    lookBackPeriodInDays: z
      .intersection(
        LookBackPeriodInDaysSchema,
        z
          .any()
          .meta({
            description:
              'The number of days for which utilization metrics were analyzed for the instance.',
          }),
      )
      .exactOptional(),
    recommendationOptions: z
      .intersection(
        RecommendationOptionsSchema,
        z
          .any()
          .meta({
            description:
              'An array of objects that describe the recommendation options for the instance.',
          }),
      )
      .exactOptional(),
    recommendationSources: z
      .intersection(
        RecommendationSourcesSchema,
        z
          .any()
          .meta({
            description:
              'An array of objects that describe the source resource of the recommendation.',
          }),
      )
      .exactOptional(),
    lastRefreshTimestamp: z
      .intersection(
        LastRefreshTimestampSchema,
        z
          .any()
          .meta({
            description: 'The timestamp of when the instance recommendation was last generated.',
          }),
      )
      .exactOptional(),
    currentPerformanceRisk: z
      .intersection(
        CurrentPerformanceRiskSchema,
        z
          .any()
          .meta({
            description:
              'The risk of the current instance not meeting the performance needs of its workloads. The higher the risk, the more likely the current instance cannot meet the performance requirements of its workload.',
          }),
      )
      .exactOptional(),
    effectiveRecommendationPreferences: z
      .intersection(
        EffectiveRecommendationPreferencesSchema,
        z
          .any()
          .meta({
            description:
              'An object that describes the effective recommendation preferences for the instance.',
          }),
      )
      .exactOptional(),
    inferredWorkloadTypes: z
      .intersection(
        InferredWorkloadTypesSchema,
        z
          .any()
          .meta({
            description:
              '<p>The applications that might be running on the instance as inferred by Compute Optimizer.</p> <p>Compute Optimizer can infer if one of the following applications might be running on the instance:</p> <ul> <li> <p> <code>AmazonEmr</code> - Infers that Amazon EMR might be running on the instance.</p> </li> <li> <p> <code>ApacheCassandra</code> - Infers that Apache Cassandra might be running on the instance.</p> </li> <li> <p> <code>ApacheHadoop</code> - Infers that Apache Hadoop might be running on the instance.</p> </li> <li> <p> <code>Memcached</code> - Infers that Memcached might be running on the instance.</p> </li> <li> <p> <code>NGINX</code> - Infers that NGINX might be running on the instance.</p> </li> <li> <p> <code>PostgreSql</code> - Infers that PostgreSQL might be running on the instance.</p> </li> <li> <p> <code>Redis</code> - Infers that Redis might be running on the instance.</p> </li> <li> <p> <code>Kafka</code> - Infers that Kafka might be running on the instance.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    instanceState: z
      .intersection(
        InstanceStateSchema,
        z
          .any()
          .meta({
            description: ' The state of the instance when the recommendation was generated. ',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes an Amazon EC2 instance recommendation.' })

export type InstanceRecommendation = z.infer<typeof InstanceRecommendationSchema>

export const InstanceRecommendationsSchema = z.array(InstanceRecommendationSchema)

export type InstanceRecommendations = z.infer<typeof InstanceRecommendationsSchema>

export const GetEC2InstanceRecommendationsResponseSchema = z.object({
  nextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            '<p>The token to use to advance to the next page of instance recommendations.</p> <p>This value is null when there are no more pages of instance recommendations to return.</p>',
        }),
    )
    .exactOptional(),
  instanceRecommendations: z
    .intersection(
      InstanceRecommendationsSchema,
      z.any().meta({ description: 'An array of objects that describe instance recommendations.' }),
    )
    .exactOptional(),
  errors: z
    .intersection(
      GetRecommendationErrorsSchema,
      z
        .any()
        .meta({
          description:
            '<p>An array of objects that describe errors of the request.</p> <p>For example, an error is returned if you request recommendations for an instance of an unsupported instance family.</p>',
        }),
    )
    .exactOptional(),
})

export type GetEC2InstanceRecommendationsResponse = z.infer<
  typeof GetEC2InstanceRecommendationsResponseSchema
>

export const InstanceArnsSchema = z.array(InstanceArnSchema)

export type InstanceArns = z.infer<typeof InstanceArnsSchema>

export const GetEC2InstanceRecommendationsRequestSchema = z.object({
  instanceArns: z
    .intersection(
      InstanceArnsSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the instances for which to return recommendations.',
        }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description: 'The token to advance to the next page of instance recommendations.',
        }),
    )
    .exactOptional(),
  maxResults: z
    .intersection(
      MaxResultsSchema,
      z
        .any()
        .meta({
          description:
            '<p>The maximum number of instance recommendations to return with a single request.</p> <p>To retrieve the remaining results, make another request with the returned <code>nextToken</code> value.</p>',
        }),
    )
    .exactOptional(),
  filters: z
    .intersection(
      FiltersSchema,
      z
        .any()
        .meta({
          description:
            'An array of objects to specify a filter that returns a more specific list of instance recommendations.',
        }),
    )
    .exactOptional(),
  accountIds: z
    .intersection(
      AccountIdsSchema,
      z
        .any()
        .meta({
          description:
            '<p>The ID of the Amazon Web Services account for which to return instance recommendations.</p> <p>If your account is the management account of an organization, use this parameter to specify the member account for which you want to return instance recommendations.</p> <p>Only one account ID can be specified per request.</p>',
        }),
    )
    .exactOptional(),
  recommendationPreferences: z
    .intersection(
      RecommendationPreferencesSchema,
      z
        .any()
        .meta({
          description:
            'An object to specify the preferences for the Amazon EC2 instance recommendations to return in the response.',
        }),
    )
    .exactOptional(),
})

export type GetEC2InstanceRecommendationsRequest = z.infer<
  typeof GetEC2InstanceRecommendationsRequestSchema
>

export const RecommendedInstanceTypeSchema = z.string()

export type RecommendedInstanceType = z.infer<typeof RecommendedInstanceTypeSchema>

export const TimestampSchema = z.iso.datetime({ offset: true })

export type Timestamp = z.infer<typeof TimestampSchema>

export const TimestampsSchema = z.array(TimestampSchema)

export type Timestamps = z.infer<typeof TimestampsSchema>

export const MetricValuesSchema = z.array(MetricValueSchema)

export type MetricValues = z.infer<typeof MetricValuesSchema>

export const ProjectedMetricSchema = z
  .object({
    name: z
      .intersection(
        MetricNameSchema,
        z
          .any()
          .meta({
            description:
              '<p>The name of the projected utilization metric.</p> <p>The following projected utilization metrics are returned:</p> <ul> <li> <p> <code>Cpu</code> - The projected percentage of allocated EC2 compute units that would be in use on the recommendation option had you used that resource during the analyzed period. This metric identifies the processing power required to run an application on the recommendation option.</p> <p>Depending on the instance type, tools in your operating system can show a lower percentage than CloudWatch when the instance is not allocated a full processor core.</p> <p>Units: Percent</p> </li> <li> <p> <code>Memory</code> - The percentage of memory that would be in use on the recommendation option had you used that resource during the analyzed period. This metric identifies the amount of memory required to run an application on the recommendation option.</p> <p>Units: Percent</p> <note> <p>The <code>Memory</code> metric is returned only for resources that have the unified CloudWatch agent installed on them. For more information, see <a href="https://docs.aws.amazon.com/compute-optimizer/latest/ug/metrics.html#cw-agent">Enabling Memory Utilization with the CloudWatch Agent</a>.</p> </note> </li> </ul>',
          }),
      )
      .exactOptional(),
    timestamps: z
      .intersection(
        TimestampsSchema,
        z.any().meta({ description: 'The timestamps of the projected utilization metric.' }),
      )
      .exactOptional(),
    values: z
      .intersection(
        MetricValuesSchema,
        z.any().meta({ description: 'The values of the projected utilization metrics.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Describes a projected utilization metric of a recommendation option, such as an Amazon EC2 instance. This represents the projected utilization of a recommendation option had you used that resource during the analyzed period.</p> <p>Compare the utilization metric data of your resource against its projected utilization metric data to determine the performance difference between your current resource and the recommended option.</p> <note> <p>The <code>Cpu</code> and <code>Memory</code> metrics are the only projected utilization metrics returned when you run the <a>GetEC2RecommendationProjectedMetrics</a> action. Additionally, the <code>Memory</code> metric is returned only for resources that have the unified CloudWatch agent installed on them. For more information, see <a href="https://docs.aws.amazon.com/compute-optimizer/latest/ug/metrics.html#cw-agent">Enabling Memory Utilization with the CloudWatch Agent</a>.</p> </note>',
  })

export type ProjectedMetric = z.infer<typeof ProjectedMetricSchema>

export const ProjectedMetricsSchema = z.array(ProjectedMetricSchema)

export type ProjectedMetrics = z.infer<typeof ProjectedMetricsSchema>

export const RecommendedOptionProjectedMetricSchema = z
  .object({
    recommendedInstanceType: z
      .intersection(
        RecommendedInstanceTypeSchema,
        z.any().meta({ description: 'The recommended instance type.' }),
      )
      .exactOptional(),
    rank: z
      .intersection(
        RankSchema,
        z
          .any()
          .meta({
            description:
              '<p>The rank of the recommendation option projected metric.</p> <p>The top recommendation option is ranked as <code>1</code>.</p> <p>The projected metric rank correlates to the recommendation option rank. For example, the projected metric ranked as <code>1</code> is related to the recommendation option that is also ranked as <code>1</code> in the same response.</p>',
          }),
      )
      .exactOptional(),
    projectedMetrics: z
      .intersection(
        ProjectedMetricsSchema,
        z
          .any()
          .meta({
            description: 'An array of objects that describe a projected utilization metric.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Describes a projected utilization metric of a recommendation option.</p> <note> <p>The <code>Cpu</code> and <code>Memory</code> metrics are the only projected utilization metrics returned when you run the <a>GetEC2RecommendationProjectedMetrics</a> action. Additionally, the <code>Memory</code> metric is returned only for resources that have the unified CloudWatch agent installed on them. For more information, see <a href="https://docs.aws.amazon.com/compute-optimizer/latest/ug/metrics.html#cw-agent">Enabling Memory Utilization with the CloudWatch Agent</a>.</p> </note>',
  })

export type RecommendedOptionProjectedMetric = z.infer<
  typeof RecommendedOptionProjectedMetricSchema
>

export const RecommendedOptionProjectedMetricsSchema = z.array(
  RecommendedOptionProjectedMetricSchema,
)

export type RecommendedOptionProjectedMetrics = z.infer<
  typeof RecommendedOptionProjectedMetricsSchema
>

export const GetEC2RecommendationProjectedMetricsResponseSchema = z.object({
  recommendedOptionProjectedMetrics: z
    .intersection(
      RecommendedOptionProjectedMetricsSchema,
      z.any().meta({ description: 'An array of objects that describes projected metrics.' }),
    )
    .exactOptional(),
})

export type GetEC2RecommendationProjectedMetricsResponse = z.infer<
  typeof GetEC2RecommendationProjectedMetricsResponseSchema
>

export const PeriodSchema = z.int()

export type Period = z.infer<typeof PeriodSchema>

export const GetEC2RecommendationProjectedMetricsRequestSchema = z.object({
  instanceArn: z.intersection(
    InstanceArnSchema,
    z
      .any()
      .meta({
        description:
          'The Amazon Resource Name (ARN) of the instances for which to return recommendation projected metrics.',
      }),
  ),
  stat: z.intersection(
    MetricStatisticSchema,
    z.any().meta({ description: 'The statistic of the projected metrics.' }),
  ),
  period: z.intersection(
    PeriodSchema,
    z
      .any()
      .meta({ description: 'The granularity, in seconds, of the projected metrics data points.' }),
  ),
  startTime: z.intersection(
    TimestampSchema,
    z
      .any()
      .meta({ description: 'The timestamp of the first projected metrics data point to return.' }),
  ),
  endTime: z.intersection(
    TimestampSchema,
    z
      .any()
      .meta({ description: 'The timestamp of the last projected metrics data point to return.' }),
  ),
  recommendationPreferences: z
    .intersection(
      RecommendationPreferencesSchema,
      z
        .any()
        .meta({
          description:
            'An object to specify the preferences for the Amazon EC2 recommendation projected metrics to return in the response.',
        }),
    )
    .exactOptional(),
})

export type GetEC2RecommendationProjectedMetricsRequest = z.infer<
  typeof GetEC2RecommendationProjectedMetricsRequestSchema
>

export const CpuSizeSchema = z.int()

export type CpuSize = z.infer<typeof CpuSizeSchema>

export const MemorySizeSchema = z.int()

export type MemorySize = z.infer<typeof MemorySizeSchema>

export const ECSServiceMetricNameSchema = z.enum(['Cpu', 'Memory'])

export type ECSServiceMetricName = z.infer<typeof ECSServiceMetricNameSchema>

export const ECSServiceProjectedMetricSchema = z
  .object({
    name: z
      .intersection(
        ECSServiceMetricNameSchema,
        z
          .any()
          .meta({
            description:
              "<p> The name of the projected metric. </p> <p>The following metrics are available:</p> <ul> <li> <p> <code>Cpu</code> — The percentage of allocated compute units that are currently in use on the service tasks.</p> </li> <li> <p> <code>Memory</code> — The percentage of memory that's currently in use on the service tasks.</p> </li> </ul>",
          }),
      )
      .exactOptional(),
    timestamps: z
      .intersection(
        TimestampsSchema,
        z.any().meta({ description: ' The timestamps of the projected metric. ' }),
      )
      .exactOptional(),
    upperBoundValues: z
      .intersection(
        MetricValuesSchema,
        z.any().meta({ description: ' The upper bound values for the projected metric. ' }),
      )
      .exactOptional(),
    lowerBoundValues: z
      .intersection(
        MetricValuesSchema,
        z.any().meta({ description: ' The lower bound values for the projected metric. ' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p> Describes the projected metrics of an Amazon ECS service recommendation option. </p> <p>To determine the performance difference between your current Amazon ECS service and the recommended option, compare the metric data of your service against its projected metric data.</p>',
  })

export type ECSServiceProjectedMetric = z.infer<typeof ECSServiceProjectedMetricSchema>

export const ECSServiceProjectedMetricsSchema = z.array(ECSServiceProjectedMetricSchema)

export type ECSServiceProjectedMetrics = z.infer<typeof ECSServiceProjectedMetricsSchema>

export const ECSServiceRecommendedOptionProjectedMetricSchema = z
  .object({
    recommendedCpuUnits: z
      .intersection(
        CpuSizeSchema,
        z.any().meta({ description: ' The recommended CPU size for the Amazon ECS service. ' }),
      )
      .exactOptional(),
    recommendedMemorySize: z
      .intersection(
        MemorySizeSchema,
        z.any().meta({ description: ' The recommended memory size for the Amazon ECS service. ' }),
      )
      .exactOptional(),
    projectedMetrics: z
      .intersection(
        ECSServiceProjectedMetricsSchema,
        z.any().meta({ description: ' An array of objects that describe the projected metric. ' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p> Describes the projected metrics of an Amazon ECS service recommendation option. </p> <p>To determine the performance difference between your current Amazon ECS service and the recommended option, compare the metric data of your service against its projected metric data.</p>',
  })

export type ECSServiceRecommendedOptionProjectedMetric = z.infer<
  typeof ECSServiceRecommendedOptionProjectedMetricSchema
>

export const ECSServiceRecommendedOptionProjectedMetricsSchema = z.array(
  ECSServiceRecommendedOptionProjectedMetricSchema,
)

export type ECSServiceRecommendedOptionProjectedMetrics = z.infer<
  typeof ECSServiceRecommendedOptionProjectedMetricsSchema
>

export const GetECSServiceRecommendationProjectedMetricsResponseSchema = z.object({
  recommendedOptionProjectedMetrics: z
    .intersection(
      ECSServiceRecommendedOptionProjectedMetricsSchema,
      z.any().meta({ description: ' An array of objects that describes the projected metrics. ' }),
    )
    .exactOptional(),
})

export type GetECSServiceRecommendationProjectedMetricsResponse = z.infer<
  typeof GetECSServiceRecommendationProjectedMetricsResponseSchema
>

export const ServiceArnSchema = z.string()

export type ServiceArn = z.infer<typeof ServiceArnSchema>

export const GetECSServiceRecommendationProjectedMetricsRequestSchema = z.object({
  serviceArn: z.intersection(
    ServiceArnSchema,
    z
      .any()
      .meta({
        description:
          '<p> The ARN that identifies the Amazon ECS service. </p> <p> The following is the format of the ARN: </p> <p> <code>arn:aws:ecs:region:aws_account_id:service/cluster-name/service-name</code> </p>',
      }),
  ),
  stat: z.intersection(
    MetricStatisticSchema,
    z.any().meta({ description: ' The statistic of the projected metrics. ' }),
  ),
  period: z.intersection(
    PeriodSchema,
    z
      .any()
      .meta({
        description: ' The granularity, in seconds, of the projected metrics data points. ',
      }),
  ),
  startTime: z.intersection(
    TimestampSchema,
    z
      .any()
      .meta({
        description: ' The timestamp of the first projected metrics data point to return. ',
      }),
  ),
  endTime: z.intersection(
    TimestampSchema,
    z
      .any()
      .meta({ description: ' The timestamp of the last projected metrics data point to return. ' }),
  ),
})

export type GetECSServiceRecommendationProjectedMetricsRequest = z.infer<
  typeof GetECSServiceRecommendationProjectedMetricsRequestSchema
>

export const NullableMemorySchema = z.int()

export type NullableMemory = z.infer<typeof NullableMemorySchema>

export const NullableCpuSchema = z.int()

export type NullableCpu = z.infer<typeof NullableCpuSchema>

export const ContainerNameSchema = z.string()

export type ContainerName = z.infer<typeof ContainerNameSchema>

export const NullableMemoryReservationSchema = z.int()

export type NullableMemoryReservation = z.infer<typeof NullableMemoryReservationSchema>

export const MemorySizeConfigurationSchema = z
  .object({
    memory: z
      .intersection(
        NullableMemorySchema,
        z.any().meta({ description: ' The amount of memory in the container. ' }),
      )
      .exactOptional(),
    memoryReservation: z
      .intersection(
        NullableMemoryReservationSchema,
        z.any().meta({ description: ' The limit of memory reserve for the container. ' }),
      )
      .exactOptional(),
  })
  .meta({ description: ' The memory size configurations of a container. ' })

export type MemorySizeConfiguration = z.infer<typeof MemorySizeConfigurationSchema>

export const ContainerConfigurationSchema = z
  .object({
    containerName: z
      .intersection(
        ContainerNameSchema,
        z.any().meta({ description: ' The name of the container. ' }),
      )
      .exactOptional(),
    memorySizeConfiguration: z
      .intersection(
        MemorySizeConfigurationSchema,
        z.any().meta({ description: ' The memory size configurations for the container. ' }),
      )
      .exactOptional(),
    cpu: z
      .intersection(
        NullableCpuSchema,
        z.any().meta({ description: ' The number of CPU units reserved for the container. ' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      ' Describes the container configurations within the tasks of your Amazon ECS service. ',
  })

export type ContainerConfiguration = z.infer<typeof ContainerConfigurationSchema>

export const ContainerConfigurationsSchema = z.array(ContainerConfigurationSchema)

export type ContainerConfigurations = z.infer<typeof ContainerConfigurationsSchema>

export const AutoScalingConfigurationSchema = z.enum([
  'TargetTrackingScalingCpu',
  'TargetTrackingScalingMemory',
])

export type AutoScalingConfiguration = z.infer<typeof AutoScalingConfigurationSchema>

export const TaskDefinitionArnSchema = z.string()

export type TaskDefinitionArn = z.infer<typeof TaskDefinitionArnSchema>

export const ServiceConfigurationSchema = z
  .object({
    memory: z
      .intersection(
        NullableMemorySchema,
        z
          .any()
          .meta({
            description: ' The amount of memory used by the tasks in the Amazon ECS service. ',
          }),
      )
      .exactOptional(),
    cpu: z
      .intersection(
        NullableCpuSchema,
        z
          .any()
          .meta({
            description: ' The number of CPU units used by the tasks in the Amazon ECS service. ',
          }),
      )
      .exactOptional(),
    containerConfigurations: z
      .intersection(
        ContainerConfigurationsSchema,
        z
          .any()
          .meta({
            description: ' The container configurations within a task of an Amazon ECS service. ',
          }),
      )
      .exactOptional(),
    autoScalingConfiguration: z
      .intersection(
        AutoScalingConfigurationSchema,
        z
          .any()
          .meta({
            description:
              '<p> Describes the Auto Scaling configuration methods for an Amazon ECS service. This affects the generated recommendations. For example, if Auto Scaling is configured on a service’s CPU, then Compute Optimizer doesn’t generate CPU size recommendations. </p> <p>The Auto Scaling configuration methods include:</p> <ul> <li> <p> <code>TARGET_TRACKING_SCALING_CPU</code> — If the Amazon ECS service is configured to use target scaling on CPU, Compute Optimizer doesn\'t generate CPU recommendations.</p> </li> <li> <p> <code>TARGET_TRACKING_SCALING_MEMORY</code> — If the Amazon ECS service is configured to use target scaling on memory, Compute Optimizer doesn\'t generate memory recommendations.</p> </li> </ul> <p>For more information about step scaling and target scaling, see <a href="https://docs.aws.amazon.com/autoscaling/application/userguide/application-auto-scaling-step-scaling-policies.html"> Step scaling policies for Application Auto Scaling</a> and <a href="https://docs.aws.amazon.com/autoscaling/application/userguide/application-auto-scaling-target-tracking.html"> Target tracking scaling policies for Application Auto Scaling</a> in the <i>Application Auto Scaling User Guide</i>.</p>',
          }),
      )
      .exactOptional(),
    taskDefinitionArn: z
      .intersection(
        TaskDefinitionArnSchema,
        z
          .any()
          .meta({
            description: ' The task definition ARN used by the tasks in the Amazon ECS service. ',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: ' The Amazon ECS service configurations used for recommendations. ' })

export type ServiceConfiguration = z.infer<typeof ServiceConfigurationSchema>

export const ECSServiceMetricStatisticSchema = z.enum(['Maximum', 'Average'])

export type ECSServiceMetricStatistic = z.infer<typeof ECSServiceMetricStatisticSchema>

export const ECSServiceUtilizationMetricSchema = z
  .object({
    name: z
      .intersection(
        ECSServiceMetricNameSchema,
        z
          .any()
          .meta({
            description:
              "<p> The name of the utilization metric. </p> <p>The following utilization metrics are available:</p> <ul> <li> <p> <code>Cpu</code> — The amount of CPU capacity that's used in the service.</p> </li> <li> <p> <code>Memory</code> — The amount of memory that's used in the service.</p> </li> </ul>",
          }),
      )
      .exactOptional(),
    statistic: z
      .intersection(
        ECSServiceMetricStatisticSchema,
        z
          .any()
          .meta({
            description:
              '<p>The statistic of the utilization metric.</p> <p>The Compute Optimizer API, Command Line Interface (CLI), and SDKs return utilization metrics using only the <code>Maximum</code> statistic, which is the highest value observed during the specified period.</p> <p>The Compute Optimizer console displays graphs for some utilization metrics using the <code>Average</code> statistic, which is the value of <code>Sum</code> / <code>SampleCount</code> during the specified period. For more information, see <a href="https://docs.aws.amazon.com/compute-optimizer/latest/ug/viewing-recommendations.html">Viewing resource recommendations</a> in the <i>Compute Optimizer User Guide</i>. You can also get averaged utilization metric data for your resources using Amazon CloudWatch. For more information, see the <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/WhatIsCloudWatch.html">Amazon CloudWatch User Guide</a>.</p>',
          }),
      )
      .exactOptional(),
    value: z
      .intersection(
        MetricValueSchema,
        z.any().meta({ description: ' The value of the utilization metric. ' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p> Describes the utilization metric of an Amazon ECS service. </p> <p>To determine the performance difference between your current Amazon ECS service and the recommended option, compare the utilization metric data of your service against its projected utilization metric data.</p>',
  })

export type ECSServiceUtilizationMetric = z.infer<typeof ECSServiceUtilizationMetricSchema>

export const ECSServiceUtilizationMetricsSchema = z.array(ECSServiceUtilizationMetricSchema)

export type ECSServiceUtilizationMetrics = z.infer<typeof ECSServiceUtilizationMetricsSchema>

export const ECSServiceLaunchTypeSchema = z.enum(['EC2', 'Fargate'])

export type ECSServiceLaunchType = z.infer<typeof ECSServiceLaunchTypeSchema>

export const ECSServiceRecommendationFindingSchema = z.enum([
  'Optimized',
  'Underprovisioned',
  'Overprovisioned',
])

export type ECSServiceRecommendationFinding = z.infer<typeof ECSServiceRecommendationFindingSchema>

export const ECSServiceRecommendationFindingReasonCodeSchema = z.enum([
  'MemoryOverprovisioned',
  'MemoryUnderprovisioned',
  'CPUOverprovisioned',
  'CPUUnderprovisioned',
])

export type ECSServiceRecommendationFindingReasonCode = z.infer<
  typeof ECSServiceRecommendationFindingReasonCodeSchema
>

export const ECSServiceRecommendationFindingReasonCodesSchema = z.array(
  ECSServiceRecommendationFindingReasonCodeSchema,
)

export type ECSServiceRecommendationFindingReasonCodes = z.infer<
  typeof ECSServiceRecommendationFindingReasonCodesSchema
>

export const LowerBoundValueSchema = z.number()

export type LowerBoundValue = z.infer<typeof LowerBoundValueSchema>

export const UpperBoundValueSchema = z.number()

export type UpperBoundValue = z.infer<typeof UpperBoundValueSchema>

export const ECSServiceProjectedUtilizationMetricSchema = z
  .object({
    name: z
      .intersection(
        ECSServiceMetricNameSchema,
        z
          .any()
          .meta({
            description:
              "<p> The name of the projected utilization metric. </p> <p>The following utilization metrics are available:</p> <ul> <li> <p> <code>Cpu</code> — The percentage of allocated compute units that are currently in use on the service tasks.</p> </li> <li> <p> <code>Memory</code> — The percentage of memory that's currently in use on the service tasks.</p> </li> </ul>",
          }),
      )
      .exactOptional(),
    statistic: z
      .intersection(
        ECSServiceMetricStatisticSchema,
        z
          .any()
          .meta({
            description:
              '<p>The statistic of the projected utilization metric.</p> <p>The Compute Optimizer API, Command Line Interface (CLI), and SDKs return utilization metrics using only the <code>Maximum</code> statistic, which is the highest value observed during the specified period.</p> <p>The Compute Optimizer console displays graphs for some utilization metrics using the <code>Average</code> statistic, which is the value of <code>Sum</code> / <code>SampleCount</code> during the specified period. For more information, see <a href="https://docs.aws.amazon.com/compute-optimizer/latest/ug/viewing-recommendations.html">Viewing resource recommendations</a> in the <i>Compute Optimizer User Guide</i>. You can also get averaged utilization metric data for your resources using Amazon CloudWatch. For more information, see the <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/WhatIsCloudWatch.html">Amazon CloudWatch User Guide</a>.</p>',
          }),
      )
      .exactOptional(),
    lowerBoundValue: z
      .intersection(
        LowerBoundValueSchema,
        z
          .any()
          .meta({ description: ' The lower bound values for the projected utilization metrics. ' }),
      )
      .exactOptional(),
    upperBoundValue: z
      .intersection(
        UpperBoundValueSchema,
        z
          .any()
          .meta({ description: ' The upper bound values for the projected utilization metrics. ' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p> Describes the projected utilization metrics of an Amazon ECS service recommendation option. </p> <p>To determine the performance difference between your current Amazon ECS service and the recommended option, compare the utilization metric data of your service against its projected utilization metric data.</p>',
  })

export type ECSServiceProjectedUtilizationMetric = z.infer<
  typeof ECSServiceProjectedUtilizationMetricSchema
>

export const ECSServiceProjectedUtilizationMetricsSchema = z.array(
  ECSServiceProjectedUtilizationMetricSchema,
)

export type ECSServiceProjectedUtilizationMetrics = z.infer<
  typeof ECSServiceProjectedUtilizationMetricsSchema
>

export const ContainerRecommendationSchema = z
  .object({
    containerName: z
      .intersection(
        ContainerNameSchema,
        z.any().meta({ description: ' The name of the container. ' }),
      )
      .exactOptional(),
    memorySizeConfiguration: z
      .intersection(
        MemorySizeConfigurationSchema,
        z
          .any()
          .meta({ description: ' The recommended memory size configurations for the container. ' }),
      )
      .exactOptional(),
    cpu: z
      .intersection(
        NullableCpuSchema,
        z
          .any()
          .meta({
            description: ' The recommended number of CPU units reserved for the container. ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      ' The CPU and memory recommendations for a container within the tasks of your Amazon ECS service. ',
  })

export type ContainerRecommendation = z.infer<typeof ContainerRecommendationSchema>

export const ContainerRecommendationsSchema = z.array(ContainerRecommendationSchema)

export type ContainerRecommendations = z.infer<typeof ContainerRecommendationsSchema>

export const ECSServiceRecommendationOptionSchema = z
  .object({
    memory: z
      .intersection(
        NullableMemorySchema,
        z
          .any()
          .meta({
            description: ' The memory size of the Amazon ECS service recommendation option. ',
          }),
      )
      .exactOptional(),
    cpu: z
      .intersection(
        NullableCpuSchema,
        z
          .any()
          .meta({ description: ' The CPU size of the Amazon ECS service recommendation option. ' }),
      )
      .exactOptional(),
    savingsOpportunity: SavingsOpportunitySchema.exactOptional(),
    projectedUtilizationMetrics: z
      .intersection(
        ECSServiceProjectedUtilizationMetricsSchema,
        z
          .any()
          .meta({
            description:
              ' An array of objects that describe the projected utilization metrics of the Amazon ECS service recommendation option. ',
          }),
      )
      .exactOptional(),
    containerRecommendations: z
      .intersection(
        ContainerRecommendationsSchema,
        z
          .any()
          .meta({
            description:
              ' The CPU and memory size recommendations for the containers within the task of your Amazon ECS service. ',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: ' Describes the recommendation options for an Amazon ECS service. ' })

export type ECSServiceRecommendationOption = z.infer<typeof ECSServiceRecommendationOptionSchema>

export const ECSServiceRecommendationOptionsSchema = z.array(ECSServiceRecommendationOptionSchema)

export type ECSServiceRecommendationOptions = z.infer<typeof ECSServiceRecommendationOptionsSchema>

export const ECSServiceRecommendationSchema = z
  .object({
    serviceArn: z
      .intersection(
        ServiceArnSchema,
        z
          .any()
          .meta({
            description:
              '<p> The Amazon Resource Name (ARN) of the current Amazon ECS service. </p> <p> The following is the format of the ARN: </p> <p> <code>arn:aws:ecs:region:aws_account_id:service/cluster-name/service-name</code> </p>',
          }),
      )
      .exactOptional(),
    accountId: z
      .intersection(
        AccountIdSchema,
        z
          .any()
          .meta({ description: ' The Amazon Web Services account ID of the Amazon ECS service. ' }),
      )
      .exactOptional(),
    currentServiceConfiguration: z
      .intersection(
        ServiceConfigurationSchema,
        z.any().meta({ description: ' The configuration of the current Amazon ECS service. ' }),
      )
      .exactOptional(),
    utilizationMetrics: z
      .intersection(
        ECSServiceUtilizationMetricsSchema,
        z
          .any()
          .meta({
            description:
              ' An array of objects that describe the utilization metrics of the Amazon ECS service. ',
          }),
      )
      .exactOptional(),
    lookbackPeriodInDays: z
      .intersection(
        LookBackPeriodInDaysSchema,
        z
          .any()
          .meta({
            description:
              ' The number of days the Amazon ECS service utilization metrics were analyzed. ',
          }),
      )
      .exactOptional(),
    launchType: z
      .intersection(
        ECSServiceLaunchTypeSchema,
        z
          .any()
          .meta({
            description:
              '<p> The launch type the Amazon ECS service is using. </p> <note> <p>Compute Optimizer only supports the Fargate launch type.</p> </note>',
          }),
      )
      .exactOptional(),
    lastRefreshTimestamp: z
      .intersection(
        LastRefreshTimestampSchema,
        z
          .any()
          .meta({
            description:
              ' The timestamp of when the Amazon ECS service recommendation was last generated. ',
          }),
      )
      .exactOptional(),
    finding: z
      .intersection(
        ECSServiceRecommendationFindingSchema,
        z
          .any()
          .meta({
            description:
              '<p> The finding classification of an Amazon ECS service. </p> <p>Findings for Amazon ECS services include:</p> <ul> <li> <p> <b> <code>Underprovisioned</code> </b> — When Compute Optimizer detects that there’s not enough memory or CPU, an Amazon ECS service is considered under-provisioned. An under-provisioned service might result in poor application performance.</p> </li> <li> <p> <b> <code>Overprovisioned</code> </b> — When Compute Optimizer detects that there’s excessive memory or CPU, an Amazon ECS service is considered over-provisioned. An over-provisioned service might result in additional infrastructure costs. </p> </li> <li> <p> <b> <code>Optimized</code> </b> — When both the CPU and memory of your Amazon ECS service meet the performance requirements of your workload, the service is considered optimized.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    findingReasonCodes: z
      .intersection(
        ECSServiceRecommendationFindingReasonCodesSchema,
        z
          .any()
          .meta({
            description:
              '<p> The reason for the finding classification of an Amazon ECS service. </p> <p>Finding reason codes for Amazon ECS services include:</p> <ul> <li> <p> <b> <code>CPUUnderprovisioned</code> </b> — The service CPU configuration can be sized up to enhance the performance of your workload. This is identified by analyzing the <code>CPUUtilization</code> metric of the current service during the look-back period.</p> </li> <li> <p> <b> <code>CPUOverprovisioned</code> </b> — The service CPU configuration can be sized down while still meeting the performance requirements of your workload. This is identified by analyzing the <code>CPUUtilization</code> metric of the current service during the look-back period. </p> </li> <li> <p> <b> <code>MemoryUnderprovisioned</code> </b> — The service memory configuration can be sized up to enhance the performance of your workload. This is identified by analyzing the <code>MemoryUtilization</code> metric of the current service during the look-back period.</p> </li> <li> <p> <b> <code>MemoryOverprovisioned</code> </b> — The service memory configuration can be sized down while still meeting the performance requirements of your workload. This is identified by analyzing the <code>MemoryUtilization</code> metric of the current service during the look-back period.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    serviceRecommendationOptions: z
      .intersection(
        ECSServiceRecommendationOptionsSchema,
        z
          .any()
          .meta({
            description:
              ' An array of objects that describe the recommendation options for the Amazon ECS service. ',
          }),
      )
      .exactOptional(),
    currentPerformanceRisk: z
      .intersection(
        CurrentPerformanceRiskSchema,
        z
          .any()
          .meta({
            description:
              " The risk of the current Amazon ECS service not meeting the performance needs of its workloads. The higher the risk, the more likely the current service can't meet the performance requirements of its workload. ",
          }),
      )
      .exactOptional(),
  })
  .meta({ description: ' Describes an Amazon ECS service recommendation. ' })

export type ECSServiceRecommendation = z.infer<typeof ECSServiceRecommendationSchema>

export const ECSServiceRecommendationsSchema = z.array(ECSServiceRecommendationSchema)

export type ECSServiceRecommendations = z.infer<typeof ECSServiceRecommendationsSchema>

export const GetECSServiceRecommendationsResponseSchema = z.object({
  nextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            ' The token to advance to the next page of Amazon ECS service recommendations. ',
        }),
    )
    .exactOptional(),
  ecsServiceRecommendations: z
    .intersection(
      ECSServiceRecommendationsSchema,
      z
        .any()
        .meta({
          description:
            ' An array of objects that describe the Amazon ECS service recommendations. ',
        }),
    )
    .exactOptional(),
  errors: z
    .intersection(
      GetRecommendationErrorsSchema,
      z.any().meta({ description: ' An array of objects that describe errors of the request. ' }),
    )
    .exactOptional(),
})

export type GetECSServiceRecommendationsResponse = z.infer<
  typeof GetECSServiceRecommendationsResponseSchema
>

export const ServiceArnsSchema = z.array(ServiceArnSchema)

export type ServiceArns = z.infer<typeof ServiceArnsSchema>

export const GetECSServiceRecommendationsRequestSchema = z.object({
  serviceArns: z
    .intersection(
      ServiceArnsSchema,
      z
        .any()
        .meta({
          description:
            '<p> The ARN that identifies the Amazon ECS service. </p> <p> The following is the format of the ARN: </p> <p> <code>arn:aws:ecs:region:aws_account_id:service/cluster-name/service-name</code> </p>',
        }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            ' The token to advance to the next page of Amazon ECS service recommendations. ',
        }),
    )
    .exactOptional(),
  maxResults: z
    .intersection(
      MaxResultsSchema,
      z
        .any()
        .meta({
          description:
            '<p> The maximum number of Amazon ECS service recommendations to return with a single request. </p> <p>To retrieve the remaining results, make another request with the returned <code>nextToken</code> value.</p>',
        }),
    )
    .exactOptional(),
  filters: z
    .intersection(
      ECSServiceRecommendationFiltersSchema,
      z
        .any()
        .meta({
          description:
            ' An array of objects to specify a filter that returns a more specific list of Amazon ECS service recommendations. ',
        }),
    )
    .exactOptional(),
  accountIds: z
    .intersection(
      AccountIdsSchema,
      z
        .any()
        .meta({
          description:
            '<p> Return the Amazon ECS service recommendations to the specified Amazon Web Services account IDs. </p> <p>If your account is the management account or the delegated administrator of an organization, use this parameter to return the Amazon ECS service recommendations to specific member accounts.</p> <p>You can only specify one account ID per request.</p>',
        }),
    )
    .exactOptional(),
})

export type GetECSServiceRecommendationsRequest = z.infer<
  typeof GetECSServiceRecommendationsRequestSchema
>

export const GetEffectiveRecommendationPreferencesResponseSchema = z.object({
  enhancedInfrastructureMetrics: z
    .intersection(
      EnhancedInfrastructureMetricsSchema,
      z
        .any()
        .meta({
          description:
            '<p>The status of the enhanced infrastructure metrics recommendation preference. Considers all applicable preferences that you might have set at the resource, account, and organization level.</p> <p>A status of <code>Active</code> confirms that the preference is applied in the latest recommendation refresh, and a status of <code>Inactive</code> confirms that it\'s not yet applied to recommendations.</p> <p>To validate whether the preference is applied to your last generated set of recommendations, review the <code>effectiveRecommendationPreferences</code> value in the response of the <a>GetAutoScalingGroupRecommendations</a> and <a>GetEC2InstanceRecommendations</a> actions.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/compute-optimizer/latest/ug/enhanced-infrastructure-metrics.html">Enhanced infrastructure metrics</a> in the <i>Compute Optimizer User Guide</i>.</p>',
        }),
    )
    .exactOptional(),
  externalMetricsPreference: z
    .intersection(
      ExternalMetricsPreferenceSchema,
      z
        .any()
        .meta({
          description:
            '<p>The provider of the external metrics recommendation preference. Considers all applicable preferences that you might have set at the account and organization level.</p> <p>If the preference is applied in the latest recommendation refresh, an object with a valid <code>source</code> value appears in the response. If the preference isn\'t applied to the recommendations already, then this object doesn\'t appear in the response.</p> <p>To validate whether the preference is applied to your last generated set of recommendations, review the <code>effectiveRecommendationPreferences</code> value in the response of the <a>GetEC2InstanceRecommendations</a> actions.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/compute-optimizer/latest/ug/external-metrics-ingestion.html">Enhanced infrastructure metrics</a> in the <i>Compute Optimizer User Guide</i>.</p>',
        }),
    )
    .exactOptional(),
})

export type GetEffectiveRecommendationPreferencesResponse = z.infer<
  typeof GetEffectiveRecommendationPreferencesResponseSchema
>

export const ResourceArnSchema = z.string()

export type ResourceArn = z.infer<typeof ResourceArnSchema>

export const GetEffectiveRecommendationPreferencesRequestSchema = z.object({
  resourceArn: z.intersection(
    ResourceArnSchema,
    z
      .any()
      .meta({
        description:
          'The Amazon Resource Name (ARN) of the resource for which to confirm effective recommendation preferences. Only EC2 instance and Auto Scaling group ARNs are currently supported.',
      }),
  ),
})

export type GetEffectiveRecommendationPreferencesRequest = z.infer<
  typeof GetEffectiveRecommendationPreferencesRequestSchema
>

export const StatusSchema = z.enum(['Active', 'Inactive', 'Pending', 'Failed'])

export type Status = z.infer<typeof StatusSchema>

export const StatusReasonSchema = z.string()

export type StatusReason = z.infer<typeof StatusReasonSchema>

export const MemberAccountsEnrolledSchema = z.boolean()

export type MemberAccountsEnrolled = z.infer<typeof MemberAccountsEnrolledSchema>

export const NumberOfMemberAccountsOptedInSchema = z.int()

export type NumberOfMemberAccountsOptedIn = z.infer<typeof NumberOfMemberAccountsOptedInSchema>

export const GetEnrollmentStatusResponseSchema = z.object({
  status: z
    .intersection(
      StatusSchema,
      z.any().meta({ description: 'The enrollment status of the account.' }),
    )
    .exactOptional(),
  statusReason: z
    .intersection(
      StatusReasonSchema,
      z
        .any()
        .meta({
          description:
            '<p>The reason for the enrollment status of the account.</p> <p>For example, an account might show a status of <code>Pending</code> because member accounts of an organization require more time to be enrolled in the service.</p>',
        }),
    )
    .exactOptional(),
  memberAccountsEnrolled: z
    .intersection(
      MemberAccountsEnrolledSchema,
      z
        .any()
        .meta({
          description:
            'Confirms the enrollment status of member accounts of the organization, if the account is a management account of an organization.',
        }),
    )
    .exactOptional(),
  lastUpdatedTimestamp: z
    .intersection(
      LastUpdatedTimestampSchema,
      z
        .any()
        .meta({
          description:
            'The Unix epoch timestamp, in seconds, of when the account enrollment status was last updated.',
        }),
    )
    .exactOptional(),
  numberOfMemberAccountsOptedIn: z
    .intersection(
      NumberOfMemberAccountsOptedInSchema,
      z
        .any()
        .meta({
          description:
            'The count of organization member accounts that are opted in to the service, if your account is an organization management account.',
        }),
    )
    .exactOptional(),
})

export type GetEnrollmentStatusResponse = z.infer<typeof GetEnrollmentStatusResponseSchema>

export const GetEnrollmentStatusRequestSchema = z.object({})

export type GetEnrollmentStatusRequest = z.infer<typeof GetEnrollmentStatusRequestSchema>

export const AccountEnrollmentStatusSchema = z
  .object({
    accountId: z
      .intersection(
        AccountIdSchema,
        z.any().meta({ description: 'The Amazon Web Services account ID.' }),
      )
      .exactOptional(),
    status: z
      .intersection(StatusSchema, z.any().meta({ description: 'The account enrollment status.' }))
      .exactOptional(),
    statusReason: z
      .intersection(
        StatusReasonSchema,
        z
          .any()
          .meta({
            description:
              '<p>The reason for the account enrollment status.</p> <p>For example, an account might show a status of <code>Pending</code> because member accounts of an organization require more time to be enrolled in the service.</p>',
          }),
      )
      .exactOptional(),
    lastUpdatedTimestamp: z
      .intersection(
        LastUpdatedTimestampSchema,
        z
          .any()
          .meta({
            description:
              'The Unix epoch timestamp, in seconds, of when the account enrollment status was last updated.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      "Describes the enrollment status of an organization's member accounts in Compute Optimizer.",
  })

export type AccountEnrollmentStatus = z.infer<typeof AccountEnrollmentStatusSchema>

export const AccountEnrollmentStatusesSchema = z.array(AccountEnrollmentStatusSchema)

export type AccountEnrollmentStatuses = z.infer<typeof AccountEnrollmentStatusesSchema>

export const GetEnrollmentStatusesForOrganizationResponseSchema = z.object({
  accountEnrollmentStatuses: z
    .intersection(
      AccountEnrollmentStatusesSchema,
      z
        .any()
        .meta({
          description:
            'An array of objects that describe the enrollment statuses of organization member accounts.',
        }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            '<p>The token to use to advance to the next page of account enrollment statuses.</p> <p>This value is null when there are no more pages of account enrollment statuses to return.</p>',
        }),
    )
    .exactOptional(),
})

export type GetEnrollmentStatusesForOrganizationResponse = z.infer<
  typeof GetEnrollmentStatusesForOrganizationResponseSchema
>

export const EnrollmentFilterNameSchema = z.literal('Status')

export type EnrollmentFilterName = z.infer<typeof EnrollmentFilterNameSchema>

export const EnrollmentFilterSchema = z
  .object({
    name: z
      .intersection(
        EnrollmentFilterNameSchema,
        z
          .any()
          .meta({
            description:
              '<p>The name of the filter.</p> <p>Specify <code>Status</code> to return accounts with a specific enrollment status (for example, <code>Active</code>).</p>',
          }),
      )
      .exactOptional(),
    values: z
      .intersection(
        FilterValuesSchema,
        z
          .any()
          .meta({
            description:
              '<p>The value of the filter.</p> <p>The valid values are <code>Active</code>, <code>Inactive</code>, <code>Pending</code>, and <code>Failed</code>.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Describes a filter that returns a more specific list of account enrollment statuses. Use this filter with the <a>GetEnrollmentStatusesForOrganization</a> action.',
  })

export type EnrollmentFilter = z.infer<typeof EnrollmentFilterSchema>

export const EnrollmentFiltersSchema = z.array(EnrollmentFilterSchema)

export type EnrollmentFilters = z.infer<typeof EnrollmentFiltersSchema>

export const GetEnrollmentStatusesForOrganizationRequestSchema = z.object({
  filters: z
    .intersection(
      EnrollmentFiltersSchema,
      z
        .any()
        .meta({
          description:
            'An array of objects to specify a filter that returns a more specific list of account enrollment statuses.',
        }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description: 'The token to advance to the next page of account enrollment statuses.',
        }),
    )
    .exactOptional(),
  maxResults: z
    .intersection(
      MaxResultsSchema,
      z
        .any()
        .meta({
          description:
            '<p>The maximum number of account enrollment statuses to return with a single request. You can specify up to 100 statuses to return with each request.</p> <p>To retrieve the remaining results, make another request with the returned <code>nextToken</code> value.</p>',
        }),
    )
    .exactOptional(),
})

export type GetEnrollmentStatusesForOrganizationRequest = z.infer<
  typeof GetEnrollmentStatusesForOrganizationRequestSchema
>

export const FunctionArnSchema = z.string()

export type FunctionArn = z.infer<typeof FunctionArnSchema>

export const FunctionVersionSchema = z.string()

export type FunctionVersion = z.infer<typeof FunctionVersionSchema>

export const NumberOfInvocationsSchema = z.int()

export type NumberOfInvocations = z.infer<typeof NumberOfInvocationsSchema>

export const LambdaFunctionMetricNameSchema = z.enum(['Duration', 'Memory'])

export type LambdaFunctionMetricName = z.infer<typeof LambdaFunctionMetricNameSchema>

export const LambdaFunctionMetricStatisticSchema = z.enum(['Maximum', 'Average'])

export type LambdaFunctionMetricStatistic = z.infer<typeof LambdaFunctionMetricStatisticSchema>

export const LambdaFunctionUtilizationMetricSchema = z
  .object({
    name: z
      .intersection(
        LambdaFunctionMetricNameSchema,
        z
          .any()
          .meta({
            description:
              '<p>The name of the utilization metric.</p> <p>The following utilization metrics are available:</p> <ul> <li> <p> <code>Duration</code> - The amount of time that your function code spends processing an event.</p> </li> <li> <p> <code>Memory</code> - The amount of memory used per invocation.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    statistic: z
      .intersection(
        LambdaFunctionMetricStatisticSchema,
        z
          .any()
          .meta({
            description:
              '<p>The statistic of the utilization metric.</p> <p>The Compute Optimizer API, Command Line Interface (CLI), and SDKs return utilization metrics using only the <code>Maximum</code> statistic, which is the highest value observed during the specified period.</p> <p>The Compute Optimizer console displays graphs for some utilization metrics using the <code>Average</code> statistic, which is the value of <code>Sum</code> / <code>SampleCount</code> during the specified period. For more information, see <a href="https://docs.aws.amazon.com/compute-optimizer/latest/ug/viewing-recommendations.html">Viewing resource recommendations</a> in the <i>Compute Optimizer User Guide</i>. You can also get averaged utilization metric data for your resources using Amazon CloudWatch. For more information, see the <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/WhatIsCloudWatch.html">Amazon CloudWatch User Guide</a>.</p>',
          }),
      )
      .exactOptional(),
    value: z
      .intersection(
        MetricValueSchema,
        z.any().meta({ description: 'The value of the utilization metric.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes a utilization metric of an Lambda function.' })

export type LambdaFunctionUtilizationMetric = z.infer<typeof LambdaFunctionUtilizationMetricSchema>

export const LambdaFunctionUtilizationMetricsSchema = z.array(LambdaFunctionUtilizationMetricSchema)

export type LambdaFunctionUtilizationMetrics = z.infer<
  typeof LambdaFunctionUtilizationMetricsSchema
>

export const LambdaFunctionRecommendationFindingSchema = z.enum([
  'Optimized',
  'NotOptimized',
  'Unavailable',
])

export type LambdaFunctionRecommendationFinding = z.infer<
  typeof LambdaFunctionRecommendationFindingSchema
>

export const LambdaFunctionRecommendationFindingReasonCodeSchema = z.enum([
  'MemoryOverprovisioned',
  'MemoryUnderprovisioned',
  'InsufficientData',
  'Inconclusive',
])

export type LambdaFunctionRecommendationFindingReasonCode = z.infer<
  typeof LambdaFunctionRecommendationFindingReasonCodeSchema
>

export const LambdaFunctionRecommendationFindingReasonCodesSchema = z.array(
  LambdaFunctionRecommendationFindingReasonCodeSchema,
)

export type LambdaFunctionRecommendationFindingReasonCodes = z.infer<
  typeof LambdaFunctionRecommendationFindingReasonCodesSchema
>

export const LambdaFunctionMemoryMetricNameSchema = z.literal('Duration')

export type LambdaFunctionMemoryMetricName = z.infer<typeof LambdaFunctionMemoryMetricNameSchema>

export const LambdaFunctionMemoryMetricStatisticSchema = z.enum([
  'LowerBound',
  'UpperBound',
  'Expected',
])

export type LambdaFunctionMemoryMetricStatistic = z.infer<
  typeof LambdaFunctionMemoryMetricStatisticSchema
>

export const LambdaFunctionMemoryProjectedMetricSchema = z
  .object({
    name: z
      .intersection(
        LambdaFunctionMemoryMetricNameSchema,
        z.any().meta({ description: 'The name of the projected utilization metric.' }),
      )
      .exactOptional(),
    statistic: z
      .intersection(
        LambdaFunctionMemoryMetricStatisticSchema,
        z.any().meta({ description: 'The statistic of the projected utilization metric.' }),
      )
      .exactOptional(),
    value: z
      .intersection(
        MetricValueSchema,
        z.any().meta({ description: 'The values of the projected utilization metrics.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Describes a projected utilization metric of an Lambda function recommendation option.',
  })

export type LambdaFunctionMemoryProjectedMetric = z.infer<
  typeof LambdaFunctionMemoryProjectedMetricSchema
>

export const LambdaFunctionMemoryProjectedMetricsSchema = z.array(
  LambdaFunctionMemoryProjectedMetricSchema,
)

export type LambdaFunctionMemoryProjectedMetrics = z.infer<
  typeof LambdaFunctionMemoryProjectedMetricsSchema
>

export const LambdaFunctionMemoryRecommendationOptionSchema = z
  .object({
    rank: z
      .intersection(
        RankSchema,
        z
          .any()
          .meta({
            description:
              '<p>The rank of the function recommendation option.</p> <p>The top recommendation option is ranked as <code>1</code>.</p>',
          }),
      )
      .exactOptional(),
    memorySize: z
      .intersection(
        MemorySizeSchema,
        z
          .any()
          .meta({ description: 'The memory size, in MB, of the function recommendation option.' }),
      )
      .exactOptional(),
    projectedUtilizationMetrics: z
      .intersection(
        LambdaFunctionMemoryProjectedMetricsSchema,
        z
          .any()
          .meta({
            description:
              'An array of objects that describe the projected utilization metrics of the function recommendation option.',
          }),
      )
      .exactOptional(),
    savingsOpportunity: z
      .intersection(
        SavingsOpportunitySchema,
        z
          .any()
          .meta({
            description:
              'An object that describes the savings opportunity for the Lambda function recommendation option. Savings opportunity includes the estimated monthly savings amount and percentage.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes a recommendation option for an Lambda function.' })

export type LambdaFunctionMemoryRecommendationOption = z.infer<
  typeof LambdaFunctionMemoryRecommendationOptionSchema
>

export const LambdaFunctionMemoryRecommendationOptionsSchema = z.array(
  LambdaFunctionMemoryRecommendationOptionSchema,
)

export type LambdaFunctionMemoryRecommendationOptions = z.infer<
  typeof LambdaFunctionMemoryRecommendationOptionsSchema
>

export const LambdaFunctionRecommendationSchema = z
  .object({
    functionArn: z
      .intersection(
        FunctionArnSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the current function.' }),
      )
      .exactOptional(),
    functionVersion: z
      .intersection(
        FunctionVersionSchema,
        z.any().meta({ description: 'The version number of the current function.' }),
      )
      .exactOptional(),
    accountId: z
      .intersection(
        AccountIdSchema,
        z.any().meta({ description: 'The Amazon Web Services account ID of the function.' }),
      )
      .exactOptional(),
    currentMemorySize: z
      .intersection(
        MemorySizeSchema,
        z
          .any()
          .meta({
            description: "The amount of memory, in MB, that's allocated to the current function.",
          }),
      )
      .exactOptional(),
    numberOfInvocations: z
      .intersection(
        NumberOfInvocationsSchema,
        z
          .any()
          .meta({
            description:
              'The number of times your function code was applied during the look-back period.',
          }),
      )
      .exactOptional(),
    utilizationMetrics: z
      .intersection(
        LambdaFunctionUtilizationMetricsSchema,
        z
          .any()
          .meta({
            description:
              'An array of objects that describe the utilization metrics of the function.',
          }),
      )
      .exactOptional(),
    lookbackPeriodInDays: z
      .intersection(
        LookBackPeriodInDaysSchema,
        z
          .any()
          .meta({
            description:
              'The number of days for which utilization metrics were analyzed for the function.',
          }),
      )
      .exactOptional(),
    lastRefreshTimestamp: z
      .intersection(
        LastRefreshTimestampSchema,
        z
          .any()
          .meta({
            description: 'The timestamp of when the function recommendation was last generated.',
          }),
      )
      .exactOptional(),
    finding: z
      .intersection(
        LambdaFunctionRecommendationFindingSchema,
        z
          .any()
          .meta({
            description:
              '<p>The finding classification of the function.</p> <p>Findings for functions include:</p> <ul> <li> <p> <b> <code>Optimized</code> </b> — The function is correctly provisioned to run your workload based on its current configuration and its utilization history. This finding classification does not include finding reason codes.</p> </li> <li> <p> <b> <code>NotOptimized</code> </b> — The function is performing at a higher level (over-provisioned) or at a lower level (under-provisioned) than required for your workload because its current configuration is not optimal. Over-provisioned resources might lead to unnecessary infrastructure cost, and under-provisioned resources might lead to poor application performance. This finding classification can include the <code>MemoryUnderprovisioned</code> and <code>MemoryUnderprovisioned</code> finding reason codes.</p> </li> <li> <p> <b> <code>Unavailable</code> </b> — Compute Optimizer was unable to generate a recommendation for the function. This could be because the function has not accumulated sufficient metric data, or the function does not qualify for a recommendation. This finding classification can include the <code>InsufficientData</code> and <code>Inconclusive</code> finding reason codes.</p> <note> <p>Functions with a finding of unavailable are not returned unless you specify the <code>filter</code> parameter with a value of <code>Unavailable</code> in your <code>GetLambdaFunctionRecommendations</code> request.</p> </note> </li> </ul>',
          }),
      )
      .exactOptional(),
    findingReasonCodes: z
      .intersection(
        LambdaFunctionRecommendationFindingReasonCodesSchema,
        z
          .any()
          .meta({
            description:
              '<p>The reason for the finding classification of the function.</p> <note> <p>Functions that have a finding classification of <code>Optimized</code> don\'t have a finding reason code.</p> </note> <p>Finding reason codes for functions include:</p> <ul> <li> <p> <b> <code>MemoryOverprovisioned</code> </b> — The function is over-provisioned when its memory configuration can be sized down while still meeting the performance requirements of your workload. An over-provisioned function might lead to unnecessary infrastructure cost. This finding reason code is part of the <code>NotOptimized</code> finding classification.</p> </li> <li> <p> <b> <code>MemoryUnderprovisioned</code> </b> — The function is under-provisioned when its memory configuration doesn\'t meet the performance requirements of the workload. An under-provisioned function might lead to poor application performance. This finding reason code is part of the <code>NotOptimized</code> finding classification.</p> </li> <li> <p> <b> <code>InsufficientData</code> </b> — The function does not have sufficient metric data for Compute Optimizer to generate a recommendation. For more information, see the <a href="https://docs.aws.amazon.com/compute-optimizer/latest/ug/requirements.html">Supported resources and requirements</a> in the <i>Compute Optimizer User Guide</i>. This finding reason code is part of the <code>Unavailable</code> finding classification.</p> </li> <li> <p> <b> <code>Inconclusive</code> </b> — The function does not qualify for a recommendation because Compute Optimizer cannot generate a recommendation with a high degree of confidence. This finding reason code is part of the <code>Unavailable</code> finding classification.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    memorySizeRecommendationOptions: z
      .intersection(
        LambdaFunctionMemoryRecommendationOptionsSchema,
        z
          .any()
          .meta({
            description:
              'An array of objects that describe the memory configuration recommendation options for the function.',
          }),
      )
      .exactOptional(),
    currentPerformanceRisk: z
      .intersection(
        CurrentPerformanceRiskSchema,
        z
          .any()
          .meta({
            description:
              'The risk of the current Lambda function not meeting the performance needs of its workloads. The higher the risk, the more likely the current Lambda function requires more memory.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes an Lambda function recommendation.' })

export type LambdaFunctionRecommendation = z.infer<typeof LambdaFunctionRecommendationSchema>

export const LambdaFunctionRecommendationsSchema = z.array(LambdaFunctionRecommendationSchema)

export type LambdaFunctionRecommendations = z.infer<typeof LambdaFunctionRecommendationsSchema>

export const GetLambdaFunctionRecommendationsResponseSchema = z.object({
  nextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            '<p>The token to use to advance to the next page of function recommendations.</p> <p>This value is null when there are no more pages of function recommendations to return.</p>',
        }),
    )
    .exactOptional(),
  lambdaFunctionRecommendations: z
    .intersection(
      LambdaFunctionRecommendationsSchema,
      z.any().meta({ description: 'An array of objects that describe function recommendations.' }),
    )
    .exactOptional(),
})

export type GetLambdaFunctionRecommendationsResponse = z.infer<
  typeof GetLambdaFunctionRecommendationsResponseSchema
>

export const FunctionArnsSchema = z.array(FunctionArnSchema)

export type FunctionArns = z.infer<typeof FunctionArnsSchema>

export const GetLambdaFunctionRecommendationsRequestSchema = z.object({
  functionArns: z
    .intersection(
      FunctionArnsSchema,
      z
        .any()
        .meta({
          description:
            '<p>The Amazon Resource Name (ARN) of the functions for which to return recommendations.</p> <p>You can specify a qualified or unqualified ARN. If you specify an unqualified ARN without a function version suffix, Compute Optimizer will return recommendations for the latest (<code>$LATEST</code>) version of the function. If you specify a qualified ARN with a version suffix, Compute Optimizer will return recommendations for the specified function version. For more information about using function versions, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/configuration-versions.html#versioning-versions-using">Using versions</a> in the <i>Lambda Developer Guide</i>.</p>',
        }),
    )
    .exactOptional(),
  accountIds: z
    .intersection(
      AccountIdsSchema,
      z
        .any()
        .meta({
          description:
            '<p>The ID of the Amazon Web Services account for which to return function recommendations.</p> <p>If your account is the management account of an organization, use this parameter to specify the member account for which you want to return function recommendations.</p> <p>Only one account ID can be specified per request.</p>',
        }),
    )
    .exactOptional(),
  filters: z
    .intersection(
      LambdaFunctionRecommendationFiltersSchema,
      z
        .any()
        .meta({
          description:
            'An array of objects to specify a filter that returns a more specific list of function recommendations.',
        }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description: 'The token to advance to the next page of function recommendations.',
        }),
    )
    .exactOptional(),
  maxResults: z
    .intersection(
      MaxResultsSchema,
      z
        .any()
        .meta({
          description:
            '<p>The maximum number of function recommendations to return with a single request.</p> <p>To retrieve the remaining results, make another request with the returned <code>nextToken</code> value.</p>',
        }),
    )
    .exactOptional(),
})

export type GetLambdaFunctionRecommendationsRequest = z.infer<
  typeof GetLambdaFunctionRecommendationsRequestSchema
>

export const RecommendationPreferencesDetailSchema = z
  .object({
    scope: z
      .intersection(
        ScopeSchema,
        z
          .any()
          .meta({
            description:
              '<p>An object that describes the scope of the recommendation preference.</p> <p>Recommendation preferences can be created at the organization level (for management accounts of an organization only), account level, and resource level. For more information, see <a href="https://docs.aws.amazon.com/compute-optimizer/latest/ug/enhanced-infrastructure-metrics.html">Activating enhanced infrastructure metrics</a> in the <i>Compute Optimizer User Guide</i>.</p>',
          }),
      )
      .exactOptional(),
    resourceType: z
      .intersection(
        ResourceTypeSchema,
        z
          .any()
          .meta({
            description:
              '<p>The target resource type of the recommendation preference to create.</p> <p>The <code>Ec2Instance</code> option encompasses standalone instances and instances that are part of Auto Scaling groups. The <code>AutoScalingGroup</code> option encompasses only instances that are part of an Auto Scaling group.</p>',
          }),
      )
      .exactOptional(),
    enhancedInfrastructureMetrics: z
      .intersection(
        EnhancedInfrastructureMetricsSchema,
        z
          .any()
          .meta({
            description:
              '<p>The status of the enhanced infrastructure metrics recommendation preference.</p> <p>When the recommendations page is refreshed, a status of <code>Active</code> confirms that the preference is applied to the recommendations, and a status of <code>Inactive</code> confirms that the preference isn\'t yet applied to recommendations.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/compute-optimizer/latest/ug/enhanced-infrastructure-metrics.html">Enhanced infrastructure metrics</a> in the <i>Compute Optimizer User Guide</i>.</p>',
          }),
      )
      .exactOptional(),
    inferredWorkloadTypes: z
      .intersection(
        InferredWorkloadTypesPreferenceSchema,
        z
          .any()
          .meta({
            description:
              "<p>The status of the inferred workload types recommendation preference.</p> <p>When the recommendations page is refreshed, a status of <code>Active</code> confirms that the preference is applied to the recommendations, and a status of <code>Inactive</code> confirms that the preference isn't yet applied to recommendations.</p>",
          }),
      )
      .exactOptional(),
    externalMetricsPreference: z
      .intersection(
        ExternalMetricsPreferenceSchema,
        z
          .any()
          .meta({
            description:
              "<p> An object that describes the external metrics recommendation preference. </p> <p> If the preference is applied in the latest recommendation refresh, an object with a valid <code>source</code> value appears in the response. If the preference isn't applied to the recommendations already, then this object doesn't appear in the response. </p>",
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes a recommendation preference.' })

export type RecommendationPreferencesDetail = z.infer<typeof RecommendationPreferencesDetailSchema>

export const RecommendationPreferencesDetailsSchema = z.array(RecommendationPreferencesDetailSchema)

export type RecommendationPreferencesDetails = z.infer<
  typeof RecommendationPreferencesDetailsSchema
>

export const GetRecommendationPreferencesResponseSchema = z.object({
  nextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            '<p>The token to use to advance to the next page of recommendation preferences.</p> <p>This value is null when there are no more pages of recommendation preferences to return.</p>',
        }),
    )
    .exactOptional(),
  recommendationPreferencesDetails: z
    .intersection(
      RecommendationPreferencesDetailsSchema,
      z
        .any()
        .meta({ description: 'An array of objects that describe recommendation preferences.' }),
    )
    .exactOptional(),
})

export type GetRecommendationPreferencesResponse = z.infer<
  typeof GetRecommendationPreferencesResponseSchema
>

export const GetRecommendationPreferencesRequestSchema = z.object({
  resourceType: z.intersection(
    ResourceTypeSchema,
    z
      .any()
      .meta({
        description:
          '<p>The target resource type of the recommendation preference for which to return preferences.</p> <p>The <code>Ec2Instance</code> option encompasses standalone instances and instances that are part of Auto Scaling groups. The <code>AutoScalingGroup</code> option encompasses only instances that are part of an Auto Scaling group.</p> <note> <p>The valid values for this parameter are <code>Ec2Instance</code> and <code>AutoScalingGroup</code>.</p> </note>',
      }),
  ),
  scope: z
    .intersection(
      ScopeSchema,
      z
        .any()
        .meta({
          description:
            '<p>An object that describes the scope of the recommendation preference to return.</p> <p>You can return recommendation preferences that are created at the organization level (for management accounts of an organization only), account level, and resource level. For more information, see <a href="https://docs.aws.amazon.com/compute-optimizer/latest/ug/enhanced-infrastructure-metrics.html">Activating enhanced infrastructure metrics</a> in the <i>Compute Optimizer User Guide</i>.</p>',
        }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description: 'The token to advance to the next page of recommendation preferences.',
        }),
    )
    .exactOptional(),
  maxResults: z
    .intersection(
      MaxResultsSchema,
      z
        .any()
        .meta({
          description:
            '<p>The maximum number of recommendation preferences to return with a single request.</p> <p>To retrieve the remaining results, make another request with the returned <code>nextToken</code> value.</p>',
        }),
    )
    .exactOptional(),
})

export type GetRecommendationPreferencesRequest = z.infer<
  typeof GetRecommendationPreferencesRequestSchema
>

export const SummaryValueSchema = z.number()

export type SummaryValue = z.infer<typeof SummaryValueSchema>

export const FindingReasonCodeSchema = z.enum(['MemoryOverprovisioned', 'MemoryUnderprovisioned'])

export type FindingReasonCode = z.infer<typeof FindingReasonCodeSchema>

export const ReasonCodeSummarySchema = z
  .object({
    name: z
      .intersection(
        FindingReasonCodeSchema,
        z.any().meta({ description: 'The name of the finding reason code.' }),
      )
      .exactOptional(),
    value: z
      .intersection(
        SummaryValueSchema,
        z.any().meta({ description: 'The value of the finding reason code summary.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A summary of a finding reason code.' })

export type ReasonCodeSummary = z.infer<typeof ReasonCodeSummarySchema>

export const ReasonCodeSummariesSchema = z.array(ReasonCodeSummarySchema)

export type ReasonCodeSummaries = z.infer<typeof ReasonCodeSummariesSchema>

export const SummarySchema = z
  .object({
    name: z
      .intersection(
        FindingSchema,
        z.any().meta({ description: 'The finding classification of the recommendation.' }),
      )
      .exactOptional(),
    value: z
      .intersection(
        SummaryValueSchema,
        z.any().meta({ description: 'The value of the recommendation summary.' }),
      )
      .exactOptional(),
    reasonCodeSummaries: z
      .intersection(
        ReasonCodeSummariesSchema,
        z.any().meta({ description: 'An array of objects that summarize a finding reason code.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The summary of a recommendation.' })

export type Summary = z.infer<typeof SummarySchema>

export const SummariesSchema = z.array(SummarySchema)

export type Summaries = z.infer<typeof SummariesSchema>

export const HighSchema = z.int()

export type High = z.infer<typeof HighSchema>

export const MediumSchema = z.int()

export type Medium = z.infer<typeof MediumSchema>

export const LowSchema = z.int()

export type Low = z.infer<typeof LowSchema>

export const VeryLowSchema = z.int()

export type VeryLow = z.infer<typeof VeryLowSchema>

export const CurrentPerformanceRiskRatingsSchema = z
  .object({
    high: z
      .intersection(
        HighSchema,
        z
          .any()
          .meta({
            description:
              'A count of the applicable resource types with a high performance risk rating.',
          }),
      )
      .exactOptional(),
    medium: z
      .intersection(
        MediumSchema,
        z
          .any()
          .meta({
            description:
              'A count of the applicable resource types with a medium performance risk rating.',
          }),
      )
      .exactOptional(),
    low: z
      .intersection(
        LowSchema,
        z
          .any()
          .meta({
            description:
              'A count of the applicable resource types with a low performance risk rating.',
          }),
      )
      .exactOptional(),
    veryLow: z
      .intersection(
        VeryLowSchema,
        z
          .any()
          .meta({
            description:
              'A count of the applicable resource types with a very low performance risk rating.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Describes the performance risk ratings for a given resource type.</p> <p>Resources with a <code>high</code> or <code>medium</code> rating are at risk of not meeting the performance needs of their workloads, while resources with a <code>low</code> rating are performing well in their workloads.</p>',
  })

export type CurrentPerformanceRiskRatings = z.infer<typeof CurrentPerformanceRiskRatingsSchema>

export const RecommendationSummarySchema = z
  .object({
    summaries: z
      .intersection(
        SummariesSchema,
        z
          .any()
          .meta({ description: 'An array of objects that describe a recommendation summary.' }),
      )
      .exactOptional(),
    recommendationResourceType: z
      .intersection(
        RecommendationSourceTypeSchema,
        z
          .any()
          .meta({ description: 'The resource type that the recommendation summary applies to.' }),
      )
      .exactOptional(),
    accountId: z
      .intersection(
        AccountIdSchema,
        z
          .any()
          .meta({
            description: 'The Amazon Web Services account ID of the recommendation summary.',
          }),
      )
      .exactOptional(),
    savingsOpportunity: z
      .intersection(
        SavingsOpportunitySchema,
        z
          .any()
          .meta({
            description:
              'An object that describes the savings opportunity for a given resource type. Savings opportunity includes the estimated monthly savings amount and percentage.',
          }),
      )
      .exactOptional(),
    currentPerformanceRiskRatings: z
      .intersection(
        CurrentPerformanceRiskRatingsSchema,
        z
          .any()
          .meta({
            description:
              'An object that describes the performance risk ratings for a given resource type.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A summary of a recommendation.' })

export type RecommendationSummary = z.infer<typeof RecommendationSummarySchema>

export const RecommendationSummariesSchema = z.array(RecommendationSummarySchema)

export type RecommendationSummaries = z.infer<typeof RecommendationSummariesSchema>

export const GetRecommendationSummariesResponseSchema = z.object({
  nextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            '<p>The token to use to advance to the next page of recommendation summaries.</p> <p>This value is null when there are no more pages of recommendation summaries to return.</p>',
        }),
    )
    .exactOptional(),
  recommendationSummaries: z
    .intersection(
      RecommendationSummariesSchema,
      z.any().meta({ description: 'An array of objects that summarize a recommendation.' }),
    )
    .exactOptional(),
})

export type GetRecommendationSummariesResponse = z.infer<
  typeof GetRecommendationSummariesResponseSchema
>

export const GetRecommendationSummariesRequestSchema = z.object({
  accountIds: z
    .intersection(
      AccountIdsSchema,
      z
        .any()
        .meta({
          description:
            '<p>The ID of the Amazon Web Services account for which to return recommendation summaries.</p> <p>If your account is the management account of an organization, use this parameter to specify the member account for which you want to return recommendation summaries.</p> <p>Only one account ID can be specified per request.</p>',
        }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description: 'The token to advance to the next page of recommendation summaries.',
        }),
    )
    .exactOptional(),
  maxResults: z
    .intersection(
      MaxResultsSchema,
      z
        .any()
        .meta({
          description:
            '<p>The maximum number of recommendation summaries to return with a single request.</p> <p>To retrieve the remaining results, make another request with the returned <code>nextToken</code> value.</p>',
        }),
    )
    .exactOptional(),
})

export type GetRecommendationSummariesRequest = z.infer<
  typeof GetRecommendationSummariesRequestSchema
>

export const PutRecommendationPreferencesResponseSchema = z.object({})

export type PutRecommendationPreferencesResponse = z.infer<
  typeof PutRecommendationPreferencesResponseSchema
>

export const PutRecommendationPreferencesRequestSchema = z.object({
  resourceType: z.intersection(
    ResourceTypeSchema,
    z
      .any()
      .meta({
        description:
          '<p>The target resource type of the recommendation preference to create.</p> <p>The <code>Ec2Instance</code> option encompasses standalone instances and instances that are part of Auto Scaling groups. The <code>AutoScalingGroup</code> option encompasses only instances that are part of an Auto Scaling group.</p> <note> <p>The valid values for this parameter are <code>Ec2Instance</code> and <code>AutoScalingGroup</code>.</p> </note>',
      }),
  ),
  scope: z
    .intersection(
      ScopeSchema,
      z
        .any()
        .meta({
          description:
            '<p>An object that describes the scope of the recommendation preference to create.</p> <p>You can create recommendation preferences at the organization level (for management accounts of an organization only), account level, and resource level. For more information, see <a href="https://docs.aws.amazon.com/compute-optimizer/latest/ug/enhanced-infrastructure-metrics.html">Activating enhanced infrastructure metrics</a> in the <i>Compute Optimizer User Guide</i>.</p> <note> <p>You cannot create recommendation preferences for Auto Scaling groups at the organization and account levels. You can create recommendation preferences for Auto Scaling groups only at the resource level by specifying a scope name of <code>ResourceArn</code> and a scope value of the Auto Scaling group Amazon Resource Name (ARN). This will configure the preference for all instances that are part of the specified Auto Scaling group. You also cannot create recommendation preferences at the resource level for instances that are part of an Auto Scaling group. You can create recommendation preferences at the resource level only for standalone instances.</p> </note>',
        }),
    )
    .exactOptional(),
  enhancedInfrastructureMetrics: z
    .intersection(
      EnhancedInfrastructureMetricsSchema,
      z
        .any()
        .meta({
          description:
            '<p>The status of the enhanced infrastructure metrics recommendation preference to create or update.</p> <p>Specify the <code>Active</code> status to activate the preference, or specify <code>Inactive</code> to deactivate the preference.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/compute-optimizer/latest/ug/enhanced-infrastructure-metrics.html">Enhanced infrastructure metrics</a> in the <i>Compute Optimizer User Guide</i>.</p>',
        }),
    )
    .exactOptional(),
  inferredWorkloadTypes: z
    .intersection(
      InferredWorkloadTypesPreferenceSchema,
      z
        .any()
        .meta({
          description:
            '<p>The status of the inferred workload types recommendation preference to create or update.</p> <note> <p>The inferred workload type feature is active by default. To deactivate it, create a recommendation preference.</p> </note> <p>Specify the <code>Inactive</code> status to deactivate the feature, or specify <code>Active</code> to activate it.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/compute-optimizer/latest/ug/inferred-workload-types.html">Inferred workload types</a> in the <i>Compute Optimizer User Guide</i>.</p>',
        }),
    )
    .exactOptional(),
  externalMetricsPreference: z
    .intersection(
      ExternalMetricsPreferenceSchema,
      z
        .any()
        .meta({
          description:
            '<p>The provider of the external metrics recommendation preference to create or update.</p> <p>Specify a valid provider in the <code>source</code> field to activate the preference. To delete this preference, see the <a>DeleteRecommendationPreferences</a> action.</p> <p>This preference can only be set for the <code>Ec2Instance</code> resource type.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/compute-optimizer/latest/ug/external-metrics-ingestion.html">External metrics ingestion</a> in the <i>Compute Optimizer User Guide</i>.</p>',
        }),
    )
    .exactOptional(),
})

export type PutRecommendationPreferencesRequest = z.infer<
  typeof PutRecommendationPreferencesRequestSchema
>

export const UpdateEnrollmentStatusResponseSchema = z.object({
  status: z
    .intersection(
      StatusSchema,
      z.any().meta({ description: 'The enrollment status of the account.' }),
    )
    .exactOptional(),
  statusReason: z
    .intersection(
      StatusReasonSchema,
      z
        .any()
        .meta({
          description:
            'The reason for the enrollment status of the account. For example, an account might show a status of <code>Pending</code> because member accounts of an organization require more time to be enrolled in the service.',
        }),
    )
    .exactOptional(),
})

export type UpdateEnrollmentStatusResponse = z.infer<typeof UpdateEnrollmentStatusResponseSchema>

export const UpdateEnrollmentStatusRequestSchema = z.object({
  status: z.intersection(
    StatusSchema,
    z
      .any()
      .meta({
        description:
          '<p>The new enrollment status of the account.</p> <p>The following status options are available:</p> <ul> <li> <p> <code>Active</code> - Opts in your account to the Compute Optimizer service. Compute Optimizer begins analyzing the configuration and utilization metrics of your Amazon Web Services resources after you opt in. For more information, see <a href="https://docs.aws.amazon.com/compute-optimizer/latest/ug/metrics.html">Metrics analyzed by Compute Optimizer</a> in the <i>Compute Optimizer User Guide</i>.</p> </li> <li> <p> <code>Inactive</code> - Opts out your account from the Compute Optimizer service. Your account\'s recommendations and related metrics data will be deleted from Compute Optimizer after you opt out.</p> </li> </ul> <note> <p>The <code>Pending</code> and <code>Failed</code> options cannot be used to update the enrollment status of an account. They are returned in the response of a request to update the enrollment status of an account.</p> </note>',
      }),
  ),
  includeMemberAccounts: z
    .intersection(
      IncludeMemberAccountsSchema,
      z
        .any()
        .meta({
          description:
            'Indicates whether to enroll member accounts of the organization if the account is the management account of an organization.',
        }),
    )
    .exactOptional(),
})

export type UpdateEnrollmentStatusRequest = z.infer<typeof UpdateEnrollmentStatusRequestSchema>

export const XAmzContentSha256ParamsSchema = z.string()
export const XAmzDateParamsSchema = z.string()
export const XAmzAlgorithmParamsSchema = z.string()
export const XAmzCredentialParamsSchema = z.string()
export const XAmzSecurityTokenParamsSchema = z.string()
export const XAmzSignatureParamsSchema = z.string()
export const XAmzSignedHeadersParamsSchema = z.string()

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}

export const postXAmzTargetComputeOptimizerServiceDeleteRecommendationPreferencesHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('ComputeOptimizerService.DeleteRecommendationPreferences'),
    }),
    json: DeleteRecommendationPreferencesRequestSchema,
    response: DeleteRecommendationPreferencesResponseSchema,
  })

export const postXAmzTargetComputeOptimizerServiceDescribeRecommendationExportJobsHandler =
  defineHandler({
    query: z.object({
      maxResults: z.string().exactOptional(),
      nextToken: z.string().exactOptional(),
    }),
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('ComputeOptimizerService.DescribeRecommendationExportJobs'),
    }),
    json: DescribeRecommendationExportJobsRequestSchema,
    response: DescribeRecommendationExportJobsResponseSchema,
  })

export const postXAmzTargetComputeOptimizerServiceExportAutoScalingGroupRecommendationsHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('ComputeOptimizerService.ExportAutoScalingGroupRecommendations'),
    }),
    json: ExportAutoScalingGroupRecommendationsRequestSchema,
    response: ExportAutoScalingGroupRecommendationsResponseSchema,
  })

export const postXAmzTargetComputeOptimizerServiceExportEBSVolumeRecommendationsHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('ComputeOptimizerService.ExportEBSVolumeRecommendations'),
    }),
    json: ExportEBSVolumeRecommendationsRequestSchema,
    response: ExportEBSVolumeRecommendationsResponseSchema,
  })

export const postXAmzTargetComputeOptimizerServiceExportEC2InstanceRecommendationsHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('ComputeOptimizerService.ExportEC2InstanceRecommendations'),
    }),
    json: ExportEC2InstanceRecommendationsRequestSchema,
    response: ExportEC2InstanceRecommendationsResponseSchema,
  })

export const postXAmzTargetComputeOptimizerServiceExportECSServiceRecommendationsHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('ComputeOptimizerService.ExportECSServiceRecommendations'),
    }),
    json: ExportECSServiceRecommendationsRequestSchema,
    response: ExportECSServiceRecommendationsResponseSchema,
  })

export const postXAmzTargetComputeOptimizerServiceExportLambdaFunctionRecommendationsHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('ComputeOptimizerService.ExportLambdaFunctionRecommendations'),
    }),
    json: ExportLambdaFunctionRecommendationsRequestSchema,
    response: ExportLambdaFunctionRecommendationsResponseSchema,
  })

export const postXAmzTargetComputeOptimizerServiceGetAutoScalingGroupRecommendationsHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('ComputeOptimizerService.GetAutoScalingGroupRecommendations'),
    }),
    json: GetAutoScalingGroupRecommendationsRequestSchema,
    response: GetAutoScalingGroupRecommendationsResponseSchema,
  })

export const postXAmzTargetComputeOptimizerServiceGetEBSVolumeRecommendationsHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('ComputeOptimizerService.GetEBSVolumeRecommendations'),
    }),
    json: GetEBSVolumeRecommendationsRequestSchema,
    response: GetEBSVolumeRecommendationsResponseSchema,
  })

export const postXAmzTargetComputeOptimizerServiceGetEC2InstanceRecommendationsHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('ComputeOptimizerService.GetEC2InstanceRecommendations'),
    }),
    json: GetEC2InstanceRecommendationsRequestSchema,
    response: GetEC2InstanceRecommendationsResponseSchema,
  })

export const postXAmzTargetComputeOptimizerServiceGetEC2RecommendationProjectedMetricsHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('ComputeOptimizerService.GetEC2RecommendationProjectedMetrics'),
    }),
    json: GetEC2RecommendationProjectedMetricsRequestSchema,
    response: GetEC2RecommendationProjectedMetricsResponseSchema,
  })

export const postXAmzTargetComputeOptimizerServiceGetECSServiceRecommendationProjectedMetricsHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal(
        'ComputeOptimizerService.GetECSServiceRecommendationProjectedMetrics',
      ),
    }),
    json: GetECSServiceRecommendationProjectedMetricsRequestSchema,
    response: GetECSServiceRecommendationProjectedMetricsResponseSchema,
  })

export const postXAmzTargetComputeOptimizerServiceGetECSServiceRecommendationsHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('ComputeOptimizerService.GetECSServiceRecommendations'),
    }),
    json: GetECSServiceRecommendationsRequestSchema,
    response: GetECSServiceRecommendationsResponseSchema,
  })

export const postXAmzTargetComputeOptimizerServiceGetEffectiveRecommendationPreferencesHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('ComputeOptimizerService.GetEffectiveRecommendationPreferences'),
    }),
    json: GetEffectiveRecommendationPreferencesRequestSchema,
    response: GetEffectiveRecommendationPreferencesResponseSchema,
  })

export const postXAmzTargetComputeOptimizerServiceGetEnrollmentStatusHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('ComputeOptimizerService.GetEnrollmentStatus'),
  }),
  json: GetEnrollmentStatusRequestSchema,
  response: GetEnrollmentStatusResponseSchema,
})

export const postXAmzTargetComputeOptimizerServiceGetEnrollmentStatusesForOrganizationHandler =
  defineHandler({
    query: z.object({
      maxResults: z.string().exactOptional(),
      nextToken: z.string().exactOptional(),
    }),
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('ComputeOptimizerService.GetEnrollmentStatusesForOrganization'),
    }),
    json: GetEnrollmentStatusesForOrganizationRequestSchema,
    response: GetEnrollmentStatusesForOrganizationResponseSchema,
  })

export const postXAmzTargetComputeOptimizerServiceGetLambdaFunctionRecommendationsHandler =
  defineHandler({
    query: z.object({
      maxResults: z.string().exactOptional(),
      nextToken: z.string().exactOptional(),
    }),
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('ComputeOptimizerService.GetLambdaFunctionRecommendations'),
    }),
    json: GetLambdaFunctionRecommendationsRequestSchema,
    response: GetLambdaFunctionRecommendationsResponseSchema,
  })

export const postXAmzTargetComputeOptimizerServiceGetRecommendationPreferencesHandler =
  defineHandler({
    query: z.object({
      maxResults: z.string().exactOptional(),
      nextToken: z.string().exactOptional(),
    }),
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('ComputeOptimizerService.GetRecommendationPreferences'),
    }),
    json: GetRecommendationPreferencesRequestSchema,
    response: GetRecommendationPreferencesResponseSchema,
  })

export const postXAmzTargetComputeOptimizerServiceGetRecommendationSummariesHandler = defineHandler(
  {
    query: z.object({
      maxResults: z.string().exactOptional(),
      nextToken: z.string().exactOptional(),
    }),
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('ComputeOptimizerService.GetRecommendationSummaries'),
    }),
    json: GetRecommendationSummariesRequestSchema,
    response: GetRecommendationSummariesResponseSchema,
  },
)

export const postXAmzTargetComputeOptimizerServicePutRecommendationPreferencesHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('ComputeOptimizerService.PutRecommendationPreferences'),
    }),
    json: PutRecommendationPreferencesRequestSchema,
    response: PutRecommendationPreferencesResponseSchema,
  })

export const postXAmzTargetComputeOptimizerServiceUpdateEnrollmentStatusHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('ComputeOptimizerService.UpdateEnrollmentStatus'),
  }),
  json: UpdateEnrollmentStatusRequestSchema,
  response: UpdateEnrollmentStatusResponseSchema,
})
