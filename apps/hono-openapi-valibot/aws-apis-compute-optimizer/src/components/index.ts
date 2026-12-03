import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const DeleteRecommendationPreferencesResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteRecommendationPreferencesResponse' }),
)

export type DeleteRecommendationPreferencesResponse = v.InferOutput<
  typeof DeleteRecommendationPreferencesResponseSchema
>

export const ResourceTypeSchema = v.pipe(
  v.picklist([
    'Ec2Instance',
    'AutoScalingGroup',
    'EbsVolume',
    'LambdaFunction',
    'NotApplicable',
    'EcsService',
  ]),
  v.metadata({ ref: 'ResourceType' }),
)

export type ResourceType = v.InferOutput<typeof ResourceTypeSchema>

export const ScopeNameSchema = v.pipe(
  v.picklist(['Organization', 'AccountId', 'ResourceArn']),
  v.metadata({ ref: 'ScopeName' }),
)

export type ScopeName = v.InferOutput<typeof ScopeNameSchema>

export const ScopeValueSchema = v.pipe(v.string(), v.metadata({ ref: 'ScopeValue' }))

export type ScopeValue = v.InferOutput<typeof ScopeValueSchema>

export const ScopeSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        name: v.intersect([
          ScopeNameSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The name of the scope.</p> <p>The following scopes are possible:</p> <ul> <li> <p> <code>Organization</code> - Specifies that the recommendation preference applies at the organization level, for all member accounts of an organization.</p> </li> <li> <p> <code>AccountId</code> - Specifies that the recommendation preference applies at the account level, for all resources of a given resource type in an account.</p> </li> <li> <p> <code>ResourceArn</code> - Specifies that the recommendation preference applies at the individual resource level.</p> </li> </ul>',
            ),
          ),
        ]),
        value: v.intersect([
          ScopeValueSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The value of the scope.</p> <p>If you specified the <code>name</code> of the scope as:</p> <ul> <li> <p> <code>Organization</code> - The <code>value</code> must be <code>ALL_ACCOUNTS</code>.</p> </li> <li> <p> <code>AccountId</code> - The <code>value</code> must be a 12-digit Amazon Web Services account ID.</p> </li> <li> <p> <code>ResourceArn</code> - The <code>value</code> must be the Amazon Resource Name (ARN) of an EC2 instance or an Auto Scaling group.</p> </li> </ul> <p>Only EC2 instance and Auto Scaling group ARNs are currently supported.</p>',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      '<p>Describes the scope of a recommendation preference.</p> <p>Recommendation preferences can be created at the organization level (for management accounts of an organization only), account level, and resource level. For more information, see <a href="https://docs.aws.amazon.com/compute-optimizer/latest/ug/enhanced-infrastructure-metrics.html">Activating enhanced infrastructure metrics</a> in the <i>Compute Optimizer User Guide</i>.</p> <note> <p>You cannot create recommendation preferences for Auto Scaling groups at the organization and account levels. You can create recommendation preferences for Auto Scaling groups only at the resource level by specifying a scope name of <code>ResourceArn</code> and a scope value of the Auto Scaling group Amazon Resource Name (ARN). This will configure the preference for all instances that are part of the specified Auto Scaling group. You also cannot create recommendation preferences at the resource level for instances that are part of an Auto Scaling group. You can create recommendation preferences at the resource level only for standalone instances.</p> </note>',
    ),
  ),
  v.metadata({ ref: 'Scope' }),
)

export type Scope = v.InferOutput<typeof ScopeSchema>

export const RecommendationPreferenceNameSchema = v.pipe(
  v.picklist([
    'EnhancedInfrastructureMetrics',
    'InferredWorkloadTypes',
    'ExternalMetricsPreference',
  ]),
  v.metadata({ ref: 'RecommendationPreferenceName' }),
)

export type RecommendationPreferenceName = v.InferOutput<typeof RecommendationPreferenceNameSchema>

export const RecommendationPreferenceNamesSchema = v.pipe(
  v.array(RecommendationPreferenceNameSchema),
  v.metadata({ ref: 'RecommendationPreferenceNames' }),
)

export type RecommendationPreferenceNames = v.InferOutput<
  typeof RecommendationPreferenceNamesSchema
>

export const DeleteRecommendationPreferencesRequestSchema = v.pipe(
  v.object({
    resourceType: v.intersect([
      ResourceTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The target resource type of the recommendation preference to delete.</p> <p>The <code>Ec2Instance</code> option encompasses standalone instances and instances that are part of Auto Scaling groups. The <code>AutoScalingGroup</code> option encompasses only instances that are part of an Auto Scaling group.</p> <note> <p>The valid values for this parameter are <code>Ec2Instance</code> and <code>AutoScalingGroup</code>.</p> </note>',
        ),
      ),
    ]),
    scope: v.optional(
      v.intersect([
        ScopeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>An object that describes the scope of the recommendation preference to delete.</p> <p>You can delete recommendation preferences that are created at the organization level (for management accounts of an organization only), account level, and resource level. For more information, see <a href="https://docs.aws.amazon.com/compute-optimizer/latest/ug/enhanced-infrastructure-metrics.html">Activating enhanced infrastructure metrics</a> in the <i>Compute Optimizer User Guide</i>.</p>',
          ),
        ),
      ]),
    ),
    recommendationPreferenceNames: v.intersect([
      RecommendationPreferenceNamesSchema,
      v.pipe(v.any(), v.description('The name of the recommendation preference to delete.')),
    ]),
  }),
  v.metadata({ ref: 'DeleteRecommendationPreferencesRequest' }),
)

export type DeleteRecommendationPreferencesRequest = v.InferOutput<
  typeof DeleteRecommendationPreferencesRequestSchema
>

export const OptInRequiredExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'OptInRequiredException' }),
)

export type OptInRequiredException = v.InferOutput<typeof OptInRequiredExceptionSchema>

export const InternalServerExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InternalServerException' }),
)

export type InternalServerException = v.InferOutput<typeof InternalServerExceptionSchema>

export const ServiceUnavailableExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ServiceUnavailableException' }),
)

export type ServiceUnavailableException = v.InferOutput<typeof ServiceUnavailableExceptionSchema>

export const AccessDeniedExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'AccessDeniedException' }),
)

export type AccessDeniedException = v.InferOutput<typeof AccessDeniedExceptionSchema>

export const InvalidParameterValueExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidParameterValueException' }),
)

export type InvalidParameterValueException = v.InferOutput<
  typeof InvalidParameterValueExceptionSchema
>

export const ResourceNotFoundExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ResourceNotFoundException' }),
)

export type ResourceNotFoundException = v.InferOutput<typeof ResourceNotFoundExceptionSchema>

export const MissingAuthenticationTokenSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'MissingAuthenticationToken' }),
)

export type MissingAuthenticationToken = v.InferOutput<typeof MissingAuthenticationTokenSchema>

export const ThrottlingExceptionSchema = v.pipe(v.any(), v.metadata({ ref: 'ThrottlingException' }))

export type ThrottlingException = v.InferOutput<typeof ThrottlingExceptionSchema>

export const JobIdSchema = v.pipe(v.string(), v.metadata({ ref: 'JobId' }))

export type JobId = v.InferOutput<typeof JobIdSchema>

export const DestinationBucketSchema = v.pipe(v.string(), v.metadata({ ref: 'DestinationBucket' }))

export type DestinationBucket = v.InferOutput<typeof DestinationBucketSchema>

export const DestinationKeySchema = v.pipe(v.string(), v.metadata({ ref: 'DestinationKey' }))

export type DestinationKey = v.InferOutput<typeof DestinationKeySchema>

export const MetadataKeySchema = v.pipe(v.string(), v.metadata({ ref: 'MetadataKey' }))

export type MetadataKey = v.InferOutput<typeof MetadataKeySchema>

export const S3DestinationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        bucket: v.intersect([
          DestinationBucketSchema,
          v.pipe(
            v.any(),
            v.description(
              'The name of the Amazon S3 bucket used as the destination of an export file.',
            ),
          ),
        ]),
        key: v.intersect([
          DestinationKeySchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The Amazon S3 bucket key of an export file.</p> <p>The key uniquely identifies the object, or export file, in the S3 bucket.</p>',
            ),
          ),
        ]),
        metadataKey: v.intersect([
          MetadataKeySchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The Amazon S3 bucket key of a metadata file.</p> <p>The key uniquely identifies the object, or metadata file, in the S3 bucket.</p>',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'Describes the destination Amazon Simple Storage Service (Amazon S3) bucket name and object keys of a recommendations export file, and its associated metadata file.',
    ),
  ),
  v.metadata({ ref: 'S3Destination' }),
)

export type S3Destination = v.InferOutput<typeof S3DestinationSchema>

export const ExportDestinationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        s3: v.intersect([
          S3DestinationSchema,
          v.pipe(
            v.any(),
            v.description(
              'An object that describes the destination Amazon Simple Storage Service (Amazon S3) bucket name and object keys of a recommendations export file, and its associated metadata file.',
            ),
          ),
        ]),
      }),
    ),
    v.description('Describes the destination of the recommendations export and metadata files.'),
  ),
  v.metadata({ ref: 'ExportDestination' }),
)

export type ExportDestination = v.InferOutput<typeof ExportDestinationSchema>

export const JobStatusSchema = v.pipe(
  v.picklist(['Queued', 'InProgress', 'Complete', 'Failed']),
  v.metadata({ ref: 'JobStatus' }),
)

export type JobStatus = v.InferOutput<typeof JobStatusSchema>

export const CreationTimestampSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  v.metadata({ ref: 'CreationTimestamp' }),
)

export type CreationTimestamp = v.InferOutput<typeof CreationTimestampSchema>

export const LastUpdatedTimestampSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  v.metadata({ ref: 'LastUpdatedTimestamp' }),
)

export type LastUpdatedTimestamp = v.InferOutput<typeof LastUpdatedTimestampSchema>

export const FailureReasonSchema = v.pipe(v.string(), v.metadata({ ref: 'FailureReason' }))

export type FailureReason = v.InferOutput<typeof FailureReasonSchema>

export const RecommendationExportJobSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        jobId: v.intersect([
          JobIdSchema,
          v.pipe(v.any(), v.description('The identification number of the export job.')),
        ]),
        destination: v.intersect([
          ExportDestinationSchema,
          v.pipe(
            v.any(),
            v.description('An object that describes the destination of the export file.'),
          ),
        ]),
        resourceType: v.intersect([
          ResourceTypeSchema,
          v.pipe(v.any(), v.description('The resource type of the exported recommendations.')),
        ]),
        status: v.intersect([
          JobStatusSchema,
          v.pipe(v.any(), v.description('The status of the export job.')),
        ]),
        creationTimestamp: v.intersect([
          CreationTimestampSchema,
          v.pipe(v.any(), v.description('The timestamp of when the export job was created.')),
        ]),
        lastUpdatedTimestamp: v.intersect([
          LastUpdatedTimestampSchema,
          v.pipe(v.any(), v.description('The timestamp of when the export job was last updated.')),
        ]),
        failureReason: v.intersect([
          FailureReasonSchema,
          v.pipe(v.any(), v.description('The reason for an export job failure.')),
        ]),
      }),
    ),
    v.description(
      '<p>Describes a recommendation export job.</p> <p>Use the <a>DescribeRecommendationExportJobs</a> action to view your recommendation export jobs.</p> <p>Use the <a>ExportAutoScalingGroupRecommendations</a> or <a>ExportEC2InstanceRecommendations</a> actions to request an export of your recommendations.</p>',
    ),
  ),
  v.metadata({ ref: 'RecommendationExportJob' }),
)

export type RecommendationExportJob = v.InferOutput<typeof RecommendationExportJobSchema>

export const RecommendationExportJobsSchema = v.pipe(
  v.array(RecommendationExportJobSchema),
  v.metadata({ ref: 'RecommendationExportJobs' }),
)

export type RecommendationExportJobs = v.InferOutput<typeof RecommendationExportJobsSchema>

export const NextTokenSchema = v.pipe(v.string(), v.metadata({ ref: 'NextToken' }))

export type NextToken = v.InferOutput<typeof NextTokenSchema>

export const DescribeRecommendationExportJobsResponseSchema = v.pipe(
  v.partial(
    v.object({
      recommendationExportJobs: v.intersect([
        RecommendationExportJobsSchema,
        v.pipe(
          v.any(),
          v.description('An array of objects that describe recommendation export jobs.'),
        ),
      ]),
      nextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The token to use to advance to the next page of export jobs.</p> <p>This value is null when there are no more pages of export jobs to return.</p>',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribeRecommendationExportJobsResponse' }),
)

export type DescribeRecommendationExportJobsResponse = v.InferOutput<
  typeof DescribeRecommendationExportJobsResponseSchema
>

export const JobIdsSchema = v.pipe(v.array(JobIdSchema), v.metadata({ ref: 'JobIds' }))

export type JobIds = v.InferOutput<typeof JobIdsSchema>

export const JobFilterNameSchema = v.pipe(
  v.picklist(['ResourceType', 'JobStatus']),
  v.metadata({ ref: 'JobFilterName' }),
)

export type JobFilterName = v.InferOutput<typeof JobFilterNameSchema>

export const FilterValueSchema = v.pipe(v.string(), v.metadata({ ref: 'FilterValue' }))

export type FilterValue = v.InferOutput<typeof FilterValueSchema>

export const FilterValuesSchema = v.pipe(
  v.array(FilterValueSchema),
  v.metadata({ ref: 'FilterValues' }),
)

export type FilterValues = v.InferOutput<typeof FilterValuesSchema>

export const JobFilterSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        name: v.intersect([
          JobFilterNameSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The name of the filter.</p> <p>Specify <code>ResourceType</code> to return export jobs of a specific resource type (for example, <code>Ec2Instance</code>).</p> <p>Specify <code>JobStatus</code> to return export jobs with a specific status (e.g, <code>Complete</code>).</p>',
            ),
          ),
        ]),
        values: v.intersect([
          FilterValuesSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The value of the filter.</p> <p>The valid values for this parameter are as follows, depending on what you specify for the <code>name</code> parameter:</p> <ul> <li> <p>Specify <code>Ec2Instance</code> or <code>AutoScalingGroup</code> if you specify the <code>name</code> parameter as <code>ResourceType</code>. There is no filter for EBS volumes because volume recommendations cannot be exported at this time.</p> </li> <li> <p>Specify <code>Queued</code>, <code>InProgress</code>, <code>Complete</code>, or <code>Failed</code> if you specify the <code>name</code> parameter as <code>JobStatus</code>.</p> </li> </ul>',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      '<p>Describes a filter that returns a more specific list of recommendation export jobs. Use this filter with the <a>DescribeRecommendationExportJobs</a> action.</p> <p>You can use <code>EBSFilter</code> with the <a>GetEBSVolumeRecommendations</a> action, <code>LambdaFunctionRecommendationFilter</code> with the <a>GetLambdaFunctionRecommendations</a> action, and <code>Filter</code> with the <a>GetAutoScalingGroupRecommendations</a> and <a>GetEC2InstanceRecommendations</a> actions.</p>',
    ),
  ),
  v.metadata({ ref: 'JobFilter' }),
)

export type JobFilter = v.InferOutput<typeof JobFilterSchema>

export const JobFiltersSchema = v.pipe(v.array(JobFilterSchema), v.metadata({ ref: 'JobFilters' }))

export type JobFilters = v.InferOutput<typeof JobFiltersSchema>

export const MaxResultsSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(1000)),
  v.metadata({ ref: 'MaxResults' }),
)

export type MaxResults = v.InferOutput<typeof MaxResultsSchema>

export const DescribeRecommendationExportJobsRequestSchema = v.pipe(
  v.partial(
    v.object({
      jobIds: v.intersect([
        JobIdsSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The identification numbers of the export jobs to return.</p> <p>An export job ID is returned when you create an export using the <a>ExportAutoScalingGroupRecommendations</a> or <a>ExportEC2InstanceRecommendations</a> actions.</p> <p>All export jobs created in the last seven days are returned if this parameter is omitted.</p>',
          ),
        ),
      ]),
      filters: v.intersect([
        JobFiltersSchema,
        v.pipe(
          v.any(),
          v.description(
            'An array of objects to specify a filter that returns a more specific list of export jobs.',
          ),
        ),
      ]),
      nextToken: v.intersect([
        NextTokenSchema,
        v.pipe(v.any(), v.description('The token to advance to the next page of export jobs.')),
      ]),
      maxResults: v.intersect([
        MaxResultsSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The maximum number of export jobs to return with a single request.</p> <p>To retrieve the remaining results, make another request with the returned <code>nextToken</code> value.</p>',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribeRecommendationExportJobsRequest' }),
)

export type DescribeRecommendationExportJobsRequest = v.InferOutput<
  typeof DescribeRecommendationExportJobsRequestSchema
>

export const ExportAutoScalingGroupRecommendationsResponseSchema = v.pipe(
  v.partial(
    v.object({
      jobId: v.intersect([
        JobIdSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The identification number of the export job.</p> <p>Use the <a>DescribeRecommendationExportJobs</a> action, and specify the job ID to view the status of an export job.</p>',
          ),
        ),
      ]),
      s3Destination: v.intersect([
        S3DestinationSchema,
        v.pipe(
          v.any(),
          v.description(
            'An object that describes the destination Amazon S3 bucket of a recommendations export file.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ExportAutoScalingGroupRecommendationsResponse' }),
)

export type ExportAutoScalingGroupRecommendationsResponse = v.InferOutput<
  typeof ExportAutoScalingGroupRecommendationsResponseSchema
>

export const AccountIdSchema = v.pipe(v.string(), v.metadata({ ref: 'AccountId' }))

export type AccountId = v.InferOutput<typeof AccountIdSchema>

export const AccountIdsSchema = v.pipe(v.array(AccountIdSchema), v.metadata({ ref: 'AccountIds' }))

export type AccountIds = v.InferOutput<typeof AccountIdsSchema>

export const FilterNameSchema = v.pipe(
  v.picklist(['Finding', 'FindingReasonCodes', 'RecommendationSourceType']),
  v.metadata({ ref: 'FilterName' }),
)

export type FilterName = v.InferOutput<typeof FilterNameSchema>

export const FilterSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        name: v.intersect([
          FilterNameSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The name of the filter.</p> <p>Specify <code>Finding</code> to return recommendations with a specific finding classification (for example, <code>Underprovisioned</code>).</p> <p>Specify <code>RecommendationSourceType</code> to return recommendations of a specific resource type (for example, <code>Ec2Instance</code>).</p> <p>Specify <code>FindingReasonCodes</code> to return recommendations with a specific finding reason code (for example, <code>CPUUnderprovisioned</code>).</p>',
            ),
          ),
        ]),
        values: v.intersect([
          FilterValuesSchema,
          v.pipe(
            v.any(),
            v.description(
              "<p>The value of the filter.</p> <p>The valid values for this parameter are as follows, depending on what you specify for the <code>name</code> parameter and the resource type that you wish to filter results for:</p> <ul> <li> <p>Specify <code>Optimized</code> or <code>NotOptimized</code> if you specify the <code>name</code> parameter as <code>Finding</code> and you want to filter results for Auto Scaling groups.</p> </li> <li> <p>Specify <code>Underprovisioned</code>, <code>Overprovisioned</code>, or <code>Optimized</code> if you specify the <code>name</code> parameter as <code>Finding</code> and you want to filter results for EC2 instances.</p> </li> <li> <p>Specify <code>Ec2Instance</code> or <code>AutoScalingGroup</code> if you specify the <code>name</code> parameter as <code>RecommendationSourceType</code>.</p> </li> <li> <p>Specify one of the following options if you specify the <code>name</code> parameter as <code>FindingReasonCodes</code>:</p> <ul> <li> <p> <b> <code>CPUOverprovisioned</code> </b> — The instance’s CPU configuration can be sized down while still meeting the performance requirements of your workload.</p> </li> <li> <p> <b> <code>CPUUnderprovisioned</code> </b> — The instance’s CPU configuration doesn't meet the performance requirements of your workload and there is an alternative instance type that provides better CPU performance.</p> </li> <li> <p> <b> <code>MemoryOverprovisioned</code> </b> — The instance’s memory configuration can be sized down while still meeting the performance requirements of your workload.</p> </li> <li> <p> <b> <code>MemoryUnderprovisioned</code> </b> — The instance’s memory configuration doesn't meet the performance requirements of your workload and there is an alternative instance type that provides better memory performance.</p> </li> <li> <p> <b> <code>EBSThroughputOverprovisioned</code> </b> — The instance’s EBS throughput configuration can be sized down while still meeting the performance requirements of your workload.</p> </li> <li> <p> <b> <code>EBSThroughputUnderprovisioned</code> </b> — The instance’s EBS throughput configuration doesn't meet the performance requirements of your workload and there is an alternative instance type that provides better EBS throughput performance.</p> </li> <li> <p> <b> <code>EBSIOPSOverprovisioned</code> </b> — The instance’s EBS IOPS configuration can be sized down while still meeting the performance requirements of your workload.</p> </li> <li> <p> <b> <code>EBSIOPSUnderprovisioned</code> </b> — The instance’s EBS IOPS configuration doesn't meet the performance requirements of your workload and there is an alternative instance type that provides better EBS IOPS performance.</p> </li> <li> <p> <b> <code>NetworkBandwidthOverprovisioned</code> </b> — The instance’s network bandwidth configuration can be sized down while still meeting the performance requirements of your workload.</p> </li> <li> <p> <b> <code>NetworkBandwidthUnderprovisioned</code> </b> — The instance’s network bandwidth configuration doesn't meet the performance requirements of your workload and there is an alternative instance type that provides better network bandwidth performance. This finding reason happens when the <code>NetworkIn</code> or <code>NetworkOut</code> performance of an instance is impacted.</p> </li> <li> <p> <b> <code>NetworkPPSOverprovisioned</code> </b> — The instance’s network PPS (packets per second) configuration can be sized down while still meeting the performance requirements of your workload.</p> </li> <li> <p> <b> <code>NetworkPPSUnderprovisioned</code> </b> — The instance’s network PPS (packets per second) configuration doesn't meet the performance requirements of your workload and there is an alternative instance type that provides better network PPS performance.</p> </li> <li> <p> <b> <code>DiskIOPSOverprovisioned</code> </b> — The instance’s disk IOPS configuration can be sized down while still meeting the performance requirements of your workload.</p> </li> <li> <p> <b> <code>DiskIOPSUnderprovisioned</code> </b> — The instance’s disk IOPS configuration doesn't meet the performance requirements of your workload and there is an alternative instance type that provides better disk IOPS performance.</p> </li> <li> <p> <b> <code>DiskThroughputOverprovisioned</code> </b> — The instance’s disk throughput configuration can be sized down while still meeting the performance requirements of your workload.</p> </li> <li> <p> <b> <code>DiskThroughputUnderprovisioned</code> </b> — The instance’s disk throughput configuration doesn't meet the performance requirements of your workload and there is an alternative instance type that provides better disk throughput performance.</p> </li> </ul> </li> </ul>",
            ),
          ),
        ]),
      }),
    ),
    v.description(
      '<p>Describes a filter that returns a more specific list of recommendations. Use this filter with the <a>GetAutoScalingGroupRecommendations</a> and <a>GetEC2InstanceRecommendations</a> actions.</p> <p>You can use <code>EBSFilter</code> with the <a>GetEBSVolumeRecommendations</a> action, <code>LambdaFunctionRecommendationFilter</code> with the <a>GetLambdaFunctionRecommendations</a> action, and <code>JobFilter</code> with the <a>DescribeRecommendationExportJobs</a> action.</p>',
    ),
  ),
  v.metadata({ ref: 'Filter' }),
)

export type Filter = v.InferOutput<typeof FilterSchema>

export const FiltersSchema = v.pipe(v.array(FilterSchema), v.metadata({ ref: 'Filters' }))

export type Filters = v.InferOutput<typeof FiltersSchema>

export const ExportableAutoScalingGroupFieldSchema = v.pipe(
  v.picklist([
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
  ]),
  v.metadata({ ref: 'ExportableAutoScalingGroupField' }),
)

export type ExportableAutoScalingGroupField = v.InferOutput<
  typeof ExportableAutoScalingGroupFieldSchema
>

export const ExportableAutoScalingGroupFieldsSchema = v.pipe(
  v.array(ExportableAutoScalingGroupFieldSchema),
  v.metadata({ ref: 'ExportableAutoScalingGroupFields' }),
)

export type ExportableAutoScalingGroupFields = v.InferOutput<
  typeof ExportableAutoScalingGroupFieldsSchema
>

export const DestinationKeyPrefixSchema = v.pipe(
  v.string(),
  v.metadata({ ref: 'DestinationKeyPrefix' }),
)

export type DestinationKeyPrefix = v.InferOutput<typeof DestinationKeyPrefixSchema>

export const S3DestinationConfigSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        bucket: v.intersect([
          DestinationBucketSchema,
          v.pipe(
            v.any(),
            v.description(
              'The name of the Amazon S3 bucket to use as the destination for an export job.',
            ),
          ),
        ]),
        keyPrefix: v.intersect([
          DestinationKeyPrefixSchema,
          v.pipe(v.any(), v.description('The Amazon S3 bucket prefix for an export job.')),
        ]),
      }),
    ),
    v.description(
      '<p>Describes the destination Amazon Simple Storage Service (Amazon S3) bucket name and key prefix for a recommendations export job.</p> <p>You must create the destination Amazon S3 bucket for your recommendations export before you create the export job. Compute Optimizer does not create the S3 bucket for you. After you create the S3 bucket, ensure that it has the required permission policy to allow Compute Optimizer to write the export file to it. If you plan to specify an object prefix when you create the export job, you must include the object prefix in the policy that you add to the S3 bucket. For more information, see <a href="https://docs.aws.amazon.com/compute-optimizer/latest/ug/create-s3-bucket-policy-for-compute-optimizer.html">Amazon S3 Bucket Policy for Compute Optimizer</a> in the <i>Compute Optimizer User Guide</i>.</p>',
    ),
  ),
  v.metadata({ ref: 'S3DestinationConfig' }),
)

export type S3DestinationConfig = v.InferOutput<typeof S3DestinationConfigSchema>

export const FileFormatSchema = v.pipe(v.literal('Csv'), v.metadata({ ref: 'FileFormat' }))

export type FileFormat = v.InferOutput<typeof FileFormatSchema>

export const IncludeMemberAccountsSchema = v.pipe(
  v.boolean(),
  v.metadata({ ref: 'IncludeMemberAccounts' }),
)

export type IncludeMemberAccounts = v.InferOutput<typeof IncludeMemberAccountsSchema>

export const CpuVendorArchitectureSchema = v.pipe(
  v.picklist(['AWS_ARM64', 'CURRENT']),
  v.metadata({ ref: 'CpuVendorArchitecture' }),
)

export type CpuVendorArchitecture = v.InferOutput<typeof CpuVendorArchitectureSchema>

export const CpuVendorArchitecturesSchema = v.pipe(
  v.array(CpuVendorArchitectureSchema),
  v.metadata({ ref: 'CpuVendorArchitectures' }),
)

export type CpuVendorArchitectures = v.InferOutput<typeof CpuVendorArchitecturesSchema>

export const RecommendationPreferencesSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        cpuVendorArchitectures: v.intersect([
          CpuVendorArchitecturesSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>Specifies the CPU vendor and architecture for Amazon EC2 instance and Auto Scaling group recommendations.</p> <p>For example, when you specify <code>AWS_ARM64</code> with:</p> <ul> <li> <p>A <a>GetEC2InstanceRecommendations</a> or <a>GetAutoScalingGroupRecommendations</a> request, Compute Optimizer returns recommendations that consist of Graviton2 instance types only.</p> </li> <li> <p>A <a>GetEC2RecommendationProjectedMetrics</a> request, Compute Optimizer returns projected utilization metrics for Graviton2 instance type recommendations only.</p> </li> <li> <p>A <a>ExportEC2InstanceRecommendations</a> or <a>ExportAutoScalingGroupRecommendations</a> request, Compute Optimizer exports recommendations that consist of Graviton2 instance types only.</p> </li> </ul>',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'Describes the recommendation preferences to return in the response of a <a>GetAutoScalingGroupRecommendations</a>, <a>GetEC2InstanceRecommendations</a>, and <a>GetEC2RecommendationProjectedMetrics</a> request.',
    ),
  ),
  v.metadata({ ref: 'RecommendationPreferences' }),
)

export type RecommendationPreferences = v.InferOutput<typeof RecommendationPreferencesSchema>

export const ExportAutoScalingGroupRecommendationsRequestSchema = v.pipe(
  v.object({
    accountIds: v.optional(
      v.intersect([
        AccountIdsSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The IDs of the Amazon Web Services accounts for which to export Auto Scaling group recommendations.</p> <p>If your account is the management account of an organization, use this parameter to specify the member account for which you want to export recommendations.</p> <p>This parameter cannot be specified together with the include member accounts parameter. The parameters are mutually exclusive.</p> <p>Recommendations for member accounts are not included in the export if this parameter, or the include member accounts parameter, is omitted.</p> <p>You can specify multiple account IDs per request.</p>',
          ),
        ),
      ]),
    ),
    filters: v.optional(
      v.intersect([
        FiltersSchema,
        v.pipe(
          v.any(),
          v.description(
            'An array of objects to specify a filter that exports a more specific set of Auto Scaling group recommendations.',
          ),
        ),
      ]),
    ),
    fieldsToExport: v.optional(
      v.intersect([
        ExportableAutoScalingGroupFieldsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The recommendations data to include in the export file. For more information about the fields that can be exported, see <a href="https://docs.aws.amazon.com/compute-optimizer/latest/ug/exporting-recommendations.html#exported-files">Exported files</a> in the <i>Compute Optimizer User Guide</i>.',
          ),
        ),
      ]),
    ),
    s3DestinationConfig: v.intersect([
      S3DestinationConfigSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>An object to specify the destination Amazon Simple Storage Service (Amazon S3) bucket name and key prefix for the export job.</p> <p>You must create the destination Amazon S3 bucket for your recommendations export before you create the export job. Compute Optimizer does not create the S3 bucket for you. After you create the S3 bucket, ensure that it has the required permissions policy to allow Compute Optimizer to write the export file to it. If you plan to specify an object prefix when you create the export job, you must include the object prefix in the policy that you add to the S3 bucket. For more information, see <a href="https://docs.aws.amazon.com/compute-optimizer/latest/ug/create-s3-bucket-policy-for-compute-optimizer.html">Amazon S3 Bucket Policy for Compute Optimizer</a> in the <i>Compute Optimizer User Guide</i>.</p>',
        ),
      ),
    ]),
    fileFormat: v.optional(
      v.intersect([
        FileFormatSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The format of the export file.</p> <p>The only export file format currently supported is <code>Csv</code>.</p>',
          ),
        ),
      ]),
    ),
    includeMemberAccounts: v.optional(
      v.intersect([
        IncludeMemberAccountsSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Indicates whether to include recommendations for resources in all member accounts of the organization if your account is the management account of an organization.</p> <p>The member accounts must also be opted in to Compute Optimizer, and trusted access for Compute Optimizer must be enabled in the organization account. For more information, see <a href="https://docs.aws.amazon.com/compute-optimizer/latest/ug/security-iam.html#trusted-service-access">Compute Optimizer and Amazon Web Services Organizations trusted access</a> in the <i>Compute Optimizer User Guide</i>.</p> <p>Recommendations for member accounts of the organization are not included in the export file if this parameter is omitted.</p> <p>This parameter cannot be specified together with the account IDs parameter. The parameters are mutually exclusive.</p> <p>Recommendations for member accounts are not included in the export if this parameter, or the account IDs parameter, is omitted.</p>',
          ),
        ),
      ]),
    ),
    recommendationPreferences: v.optional(
      v.intersect([
        RecommendationPreferencesSchema,
        v.pipe(
          v.any(),
          v.description(
            'An object to specify the preferences for the Auto Scaling group recommendations to export.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'ExportAutoScalingGroupRecommendationsRequest' }),
)

export type ExportAutoScalingGroupRecommendationsRequest = v.InferOutput<
  typeof ExportAutoScalingGroupRecommendationsRequestSchema
>

export const LimitExceededExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'LimitExceededException' }),
)

export type LimitExceededException = v.InferOutput<typeof LimitExceededExceptionSchema>

export const ExportEBSVolumeRecommendationsResponseSchema = v.pipe(
  v.partial(
    v.object({
      jobId: v.intersect([
        JobIdSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The identification number of the export job.</p> <p>Use the <a>DescribeRecommendationExportJobs</a> action, and specify the job ID to view the status of an export job.</p>',
          ),
        ),
      ]),
      s3Destination: S3DestinationSchema,
    }),
  ),
  v.metadata({ ref: 'ExportEBSVolumeRecommendationsResponse' }),
)

export type ExportEBSVolumeRecommendationsResponse = v.InferOutput<
  typeof ExportEBSVolumeRecommendationsResponseSchema
>

export const EBSFilterNameSchema = v.pipe(
  v.literal('Finding'),
  v.metadata({ ref: 'EBSFilterName' }),
)

export type EBSFilterName = v.InferOutput<typeof EBSFilterNameSchema>

export const EBSFilterSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        name: v.intersect([
          EBSFilterNameSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The name of the filter.</p> <p>Specify <code>Finding</code> to return recommendations with a specific finding classification (for example, <code>NotOptimized</code>).</p>',
            ),
          ),
        ]),
        values: v.intersect([
          FilterValuesSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The value of the filter.</p> <p>The valid values are <code>Optimized</code>, or <code>NotOptimized</code>.</p>',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      '<p>Describes a filter that returns a more specific list of Amazon Elastic Block Store (Amazon EBS) volume recommendations. Use this filter with the <a>GetEBSVolumeRecommendations</a> action.</p> <p>You can use <code>LambdaFunctionRecommendationFilter</code> with the <a>GetLambdaFunctionRecommendations</a> action, <code>JobFilter</code> with the <a>DescribeRecommendationExportJobs</a> action, and <code>Filter</code> with the <a>GetAutoScalingGroupRecommendations</a> and <a>GetEC2InstanceRecommendations</a> actions.</p>',
    ),
  ),
  v.metadata({ ref: 'EBSFilter' }),
)

export type EBSFilter = v.InferOutput<typeof EBSFilterSchema>

export const EBSFiltersSchema = v.pipe(v.array(EBSFilterSchema), v.metadata({ ref: 'EBSFilters' }))

export type EBSFilters = v.InferOutput<typeof EBSFiltersSchema>

export const ExportableVolumeFieldSchema = v.pipe(
  v.picklist([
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
  ]),
  v.metadata({ ref: 'ExportableVolumeField' }),
)

export type ExportableVolumeField = v.InferOutput<typeof ExportableVolumeFieldSchema>

export const ExportableVolumeFieldsSchema = v.pipe(
  v.array(ExportableVolumeFieldSchema),
  v.metadata({ ref: 'ExportableVolumeFields' }),
)

export type ExportableVolumeFields = v.InferOutput<typeof ExportableVolumeFieldsSchema>

export const ExportEBSVolumeRecommendationsRequestSchema = v.pipe(
  v.object({
    accountIds: v.optional(
      v.intersect([
        AccountIdsSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The IDs of the Amazon Web Services accounts for which to export Amazon EBS volume recommendations.</p> <p>If your account is the management account of an organization, use this parameter to specify the member account for which you want to export recommendations.</p> <p>This parameter cannot be specified together with the include member accounts parameter. The parameters are mutually exclusive.</p> <p>Recommendations for member accounts are not included in the export if this parameter, or the include member accounts parameter, is omitted.</p> <p>You can specify multiple account IDs per request.</p>',
          ),
        ),
      ]),
    ),
    filters: v.optional(
      v.intersect([
        EBSFiltersSchema,
        v.pipe(
          v.any(),
          v.description(
            'An array of objects to specify a filter that exports a more specific set of Amazon EBS volume recommendations.',
          ),
        ),
      ]),
    ),
    fieldsToExport: v.optional(
      v.intersect([
        ExportableVolumeFieldsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The recommendations data to include in the export file. For more information about the fields that can be exported, see <a href="https://docs.aws.amazon.com/compute-optimizer/latest/ug/exporting-recommendations.html#exported-files">Exported files</a> in the <i>Compute Optimizer User Guide</i>.',
          ),
        ),
      ]),
    ),
    s3DestinationConfig: S3DestinationConfigSchema,
    fileFormat: v.optional(
      v.intersect([
        FileFormatSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The format of the export file.</p> <p>The only export file format currently supported is <code>Csv</code>.</p>',
          ),
        ),
      ]),
    ),
    includeMemberAccounts: v.optional(
      v.intersect([
        IncludeMemberAccountsSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Indicates whether to include recommendations for resources in all member accounts of the organization if your account is the management account of an organization.</p> <p>The member accounts must also be opted in to Compute Optimizer, and trusted access for Compute Optimizer must be enabled in the organization account. For more information, see <a href="https://docs.aws.amazon.com/compute-optimizer/latest/ug/security-iam.html#trusted-service-access">Compute Optimizer and Amazon Web Services Organizations trusted access</a> in the <i>Compute Optimizer User Guide</i>.</p> <p>Recommendations for member accounts of the organization are not included in the export file if this parameter is omitted.</p> <p>This parameter cannot be specified together with the account IDs parameter. The parameters are mutually exclusive.</p> <p>Recommendations for member accounts are not included in the export if this parameter, or the account IDs parameter, is omitted.</p>',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'ExportEBSVolumeRecommendationsRequest' }),
)

export type ExportEBSVolumeRecommendationsRequest = v.InferOutput<
  typeof ExportEBSVolumeRecommendationsRequestSchema
>

export const ExportEC2InstanceRecommendationsResponseSchema = v.pipe(
  v.partial(
    v.object({
      jobId: v.intersect([
        JobIdSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The identification number of the export job.</p> <p>Use the <a>DescribeRecommendationExportJobs</a> action, and specify the job ID to view the status of an export job.</p>',
          ),
        ),
      ]),
      s3Destination: v.intersect([
        S3DestinationSchema,
        v.pipe(
          v.any(),
          v.description(
            'An object that describes the destination Amazon S3 bucket of a recommendations export file.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ExportEC2InstanceRecommendationsResponse' }),
)

export type ExportEC2InstanceRecommendationsResponse = v.InferOutput<
  typeof ExportEC2InstanceRecommendationsResponseSchema
>

export const ExportableInstanceFieldSchema = v.pipe(
  v.picklist([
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
  ]),
  v.metadata({ ref: 'ExportableInstanceField' }),
)

export type ExportableInstanceField = v.InferOutput<typeof ExportableInstanceFieldSchema>

export const ExportableInstanceFieldsSchema = v.pipe(
  v.array(ExportableInstanceFieldSchema),
  v.metadata({ ref: 'ExportableInstanceFields' }),
)

export type ExportableInstanceFields = v.InferOutput<typeof ExportableInstanceFieldsSchema>

export const ExportEC2InstanceRecommendationsRequestSchema = v.pipe(
  v.object({
    accountIds: v.optional(
      v.intersect([
        AccountIdsSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The IDs of the Amazon Web Services accounts for which to export instance recommendations.</p> <p>If your account is the management account of an organization, use this parameter to specify the member account for which you want to export recommendations.</p> <p>This parameter cannot be specified together with the include member accounts parameter. The parameters are mutually exclusive.</p> <p>Recommendations for member accounts are not included in the export if this parameter, or the include member accounts parameter, is omitted.</p> <p>You can specify multiple account IDs per request.</p>',
          ),
        ),
      ]),
    ),
    filters: v.optional(
      v.intersect([
        FiltersSchema,
        v.pipe(
          v.any(),
          v.description(
            'An array of objects to specify a filter that exports a more specific set of instance recommendations.',
          ),
        ),
      ]),
    ),
    fieldsToExport: v.optional(
      v.intersect([
        ExportableInstanceFieldsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The recommendations data to include in the export file. For more information about the fields that can be exported, see <a href="https://docs.aws.amazon.com/compute-optimizer/latest/ug/exporting-recommendations.html#exported-files">Exported files</a> in the <i>Compute Optimizer User Guide</i>.',
          ),
        ),
      ]),
    ),
    s3DestinationConfig: v.intersect([
      S3DestinationConfigSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>An object to specify the destination Amazon Simple Storage Service (Amazon S3) bucket name and key prefix for the export job.</p> <p>You must create the destination Amazon S3 bucket for your recommendations export before you create the export job. Compute Optimizer does not create the S3 bucket for you. After you create the S3 bucket, ensure that it has the required permissions policy to allow Compute Optimizer to write the export file to it. If you plan to specify an object prefix when you create the export job, you must include the object prefix in the policy that you add to the S3 bucket. For more information, see <a href="https://docs.aws.amazon.com/compute-optimizer/latest/ug/create-s3-bucket-policy-for-compute-optimizer.html">Amazon S3 Bucket Policy for Compute Optimizer</a> in the <i>Compute Optimizer User Guide</i>.</p>',
        ),
      ),
    ]),
    fileFormat: v.optional(
      v.intersect([
        FileFormatSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The format of the export file.</p> <p>The only export file format currently supported is <code>Csv</code>.</p>',
          ),
        ),
      ]),
    ),
    includeMemberAccounts: v.optional(
      v.intersect([
        IncludeMemberAccountsSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Indicates whether to include recommendations for resources in all member accounts of the organization if your account is the management account of an organization.</p> <p>The member accounts must also be opted in to Compute Optimizer, and trusted access for Compute Optimizer must be enabled in the organization account. For more information, see <a href="https://docs.aws.amazon.com/compute-optimizer/latest/ug/security-iam.html#trusted-service-access">Compute Optimizer and Amazon Web Services Organizations trusted access</a> in the <i>Compute Optimizer User Guide</i>.</p> <p>Recommendations for member accounts of the organization are not included in the export file if this parameter is omitted.</p> <p>Recommendations for member accounts are not included in the export if this parameter, or the account IDs parameter, is omitted.</p>',
          ),
        ),
      ]),
    ),
    recommendationPreferences: v.optional(
      v.intersect([
        RecommendationPreferencesSchema,
        v.pipe(
          v.any(),
          v.description(
            'An object to specify the preferences for the Amazon EC2 instance recommendations to export.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'ExportEC2InstanceRecommendationsRequest' }),
)

export type ExportEC2InstanceRecommendationsRequest = v.InferOutput<
  typeof ExportEC2InstanceRecommendationsRequestSchema
>

export const ExportECSServiceRecommendationsResponseSchema = v.pipe(
  v.partial(
    v.object({
      jobId: v.intersect([
        JobIdSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p> The identification number of the export job. </p> <p>To view the status of an export job, use the <a>DescribeRecommendationExportJobs</a> action and specify the job ID. </p>',
          ),
        ),
      ]),
      s3Destination: S3DestinationSchema,
    }),
  ),
  v.metadata({ ref: 'ExportECSServiceRecommendationsResponse' }),
)

export type ExportECSServiceRecommendationsResponse = v.InferOutput<
  typeof ExportECSServiceRecommendationsResponseSchema
>

export const ECSServiceRecommendationFilterNameSchema = v.pipe(
  v.picklist(['Finding', 'FindingReasonCode']),
  v.metadata({ ref: 'ECSServiceRecommendationFilterName' }),
)

export type ECSServiceRecommendationFilterName = v.InferOutput<
  typeof ECSServiceRecommendationFilterNameSchema
>

export const ECSServiceRecommendationFilterSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        name: v.intersect([
          ECSServiceRecommendationFilterNameSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p> The name of the filter. </p> <p> Specify <code>Finding</code> to return recommendations with a specific finding classification. </p> <p> Specify <code>FindingReasonCode</code> to return recommendations with a specific finding reason code. </p>',
            ),
          ),
        ]),
        values: v.intersect([
          FilterValuesSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p> The value of the filter. </p> <p>The valid values for this parameter are as follows:</p> <ul> <li> <p>If you specify the <code>name</code> parameter as <code>Finding</code>, specify <code>Optimized</code>, <code>NotOptimized</code>, or <code>Unavailable</code>.</p> </li> <li> <p>If you specify the <code>name</code> parameter as <code>FindingReasonCode</code>, specify <code>CPUUnderprovisioned</code>, <code>CPUOverprovisioned</code>, <code>MemoryUnderprovisioned</code>, or <code>MemoryOverprovisioned</code>.</p> </li> </ul>',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      ' Describes a filter that returns a more specific list of Amazon ECS service recommendations. Use this filter with the <a>GetECSServiceRecommendations</a> action. ',
    ),
  ),
  v.metadata({ ref: 'ECSServiceRecommendationFilter' }),
)

export type ECSServiceRecommendationFilter = v.InferOutput<
  typeof ECSServiceRecommendationFilterSchema
>

export const ECSServiceRecommendationFiltersSchema = v.pipe(
  v.array(ECSServiceRecommendationFilterSchema),
  v.metadata({ ref: 'ECSServiceRecommendationFilters' }),
)

export type ECSServiceRecommendationFilters = v.InferOutput<
  typeof ECSServiceRecommendationFiltersSchema
>

export const ExportableECSServiceFieldSchema = v.pipe(
  v.picklist([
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
  ]),
  v.metadata({ ref: 'ExportableECSServiceField' }),
)

export type ExportableECSServiceField = v.InferOutput<typeof ExportableECSServiceFieldSchema>

export const ExportableECSServiceFieldsSchema = v.pipe(
  v.array(ExportableECSServiceFieldSchema),
  v.metadata({ ref: 'ExportableECSServiceFields' }),
)

export type ExportableECSServiceFields = v.InferOutput<typeof ExportableECSServiceFieldsSchema>

export const ExportECSServiceRecommendationsRequestSchema = v.pipe(
  v.object({
    accountIds: v.optional(
      v.intersect([
        AccountIdsSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p> The Amazon Web Services account IDs for the export Amazon ECS service recommendations. </p> <p>If your account is the management account or the delegated administrator of an organization, use this parameter to specify the member account you want to export recommendations to.</p> <p>This parameter can't be specified together with the include member accounts parameter. The parameters are mutually exclusive.</p> <p>If this parameter or the include member accounts parameter is omitted, the recommendations for member accounts aren't included in the export.</p> <p>You can specify multiple account IDs per request.</p>",
          ),
        ),
      ]),
    ),
    filters: v.optional(
      v.intersect([
        ECSServiceRecommendationFiltersSchema,
        v.pipe(
          v.any(),
          v.description(
            ' An array of objects to specify a filter that exports a more specific set of Amazon ECS service recommendations. ',
          ),
        ),
      ]),
    ),
    fieldsToExport: v.optional(
      v.intersect([
        ExportableECSServiceFieldsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The recommendations data to include in the export file. For more information about the fields that can be exported, see <a href="https://docs.aws.amazon.com/compute-optimizer/latest/ug/exporting-recommendations.html#exported-files">Exported files</a> in the <i>Compute Optimizer User Guide</i>.',
          ),
        ),
      ]),
    ),
    s3DestinationConfig: S3DestinationConfigSchema,
    fileFormat: v.optional(
      v.intersect([
        FileFormatSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p> The format of the export file. </p> <p>The CSV file is the only export file format currently supported.</p>',
          ),
        ),
      ]),
    ),
    includeMemberAccounts: v.optional(
      v.intersect([
        IncludeMemberAccountsSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>If your account is the management account or the delegated administrator of an organization, this parameter indicates whether to include recommendations for resources in all member accounts of the organization.</p> <p>The member accounts must also be opted in to Compute Optimizer, and trusted access for Compute Optimizer must be enabled in the organization account. For more information, see <a href="https://docs.aws.amazon.com/compute-optimizer/latest/ug/security-iam.html#trusted-service-access">Compute Optimizer and Amazon Web Services Organizations trusted access</a> in the <i>Compute Optimizer User Guide</i>.</p> <p>If this parameter is omitted, recommendations for member accounts of the organization aren\'t included in the export file.</p> <p>If this parameter or the account ID parameter is omitted, recommendations for member accounts aren\'t included in the export.</p>',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'ExportECSServiceRecommendationsRequest' }),
)

export type ExportECSServiceRecommendationsRequest = v.InferOutput<
  typeof ExportECSServiceRecommendationsRequestSchema
>

export const ExportLambdaFunctionRecommendationsResponseSchema = v.pipe(
  v.partial(
    v.object({
      jobId: v.intersect([
        JobIdSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The identification number of the export job.</p> <p>Use the <a>DescribeRecommendationExportJobs</a> action, and specify the job ID to view the status of an export job.</p>',
          ),
        ),
      ]),
      s3Destination: S3DestinationSchema,
    }),
  ),
  v.metadata({ ref: 'ExportLambdaFunctionRecommendationsResponse' }),
)

export type ExportLambdaFunctionRecommendationsResponse = v.InferOutput<
  typeof ExportLambdaFunctionRecommendationsResponseSchema
>

export const LambdaFunctionRecommendationFilterNameSchema = v.pipe(
  v.picklist(['Finding', 'FindingReasonCode']),
  v.metadata({ ref: 'LambdaFunctionRecommendationFilterName' }),
)

export type LambdaFunctionRecommendationFilterName = v.InferOutput<
  typeof LambdaFunctionRecommendationFilterNameSchema
>

export const LambdaFunctionRecommendationFilterSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        name: v.intersect([
          LambdaFunctionRecommendationFilterNameSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The name of the filter.</p> <p>Specify <code>Finding</code> to return recommendations with a specific finding classification (for example, <code>NotOptimized</code>).</p> <p>Specify <code>FindingReasonCode</code> to return recommendations with a specific finding reason code (for example, <code>MemoryUnderprovisioned</code>).</p>',
            ),
          ),
        ]),
        values: v.intersect([
          FilterValuesSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The value of the filter.</p> <p>The valid values for this parameter are as follows, depending on what you specify for the <code>name</code> parameter:</p> <ul> <li> <p>Specify <code>Optimized</code>, <code>NotOptimized</code>, or <code>Unavailable</code> if you specify the <code>name</code> parameter as <code>Finding</code>.</p> </li> <li> <p>Specify <code>MemoryOverprovisioned</code>, <code>MemoryUnderprovisioned</code>, <code>InsufficientData</code>, or <code>Inconclusive</code> if you specify the <code>name</code> parameter as <code>FindingReasonCode</code>.</p> </li> </ul>',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      '<p>Describes a filter that returns a more specific list of Lambda function recommendations. Use this filter with the <a>GetLambdaFunctionRecommendations</a> action.</p> <p>You can use <code>EBSFilter</code> with the <a>GetEBSVolumeRecommendations</a> action, <code>JobFilter</code> with the <a>DescribeRecommendationExportJobs</a> action, and <code>Filter</code> with the <a>GetAutoScalingGroupRecommendations</a> and <a>GetEC2InstanceRecommendations</a> actions.</p>',
    ),
  ),
  v.metadata({ ref: 'LambdaFunctionRecommendationFilter' }),
)

export type LambdaFunctionRecommendationFilter = v.InferOutput<
  typeof LambdaFunctionRecommendationFilterSchema
>

export const LambdaFunctionRecommendationFiltersSchema = v.pipe(
  v.array(LambdaFunctionRecommendationFilterSchema),
  v.metadata({ ref: 'LambdaFunctionRecommendationFilters' }),
)

export type LambdaFunctionRecommendationFilters = v.InferOutput<
  typeof LambdaFunctionRecommendationFiltersSchema
>

export const ExportableLambdaFunctionFieldSchema = v.pipe(
  v.picklist([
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
  ]),
  v.metadata({ ref: 'ExportableLambdaFunctionField' }),
)

export type ExportableLambdaFunctionField = v.InferOutput<
  typeof ExportableLambdaFunctionFieldSchema
>

export const ExportableLambdaFunctionFieldsSchema = v.pipe(
  v.array(ExportableLambdaFunctionFieldSchema),
  v.metadata({ ref: 'ExportableLambdaFunctionFields' }),
)

export type ExportableLambdaFunctionFields = v.InferOutput<
  typeof ExportableLambdaFunctionFieldsSchema
>

export const ExportLambdaFunctionRecommendationsRequestSchema = v.pipe(
  v.object({
    accountIds: v.optional(
      v.intersect([
        AccountIdsSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The IDs of the Amazon Web Services accounts for which to export Lambda function recommendations.</p> <p>If your account is the management account of an organization, use this parameter to specify the member account for which you want to export recommendations.</p> <p>This parameter cannot be specified together with the include member accounts parameter. The parameters are mutually exclusive.</p> <p>Recommendations for member accounts are not included in the export if this parameter, or the include member accounts parameter, is omitted.</p> <p>You can specify multiple account IDs per request.</p>',
          ),
        ),
      ]),
    ),
    filters: v.optional(
      v.intersect([
        LambdaFunctionRecommendationFiltersSchema,
        v.pipe(
          v.any(),
          v.description(
            'An array of objects to specify a filter that exports a more specific set of Lambda function recommendations.',
          ),
        ),
      ]),
    ),
    fieldsToExport: v.optional(
      v.intersect([
        ExportableLambdaFunctionFieldsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The recommendations data to include in the export file. For more information about the fields that can be exported, see <a href="https://docs.aws.amazon.com/compute-optimizer/latest/ug/exporting-recommendations.html#exported-files">Exported files</a> in the <i>Compute Optimizer User Guide</i>.',
          ),
        ),
      ]),
    ),
    s3DestinationConfig: S3DestinationConfigSchema,
    fileFormat: v.optional(
      v.intersect([
        FileFormatSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The format of the export file.</p> <p>The only export file format currently supported is <code>Csv</code>.</p>',
          ),
        ),
      ]),
    ),
    includeMemberAccounts: v.optional(
      v.intersect([
        IncludeMemberAccountsSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Indicates whether to include recommendations for resources in all member accounts of the organization if your account is the management account of an organization.</p> <p>The member accounts must also be opted in to Compute Optimizer, and trusted access for Compute Optimizer must be enabled in the organization account. For more information, see <a href="https://docs.aws.amazon.com/compute-optimizer/latest/ug/security-iam.html#trusted-service-access">Compute Optimizer and Amazon Web Services Organizations trusted access</a> in the <i>Compute Optimizer User Guide</i>.</p> <p>Recommendations for member accounts of the organization are not included in the export file if this parameter is omitted.</p> <p>This parameter cannot be specified together with the account IDs parameter. The parameters are mutually exclusive.</p> <p>Recommendations for member accounts are not included in the export if this parameter, or the account IDs parameter, is omitted.</p>',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'ExportLambdaFunctionRecommendationsRequest' }),
)

export type ExportLambdaFunctionRecommendationsRequest = v.InferOutput<
  typeof ExportLambdaFunctionRecommendationsRequestSchema
>

export const AutoScalingGroupArnSchema = v.pipe(
  v.string(),
  v.metadata({ ref: 'AutoScalingGroupArn' }),
)

export type AutoScalingGroupArn = v.InferOutput<typeof AutoScalingGroupArnSchema>

export const AutoScalingGroupNameSchema = v.pipe(
  v.string(),
  v.metadata({ ref: 'AutoScalingGroupName' }),
)

export type AutoScalingGroupName = v.InferOutput<typeof AutoScalingGroupNameSchema>

export const FindingSchema = v.pipe(
  v.picklist(['Underprovisioned', 'Overprovisioned', 'Optimized', 'NotOptimized']),
  v.metadata({ ref: 'Finding' }),
)

export type Finding = v.InferOutput<typeof FindingSchema>

export const MetricNameSchema = v.pipe(
  v.picklist([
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
  ]),
  v.metadata({ ref: 'MetricName' }),
)

export type MetricName = v.InferOutput<typeof MetricNameSchema>

export const MetricStatisticSchema = v.pipe(
  v.picklist(['Maximum', 'Average']),
  v.metadata({ ref: 'MetricStatistic' }),
)

export type MetricStatistic = v.InferOutput<typeof MetricStatisticSchema>

export const MetricValueSchema = v.pipe(v.number(), v.metadata({ ref: 'MetricValue' }))

export type MetricValue = v.InferOutput<typeof MetricValueSchema>

export const UtilizationMetricSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        name: v.intersect([
          MetricNameSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The name of the utilization metric.</p> <p>The following utilization metrics are available:</p> <ul> <li> <p> <code>Cpu</code> - The percentage of allocated EC2 compute units that are currently in use on the instance. This metric identifies the processing power required to run an application on the instance.</p> <p>Depending on the instance type, tools in your operating system can show a lower percentage than CloudWatch when the instance is not allocated a full processor core.</p> <p>Units: Percent</p> </li> <li> <p> <code>Memory</code> - The percentage of memory that is currently in use on the instance. This metric identifies the amount of memory required to run an application on the instance.</p> <p>Units: Percent</p> <note> <p>The <code>Memory</code> metric is returned only for resources that have the unified CloudWatch agent installed on them. For more information, see <a href="https://docs.aws.amazon.com/compute-optimizer/latest/ug/metrics.html#cw-agent">Enabling Memory Utilization with the CloudWatch Agent</a>.</p> </note> </li> <li> <p> <code>EBS_READ_OPS_PER_SECOND</code> - The completed read operations from all EBS volumes attached to the instance in a specified period of time.</p> <p>Unit: Count</p> </li> <li> <p> <code>EBS_WRITE_OPS_PER_SECOND</code> - The completed write operations to all EBS volumes attached to the instance in a specified period of time.</p> <p>Unit: Count</p> </li> <li> <p> <code>EBS_READ_BYTES_PER_SECOND</code> - The bytes read from all EBS volumes attached to the instance in a specified period of time.</p> <p>Unit: Bytes</p> </li> <li> <p> <code>EBS_WRITE_BYTES_PER_SECOND</code> - The bytes written to all EBS volumes attached to the instance in a specified period of time.</p> <p>Unit: Bytes</p> </li> <li> <p> <code>DISK_READ_OPS_PER_SECOND</code> - The completed read operations from all instance store volumes available to the instance in a specified period of time.</p> <p>If there are no instance store volumes, either the value is <code>0</code> or the metric is not reported.</p> </li> <li> <p> <code>DISK_WRITE_OPS_PER_SECOND</code> - The completed write operations from all instance store volumes available to the instance in a specified period of time.</p> <p>If there are no instance store volumes, either the value is <code>0</code> or the metric is not reported.</p> </li> <li> <p> <code>DISK_READ_BYTES_PER_SECOND</code> - The bytes read from all instance store volumes available to the instance. This metric is used to determine the volume of the data the application reads from the disk of the instance. This can be used to determine the speed of the application.</p> <p>If there are no instance store volumes, either the value is <code>0</code> or the metric is not reported.</p> </li> <li> <p> <code>DISK_WRITE_BYTES_PER_SECOND</code> - The bytes written to all instance store volumes available to the instance. This metric is used to determine the volume of the data the application writes onto the disk of the instance. This can be used to determine the speed of the application.</p> <p>If there are no instance store volumes, either the value is <code>0</code> or the metric is not reported.</p> </li> <li> <p> <code>NETWORK_IN_BYTES_PER_SECOND</code> - The number of bytes received by the instance on all network interfaces. This metric identifies the volume of incoming network traffic to a single instance.</p> </li> <li> <p> <code>NETWORK_OUT_BYTES_PER_SECOND</code> - The number of bytes sent out by the instance on all network interfaces. This metric identifies the volume of outgoing network traffic from a single instance.</p> </li> <li> <p> <code>NETWORK_PACKETS_IN_PER_SECOND</code> - The number of packets received by the instance on all network interfaces. This metric identifies the volume of incoming traffic in terms of the number of packets on a single instance.</p> </li> <li> <p> <code>NETWORK_PACKETS_OUT_PER_SECOND</code> - The number of packets sent out by the instance on all network interfaces. This metric identifies the volume of outgoing traffic in terms of the number of packets on a single instance.</p> </li> </ul>',
            ),
          ),
        ]),
        statistic: v.intersect([
          MetricStatisticSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The statistic of the utilization metric.</p> <p>The Compute Optimizer API, Command Line Interface (CLI), and SDKs return utilization metrics using only the <code>Maximum</code> statistic, which is the highest value observed during the specified period.</p> <p>The Compute Optimizer console displays graphs for some utilization metrics using the <code>Average</code> statistic, which is the value of <code>Sum</code> / <code>SampleCount</code> during the specified period. For more information, see <a href="https://docs.aws.amazon.com/compute-optimizer/latest/ug/viewing-recommendations.html">Viewing resource recommendations</a> in the <i>Compute Optimizer User Guide</i>. You can also get averaged utilization metric data for your resources using Amazon CloudWatch. For more information, see the <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/WhatIsCloudWatch.html">Amazon CloudWatch User Guide</a>.</p>',
            ),
          ),
        ]),
        value: v.intersect([
          MetricValueSchema,
          v.pipe(v.any(), v.description('The value of the utilization metric.')),
        ]),
      }),
    ),
    v.description(
      '<p>Describes a utilization metric of a resource, such as an Amazon EC2 instance.</p> <p>Compare the utilization metric data of your resource against its projected utilization metric data to determine the performance difference between your current resource and the recommended option.</p>',
    ),
  ),
  v.metadata({ ref: 'UtilizationMetric' }),
)

export type UtilizationMetric = v.InferOutput<typeof UtilizationMetricSchema>

export const UtilizationMetricsSchema = v.pipe(
  v.array(UtilizationMetricSchema),
  v.metadata({ ref: 'UtilizationMetrics' }),
)

export type UtilizationMetrics = v.InferOutput<typeof UtilizationMetricsSchema>

export const LookBackPeriodInDaysSchema = v.pipe(
  v.number(),
  v.metadata({ ref: 'LookBackPeriodInDays' }),
)

export type LookBackPeriodInDays = v.InferOutput<typeof LookBackPeriodInDaysSchema>

export const DesiredCapacitySchema = v.pipe(
  v.pipe(v.number(), v.integer()),
  v.metadata({ ref: 'DesiredCapacity' }),
)

export type DesiredCapacity = v.InferOutput<typeof DesiredCapacitySchema>

export const MinSizeSchema = v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ ref: 'MinSize' }))

export type MinSize = v.InferOutput<typeof MinSizeSchema>

export const MaxSizeSchema = v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ ref: 'MaxSize' }))

export type MaxSize = v.InferOutput<typeof MaxSizeSchema>

export const InstanceTypeSchema = v.pipe(v.string(), v.metadata({ ref: 'InstanceType' }))

export type InstanceType = v.InferOutput<typeof InstanceTypeSchema>

export const AutoScalingGroupConfigurationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        desiredCapacity: v.intersect([
          DesiredCapacitySchema,
          v.pipe(
            v.any(),
            v.description(
              'The desired capacity, or number of instances, for the Auto Scaling group.',
            ),
          ),
        ]),
        minSize: v.intersect([
          MinSizeSchema,
          v.pipe(
            v.any(),
            v.description(
              'The minimum size, or minimum number of instances, for the Auto Scaling group.',
            ),
          ),
        ]),
        maxSize: v.intersect([
          MaxSizeSchema,
          v.pipe(
            v.any(),
            v.description(
              'The maximum size, or maximum number of instances, for the Auto Scaling group.',
            ),
          ),
        ]),
        instanceType: v.intersect([
          InstanceTypeSchema,
          v.pipe(v.any(), v.description('The instance type for the Auto Scaling group.')),
        ]),
      }),
    ),
    v.description('Describes the configuration of an Auto Scaling group.'),
  ),
  v.metadata({ ref: 'AutoScalingGroupConfiguration' }),
)

export type AutoScalingGroupConfiguration = v.InferOutput<
  typeof AutoScalingGroupConfigurationSchema
>

export const ProjectedUtilizationMetricsSchema = v.pipe(
  v.array(UtilizationMetricSchema),
  v.metadata({ ref: 'ProjectedUtilizationMetrics' }),
)

export type ProjectedUtilizationMetrics = v.InferOutput<typeof ProjectedUtilizationMetricsSchema>

export const PerformanceRiskSchema = v.pipe(
  v.pipe(v.number(), v.minValue(0), v.maxValue(4)),
  v.metadata({ ref: 'PerformanceRisk' }),
)

export type PerformanceRisk = v.InferOutput<typeof PerformanceRiskSchema>

export const RankSchema = v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ ref: 'Rank' }))

export type Rank = v.InferOutput<typeof RankSchema>

export const SavingsOpportunityPercentageSchema = v.pipe(
  v.number(),
  v.metadata({ ref: 'SavingsOpportunityPercentage' }),
)

export type SavingsOpportunityPercentage = v.InferOutput<typeof SavingsOpportunityPercentageSchema>

export const CurrencySchema = v.pipe(v.picklist(['USD', 'CNY']), v.metadata({ ref: 'Currency' }))

export type Currency = v.InferOutput<typeof CurrencySchema>

export const ValueSchema = v.pipe(v.number(), v.metadata({ ref: 'Value' }))

export type Value = v.InferOutput<typeof ValueSchema>

export const EstimatedMonthlySavingsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        currency: v.intersect([
          CurrencySchema,
          v.pipe(v.any(), v.description('The currency of the estimated monthly savings.')),
        ]),
        value: v.intersect([
          ValueSchema,
          v.pipe(v.any(), v.description('The value of the estimated monthly savings.')),
        ]),
      }),
    ),
    v.description(
      '<p>Describes the estimated monthly savings amount possible, based on On-Demand instance pricing, by adopting Compute Optimizer recommendations for a given resource.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/compute-optimizer/latest/ug/view-ec2-recommendations.html#ec2-savings-calculation">Estimated monthly savings and savings opportunities</a> in the <i>Compute Optimizer User Guide</i>.</p>',
    ),
  ),
  v.metadata({ ref: 'EstimatedMonthlySavings' }),
)

export type EstimatedMonthlySavings = v.InferOutput<typeof EstimatedMonthlySavingsSchema>

export const SavingsOpportunitySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        savingsOpportunityPercentage: v.intersect([
          SavingsOpportunityPercentageSchema,
          v.pipe(
            v.any(),
            v.description(
              'The estimated monthly savings possible as a percentage of monthly cost by adopting Compute Optimizer recommendations for a given resource.',
            ),
          ),
        ]),
        estimatedMonthlySavings: v.intersect([
          EstimatedMonthlySavingsSchema,
          v.pipe(
            v.any(),
            v.description(
              'An object that describes the estimated monthly savings amount possible, based on On-Demand instance pricing, by adopting Compute Optimizer recommendations for a given resource.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      '<p>Describes the savings opportunity for recommendations of a given resource type or for the recommendation option of an individual resource.</p> <p>Savings opportunity represents the estimated monthly savings you can achieve by implementing a given Compute Optimizer recommendation.</p> <important> <p>Savings opportunity data requires that you opt in to Cost Explorer, as well as activate <b>Receive Amazon EC2 resource recommendations</b> in the Cost Explorer preferences page. That creates a connection between Cost Explorer and Compute Optimizer. With this connection, Cost Explorer generates savings estimates considering the price of existing resources, the price of recommended resources, and historical usage data. Estimated monthly savings reflects the projected dollar savings associated with each of the recommendations generated. For more information, see <a href="https://docs.aws.amazon.com/cost-management/latest/userguide/ce-enable.html">Enabling Cost Explorer</a> and <a href="https://docs.aws.amazon.com/cost-management/latest/userguide/ce-rightsizing.html">Optimizing your cost with Rightsizing Recommendations</a> in the <i>Cost Management User Guide</i>.</p> </important>',
    ),
  ),
  v.metadata({ ref: 'SavingsOpportunity' }),
)

export type SavingsOpportunity = v.InferOutput<typeof SavingsOpportunitySchema>

export const MigrationEffortSchema = v.pipe(
  v.picklist(['VeryLow', 'Low', 'Medium', 'High']),
  v.metadata({ ref: 'MigrationEffort' }),
)

export type MigrationEffort = v.InferOutput<typeof MigrationEffortSchema>

export const AutoScalingGroupRecommendationOptionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        configuration: v.intersect([
          AutoScalingGroupConfigurationSchema,
          v.pipe(
            v.any(),
            v.description('An array of objects that describe an Auto Scaling group configuration.'),
          ),
        ]),
        projectedUtilizationMetrics: v.intersect([
          ProjectedUtilizationMetricsSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>An array of objects that describe the projected utilization metrics of the Auto Scaling group recommendation option.</p> <note> <p>The <code>Cpu</code> and <code>Memory</code> metrics are the only projected utilization metrics returned. Additionally, the <code>Memory</code> metric is returned only for resources that have the unified CloudWatch agent installed on them. For more information, see <a href="https://docs.aws.amazon.com/compute-optimizer/latest/ug/metrics.html#cw-agent">Enabling Memory Utilization with the CloudWatch Agent</a>.</p> </note>',
            ),
          ),
        ]),
        performanceRisk: v.intersect([
          PerformanceRiskSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The performance risk of the Auto Scaling group configuration recommendation.</p> <p>Performance risk indicates the likelihood of the recommended instance type not meeting the resource needs of your workload. Compute Optimizer calculates an individual performance risk score for each specification of the recommended instance, including CPU, memory, EBS throughput, EBS IOPS, disk throughput, disk IOPS, network throughput, and network PPS. The performance risk of the recommended instance is calculated as the maximum performance risk score across the analyzed resource specifications.</p> <p>The value ranges from <code>0</code> - <code>4</code>, with <code>0</code> meaning that the recommended resource is predicted to always provide enough hardware capability. The higher the performance risk is, the more likely you should validate whether the recommendation will meet the performance requirements of your workload before migrating your resource.</p>',
            ),
          ),
        ]),
        rank: v.intersect([
          RankSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The rank of the Auto Scaling group recommendation option.</p> <p>The top recommendation option is ranked as <code>1</code>.</p>',
            ),
          ),
        ]),
        savingsOpportunity: v.intersect([
          SavingsOpportunitySchema,
          v.pipe(
            v.any(),
            v.description(
              'An object that describes the savings opportunity for the Auto Scaling group recommendation option. Savings opportunity includes the estimated monthly savings amount and percentage.',
            ),
          ),
        ]),
        migrationEffort: v.intersect([
          MigrationEffortSchema,
          v.pipe(
            v.any(),
            v.description(
              "<p>The level of effort required to migrate from the current instance type to the recommended instance type.</p> <p>For example, the migration effort is <code>Low</code> if Amazon EMR is the inferred workload type and an Amazon Web Services Graviton instance type is recommended. The migration effort is <code>Medium</code> if a workload type couldn't be inferred but an Amazon Web Services Graviton instance type is recommended. The migration effort is <code>VeryLow</code> if both the current and recommended instance types are of the same CPU architecture.</p>",
            ),
          ),
        ]),
      }),
    ),
    v.description('Describes a recommendation option for an Auto Scaling group.'),
  ),
  v.metadata({ ref: 'AutoScalingGroupRecommendationOption' }),
)

export type AutoScalingGroupRecommendationOption = v.InferOutput<
  typeof AutoScalingGroupRecommendationOptionSchema
>

export const AutoScalingGroupRecommendationOptionsSchema = v.pipe(
  v.array(AutoScalingGroupRecommendationOptionSchema),
  v.metadata({ ref: 'AutoScalingGroupRecommendationOptions' }),
)

export type AutoScalingGroupRecommendationOptions = v.InferOutput<
  typeof AutoScalingGroupRecommendationOptionsSchema
>

export const LastRefreshTimestampSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  v.metadata({ ref: 'LastRefreshTimestamp' }),
)

export type LastRefreshTimestamp = v.InferOutput<typeof LastRefreshTimestampSchema>

export const CurrentPerformanceRiskSchema = v.pipe(
  v.picklist(['VeryLow', 'Low', 'Medium', 'High']),
  v.metadata({ ref: 'CurrentPerformanceRisk' }),
)

export type CurrentPerformanceRisk = v.InferOutput<typeof CurrentPerformanceRiskSchema>

export const EnhancedInfrastructureMetricsSchema = v.pipe(
  v.picklist(['Active', 'Inactive']),
  v.metadata({ ref: 'EnhancedInfrastructureMetrics' }),
)

export type EnhancedInfrastructureMetrics = v.InferOutput<
  typeof EnhancedInfrastructureMetricsSchema
>

export const InferredWorkloadTypesPreferenceSchema = v.pipe(
  v.picklist(['Active', 'Inactive']),
  v.metadata({ ref: 'InferredWorkloadTypesPreference' }),
)

export type InferredWorkloadTypesPreference = v.InferOutput<
  typeof InferredWorkloadTypesPreferenceSchema
>

export const ExternalMetricsSourceSchema = v.pipe(
  v.picklist(['Datadog', 'Dynatrace', 'NewRelic', 'Instana']),
  v.metadata({ ref: 'ExternalMetricsSource' }),
)

export type ExternalMetricsSource = v.InferOutput<typeof ExternalMetricsSourceSchema>

export const ExternalMetricsPreferenceSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        source: v.intersect([
          ExternalMetricsSourceSchema,
          v.pipe(
            v.any(),
            v.description(' Contains the source options for external metrics preferences. '),
          ),
        ]),
      }),
    ),
    v.description(
      ' Describes the external metrics preferences for EC2 rightsizing recommendations. ',
    ),
  ),
  v.metadata({ ref: 'ExternalMetricsPreference' }),
)

export type ExternalMetricsPreference = v.InferOutput<typeof ExternalMetricsPreferenceSchema>

export const EffectiveRecommendationPreferencesSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        cpuVendorArchitectures: v.intersect([
          CpuVendorArchitecturesSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>Describes the CPU vendor and architecture for an instance or Auto Scaling group recommendations.</p> <p>For example, when you specify <code>AWS_ARM64</code> with:</p> <ul> <li> <p>A <a>GetEC2InstanceRecommendations</a> or <a>GetAutoScalingGroupRecommendations</a> request, Compute Optimizer returns recommendations that consist of Graviton2 instance types only.</p> </li> <li> <p>A <a>GetEC2RecommendationProjectedMetrics</a> request, Compute Optimizer returns projected utilization metrics for Graviton2 instance type recommendations only.</p> </li> <li> <p>A <a>ExportEC2InstanceRecommendations</a> or <a>ExportAutoScalingGroupRecommendations</a> request, Compute Optimizer exports recommendations that consist of Graviton2 instance types only.</p> </li> </ul>',
            ),
          ),
        ]),
        enhancedInfrastructureMetrics: v.intersect([
          EnhancedInfrastructureMetricsSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>Describes the activation status of the enhanced infrastructure metrics preference.</p> <p>A status of <code>Active</code> confirms that the preference is applied in the latest recommendation refresh, and a status of <code>Inactive</code> confirms that it\'s not yet applied to recommendations.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/compute-optimizer/latest/ug/enhanced-infrastructure-metrics.html">Enhanced infrastructure metrics</a> in the <i>Compute Optimizer User Guide</i>.</p>',
            ),
          ),
        ]),
        inferredWorkloadTypes: v.intersect([
          InferredWorkloadTypesPreferenceSchema,
          v.pipe(
            v.any(),
            v.description(
              "<p>Describes the activation status of the inferred workload types preference.</p> <p>A status of <code>Active</code> confirms that the preference is applied in the latest recommendation refresh. A status of <code>Inactive</code> confirms that it's not yet applied to recommendations.</p>",
            ),
          ),
        ]),
        externalMetricsPreference: v.intersect([
          ExternalMetricsPreferenceSchema,
          v.pipe(
            v.any(),
            v.description(
              "<p> An object that describes the external metrics recommendation preference. </p> <p> If the preference is applied in the latest recommendation refresh, an object with a valid <code>source</code> value appears in the response. If the preference isn't applied to the recommendations already, then this object doesn't appear in the response. </p>",
            ),
          ),
        ]),
      }),
    ),
    v.description('Describes the effective recommendation preferences for a resource.'),
  ),
  v.metadata({ ref: 'EffectiveRecommendationPreferences' }),
)

export type EffectiveRecommendationPreferences = v.InferOutput<
  typeof EffectiveRecommendationPreferencesSchema
>

export const InferredWorkloadTypeSchema = v.pipe(
  v.picklist([
    'AmazonEmr',
    'ApacheCassandra',
    'ApacheHadoop',
    'Memcached',
    'Nginx',
    'PostgreSql',
    'Redis',
    'Kafka',
  ]),
  v.metadata({ ref: 'InferredWorkloadType' }),
)

export type InferredWorkloadType = v.InferOutput<typeof InferredWorkloadTypeSchema>

export const InferredWorkloadTypesSchema = v.pipe(
  v.array(InferredWorkloadTypeSchema),
  v.metadata({ ref: 'InferredWorkloadTypes' }),
)

export type InferredWorkloadTypes = v.InferOutput<typeof InferredWorkloadTypesSchema>

export const AutoScalingGroupRecommendationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        accountId: v.intersect([
          AccountIdSchema,
          v.pipe(
            v.any(),
            v.description('The Amazon Web Services account ID of the Auto Scaling group.'),
          ),
        ]),
        autoScalingGroupArn: v.intersect([
          AutoScalingGroupArnSchema,
          v.pipe(
            v.any(),
            v.description('The Amazon Resource Name (ARN) of the Auto Scaling group.'),
          ),
        ]),
        autoScalingGroupName: v.intersect([
          AutoScalingGroupNameSchema,
          v.pipe(v.any(), v.description('The name of the Auto Scaling group.')),
        ]),
        finding: v.intersect([
          FindingSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The finding classification of the Auto Scaling group.</p> <p>Findings for Auto Scaling groups include:</p> <ul> <li> <p> <b> <code>NotOptimized</code> </b>—An Auto Scaling group is considered not optimized when Compute Optimizer identifies a recommendation that can provide better performance for your workload.</p> </li> <li> <p> <b> <code>Optimized</code> </b>—An Auto Scaling group is considered optimized when Compute Optimizer determines that the group is correctly provisioned to run your workload based on the chosen instance type. For optimized resources, Compute Optimizer might recommend a new generation instance type.</p> </li> </ul>',
            ),
          ),
        ]),
        utilizationMetrics: v.intersect([
          UtilizationMetricsSchema,
          v.pipe(
            v.any(),
            v.description(
              'An array of objects that describe the utilization metrics of the Auto Scaling group.',
            ),
          ),
        ]),
        lookBackPeriodInDays: v.intersect([
          LookBackPeriodInDaysSchema,
          v.pipe(
            v.any(),
            v.description(
              'The number of days for which utilization metrics were analyzed for the Auto Scaling group.',
            ),
          ),
        ]),
        currentConfiguration: v.intersect([
          AutoScalingGroupConfigurationSchema,
          v.pipe(
            v.any(),
            v.description(
              'An array of objects that describe the current configuration of the Auto Scaling group.',
            ),
          ),
        ]),
        recommendationOptions: v.intersect([
          AutoScalingGroupRecommendationOptionsSchema,
          v.pipe(
            v.any(),
            v.description(
              'An array of objects that describe the recommendation options for the Auto Scaling group.',
            ),
          ),
        ]),
        lastRefreshTimestamp: v.intersect([
          LastRefreshTimestampSchema,
          v.pipe(
            v.any(),
            v.description(
              'The timestamp of when the Auto Scaling group recommendation was last generated.',
            ),
          ),
        ]),
        currentPerformanceRisk: v.intersect([
          CurrentPerformanceRiskSchema,
          v.pipe(
            v.any(),
            v.description(
              'The risk of the current Auto Scaling group not meeting the performance needs of its workloads. The higher the risk, the more likely the current Auto Scaling group configuration has insufficient capacity and cannot meet workload requirements.',
            ),
          ),
        ]),
        effectiveRecommendationPreferences: v.intersect([
          EffectiveRecommendationPreferencesSchema,
          v.pipe(
            v.any(),
            v.description(
              'An object that describes the effective recommendation preferences for the Auto Scaling group.',
            ),
          ),
        ]),
        inferredWorkloadTypes: v.intersect([
          InferredWorkloadTypesSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The applications that might be running on the instances in the Auto Scaling group as inferred by Compute Optimizer.</p> <p>Compute Optimizer can infer if one of the following applications might be running on the instances:</p> <ul> <li> <p> <code>AmazonEmr</code> - Infers that Amazon EMR might be running on the instances.</p> </li> <li> <p> <code>ApacheCassandra</code> - Infers that Apache Cassandra might be running on the instances.</p> </li> <li> <p> <code>ApacheHadoop</code> - Infers that Apache Hadoop might be running on the instances.</p> </li> <li> <p> <code>Memcached</code> - Infers that Memcached might be running on the instances.</p> </li> <li> <p> <code>NGINX</code> - Infers that NGINX might be running on the instances.</p> </li> <li> <p> <code>PostgreSql</code> - Infers that PostgreSQL might be running on the instances.</p> </li> <li> <p> <code>Redis</code> - Infers that Redis might be running on the instances.</p> </li> </ul>',
            ),
          ),
        ]),
      }),
    ),
    v.description('Describes an Auto Scaling group recommendation.'),
  ),
  v.metadata({ ref: 'AutoScalingGroupRecommendation' }),
)

export type AutoScalingGroupRecommendation = v.InferOutput<
  typeof AutoScalingGroupRecommendationSchema
>

export const AutoScalingGroupRecommendationsSchema = v.pipe(
  v.array(AutoScalingGroupRecommendationSchema),
  v.metadata({ ref: 'AutoScalingGroupRecommendations' }),
)

export type AutoScalingGroupRecommendations = v.InferOutput<
  typeof AutoScalingGroupRecommendationsSchema
>

export const IdentifierSchema = v.pipe(v.string(), v.metadata({ ref: 'Identifier' }))

export type Identifier = v.InferOutput<typeof IdentifierSchema>

export const CodeSchema = v.pipe(v.string(), v.metadata({ ref: 'Code' }))

export type Code = v.InferOutput<typeof CodeSchema>

export const MessageSchema = v.pipe(v.string(), v.metadata({ ref: 'Message' }))

export type Message = v.InferOutput<typeof MessageSchema>

export const GetRecommendationErrorSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        identifier: v.intersect([
          IdentifierSchema,
          v.pipe(v.any(), v.description('The ID of the error.')),
        ]),
        code: v.intersect([CodeSchema, v.pipe(v.any(), v.description('The error code.'))]),
        message: v.intersect([
          MessageSchema,
          v.pipe(v.any(), v.description('The message, or reason, for the error.')),
        ]),
      }),
    ),
    v.description(
      '<p>Describes an error experienced when getting recommendations.</p> <p>For example, an error is returned if you request recommendations for an unsupported Auto Scaling group, or if you request recommendations for an instance of an unsupported instance family.</p>',
    ),
  ),
  v.metadata({ ref: 'GetRecommendationError' }),
)

export type GetRecommendationError = v.InferOutput<typeof GetRecommendationErrorSchema>

export const GetRecommendationErrorsSchema = v.pipe(
  v.array(GetRecommendationErrorSchema),
  v.metadata({ ref: 'GetRecommendationErrors' }),
)

export type GetRecommendationErrors = v.InferOutput<typeof GetRecommendationErrorsSchema>

export const GetAutoScalingGroupRecommendationsResponseSchema = v.pipe(
  v.partial(
    v.object({
      nextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The token to use to advance to the next page of Auto Scaling group recommendations.</p> <p>This value is null when there are no more pages of Auto Scaling group recommendations to return.</p>',
          ),
        ),
      ]),
      autoScalingGroupRecommendations: v.intersect([
        AutoScalingGroupRecommendationsSchema,
        v.pipe(
          v.any(),
          v.description('An array of objects that describe Auto Scaling group recommendations.'),
        ),
      ]),
      errors: v.intersect([
        GetRecommendationErrorsSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>An array of objects that describe errors of the request.</p> <p>For example, an error is returned if you request recommendations for an unsupported Auto Scaling group.</p>',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetAutoScalingGroupRecommendationsResponse' }),
)

export type GetAutoScalingGroupRecommendationsResponse = v.InferOutput<
  typeof GetAutoScalingGroupRecommendationsResponseSchema
>

export const AutoScalingGroupArnsSchema = v.pipe(
  v.array(AutoScalingGroupArnSchema),
  v.metadata({ ref: 'AutoScalingGroupArns' }),
)

export type AutoScalingGroupArns = v.InferOutput<typeof AutoScalingGroupArnsSchema>

export const GetAutoScalingGroupRecommendationsRequestSchema = v.pipe(
  v.partial(
    v.object({
      accountIds: v.intersect([
        AccountIdsSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The ID of the Amazon Web Services account for which to return Auto Scaling group recommendations.</p> <p>If your account is the management account of an organization, use this parameter to specify the member account for which you want to return Auto Scaling group recommendations.</p> <p>Only one account ID can be specified per request.</p>',
          ),
        ),
      ]),
      autoScalingGroupArns: v.intersect([
        AutoScalingGroupArnsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of the Auto Scaling groups for which to return recommendations.',
          ),
        ),
      ]),
      nextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'The token to advance to the next page of Auto Scaling group recommendations.',
          ),
        ),
      ]),
      maxResults: v.intersect([
        MaxResultsSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The maximum number of Auto Scaling group recommendations to return with a single request.</p> <p>To retrieve the remaining results, make another request with the returned <code>nextToken</code> value.</p>',
          ),
        ),
      ]),
      filters: v.intersect([
        FiltersSchema,
        v.pipe(
          v.any(),
          v.description(
            'An array of objects to specify a filter that returns a more specific list of Auto Scaling group recommendations.',
          ),
        ),
      ]),
      recommendationPreferences: v.intersect([
        RecommendationPreferencesSchema,
        v.pipe(
          v.any(),
          v.description(
            'An object to specify the preferences for the Auto Scaling group recommendations to return in the response.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetAutoScalingGroupRecommendationsRequest' }),
)

export type GetAutoScalingGroupRecommendationsRequest = v.InferOutput<
  typeof GetAutoScalingGroupRecommendationsRequestSchema
>

export const VolumeArnSchema = v.pipe(v.string(), v.metadata({ ref: 'VolumeArn' }))

export type VolumeArn = v.InferOutput<typeof VolumeArnSchema>

export const VolumeTypeSchema = v.pipe(v.string(), v.metadata({ ref: 'VolumeType' }))

export type VolumeType = v.InferOutput<typeof VolumeTypeSchema>

export const VolumeSizeSchema = v.pipe(
  v.pipe(v.number(), v.integer()),
  v.metadata({ ref: 'VolumeSize' }),
)

export type VolumeSize = v.InferOutput<typeof VolumeSizeSchema>

export const VolumeBaselineIOPSSchema = v.pipe(
  v.pipe(v.number(), v.integer()),
  v.metadata({ ref: 'VolumeBaselineIOPS' }),
)

export type VolumeBaselineIOPS = v.InferOutput<typeof VolumeBaselineIOPSSchema>

export const VolumeBurstIOPSSchema = v.pipe(
  v.pipe(v.number(), v.integer()),
  v.metadata({ ref: 'VolumeBurstIOPS' }),
)

export type VolumeBurstIOPS = v.InferOutput<typeof VolumeBurstIOPSSchema>

export const VolumeBaselineThroughputSchema = v.pipe(
  v.pipe(v.number(), v.integer()),
  v.metadata({ ref: 'VolumeBaselineThroughput' }),
)

export type VolumeBaselineThroughput = v.InferOutput<typeof VolumeBaselineThroughputSchema>

export const VolumeBurstThroughputSchema = v.pipe(
  v.pipe(v.number(), v.integer()),
  v.metadata({ ref: 'VolumeBurstThroughput' }),
)

export type VolumeBurstThroughput = v.InferOutput<typeof VolumeBurstThroughputSchema>

export const RootVolumeSchema = v.pipe(v.boolean(), v.metadata({ ref: 'RootVolume' }))

export type RootVolume = v.InferOutput<typeof RootVolumeSchema>

export const VolumeConfigurationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        volumeType: v.intersect([
          VolumeTypeSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The volume type.</p> <p>This can be <code>gp2</code> for General Purpose SSD, <code>io1</code> or <code>io2</code> for Provisioned IOPS SSD, <code>st1</code> for Throughput Optimized HDD, <code>sc1</code> for Cold HDD, or <code>standard</code> for Magnetic volumes.</p>',
            ),
          ),
        ]),
        volumeSize: v.intersect([
          VolumeSizeSchema,
          v.pipe(v.any(), v.description('The size of the volume, in GiB.')),
        ]),
        volumeBaselineIOPS: v.intersect([
          VolumeBaselineIOPSSchema,
          v.pipe(v.any(), v.description('The baseline IOPS of the volume.')),
        ]),
        volumeBurstIOPS: v.intersect([
          VolumeBurstIOPSSchema,
          v.pipe(v.any(), v.description('The burst IOPS of the volume.')),
        ]),
        volumeBaselineThroughput: v.intersect([
          VolumeBaselineThroughputSchema,
          v.pipe(v.any(), v.description('The baseline throughput of the volume.')),
        ]),
        volumeBurstThroughput: v.intersect([
          VolumeBurstThroughputSchema,
          v.pipe(v.any(), v.description('The burst throughput of the volume.')),
        ]),
        rootVolume: v.intersect([
          RootVolumeSchema,
          v.pipe(
            v.any(),
            v.description(' Contains the image used to boot the instance during launch. '),
          ),
        ]),
      }),
    ),
    v.description(
      'Describes the configuration of an Amazon Elastic Block Store (Amazon EBS) volume.',
    ),
  ),
  v.metadata({ ref: 'VolumeConfiguration' }),
)

export type VolumeConfiguration = v.InferOutput<typeof VolumeConfigurationSchema>

export const EBSFindingSchema = v.pipe(
  v.picklist(['Optimized', 'NotOptimized']),
  v.metadata({ ref: 'EBSFinding' }),
)

export type EBSFinding = v.InferOutput<typeof EBSFindingSchema>

export const EBSMetricNameSchema = v.pipe(
  v.picklist([
    'VolumeReadOpsPerSecond',
    'VolumeWriteOpsPerSecond',
    'VolumeReadBytesPerSecond',
    'VolumeWriteBytesPerSecond',
  ]),
  v.metadata({ ref: 'EBSMetricName' }),
)

export type EBSMetricName = v.InferOutput<typeof EBSMetricNameSchema>

export const EBSUtilizationMetricSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        name: v.intersect([
          EBSMetricNameSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The name of the utilization metric.</p> <p>The following utilization metrics are available:</p> <ul> <li> <p> <code>VolumeReadOpsPerSecond</code> - The completed read operations per second from the volume in a specified period of time.</p> <p>Unit: Count</p> </li> <li> <p> <code>VolumeWriteOpsPerSecond</code> - The completed write operations per second to the volume in a specified period of time.</p> <p>Unit: Count</p> </li> <li> <p> <code>VolumeReadBytesPerSecond</code> - The bytes read per second from the volume in a specified period of time.</p> <p>Unit: Bytes</p> </li> <li> <p> <code>VolumeWriteBytesPerSecond</code> - The bytes written to the volume in a specified period of time.</p> <p>Unit: Bytes</p> </li> </ul>',
            ),
          ),
        ]),
        statistic: v.intersect([
          MetricStatisticSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The statistic of the utilization metric.</p> <p>The Compute Optimizer API, Command Line Interface (CLI), and SDKs return utilization metrics using only the <code>Maximum</code> statistic, which is the highest value observed during the specified period.</p> <p>The Compute Optimizer console displays graphs for some utilization metrics using the <code>Average</code> statistic, which is the value of <code>Sum</code> / <code>SampleCount</code> during the specified period. For more information, see <a href="https://docs.aws.amazon.com/compute-optimizer/latest/ug/viewing-recommendations.html">Viewing resource recommendations</a> in the <i>Compute Optimizer User Guide</i>. You can also get averaged utilization metric data for your resources using Amazon CloudWatch. For more information, see the <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/WhatIsCloudWatch.html">Amazon CloudWatch User Guide</a>.</p>',
            ),
          ),
        ]),
        value: v.intersect([
          MetricValueSchema,
          v.pipe(v.any(), v.description('The value of the utilization metric.')),
        ]),
      }),
    ),
    v.description(
      '<p>Describes a utilization metric of an Amazon Elastic Block Store (Amazon EBS) volume.</p> <p>Compare the utilization metric data of your resource against its projected utilization metric data to determine the performance difference between your current resource and the recommended option.</p>',
    ),
  ),
  v.metadata({ ref: 'EBSUtilizationMetric' }),
)

export type EBSUtilizationMetric = v.InferOutput<typeof EBSUtilizationMetricSchema>

export const EBSUtilizationMetricsSchema = v.pipe(
  v.array(EBSUtilizationMetricSchema),
  v.metadata({ ref: 'EBSUtilizationMetrics' }),
)

export type EBSUtilizationMetrics = v.InferOutput<typeof EBSUtilizationMetricsSchema>

export const VolumeRecommendationOptionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        configuration: v.intersect([
          VolumeConfigurationSchema,
          v.pipe(
            v.any(),
            v.description('An array of objects that describe a volume configuration.'),
          ),
        ]),
        performanceRisk: v.intersect([
          PerformanceRiskSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The performance risk of the volume recommendation option.</p> <p>Performance risk is the likelihood of the recommended volume type meeting the performance requirement of your workload.</p> <p>The value ranges from <code>0</code> - <code>4</code>, with <code>0</code> meaning that the recommended resource is predicted to always provide enough hardware capability. The higher the performance risk is, the more likely you should validate whether the recommendation will meet the performance requirements of your workload before migrating your resource.</p>',
            ),
          ),
        ]),
        rank: v.intersect([
          RankSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The rank of the volume recommendation option.</p> <p>The top recommendation option is ranked as <code>1</code>.</p>',
            ),
          ),
        ]),
        savingsOpportunity: v.intersect([
          SavingsOpportunitySchema,
          v.pipe(
            v.any(),
            v.description(
              'An object that describes the savings opportunity for the EBS volume recommendation option. Savings opportunity includes the estimated monthly savings amount and percentage.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'Describes a recommendation option for an Amazon Elastic Block Store (Amazon EBS) instance.',
    ),
  ),
  v.metadata({ ref: 'VolumeRecommendationOption' }),
)

export type VolumeRecommendationOption = v.InferOutput<typeof VolumeRecommendationOptionSchema>

export const VolumeRecommendationOptionsSchema = v.pipe(
  v.array(VolumeRecommendationOptionSchema),
  v.metadata({ ref: 'VolumeRecommendationOptions' }),
)

export type VolumeRecommendationOptions = v.InferOutput<typeof VolumeRecommendationOptionsSchema>

export const VolumeRecommendationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        volumeArn: v.intersect([
          VolumeArnSchema,
          v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the current volume.')),
        ]),
        accountId: v.intersect([
          AccountIdSchema,
          v.pipe(v.any(), v.description('The Amazon Web Services account ID of the volume.')),
        ]),
        currentConfiguration: v.intersect([
          VolumeConfigurationSchema,
          v.pipe(
            v.any(),
            v.description(
              'An array of objects that describe the current configuration of the volume.',
            ),
          ),
        ]),
        finding: v.intersect([
          EBSFindingSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The finding classification of the volume.</p> <p>Findings for volumes include:</p> <ul> <li> <p> <b> <code>NotOptimized</code> </b>—A volume is considered not optimized when Compute Optimizer identifies a recommendation that can provide better performance for your workload.</p> </li> <li> <p> <b> <code>Optimized</code> </b>—An volume is considered optimized when Compute Optimizer determines that the volume is correctly provisioned to run your workload based on the chosen volume type. For optimized resources, Compute Optimizer might recommend a new generation volume type.</p> </li> </ul>',
            ),
          ),
        ]),
        utilizationMetrics: v.intersect([
          EBSUtilizationMetricsSchema,
          v.pipe(
            v.any(),
            v.description(
              'An array of objects that describe the utilization metrics of the volume.',
            ),
          ),
        ]),
        lookBackPeriodInDays: v.intersect([
          LookBackPeriodInDaysSchema,
          v.pipe(
            v.any(),
            v.description(
              'The number of days for which utilization metrics were analyzed for the volume.',
            ),
          ),
        ]),
        volumeRecommendationOptions: v.intersect([
          VolumeRecommendationOptionsSchema,
          v.pipe(
            v.any(),
            v.description(
              'An array of objects that describe the recommendation options for the volume.',
            ),
          ),
        ]),
        lastRefreshTimestamp: v.intersect([
          LastRefreshTimestampSchema,
          v.pipe(
            v.any(),
            v.description('The timestamp of when the volume recommendation was last generated.'),
          ),
        ]),
        currentPerformanceRisk: v.intersect([
          CurrentPerformanceRiskSchema,
          v.pipe(
            v.any(),
            v.description(
              "The risk of the current EBS volume not meeting the performance needs of its workloads. The higher the risk, the more likely the current EBS volume doesn't have sufficient capacity.",
            ),
          ),
        ]),
      }),
    ),
    v.description('Describes an Amazon Elastic Block Store (Amazon EBS) volume recommendation.'),
  ),
  v.metadata({ ref: 'VolumeRecommendation' }),
)

export type VolumeRecommendation = v.InferOutput<typeof VolumeRecommendationSchema>

export const VolumeRecommendationsSchema = v.pipe(
  v.array(VolumeRecommendationSchema),
  v.metadata({ ref: 'VolumeRecommendations' }),
)

export type VolumeRecommendations = v.InferOutput<typeof VolumeRecommendationsSchema>

export const GetEBSVolumeRecommendationsResponseSchema = v.pipe(
  v.partial(
    v.object({
      nextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The token to use to advance to the next page of volume recommendations.</p> <p>This value is null when there are no more pages of volume recommendations to return.</p>',
          ),
        ),
      ]),
      volumeRecommendations: v.intersect([
        VolumeRecommendationsSchema,
        v.pipe(v.any(), v.description('An array of objects that describe volume recommendations.')),
      ]),
      errors: v.intersect([
        GetRecommendationErrorsSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>An array of objects that describe errors of the request.</p> <p>For example, an error is returned if you request recommendations for an unsupported volume.</p>',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetEBSVolumeRecommendationsResponse' }),
)

export type GetEBSVolumeRecommendationsResponse = v.InferOutput<
  typeof GetEBSVolumeRecommendationsResponseSchema
>

export const VolumeArnsSchema = v.pipe(v.array(VolumeArnSchema), v.metadata({ ref: 'VolumeArns' }))

export type VolumeArns = v.InferOutput<typeof VolumeArnsSchema>

export const GetEBSVolumeRecommendationsRequestSchema = v.pipe(
  v.partial(
    v.object({
      volumeArns: v.intersect([
        VolumeArnsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of the volumes for which to return recommendations.',
          ),
        ),
      ]),
      nextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description('The token to advance to the next page of volume recommendations.'),
        ),
      ]),
      maxResults: v.intersect([
        MaxResultsSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The maximum number of volume recommendations to return with a single request.</p> <p>To retrieve the remaining results, make another request with the returned <code>nextToken</code> value.</p>',
          ),
        ),
      ]),
      filters: v.intersect([
        EBSFiltersSchema,
        v.pipe(
          v.any(),
          v.description(
            'An array of objects to specify a filter that returns a more specific list of volume recommendations.',
          ),
        ),
      ]),
      accountIds: v.intersect([
        AccountIdsSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The ID of the Amazon Web Services account for which to return volume recommendations.</p> <p>If your account is the management account of an organization, use this parameter to specify the member account for which you want to return volume recommendations.</p> <p>Only one account ID can be specified per request.</p>',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetEBSVolumeRecommendationsRequest' }),
)

export type GetEBSVolumeRecommendationsRequest = v.InferOutput<
  typeof GetEBSVolumeRecommendationsRequestSchema
>

export const InstanceArnSchema = v.pipe(v.string(), v.metadata({ ref: 'InstanceArn' }))

export type InstanceArn = v.InferOutput<typeof InstanceArnSchema>

export const InstanceNameSchema = v.pipe(v.string(), v.metadata({ ref: 'InstanceName' }))

export type InstanceName = v.InferOutput<typeof InstanceNameSchema>

export const CurrentInstanceTypeSchema = v.pipe(
  v.string(),
  v.metadata({ ref: 'CurrentInstanceType' }),
)

export type CurrentInstanceType = v.InferOutput<typeof CurrentInstanceTypeSchema>

export const InstanceRecommendationFindingReasonCodeSchema = v.pipe(
  v.picklist([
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
  ]),
  v.metadata({ ref: 'InstanceRecommendationFindingReasonCode' }),
)

export type InstanceRecommendationFindingReasonCode = v.InferOutput<
  typeof InstanceRecommendationFindingReasonCodeSchema
>

export const InstanceRecommendationFindingReasonCodesSchema = v.pipe(
  v.array(InstanceRecommendationFindingReasonCodeSchema),
  v.metadata({ ref: 'InstanceRecommendationFindingReasonCodes' }),
)

export type InstanceRecommendationFindingReasonCodes = v.InferOutput<
  typeof InstanceRecommendationFindingReasonCodesSchema
>

export const PlatformDifferenceSchema = v.pipe(
  v.picklist([
    'Hypervisor',
    'NetworkInterface',
    'StorageInterface',
    'InstanceStoreAvailability',
    'VirtualizationType',
    'Architecture',
  ]),
  v.metadata({ ref: 'PlatformDifference' }),
)

export type PlatformDifference = v.InferOutput<typeof PlatformDifferenceSchema>

export const PlatformDifferencesSchema = v.pipe(
  v.array(PlatformDifferenceSchema),
  v.metadata({ ref: 'PlatformDifferences' }),
)

export type PlatformDifferences = v.InferOutput<typeof PlatformDifferencesSchema>

export const InstanceRecommendationOptionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        instanceType: v.intersect([
          InstanceTypeSchema,
          v.pipe(v.any(), v.description('The instance type of the instance recommendation.')),
        ]),
        projectedUtilizationMetrics: v.intersect([
          ProjectedUtilizationMetricsSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>An array of objects that describe the projected utilization metrics of the instance recommendation option.</p> <note> <p>The <code>Cpu</code> and <code>Memory</code> metrics are the only projected utilization metrics returned. Additionally, the <code>Memory</code> metric is returned only for resources that have the unified CloudWatch agent installed on them. For more information, see <a href="https://docs.aws.amazon.com/compute-optimizer/latest/ug/metrics.html#cw-agent">Enabling Memory Utilization with the CloudWatch Agent</a>.</p> </note>',
            ),
          ),
        ]),
        platformDifferences: v.intersect([
          PlatformDifferencesSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>Describes the configuration differences between the current instance and the recommended instance type. You should consider the configuration differences before migrating your workloads from the current instance to the recommended instance type. The <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-instance-resize.html">Change the instance type guide for Linux</a> and <a href="https://docs.aws.amazon.com/AWSEC2/latest/WindowsGuide/ec2-instance-resize.html">Change the instance type guide for Windows</a> provide general guidance for getting started with an instance migration.</p> <p>Platform differences include:</p> <ul> <li> <p> <b> <code>Hypervisor</code> </b> — The hypervisor of the recommended instance type is different than that of the current instance. For example, the recommended instance type uses a Nitro hypervisor and the current instance uses a Xen hypervisor. The differences that you should consider between these hypervisors are covered in the <a href="http://aws.amazon.com/ec2/faqs/#Nitro_Hypervisor">Nitro Hypervisor</a> section of the Amazon EC2 frequently asked questions. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/instance-types.html#ec2-nitro-instances">Instances built on the Nitro System</a> in the <i>Amazon EC2 User Guide for Linux</i>, or <a href="https://docs.aws.amazon.com/AWSEC2/latest/WindowsGuide/instance-types.html#ec2-nitro-instances">Instances built on the Nitro System</a> in the <i>Amazon EC2 User Guide for Windows</i>.</p> </li> <li> <p> <b> <code>NetworkInterface</code> </b> — The network interface of the recommended instance type is different than that of the current instance. For example, the recommended instance type supports enhanced networking and the current instance might not. To enable enhanced networking for the recommended instance type, you must install the Elastic Network Adapter (ENA) driver or the Intel 82599 Virtual Function driver. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/instance-types.html#instance-networking-storage">Networking and storage features</a> and <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/enhanced-networking.html">Enhanced networking on Linux</a> in the <i>Amazon EC2 User Guide for Linux</i>, or <a href="https://docs.aws.amazon.com/AWSEC2/latest/WindowsGuide/instance-types.html#instance-networking-storage">Networking and storage features</a> and <a href="https://docs.aws.amazon.com/AWSEC2/latest/WindowsGuide/enhanced-networking.html">Enhanced networking on Windows</a> in the <i>Amazon EC2 User Guide for Windows</i>.</p> </li> <li> <p> <b> <code>StorageInterface</code> </b> — The storage interface of the recommended instance type is different than that of the current instance. For example, the recommended instance type uses an NVMe storage interface and the current instance does not. To access NVMe volumes for the recommended instance type, you will need to install or upgrade the NVMe driver. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/instance-types.html#instance-networking-storage">Networking and storage features</a> and <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/nvme-ebs-volumes.html">Amazon EBS and NVMe on Linux instances</a> in the <i>Amazon EC2 User Guide for Linux</i>, or <a href="https://docs.aws.amazon.com/AWSEC2/latest/WindowsGuide/instance-types.html#instance-networking-storage">Networking and storage features</a> and <a href="https://docs.aws.amazon.com/AWSEC2/latest/WindowsGuide/nvme-ebs-volumes.html">Amazon EBS and NVMe on Windows instances</a> in the <i>Amazon EC2 User Guide for Windows</i>.</p> </li> <li> <p> <b> <code>InstanceStoreAvailability</code> </b> — The recommended instance type does not support instance store volumes and the current instance does. Before migrating, you might need to back up the data on your instance store volumes if you want to preserve them. For more information, see <a href="https://aws.amazon.com/premiumsupport/knowledge-center/back-up-instance-store-ebs/">How do I back up an instance store volume on my Amazon EC2 instance to Amazon EBS?</a> in the <i>Amazon Web Services Premium Support Knowledge Base</i>. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/instance-types.html#instance-networking-storage">Networking and storage features</a> and <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/InstanceStorage.html">Amazon EC2 instance store</a> in the <i>Amazon EC2 User Guide for Linux</i>, or see <a href="https://docs.aws.amazon.com/AWSEC2/latest/WindowsGuide/instance-types.html#instance-networking-storage">Networking and storage features</a> and <a href="https://docs.aws.amazon.com/AWSEC2/latest/WindowsGuide/InstanceStorage.html">Amazon EC2 instance store</a> in the <i>Amazon EC2 User Guide for Windows</i>.</p> </li> <li> <p> <b> <code>VirtualizationType</code> </b> — The recommended instance type uses the hardware virtual machine (HVM) virtualization type and the current instance uses the paravirtual (PV) virtualization type. For more information about the differences between these virtualization types, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/virtualization_types.html">Linux AMI virtualization types</a> in the <i>Amazon EC2 User Guide for Linux</i>, or <a href="https://docs.aws.amazon.com/AWSEC2/latest/WindowsGuide/windows-ami-version-history.html#virtualization-types">Windows AMI virtualization types</a> in the <i>Amazon EC2 User Guide for Windows</i>.</p> </li> <li> <p> <b> <code>Architecture</code> </b> — The CPU architecture between the recommended instance type and the current instance is different. For example, the recommended instance type might use an Arm CPU architecture and the current instance type might use a different one, such as x86. Before migrating, you should consider recompiling the software on your instance for the new architecture. Alternatively, you might switch to an Amazon Machine Image (AMI) that supports the new architecture. For more information about the CPU architecture for each instance type, see <a href="http://aws.amazon.com/ec2/instance-types/">Amazon EC2 Instance Types</a>.</p> </li> </ul>',
            ),
          ),
        ]),
        performanceRisk: v.intersect([
          PerformanceRiskSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The performance risk of the instance recommendation option.</p> <p>Performance risk indicates the likelihood of the recommended instance type not meeting the resource needs of your workload. Compute Optimizer calculates an individual performance risk score for each specification of the recommended instance, including CPU, memory, EBS throughput, EBS IOPS, disk throughput, disk IOPS, network throughput, and network PPS. The performance risk of the recommended instance is calculated as the maximum performance risk score across the analyzed resource specifications.</p> <p>The value ranges from <code>0</code> - <code>4</code>, with <code>0</code> meaning that the recommended resource is predicted to always provide enough hardware capability. The higher the performance risk is, the more likely you should validate whether the recommendation will meet the performance requirements of your workload before migrating your resource.</p>',
            ),
          ),
        ]),
        rank: v.intersect([
          RankSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The rank of the instance recommendation option.</p> <p>The top recommendation option is ranked as <code>1</code>.</p>',
            ),
          ),
        ]),
        savingsOpportunity: v.intersect([
          SavingsOpportunitySchema,
          v.pipe(
            v.any(),
            v.description(
              'An object that describes the savings opportunity for the instance recommendation option. Savings opportunity includes the estimated monthly savings amount and percentage.',
            ),
          ),
        ]),
        migrationEffort: v.intersect([
          MigrationEffortSchema,
          v.pipe(
            v.any(),
            v.description(
              "<p>The level of effort required to migrate from the current instance type to the recommended instance type.</p> <p>For example, the migration effort is <code>Low</code> if Amazon EMR is the inferred workload type and an Amazon Web Services Graviton instance type is recommended. The migration effort is <code>Medium</code> if a workload type couldn't be inferred but an Amazon Web Services Graviton instance type is recommended. The migration effort is <code>VeryLow</code> if both the current and recommended instance types are of the same CPU architecture.</p>",
            ),
          ),
        ]),
      }),
    ),
    v.description('Describes a recommendation option for an Amazon EC2 instance.'),
  ),
  v.metadata({ ref: 'InstanceRecommendationOption' }),
)

export type InstanceRecommendationOption = v.InferOutput<typeof InstanceRecommendationOptionSchema>

export const RecommendationOptionsSchema = v.pipe(
  v.array(InstanceRecommendationOptionSchema),
  v.metadata({ ref: 'RecommendationOptions' }),
)

export type RecommendationOptions = v.InferOutput<typeof RecommendationOptionsSchema>

export const RecommendationSourceArnSchema = v.pipe(
  v.string(),
  v.metadata({ ref: 'RecommendationSourceArn' }),
)

export type RecommendationSourceArn = v.InferOutput<typeof RecommendationSourceArnSchema>

export const RecommendationSourceTypeSchema = v.pipe(
  v.picklist(['Ec2Instance', 'AutoScalingGroup', 'EbsVolume', 'LambdaFunction', 'EcsService']),
  v.metadata({ ref: 'RecommendationSourceType' }),
)

export type RecommendationSourceType = v.InferOutput<typeof RecommendationSourceTypeSchema>

export const RecommendationSourceSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        recommendationSourceArn: v.intersect([
          RecommendationSourceArnSchema,
          v.pipe(
            v.any(),
            v.description('The Amazon Resource Name (ARN) of the recommendation source.'),
          ),
        ]),
        recommendationSourceType: v.intersect([
          RecommendationSourceTypeSchema,
          v.pipe(v.any(), v.description('The resource type of the recommendation source.')),
        ]),
      }),
    ),
    v.description(
      'Describes the source of a recommendation, such as an Amazon EC2 instance or Auto Scaling group.',
    ),
  ),
  v.metadata({ ref: 'RecommendationSource' }),
)

export type RecommendationSource = v.InferOutput<typeof RecommendationSourceSchema>

export const RecommendationSourcesSchema = v.pipe(
  v.array(RecommendationSourceSchema),
  v.metadata({ ref: 'RecommendationSources' }),
)

export type RecommendationSources = v.InferOutput<typeof RecommendationSourcesSchema>

export const InstanceStateSchema = v.pipe(
  v.picklist(['pending', 'running', 'shutting-down', 'terminated', 'stopping', 'stopped']),
  v.metadata({ ref: 'InstanceState' }),
)

export type InstanceState = v.InferOutput<typeof InstanceStateSchema>

export const InstanceRecommendationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        instanceArn: v.intersect([
          InstanceArnSchema,
          v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the current instance.')),
        ]),
        accountId: v.intersect([
          AccountIdSchema,
          v.pipe(v.any(), v.description('The Amazon Web Services account ID of the instance.')),
        ]),
        instanceName: v.intersect([
          InstanceNameSchema,
          v.pipe(v.any(), v.description('The name of the current instance.')),
        ]),
        currentInstanceType: v.intersect([
          CurrentInstanceTypeSchema,
          v.pipe(v.any(), v.description('The instance type of the current instance.')),
        ]),
        finding: v.intersect([
          FindingSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The finding classification of the instance.</p> <p>Findings for instances include:</p> <ul> <li> <p> <b> <code>Underprovisioned</code> </b>—An instance is considered under-provisioned when at least one specification of your instance, such as CPU, memory, or network, does not meet the performance requirements of your workload. Under-provisioned instances may lead to poor application performance.</p> </li> <li> <p> <b> <code>Overprovisioned</code> </b>—An instance is considered over-provisioned when at least one specification of your instance, such as CPU, memory, or network, can be sized down while still meeting the performance requirements of your workload, and no specification is under-provisioned. Over-provisioned instances may lead to unnecessary infrastructure cost.</p> </li> <li> <p> <b> <code>Optimized</code> </b>—An instance is considered optimized when all specifications of your instance, such as CPU, memory, and network, meet the performance requirements of your workload and is not over provisioned. For optimized resources, Compute Optimizer might recommend a new generation instance type.</p> </li> </ul>',
            ),
          ),
        ]),
        findingReasonCodes: v.intersect([
          InstanceRecommendationFindingReasonCodesSchema,
          v.pipe(
            v.any(),
            v.description(
              "<p>The reason for the finding classification of the instance.</p> <p>Finding reason codes for instances include:</p> <ul> <li> <p> <b> <code>CPUOverprovisioned</code> </b> — The instance’s CPU configuration can be sized down while still meeting the performance requirements of your workload. This is identified by analyzing the <code>CPUUtilization</code> metric of the current instance during the look-back period.</p> </li> <li> <p> <b> <code>CPUUnderprovisioned</code> </b> — The instance’s CPU configuration doesn't meet the performance requirements of your workload and there is an alternative instance type that provides better CPU performance. This is identified by analyzing the <code>CPUUtilization</code> metric of the current instance during the look-back period.</p> </li> <li> <p> <b> <code>MemoryOverprovisioned</code> </b> — The instance’s memory configuration can be sized down while still meeting the performance requirements of your workload. This is identified by analyzing the memory utilization metric of the current instance during the look-back period.</p> </li> <li> <p> <b> <code>MemoryUnderprovisioned</code> </b> — The instance’s memory configuration doesn't meet the performance requirements of your workload and there is an alternative instance type that provides better memory performance. This is identified by analyzing the memory utilization metric of the current instance during the look-back period.</p> <note> <p>Memory utilization is analyzed only for resources that have the unified CloudWatch agent installed on them. For more information, see <a href=\"https://docs.aws.amazon.com/compute-optimizer/latest/ug/metrics.html#cw-agent\">Enabling memory utilization with the Amazon CloudWatch Agent</a> in the <i>Compute Optimizer User Guide</i>. On Linux instances, Compute Optimizer analyses the <code>mem_used_percent</code> metric in the <code>CWAgent</code> namespace, or the legacy <code>MemoryUtilization</code> metric in the <code>System/Linux</code> namespace. On Windows instances, Compute Optimizer analyses the <code>Memory % Committed Bytes In Use</code> metric in the <code>CWAgent</code> namespace.</p> </note> </li> <li> <p> <b> <code>EBSThroughputOverprovisioned</code> </b> — The instance’s EBS throughput configuration can be sized down while still meeting the performance requirements of your workload. This is identified by analyzing the <code>VolumeReadBytes</code> and <code>VolumeWriteBytes</code> metrics of EBS volumes attached to the current instance during the look-back period.</p> </li> <li> <p> <b> <code>EBSThroughputUnderprovisioned</code> </b> — The instance’s EBS throughput configuration doesn't meet the performance requirements of your workload and there is an alternative instance type that provides better EBS throughput performance. This is identified by analyzing the <code>VolumeReadBytes</code> and <code>VolumeWriteBytes</code>&gt; metrics of EBS volumes attached to the current instance during the look-back period.</p> </li> <li> <p> <b> <code>EBSIOPSOverprovisioned</code> </b> — The instance’s EBS IOPS configuration can be sized down while still meeting the performance requirements of your workload. This is identified by analyzing the <code>VolumeReadOps</code> and <code>VolumeWriteOps</code> metric of EBS volumes attached to the current instance during the look-back period.</p> </li> <li> <p> <b> <code>EBSIOPSUnderprovisioned</code> </b> — The instance’s EBS IOPS configuration doesn't meet the performance requirements of your workload and there is an alternative instance type that provides better EBS IOPS performance. This is identified by analyzing the <code>VolumeReadOps</code> and <code>VolumeWriteOps</code> metric of EBS volumes attached to the current instance during the look-back period.</p> </li> <li> <p> <b> <code>NetworkBandwidthOverprovisioned</code> </b> — The instance’s network bandwidth configuration can be sized down while still meeting the performance requirements of your workload. This is identified by analyzing the <code>NetworkIn</code> and <code>NetworkOut</code> metrics of the current instance during the look-back period.</p> </li> <li> <p> <b> <code>NetworkBandwidthUnderprovisioned</code> </b> — The instance’s network bandwidth configuration doesn't meet the performance requirements of your workload and there is an alternative instance type that provides better network bandwidth performance. This is identified by analyzing the <code>NetworkIn</code> and <code>NetworkOut</code> metrics of the current instance during the look-back period. This finding reason happens when the <code>NetworkIn</code> or <code>NetworkOut</code> performance of an instance is impacted.</p> </li> <li> <p> <b> <code>NetworkPPSOverprovisioned</code> </b> — The instance’s network PPS (packets per second) configuration can be sized down while still meeting the performance requirements of your workload. This is identified by analyzing the <code>NetworkPacketsIn</code> and <code>NetworkPacketsIn</code> metrics of the current instance during the look-back period.</p> </li> <li> <p> <b> <code>NetworkPPSUnderprovisioned</code> </b> — The instance’s network PPS (packets per second) configuration doesn't meet the performance requirements of your workload and there is an alternative instance type that provides better network PPS performance. This is identified by analyzing the <code>NetworkPacketsIn</code> and <code>NetworkPacketsIn</code> metrics of the current instance during the look-back period.</p> </li> <li> <p> <b> <code>DiskIOPSOverprovisioned</code> </b> — The instance’s disk IOPS configuration can be sized down while still meeting the performance requirements of your workload. This is identified by analyzing the <code>DiskReadOps</code> and <code>DiskWriteOps</code> metrics of the current instance during the look-back period.</p> </li> <li> <p> <b> <code>DiskIOPSUnderprovisioned</code> </b> — The instance’s disk IOPS configuration doesn't meet the performance requirements of your workload and there is an alternative instance type that provides better disk IOPS performance. This is identified by analyzing the <code>DiskReadOps</code> and <code>DiskWriteOps</code> metrics of the current instance during the look-back period.</p> </li> <li> <p> <b> <code>DiskThroughputOverprovisioned</code> </b> — The instance’s disk throughput configuration can be sized down while still meeting the performance requirements of your workload. This is identified by analyzing the <code>DiskReadBytes</code> and <code>DiskWriteBytes</code> metrics of the current instance during the look-back period.</p> </li> <li> <p> <b> <code>DiskThroughputUnderprovisioned</code> </b> — The instance’s disk throughput configuration doesn't meet the performance requirements of your workload and there is an alternative instance type that provides better disk throughput performance. This is identified by analyzing the <code>DiskReadBytes</code> and <code>DiskWriteBytes</code> metrics of the current instance during the look-back period.</p> </li> </ul> <note> <p>For more information about instance metrics, see <a href=\"https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/viewing_metrics_with_cloudwatch.html\">List the available CloudWatch metrics for your instances</a> in the <i>Amazon Elastic Compute Cloud User Guide</i>. For more information about EBS volume metrics, see <a href=\"https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/using_cloudwatch_ebs.html\">Amazon CloudWatch metrics for Amazon EBS</a> in the <i>Amazon Elastic Compute Cloud User Guide</i>.</p> </note>",
            ),
          ),
        ]),
        utilizationMetrics: v.intersect([
          UtilizationMetricsSchema,
          v.pipe(
            v.any(),
            v.description(
              'An array of objects that describe the utilization metrics of the instance.',
            ),
          ),
        ]),
        lookBackPeriodInDays: v.intersect([
          LookBackPeriodInDaysSchema,
          v.pipe(
            v.any(),
            v.description(
              'The number of days for which utilization metrics were analyzed for the instance.',
            ),
          ),
        ]),
        recommendationOptions: v.intersect([
          RecommendationOptionsSchema,
          v.pipe(
            v.any(),
            v.description(
              'An array of objects that describe the recommendation options for the instance.',
            ),
          ),
        ]),
        recommendationSources: v.intersect([
          RecommendationSourcesSchema,
          v.pipe(
            v.any(),
            v.description(
              'An array of objects that describe the source resource of the recommendation.',
            ),
          ),
        ]),
        lastRefreshTimestamp: v.intersect([
          LastRefreshTimestampSchema,
          v.pipe(
            v.any(),
            v.description('The timestamp of when the instance recommendation was last generated.'),
          ),
        ]),
        currentPerformanceRisk: v.intersect([
          CurrentPerformanceRiskSchema,
          v.pipe(
            v.any(),
            v.description(
              'The risk of the current instance not meeting the performance needs of its workloads. The higher the risk, the more likely the current instance cannot meet the performance requirements of its workload.',
            ),
          ),
        ]),
        effectiveRecommendationPreferences: v.intersect([
          EffectiveRecommendationPreferencesSchema,
          v.pipe(
            v.any(),
            v.description(
              'An object that describes the effective recommendation preferences for the instance.',
            ),
          ),
        ]),
        inferredWorkloadTypes: v.intersect([
          InferredWorkloadTypesSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The applications that might be running on the instance as inferred by Compute Optimizer.</p> <p>Compute Optimizer can infer if one of the following applications might be running on the instance:</p> <ul> <li> <p> <code>AmazonEmr</code> - Infers that Amazon EMR might be running on the instance.</p> </li> <li> <p> <code>ApacheCassandra</code> - Infers that Apache Cassandra might be running on the instance.</p> </li> <li> <p> <code>ApacheHadoop</code> - Infers that Apache Hadoop might be running on the instance.</p> </li> <li> <p> <code>Memcached</code> - Infers that Memcached might be running on the instance.</p> </li> <li> <p> <code>NGINX</code> - Infers that NGINX might be running on the instance.</p> </li> <li> <p> <code>PostgreSql</code> - Infers that PostgreSQL might be running on the instance.</p> </li> <li> <p> <code>Redis</code> - Infers that Redis might be running on the instance.</p> </li> <li> <p> <code>Kafka</code> - Infers that Kafka might be running on the instance.</p> </li> </ul>',
            ),
          ),
        ]),
        instanceState: v.intersect([
          InstanceStateSchema,
          v.pipe(
            v.any(),
            v.description(' The state of the instance when the recommendation was generated. '),
          ),
        ]),
      }),
    ),
    v.description('Describes an Amazon EC2 instance recommendation.'),
  ),
  v.metadata({ ref: 'InstanceRecommendation' }),
)

export type InstanceRecommendation = v.InferOutput<typeof InstanceRecommendationSchema>

export const InstanceRecommendationsSchema = v.pipe(
  v.array(InstanceRecommendationSchema),
  v.metadata({ ref: 'InstanceRecommendations' }),
)

export type InstanceRecommendations = v.InferOutput<typeof InstanceRecommendationsSchema>

export const GetEC2InstanceRecommendationsResponseSchema = v.pipe(
  v.partial(
    v.object({
      nextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The token to use to advance to the next page of instance recommendations.</p> <p>This value is null when there are no more pages of instance recommendations to return.</p>',
          ),
        ),
      ]),
      instanceRecommendations: v.intersect([
        InstanceRecommendationsSchema,
        v.pipe(
          v.any(),
          v.description('An array of objects that describe instance recommendations.'),
        ),
      ]),
      errors: v.intersect([
        GetRecommendationErrorsSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>An array of objects that describe errors of the request.</p> <p>For example, an error is returned if you request recommendations for an instance of an unsupported instance family.</p>',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetEC2InstanceRecommendationsResponse' }),
)

export type GetEC2InstanceRecommendationsResponse = v.InferOutput<
  typeof GetEC2InstanceRecommendationsResponseSchema
>

export const InstanceArnsSchema = v.pipe(
  v.array(InstanceArnSchema),
  v.metadata({ ref: 'InstanceArns' }),
)

export type InstanceArns = v.InferOutput<typeof InstanceArnsSchema>

export const GetEC2InstanceRecommendationsRequestSchema = v.pipe(
  v.partial(
    v.object({
      instanceArns: v.intersect([
        InstanceArnsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of the instances for which to return recommendations.',
          ),
        ),
      ]),
      nextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description('The token to advance to the next page of instance recommendations.'),
        ),
      ]),
      maxResults: v.intersect([
        MaxResultsSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The maximum number of instance recommendations to return with a single request.</p> <p>To retrieve the remaining results, make another request with the returned <code>nextToken</code> value.</p>',
          ),
        ),
      ]),
      filters: v.intersect([
        FiltersSchema,
        v.pipe(
          v.any(),
          v.description(
            'An array of objects to specify a filter that returns a more specific list of instance recommendations.',
          ),
        ),
      ]),
      accountIds: v.intersect([
        AccountIdsSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The ID of the Amazon Web Services account for which to return instance recommendations.</p> <p>If your account is the management account of an organization, use this parameter to specify the member account for which you want to return instance recommendations.</p> <p>Only one account ID can be specified per request.</p>',
          ),
        ),
      ]),
      recommendationPreferences: v.intersect([
        RecommendationPreferencesSchema,
        v.pipe(
          v.any(),
          v.description(
            'An object to specify the preferences for the Amazon EC2 instance recommendations to return in the response.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetEC2InstanceRecommendationsRequest' }),
)

export type GetEC2InstanceRecommendationsRequest = v.InferOutput<
  typeof GetEC2InstanceRecommendationsRequestSchema
>

export const RecommendedInstanceTypeSchema = v.pipe(
  v.string(),
  v.metadata({ ref: 'RecommendedInstanceType' }),
)

export type RecommendedInstanceType = v.InferOutput<typeof RecommendedInstanceTypeSchema>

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

export const TimestampsSchema = v.pipe(v.array(TimestampSchema), v.metadata({ ref: 'Timestamps' }))

export type Timestamps = v.InferOutput<typeof TimestampsSchema>

export const MetricValuesSchema = v.pipe(
  v.array(MetricValueSchema),
  v.metadata({ ref: 'MetricValues' }),
)

export type MetricValues = v.InferOutput<typeof MetricValuesSchema>

export const ProjectedMetricSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        name: v.intersect([
          MetricNameSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The name of the projected utilization metric.</p> <p>The following projected utilization metrics are returned:</p> <ul> <li> <p> <code>Cpu</code> - The projected percentage of allocated EC2 compute units that would be in use on the recommendation option had you used that resource during the analyzed period. This metric identifies the processing power required to run an application on the recommendation option.</p> <p>Depending on the instance type, tools in your operating system can show a lower percentage than CloudWatch when the instance is not allocated a full processor core.</p> <p>Units: Percent</p> </li> <li> <p> <code>Memory</code> - The percentage of memory that would be in use on the recommendation option had you used that resource during the analyzed period. This metric identifies the amount of memory required to run an application on the recommendation option.</p> <p>Units: Percent</p> <note> <p>The <code>Memory</code> metric is returned only for resources that have the unified CloudWatch agent installed on them. For more information, see <a href="https://docs.aws.amazon.com/compute-optimizer/latest/ug/metrics.html#cw-agent">Enabling Memory Utilization with the CloudWatch Agent</a>.</p> </note> </li> </ul>',
            ),
          ),
        ]),
        timestamps: v.intersect([
          TimestampsSchema,
          v.pipe(v.any(), v.description('The timestamps of the projected utilization metric.')),
        ]),
        values: v.intersect([
          MetricValuesSchema,
          v.pipe(v.any(), v.description('The values of the projected utilization metrics.')),
        ]),
      }),
    ),
    v.description(
      '<p>Describes a projected utilization metric of a recommendation option, such as an Amazon EC2 instance. This represents the projected utilization of a recommendation option had you used that resource during the analyzed period.</p> <p>Compare the utilization metric data of your resource against its projected utilization metric data to determine the performance difference between your current resource and the recommended option.</p> <note> <p>The <code>Cpu</code> and <code>Memory</code> metrics are the only projected utilization metrics returned when you run the <a>GetEC2RecommendationProjectedMetrics</a> action. Additionally, the <code>Memory</code> metric is returned only for resources that have the unified CloudWatch agent installed on them. For more information, see <a href="https://docs.aws.amazon.com/compute-optimizer/latest/ug/metrics.html#cw-agent">Enabling Memory Utilization with the CloudWatch Agent</a>.</p> </note>',
    ),
  ),
  v.metadata({ ref: 'ProjectedMetric' }),
)

export type ProjectedMetric = v.InferOutput<typeof ProjectedMetricSchema>

export const ProjectedMetricsSchema = v.pipe(
  v.array(ProjectedMetricSchema),
  v.metadata({ ref: 'ProjectedMetrics' }),
)

export type ProjectedMetrics = v.InferOutput<typeof ProjectedMetricsSchema>

export const RecommendedOptionProjectedMetricSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        recommendedInstanceType: v.intersect([
          RecommendedInstanceTypeSchema,
          v.pipe(v.any(), v.description('The recommended instance type.')),
        ]),
        rank: v.intersect([
          RankSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The rank of the recommendation option projected metric.</p> <p>The top recommendation option is ranked as <code>1</code>.</p> <p>The projected metric rank correlates to the recommendation option rank. For example, the projected metric ranked as <code>1</code> is related to the recommendation option that is also ranked as <code>1</code> in the same response.</p>',
            ),
          ),
        ]),
        projectedMetrics: v.intersect([
          ProjectedMetricsSchema,
          v.pipe(
            v.any(),
            v.description('An array of objects that describe a projected utilization metric.'),
          ),
        ]),
      }),
    ),
    v.description(
      '<p>Describes a projected utilization metric of a recommendation option.</p> <note> <p>The <code>Cpu</code> and <code>Memory</code> metrics are the only projected utilization metrics returned when you run the <a>GetEC2RecommendationProjectedMetrics</a> action. Additionally, the <code>Memory</code> metric is returned only for resources that have the unified CloudWatch agent installed on them. For more information, see <a href="https://docs.aws.amazon.com/compute-optimizer/latest/ug/metrics.html#cw-agent">Enabling Memory Utilization with the CloudWatch Agent</a>.</p> </note>',
    ),
  ),
  v.metadata({ ref: 'RecommendedOptionProjectedMetric' }),
)

export type RecommendedOptionProjectedMetric = v.InferOutput<
  typeof RecommendedOptionProjectedMetricSchema
>

export const RecommendedOptionProjectedMetricsSchema = v.pipe(
  v.array(RecommendedOptionProjectedMetricSchema),
  v.metadata({ ref: 'RecommendedOptionProjectedMetrics' }),
)

export type RecommendedOptionProjectedMetrics = v.InferOutput<
  typeof RecommendedOptionProjectedMetricsSchema
>

export const GetEC2RecommendationProjectedMetricsResponseSchema = v.pipe(
  v.partial(
    v.object({
      recommendedOptionProjectedMetrics: v.intersect([
        RecommendedOptionProjectedMetricsSchema,
        v.pipe(v.any(), v.description('An array of objects that describes projected metrics.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetEC2RecommendationProjectedMetricsResponse' }),
)

export type GetEC2RecommendationProjectedMetricsResponse = v.InferOutput<
  typeof GetEC2RecommendationProjectedMetricsResponseSchema
>

export const PeriodSchema = v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ ref: 'Period' }))

export type Period = v.InferOutput<typeof PeriodSchema>

export const GetEC2RecommendationProjectedMetricsRequestSchema = v.pipe(
  v.object({
    instanceArn: v.intersect([
      InstanceArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) of the instances for which to return recommendation projected metrics.',
        ),
      ),
    ]),
    stat: v.intersect([
      MetricStatisticSchema,
      v.pipe(v.any(), v.description('The statistic of the projected metrics.')),
    ]),
    period: v.intersect([
      PeriodSchema,
      v.pipe(
        v.any(),
        v.description('The granularity, in seconds, of the projected metrics data points.'),
      ),
    ]),
    startTime: v.intersect([
      TimestampSchema,
      v.pipe(
        v.any(),
        v.description('The timestamp of the first projected metrics data point to return.'),
      ),
    ]),
    endTime: v.intersect([
      TimestampSchema,
      v.pipe(
        v.any(),
        v.description('The timestamp of the last projected metrics data point to return.'),
      ),
    ]),
    recommendationPreferences: v.optional(
      v.intersect([
        RecommendationPreferencesSchema,
        v.pipe(
          v.any(),
          v.description(
            'An object to specify the preferences for the Amazon EC2 recommendation projected metrics to return in the response.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'GetEC2RecommendationProjectedMetricsRequest' }),
)

export type GetEC2RecommendationProjectedMetricsRequest = v.InferOutput<
  typeof GetEC2RecommendationProjectedMetricsRequestSchema
>

export const CpuSizeSchema = v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ ref: 'CpuSize' }))

export type CpuSize = v.InferOutput<typeof CpuSizeSchema>

export const MemorySizeSchema = v.pipe(
  v.pipe(v.number(), v.integer()),
  v.metadata({ ref: 'MemorySize' }),
)

export type MemorySize = v.InferOutput<typeof MemorySizeSchema>

export const ECSServiceMetricNameSchema = v.pipe(
  v.picklist(['Cpu', 'Memory']),
  v.metadata({ ref: 'ECSServiceMetricName' }),
)

export type ECSServiceMetricName = v.InferOutput<typeof ECSServiceMetricNameSchema>

export const ECSServiceProjectedMetricSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        name: v.intersect([
          ECSServiceMetricNameSchema,
          v.pipe(
            v.any(),
            v.description(
              "<p> The name of the projected metric. </p> <p>The following metrics are available:</p> <ul> <li> <p> <code>Cpu</code> — The percentage of allocated compute units that are currently in use on the service tasks.</p> </li> <li> <p> <code>Memory</code> — The percentage of memory that's currently in use on the service tasks.</p> </li> </ul>",
            ),
          ),
        ]),
        timestamps: v.intersect([
          TimestampsSchema,
          v.pipe(v.any(), v.description(' The timestamps of the projected metric. ')),
        ]),
        upperBoundValues: v.intersect([
          MetricValuesSchema,
          v.pipe(v.any(), v.description(' The upper bound values for the projected metric. ')),
        ]),
        lowerBoundValues: v.intersect([
          MetricValuesSchema,
          v.pipe(v.any(), v.description(' The lower bound values for the projected metric. ')),
        ]),
      }),
    ),
    v.description(
      '<p> Describes the projected metrics of an Amazon ECS service recommendation option. </p> <p>To determine the performance difference between your current Amazon ECS service and the recommended option, compare the metric data of your service against its projected metric data.</p>',
    ),
  ),
  v.metadata({ ref: 'ECSServiceProjectedMetric' }),
)

export type ECSServiceProjectedMetric = v.InferOutput<typeof ECSServiceProjectedMetricSchema>

export const ECSServiceProjectedMetricsSchema = v.pipe(
  v.array(ECSServiceProjectedMetricSchema),
  v.metadata({ ref: 'ECSServiceProjectedMetrics' }),
)

export type ECSServiceProjectedMetrics = v.InferOutput<typeof ECSServiceProjectedMetricsSchema>

export const ECSServiceRecommendedOptionProjectedMetricSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        recommendedCpuUnits: v.intersect([
          CpuSizeSchema,
          v.pipe(v.any(), v.description(' The recommended CPU size for the Amazon ECS service. ')),
        ]),
        recommendedMemorySize: v.intersect([
          MemorySizeSchema,
          v.pipe(
            v.any(),
            v.description(' The recommended memory size for the Amazon ECS service. '),
          ),
        ]),
        projectedMetrics: v.intersect([
          ECSServiceProjectedMetricsSchema,
          v.pipe(
            v.any(),
            v.description(' An array of objects that describe the projected metric. '),
          ),
        ]),
      }),
    ),
    v.description(
      '<p> Describes the projected metrics of an Amazon ECS service recommendation option. </p> <p>To determine the performance difference between your current Amazon ECS service and the recommended option, compare the metric data of your service against its projected metric data.</p>',
    ),
  ),
  v.metadata({ ref: 'ECSServiceRecommendedOptionProjectedMetric' }),
)

export type ECSServiceRecommendedOptionProjectedMetric = v.InferOutput<
  typeof ECSServiceRecommendedOptionProjectedMetricSchema
>

export const ECSServiceRecommendedOptionProjectedMetricsSchema = v.pipe(
  v.array(ECSServiceRecommendedOptionProjectedMetricSchema),
  v.metadata({ ref: 'ECSServiceRecommendedOptionProjectedMetrics' }),
)

export type ECSServiceRecommendedOptionProjectedMetrics = v.InferOutput<
  typeof ECSServiceRecommendedOptionProjectedMetricsSchema
>

export const GetECSServiceRecommendationProjectedMetricsResponseSchema = v.pipe(
  v.partial(
    v.object({
      recommendedOptionProjectedMetrics: v.intersect([
        ECSServiceRecommendedOptionProjectedMetricsSchema,
        v.pipe(
          v.any(),
          v.description(' An array of objects that describes the projected metrics. '),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetECSServiceRecommendationProjectedMetricsResponse' }),
)

export type GetECSServiceRecommendationProjectedMetricsResponse = v.InferOutput<
  typeof GetECSServiceRecommendationProjectedMetricsResponseSchema
>

export const ServiceArnSchema = v.pipe(v.string(), v.metadata({ ref: 'ServiceArn' }))

export type ServiceArn = v.InferOutput<typeof ServiceArnSchema>

export const GetECSServiceRecommendationProjectedMetricsRequestSchema = v.pipe(
  v.object({
    serviceArn: v.intersect([
      ServiceArnSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p> The ARN that identifies the Amazon ECS service. </p> <p> The following is the format of the ARN: </p> <p> <code>arn:aws:ecs:region:aws_account_id:service/cluster-name/service-name</code> </p>',
        ),
      ),
    ]),
    stat: v.intersect([
      MetricStatisticSchema,
      v.pipe(v.any(), v.description(' The statistic of the projected metrics. ')),
    ]),
    period: v.intersect([
      PeriodSchema,
      v.pipe(
        v.any(),
        v.description(' The granularity, in seconds, of the projected metrics data points. '),
      ),
    ]),
    startTime: v.intersect([
      TimestampSchema,
      v.pipe(
        v.any(),
        v.description(' The timestamp of the first projected metrics data point to return. '),
      ),
    ]),
    endTime: v.intersect([
      TimestampSchema,
      v.pipe(
        v.any(),
        v.description(' The timestamp of the last projected metrics data point to return. '),
      ),
    ]),
  }),
  v.metadata({ ref: 'GetECSServiceRecommendationProjectedMetricsRequest' }),
)

export type GetECSServiceRecommendationProjectedMetricsRequest = v.InferOutput<
  typeof GetECSServiceRecommendationProjectedMetricsRequestSchema
>

export const NullableMemorySchema = v.pipe(
  v.pipe(v.number(), v.integer()),
  v.metadata({ ref: 'NullableMemory' }),
)

export type NullableMemory = v.InferOutput<typeof NullableMemorySchema>

export const NullableCpuSchema = v.pipe(
  v.pipe(v.number(), v.integer()),
  v.metadata({ ref: 'NullableCpu' }),
)

export type NullableCpu = v.InferOutput<typeof NullableCpuSchema>

export const ContainerNameSchema = v.pipe(v.string(), v.metadata({ ref: 'ContainerName' }))

export type ContainerName = v.InferOutput<typeof ContainerNameSchema>

export const NullableMemoryReservationSchema = v.pipe(
  v.pipe(v.number(), v.integer()),
  v.metadata({ ref: 'NullableMemoryReservation' }),
)

export type NullableMemoryReservation = v.InferOutput<typeof NullableMemoryReservationSchema>

export const MemorySizeConfigurationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        memory: v.intersect([
          NullableMemorySchema,
          v.pipe(v.any(), v.description(' The amount of memory in the container. ')),
        ]),
        memoryReservation: v.intersect([
          NullableMemoryReservationSchema,
          v.pipe(v.any(), v.description(' The limit of memory reserve for the container. ')),
        ]),
      }),
    ),
    v.description(' The memory size configurations of a container. '),
  ),
  v.metadata({ ref: 'MemorySizeConfiguration' }),
)

export type MemorySizeConfiguration = v.InferOutput<typeof MemorySizeConfigurationSchema>

export const ContainerConfigurationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        containerName: v.intersect([
          ContainerNameSchema,
          v.pipe(v.any(), v.description(' The name of the container. ')),
        ]),
        memorySizeConfiguration: v.intersect([
          MemorySizeConfigurationSchema,
          v.pipe(v.any(), v.description(' The memory size configurations for the container. ')),
        ]),
        cpu: v.intersect([
          NullableCpuSchema,
          v.pipe(v.any(), v.description(' The number of CPU units reserved for the container. ')),
        ]),
      }),
    ),
    v.description(
      ' Describes the container configurations within the tasks of your Amazon ECS service. ',
    ),
  ),
  v.metadata({ ref: 'ContainerConfiguration' }),
)

export type ContainerConfiguration = v.InferOutput<typeof ContainerConfigurationSchema>

export const ContainerConfigurationsSchema = v.pipe(
  v.array(ContainerConfigurationSchema),
  v.metadata({ ref: 'ContainerConfigurations' }),
)

export type ContainerConfigurations = v.InferOutput<typeof ContainerConfigurationsSchema>

export const AutoScalingConfigurationSchema = v.pipe(
  v.picklist(['TargetTrackingScalingCpu', 'TargetTrackingScalingMemory']),
  v.metadata({ ref: 'AutoScalingConfiguration' }),
)

export type AutoScalingConfiguration = v.InferOutput<typeof AutoScalingConfigurationSchema>

export const TaskDefinitionArnSchema = v.pipe(v.string(), v.metadata({ ref: 'TaskDefinitionArn' }))

export type TaskDefinitionArn = v.InferOutput<typeof TaskDefinitionArnSchema>

export const ServiceConfigurationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        memory: v.intersect([
          NullableMemorySchema,
          v.pipe(
            v.any(),
            v.description(' The amount of memory used by the tasks in the Amazon ECS service. '),
          ),
        ]),
        cpu: v.intersect([
          NullableCpuSchema,
          v.pipe(
            v.any(),
            v.description(' The number of CPU units used by the tasks in the Amazon ECS service. '),
          ),
        ]),
        containerConfigurations: v.intersect([
          ContainerConfigurationsSchema,
          v.pipe(
            v.any(),
            v.description(' The container configurations within a task of an Amazon ECS service. '),
          ),
        ]),
        autoScalingConfiguration: v.intersect([
          AutoScalingConfigurationSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p> Describes the Auto Scaling configuration methods for an Amazon ECS service. This affects the generated recommendations. For example, if Auto Scaling is configured on a service’s CPU, then Compute Optimizer doesn’t generate CPU size recommendations. </p> <p>The Auto Scaling configuration methods include:</p> <ul> <li> <p> <code>TARGET_TRACKING_SCALING_CPU</code> — If the Amazon ECS service is configured to use target scaling on CPU, Compute Optimizer doesn\'t generate CPU recommendations.</p> </li> <li> <p> <code>TARGET_TRACKING_SCALING_MEMORY</code> — If the Amazon ECS service is configured to use target scaling on memory, Compute Optimizer doesn\'t generate memory recommendations.</p> </li> </ul> <p>For more information about step scaling and target scaling, see <a href="https://docs.aws.amazon.com/autoscaling/application/userguide/application-auto-scaling-step-scaling-policies.html"> Step scaling policies for Application Auto Scaling</a> and <a href="https://docs.aws.amazon.com/autoscaling/application/userguide/application-auto-scaling-target-tracking.html"> Target tracking scaling policies for Application Auto Scaling</a> in the <i>Application Auto Scaling User Guide</i>.</p>',
            ),
          ),
        ]),
        taskDefinitionArn: v.intersect([
          TaskDefinitionArnSchema,
          v.pipe(
            v.any(),
            v.description(' The task definition ARN used by the tasks in the Amazon ECS service. '),
          ),
        ]),
      }),
    ),
    v.description(' The Amazon ECS service configurations used for recommendations. '),
  ),
  v.metadata({ ref: 'ServiceConfiguration' }),
)

export type ServiceConfiguration = v.InferOutput<typeof ServiceConfigurationSchema>

export const ECSServiceMetricStatisticSchema = v.pipe(
  v.picklist(['Maximum', 'Average']),
  v.metadata({ ref: 'ECSServiceMetricStatistic' }),
)

export type ECSServiceMetricStatistic = v.InferOutput<typeof ECSServiceMetricStatisticSchema>

export const ECSServiceUtilizationMetricSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        name: v.intersect([
          ECSServiceMetricNameSchema,
          v.pipe(
            v.any(),
            v.description(
              "<p> The name of the utilization metric. </p> <p>The following utilization metrics are available:</p> <ul> <li> <p> <code>Cpu</code> — The amount of CPU capacity that's used in the service.</p> </li> <li> <p> <code>Memory</code> — The amount of memory that's used in the service.</p> </li> </ul>",
            ),
          ),
        ]),
        statistic: v.intersect([
          ECSServiceMetricStatisticSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The statistic of the utilization metric.</p> <p>The Compute Optimizer API, Command Line Interface (CLI), and SDKs return utilization metrics using only the <code>Maximum</code> statistic, which is the highest value observed during the specified period.</p> <p>The Compute Optimizer console displays graphs for some utilization metrics using the <code>Average</code> statistic, which is the value of <code>Sum</code> / <code>SampleCount</code> during the specified period. For more information, see <a href="https://docs.aws.amazon.com/compute-optimizer/latest/ug/viewing-recommendations.html">Viewing resource recommendations</a> in the <i>Compute Optimizer User Guide</i>. You can also get averaged utilization metric data for your resources using Amazon CloudWatch. For more information, see the <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/WhatIsCloudWatch.html">Amazon CloudWatch User Guide</a>.</p>',
            ),
          ),
        ]),
        value: v.intersect([
          MetricValueSchema,
          v.pipe(v.any(), v.description(' The value of the utilization metric. ')),
        ]),
      }),
    ),
    v.description(
      '<p> Describes the utilization metric of an Amazon ECS service. </p> <p>To determine the performance difference between your current Amazon ECS service and the recommended option, compare the utilization metric data of your service against its projected utilization metric data.</p>',
    ),
  ),
  v.metadata({ ref: 'ECSServiceUtilizationMetric' }),
)

export type ECSServiceUtilizationMetric = v.InferOutput<typeof ECSServiceUtilizationMetricSchema>

export const ECSServiceUtilizationMetricsSchema = v.pipe(
  v.array(ECSServiceUtilizationMetricSchema),
  v.metadata({ ref: 'ECSServiceUtilizationMetrics' }),
)

export type ECSServiceUtilizationMetrics = v.InferOutput<typeof ECSServiceUtilizationMetricsSchema>

export const ECSServiceLaunchTypeSchema = v.pipe(
  v.picklist(['EC2', 'Fargate']),
  v.metadata({ ref: 'ECSServiceLaunchType' }),
)

export type ECSServiceLaunchType = v.InferOutput<typeof ECSServiceLaunchTypeSchema>

export const ECSServiceRecommendationFindingSchema = v.pipe(
  v.picklist(['Optimized', 'Underprovisioned', 'Overprovisioned']),
  v.metadata({ ref: 'ECSServiceRecommendationFinding' }),
)

export type ECSServiceRecommendationFinding = v.InferOutput<
  typeof ECSServiceRecommendationFindingSchema
>

export const ECSServiceRecommendationFindingReasonCodeSchema = v.pipe(
  v.picklist([
    'MemoryOverprovisioned',
    'MemoryUnderprovisioned',
    'CPUOverprovisioned',
    'CPUUnderprovisioned',
  ]),
  v.metadata({ ref: 'ECSServiceRecommendationFindingReasonCode' }),
)

export type ECSServiceRecommendationFindingReasonCode = v.InferOutput<
  typeof ECSServiceRecommendationFindingReasonCodeSchema
>

export const ECSServiceRecommendationFindingReasonCodesSchema = v.pipe(
  v.array(ECSServiceRecommendationFindingReasonCodeSchema),
  v.metadata({ ref: 'ECSServiceRecommendationFindingReasonCodes' }),
)

export type ECSServiceRecommendationFindingReasonCodes = v.InferOutput<
  typeof ECSServiceRecommendationFindingReasonCodesSchema
>

export const LowerBoundValueSchema = v.pipe(v.number(), v.metadata({ ref: 'LowerBoundValue' }))

export type LowerBoundValue = v.InferOutput<typeof LowerBoundValueSchema>

export const UpperBoundValueSchema = v.pipe(v.number(), v.metadata({ ref: 'UpperBoundValue' }))

export type UpperBoundValue = v.InferOutput<typeof UpperBoundValueSchema>

export const ECSServiceProjectedUtilizationMetricSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        name: v.intersect([
          ECSServiceMetricNameSchema,
          v.pipe(
            v.any(),
            v.description(
              "<p> The name of the projected utilization metric. </p> <p>The following utilization metrics are available:</p> <ul> <li> <p> <code>Cpu</code> — The percentage of allocated compute units that are currently in use on the service tasks.</p> </li> <li> <p> <code>Memory</code> — The percentage of memory that's currently in use on the service tasks.</p> </li> </ul>",
            ),
          ),
        ]),
        statistic: v.intersect([
          ECSServiceMetricStatisticSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The statistic of the projected utilization metric.</p> <p>The Compute Optimizer API, Command Line Interface (CLI), and SDKs return utilization metrics using only the <code>Maximum</code> statistic, which is the highest value observed during the specified period.</p> <p>The Compute Optimizer console displays graphs for some utilization metrics using the <code>Average</code> statistic, which is the value of <code>Sum</code> / <code>SampleCount</code> during the specified period. For more information, see <a href="https://docs.aws.amazon.com/compute-optimizer/latest/ug/viewing-recommendations.html">Viewing resource recommendations</a> in the <i>Compute Optimizer User Guide</i>. You can also get averaged utilization metric data for your resources using Amazon CloudWatch. For more information, see the <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/WhatIsCloudWatch.html">Amazon CloudWatch User Guide</a>.</p>',
            ),
          ),
        ]),
        lowerBoundValue: v.intersect([
          LowerBoundValueSchema,
          v.pipe(
            v.any(),
            v.description(' The lower bound values for the projected utilization metrics. '),
          ),
        ]),
        upperBoundValue: v.intersect([
          UpperBoundValueSchema,
          v.pipe(
            v.any(),
            v.description(' The upper bound values for the projected utilization metrics. '),
          ),
        ]),
      }),
    ),
    v.description(
      '<p> Describes the projected utilization metrics of an Amazon ECS service recommendation option. </p> <p>To determine the performance difference between your current Amazon ECS service and the recommended option, compare the utilization metric data of your service against its projected utilization metric data.</p>',
    ),
  ),
  v.metadata({ ref: 'ECSServiceProjectedUtilizationMetric' }),
)

export type ECSServiceProjectedUtilizationMetric = v.InferOutput<
  typeof ECSServiceProjectedUtilizationMetricSchema
>

export const ECSServiceProjectedUtilizationMetricsSchema = v.pipe(
  v.array(ECSServiceProjectedUtilizationMetricSchema),
  v.metadata({ ref: 'ECSServiceProjectedUtilizationMetrics' }),
)

export type ECSServiceProjectedUtilizationMetrics = v.InferOutput<
  typeof ECSServiceProjectedUtilizationMetricsSchema
>

export const ContainerRecommendationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        containerName: v.intersect([
          ContainerNameSchema,
          v.pipe(v.any(), v.description(' The name of the container. ')),
        ]),
        memorySizeConfiguration: v.intersect([
          MemorySizeConfigurationSchema,
          v.pipe(
            v.any(),
            v.description(' The recommended memory size configurations for the container. '),
          ),
        ]),
        cpu: v.intersect([
          NullableCpuSchema,
          v.pipe(
            v.any(),
            v.description(' The recommended number of CPU units reserved for the container. '),
          ),
        ]),
      }),
    ),
    v.description(
      ' The CPU and memory recommendations for a container within the tasks of your Amazon ECS service. ',
    ),
  ),
  v.metadata({ ref: 'ContainerRecommendation' }),
)

export type ContainerRecommendation = v.InferOutput<typeof ContainerRecommendationSchema>

export const ContainerRecommendationsSchema = v.pipe(
  v.array(ContainerRecommendationSchema),
  v.metadata({ ref: 'ContainerRecommendations' }),
)

export type ContainerRecommendations = v.InferOutput<typeof ContainerRecommendationsSchema>

export const ECSServiceRecommendationOptionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        memory: v.intersect([
          NullableMemorySchema,
          v.pipe(
            v.any(),
            v.description(' The memory size of the Amazon ECS service recommendation option. '),
          ),
        ]),
        cpu: v.intersect([
          NullableCpuSchema,
          v.pipe(
            v.any(),
            v.description(' The CPU size of the Amazon ECS service recommendation option. '),
          ),
        ]),
        savingsOpportunity: SavingsOpportunitySchema,
        projectedUtilizationMetrics: v.intersect([
          ECSServiceProjectedUtilizationMetricsSchema,
          v.pipe(
            v.any(),
            v.description(
              ' An array of objects that describe the projected utilization metrics of the Amazon ECS service recommendation option. ',
            ),
          ),
        ]),
        containerRecommendations: v.intersect([
          ContainerRecommendationsSchema,
          v.pipe(
            v.any(),
            v.description(
              ' The CPU and memory size recommendations for the containers within the task of your Amazon ECS service. ',
            ),
          ),
        ]),
      }),
    ),
    v.description(' Describes the recommendation options for an Amazon ECS service. '),
  ),
  v.metadata({ ref: 'ECSServiceRecommendationOption' }),
)

export type ECSServiceRecommendationOption = v.InferOutput<
  typeof ECSServiceRecommendationOptionSchema
>

export const ECSServiceRecommendationOptionsSchema = v.pipe(
  v.array(ECSServiceRecommendationOptionSchema),
  v.metadata({ ref: 'ECSServiceRecommendationOptions' }),
)

export type ECSServiceRecommendationOptions = v.InferOutput<
  typeof ECSServiceRecommendationOptionsSchema
>

export const ECSServiceRecommendationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        serviceArn: v.intersect([
          ServiceArnSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p> The Amazon Resource Name (ARN) of the current Amazon ECS service. </p> <p> The following is the format of the ARN: </p> <p> <code>arn:aws:ecs:region:aws_account_id:service/cluster-name/service-name</code> </p>',
            ),
          ),
        ]),
        accountId: v.intersect([
          AccountIdSchema,
          v.pipe(
            v.any(),
            v.description(' The Amazon Web Services account ID of the Amazon ECS service. '),
          ),
        ]),
        currentServiceConfiguration: v.intersect([
          ServiceConfigurationSchema,
          v.pipe(v.any(), v.description(' The configuration of the current Amazon ECS service. ')),
        ]),
        utilizationMetrics: v.intersect([
          ECSServiceUtilizationMetricsSchema,
          v.pipe(
            v.any(),
            v.description(
              ' An array of objects that describe the utilization metrics of the Amazon ECS service. ',
            ),
          ),
        ]),
        lookbackPeriodInDays: v.intersect([
          LookBackPeriodInDaysSchema,
          v.pipe(
            v.any(),
            v.description(
              ' The number of days the Amazon ECS service utilization metrics were analyzed. ',
            ),
          ),
        ]),
        launchType: v.intersect([
          ECSServiceLaunchTypeSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p> The launch type the Amazon ECS service is using. </p> <note> <p>Compute Optimizer only supports the Fargate launch type.</p> </note>',
            ),
          ),
        ]),
        lastRefreshTimestamp: v.intersect([
          LastRefreshTimestampSchema,
          v.pipe(
            v.any(),
            v.description(
              ' The timestamp of when the Amazon ECS service recommendation was last generated. ',
            ),
          ),
        ]),
        finding: v.intersect([
          ECSServiceRecommendationFindingSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p> The finding classification of an Amazon ECS service. </p> <p>Findings for Amazon ECS services include:</p> <ul> <li> <p> <b> <code>Underprovisioned</code> </b> — When Compute Optimizer detects that there’s not enough memory or CPU, an Amazon ECS service is considered under-provisioned. An under-provisioned service might result in poor application performance.</p> </li> <li> <p> <b> <code>Overprovisioned</code> </b> — When Compute Optimizer detects that there’s excessive memory or CPU, an Amazon ECS service is considered over-provisioned. An over-provisioned service might result in additional infrastructure costs. </p> </li> <li> <p> <b> <code>Optimized</code> </b> — When both the CPU and memory of your Amazon ECS service meet the performance requirements of your workload, the service is considered optimized.</p> </li> </ul>',
            ),
          ),
        ]),
        findingReasonCodes: v.intersect([
          ECSServiceRecommendationFindingReasonCodesSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p> The reason for the finding classification of an Amazon ECS service. </p> <p>Finding reason codes for Amazon ECS services include:</p> <ul> <li> <p> <b> <code>CPUUnderprovisioned</code> </b> — The service CPU configuration can be sized up to enhance the performance of your workload. This is identified by analyzing the <code>CPUUtilization</code> metric of the current service during the look-back period.</p> </li> <li> <p> <b> <code>CPUOverprovisioned</code> </b> — The service CPU configuration can be sized down while still meeting the performance requirements of your workload. This is identified by analyzing the <code>CPUUtilization</code> metric of the current service during the look-back period. </p> </li> <li> <p> <b> <code>MemoryUnderprovisioned</code> </b> — The service memory configuration can be sized up to enhance the performance of your workload. This is identified by analyzing the <code>MemoryUtilization</code> metric of the current service during the look-back period.</p> </li> <li> <p> <b> <code>MemoryOverprovisioned</code> </b> — The service memory configuration can be sized down while still meeting the performance requirements of your workload. This is identified by analyzing the <code>MemoryUtilization</code> metric of the current service during the look-back period.</p> </li> </ul>',
            ),
          ),
        ]),
        serviceRecommendationOptions: v.intersect([
          ECSServiceRecommendationOptionsSchema,
          v.pipe(
            v.any(),
            v.description(
              ' An array of objects that describe the recommendation options for the Amazon ECS service. ',
            ),
          ),
        ]),
        currentPerformanceRisk: v.intersect([
          CurrentPerformanceRiskSchema,
          v.pipe(
            v.any(),
            v.description(
              " The risk of the current Amazon ECS service not meeting the performance needs of its workloads. The higher the risk, the more likely the current service can't meet the performance requirements of its workload. ",
            ),
          ),
        ]),
      }),
    ),
    v.description(' Describes an Amazon ECS service recommendation. '),
  ),
  v.metadata({ ref: 'ECSServiceRecommendation' }),
)

export type ECSServiceRecommendation = v.InferOutput<typeof ECSServiceRecommendationSchema>

export const ECSServiceRecommendationsSchema = v.pipe(
  v.array(ECSServiceRecommendationSchema),
  v.metadata({ ref: 'ECSServiceRecommendations' }),
)

export type ECSServiceRecommendations = v.InferOutput<typeof ECSServiceRecommendationsSchema>

export const GetECSServiceRecommendationsResponseSchema = v.pipe(
  v.partial(
    v.object({
      nextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The token to advance to the next page of Amazon ECS service recommendations. ',
          ),
        ),
      ]),
      ecsServiceRecommendations: v.intersect([
        ECSServiceRecommendationsSchema,
        v.pipe(
          v.any(),
          v.description(
            ' An array of objects that describe the Amazon ECS service recommendations. ',
          ),
        ),
      ]),
      errors: v.intersect([
        GetRecommendationErrorsSchema,
        v.pipe(
          v.any(),
          v.description(' An array of objects that describe errors of the request. '),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetECSServiceRecommendationsResponse' }),
)

export type GetECSServiceRecommendationsResponse = v.InferOutput<
  typeof GetECSServiceRecommendationsResponseSchema
>

export const ServiceArnsSchema = v.pipe(
  v.array(ServiceArnSchema),
  v.metadata({ ref: 'ServiceArns' }),
)

export type ServiceArns = v.InferOutput<typeof ServiceArnsSchema>

export const GetECSServiceRecommendationsRequestSchema = v.pipe(
  v.partial(
    v.object({
      serviceArns: v.intersect([
        ServiceArnsSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p> The ARN that identifies the Amazon ECS service. </p> <p> The following is the format of the ARN: </p> <p> <code>arn:aws:ecs:region:aws_account_id:service/cluster-name/service-name</code> </p>',
          ),
        ),
      ]),
      nextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The token to advance to the next page of Amazon ECS service recommendations. ',
          ),
        ),
      ]),
      maxResults: v.intersect([
        MaxResultsSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p> The maximum number of Amazon ECS service recommendations to return with a single request. </p> <p>To retrieve the remaining results, make another request with the returned <code>nextToken</code> value.</p>',
          ),
        ),
      ]),
      filters: v.intersect([
        ECSServiceRecommendationFiltersSchema,
        v.pipe(
          v.any(),
          v.description(
            ' An array of objects to specify a filter that returns a more specific list of Amazon ECS service recommendations. ',
          ),
        ),
      ]),
      accountIds: v.intersect([
        AccountIdsSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p> Return the Amazon ECS service recommendations to the specified Amazon Web Services account IDs. </p> <p>If your account is the management account or the delegated administrator of an organization, use this parameter to return the Amazon ECS service recommendations to specific member accounts.</p> <p>You can only specify one account ID per request.</p>',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetECSServiceRecommendationsRequest' }),
)

export type GetECSServiceRecommendationsRequest = v.InferOutput<
  typeof GetECSServiceRecommendationsRequestSchema
>

export const GetEffectiveRecommendationPreferencesResponseSchema = v.pipe(
  v.partial(
    v.object({
      enhancedInfrastructureMetrics: v.intersect([
        EnhancedInfrastructureMetricsSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The status of the enhanced infrastructure metrics recommendation preference. Considers all applicable preferences that you might have set at the resource, account, and organization level.</p> <p>A status of <code>Active</code> confirms that the preference is applied in the latest recommendation refresh, and a status of <code>Inactive</code> confirms that it\'s not yet applied to recommendations.</p> <p>To validate whether the preference is applied to your last generated set of recommendations, review the <code>effectiveRecommendationPreferences</code> value in the response of the <a>GetAutoScalingGroupRecommendations</a> and <a>GetEC2InstanceRecommendations</a> actions.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/compute-optimizer/latest/ug/enhanced-infrastructure-metrics.html">Enhanced infrastructure metrics</a> in the <i>Compute Optimizer User Guide</i>.</p>',
          ),
        ),
      ]),
      externalMetricsPreference: v.intersect([
        ExternalMetricsPreferenceSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The provider of the external metrics recommendation preference. Considers all applicable preferences that you might have set at the account and organization level.</p> <p>If the preference is applied in the latest recommendation refresh, an object with a valid <code>source</code> value appears in the response. If the preference isn\'t applied to the recommendations already, then this object doesn\'t appear in the response.</p> <p>To validate whether the preference is applied to your last generated set of recommendations, review the <code>effectiveRecommendationPreferences</code> value in the response of the <a>GetEC2InstanceRecommendations</a> actions.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/compute-optimizer/latest/ug/external-metrics-ingestion.html">Enhanced infrastructure metrics</a> in the <i>Compute Optimizer User Guide</i>.</p>',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetEffectiveRecommendationPreferencesResponse' }),
)

export type GetEffectiveRecommendationPreferencesResponse = v.InferOutput<
  typeof GetEffectiveRecommendationPreferencesResponseSchema
>

export const ResourceArnSchema = v.pipe(v.string(), v.metadata({ ref: 'ResourceArn' }))

export type ResourceArn = v.InferOutput<typeof ResourceArnSchema>

export const GetEffectiveRecommendationPreferencesRequestSchema = v.pipe(
  v.object({
    resourceArn: v.intersect([
      ResourceArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) of the resource for which to confirm effective recommendation preferences. Only EC2 instance and Auto Scaling group ARNs are currently supported.',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'GetEffectiveRecommendationPreferencesRequest' }),
)

export type GetEffectiveRecommendationPreferencesRequest = v.InferOutput<
  typeof GetEffectiveRecommendationPreferencesRequestSchema
>

export const StatusSchema = v.pipe(
  v.picklist(['Active', 'Inactive', 'Pending', 'Failed']),
  v.metadata({ ref: 'Status' }),
)

export type Status = v.InferOutput<typeof StatusSchema>

export const StatusReasonSchema = v.pipe(v.string(), v.metadata({ ref: 'StatusReason' }))

export type StatusReason = v.InferOutput<typeof StatusReasonSchema>

export const MemberAccountsEnrolledSchema = v.pipe(
  v.boolean(),
  v.metadata({ ref: 'MemberAccountsEnrolled' }),
)

export type MemberAccountsEnrolled = v.InferOutput<typeof MemberAccountsEnrolledSchema>

export const NumberOfMemberAccountsOptedInSchema = v.pipe(
  v.pipe(v.number(), v.integer()),
  v.metadata({ ref: 'NumberOfMemberAccountsOptedIn' }),
)

export type NumberOfMemberAccountsOptedIn = v.InferOutput<
  typeof NumberOfMemberAccountsOptedInSchema
>

export const GetEnrollmentStatusResponseSchema = v.pipe(
  v.partial(
    v.object({
      status: v.intersect([
        StatusSchema,
        v.pipe(v.any(), v.description('The enrollment status of the account.')),
      ]),
      statusReason: v.intersect([
        StatusReasonSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The reason for the enrollment status of the account.</p> <p>For example, an account might show a status of <code>Pending</code> because member accounts of an organization require more time to be enrolled in the service.</p>',
          ),
        ),
      ]),
      memberAccountsEnrolled: v.intersect([
        MemberAccountsEnrolledSchema,
        v.pipe(
          v.any(),
          v.description(
            'Confirms the enrollment status of member accounts of the organization, if the account is a management account of an organization.',
          ),
        ),
      ]),
      lastUpdatedTimestamp: v.intersect([
        LastUpdatedTimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Unix epoch timestamp, in seconds, of when the account enrollment status was last updated.',
          ),
        ),
      ]),
      numberOfMemberAccountsOptedIn: v.intersect([
        NumberOfMemberAccountsOptedInSchema,
        v.pipe(
          v.any(),
          v.description(
            'The count of organization member accounts that are opted in to the service, if your account is an organization management account.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetEnrollmentStatusResponse' }),
)

export type GetEnrollmentStatusResponse = v.InferOutput<typeof GetEnrollmentStatusResponseSchema>

export const GetEnrollmentStatusRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'GetEnrollmentStatusRequest' }),
)

export type GetEnrollmentStatusRequest = v.InferOutput<typeof GetEnrollmentStatusRequestSchema>

export const AccountEnrollmentStatusSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        accountId: v.intersect([
          AccountIdSchema,
          v.pipe(v.any(), v.description('The Amazon Web Services account ID.')),
        ]),
        status: v.intersect([
          StatusSchema,
          v.pipe(v.any(), v.description('The account enrollment status.')),
        ]),
        statusReason: v.intersect([
          StatusReasonSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The reason for the account enrollment status.</p> <p>For example, an account might show a status of <code>Pending</code> because member accounts of an organization require more time to be enrolled in the service.</p>',
            ),
          ),
        ]),
        lastUpdatedTimestamp: v.intersect([
          LastUpdatedTimestampSchema,
          v.pipe(
            v.any(),
            v.description(
              'The Unix epoch timestamp, in seconds, of when the account enrollment status was last updated.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      "Describes the enrollment status of an organization's member accounts in Compute Optimizer.",
    ),
  ),
  v.metadata({ ref: 'AccountEnrollmentStatus' }),
)

export type AccountEnrollmentStatus = v.InferOutput<typeof AccountEnrollmentStatusSchema>

export const AccountEnrollmentStatusesSchema = v.pipe(
  v.array(AccountEnrollmentStatusSchema),
  v.metadata({ ref: 'AccountEnrollmentStatuses' }),
)

export type AccountEnrollmentStatuses = v.InferOutput<typeof AccountEnrollmentStatusesSchema>

export const GetEnrollmentStatusesForOrganizationResponseSchema = v.pipe(
  v.partial(
    v.object({
      accountEnrollmentStatuses: v.intersect([
        AccountEnrollmentStatusesSchema,
        v.pipe(
          v.any(),
          v.description(
            'An array of objects that describe the enrollment statuses of organization member accounts.',
          ),
        ),
      ]),
      nextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The token to use to advance to the next page of account enrollment statuses.</p> <p>This value is null when there are no more pages of account enrollment statuses to return.</p>',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetEnrollmentStatusesForOrganizationResponse' }),
)

export type GetEnrollmentStatusesForOrganizationResponse = v.InferOutput<
  typeof GetEnrollmentStatusesForOrganizationResponseSchema
>

export const EnrollmentFilterNameSchema = v.pipe(
  v.literal('Status'),
  v.metadata({ ref: 'EnrollmentFilterName' }),
)

export type EnrollmentFilterName = v.InferOutput<typeof EnrollmentFilterNameSchema>

export const EnrollmentFilterSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        name: v.intersect([
          EnrollmentFilterNameSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The name of the filter.</p> <p>Specify <code>Status</code> to return accounts with a specific enrollment status (for example, <code>Active</code>).</p>',
            ),
          ),
        ]),
        values: v.intersect([
          FilterValuesSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The value of the filter.</p> <p>The valid values are <code>Active</code>, <code>Inactive</code>, <code>Pending</code>, and <code>Failed</code>.</p>',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'Describes a filter that returns a more specific list of account enrollment statuses. Use this filter with the <a>GetEnrollmentStatusesForOrganization</a> action.',
    ),
  ),
  v.metadata({ ref: 'EnrollmentFilter' }),
)

export type EnrollmentFilter = v.InferOutput<typeof EnrollmentFilterSchema>

export const EnrollmentFiltersSchema = v.pipe(
  v.array(EnrollmentFilterSchema),
  v.metadata({ ref: 'EnrollmentFilters' }),
)

export type EnrollmentFilters = v.InferOutput<typeof EnrollmentFiltersSchema>

export const GetEnrollmentStatusesForOrganizationRequestSchema = v.pipe(
  v.partial(
    v.object({
      filters: v.intersect([
        EnrollmentFiltersSchema,
        v.pipe(
          v.any(),
          v.description(
            'An array of objects to specify a filter that returns a more specific list of account enrollment statuses.',
          ),
        ),
      ]),
      nextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description('The token to advance to the next page of account enrollment statuses.'),
        ),
      ]),
      maxResults: v.intersect([
        MaxResultsSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The maximum number of account enrollment statuses to return with a single request. You can specify up to 100 statuses to return with each request.</p> <p>To retrieve the remaining results, make another request with the returned <code>nextToken</code> value.</p>',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetEnrollmentStatusesForOrganizationRequest' }),
)

export type GetEnrollmentStatusesForOrganizationRequest = v.InferOutput<
  typeof GetEnrollmentStatusesForOrganizationRequestSchema
>

export const FunctionArnSchema = v.pipe(v.string(), v.metadata({ ref: 'FunctionArn' }))

export type FunctionArn = v.InferOutput<typeof FunctionArnSchema>

export const FunctionVersionSchema = v.pipe(v.string(), v.metadata({ ref: 'FunctionVersion' }))

export type FunctionVersion = v.InferOutput<typeof FunctionVersionSchema>

export const NumberOfInvocationsSchema = v.pipe(
  v.pipe(v.number(), v.integer()),
  v.metadata({ ref: 'NumberOfInvocations' }),
)

export type NumberOfInvocations = v.InferOutput<typeof NumberOfInvocationsSchema>

export const LambdaFunctionMetricNameSchema = v.pipe(
  v.picklist(['Duration', 'Memory']),
  v.metadata({ ref: 'LambdaFunctionMetricName' }),
)

export type LambdaFunctionMetricName = v.InferOutput<typeof LambdaFunctionMetricNameSchema>

export const LambdaFunctionMetricStatisticSchema = v.pipe(
  v.picklist(['Maximum', 'Average']),
  v.metadata({ ref: 'LambdaFunctionMetricStatistic' }),
)

export type LambdaFunctionMetricStatistic = v.InferOutput<
  typeof LambdaFunctionMetricStatisticSchema
>

export const LambdaFunctionUtilizationMetricSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        name: v.intersect([
          LambdaFunctionMetricNameSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The name of the utilization metric.</p> <p>The following utilization metrics are available:</p> <ul> <li> <p> <code>Duration</code> - The amount of time that your function code spends processing an event.</p> </li> <li> <p> <code>Memory</code> - The amount of memory used per invocation.</p> </li> </ul>',
            ),
          ),
        ]),
        statistic: v.intersect([
          LambdaFunctionMetricStatisticSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The statistic of the utilization metric.</p> <p>The Compute Optimizer API, Command Line Interface (CLI), and SDKs return utilization metrics using only the <code>Maximum</code> statistic, which is the highest value observed during the specified period.</p> <p>The Compute Optimizer console displays graphs for some utilization metrics using the <code>Average</code> statistic, which is the value of <code>Sum</code> / <code>SampleCount</code> during the specified period. For more information, see <a href="https://docs.aws.amazon.com/compute-optimizer/latest/ug/viewing-recommendations.html">Viewing resource recommendations</a> in the <i>Compute Optimizer User Guide</i>. You can also get averaged utilization metric data for your resources using Amazon CloudWatch. For more information, see the <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/WhatIsCloudWatch.html">Amazon CloudWatch User Guide</a>.</p>',
            ),
          ),
        ]),
        value: v.intersect([
          MetricValueSchema,
          v.pipe(v.any(), v.description('The value of the utilization metric.')),
        ]),
      }),
    ),
    v.description('Describes a utilization metric of an Lambda function.'),
  ),
  v.metadata({ ref: 'LambdaFunctionUtilizationMetric' }),
)

export type LambdaFunctionUtilizationMetric = v.InferOutput<
  typeof LambdaFunctionUtilizationMetricSchema
>

export const LambdaFunctionUtilizationMetricsSchema = v.pipe(
  v.array(LambdaFunctionUtilizationMetricSchema),
  v.metadata({ ref: 'LambdaFunctionUtilizationMetrics' }),
)

export type LambdaFunctionUtilizationMetrics = v.InferOutput<
  typeof LambdaFunctionUtilizationMetricsSchema
>

export const LambdaFunctionRecommendationFindingSchema = v.pipe(
  v.picklist(['Optimized', 'NotOptimized', 'Unavailable']),
  v.metadata({ ref: 'LambdaFunctionRecommendationFinding' }),
)

export type LambdaFunctionRecommendationFinding = v.InferOutput<
  typeof LambdaFunctionRecommendationFindingSchema
>

export const LambdaFunctionRecommendationFindingReasonCodeSchema = v.pipe(
  v.picklist([
    'MemoryOverprovisioned',
    'MemoryUnderprovisioned',
    'InsufficientData',
    'Inconclusive',
  ]),
  v.metadata({ ref: 'LambdaFunctionRecommendationFindingReasonCode' }),
)

export type LambdaFunctionRecommendationFindingReasonCode = v.InferOutput<
  typeof LambdaFunctionRecommendationFindingReasonCodeSchema
>

export const LambdaFunctionRecommendationFindingReasonCodesSchema = v.pipe(
  v.array(LambdaFunctionRecommendationFindingReasonCodeSchema),
  v.metadata({ ref: 'LambdaFunctionRecommendationFindingReasonCodes' }),
)

export type LambdaFunctionRecommendationFindingReasonCodes = v.InferOutput<
  typeof LambdaFunctionRecommendationFindingReasonCodesSchema
>

export const LambdaFunctionMemoryMetricNameSchema = v.pipe(
  v.literal('Duration'),
  v.metadata({ ref: 'LambdaFunctionMemoryMetricName' }),
)

export type LambdaFunctionMemoryMetricName = v.InferOutput<
  typeof LambdaFunctionMemoryMetricNameSchema
>

export const LambdaFunctionMemoryMetricStatisticSchema = v.pipe(
  v.picklist(['LowerBound', 'UpperBound', 'Expected']),
  v.metadata({ ref: 'LambdaFunctionMemoryMetricStatistic' }),
)

export type LambdaFunctionMemoryMetricStatistic = v.InferOutput<
  typeof LambdaFunctionMemoryMetricStatisticSchema
>

export const LambdaFunctionMemoryProjectedMetricSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        name: v.intersect([
          LambdaFunctionMemoryMetricNameSchema,
          v.pipe(v.any(), v.description('The name of the projected utilization metric.')),
        ]),
        statistic: v.intersect([
          LambdaFunctionMemoryMetricStatisticSchema,
          v.pipe(v.any(), v.description('The statistic of the projected utilization metric.')),
        ]),
        value: v.intersect([
          MetricValueSchema,
          v.pipe(v.any(), v.description('The values of the projected utilization metrics.')),
        ]),
      }),
    ),
    v.description(
      'Describes a projected utilization metric of an Lambda function recommendation option.',
    ),
  ),
  v.metadata({ ref: 'LambdaFunctionMemoryProjectedMetric' }),
)

export type LambdaFunctionMemoryProjectedMetric = v.InferOutput<
  typeof LambdaFunctionMemoryProjectedMetricSchema
>

export const LambdaFunctionMemoryProjectedMetricsSchema = v.pipe(
  v.array(LambdaFunctionMemoryProjectedMetricSchema),
  v.metadata({ ref: 'LambdaFunctionMemoryProjectedMetrics' }),
)

export type LambdaFunctionMemoryProjectedMetrics = v.InferOutput<
  typeof LambdaFunctionMemoryProjectedMetricsSchema
>

export const LambdaFunctionMemoryRecommendationOptionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        rank: v.intersect([
          RankSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The rank of the function recommendation option.</p> <p>The top recommendation option is ranked as <code>1</code>.</p>',
            ),
          ),
        ]),
        memorySize: v.intersect([
          MemorySizeSchema,
          v.pipe(
            v.any(),
            v.description('The memory size, in MB, of the function recommendation option.'),
          ),
        ]),
        projectedUtilizationMetrics: v.intersect([
          LambdaFunctionMemoryProjectedMetricsSchema,
          v.pipe(
            v.any(),
            v.description(
              'An array of objects that describe the projected utilization metrics of the function recommendation option.',
            ),
          ),
        ]),
        savingsOpportunity: v.intersect([
          SavingsOpportunitySchema,
          v.pipe(
            v.any(),
            v.description(
              'An object that describes the savings opportunity for the Lambda function recommendation option. Savings opportunity includes the estimated monthly savings amount and percentage.',
            ),
          ),
        ]),
      }),
    ),
    v.description('Describes a recommendation option for an Lambda function.'),
  ),
  v.metadata({ ref: 'LambdaFunctionMemoryRecommendationOption' }),
)

export type LambdaFunctionMemoryRecommendationOption = v.InferOutput<
  typeof LambdaFunctionMemoryRecommendationOptionSchema
>

export const LambdaFunctionMemoryRecommendationOptionsSchema = v.pipe(
  v.array(LambdaFunctionMemoryRecommendationOptionSchema),
  v.metadata({ ref: 'LambdaFunctionMemoryRecommendationOptions' }),
)

export type LambdaFunctionMemoryRecommendationOptions = v.InferOutput<
  typeof LambdaFunctionMemoryRecommendationOptionsSchema
>

export const LambdaFunctionRecommendationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        functionArn: v.intersect([
          FunctionArnSchema,
          v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the current function.')),
        ]),
        functionVersion: v.intersect([
          FunctionVersionSchema,
          v.pipe(v.any(), v.description('The version number of the current function.')),
        ]),
        accountId: v.intersect([
          AccountIdSchema,
          v.pipe(v.any(), v.description('The Amazon Web Services account ID of the function.')),
        ]),
        currentMemorySize: v.intersect([
          MemorySizeSchema,
          v.pipe(
            v.any(),
            v.description("The amount of memory, in MB, that's allocated to the current function."),
          ),
        ]),
        numberOfInvocations: v.intersect([
          NumberOfInvocationsSchema,
          v.pipe(
            v.any(),
            v.description(
              'The number of times your function code was applied during the look-back period.',
            ),
          ),
        ]),
        utilizationMetrics: v.intersect([
          LambdaFunctionUtilizationMetricsSchema,
          v.pipe(
            v.any(),
            v.description(
              'An array of objects that describe the utilization metrics of the function.',
            ),
          ),
        ]),
        lookbackPeriodInDays: v.intersect([
          LookBackPeriodInDaysSchema,
          v.pipe(
            v.any(),
            v.description(
              'The number of days for which utilization metrics were analyzed for the function.',
            ),
          ),
        ]),
        lastRefreshTimestamp: v.intersect([
          LastRefreshTimestampSchema,
          v.pipe(
            v.any(),
            v.description('The timestamp of when the function recommendation was last generated.'),
          ),
        ]),
        finding: v.intersect([
          LambdaFunctionRecommendationFindingSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The finding classification of the function.</p> <p>Findings for functions include:</p> <ul> <li> <p> <b> <code>Optimized</code> </b> — The function is correctly provisioned to run your workload based on its current configuration and its utilization history. This finding classification does not include finding reason codes.</p> </li> <li> <p> <b> <code>NotOptimized</code> </b> — The function is performing at a higher level (over-provisioned) or at a lower level (under-provisioned) than required for your workload because its current configuration is not optimal. Over-provisioned resources might lead to unnecessary infrastructure cost, and under-provisioned resources might lead to poor application performance. This finding classification can include the <code>MemoryUnderprovisioned</code> and <code>MemoryUnderprovisioned</code> finding reason codes.</p> </li> <li> <p> <b> <code>Unavailable</code> </b> — Compute Optimizer was unable to generate a recommendation for the function. This could be because the function has not accumulated sufficient metric data, or the function does not qualify for a recommendation. This finding classification can include the <code>InsufficientData</code> and <code>Inconclusive</code> finding reason codes.</p> <note> <p>Functions with a finding of unavailable are not returned unless you specify the <code>filter</code> parameter with a value of <code>Unavailable</code> in your <code>GetLambdaFunctionRecommendations</code> request.</p> </note> </li> </ul>',
            ),
          ),
        ]),
        findingReasonCodes: v.intersect([
          LambdaFunctionRecommendationFindingReasonCodesSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The reason for the finding classification of the function.</p> <note> <p>Functions that have a finding classification of <code>Optimized</code> don\'t have a finding reason code.</p> </note> <p>Finding reason codes for functions include:</p> <ul> <li> <p> <b> <code>MemoryOverprovisioned</code> </b> — The function is over-provisioned when its memory configuration can be sized down while still meeting the performance requirements of your workload. An over-provisioned function might lead to unnecessary infrastructure cost. This finding reason code is part of the <code>NotOptimized</code> finding classification.</p> </li> <li> <p> <b> <code>MemoryUnderprovisioned</code> </b> — The function is under-provisioned when its memory configuration doesn\'t meet the performance requirements of the workload. An under-provisioned function might lead to poor application performance. This finding reason code is part of the <code>NotOptimized</code> finding classification.</p> </li> <li> <p> <b> <code>InsufficientData</code> </b> — The function does not have sufficient metric data for Compute Optimizer to generate a recommendation. For more information, see the <a href="https://docs.aws.amazon.com/compute-optimizer/latest/ug/requirements.html">Supported resources and requirements</a> in the <i>Compute Optimizer User Guide</i>. This finding reason code is part of the <code>Unavailable</code> finding classification.</p> </li> <li> <p> <b> <code>Inconclusive</code> </b> — The function does not qualify for a recommendation because Compute Optimizer cannot generate a recommendation with a high degree of confidence. This finding reason code is part of the <code>Unavailable</code> finding classification.</p> </li> </ul>',
            ),
          ),
        ]),
        memorySizeRecommendationOptions: v.intersect([
          LambdaFunctionMemoryRecommendationOptionsSchema,
          v.pipe(
            v.any(),
            v.description(
              'An array of objects that describe the memory configuration recommendation options for the function.',
            ),
          ),
        ]),
        currentPerformanceRisk: v.intersect([
          CurrentPerformanceRiskSchema,
          v.pipe(
            v.any(),
            v.description(
              'The risk of the current Lambda function not meeting the performance needs of its workloads. The higher the risk, the more likely the current Lambda function requires more memory.',
            ),
          ),
        ]),
      }),
    ),
    v.description('Describes an Lambda function recommendation.'),
  ),
  v.metadata({ ref: 'LambdaFunctionRecommendation' }),
)

export type LambdaFunctionRecommendation = v.InferOutput<typeof LambdaFunctionRecommendationSchema>

export const LambdaFunctionRecommendationsSchema = v.pipe(
  v.array(LambdaFunctionRecommendationSchema),
  v.metadata({ ref: 'LambdaFunctionRecommendations' }),
)

export type LambdaFunctionRecommendations = v.InferOutput<
  typeof LambdaFunctionRecommendationsSchema
>

export const GetLambdaFunctionRecommendationsResponseSchema = v.pipe(
  v.partial(
    v.object({
      nextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The token to use to advance to the next page of function recommendations.</p> <p>This value is null when there are no more pages of function recommendations to return.</p>',
          ),
        ),
      ]),
      lambdaFunctionRecommendations: v.intersect([
        LambdaFunctionRecommendationsSchema,
        v.pipe(
          v.any(),
          v.description('An array of objects that describe function recommendations.'),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetLambdaFunctionRecommendationsResponse' }),
)

export type GetLambdaFunctionRecommendationsResponse = v.InferOutput<
  typeof GetLambdaFunctionRecommendationsResponseSchema
>

export const FunctionArnsSchema = v.pipe(
  v.array(FunctionArnSchema),
  v.metadata({ ref: 'FunctionArns' }),
)

export type FunctionArns = v.InferOutput<typeof FunctionArnsSchema>

export const GetLambdaFunctionRecommendationsRequestSchema = v.pipe(
  v.partial(
    v.object({
      functionArns: v.intersect([
        FunctionArnsSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The Amazon Resource Name (ARN) of the functions for which to return recommendations.</p> <p>You can specify a qualified or unqualified ARN. If you specify an unqualified ARN without a function version suffix, Compute Optimizer will return recommendations for the latest (<code>$LATEST</code>) version of the function. If you specify a qualified ARN with a version suffix, Compute Optimizer will return recommendations for the specified function version. For more information about using function versions, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/configuration-versions.html#versioning-versions-using">Using versions</a> in the <i>Lambda Developer Guide</i>.</p>',
          ),
        ),
      ]),
      accountIds: v.intersect([
        AccountIdsSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The ID of the Amazon Web Services account for which to return function recommendations.</p> <p>If your account is the management account of an organization, use this parameter to specify the member account for which you want to return function recommendations.</p> <p>Only one account ID can be specified per request.</p>',
          ),
        ),
      ]),
      filters: v.intersect([
        LambdaFunctionRecommendationFiltersSchema,
        v.pipe(
          v.any(),
          v.description(
            'An array of objects to specify a filter that returns a more specific list of function recommendations.',
          ),
        ),
      ]),
      nextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description('The token to advance to the next page of function recommendations.'),
        ),
      ]),
      maxResults: v.intersect([
        MaxResultsSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The maximum number of function recommendations to return with a single request.</p> <p>To retrieve the remaining results, make another request with the returned <code>nextToken</code> value.</p>',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetLambdaFunctionRecommendationsRequest' }),
)

export type GetLambdaFunctionRecommendationsRequest = v.InferOutput<
  typeof GetLambdaFunctionRecommendationsRequestSchema
>

export const RecommendationPreferencesDetailSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        scope: v.intersect([
          ScopeSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>An object that describes the scope of the recommendation preference.</p> <p>Recommendation preferences can be created at the organization level (for management accounts of an organization only), account level, and resource level. For more information, see <a href="https://docs.aws.amazon.com/compute-optimizer/latest/ug/enhanced-infrastructure-metrics.html">Activating enhanced infrastructure metrics</a> in the <i>Compute Optimizer User Guide</i>.</p>',
            ),
          ),
        ]),
        resourceType: v.intersect([
          ResourceTypeSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The target resource type of the recommendation preference to create.</p> <p>The <code>Ec2Instance</code> option encompasses standalone instances and instances that are part of Auto Scaling groups. The <code>AutoScalingGroup</code> option encompasses only instances that are part of an Auto Scaling group.</p>',
            ),
          ),
        ]),
        enhancedInfrastructureMetrics: v.intersect([
          EnhancedInfrastructureMetricsSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The status of the enhanced infrastructure metrics recommendation preference.</p> <p>When the recommendations page is refreshed, a status of <code>Active</code> confirms that the preference is applied to the recommendations, and a status of <code>Inactive</code> confirms that the preference isn\'t yet applied to recommendations.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/compute-optimizer/latest/ug/enhanced-infrastructure-metrics.html">Enhanced infrastructure metrics</a> in the <i>Compute Optimizer User Guide</i>.</p>',
            ),
          ),
        ]),
        inferredWorkloadTypes: v.intersect([
          InferredWorkloadTypesPreferenceSchema,
          v.pipe(
            v.any(),
            v.description(
              "<p>The status of the inferred workload types recommendation preference.</p> <p>When the recommendations page is refreshed, a status of <code>Active</code> confirms that the preference is applied to the recommendations, and a status of <code>Inactive</code> confirms that the preference isn't yet applied to recommendations.</p>",
            ),
          ),
        ]),
        externalMetricsPreference: v.intersect([
          ExternalMetricsPreferenceSchema,
          v.pipe(
            v.any(),
            v.description(
              "<p> An object that describes the external metrics recommendation preference. </p> <p> If the preference is applied in the latest recommendation refresh, an object with a valid <code>source</code> value appears in the response. If the preference isn't applied to the recommendations already, then this object doesn't appear in the response. </p>",
            ),
          ),
        ]),
      }),
    ),
    v.description('Describes a recommendation preference.'),
  ),
  v.metadata({ ref: 'RecommendationPreferencesDetail' }),
)

export type RecommendationPreferencesDetail = v.InferOutput<
  typeof RecommendationPreferencesDetailSchema
>

export const RecommendationPreferencesDetailsSchema = v.pipe(
  v.array(RecommendationPreferencesDetailSchema),
  v.metadata({ ref: 'RecommendationPreferencesDetails' }),
)

export type RecommendationPreferencesDetails = v.InferOutput<
  typeof RecommendationPreferencesDetailsSchema
>

export const GetRecommendationPreferencesResponseSchema = v.pipe(
  v.partial(
    v.object({
      nextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The token to use to advance to the next page of recommendation preferences.</p> <p>This value is null when there are no more pages of recommendation preferences to return.</p>',
          ),
        ),
      ]),
      recommendationPreferencesDetails: v.intersect([
        RecommendationPreferencesDetailsSchema,
        v.pipe(
          v.any(),
          v.description('An array of objects that describe recommendation preferences.'),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetRecommendationPreferencesResponse' }),
)

export type GetRecommendationPreferencesResponse = v.InferOutput<
  typeof GetRecommendationPreferencesResponseSchema
>

export const GetRecommendationPreferencesRequestSchema = v.pipe(
  v.object({
    resourceType: v.intersect([
      ResourceTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The target resource type of the recommendation preference for which to return preferences.</p> <p>The <code>Ec2Instance</code> option encompasses standalone instances and instances that are part of Auto Scaling groups. The <code>AutoScalingGroup</code> option encompasses only instances that are part of an Auto Scaling group.</p> <note> <p>The valid values for this parameter are <code>Ec2Instance</code> and <code>AutoScalingGroup</code>.</p> </note>',
        ),
      ),
    ]),
    scope: v.optional(
      v.intersect([
        ScopeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>An object that describes the scope of the recommendation preference to return.</p> <p>You can return recommendation preferences that are created at the organization level (for management accounts of an organization only), account level, and resource level. For more information, see <a href="https://docs.aws.amazon.com/compute-optimizer/latest/ug/enhanced-infrastructure-metrics.html">Activating enhanced infrastructure metrics</a> in the <i>Compute Optimizer User Guide</i>.</p>',
          ),
        ),
      ]),
    ),
    nextToken: v.optional(
      v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description('The token to advance to the next page of recommendation preferences.'),
        ),
      ]),
    ),
    maxResults: v.optional(
      v.intersect([
        MaxResultsSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The maximum number of recommendation preferences to return with a single request.</p> <p>To retrieve the remaining results, make another request with the returned <code>nextToken</code> value.</p>',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'GetRecommendationPreferencesRequest' }),
)

export type GetRecommendationPreferencesRequest = v.InferOutput<
  typeof GetRecommendationPreferencesRequestSchema
>

export const SummaryValueSchema = v.pipe(v.number(), v.metadata({ ref: 'SummaryValue' }))

export type SummaryValue = v.InferOutput<typeof SummaryValueSchema>

export const FindingReasonCodeSchema = v.pipe(
  v.picklist(['MemoryOverprovisioned', 'MemoryUnderprovisioned']),
  v.metadata({ ref: 'FindingReasonCode' }),
)

export type FindingReasonCode = v.InferOutput<typeof FindingReasonCodeSchema>

export const ReasonCodeSummarySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        name: v.intersect([
          FindingReasonCodeSchema,
          v.pipe(v.any(), v.description('The name of the finding reason code.')),
        ]),
        value: v.intersect([
          SummaryValueSchema,
          v.pipe(v.any(), v.description('The value of the finding reason code summary.')),
        ]),
      }),
    ),
    v.description('A summary of a finding reason code.'),
  ),
  v.metadata({ ref: 'ReasonCodeSummary' }),
)

export type ReasonCodeSummary = v.InferOutput<typeof ReasonCodeSummarySchema>

export const ReasonCodeSummariesSchema = v.pipe(
  v.array(ReasonCodeSummarySchema),
  v.metadata({ ref: 'ReasonCodeSummaries' }),
)

export type ReasonCodeSummaries = v.InferOutput<typeof ReasonCodeSummariesSchema>

export const SummarySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        name: v.intersect([
          FindingSchema,
          v.pipe(v.any(), v.description('The finding classification of the recommendation.')),
        ]),
        value: v.intersect([
          SummaryValueSchema,
          v.pipe(v.any(), v.description('The value of the recommendation summary.')),
        ]),
        reasonCodeSummaries: v.intersect([
          ReasonCodeSummariesSchema,
          v.pipe(
            v.any(),
            v.description('An array of objects that summarize a finding reason code.'),
          ),
        ]),
      }),
    ),
    v.description('The summary of a recommendation.'),
  ),
  v.metadata({ ref: 'Summary' }),
)

export type Summary = v.InferOutput<typeof SummarySchema>

export const SummariesSchema = v.pipe(v.array(SummarySchema), v.metadata({ ref: 'Summaries' }))

export type Summaries = v.InferOutput<typeof SummariesSchema>

export const HighSchema = v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ ref: 'High' }))

export type High = v.InferOutput<typeof HighSchema>

export const MediumSchema = v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ ref: 'Medium' }))

export type Medium = v.InferOutput<typeof MediumSchema>

export const LowSchema = v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ ref: 'Low' }))

export type Low = v.InferOutput<typeof LowSchema>

export const VeryLowSchema = v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ ref: 'VeryLow' }))

export type VeryLow = v.InferOutput<typeof VeryLowSchema>

export const CurrentPerformanceRiskRatingsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        high: v.intersect([
          HighSchema,
          v.pipe(
            v.any(),
            v.description(
              'A count of the applicable resource types with a high performance risk rating.',
            ),
          ),
        ]),
        medium: v.intersect([
          MediumSchema,
          v.pipe(
            v.any(),
            v.description(
              'A count of the applicable resource types with a medium performance risk rating.',
            ),
          ),
        ]),
        low: v.intersect([
          LowSchema,
          v.pipe(
            v.any(),
            v.description(
              'A count of the applicable resource types with a low performance risk rating.',
            ),
          ),
        ]),
        veryLow: v.intersect([
          VeryLowSchema,
          v.pipe(
            v.any(),
            v.description(
              'A count of the applicable resource types with a very low performance risk rating.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      '<p>Describes the performance risk ratings for a given resource type.</p> <p>Resources with a <code>high</code> or <code>medium</code> rating are at risk of not meeting the performance needs of their workloads, while resources with a <code>low</code> rating are performing well in their workloads.</p>',
    ),
  ),
  v.metadata({ ref: 'CurrentPerformanceRiskRatings' }),
)

export type CurrentPerformanceRiskRatings = v.InferOutput<
  typeof CurrentPerformanceRiskRatingsSchema
>

export const RecommendationSummarySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        summaries: v.intersect([
          SummariesSchema,
          v.pipe(
            v.any(),
            v.description('An array of objects that describe a recommendation summary.'),
          ),
        ]),
        recommendationResourceType: v.intersect([
          RecommendationSourceTypeSchema,
          v.pipe(
            v.any(),
            v.description('The resource type that the recommendation summary applies to.'),
          ),
        ]),
        accountId: v.intersect([
          AccountIdSchema,
          v.pipe(
            v.any(),
            v.description('The Amazon Web Services account ID of the recommendation summary.'),
          ),
        ]),
        savingsOpportunity: v.intersect([
          SavingsOpportunitySchema,
          v.pipe(
            v.any(),
            v.description(
              'An object that describes the savings opportunity for a given resource type. Savings opportunity includes the estimated monthly savings amount and percentage.',
            ),
          ),
        ]),
        currentPerformanceRiskRatings: v.intersect([
          CurrentPerformanceRiskRatingsSchema,
          v.pipe(
            v.any(),
            v.description(
              'An object that describes the performance risk ratings for a given resource type.',
            ),
          ),
        ]),
      }),
    ),
    v.description('A summary of a recommendation.'),
  ),
  v.metadata({ ref: 'RecommendationSummary' }),
)

export type RecommendationSummary = v.InferOutput<typeof RecommendationSummarySchema>

export const RecommendationSummariesSchema = v.pipe(
  v.array(RecommendationSummarySchema),
  v.metadata({ ref: 'RecommendationSummaries' }),
)

export type RecommendationSummaries = v.InferOutput<typeof RecommendationSummariesSchema>

export const GetRecommendationSummariesResponseSchema = v.pipe(
  v.partial(
    v.object({
      nextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The token to use to advance to the next page of recommendation summaries.</p> <p>This value is null when there are no more pages of recommendation summaries to return.</p>',
          ),
        ),
      ]),
      recommendationSummaries: v.intersect([
        RecommendationSummariesSchema,
        v.pipe(v.any(), v.description('An array of objects that summarize a recommendation.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetRecommendationSummariesResponse' }),
)

export type GetRecommendationSummariesResponse = v.InferOutput<
  typeof GetRecommendationSummariesResponseSchema
>

export const GetRecommendationSummariesRequestSchema = v.pipe(
  v.partial(
    v.object({
      accountIds: v.intersect([
        AccountIdsSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The ID of the Amazon Web Services account for which to return recommendation summaries.</p> <p>If your account is the management account of an organization, use this parameter to specify the member account for which you want to return recommendation summaries.</p> <p>Only one account ID can be specified per request.</p>',
          ),
        ),
      ]),
      nextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description('The token to advance to the next page of recommendation summaries.'),
        ),
      ]),
      maxResults: v.intersect([
        MaxResultsSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The maximum number of recommendation summaries to return with a single request.</p> <p>To retrieve the remaining results, make another request with the returned <code>nextToken</code> value.</p>',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetRecommendationSummariesRequest' }),
)

export type GetRecommendationSummariesRequest = v.InferOutput<
  typeof GetRecommendationSummariesRequestSchema
>

export const PutRecommendationPreferencesResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'PutRecommendationPreferencesResponse' }),
)

export type PutRecommendationPreferencesResponse = v.InferOutput<
  typeof PutRecommendationPreferencesResponseSchema
>

export const PutRecommendationPreferencesRequestSchema = v.pipe(
  v.object({
    resourceType: v.intersect([
      ResourceTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The target resource type of the recommendation preference to create.</p> <p>The <code>Ec2Instance</code> option encompasses standalone instances and instances that are part of Auto Scaling groups. The <code>AutoScalingGroup</code> option encompasses only instances that are part of an Auto Scaling group.</p> <note> <p>The valid values for this parameter are <code>Ec2Instance</code> and <code>AutoScalingGroup</code>.</p> </note>',
        ),
      ),
    ]),
    scope: v.optional(
      v.intersect([
        ScopeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>An object that describes the scope of the recommendation preference to create.</p> <p>You can create recommendation preferences at the organization level (for management accounts of an organization only), account level, and resource level. For more information, see <a href="https://docs.aws.amazon.com/compute-optimizer/latest/ug/enhanced-infrastructure-metrics.html">Activating enhanced infrastructure metrics</a> in the <i>Compute Optimizer User Guide</i>.</p> <note> <p>You cannot create recommendation preferences for Auto Scaling groups at the organization and account levels. You can create recommendation preferences for Auto Scaling groups only at the resource level by specifying a scope name of <code>ResourceArn</code> and a scope value of the Auto Scaling group Amazon Resource Name (ARN). This will configure the preference for all instances that are part of the specified Auto Scaling group. You also cannot create recommendation preferences at the resource level for instances that are part of an Auto Scaling group. You can create recommendation preferences at the resource level only for standalone instances.</p> </note>',
          ),
        ),
      ]),
    ),
    enhancedInfrastructureMetrics: v.optional(
      v.intersect([
        EnhancedInfrastructureMetricsSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The status of the enhanced infrastructure metrics recommendation preference to create or update.</p> <p>Specify the <code>Active</code> status to activate the preference, or specify <code>Inactive</code> to deactivate the preference.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/compute-optimizer/latest/ug/enhanced-infrastructure-metrics.html">Enhanced infrastructure metrics</a> in the <i>Compute Optimizer User Guide</i>.</p>',
          ),
        ),
      ]),
    ),
    inferredWorkloadTypes: v.optional(
      v.intersect([
        InferredWorkloadTypesPreferenceSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The status of the inferred workload types recommendation preference to create or update.</p> <note> <p>The inferred workload type feature is active by default. To deactivate it, create a recommendation preference.</p> </note> <p>Specify the <code>Inactive</code> status to deactivate the feature, or specify <code>Active</code> to activate it.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/compute-optimizer/latest/ug/inferred-workload-types.html">Inferred workload types</a> in the <i>Compute Optimizer User Guide</i>.</p>',
          ),
        ),
      ]),
    ),
    externalMetricsPreference: v.optional(
      v.intersect([
        ExternalMetricsPreferenceSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The provider of the external metrics recommendation preference to create or update.</p> <p>Specify a valid provider in the <code>source</code> field to activate the preference. To delete this preference, see the <a>DeleteRecommendationPreferences</a> action.</p> <p>This preference can only be set for the <code>Ec2Instance</code> resource type.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/compute-optimizer/latest/ug/external-metrics-ingestion.html">External metrics ingestion</a> in the <i>Compute Optimizer User Guide</i>.</p>',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'PutRecommendationPreferencesRequest' }),
)

export type PutRecommendationPreferencesRequest = v.InferOutput<
  typeof PutRecommendationPreferencesRequestSchema
>

export const UpdateEnrollmentStatusResponseSchema = v.pipe(
  v.partial(
    v.object({
      status: v.intersect([
        StatusSchema,
        v.pipe(v.any(), v.description('The enrollment status of the account.')),
      ]),
      statusReason: v.intersect([
        StatusReasonSchema,
        v.pipe(
          v.any(),
          v.description(
            'The reason for the enrollment status of the account. For example, an account might show a status of <code>Pending</code> because member accounts of an organization require more time to be enrolled in the service.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'UpdateEnrollmentStatusResponse' }),
)

export type UpdateEnrollmentStatusResponse = v.InferOutput<
  typeof UpdateEnrollmentStatusResponseSchema
>

export const UpdateEnrollmentStatusRequestSchema = v.pipe(
  v.object({
    status: v.intersect([
      StatusSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The new enrollment status of the account.</p> <p>The following status options are available:</p> <ul> <li> <p> <code>Active</code> - Opts in your account to the Compute Optimizer service. Compute Optimizer begins analyzing the configuration and utilization metrics of your Amazon Web Services resources after you opt in. For more information, see <a href="https://docs.aws.amazon.com/compute-optimizer/latest/ug/metrics.html">Metrics analyzed by Compute Optimizer</a> in the <i>Compute Optimizer User Guide</i>.</p> </li> <li> <p> <code>Inactive</code> - Opts out your account from the Compute Optimizer service. Your account\'s recommendations and related metrics data will be deleted from Compute Optimizer after you opt out.</p> </li> </ul> <note> <p>The <code>Pending</code> and <code>Failed</code> options cannot be used to update the enrollment status of an account. They are returned in the response of a request to update the enrollment status of an account.</p> </note>',
        ),
      ),
    ]),
    includeMemberAccounts: v.optional(
      v.intersect([
        IncludeMemberAccountsSchema,
        v.pipe(
          v.any(),
          v.description(
            'Indicates whether to enroll member accounts of the organization if the account is the management account of an organization.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'UpdateEnrollmentStatusRequest' }),
)

export type UpdateEnrollmentStatusRequest = v.InferOutput<
  typeof UpdateEnrollmentStatusRequestSchema
>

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
