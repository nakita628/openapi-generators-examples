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

export const DeleteRecommendationPreferencesResponseSchema = Type.Object(
  {},
  { ref: 'DeleteRecommendationPreferencesResponse' },
)

export type DeleteRecommendationPreferencesResponse = Static<
  typeof DeleteRecommendationPreferencesResponseSchema
>

export const ResourceTypeSchema = Type.Union(
  [
    Type.Literal('Ec2Instance'),
    Type.Literal('AutoScalingGroup'),
    Type.Literal('EbsVolume'),
    Type.Literal('LambdaFunction'),
    Type.Literal('NotApplicable'),
    Type.Literal('EcsService'),
  ],
  { ref: 'ResourceType' },
)

export type ResourceType = Static<typeof ResourceTypeSchema>

export const ScopeNameSchema = Type.Union(
  [Type.Literal('Organization'), Type.Literal('AccountId'), Type.Literal('ResourceArn')],
  { ref: 'ScopeName' },
)

export type ScopeName = Static<typeof ScopeNameSchema>

export const ScopeValueSchema = Type.String({ ref: 'ScopeValue' })

export type ScopeValue = Static<typeof ScopeValueSchema>

export const ScopeSchema = Type.Object(
  {
    name: Type.Optional(
      Type.Intersect([
        ScopeNameSchema,
        Type.Any({
          description:
            '<p>The name of the scope.</p> <p>The following scopes are possible:</p> <ul> <li> <p> <code>Organization</code> - Specifies that the recommendation preference applies at the organization level, for all member accounts of an organization.</p> </li> <li> <p> <code>AccountId</code> - Specifies that the recommendation preference applies at the account level, for all resources of a given resource type in an account.</p> </li> <li> <p> <code>ResourceArn</code> - Specifies that the recommendation preference applies at the individual resource level.</p> </li> </ul>',
        }),
      ]),
    ),
    value: Type.Optional(
      Type.Intersect([
        ScopeValueSchema,
        Type.Any({
          description:
            '<p>The value of the scope.</p> <p>If you specified the <code>name</code> of the scope as:</p> <ul> <li> <p> <code>Organization</code> - The <code>value</code> must be <code>ALL_ACCOUNTS</code>.</p> </li> <li> <p> <code>AccountId</code> - The <code>value</code> must be a 12-digit Amazon Web Services account ID.</p> </li> <li> <p> <code>ResourceArn</code> - The <code>value</code> must be the Amazon Resource Name (ARN) of an EC2 instance or an Auto Scaling group.</p> </li> </ul> <p>Only EC2 instance and Auto Scaling group ARNs are currently supported.</p>',
        }),
      ]),
    ),
  },
  {
    ref: 'Scope',
    description:
      '<p>Describes the scope of a recommendation preference.</p> <p>Recommendation preferences can be created at the organization level (for management accounts of an organization only), account level, and resource level. For more information, see <a href="https://docs.aws.amazon.com/compute-optimizer/latest/ug/enhanced-infrastructure-metrics.html">Activating enhanced infrastructure metrics</a> in the <i>Compute Optimizer User Guide</i>.</p> <note> <p>You cannot create recommendation preferences for Auto Scaling groups at the organization and account levels. You can create recommendation preferences for Auto Scaling groups only at the resource level by specifying a scope name of <code>ResourceArn</code> and a scope value of the Auto Scaling group Amazon Resource Name (ARN). This will configure the preference for all instances that are part of the specified Auto Scaling group. You also cannot create recommendation preferences at the resource level for instances that are part of an Auto Scaling group. You can create recommendation preferences at the resource level only for standalone instances.</p> </note>',
  },
)

export type Scope = Static<typeof ScopeSchema>

export const RecommendationPreferenceNameSchema = Type.Union(
  [
    Type.Literal('EnhancedInfrastructureMetrics'),
    Type.Literal('InferredWorkloadTypes'),
    Type.Literal('ExternalMetricsPreference'),
  ],
  { ref: 'RecommendationPreferenceName' },
)

export type RecommendationPreferenceName = Static<typeof RecommendationPreferenceNameSchema>

export const RecommendationPreferenceNamesSchema = Type.Array(RecommendationPreferenceNameSchema, {
  ref: 'RecommendationPreferenceNames',
})

export type RecommendationPreferenceNames = Static<typeof RecommendationPreferenceNamesSchema>

export const DeleteRecommendationPreferencesRequestSchema = Type.Object(
  {
    resourceType: Type.Intersect([
      ResourceTypeSchema,
      Type.Any({
        description:
          '<p>The target resource type of the recommendation preference to delete.</p> <p>The <code>Ec2Instance</code> option encompasses standalone instances and instances that are part of Auto Scaling groups. The <code>AutoScalingGroup</code> option encompasses only instances that are part of an Auto Scaling group.</p> <note> <p>The valid values for this parameter are <code>Ec2Instance</code> and <code>AutoScalingGroup</code>.</p> </note>',
      }),
    ]),
    scope: Type.Optional(
      Type.Intersect([
        ScopeSchema,
        Type.Any({
          description:
            '<p>An object that describes the scope of the recommendation preference to delete.</p> <p>You can delete recommendation preferences that are created at the organization level (for management accounts of an organization only), account level, and resource level. For more information, see <a href="https://docs.aws.amazon.com/compute-optimizer/latest/ug/enhanced-infrastructure-metrics.html">Activating enhanced infrastructure metrics</a> in the <i>Compute Optimizer User Guide</i>.</p>',
        }),
      ]),
    ),
    recommendationPreferenceNames: Type.Intersect([
      RecommendationPreferenceNamesSchema,
      Type.Any({ description: 'The name of the recommendation preference to delete.' }),
    ]),
  },
  { ref: 'DeleteRecommendationPreferencesRequest' },
)

export type DeleteRecommendationPreferencesRequest = Static<
  typeof DeleteRecommendationPreferencesRequestSchema
>

export const OptInRequiredExceptionSchema = Type.Any({ ref: 'OptInRequiredException' })

export type OptInRequiredException = Static<typeof OptInRequiredExceptionSchema>

export const InternalServerExceptionSchema = Type.Any({ ref: 'InternalServerException' })

export type InternalServerException = Static<typeof InternalServerExceptionSchema>

export const ServiceUnavailableExceptionSchema = Type.Any({ ref: 'ServiceUnavailableException' })

export type ServiceUnavailableException = Static<typeof ServiceUnavailableExceptionSchema>

export const AccessDeniedExceptionSchema = Type.Any({ ref: 'AccessDeniedException' })

export type AccessDeniedException = Static<typeof AccessDeniedExceptionSchema>

export const InvalidParameterValueExceptionSchema = Type.Any({
  ref: 'InvalidParameterValueException',
})

export type InvalidParameterValueException = Static<typeof InvalidParameterValueExceptionSchema>

export const ResourceNotFoundExceptionSchema = Type.Any({ ref: 'ResourceNotFoundException' })

export type ResourceNotFoundException = Static<typeof ResourceNotFoundExceptionSchema>

export const MissingAuthenticationTokenSchema = Type.Any({ ref: 'MissingAuthenticationToken' })

export type MissingAuthenticationToken = Static<typeof MissingAuthenticationTokenSchema>

export const ThrottlingExceptionSchema = Type.Any({ ref: 'ThrottlingException' })

export type ThrottlingException = Static<typeof ThrottlingExceptionSchema>

export const JobIdSchema = Type.String({ ref: 'JobId' })

export type JobId = Static<typeof JobIdSchema>

export const DestinationBucketSchema = Type.String({ ref: 'DestinationBucket' })

export type DestinationBucket = Static<typeof DestinationBucketSchema>

export const DestinationKeySchema = Type.String({ ref: 'DestinationKey' })

export type DestinationKey = Static<typeof DestinationKeySchema>

export const MetadataKeySchema = Type.String({ ref: 'MetadataKey' })

export type MetadataKey = Static<typeof MetadataKeySchema>

export const S3DestinationSchema = Type.Object(
  {
    bucket: Type.Optional(
      Type.Intersect([
        DestinationBucketSchema,
        Type.Any({
          description:
            'The name of the Amazon S3 bucket used as the destination of an export file.',
        }),
      ]),
    ),
    key: Type.Optional(
      Type.Intersect([
        DestinationKeySchema,
        Type.Any({
          description:
            '<p>The Amazon S3 bucket key of an export file.</p> <p>The key uniquely identifies the object, or export file, in the S3 bucket.</p>',
        }),
      ]),
    ),
    metadataKey: Type.Optional(
      Type.Intersect([
        MetadataKeySchema,
        Type.Any({
          description:
            '<p>The Amazon S3 bucket key of a metadata file.</p> <p>The key uniquely identifies the object, or metadata file, in the S3 bucket.</p>',
        }),
      ]),
    ),
  },
  {
    ref: 'S3Destination',
    description:
      'Describes the destination Amazon Simple Storage Service (Amazon S3) bucket name and object keys of a recommendations export file, and its associated metadata file.',
  },
)

export type S3Destination = Static<typeof S3DestinationSchema>

export const ExportDestinationSchema = Type.Object(
  {
    s3: Type.Optional(
      Type.Intersect([
        S3DestinationSchema,
        Type.Any({
          description:
            'An object that describes the destination Amazon Simple Storage Service (Amazon S3) bucket name and object keys of a recommendations export file, and its associated metadata file.',
        }),
      ]),
    ),
  },
  {
    ref: 'ExportDestination',
    description: 'Describes the destination of the recommendations export and metadata files.',
  },
)

export type ExportDestination = Static<typeof ExportDestinationSchema>

export const JobStatusSchema = Type.Union(
  [
    Type.Literal('Queued'),
    Type.Literal('InProgress'),
    Type.Literal('Complete'),
    Type.Literal('Failed'),
  ],
  { ref: 'JobStatus' },
)

export type JobStatus = Static<typeof JobStatusSchema>

export const CreationTimestampSchema = Type.String({
  ref: 'CreationTimestamp',
  format: 'date-time',
})

export type CreationTimestamp = Static<typeof CreationTimestampSchema>

export const LastUpdatedTimestampSchema = Type.String({
  ref: 'LastUpdatedTimestamp',
  format: 'date-time',
})

export type LastUpdatedTimestamp = Static<typeof LastUpdatedTimestampSchema>

export const FailureReasonSchema = Type.String({ ref: 'FailureReason' })

export type FailureReason = Static<typeof FailureReasonSchema>

export const RecommendationExportJobSchema = Type.Object(
  {
    jobId: Type.Optional(
      Type.Intersect([
        JobIdSchema,
        Type.Any({ description: 'The identification number of the export job.' }),
      ]),
    ),
    destination: Type.Optional(
      Type.Intersect([
        ExportDestinationSchema,
        Type.Any({ description: 'An object that describes the destination of the export file.' }),
      ]),
    ),
    resourceType: Type.Optional(
      Type.Intersect([
        ResourceTypeSchema,
        Type.Any({ description: 'The resource type of the exported recommendations.' }),
      ]),
    ),
    status: Type.Optional(
      Type.Intersect([JobStatusSchema, Type.Any({ description: 'The status of the export job.' })]),
    ),
    creationTimestamp: Type.Optional(
      Type.Intersect([
        CreationTimestampSchema,
        Type.Any({ description: 'The timestamp of when the export job was created.' }),
      ]),
    ),
    lastUpdatedTimestamp: Type.Optional(
      Type.Intersect([
        LastUpdatedTimestampSchema,
        Type.Any({ description: 'The timestamp of when the export job was last updated.' }),
      ]),
    ),
    failureReason: Type.Optional(
      Type.Intersect([
        FailureReasonSchema,
        Type.Any({ description: 'The reason for an export job failure.' }),
      ]),
    ),
  },
  {
    ref: 'RecommendationExportJob',
    description:
      '<p>Describes a recommendation export job.</p> <p>Use the <a>DescribeRecommendationExportJobs</a> action to view your recommendation export jobs.</p> <p>Use the <a>ExportAutoScalingGroupRecommendations</a> or <a>ExportEC2InstanceRecommendations</a> actions to request an export of your recommendations.</p>',
  },
)

export type RecommendationExportJob = Static<typeof RecommendationExportJobSchema>

export const RecommendationExportJobsSchema = Type.Array(RecommendationExportJobSchema, {
  ref: 'RecommendationExportJobs',
})

export type RecommendationExportJobs = Static<typeof RecommendationExportJobsSchema>

export const NextTokenSchema = Type.String({ ref: 'NextToken' })

export type NextToken = Static<typeof NextTokenSchema>

export const DescribeRecommendationExportJobsResponseSchema = Type.Object(
  {
    recommendationExportJobs: Type.Optional(
      Type.Intersect([
        RecommendationExportJobsSchema,
        Type.Any({ description: 'An array of objects that describe recommendation export jobs.' }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            '<p>The token to use to advance to the next page of export jobs.</p> <p>This value is null when there are no more pages of export jobs to return.</p>',
        }),
      ]),
    ),
  },
  { ref: 'DescribeRecommendationExportJobsResponse' },
)

export type DescribeRecommendationExportJobsResponse = Static<
  typeof DescribeRecommendationExportJobsResponseSchema
>

export const JobIdsSchema = Type.Array(JobIdSchema, { ref: 'JobIds' })

export type JobIds = Static<typeof JobIdsSchema>

export const JobFilterNameSchema = Type.Union(
  [Type.Literal('ResourceType'), Type.Literal('JobStatus')],
  { ref: 'JobFilterName' },
)

export type JobFilterName = Static<typeof JobFilterNameSchema>

export const FilterValueSchema = Type.String({ ref: 'FilterValue' })

export type FilterValue = Static<typeof FilterValueSchema>

export const FilterValuesSchema = Type.Array(FilterValueSchema, { ref: 'FilterValues' })

export type FilterValues = Static<typeof FilterValuesSchema>

export const JobFilterSchema = Type.Object(
  {
    name: Type.Optional(
      Type.Intersect([
        JobFilterNameSchema,
        Type.Any({
          description:
            '<p>The name of the filter.</p> <p>Specify <code>ResourceType</code> to return export jobs of a specific resource type (for example, <code>Ec2Instance</code>).</p> <p>Specify <code>JobStatus</code> to return export jobs with a specific status (e.g, <code>Complete</code>).</p>',
        }),
      ]),
    ),
    values: Type.Optional(
      Type.Intersect([
        FilterValuesSchema,
        Type.Any({
          description:
            '<p>The value of the filter.</p> <p>The valid values for this parameter are as follows, depending on what you specify for the <code>name</code> parameter:</p> <ul> <li> <p>Specify <code>Ec2Instance</code> or <code>AutoScalingGroup</code> if you specify the <code>name</code> parameter as <code>ResourceType</code>. There is no filter for EBS volumes because volume recommendations cannot be exported at this time.</p> </li> <li> <p>Specify <code>Queued</code>, <code>InProgress</code>, <code>Complete</code>, or <code>Failed</code> if you specify the <code>name</code> parameter as <code>JobStatus</code>.</p> </li> </ul>',
        }),
      ]),
    ),
  },
  {
    ref: 'JobFilter',
    description:
      '<p>Describes a filter that returns a more specific list of recommendation export jobs. Use this filter with the <a>DescribeRecommendationExportJobs</a> action.</p> <p>You can use <code>EBSFilter</code> with the <a>GetEBSVolumeRecommendations</a> action, <code>LambdaFunctionRecommendationFilter</code> with the <a>GetLambdaFunctionRecommendations</a> action, and <code>Filter</code> with the <a>GetAutoScalingGroupRecommendations</a> and <a>GetEC2InstanceRecommendations</a> actions.</p>',
  },
)

export type JobFilter = Static<typeof JobFilterSchema>

export const JobFiltersSchema = Type.Array(JobFilterSchema, { ref: 'JobFilters' })

export type JobFilters = Static<typeof JobFiltersSchema>

export const MaxResultsSchema = Type.Integer({ ref: 'MaxResults', minimum: 0, maximum: 1000 })

export type MaxResults = Static<typeof MaxResultsSchema>

export const DescribeRecommendationExportJobsRequestSchema = Type.Object(
  {
    jobIds: Type.Optional(
      Type.Intersect([
        JobIdsSchema,
        Type.Any({
          description:
            '<p>The identification numbers of the export jobs to return.</p> <p>An export job ID is returned when you create an export using the <a>ExportAutoScalingGroupRecommendations</a> or <a>ExportEC2InstanceRecommendations</a> actions.</p> <p>All export jobs created in the last seven days are returned if this parameter is omitted.</p>',
        }),
      ]),
    ),
    filters: Type.Optional(
      Type.Intersect([
        JobFiltersSchema,
        Type.Any({
          description:
            'An array of objects to specify a filter that returns a more specific list of export jobs.',
        }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({ description: 'The token to advance to the next page of export jobs.' }),
      ]),
    ),
    maxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({
          description:
            '<p>The maximum number of export jobs to return with a single request.</p> <p>To retrieve the remaining results, make another request with the returned <code>nextToken</code> value.</p>',
        }),
      ]),
    ),
  },
  { ref: 'DescribeRecommendationExportJobsRequest' },
)

export type DescribeRecommendationExportJobsRequest = Static<
  typeof DescribeRecommendationExportJobsRequestSchema
>

export const ExportAutoScalingGroupRecommendationsResponseSchema = Type.Object(
  {
    jobId: Type.Optional(
      Type.Intersect([
        JobIdSchema,
        Type.Any({
          description:
            '<p>The identification number of the export job.</p> <p>Use the <a>DescribeRecommendationExportJobs</a> action, and specify the job ID to view the status of an export job.</p>',
        }),
      ]),
    ),
    s3Destination: Type.Optional(
      Type.Intersect([
        S3DestinationSchema,
        Type.Any({
          description:
            'An object that describes the destination Amazon S3 bucket of a recommendations export file.',
        }),
      ]),
    ),
  },
  { ref: 'ExportAutoScalingGroupRecommendationsResponse' },
)

export type ExportAutoScalingGroupRecommendationsResponse = Static<
  typeof ExportAutoScalingGroupRecommendationsResponseSchema
>

export const AccountIdSchema = Type.String({ ref: 'AccountId' })

export type AccountId = Static<typeof AccountIdSchema>

export const AccountIdsSchema = Type.Array(AccountIdSchema, { ref: 'AccountIds' })

export type AccountIds = Static<typeof AccountIdsSchema>

export const FilterNameSchema = Type.Union(
  [
    Type.Literal('Finding'),
    Type.Literal('FindingReasonCodes'),
    Type.Literal('RecommendationSourceType'),
  ],
  { ref: 'FilterName' },
)

export type FilterName = Static<typeof FilterNameSchema>

export const FilterSchema = Type.Object(
  {
    name: Type.Optional(
      Type.Intersect([
        FilterNameSchema,
        Type.Any({
          description:
            '<p>The name of the filter.</p> <p>Specify <code>Finding</code> to return recommendations with a specific finding classification (for example, <code>Underprovisioned</code>).</p> <p>Specify <code>RecommendationSourceType</code> to return recommendations of a specific resource type (for example, <code>Ec2Instance</code>).</p> <p>Specify <code>FindingReasonCodes</code> to return recommendations with a specific finding reason code (for example, <code>CPUUnderprovisioned</code>).</p>',
        }),
      ]),
    ),
    values: Type.Optional(
      Type.Intersect([
        FilterValuesSchema,
        Type.Any({
          description:
            "<p>The value of the filter.</p> <p>The valid values for this parameter are as follows, depending on what you specify for the <code>name</code> parameter and the resource type that you wish to filter results for:</p> <ul> <li> <p>Specify <code>Optimized</code> or <code>NotOptimized</code> if you specify the <code>name</code> parameter as <code>Finding</code> and you want to filter results for Auto Scaling groups.</p> </li> <li> <p>Specify <code>Underprovisioned</code>, <code>Overprovisioned</code>, or <code>Optimized</code> if you specify the <code>name</code> parameter as <code>Finding</code> and you want to filter results for EC2 instances.</p> </li> <li> <p>Specify <code>Ec2Instance</code> or <code>AutoScalingGroup</code> if you specify the <code>name</code> parameter as <code>RecommendationSourceType</code>.</p> </li> <li> <p>Specify one of the following options if you specify the <code>name</code> parameter as <code>FindingReasonCodes</code>:</p> <ul> <li> <p> <b> <code>CPUOverprovisioned</code> </b> — The instance’s CPU configuration can be sized down while still meeting the performance requirements of your workload.</p> </li> <li> <p> <b> <code>CPUUnderprovisioned</code> </b> — The instance’s CPU configuration doesn't meet the performance requirements of your workload and there is an alternative instance type that provides better CPU performance.</p> </li> <li> <p> <b> <code>MemoryOverprovisioned</code> </b> — The instance’s memory configuration can be sized down while still meeting the performance requirements of your workload.</p> </li> <li> <p> <b> <code>MemoryUnderprovisioned</code> </b> — The instance’s memory configuration doesn't meet the performance requirements of your workload and there is an alternative instance type that provides better memory performance.</p> </li> <li> <p> <b> <code>EBSThroughputOverprovisioned</code> </b> — The instance’s EBS throughput configuration can be sized down while still meeting the performance requirements of your workload.</p> </li> <li> <p> <b> <code>EBSThroughputUnderprovisioned</code> </b> — The instance’s EBS throughput configuration doesn't meet the performance requirements of your workload and there is an alternative instance type that provides better EBS throughput performance.</p> </li> <li> <p> <b> <code>EBSIOPSOverprovisioned</code> </b> — The instance’s EBS IOPS configuration can be sized down while still meeting the performance requirements of your workload.</p> </li> <li> <p> <b> <code>EBSIOPSUnderprovisioned</code> </b> — The instance’s EBS IOPS configuration doesn't meet the performance requirements of your workload and there is an alternative instance type that provides better EBS IOPS performance.</p> </li> <li> <p> <b> <code>NetworkBandwidthOverprovisioned</code> </b> — The instance’s network bandwidth configuration can be sized down while still meeting the performance requirements of your workload.</p> </li> <li> <p> <b> <code>NetworkBandwidthUnderprovisioned</code> </b> — The instance’s network bandwidth configuration doesn't meet the performance requirements of your workload and there is an alternative instance type that provides better network bandwidth performance. This finding reason happens when the <code>NetworkIn</code> or <code>NetworkOut</code> performance of an instance is impacted.</p> </li> <li> <p> <b> <code>NetworkPPSOverprovisioned</code> </b> — The instance’s network PPS (packets per second) configuration can be sized down while still meeting the performance requirements of your workload.</p> </li> <li> <p> <b> <code>NetworkPPSUnderprovisioned</code> </b> — The instance’s network PPS (packets per second) configuration doesn't meet the performance requirements of your workload and there is an alternative instance type that provides better network PPS performance.</p> </li> <li> <p> <b> <code>DiskIOPSOverprovisioned</code> </b> — The instance’s disk IOPS configuration can be sized down while still meeting the performance requirements of your workload.</p> </li> <li> <p> <b> <code>DiskIOPSUnderprovisioned</code> </b> — The instance’s disk IOPS configuration doesn't meet the performance requirements of your workload and there is an alternative instance type that provides better disk IOPS performance.</p> </li> <li> <p> <b> <code>DiskThroughputOverprovisioned</code> </b> — The instance’s disk throughput configuration can be sized down while still meeting the performance requirements of your workload.</p> </li> <li> <p> <b> <code>DiskThroughputUnderprovisioned</code> </b> — The instance’s disk throughput configuration doesn't meet the performance requirements of your workload and there is an alternative instance type that provides better disk throughput performance.</p> </li> </ul> </li> </ul>",
        }),
      ]),
    ),
  },
  {
    ref: 'Filter',
    description:
      '<p>Describes a filter that returns a more specific list of recommendations. Use this filter with the <a>GetAutoScalingGroupRecommendations</a> and <a>GetEC2InstanceRecommendations</a> actions.</p> <p>You can use <code>EBSFilter</code> with the <a>GetEBSVolumeRecommendations</a> action, <code>LambdaFunctionRecommendationFilter</code> with the <a>GetLambdaFunctionRecommendations</a> action, and <code>JobFilter</code> with the <a>DescribeRecommendationExportJobs</a> action.</p>',
  },
)

export type Filter = Static<typeof FilterSchema>

export const FiltersSchema = Type.Array(FilterSchema, { ref: 'Filters' })

export type Filters = Static<typeof FiltersSchema>

export const ExportableAutoScalingGroupFieldSchema = Type.Union(
  [
    Type.Literal('AccountId'),
    Type.Literal('AutoScalingGroupArn'),
    Type.Literal('AutoScalingGroupName'),
    Type.Literal('Finding'),
    Type.Literal('UtilizationMetricsCpuMaximum'),
    Type.Literal('UtilizationMetricsMemoryMaximum'),
    Type.Literal('UtilizationMetricsEbsReadOpsPerSecondMaximum'),
    Type.Literal('UtilizationMetricsEbsWriteOpsPerSecondMaximum'),
    Type.Literal('UtilizationMetricsEbsReadBytesPerSecondMaximum'),
    Type.Literal('UtilizationMetricsEbsWriteBytesPerSecondMaximum'),
    Type.Literal('UtilizationMetricsDiskReadOpsPerSecondMaximum'),
    Type.Literal('UtilizationMetricsDiskWriteOpsPerSecondMaximum'),
    Type.Literal('UtilizationMetricsDiskReadBytesPerSecondMaximum'),
    Type.Literal('UtilizationMetricsDiskWriteBytesPerSecondMaximum'),
    Type.Literal('UtilizationMetricsNetworkInBytesPerSecondMaximum'),
    Type.Literal('UtilizationMetricsNetworkOutBytesPerSecondMaximum'),
    Type.Literal('UtilizationMetricsNetworkPacketsInPerSecondMaximum'),
    Type.Literal('UtilizationMetricsNetworkPacketsOutPerSecondMaximum'),
    Type.Literal('LookbackPeriodInDays'),
    Type.Literal('CurrentConfigurationInstanceType'),
    Type.Literal('CurrentConfigurationDesiredCapacity'),
    Type.Literal('CurrentConfigurationMinSize'),
    Type.Literal('CurrentConfigurationMaxSize'),
    Type.Literal('CurrentOnDemandPrice'),
    Type.Literal('CurrentStandardOneYearNoUpfrontReservedPrice'),
    Type.Literal('CurrentStandardThreeYearNoUpfrontReservedPrice'),
    Type.Literal('CurrentVCpus'),
    Type.Literal('CurrentMemory'),
    Type.Literal('CurrentStorage'),
    Type.Literal('CurrentNetwork'),
    Type.Literal('RecommendationOptionsConfigurationInstanceType'),
    Type.Literal('RecommendationOptionsConfigurationDesiredCapacity'),
    Type.Literal('RecommendationOptionsConfigurationMinSize'),
    Type.Literal('RecommendationOptionsConfigurationMaxSize'),
    Type.Literal('RecommendationOptionsProjectedUtilizationMetricsCpuMaximum'),
    Type.Literal('RecommendationOptionsProjectedUtilizationMetricsMemoryMaximum'),
    Type.Literal('RecommendationOptionsPerformanceRisk'),
    Type.Literal('RecommendationOptionsOnDemandPrice'),
    Type.Literal('RecommendationOptionsStandardOneYearNoUpfrontReservedPrice'),
    Type.Literal('RecommendationOptionsStandardThreeYearNoUpfrontReservedPrice'),
    Type.Literal('RecommendationOptionsVcpus'),
    Type.Literal('RecommendationOptionsMemory'),
    Type.Literal('RecommendationOptionsStorage'),
    Type.Literal('RecommendationOptionsNetwork'),
    Type.Literal('LastRefreshTimestamp'),
    Type.Literal('CurrentPerformanceRisk'),
    Type.Literal('RecommendationOptionsSavingsOpportunityPercentage'),
    Type.Literal('RecommendationOptionsEstimatedMonthlySavingsCurrency'),
    Type.Literal('RecommendationOptionsEstimatedMonthlySavingsValue'),
    Type.Literal('EffectiveRecommendationPreferencesCpuVendorArchitectures'),
    Type.Literal('EffectiveRecommendationPreferencesEnhancedInfrastructureMetrics'),
    Type.Literal('EffectiveRecommendationPreferencesInferredWorkloadTypes'),
    Type.Literal('InferredWorkloadTypes'),
    Type.Literal('RecommendationOptionsMigrationEffort'),
  ],
  { ref: 'ExportableAutoScalingGroupField' },
)

export type ExportableAutoScalingGroupField = Static<typeof ExportableAutoScalingGroupFieldSchema>

export const ExportableAutoScalingGroupFieldsSchema = Type.Array(
  ExportableAutoScalingGroupFieldSchema,
  { ref: 'ExportableAutoScalingGroupFields' },
)

export type ExportableAutoScalingGroupFields = Static<typeof ExportableAutoScalingGroupFieldsSchema>

export const DestinationKeyPrefixSchema = Type.String({ ref: 'DestinationKeyPrefix' })

export type DestinationKeyPrefix = Static<typeof DestinationKeyPrefixSchema>

export const S3DestinationConfigSchema = Type.Object(
  {
    bucket: Type.Optional(
      Type.Intersect([
        DestinationBucketSchema,
        Type.Any({
          description:
            'The name of the Amazon S3 bucket to use as the destination for an export job.',
        }),
      ]),
    ),
    keyPrefix: Type.Optional(
      Type.Intersect([
        DestinationKeyPrefixSchema,
        Type.Any({ description: 'The Amazon S3 bucket prefix for an export job.' }),
      ]),
    ),
  },
  {
    ref: 'S3DestinationConfig',
    description:
      '<p>Describes the destination Amazon Simple Storage Service (Amazon S3) bucket name and key prefix for a recommendations export job.</p> <p>You must create the destination Amazon S3 bucket for your recommendations export before you create the export job. Compute Optimizer does not create the S3 bucket for you. After you create the S3 bucket, ensure that it has the required permission policy to allow Compute Optimizer to write the export file to it. If you plan to specify an object prefix when you create the export job, you must include the object prefix in the policy that you add to the S3 bucket. For more information, see <a href="https://docs.aws.amazon.com/compute-optimizer/latest/ug/create-s3-bucket-policy-for-compute-optimizer.html">Amazon S3 Bucket Policy for Compute Optimizer</a> in the <i>Compute Optimizer User Guide</i>.</p>',
  },
)

export type S3DestinationConfig = Static<typeof S3DestinationConfigSchema>

export const FileFormatSchema = Type.Literal('Csv', { ref: 'FileFormat' })

export type FileFormat = Static<typeof FileFormatSchema>

export const IncludeMemberAccountsSchema = Type.Boolean({ ref: 'IncludeMemberAccounts' })

export type IncludeMemberAccounts = Static<typeof IncludeMemberAccountsSchema>

export const CpuVendorArchitectureSchema = Type.Union(
  [Type.Literal('AWS_ARM64'), Type.Literal('CURRENT')],
  { ref: 'CpuVendorArchitecture' },
)

export type CpuVendorArchitecture = Static<typeof CpuVendorArchitectureSchema>

export const CpuVendorArchitecturesSchema = Type.Array(CpuVendorArchitectureSchema, {
  ref: 'CpuVendorArchitectures',
})

export type CpuVendorArchitectures = Static<typeof CpuVendorArchitecturesSchema>

export const RecommendationPreferencesSchema = Type.Object(
  {
    cpuVendorArchitectures: Type.Optional(
      Type.Intersect([
        CpuVendorArchitecturesSchema,
        Type.Any({
          description:
            '<p>Specifies the CPU vendor and architecture for Amazon EC2 instance and Auto Scaling group recommendations.</p> <p>For example, when you specify <code>AWS_ARM64</code> with:</p> <ul> <li> <p>A <a>GetEC2InstanceRecommendations</a> or <a>GetAutoScalingGroupRecommendations</a> request, Compute Optimizer returns recommendations that consist of Graviton2 instance types only.</p> </li> <li> <p>A <a>GetEC2RecommendationProjectedMetrics</a> request, Compute Optimizer returns projected utilization metrics for Graviton2 instance type recommendations only.</p> </li> <li> <p>A <a>ExportEC2InstanceRecommendations</a> or <a>ExportAutoScalingGroupRecommendations</a> request, Compute Optimizer exports recommendations that consist of Graviton2 instance types only.</p> </li> </ul>',
        }),
      ]),
    ),
  },
  {
    ref: 'RecommendationPreferences',
    description:
      'Describes the recommendation preferences to return in the response of a <a>GetAutoScalingGroupRecommendations</a>, <a>GetEC2InstanceRecommendations</a>, and <a>GetEC2RecommendationProjectedMetrics</a> request.',
  },
)

export type RecommendationPreferences = Static<typeof RecommendationPreferencesSchema>

export const ExportAutoScalingGroupRecommendationsRequestSchema = Type.Object(
  {
    accountIds: Type.Optional(
      Type.Intersect([
        AccountIdsSchema,
        Type.Any({
          description:
            '<p>The IDs of the Amazon Web Services accounts for which to export Auto Scaling group recommendations.</p> <p>If your account is the management account of an organization, use this parameter to specify the member account for which you want to export recommendations.</p> <p>This parameter cannot be specified together with the include member accounts parameter. The parameters are mutually exclusive.</p> <p>Recommendations for member accounts are not included in the export if this parameter, or the include member accounts parameter, is omitted.</p> <p>You can specify multiple account IDs per request.</p>',
        }),
      ]),
    ),
    filters: Type.Optional(
      Type.Intersect([
        FiltersSchema,
        Type.Any({
          description:
            'An array of objects to specify a filter that exports a more specific set of Auto Scaling group recommendations.',
        }),
      ]),
    ),
    fieldsToExport: Type.Optional(
      Type.Intersect([
        ExportableAutoScalingGroupFieldsSchema,
        Type.Any({
          description:
            'The recommendations data to include in the export file. For more information about the fields that can be exported, see <a href="https://docs.aws.amazon.com/compute-optimizer/latest/ug/exporting-recommendations.html#exported-files">Exported files</a> in the <i>Compute Optimizer User Guide</i>.',
        }),
      ]),
    ),
    s3DestinationConfig: Type.Intersect([
      S3DestinationConfigSchema,
      Type.Any({
        description:
          '<p>An object to specify the destination Amazon Simple Storage Service (Amazon S3) bucket name and key prefix for the export job.</p> <p>You must create the destination Amazon S3 bucket for your recommendations export before you create the export job. Compute Optimizer does not create the S3 bucket for you. After you create the S3 bucket, ensure that it has the required permissions policy to allow Compute Optimizer to write the export file to it. If you plan to specify an object prefix when you create the export job, you must include the object prefix in the policy that you add to the S3 bucket. For more information, see <a href="https://docs.aws.amazon.com/compute-optimizer/latest/ug/create-s3-bucket-policy-for-compute-optimizer.html">Amazon S3 Bucket Policy for Compute Optimizer</a> in the <i>Compute Optimizer User Guide</i>.</p>',
      }),
    ]),
    fileFormat: Type.Optional(
      Type.Intersect([
        FileFormatSchema,
        Type.Any({
          description:
            '<p>The format of the export file.</p> <p>The only export file format currently supported is <code>Csv</code>.</p>',
        }),
      ]),
    ),
    includeMemberAccounts: Type.Optional(
      Type.Intersect([
        IncludeMemberAccountsSchema,
        Type.Any({
          description:
            '<p>Indicates whether to include recommendations for resources in all member accounts of the organization if your account is the management account of an organization.</p> <p>The member accounts must also be opted in to Compute Optimizer, and trusted access for Compute Optimizer must be enabled in the organization account. For more information, see <a href="https://docs.aws.amazon.com/compute-optimizer/latest/ug/security-iam.html#trusted-service-access">Compute Optimizer and Amazon Web Services Organizations trusted access</a> in the <i>Compute Optimizer User Guide</i>.</p> <p>Recommendations for member accounts of the organization are not included in the export file if this parameter is omitted.</p> <p>This parameter cannot be specified together with the account IDs parameter. The parameters are mutually exclusive.</p> <p>Recommendations for member accounts are not included in the export if this parameter, or the account IDs parameter, is omitted.</p>',
        }),
      ]),
    ),
    recommendationPreferences: Type.Optional(
      Type.Intersect([
        RecommendationPreferencesSchema,
        Type.Any({
          description:
            'An object to specify the preferences for the Auto Scaling group recommendations to export.',
        }),
      ]),
    ),
  },
  { ref: 'ExportAutoScalingGroupRecommendationsRequest' },
)

export type ExportAutoScalingGroupRecommendationsRequest = Static<
  typeof ExportAutoScalingGroupRecommendationsRequestSchema
>

export const LimitExceededExceptionSchema = Type.Any({ ref: 'LimitExceededException' })

export type LimitExceededException = Static<typeof LimitExceededExceptionSchema>

export const ExportEBSVolumeRecommendationsResponseSchema = Type.Object(
  {
    jobId: Type.Optional(
      Type.Intersect([
        JobIdSchema,
        Type.Any({
          description:
            '<p>The identification number of the export job.</p> <p>Use the <a>DescribeRecommendationExportJobs</a> action, and specify the job ID to view the status of an export job.</p>',
        }),
      ]),
    ),
    s3Destination: Type.Optional(S3DestinationSchema),
  },
  { ref: 'ExportEBSVolumeRecommendationsResponse' },
)

export type ExportEBSVolumeRecommendationsResponse = Static<
  typeof ExportEBSVolumeRecommendationsResponseSchema
>

export const EBSFilterNameSchema = Type.Literal('Finding', { ref: 'EBSFilterName' })

export type EBSFilterName = Static<typeof EBSFilterNameSchema>

export const EBSFilterSchema = Type.Object(
  {
    name: Type.Optional(
      Type.Intersect([
        EBSFilterNameSchema,
        Type.Any({
          description:
            '<p>The name of the filter.</p> <p>Specify <code>Finding</code> to return recommendations with a specific finding classification (for example, <code>NotOptimized</code>).</p>',
        }),
      ]),
    ),
    values: Type.Optional(
      Type.Intersect([
        FilterValuesSchema,
        Type.Any({
          description:
            '<p>The value of the filter.</p> <p>The valid values are <code>Optimized</code>, or <code>NotOptimized</code>.</p>',
        }),
      ]),
    ),
  },
  {
    ref: 'EBSFilter',
    description:
      '<p>Describes a filter that returns a more specific list of Amazon Elastic Block Store (Amazon EBS) volume recommendations. Use this filter with the <a>GetEBSVolumeRecommendations</a> action.</p> <p>You can use <code>LambdaFunctionRecommendationFilter</code> with the <a>GetLambdaFunctionRecommendations</a> action, <code>JobFilter</code> with the <a>DescribeRecommendationExportJobs</a> action, and <code>Filter</code> with the <a>GetAutoScalingGroupRecommendations</a> and <a>GetEC2InstanceRecommendations</a> actions.</p>',
  },
)

export type EBSFilter = Static<typeof EBSFilterSchema>

export const EBSFiltersSchema = Type.Array(EBSFilterSchema, { ref: 'EBSFilters' })

export type EBSFilters = Static<typeof EBSFiltersSchema>

export const ExportableVolumeFieldSchema = Type.Union(
  [
    Type.Literal('AccountId'),
    Type.Literal('VolumeArn'),
    Type.Literal('Finding'),
    Type.Literal('UtilizationMetricsVolumeReadOpsPerSecondMaximum'),
    Type.Literal('UtilizationMetricsVolumeWriteOpsPerSecondMaximum'),
    Type.Literal('UtilizationMetricsVolumeReadBytesPerSecondMaximum'),
    Type.Literal('UtilizationMetricsVolumeWriteBytesPerSecondMaximum'),
    Type.Literal('LookbackPeriodInDays'),
    Type.Literal('CurrentConfigurationVolumeType'),
    Type.Literal('CurrentConfigurationVolumeBaselineIOPS'),
    Type.Literal('CurrentConfigurationVolumeBaselineThroughput'),
    Type.Literal('CurrentConfigurationVolumeBurstIOPS'),
    Type.Literal('CurrentConfigurationVolumeBurstThroughput'),
    Type.Literal('CurrentConfigurationVolumeSize'),
    Type.Literal('CurrentMonthlyPrice'),
    Type.Literal('RecommendationOptionsConfigurationVolumeType'),
    Type.Literal('RecommendationOptionsConfigurationVolumeBaselineIOPS'),
    Type.Literal('RecommendationOptionsConfigurationVolumeBaselineThroughput'),
    Type.Literal('RecommendationOptionsConfigurationVolumeBurstIOPS'),
    Type.Literal('RecommendationOptionsConfigurationVolumeBurstThroughput'),
    Type.Literal('RecommendationOptionsConfigurationVolumeSize'),
    Type.Literal('RecommendationOptionsMonthlyPrice'),
    Type.Literal('RecommendationOptionsPerformanceRisk'),
    Type.Literal('LastRefreshTimestamp'),
    Type.Literal('CurrentPerformanceRisk'),
    Type.Literal('RecommendationOptionsSavingsOpportunityPercentage'),
    Type.Literal('RecommendationOptionsEstimatedMonthlySavingsCurrency'),
    Type.Literal('RecommendationOptionsEstimatedMonthlySavingsValue'),
    Type.Literal('RootVolume'),
  ],
  { ref: 'ExportableVolumeField' },
)

export type ExportableVolumeField = Static<typeof ExportableVolumeFieldSchema>

export const ExportableVolumeFieldsSchema = Type.Array(ExportableVolumeFieldSchema, {
  ref: 'ExportableVolumeFields',
})

export type ExportableVolumeFields = Static<typeof ExportableVolumeFieldsSchema>

export const ExportEBSVolumeRecommendationsRequestSchema = Type.Object(
  {
    accountIds: Type.Optional(
      Type.Intersect([
        AccountIdsSchema,
        Type.Any({
          description:
            '<p>The IDs of the Amazon Web Services accounts for which to export Amazon EBS volume recommendations.</p> <p>If your account is the management account of an organization, use this parameter to specify the member account for which you want to export recommendations.</p> <p>This parameter cannot be specified together with the include member accounts parameter. The parameters are mutually exclusive.</p> <p>Recommendations for member accounts are not included in the export if this parameter, or the include member accounts parameter, is omitted.</p> <p>You can specify multiple account IDs per request.</p>',
        }),
      ]),
    ),
    filters: Type.Optional(
      Type.Intersect([
        EBSFiltersSchema,
        Type.Any({
          description:
            'An array of objects to specify a filter that exports a more specific set of Amazon EBS volume recommendations.',
        }),
      ]),
    ),
    fieldsToExport: Type.Optional(
      Type.Intersect([
        ExportableVolumeFieldsSchema,
        Type.Any({
          description:
            'The recommendations data to include in the export file. For more information about the fields that can be exported, see <a href="https://docs.aws.amazon.com/compute-optimizer/latest/ug/exporting-recommendations.html#exported-files">Exported files</a> in the <i>Compute Optimizer User Guide</i>.',
        }),
      ]),
    ),
    s3DestinationConfig: S3DestinationConfigSchema,
    fileFormat: Type.Optional(
      Type.Intersect([
        FileFormatSchema,
        Type.Any({
          description:
            '<p>The format of the export file.</p> <p>The only export file format currently supported is <code>Csv</code>.</p>',
        }),
      ]),
    ),
    includeMemberAccounts: Type.Optional(
      Type.Intersect([
        IncludeMemberAccountsSchema,
        Type.Any({
          description:
            '<p>Indicates whether to include recommendations for resources in all member accounts of the organization if your account is the management account of an organization.</p> <p>The member accounts must also be opted in to Compute Optimizer, and trusted access for Compute Optimizer must be enabled in the organization account. For more information, see <a href="https://docs.aws.amazon.com/compute-optimizer/latest/ug/security-iam.html#trusted-service-access">Compute Optimizer and Amazon Web Services Organizations trusted access</a> in the <i>Compute Optimizer User Guide</i>.</p> <p>Recommendations for member accounts of the organization are not included in the export file if this parameter is omitted.</p> <p>This parameter cannot be specified together with the account IDs parameter. The parameters are mutually exclusive.</p> <p>Recommendations for member accounts are not included in the export if this parameter, or the account IDs parameter, is omitted.</p>',
        }),
      ]),
    ),
  },
  { ref: 'ExportEBSVolumeRecommendationsRequest' },
)

export type ExportEBSVolumeRecommendationsRequest = Static<
  typeof ExportEBSVolumeRecommendationsRequestSchema
>

export const ExportEC2InstanceRecommendationsResponseSchema = Type.Object(
  {
    jobId: Type.Optional(
      Type.Intersect([
        JobIdSchema,
        Type.Any({
          description:
            '<p>The identification number of the export job.</p> <p>Use the <a>DescribeRecommendationExportJobs</a> action, and specify the job ID to view the status of an export job.</p>',
        }),
      ]),
    ),
    s3Destination: Type.Optional(
      Type.Intersect([
        S3DestinationSchema,
        Type.Any({
          description:
            'An object that describes the destination Amazon S3 bucket of a recommendations export file.',
        }),
      ]),
    ),
  },
  { ref: 'ExportEC2InstanceRecommendationsResponse' },
)

export type ExportEC2InstanceRecommendationsResponse = Static<
  typeof ExportEC2InstanceRecommendationsResponseSchema
>

export const ExportableInstanceFieldSchema = Type.Union(
  [
    Type.Literal('AccountId'),
    Type.Literal('InstanceArn'),
    Type.Literal('InstanceName'),
    Type.Literal('Finding'),
    Type.Literal('FindingReasonCodes'),
    Type.Literal('LookbackPeriodInDays'),
    Type.Literal('CurrentInstanceType'),
    Type.Literal('UtilizationMetricsCpuMaximum'),
    Type.Literal('UtilizationMetricsMemoryMaximum'),
    Type.Literal('UtilizationMetricsEbsReadOpsPerSecondMaximum'),
    Type.Literal('UtilizationMetricsEbsWriteOpsPerSecondMaximum'),
    Type.Literal('UtilizationMetricsEbsReadBytesPerSecondMaximum'),
    Type.Literal('UtilizationMetricsEbsWriteBytesPerSecondMaximum'),
    Type.Literal('UtilizationMetricsDiskReadOpsPerSecondMaximum'),
    Type.Literal('UtilizationMetricsDiskWriteOpsPerSecondMaximum'),
    Type.Literal('UtilizationMetricsDiskReadBytesPerSecondMaximum'),
    Type.Literal('UtilizationMetricsDiskWriteBytesPerSecondMaximum'),
    Type.Literal('UtilizationMetricsNetworkInBytesPerSecondMaximum'),
    Type.Literal('UtilizationMetricsNetworkOutBytesPerSecondMaximum'),
    Type.Literal('UtilizationMetricsNetworkPacketsInPerSecondMaximum'),
    Type.Literal('UtilizationMetricsNetworkPacketsOutPerSecondMaximum'),
    Type.Literal('CurrentOnDemandPrice'),
    Type.Literal('CurrentStandardOneYearNoUpfrontReservedPrice'),
    Type.Literal('CurrentStandardThreeYearNoUpfrontReservedPrice'),
    Type.Literal('CurrentVCpus'),
    Type.Literal('CurrentMemory'),
    Type.Literal('CurrentStorage'),
    Type.Literal('CurrentNetwork'),
    Type.Literal('RecommendationOptionsInstanceType'),
    Type.Literal('RecommendationOptionsProjectedUtilizationMetricsCpuMaximum'),
    Type.Literal('RecommendationOptionsProjectedUtilizationMetricsMemoryMaximum'),
    Type.Literal('RecommendationOptionsPlatformDifferences'),
    Type.Literal('RecommendationOptionsPerformanceRisk'),
    Type.Literal('RecommendationOptionsVcpus'),
    Type.Literal('RecommendationOptionsMemory'),
    Type.Literal('RecommendationOptionsStorage'),
    Type.Literal('RecommendationOptionsNetwork'),
    Type.Literal('RecommendationOptionsOnDemandPrice'),
    Type.Literal('RecommendationOptionsStandardOneYearNoUpfrontReservedPrice'),
    Type.Literal('RecommendationOptionsStandardThreeYearNoUpfrontReservedPrice'),
    Type.Literal('RecommendationsSourcesRecommendationSourceArn'),
    Type.Literal('RecommendationsSourcesRecommendationSourceType'),
    Type.Literal('LastRefreshTimestamp'),
    Type.Literal('CurrentPerformanceRisk'),
    Type.Literal('RecommendationOptionsSavingsOpportunityPercentage'),
    Type.Literal('RecommendationOptionsEstimatedMonthlySavingsCurrency'),
    Type.Literal('RecommendationOptionsEstimatedMonthlySavingsValue'),
    Type.Literal('EffectiveRecommendationPreferencesCpuVendorArchitectures'),
    Type.Literal('EffectiveRecommendationPreferencesEnhancedInfrastructureMetrics'),
    Type.Literal('EffectiveRecommendationPreferencesInferredWorkloadTypes'),
    Type.Literal('InferredWorkloadTypes'),
    Type.Literal('RecommendationOptionsMigrationEffort'),
    Type.Literal('EffectiveRecommendationPreferencesExternalMetricsSource'),
    Type.Literal('InstanceState'),
  ],
  { ref: 'ExportableInstanceField' },
)

export type ExportableInstanceField = Static<typeof ExportableInstanceFieldSchema>

export const ExportableInstanceFieldsSchema = Type.Array(ExportableInstanceFieldSchema, {
  ref: 'ExportableInstanceFields',
})

export type ExportableInstanceFields = Static<typeof ExportableInstanceFieldsSchema>

export const ExportEC2InstanceRecommendationsRequestSchema = Type.Object(
  {
    accountIds: Type.Optional(
      Type.Intersect([
        AccountIdsSchema,
        Type.Any({
          description:
            '<p>The IDs of the Amazon Web Services accounts for which to export instance recommendations.</p> <p>If your account is the management account of an organization, use this parameter to specify the member account for which you want to export recommendations.</p> <p>This parameter cannot be specified together with the include member accounts parameter. The parameters are mutually exclusive.</p> <p>Recommendations for member accounts are not included in the export if this parameter, or the include member accounts parameter, is omitted.</p> <p>You can specify multiple account IDs per request.</p>',
        }),
      ]),
    ),
    filters: Type.Optional(
      Type.Intersect([
        FiltersSchema,
        Type.Any({
          description:
            'An array of objects to specify a filter that exports a more specific set of instance recommendations.',
        }),
      ]),
    ),
    fieldsToExport: Type.Optional(
      Type.Intersect([
        ExportableInstanceFieldsSchema,
        Type.Any({
          description:
            'The recommendations data to include in the export file. For more information about the fields that can be exported, see <a href="https://docs.aws.amazon.com/compute-optimizer/latest/ug/exporting-recommendations.html#exported-files">Exported files</a> in the <i>Compute Optimizer User Guide</i>.',
        }),
      ]),
    ),
    s3DestinationConfig: Type.Intersect([
      S3DestinationConfigSchema,
      Type.Any({
        description:
          '<p>An object to specify the destination Amazon Simple Storage Service (Amazon S3) bucket name and key prefix for the export job.</p> <p>You must create the destination Amazon S3 bucket for your recommendations export before you create the export job. Compute Optimizer does not create the S3 bucket for you. After you create the S3 bucket, ensure that it has the required permissions policy to allow Compute Optimizer to write the export file to it. If you plan to specify an object prefix when you create the export job, you must include the object prefix in the policy that you add to the S3 bucket. For more information, see <a href="https://docs.aws.amazon.com/compute-optimizer/latest/ug/create-s3-bucket-policy-for-compute-optimizer.html">Amazon S3 Bucket Policy for Compute Optimizer</a> in the <i>Compute Optimizer User Guide</i>.</p>',
      }),
    ]),
    fileFormat: Type.Optional(
      Type.Intersect([
        FileFormatSchema,
        Type.Any({
          description:
            '<p>The format of the export file.</p> <p>The only export file format currently supported is <code>Csv</code>.</p>',
        }),
      ]),
    ),
    includeMemberAccounts: Type.Optional(
      Type.Intersect([
        IncludeMemberAccountsSchema,
        Type.Any({
          description:
            '<p>Indicates whether to include recommendations for resources in all member accounts of the organization if your account is the management account of an organization.</p> <p>The member accounts must also be opted in to Compute Optimizer, and trusted access for Compute Optimizer must be enabled in the organization account. For more information, see <a href="https://docs.aws.amazon.com/compute-optimizer/latest/ug/security-iam.html#trusted-service-access">Compute Optimizer and Amazon Web Services Organizations trusted access</a> in the <i>Compute Optimizer User Guide</i>.</p> <p>Recommendations for member accounts of the organization are not included in the export file if this parameter is omitted.</p> <p>Recommendations for member accounts are not included in the export if this parameter, or the account IDs parameter, is omitted.</p>',
        }),
      ]),
    ),
    recommendationPreferences: Type.Optional(
      Type.Intersect([
        RecommendationPreferencesSchema,
        Type.Any({
          description:
            'An object to specify the preferences for the Amazon EC2 instance recommendations to export.',
        }),
      ]),
    ),
  },
  { ref: 'ExportEC2InstanceRecommendationsRequest' },
)

export type ExportEC2InstanceRecommendationsRequest = Static<
  typeof ExportEC2InstanceRecommendationsRequestSchema
>

export const ExportECSServiceRecommendationsResponseSchema = Type.Object(
  {
    jobId: Type.Optional(
      Type.Intersect([
        JobIdSchema,
        Type.Any({
          description:
            '<p> The identification number of the export job. </p> <p>To view the status of an export job, use the <a>DescribeRecommendationExportJobs</a> action and specify the job ID. </p>',
        }),
      ]),
    ),
    s3Destination: Type.Optional(S3DestinationSchema),
  },
  { ref: 'ExportECSServiceRecommendationsResponse' },
)

export type ExportECSServiceRecommendationsResponse = Static<
  typeof ExportECSServiceRecommendationsResponseSchema
>

export const ECSServiceRecommendationFilterNameSchema = Type.Union(
  [Type.Literal('Finding'), Type.Literal('FindingReasonCode')],
  { ref: 'ECSServiceRecommendationFilterName' },
)

export type ECSServiceRecommendationFilterName = Static<
  typeof ECSServiceRecommendationFilterNameSchema
>

export const ECSServiceRecommendationFilterSchema = Type.Object(
  {
    name: Type.Optional(
      Type.Intersect([
        ECSServiceRecommendationFilterNameSchema,
        Type.Any({
          description:
            '<p> The name of the filter. </p> <p> Specify <code>Finding</code> to return recommendations with a specific finding classification. </p> <p> Specify <code>FindingReasonCode</code> to return recommendations with a specific finding reason code. </p>',
        }),
      ]),
    ),
    values: Type.Optional(
      Type.Intersect([
        FilterValuesSchema,
        Type.Any({
          description:
            '<p> The value of the filter. </p> <p>The valid values for this parameter are as follows:</p> <ul> <li> <p>If you specify the <code>name</code> parameter as <code>Finding</code>, specify <code>Optimized</code>, <code>NotOptimized</code>, or <code>Unavailable</code>.</p> </li> <li> <p>If you specify the <code>name</code> parameter as <code>FindingReasonCode</code>, specify <code>CPUUnderprovisioned</code>, <code>CPUOverprovisioned</code>, <code>MemoryUnderprovisioned</code>, or <code>MemoryOverprovisioned</code>.</p> </li> </ul>',
        }),
      ]),
    ),
  },
  {
    ref: 'ECSServiceRecommendationFilter',
    description:
      ' Describes a filter that returns a more specific list of Amazon ECS service recommendations. Use this filter with the <a>GetECSServiceRecommendations</a> action. ',
  },
)

export type ECSServiceRecommendationFilter = Static<typeof ECSServiceRecommendationFilterSchema>

export const ECSServiceRecommendationFiltersSchema = Type.Array(
  ECSServiceRecommendationFilterSchema,
  { ref: 'ECSServiceRecommendationFilters' },
)

export type ECSServiceRecommendationFilters = Static<typeof ECSServiceRecommendationFiltersSchema>

export const ExportableECSServiceFieldSchema = Type.Union(
  [
    Type.Literal('AccountId'),
    Type.Literal('ServiceArn'),
    Type.Literal('LookbackPeriodInDays'),
    Type.Literal('LastRefreshTimestamp'),
    Type.Literal('LaunchType'),
    Type.Literal('CurrentPerformanceRisk'),
    Type.Literal('CurrentServiceConfigurationMemory'),
    Type.Literal('CurrentServiceConfigurationCpu'),
    Type.Literal('CurrentServiceConfigurationTaskDefinitionArn'),
    Type.Literal('CurrentServiceConfigurationAutoScalingConfiguration'),
    Type.Literal('CurrentServiceContainerConfigurations'),
    Type.Literal('UtilizationMetricsCpuMaximum'),
    Type.Literal('UtilizationMetricsMemoryMaximum'),
    Type.Literal('Finding'),
    Type.Literal('FindingReasonCodes'),
    Type.Literal('RecommendationOptionsMemory'),
    Type.Literal('RecommendationOptionsCpu'),
    Type.Literal('RecommendationOptionsSavingsOpportunityPercentage'),
    Type.Literal('RecommendationOptionsEstimatedMonthlySavingsCurrency'),
    Type.Literal('RecommendationOptionsEstimatedMonthlySavingsValue'),
    Type.Literal('RecommendationOptionsContainerRecommendations'),
    Type.Literal('RecommendationOptionsProjectedUtilizationMetricsCpuMaximum'),
    Type.Literal('RecommendationOptionsProjectedUtilizationMetricsMemoryMaximum'),
  ],
  { ref: 'ExportableECSServiceField' },
)

export type ExportableECSServiceField = Static<typeof ExportableECSServiceFieldSchema>

export const ExportableECSServiceFieldsSchema = Type.Array(ExportableECSServiceFieldSchema, {
  ref: 'ExportableECSServiceFields',
})

export type ExportableECSServiceFields = Static<typeof ExportableECSServiceFieldsSchema>

export const ExportECSServiceRecommendationsRequestSchema = Type.Object(
  {
    accountIds: Type.Optional(
      Type.Intersect([
        AccountIdsSchema,
        Type.Any({
          description:
            "<p> The Amazon Web Services account IDs for the export Amazon ECS service recommendations. </p> <p>If your account is the management account or the delegated administrator of an organization, use this parameter to specify the member account you want to export recommendations to.</p> <p>This parameter can't be specified together with the include member accounts parameter. The parameters are mutually exclusive.</p> <p>If this parameter or the include member accounts parameter is omitted, the recommendations for member accounts aren't included in the export.</p> <p>You can specify multiple account IDs per request.</p>",
        }),
      ]),
    ),
    filters: Type.Optional(
      Type.Intersect([
        ECSServiceRecommendationFiltersSchema,
        Type.Any({
          description:
            ' An array of objects to specify a filter that exports a more specific set of Amazon ECS service recommendations. ',
        }),
      ]),
    ),
    fieldsToExport: Type.Optional(
      Type.Intersect([
        ExportableECSServiceFieldsSchema,
        Type.Any({
          description:
            'The recommendations data to include in the export file. For more information about the fields that can be exported, see <a href="https://docs.aws.amazon.com/compute-optimizer/latest/ug/exporting-recommendations.html#exported-files">Exported files</a> in the <i>Compute Optimizer User Guide</i>.',
        }),
      ]),
    ),
    s3DestinationConfig: S3DestinationConfigSchema,
    fileFormat: Type.Optional(
      Type.Intersect([
        FileFormatSchema,
        Type.Any({
          description:
            '<p> The format of the export file. </p> <p>The CSV file is the only export file format currently supported.</p>',
        }),
      ]),
    ),
    includeMemberAccounts: Type.Optional(
      Type.Intersect([
        IncludeMemberAccountsSchema,
        Type.Any({
          description:
            '<p>If your account is the management account or the delegated administrator of an organization, this parameter indicates whether to include recommendations for resources in all member accounts of the organization.</p> <p>The member accounts must also be opted in to Compute Optimizer, and trusted access for Compute Optimizer must be enabled in the organization account. For more information, see <a href="https://docs.aws.amazon.com/compute-optimizer/latest/ug/security-iam.html#trusted-service-access">Compute Optimizer and Amazon Web Services Organizations trusted access</a> in the <i>Compute Optimizer User Guide</i>.</p> <p>If this parameter is omitted, recommendations for member accounts of the organization aren\'t included in the export file.</p> <p>If this parameter or the account ID parameter is omitted, recommendations for member accounts aren\'t included in the export.</p>',
        }),
      ]),
    ),
  },
  { ref: 'ExportECSServiceRecommendationsRequest' },
)

export type ExportECSServiceRecommendationsRequest = Static<
  typeof ExportECSServiceRecommendationsRequestSchema
>

export const ExportLambdaFunctionRecommendationsResponseSchema = Type.Object(
  {
    jobId: Type.Optional(
      Type.Intersect([
        JobIdSchema,
        Type.Any({
          description:
            '<p>The identification number of the export job.</p> <p>Use the <a>DescribeRecommendationExportJobs</a> action, and specify the job ID to view the status of an export job.</p>',
        }),
      ]),
    ),
    s3Destination: Type.Optional(S3DestinationSchema),
  },
  { ref: 'ExportLambdaFunctionRecommendationsResponse' },
)

export type ExportLambdaFunctionRecommendationsResponse = Static<
  typeof ExportLambdaFunctionRecommendationsResponseSchema
>

export const LambdaFunctionRecommendationFilterNameSchema = Type.Union(
  [Type.Literal('Finding'), Type.Literal('FindingReasonCode')],
  { ref: 'LambdaFunctionRecommendationFilterName' },
)

export type LambdaFunctionRecommendationFilterName = Static<
  typeof LambdaFunctionRecommendationFilterNameSchema
>

export const LambdaFunctionRecommendationFilterSchema = Type.Object(
  {
    name: Type.Optional(
      Type.Intersect([
        LambdaFunctionRecommendationFilterNameSchema,
        Type.Any({
          description:
            '<p>The name of the filter.</p> <p>Specify <code>Finding</code> to return recommendations with a specific finding classification (for example, <code>NotOptimized</code>).</p> <p>Specify <code>FindingReasonCode</code> to return recommendations with a specific finding reason code (for example, <code>MemoryUnderprovisioned</code>).</p>',
        }),
      ]),
    ),
    values: Type.Optional(
      Type.Intersect([
        FilterValuesSchema,
        Type.Any({
          description:
            '<p>The value of the filter.</p> <p>The valid values for this parameter are as follows, depending on what you specify for the <code>name</code> parameter:</p> <ul> <li> <p>Specify <code>Optimized</code>, <code>NotOptimized</code>, or <code>Unavailable</code> if you specify the <code>name</code> parameter as <code>Finding</code>.</p> </li> <li> <p>Specify <code>MemoryOverprovisioned</code>, <code>MemoryUnderprovisioned</code>, <code>InsufficientData</code>, or <code>Inconclusive</code> if you specify the <code>name</code> parameter as <code>FindingReasonCode</code>.</p> </li> </ul>',
        }),
      ]),
    ),
  },
  {
    ref: 'LambdaFunctionRecommendationFilter',
    description:
      '<p>Describes a filter that returns a more specific list of Lambda function recommendations. Use this filter with the <a>GetLambdaFunctionRecommendations</a> action.</p> <p>You can use <code>EBSFilter</code> with the <a>GetEBSVolumeRecommendations</a> action, <code>JobFilter</code> with the <a>DescribeRecommendationExportJobs</a> action, and <code>Filter</code> with the <a>GetAutoScalingGroupRecommendations</a> and <a>GetEC2InstanceRecommendations</a> actions.</p>',
  },
)

export type LambdaFunctionRecommendationFilter = Static<
  typeof LambdaFunctionRecommendationFilterSchema
>

export const LambdaFunctionRecommendationFiltersSchema = Type.Array(
  LambdaFunctionRecommendationFilterSchema,
  { ref: 'LambdaFunctionRecommendationFilters' },
)

export type LambdaFunctionRecommendationFilters = Static<
  typeof LambdaFunctionRecommendationFiltersSchema
>

export const ExportableLambdaFunctionFieldSchema = Type.Union(
  [
    Type.Literal('AccountId'),
    Type.Literal('FunctionArn'),
    Type.Literal('FunctionVersion'),
    Type.Literal('Finding'),
    Type.Literal('FindingReasonCodes'),
    Type.Literal('NumberOfInvocations'),
    Type.Literal('UtilizationMetricsDurationMaximum'),
    Type.Literal('UtilizationMetricsDurationAverage'),
    Type.Literal('UtilizationMetricsMemoryMaximum'),
    Type.Literal('UtilizationMetricsMemoryAverage'),
    Type.Literal('LookbackPeriodInDays'),
    Type.Literal('CurrentConfigurationMemorySize'),
    Type.Literal('CurrentConfigurationTimeout'),
    Type.Literal('CurrentCostTotal'),
    Type.Literal('CurrentCostAverage'),
    Type.Literal('RecommendationOptionsConfigurationMemorySize'),
    Type.Literal('RecommendationOptionsCostLow'),
    Type.Literal('RecommendationOptionsCostHigh'),
    Type.Literal('RecommendationOptionsProjectedUtilizationMetricsDurationLowerBound'),
    Type.Literal('RecommendationOptionsProjectedUtilizationMetricsDurationUpperBound'),
    Type.Literal('RecommendationOptionsProjectedUtilizationMetricsDurationExpected'),
    Type.Literal('LastRefreshTimestamp'),
    Type.Literal('CurrentPerformanceRisk'),
    Type.Literal('RecommendationOptionsSavingsOpportunityPercentage'),
    Type.Literal('RecommendationOptionsEstimatedMonthlySavingsCurrency'),
    Type.Literal('RecommendationOptionsEstimatedMonthlySavingsValue'),
  ],
  { ref: 'ExportableLambdaFunctionField' },
)

export type ExportableLambdaFunctionField = Static<typeof ExportableLambdaFunctionFieldSchema>

export const ExportableLambdaFunctionFieldsSchema = Type.Array(
  ExportableLambdaFunctionFieldSchema,
  { ref: 'ExportableLambdaFunctionFields' },
)

export type ExportableLambdaFunctionFields = Static<typeof ExportableLambdaFunctionFieldsSchema>

export const ExportLambdaFunctionRecommendationsRequestSchema = Type.Object(
  {
    accountIds: Type.Optional(
      Type.Intersect([
        AccountIdsSchema,
        Type.Any({
          description:
            '<p>The IDs of the Amazon Web Services accounts for which to export Lambda function recommendations.</p> <p>If your account is the management account of an organization, use this parameter to specify the member account for which you want to export recommendations.</p> <p>This parameter cannot be specified together with the include member accounts parameter. The parameters are mutually exclusive.</p> <p>Recommendations for member accounts are not included in the export if this parameter, or the include member accounts parameter, is omitted.</p> <p>You can specify multiple account IDs per request.</p>',
        }),
      ]),
    ),
    filters: Type.Optional(
      Type.Intersect([
        LambdaFunctionRecommendationFiltersSchema,
        Type.Any({
          description:
            'An array of objects to specify a filter that exports a more specific set of Lambda function recommendations.',
        }),
      ]),
    ),
    fieldsToExport: Type.Optional(
      Type.Intersect([
        ExportableLambdaFunctionFieldsSchema,
        Type.Any({
          description:
            'The recommendations data to include in the export file. For more information about the fields that can be exported, see <a href="https://docs.aws.amazon.com/compute-optimizer/latest/ug/exporting-recommendations.html#exported-files">Exported files</a> in the <i>Compute Optimizer User Guide</i>.',
        }),
      ]),
    ),
    s3DestinationConfig: S3DestinationConfigSchema,
    fileFormat: Type.Optional(
      Type.Intersect([
        FileFormatSchema,
        Type.Any({
          description:
            '<p>The format of the export file.</p> <p>The only export file format currently supported is <code>Csv</code>.</p>',
        }),
      ]),
    ),
    includeMemberAccounts: Type.Optional(
      Type.Intersect([
        IncludeMemberAccountsSchema,
        Type.Any({
          description:
            '<p>Indicates whether to include recommendations for resources in all member accounts of the organization if your account is the management account of an organization.</p> <p>The member accounts must also be opted in to Compute Optimizer, and trusted access for Compute Optimizer must be enabled in the organization account. For more information, see <a href="https://docs.aws.amazon.com/compute-optimizer/latest/ug/security-iam.html#trusted-service-access">Compute Optimizer and Amazon Web Services Organizations trusted access</a> in the <i>Compute Optimizer User Guide</i>.</p> <p>Recommendations for member accounts of the organization are not included in the export file if this parameter is omitted.</p> <p>This parameter cannot be specified together with the account IDs parameter. The parameters are mutually exclusive.</p> <p>Recommendations for member accounts are not included in the export if this parameter, or the account IDs parameter, is omitted.</p>',
        }),
      ]),
    ),
  },
  { ref: 'ExportLambdaFunctionRecommendationsRequest' },
)

export type ExportLambdaFunctionRecommendationsRequest = Static<
  typeof ExportLambdaFunctionRecommendationsRequestSchema
>

export const AutoScalingGroupArnSchema = Type.String({ ref: 'AutoScalingGroupArn' })

export type AutoScalingGroupArn = Static<typeof AutoScalingGroupArnSchema>

export const AutoScalingGroupNameSchema = Type.String({ ref: 'AutoScalingGroupName' })

export type AutoScalingGroupName = Static<typeof AutoScalingGroupNameSchema>

export const FindingSchema = Type.Union(
  [
    Type.Literal('Underprovisioned'),
    Type.Literal('Overprovisioned'),
    Type.Literal('Optimized'),
    Type.Literal('NotOptimized'),
  ],
  { ref: 'Finding' },
)

export type Finding = Static<typeof FindingSchema>

export const MetricNameSchema = Type.Union(
  [
    Type.Literal('Cpu'),
    Type.Literal('Memory'),
    Type.Literal('EBS_READ_OPS_PER_SECOND'),
    Type.Literal('EBS_WRITE_OPS_PER_SECOND'),
    Type.Literal('EBS_READ_BYTES_PER_SECOND'),
    Type.Literal('EBS_WRITE_BYTES_PER_SECOND'),
    Type.Literal('DISK_READ_OPS_PER_SECOND'),
    Type.Literal('DISK_WRITE_OPS_PER_SECOND'),
    Type.Literal('DISK_READ_BYTES_PER_SECOND'),
    Type.Literal('DISK_WRITE_BYTES_PER_SECOND'),
    Type.Literal('NETWORK_IN_BYTES_PER_SECOND'),
    Type.Literal('NETWORK_OUT_BYTES_PER_SECOND'),
    Type.Literal('NETWORK_PACKETS_IN_PER_SECOND'),
    Type.Literal('NETWORK_PACKETS_OUT_PER_SECOND'),
  ],
  { ref: 'MetricName' },
)

export type MetricName = Static<typeof MetricNameSchema>

export const MetricStatisticSchema = Type.Union(
  [Type.Literal('Maximum'), Type.Literal('Average')],
  { ref: 'MetricStatistic' },
)

export type MetricStatistic = Static<typeof MetricStatisticSchema>

export const MetricValueSchema = Type.Number({ ref: 'MetricValue' })

export type MetricValue = Static<typeof MetricValueSchema>

export const UtilizationMetricSchema = Type.Object(
  {
    name: Type.Optional(
      Type.Intersect([
        MetricNameSchema,
        Type.Any({
          description:
            '<p>The name of the utilization metric.</p> <p>The following utilization metrics are available:</p> <ul> <li> <p> <code>Cpu</code> - The percentage of allocated EC2 compute units that are currently in use on the instance. This metric identifies the processing power required to run an application on the instance.</p> <p>Depending on the instance type, tools in your operating system can show a lower percentage than CloudWatch when the instance is not allocated a full processor core.</p> <p>Units: Percent</p> </li> <li> <p> <code>Memory</code> - The percentage of memory that is currently in use on the instance. This metric identifies the amount of memory required to run an application on the instance.</p> <p>Units: Percent</p> <note> <p>The <code>Memory</code> metric is returned only for resources that have the unified CloudWatch agent installed on them. For more information, see <a href="https://docs.aws.amazon.com/compute-optimizer/latest/ug/metrics.html#cw-agent">Enabling Memory Utilization with the CloudWatch Agent</a>.</p> </note> </li> <li> <p> <code>EBS_READ_OPS_PER_SECOND</code> - The completed read operations from all EBS volumes attached to the instance in a specified period of time.</p> <p>Unit: Count</p> </li> <li> <p> <code>EBS_WRITE_OPS_PER_SECOND</code> - The completed write operations to all EBS volumes attached to the instance in a specified period of time.</p> <p>Unit: Count</p> </li> <li> <p> <code>EBS_READ_BYTES_PER_SECOND</code> - The bytes read from all EBS volumes attached to the instance in a specified period of time.</p> <p>Unit: Bytes</p> </li> <li> <p> <code>EBS_WRITE_BYTES_PER_SECOND</code> - The bytes written to all EBS volumes attached to the instance in a specified period of time.</p> <p>Unit: Bytes</p> </li> <li> <p> <code>DISK_READ_OPS_PER_SECOND</code> - The completed read operations from all instance store volumes available to the instance in a specified period of time.</p> <p>If there are no instance store volumes, either the value is <code>0</code> or the metric is not reported.</p> </li> <li> <p> <code>DISK_WRITE_OPS_PER_SECOND</code> - The completed write operations from all instance store volumes available to the instance in a specified period of time.</p> <p>If there are no instance store volumes, either the value is <code>0</code> or the metric is not reported.</p> </li> <li> <p> <code>DISK_READ_BYTES_PER_SECOND</code> - The bytes read from all instance store volumes available to the instance. This metric is used to determine the volume of the data the application reads from the disk of the instance. This can be used to determine the speed of the application.</p> <p>If there are no instance store volumes, either the value is <code>0</code> or the metric is not reported.</p> </li> <li> <p> <code>DISK_WRITE_BYTES_PER_SECOND</code> - The bytes written to all instance store volumes available to the instance. This metric is used to determine the volume of the data the application writes onto the disk of the instance. This can be used to determine the speed of the application.</p> <p>If there are no instance store volumes, either the value is <code>0</code> or the metric is not reported.</p> </li> <li> <p> <code>NETWORK_IN_BYTES_PER_SECOND</code> - The number of bytes received by the instance on all network interfaces. This metric identifies the volume of incoming network traffic to a single instance.</p> </li> <li> <p> <code>NETWORK_OUT_BYTES_PER_SECOND</code> - The number of bytes sent out by the instance on all network interfaces. This metric identifies the volume of outgoing network traffic from a single instance.</p> </li> <li> <p> <code>NETWORK_PACKETS_IN_PER_SECOND</code> - The number of packets received by the instance on all network interfaces. This metric identifies the volume of incoming traffic in terms of the number of packets on a single instance.</p> </li> <li> <p> <code>NETWORK_PACKETS_OUT_PER_SECOND</code> - The number of packets sent out by the instance on all network interfaces. This metric identifies the volume of outgoing traffic in terms of the number of packets on a single instance.</p> </li> </ul>',
        }),
      ]),
    ),
    statistic: Type.Optional(
      Type.Intersect([
        MetricStatisticSchema,
        Type.Any({
          description:
            '<p>The statistic of the utilization metric.</p> <p>The Compute Optimizer API, Command Line Interface (CLI), and SDKs return utilization metrics using only the <code>Maximum</code> statistic, which is the highest value observed during the specified period.</p> <p>The Compute Optimizer console displays graphs for some utilization metrics using the <code>Average</code> statistic, which is the value of <code>Sum</code> / <code>SampleCount</code> during the specified period. For more information, see <a href="https://docs.aws.amazon.com/compute-optimizer/latest/ug/viewing-recommendations.html">Viewing resource recommendations</a> in the <i>Compute Optimizer User Guide</i>. You can also get averaged utilization metric data for your resources using Amazon CloudWatch. For more information, see the <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/WhatIsCloudWatch.html">Amazon CloudWatch User Guide</a>.</p>',
        }),
      ]),
    ),
    value: Type.Optional(
      Type.Intersect([
        MetricValueSchema,
        Type.Any({ description: 'The value of the utilization metric.' }),
      ]),
    ),
  },
  {
    ref: 'UtilizationMetric',
    description:
      '<p>Describes a utilization metric of a resource, such as an Amazon EC2 instance.</p> <p>Compare the utilization metric data of your resource against its projected utilization metric data to determine the performance difference between your current resource and the recommended option.</p>',
  },
)

export type UtilizationMetric = Static<typeof UtilizationMetricSchema>

export const UtilizationMetricsSchema = Type.Array(UtilizationMetricSchema, {
  ref: 'UtilizationMetrics',
})

export type UtilizationMetrics = Static<typeof UtilizationMetricsSchema>

export const LookBackPeriodInDaysSchema = Type.Number({ ref: 'LookBackPeriodInDays' })

export type LookBackPeriodInDays = Static<typeof LookBackPeriodInDaysSchema>

export const DesiredCapacitySchema = Type.Integer({ ref: 'DesiredCapacity' })

export type DesiredCapacity = Static<typeof DesiredCapacitySchema>

export const MinSizeSchema = Type.Integer({ ref: 'MinSize' })

export type MinSize = Static<typeof MinSizeSchema>

export const MaxSizeSchema = Type.Integer({ ref: 'MaxSize' })

export type MaxSize = Static<typeof MaxSizeSchema>

export const InstanceTypeSchema = Type.String({ ref: 'InstanceType' })

export type InstanceType = Static<typeof InstanceTypeSchema>

export const AutoScalingGroupConfigurationSchema = Type.Object(
  {
    desiredCapacity: Type.Optional(
      Type.Intersect([
        DesiredCapacitySchema,
        Type.Any({
          description: 'The desired capacity, or number of instances, for the Auto Scaling group.',
        }),
      ]),
    ),
    minSize: Type.Optional(
      Type.Intersect([
        MinSizeSchema,
        Type.Any({
          description:
            'The minimum size, or minimum number of instances, for the Auto Scaling group.',
        }),
      ]),
    ),
    maxSize: Type.Optional(
      Type.Intersect([
        MaxSizeSchema,
        Type.Any({
          description:
            'The maximum size, or maximum number of instances, for the Auto Scaling group.',
        }),
      ]),
    ),
    instanceType: Type.Optional(
      Type.Intersect([
        InstanceTypeSchema,
        Type.Any({ description: 'The instance type for the Auto Scaling group.' }),
      ]),
    ),
  },
  {
    ref: 'AutoScalingGroupConfiguration',
    description: 'Describes the configuration of an Auto Scaling group.',
  },
)

export type AutoScalingGroupConfiguration = Static<typeof AutoScalingGroupConfigurationSchema>

export const ProjectedUtilizationMetricsSchema = Type.Array(UtilizationMetricSchema, {
  ref: 'ProjectedUtilizationMetrics',
})

export type ProjectedUtilizationMetrics = Static<typeof ProjectedUtilizationMetricsSchema>

export const PerformanceRiskSchema = Type.Number({ ref: 'PerformanceRisk', minimum: 0, maximum: 4 })

export type PerformanceRisk = Static<typeof PerformanceRiskSchema>

export const RankSchema = Type.Integer({ ref: 'Rank' })

export type Rank = Static<typeof RankSchema>

export const SavingsOpportunityPercentageSchema = Type.Number({
  ref: 'SavingsOpportunityPercentage',
})

export type SavingsOpportunityPercentage = Static<typeof SavingsOpportunityPercentageSchema>

export const CurrencySchema = Type.Union([Type.Literal('USD'), Type.Literal('CNY')], {
  ref: 'Currency',
})

export type Currency = Static<typeof CurrencySchema>

export const ValueSchema = Type.Number({ ref: 'Value' })

export type Value = Static<typeof ValueSchema>

export const EstimatedMonthlySavingsSchema = Type.Object(
  {
    currency: Type.Optional(
      Type.Intersect([
        CurrencySchema,
        Type.Any({ description: 'The currency of the estimated monthly savings.' }),
      ]),
    ),
    value: Type.Optional(
      Type.Intersect([
        ValueSchema,
        Type.Any({ description: 'The value of the estimated monthly savings.' }),
      ]),
    ),
  },
  {
    ref: 'EstimatedMonthlySavings',
    description:
      '<p>Describes the estimated monthly savings amount possible, based on On-Demand instance pricing, by adopting Compute Optimizer recommendations for a given resource.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/compute-optimizer/latest/ug/view-ec2-recommendations.html#ec2-savings-calculation">Estimated monthly savings and savings opportunities</a> in the <i>Compute Optimizer User Guide</i>.</p>',
  },
)

export type EstimatedMonthlySavings = Static<typeof EstimatedMonthlySavingsSchema>

export const SavingsOpportunitySchema = Type.Object(
  {
    savingsOpportunityPercentage: Type.Optional(
      Type.Intersect([
        SavingsOpportunityPercentageSchema,
        Type.Any({
          description:
            'The estimated monthly savings possible as a percentage of monthly cost by adopting Compute Optimizer recommendations for a given resource.',
        }),
      ]),
    ),
    estimatedMonthlySavings: Type.Optional(
      Type.Intersect([
        EstimatedMonthlySavingsSchema,
        Type.Any({
          description:
            'An object that describes the estimated monthly savings amount possible, based on On-Demand instance pricing, by adopting Compute Optimizer recommendations for a given resource.',
        }),
      ]),
    ),
  },
  {
    ref: 'SavingsOpportunity',
    description:
      '<p>Describes the savings opportunity for recommendations of a given resource type or for the recommendation option of an individual resource.</p> <p>Savings opportunity represents the estimated monthly savings you can achieve by implementing a given Compute Optimizer recommendation.</p> <important> <p>Savings opportunity data requires that you opt in to Cost Explorer, as well as activate <b>Receive Amazon EC2 resource recommendations</b> in the Cost Explorer preferences page. That creates a connection between Cost Explorer and Compute Optimizer. With this connection, Cost Explorer generates savings estimates considering the price of existing resources, the price of recommended resources, and historical usage data. Estimated monthly savings reflects the projected dollar savings associated with each of the recommendations generated. For more information, see <a href="https://docs.aws.amazon.com/cost-management/latest/userguide/ce-enable.html">Enabling Cost Explorer</a> and <a href="https://docs.aws.amazon.com/cost-management/latest/userguide/ce-rightsizing.html">Optimizing your cost with Rightsizing Recommendations</a> in the <i>Cost Management User Guide</i>.</p> </important>',
  },
)

export type SavingsOpportunity = Static<typeof SavingsOpportunitySchema>

export const MigrationEffortSchema = Type.Union(
  [Type.Literal('VeryLow'), Type.Literal('Low'), Type.Literal('Medium'), Type.Literal('High')],
  { ref: 'MigrationEffort' },
)

export type MigrationEffort = Static<typeof MigrationEffortSchema>

export const AutoScalingGroupRecommendationOptionSchema = Type.Object(
  {
    configuration: Type.Optional(
      Type.Intersect([
        AutoScalingGroupConfigurationSchema,
        Type.Any({
          description: 'An array of objects that describe an Auto Scaling group configuration.',
        }),
      ]),
    ),
    projectedUtilizationMetrics: Type.Optional(
      Type.Intersect([
        ProjectedUtilizationMetricsSchema,
        Type.Any({
          description:
            '<p>An array of objects that describe the projected utilization metrics of the Auto Scaling group recommendation option.</p> <note> <p>The <code>Cpu</code> and <code>Memory</code> metrics are the only projected utilization metrics returned. Additionally, the <code>Memory</code> metric is returned only for resources that have the unified CloudWatch agent installed on them. For more information, see <a href="https://docs.aws.amazon.com/compute-optimizer/latest/ug/metrics.html#cw-agent">Enabling Memory Utilization with the CloudWatch Agent</a>.</p> </note>',
        }),
      ]),
    ),
    performanceRisk: Type.Optional(
      Type.Intersect([
        PerformanceRiskSchema,
        Type.Any({
          description:
            '<p>The performance risk of the Auto Scaling group configuration recommendation.</p> <p>Performance risk indicates the likelihood of the recommended instance type not meeting the resource needs of your workload. Compute Optimizer calculates an individual performance risk score for each specification of the recommended instance, including CPU, memory, EBS throughput, EBS IOPS, disk throughput, disk IOPS, network throughput, and network PPS. The performance risk of the recommended instance is calculated as the maximum performance risk score across the analyzed resource specifications.</p> <p>The value ranges from <code>0</code> - <code>4</code>, with <code>0</code> meaning that the recommended resource is predicted to always provide enough hardware capability. The higher the performance risk is, the more likely you should validate whether the recommendation will meet the performance requirements of your workload before migrating your resource.</p>',
        }),
      ]),
    ),
    rank: Type.Optional(
      Type.Intersect([
        RankSchema,
        Type.Any({
          description:
            '<p>The rank of the Auto Scaling group recommendation option.</p> <p>The top recommendation option is ranked as <code>1</code>.</p>',
        }),
      ]),
    ),
    savingsOpportunity: Type.Optional(
      Type.Intersect([
        SavingsOpportunitySchema,
        Type.Any({
          description:
            'An object that describes the savings opportunity for the Auto Scaling group recommendation option. Savings opportunity includes the estimated monthly savings amount and percentage.',
        }),
      ]),
    ),
    migrationEffort: Type.Optional(
      Type.Intersect([
        MigrationEffortSchema,
        Type.Any({
          description:
            "<p>The level of effort required to migrate from the current instance type to the recommended instance type.</p> <p>For example, the migration effort is <code>Low</code> if Amazon EMR is the inferred workload type and an Amazon Web Services Graviton instance type is recommended. The migration effort is <code>Medium</code> if a workload type couldn't be inferred but an Amazon Web Services Graviton instance type is recommended. The migration effort is <code>VeryLow</code> if both the current and recommended instance types are of the same CPU architecture.</p>",
        }),
      ]),
    ),
  },
  {
    ref: 'AutoScalingGroupRecommendationOption',
    description: 'Describes a recommendation option for an Auto Scaling group.',
  },
)

export type AutoScalingGroupRecommendationOption = Static<
  typeof AutoScalingGroupRecommendationOptionSchema
>

export const AutoScalingGroupRecommendationOptionsSchema = Type.Array(
  AutoScalingGroupRecommendationOptionSchema,
  { ref: 'AutoScalingGroupRecommendationOptions' },
)

export type AutoScalingGroupRecommendationOptions = Static<
  typeof AutoScalingGroupRecommendationOptionsSchema
>

export const LastRefreshTimestampSchema = Type.String({
  ref: 'LastRefreshTimestamp',
  format: 'date-time',
})

export type LastRefreshTimestamp = Static<typeof LastRefreshTimestampSchema>

export const CurrentPerformanceRiskSchema = Type.Union(
  [Type.Literal('VeryLow'), Type.Literal('Low'), Type.Literal('Medium'), Type.Literal('High')],
  { ref: 'CurrentPerformanceRisk' },
)

export type CurrentPerformanceRisk = Static<typeof CurrentPerformanceRiskSchema>

export const EnhancedInfrastructureMetricsSchema = Type.Union(
  [Type.Literal('Active'), Type.Literal('Inactive')],
  { ref: 'EnhancedInfrastructureMetrics' },
)

export type EnhancedInfrastructureMetrics = Static<typeof EnhancedInfrastructureMetricsSchema>

export const InferredWorkloadTypesPreferenceSchema = Type.Union(
  [Type.Literal('Active'), Type.Literal('Inactive')],
  { ref: 'InferredWorkloadTypesPreference' },
)

export type InferredWorkloadTypesPreference = Static<typeof InferredWorkloadTypesPreferenceSchema>

export const ExternalMetricsSourceSchema = Type.Union(
  [
    Type.Literal('Datadog'),
    Type.Literal('Dynatrace'),
    Type.Literal('NewRelic'),
    Type.Literal('Instana'),
  ],
  { ref: 'ExternalMetricsSource' },
)

export type ExternalMetricsSource = Static<typeof ExternalMetricsSourceSchema>

export const ExternalMetricsPreferenceSchema = Type.Object(
  {
    source: Type.Optional(
      Type.Intersect([
        ExternalMetricsSourceSchema,
        Type.Any({
          description: ' Contains the source options for external metrics preferences. ',
        }),
      ]),
    ),
  },
  {
    ref: 'ExternalMetricsPreference',
    description:
      ' Describes the external metrics preferences for EC2 rightsizing recommendations. ',
  },
)

export type ExternalMetricsPreference = Static<typeof ExternalMetricsPreferenceSchema>

export const EffectiveRecommendationPreferencesSchema = Type.Object(
  {
    cpuVendorArchitectures: Type.Optional(
      Type.Intersect([
        CpuVendorArchitecturesSchema,
        Type.Any({
          description:
            '<p>Describes the CPU vendor and architecture for an instance or Auto Scaling group recommendations.</p> <p>For example, when you specify <code>AWS_ARM64</code> with:</p> <ul> <li> <p>A <a>GetEC2InstanceRecommendations</a> or <a>GetAutoScalingGroupRecommendations</a> request, Compute Optimizer returns recommendations that consist of Graviton2 instance types only.</p> </li> <li> <p>A <a>GetEC2RecommendationProjectedMetrics</a> request, Compute Optimizer returns projected utilization metrics for Graviton2 instance type recommendations only.</p> </li> <li> <p>A <a>ExportEC2InstanceRecommendations</a> or <a>ExportAutoScalingGroupRecommendations</a> request, Compute Optimizer exports recommendations that consist of Graviton2 instance types only.</p> </li> </ul>',
        }),
      ]),
    ),
    enhancedInfrastructureMetrics: Type.Optional(
      Type.Intersect([
        EnhancedInfrastructureMetricsSchema,
        Type.Any({
          description:
            '<p>Describes the activation status of the enhanced infrastructure metrics preference.</p> <p>A status of <code>Active</code> confirms that the preference is applied in the latest recommendation refresh, and a status of <code>Inactive</code> confirms that it\'s not yet applied to recommendations.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/compute-optimizer/latest/ug/enhanced-infrastructure-metrics.html">Enhanced infrastructure metrics</a> in the <i>Compute Optimizer User Guide</i>.</p>',
        }),
      ]),
    ),
    inferredWorkloadTypes: Type.Optional(
      Type.Intersect([
        InferredWorkloadTypesPreferenceSchema,
        Type.Any({
          description:
            "<p>Describes the activation status of the inferred workload types preference.</p> <p>A status of <code>Active</code> confirms that the preference is applied in the latest recommendation refresh. A status of <code>Inactive</code> confirms that it's not yet applied to recommendations.</p>",
        }),
      ]),
    ),
    externalMetricsPreference: Type.Optional(
      Type.Intersect([
        ExternalMetricsPreferenceSchema,
        Type.Any({
          description:
            "<p> An object that describes the external metrics recommendation preference. </p> <p> If the preference is applied in the latest recommendation refresh, an object with a valid <code>source</code> value appears in the response. If the preference isn't applied to the recommendations already, then this object doesn't appear in the response. </p>",
        }),
      ]),
    ),
  },
  {
    ref: 'EffectiveRecommendationPreferences',
    description: 'Describes the effective recommendation preferences for a resource.',
  },
)

export type EffectiveRecommendationPreferences = Static<
  typeof EffectiveRecommendationPreferencesSchema
>

export const InferredWorkloadTypeSchema = Type.Union(
  [
    Type.Literal('AmazonEmr'),
    Type.Literal('ApacheCassandra'),
    Type.Literal('ApacheHadoop'),
    Type.Literal('Memcached'),
    Type.Literal('Nginx'),
    Type.Literal('PostgreSql'),
    Type.Literal('Redis'),
    Type.Literal('Kafka'),
  ],
  { ref: 'InferredWorkloadType' },
)

export type InferredWorkloadType = Static<typeof InferredWorkloadTypeSchema>

export const InferredWorkloadTypesSchema = Type.Array(InferredWorkloadTypeSchema, {
  ref: 'InferredWorkloadTypes',
})

export type InferredWorkloadTypes = Static<typeof InferredWorkloadTypesSchema>

export const AutoScalingGroupRecommendationSchema = Type.Object(
  {
    accountId: Type.Optional(
      Type.Intersect([
        AccountIdSchema,
        Type.Any({ description: 'The Amazon Web Services account ID of the Auto Scaling group.' }),
      ]),
    ),
    autoScalingGroupArn: Type.Optional(
      Type.Intersect([
        AutoScalingGroupArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the Auto Scaling group.' }),
      ]),
    ),
    autoScalingGroupName: Type.Optional(
      Type.Intersect([
        AutoScalingGroupNameSchema,
        Type.Any({ description: 'The name of the Auto Scaling group.' }),
      ]),
    ),
    finding: Type.Optional(
      Type.Intersect([
        FindingSchema,
        Type.Any({
          description:
            '<p>The finding classification of the Auto Scaling group.</p> <p>Findings for Auto Scaling groups include:</p> <ul> <li> <p> <b> <code>NotOptimized</code> </b>—An Auto Scaling group is considered not optimized when Compute Optimizer identifies a recommendation that can provide better performance for your workload.</p> </li> <li> <p> <b> <code>Optimized</code> </b>—An Auto Scaling group is considered optimized when Compute Optimizer determines that the group is correctly provisioned to run your workload based on the chosen instance type. For optimized resources, Compute Optimizer might recommend a new generation instance type.</p> </li> </ul>',
        }),
      ]),
    ),
    utilizationMetrics: Type.Optional(
      Type.Intersect([
        UtilizationMetricsSchema,
        Type.Any({
          description:
            'An array of objects that describe the utilization metrics of the Auto Scaling group.',
        }),
      ]),
    ),
    lookBackPeriodInDays: Type.Optional(
      Type.Intersect([
        LookBackPeriodInDaysSchema,
        Type.Any({
          description:
            'The number of days for which utilization metrics were analyzed for the Auto Scaling group.',
        }),
      ]),
    ),
    currentConfiguration: Type.Optional(
      Type.Intersect([
        AutoScalingGroupConfigurationSchema,
        Type.Any({
          description:
            'An array of objects that describe the current configuration of the Auto Scaling group.',
        }),
      ]),
    ),
    recommendationOptions: Type.Optional(
      Type.Intersect([
        AutoScalingGroupRecommendationOptionsSchema,
        Type.Any({
          description:
            'An array of objects that describe the recommendation options for the Auto Scaling group.',
        }),
      ]),
    ),
    lastRefreshTimestamp: Type.Optional(
      Type.Intersect([
        LastRefreshTimestampSchema,
        Type.Any({
          description:
            'The timestamp of when the Auto Scaling group recommendation was last generated.',
        }),
      ]),
    ),
    currentPerformanceRisk: Type.Optional(
      Type.Intersect([
        CurrentPerformanceRiskSchema,
        Type.Any({
          description:
            'The risk of the current Auto Scaling group not meeting the performance needs of its workloads. The higher the risk, the more likely the current Auto Scaling group configuration has insufficient capacity and cannot meet workload requirements.',
        }),
      ]),
    ),
    effectiveRecommendationPreferences: Type.Optional(
      Type.Intersect([
        EffectiveRecommendationPreferencesSchema,
        Type.Any({
          description:
            'An object that describes the effective recommendation preferences for the Auto Scaling group.',
        }),
      ]),
    ),
    inferredWorkloadTypes: Type.Optional(
      Type.Intersect([
        InferredWorkloadTypesSchema,
        Type.Any({
          description:
            '<p>The applications that might be running on the instances in the Auto Scaling group as inferred by Compute Optimizer.</p> <p>Compute Optimizer can infer if one of the following applications might be running on the instances:</p> <ul> <li> <p> <code>AmazonEmr</code> - Infers that Amazon EMR might be running on the instances.</p> </li> <li> <p> <code>ApacheCassandra</code> - Infers that Apache Cassandra might be running on the instances.</p> </li> <li> <p> <code>ApacheHadoop</code> - Infers that Apache Hadoop might be running on the instances.</p> </li> <li> <p> <code>Memcached</code> - Infers that Memcached might be running on the instances.</p> </li> <li> <p> <code>NGINX</code> - Infers that NGINX might be running on the instances.</p> </li> <li> <p> <code>PostgreSql</code> - Infers that PostgreSQL might be running on the instances.</p> </li> <li> <p> <code>Redis</code> - Infers that Redis might be running on the instances.</p> </li> </ul>',
        }),
      ]),
    ),
  },
  {
    ref: 'AutoScalingGroupRecommendation',
    description: 'Describes an Auto Scaling group recommendation.',
  },
)

export type AutoScalingGroupRecommendation = Static<typeof AutoScalingGroupRecommendationSchema>

export const AutoScalingGroupRecommendationsSchema = Type.Array(
  AutoScalingGroupRecommendationSchema,
  { ref: 'AutoScalingGroupRecommendations' },
)

export type AutoScalingGroupRecommendations = Static<typeof AutoScalingGroupRecommendationsSchema>

export const IdentifierSchema = Type.String({ ref: 'Identifier' })

export type Identifier = Static<typeof IdentifierSchema>

export const CodeSchema = Type.String({ ref: 'Code' })

export type Code = Static<typeof CodeSchema>

export const MessageSchema = Type.String({ ref: 'Message' })

export type Message = Static<typeof MessageSchema>

export const GetRecommendationErrorSchema = Type.Object(
  {
    identifier: Type.Optional(
      Type.Intersect([IdentifierSchema, Type.Any({ description: 'The ID of the error.' })]),
    ),
    code: Type.Optional(Type.Intersect([CodeSchema, Type.Any({ description: 'The error code.' })])),
    message: Type.Optional(
      Type.Intersect([
        MessageSchema,
        Type.Any({ description: 'The message, or reason, for the error.' }),
      ]),
    ),
  },
  {
    ref: 'GetRecommendationError',
    description:
      '<p>Describes an error experienced when getting recommendations.</p> <p>For example, an error is returned if you request recommendations for an unsupported Auto Scaling group, or if you request recommendations for an instance of an unsupported instance family.</p>',
  },
)

export type GetRecommendationError = Static<typeof GetRecommendationErrorSchema>

export const GetRecommendationErrorsSchema = Type.Array(GetRecommendationErrorSchema, {
  ref: 'GetRecommendationErrors',
})

export type GetRecommendationErrors = Static<typeof GetRecommendationErrorsSchema>

export const GetAutoScalingGroupRecommendationsResponseSchema = Type.Object(
  {
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            '<p>The token to use to advance to the next page of Auto Scaling group recommendations.</p> <p>This value is null when there are no more pages of Auto Scaling group recommendations to return.</p>',
        }),
      ]),
    ),
    autoScalingGroupRecommendations: Type.Optional(
      Type.Intersect([
        AutoScalingGroupRecommendationsSchema,
        Type.Any({
          description: 'An array of objects that describe Auto Scaling group recommendations.',
        }),
      ]),
    ),
    errors: Type.Optional(
      Type.Intersect([
        GetRecommendationErrorsSchema,
        Type.Any({
          description:
            '<p>An array of objects that describe errors of the request.</p> <p>For example, an error is returned if you request recommendations for an unsupported Auto Scaling group.</p>',
        }),
      ]),
    ),
  },
  { ref: 'GetAutoScalingGroupRecommendationsResponse' },
)

export type GetAutoScalingGroupRecommendationsResponse = Static<
  typeof GetAutoScalingGroupRecommendationsResponseSchema
>

export const AutoScalingGroupArnsSchema = Type.Array(AutoScalingGroupArnSchema, {
  ref: 'AutoScalingGroupArns',
})

export type AutoScalingGroupArns = Static<typeof AutoScalingGroupArnsSchema>

export const GetAutoScalingGroupRecommendationsRequestSchema = Type.Object(
  {
    accountIds: Type.Optional(
      Type.Intersect([
        AccountIdsSchema,
        Type.Any({
          description:
            '<p>The ID of the Amazon Web Services account for which to return Auto Scaling group recommendations.</p> <p>If your account is the management account of an organization, use this parameter to specify the member account for which you want to return Auto Scaling group recommendations.</p> <p>Only one account ID can be specified per request.</p>',
        }),
      ]),
    ),
    autoScalingGroupArns: Type.Optional(
      Type.Intersect([
        AutoScalingGroupArnsSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the Auto Scaling groups for which to return recommendations.',
        }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The token to advance to the next page of Auto Scaling group recommendations.',
        }),
      ]),
    ),
    maxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({
          description:
            '<p>The maximum number of Auto Scaling group recommendations to return with a single request.</p> <p>To retrieve the remaining results, make another request with the returned <code>nextToken</code> value.</p>',
        }),
      ]),
    ),
    filters: Type.Optional(
      Type.Intersect([
        FiltersSchema,
        Type.Any({
          description:
            'An array of objects to specify a filter that returns a more specific list of Auto Scaling group recommendations.',
        }),
      ]),
    ),
    recommendationPreferences: Type.Optional(
      Type.Intersect([
        RecommendationPreferencesSchema,
        Type.Any({
          description:
            'An object to specify the preferences for the Auto Scaling group recommendations to return in the response.',
        }),
      ]),
    ),
  },
  { ref: 'GetAutoScalingGroupRecommendationsRequest' },
)

export type GetAutoScalingGroupRecommendationsRequest = Static<
  typeof GetAutoScalingGroupRecommendationsRequestSchema
>

export const VolumeArnSchema = Type.String({ ref: 'VolumeArn' })

export type VolumeArn = Static<typeof VolumeArnSchema>

export const VolumeTypeSchema = Type.String({ ref: 'VolumeType' })

export type VolumeType = Static<typeof VolumeTypeSchema>

export const VolumeSizeSchema = Type.Integer({ ref: 'VolumeSize' })

export type VolumeSize = Static<typeof VolumeSizeSchema>

export const VolumeBaselineIOPSSchema = Type.Integer({ ref: 'VolumeBaselineIOPS' })

export type VolumeBaselineIOPS = Static<typeof VolumeBaselineIOPSSchema>

export const VolumeBurstIOPSSchema = Type.Integer({ ref: 'VolumeBurstIOPS' })

export type VolumeBurstIOPS = Static<typeof VolumeBurstIOPSSchema>

export const VolumeBaselineThroughputSchema = Type.Integer({ ref: 'VolumeBaselineThroughput' })

export type VolumeBaselineThroughput = Static<typeof VolumeBaselineThroughputSchema>

export const VolumeBurstThroughputSchema = Type.Integer({ ref: 'VolumeBurstThroughput' })

export type VolumeBurstThroughput = Static<typeof VolumeBurstThroughputSchema>

export const RootVolumeSchema = Type.Boolean({ ref: 'RootVolume' })

export type RootVolume = Static<typeof RootVolumeSchema>

export const VolumeConfigurationSchema = Type.Object(
  {
    volumeType: Type.Optional(
      Type.Intersect([
        VolumeTypeSchema,
        Type.Any({
          description:
            '<p>The volume type.</p> <p>This can be <code>gp2</code> for General Purpose SSD, <code>io1</code> or <code>io2</code> for Provisioned IOPS SSD, <code>st1</code> for Throughput Optimized HDD, <code>sc1</code> for Cold HDD, or <code>standard</code> for Magnetic volumes.</p>',
        }),
      ]),
    ),
    volumeSize: Type.Optional(
      Type.Intersect([
        VolumeSizeSchema,
        Type.Any({ description: 'The size of the volume, in GiB.' }),
      ]),
    ),
    volumeBaselineIOPS: Type.Optional(
      Type.Intersect([
        VolumeBaselineIOPSSchema,
        Type.Any({ description: 'The baseline IOPS of the volume.' }),
      ]),
    ),
    volumeBurstIOPS: Type.Optional(
      Type.Intersect([
        VolumeBurstIOPSSchema,
        Type.Any({ description: 'The burst IOPS of the volume.' }),
      ]),
    ),
    volumeBaselineThroughput: Type.Optional(
      Type.Intersect([
        VolumeBaselineThroughputSchema,
        Type.Any({ description: 'The baseline throughput of the volume.' }),
      ]),
    ),
    volumeBurstThroughput: Type.Optional(
      Type.Intersect([
        VolumeBurstThroughputSchema,
        Type.Any({ description: 'The burst throughput of the volume.' }),
      ]),
    ),
    rootVolume: Type.Optional(
      Type.Intersect([
        RootVolumeSchema,
        Type.Any({ description: ' Contains the image used to boot the instance during launch. ' }),
      ]),
    ),
  },
  {
    ref: 'VolumeConfiguration',
    description:
      'Describes the configuration of an Amazon Elastic Block Store (Amazon EBS) volume.',
  },
)

export type VolumeConfiguration = Static<typeof VolumeConfigurationSchema>

export const EBSFindingSchema = Type.Union(
  [Type.Literal('Optimized'), Type.Literal('NotOptimized')],
  { ref: 'EBSFinding' },
)

export type EBSFinding = Static<typeof EBSFindingSchema>

export const EBSMetricNameSchema = Type.Union(
  [
    Type.Literal('VolumeReadOpsPerSecond'),
    Type.Literal('VolumeWriteOpsPerSecond'),
    Type.Literal('VolumeReadBytesPerSecond'),
    Type.Literal('VolumeWriteBytesPerSecond'),
  ],
  { ref: 'EBSMetricName' },
)

export type EBSMetricName = Static<typeof EBSMetricNameSchema>

export const EBSUtilizationMetricSchema = Type.Object(
  {
    name: Type.Optional(
      Type.Intersect([
        EBSMetricNameSchema,
        Type.Any({
          description:
            '<p>The name of the utilization metric.</p> <p>The following utilization metrics are available:</p> <ul> <li> <p> <code>VolumeReadOpsPerSecond</code> - The completed read operations per second from the volume in a specified period of time.</p> <p>Unit: Count</p> </li> <li> <p> <code>VolumeWriteOpsPerSecond</code> - The completed write operations per second to the volume in a specified period of time.</p> <p>Unit: Count</p> </li> <li> <p> <code>VolumeReadBytesPerSecond</code> - The bytes read per second from the volume in a specified period of time.</p> <p>Unit: Bytes</p> </li> <li> <p> <code>VolumeWriteBytesPerSecond</code> - The bytes written to the volume in a specified period of time.</p> <p>Unit: Bytes</p> </li> </ul>',
        }),
      ]),
    ),
    statistic: Type.Optional(
      Type.Intersect([
        MetricStatisticSchema,
        Type.Any({
          description:
            '<p>The statistic of the utilization metric.</p> <p>The Compute Optimizer API, Command Line Interface (CLI), and SDKs return utilization metrics using only the <code>Maximum</code> statistic, which is the highest value observed during the specified period.</p> <p>The Compute Optimizer console displays graphs for some utilization metrics using the <code>Average</code> statistic, which is the value of <code>Sum</code> / <code>SampleCount</code> during the specified period. For more information, see <a href="https://docs.aws.amazon.com/compute-optimizer/latest/ug/viewing-recommendations.html">Viewing resource recommendations</a> in the <i>Compute Optimizer User Guide</i>. You can also get averaged utilization metric data for your resources using Amazon CloudWatch. For more information, see the <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/WhatIsCloudWatch.html">Amazon CloudWatch User Guide</a>.</p>',
        }),
      ]),
    ),
    value: Type.Optional(
      Type.Intersect([
        MetricValueSchema,
        Type.Any({ description: 'The value of the utilization metric.' }),
      ]),
    ),
  },
  {
    ref: 'EBSUtilizationMetric',
    description:
      '<p>Describes a utilization metric of an Amazon Elastic Block Store (Amazon EBS) volume.</p> <p>Compare the utilization metric data of your resource against its projected utilization metric data to determine the performance difference between your current resource and the recommended option.</p>',
  },
)

export type EBSUtilizationMetric = Static<typeof EBSUtilizationMetricSchema>

export const EBSUtilizationMetricsSchema = Type.Array(EBSUtilizationMetricSchema, {
  ref: 'EBSUtilizationMetrics',
})

export type EBSUtilizationMetrics = Static<typeof EBSUtilizationMetricsSchema>

export const VolumeRecommendationOptionSchema = Type.Object(
  {
    configuration: Type.Optional(
      Type.Intersect([
        VolumeConfigurationSchema,
        Type.Any({ description: 'An array of objects that describe a volume configuration.' }),
      ]),
    ),
    performanceRisk: Type.Optional(
      Type.Intersect([
        PerformanceRiskSchema,
        Type.Any({
          description:
            '<p>The performance risk of the volume recommendation option.</p> <p>Performance risk is the likelihood of the recommended volume type meeting the performance requirement of your workload.</p> <p>The value ranges from <code>0</code> - <code>4</code>, with <code>0</code> meaning that the recommended resource is predicted to always provide enough hardware capability. The higher the performance risk is, the more likely you should validate whether the recommendation will meet the performance requirements of your workload before migrating your resource.</p>',
        }),
      ]),
    ),
    rank: Type.Optional(
      Type.Intersect([
        RankSchema,
        Type.Any({
          description:
            '<p>The rank of the volume recommendation option.</p> <p>The top recommendation option is ranked as <code>1</code>.</p>',
        }),
      ]),
    ),
    savingsOpportunity: Type.Optional(
      Type.Intersect([
        SavingsOpportunitySchema,
        Type.Any({
          description:
            'An object that describes the savings opportunity for the EBS volume recommendation option. Savings opportunity includes the estimated monthly savings amount and percentage.',
        }),
      ]),
    ),
  },
  {
    ref: 'VolumeRecommendationOption',
    description:
      'Describes a recommendation option for an Amazon Elastic Block Store (Amazon EBS) instance.',
  },
)

export type VolumeRecommendationOption = Static<typeof VolumeRecommendationOptionSchema>

export const VolumeRecommendationOptionsSchema = Type.Array(VolumeRecommendationOptionSchema, {
  ref: 'VolumeRecommendationOptions',
})

export type VolumeRecommendationOptions = Static<typeof VolumeRecommendationOptionsSchema>

export const VolumeRecommendationSchema = Type.Object(
  {
    volumeArn: Type.Optional(
      Type.Intersect([
        VolumeArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the current volume.' }),
      ]),
    ),
    accountId: Type.Optional(
      Type.Intersect([
        AccountIdSchema,
        Type.Any({ description: 'The Amazon Web Services account ID of the volume.' }),
      ]),
    ),
    currentConfiguration: Type.Optional(
      Type.Intersect([
        VolumeConfigurationSchema,
        Type.Any({
          description: 'An array of objects that describe the current configuration of the volume.',
        }),
      ]),
    ),
    finding: Type.Optional(
      Type.Intersect([
        EBSFindingSchema,
        Type.Any({
          description:
            '<p>The finding classification of the volume.</p> <p>Findings for volumes include:</p> <ul> <li> <p> <b> <code>NotOptimized</code> </b>—A volume is considered not optimized when Compute Optimizer identifies a recommendation that can provide better performance for your workload.</p> </li> <li> <p> <b> <code>Optimized</code> </b>—An volume is considered optimized when Compute Optimizer determines that the volume is correctly provisioned to run your workload based on the chosen volume type. For optimized resources, Compute Optimizer might recommend a new generation volume type.</p> </li> </ul>',
        }),
      ]),
    ),
    utilizationMetrics: Type.Optional(
      Type.Intersect([
        EBSUtilizationMetricsSchema,
        Type.Any({
          description: 'An array of objects that describe the utilization metrics of the volume.',
        }),
      ]),
    ),
    lookBackPeriodInDays: Type.Optional(
      Type.Intersect([
        LookBackPeriodInDaysSchema,
        Type.Any({
          description:
            'The number of days for which utilization metrics were analyzed for the volume.',
        }),
      ]),
    ),
    volumeRecommendationOptions: Type.Optional(
      Type.Intersect([
        VolumeRecommendationOptionsSchema,
        Type.Any({
          description:
            'An array of objects that describe the recommendation options for the volume.',
        }),
      ]),
    ),
    lastRefreshTimestamp: Type.Optional(
      Type.Intersect([
        LastRefreshTimestampSchema,
        Type.Any({
          description: 'The timestamp of when the volume recommendation was last generated.',
        }),
      ]),
    ),
    currentPerformanceRisk: Type.Optional(
      Type.Intersect([
        CurrentPerformanceRiskSchema,
        Type.Any({
          description:
            "The risk of the current EBS volume not meeting the performance needs of its workloads. The higher the risk, the more likely the current EBS volume doesn't have sufficient capacity.",
        }),
      ]),
    ),
  },
  {
    ref: 'VolumeRecommendation',
    description: 'Describes an Amazon Elastic Block Store (Amazon EBS) volume recommendation.',
  },
)

export type VolumeRecommendation = Static<typeof VolumeRecommendationSchema>

export const VolumeRecommendationsSchema = Type.Array(VolumeRecommendationSchema, {
  ref: 'VolumeRecommendations',
})

export type VolumeRecommendations = Static<typeof VolumeRecommendationsSchema>

export const GetEBSVolumeRecommendationsResponseSchema = Type.Object(
  {
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            '<p>The token to use to advance to the next page of volume recommendations.</p> <p>This value is null when there are no more pages of volume recommendations to return.</p>',
        }),
      ]),
    ),
    volumeRecommendations: Type.Optional(
      Type.Intersect([
        VolumeRecommendationsSchema,
        Type.Any({ description: 'An array of objects that describe volume recommendations.' }),
      ]),
    ),
    errors: Type.Optional(
      Type.Intersect([
        GetRecommendationErrorsSchema,
        Type.Any({
          description:
            '<p>An array of objects that describe errors of the request.</p> <p>For example, an error is returned if you request recommendations for an unsupported volume.</p>',
        }),
      ]),
    ),
  },
  { ref: 'GetEBSVolumeRecommendationsResponse' },
)

export type GetEBSVolumeRecommendationsResponse = Static<
  typeof GetEBSVolumeRecommendationsResponseSchema
>

export const VolumeArnsSchema = Type.Array(VolumeArnSchema, { ref: 'VolumeArns' })

export type VolumeArns = Static<typeof VolumeArnsSchema>

export const GetEBSVolumeRecommendationsRequestSchema = Type.Object(
  {
    volumeArns: Type.Optional(
      Type.Intersect([
        VolumeArnsSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the volumes for which to return recommendations.',
        }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description: 'The token to advance to the next page of volume recommendations.',
        }),
      ]),
    ),
    maxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({
          description:
            '<p>The maximum number of volume recommendations to return with a single request.</p> <p>To retrieve the remaining results, make another request with the returned <code>nextToken</code> value.</p>',
        }),
      ]),
    ),
    filters: Type.Optional(
      Type.Intersect([
        EBSFiltersSchema,
        Type.Any({
          description:
            'An array of objects to specify a filter that returns a more specific list of volume recommendations.',
        }),
      ]),
    ),
    accountIds: Type.Optional(
      Type.Intersect([
        AccountIdsSchema,
        Type.Any({
          description:
            '<p>The ID of the Amazon Web Services account for which to return volume recommendations.</p> <p>If your account is the management account of an organization, use this parameter to specify the member account for which you want to return volume recommendations.</p> <p>Only one account ID can be specified per request.</p>',
        }),
      ]),
    ),
  },
  { ref: 'GetEBSVolumeRecommendationsRequest' },
)

export type GetEBSVolumeRecommendationsRequest = Static<
  typeof GetEBSVolumeRecommendationsRequestSchema
>

export const InstanceArnSchema = Type.String({ ref: 'InstanceArn' })

export type InstanceArn = Static<typeof InstanceArnSchema>

export const InstanceNameSchema = Type.String({ ref: 'InstanceName' })

export type InstanceName = Static<typeof InstanceNameSchema>

export const CurrentInstanceTypeSchema = Type.String({ ref: 'CurrentInstanceType' })

export type CurrentInstanceType = Static<typeof CurrentInstanceTypeSchema>

export const InstanceRecommendationFindingReasonCodeSchema = Type.Union(
  [
    Type.Literal('CPUOverprovisioned'),
    Type.Literal('CPUUnderprovisioned'),
    Type.Literal('MemoryOverprovisioned'),
    Type.Literal('MemoryUnderprovisioned'),
    Type.Literal('EBSThroughputOverprovisioned'),
    Type.Literal('EBSThroughputUnderprovisioned'),
    Type.Literal('EBSIOPSOverprovisioned'),
    Type.Literal('EBSIOPSUnderprovisioned'),
    Type.Literal('NetworkBandwidthOverprovisioned'),
    Type.Literal('NetworkBandwidthUnderprovisioned'),
    Type.Literal('NetworkPPSOverprovisioned'),
    Type.Literal('NetworkPPSUnderprovisioned'),
    Type.Literal('DiskIOPSOverprovisioned'),
    Type.Literal('DiskIOPSUnderprovisioned'),
    Type.Literal('DiskThroughputOverprovisioned'),
    Type.Literal('DiskThroughputUnderprovisioned'),
  ],
  { ref: 'InstanceRecommendationFindingReasonCode' },
)

export type InstanceRecommendationFindingReasonCode = Static<
  typeof InstanceRecommendationFindingReasonCodeSchema
>

export const InstanceRecommendationFindingReasonCodesSchema = Type.Array(
  InstanceRecommendationFindingReasonCodeSchema,
  { ref: 'InstanceRecommendationFindingReasonCodes' },
)

export type InstanceRecommendationFindingReasonCodes = Static<
  typeof InstanceRecommendationFindingReasonCodesSchema
>

export const PlatformDifferenceSchema = Type.Union(
  [
    Type.Literal('Hypervisor'),
    Type.Literal('NetworkInterface'),
    Type.Literal('StorageInterface'),
    Type.Literal('InstanceStoreAvailability'),
    Type.Literal('VirtualizationType'),
    Type.Literal('Architecture'),
  ],
  { ref: 'PlatformDifference' },
)

export type PlatformDifference = Static<typeof PlatformDifferenceSchema>

export const PlatformDifferencesSchema = Type.Array(PlatformDifferenceSchema, {
  ref: 'PlatformDifferences',
})

export type PlatformDifferences = Static<typeof PlatformDifferencesSchema>

export const InstanceRecommendationOptionSchema = Type.Object(
  {
    instanceType: Type.Optional(
      Type.Intersect([
        InstanceTypeSchema,
        Type.Any({ description: 'The instance type of the instance recommendation.' }),
      ]),
    ),
    projectedUtilizationMetrics: Type.Optional(
      Type.Intersect([
        ProjectedUtilizationMetricsSchema,
        Type.Any({
          description:
            '<p>An array of objects that describe the projected utilization metrics of the instance recommendation option.</p> <note> <p>The <code>Cpu</code> and <code>Memory</code> metrics are the only projected utilization metrics returned. Additionally, the <code>Memory</code> metric is returned only for resources that have the unified CloudWatch agent installed on them. For more information, see <a href="https://docs.aws.amazon.com/compute-optimizer/latest/ug/metrics.html#cw-agent">Enabling Memory Utilization with the CloudWatch Agent</a>.</p> </note>',
        }),
      ]),
    ),
    platformDifferences: Type.Optional(
      Type.Intersect([
        PlatformDifferencesSchema,
        Type.Any({
          description:
            '<p>Describes the configuration differences between the current instance and the recommended instance type. You should consider the configuration differences before migrating your workloads from the current instance to the recommended instance type. The <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-instance-resize.html">Change the instance type guide for Linux</a> and <a href="https://docs.aws.amazon.com/AWSEC2/latest/WindowsGuide/ec2-instance-resize.html">Change the instance type guide for Windows</a> provide general guidance for getting started with an instance migration.</p> <p>Platform differences include:</p> <ul> <li> <p> <b> <code>Hypervisor</code> </b> — The hypervisor of the recommended instance type is different than that of the current instance. For example, the recommended instance type uses a Nitro hypervisor and the current instance uses a Xen hypervisor. The differences that you should consider between these hypervisors are covered in the <a href="http://aws.amazon.com/ec2/faqs/#Nitro_Hypervisor">Nitro Hypervisor</a> section of the Amazon EC2 frequently asked questions. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/instance-types.html#ec2-nitro-instances">Instances built on the Nitro System</a> in the <i>Amazon EC2 User Guide for Linux</i>, or <a href="https://docs.aws.amazon.com/AWSEC2/latest/WindowsGuide/instance-types.html#ec2-nitro-instances">Instances built on the Nitro System</a> in the <i>Amazon EC2 User Guide for Windows</i>.</p> </li> <li> <p> <b> <code>NetworkInterface</code> </b> — The network interface of the recommended instance type is different than that of the current instance. For example, the recommended instance type supports enhanced networking and the current instance might not. To enable enhanced networking for the recommended instance type, you must install the Elastic Network Adapter (ENA) driver or the Intel 82599 Virtual Function driver. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/instance-types.html#instance-networking-storage">Networking and storage features</a> and <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/enhanced-networking.html">Enhanced networking on Linux</a> in the <i>Amazon EC2 User Guide for Linux</i>, or <a href="https://docs.aws.amazon.com/AWSEC2/latest/WindowsGuide/instance-types.html#instance-networking-storage">Networking and storage features</a> and <a href="https://docs.aws.amazon.com/AWSEC2/latest/WindowsGuide/enhanced-networking.html">Enhanced networking on Windows</a> in the <i>Amazon EC2 User Guide for Windows</i>.</p> </li> <li> <p> <b> <code>StorageInterface</code> </b> — The storage interface of the recommended instance type is different than that of the current instance. For example, the recommended instance type uses an NVMe storage interface and the current instance does not. To access NVMe volumes for the recommended instance type, you will need to install or upgrade the NVMe driver. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/instance-types.html#instance-networking-storage">Networking and storage features</a> and <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/nvme-ebs-volumes.html">Amazon EBS and NVMe on Linux instances</a> in the <i>Amazon EC2 User Guide for Linux</i>, or <a href="https://docs.aws.amazon.com/AWSEC2/latest/WindowsGuide/instance-types.html#instance-networking-storage">Networking and storage features</a> and <a href="https://docs.aws.amazon.com/AWSEC2/latest/WindowsGuide/nvme-ebs-volumes.html">Amazon EBS and NVMe on Windows instances</a> in the <i>Amazon EC2 User Guide for Windows</i>.</p> </li> <li> <p> <b> <code>InstanceStoreAvailability</code> </b> — The recommended instance type does not support instance store volumes and the current instance does. Before migrating, you might need to back up the data on your instance store volumes if you want to preserve them. For more information, see <a href="https://aws.amazon.com/premiumsupport/knowledge-center/back-up-instance-store-ebs/">How do I back up an instance store volume on my Amazon EC2 instance to Amazon EBS?</a> in the <i>Amazon Web Services Premium Support Knowledge Base</i>. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/instance-types.html#instance-networking-storage">Networking and storage features</a> and <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/InstanceStorage.html">Amazon EC2 instance store</a> in the <i>Amazon EC2 User Guide for Linux</i>, or see <a href="https://docs.aws.amazon.com/AWSEC2/latest/WindowsGuide/instance-types.html#instance-networking-storage">Networking and storage features</a> and <a href="https://docs.aws.amazon.com/AWSEC2/latest/WindowsGuide/InstanceStorage.html">Amazon EC2 instance store</a> in the <i>Amazon EC2 User Guide for Windows</i>.</p> </li> <li> <p> <b> <code>VirtualizationType</code> </b> — The recommended instance type uses the hardware virtual machine (HVM) virtualization type and the current instance uses the paravirtual (PV) virtualization type. For more information about the differences between these virtualization types, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/virtualization_types.html">Linux AMI virtualization types</a> in the <i>Amazon EC2 User Guide for Linux</i>, or <a href="https://docs.aws.amazon.com/AWSEC2/latest/WindowsGuide/windows-ami-version-history.html#virtualization-types">Windows AMI virtualization types</a> in the <i>Amazon EC2 User Guide for Windows</i>.</p> </li> <li> <p> <b> <code>Architecture</code> </b> — The CPU architecture between the recommended instance type and the current instance is different. For example, the recommended instance type might use an Arm CPU architecture and the current instance type might use a different one, such as x86. Before migrating, you should consider recompiling the software on your instance for the new architecture. Alternatively, you might switch to an Amazon Machine Image (AMI) that supports the new architecture. For more information about the CPU architecture for each instance type, see <a href="http://aws.amazon.com/ec2/instance-types/">Amazon EC2 Instance Types</a>.</p> </li> </ul>',
        }),
      ]),
    ),
    performanceRisk: Type.Optional(
      Type.Intersect([
        PerformanceRiskSchema,
        Type.Any({
          description:
            '<p>The performance risk of the instance recommendation option.</p> <p>Performance risk indicates the likelihood of the recommended instance type not meeting the resource needs of your workload. Compute Optimizer calculates an individual performance risk score for each specification of the recommended instance, including CPU, memory, EBS throughput, EBS IOPS, disk throughput, disk IOPS, network throughput, and network PPS. The performance risk of the recommended instance is calculated as the maximum performance risk score across the analyzed resource specifications.</p> <p>The value ranges from <code>0</code> - <code>4</code>, with <code>0</code> meaning that the recommended resource is predicted to always provide enough hardware capability. The higher the performance risk is, the more likely you should validate whether the recommendation will meet the performance requirements of your workload before migrating your resource.</p>',
        }),
      ]),
    ),
    rank: Type.Optional(
      Type.Intersect([
        RankSchema,
        Type.Any({
          description:
            '<p>The rank of the instance recommendation option.</p> <p>The top recommendation option is ranked as <code>1</code>.</p>',
        }),
      ]),
    ),
    savingsOpportunity: Type.Optional(
      Type.Intersect([
        SavingsOpportunitySchema,
        Type.Any({
          description:
            'An object that describes the savings opportunity for the instance recommendation option. Savings opportunity includes the estimated monthly savings amount and percentage.',
        }),
      ]),
    ),
    migrationEffort: Type.Optional(
      Type.Intersect([
        MigrationEffortSchema,
        Type.Any({
          description:
            "<p>The level of effort required to migrate from the current instance type to the recommended instance type.</p> <p>For example, the migration effort is <code>Low</code> if Amazon EMR is the inferred workload type and an Amazon Web Services Graviton instance type is recommended. The migration effort is <code>Medium</code> if a workload type couldn't be inferred but an Amazon Web Services Graviton instance type is recommended. The migration effort is <code>VeryLow</code> if both the current and recommended instance types are of the same CPU architecture.</p>",
        }),
      ]),
    ),
  },
  {
    ref: 'InstanceRecommendationOption',
    description: 'Describes a recommendation option for an Amazon EC2 instance.',
  },
)

export type InstanceRecommendationOption = Static<typeof InstanceRecommendationOptionSchema>

export const RecommendationOptionsSchema = Type.Array(InstanceRecommendationOptionSchema, {
  ref: 'RecommendationOptions',
})

export type RecommendationOptions = Static<typeof RecommendationOptionsSchema>

export const RecommendationSourceArnSchema = Type.String({ ref: 'RecommendationSourceArn' })

export type RecommendationSourceArn = Static<typeof RecommendationSourceArnSchema>

export const RecommendationSourceTypeSchema = Type.Union(
  [
    Type.Literal('Ec2Instance'),
    Type.Literal('AutoScalingGroup'),
    Type.Literal('EbsVolume'),
    Type.Literal('LambdaFunction'),
    Type.Literal('EcsService'),
  ],
  { ref: 'RecommendationSourceType' },
)

export type RecommendationSourceType = Static<typeof RecommendationSourceTypeSchema>

export const RecommendationSourceSchema = Type.Object(
  {
    recommendationSourceArn: Type.Optional(
      Type.Intersect([
        RecommendationSourceArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the recommendation source.' }),
      ]),
    ),
    recommendationSourceType: Type.Optional(
      Type.Intersect([
        RecommendationSourceTypeSchema,
        Type.Any({ description: 'The resource type of the recommendation source.' }),
      ]),
    ),
  },
  {
    ref: 'RecommendationSource',
    description:
      'Describes the source of a recommendation, such as an Amazon EC2 instance or Auto Scaling group.',
  },
)

export type RecommendationSource = Static<typeof RecommendationSourceSchema>

export const RecommendationSourcesSchema = Type.Array(RecommendationSourceSchema, {
  ref: 'RecommendationSources',
})

export type RecommendationSources = Static<typeof RecommendationSourcesSchema>

export const InstanceStateSchema = Type.Union(
  [
    Type.Literal('pending'),
    Type.Literal('running'),
    Type.Literal('shutting-down'),
    Type.Literal('terminated'),
    Type.Literal('stopping'),
    Type.Literal('stopped'),
  ],
  { ref: 'InstanceState' },
)

export type InstanceState = Static<typeof InstanceStateSchema>

export const InstanceRecommendationSchema = Type.Object(
  {
    instanceArn: Type.Optional(
      Type.Intersect([
        InstanceArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the current instance.' }),
      ]),
    ),
    accountId: Type.Optional(
      Type.Intersect([
        AccountIdSchema,
        Type.Any({ description: 'The Amazon Web Services account ID of the instance.' }),
      ]),
    ),
    instanceName: Type.Optional(
      Type.Intersect([
        InstanceNameSchema,
        Type.Any({ description: 'The name of the current instance.' }),
      ]),
    ),
    currentInstanceType: Type.Optional(
      Type.Intersect([
        CurrentInstanceTypeSchema,
        Type.Any({ description: 'The instance type of the current instance.' }),
      ]),
    ),
    finding: Type.Optional(
      Type.Intersect([
        FindingSchema,
        Type.Any({
          description:
            '<p>The finding classification of the instance.</p> <p>Findings for instances include:</p> <ul> <li> <p> <b> <code>Underprovisioned</code> </b>—An instance is considered under-provisioned when at least one specification of your instance, such as CPU, memory, or network, does not meet the performance requirements of your workload. Under-provisioned instances may lead to poor application performance.</p> </li> <li> <p> <b> <code>Overprovisioned</code> </b>—An instance is considered over-provisioned when at least one specification of your instance, such as CPU, memory, or network, can be sized down while still meeting the performance requirements of your workload, and no specification is under-provisioned. Over-provisioned instances may lead to unnecessary infrastructure cost.</p> </li> <li> <p> <b> <code>Optimized</code> </b>—An instance is considered optimized when all specifications of your instance, such as CPU, memory, and network, meet the performance requirements of your workload and is not over provisioned. For optimized resources, Compute Optimizer might recommend a new generation instance type.</p> </li> </ul>',
        }),
      ]),
    ),
    findingReasonCodes: Type.Optional(
      Type.Intersect([
        InstanceRecommendationFindingReasonCodesSchema,
        Type.Any({
          description:
            "<p>The reason for the finding classification of the instance.</p> <p>Finding reason codes for instances include:</p> <ul> <li> <p> <b> <code>CPUOverprovisioned</code> </b> — The instance’s CPU configuration can be sized down while still meeting the performance requirements of your workload. This is identified by analyzing the <code>CPUUtilization</code> metric of the current instance during the look-back period.</p> </li> <li> <p> <b> <code>CPUUnderprovisioned</code> </b> — The instance’s CPU configuration doesn't meet the performance requirements of your workload and there is an alternative instance type that provides better CPU performance. This is identified by analyzing the <code>CPUUtilization</code> metric of the current instance during the look-back period.</p> </li> <li> <p> <b> <code>MemoryOverprovisioned</code> </b> — The instance’s memory configuration can be sized down while still meeting the performance requirements of your workload. This is identified by analyzing the memory utilization metric of the current instance during the look-back period.</p> </li> <li> <p> <b> <code>MemoryUnderprovisioned</code> </b> — The instance’s memory configuration doesn't meet the performance requirements of your workload and there is an alternative instance type that provides better memory performance. This is identified by analyzing the memory utilization metric of the current instance during the look-back period.</p> <note> <p>Memory utilization is analyzed only for resources that have the unified CloudWatch agent installed on them. For more information, see <a href=\"https://docs.aws.amazon.com/compute-optimizer/latest/ug/metrics.html#cw-agent\">Enabling memory utilization with the Amazon CloudWatch Agent</a> in the <i>Compute Optimizer User Guide</i>. On Linux instances, Compute Optimizer analyses the <code>mem_used_percent</code> metric in the <code>CWAgent</code> namespace, or the legacy <code>MemoryUtilization</code> metric in the <code>System/Linux</code> namespace. On Windows instances, Compute Optimizer analyses the <code>Memory % Committed Bytes In Use</code> metric in the <code>CWAgent</code> namespace.</p> </note> </li> <li> <p> <b> <code>EBSThroughputOverprovisioned</code> </b> — The instance’s EBS throughput configuration can be sized down while still meeting the performance requirements of your workload. This is identified by analyzing the <code>VolumeReadBytes</code> and <code>VolumeWriteBytes</code> metrics of EBS volumes attached to the current instance during the look-back period.</p> </li> <li> <p> <b> <code>EBSThroughputUnderprovisioned</code> </b> — The instance’s EBS throughput configuration doesn't meet the performance requirements of your workload and there is an alternative instance type that provides better EBS throughput performance. This is identified by analyzing the <code>VolumeReadBytes</code> and <code>VolumeWriteBytes</code>&gt; metrics of EBS volumes attached to the current instance during the look-back period.</p> </li> <li> <p> <b> <code>EBSIOPSOverprovisioned</code> </b> — The instance’s EBS IOPS configuration can be sized down while still meeting the performance requirements of your workload. This is identified by analyzing the <code>VolumeReadOps</code> and <code>VolumeWriteOps</code> metric of EBS volumes attached to the current instance during the look-back period.</p> </li> <li> <p> <b> <code>EBSIOPSUnderprovisioned</code> </b> — The instance’s EBS IOPS configuration doesn't meet the performance requirements of your workload and there is an alternative instance type that provides better EBS IOPS performance. This is identified by analyzing the <code>VolumeReadOps</code> and <code>VolumeWriteOps</code> metric of EBS volumes attached to the current instance during the look-back period.</p> </li> <li> <p> <b> <code>NetworkBandwidthOverprovisioned</code> </b> — The instance’s network bandwidth configuration can be sized down while still meeting the performance requirements of your workload. This is identified by analyzing the <code>NetworkIn</code> and <code>NetworkOut</code> metrics of the current instance during the look-back period.</p> </li> <li> <p> <b> <code>NetworkBandwidthUnderprovisioned</code> </b> — The instance’s network bandwidth configuration doesn't meet the performance requirements of your workload and there is an alternative instance type that provides better network bandwidth performance. This is identified by analyzing the <code>NetworkIn</code> and <code>NetworkOut</code> metrics of the current instance during the look-back period. This finding reason happens when the <code>NetworkIn</code> or <code>NetworkOut</code> performance of an instance is impacted.</p> </li> <li> <p> <b> <code>NetworkPPSOverprovisioned</code> </b> — The instance’s network PPS (packets per second) configuration can be sized down while still meeting the performance requirements of your workload. This is identified by analyzing the <code>NetworkPacketsIn</code> and <code>NetworkPacketsIn</code> metrics of the current instance during the look-back period.</p> </li> <li> <p> <b> <code>NetworkPPSUnderprovisioned</code> </b> — The instance’s network PPS (packets per second) configuration doesn't meet the performance requirements of your workload and there is an alternative instance type that provides better network PPS performance. This is identified by analyzing the <code>NetworkPacketsIn</code> and <code>NetworkPacketsIn</code> metrics of the current instance during the look-back period.</p> </li> <li> <p> <b> <code>DiskIOPSOverprovisioned</code> </b> — The instance’s disk IOPS configuration can be sized down while still meeting the performance requirements of your workload. This is identified by analyzing the <code>DiskReadOps</code> and <code>DiskWriteOps</code> metrics of the current instance during the look-back period.</p> </li> <li> <p> <b> <code>DiskIOPSUnderprovisioned</code> </b> — The instance’s disk IOPS configuration doesn't meet the performance requirements of your workload and there is an alternative instance type that provides better disk IOPS performance. This is identified by analyzing the <code>DiskReadOps</code> and <code>DiskWriteOps</code> metrics of the current instance during the look-back period.</p> </li> <li> <p> <b> <code>DiskThroughputOverprovisioned</code> </b> — The instance’s disk throughput configuration can be sized down while still meeting the performance requirements of your workload. This is identified by analyzing the <code>DiskReadBytes</code> and <code>DiskWriteBytes</code> metrics of the current instance during the look-back period.</p> </li> <li> <p> <b> <code>DiskThroughputUnderprovisioned</code> </b> — The instance’s disk throughput configuration doesn't meet the performance requirements of your workload and there is an alternative instance type that provides better disk throughput performance. This is identified by analyzing the <code>DiskReadBytes</code> and <code>DiskWriteBytes</code> metrics of the current instance during the look-back period.</p> </li> </ul> <note> <p>For more information about instance metrics, see <a href=\"https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/viewing_metrics_with_cloudwatch.html\">List the available CloudWatch metrics for your instances</a> in the <i>Amazon Elastic Compute Cloud User Guide</i>. For more information about EBS volume metrics, see <a href=\"https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/using_cloudwatch_ebs.html\">Amazon CloudWatch metrics for Amazon EBS</a> in the <i>Amazon Elastic Compute Cloud User Guide</i>.</p> </note>",
        }),
      ]),
    ),
    utilizationMetrics: Type.Optional(
      Type.Intersect([
        UtilizationMetricsSchema,
        Type.Any({
          description: 'An array of objects that describe the utilization metrics of the instance.',
        }),
      ]),
    ),
    lookBackPeriodInDays: Type.Optional(
      Type.Intersect([
        LookBackPeriodInDaysSchema,
        Type.Any({
          description:
            'The number of days for which utilization metrics were analyzed for the instance.',
        }),
      ]),
    ),
    recommendationOptions: Type.Optional(
      Type.Intersect([
        RecommendationOptionsSchema,
        Type.Any({
          description:
            'An array of objects that describe the recommendation options for the instance.',
        }),
      ]),
    ),
    recommendationSources: Type.Optional(
      Type.Intersect([
        RecommendationSourcesSchema,
        Type.Any({
          description:
            'An array of objects that describe the source resource of the recommendation.',
        }),
      ]),
    ),
    lastRefreshTimestamp: Type.Optional(
      Type.Intersect([
        LastRefreshTimestampSchema,
        Type.Any({
          description: 'The timestamp of when the instance recommendation was last generated.',
        }),
      ]),
    ),
    currentPerformanceRisk: Type.Optional(
      Type.Intersect([
        CurrentPerformanceRiskSchema,
        Type.Any({
          description:
            'The risk of the current instance not meeting the performance needs of its workloads. The higher the risk, the more likely the current instance cannot meet the performance requirements of its workload.',
        }),
      ]),
    ),
    effectiveRecommendationPreferences: Type.Optional(
      Type.Intersect([
        EffectiveRecommendationPreferencesSchema,
        Type.Any({
          description:
            'An object that describes the effective recommendation preferences for the instance.',
        }),
      ]),
    ),
    inferredWorkloadTypes: Type.Optional(
      Type.Intersect([
        InferredWorkloadTypesSchema,
        Type.Any({
          description:
            '<p>The applications that might be running on the instance as inferred by Compute Optimizer.</p> <p>Compute Optimizer can infer if one of the following applications might be running on the instance:</p> <ul> <li> <p> <code>AmazonEmr</code> - Infers that Amazon EMR might be running on the instance.</p> </li> <li> <p> <code>ApacheCassandra</code> - Infers that Apache Cassandra might be running on the instance.</p> </li> <li> <p> <code>ApacheHadoop</code> - Infers that Apache Hadoop might be running on the instance.</p> </li> <li> <p> <code>Memcached</code> - Infers that Memcached might be running on the instance.</p> </li> <li> <p> <code>NGINX</code> - Infers that NGINX might be running on the instance.</p> </li> <li> <p> <code>PostgreSql</code> - Infers that PostgreSQL might be running on the instance.</p> </li> <li> <p> <code>Redis</code> - Infers that Redis might be running on the instance.</p> </li> <li> <p> <code>Kafka</code> - Infers that Kafka might be running on the instance.</p> </li> </ul>',
        }),
      ]),
    ),
    instanceState: Type.Optional(
      Type.Intersect([
        InstanceStateSchema,
        Type.Any({
          description: ' The state of the instance when the recommendation was generated. ',
        }),
      ]),
    ),
  },
  {
    ref: 'InstanceRecommendation',
    description: 'Describes an Amazon EC2 instance recommendation.',
  },
)

export type InstanceRecommendation = Static<typeof InstanceRecommendationSchema>

export const InstanceRecommendationsSchema = Type.Array(InstanceRecommendationSchema, {
  ref: 'InstanceRecommendations',
})

export type InstanceRecommendations = Static<typeof InstanceRecommendationsSchema>

export const GetEC2InstanceRecommendationsResponseSchema = Type.Object(
  {
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            '<p>The token to use to advance to the next page of instance recommendations.</p> <p>This value is null when there are no more pages of instance recommendations to return.</p>',
        }),
      ]),
    ),
    instanceRecommendations: Type.Optional(
      Type.Intersect([
        InstanceRecommendationsSchema,
        Type.Any({ description: 'An array of objects that describe instance recommendations.' }),
      ]),
    ),
    errors: Type.Optional(
      Type.Intersect([
        GetRecommendationErrorsSchema,
        Type.Any({
          description:
            '<p>An array of objects that describe errors of the request.</p> <p>For example, an error is returned if you request recommendations for an instance of an unsupported instance family.</p>',
        }),
      ]),
    ),
  },
  { ref: 'GetEC2InstanceRecommendationsResponse' },
)

export type GetEC2InstanceRecommendationsResponse = Static<
  typeof GetEC2InstanceRecommendationsResponseSchema
>

export const InstanceArnsSchema = Type.Array(InstanceArnSchema, { ref: 'InstanceArns' })

export type InstanceArns = Static<typeof InstanceArnsSchema>

export const GetEC2InstanceRecommendationsRequestSchema = Type.Object(
  {
    instanceArns: Type.Optional(
      Type.Intersect([
        InstanceArnsSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the instances for which to return recommendations.',
        }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description: 'The token to advance to the next page of instance recommendations.',
        }),
      ]),
    ),
    maxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({
          description:
            '<p>The maximum number of instance recommendations to return with a single request.</p> <p>To retrieve the remaining results, make another request with the returned <code>nextToken</code> value.</p>',
        }),
      ]),
    ),
    filters: Type.Optional(
      Type.Intersect([
        FiltersSchema,
        Type.Any({
          description:
            'An array of objects to specify a filter that returns a more specific list of instance recommendations.',
        }),
      ]),
    ),
    accountIds: Type.Optional(
      Type.Intersect([
        AccountIdsSchema,
        Type.Any({
          description:
            '<p>The ID of the Amazon Web Services account for which to return instance recommendations.</p> <p>If your account is the management account of an organization, use this parameter to specify the member account for which you want to return instance recommendations.</p> <p>Only one account ID can be specified per request.</p>',
        }),
      ]),
    ),
    recommendationPreferences: Type.Optional(
      Type.Intersect([
        RecommendationPreferencesSchema,
        Type.Any({
          description:
            'An object to specify the preferences for the Amazon EC2 instance recommendations to return in the response.',
        }),
      ]),
    ),
  },
  { ref: 'GetEC2InstanceRecommendationsRequest' },
)

export type GetEC2InstanceRecommendationsRequest = Static<
  typeof GetEC2InstanceRecommendationsRequestSchema
>

export const RecommendedInstanceTypeSchema = Type.String({ ref: 'RecommendedInstanceType' })

export type RecommendedInstanceType = Static<typeof RecommendedInstanceTypeSchema>

export const TimestampSchema = Type.String({ ref: 'Timestamp', format: 'date-time' })

export type Timestamp = Static<typeof TimestampSchema>

export const TimestampsSchema = Type.Array(TimestampSchema, { ref: 'Timestamps' })

export type Timestamps = Static<typeof TimestampsSchema>

export const MetricValuesSchema = Type.Array(MetricValueSchema, { ref: 'MetricValues' })

export type MetricValues = Static<typeof MetricValuesSchema>

export const ProjectedMetricSchema = Type.Object(
  {
    name: Type.Optional(
      Type.Intersect([
        MetricNameSchema,
        Type.Any({
          description:
            '<p>The name of the projected utilization metric.</p> <p>The following projected utilization metrics are returned:</p> <ul> <li> <p> <code>Cpu</code> - The projected percentage of allocated EC2 compute units that would be in use on the recommendation option had you used that resource during the analyzed period. This metric identifies the processing power required to run an application on the recommendation option.</p> <p>Depending on the instance type, tools in your operating system can show a lower percentage than CloudWatch when the instance is not allocated a full processor core.</p> <p>Units: Percent</p> </li> <li> <p> <code>Memory</code> - The percentage of memory that would be in use on the recommendation option had you used that resource during the analyzed period. This metric identifies the amount of memory required to run an application on the recommendation option.</p> <p>Units: Percent</p> <note> <p>The <code>Memory</code> metric is returned only for resources that have the unified CloudWatch agent installed on them. For more information, see <a href="https://docs.aws.amazon.com/compute-optimizer/latest/ug/metrics.html#cw-agent">Enabling Memory Utilization with the CloudWatch Agent</a>.</p> </note> </li> </ul>',
        }),
      ]),
    ),
    timestamps: Type.Optional(
      Type.Intersect([
        TimestampsSchema,
        Type.Any({ description: 'The timestamps of the projected utilization metric.' }),
      ]),
    ),
    values: Type.Optional(
      Type.Intersect([
        MetricValuesSchema,
        Type.Any({ description: 'The values of the projected utilization metrics.' }),
      ]),
    ),
  },
  {
    ref: 'ProjectedMetric',
    description:
      '<p>Describes a projected utilization metric of a recommendation option, such as an Amazon EC2 instance. This represents the projected utilization of a recommendation option had you used that resource during the analyzed period.</p> <p>Compare the utilization metric data of your resource against its projected utilization metric data to determine the performance difference between your current resource and the recommended option.</p> <note> <p>The <code>Cpu</code> and <code>Memory</code> metrics are the only projected utilization metrics returned when you run the <a>GetEC2RecommendationProjectedMetrics</a> action. Additionally, the <code>Memory</code> metric is returned only for resources that have the unified CloudWatch agent installed on them. For more information, see <a href="https://docs.aws.amazon.com/compute-optimizer/latest/ug/metrics.html#cw-agent">Enabling Memory Utilization with the CloudWatch Agent</a>.</p> </note>',
  },
)

export type ProjectedMetric = Static<typeof ProjectedMetricSchema>

export const ProjectedMetricsSchema = Type.Array(ProjectedMetricSchema, { ref: 'ProjectedMetrics' })

export type ProjectedMetrics = Static<typeof ProjectedMetricsSchema>

export const RecommendedOptionProjectedMetricSchema = Type.Object(
  {
    recommendedInstanceType: Type.Optional(
      Type.Intersect([
        RecommendedInstanceTypeSchema,
        Type.Any({ description: 'The recommended instance type.' }),
      ]),
    ),
    rank: Type.Optional(
      Type.Intersect([
        RankSchema,
        Type.Any({
          description:
            '<p>The rank of the recommendation option projected metric.</p> <p>The top recommendation option is ranked as <code>1</code>.</p> <p>The projected metric rank correlates to the recommendation option rank. For example, the projected metric ranked as <code>1</code> is related to the recommendation option that is also ranked as <code>1</code> in the same response.</p>',
        }),
      ]),
    ),
    projectedMetrics: Type.Optional(
      Type.Intersect([
        ProjectedMetricsSchema,
        Type.Any({
          description: 'An array of objects that describe a projected utilization metric.',
        }),
      ]),
    ),
  },
  {
    ref: 'RecommendedOptionProjectedMetric',
    description:
      '<p>Describes a projected utilization metric of a recommendation option.</p> <note> <p>The <code>Cpu</code> and <code>Memory</code> metrics are the only projected utilization metrics returned when you run the <a>GetEC2RecommendationProjectedMetrics</a> action. Additionally, the <code>Memory</code> metric is returned only for resources that have the unified CloudWatch agent installed on them. For more information, see <a href="https://docs.aws.amazon.com/compute-optimizer/latest/ug/metrics.html#cw-agent">Enabling Memory Utilization with the CloudWatch Agent</a>.</p> </note>',
  },
)

export type RecommendedOptionProjectedMetric = Static<typeof RecommendedOptionProjectedMetricSchema>

export const RecommendedOptionProjectedMetricsSchema = Type.Array(
  RecommendedOptionProjectedMetricSchema,
  { ref: 'RecommendedOptionProjectedMetrics' },
)

export type RecommendedOptionProjectedMetrics = Static<
  typeof RecommendedOptionProjectedMetricsSchema
>

export const GetEC2RecommendationProjectedMetricsResponseSchema = Type.Object(
  {
    recommendedOptionProjectedMetrics: Type.Optional(
      Type.Intersect([
        RecommendedOptionProjectedMetricsSchema,
        Type.Any({ description: 'An array of objects that describes projected metrics.' }),
      ]),
    ),
  },
  { ref: 'GetEC2RecommendationProjectedMetricsResponse' },
)

export type GetEC2RecommendationProjectedMetricsResponse = Static<
  typeof GetEC2RecommendationProjectedMetricsResponseSchema
>

export const PeriodSchema = Type.Integer({ ref: 'Period' })

export type Period = Static<typeof PeriodSchema>

export const GetEC2RecommendationProjectedMetricsRequestSchema = Type.Object(
  {
    instanceArn: Type.Intersect([
      InstanceArnSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the instances for which to return recommendation projected metrics.',
      }),
    ]),
    stat: Type.Intersect([
      MetricStatisticSchema,
      Type.Any({ description: 'The statistic of the projected metrics.' }),
    ]),
    period: Type.Intersect([
      PeriodSchema,
      Type.Any({
        description: 'The granularity, in seconds, of the projected metrics data points.',
      }),
    ]),
    startTime: Type.Intersect([
      TimestampSchema,
      Type.Any({
        description: 'The timestamp of the first projected metrics data point to return.',
      }),
    ]),
    endTime: Type.Intersect([
      TimestampSchema,
      Type.Any({
        description: 'The timestamp of the last projected metrics data point to return.',
      }),
    ]),
    recommendationPreferences: Type.Optional(
      Type.Intersect([
        RecommendationPreferencesSchema,
        Type.Any({
          description:
            'An object to specify the preferences for the Amazon EC2 recommendation projected metrics to return in the response.',
        }),
      ]),
    ),
  },
  { ref: 'GetEC2RecommendationProjectedMetricsRequest' },
)

export type GetEC2RecommendationProjectedMetricsRequest = Static<
  typeof GetEC2RecommendationProjectedMetricsRequestSchema
>

export const CpuSizeSchema = Type.Integer({ ref: 'CpuSize' })

export type CpuSize = Static<typeof CpuSizeSchema>

export const MemorySizeSchema = Type.Integer({ ref: 'MemorySize' })

export type MemorySize = Static<typeof MemorySizeSchema>

export const ECSServiceMetricNameSchema = Type.Union(
  [Type.Literal('Cpu'), Type.Literal('Memory')],
  { ref: 'ECSServiceMetricName' },
)

export type ECSServiceMetricName = Static<typeof ECSServiceMetricNameSchema>

export const ECSServiceProjectedMetricSchema = Type.Object(
  {
    name: Type.Optional(
      Type.Intersect([
        ECSServiceMetricNameSchema,
        Type.Any({
          description:
            "<p> The name of the projected metric. </p> <p>The following metrics are available:</p> <ul> <li> <p> <code>Cpu</code> — The percentage of allocated compute units that are currently in use on the service tasks.</p> </li> <li> <p> <code>Memory</code> — The percentage of memory that's currently in use on the service tasks.</p> </li> </ul>",
        }),
      ]),
    ),
    timestamps: Type.Optional(
      Type.Intersect([
        TimestampsSchema,
        Type.Any({ description: ' The timestamps of the projected metric. ' }),
      ]),
    ),
    upperBoundValues: Type.Optional(
      Type.Intersect([
        MetricValuesSchema,
        Type.Any({ description: ' The upper bound values for the projected metric. ' }),
      ]),
    ),
    lowerBoundValues: Type.Optional(
      Type.Intersect([
        MetricValuesSchema,
        Type.Any({ description: ' The lower bound values for the projected metric. ' }),
      ]),
    ),
  },
  {
    ref: 'ECSServiceProjectedMetric',
    description:
      '<p> Describes the projected metrics of an Amazon ECS service recommendation option. </p> <p>To determine the performance difference between your current Amazon ECS service and the recommended option, compare the metric data of your service against its projected metric data.</p>',
  },
)

export type ECSServiceProjectedMetric = Static<typeof ECSServiceProjectedMetricSchema>

export const ECSServiceProjectedMetricsSchema = Type.Array(ECSServiceProjectedMetricSchema, {
  ref: 'ECSServiceProjectedMetrics',
})

export type ECSServiceProjectedMetrics = Static<typeof ECSServiceProjectedMetricsSchema>

export const ECSServiceRecommendedOptionProjectedMetricSchema = Type.Object(
  {
    recommendedCpuUnits: Type.Optional(
      Type.Intersect([
        CpuSizeSchema,
        Type.Any({ description: ' The recommended CPU size for the Amazon ECS service. ' }),
      ]),
    ),
    recommendedMemorySize: Type.Optional(
      Type.Intersect([
        MemorySizeSchema,
        Type.Any({ description: ' The recommended memory size for the Amazon ECS service. ' }),
      ]),
    ),
    projectedMetrics: Type.Optional(
      Type.Intersect([
        ECSServiceProjectedMetricsSchema,
        Type.Any({ description: ' An array of objects that describe the projected metric. ' }),
      ]),
    ),
  },
  {
    ref: 'ECSServiceRecommendedOptionProjectedMetric',
    description:
      '<p> Describes the projected metrics of an Amazon ECS service recommendation option. </p> <p>To determine the performance difference between your current Amazon ECS service and the recommended option, compare the metric data of your service against its projected metric data.</p>',
  },
)

export type ECSServiceRecommendedOptionProjectedMetric = Static<
  typeof ECSServiceRecommendedOptionProjectedMetricSchema
>

export const ECSServiceRecommendedOptionProjectedMetricsSchema = Type.Array(
  ECSServiceRecommendedOptionProjectedMetricSchema,
  { ref: 'ECSServiceRecommendedOptionProjectedMetrics' },
)

export type ECSServiceRecommendedOptionProjectedMetrics = Static<
  typeof ECSServiceRecommendedOptionProjectedMetricsSchema
>

export const GetECSServiceRecommendationProjectedMetricsResponseSchema = Type.Object(
  {
    recommendedOptionProjectedMetrics: Type.Optional(
      Type.Intersect([
        ECSServiceRecommendedOptionProjectedMetricsSchema,
        Type.Any({ description: ' An array of objects that describes the projected metrics. ' }),
      ]),
    ),
  },
  { ref: 'GetECSServiceRecommendationProjectedMetricsResponse' },
)

export type GetECSServiceRecommendationProjectedMetricsResponse = Static<
  typeof GetECSServiceRecommendationProjectedMetricsResponseSchema
>

export const ServiceArnSchema = Type.String({ ref: 'ServiceArn' })

export type ServiceArn = Static<typeof ServiceArnSchema>

export const GetECSServiceRecommendationProjectedMetricsRequestSchema = Type.Object(
  {
    serviceArn: Type.Intersect([
      ServiceArnSchema,
      Type.Any({
        description:
          '<p> The ARN that identifies the Amazon ECS service. </p> <p> The following is the format of the ARN: </p> <p> <code>arn:aws:ecs:region:aws_account_id:service/cluster-name/service-name</code> </p>',
      }),
    ]),
    stat: Type.Intersect([
      MetricStatisticSchema,
      Type.Any({ description: ' The statistic of the projected metrics. ' }),
    ]),
    period: Type.Intersect([
      PeriodSchema,
      Type.Any({
        description: ' The granularity, in seconds, of the projected metrics data points. ',
      }),
    ]),
    startTime: Type.Intersect([
      TimestampSchema,
      Type.Any({
        description: ' The timestamp of the first projected metrics data point to return. ',
      }),
    ]),
    endTime: Type.Intersect([
      TimestampSchema,
      Type.Any({
        description: ' The timestamp of the last projected metrics data point to return. ',
      }),
    ]),
  },
  { ref: 'GetECSServiceRecommendationProjectedMetricsRequest' },
)

export type GetECSServiceRecommendationProjectedMetricsRequest = Static<
  typeof GetECSServiceRecommendationProjectedMetricsRequestSchema
>

export const NullableMemorySchema = Type.Integer({ ref: 'NullableMemory' })

export type NullableMemory = Static<typeof NullableMemorySchema>

export const NullableCpuSchema = Type.Integer({ ref: 'NullableCpu' })

export type NullableCpu = Static<typeof NullableCpuSchema>

export const ContainerNameSchema = Type.String({ ref: 'ContainerName' })

export type ContainerName = Static<typeof ContainerNameSchema>

export const NullableMemoryReservationSchema = Type.Integer({ ref: 'NullableMemoryReservation' })

export type NullableMemoryReservation = Static<typeof NullableMemoryReservationSchema>

export const MemorySizeConfigurationSchema = Type.Object(
  {
    memory: Type.Optional(
      Type.Intersect([
        NullableMemorySchema,
        Type.Any({ description: ' The amount of memory in the container. ' }),
      ]),
    ),
    memoryReservation: Type.Optional(
      Type.Intersect([
        NullableMemoryReservationSchema,
        Type.Any({ description: ' The limit of memory reserve for the container. ' }),
      ]),
    ),
  },
  {
    ref: 'MemorySizeConfiguration',
    description: ' The memory size configurations of a container. ',
  },
)

export type MemorySizeConfiguration = Static<typeof MemorySizeConfigurationSchema>

export const ContainerConfigurationSchema = Type.Object(
  {
    containerName: Type.Optional(
      Type.Intersect([
        ContainerNameSchema,
        Type.Any({ description: ' The name of the container. ' }),
      ]),
    ),
    memorySizeConfiguration: Type.Optional(
      Type.Intersect([
        MemorySizeConfigurationSchema,
        Type.Any({ description: ' The memory size configurations for the container. ' }),
      ]),
    ),
    cpu: Type.Optional(
      Type.Intersect([
        NullableCpuSchema,
        Type.Any({ description: ' The number of CPU units reserved for the container. ' }),
      ]),
    ),
  },
  {
    ref: 'ContainerConfiguration',
    description:
      ' Describes the container configurations within the tasks of your Amazon ECS service. ',
  },
)

export type ContainerConfiguration = Static<typeof ContainerConfigurationSchema>

export const ContainerConfigurationsSchema = Type.Array(ContainerConfigurationSchema, {
  ref: 'ContainerConfigurations',
})

export type ContainerConfigurations = Static<typeof ContainerConfigurationsSchema>

export const AutoScalingConfigurationSchema = Type.Union(
  [Type.Literal('TargetTrackingScalingCpu'), Type.Literal('TargetTrackingScalingMemory')],
  { ref: 'AutoScalingConfiguration' },
)

export type AutoScalingConfiguration = Static<typeof AutoScalingConfigurationSchema>

export const TaskDefinitionArnSchema = Type.String({ ref: 'TaskDefinitionArn' })

export type TaskDefinitionArn = Static<typeof TaskDefinitionArnSchema>

export const ServiceConfigurationSchema = Type.Object(
  {
    memory: Type.Optional(
      Type.Intersect([
        NullableMemorySchema,
        Type.Any({
          description: ' The amount of memory used by the tasks in the Amazon ECS service. ',
        }),
      ]),
    ),
    cpu: Type.Optional(
      Type.Intersect([
        NullableCpuSchema,
        Type.Any({
          description: ' The number of CPU units used by the tasks in the Amazon ECS service. ',
        }),
      ]),
    ),
    containerConfigurations: Type.Optional(
      Type.Intersect([
        ContainerConfigurationsSchema,
        Type.Any({
          description: ' The container configurations within a task of an Amazon ECS service. ',
        }),
      ]),
    ),
    autoScalingConfiguration: Type.Optional(
      Type.Intersect([
        AutoScalingConfigurationSchema,
        Type.Any({
          description:
            '<p> Describes the Auto Scaling configuration methods for an Amazon ECS service. This affects the generated recommendations. For example, if Auto Scaling is configured on a service’s CPU, then Compute Optimizer doesn’t generate CPU size recommendations. </p> <p>The Auto Scaling configuration methods include:</p> <ul> <li> <p> <code>TARGET_TRACKING_SCALING_CPU</code> — If the Amazon ECS service is configured to use target scaling on CPU, Compute Optimizer doesn\'t generate CPU recommendations.</p> </li> <li> <p> <code>TARGET_TRACKING_SCALING_MEMORY</code> — If the Amazon ECS service is configured to use target scaling on memory, Compute Optimizer doesn\'t generate memory recommendations.</p> </li> </ul> <p>For more information about step scaling and target scaling, see <a href="https://docs.aws.amazon.com/autoscaling/application/userguide/application-auto-scaling-step-scaling-policies.html"> Step scaling policies for Application Auto Scaling</a> and <a href="https://docs.aws.amazon.com/autoscaling/application/userguide/application-auto-scaling-target-tracking.html"> Target tracking scaling policies for Application Auto Scaling</a> in the <i>Application Auto Scaling User Guide</i>.</p>',
        }),
      ]),
    ),
    taskDefinitionArn: Type.Optional(
      Type.Intersect([
        TaskDefinitionArnSchema,
        Type.Any({
          description: ' The task definition ARN used by the tasks in the Amazon ECS service. ',
        }),
      ]),
    ),
  },
  {
    ref: 'ServiceConfiguration',
    description: ' The Amazon ECS service configurations used for recommendations. ',
  },
)

export type ServiceConfiguration = Static<typeof ServiceConfigurationSchema>

export const ECSServiceMetricStatisticSchema = Type.Union(
  [Type.Literal('Maximum'), Type.Literal('Average')],
  { ref: 'ECSServiceMetricStatistic' },
)

export type ECSServiceMetricStatistic = Static<typeof ECSServiceMetricStatisticSchema>

export const ECSServiceUtilizationMetricSchema = Type.Object(
  {
    name: Type.Optional(
      Type.Intersect([
        ECSServiceMetricNameSchema,
        Type.Any({
          description:
            "<p> The name of the utilization metric. </p> <p>The following utilization metrics are available:</p> <ul> <li> <p> <code>Cpu</code> — The amount of CPU capacity that's used in the service.</p> </li> <li> <p> <code>Memory</code> — The amount of memory that's used in the service.</p> </li> </ul>",
        }),
      ]),
    ),
    statistic: Type.Optional(
      Type.Intersect([
        ECSServiceMetricStatisticSchema,
        Type.Any({
          description:
            '<p>The statistic of the utilization metric.</p> <p>The Compute Optimizer API, Command Line Interface (CLI), and SDKs return utilization metrics using only the <code>Maximum</code> statistic, which is the highest value observed during the specified period.</p> <p>The Compute Optimizer console displays graphs for some utilization metrics using the <code>Average</code> statistic, which is the value of <code>Sum</code> / <code>SampleCount</code> during the specified period. For more information, see <a href="https://docs.aws.amazon.com/compute-optimizer/latest/ug/viewing-recommendations.html">Viewing resource recommendations</a> in the <i>Compute Optimizer User Guide</i>. You can also get averaged utilization metric data for your resources using Amazon CloudWatch. For more information, see the <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/WhatIsCloudWatch.html">Amazon CloudWatch User Guide</a>.</p>',
        }),
      ]),
    ),
    value: Type.Optional(
      Type.Intersect([
        MetricValueSchema,
        Type.Any({ description: ' The value of the utilization metric. ' }),
      ]),
    ),
  },
  {
    ref: 'ECSServiceUtilizationMetric',
    description:
      '<p> Describes the utilization metric of an Amazon ECS service. </p> <p>To determine the performance difference between your current Amazon ECS service and the recommended option, compare the utilization metric data of your service against its projected utilization metric data.</p>',
  },
)

export type ECSServiceUtilizationMetric = Static<typeof ECSServiceUtilizationMetricSchema>

export const ECSServiceUtilizationMetricsSchema = Type.Array(ECSServiceUtilizationMetricSchema, {
  ref: 'ECSServiceUtilizationMetrics',
})

export type ECSServiceUtilizationMetrics = Static<typeof ECSServiceUtilizationMetricsSchema>

export const ECSServiceLaunchTypeSchema = Type.Union(
  [Type.Literal('EC2'), Type.Literal('Fargate')],
  { ref: 'ECSServiceLaunchType' },
)

export type ECSServiceLaunchType = Static<typeof ECSServiceLaunchTypeSchema>

export const ECSServiceRecommendationFindingSchema = Type.Union(
  [Type.Literal('Optimized'), Type.Literal('Underprovisioned'), Type.Literal('Overprovisioned')],
  { ref: 'ECSServiceRecommendationFinding' },
)

export type ECSServiceRecommendationFinding = Static<typeof ECSServiceRecommendationFindingSchema>

export const ECSServiceRecommendationFindingReasonCodeSchema = Type.Union(
  [
    Type.Literal('MemoryOverprovisioned'),
    Type.Literal('MemoryUnderprovisioned'),
    Type.Literal('CPUOverprovisioned'),
    Type.Literal('CPUUnderprovisioned'),
  ],
  { ref: 'ECSServiceRecommendationFindingReasonCode' },
)

export type ECSServiceRecommendationFindingReasonCode = Static<
  typeof ECSServiceRecommendationFindingReasonCodeSchema
>

export const ECSServiceRecommendationFindingReasonCodesSchema = Type.Array(
  ECSServiceRecommendationFindingReasonCodeSchema,
  { ref: 'ECSServiceRecommendationFindingReasonCodes' },
)

export type ECSServiceRecommendationFindingReasonCodes = Static<
  typeof ECSServiceRecommendationFindingReasonCodesSchema
>

export const LowerBoundValueSchema = Type.Number({ ref: 'LowerBoundValue' })

export type LowerBoundValue = Static<typeof LowerBoundValueSchema>

export const UpperBoundValueSchema = Type.Number({ ref: 'UpperBoundValue' })

export type UpperBoundValue = Static<typeof UpperBoundValueSchema>

export const ECSServiceProjectedUtilizationMetricSchema = Type.Object(
  {
    name: Type.Optional(
      Type.Intersect([
        ECSServiceMetricNameSchema,
        Type.Any({
          description:
            "<p> The name of the projected utilization metric. </p> <p>The following utilization metrics are available:</p> <ul> <li> <p> <code>Cpu</code> — The percentage of allocated compute units that are currently in use on the service tasks.</p> </li> <li> <p> <code>Memory</code> — The percentage of memory that's currently in use on the service tasks.</p> </li> </ul>",
        }),
      ]),
    ),
    statistic: Type.Optional(
      Type.Intersect([
        ECSServiceMetricStatisticSchema,
        Type.Any({
          description:
            '<p>The statistic of the projected utilization metric.</p> <p>The Compute Optimizer API, Command Line Interface (CLI), and SDKs return utilization metrics using only the <code>Maximum</code> statistic, which is the highest value observed during the specified period.</p> <p>The Compute Optimizer console displays graphs for some utilization metrics using the <code>Average</code> statistic, which is the value of <code>Sum</code> / <code>SampleCount</code> during the specified period. For more information, see <a href="https://docs.aws.amazon.com/compute-optimizer/latest/ug/viewing-recommendations.html">Viewing resource recommendations</a> in the <i>Compute Optimizer User Guide</i>. You can also get averaged utilization metric data for your resources using Amazon CloudWatch. For more information, see the <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/WhatIsCloudWatch.html">Amazon CloudWatch User Guide</a>.</p>',
        }),
      ]),
    ),
    lowerBoundValue: Type.Optional(
      Type.Intersect([
        LowerBoundValueSchema,
        Type.Any({
          description: ' The lower bound values for the projected utilization metrics. ',
        }),
      ]),
    ),
    upperBoundValue: Type.Optional(
      Type.Intersect([
        UpperBoundValueSchema,
        Type.Any({
          description: ' The upper bound values for the projected utilization metrics. ',
        }),
      ]),
    ),
  },
  {
    ref: 'ECSServiceProjectedUtilizationMetric',
    description:
      '<p> Describes the projected utilization metrics of an Amazon ECS service recommendation option. </p> <p>To determine the performance difference between your current Amazon ECS service and the recommended option, compare the utilization metric data of your service against its projected utilization metric data.</p>',
  },
)

export type ECSServiceProjectedUtilizationMetric = Static<
  typeof ECSServiceProjectedUtilizationMetricSchema
>

export const ECSServiceProjectedUtilizationMetricsSchema = Type.Array(
  ECSServiceProjectedUtilizationMetricSchema,
  { ref: 'ECSServiceProjectedUtilizationMetrics' },
)

export type ECSServiceProjectedUtilizationMetrics = Static<
  typeof ECSServiceProjectedUtilizationMetricsSchema
>

export const ContainerRecommendationSchema = Type.Object(
  {
    containerName: Type.Optional(
      Type.Intersect([
        ContainerNameSchema,
        Type.Any({ description: ' The name of the container. ' }),
      ]),
    ),
    memorySizeConfiguration: Type.Optional(
      Type.Intersect([
        MemorySizeConfigurationSchema,
        Type.Any({
          description: ' The recommended memory size configurations for the container. ',
        }),
      ]),
    ),
    cpu: Type.Optional(
      Type.Intersect([
        NullableCpuSchema,
        Type.Any({
          description: ' The recommended number of CPU units reserved for the container. ',
        }),
      ]),
    ),
  },
  {
    ref: 'ContainerRecommendation',
    description:
      ' The CPU and memory recommendations for a container within the tasks of your Amazon ECS service. ',
  },
)

export type ContainerRecommendation = Static<typeof ContainerRecommendationSchema>

export const ContainerRecommendationsSchema = Type.Array(ContainerRecommendationSchema, {
  ref: 'ContainerRecommendations',
})

export type ContainerRecommendations = Static<typeof ContainerRecommendationsSchema>

export const ECSServiceRecommendationOptionSchema = Type.Object(
  {
    memory: Type.Optional(
      Type.Intersect([
        NullableMemorySchema,
        Type.Any({
          description: ' The memory size of the Amazon ECS service recommendation option. ',
        }),
      ]),
    ),
    cpu: Type.Optional(
      Type.Intersect([
        NullableCpuSchema,
        Type.Any({
          description: ' The CPU size of the Amazon ECS service recommendation option. ',
        }),
      ]),
    ),
    savingsOpportunity: Type.Optional(SavingsOpportunitySchema),
    projectedUtilizationMetrics: Type.Optional(
      Type.Intersect([
        ECSServiceProjectedUtilizationMetricsSchema,
        Type.Any({
          description:
            ' An array of objects that describe the projected utilization metrics of the Amazon ECS service recommendation option. ',
        }),
      ]),
    ),
    containerRecommendations: Type.Optional(
      Type.Intersect([
        ContainerRecommendationsSchema,
        Type.Any({
          description:
            ' The CPU and memory size recommendations for the containers within the task of your Amazon ECS service. ',
        }),
      ]),
    ),
  },
  {
    ref: 'ECSServiceRecommendationOption',
    description: ' Describes the recommendation options for an Amazon ECS service. ',
  },
)

export type ECSServiceRecommendationOption = Static<typeof ECSServiceRecommendationOptionSchema>

export const ECSServiceRecommendationOptionsSchema = Type.Array(
  ECSServiceRecommendationOptionSchema,
  { ref: 'ECSServiceRecommendationOptions' },
)

export type ECSServiceRecommendationOptions = Static<typeof ECSServiceRecommendationOptionsSchema>

export const ECSServiceRecommendationSchema = Type.Object(
  {
    serviceArn: Type.Optional(
      Type.Intersect([
        ServiceArnSchema,
        Type.Any({
          description:
            '<p> The Amazon Resource Name (ARN) of the current Amazon ECS service. </p> <p> The following is the format of the ARN: </p> <p> <code>arn:aws:ecs:region:aws_account_id:service/cluster-name/service-name</code> </p>',
        }),
      ]),
    ),
    accountId: Type.Optional(
      Type.Intersect([
        AccountIdSchema,
        Type.Any({
          description: ' The Amazon Web Services account ID of the Amazon ECS service. ',
        }),
      ]),
    ),
    currentServiceConfiguration: Type.Optional(
      Type.Intersect([
        ServiceConfigurationSchema,
        Type.Any({ description: ' The configuration of the current Amazon ECS service. ' }),
      ]),
    ),
    utilizationMetrics: Type.Optional(
      Type.Intersect([
        ECSServiceUtilizationMetricsSchema,
        Type.Any({
          description:
            ' An array of objects that describe the utilization metrics of the Amazon ECS service. ',
        }),
      ]),
    ),
    lookbackPeriodInDays: Type.Optional(
      Type.Intersect([
        LookBackPeriodInDaysSchema,
        Type.Any({
          description:
            ' The number of days the Amazon ECS service utilization metrics were analyzed. ',
        }),
      ]),
    ),
    launchType: Type.Optional(
      Type.Intersect([
        ECSServiceLaunchTypeSchema,
        Type.Any({
          description:
            '<p> The launch type the Amazon ECS service is using. </p> <note> <p>Compute Optimizer only supports the Fargate launch type.</p> </note>',
        }),
      ]),
    ),
    lastRefreshTimestamp: Type.Optional(
      Type.Intersect([
        LastRefreshTimestampSchema,
        Type.Any({
          description:
            ' The timestamp of when the Amazon ECS service recommendation was last generated. ',
        }),
      ]),
    ),
    finding: Type.Optional(
      Type.Intersect([
        ECSServiceRecommendationFindingSchema,
        Type.Any({
          description:
            '<p> The finding classification of an Amazon ECS service. </p> <p>Findings for Amazon ECS services include:</p> <ul> <li> <p> <b> <code>Underprovisioned</code> </b> — When Compute Optimizer detects that there’s not enough memory or CPU, an Amazon ECS service is considered under-provisioned. An under-provisioned service might result in poor application performance.</p> </li> <li> <p> <b> <code>Overprovisioned</code> </b> — When Compute Optimizer detects that there’s excessive memory or CPU, an Amazon ECS service is considered over-provisioned. An over-provisioned service might result in additional infrastructure costs. </p> </li> <li> <p> <b> <code>Optimized</code> </b> — When both the CPU and memory of your Amazon ECS service meet the performance requirements of your workload, the service is considered optimized.</p> </li> </ul>',
        }),
      ]),
    ),
    findingReasonCodes: Type.Optional(
      Type.Intersect([
        ECSServiceRecommendationFindingReasonCodesSchema,
        Type.Any({
          description:
            '<p> The reason for the finding classification of an Amazon ECS service. </p> <p>Finding reason codes for Amazon ECS services include:</p> <ul> <li> <p> <b> <code>CPUUnderprovisioned</code> </b> — The service CPU configuration can be sized up to enhance the performance of your workload. This is identified by analyzing the <code>CPUUtilization</code> metric of the current service during the look-back period.</p> </li> <li> <p> <b> <code>CPUOverprovisioned</code> </b> — The service CPU configuration can be sized down while still meeting the performance requirements of your workload. This is identified by analyzing the <code>CPUUtilization</code> metric of the current service during the look-back period. </p> </li> <li> <p> <b> <code>MemoryUnderprovisioned</code> </b> — The service memory configuration can be sized up to enhance the performance of your workload. This is identified by analyzing the <code>MemoryUtilization</code> metric of the current service during the look-back period.</p> </li> <li> <p> <b> <code>MemoryOverprovisioned</code> </b> — The service memory configuration can be sized down while still meeting the performance requirements of your workload. This is identified by analyzing the <code>MemoryUtilization</code> metric of the current service during the look-back period.</p> </li> </ul>',
        }),
      ]),
    ),
    serviceRecommendationOptions: Type.Optional(
      Type.Intersect([
        ECSServiceRecommendationOptionsSchema,
        Type.Any({
          description:
            ' An array of objects that describe the recommendation options for the Amazon ECS service. ',
        }),
      ]),
    ),
    currentPerformanceRisk: Type.Optional(
      Type.Intersect([
        CurrentPerformanceRiskSchema,
        Type.Any({
          description:
            " The risk of the current Amazon ECS service not meeting the performance needs of its workloads. The higher the risk, the more likely the current service can't meet the performance requirements of its workload. ",
        }),
      ]),
    ),
  },
  {
    ref: 'ECSServiceRecommendation',
    description: ' Describes an Amazon ECS service recommendation. ',
  },
)

export type ECSServiceRecommendation = Static<typeof ECSServiceRecommendationSchema>

export const ECSServiceRecommendationsSchema = Type.Array(ECSServiceRecommendationSchema, {
  ref: 'ECSServiceRecommendations',
})

export type ECSServiceRecommendations = Static<typeof ECSServiceRecommendationsSchema>

export const GetECSServiceRecommendationsResponseSchema = Type.Object(
  {
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            ' The token to advance to the next page of Amazon ECS service recommendations. ',
        }),
      ]),
    ),
    ecsServiceRecommendations: Type.Optional(
      Type.Intersect([
        ECSServiceRecommendationsSchema,
        Type.Any({
          description:
            ' An array of objects that describe the Amazon ECS service recommendations. ',
        }),
      ]),
    ),
    errors: Type.Optional(
      Type.Intersect([
        GetRecommendationErrorsSchema,
        Type.Any({ description: ' An array of objects that describe errors of the request. ' }),
      ]),
    ),
  },
  { ref: 'GetECSServiceRecommendationsResponse' },
)

export type GetECSServiceRecommendationsResponse = Static<
  typeof GetECSServiceRecommendationsResponseSchema
>

export const ServiceArnsSchema = Type.Array(ServiceArnSchema, { ref: 'ServiceArns' })

export type ServiceArns = Static<typeof ServiceArnsSchema>

export const GetECSServiceRecommendationsRequestSchema = Type.Object(
  {
    serviceArns: Type.Optional(
      Type.Intersect([
        ServiceArnsSchema,
        Type.Any({
          description:
            '<p> The ARN that identifies the Amazon ECS service. </p> <p> The following is the format of the ARN: </p> <p> <code>arn:aws:ecs:region:aws_account_id:service/cluster-name/service-name</code> </p>',
        }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            ' The token to advance to the next page of Amazon ECS service recommendations. ',
        }),
      ]),
    ),
    maxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({
          description:
            '<p> The maximum number of Amazon ECS service recommendations to return with a single request. </p> <p>To retrieve the remaining results, make another request with the returned <code>nextToken</code> value.</p>',
        }),
      ]),
    ),
    filters: Type.Optional(
      Type.Intersect([
        ECSServiceRecommendationFiltersSchema,
        Type.Any({
          description:
            ' An array of objects to specify a filter that returns a more specific list of Amazon ECS service recommendations. ',
        }),
      ]),
    ),
    accountIds: Type.Optional(
      Type.Intersect([
        AccountIdsSchema,
        Type.Any({
          description:
            '<p> Return the Amazon ECS service recommendations to the specified Amazon Web Services account IDs. </p> <p>If your account is the management account or the delegated administrator of an organization, use this parameter to return the Amazon ECS service recommendations to specific member accounts.</p> <p>You can only specify one account ID per request.</p>',
        }),
      ]),
    ),
  },
  { ref: 'GetECSServiceRecommendationsRequest' },
)

export type GetECSServiceRecommendationsRequest = Static<
  typeof GetECSServiceRecommendationsRequestSchema
>

export const GetEffectiveRecommendationPreferencesResponseSchema = Type.Object(
  {
    enhancedInfrastructureMetrics: Type.Optional(
      Type.Intersect([
        EnhancedInfrastructureMetricsSchema,
        Type.Any({
          description:
            '<p>The status of the enhanced infrastructure metrics recommendation preference. Considers all applicable preferences that you might have set at the resource, account, and organization level.</p> <p>A status of <code>Active</code> confirms that the preference is applied in the latest recommendation refresh, and a status of <code>Inactive</code> confirms that it\'s not yet applied to recommendations.</p> <p>To validate whether the preference is applied to your last generated set of recommendations, review the <code>effectiveRecommendationPreferences</code> value in the response of the <a>GetAutoScalingGroupRecommendations</a> and <a>GetEC2InstanceRecommendations</a> actions.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/compute-optimizer/latest/ug/enhanced-infrastructure-metrics.html">Enhanced infrastructure metrics</a> in the <i>Compute Optimizer User Guide</i>.</p>',
        }),
      ]),
    ),
    externalMetricsPreference: Type.Optional(
      Type.Intersect([
        ExternalMetricsPreferenceSchema,
        Type.Any({
          description:
            '<p>The provider of the external metrics recommendation preference. Considers all applicable preferences that you might have set at the account and organization level.</p> <p>If the preference is applied in the latest recommendation refresh, an object with a valid <code>source</code> value appears in the response. If the preference isn\'t applied to the recommendations already, then this object doesn\'t appear in the response.</p> <p>To validate whether the preference is applied to your last generated set of recommendations, review the <code>effectiveRecommendationPreferences</code> value in the response of the <a>GetEC2InstanceRecommendations</a> actions.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/compute-optimizer/latest/ug/external-metrics-ingestion.html">Enhanced infrastructure metrics</a> in the <i>Compute Optimizer User Guide</i>.</p>',
        }),
      ]),
    ),
  },
  { ref: 'GetEffectiveRecommendationPreferencesResponse' },
)

export type GetEffectiveRecommendationPreferencesResponse = Static<
  typeof GetEffectiveRecommendationPreferencesResponseSchema
>

export const ResourceArnSchema = Type.String({ ref: 'ResourceArn' })

export type ResourceArn = Static<typeof ResourceArnSchema>

export const GetEffectiveRecommendationPreferencesRequestSchema = Type.Object(
  {
    resourceArn: Type.Intersect([
      ResourceArnSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the resource for which to confirm effective recommendation preferences. Only EC2 instance and Auto Scaling group ARNs are currently supported.',
      }),
    ]),
  },
  { ref: 'GetEffectiveRecommendationPreferencesRequest' },
)

export type GetEffectiveRecommendationPreferencesRequest = Static<
  typeof GetEffectiveRecommendationPreferencesRequestSchema
>

export const StatusSchema = Type.Union(
  [
    Type.Literal('Active'),
    Type.Literal('Inactive'),
    Type.Literal('Pending'),
    Type.Literal('Failed'),
  ],
  { ref: 'Status' },
)

export type Status = Static<typeof StatusSchema>

export const StatusReasonSchema = Type.String({ ref: 'StatusReason' })

export type StatusReason = Static<typeof StatusReasonSchema>

export const MemberAccountsEnrolledSchema = Type.Boolean({ ref: 'MemberAccountsEnrolled' })

export type MemberAccountsEnrolled = Static<typeof MemberAccountsEnrolledSchema>

export const NumberOfMemberAccountsOptedInSchema = Type.Integer({
  ref: 'NumberOfMemberAccountsOptedIn',
})

export type NumberOfMemberAccountsOptedIn = Static<typeof NumberOfMemberAccountsOptedInSchema>

export const GetEnrollmentStatusResponseSchema = Type.Object(
  {
    status: Type.Optional(
      Type.Intersect([
        StatusSchema,
        Type.Any({ description: 'The enrollment status of the account.' }),
      ]),
    ),
    statusReason: Type.Optional(
      Type.Intersect([
        StatusReasonSchema,
        Type.Any({
          description:
            '<p>The reason for the enrollment status of the account.</p> <p>For example, an account might show a status of <code>Pending</code> because member accounts of an organization require more time to be enrolled in the service.</p>',
        }),
      ]),
    ),
    memberAccountsEnrolled: Type.Optional(
      Type.Intersect([
        MemberAccountsEnrolledSchema,
        Type.Any({
          description:
            'Confirms the enrollment status of member accounts of the organization, if the account is a management account of an organization.',
        }),
      ]),
    ),
    lastUpdatedTimestamp: Type.Optional(
      Type.Intersect([
        LastUpdatedTimestampSchema,
        Type.Any({
          description:
            'The Unix epoch timestamp, in seconds, of when the account enrollment status was last updated.',
        }),
      ]),
    ),
    numberOfMemberAccountsOptedIn: Type.Optional(
      Type.Intersect([
        NumberOfMemberAccountsOptedInSchema,
        Type.Any({
          description:
            'The count of organization member accounts that are opted in to the service, if your account is an organization management account.',
        }),
      ]),
    ),
  },
  { ref: 'GetEnrollmentStatusResponse' },
)

export type GetEnrollmentStatusResponse = Static<typeof GetEnrollmentStatusResponseSchema>

export const GetEnrollmentStatusRequestSchema = Type.Object(
  {},
  { ref: 'GetEnrollmentStatusRequest' },
)

export type GetEnrollmentStatusRequest = Static<typeof GetEnrollmentStatusRequestSchema>

export const AccountEnrollmentStatusSchema = Type.Object(
  {
    accountId: Type.Optional(
      Type.Intersect([
        AccountIdSchema,
        Type.Any({ description: 'The Amazon Web Services account ID.' }),
      ]),
    ),
    status: Type.Optional(
      Type.Intersect([StatusSchema, Type.Any({ description: 'The account enrollment status.' })]),
    ),
    statusReason: Type.Optional(
      Type.Intersect([
        StatusReasonSchema,
        Type.Any({
          description:
            '<p>The reason for the account enrollment status.</p> <p>For example, an account might show a status of <code>Pending</code> because member accounts of an organization require more time to be enrolled in the service.</p>',
        }),
      ]),
    ),
    lastUpdatedTimestamp: Type.Optional(
      Type.Intersect([
        LastUpdatedTimestampSchema,
        Type.Any({
          description:
            'The Unix epoch timestamp, in seconds, of when the account enrollment status was last updated.',
        }),
      ]),
    ),
  },
  {
    ref: 'AccountEnrollmentStatus',
    description:
      "Describes the enrollment status of an organization's member accounts in Compute Optimizer.",
  },
)

export type AccountEnrollmentStatus = Static<typeof AccountEnrollmentStatusSchema>

export const AccountEnrollmentStatusesSchema = Type.Array(AccountEnrollmentStatusSchema, {
  ref: 'AccountEnrollmentStatuses',
})

export type AccountEnrollmentStatuses = Static<typeof AccountEnrollmentStatusesSchema>

export const GetEnrollmentStatusesForOrganizationResponseSchema = Type.Object(
  {
    accountEnrollmentStatuses: Type.Optional(
      Type.Intersect([
        AccountEnrollmentStatusesSchema,
        Type.Any({
          description:
            'An array of objects that describe the enrollment statuses of organization member accounts.',
        }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            '<p>The token to use to advance to the next page of account enrollment statuses.</p> <p>This value is null when there are no more pages of account enrollment statuses to return.</p>',
        }),
      ]),
    ),
  },
  { ref: 'GetEnrollmentStatusesForOrganizationResponse' },
)

export type GetEnrollmentStatusesForOrganizationResponse = Static<
  typeof GetEnrollmentStatusesForOrganizationResponseSchema
>

export const EnrollmentFilterNameSchema = Type.Literal('Status', { ref: 'EnrollmentFilterName' })

export type EnrollmentFilterName = Static<typeof EnrollmentFilterNameSchema>

export const EnrollmentFilterSchema = Type.Object(
  {
    name: Type.Optional(
      Type.Intersect([
        EnrollmentFilterNameSchema,
        Type.Any({
          description:
            '<p>The name of the filter.</p> <p>Specify <code>Status</code> to return accounts with a specific enrollment status (for example, <code>Active</code>).</p>',
        }),
      ]),
    ),
    values: Type.Optional(
      Type.Intersect([
        FilterValuesSchema,
        Type.Any({
          description:
            '<p>The value of the filter.</p> <p>The valid values are <code>Active</code>, <code>Inactive</code>, <code>Pending</code>, and <code>Failed</code>.</p>',
        }),
      ]),
    ),
  },
  {
    ref: 'EnrollmentFilter',
    description:
      'Describes a filter that returns a more specific list of account enrollment statuses. Use this filter with the <a>GetEnrollmentStatusesForOrganization</a> action.',
  },
)

export type EnrollmentFilter = Static<typeof EnrollmentFilterSchema>

export const EnrollmentFiltersSchema = Type.Array(EnrollmentFilterSchema, {
  ref: 'EnrollmentFilters',
})

export type EnrollmentFilters = Static<typeof EnrollmentFiltersSchema>

export const GetEnrollmentStatusesForOrganizationRequestSchema = Type.Object(
  {
    filters: Type.Optional(
      Type.Intersect([
        EnrollmentFiltersSchema,
        Type.Any({
          description:
            'An array of objects to specify a filter that returns a more specific list of account enrollment statuses.',
        }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description: 'The token to advance to the next page of account enrollment statuses.',
        }),
      ]),
    ),
    maxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({
          description:
            '<p>The maximum number of account enrollment statuses to return with a single request. You can specify up to 100 statuses to return with each request.</p> <p>To retrieve the remaining results, make another request with the returned <code>nextToken</code> value.</p>',
        }),
      ]),
    ),
  },
  { ref: 'GetEnrollmentStatusesForOrganizationRequest' },
)

export type GetEnrollmentStatusesForOrganizationRequest = Static<
  typeof GetEnrollmentStatusesForOrganizationRequestSchema
>

export const FunctionArnSchema = Type.String({ ref: 'FunctionArn' })

export type FunctionArn = Static<typeof FunctionArnSchema>

export const FunctionVersionSchema = Type.String({ ref: 'FunctionVersion' })

export type FunctionVersion = Static<typeof FunctionVersionSchema>

export const NumberOfInvocationsSchema = Type.Integer({ ref: 'NumberOfInvocations' })

export type NumberOfInvocations = Static<typeof NumberOfInvocationsSchema>

export const LambdaFunctionMetricNameSchema = Type.Union(
  [Type.Literal('Duration'), Type.Literal('Memory')],
  { ref: 'LambdaFunctionMetricName' },
)

export type LambdaFunctionMetricName = Static<typeof LambdaFunctionMetricNameSchema>

export const LambdaFunctionMetricStatisticSchema = Type.Union(
  [Type.Literal('Maximum'), Type.Literal('Average')],
  { ref: 'LambdaFunctionMetricStatistic' },
)

export type LambdaFunctionMetricStatistic = Static<typeof LambdaFunctionMetricStatisticSchema>

export const LambdaFunctionUtilizationMetricSchema = Type.Object(
  {
    name: Type.Optional(
      Type.Intersect([
        LambdaFunctionMetricNameSchema,
        Type.Any({
          description:
            '<p>The name of the utilization metric.</p> <p>The following utilization metrics are available:</p> <ul> <li> <p> <code>Duration</code> - The amount of time that your function code spends processing an event.</p> </li> <li> <p> <code>Memory</code> - The amount of memory used per invocation.</p> </li> </ul>',
        }),
      ]),
    ),
    statistic: Type.Optional(
      Type.Intersect([
        LambdaFunctionMetricStatisticSchema,
        Type.Any({
          description:
            '<p>The statistic of the utilization metric.</p> <p>The Compute Optimizer API, Command Line Interface (CLI), and SDKs return utilization metrics using only the <code>Maximum</code> statistic, which is the highest value observed during the specified period.</p> <p>The Compute Optimizer console displays graphs for some utilization metrics using the <code>Average</code> statistic, which is the value of <code>Sum</code> / <code>SampleCount</code> during the specified period. For more information, see <a href="https://docs.aws.amazon.com/compute-optimizer/latest/ug/viewing-recommendations.html">Viewing resource recommendations</a> in the <i>Compute Optimizer User Guide</i>. You can also get averaged utilization metric data for your resources using Amazon CloudWatch. For more information, see the <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/WhatIsCloudWatch.html">Amazon CloudWatch User Guide</a>.</p>',
        }),
      ]),
    ),
    value: Type.Optional(
      Type.Intersect([
        MetricValueSchema,
        Type.Any({ description: 'The value of the utilization metric.' }),
      ]),
    ),
  },
  {
    ref: 'LambdaFunctionUtilizationMetric',
    description: 'Describes a utilization metric of an Lambda function.',
  },
)

export type LambdaFunctionUtilizationMetric = Static<typeof LambdaFunctionUtilizationMetricSchema>

export const LambdaFunctionUtilizationMetricsSchema = Type.Array(
  LambdaFunctionUtilizationMetricSchema,
  { ref: 'LambdaFunctionUtilizationMetrics' },
)

export type LambdaFunctionUtilizationMetrics = Static<typeof LambdaFunctionUtilizationMetricsSchema>

export const LambdaFunctionRecommendationFindingSchema = Type.Union(
  [Type.Literal('Optimized'), Type.Literal('NotOptimized'), Type.Literal('Unavailable')],
  { ref: 'LambdaFunctionRecommendationFinding' },
)

export type LambdaFunctionRecommendationFinding = Static<
  typeof LambdaFunctionRecommendationFindingSchema
>

export const LambdaFunctionRecommendationFindingReasonCodeSchema = Type.Union(
  [
    Type.Literal('MemoryOverprovisioned'),
    Type.Literal('MemoryUnderprovisioned'),
    Type.Literal('InsufficientData'),
    Type.Literal('Inconclusive'),
  ],
  { ref: 'LambdaFunctionRecommendationFindingReasonCode' },
)

export type LambdaFunctionRecommendationFindingReasonCode = Static<
  typeof LambdaFunctionRecommendationFindingReasonCodeSchema
>

export const LambdaFunctionRecommendationFindingReasonCodesSchema = Type.Array(
  LambdaFunctionRecommendationFindingReasonCodeSchema,
  { ref: 'LambdaFunctionRecommendationFindingReasonCodes' },
)

export type LambdaFunctionRecommendationFindingReasonCodes = Static<
  typeof LambdaFunctionRecommendationFindingReasonCodesSchema
>

export const LambdaFunctionMemoryMetricNameSchema = Type.Literal('Duration', {
  ref: 'LambdaFunctionMemoryMetricName',
})

export type LambdaFunctionMemoryMetricName = Static<typeof LambdaFunctionMemoryMetricNameSchema>

export const LambdaFunctionMemoryMetricStatisticSchema = Type.Union(
  [Type.Literal('LowerBound'), Type.Literal('UpperBound'), Type.Literal('Expected')],
  { ref: 'LambdaFunctionMemoryMetricStatistic' },
)

export type LambdaFunctionMemoryMetricStatistic = Static<
  typeof LambdaFunctionMemoryMetricStatisticSchema
>

export const LambdaFunctionMemoryProjectedMetricSchema = Type.Object(
  {
    name: Type.Optional(
      Type.Intersect([
        LambdaFunctionMemoryMetricNameSchema,
        Type.Any({ description: 'The name of the projected utilization metric.' }),
      ]),
    ),
    statistic: Type.Optional(
      Type.Intersect([
        LambdaFunctionMemoryMetricStatisticSchema,
        Type.Any({ description: 'The statistic of the projected utilization metric.' }),
      ]),
    ),
    value: Type.Optional(
      Type.Intersect([
        MetricValueSchema,
        Type.Any({ description: 'The values of the projected utilization metrics.' }),
      ]),
    ),
  },
  {
    ref: 'LambdaFunctionMemoryProjectedMetric',
    description:
      'Describes a projected utilization metric of an Lambda function recommendation option.',
  },
)

export type LambdaFunctionMemoryProjectedMetric = Static<
  typeof LambdaFunctionMemoryProjectedMetricSchema
>

export const LambdaFunctionMemoryProjectedMetricsSchema = Type.Array(
  LambdaFunctionMemoryProjectedMetricSchema,
  { ref: 'LambdaFunctionMemoryProjectedMetrics' },
)

export type LambdaFunctionMemoryProjectedMetrics = Static<
  typeof LambdaFunctionMemoryProjectedMetricsSchema
>

export const LambdaFunctionMemoryRecommendationOptionSchema = Type.Object(
  {
    rank: Type.Optional(
      Type.Intersect([
        RankSchema,
        Type.Any({
          description:
            '<p>The rank of the function recommendation option.</p> <p>The top recommendation option is ranked as <code>1</code>.</p>',
        }),
      ]),
    ),
    memorySize: Type.Optional(
      Type.Intersect([
        MemorySizeSchema,
        Type.Any({ description: 'The memory size, in MB, of the function recommendation option.' }),
      ]),
    ),
    projectedUtilizationMetrics: Type.Optional(
      Type.Intersect([
        LambdaFunctionMemoryProjectedMetricsSchema,
        Type.Any({
          description:
            'An array of objects that describe the projected utilization metrics of the function recommendation option.',
        }),
      ]),
    ),
    savingsOpportunity: Type.Optional(
      Type.Intersect([
        SavingsOpportunitySchema,
        Type.Any({
          description:
            'An object that describes the savings opportunity for the Lambda function recommendation option. Savings opportunity includes the estimated monthly savings amount and percentage.',
        }),
      ]),
    ),
  },
  {
    ref: 'LambdaFunctionMemoryRecommendationOption',
    description: 'Describes a recommendation option for an Lambda function.',
  },
)

export type LambdaFunctionMemoryRecommendationOption = Static<
  typeof LambdaFunctionMemoryRecommendationOptionSchema
>

export const LambdaFunctionMemoryRecommendationOptionsSchema = Type.Array(
  LambdaFunctionMemoryRecommendationOptionSchema,
  { ref: 'LambdaFunctionMemoryRecommendationOptions' },
)

export type LambdaFunctionMemoryRecommendationOptions = Static<
  typeof LambdaFunctionMemoryRecommendationOptionsSchema
>

export const LambdaFunctionRecommendationSchema = Type.Object(
  {
    functionArn: Type.Optional(
      Type.Intersect([
        FunctionArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the current function.' }),
      ]),
    ),
    functionVersion: Type.Optional(
      Type.Intersect([
        FunctionVersionSchema,
        Type.Any({ description: 'The version number of the current function.' }),
      ]),
    ),
    accountId: Type.Optional(
      Type.Intersect([
        AccountIdSchema,
        Type.Any({ description: 'The Amazon Web Services account ID of the function.' }),
      ]),
    ),
    currentMemorySize: Type.Optional(
      Type.Intersect([
        MemorySizeSchema,
        Type.Any({
          description: "The amount of memory, in MB, that's allocated to the current function.",
        }),
      ]),
    ),
    numberOfInvocations: Type.Optional(
      Type.Intersect([
        NumberOfInvocationsSchema,
        Type.Any({
          description:
            'The number of times your function code was applied during the look-back period.',
        }),
      ]),
    ),
    utilizationMetrics: Type.Optional(
      Type.Intersect([
        LambdaFunctionUtilizationMetricsSchema,
        Type.Any({
          description: 'An array of objects that describe the utilization metrics of the function.',
        }),
      ]),
    ),
    lookbackPeriodInDays: Type.Optional(
      Type.Intersect([
        LookBackPeriodInDaysSchema,
        Type.Any({
          description:
            'The number of days for which utilization metrics were analyzed for the function.',
        }),
      ]),
    ),
    lastRefreshTimestamp: Type.Optional(
      Type.Intersect([
        LastRefreshTimestampSchema,
        Type.Any({
          description: 'The timestamp of when the function recommendation was last generated.',
        }),
      ]),
    ),
    finding: Type.Optional(
      Type.Intersect([
        LambdaFunctionRecommendationFindingSchema,
        Type.Any({
          description:
            '<p>The finding classification of the function.</p> <p>Findings for functions include:</p> <ul> <li> <p> <b> <code>Optimized</code> </b> — The function is correctly provisioned to run your workload based on its current configuration and its utilization history. This finding classification does not include finding reason codes.</p> </li> <li> <p> <b> <code>NotOptimized</code> </b> — The function is performing at a higher level (over-provisioned) or at a lower level (under-provisioned) than required for your workload because its current configuration is not optimal. Over-provisioned resources might lead to unnecessary infrastructure cost, and under-provisioned resources might lead to poor application performance. This finding classification can include the <code>MemoryUnderprovisioned</code> and <code>MemoryUnderprovisioned</code> finding reason codes.</p> </li> <li> <p> <b> <code>Unavailable</code> </b> — Compute Optimizer was unable to generate a recommendation for the function. This could be because the function has not accumulated sufficient metric data, or the function does not qualify for a recommendation. This finding classification can include the <code>InsufficientData</code> and <code>Inconclusive</code> finding reason codes.</p> <note> <p>Functions with a finding of unavailable are not returned unless you specify the <code>filter</code> parameter with a value of <code>Unavailable</code> in your <code>GetLambdaFunctionRecommendations</code> request.</p> </note> </li> </ul>',
        }),
      ]),
    ),
    findingReasonCodes: Type.Optional(
      Type.Intersect([
        LambdaFunctionRecommendationFindingReasonCodesSchema,
        Type.Any({
          description:
            '<p>The reason for the finding classification of the function.</p> <note> <p>Functions that have a finding classification of <code>Optimized</code> don\'t have a finding reason code.</p> </note> <p>Finding reason codes for functions include:</p> <ul> <li> <p> <b> <code>MemoryOverprovisioned</code> </b> — The function is over-provisioned when its memory configuration can be sized down while still meeting the performance requirements of your workload. An over-provisioned function might lead to unnecessary infrastructure cost. This finding reason code is part of the <code>NotOptimized</code> finding classification.</p> </li> <li> <p> <b> <code>MemoryUnderprovisioned</code> </b> — The function is under-provisioned when its memory configuration doesn\'t meet the performance requirements of the workload. An under-provisioned function might lead to poor application performance. This finding reason code is part of the <code>NotOptimized</code> finding classification.</p> </li> <li> <p> <b> <code>InsufficientData</code> </b> — The function does not have sufficient metric data for Compute Optimizer to generate a recommendation. For more information, see the <a href="https://docs.aws.amazon.com/compute-optimizer/latest/ug/requirements.html">Supported resources and requirements</a> in the <i>Compute Optimizer User Guide</i>. This finding reason code is part of the <code>Unavailable</code> finding classification.</p> </li> <li> <p> <b> <code>Inconclusive</code> </b> — The function does not qualify for a recommendation because Compute Optimizer cannot generate a recommendation with a high degree of confidence. This finding reason code is part of the <code>Unavailable</code> finding classification.</p> </li> </ul>',
        }),
      ]),
    ),
    memorySizeRecommendationOptions: Type.Optional(
      Type.Intersect([
        LambdaFunctionMemoryRecommendationOptionsSchema,
        Type.Any({
          description:
            'An array of objects that describe the memory configuration recommendation options for the function.',
        }),
      ]),
    ),
    currentPerformanceRisk: Type.Optional(
      Type.Intersect([
        CurrentPerformanceRiskSchema,
        Type.Any({
          description:
            'The risk of the current Lambda function not meeting the performance needs of its workloads. The higher the risk, the more likely the current Lambda function requires more memory.',
        }),
      ]),
    ),
  },
  {
    ref: 'LambdaFunctionRecommendation',
    description: 'Describes an Lambda function recommendation.',
  },
)

export type LambdaFunctionRecommendation = Static<typeof LambdaFunctionRecommendationSchema>

export const LambdaFunctionRecommendationsSchema = Type.Array(LambdaFunctionRecommendationSchema, {
  ref: 'LambdaFunctionRecommendations',
})

export type LambdaFunctionRecommendations = Static<typeof LambdaFunctionRecommendationsSchema>

export const GetLambdaFunctionRecommendationsResponseSchema = Type.Object(
  {
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            '<p>The token to use to advance to the next page of function recommendations.</p> <p>This value is null when there are no more pages of function recommendations to return.</p>',
        }),
      ]),
    ),
    lambdaFunctionRecommendations: Type.Optional(
      Type.Intersect([
        LambdaFunctionRecommendationsSchema,
        Type.Any({ description: 'An array of objects that describe function recommendations.' }),
      ]),
    ),
  },
  { ref: 'GetLambdaFunctionRecommendationsResponse' },
)

export type GetLambdaFunctionRecommendationsResponse = Static<
  typeof GetLambdaFunctionRecommendationsResponseSchema
>

export const FunctionArnsSchema = Type.Array(FunctionArnSchema, { ref: 'FunctionArns' })

export type FunctionArns = Static<typeof FunctionArnsSchema>

export const GetLambdaFunctionRecommendationsRequestSchema = Type.Object(
  {
    functionArns: Type.Optional(
      Type.Intersect([
        FunctionArnsSchema,
        Type.Any({
          description:
            '<p>The Amazon Resource Name (ARN) of the functions for which to return recommendations.</p> <p>You can specify a qualified or unqualified ARN. If you specify an unqualified ARN without a function version suffix, Compute Optimizer will return recommendations for the latest (<code>$LATEST</code>) version of the function. If you specify a qualified ARN with a version suffix, Compute Optimizer will return recommendations for the specified function version. For more information about using function versions, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/configuration-versions.html#versioning-versions-using">Using versions</a> in the <i>Lambda Developer Guide</i>.</p>',
        }),
      ]),
    ),
    accountIds: Type.Optional(
      Type.Intersect([
        AccountIdsSchema,
        Type.Any({
          description:
            '<p>The ID of the Amazon Web Services account for which to return function recommendations.</p> <p>If your account is the management account of an organization, use this parameter to specify the member account for which you want to return function recommendations.</p> <p>Only one account ID can be specified per request.</p>',
        }),
      ]),
    ),
    filters: Type.Optional(
      Type.Intersect([
        LambdaFunctionRecommendationFiltersSchema,
        Type.Any({
          description:
            'An array of objects to specify a filter that returns a more specific list of function recommendations.',
        }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description: 'The token to advance to the next page of function recommendations.',
        }),
      ]),
    ),
    maxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({
          description:
            '<p>The maximum number of function recommendations to return with a single request.</p> <p>To retrieve the remaining results, make another request with the returned <code>nextToken</code> value.</p>',
        }),
      ]),
    ),
  },
  { ref: 'GetLambdaFunctionRecommendationsRequest' },
)

export type GetLambdaFunctionRecommendationsRequest = Static<
  typeof GetLambdaFunctionRecommendationsRequestSchema
>

export const RecommendationPreferencesDetailSchema = Type.Object(
  {
    scope: Type.Optional(
      Type.Intersect([
        ScopeSchema,
        Type.Any({
          description:
            '<p>An object that describes the scope of the recommendation preference.</p> <p>Recommendation preferences can be created at the organization level (for management accounts of an organization only), account level, and resource level. For more information, see <a href="https://docs.aws.amazon.com/compute-optimizer/latest/ug/enhanced-infrastructure-metrics.html">Activating enhanced infrastructure metrics</a> in the <i>Compute Optimizer User Guide</i>.</p>',
        }),
      ]),
    ),
    resourceType: Type.Optional(
      Type.Intersect([
        ResourceTypeSchema,
        Type.Any({
          description:
            '<p>The target resource type of the recommendation preference to create.</p> <p>The <code>Ec2Instance</code> option encompasses standalone instances and instances that are part of Auto Scaling groups. The <code>AutoScalingGroup</code> option encompasses only instances that are part of an Auto Scaling group.</p>',
        }),
      ]),
    ),
    enhancedInfrastructureMetrics: Type.Optional(
      Type.Intersect([
        EnhancedInfrastructureMetricsSchema,
        Type.Any({
          description:
            '<p>The status of the enhanced infrastructure metrics recommendation preference.</p> <p>When the recommendations page is refreshed, a status of <code>Active</code> confirms that the preference is applied to the recommendations, and a status of <code>Inactive</code> confirms that the preference isn\'t yet applied to recommendations.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/compute-optimizer/latest/ug/enhanced-infrastructure-metrics.html">Enhanced infrastructure metrics</a> in the <i>Compute Optimizer User Guide</i>.</p>',
        }),
      ]),
    ),
    inferredWorkloadTypes: Type.Optional(
      Type.Intersect([
        InferredWorkloadTypesPreferenceSchema,
        Type.Any({
          description:
            "<p>The status of the inferred workload types recommendation preference.</p> <p>When the recommendations page is refreshed, a status of <code>Active</code> confirms that the preference is applied to the recommendations, and a status of <code>Inactive</code> confirms that the preference isn't yet applied to recommendations.</p>",
        }),
      ]),
    ),
    externalMetricsPreference: Type.Optional(
      Type.Intersect([
        ExternalMetricsPreferenceSchema,
        Type.Any({
          description:
            "<p> An object that describes the external metrics recommendation preference. </p> <p> If the preference is applied in the latest recommendation refresh, an object with a valid <code>source</code> value appears in the response. If the preference isn't applied to the recommendations already, then this object doesn't appear in the response. </p>",
        }),
      ]),
    ),
  },
  { ref: 'RecommendationPreferencesDetail', description: 'Describes a recommendation preference.' },
)

export type RecommendationPreferencesDetail = Static<typeof RecommendationPreferencesDetailSchema>

export const RecommendationPreferencesDetailsSchema = Type.Array(
  RecommendationPreferencesDetailSchema,
  { ref: 'RecommendationPreferencesDetails' },
)

export type RecommendationPreferencesDetails = Static<typeof RecommendationPreferencesDetailsSchema>

export const GetRecommendationPreferencesResponseSchema = Type.Object(
  {
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            '<p>The token to use to advance to the next page of recommendation preferences.</p> <p>This value is null when there are no more pages of recommendation preferences to return.</p>',
        }),
      ]),
    ),
    recommendationPreferencesDetails: Type.Optional(
      Type.Intersect([
        RecommendationPreferencesDetailsSchema,
        Type.Any({ description: 'An array of objects that describe recommendation preferences.' }),
      ]),
    ),
  },
  { ref: 'GetRecommendationPreferencesResponse' },
)

export type GetRecommendationPreferencesResponse = Static<
  typeof GetRecommendationPreferencesResponseSchema
>

export const GetRecommendationPreferencesRequestSchema = Type.Object(
  {
    resourceType: Type.Intersect([
      ResourceTypeSchema,
      Type.Any({
        description:
          '<p>The target resource type of the recommendation preference for which to return preferences.</p> <p>The <code>Ec2Instance</code> option encompasses standalone instances and instances that are part of Auto Scaling groups. The <code>AutoScalingGroup</code> option encompasses only instances that are part of an Auto Scaling group.</p> <note> <p>The valid values for this parameter are <code>Ec2Instance</code> and <code>AutoScalingGroup</code>.</p> </note>',
      }),
    ]),
    scope: Type.Optional(
      Type.Intersect([
        ScopeSchema,
        Type.Any({
          description:
            '<p>An object that describes the scope of the recommendation preference to return.</p> <p>You can return recommendation preferences that are created at the organization level (for management accounts of an organization only), account level, and resource level. For more information, see <a href="https://docs.aws.amazon.com/compute-optimizer/latest/ug/enhanced-infrastructure-metrics.html">Activating enhanced infrastructure metrics</a> in the <i>Compute Optimizer User Guide</i>.</p>',
        }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description: 'The token to advance to the next page of recommendation preferences.',
        }),
      ]),
    ),
    maxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({
          description:
            '<p>The maximum number of recommendation preferences to return with a single request.</p> <p>To retrieve the remaining results, make another request with the returned <code>nextToken</code> value.</p>',
        }),
      ]),
    ),
  },
  { ref: 'GetRecommendationPreferencesRequest' },
)

export type GetRecommendationPreferencesRequest = Static<
  typeof GetRecommendationPreferencesRequestSchema
>

export const SummaryValueSchema = Type.Number({ ref: 'SummaryValue' })

export type SummaryValue = Static<typeof SummaryValueSchema>

export const FindingReasonCodeSchema = Type.Union(
  [Type.Literal('MemoryOverprovisioned'), Type.Literal('MemoryUnderprovisioned')],
  { ref: 'FindingReasonCode' },
)

export type FindingReasonCode = Static<typeof FindingReasonCodeSchema>

export const ReasonCodeSummarySchema = Type.Object(
  {
    name: Type.Optional(
      Type.Intersect([
        FindingReasonCodeSchema,
        Type.Any({ description: 'The name of the finding reason code.' }),
      ]),
    ),
    value: Type.Optional(
      Type.Intersect([
        SummaryValueSchema,
        Type.Any({ description: 'The value of the finding reason code summary.' }),
      ]),
    ),
  },
  { ref: 'ReasonCodeSummary', description: 'A summary of a finding reason code.' },
)

export type ReasonCodeSummary = Static<typeof ReasonCodeSummarySchema>

export const ReasonCodeSummariesSchema = Type.Array(ReasonCodeSummarySchema, {
  ref: 'ReasonCodeSummaries',
})

export type ReasonCodeSummaries = Static<typeof ReasonCodeSummariesSchema>

export const SummarySchema = Type.Object(
  {
    name: Type.Optional(
      Type.Intersect([
        FindingSchema,
        Type.Any({ description: 'The finding classification of the recommendation.' }),
      ]),
    ),
    value: Type.Optional(
      Type.Intersect([
        SummaryValueSchema,
        Type.Any({ description: 'The value of the recommendation summary.' }),
      ]),
    ),
    reasonCodeSummaries: Type.Optional(
      Type.Intersect([
        ReasonCodeSummariesSchema,
        Type.Any({ description: 'An array of objects that summarize a finding reason code.' }),
      ]),
    ),
  },
  { ref: 'Summary', description: 'The summary of a recommendation.' },
)

export type Summary = Static<typeof SummarySchema>

export const SummariesSchema = Type.Array(SummarySchema, { ref: 'Summaries' })

export type Summaries = Static<typeof SummariesSchema>

export const HighSchema = Type.Integer({ ref: 'High' })

export type High = Static<typeof HighSchema>

export const MediumSchema = Type.Integer({ ref: 'Medium' })

export type Medium = Static<typeof MediumSchema>

export const LowSchema = Type.Integer({ ref: 'Low' })

export type Low = Static<typeof LowSchema>

export const VeryLowSchema = Type.Integer({ ref: 'VeryLow' })

export type VeryLow = Static<typeof VeryLowSchema>

export const CurrentPerformanceRiskRatingsSchema = Type.Object(
  {
    high: Type.Optional(
      Type.Intersect([
        HighSchema,
        Type.Any({
          description:
            'A count of the applicable resource types with a high performance risk rating.',
        }),
      ]),
    ),
    medium: Type.Optional(
      Type.Intersect([
        MediumSchema,
        Type.Any({
          description:
            'A count of the applicable resource types with a medium performance risk rating.',
        }),
      ]),
    ),
    low: Type.Optional(
      Type.Intersect([
        LowSchema,
        Type.Any({
          description:
            'A count of the applicable resource types with a low performance risk rating.',
        }),
      ]),
    ),
    veryLow: Type.Optional(
      Type.Intersect([
        VeryLowSchema,
        Type.Any({
          description:
            'A count of the applicable resource types with a very low performance risk rating.',
        }),
      ]),
    ),
  },
  {
    ref: 'CurrentPerformanceRiskRatings',
    description:
      '<p>Describes the performance risk ratings for a given resource type.</p> <p>Resources with a <code>high</code> or <code>medium</code> rating are at risk of not meeting the performance needs of their workloads, while resources with a <code>low</code> rating are performing well in their workloads.</p>',
  },
)

export type CurrentPerformanceRiskRatings = Static<typeof CurrentPerformanceRiskRatingsSchema>

export const RecommendationSummarySchema = Type.Object(
  {
    summaries: Type.Optional(
      Type.Intersect([
        SummariesSchema,
        Type.Any({ description: 'An array of objects that describe a recommendation summary.' }),
      ]),
    ),
    recommendationResourceType: Type.Optional(
      Type.Intersect([
        RecommendationSourceTypeSchema,
        Type.Any({ description: 'The resource type that the recommendation summary applies to.' }),
      ]),
    ),
    accountId: Type.Optional(
      Type.Intersect([
        AccountIdSchema,
        Type.Any({
          description: 'The Amazon Web Services account ID of the recommendation summary.',
        }),
      ]),
    ),
    savingsOpportunity: Type.Optional(
      Type.Intersect([
        SavingsOpportunitySchema,
        Type.Any({
          description:
            'An object that describes the savings opportunity for a given resource type. Savings opportunity includes the estimated monthly savings amount and percentage.',
        }),
      ]),
    ),
    currentPerformanceRiskRatings: Type.Optional(
      Type.Intersect([
        CurrentPerformanceRiskRatingsSchema,
        Type.Any({
          description:
            'An object that describes the performance risk ratings for a given resource type.',
        }),
      ]),
    ),
  },
  { ref: 'RecommendationSummary', description: 'A summary of a recommendation.' },
)

export type RecommendationSummary = Static<typeof RecommendationSummarySchema>

export const RecommendationSummariesSchema = Type.Array(RecommendationSummarySchema, {
  ref: 'RecommendationSummaries',
})

export type RecommendationSummaries = Static<typeof RecommendationSummariesSchema>

export const GetRecommendationSummariesResponseSchema = Type.Object(
  {
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            '<p>The token to use to advance to the next page of recommendation summaries.</p> <p>This value is null when there are no more pages of recommendation summaries to return.</p>',
        }),
      ]),
    ),
    recommendationSummaries: Type.Optional(
      Type.Intersect([
        RecommendationSummariesSchema,
        Type.Any({ description: 'An array of objects that summarize a recommendation.' }),
      ]),
    ),
  },
  { ref: 'GetRecommendationSummariesResponse' },
)

export type GetRecommendationSummariesResponse = Static<
  typeof GetRecommendationSummariesResponseSchema
>

export const GetRecommendationSummariesRequestSchema = Type.Object(
  {
    accountIds: Type.Optional(
      Type.Intersect([
        AccountIdsSchema,
        Type.Any({
          description:
            '<p>The ID of the Amazon Web Services account for which to return recommendation summaries.</p> <p>If your account is the management account of an organization, use this parameter to specify the member account for which you want to return recommendation summaries.</p> <p>Only one account ID can be specified per request.</p>',
        }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description: 'The token to advance to the next page of recommendation summaries.',
        }),
      ]),
    ),
    maxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({
          description:
            '<p>The maximum number of recommendation summaries to return with a single request.</p> <p>To retrieve the remaining results, make another request with the returned <code>nextToken</code> value.</p>',
        }),
      ]),
    ),
  },
  { ref: 'GetRecommendationSummariesRequest' },
)

export type GetRecommendationSummariesRequest = Static<
  typeof GetRecommendationSummariesRequestSchema
>

export const PutRecommendationPreferencesResponseSchema = Type.Object(
  {},
  { ref: 'PutRecommendationPreferencesResponse' },
)

export type PutRecommendationPreferencesResponse = Static<
  typeof PutRecommendationPreferencesResponseSchema
>

export const PutRecommendationPreferencesRequestSchema = Type.Object(
  {
    resourceType: Type.Intersect([
      ResourceTypeSchema,
      Type.Any({
        description:
          '<p>The target resource type of the recommendation preference to create.</p> <p>The <code>Ec2Instance</code> option encompasses standalone instances and instances that are part of Auto Scaling groups. The <code>AutoScalingGroup</code> option encompasses only instances that are part of an Auto Scaling group.</p> <note> <p>The valid values for this parameter are <code>Ec2Instance</code> and <code>AutoScalingGroup</code>.</p> </note>',
      }),
    ]),
    scope: Type.Optional(
      Type.Intersect([
        ScopeSchema,
        Type.Any({
          description:
            '<p>An object that describes the scope of the recommendation preference to create.</p> <p>You can create recommendation preferences at the organization level (for management accounts of an organization only), account level, and resource level. For more information, see <a href="https://docs.aws.amazon.com/compute-optimizer/latest/ug/enhanced-infrastructure-metrics.html">Activating enhanced infrastructure metrics</a> in the <i>Compute Optimizer User Guide</i>.</p> <note> <p>You cannot create recommendation preferences for Auto Scaling groups at the organization and account levels. You can create recommendation preferences for Auto Scaling groups only at the resource level by specifying a scope name of <code>ResourceArn</code> and a scope value of the Auto Scaling group Amazon Resource Name (ARN). This will configure the preference for all instances that are part of the specified Auto Scaling group. You also cannot create recommendation preferences at the resource level for instances that are part of an Auto Scaling group. You can create recommendation preferences at the resource level only for standalone instances.</p> </note>',
        }),
      ]),
    ),
    enhancedInfrastructureMetrics: Type.Optional(
      Type.Intersect([
        EnhancedInfrastructureMetricsSchema,
        Type.Any({
          description:
            '<p>The status of the enhanced infrastructure metrics recommendation preference to create or update.</p> <p>Specify the <code>Active</code> status to activate the preference, or specify <code>Inactive</code> to deactivate the preference.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/compute-optimizer/latest/ug/enhanced-infrastructure-metrics.html">Enhanced infrastructure metrics</a> in the <i>Compute Optimizer User Guide</i>.</p>',
        }),
      ]),
    ),
    inferredWorkloadTypes: Type.Optional(
      Type.Intersect([
        InferredWorkloadTypesPreferenceSchema,
        Type.Any({
          description:
            '<p>The status of the inferred workload types recommendation preference to create or update.</p> <note> <p>The inferred workload type feature is active by default. To deactivate it, create a recommendation preference.</p> </note> <p>Specify the <code>Inactive</code> status to deactivate the feature, or specify <code>Active</code> to activate it.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/compute-optimizer/latest/ug/inferred-workload-types.html">Inferred workload types</a> in the <i>Compute Optimizer User Guide</i>.</p>',
        }),
      ]),
    ),
    externalMetricsPreference: Type.Optional(
      Type.Intersect([
        ExternalMetricsPreferenceSchema,
        Type.Any({
          description:
            '<p>The provider of the external metrics recommendation preference to create or update.</p> <p>Specify a valid provider in the <code>source</code> field to activate the preference. To delete this preference, see the <a>DeleteRecommendationPreferences</a> action.</p> <p>This preference can only be set for the <code>Ec2Instance</code> resource type.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/compute-optimizer/latest/ug/external-metrics-ingestion.html">External metrics ingestion</a> in the <i>Compute Optimizer User Guide</i>.</p>',
        }),
      ]),
    ),
  },
  { ref: 'PutRecommendationPreferencesRequest' },
)

export type PutRecommendationPreferencesRequest = Static<
  typeof PutRecommendationPreferencesRequestSchema
>

export const UpdateEnrollmentStatusResponseSchema = Type.Object(
  {
    status: Type.Optional(
      Type.Intersect([
        StatusSchema,
        Type.Any({ description: 'The enrollment status of the account.' }),
      ]),
    ),
    statusReason: Type.Optional(
      Type.Intersect([
        StatusReasonSchema,
        Type.Any({
          description:
            'The reason for the enrollment status of the account. For example, an account might show a status of <code>Pending</code> because member accounts of an organization require more time to be enrolled in the service.',
        }),
      ]),
    ),
  },
  { ref: 'UpdateEnrollmentStatusResponse' },
)

export type UpdateEnrollmentStatusResponse = Static<typeof UpdateEnrollmentStatusResponseSchema>

export const UpdateEnrollmentStatusRequestSchema = Type.Object(
  {
    status: Type.Intersect([
      StatusSchema,
      Type.Any({
        description:
          '<p>The new enrollment status of the account.</p> <p>The following status options are available:</p> <ul> <li> <p> <code>Active</code> - Opts in your account to the Compute Optimizer service. Compute Optimizer begins analyzing the configuration and utilization metrics of your Amazon Web Services resources after you opt in. For more information, see <a href="https://docs.aws.amazon.com/compute-optimizer/latest/ug/metrics.html">Metrics analyzed by Compute Optimizer</a> in the <i>Compute Optimizer User Guide</i>.</p> </li> <li> <p> <code>Inactive</code> - Opts out your account from the Compute Optimizer service. Your account\'s recommendations and related metrics data will be deleted from Compute Optimizer after you opt out.</p> </li> </ul> <note> <p>The <code>Pending</code> and <code>Failed</code> options cannot be used to update the enrollment status of an account. They are returned in the response of a request to update the enrollment status of an account.</p> </note>',
      }),
    ]),
    includeMemberAccounts: Type.Optional(
      Type.Intersect([
        IncludeMemberAccountsSchema,
        Type.Any({
          description:
            'Indicates whether to enroll member accounts of the organization if the account is the management account of an organization.',
        }),
      ]),
    ),
  },
  { ref: 'UpdateEnrollmentStatusRequest' },
)

export type UpdateEnrollmentStatusRequest = Static<typeof UpdateEnrollmentStatusRequestSchema>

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
