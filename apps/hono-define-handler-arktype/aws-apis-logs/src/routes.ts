import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const LogGroupNameSchema = type('string')
  .and(/[\.\-_\/#A-Za-z0-9]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'))

export type LogGroupName = typeof LogGroupNameSchema.infer

export const KmsKeyIdSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
)

export type KmsKeyId = typeof KmsKeyIdSchema.infer

export const ResourceIdentifierSchema = type('string')
  .and(/[\w+=\/:,.@\-\*]*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))

export type ResourceIdentifier = typeof ResourceIdentifierSchema.infer

export const AssociateKmsKeyRequestSchema = type({
  'logGroupName?': type(LogGroupNameSchema).and(
    type('unknown').describe(
      "<p>The name of the log group.</p> <p>In your <code>AssociateKmsKey</code> operation, you must specify either the <code>resourceIdentifier</code> parameter or the <code>logGroup</code> parameter, but you can't specify both.</p>",
    ),
  ),
  kmsKeyId: type(KmsKeyIdSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the KMS key to use when encrypting log data. This must be a symmetric KMS key. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html#arn-syntax-kms">Amazon Resource Names</a> and <a href="https://docs.aws.amazon.com/kms/latest/developerguide/symmetric-asymmetric.html">Using Symmetric and Asymmetric Keys</a>.',
    ),
  ),
  'resourceIdentifier?': type(ResourceIdentifierSchema).and(
    type('unknown').describe(
      '<p>Specifies the target for this operation. You must specify one of the following:</p> <ul> <li> <p>Specify the following ARN to have future <a href="https://docs.aws.amazon.com/AmazonCloudWatchLogs/latest/APIReference/API_GetQueryResults.html">GetQueryResults</a> operations in this account encrypt the results with the specified KMS key. Replace <i>REGION</i> and <i>ACCOUNT_ID</i> with your Region and account ID.</p> <p> <code>arn:aws:logs:<i>REGION</i>:<i>ACCOUNT_ID</i>:query-result:*</code> </p> </li> <li> <p>Specify the ARN of a log group to have CloudWatch Logs use the KMS key to encrypt log events that are ingested and stored by that log group. The log group ARN must be in the following format. Replace <i>REGION</i> and <i>ACCOUNT_ID</i> with your Region and account ID.</p> <p> <code>arn:aws:logs:<i>REGION</i>:<i>ACCOUNT_ID</i>:log-group:<i>LOG_GROUP_NAME</i> </code> </p> </li> </ul> <p>In your <code>AssociateKmsKey</code> operation, you must specify either the <code>resourceIdentifier</code> parameter or the <code>logGroup</code> parameter, but you can\'t specify both.</p>',
    ),
  ),
})

export type AssociateKmsKeyRequest = typeof AssociateKmsKeyRequestSchema.infer

export const InvalidParameterExceptionSchema = type('unknown')

export type InvalidParameterException = typeof InvalidParameterExceptionSchema.infer

export const ResourceNotFoundExceptionSchema = type('unknown')

export type ResourceNotFoundException = typeof ResourceNotFoundExceptionSchema.infer

export const OperationAbortedExceptionSchema = type('unknown')

export type OperationAbortedException = typeof OperationAbortedExceptionSchema.infer

export const ServiceUnavailableExceptionSchema = type('unknown')

export type ServiceUnavailableException = typeof ServiceUnavailableExceptionSchema.infer

export const ExportTaskIdSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'))

export type ExportTaskId = typeof ExportTaskIdSchema.infer

export const CancelExportTaskRequestSchema = type({
  taskId: type(ExportTaskIdSchema).and(type('unknown').describe('The ID of the export task.')),
})

export type CancelExportTaskRequest = typeof CancelExportTaskRequestSchema.infer

export const InvalidOperationExceptionSchema = type('unknown')

export type InvalidOperationException = typeof InvalidOperationExceptionSchema.infer

export const CreateExportTaskResponseSchema = type({
  'taskId?': type(ExportTaskIdSchema).and(type('unknown').describe('The ID of the export task.')),
})

export type CreateExportTaskResponse = typeof CreateExportTaskResponseSchema.infer

export const ExportTaskNameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'))

export type ExportTaskName = typeof ExportTaskNameSchema.infer

export const LogStreamNameSchema = type('string')
  .and(/[^:*]*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'))

export type LogStreamName = typeof LogStreamNameSchema.infer

export const TimestampSchema = type('number.integer >= 0')

export type Timestamp = typeof TimestampSchema.infer

export const ExportDestinationBucketSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'))

export type ExportDestinationBucket = typeof ExportDestinationBucketSchema.infer

export const ExportDestinationPrefixSchema = type('string')

export type ExportDestinationPrefix = typeof ExportDestinationPrefixSchema.infer

export const CreateExportTaskRequestSchema = type({
  'taskName?': type(ExportTaskNameSchema).and(
    type('unknown').describe('The name of the export task.'),
  ),
  logGroupName: type(LogGroupNameSchema).and(
    type('unknown').describe('The name of the log group.'),
  ),
  'logStreamNamePrefix?': type(LogStreamNameSchema).and(
    type('unknown').describe(
      "Export only log streams that match the provided prefix. If you don't specify a value, no prefix filter is applied.",
    ),
  ),
  from: type(TimestampSchema).and(
    type('unknown').describe(
      'The start time of the range for the request, expressed as the number of milliseconds after <code>Jan 1, 1970 00:00:00 UTC</code>. Events with a timestamp earlier than this time are not exported.',
    ),
  ),
  to: type(TimestampSchema).and(
    type('unknown').describe(
      '<p>The end time of the range for the request, expressed as the number of milliseconds after <code>Jan 1, 1970 00:00:00 UTC</code>. Events with a timestamp later than this time are not exported.</p> <p>You must specify a time that is not earlier than when this log group was created.</p>',
    ),
  ),
  destination: type(ExportDestinationBucketSchema).and(
    type('unknown').describe(
      'The name of S3 bucket for the exported log data. The bucket must be in the same Amazon Web Services Region.',
    ),
  ),
  'destinationPrefix?': type(ExportDestinationPrefixSchema).and(
    type('unknown').describe(
      "The prefix used as the start of the key for every object exported. If you don't specify a value, the default is <code>exportedlogs</code>.",
    ),
  ),
})

export type CreateExportTaskRequest = typeof CreateExportTaskRequestSchema.infer

export const LimitExceededExceptionSchema = type('unknown')

export type LimitExceededException = typeof LimitExceededExceptionSchema.infer

export const ResourceAlreadyExistsExceptionSchema = type('unknown')

export type ResourceAlreadyExistsException = typeof ResourceAlreadyExistsExceptionSchema.infer

export const TagValueSchema = type('string')
  .and(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u)
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type TagValue = typeof TagValueSchema.infer

export const TagsSchema = type({ '[string]': TagValueSchema })

export type Tags = typeof TagsSchema.infer

export const CreateLogGroupRequestSchema = type({
  logGroupName: type(LogGroupNameSchema).and(
    type('unknown').describe('The name of the log group.'),
  ),
  'kmsKeyId?': type(KmsKeyIdSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the KMS key to use when encrypting log data. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html#arn-syntax-kms">Amazon Resource Names</a>.',
    ),
  ),
  'tags?': type(TagsSchema).and(
    type('unknown').describe(
      '<p>The key-value pairs to use for the tags.</p> <p>You can grant users access to certain log groups while preventing them from accessing other log groups. To do so, tag your groups and use IAM policies that refer to those tags. To assign tags when you create a log group, you must have either the <code>logs:TagResource</code> or <code>logs:TagLogGroup</code> permission. For more information about tagging, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws_tagging.html">Tagging Amazon Web Services resources</a>. For more information about using tags to control access, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access_tags.html">Controlling access to Amazon Web Services resources using tags</a>.</p>',
    ),
  ),
})

export type CreateLogGroupRequest = typeof CreateLogGroupRequestSchema.infer

export const CreateLogStreamRequestSchema = type({
  logGroupName: type(LogGroupNameSchema).and(
    type('unknown').describe('The name of the log group.'),
  ),
  logStreamName: type(LogStreamNameSchema).and(
    type('unknown').describe('The name of the log stream.'),
  ),
})

export type CreateLogStreamRequest = typeof CreateLogStreamRequestSchema.infer

export const PolicyNameSchema = type('string')

export type PolicyName = typeof PolicyNameSchema.infer

export const PolicyTypeSchema = type("'DATA_PROTECTION_POLICY'")

export type PolicyType = typeof PolicyTypeSchema.infer

export const DeleteAccountPolicyRequestSchema = type({
  policyName: type(PolicyNameSchema).and(
    type('unknown').describe('The name of the policy to delete.'),
  ),
  policyType: type(PolicyTypeSchema).and(
    type('unknown').describe(
      'The type of policy to delete. Currently, the only valid value is <code>DATA_PROTECTION_POLICY</code>.',
    ),
  ),
})

export type DeleteAccountPolicyRequest = typeof DeleteAccountPolicyRequestSchema.infer

export const LogGroupIdentifierSchema = type('string')
  .and(/[\w#+=\/:,.@-]*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))

export type LogGroupIdentifier = typeof LogGroupIdentifierSchema.infer

export const DeleteDataProtectionPolicyRequestSchema = type({
  logGroupIdentifier: type(LogGroupIdentifierSchema).and(
    type('unknown').describe(
      'The name or ARN of the log group that you want to delete the data protection policy for.',
    ),
  ),
})

export type DeleteDataProtectionPolicyRequest = typeof DeleteDataProtectionPolicyRequestSchema.infer

export const DestinationNameSchema = type('string')
  .and(/[^:*]*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'))

export type DestinationName = typeof DestinationNameSchema.infer

export const DeleteDestinationRequestSchema = type({
  destinationName: type(DestinationNameSchema).and(
    type('unknown').describe('The name of the destination.'),
  ),
})

export type DeleteDestinationRequest = typeof DeleteDestinationRequestSchema.infer

export const DeleteLogGroupRequestSchema = type({
  logGroupName: type(LogGroupNameSchema).and(
    type('unknown').describe('The name of the log group.'),
  ),
})

export type DeleteLogGroupRequest = typeof DeleteLogGroupRequestSchema.infer

export const DeleteLogStreamRequestSchema = type({
  logGroupName: type(LogGroupNameSchema).and(
    type('unknown').describe('The name of the log group.'),
  ),
  logStreamName: type(LogStreamNameSchema).and(
    type('unknown').describe('The name of the log stream.'),
  ),
})

export type DeleteLogStreamRequest = typeof DeleteLogStreamRequestSchema.infer

export const FilterNameSchema = type('string')
  .and(/[^:*]*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'))

export type FilterName = typeof FilterNameSchema.infer

export const DeleteMetricFilterRequestSchema = type({
  logGroupName: type(LogGroupNameSchema).and(
    type('unknown').describe('The name of the log group.'),
  ),
  filterName: type(FilterNameSchema).and(
    type('unknown').describe('The name of the metric filter.'),
  ),
})

export type DeleteMetricFilterRequest = typeof DeleteMetricFilterRequestSchema.infer

export const SuccessSchema = type('boolean')

export type Success = typeof SuccessSchema.infer

export const DeleteQueryDefinitionResponseSchema = type({
  'success?': type(SuccessSchema).and(
    type('unknown').describe(
      'A value of TRUE indicates that the operation succeeded. FALSE indicates that the operation failed.',
    ),
  ),
})

export type DeleteQueryDefinitionResponse = typeof DeleteQueryDefinitionResponseSchema.infer

export const QueryIdSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type QueryId = typeof QueryIdSchema.infer

export const DeleteQueryDefinitionRequestSchema = type({
  queryDefinitionId: type(QueryIdSchema).and(
    type('unknown').describe(
      'The ID of the query definition that you want to delete. You can use <a href="https://docs.aws.amazon.com/AmazonCloudWatchLogs/latest/APIReference/API_DescribeQueryDefinitions.html">DescribeQueryDefinitions</a> to retrieve the IDs of your saved query definitions.',
    ),
  ),
})

export type DeleteQueryDefinitionRequest = typeof DeleteQueryDefinitionRequestSchema.infer

export const DeleteResourcePolicyRequestSchema = type({
  'policyName?': type(PolicyNameSchema).and(
    type('unknown').describe('The name of the policy to be revoked. This parameter is required.'),
  ),
})

export type DeleteResourcePolicyRequest = typeof DeleteResourcePolicyRequestSchema.infer

export const DeleteRetentionPolicyRequestSchema = type({
  logGroupName: type(LogGroupNameSchema).and(
    type('unknown').describe('The name of the log group.'),
  ),
})

export type DeleteRetentionPolicyRequest = typeof DeleteRetentionPolicyRequestSchema.infer

export const DeleteSubscriptionFilterRequestSchema = type({
  logGroupName: type(LogGroupNameSchema).and(
    type('unknown').describe('The name of the log group.'),
  ),
  filterName: type(FilterNameSchema).and(
    type('unknown').describe('The name of the subscription filter.'),
  ),
})

export type DeleteSubscriptionFilterRequest = typeof DeleteSubscriptionFilterRequestSchema.infer

export const AccountPolicyDocumentSchema = type('string')

export type AccountPolicyDocument = typeof AccountPolicyDocumentSchema.infer

export const ScopeSchema = type("'ALL'")

export type Scope = typeof ScopeSchema.infer

export const AccountIdSchema = type('string')
  .and(/^\d{12}$/)
  .narrow((data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters'))

export type AccountId = typeof AccountIdSchema.infer

export const AccountPolicySchema = type({
  'policyName?': type(PolicyNameSchema).and(
    type('unknown').describe('The name of the account policy.'),
  ),
  'policyDocument?': type(AccountPolicyDocumentSchema).and(
    type('unknown').describe(
      '<p>The policy document for this account policy.</p> <p>The JSON specified in <code>policyDocument</code> can be up to 30,720 characters.</p>',
    ),
  ),
  'lastUpdatedTime?': type(TimestampSchema).and(
    type('unknown').describe('The date and time that this policy was most recently updated.'),
  ),
  'policyType?': type(PolicyTypeSchema).and(
    type('unknown').describe('The type of policy for this account policy.'),
  ),
  'scope?': type(ScopeSchema).and(type('unknown').describe('The scope of the account policy.')),
  'accountId?': type(AccountIdSchema).and(
    type('unknown').describe('The Amazon Web Services account ID that the policy applies to.'),
  ),
}).describe('A structure that contains information about one CloudWatch Logs account policy.')

export type AccountPolicy = typeof AccountPolicySchema.infer

export const AccountPoliciesSchema = type(AccountPolicySchema).array()

export type AccountPolicies = typeof AccountPoliciesSchema.infer

export const DescribeAccountPoliciesResponseSchema = type({
  'accountPolicies?': type(AccountPoliciesSchema).and(
    type('unknown').describe(
      'An array of structures that contain information about the CloudWatch Logs account policies that match the specified filters.',
    ),
  ),
})

export type DescribeAccountPoliciesResponse = typeof DescribeAccountPoliciesResponseSchema.infer

export const AccountIdsSchema = type(type(AccountIdSchema).array()).and(
  type('0 <= unknown[] <= 20'),
)

export type AccountIds = typeof AccountIdsSchema.infer

export const DescribeAccountPoliciesRequestSchema = type({
  policyType: type(PolicyTypeSchema).and(
    type('unknown').describe(
      'Use this parameter to limit the returned policies to only the policies that match the policy type that you specify. Currently, the only valid value is <code>DATA_PROTECTION_POLICY</code>.',
    ),
  ),
  'policyName?': type(PolicyNameSchema).and(
    type('unknown').describe(
      'Use this parameter to limit the returned policies to only the policy with the name that you specify.',
    ),
  ),
  'accountIdentifiers?': type(AccountIdsSchema).and(
    type('unknown').describe(
      '<p>If you are using an account that is set up as a monitoring account for CloudWatch unified cross-account observability, you can use this to specify the account ID of a source account. If you do, the operation returns the account policy for the specified account. Currently, you can specify only one account ID in this parameter.</p> <p>If you omit this parameter, only the policy in the current account is returned.</p>',
    ),
  ),
})

export type DescribeAccountPoliciesRequest = typeof DescribeAccountPoliciesRequestSchema.infer

export const TargetArnSchema = type('string').narrow(
  (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
)

export type TargetArn = typeof TargetArnSchema.infer

export const RoleArnSchema = type('string').narrow(
  (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
)

export type RoleArn = typeof RoleArnSchema.infer

export const AccessPolicySchema = type('string').narrow(
  (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
)

export type AccessPolicy = typeof AccessPolicySchema.infer

export const ArnSchema = type('string')

export type Arn = typeof ArnSchema.infer

export const DestinationSchema = type({
  'destinationName?': type(DestinationNameSchema).and(
    type('unknown').describe('The name of the destination.'),
  ),
  'targetArn?': type(TargetArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the physical target where the log events are delivered (for example, a Kinesis stream).',
    ),
  ),
  'roleArn?': type(RoleArnSchema).and(
    type('unknown').describe(
      'A role for impersonation, used when delivering log events to the target.',
    ),
  ),
  'accessPolicy?': type(AccessPolicySchema).and(
    type('unknown').describe(
      'An IAM policy document that governs which Amazon Web Services accounts can create subscription filters against this destination.',
    ),
  ),
  'arn?': type(ArnSchema).and(type('unknown').describe('The ARN of this destination.')),
  'creationTime?': type(TimestampSchema).and(
    type('unknown').describe(
      'The creation time of the destination, expressed as the number of milliseconds after Jan 1, 1970 00:00:00 UTC.',
    ),
  ),
}).describe('Represents a cross-account destination that receives subscription log events.')

export type Destination = typeof DestinationSchema.infer

export const DestinationsSchema = type(DestinationSchema).array()

export type Destinations = typeof DestinationsSchema.infer

export const NextTokenSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .describe('The token for the next set of items to return. The token expires after 24 hours.')

export type NextToken = typeof NextTokenSchema.infer

export const DescribeDestinationsResponseSchema = type({
  'destinations?': type(DestinationsSchema).and(type('unknown').describe('The destinations.')),
  'nextToken?': NextTokenSchema,
})

export type DescribeDestinationsResponse = typeof DescribeDestinationsResponseSchema.infer

export const DescribeLimitSchema = type('number.integer >= 1 & number.integer <= 50')

export type DescribeLimit = typeof DescribeLimitSchema.infer

export const DescribeDestinationsRequestSchema = type({
  'DestinationNamePrefix?': type(DestinationNameSchema).and(
    type('unknown').describe(
      "The prefix to match. If you don't specify a value, no prefix filter is applied.",
    ),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The token for the next set of items to return. (You received this token from a previous call.)',
    ),
  ),
  'limit?': type(DescribeLimitSchema).and(
    type('unknown').describe(
      "The maximum number of items returned. If you don't specify a value, the default maximum value of 50 items is used.",
    ),
  ),
})

export type DescribeDestinationsRequest = typeof DescribeDestinationsRequestSchema.infer

export const ExportTaskStatusCodeSchema = type(
  "'CANCELLED' | 'COMPLETED' | 'FAILED' | 'PENDING' | 'PENDING_CANCEL' | 'RUNNING'",
)

export type ExportTaskStatusCode = typeof ExportTaskStatusCodeSchema.infer

export const ExportTaskStatusMessageSchema = type('string')

export type ExportTaskStatusMessage = typeof ExportTaskStatusMessageSchema.infer

export const ExportTaskStatusSchema = type({
  'code?': type(ExportTaskStatusCodeSchema).and(
    type('unknown').describe('The status code of the export task.'),
  ),
  'message?': type(ExportTaskStatusMessageSchema).and(
    type('unknown').describe('The status message related to the status code.'),
  ),
}).describe('Represents the status of an export task.')

export type ExportTaskStatus = typeof ExportTaskStatusSchema.infer

export const ExportTaskExecutionInfoSchema = type({
  'creationTime?': type(TimestampSchema).and(
    type('unknown').describe(
      'The creation time of the export task, expressed as the number of milliseconds after <code>Jan 1, 1970 00:00:00 UTC</code>.',
    ),
  ),
  'completionTime?': type(TimestampSchema).and(
    type('unknown').describe(
      'The completion time of the export task, expressed as the number of milliseconds after <code>Jan 1, 1970 00:00:00 UTC</code>.',
    ),
  ),
}).describe('Represents the status of an export task.')

export type ExportTaskExecutionInfo = typeof ExportTaskExecutionInfoSchema.infer

export const ExportTaskSchema = type({
  'taskId?': type(ExportTaskIdSchema).and(type('unknown').describe('The ID of the export task.')),
  'taskName?': type(ExportTaskNameSchema).and(
    type('unknown').describe('The name of the export task.'),
  ),
  'logGroupName?': type(LogGroupNameSchema).and(
    type('unknown').describe('The name of the log group from which logs data was exported.'),
  ),
  'from?': type(TimestampSchema).and(
    type('unknown').describe(
      'The start time, expressed as the number of milliseconds after <code>Jan 1, 1970 00:00:00 UTC</code>. Events with a timestamp before this time are not exported.',
    ),
  ),
  'to?': type(TimestampSchema).and(
    type('unknown').describe(
      'The end time, expressed as the number of milliseconds after <code>Jan 1, 1970 00:00:00 UTC</code>. Events with a timestamp later than this time are not exported.',
    ),
  ),
  'destination?': type(ExportDestinationBucketSchema).and(
    type('unknown').describe('The name of the S3 bucket to which the log data was exported.'),
  ),
  'destinationPrefix?': type(ExportDestinationPrefixSchema).and(
    type('unknown').describe(
      'The prefix that was used as the start of Amazon S3 key for every object exported.',
    ),
  ),
  'status?': type(ExportTaskStatusSchema).and(
    type('unknown').describe('The status of the export task.'),
  ),
  'executionInfo?': type(ExportTaskExecutionInfoSchema).and(
    type('unknown').describe('Execution information about the export task.'),
  ),
}).describe('Represents an export task.')

export type ExportTask = typeof ExportTaskSchema.infer

export const ExportTasksSchema = type(ExportTaskSchema).array()

export type ExportTasks = typeof ExportTasksSchema.infer

export const DescribeExportTasksResponseSchema = type({
  'exportTasks?': type(ExportTasksSchema).and(type('unknown').describe('The export tasks.')),
  'nextToken?': NextTokenSchema,
})

export type DescribeExportTasksResponse = typeof DescribeExportTasksResponseSchema.infer

export const DescribeExportTasksRequestSchema = type({
  'taskId?': type(ExportTaskIdSchema).and(
    type('unknown').describe(
      'The ID of the export task. Specifying a task ID filters the results to one or zero export tasks.',
    ),
  ),
  'statusCode?': type(ExportTaskStatusCodeSchema).and(
    type('unknown').describe(
      'The status code of the export task. Specifying a status code filters the results to zero or more export tasks.',
    ),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The token for the next set of items to return. (You received this token from a previous call.)',
    ),
  ),
  'limit?': type(DescribeLimitSchema).and(
    type('unknown').describe(
      "The maximum number of items returned. If you don't specify a value, the default is up to 50 items.",
    ),
  ),
})

export type DescribeExportTasksRequest = typeof DescribeExportTasksRequestSchema.infer

export const DaysSchema = type('number.integer').describe(
  '<p>The number of days to retain the log events in the specified log group. Possible values are: 1, 3, 5, 7, 14, 30, 60, 90, 120, 150, 180, 365, 400, 545, 731, 1096, 1827, 2192, 2557, 2922, 3288, and 3653.</p> <p>To set a log group so that its log events do not expire, use <a href="https://docs.aws.amazon.com/AmazonCloudWatchLogs/latest/APIReference/API_DeleteRetentionPolicy.html">DeleteRetentionPolicy</a>. </p>',
)

export type Days = typeof DaysSchema.infer

export const FilterCountSchema = type('number.integer')

export type FilterCount = typeof FilterCountSchema.infer

export const StoredBytesSchema = type('number.integer >= 0')

export type StoredBytes = typeof StoredBytesSchema.infer

export const DataProtectionStatusSchema = type("'ACTIVATED' | 'DELETED' | 'ARCHIVED' | 'DISABLED'")

export type DataProtectionStatus = typeof DataProtectionStatusSchema.infer

export const InheritedPropertySchema = type("'ACCOUNT_DATA_PROTECTION'")

export type InheritedProperty = typeof InheritedPropertySchema.infer

export const InheritedPropertiesSchema = type(InheritedPropertySchema).array()

export type InheritedProperties = typeof InheritedPropertiesSchema.infer

export const LogGroupSchema = type({
  'logGroupName?': type(LogGroupNameSchema).and(
    type('unknown').describe('The name of the log group.'),
  ),
  'creationTime?': type(TimestampSchema).and(
    type('unknown').describe(
      'The creation time of the log group, expressed as the number of milliseconds after Jan 1, 1970 00:00:00 UTC.',
    ),
  ),
  'retentionInDays?': DaysSchema,
  'metricFilterCount?': type(FilterCountSchema).and(
    type('unknown').describe('The number of metric filters.'),
  ),
  'arn?': type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the log group.'),
  ),
  'storedBytes?': type(StoredBytesSchema).and(
    type('unknown').describe('The number of bytes stored.'),
  ),
  'kmsKeyId?': type(KmsKeyIdSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the KMS key to use when encrypting log data.',
    ),
  ),
  'dataProtectionStatus?': type(DataProtectionStatusSchema).and(
    type('unknown').describe(
      'Displays whether this log group has a protection policy, or whether it had one in the past. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatchLogs/latest/APIReference/API_PutDataProtectionPolicy.html">PutDataProtectionPolicy</a>.',
    ),
  ),
  'inheritedProperties?': type(InheritedPropertiesSchema).and(
    type('unknown').describe(
      'Displays all the properties that this log group has inherited from account-level settings.',
    ),
  ),
}).describe('Represents a log group.')

export type LogGroup = typeof LogGroupSchema.infer

export const LogGroupsSchema = type(LogGroupSchema).array()

export type LogGroups = typeof LogGroupsSchema.infer

export const DescribeLogGroupsResponseSchema = type({
  'logGroups?': type(LogGroupsSchema).and(
    type('unknown').describe(
      "<p>The log groups.</p> <p>If the <code>retentionInDays</code> value is not included for a log group, then that log group's events do not expire.</p>",
    ),
  ),
  'nextToken?': NextTokenSchema,
})

export type DescribeLogGroupsResponse = typeof DescribeLogGroupsResponseSchema.infer

export const LogGroupNamePatternSchema = type('string')
  .and(/[\.\-_\/#A-Za-z0-9]*/)
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'))

export type LogGroupNamePattern = typeof LogGroupNamePatternSchema.infer

export const IncludeLinkedAccountsSchema = type('boolean')

export type IncludeLinkedAccounts = typeof IncludeLinkedAccountsSchema.infer

export const DescribeLogGroupsRequestSchema = type({
  'accountIdentifiers?': type(AccountIdsSchema).and(
    type('unknown').describe(
      'When <code>includeLinkedAccounts</code> is set to <code>True</code>, use this parameter to specify the list of accounts to search. You can specify as many as 20 account IDs in the array. ',
    ),
  ),
  'logGroupNamePrefix?': type(LogGroupNameSchema).and(
    type('unknown').describe(
      '<p>The prefix to match.</p> <note> <p> <code>logGroupNamePrefix</code> and <code>logGroupNamePattern</code> are mutually exclusive. Only one of these parameters can be passed. </p> </note>',
    ),
  ),
  'logGroupNamePattern?': type(LogGroupNamePatternSchema).and(
    type('unknown').describe(
      '<p>If you specify a string for this parameter, the operation returns only log groups that have names that match the string based on a case-sensitive substring search. For example, if you specify <code>Foo</code>, log groups named <code>FooBar</code>, <code>aws/Foo</code>, and <code>GroupFoo</code> would match, but <code>foo</code>, <code>F/o/o</code> and <code>Froo</code> would not match.</p> <p>If you specify <code>logGroupNamePattern</code> in your request, then only <code>arn</code>, <code>creationTime</code>, and <code>logGroupName</code> are included in the response. </p> <note> <p> <code>logGroupNamePattern</code> and <code>logGroupNamePrefix</code> are mutually exclusive. Only one of these parameters can be passed. </p> </note>',
    ),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The token for the next set of items to return. (You received this token from a previous call.)',
    ),
  ),
  'limit?': type(DescribeLimitSchema).and(
    type('unknown').describe(
      "The maximum number of items returned. If you don't specify a value, the default is up to 50 items.",
    ),
  ),
  'includeLinkedAccounts?': type(IncludeLinkedAccountsSchema).and(
    type('unknown').describe(
      '<p>If you are using a monitoring account, set this to <code>True</code> to have the operation return log groups in the accounts listed in <code>accountIdentifiers</code>.</p> <p>If this parameter is set to <code>true</code> and <code>accountIdentifiers</code> contains a null value, the operation returns all log groups in the monitoring account and all log groups in all source accounts that are linked to the monitoring account. </p>',
    ),
  ),
})

export type DescribeLogGroupsRequest = typeof DescribeLogGroupsRequestSchema.infer

export const SequenceTokenSchema = type('string').narrow(
  (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
)

export type SequenceToken = typeof SequenceTokenSchema.infer

export const LogStreamSchema = type({
  'logStreamName?': type(LogStreamNameSchema).and(
    type('unknown').describe('The name of the log stream.'),
  ),
  'creationTime?': type(TimestampSchema).and(
    type('unknown').describe(
      'The creation time of the stream, expressed as the number of milliseconds after <code>Jan 1, 1970 00:00:00 UTC</code>.',
    ),
  ),
  'firstEventTimestamp?': type(TimestampSchema).and(
    type('unknown').describe(
      'The time of the first event, expressed as the number of milliseconds after <code>Jan 1, 1970 00:00:00 UTC</code>.',
    ),
  ),
  'lastEventTimestamp?': type(TimestampSchema).and(
    type('unknown').describe(
      'The time of the most recent log event in the log stream in CloudWatch Logs. This number is expressed as the number of milliseconds after <code>Jan 1, 1970 00:00:00 UTC</code>. The <code>lastEventTime</code> value updates on an eventual consistency basis. It typically updates in less than an hour from ingestion, but in rare situations might take longer.',
    ),
  ),
  'lastIngestionTime?': type(TimestampSchema).and(
    type('unknown').describe(
      'The ingestion time, expressed as the number of milliseconds after <code>Jan 1, 1970 00:00:00 UTC</code> The <code>lastIngestionTime</code> value updates on an eventual consistency basis. It typically updates in less than an hour after ingestion, but in rare situations might take longer.',
    ),
  ),
  'uploadSequenceToken?': type(SequenceTokenSchema).and(
    type('unknown').describe(
      "<p>The sequence token.</p> <important> <p>The sequence token is now ignored in <code>PutLogEvents</code> actions. <code>PutLogEvents</code> actions are always accepted regardless of receiving an invalid sequence token. You don't need to obtain <code>uploadSequenceToken</code> to use a <code>PutLogEvents</code> action.</p> </important>",
    ),
  ),
  'arn?': type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the log stream.'),
  ),
  'storedBytes?': type(StoredBytesSchema).and(
    type('unknown').describe(
      '<p>The number of bytes stored.</p> <p> <b>Important:</b> As of June 17, 2019, this parameter is no longer supported for log streams, and is always reported as zero. This change applies only to log streams. The <code>storedBytes</code> parameter for log groups is not affected.</p>Starting on June 17, 2019, this parameter will be deprecated for log streams, and will be reported as zero. This change applies only to log streams. The storedBytes parameter for log groups is not affected.',
    ),
  ),
}).describe(
  'Represents a log stream, which is a sequence of log events from a single emitter of logs.',
)

export type LogStream = typeof LogStreamSchema.infer

export const LogStreamsSchema = type(LogStreamSchema).array()

export type LogStreams = typeof LogStreamsSchema.infer

export const DescribeLogStreamsResponseSchema = type({
  'logStreams?': type(LogStreamsSchema).and(type('unknown').describe('The log streams.')),
  'nextToken?': NextTokenSchema,
})

export type DescribeLogStreamsResponse = typeof DescribeLogStreamsResponseSchema.infer

export const OrderBySchema = type("'LogStreamName' | 'LastEventTime'")

export type OrderBy = typeof OrderBySchema.infer

export const DescendingSchema = type('boolean')

export type Descending = typeof DescendingSchema.infer

export const DescribeLogStreamsRequestSchema = type({
  'logGroupName?': type(LogGroupNameSchema).and(
    type('unknown').describe(
      '<p>The name of the log group.</p> <note> <p> You must include either <code>logGroupIdentifier</code> or <code>logGroupName</code>, but not both. </p> </note>',
    ),
  ),
  'logGroupIdentifier?': type(LogGroupIdentifierSchema).and(
    type('unknown').describe(
      '<p>Specify either the name or ARN of the log group to view. If the log group is in a source account and you are using a monitoring account, you must use the log group ARN.</p> <note> <p> You must include either <code>logGroupIdentifier</code> or <code>logGroupName</code>, but not both. </p> </note>',
    ),
  ),
  'logStreamNamePrefix?': type(LogStreamNameSchema).and(
    type('unknown').describe(
      '<p>The prefix to match.</p> <p>If <code>orderBy</code> is <code>LastEventTime</code>, you cannot specify this parameter.</p>',
    ),
  ),
  'orderBy?': type(OrderBySchema).and(
    type('unknown').describe(
      '<p>If the value is <code>LogStreamName</code>, the results are ordered by log stream name. If the value is <code>LastEventTime</code>, the results are ordered by the event time. The default value is <code>LogStreamName</code>.</p> <p>If you order the results by event time, you cannot specify the <code>logStreamNamePrefix</code> parameter.</p> <p> <code>lastEventTimestamp</code> represents the time of the most recent log event in the log stream in CloudWatch Logs. This number is expressed as the number of milliseconds after <code>Jan 1, 1970 00:00:00 UTC</code>. <code>lastEventTimestamp</code> updates on an eventual consistency basis. It typically updates in less than an hour from ingestion, but in rare situations might take longer.</p>',
    ),
  ),
  'descending?': type(DescendingSchema).and(
    type('unknown').describe(
      'If the value is true, results are returned in descending order. If the value is to false, results are returned in ascending order. The default value is false.',
    ),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The token for the next set of items to return. (You received this token from a previous call.)',
    ),
  ),
  'limit?': type(DescribeLimitSchema).and(
    type('unknown').describe(
      "The maximum number of items returned. If you don't specify a value, the default is up to 50 items.",
    ),
  ),
})

export type DescribeLogStreamsRequest = typeof DescribeLogStreamsRequestSchema.infer

export const FilterPatternSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
  .describe(
    'A symbolic description of how CloudWatch Logs should interpret the data in each log event. For example, a log event can contain timestamps, IP addresses, strings, and so on. You use the filter pattern to specify what to look for in the log event message.',
  )

export type FilterPattern = typeof FilterPatternSchema.infer

export const MetricNameSchema = type('string')
  .and(/[^:*$]*/)
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
  .describe(
    'The name of the CloudWatch metric to which the monitored log information should be published. For example, you might publish to a metric named ErrorCount.',
  )

export type MetricName = typeof MetricNameSchema.infer

export const MetricNamespaceSchema = type('string')
  .and(/[^:*$]*/)
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))

export type MetricNamespace = typeof MetricNamespaceSchema.infer

export const MetricValueSchema = type('string')
  .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
  .describe(
    "The value to publish to the CloudWatch metric. For example, if you're counting the occurrences of a term like <code>Error</code>, the value is <code>1</code> for each occurrence. If you're counting the bytes transferred, the value is the value in the log event.",
  )

export type MetricValue = typeof MetricValueSchema.infer

export const DefaultValueSchema = type('number')

export type DefaultValue = typeof DefaultValueSchema.infer

export const DimensionsValueSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
)

export type DimensionsValue = typeof DimensionsValueSchema.infer

export const DimensionsSchema = type({ '[string]': DimensionsValueSchema })

export type Dimensions = typeof DimensionsSchema.infer

export const StandardUnitSchema = type.enumerated(
  'Seconds',
  'Microseconds',
  'Milliseconds',
  'Bytes',
  'Kilobytes',
  'Megabytes',
  'Gigabytes',
  'Terabytes',
  'Bits',
  'Kilobits',
  'Megabits',
  'Gigabits',
  'Terabits',
  'Percent',
  'Count',
  'Bytes/Second',
  'Kilobytes/Second',
  'Megabytes/Second',
  'Gigabytes/Second',
  'Terabytes/Second',
  'Bits/Second',
  'Kilobits/Second',
  'Megabits/Second',
  'Gigabits/Second',
  'Terabits/Second',
  'Count/Second',
  'None',
)

export type StandardUnit = typeof StandardUnitSchema.infer

export const MetricTransformationSchema = type({
  metricName: type(MetricNameSchema).and(
    type('unknown').describe('The name of the CloudWatch metric.'),
  ),
  metricNamespace: type(MetricNamespaceSchema).and(
    type('unknown').describe(
      'A custom namespace to contain your metric in CloudWatch. Use namespaces to group together metrics that are similar. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/cloudwatch_concepts.html#Namespace">Namespaces</a>.',
    ),
  ),
  metricValue: type(MetricValueSchema).and(
    type('unknown').describe(
      'The value to publish to the CloudWatch metric when a filter pattern matches a log event.',
    ),
  ),
  'defaultValue?': type(DefaultValueSchema).and(
    type('unknown').describe(
      '(Optional) The value to emit when a filter pattern does not match a log event. This value can be null.',
    ),
  ),
  'dimensions?': type(DimensionsSchema).and(
    type('unknown').describe(
      '<p>The fields to use as dimensions for the metric. One metric filter can include as many as three dimensions.</p> <important> <p>Metrics extracted from log events are charged as custom metrics. To prevent unexpected high charges, do not specify high-cardinality fields such as <code>IPAddress</code> or <code>requestID</code> as dimensions. Each different value found for a dimension is treated as a separate metric and accrues charges as a separate custom metric. </p> <p>CloudWatch Logs disables a metric filter if it generates 1000 different name/value pairs for your specified dimensions within a certain amount of time. This helps to prevent accidental high charges.</p> <p>You can also set up a billing alarm to alert you if your charges are higher than expected. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/monitor_estimated_charges_with_cloudwatch.html"> Creating a Billing Alarm to Monitor Your Estimated Amazon Web Services Charges</a>. </p> </important>',
    ),
  ),
  'unit?': type(StandardUnitSchema).and(
    type('unknown').describe(
      'The unit to assign to the metric. If you omit this, the unit is set as <code>None</code>.',
    ),
  ),
}).describe('Indicates how to transform ingested log events to metric data in a CloudWatch metric.')

export type MetricTransformation = typeof MetricTransformationSchema.infer

export const MetricTransformationsSchema = type(type(MetricTransformationSchema).array()).and(
  type('unknown[] == 1'),
)

export type MetricTransformations = typeof MetricTransformationsSchema.infer

export const MetricFilterSchema = type({
  'filterName?': type(FilterNameSchema).and(
    type('unknown').describe('The name of the metric filter.'),
  ),
  'filterPattern?': FilterPatternSchema,
  'metricTransformations?': type(MetricTransformationsSchema).and(
    type('unknown').describe('The metric transformations.'),
  ),
  'creationTime?': type(TimestampSchema).and(
    type('unknown').describe(
      'The creation time of the metric filter, expressed as the number of milliseconds after <code>Jan 1, 1970 00:00:00 UTC</code>.',
    ),
  ),
  'logGroupName?': type(LogGroupNameSchema).and(
    type('unknown').describe('The name of the log group.'),
  ),
}).describe(
  'Metric filters express how CloudWatch Logs would extract metric observations from ingested log events and transform them into metric data in a CloudWatch metric.',
)

export type MetricFilter = typeof MetricFilterSchema.infer

export const MetricFiltersSchema = type(MetricFilterSchema).array()

export type MetricFilters = typeof MetricFiltersSchema.infer

export const DescribeMetricFiltersResponseSchema = type({
  'metricFilters?': type(MetricFiltersSchema).and(type('unknown').describe('The metric filters.')),
  'nextToken?': NextTokenSchema,
})

export type DescribeMetricFiltersResponse = typeof DescribeMetricFiltersResponseSchema.infer

export const DescribeMetricFiltersRequestSchema = type({
  'logGroupName?': type(LogGroupNameSchema).and(
    type('unknown').describe('The name of the log group.'),
  ),
  'filterNamePrefix?': type(FilterNameSchema).and(
    type('unknown').describe(
      'The prefix to match. CloudWatch Logs uses the value that you set here only if you also include the <code>logGroupName</code> parameter in your request.',
    ),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The token for the next set of items to return. (You received this token from a previous call.)',
    ),
  ),
  'limit?': type(DescribeLimitSchema).and(
    type('unknown').describe(
      "The maximum number of items returned. If you don't specify a value, the default is up to 50 items.",
    ),
  ),
  'metricName?': type(MetricNameSchema).and(
    type('unknown').describe(
      'Filters results to include only those with the specified metric name. If you include this parameter in your request, you must also include the <code>metricNamespace</code> parameter.',
    ),
  ),
  'metricNamespace?': type(MetricNamespaceSchema).and(
    type('unknown').describe(
      'Filters results to include only those in the specified namespace. If you include this parameter in your request, you must also include the <code>metricName</code> parameter.',
    ),
  ),
})

export type DescribeMetricFiltersRequest = typeof DescribeMetricFiltersRequestSchema.infer

export const QueryStringSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 10000 || ctx.mustBe('at most 10000 characters'))

export type QueryString = typeof QueryStringSchema.infer

export const QueryStatusSchema = type(
  "'Scheduled' | 'Running' | 'Complete' | 'Failed' | 'Cancelled' | 'Timeout' | 'Unknown'",
)

export type QueryStatus = typeof QueryStatusSchema.infer

export const QueryInfoSchema = type({
  'queryId?': type(QueryIdSchema).and(
    type('unknown').describe('The unique ID number of this query.'),
  ),
  'queryString?': type(QueryStringSchema).and(
    type('unknown').describe('The query string used in this query.'),
  ),
  'status?': type(QueryStatusSchema).and(
    type('unknown').describe(
      'The status of this query. Possible values are <code>Cancelled</code>, <code>Complete</code>, <code>Failed</code>, <code>Running</code>, <code>Scheduled</code>, and <code>Unknown</code>.',
    ),
  ),
  'createTime?': type(TimestampSchema).and(
    type('unknown').describe('The date and time that this query was created.'),
  ),
  'logGroupName?': type(LogGroupNameSchema).and(
    type('unknown').describe('The name of the log group scanned by this query.'),
  ),
}).describe(
  'Information about one CloudWatch Logs Insights query that matches the request in a <code>DescribeQueries</code> operation. ',
)

export type QueryInfo = typeof QueryInfoSchema.infer

export const QueryInfoListSchema = type(QueryInfoSchema).array()

export type QueryInfoList = typeof QueryInfoListSchema.infer

export const DescribeQueriesResponseSchema = type({
  'queries?': type(QueryInfoListSchema).and(
    type('unknown').describe('The list of queries that match the request.'),
  ),
  'nextToken?': NextTokenSchema,
})

export type DescribeQueriesResponse = typeof DescribeQueriesResponseSchema.infer

export const DescribeQueriesMaxResultsSchema = type('number.integer >= 1 & number.integer <= 1000')

export type DescribeQueriesMaxResults = typeof DescribeQueriesMaxResultsSchema.infer

export const DescribeQueriesRequestSchema = type({
  'logGroupName?': type(LogGroupNameSchema).and(
    type('unknown').describe(
      'Limits the returned queries to only those for the specified log group.',
    ),
  ),
  'status?': type(QueryStatusSchema).and(
    type('unknown').describe(
      'Limits the returned queries to only those that have the specified status. Valid values are <code>Cancelled</code>, <code>Complete</code>, <code>Failed</code>, <code>Running</code>, and <code>Scheduled</code>.',
    ),
  ),
  'maxResults?': type(DescribeQueriesMaxResultsSchema).and(
    type('unknown').describe('Limits the number of returned queries to the specified number.'),
  ),
  'nextToken?': NextTokenSchema,
})

export type DescribeQueriesRequest = typeof DescribeQueriesRequestSchema.infer

export const QueryDefinitionNameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))

export type QueryDefinitionName = typeof QueryDefinitionNameSchema.infer

export const QueryDefinitionStringSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 10000 || ctx.mustBe('at most 10000 characters'))

export type QueryDefinitionString = typeof QueryDefinitionStringSchema.infer

export const LogGroupNamesSchema = type(LogGroupNameSchema).array()

export type LogGroupNames = typeof LogGroupNamesSchema.infer

export const QueryDefinitionSchema = type({
  'queryDefinitionId?': type(QueryIdSchema).and(
    type('unknown').describe('The unique ID of the query definition.'),
  ),
  'name?': type(QueryDefinitionNameSchema).and(
    type('unknown').describe('The name of the query definition.'),
  ),
  'queryString?': type(QueryDefinitionStringSchema).and(
    type('unknown').describe(
      'The query string to use for this definition. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/CWL_QuerySyntax.html">CloudWatch Logs Insights Query Syntax</a>.',
    ),
  ),
  'lastModified?': type(TimestampSchema).and(
    type('unknown').describe('The date that the query definition was most recently modified.'),
  ),
  'logGroupNames?': type(LogGroupNamesSchema).and(
    type('unknown').describe(
      'If this query definition contains a list of log groups that it is limited to, that list appears here.',
    ),
  ),
}).describe(
  'This structure contains details about a saved CloudWatch Logs Insights query definition.',
)

export type QueryDefinition = typeof QueryDefinitionSchema.infer

export const QueryDefinitionListSchema = type(QueryDefinitionSchema).array()

export type QueryDefinitionList = typeof QueryDefinitionListSchema.infer

export const DescribeQueryDefinitionsResponseSchema = type({
  'queryDefinitions?': type(QueryDefinitionListSchema).and(
    type('unknown').describe('The list of query definitions that match your request.'),
  ),
  'nextToken?': NextTokenSchema,
})

export type DescribeQueryDefinitionsResponse = typeof DescribeQueryDefinitionsResponseSchema.infer

export const QueryListMaxResultsSchema = type('number.integer >= 1 & number.integer <= 1000')

export type QueryListMaxResults = typeof QueryListMaxResultsSchema.infer

export const DescribeQueryDefinitionsRequestSchema = type({
  'queryDefinitionNamePrefix?': type(QueryDefinitionNameSchema).and(
    type('unknown').describe(
      'Use this parameter to filter your results to only the query definitions that have names that start with the prefix you specify.',
    ),
  ),
  'maxResults?': type(QueryListMaxResultsSchema).and(
    type('unknown').describe(
      'Limits the number of returned query definitions to the specified number.',
    ),
  ),
  'nextToken?': NextTokenSchema,
})

export type DescribeQueryDefinitionsRequest = typeof DescribeQueryDefinitionsRequestSchema.infer

export const PolicyDocumentSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 5120 || ctx.mustBe('at most 5120 characters'))

export type PolicyDocument = typeof PolicyDocumentSchema.infer

export const ResourcePolicySchema = type({
  'policyName?': type(PolicyNameSchema).and(
    type('unknown').describe('The name of the resource policy.'),
  ),
  'policyDocument?': type(PolicyDocumentSchema).and(
    type('unknown').describe('The details of the policy.'),
  ),
  'lastUpdatedTime?': type(TimestampSchema).and(
    type('unknown').describe(
      'Timestamp showing when this policy was last updated, expressed as the number of milliseconds after <code>Jan 1, 1970 00:00:00 UTC</code>.',
    ),
  ),
}).describe('A policy enabling one or more entities to put logs to a log group in this account.')

export type ResourcePolicy = typeof ResourcePolicySchema.infer

export const ResourcePoliciesSchema = type(ResourcePolicySchema).array()

export type ResourcePolicies = typeof ResourcePoliciesSchema.infer

export const DescribeResourcePoliciesResponseSchema = type({
  'resourcePolicies?': type(ResourcePoliciesSchema).and(
    type('unknown').describe('The resource policies that exist in this account.'),
  ),
  'nextToken?': NextTokenSchema,
})

export type DescribeResourcePoliciesResponse = typeof DescribeResourcePoliciesResponseSchema.infer

export const DescribeResourcePoliciesRequestSchema = type({
  'nextToken?': NextTokenSchema,
  'limit?': type(DescribeLimitSchema).and(
    type('unknown').describe(
      'The maximum number of resource policies to be displayed with one call of this API.',
    ),
  ),
})

export type DescribeResourcePoliciesRequest = typeof DescribeResourcePoliciesRequestSchema.infer

export const DestinationArnSchema = type('string').narrow(
  (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
)

export type DestinationArn = typeof DestinationArnSchema.infer

export const DistributionSchema = type("'Random' | 'ByLogStream'").describe(
  'The method used to distribute log data to the destination, which can be either random or grouped by log stream.',
)

export type Distribution = typeof DistributionSchema.infer

export const SubscriptionFilterSchema = type({
  'filterName?': type(FilterNameSchema).and(
    type('unknown').describe('The name of the subscription filter.'),
  ),
  'logGroupName?': type(LogGroupNameSchema).and(
    type('unknown').describe('The name of the log group.'),
  ),
  'filterPattern?': FilterPatternSchema,
  'destinationArn?': type(DestinationArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the destination.'),
  ),
  'roleArn?': type(RoleArnSchema).and(type('unknown').describe('<p/>')),
  'distribution?': DistributionSchema,
  'creationTime?': type(TimestampSchema).and(
    type('unknown').describe(
      'The creation time of the subscription filter, expressed as the number of milliseconds after <code>Jan 1, 1970 00:00:00 UTC</code>.',
    ),
  ),
}).describe('Represents a subscription filter.')

export type SubscriptionFilter = typeof SubscriptionFilterSchema.infer

export const SubscriptionFiltersSchema = type(SubscriptionFilterSchema).array()

export type SubscriptionFilters = typeof SubscriptionFiltersSchema.infer

export const DescribeSubscriptionFiltersResponseSchema = type({
  'subscriptionFilters?': type(SubscriptionFiltersSchema).and(
    type('unknown').describe('The subscription filters.'),
  ),
  'nextToken?': NextTokenSchema,
})

export type DescribeSubscriptionFiltersResponse =
  typeof DescribeSubscriptionFiltersResponseSchema.infer

export const DescribeSubscriptionFiltersRequestSchema = type({
  logGroupName: type(LogGroupNameSchema).and(
    type('unknown').describe('The name of the log group.'),
  ),
  'filterNamePrefix?': type(FilterNameSchema).and(
    type('unknown').describe(
      "The prefix to match. If you don't specify a value, no prefix filter is applied.",
    ),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The token for the next set of items to return. (You received this token from a previous call.)',
    ),
  ),
  'limit?': type(DescribeLimitSchema).and(
    type('unknown').describe(
      "The maximum number of items returned. If you don't specify a value, the default is up to 50 items.",
    ),
  ),
})

export type DescribeSubscriptionFiltersRequest =
  typeof DescribeSubscriptionFiltersRequestSchema.infer

export const DisassociateKmsKeyRequestSchema = type({
  'logGroupName?': type(LogGroupNameSchema).and(
    type('unknown').describe(
      "<p>The name of the log group.</p> <p>In your <code>DisassociateKmsKey</code> operation, you must specify either the <code>resourceIdentifier</code> parameter or the <code>logGroup</code> parameter, but you can't specify both.</p>",
    ),
  ),
  'resourceIdentifier?': type(ResourceIdentifierSchema).and(
    type('unknown').describe(
      '<p>Specifies the target for this operation. You must specify one of the following:</p> <ul> <li> <p>Specify the ARN of a log group to stop having CloudWatch Logs use the KMS key to encrypt log events that are ingested and stored by that log group. After you run this operation, CloudWatch Logs encrypts ingested log events with the default CloudWatch Logs method. The log group ARN must be in the following format. Replace <i>REGION</i> and <i>ACCOUNT_ID</i> with your Region and account ID.</p> <p> <code>arn:aws:logs:<i>REGION</i>:<i>ACCOUNT_ID</i>:log-group:<i>LOG_GROUP_NAME</i> </code> </p> </li> <li> <p>Specify the following ARN to stop using this key to encrypt the results of future <a href="https://docs.aws.amazon.com/AmazonCloudWatchLogs/latest/APIReference/API_StartQuery.html">StartQuery</a> operations in this account. Replace <i>REGION</i> and <i>ACCOUNT_ID</i> with your Region and account ID.</p> <p> <code>arn:aws:logs:<i>REGION</i>:<i>ACCOUNT_ID</i>:query-result:*</code> </p> </li> </ul> <p>In your <code>DisssociateKmsKey</code> operation, you must specify either the <code>resourceIdentifier</code> parameter or the <code>logGroup</code> parameter, but you can\'t specify both.</p>',
    ),
  ),
})

export type DisassociateKmsKeyRequest = typeof DisassociateKmsKeyRequestSchema.infer

export const EventMessageSchema = type('string').narrow(
  (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
)

export type EventMessage = typeof EventMessageSchema.infer

export const EventIdSchema = type('string')

export type EventId = typeof EventIdSchema.infer

export const FilteredLogEventSchema = type({
  'logStreamName?': type(LogStreamNameSchema).and(
    type('unknown').describe('The name of the log stream to which this event belongs.'),
  ),
  'timestamp?': type(TimestampSchema).and(
    type('unknown').describe(
      'The time the event occurred, expressed as the number of milliseconds after <code>Jan 1, 1970 00:00:00 UTC</code>.',
    ),
  ),
  'message?': type(EventMessageSchema).and(
    type('unknown').describe('The data contained in the log event.'),
  ),
  'ingestionTime?': type(TimestampSchema).and(
    type('unknown').describe(
      'The time the event was ingested, expressed as the number of milliseconds after <code>Jan 1, 1970 00:00:00 UTC</code>.',
    ),
  ),
  'eventId?': type(EventIdSchema).and(type('unknown').describe('The ID of the event.')),
}).describe('Represents a matched event.')

export type FilteredLogEvent = typeof FilteredLogEventSchema.infer

export const FilteredLogEventsSchema = type(FilteredLogEventSchema).array()

export type FilteredLogEvents = typeof FilteredLogEventsSchema.infer

export const LogStreamSearchedCompletelySchema = type('boolean')

export type LogStreamSearchedCompletely = typeof LogStreamSearchedCompletelySchema.infer

export const SearchedLogStreamSchema = type({
  'logStreamName?': type(LogStreamNameSchema).and(
    type('unknown').describe('The name of the log stream.'),
  ),
  'searchedCompletely?': type(LogStreamSearchedCompletelySchema).and(
    type('unknown').describe('Indicates whether all the events in this log stream were searched.'),
  ),
}).describe('Represents the search status of a log stream.')

export type SearchedLogStream = typeof SearchedLogStreamSchema.infer

export const SearchedLogStreamsSchema = type(SearchedLogStreamSchema).array()

export type SearchedLogStreams = typeof SearchedLogStreamsSchema.infer

export const FilterLogEventsResponseSchema = type({
  'events?': type(FilteredLogEventsSchema).and(type('unknown').describe('The matched events.')),
  'searchedLogStreams?': type(SearchedLogStreamsSchema).and(
    type('unknown').describe(
      '<p> <b>Important</b> As of May 15, 2020, this parameter is no longer supported. This parameter returns an empty list.</p> <p>Indicates which log streams have been searched and whether each has been searched completely.</p>',
    ),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The token to use when requesting the next set of items. The token expires after 24 hours.',
    ),
  ),
})

export type FilterLogEventsResponse = typeof FilterLogEventsResponseSchema.infer

export const InputLogStreamNamesSchema = type(type(LogStreamNameSchema).array()).and(
  type('1 <= unknown[] <= 100'),
)

export type InputLogStreamNames = typeof InputLogStreamNamesSchema.infer

export const EventsLimitSchema = type('number.integer >= 1 & number.integer <= 10000')

export type EventsLimit = typeof EventsLimitSchema.infer

export const InterleavedSchema = type('boolean')

export type Interleaved = typeof InterleavedSchema.infer

export const UnmaskSchema = type('boolean')

export type Unmask = typeof UnmaskSchema.infer

export const FilterLogEventsRequestSchema = type({
  'logGroupName?': type(LogGroupNameSchema).and(
    type('unknown').describe(
      '<p>The name of the log group to search.</p> <note> <p> You must include either <code>logGroupIdentifier</code> or <code>logGroupName</code>, but not both. </p> </note>',
    ),
  ),
  'logGroupIdentifier?': type(LogGroupIdentifierSchema).and(
    type('unknown').describe(
      '<p>Specify either the name or ARN of the log group to view log events from. If the log group is in a source account and you are using a monitoring account, you must use the log group ARN.</p> <note> <p> You must include either <code>logGroupIdentifier</code> or <code>logGroupName</code>, but not both. </p> </note>',
    ),
  ),
  'logStreamNames?': type(InputLogStreamNamesSchema).and(
    type('unknown').describe(
      '<p>Filters the results to only logs from the log streams in this list.</p> <p>If you specify a value for both <code>logStreamNamePrefix</code> and <code>logStreamNames</code>, the action returns an <code>InvalidParameterException</code> error.</p>',
    ),
  ),
  'logStreamNamePrefix?': type(LogStreamNameSchema).and(
    type('unknown').describe(
      '<p>Filters the results to include only events from log streams that have names starting with this prefix.</p> <p>If you specify a value for both <code>logStreamNamePrefix</code> and <code>logStreamNames</code>, but the value for <code>logStreamNamePrefix</code> does not match any log stream names specified in <code>logStreamNames</code>, the action returns an <code>InvalidParameterException</code> error.</p>',
    ),
  ),
  'startTime?': type(TimestampSchema).and(
    type('unknown').describe(
      'The start of the time range, expressed as the number of milliseconds after <code>Jan 1, 1970 00:00:00 UTC</code>. Events with a timestamp before this time are not returned.',
    ),
  ),
  'endTime?': type(TimestampSchema).and(
    type('unknown').describe(
      'The end of the time range, expressed as the number of milliseconds after <code>Jan 1, 1970 00:00:00 UTC</code>. Events with a timestamp later than this time are not returned.',
    ),
  ),
  'filterPattern?': type(FilterPatternSchema).and(
    type('unknown').describe(
      '<p>The filter pattern to use. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/FilterAndPatternSyntax.html">Filter and Pattern Syntax</a>.</p> <p>If not provided, all the events are matched.</p>',
    ),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The token for the next set of events to return. (You received this token from a previous call.)',
    ),
  ),
  'limit?': type(EventsLimitSchema).and(
    type('unknown').describe(
      'The maximum number of events to return. The default is 10,000 events.',
    ),
  ),
  'interleaved?': type(InterleavedSchema).and(
    type('unknown').describe(
      '<p>If the value is true, the operation attempts to provide responses that contain events from multiple log streams within the log group, interleaved in a single response. If the value is false, all the matched log events in the first log stream are searched first, then those in the next log stream, and so on.</p> <p> <b>Important</b> As of June 17, 2019, this parameter is ignored and the value is assumed to be true. The response from this operation always interleaves events from multiple log streams within a log group.</p>Starting on June 17, 2019, this parameter will be ignored and the value will be assumed to be true. The response from this operation will always interleave events from multiple log streams within a log group.',
    ),
  ),
  'unmask?': type(UnmaskSchema).and(
    type('unknown').describe(
      '<p>Specify <code>true</code> to display the log event fields with all sensitive data unmasked and visible. The default is <code>false</code>.</p> <p>To use this operation with this parameter, you must be signed into an account with the <code>logs:Unmask</code> permission.</p>',
    ),
  ),
})

export type FilterLogEventsRequest = typeof FilterLogEventsRequestSchema.infer

export const DataProtectionPolicyDocumentSchema = type('string')

export type DataProtectionPolicyDocument = typeof DataProtectionPolicyDocumentSchema.infer

export const GetDataProtectionPolicyResponseSchema = type({
  'logGroupIdentifier?': type(LogGroupIdentifierSchema).and(
    type('unknown').describe('The log group name or ARN that you specified in your request.'),
  ),
  'policyDocument?': type(DataProtectionPolicyDocumentSchema).and(
    type('unknown').describe('The data protection policy document for this log group.'),
  ),
  'lastUpdatedTime?': type(TimestampSchema).and(
    type('unknown').describe('The date and time that this policy was most recently updated.'),
  ),
})

export type GetDataProtectionPolicyResponse = typeof GetDataProtectionPolicyResponseSchema.infer

export const GetDataProtectionPolicyRequestSchema = type({
  logGroupIdentifier: type(LogGroupIdentifierSchema).and(
    type('unknown').describe(
      'The name or ARN of the log group that contains the data protection policy that you want to see.',
    ),
  ),
})

export type GetDataProtectionPolicyRequest = typeof GetDataProtectionPolicyRequestSchema.infer

export const OutputLogEventSchema = type({
  'timestamp?': type(TimestampSchema).and(
    type('unknown').describe(
      'The time the event occurred, expressed as the number of milliseconds after <code>Jan 1, 1970 00:00:00 UTC</code>.',
    ),
  ),
  'message?': type(EventMessageSchema).and(
    type('unknown').describe('The data contained in the log event.'),
  ),
  'ingestionTime?': type(TimestampSchema).and(
    type('unknown').describe(
      'The time the event was ingested, expressed as the number of milliseconds after <code>Jan 1, 1970 00:00:00 UTC</code>.',
    ),
  ),
}).describe('Represents a log event.')

export type OutputLogEvent = typeof OutputLogEventSchema.infer

export const OutputLogEventsSchema = type(OutputLogEventSchema).array()

export type OutputLogEvents = typeof OutputLogEventsSchema.infer

export const GetLogEventsResponseSchema = type({
  'events?': type(OutputLogEventsSchema).and(type('unknown').describe('The events.')),
  'nextForwardToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The token for the next set of items in the forward direction. The token expires after 24 hours. If you have reached the end of the stream, it returns the same token you passed in.',
    ),
  ),
  'nextBackwardToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The token for the next set of items in the backward direction. The token expires after 24 hours. This token is not null. If you have reached the end of the stream, it returns the same token you passed in.',
    ),
  ),
})

export type GetLogEventsResponse = typeof GetLogEventsResponseSchema.infer

export const StartFromHeadSchema = type('boolean')

export type StartFromHead = typeof StartFromHeadSchema.infer

export const GetLogEventsRequestSchema = type({
  'logGroupName?': type(LogGroupNameSchema).and(
    type('unknown').describe(
      '<p>The name of the log group.</p> <note> <p> You must include either <code>logGroupIdentifier</code> or <code>logGroupName</code>, but not both. </p> </note>',
    ),
  ),
  'logGroupIdentifier?': type(LogGroupIdentifierSchema).and(
    type('unknown').describe(
      '<p>Specify either the name or ARN of the log group to view events from. If the log group is in a source account and you are using a monitoring account, you must use the log group ARN.</p> <note> <p> You must include either <code>logGroupIdentifier</code> or <code>logGroupName</code>, but not both. </p> </note>',
    ),
  ),
  logStreamName: type(LogStreamNameSchema).and(
    type('unknown').describe('The name of the log stream.'),
  ),
  'startTime?': type(TimestampSchema).and(
    type('unknown').describe(
      'The start of the time range, expressed as the number of milliseconds after <code>Jan 1, 1970 00:00:00 UTC</code>. Events with a timestamp equal to this time or later than this time are included. Events with a timestamp earlier than this time are not included.',
    ),
  ),
  'endTime?': type(TimestampSchema).and(
    type('unknown').describe(
      'The end of the time range, expressed as the number of milliseconds after <code>Jan 1, 1970 00:00:00 UTC</code>. Events with a timestamp equal to or later than this time are not included.',
    ),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The token for the next set of items to return. (You received this token from a previous call.)',
    ),
  ),
  'limit?': type(EventsLimitSchema).and(
    type('unknown').describe(
      "The maximum number of log events returned. If you don't specify a limit, the default is as many log events as can fit in a response size of 1 MB (up to 10,000 log events).",
    ),
  ),
  'startFromHead?': type(StartFromHeadSchema).and(
    type('unknown').describe(
      '<p>If the value is true, the earliest log events are returned first. If the value is false, the latest log events are returned first. The default value is false.</p> <p>If you are using a previous <code>nextForwardToken</code> value as the <code>nextToken</code> in this operation, you must specify <code>true</code> for <code>startFromHead</code>.</p>',
    ),
  ),
  'unmask?': type(UnmaskSchema).and(
    type('unknown').describe(
      '<p>Specify <code>true</code> to display the log event fields with all sensitive data unmasked and visible. The default is <code>false</code>.</p> <p>To use this operation with this parameter, you must be signed into an account with the <code>logs:Unmask</code> permission.</p>',
    ),
  ),
})

export type GetLogEventsRequest = typeof GetLogEventsRequestSchema.infer

export const FieldSchema = type('string')

export type Field = typeof FieldSchema.infer

export const PercentageSchema = type('number.integer >= 0 & number.integer <= 100')

export type Percentage = typeof PercentageSchema.infer

export const LogGroupFieldSchema = type({
  'name?': type(FieldSchema).and(type('unknown').describe('The name of a log field.')),
  'percent?': type(PercentageSchema).and(
    type('unknown').describe('The percentage of log events queried that contained the field.'),
  ),
}).describe(
  'The fields contained in log events found by a <code>GetLogGroupFields</code> operation, along with the percentage of queried log events in which each field appears.',
)

export type LogGroupField = typeof LogGroupFieldSchema.infer

export const LogGroupFieldListSchema = type(LogGroupFieldSchema).array()

export type LogGroupFieldList = typeof LogGroupFieldListSchema.infer

export const GetLogGroupFieldsResponseSchema = type({
  'logGroupFields?': type(LogGroupFieldListSchema).and(
    type('unknown').describe(
      'The array of fields found in the query. Each object in the array contains the name of the field, along with the percentage of time it appeared in the log events that were queried.',
    ),
  ),
})

export type GetLogGroupFieldsResponse = typeof GetLogGroupFieldsResponseSchema.infer

export const GetLogGroupFieldsRequestSchema = type({
  'logGroupName?': type(LogGroupNameSchema).and(
    type('unknown').describe(
      '<p>The name of the log group to search.</p> <note> <p> You must include either <code>logGroupIdentifier</code> or <code>logGroupName</code>, but not both. </p> </note>',
    ),
  ),
  'time?': type(TimestampSchema).and(
    type('unknown').describe(
      '<p>The time to set as the center of the query. If you specify <code>time</code>, the 8 minutes before and 8 minutes after this time are searched. If you omit <code>time</code>, the most recent 15 minutes up to the current time are searched.</p> <p>The <code>time</code> value is specified as epoch time, which is the number of seconds since <code>January 1, 1970, 00:00:00 UTC</code>.</p>',
    ),
  ),
  'logGroupIdentifier?': type(LogGroupIdentifierSchema).and(
    type('unknown').describe(
      '<p>Specify either the name or ARN of the log group to view. If the log group is in a source account and you are using a monitoring account, you must specify the ARN.</p> <note> <p> You must include either <code>logGroupIdentifier</code> or <code>logGroupName</code>, but not both. </p> </note>',
    ),
  ),
})

export type GetLogGroupFieldsRequest = typeof GetLogGroupFieldsRequestSchema.infer

export const ValueSchema = type('string')

export type Value = typeof ValueSchema.infer

export const LogRecordSchema = type({ '[string]': ValueSchema })

export type LogRecord = typeof LogRecordSchema.infer

export const GetLogRecordResponseSchema = type({
  'logRecord?': type(LogRecordSchema).and(
    type('unknown').describe('The requested log event, as a JSON string.'),
  ),
})

export type GetLogRecordResponse = typeof GetLogRecordResponseSchema.infer

export const LogRecordPointerSchema = type('string')

export type LogRecordPointer = typeof LogRecordPointerSchema.infer

export const GetLogRecordRequestSchema = type({
  logRecordPointer: type(LogRecordPointerSchema).and(
    type('unknown').describe(
      'The pointer corresponding to the log event record you want to retrieve. You get this from the response of a <code>GetQueryResults</code> operation. In that response, the value of the <code>@ptr</code> field for a log event is the value to use as <code>logRecordPointer</code> to retrieve that complete log event record.',
    ),
  ),
  'unmask?': type(UnmaskSchema).and(
    type('unknown').describe(
      '<p>Specify <code>true</code> to display the log event fields with all sensitive data unmasked and visible. The default is <code>false</code>.</p> <p>To use this operation with this parameter, you must be signed into an account with the <code>logs:Unmask</code> permission.</p>',
    ),
  ),
})

export type GetLogRecordRequest = typeof GetLogRecordRequestSchema.infer

export const ResultFieldSchema = type({
  'field?': type(FieldSchema).and(type('unknown').describe('The log event field.')),
  'value?': type(ValueSchema).and(type('unknown').describe('The value of this field.')),
}).describe(
  '<p>Contains one field from one log event returned by a CloudWatch Logs Insights query, along with the value of that field.</p> <p>For more information about the fields that are generated by CloudWatch logs, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/CWL_AnalyzeLogData-discoverable-fields.html">Supported Logs and Discovered Fields</a>.</p>',
)

export type ResultField = typeof ResultFieldSchema.infer

export const ResultRowsSchema = type(ResultFieldSchema).array()

export type ResultRows = typeof ResultRowsSchema.infer

export const QueryResultsSchema = type(ResultRowsSchema).array()

export type QueryResults = typeof QueryResultsSchema.infer

export const StatsValueSchema = type('number')

export type StatsValue = typeof StatsValueSchema.infer

export const QueryStatisticsSchema = type({
  'recordsMatched?': type(StatsValueSchema).and(
    type('unknown').describe('The number of log events that matched the query string.'),
  ),
  'recordsScanned?': type(StatsValueSchema).and(
    type('unknown').describe('The total number of log events scanned during the query.'),
  ),
  'bytesScanned?': type(StatsValueSchema).and(
    type('unknown').describe(
      'The total number of bytes in the log events scanned during the query.',
    ),
  ),
}).describe(
  'Contains the number of log events scanned by the query, the number of log events that matched the query criteria, and the total number of bytes in the log events that were scanned.',
)

export type QueryStatistics = typeof QueryStatisticsSchema.infer

export const EncryptionKeySchema = type('string').narrow(
  (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
)

export type EncryptionKey = typeof EncryptionKeySchema.infer

export const GetQueryResultsResponseSchema = type({
  'results?': type(QueryResultsSchema).and(
    type('unknown').describe(
      '<p>The log events that matched the query criteria during the most recent time it ran.</p> <p>The <code>results</code> value is an array of arrays. Each log event is one object in the top-level array. Each of these log event objects is an array of <code>field</code>/<code>value</code> pairs.</p>',
    ),
  ),
  'statistics?': type(QueryStatisticsSchema).and(
    type('unknown').describe(
      'Includes the number of log events scanned by the query, the number of log events that matched the query criteria, and the total number of bytes in the scanned log events. These values reflect the full raw results of the query.',
    ),
  ),
  'status?': type(QueryStatusSchema).and(
    type('unknown').describe(
      '<p>The status of the most recent running of the query. Possible values are <code>Cancelled</code>, <code>Complete</code>, <code>Failed</code>, <code>Running</code>, <code>Scheduled</code>, <code>Timeout</code>, and <code>Unknown</code>.</p> <p>Queries time out after 60 minutes of runtime. To avoid having your queries time out, reduce the time range being searched or partition your query into a number of queries.</p>',
    ),
  ),
  'encryptionKey?': type(EncryptionKeySchema).and(
    type('unknown').describe(
      'If you associated an KMS key with the CloudWatch Logs Insights query results in this account, this field displays the ARN of the key that\'s used to encrypt the query results when <a href="https://docs.aws.amazon.com/AmazonCloudWatchLogs/latest/APIReference/API_StartQuery.html">StartQuery</a> stores them.',
    ),
  ),
})

export type GetQueryResultsResponse = typeof GetQueryResultsResponseSchema.infer

export const GetQueryResultsRequestSchema = type({
  queryId: type(QueryIdSchema).and(type('unknown').describe('The ID number of the query.')),
})

export type GetQueryResultsRequest = typeof GetQueryResultsRequestSchema.infer

export const ListTagsForResourceResponseSchema = type({
  'tags?': type(TagsSchema).and(
    type('unknown').describe('The list of tags associated with the requested resource.&gt;'),
  ),
})

export type ListTagsForResourceResponse = typeof ListTagsForResourceResponseSchema.infer

export const AmazonResourceNameSchema = type('string')
  .and(/[\w+=\/:,.@-]*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1011 || ctx.mustBe('at most 1011 characters'))

export type AmazonResourceName = typeof AmazonResourceNameSchema.infer

export const ListTagsForResourceRequestSchema = type({
  resourceArn: type(AmazonResourceNameSchema).and(
    type('unknown').describe(
      '<p>The ARN of the resource that you want to view tags for.</p> <p>The ARN format of a log group is <code>arn:aws:logs:<i>Region</i>:<i>account-id</i>:log-group:<i>log-group-name</i> </code> </p> <p>The ARN format of a destination is <code>arn:aws:logs:<i>Region</i>:<i>account-id</i>:destination:<i>destination-name</i> </code> </p> <p>For more information about ARN format, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/iam-access-control-overview-cwl.html">CloudWatch Logs resources and operations</a>.</p>',
    ),
  ),
})

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequestSchema.infer

export const ListTagsLogGroupResponseSchema = type({
  'tags?': type(TagsSchema).and(type('unknown').describe('The tags for the log group.')),
}).describe(
  'Please use the generic tagging API model ListTagsForResourceRequest and ListTagsForResourceResponse',
)

export type ListTagsLogGroupResponse = typeof ListTagsLogGroupResponseSchema.infer

export const ListTagsLogGroupRequestSchema = type({
  logGroupName: type(LogGroupNameSchema).and(
    type('unknown').describe('The name of the log group.'),
  ),
}).describe(
  'Please use the generic tagging API model ListTagsForResourceRequest and ListTagsForResourceResponse',
)

export type ListTagsLogGroupRequest = typeof ListTagsLogGroupRequestSchema.infer

export const PutAccountPolicyResponseSchema = type({
  'accountPolicy?': type(AccountPolicySchema).and(
    type('unknown').describe('The account policy that you created.'),
  ),
})

export type PutAccountPolicyResponse = typeof PutAccountPolicyResponseSchema.infer

export const PutAccountPolicyRequestSchema = type({
  policyName: type(PolicyNameSchema).and(
    type('unknown').describe('A name for the policy. This must be unique within the account.'),
  ),
  policyDocument: type(AccountPolicyDocumentSchema).and(
    type('unknown').describe(
      '<p>Specify the data protection policy, in JSON.</p> <p>This policy must include two JSON blocks:</p> <ul> <li> <p>The first block must include both a <code>DataIdentifer</code> array and an <code>Operation</code> property with an <code>Audit</code> action. The <code>DataIdentifer</code> array lists the types of sensitive data that you want to mask. For more information about the available options, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/mask-sensitive-log-data-types.html">Types of data that you can mask</a>.</p> <p>The <code>Operation</code> property with an <code>Audit</code> action is required to find the sensitive data terms. This <code>Audit</code> action must contain a <code>FindingsDestination</code> object. You can optionally use that <code>FindingsDestination</code> object to list one or more destinations to send audit findings to. If you specify destinations such as log groups, Kinesis Data Firehose streams, and S3 buckets, they must already exist.</p> </li> <li> <p>The second block must include both a <code>DataIdentifer</code> array and an <code>Operation</code> property with an <code>Deidentify</code> action. The <code>DataIdentifer</code> array must exactly match the <code>DataIdentifer</code> array in the first block of the policy.</p> <p>The <code>Operation</code> property with the <code>Deidentify</code> action is what actually masks the data, and it must contain the <code> "MaskConfig": {}</code> object. The <code> "MaskConfig": {}</code> object must be empty.</p> </li> </ul> <p>For an example data protection policy, see the <b>Examples</b> section on this page.</p> <important> <p>The contents of the two <code>DataIdentifer</code> arrays must match exactly.</p> </important> <p>In addition to the two JSON blocks, the <code>policyDocument</code> can also include <code>Name</code>, <code>Description</code>, and <code>Version</code> fields. The <code>Name</code> is different than the operation\'s <code>policyName</code> parameter, and is used as a dimension when CloudWatch Logs reports audit findings metrics to CloudWatch.</p> <p>The JSON specified in <code>policyDocument</code> can be up to 30,720 characters.</p>',
    ),
  ),
  policyType: type(PolicyTypeSchema).and(
    type('unknown').describe(
      'Currently the only valid value for this parameter is <code>DATA_PROTECTION_POLICY</code>.',
    ),
  ),
  'scope?': type(ScopeSchema).and(
    type('unknown').describe(
      'Currently the only valid value for this parameter is <code>ALL</code>, which specifies that the data protection policy applies to all log groups in the account. If you omit this parameter, the default of <code>ALL</code> is used.',
    ),
  ),
})

export type PutAccountPolicyRequest = typeof PutAccountPolicyRequestSchema.infer

export const PutDataProtectionPolicyResponseSchema = type({
  'logGroupIdentifier?': type(LogGroupIdentifierSchema).and(
    type('unknown').describe('The log group name or ARN that you specified in your request.'),
  ),
  'policyDocument?': type(DataProtectionPolicyDocumentSchema).and(
    type('unknown').describe('The data protection policy used for this log group.'),
  ),
  'lastUpdatedTime?': type(TimestampSchema).and(
    type('unknown').describe('The date and time that this policy was most recently updated.'),
  ),
})

export type PutDataProtectionPolicyResponse = typeof PutDataProtectionPolicyResponseSchema.infer

export const PutDataProtectionPolicyRequestSchema = type({
  logGroupIdentifier: type(LogGroupIdentifierSchema).and(
    type('unknown').describe('Specify either the log group name or log group ARN.'),
  ),
  policyDocument: type(DataProtectionPolicyDocumentSchema).and(
    type('unknown').describe(
      '<p>Specify the data protection policy, in JSON.</p> <p>This policy must include two JSON blocks:</p> <ul> <li> <p>The first block must include both a <code>DataIdentifer</code> array and an <code>Operation</code> property with an <code>Audit</code> action. The <code>DataIdentifer</code> array lists the types of sensitive data that you want to mask. For more information about the available options, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/mask-sensitive-log-data-types.html">Types of data that you can mask</a>.</p> <p>The <code>Operation</code> property with an <code>Audit</code> action is required to find the sensitive data terms. This <code>Audit</code> action must contain a <code>FindingsDestination</code> object. You can optionally use that <code>FindingsDestination</code> object to list one or more destinations to send audit findings to. If you specify destinations such as log groups, Kinesis Data Firehose streams, and S3 buckets, they must already exist.</p> </li> <li> <p>The second block must include both a <code>DataIdentifer</code> array and an <code>Operation</code> property with an <code>Deidentify</code> action. The <code>DataIdentifer</code> array must exactly match the <code>DataIdentifer</code> array in the first block of the policy.</p> <p>The <code>Operation</code> property with the <code>Deidentify</code> action is what actually masks the data, and it must contain the <code> "MaskConfig": {}</code> object. The <code> "MaskConfig": {}</code> object must be empty.</p> </li> </ul> <p>For an example data protection policy, see the <b>Examples</b> section on this page.</p> <important> <p>The contents of the two <code>DataIdentifer</code> arrays must match exactly.</p> </important> <p>In addition to the two JSON blocks, the <code>policyDocument</code> can also include <code>Name</code>, <code>Description</code>, and <code>Version</code> fields. The <code>Name</code> is used as a dimension when CloudWatch Logs reports audit findings metrics to CloudWatch.</p> <p>The JSON specified in <code>policyDocument</code> can be up to 30,720 characters.</p>',
    ),
  ),
})

export type PutDataProtectionPolicyRequest = typeof PutDataProtectionPolicyRequestSchema.infer

export const PutDestinationResponseSchema = type({
  'destination?': type(DestinationSchema).and(type('unknown').describe('The destination.')),
})

export type PutDestinationResponse = typeof PutDestinationResponseSchema.infer

export const PutDestinationRequestSchema = type({
  destinationName: type(DestinationNameSchema).and(
    type('unknown').describe('A name for the destination.'),
  ),
  targetArn: type(TargetArnSchema).and(
    type('unknown').describe(
      'The ARN of an Amazon Kinesis stream to which to deliver matching log events.',
    ),
  ),
  roleArn: type(RoleArnSchema).and(
    type('unknown').describe(
      'The ARN of an IAM role that grants CloudWatch Logs permissions to call the Amazon Kinesis <code>PutRecord</code> operation on the destination stream.',
    ),
  ),
  'tags?': type(TagsSchema).and(
    type('unknown').describe(
      '<p>An optional list of key-value pairs to associate with the resource.</p> <p>For more information about tagging, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws_tagging.html">Tagging Amazon Web Services resources</a> </p>',
    ),
  ),
})

export type PutDestinationRequest = typeof PutDestinationRequestSchema.infer

export const ForceUpdateSchema = type('boolean')

export type ForceUpdate = typeof ForceUpdateSchema.infer

export const PutDestinationPolicyRequestSchema = type({
  destinationName: type(DestinationNameSchema).and(
    type('unknown').describe('A name for an existing destination.'),
  ),
  accessPolicy: type(AccessPolicySchema).and(
    type('unknown').describe(
      'An IAM policy document that authorizes cross-account users to deliver their log events to the associated destination. This can be up to 5120 bytes.',
    ),
  ),
  'forceUpdate?': type(ForceUpdateSchema).and(
    type('unknown').describe(
      '<p>Specify true if you are updating an existing destination policy to grant permission to an organization ID instead of granting permission to individual Amazon Web Services accounts. Before you update a destination policy this way, you must first update the subscription filters in the accounts that send logs to this destination. If you do not, the subscription filters might stop working. By specifying <code>true</code> for <code>forceUpdate</code>, you are affirming that you have already updated the subscription filters. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/Cross-Account-Log_Subscription-Update.html"> Updating an existing cross-account subscription</a> </p> <p>If you omit this parameter, the default of <code>false</code> is used.</p>',
    ),
  ),
})

export type PutDestinationPolicyRequest = typeof PutDestinationPolicyRequestSchema.infer

export const LogEventIndexSchema = type('number.integer')

export type LogEventIndex = typeof LogEventIndexSchema.infer

export const RejectedLogEventsInfoSchema = type({
  'tooNewLogEventStartIndex?': type(LogEventIndexSchema).and(
    type('unknown').describe('The log events that are too new.'),
  ),
  'tooOldLogEventEndIndex?': type(LogEventIndexSchema).and(
    type('unknown').describe('The log events that are dated too far in the past.'),
  ),
  'expiredLogEventEndIndex?': type(LogEventIndexSchema).and(
    type('unknown').describe('The expired log events.'),
  ),
}).describe('Represents the rejected events.')

export type RejectedLogEventsInfo = typeof RejectedLogEventsInfoSchema.infer

export const PutLogEventsResponseSchema = type({
  'nextSequenceToken?': type(SequenceTokenSchema).and(
    type('unknown').describe(
      '<p>The next sequence token.</p> <important> <p>This field has been deprecated.</p> <p>The sequence token is now ignored in <code>PutLogEvents</code> actions. <code>PutLogEvents</code> actions are always accepted even if the sequence token is not valid. You can use parallel <code>PutLogEvents</code> actions on the same log stream and you do not need to wait for the response of a previous <code>PutLogEvents</code> action to obtain the <code>nextSequenceToken</code> value.</p> </important>',
    ),
  ),
  'rejectedLogEventsInfo?': type(RejectedLogEventsInfoSchema).and(
    type('unknown').describe('The rejected events.'),
  ),
})

export type PutLogEventsResponse = typeof PutLogEventsResponseSchema.infer

export const InputLogEventSchema = type({
  timestamp: type(TimestampSchema).and(
    type('unknown').describe(
      'The time the event occurred, expressed as the number of milliseconds after <code>Jan 1, 1970 00:00:00 UTC</code>.',
    ),
  ),
  message: type(EventMessageSchema).and(
    type('unknown').describe('The raw event message. Each log event can be no larger than 256 KB.'),
  ),
}).describe(
  'Represents a log event, which is a record of activity that was recorded by the application or resource being monitored.',
)

export type InputLogEvent = typeof InputLogEventSchema.infer

export const InputLogEventsSchema = type(type(InputLogEventSchema).array()).and(
  type('1 <= unknown[] <= 10000'),
)

export type InputLogEvents = typeof InputLogEventsSchema.infer

export const PutLogEventsRequestSchema = type({
  logGroupName: type(LogGroupNameSchema).and(
    type('unknown').describe('The name of the log group.'),
  ),
  logStreamName: type(LogStreamNameSchema).and(
    type('unknown').describe('The name of the log stream.'),
  ),
  logEvents: type(InputLogEventsSchema).and(type('unknown').describe('The log events.')),
  'sequenceToken?': type(SequenceTokenSchema).and(
    type('unknown').describe(
      '<p>The sequence token obtained from the response of the previous <code>PutLogEvents</code> call.</p> <important> <p>The <code>sequenceToken</code> parameter is now ignored in <code>PutLogEvents</code> actions. <code>PutLogEvents</code> actions are now accepted and never return <code>InvalidSequenceTokenException</code> or <code>DataAlreadyAcceptedException</code> even if the sequence token is not valid.</p> </important>',
    ),
  ),
})

export type PutLogEventsRequest = typeof PutLogEventsRequestSchema.infer

export const InvalidSequenceTokenExceptionSchema = type('unknown')

export type InvalidSequenceTokenException = typeof InvalidSequenceTokenExceptionSchema.infer

export const DataAlreadyAcceptedExceptionSchema = type('unknown')

export type DataAlreadyAcceptedException = typeof DataAlreadyAcceptedExceptionSchema.infer

export const UnrecognizedClientExceptionSchema = type('unknown')

export type UnrecognizedClientException = typeof UnrecognizedClientExceptionSchema.infer

export const PutMetricFilterRequestSchema = type({
  logGroupName: type(LogGroupNameSchema).and(
    type('unknown').describe('The name of the log group.'),
  ),
  filterName: type(FilterNameSchema).and(type('unknown').describe('A name for the metric filter.')),
  filterPattern: type(FilterPatternSchema).and(
    type('unknown').describe(
      'A filter pattern for extracting metric data out of ingested log events.',
    ),
  ),
  metricTransformations: type(MetricTransformationsSchema).and(
    type('unknown').describe(
      'A collection of information that defines how metric data gets emitted.',
    ),
  ),
})

export type PutMetricFilterRequest = typeof PutMetricFilterRequestSchema.infer

export const PutQueryDefinitionResponseSchema = type({
  'queryDefinitionId?': type(QueryIdSchema).and(
    type('unknown').describe('The ID of the query definition.'),
  ),
})

export type PutQueryDefinitionResponse = typeof PutQueryDefinitionResponseSchema.infer

export const PutQueryDefinitionRequestSchema = type({
  name: type(QueryDefinitionNameSchema).and(
    type('unknown').describe(
      'A name for the query definition. If you are saving numerous query definitions, we recommend that you name them. This way, you can find the ones you want by using the first part of the name as a filter in the <code>queryDefinitionNamePrefix</code> parameter of <a href="https://docs.aws.amazon.com/AmazonCloudWatchLogs/latest/APIReference/API_DescribeQueryDefinitions.html">DescribeQueryDefinitions</a>.',
    ),
  ),
  'queryDefinitionId?': type(QueryIdSchema).and(
    type('unknown').describe(
      '<p>If you are updating a query definition, use this parameter to specify the ID of the query definition that you want to update. You can use <a href="https://docs.aws.amazon.com/AmazonCloudWatchLogs/latest/APIReference/API_DescribeQueryDefinitions.html">DescribeQueryDefinitions</a> to retrieve the IDs of your saved query definitions.</p> <p>If you are creating a query definition, do not specify this parameter. CloudWatch generates a unique ID for the new query definition and include it in the response to this operation.</p>',
    ),
  ),
  'logGroupNames?': type(LogGroupNamesSchema).and(
    type('unknown').describe(
      '<p>Use this parameter to include specific log groups as part of your query definition.</p> <p>If you are updating a query definition and you omit this parameter, then the updated definition will contain no log groups.</p>',
    ),
  ),
  queryString: type(QueryDefinitionStringSchema).and(
    type('unknown').describe(
      'The query string to use for this definition. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/CWL_QuerySyntax.html">CloudWatch Logs Insights Query Syntax</a>.',
    ),
  ),
})

export type PutQueryDefinitionRequest = typeof PutQueryDefinitionRequestSchema.infer

export const PutResourcePolicyResponseSchema = type({
  'resourcePolicy?': type(ResourcePolicySchema).and(type('unknown').describe('The new policy.')),
})

export type PutResourcePolicyResponse = typeof PutResourcePolicyResponseSchema.infer

export const PutResourcePolicyRequestSchema = type({
  'policyName?': type(PolicyNameSchema).and(
    type('unknown').describe('Name of the new policy. This parameter is required.'),
  ),
  'policyDocument?': type(PolicyDocumentSchema).and(
    type('unknown').describe(
      '<p>Details of the new policy, including the identity of the principal that is enabled to put logs to this account. This is formatted as a JSON string. This parameter is required.</p> <p>The following example creates a resource policy enabling the Route 53 service to put DNS query logs in to the specified log group. Replace <code>"logArn"</code> with the ARN of your CloudWatch Logs resource, such as a log group or log stream.</p> <p>CloudWatch Logs also supports <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_condition-keys.html#condition-keys-sourcearn">aws:SourceArn</a> and <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_condition-keys.html#condition-keys-sourceaccount">aws:SourceAccount</a> condition context keys.</p> <p>In the example resource policy, you would replace the value of <code>SourceArn</code> with the resource making the call from Route 53 to CloudWatch Logs. You would also replace the value of <code>SourceAccount</code> with the Amazon Web Services account ID making that call.</p> <p/> <p> <code>{ "Version": "2012-10-17", "Statement": [ { "Sid": "Route53LogsToCloudWatchLogs", "Effect": "Allow", "Principal": { "Service": [ "route53.amazonaws.com" ] }, "Action": "logs:PutLogEvents", "Resource": "logArn", "Condition": { "ArnLike": { "aws:SourceArn": "myRoute53ResourceArn" }, "StringEquals": { "aws:SourceAccount": "myAwsAccountId" } } } ] }</code> </p>',
    ),
  ),
})

export type PutResourcePolicyRequest = typeof PutResourcePolicyRequestSchema.infer

export const PutRetentionPolicyRequestSchema = type({
  logGroupName: type(LogGroupNameSchema).and(
    type('unknown').describe('The name of the log group.'),
  ),
  retentionInDays: DaysSchema,
})

export type PutRetentionPolicyRequest = typeof PutRetentionPolicyRequestSchema.infer

export const PutSubscriptionFilterRequestSchema = type({
  logGroupName: type(LogGroupNameSchema).and(
    type('unknown').describe('The name of the log group.'),
  ),
  filterName: type(FilterNameSchema).and(
    type('unknown').describe(
      'A name for the subscription filter. If you are updating an existing filter, you must specify the correct name in <code>filterName</code>. To find the name of the filter currently associated with a log group, use <a href="https://docs.aws.amazon.com/AmazonCloudWatchLogs/latest/APIReference/API_DescribeSubscriptionFilters.html">DescribeSubscriptionFilters</a>.',
    ),
  ),
  filterPattern: type(FilterPatternSchema).and(
    type('unknown').describe(
      'A filter pattern for subscribing to a filtered stream of log events.',
    ),
  ),
  destinationArn: type(DestinationArnSchema).and(
    type('unknown').describe(
      '<p>The ARN of the destination to deliver matching log events to. Currently, the supported destinations are:</p> <ul> <li> <p>An Amazon Kinesis stream belonging to the same account as the subscription filter, for same-account delivery.</p> </li> <li> <p>A logical destination (specified using an ARN) belonging to a different account, for cross-account delivery.</p> <p>If you\'re setting up a cross-account subscription, the destination must have an IAM policy associated with it. The IAM policy must allow the sender to send logs to the destination. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatchLogs/latest/APIReference/API_PutDestinationPolicy.html">PutDestinationPolicy</a>.</p> </li> <li> <p>A Kinesis Data Firehose delivery stream belonging to the same account as the subscription filter, for same-account delivery.</p> </li> <li> <p>A Lambda function belonging to the same account as the subscription filter, for same-account delivery.</p> </li> </ul>',
    ),
  ),
  'roleArn?': type(RoleArnSchema).and(
    type('unknown').describe(
      "The ARN of an IAM role that grants CloudWatch Logs permissions to deliver ingested log events to the destination stream. You don't need to provide the ARN when you are working with a logical destination for cross-account delivery.",
    ),
  ),
  'distribution?': type(DistributionSchema).and(
    type('unknown').describe(
      'The method used to distribute log data to the destination. By default, log data is grouped by log stream, but the grouping can be set to random for a more even distribution. This property is only applicable when the destination is an Amazon Kinesis data stream. ',
    ),
  ),
})

export type PutSubscriptionFilterRequest = typeof PutSubscriptionFilterRequestSchema.infer

export const StartQueryResponseSchema = type({
  'queryId?': type(QueryIdSchema).and(type('unknown').describe('The unique ID of the query. ')),
})

export type StartQueryResponse = typeof StartQueryResponseSchema.infer

export const LogGroupIdentifiersSchema = type(LogGroupIdentifierSchema).array()

export type LogGroupIdentifiers = typeof LogGroupIdentifiersSchema.infer

export const StartQueryRequestSchema = type({
  'logGroupName?': type(LogGroupNameSchema).and(
    type('unknown').describe(
      '<p>The log group on which to perform the query.</p> <note> <p>A <code>StartQuery</code> operation must include exactly one of the following parameters: <code>logGroupName</code>, <code>logGroupNames</code>, or <code>logGroupIdentifiers</code>. </p> </note>',
    ),
  ),
  'logGroupNames?': type(LogGroupNamesSchema).and(
    type('unknown').describe(
      '<p>The list of log groups to be queried. You can include up to 50 log groups.</p> <note> <p>A <code>StartQuery</code> operation must include exactly one of the following parameters: <code>logGroupName</code>, <code>logGroupNames</code>, or <code>logGroupIdentifiers</code>. </p> </note>',
    ),
  ),
  'logGroupIdentifiers?': type(LogGroupIdentifiersSchema).and(
    type('unknown').describe(
      "<p>The list of log groups to query. You can include up to 50 log groups.</p> <p>You can specify them by the log group name or ARN. If a log group that you're querying is in a source account and you're using a monitoring account, you must specify the ARN of the log group here. The query definition must also be defined in the monitoring account.</p> <p>If you specify an ARN, the ARN can't end with an asterisk (*).</p> <p>A <code>StartQuery</code> operation must include exactly one of the following parameters: <code>logGroupName</code>, <code>logGroupNames</code>, or <code>logGroupIdentifiers</code>. </p>",
    ),
  ),
  startTime: type(TimestampSchema).and(
    type('unknown').describe(
      'The beginning of the time range to query. The range is inclusive, so the specified start time is included in the query. Specified as epoch time, the number of seconds since <code>January 1, 1970, 00:00:00 UTC</code>.',
    ),
  ),
  endTime: type(TimestampSchema).and(
    type('unknown').describe(
      'The end of the time range to query. The range is inclusive, so the specified end time is included in the query. Specified as epoch time, the number of seconds since <code>January 1, 1970, 00:00:00 UTC</code>.',
    ),
  ),
  queryString: type(QueryStringSchema).and(
    type('unknown').describe(
      'The query string to use. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/CWL_QuerySyntax.html">CloudWatch Logs Insights Query Syntax</a>.',
    ),
  ),
  'limit?': type(EventsLimitSchema).and(
    type('unknown').describe(
      'The maximum number of log events to return in the query. If the query string uses the <code>fields</code> command, only the specified fields and their values are returned. The default is 1000.',
    ),
  ),
})

export type StartQueryRequest = typeof StartQueryRequestSchema.infer

export const MalformedQueryExceptionSchema = type('unknown')

export type MalformedQueryException = typeof MalformedQueryExceptionSchema.infer

export const StopQueryResponseSchema = type({
  'success?': type(SuccessSchema).and(
    type('unknown').describe(
      'This is true if the query was stopped by the <code>StopQuery</code> operation.',
    ),
  ),
})

export type StopQueryResponse = typeof StopQueryResponseSchema.infer

export const StopQueryRequestSchema = type({
  queryId: type(QueryIdSchema).and(
    type('unknown').describe(
      'The ID number of the query to stop. To find this ID number, use <code>DescribeQueries</code>.',
    ),
  ),
})

export type StopQueryRequest = typeof StopQueryRequestSchema.infer

export const TagLogGroupRequestSchema = type({
  logGroupName: type(LogGroupNameSchema).and(
    type('unknown').describe('The name of the log group.'),
  ),
  tags: type(TagsSchema).and(type('unknown').describe('The key-value pairs to use for the tags.')),
}).describe('Please use the generic tagging API model TagResourceRequest')

export type TagLogGroupRequest = typeof TagLogGroupRequestSchema.infer

export const TagResourceRequestSchema = type({
  resourceArn: type(AmazonResourceNameSchema).and(
    type('unknown').describe(
      '<p>The ARN of the resource that you\'re adding tags to.</p> <p>The ARN format of a log group is <code>arn:aws:logs:<i>Region</i>:<i>account-id</i>:log-group:<i>log-group-name</i> </code> </p> <p>The ARN format of a destination is <code>arn:aws:logs:<i>Region</i>:<i>account-id</i>:destination:<i>destination-name</i> </code> </p> <p>For more information about ARN format, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/iam-access-control-overview-cwl.html">CloudWatch Logs resources and operations</a>.</p>',
    ),
  ),
  tags: type(TagsSchema).and(
    type('unknown').describe('The list of key-value pairs to associate with the resource.'),
  ),
})

export type TagResourceRequest = typeof TagResourceRequestSchema.infer

export const TooManyTagsExceptionSchema = type('unknown')

export type TooManyTagsException = typeof TooManyTagsExceptionSchema.infer

export const EventNumberSchema = type('number.integer')

export type EventNumber = typeof EventNumberSchema.infer

export const ExtractedValuesSchema = type({ '[string]': ValueSchema })

export type ExtractedValues = typeof ExtractedValuesSchema.infer

export const MetricFilterMatchRecordSchema = type({
  'eventNumber?': type(EventNumberSchema).and(type('unknown').describe('The event number.')),
  'eventMessage?': type(EventMessageSchema).and(type('unknown').describe('The raw event data.')),
  'extractedValues?': type(ExtractedValuesSchema).and(
    type('unknown').describe('The values extracted from the event data by the filter.'),
  ),
}).describe('Represents a matched event.')

export type MetricFilterMatchRecord = typeof MetricFilterMatchRecordSchema.infer

export const MetricFilterMatchesSchema = type(MetricFilterMatchRecordSchema).array()

export type MetricFilterMatches = typeof MetricFilterMatchesSchema.infer

export const TestMetricFilterResponseSchema = type({
  'matches?': type(MetricFilterMatchesSchema).and(type('unknown').describe('The matched events.')),
})

export type TestMetricFilterResponse = typeof TestMetricFilterResponseSchema.infer

export const TestEventMessagesSchema = type(type(EventMessageSchema).array()).and(
  type('1 <= unknown[] <= 50'),
)

export type TestEventMessages = typeof TestEventMessagesSchema.infer

export const TestMetricFilterRequestSchema = type({
  filterPattern: FilterPatternSchema,
  logEventMessages: type(TestEventMessagesSchema).and(
    type('unknown').describe('The log event messages to test.'),
  ),
})

export type TestMetricFilterRequest = typeof TestMetricFilterRequestSchema.infer

export const TagKeySchema = type('string')
  .and(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]+)$/u)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type TagKey = typeof TagKeySchema.infer

export const TagListSchema = type(type(TagKeySchema).array()).and(type('unknown[] >= 1'))

export type TagList = typeof TagListSchema.infer

export const UntagLogGroupRequestSchema = type({
  logGroupName: type(LogGroupNameSchema).and(
    type('unknown').describe('The name of the log group.'),
  ),
  tags: type(TagListSchema).and(
    type('unknown').describe(
      'The tag keys. The corresponding tags are removed from the log group.',
    ),
  ),
}).describe('Please use the generic tagging API model UntagResourceRequest')

export type UntagLogGroupRequest = typeof UntagLogGroupRequestSchema.infer

export const TagKeyListSchema = type(type(TagKeySchema).array()).and(type('0 <= unknown[] <= 50'))

export type TagKeyList = typeof TagKeyListSchema.infer

export const UntagResourceRequestSchema = type({
  resourceArn: type(AmazonResourceNameSchema).and(
    type('unknown').describe(
      '<p>The ARN of the CloudWatch Logs resource that you\'re removing tags from.</p> <p>The ARN format of a log group is <code>arn:aws:logs:<i>Region</i>:<i>account-id</i>:log-group:<i>log-group-name</i> </code> </p> <p>The ARN format of a destination is <code>arn:aws:logs:<i>Region</i>:<i>account-id</i>:destination:<i>destination-name</i> </code> </p> <p>For more information about ARN format, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/iam-access-control-overview-cwl.html">CloudWatch Logs resources and operations</a>.</p>',
    ),
  ),
  tagKeys: type(TagKeyListSchema).and(
    type('unknown').describe('The list of tag keys to remove from the resource.'),
  ),
})

export type UntagResourceRequest = typeof UntagResourceRequestSchema.infer

export const DimensionsKeySchema = type('string').narrow(
  (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
)

export type DimensionsKey = typeof DimensionsKeySchema.infer

export const TokenSchema = type('string')

export type Token = typeof TokenSchema.infer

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

export const postXAmzTargetLogs20140328AssociateKmsKeyHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Logs_20140328.AssociateKmsKey'",
    })['~standard'],
  },
  json: { '~standard': AssociateKmsKeyRequestSchema['~standard'] },
})

export const postXAmzTargetLogs20140328CancelExportTaskHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Logs_20140328.CancelExportTask'",
    })['~standard'],
  },
  json: { '~standard': CancelExportTaskRequestSchema['~standard'] },
})

export const postXAmzTargetLogs20140328CreateExportTaskHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Logs_20140328.CreateExportTask'",
    })['~standard'],
  },
  json: { '~standard': CreateExportTaskRequestSchema['~standard'] },
  response: { '~standard': CreateExportTaskResponseSchema['~standard'] },
})

export const postXAmzTargetLogs20140328CreateLogGroupHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Logs_20140328.CreateLogGroup'",
    })['~standard'],
  },
  json: { '~standard': CreateLogGroupRequestSchema['~standard'] },
})

export const postXAmzTargetLogs20140328CreateLogStreamHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Logs_20140328.CreateLogStream'",
    })['~standard'],
  },
  json: { '~standard': CreateLogStreamRequestSchema['~standard'] },
})

export const postXAmzTargetLogs20140328DeleteAccountPolicyHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Logs_20140328.DeleteAccountPolicy'",
    })['~standard'],
  },
  json: { '~standard': DeleteAccountPolicyRequestSchema['~standard'] },
})

export const postXAmzTargetLogs20140328DeleteDataProtectionPolicyHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Logs_20140328.DeleteDataProtectionPolicy'",
    })['~standard'],
  },
  json: { '~standard': DeleteDataProtectionPolicyRequestSchema['~standard'] },
})

export const postXAmzTargetLogs20140328DeleteDestinationHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Logs_20140328.DeleteDestination'",
    })['~standard'],
  },
  json: { '~standard': DeleteDestinationRequestSchema['~standard'] },
})

export const postXAmzTargetLogs20140328DeleteLogGroupHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Logs_20140328.DeleteLogGroup'",
    })['~standard'],
  },
  json: { '~standard': DeleteLogGroupRequestSchema['~standard'] },
})

export const postXAmzTargetLogs20140328DeleteLogStreamHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Logs_20140328.DeleteLogStream'",
    })['~standard'],
  },
  json: { '~standard': DeleteLogStreamRequestSchema['~standard'] },
})

export const postXAmzTargetLogs20140328DeleteMetricFilterHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Logs_20140328.DeleteMetricFilter'",
    })['~standard'],
  },
  json: { '~standard': DeleteMetricFilterRequestSchema['~standard'] },
})

export const postXAmzTargetLogs20140328DeleteQueryDefinitionHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Logs_20140328.DeleteQueryDefinition'",
    })['~standard'],
  },
  json: { '~standard': DeleteQueryDefinitionRequestSchema['~standard'] },
  response: { '~standard': DeleteQueryDefinitionResponseSchema['~standard'] },
})

export const postXAmzTargetLogs20140328DeleteResourcePolicyHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Logs_20140328.DeleteResourcePolicy'",
    })['~standard'],
  },
  json: { '~standard': DeleteResourcePolicyRequestSchema['~standard'] },
})

export const postXAmzTargetLogs20140328DeleteRetentionPolicyHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Logs_20140328.DeleteRetentionPolicy'",
    })['~standard'],
  },
  json: { '~standard': DeleteRetentionPolicyRequestSchema['~standard'] },
})

export const postXAmzTargetLogs20140328DeleteSubscriptionFilterHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Logs_20140328.DeleteSubscriptionFilter'",
    })['~standard'],
  },
  json: { '~standard': DeleteSubscriptionFilterRequestSchema['~standard'] },
})

export const postXAmzTargetLogs20140328DescribeAccountPoliciesHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Logs_20140328.DescribeAccountPolicies'",
    })['~standard'],
  },
  json: { '~standard': DescribeAccountPoliciesRequestSchema['~standard'] },
  response: { '~standard': DescribeAccountPoliciesResponseSchema['~standard'] },
})

export const postXAmzTargetLogs20140328DescribeDestinationsHandler = defineHandler({
  query: { '~standard': type({ 'limit?': 'string', 'nextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Logs_20140328.DescribeDestinations'",
    })['~standard'],
  },
  json: { '~standard': DescribeDestinationsRequestSchema['~standard'] },
  response: { '~standard': DescribeDestinationsResponseSchema['~standard'] },
})

export const postXAmzTargetLogs20140328DescribeExportTasksHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Logs_20140328.DescribeExportTasks'",
    })['~standard'],
  },
  json: { '~standard': DescribeExportTasksRequestSchema['~standard'] },
  response: { '~standard': DescribeExportTasksResponseSchema['~standard'] },
})

export const postXAmzTargetLogs20140328DescribeLogGroupsHandler = defineHandler({
  query: { '~standard': type({ 'limit?': 'string', 'nextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Logs_20140328.DescribeLogGroups'",
    })['~standard'],
  },
  json: { '~standard': DescribeLogGroupsRequestSchema['~standard'] },
  response: { '~standard': DescribeLogGroupsResponseSchema['~standard'] },
})

export const postXAmzTargetLogs20140328DescribeLogStreamsHandler = defineHandler({
  query: { '~standard': type({ 'limit?': 'string', 'nextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Logs_20140328.DescribeLogStreams'",
    })['~standard'],
  },
  json: { '~standard': DescribeLogStreamsRequestSchema['~standard'] },
  response: { '~standard': DescribeLogStreamsResponseSchema['~standard'] },
})

export const postXAmzTargetLogs20140328DescribeMetricFiltersHandler = defineHandler({
  query: { '~standard': type({ 'limit?': 'string', 'nextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Logs_20140328.DescribeMetricFilters'",
    })['~standard'],
  },
  json: { '~standard': DescribeMetricFiltersRequestSchema['~standard'] },
  response: { '~standard': DescribeMetricFiltersResponseSchema['~standard'] },
})

export const postXAmzTargetLogs20140328DescribeQueriesHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Logs_20140328.DescribeQueries'",
    })['~standard'],
  },
  json: { '~standard': DescribeQueriesRequestSchema['~standard'] },
  response: { '~standard': DescribeQueriesResponseSchema['~standard'] },
})

export const postXAmzTargetLogs20140328DescribeQueryDefinitionsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Logs_20140328.DescribeQueryDefinitions'",
    })['~standard'],
  },
  json: { '~standard': DescribeQueryDefinitionsRequestSchema['~standard'] },
  response: { '~standard': DescribeQueryDefinitionsResponseSchema['~standard'] },
})

export const postXAmzTargetLogs20140328DescribeResourcePoliciesHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Logs_20140328.DescribeResourcePolicies'",
    })['~standard'],
  },
  json: { '~standard': DescribeResourcePoliciesRequestSchema['~standard'] },
  response: { '~standard': DescribeResourcePoliciesResponseSchema['~standard'] },
})

export const postXAmzTargetLogs20140328DescribeSubscriptionFiltersHandler = defineHandler({
  query: { '~standard': type({ 'limit?': 'string', 'nextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Logs_20140328.DescribeSubscriptionFilters'",
    })['~standard'],
  },
  json: { '~standard': DescribeSubscriptionFiltersRequestSchema['~standard'] },
  response: { '~standard': DescribeSubscriptionFiltersResponseSchema['~standard'] },
})

export const postXAmzTargetLogs20140328DisassociateKmsKeyHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Logs_20140328.DisassociateKmsKey'",
    })['~standard'],
  },
  json: { '~standard': DisassociateKmsKeyRequestSchema['~standard'] },
})

export const postXAmzTargetLogs20140328FilterLogEventsHandler = defineHandler({
  query: { '~standard': type({ 'limit?': 'string', 'nextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Logs_20140328.FilterLogEvents'",
    })['~standard'],
  },
  json: { '~standard': FilterLogEventsRequestSchema['~standard'] },
  response: { '~standard': FilterLogEventsResponseSchema['~standard'] },
})

export const postXAmzTargetLogs20140328GetDataProtectionPolicyHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Logs_20140328.GetDataProtectionPolicy'",
    })['~standard'],
  },
  json: { '~standard': GetDataProtectionPolicyRequestSchema['~standard'] },
  response: { '~standard': GetDataProtectionPolicyResponseSchema['~standard'] },
})

export const postXAmzTargetLogs20140328GetLogEventsHandler = defineHandler({
  query: { '~standard': type({ 'limit?': 'string', 'nextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Logs_20140328.GetLogEvents'",
    })['~standard'],
  },
  json: { '~standard': GetLogEventsRequestSchema['~standard'] },
  response: { '~standard': GetLogEventsResponseSchema['~standard'] },
})

export const postXAmzTargetLogs20140328GetLogGroupFieldsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Logs_20140328.GetLogGroupFields'",
    })['~standard'],
  },
  json: { '~standard': GetLogGroupFieldsRequestSchema['~standard'] },
  response: { '~standard': GetLogGroupFieldsResponseSchema['~standard'] },
})

export const postXAmzTargetLogs20140328GetLogRecordHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Logs_20140328.GetLogRecord'",
    })['~standard'],
  },
  json: { '~standard': GetLogRecordRequestSchema['~standard'] },
  response: { '~standard': GetLogRecordResponseSchema['~standard'] },
})

export const postXAmzTargetLogs20140328GetQueryResultsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Logs_20140328.GetQueryResults'",
    })['~standard'],
  },
  json: { '~standard': GetQueryResultsRequestSchema['~standard'] },
  response: { '~standard': GetQueryResultsResponseSchema['~standard'] },
})

export const postXAmzTargetLogs20140328ListTagsForResourceHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Logs_20140328.ListTagsForResource'",
    })['~standard'],
  },
  json: { '~standard': ListTagsForResourceRequestSchema['~standard'] },
  response: { '~standard': ListTagsForResourceResponseSchema['~standard'] },
})

export const postXAmzTargetLogs20140328ListTagsLogGroupHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Logs_20140328.ListTagsLogGroup'",
    })['~standard'],
  },
  json: { '~standard': ListTagsLogGroupRequestSchema['~standard'] },
  response: { '~standard': ListTagsLogGroupResponseSchema['~standard'] },
})

export const postXAmzTargetLogs20140328PutAccountPolicyHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Logs_20140328.PutAccountPolicy'",
    })['~standard'],
  },
  json: { '~standard': PutAccountPolicyRequestSchema['~standard'] },
  response: { '~standard': PutAccountPolicyResponseSchema['~standard'] },
})

export const postXAmzTargetLogs20140328PutDataProtectionPolicyHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Logs_20140328.PutDataProtectionPolicy'",
    })['~standard'],
  },
  json: { '~standard': PutDataProtectionPolicyRequestSchema['~standard'] },
  response: { '~standard': PutDataProtectionPolicyResponseSchema['~standard'] },
})

export const postXAmzTargetLogs20140328PutDestinationHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Logs_20140328.PutDestination'",
    })['~standard'],
  },
  json: { '~standard': PutDestinationRequestSchema['~standard'] },
  response: { '~standard': PutDestinationResponseSchema['~standard'] },
})

export const postXAmzTargetLogs20140328PutDestinationPolicyHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Logs_20140328.PutDestinationPolicy'",
    })['~standard'],
  },
  json: { '~standard': PutDestinationPolicyRequestSchema['~standard'] },
})

export const postXAmzTargetLogs20140328PutLogEventsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Logs_20140328.PutLogEvents'",
    })['~standard'],
  },
  json: { '~standard': PutLogEventsRequestSchema['~standard'] },
  response: { '~standard': PutLogEventsResponseSchema['~standard'] },
})

export const postXAmzTargetLogs20140328PutMetricFilterHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Logs_20140328.PutMetricFilter'",
    })['~standard'],
  },
  json: { '~standard': PutMetricFilterRequestSchema['~standard'] },
})

export const postXAmzTargetLogs20140328PutQueryDefinitionHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Logs_20140328.PutQueryDefinition'",
    })['~standard'],
  },
  json: { '~standard': PutQueryDefinitionRequestSchema['~standard'] },
  response: { '~standard': PutQueryDefinitionResponseSchema['~standard'] },
})

export const postXAmzTargetLogs20140328PutResourcePolicyHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Logs_20140328.PutResourcePolicy'",
    })['~standard'],
  },
  json: { '~standard': PutResourcePolicyRequestSchema['~standard'] },
  response: { '~standard': PutResourcePolicyResponseSchema['~standard'] },
})

export const postXAmzTargetLogs20140328PutRetentionPolicyHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Logs_20140328.PutRetentionPolicy'",
    })['~standard'],
  },
  json: { '~standard': PutRetentionPolicyRequestSchema['~standard'] },
})

export const postXAmzTargetLogs20140328PutSubscriptionFilterHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Logs_20140328.PutSubscriptionFilter'",
    })['~standard'],
  },
  json: { '~standard': PutSubscriptionFilterRequestSchema['~standard'] },
})

export const postXAmzTargetLogs20140328StartQueryHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Logs_20140328.StartQuery'",
    })['~standard'],
  },
  json: { '~standard': StartQueryRequestSchema['~standard'] },
  response: { '~standard': StartQueryResponseSchema['~standard'] },
})

export const postXAmzTargetLogs20140328StopQueryHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Logs_20140328.StopQuery'",
    })['~standard'],
  },
  json: { '~standard': StopQueryRequestSchema['~standard'] },
  response: { '~standard': StopQueryResponseSchema['~standard'] },
})

export const postXAmzTargetLogs20140328TagLogGroupHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Logs_20140328.TagLogGroup'",
    })['~standard'],
  },
  json: { '~standard': TagLogGroupRequestSchema['~standard'] },
})

export const postXAmzTargetLogs20140328TagResourceHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Logs_20140328.TagResource'",
    })['~standard'],
  },
  json: { '~standard': TagResourceRequestSchema['~standard'] },
})

export const postXAmzTargetLogs20140328TestMetricFilterHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Logs_20140328.TestMetricFilter'",
    })['~standard'],
  },
  json: { '~standard': TestMetricFilterRequestSchema['~standard'] },
  response: { '~standard': TestMetricFilterResponseSchema['~standard'] },
})

export const postXAmzTargetLogs20140328UntagLogGroupHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Logs_20140328.UntagLogGroup'",
    })['~standard'],
  },
  json: { '~standard': UntagLogGroupRequestSchema['~standard'] },
})

export const postXAmzTargetLogs20140328UntagResourceHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Logs_20140328.UntagResource'",
    })['~standard'],
  },
  json: { '~standard': UntagResourceRequestSchema['~standard'] },
})
