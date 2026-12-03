import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const LogGroupNameSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[\.\-_\/#A-Za-z0-9]+/), v.minCodePoints(1), v.maxCodePoints(512)),
  v.metadata({ ref: 'LogGroupName' }),
)

export type LogGroupName = v.InferOutput<typeof LogGroupNameSchema>

export const KmsKeyIdSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(256)),
  v.metadata({ ref: 'KmsKeyId' }),
)

export type KmsKeyId = v.InferOutput<typeof KmsKeyIdSchema>

export const ResourceIdentifierSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[\w+=\/:,.@\-\*]*/), v.minCodePoints(1), v.maxCodePoints(2048)),
  v.metadata({ ref: 'ResourceIdentifier' }),
)

export type ResourceIdentifier = v.InferOutput<typeof ResourceIdentifierSchema>

export const AssociateKmsKeyRequestSchema = v.pipe(
  v.object({
    logGroupName: v.optional(
      v.intersect([
        LogGroupNameSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The name of the log group.</p> <p>In your <code>AssociateKmsKey</code> operation, you must specify either the <code>resourceIdentifier</code> parameter or the <code>logGroup</code> parameter, but you can't specify both.</p>",
          ),
        ),
      ]),
    ),
    kmsKeyId: v.intersect([
      KmsKeyIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) of the KMS key to use when encrypting log data. This must be a symmetric KMS key. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html#arn-syntax-kms">Amazon Resource Names</a> and <a href="https://docs.aws.amazon.com/kms/latest/developerguide/symmetric-asymmetric.html">Using Symmetric and Asymmetric Keys</a>.',
        ),
      ),
    ]),
    resourceIdentifier: v.optional(
      v.intersect([
        ResourceIdentifierSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Specifies the target for this operation. You must specify one of the following:</p> <ul> <li> <p>Specify the following ARN to have future <a href="https://docs.aws.amazon.com/AmazonCloudWatchLogs/latest/APIReference/API_GetQueryResults.html">GetQueryResults</a> operations in this account encrypt the results with the specified KMS key. Replace <i>REGION</i> and <i>ACCOUNT_ID</i> with your Region and account ID.</p> <p> <code>arn:aws:logs:<i>REGION</i>:<i>ACCOUNT_ID</i>:query-result:*</code> </p> </li> <li> <p>Specify the ARN of a log group to have CloudWatch Logs use the KMS key to encrypt log events that are ingested and stored by that log group. The log group ARN must be in the following format. Replace <i>REGION</i> and <i>ACCOUNT_ID</i> with your Region and account ID.</p> <p> <code>arn:aws:logs:<i>REGION</i>:<i>ACCOUNT_ID</i>:log-group:<i>LOG_GROUP_NAME</i> </code> </p> </li> </ul> <p>In your <code>AssociateKmsKey</code> operation, you must specify either the <code>resourceIdentifier</code> parameter or the <code>logGroup</code> parameter, but you can\'t specify both.</p>',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'AssociateKmsKeyRequest' }),
)

export type AssociateKmsKeyRequest = v.InferOutput<typeof AssociateKmsKeyRequestSchema>

export const InvalidParameterExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidParameterException' }),
)

export type InvalidParameterException = v.InferOutput<typeof InvalidParameterExceptionSchema>

export const ResourceNotFoundExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ResourceNotFoundException' }),
)

export type ResourceNotFoundException = v.InferOutput<typeof ResourceNotFoundExceptionSchema>

export const OperationAbortedExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'OperationAbortedException' }),
)

export type OperationAbortedException = v.InferOutput<typeof OperationAbortedExceptionSchema>

export const ServiceUnavailableExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ServiceUnavailableException' }),
)

export type ServiceUnavailableException = v.InferOutput<typeof ServiceUnavailableExceptionSchema>

export const ExportTaskIdSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(512)),
  v.metadata({ ref: 'ExportTaskId' }),
)

export type ExportTaskId = v.InferOutput<typeof ExportTaskIdSchema>

export const CancelExportTaskRequestSchema = v.pipe(
  v.object({
    taskId: v.intersect([
      ExportTaskIdSchema,
      v.pipe(v.any(), v.description('The ID of the export task.')),
    ]),
  }),
  v.metadata({ ref: 'CancelExportTaskRequest' }),
)

export type CancelExportTaskRequest = v.InferOutput<typeof CancelExportTaskRequestSchema>

export const InvalidOperationExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidOperationException' }),
)

export type InvalidOperationException = v.InferOutput<typeof InvalidOperationExceptionSchema>

export const CreateExportTaskResponseSchema = v.pipe(
  v.partial(
    v.object({
      taskId: v.intersect([
        ExportTaskIdSchema,
        v.pipe(v.any(), v.description('The ID of the export task.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'CreateExportTaskResponse' }),
)

export type CreateExportTaskResponse = v.InferOutput<typeof CreateExportTaskResponseSchema>

export const ExportTaskNameSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(512)),
  v.metadata({ ref: 'ExportTaskName' }),
)

export type ExportTaskName = v.InferOutput<typeof ExportTaskNameSchema>

export const LogStreamNameSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[^:*]*/), v.minCodePoints(1), v.maxCodePoints(512)),
  v.metadata({ ref: 'LogStreamName' }),
)

export type LogStreamName = v.InferOutput<typeof LogStreamNameSchema>

export const TimestampSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(0)),
  v.metadata({ ref: 'Timestamp' }),
)

export type Timestamp = v.InferOutput<typeof TimestampSchema>

export const ExportDestinationBucketSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(512)),
  v.metadata({ ref: 'ExportDestinationBucket' }),
)

export type ExportDestinationBucket = v.InferOutput<typeof ExportDestinationBucketSchema>

export const ExportDestinationPrefixSchema = v.pipe(
  v.string(),
  v.metadata({ ref: 'ExportDestinationPrefix' }),
)

export type ExportDestinationPrefix = v.InferOutput<typeof ExportDestinationPrefixSchema>

export const CreateExportTaskRequestSchema = v.pipe(
  v.object({
    taskName: v.optional(
      v.intersect([
        ExportTaskNameSchema,
        v.pipe(v.any(), v.description('The name of the export task.')),
      ]),
    ),
    logGroupName: v.intersect([
      LogGroupNameSchema,
      v.pipe(v.any(), v.description('The name of the log group.')),
    ]),
    logStreamNamePrefix: v.optional(
      v.intersect([
        LogStreamNameSchema,
        v.pipe(
          v.any(),
          v.description(
            "Export only log streams that match the provided prefix. If you don't specify a value, no prefix filter is applied.",
          ),
        ),
      ]),
    ),
    from: v.intersect([
      TimestampSchema,
      v.pipe(
        v.any(),
        v.description(
          'The start time of the range for the request, expressed as the number of milliseconds after <code>Jan 1, 1970 00:00:00 UTC</code>. Events with a timestamp earlier than this time are not exported.',
        ),
      ),
    ]),
    to: v.intersect([
      TimestampSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The end time of the range for the request, expressed as the number of milliseconds after <code>Jan 1, 1970 00:00:00 UTC</code>. Events with a timestamp later than this time are not exported.</p> <p>You must specify a time that is not earlier than when this log group was created.</p>',
        ),
      ),
    ]),
    destination: v.intersect([
      ExportDestinationBucketSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of S3 bucket for the exported log data. The bucket must be in the same Amazon Web Services Region.',
        ),
      ),
    ]),
    destinationPrefix: v.optional(
      v.intersect([
        ExportDestinationPrefixSchema,
        v.pipe(
          v.any(),
          v.description(
            "The prefix used as the start of the key for every object exported. If you don't specify a value, the default is <code>exportedlogs</code>.",
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'CreateExportTaskRequest' }),
)

export type CreateExportTaskRequest = v.InferOutput<typeof CreateExportTaskRequestSchema>

export const LimitExceededExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'LimitExceededException' }),
)

export type LimitExceededException = v.InferOutput<typeof LimitExceededExceptionSchema>

export const ResourceAlreadyExistsExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ResourceAlreadyExistsException' }),
)

export type ResourceAlreadyExistsException = v.InferOutput<
  typeof ResourceAlreadyExistsExceptionSchema
>

export const TagValueSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u), v.maxCodePoints(256)),
  v.metadata({ ref: 'TagValue' }),
)

export type TagValue = v.InferOutput<typeof TagValueSchema>

export const TagsSchema = v.pipe(v.record(v.string(), TagValueSchema), v.metadata({ ref: 'Tags' }))

export type Tags = v.InferOutput<typeof TagsSchema>

export const CreateLogGroupRequestSchema = v.pipe(
  v.object({
    logGroupName: v.intersect([
      LogGroupNameSchema,
      v.pipe(v.any(), v.description('The name of the log group.')),
    ]),
    kmsKeyId: v.optional(
      v.intersect([
        KmsKeyIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of the KMS key to use when encrypting log data. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html#arn-syntax-kms">Amazon Resource Names</a>.',
          ),
        ),
      ]),
    ),
    tags: v.optional(
      v.intersect([
        TagsSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The key-value pairs to use for the tags.</p> <p>You can grant users access to certain log groups while preventing them from accessing other log groups. To do so, tag your groups and use IAM policies that refer to those tags. To assign tags when you create a log group, you must have either the <code>logs:TagResource</code> or <code>logs:TagLogGroup</code> permission. For more information about tagging, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws_tagging.html">Tagging Amazon Web Services resources</a>. For more information about using tags to control access, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access_tags.html">Controlling access to Amazon Web Services resources using tags</a>.</p>',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'CreateLogGroupRequest' }),
)

export type CreateLogGroupRequest = v.InferOutput<typeof CreateLogGroupRequestSchema>

export const CreateLogStreamRequestSchema = v.pipe(
  v.object({
    logGroupName: v.intersect([
      LogGroupNameSchema,
      v.pipe(v.any(), v.description('The name of the log group.')),
    ]),
    logStreamName: v.intersect([
      LogStreamNameSchema,
      v.pipe(v.any(), v.description('The name of the log stream.')),
    ]),
  }),
  v.metadata({ ref: 'CreateLogStreamRequest' }),
)

export type CreateLogStreamRequest = v.InferOutput<typeof CreateLogStreamRequestSchema>

export const PolicyNameSchema = v.pipe(v.string(), v.metadata({ ref: 'PolicyName' }))

export type PolicyName = v.InferOutput<typeof PolicyNameSchema>

export const PolicyTypeSchema = v.pipe(
  v.literal('DATA_PROTECTION_POLICY'),
  v.metadata({ ref: 'PolicyType' }),
)

export type PolicyType = v.InferOutput<typeof PolicyTypeSchema>

export const DeleteAccountPolicyRequestSchema = v.pipe(
  v.object({
    policyName: v.intersect([
      PolicyNameSchema,
      v.pipe(v.any(), v.description('The name of the policy to delete.')),
    ]),
    policyType: v.intersect([
      PolicyTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'The type of policy to delete. Currently, the only valid value is <code>DATA_PROTECTION_POLICY</code>.',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'DeleteAccountPolicyRequest' }),
)

export type DeleteAccountPolicyRequest = v.InferOutput<typeof DeleteAccountPolicyRequestSchema>

export const LogGroupIdentifierSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[\w#+=\/:,.@-]*/), v.minCodePoints(1), v.maxCodePoints(2048)),
  v.metadata({ ref: 'LogGroupIdentifier' }),
)

export type LogGroupIdentifier = v.InferOutput<typeof LogGroupIdentifierSchema>

export const DeleteDataProtectionPolicyRequestSchema = v.pipe(
  v.object({
    logGroupIdentifier: v.intersect([
      LogGroupIdentifierSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name or ARN of the log group that you want to delete the data protection policy for.',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'DeleteDataProtectionPolicyRequest' }),
)

export type DeleteDataProtectionPolicyRequest = v.InferOutput<
  typeof DeleteDataProtectionPolicyRequestSchema
>

export const DestinationNameSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[^:*]*/), v.minCodePoints(1), v.maxCodePoints(512)),
  v.metadata({ ref: 'DestinationName' }),
)

export type DestinationName = v.InferOutput<typeof DestinationNameSchema>

export const DeleteDestinationRequestSchema = v.pipe(
  v.object({
    destinationName: v.intersect([
      DestinationNameSchema,
      v.pipe(v.any(), v.description('The name of the destination.')),
    ]),
  }),
  v.metadata({ ref: 'DeleteDestinationRequest' }),
)

export type DeleteDestinationRequest = v.InferOutput<typeof DeleteDestinationRequestSchema>

export const DeleteLogGroupRequestSchema = v.pipe(
  v.object({
    logGroupName: v.intersect([
      LogGroupNameSchema,
      v.pipe(v.any(), v.description('The name of the log group.')),
    ]),
  }),
  v.metadata({ ref: 'DeleteLogGroupRequest' }),
)

export type DeleteLogGroupRequest = v.InferOutput<typeof DeleteLogGroupRequestSchema>

export const DeleteLogStreamRequestSchema = v.pipe(
  v.object({
    logGroupName: v.intersect([
      LogGroupNameSchema,
      v.pipe(v.any(), v.description('The name of the log group.')),
    ]),
    logStreamName: v.intersect([
      LogStreamNameSchema,
      v.pipe(v.any(), v.description('The name of the log stream.')),
    ]),
  }),
  v.metadata({ ref: 'DeleteLogStreamRequest' }),
)

export type DeleteLogStreamRequest = v.InferOutput<typeof DeleteLogStreamRequestSchema>

export const FilterNameSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[^:*]*/), v.minCodePoints(1), v.maxCodePoints(512)),
  v.metadata({ ref: 'FilterName' }),
)

export type FilterName = v.InferOutput<typeof FilterNameSchema>

export const DeleteMetricFilterRequestSchema = v.pipe(
  v.object({
    logGroupName: v.intersect([
      LogGroupNameSchema,
      v.pipe(v.any(), v.description('The name of the log group.')),
    ]),
    filterName: v.intersect([
      FilterNameSchema,
      v.pipe(v.any(), v.description('The name of the metric filter.')),
    ]),
  }),
  v.metadata({ ref: 'DeleteMetricFilterRequest' }),
)

export type DeleteMetricFilterRequest = v.InferOutput<typeof DeleteMetricFilterRequestSchema>

export const SuccessSchema = v.pipe(v.boolean(), v.metadata({ ref: 'Success' }))

export type Success = v.InferOutput<typeof SuccessSchema>

export const DeleteQueryDefinitionResponseSchema = v.pipe(
  v.partial(
    v.object({
      success: v.intersect([
        SuccessSchema,
        v.pipe(
          v.any(),
          v.description(
            'A value of TRUE indicates that the operation succeeded. FALSE indicates that the operation failed.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'DeleteQueryDefinitionResponse' }),
)

export type DeleteQueryDefinitionResponse = v.InferOutput<
  typeof DeleteQueryDefinitionResponseSchema
>

export const QueryIdSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(256)),
  v.metadata({ ref: 'QueryId' }),
)

export type QueryId = v.InferOutput<typeof QueryIdSchema>

export const DeleteQueryDefinitionRequestSchema = v.pipe(
  v.object({
    queryDefinitionId: v.intersect([
      QueryIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The ID of the query definition that you want to delete. You can use <a href="https://docs.aws.amazon.com/AmazonCloudWatchLogs/latest/APIReference/API_DescribeQueryDefinitions.html">DescribeQueryDefinitions</a> to retrieve the IDs of your saved query definitions.',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'DeleteQueryDefinitionRequest' }),
)

export type DeleteQueryDefinitionRequest = v.InferOutput<typeof DeleteQueryDefinitionRequestSchema>

export const DeleteResourcePolicyRequestSchema = v.pipe(
  v.partial(
    v.object({
      policyName: v.intersect([
        PolicyNameSchema,
        v.pipe(
          v.any(),
          v.description('The name of the policy to be revoked. This parameter is required.'),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'DeleteResourcePolicyRequest' }),
)

export type DeleteResourcePolicyRequest = v.InferOutput<typeof DeleteResourcePolicyRequestSchema>

export const DeleteRetentionPolicyRequestSchema = v.pipe(
  v.object({
    logGroupName: v.intersect([
      LogGroupNameSchema,
      v.pipe(v.any(), v.description('The name of the log group.')),
    ]),
  }),
  v.metadata({ ref: 'DeleteRetentionPolicyRequest' }),
)

export type DeleteRetentionPolicyRequest = v.InferOutput<typeof DeleteRetentionPolicyRequestSchema>

export const DeleteSubscriptionFilterRequestSchema = v.pipe(
  v.object({
    logGroupName: v.intersect([
      LogGroupNameSchema,
      v.pipe(v.any(), v.description('The name of the log group.')),
    ]),
    filterName: v.intersect([
      FilterNameSchema,
      v.pipe(v.any(), v.description('The name of the subscription filter.')),
    ]),
  }),
  v.metadata({ ref: 'DeleteSubscriptionFilterRequest' }),
)

export type DeleteSubscriptionFilterRequest = v.InferOutput<
  typeof DeleteSubscriptionFilterRequestSchema
>

export const AccountPolicyDocumentSchema = v.pipe(
  v.string(),
  v.metadata({ ref: 'AccountPolicyDocument' }),
)

export type AccountPolicyDocument = v.InferOutput<typeof AccountPolicyDocumentSchema>

export const ScopeSchema = v.pipe(v.literal('ALL'), v.metadata({ ref: 'Scope' }))

export type Scope = v.InferOutput<typeof ScopeSchema>

export const AccountIdSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^\d{12}$/), v.codePoints(12)),
  v.metadata({ ref: 'AccountId' }),
)

export type AccountId = v.InferOutput<typeof AccountIdSchema>

export const AccountPolicySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        policyName: v.intersect([
          PolicyNameSchema,
          v.pipe(v.any(), v.description('The name of the account policy.')),
        ]),
        policyDocument: v.intersect([
          AccountPolicyDocumentSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The policy document for this account policy.</p> <p>The JSON specified in <code>policyDocument</code> can be up to 30,720 characters.</p>',
            ),
          ),
        ]),
        lastUpdatedTime: v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description('The date and time that this policy was most recently updated.'),
          ),
        ]),
        policyType: v.intersect([
          PolicyTypeSchema,
          v.pipe(v.any(), v.description('The type of policy for this account policy.')),
        ]),
        scope: v.intersect([
          ScopeSchema,
          v.pipe(v.any(), v.description('The scope of the account policy.')),
        ]),
        accountId: v.intersect([
          AccountIdSchema,
          v.pipe(
            v.any(),
            v.description('The Amazon Web Services account ID that the policy applies to.'),
          ),
        ]),
      }),
    ),
    v.description(
      'A structure that contains information about one CloudWatch Logs account policy.',
    ),
  ),
  v.metadata({ ref: 'AccountPolicy' }),
)

export type AccountPolicy = v.InferOutput<typeof AccountPolicySchema>

export const AccountPoliciesSchema = v.pipe(
  v.array(AccountPolicySchema),
  v.metadata({ ref: 'AccountPolicies' }),
)

export type AccountPolicies = v.InferOutput<typeof AccountPoliciesSchema>

export const DescribeAccountPoliciesResponseSchema = v.pipe(
  v.partial(
    v.object({
      accountPolicies: v.intersect([
        AccountPoliciesSchema,
        v.pipe(
          v.any(),
          v.description(
            'An array of structures that contain information about the CloudWatch Logs account policies that match the specified filters.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribeAccountPoliciesResponse' }),
)

export type DescribeAccountPoliciesResponse = v.InferOutput<
  typeof DescribeAccountPoliciesResponseSchema
>

export const AccountIdsSchema = v.pipe(
  v.pipe(v.array(AccountIdSchema), v.minLength(0), v.maxLength(20)),
  v.metadata({ ref: 'AccountIds' }),
)

export type AccountIds = v.InferOutput<typeof AccountIdsSchema>

export const DescribeAccountPoliciesRequestSchema = v.pipe(
  v.object({
    policyType: v.intersect([
      PolicyTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'Use this parameter to limit the returned policies to only the policies that match the policy type that you specify. Currently, the only valid value is <code>DATA_PROTECTION_POLICY</code>.',
        ),
      ),
    ]),
    policyName: v.optional(
      v.intersect([
        PolicyNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'Use this parameter to limit the returned policies to only the policy with the name that you specify.',
          ),
        ),
      ]),
    ),
    accountIdentifiers: v.optional(
      v.intersect([
        AccountIdsSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>If you are using an account that is set up as a monitoring account for CloudWatch unified cross-account observability, you can use this to specify the account ID of a source account. If you do, the operation returns the account policy for the specified account. Currently, you can specify only one account ID in this parameter.</p> <p>If you omit this parameter, only the policy in the current account is returned.</p>',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'DescribeAccountPoliciesRequest' }),
)

export type DescribeAccountPoliciesRequest = v.InferOutput<
  typeof DescribeAccountPoliciesRequestSchema
>

export const TargetArnSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1)),
  v.metadata({ ref: 'TargetArn' }),
)

export type TargetArn = v.InferOutput<typeof TargetArnSchema>

export const RoleArnSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1)),
  v.metadata({ ref: 'RoleArn' }),
)

export type RoleArn = v.InferOutput<typeof RoleArnSchema>

export const AccessPolicySchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1)),
  v.metadata({ ref: 'AccessPolicy' }),
)

export type AccessPolicy = v.InferOutput<typeof AccessPolicySchema>

export const ArnSchema = v.pipe(v.string(), v.metadata({ ref: 'Arn' }))

export type Arn = v.InferOutput<typeof ArnSchema>

export const DestinationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        destinationName: v.intersect([
          DestinationNameSchema,
          v.pipe(v.any(), v.description('The name of the destination.')),
        ]),
        targetArn: v.intersect([
          TargetArnSchema,
          v.pipe(
            v.any(),
            v.description(
              'The Amazon Resource Name (ARN) of the physical target where the log events are delivered (for example, a Kinesis stream).',
            ),
          ),
        ]),
        roleArn: v.intersect([
          RoleArnSchema,
          v.pipe(
            v.any(),
            v.description(
              'A role for impersonation, used when delivering log events to the target.',
            ),
          ),
        ]),
        accessPolicy: v.intersect([
          AccessPolicySchema,
          v.pipe(
            v.any(),
            v.description(
              'An IAM policy document that governs which Amazon Web Services accounts can create subscription filters against this destination.',
            ),
          ),
        ]),
        arn: v.intersect([
          ArnSchema,
          v.pipe(v.any(), v.description('The ARN of this destination.')),
        ]),
        creationTime: v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description(
              'The creation time of the destination, expressed as the number of milliseconds after Jan 1, 1970 00:00:00 UTC.',
            ),
          ),
        ]),
      }),
    ),
    v.description('Represents a cross-account destination that receives subscription log events.'),
  ),
  v.metadata({ ref: 'Destination' }),
)

export type Destination = v.InferOutput<typeof DestinationSchema>

export const DestinationsSchema = v.pipe(
  v.array(DestinationSchema),
  v.metadata({ ref: 'Destinations' }),
)

export type Destinations = v.InferOutput<typeof DestinationsSchema>

export const NextTokenSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.minCodePoints(1)),
    v.description(
      'The token for the next set of items to return. The token expires after 24 hours.',
    ),
  ),
  v.metadata({ ref: 'NextToken' }),
)

export type NextToken = v.InferOutput<typeof NextTokenSchema>

export const DescribeDestinationsResponseSchema = v.pipe(
  v.partial(
    v.object({
      destinations: v.intersect([
        DestinationsSchema,
        v.pipe(v.any(), v.description('The destinations.')),
      ]),
      nextToken: NextTokenSchema,
    }),
  ),
  v.metadata({ ref: 'DescribeDestinationsResponse' }),
)

export type DescribeDestinationsResponse = v.InferOutput<typeof DescribeDestinationsResponseSchema>

export const DescribeLimitSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(50)),
  v.metadata({ ref: 'DescribeLimit' }),
)

export type DescribeLimit = v.InferOutput<typeof DescribeLimitSchema>

export const DescribeDestinationsRequestSchema = v.pipe(
  v.partial(
    v.object({
      DestinationNamePrefix: v.intersect([
        DestinationNameSchema,
        v.pipe(
          v.any(),
          v.description(
            "The prefix to match. If you don't specify a value, no prefix filter is applied.",
          ),
        ),
      ]),
      nextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'The token for the next set of items to return. (You received this token from a previous call.)',
          ),
        ),
      ]),
      limit: v.intersect([
        DescribeLimitSchema,
        v.pipe(
          v.any(),
          v.description(
            "The maximum number of items returned. If you don't specify a value, the default maximum value of 50 items is used.",
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribeDestinationsRequest' }),
)

export type DescribeDestinationsRequest = v.InferOutput<typeof DescribeDestinationsRequestSchema>

export const ExportTaskStatusCodeSchema = v.pipe(
  v.picklist(['CANCELLED', 'COMPLETED', 'FAILED', 'PENDING', 'PENDING_CANCEL', 'RUNNING']),
  v.metadata({ ref: 'ExportTaskStatusCode' }),
)

export type ExportTaskStatusCode = v.InferOutput<typeof ExportTaskStatusCodeSchema>

export const ExportTaskStatusMessageSchema = v.pipe(
  v.string(),
  v.metadata({ ref: 'ExportTaskStatusMessage' }),
)

export type ExportTaskStatusMessage = v.InferOutput<typeof ExportTaskStatusMessageSchema>

export const ExportTaskStatusSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        code: v.intersect([
          ExportTaskStatusCodeSchema,
          v.pipe(v.any(), v.description('The status code of the export task.')),
        ]),
        message: v.intersect([
          ExportTaskStatusMessageSchema,
          v.pipe(v.any(), v.description('The status message related to the status code.')),
        ]),
      }),
    ),
    v.description('Represents the status of an export task.'),
  ),
  v.metadata({ ref: 'ExportTaskStatus' }),
)

export type ExportTaskStatus = v.InferOutput<typeof ExportTaskStatusSchema>

export const ExportTaskExecutionInfoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        creationTime: v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description(
              'The creation time of the export task, expressed as the number of milliseconds after <code>Jan 1, 1970 00:00:00 UTC</code>.',
            ),
          ),
        ]),
        completionTime: v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description(
              'The completion time of the export task, expressed as the number of milliseconds after <code>Jan 1, 1970 00:00:00 UTC</code>.',
            ),
          ),
        ]),
      }),
    ),
    v.description('Represents the status of an export task.'),
  ),
  v.metadata({ ref: 'ExportTaskExecutionInfo' }),
)

export type ExportTaskExecutionInfo = v.InferOutput<typeof ExportTaskExecutionInfoSchema>

export const ExportTaskSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        taskId: v.intersect([
          ExportTaskIdSchema,
          v.pipe(v.any(), v.description('The ID of the export task.')),
        ]),
        taskName: v.intersect([
          ExportTaskNameSchema,
          v.pipe(v.any(), v.description('The name of the export task.')),
        ]),
        logGroupName: v.intersect([
          LogGroupNameSchema,
          v.pipe(
            v.any(),
            v.description('The name of the log group from which logs data was exported.'),
          ),
        ]),
        from: v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description(
              'The start time, expressed as the number of milliseconds after <code>Jan 1, 1970 00:00:00 UTC</code>. Events with a timestamp before this time are not exported.',
            ),
          ),
        ]),
        to: v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description(
              'The end time, expressed as the number of milliseconds after <code>Jan 1, 1970 00:00:00 UTC</code>. Events with a timestamp later than this time are not exported.',
            ),
          ),
        ]),
        destination: v.intersect([
          ExportDestinationBucketSchema,
          v.pipe(
            v.any(),
            v.description('The name of the S3 bucket to which the log data was exported.'),
          ),
        ]),
        destinationPrefix: v.intersect([
          ExportDestinationPrefixSchema,
          v.pipe(
            v.any(),
            v.description(
              'The prefix that was used as the start of Amazon S3 key for every object exported.',
            ),
          ),
        ]),
        status: v.intersect([
          ExportTaskStatusSchema,
          v.pipe(v.any(), v.description('The status of the export task.')),
        ]),
        executionInfo: v.intersect([
          ExportTaskExecutionInfoSchema,
          v.pipe(v.any(), v.description('Execution information about the export task.')),
        ]),
      }),
    ),
    v.description('Represents an export task.'),
  ),
  v.metadata({ ref: 'ExportTask' }),
)

export type ExportTask = v.InferOutput<typeof ExportTaskSchema>

export const ExportTasksSchema = v.pipe(
  v.array(ExportTaskSchema),
  v.metadata({ ref: 'ExportTasks' }),
)

export type ExportTasks = v.InferOutput<typeof ExportTasksSchema>

export const DescribeExportTasksResponseSchema = v.pipe(
  v.partial(
    v.object({
      exportTasks: v.intersect([
        ExportTasksSchema,
        v.pipe(v.any(), v.description('The export tasks.')),
      ]),
      nextToken: NextTokenSchema,
    }),
  ),
  v.metadata({ ref: 'DescribeExportTasksResponse' }),
)

export type DescribeExportTasksResponse = v.InferOutput<typeof DescribeExportTasksResponseSchema>

export const DescribeExportTasksRequestSchema = v.pipe(
  v.partial(
    v.object({
      taskId: v.intersect([
        ExportTaskIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ID of the export task. Specifying a task ID filters the results to one or zero export tasks.',
          ),
        ),
      ]),
      statusCode: v.intersect([
        ExportTaskStatusCodeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The status code of the export task. Specifying a status code filters the results to zero or more export tasks.',
          ),
        ),
      ]),
      nextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'The token for the next set of items to return. (You received this token from a previous call.)',
          ),
        ),
      ]),
      limit: v.intersect([
        DescribeLimitSchema,
        v.pipe(
          v.any(),
          v.description(
            "The maximum number of items returned. If you don't specify a value, the default is up to 50 items.",
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribeExportTasksRequest' }),
)

export type DescribeExportTasksRequest = v.InferOutput<typeof DescribeExportTasksRequestSchema>

export const DaysSchema = v.pipe(
  v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description(
      '<p>The number of days to retain the log events in the specified log group. Possible values are: 1, 3, 5, 7, 14, 30, 60, 90, 120, 150, 180, 365, 400, 545, 731, 1096, 1827, 2192, 2557, 2922, 3288, and 3653.</p> <p>To set a log group so that its log events do not expire, use <a href="https://docs.aws.amazon.com/AmazonCloudWatchLogs/latest/APIReference/API_DeleteRetentionPolicy.html">DeleteRetentionPolicy</a>. </p>',
    ),
  ),
  v.metadata({ ref: 'Days' }),
)

export type Days = v.InferOutput<typeof DaysSchema>

export const FilterCountSchema = v.pipe(
  v.pipe(v.number(), v.integer()),
  v.metadata({ ref: 'FilterCount' }),
)

export type FilterCount = v.InferOutput<typeof FilterCountSchema>

export const StoredBytesSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(0)),
  v.metadata({ ref: 'StoredBytes' }),
)

export type StoredBytes = v.InferOutput<typeof StoredBytesSchema>

export const DataProtectionStatusSchema = v.pipe(
  v.picklist(['ACTIVATED', 'DELETED', 'ARCHIVED', 'DISABLED']),
  v.metadata({ ref: 'DataProtectionStatus' }),
)

export type DataProtectionStatus = v.InferOutput<typeof DataProtectionStatusSchema>

export const InheritedPropertySchema = v.pipe(
  v.literal('ACCOUNT_DATA_PROTECTION'),
  v.metadata({ ref: 'InheritedProperty' }),
)

export type InheritedProperty = v.InferOutput<typeof InheritedPropertySchema>

export const InheritedPropertiesSchema = v.pipe(
  v.array(InheritedPropertySchema),
  v.metadata({ ref: 'InheritedProperties' }),
)

export type InheritedProperties = v.InferOutput<typeof InheritedPropertiesSchema>

export const LogGroupSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        logGroupName: v.intersect([
          LogGroupNameSchema,
          v.pipe(v.any(), v.description('The name of the log group.')),
        ]),
        creationTime: v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description(
              'The creation time of the log group, expressed as the number of milliseconds after Jan 1, 1970 00:00:00 UTC.',
            ),
          ),
        ]),
        retentionInDays: DaysSchema,
        metricFilterCount: v.intersect([
          FilterCountSchema,
          v.pipe(v.any(), v.description('The number of metric filters.')),
        ]),
        arn: v.intersect([
          ArnSchema,
          v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the log group.')),
        ]),
        storedBytes: v.intersect([
          StoredBytesSchema,
          v.pipe(v.any(), v.description('The number of bytes stored.')),
        ]),
        kmsKeyId: v.intersect([
          KmsKeyIdSchema,
          v.pipe(
            v.any(),
            v.description(
              'The Amazon Resource Name (ARN) of the KMS key to use when encrypting log data.',
            ),
          ),
        ]),
        dataProtectionStatus: v.intersect([
          DataProtectionStatusSchema,
          v.pipe(
            v.any(),
            v.description(
              'Displays whether this log group has a protection policy, or whether it had one in the past. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatchLogs/latest/APIReference/API_PutDataProtectionPolicy.html">PutDataProtectionPolicy</a>.',
            ),
          ),
        ]),
        inheritedProperties: v.intersect([
          InheritedPropertiesSchema,
          v.pipe(
            v.any(),
            v.description(
              'Displays all the properties that this log group has inherited from account-level settings.',
            ),
          ),
        ]),
      }),
    ),
    v.description('Represents a log group.'),
  ),
  v.metadata({ ref: 'LogGroup' }),
)

export type LogGroup = v.InferOutput<typeof LogGroupSchema>

export const LogGroupsSchema = v.pipe(v.array(LogGroupSchema), v.metadata({ ref: 'LogGroups' }))

export type LogGroups = v.InferOutput<typeof LogGroupsSchema>

export const DescribeLogGroupsResponseSchema = v.pipe(
  v.partial(
    v.object({
      logGroups: v.intersect([
        LogGroupsSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The log groups.</p> <p>If the <code>retentionInDays</code> value is not included for a log group, then that log group's events do not expire.</p>",
          ),
        ),
      ]),
      nextToken: NextTokenSchema,
    }),
  ),
  v.metadata({ ref: 'DescribeLogGroupsResponse' }),
)

export type DescribeLogGroupsResponse = v.InferOutput<typeof DescribeLogGroupsResponseSchema>

export const LogGroupNamePatternSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[\.\-_\/#A-Za-z0-9]*/), v.minCodePoints(0), v.maxCodePoints(512)),
  v.metadata({ ref: 'LogGroupNamePattern' }),
)

export type LogGroupNamePattern = v.InferOutput<typeof LogGroupNamePatternSchema>

export const IncludeLinkedAccountsSchema = v.pipe(
  v.boolean(),
  v.metadata({ ref: 'IncludeLinkedAccounts' }),
)

export type IncludeLinkedAccounts = v.InferOutput<typeof IncludeLinkedAccountsSchema>

export const DescribeLogGroupsRequestSchema = v.pipe(
  v.partial(
    v.object({
      accountIdentifiers: v.intersect([
        AccountIdsSchema,
        v.pipe(
          v.any(),
          v.description(
            'When <code>includeLinkedAccounts</code> is set to <code>True</code>, use this parameter to specify the list of accounts to search. You can specify as many as 20 account IDs in the array. ',
          ),
        ),
      ]),
      logGroupNamePrefix: v.intersect([
        LogGroupNameSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The prefix to match.</p> <note> <p> <code>logGroupNamePrefix</code> and <code>logGroupNamePattern</code> are mutually exclusive. Only one of these parameters can be passed. </p> </note>',
          ),
        ),
      ]),
      logGroupNamePattern: v.intersect([
        LogGroupNamePatternSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>If you specify a string for this parameter, the operation returns only log groups that have names that match the string based on a case-sensitive substring search. For example, if you specify <code>Foo</code>, log groups named <code>FooBar</code>, <code>aws/Foo</code>, and <code>GroupFoo</code> would match, but <code>foo</code>, <code>F/o/o</code> and <code>Froo</code> would not match.</p> <p>If you specify <code>logGroupNamePattern</code> in your request, then only <code>arn</code>, <code>creationTime</code>, and <code>logGroupName</code> are included in the response. </p> <note> <p> <code>logGroupNamePattern</code> and <code>logGroupNamePrefix</code> are mutually exclusive. Only one of these parameters can be passed. </p> </note>',
          ),
        ),
      ]),
      nextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'The token for the next set of items to return. (You received this token from a previous call.)',
          ),
        ),
      ]),
      limit: v.intersect([
        DescribeLimitSchema,
        v.pipe(
          v.any(),
          v.description(
            "The maximum number of items returned. If you don't specify a value, the default is up to 50 items.",
          ),
        ),
      ]),
      includeLinkedAccounts: v.intersect([
        IncludeLinkedAccountsSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>If you are using a monitoring account, set this to <code>True</code> to have the operation return log groups in the accounts listed in <code>accountIdentifiers</code>.</p> <p>If this parameter is set to <code>true</code> and <code>accountIdentifiers</code> contains a null value, the operation returns all log groups in the monitoring account and all log groups in all source accounts that are linked to the monitoring account. </p>',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribeLogGroupsRequest' }),
)

export type DescribeLogGroupsRequest = v.InferOutput<typeof DescribeLogGroupsRequestSchema>

export const SequenceTokenSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1)),
  v.metadata({ ref: 'SequenceToken' }),
)

export type SequenceToken = v.InferOutput<typeof SequenceTokenSchema>

export const LogStreamSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        logStreamName: v.intersect([
          LogStreamNameSchema,
          v.pipe(v.any(), v.description('The name of the log stream.')),
        ]),
        creationTime: v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description(
              'The creation time of the stream, expressed as the number of milliseconds after <code>Jan 1, 1970 00:00:00 UTC</code>.',
            ),
          ),
        ]),
        firstEventTimestamp: v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description(
              'The time of the first event, expressed as the number of milliseconds after <code>Jan 1, 1970 00:00:00 UTC</code>.',
            ),
          ),
        ]),
        lastEventTimestamp: v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description(
              'The time of the most recent log event in the log stream in CloudWatch Logs. This number is expressed as the number of milliseconds after <code>Jan 1, 1970 00:00:00 UTC</code>. The <code>lastEventTime</code> value updates on an eventual consistency basis. It typically updates in less than an hour from ingestion, but in rare situations might take longer.',
            ),
          ),
        ]),
        lastIngestionTime: v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description(
              'The ingestion time, expressed as the number of milliseconds after <code>Jan 1, 1970 00:00:00 UTC</code> The <code>lastIngestionTime</code> value updates on an eventual consistency basis. It typically updates in less than an hour after ingestion, but in rare situations might take longer.',
            ),
          ),
        ]),
        uploadSequenceToken: v.intersect([
          SequenceTokenSchema,
          v.pipe(
            v.any(),
            v.description(
              "<p>The sequence token.</p> <important> <p>The sequence token is now ignored in <code>PutLogEvents</code> actions. <code>PutLogEvents</code> actions are always accepted regardless of receiving an invalid sequence token. You don't need to obtain <code>uploadSequenceToken</code> to use a <code>PutLogEvents</code> action.</p> </important>",
            ),
          ),
        ]),
        arn: v.intersect([
          ArnSchema,
          v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the log stream.')),
        ]),
        storedBytes: v.intersect([
          StoredBytesSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The number of bytes stored.</p> <p> <b>Important:</b> As of June 17, 2019, this parameter is no longer supported for log streams, and is always reported as zero. This change applies only to log streams. The <code>storedBytes</code> parameter for log groups is not affected.</p>Starting on June 17, 2019, this parameter will be deprecated for log streams, and will be reported as zero. This change applies only to log streams. The storedBytes parameter for log groups is not affected.',
            ),
            v.metadata({ deprecated: true }),
          ),
        ]),
      }),
    ),
    v.description(
      'Represents a log stream, which is a sequence of log events from a single emitter of logs.',
    ),
  ),
  v.metadata({ ref: 'LogStream' }),
)

export type LogStream = v.InferOutput<typeof LogStreamSchema>

export const LogStreamsSchema = v.pipe(v.array(LogStreamSchema), v.metadata({ ref: 'LogStreams' }))

export type LogStreams = v.InferOutput<typeof LogStreamsSchema>

export const DescribeLogStreamsResponseSchema = v.pipe(
  v.partial(
    v.object({
      logStreams: v.intersect([
        LogStreamsSchema,
        v.pipe(v.any(), v.description('The log streams.')),
      ]),
      nextToken: NextTokenSchema,
    }),
  ),
  v.metadata({ ref: 'DescribeLogStreamsResponse' }),
)

export type DescribeLogStreamsResponse = v.InferOutput<typeof DescribeLogStreamsResponseSchema>

export const OrderBySchema = v.pipe(
  v.picklist(['LogStreamName', 'LastEventTime']),
  v.metadata({ ref: 'OrderBy' }),
)

export type OrderBy = v.InferOutput<typeof OrderBySchema>

export const DescendingSchema = v.pipe(v.boolean(), v.metadata({ ref: 'Descending' }))

export type Descending = v.InferOutput<typeof DescendingSchema>

export const DescribeLogStreamsRequestSchema = v.pipe(
  v.partial(
    v.object({
      logGroupName: v.intersect([
        LogGroupNameSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The name of the log group.</p> <note> <p> You must include either <code>logGroupIdentifier</code> or <code>logGroupName</code>, but not both. </p> </note>',
          ),
        ),
      ]),
      logGroupIdentifier: v.intersect([
        LogGroupIdentifierSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Specify either the name or ARN of the log group to view. If the log group is in a source account and you are using a monitoring account, you must use the log group ARN.</p> <note> <p> You must include either <code>logGroupIdentifier</code> or <code>logGroupName</code>, but not both. </p> </note>',
          ),
        ),
      ]),
      logStreamNamePrefix: v.intersect([
        LogStreamNameSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The prefix to match.</p> <p>If <code>orderBy</code> is <code>LastEventTime</code>, you cannot specify this parameter.</p>',
          ),
        ),
      ]),
      orderBy: v.intersect([
        OrderBySchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>If the value is <code>LogStreamName</code>, the results are ordered by log stream name. If the value is <code>LastEventTime</code>, the results are ordered by the event time. The default value is <code>LogStreamName</code>.</p> <p>If you order the results by event time, you cannot specify the <code>logStreamNamePrefix</code> parameter.</p> <p> <code>lastEventTimestamp</code> represents the time of the most recent log event in the log stream in CloudWatch Logs. This number is expressed as the number of milliseconds after <code>Jan 1, 1970 00:00:00 UTC</code>. <code>lastEventTimestamp</code> updates on an eventual consistency basis. It typically updates in less than an hour from ingestion, but in rare situations might take longer.</p>',
          ),
        ),
      ]),
      descending: v.intersect([
        DescendingSchema,
        v.pipe(
          v.any(),
          v.description(
            'If the value is true, results are returned in descending order. If the value is to false, results are returned in ascending order. The default value is false.',
          ),
        ),
      ]),
      nextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'The token for the next set of items to return. (You received this token from a previous call.)',
          ),
        ),
      ]),
      limit: v.intersect([
        DescribeLimitSchema,
        v.pipe(
          v.any(),
          v.description(
            "The maximum number of items returned. If you don't specify a value, the default is up to 50 items.",
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribeLogStreamsRequest' }),
)

export type DescribeLogStreamsRequest = v.InferOutput<typeof DescribeLogStreamsRequestSchema>

export const FilterPatternSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(1024)),
    v.description(
      'A symbolic description of how CloudWatch Logs should interpret the data in each log event. For example, a log event can contain timestamps, IP addresses, strings, and so on. You use the filter pattern to specify what to look for in the log event message.',
    ),
  ),
  v.metadata({ ref: 'FilterPattern' }),
)

export type FilterPattern = v.InferOutput<typeof FilterPatternSchema>

export const MetricNameSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.regex(/[^:*$]*/), v.maxCodePoints(255)),
    v.description(
      'The name of the CloudWatch metric to which the monitored log information should be published. For example, you might publish to a metric named ErrorCount.',
    ),
  ),
  v.metadata({ ref: 'MetricName' }),
)

export type MetricName = v.InferOutput<typeof MetricNameSchema>

export const MetricNamespaceSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[^:*$]*/), v.maxCodePoints(255)),
  v.metadata({ ref: 'MetricNamespace' }),
)

export type MetricNamespace = v.InferOutput<typeof MetricNamespaceSchema>

export const MetricValueSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.maxCodePoints(100)),
    v.description(
      "The value to publish to the CloudWatch metric. For example, if you're counting the occurrences of a term like <code>Error</code>, the value is <code>1</code> for each occurrence. If you're counting the bytes transferred, the value is the value in the log event.",
    ),
  ),
  v.metadata({ ref: 'MetricValue' }),
)

export type MetricValue = v.InferOutput<typeof MetricValueSchema>

export const DefaultValueSchema = v.pipe(v.number(), v.metadata({ ref: 'DefaultValue' }))

export type DefaultValue = v.InferOutput<typeof DefaultValueSchema>

export const DimensionsValueSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(255)),
  v.metadata({ ref: 'DimensionsValue' }),
)

export type DimensionsValue = v.InferOutput<typeof DimensionsValueSchema>

export const DimensionsSchema = v.pipe(
  v.record(v.string(), DimensionsValueSchema),
  v.metadata({ ref: 'Dimensions' }),
)

export type Dimensions = v.InferOutput<typeof DimensionsSchema>

export const StandardUnitSchema = v.pipe(
  v.picklist([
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
  ]),
  v.metadata({ ref: 'StandardUnit' }),
)

export type StandardUnit = v.InferOutput<typeof StandardUnitSchema>

export const MetricTransformationSchema = v.pipe(
  v.pipe(
    v.object({
      metricName: v.intersect([
        MetricNameSchema,
        v.pipe(v.any(), v.description('The name of the CloudWatch metric.')),
      ]),
      metricNamespace: v.intersect([
        MetricNamespaceSchema,
        v.pipe(
          v.any(),
          v.description(
            'A custom namespace to contain your metric in CloudWatch. Use namespaces to group together metrics that are similar. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/cloudwatch_concepts.html#Namespace">Namespaces</a>.',
          ),
        ),
      ]),
      metricValue: v.intersect([
        MetricValueSchema,
        v.pipe(
          v.any(),
          v.description(
            'The value to publish to the CloudWatch metric when a filter pattern matches a log event.',
          ),
        ),
      ]),
      defaultValue: v.optional(
        v.intersect([
          DefaultValueSchema,
          v.pipe(
            v.any(),
            v.description(
              '(Optional) The value to emit when a filter pattern does not match a log event. This value can be null.',
            ),
          ),
        ]),
      ),
      dimensions: v.optional(
        v.intersect([
          DimensionsSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The fields to use as dimensions for the metric. One metric filter can include as many as three dimensions.</p> <important> <p>Metrics extracted from log events are charged as custom metrics. To prevent unexpected high charges, do not specify high-cardinality fields such as <code>IPAddress</code> or <code>requestID</code> as dimensions. Each different value found for a dimension is treated as a separate metric and accrues charges as a separate custom metric. </p> <p>CloudWatch Logs disables a metric filter if it generates 1000 different name/value pairs for your specified dimensions within a certain amount of time. This helps to prevent accidental high charges.</p> <p>You can also set up a billing alarm to alert you if your charges are higher than expected. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/monitor_estimated_charges_with_cloudwatch.html"> Creating a Billing Alarm to Monitor Your Estimated Amazon Web Services Charges</a>. </p> </important>',
            ),
          ),
        ]),
      ),
      unit: v.optional(
        v.intersect([
          StandardUnitSchema,
          v.pipe(
            v.any(),
            v.description(
              'The unit to assign to the metric. If you omit this, the unit is set as <code>None</code>.',
            ),
          ),
        ]),
      ),
    }),
    v.description(
      'Indicates how to transform ingested log events to metric data in a CloudWatch metric.',
    ),
  ),
  v.metadata({ ref: 'MetricTransformation' }),
)

export type MetricTransformation = v.InferOutput<typeof MetricTransformationSchema>

export const MetricTransformationsSchema = v.pipe(
  v.pipe(v.array(MetricTransformationSchema), v.length(1)),
  v.metadata({ ref: 'MetricTransformations' }),
)

export type MetricTransformations = v.InferOutput<typeof MetricTransformationsSchema>

export const MetricFilterSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        filterName: v.intersect([
          FilterNameSchema,
          v.pipe(v.any(), v.description('The name of the metric filter.')),
        ]),
        filterPattern: FilterPatternSchema,
        metricTransformations: v.intersect([
          MetricTransformationsSchema,
          v.pipe(v.any(), v.description('The metric transformations.')),
        ]),
        creationTime: v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description(
              'The creation time of the metric filter, expressed as the number of milliseconds after <code>Jan 1, 1970 00:00:00 UTC</code>.',
            ),
          ),
        ]),
        logGroupName: v.intersect([
          LogGroupNameSchema,
          v.pipe(v.any(), v.description('The name of the log group.')),
        ]),
      }),
    ),
    v.description(
      'Metric filters express how CloudWatch Logs would extract metric observations from ingested log events and transform them into metric data in a CloudWatch metric.',
    ),
  ),
  v.metadata({ ref: 'MetricFilter' }),
)

export type MetricFilter = v.InferOutput<typeof MetricFilterSchema>

export const MetricFiltersSchema = v.pipe(
  v.array(MetricFilterSchema),
  v.metadata({ ref: 'MetricFilters' }),
)

export type MetricFilters = v.InferOutput<typeof MetricFiltersSchema>

export const DescribeMetricFiltersResponseSchema = v.pipe(
  v.partial(
    v.object({
      metricFilters: v.intersect([
        MetricFiltersSchema,
        v.pipe(v.any(), v.description('The metric filters.')),
      ]),
      nextToken: NextTokenSchema,
    }),
  ),
  v.metadata({ ref: 'DescribeMetricFiltersResponse' }),
)

export type DescribeMetricFiltersResponse = v.InferOutput<
  typeof DescribeMetricFiltersResponseSchema
>

export const DescribeMetricFiltersRequestSchema = v.pipe(
  v.partial(
    v.object({
      logGroupName: v.intersect([
        LogGroupNameSchema,
        v.pipe(v.any(), v.description('The name of the log group.')),
      ]),
      filterNamePrefix: v.intersect([
        FilterNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The prefix to match. CloudWatch Logs uses the value that you set here only if you also include the <code>logGroupName</code> parameter in your request.',
          ),
        ),
      ]),
      nextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'The token for the next set of items to return. (You received this token from a previous call.)',
          ),
        ),
      ]),
      limit: v.intersect([
        DescribeLimitSchema,
        v.pipe(
          v.any(),
          v.description(
            "The maximum number of items returned. If you don't specify a value, the default is up to 50 items.",
          ),
        ),
      ]),
      metricName: v.intersect([
        MetricNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'Filters results to include only those with the specified metric name. If you include this parameter in your request, you must also include the <code>metricNamespace</code> parameter.',
          ),
        ),
      ]),
      metricNamespace: v.intersect([
        MetricNamespaceSchema,
        v.pipe(
          v.any(),
          v.description(
            'Filters results to include only those in the specified namespace. If you include this parameter in your request, you must also include the <code>metricName</code> parameter.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribeMetricFiltersRequest' }),
)

export type DescribeMetricFiltersRequest = v.InferOutput<typeof DescribeMetricFiltersRequestSchema>

export const QueryStringSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(10000)),
  v.metadata({ ref: 'QueryString' }),
)

export type QueryString = v.InferOutput<typeof QueryStringSchema>

export const QueryStatusSchema = v.pipe(
  v.picklist(['Scheduled', 'Running', 'Complete', 'Failed', 'Cancelled', 'Timeout', 'Unknown']),
  v.metadata({ ref: 'QueryStatus' }),
)

export type QueryStatus = v.InferOutput<typeof QueryStatusSchema>

export const QueryInfoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        queryId: v.intersect([
          QueryIdSchema,
          v.pipe(v.any(), v.description('The unique ID number of this query.')),
        ]),
        queryString: v.intersect([
          QueryStringSchema,
          v.pipe(v.any(), v.description('The query string used in this query.')),
        ]),
        status: v.intersect([
          QueryStatusSchema,
          v.pipe(
            v.any(),
            v.description(
              'The status of this query. Possible values are <code>Cancelled</code>, <code>Complete</code>, <code>Failed</code>, <code>Running</code>, <code>Scheduled</code>, and <code>Unknown</code>.',
            ),
          ),
        ]),
        createTime: v.intersect([
          TimestampSchema,
          v.pipe(v.any(), v.description('The date and time that this query was created.')),
        ]),
        logGroupName: v.intersect([
          LogGroupNameSchema,
          v.pipe(v.any(), v.description('The name of the log group scanned by this query.')),
        ]),
      }),
    ),
    v.description(
      'Information about one CloudWatch Logs Insights query that matches the request in a <code>DescribeQueries</code> operation. ',
    ),
  ),
  v.metadata({ ref: 'QueryInfo' }),
)

export type QueryInfo = v.InferOutput<typeof QueryInfoSchema>

export const QueryInfoListSchema = v.pipe(
  v.array(QueryInfoSchema),
  v.metadata({ ref: 'QueryInfoList' }),
)

export type QueryInfoList = v.InferOutput<typeof QueryInfoListSchema>

export const DescribeQueriesResponseSchema = v.pipe(
  v.partial(
    v.object({
      queries: v.intersect([
        QueryInfoListSchema,
        v.pipe(v.any(), v.description('The list of queries that match the request.')),
      ]),
      nextToken: NextTokenSchema,
    }),
  ),
  v.metadata({ ref: 'DescribeQueriesResponse' }),
)

export type DescribeQueriesResponse = v.InferOutput<typeof DescribeQueriesResponseSchema>

export const DescribeQueriesMaxResultsSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000)),
  v.metadata({ ref: 'DescribeQueriesMaxResults' }),
)

export type DescribeQueriesMaxResults = v.InferOutput<typeof DescribeQueriesMaxResultsSchema>

export const DescribeQueriesRequestSchema = v.pipe(
  v.partial(
    v.object({
      logGroupName: v.intersect([
        LogGroupNameSchema,
        v.pipe(
          v.any(),
          v.description('Limits the returned queries to only those for the specified log group.'),
        ),
      ]),
      status: v.intersect([
        QueryStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            'Limits the returned queries to only those that have the specified status. Valid values are <code>Cancelled</code>, <code>Complete</code>, <code>Failed</code>, <code>Running</code>, and <code>Scheduled</code>.',
          ),
        ),
      ]),
      maxResults: v.intersect([
        DescribeQueriesMaxResultsSchema,
        v.pipe(
          v.any(),
          v.description('Limits the number of returned queries to the specified number.'),
        ),
      ]),
      nextToken: NextTokenSchema,
    }),
  ),
  v.metadata({ ref: 'DescribeQueriesRequest' }),
)

export type DescribeQueriesRequest = v.InferOutput<typeof DescribeQueriesRequestSchema>

export const QueryDefinitionNameSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
  v.metadata({ ref: 'QueryDefinitionName' }),
)

export type QueryDefinitionName = v.InferOutput<typeof QueryDefinitionNameSchema>

export const QueryDefinitionStringSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(10000)),
  v.metadata({ ref: 'QueryDefinitionString' }),
)

export type QueryDefinitionString = v.InferOutput<typeof QueryDefinitionStringSchema>

export const LogGroupNamesSchema = v.pipe(
  v.array(LogGroupNameSchema),
  v.metadata({ ref: 'LogGroupNames' }),
)

export type LogGroupNames = v.InferOutput<typeof LogGroupNamesSchema>

export const QueryDefinitionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        queryDefinitionId: v.intersect([
          QueryIdSchema,
          v.pipe(v.any(), v.description('The unique ID of the query definition.')),
        ]),
        name: v.intersect([
          QueryDefinitionNameSchema,
          v.pipe(v.any(), v.description('The name of the query definition.')),
        ]),
        queryString: v.intersect([
          QueryDefinitionStringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The query string to use for this definition. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/CWL_QuerySyntax.html">CloudWatch Logs Insights Query Syntax</a>.',
            ),
          ),
        ]),
        lastModified: v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description('The date that the query definition was most recently modified.'),
          ),
        ]),
        logGroupNames: v.intersect([
          LogGroupNamesSchema,
          v.pipe(
            v.any(),
            v.description(
              'If this query definition contains a list of log groups that it is limited to, that list appears here.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'This structure contains details about a saved CloudWatch Logs Insights query definition.',
    ),
  ),
  v.metadata({ ref: 'QueryDefinition' }),
)

export type QueryDefinition = v.InferOutput<typeof QueryDefinitionSchema>

export const QueryDefinitionListSchema = v.pipe(
  v.array(QueryDefinitionSchema),
  v.metadata({ ref: 'QueryDefinitionList' }),
)

export type QueryDefinitionList = v.InferOutput<typeof QueryDefinitionListSchema>

export const DescribeQueryDefinitionsResponseSchema = v.pipe(
  v.partial(
    v.object({
      queryDefinitions: v.intersect([
        QueryDefinitionListSchema,
        v.pipe(v.any(), v.description('The list of query definitions that match your request.')),
      ]),
      nextToken: NextTokenSchema,
    }),
  ),
  v.metadata({ ref: 'DescribeQueryDefinitionsResponse' }),
)

export type DescribeQueryDefinitionsResponse = v.InferOutput<
  typeof DescribeQueryDefinitionsResponseSchema
>

export const QueryListMaxResultsSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000)),
  v.metadata({ ref: 'QueryListMaxResults' }),
)

export type QueryListMaxResults = v.InferOutput<typeof QueryListMaxResultsSchema>

export const DescribeQueryDefinitionsRequestSchema = v.pipe(
  v.partial(
    v.object({
      queryDefinitionNamePrefix: v.intersect([
        QueryDefinitionNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'Use this parameter to filter your results to only the query definitions that have names that start with the prefix you specify.',
          ),
        ),
      ]),
      maxResults: v.intersect([
        QueryListMaxResultsSchema,
        v.pipe(
          v.any(),
          v.description('Limits the number of returned query definitions to the specified number.'),
        ),
      ]),
      nextToken: NextTokenSchema,
    }),
  ),
  v.metadata({ ref: 'DescribeQueryDefinitionsRequest' }),
)

export type DescribeQueryDefinitionsRequest = v.InferOutput<
  typeof DescribeQueryDefinitionsRequestSchema
>

export const PolicyDocumentSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(5120)),
  v.metadata({ ref: 'PolicyDocument' }),
)

export type PolicyDocument = v.InferOutput<typeof PolicyDocumentSchema>

export const ResourcePolicySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        policyName: v.intersect([
          PolicyNameSchema,
          v.pipe(v.any(), v.description('The name of the resource policy.')),
        ]),
        policyDocument: v.intersect([
          PolicyDocumentSchema,
          v.pipe(v.any(), v.description('The details of the policy.')),
        ]),
        lastUpdatedTime: v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description(
              'Timestamp showing when this policy was last updated, expressed as the number of milliseconds after <code>Jan 1, 1970 00:00:00 UTC</code>.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'A policy enabling one or more entities to put logs to a log group in this account.',
    ),
  ),
  v.metadata({ ref: 'ResourcePolicy' }),
)

export type ResourcePolicy = v.InferOutput<typeof ResourcePolicySchema>

export const ResourcePoliciesSchema = v.pipe(
  v.array(ResourcePolicySchema),
  v.metadata({ ref: 'ResourcePolicies' }),
)

export type ResourcePolicies = v.InferOutput<typeof ResourcePoliciesSchema>

export const DescribeResourcePoliciesResponseSchema = v.pipe(
  v.partial(
    v.object({
      resourcePolicies: v.intersect([
        ResourcePoliciesSchema,
        v.pipe(v.any(), v.description('The resource policies that exist in this account.')),
      ]),
      nextToken: NextTokenSchema,
    }),
  ),
  v.metadata({ ref: 'DescribeResourcePoliciesResponse' }),
)

export type DescribeResourcePoliciesResponse = v.InferOutput<
  typeof DescribeResourcePoliciesResponseSchema
>

export const DescribeResourcePoliciesRequestSchema = v.pipe(
  v.partial(
    v.object({
      nextToken: NextTokenSchema,
      limit: v.intersect([
        DescribeLimitSchema,
        v.pipe(
          v.any(),
          v.description(
            'The maximum number of resource policies to be displayed with one call of this API.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribeResourcePoliciesRequest' }),
)

export type DescribeResourcePoliciesRequest = v.InferOutput<
  typeof DescribeResourcePoliciesRequestSchema
>

export const DestinationArnSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1)),
  v.metadata({ ref: 'DestinationArn' }),
)

export type DestinationArn = v.InferOutput<typeof DestinationArnSchema>

export const DistributionSchema = v.pipe(
  v.pipe(
    v.picklist(['Random', 'ByLogStream']),
    v.description(
      'The method used to distribute log data to the destination, which can be either random or grouped by log stream.',
    ),
  ),
  v.metadata({ ref: 'Distribution' }),
)

export type Distribution = v.InferOutput<typeof DistributionSchema>

export const SubscriptionFilterSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        filterName: v.intersect([
          FilterNameSchema,
          v.pipe(v.any(), v.description('The name of the subscription filter.')),
        ]),
        logGroupName: v.intersect([
          LogGroupNameSchema,
          v.pipe(v.any(), v.description('The name of the log group.')),
        ]),
        filterPattern: FilterPatternSchema,
        destinationArn: v.intersect([
          DestinationArnSchema,
          v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the destination.')),
        ]),
        roleArn: v.intersect([RoleArnSchema, v.pipe(v.any(), v.description('<p/>'))]),
        distribution: DistributionSchema,
        creationTime: v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description(
              'The creation time of the subscription filter, expressed as the number of milliseconds after <code>Jan 1, 1970 00:00:00 UTC</code>.',
            ),
          ),
        ]),
      }),
    ),
    v.description('Represents a subscription filter.'),
  ),
  v.metadata({ ref: 'SubscriptionFilter' }),
)

export type SubscriptionFilter = v.InferOutput<typeof SubscriptionFilterSchema>

export const SubscriptionFiltersSchema = v.pipe(
  v.array(SubscriptionFilterSchema),
  v.metadata({ ref: 'SubscriptionFilters' }),
)

export type SubscriptionFilters = v.InferOutput<typeof SubscriptionFiltersSchema>

export const DescribeSubscriptionFiltersResponseSchema = v.pipe(
  v.partial(
    v.object({
      subscriptionFilters: v.intersect([
        SubscriptionFiltersSchema,
        v.pipe(v.any(), v.description('The subscription filters.')),
      ]),
      nextToken: NextTokenSchema,
    }),
  ),
  v.metadata({ ref: 'DescribeSubscriptionFiltersResponse' }),
)

export type DescribeSubscriptionFiltersResponse = v.InferOutput<
  typeof DescribeSubscriptionFiltersResponseSchema
>

export const DescribeSubscriptionFiltersRequestSchema = v.pipe(
  v.object({
    logGroupName: v.intersect([
      LogGroupNameSchema,
      v.pipe(v.any(), v.description('The name of the log group.')),
    ]),
    filterNamePrefix: v.optional(
      v.intersect([
        FilterNameSchema,
        v.pipe(
          v.any(),
          v.description(
            "The prefix to match. If you don't specify a value, no prefix filter is applied.",
          ),
        ),
      ]),
    ),
    nextToken: v.optional(
      v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'The token for the next set of items to return. (You received this token from a previous call.)',
          ),
        ),
      ]),
    ),
    limit: v.optional(
      v.intersect([
        DescribeLimitSchema,
        v.pipe(
          v.any(),
          v.description(
            "The maximum number of items returned. If you don't specify a value, the default is up to 50 items.",
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'DescribeSubscriptionFiltersRequest' }),
)

export type DescribeSubscriptionFiltersRequest = v.InferOutput<
  typeof DescribeSubscriptionFiltersRequestSchema
>

export const DisassociateKmsKeyRequestSchema = v.pipe(
  v.partial(
    v.object({
      logGroupName: v.intersect([
        LogGroupNameSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The name of the log group.</p> <p>In your <code>DisassociateKmsKey</code> operation, you must specify either the <code>resourceIdentifier</code> parameter or the <code>logGroup</code> parameter, but you can't specify both.</p>",
          ),
        ),
      ]),
      resourceIdentifier: v.intersect([
        ResourceIdentifierSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Specifies the target for this operation. You must specify one of the following:</p> <ul> <li> <p>Specify the ARN of a log group to stop having CloudWatch Logs use the KMS key to encrypt log events that are ingested and stored by that log group. After you run this operation, CloudWatch Logs encrypts ingested log events with the default CloudWatch Logs method. The log group ARN must be in the following format. Replace <i>REGION</i> and <i>ACCOUNT_ID</i> with your Region and account ID.</p> <p> <code>arn:aws:logs:<i>REGION</i>:<i>ACCOUNT_ID</i>:log-group:<i>LOG_GROUP_NAME</i> </code> </p> </li> <li> <p>Specify the following ARN to stop using this key to encrypt the results of future <a href="https://docs.aws.amazon.com/AmazonCloudWatchLogs/latest/APIReference/API_StartQuery.html">StartQuery</a> operations in this account. Replace <i>REGION</i> and <i>ACCOUNT_ID</i> with your Region and account ID.</p> <p> <code>arn:aws:logs:<i>REGION</i>:<i>ACCOUNT_ID</i>:query-result:*</code> </p> </li> </ul> <p>In your <code>DisssociateKmsKey</code> operation, you must specify either the <code>resourceIdentifier</code> parameter or the <code>logGroup</code> parameter, but you can\'t specify both.</p>',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'DisassociateKmsKeyRequest' }),
)

export type DisassociateKmsKeyRequest = v.InferOutput<typeof DisassociateKmsKeyRequestSchema>

export const EventMessageSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1)),
  v.metadata({ ref: 'EventMessage' }),
)

export type EventMessage = v.InferOutput<typeof EventMessageSchema>

export const EventIdSchema = v.pipe(v.string(), v.metadata({ ref: 'EventId' }))

export type EventId = v.InferOutput<typeof EventIdSchema>

export const FilteredLogEventSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        logStreamName: v.intersect([
          LogStreamNameSchema,
          v.pipe(v.any(), v.description('The name of the log stream to which this event belongs.')),
        ]),
        timestamp: v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description(
              'The time the event occurred, expressed as the number of milliseconds after <code>Jan 1, 1970 00:00:00 UTC</code>.',
            ),
          ),
        ]),
        message: v.intersect([
          EventMessageSchema,
          v.pipe(v.any(), v.description('The data contained in the log event.')),
        ]),
        ingestionTime: v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description(
              'The time the event was ingested, expressed as the number of milliseconds after <code>Jan 1, 1970 00:00:00 UTC</code>.',
            ),
          ),
        ]),
        eventId: v.intersect([
          EventIdSchema,
          v.pipe(v.any(), v.description('The ID of the event.')),
        ]),
      }),
    ),
    v.description('Represents a matched event.'),
  ),
  v.metadata({ ref: 'FilteredLogEvent' }),
)

export type FilteredLogEvent = v.InferOutput<typeof FilteredLogEventSchema>

export const FilteredLogEventsSchema = v.pipe(
  v.array(FilteredLogEventSchema),
  v.metadata({ ref: 'FilteredLogEvents' }),
)

export type FilteredLogEvents = v.InferOutput<typeof FilteredLogEventsSchema>

export const LogStreamSearchedCompletelySchema = v.pipe(
  v.boolean(),
  v.metadata({ ref: 'LogStreamSearchedCompletely' }),
)

export type LogStreamSearchedCompletely = v.InferOutput<typeof LogStreamSearchedCompletelySchema>

export const SearchedLogStreamSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        logStreamName: v.intersect([
          LogStreamNameSchema,
          v.pipe(v.any(), v.description('The name of the log stream.')),
        ]),
        searchedCompletely: v.intersect([
          LogStreamSearchedCompletelySchema,
          v.pipe(
            v.any(),
            v.description('Indicates whether all the events in this log stream were searched.'),
          ),
        ]),
      }),
    ),
    v.description('Represents the search status of a log stream.'),
  ),
  v.metadata({ ref: 'SearchedLogStream' }),
)

export type SearchedLogStream = v.InferOutput<typeof SearchedLogStreamSchema>

export const SearchedLogStreamsSchema = v.pipe(
  v.array(SearchedLogStreamSchema),
  v.metadata({ ref: 'SearchedLogStreams' }),
)

export type SearchedLogStreams = v.InferOutput<typeof SearchedLogStreamsSchema>

export const FilterLogEventsResponseSchema = v.pipe(
  v.partial(
    v.object({
      events: v.intersect([
        FilteredLogEventsSchema,
        v.pipe(v.any(), v.description('The matched events.')),
      ]),
      searchedLogStreams: v.intersect([
        SearchedLogStreamsSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p> <b>Important</b> As of May 15, 2020, this parameter is no longer supported. This parameter returns an empty list.</p> <p>Indicates which log streams have been searched and whether each has been searched completely.</p>',
          ),
        ),
      ]),
      nextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'The token to use when requesting the next set of items. The token expires after 24 hours.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'FilterLogEventsResponse' }),
)

export type FilterLogEventsResponse = v.InferOutput<typeof FilterLogEventsResponseSchema>

export const InputLogStreamNamesSchema = v.pipe(
  v.pipe(v.array(LogStreamNameSchema), v.minLength(1), v.maxLength(100)),
  v.metadata({ ref: 'InputLogStreamNames' }),
)

export type InputLogStreamNames = v.InferOutput<typeof InputLogStreamNamesSchema>

export const EventsLimitSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(10000)),
  v.metadata({ ref: 'EventsLimit' }),
)

export type EventsLimit = v.InferOutput<typeof EventsLimitSchema>

export const InterleavedSchema = v.pipe(v.boolean(), v.metadata({ ref: 'Interleaved' }))

export type Interleaved = v.InferOutput<typeof InterleavedSchema>

export const UnmaskSchema = v.pipe(v.boolean(), v.metadata({ ref: 'Unmask' }))

export type Unmask = v.InferOutput<typeof UnmaskSchema>

export const FilterLogEventsRequestSchema = v.pipe(
  v.partial(
    v.object({
      logGroupName: v.intersect([
        LogGroupNameSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The name of the log group to search.</p> <note> <p> You must include either <code>logGroupIdentifier</code> or <code>logGroupName</code>, but not both. </p> </note>',
          ),
        ),
      ]),
      logGroupIdentifier: v.intersect([
        LogGroupIdentifierSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Specify either the name or ARN of the log group to view log events from. If the log group is in a source account and you are using a monitoring account, you must use the log group ARN.</p> <note> <p> You must include either <code>logGroupIdentifier</code> or <code>logGroupName</code>, but not both. </p> </note>',
          ),
        ),
      ]),
      logStreamNames: v.intersect([
        InputLogStreamNamesSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Filters the results to only logs from the log streams in this list.</p> <p>If you specify a value for both <code>logStreamNamePrefix</code> and <code>logStreamNames</code>, the action returns an <code>InvalidParameterException</code> error.</p>',
          ),
        ),
      ]),
      logStreamNamePrefix: v.intersect([
        LogStreamNameSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Filters the results to include only events from log streams that have names starting with this prefix.</p> <p>If you specify a value for both <code>logStreamNamePrefix</code> and <code>logStreamNames</code>, but the value for <code>logStreamNamePrefix</code> does not match any log stream names specified in <code>logStreamNames</code>, the action returns an <code>InvalidParameterException</code> error.</p>',
          ),
        ),
      ]),
      startTime: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            'The start of the time range, expressed as the number of milliseconds after <code>Jan 1, 1970 00:00:00 UTC</code>. Events with a timestamp before this time are not returned.',
          ),
        ),
      ]),
      endTime: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            'The end of the time range, expressed as the number of milliseconds after <code>Jan 1, 1970 00:00:00 UTC</code>. Events with a timestamp later than this time are not returned.',
          ),
        ),
      ]),
      filterPattern: v.intersect([
        FilterPatternSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The filter pattern to use. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/FilterAndPatternSyntax.html">Filter and Pattern Syntax</a>.</p> <p>If not provided, all the events are matched.</p>',
          ),
        ),
      ]),
      nextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'The token for the next set of events to return. (You received this token from a previous call.)',
          ),
        ),
      ]),
      limit: v.intersect([
        EventsLimitSchema,
        v.pipe(
          v.any(),
          v.description('The maximum number of events to return. The default is 10,000 events.'),
        ),
      ]),
      interleaved: v.intersect([
        InterleavedSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>If the value is true, the operation attempts to provide responses that contain events from multiple log streams within the log group, interleaved in a single response. If the value is false, all the matched log events in the first log stream are searched first, then those in the next log stream, and so on.</p> <p> <b>Important</b> As of June 17, 2019, this parameter is ignored and the value is assumed to be true. The response from this operation always interleaves events from multiple log streams within a log group.</p>Starting on June 17, 2019, this parameter will be ignored and the value will be assumed to be true. The response from this operation will always interleave events from multiple log streams within a log group.',
          ),
          v.metadata({ deprecated: true }),
        ),
      ]),
      unmask: v.intersect([
        UnmaskSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Specify <code>true</code> to display the log event fields with all sensitive data unmasked and visible. The default is <code>false</code>.</p> <p>To use this operation with this parameter, you must be signed into an account with the <code>logs:Unmask</code> permission.</p>',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'FilterLogEventsRequest' }),
)

export type FilterLogEventsRequest = v.InferOutput<typeof FilterLogEventsRequestSchema>

export const DataProtectionPolicyDocumentSchema = v.pipe(
  v.string(),
  v.metadata({ ref: 'DataProtectionPolicyDocument' }),
)

export type DataProtectionPolicyDocument = v.InferOutput<typeof DataProtectionPolicyDocumentSchema>

export const GetDataProtectionPolicyResponseSchema = v.pipe(
  v.partial(
    v.object({
      logGroupIdentifier: v.intersect([
        LogGroupIdentifierSchema,
        v.pipe(
          v.any(),
          v.description('The log group name or ARN that you specified in your request.'),
        ),
      ]),
      policyDocument: v.intersect([
        DataProtectionPolicyDocumentSchema,
        v.pipe(v.any(), v.description('The data protection policy document for this log group.')),
      ]),
      lastUpdatedTime: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description('The date and time that this policy was most recently updated.'),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetDataProtectionPolicyResponse' }),
)

export type GetDataProtectionPolicyResponse = v.InferOutput<
  typeof GetDataProtectionPolicyResponseSchema
>

export const GetDataProtectionPolicyRequestSchema = v.pipe(
  v.object({
    logGroupIdentifier: v.intersect([
      LogGroupIdentifierSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name or ARN of the log group that contains the data protection policy that you want to see.',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'GetDataProtectionPolicyRequest' }),
)

export type GetDataProtectionPolicyRequest = v.InferOutput<
  typeof GetDataProtectionPolicyRequestSchema
>

export const OutputLogEventSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        timestamp: v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description(
              'The time the event occurred, expressed as the number of milliseconds after <code>Jan 1, 1970 00:00:00 UTC</code>.',
            ),
          ),
        ]),
        message: v.intersect([
          EventMessageSchema,
          v.pipe(v.any(), v.description('The data contained in the log event.')),
        ]),
        ingestionTime: v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description(
              'The time the event was ingested, expressed as the number of milliseconds after <code>Jan 1, 1970 00:00:00 UTC</code>.',
            ),
          ),
        ]),
      }),
    ),
    v.description('Represents a log event.'),
  ),
  v.metadata({ ref: 'OutputLogEvent' }),
)

export type OutputLogEvent = v.InferOutput<typeof OutputLogEventSchema>

export const OutputLogEventsSchema = v.pipe(
  v.array(OutputLogEventSchema),
  v.metadata({ ref: 'OutputLogEvents' }),
)

export type OutputLogEvents = v.InferOutput<typeof OutputLogEventsSchema>

export const GetLogEventsResponseSchema = v.pipe(
  v.partial(
    v.object({
      events: v.intersect([OutputLogEventsSchema, v.pipe(v.any(), v.description('The events.'))]),
      nextForwardToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'The token for the next set of items in the forward direction. The token expires after 24 hours. If you have reached the end of the stream, it returns the same token you passed in.',
          ),
        ),
      ]),
      nextBackwardToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'The token for the next set of items in the backward direction. The token expires after 24 hours. This token is not null. If you have reached the end of the stream, it returns the same token you passed in.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetLogEventsResponse' }),
)

export type GetLogEventsResponse = v.InferOutput<typeof GetLogEventsResponseSchema>

export const StartFromHeadSchema = v.pipe(v.boolean(), v.metadata({ ref: 'StartFromHead' }))

export type StartFromHead = v.InferOutput<typeof StartFromHeadSchema>

export const GetLogEventsRequestSchema = v.pipe(
  v.object({
    logGroupName: v.optional(
      v.intersect([
        LogGroupNameSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The name of the log group.</p> <note> <p> You must include either <code>logGroupIdentifier</code> or <code>logGroupName</code>, but not both. </p> </note>',
          ),
        ),
      ]),
    ),
    logGroupIdentifier: v.optional(
      v.intersect([
        LogGroupIdentifierSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Specify either the name or ARN of the log group to view events from. If the log group is in a source account and you are using a monitoring account, you must use the log group ARN.</p> <note> <p> You must include either <code>logGroupIdentifier</code> or <code>logGroupName</code>, but not both. </p> </note>',
          ),
        ),
      ]),
    ),
    logStreamName: v.intersect([
      LogStreamNameSchema,
      v.pipe(v.any(), v.description('The name of the log stream.')),
    ]),
    startTime: v.optional(
      v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            'The start of the time range, expressed as the number of milliseconds after <code>Jan 1, 1970 00:00:00 UTC</code>. Events with a timestamp equal to this time or later than this time are included. Events with a timestamp earlier than this time are not included.',
          ),
        ),
      ]),
    ),
    endTime: v.optional(
      v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            'The end of the time range, expressed as the number of milliseconds after <code>Jan 1, 1970 00:00:00 UTC</code>. Events with a timestamp equal to or later than this time are not included.',
          ),
        ),
      ]),
    ),
    nextToken: v.optional(
      v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'The token for the next set of items to return. (You received this token from a previous call.)',
          ),
        ),
      ]),
    ),
    limit: v.optional(
      v.intersect([
        EventsLimitSchema,
        v.pipe(
          v.any(),
          v.description(
            "The maximum number of log events returned. If you don't specify a limit, the default is as many log events as can fit in a response size of 1 MB (up to 10,000 log events).",
          ),
        ),
      ]),
    ),
    startFromHead: v.optional(
      v.intersect([
        StartFromHeadSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>If the value is true, the earliest log events are returned first. If the value is false, the latest log events are returned first. The default value is false.</p> <p>If you are using a previous <code>nextForwardToken</code> value as the <code>nextToken</code> in this operation, you must specify <code>true</code> for <code>startFromHead</code>.</p>',
          ),
        ),
      ]),
    ),
    unmask: v.optional(
      v.intersect([
        UnmaskSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Specify <code>true</code> to display the log event fields with all sensitive data unmasked and visible. The default is <code>false</code>.</p> <p>To use this operation with this parameter, you must be signed into an account with the <code>logs:Unmask</code> permission.</p>',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'GetLogEventsRequest' }),
)

export type GetLogEventsRequest = v.InferOutput<typeof GetLogEventsRequestSchema>

export const FieldSchema = v.pipe(v.string(), v.metadata({ ref: 'Field' }))

export type Field = v.InferOutput<typeof FieldSchema>

export const PercentageSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(100)),
  v.metadata({ ref: 'Percentage' }),
)

export type Percentage = v.InferOutput<typeof PercentageSchema>

export const LogGroupFieldSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        name: v.intersect([
          FieldSchema,
          v.pipe(v.any(), v.description('The name of a log field.')),
        ]),
        percent: v.intersect([
          PercentageSchema,
          v.pipe(
            v.any(),
            v.description('The percentage of log events queried that contained the field.'),
          ),
        ]),
      }),
    ),
    v.description(
      'The fields contained in log events found by a <code>GetLogGroupFields</code> operation, along with the percentage of queried log events in which each field appears.',
    ),
  ),
  v.metadata({ ref: 'LogGroupField' }),
)

export type LogGroupField = v.InferOutput<typeof LogGroupFieldSchema>

export const LogGroupFieldListSchema = v.pipe(
  v.array(LogGroupFieldSchema),
  v.metadata({ ref: 'LogGroupFieldList' }),
)

export type LogGroupFieldList = v.InferOutput<typeof LogGroupFieldListSchema>

export const GetLogGroupFieldsResponseSchema = v.pipe(
  v.partial(
    v.object({
      logGroupFields: v.intersect([
        LogGroupFieldListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The array of fields found in the query. Each object in the array contains the name of the field, along with the percentage of time it appeared in the log events that were queried.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetLogGroupFieldsResponse' }),
)

export type GetLogGroupFieldsResponse = v.InferOutput<typeof GetLogGroupFieldsResponseSchema>

export const GetLogGroupFieldsRequestSchema = v.pipe(
  v.partial(
    v.object({
      logGroupName: v.intersect([
        LogGroupNameSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The name of the log group to search.</p> <note> <p> You must include either <code>logGroupIdentifier</code> or <code>logGroupName</code>, but not both. </p> </note>',
          ),
        ),
      ]),
      time: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The time to set as the center of the query. If you specify <code>time</code>, the 8 minutes before and 8 minutes after this time are searched. If you omit <code>time</code>, the most recent 15 minutes up to the current time are searched.</p> <p>The <code>time</code> value is specified as epoch time, which is the number of seconds since <code>January 1, 1970, 00:00:00 UTC</code>.</p>',
          ),
        ),
      ]),
      logGroupIdentifier: v.intersect([
        LogGroupIdentifierSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Specify either the name or ARN of the log group to view. If the log group is in a source account and you are using a monitoring account, you must specify the ARN.</p> <note> <p> You must include either <code>logGroupIdentifier</code> or <code>logGroupName</code>, but not both. </p> </note>',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetLogGroupFieldsRequest' }),
)

export type GetLogGroupFieldsRequest = v.InferOutput<typeof GetLogGroupFieldsRequestSchema>

export const ValueSchema = v.pipe(v.string(), v.metadata({ ref: 'Value' }))

export type Value = v.InferOutput<typeof ValueSchema>

export const LogRecordSchema = v.pipe(
  v.record(v.string(), ValueSchema),
  v.metadata({ ref: 'LogRecord' }),
)

export type LogRecord = v.InferOutput<typeof LogRecordSchema>

export const GetLogRecordResponseSchema = v.pipe(
  v.partial(
    v.object({
      logRecord: v.intersect([
        LogRecordSchema,
        v.pipe(v.any(), v.description('The requested log event, as a JSON string.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetLogRecordResponse' }),
)

export type GetLogRecordResponse = v.InferOutput<typeof GetLogRecordResponseSchema>

export const LogRecordPointerSchema = v.pipe(v.string(), v.metadata({ ref: 'LogRecordPointer' }))

export type LogRecordPointer = v.InferOutput<typeof LogRecordPointerSchema>

export const GetLogRecordRequestSchema = v.pipe(
  v.object({
    logRecordPointer: v.intersect([
      LogRecordPointerSchema,
      v.pipe(
        v.any(),
        v.description(
          'The pointer corresponding to the log event record you want to retrieve. You get this from the response of a <code>GetQueryResults</code> operation. In that response, the value of the <code>@ptr</code> field for a log event is the value to use as <code>logRecordPointer</code> to retrieve that complete log event record.',
        ),
      ),
    ]),
    unmask: v.optional(
      v.intersect([
        UnmaskSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Specify <code>true</code> to display the log event fields with all sensitive data unmasked and visible. The default is <code>false</code>.</p> <p>To use this operation with this parameter, you must be signed into an account with the <code>logs:Unmask</code> permission.</p>',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'GetLogRecordRequest' }),
)

export type GetLogRecordRequest = v.InferOutput<typeof GetLogRecordRequestSchema>

export const ResultFieldSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        field: v.intersect([FieldSchema, v.pipe(v.any(), v.description('The log event field.'))]),
        value: v.intersect([
          ValueSchema,
          v.pipe(v.any(), v.description('The value of this field.')),
        ]),
      }),
    ),
    v.description(
      '<p>Contains one field from one log event returned by a CloudWatch Logs Insights query, along with the value of that field.</p> <p>For more information about the fields that are generated by CloudWatch logs, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/CWL_AnalyzeLogData-discoverable-fields.html">Supported Logs and Discovered Fields</a>.</p>',
    ),
  ),
  v.metadata({ ref: 'ResultField' }),
)

export type ResultField = v.InferOutput<typeof ResultFieldSchema>

export const ResultRowsSchema = v.pipe(
  v.array(ResultFieldSchema),
  v.metadata({ ref: 'ResultRows' }),
)

export type ResultRows = v.InferOutput<typeof ResultRowsSchema>

export const QueryResultsSchema = v.pipe(
  v.array(ResultRowsSchema),
  v.metadata({ ref: 'QueryResults' }),
)

export type QueryResults = v.InferOutput<typeof QueryResultsSchema>

export const StatsValueSchema = v.pipe(v.number(), v.metadata({ ref: 'StatsValue' }))

export type StatsValue = v.InferOutput<typeof StatsValueSchema>

export const QueryStatisticsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        recordsMatched: v.intersect([
          StatsValueSchema,
          v.pipe(v.any(), v.description('The number of log events that matched the query string.')),
        ]),
        recordsScanned: v.intersect([
          StatsValueSchema,
          v.pipe(
            v.any(),
            v.description('The total number of log events scanned during the query.'),
          ),
        ]),
        bytesScanned: v.intersect([
          StatsValueSchema,
          v.pipe(
            v.any(),
            v.description('The total number of bytes in the log events scanned during the query.'),
          ),
        ]),
      }),
    ),
    v.description(
      'Contains the number of log events scanned by the query, the number of log events that matched the query criteria, and the total number of bytes in the log events that were scanned.',
    ),
  ),
  v.metadata({ ref: 'QueryStatistics' }),
)

export type QueryStatistics = v.InferOutput<typeof QueryStatisticsSchema>

export const EncryptionKeySchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(256)),
  v.metadata({ ref: 'EncryptionKey' }),
)

export type EncryptionKey = v.InferOutput<typeof EncryptionKeySchema>

export const GetQueryResultsResponseSchema = v.pipe(
  v.partial(
    v.object({
      results: v.intersect([
        QueryResultsSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The log events that matched the query criteria during the most recent time it ran.</p> <p>The <code>results</code> value is an array of arrays. Each log event is one object in the top-level array. Each of these log event objects is an array of <code>field</code>/<code>value</code> pairs.</p>',
          ),
        ),
      ]),
      statistics: v.intersect([
        QueryStatisticsSchema,
        v.pipe(
          v.any(),
          v.description(
            'Includes the number of log events scanned by the query, the number of log events that matched the query criteria, and the total number of bytes in the scanned log events. These values reflect the full raw results of the query.',
          ),
        ),
      ]),
      status: v.intersect([
        QueryStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The status of the most recent running of the query. Possible values are <code>Cancelled</code>, <code>Complete</code>, <code>Failed</code>, <code>Running</code>, <code>Scheduled</code>, <code>Timeout</code>, and <code>Unknown</code>.</p> <p>Queries time out after 60 minutes of runtime. To avoid having your queries time out, reduce the time range being searched or partition your query into a number of queries.</p>',
          ),
        ),
      ]),
      encryptionKey: v.intersect([
        EncryptionKeySchema,
        v.pipe(
          v.any(),
          v.description(
            'If you associated an KMS key with the CloudWatch Logs Insights query results in this account, this field displays the ARN of the key that\'s used to encrypt the query results when <a href="https://docs.aws.amazon.com/AmazonCloudWatchLogs/latest/APIReference/API_StartQuery.html">StartQuery</a> stores them.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetQueryResultsResponse' }),
)

export type GetQueryResultsResponse = v.InferOutput<typeof GetQueryResultsResponseSchema>

export const GetQueryResultsRequestSchema = v.pipe(
  v.object({
    queryId: v.intersect([
      QueryIdSchema,
      v.pipe(v.any(), v.description('The ID number of the query.')),
    ]),
  }),
  v.metadata({ ref: 'GetQueryResultsRequest' }),
)

export type GetQueryResultsRequest = v.InferOutput<typeof GetQueryResultsRequestSchema>

export const ListTagsForResourceResponseSchema = v.pipe(
  v.partial(
    v.object({
      tags: v.intersect([
        TagsSchema,
        v.pipe(
          v.any(),
          v.description('The list of tags associated with the requested resource.&gt;'),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListTagsForResourceResponse' }),
)

export type ListTagsForResourceResponse = v.InferOutput<typeof ListTagsForResourceResponseSchema>

export const AmazonResourceNameSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[\w+=\/:,.@-]*/), v.minCodePoints(1), v.maxCodePoints(1011)),
  v.metadata({ ref: 'AmazonResourceName' }),
)

export type AmazonResourceName = v.InferOutput<typeof AmazonResourceNameSchema>

export const ListTagsForResourceRequestSchema = v.pipe(
  v.object({
    resourceArn: v.intersect([
      AmazonResourceNameSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The ARN of the resource that you want to view tags for.</p> <p>The ARN format of a log group is <code>arn:aws:logs:<i>Region</i>:<i>account-id</i>:log-group:<i>log-group-name</i> </code> </p> <p>The ARN format of a destination is <code>arn:aws:logs:<i>Region</i>:<i>account-id</i>:destination:<i>destination-name</i> </code> </p> <p>For more information about ARN format, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/iam-access-control-overview-cwl.html">CloudWatch Logs resources and operations</a>.</p>',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'ListTagsForResourceRequest' }),
)

export type ListTagsForResourceRequest = v.InferOutput<typeof ListTagsForResourceRequestSchema>

export const ListTagsLogGroupResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        tags: v.intersect([
          TagsSchema,
          v.pipe(v.any(), v.description('The tags for the log group.')),
        ]),
      }),
    ),
    v.description(
      'Please use the generic tagging API model ListTagsForResourceRequest and ListTagsForResourceResponse',
    ),
    v.metadata({ deprecated: true }),
  ),
  v.metadata({ ref: 'ListTagsLogGroupResponse' }),
)

export type ListTagsLogGroupResponse = v.InferOutput<typeof ListTagsLogGroupResponseSchema>

export const ListTagsLogGroupRequestSchema = v.pipe(
  v.pipe(
    v.object({
      logGroupName: v.intersect([
        LogGroupNameSchema,
        v.pipe(v.any(), v.description('The name of the log group.')),
      ]),
    }),
    v.description(
      'Please use the generic tagging API model ListTagsForResourceRequest and ListTagsForResourceResponse',
    ),
    v.metadata({ deprecated: true }),
  ),
  v.metadata({ ref: 'ListTagsLogGroupRequest' }),
)

export type ListTagsLogGroupRequest = v.InferOutput<typeof ListTagsLogGroupRequestSchema>

export const PutAccountPolicyResponseSchema = v.pipe(
  v.partial(
    v.object({
      accountPolicy: v.intersect([
        AccountPolicySchema,
        v.pipe(v.any(), v.description('The account policy that you created.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'PutAccountPolicyResponse' }),
)

export type PutAccountPolicyResponse = v.InferOutput<typeof PutAccountPolicyResponseSchema>

export const PutAccountPolicyRequestSchema = v.pipe(
  v.object({
    policyName: v.intersect([
      PolicyNameSchema,
      v.pipe(
        v.any(),
        v.description('A name for the policy. This must be unique within the account.'),
      ),
    ]),
    policyDocument: v.intersect([
      AccountPolicyDocumentSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Specify the data protection policy, in JSON.</p> <p>This policy must include two JSON blocks:</p> <ul> <li> <p>The first block must include both a <code>DataIdentifer</code> array and an <code>Operation</code> property with an <code>Audit</code> action. The <code>DataIdentifer</code> array lists the types of sensitive data that you want to mask. For more information about the available options, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/mask-sensitive-log-data-types.html">Types of data that you can mask</a>.</p> <p>The <code>Operation</code> property with an <code>Audit</code> action is required to find the sensitive data terms. This <code>Audit</code> action must contain a <code>FindingsDestination</code> object. You can optionally use that <code>FindingsDestination</code> object to list one or more destinations to send audit findings to. If you specify destinations such as log groups, Kinesis Data Firehose streams, and S3 buckets, they must already exist.</p> </li> <li> <p>The second block must include both a <code>DataIdentifer</code> array and an <code>Operation</code> property with an <code>Deidentify</code> action. The <code>DataIdentifer</code> array must exactly match the <code>DataIdentifer</code> array in the first block of the policy.</p> <p>The <code>Operation</code> property with the <code>Deidentify</code> action is what actually masks the data, and it must contain the <code> "MaskConfig": {}</code> object. The <code> "MaskConfig": {}</code> object must be empty.</p> </li> </ul> <p>For an example data protection policy, see the <b>Examples</b> section on this page.</p> <important> <p>The contents of the two <code>DataIdentifer</code> arrays must match exactly.</p> </important> <p>In addition to the two JSON blocks, the <code>policyDocument</code> can also include <code>Name</code>, <code>Description</code>, and <code>Version</code> fields. The <code>Name</code> is different than the operation\'s <code>policyName</code> parameter, and is used as a dimension when CloudWatch Logs reports audit findings metrics to CloudWatch.</p> <p>The JSON specified in <code>policyDocument</code> can be up to 30,720 characters.</p>',
        ),
      ),
    ]),
    policyType: v.intersect([
      PolicyTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'Currently the only valid value for this parameter is <code>DATA_PROTECTION_POLICY</code>.',
        ),
      ),
    ]),
    scope: v.optional(
      v.intersect([
        ScopeSchema,
        v.pipe(
          v.any(),
          v.description(
            'Currently the only valid value for this parameter is <code>ALL</code>, which specifies that the data protection policy applies to all log groups in the account. If you omit this parameter, the default of <code>ALL</code> is used.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'PutAccountPolicyRequest' }),
)

export type PutAccountPolicyRequest = v.InferOutput<typeof PutAccountPolicyRequestSchema>

export const PutDataProtectionPolicyResponseSchema = v.pipe(
  v.partial(
    v.object({
      logGroupIdentifier: v.intersect([
        LogGroupIdentifierSchema,
        v.pipe(
          v.any(),
          v.description('The log group name or ARN that you specified in your request.'),
        ),
      ]),
      policyDocument: v.intersect([
        DataProtectionPolicyDocumentSchema,
        v.pipe(v.any(), v.description('The data protection policy used for this log group.')),
      ]),
      lastUpdatedTime: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description('The date and time that this policy was most recently updated.'),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'PutDataProtectionPolicyResponse' }),
)

export type PutDataProtectionPolicyResponse = v.InferOutput<
  typeof PutDataProtectionPolicyResponseSchema
>

export const PutDataProtectionPolicyRequestSchema = v.pipe(
  v.object({
    logGroupIdentifier: v.intersect([
      LogGroupIdentifierSchema,
      v.pipe(v.any(), v.description('Specify either the log group name or log group ARN.')),
    ]),
    policyDocument: v.intersect([
      DataProtectionPolicyDocumentSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Specify the data protection policy, in JSON.</p> <p>This policy must include two JSON blocks:</p> <ul> <li> <p>The first block must include both a <code>DataIdentifer</code> array and an <code>Operation</code> property with an <code>Audit</code> action. The <code>DataIdentifer</code> array lists the types of sensitive data that you want to mask. For more information about the available options, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/mask-sensitive-log-data-types.html">Types of data that you can mask</a>.</p> <p>The <code>Operation</code> property with an <code>Audit</code> action is required to find the sensitive data terms. This <code>Audit</code> action must contain a <code>FindingsDestination</code> object. You can optionally use that <code>FindingsDestination</code> object to list one or more destinations to send audit findings to. If you specify destinations such as log groups, Kinesis Data Firehose streams, and S3 buckets, they must already exist.</p> </li> <li> <p>The second block must include both a <code>DataIdentifer</code> array and an <code>Operation</code> property with an <code>Deidentify</code> action. The <code>DataIdentifer</code> array must exactly match the <code>DataIdentifer</code> array in the first block of the policy.</p> <p>The <code>Operation</code> property with the <code>Deidentify</code> action is what actually masks the data, and it must contain the <code> "MaskConfig": {}</code> object. The <code> "MaskConfig": {}</code> object must be empty.</p> </li> </ul> <p>For an example data protection policy, see the <b>Examples</b> section on this page.</p> <important> <p>The contents of the two <code>DataIdentifer</code> arrays must match exactly.</p> </important> <p>In addition to the two JSON blocks, the <code>policyDocument</code> can also include <code>Name</code>, <code>Description</code>, and <code>Version</code> fields. The <code>Name</code> is used as a dimension when CloudWatch Logs reports audit findings metrics to CloudWatch.</p> <p>The JSON specified in <code>policyDocument</code> can be up to 30,720 characters.</p>',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'PutDataProtectionPolicyRequest' }),
)

export type PutDataProtectionPolicyRequest = v.InferOutput<
  typeof PutDataProtectionPolicyRequestSchema
>

export const PutDestinationResponseSchema = v.pipe(
  v.partial(
    v.object({
      destination: v.intersect([
        DestinationSchema,
        v.pipe(v.any(), v.description('The destination.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'PutDestinationResponse' }),
)

export type PutDestinationResponse = v.InferOutput<typeof PutDestinationResponseSchema>

export const PutDestinationRequestSchema = v.pipe(
  v.object({
    destinationName: v.intersect([
      DestinationNameSchema,
      v.pipe(v.any(), v.description('A name for the destination.')),
    ]),
    targetArn: v.intersect([
      TargetArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The ARN of an Amazon Kinesis stream to which to deliver matching log events.',
        ),
      ),
    ]),
    roleArn: v.intersect([
      RoleArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The ARN of an IAM role that grants CloudWatch Logs permissions to call the Amazon Kinesis <code>PutRecord</code> operation on the destination stream.',
        ),
      ),
    ]),
    tags: v.optional(
      v.intersect([
        TagsSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>An optional list of key-value pairs to associate with the resource.</p> <p>For more information about tagging, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws_tagging.html">Tagging Amazon Web Services resources</a> </p>',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'PutDestinationRequest' }),
)

export type PutDestinationRequest = v.InferOutput<typeof PutDestinationRequestSchema>

export const ForceUpdateSchema = v.pipe(v.boolean(), v.metadata({ ref: 'ForceUpdate' }))

export type ForceUpdate = v.InferOutput<typeof ForceUpdateSchema>

export const PutDestinationPolicyRequestSchema = v.pipe(
  v.object({
    destinationName: v.intersect([
      DestinationNameSchema,
      v.pipe(v.any(), v.description('A name for an existing destination.')),
    ]),
    accessPolicy: v.intersect([
      AccessPolicySchema,
      v.pipe(
        v.any(),
        v.description(
          'An IAM policy document that authorizes cross-account users to deliver their log events to the associated destination. This can be up to 5120 bytes.',
        ),
      ),
    ]),
    forceUpdate: v.optional(
      v.intersect([
        ForceUpdateSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Specify true if you are updating an existing destination policy to grant permission to an organization ID instead of granting permission to individual Amazon Web Services accounts. Before you update a destination policy this way, you must first update the subscription filters in the accounts that send logs to this destination. If you do not, the subscription filters might stop working. By specifying <code>true</code> for <code>forceUpdate</code>, you are affirming that you have already updated the subscription filters. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/Cross-Account-Log_Subscription-Update.html"> Updating an existing cross-account subscription</a> </p> <p>If you omit this parameter, the default of <code>false</code> is used.</p>',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'PutDestinationPolicyRequest' }),
)

export type PutDestinationPolicyRequest = v.InferOutput<typeof PutDestinationPolicyRequestSchema>

export const LogEventIndexSchema = v.pipe(
  v.pipe(v.number(), v.integer()),
  v.metadata({ ref: 'LogEventIndex' }),
)

export type LogEventIndex = v.InferOutput<typeof LogEventIndexSchema>

export const RejectedLogEventsInfoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        tooNewLogEventStartIndex: v.intersect([
          LogEventIndexSchema,
          v.pipe(v.any(), v.description('The log events that are too new.')),
        ]),
        tooOldLogEventEndIndex: v.intersect([
          LogEventIndexSchema,
          v.pipe(v.any(), v.description('The log events that are dated too far in the past.')),
        ]),
        expiredLogEventEndIndex: v.intersect([
          LogEventIndexSchema,
          v.pipe(v.any(), v.description('The expired log events.')),
        ]),
      }),
    ),
    v.description('Represents the rejected events.'),
  ),
  v.metadata({ ref: 'RejectedLogEventsInfo' }),
)

export type RejectedLogEventsInfo = v.InferOutput<typeof RejectedLogEventsInfoSchema>

export const PutLogEventsResponseSchema = v.pipe(
  v.partial(
    v.object({
      nextSequenceToken: v.intersect([
        SequenceTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The next sequence token.</p> <important> <p>This field has been deprecated.</p> <p>The sequence token is now ignored in <code>PutLogEvents</code> actions. <code>PutLogEvents</code> actions are always accepted even if the sequence token is not valid. You can use parallel <code>PutLogEvents</code> actions on the same log stream and you do not need to wait for the response of a previous <code>PutLogEvents</code> action to obtain the <code>nextSequenceToken</code> value.</p> </important>',
          ),
        ),
      ]),
      rejectedLogEventsInfo: v.intersect([
        RejectedLogEventsInfoSchema,
        v.pipe(v.any(), v.description('The rejected events.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'PutLogEventsResponse' }),
)

export type PutLogEventsResponse = v.InferOutput<typeof PutLogEventsResponseSchema>

export const InputLogEventSchema = v.pipe(
  v.pipe(
    v.object({
      timestamp: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            'The time the event occurred, expressed as the number of milliseconds after <code>Jan 1, 1970 00:00:00 UTC</code>.',
          ),
        ),
      ]),
      message: v.intersect([
        EventMessageSchema,
        v.pipe(
          v.any(),
          v.description('The raw event message. Each log event can be no larger than 256 KB.'),
        ),
      ]),
    }),
    v.description(
      'Represents a log event, which is a record of activity that was recorded by the application or resource being monitored.',
    ),
  ),
  v.metadata({ ref: 'InputLogEvent' }),
)

export type InputLogEvent = v.InferOutput<typeof InputLogEventSchema>

export const InputLogEventsSchema = v.pipe(
  v.pipe(v.array(InputLogEventSchema), v.minLength(1), v.maxLength(10000)),
  v.metadata({ ref: 'InputLogEvents' }),
)

export type InputLogEvents = v.InferOutput<typeof InputLogEventsSchema>

export const PutLogEventsRequestSchema = v.pipe(
  v.object({
    logGroupName: v.intersect([
      LogGroupNameSchema,
      v.pipe(v.any(), v.description('The name of the log group.')),
    ]),
    logStreamName: v.intersect([
      LogStreamNameSchema,
      v.pipe(v.any(), v.description('The name of the log stream.')),
    ]),
    logEvents: v.intersect([
      InputLogEventsSchema,
      v.pipe(v.any(), v.description('The log events.')),
    ]),
    sequenceToken: v.optional(
      v.intersect([
        SequenceTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The sequence token obtained from the response of the previous <code>PutLogEvents</code> call.</p> <important> <p>The <code>sequenceToken</code> parameter is now ignored in <code>PutLogEvents</code> actions. <code>PutLogEvents</code> actions are now accepted and never return <code>InvalidSequenceTokenException</code> or <code>DataAlreadyAcceptedException</code> even if the sequence token is not valid.</p> </important>',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'PutLogEventsRequest' }),
)

export type PutLogEventsRequest = v.InferOutput<typeof PutLogEventsRequestSchema>

export const InvalidSequenceTokenExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidSequenceTokenException' }),
)

export type InvalidSequenceTokenException = v.InferOutput<
  typeof InvalidSequenceTokenExceptionSchema
>

export const DataAlreadyAcceptedExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'DataAlreadyAcceptedException' }),
)

export type DataAlreadyAcceptedException = v.InferOutput<typeof DataAlreadyAcceptedExceptionSchema>

export const UnrecognizedClientExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'UnrecognizedClientException' }),
)

export type UnrecognizedClientException = v.InferOutput<typeof UnrecognizedClientExceptionSchema>

export const PutMetricFilterRequestSchema = v.pipe(
  v.object({
    logGroupName: v.intersect([
      LogGroupNameSchema,
      v.pipe(v.any(), v.description('The name of the log group.')),
    ]),
    filterName: v.intersect([
      FilterNameSchema,
      v.pipe(v.any(), v.description('A name for the metric filter.')),
    ]),
    filterPattern: v.intersect([
      FilterPatternSchema,
      v.pipe(
        v.any(),
        v.description('A filter pattern for extracting metric data out of ingested log events.'),
      ),
    ]),
    metricTransformations: v.intersect([
      MetricTransformationsSchema,
      v.pipe(
        v.any(),
        v.description('A collection of information that defines how metric data gets emitted.'),
      ),
    ]),
  }),
  v.metadata({ ref: 'PutMetricFilterRequest' }),
)

export type PutMetricFilterRequest = v.InferOutput<typeof PutMetricFilterRequestSchema>

export const PutQueryDefinitionResponseSchema = v.pipe(
  v.partial(
    v.object({
      queryDefinitionId: v.intersect([
        QueryIdSchema,
        v.pipe(v.any(), v.description('The ID of the query definition.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'PutQueryDefinitionResponse' }),
)

export type PutQueryDefinitionResponse = v.InferOutput<typeof PutQueryDefinitionResponseSchema>

export const PutQueryDefinitionRequestSchema = v.pipe(
  v.object({
    name: v.intersect([
      QueryDefinitionNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'A name for the query definition. If you are saving numerous query definitions, we recommend that you name them. This way, you can find the ones you want by using the first part of the name as a filter in the <code>queryDefinitionNamePrefix</code> parameter of <a href="https://docs.aws.amazon.com/AmazonCloudWatchLogs/latest/APIReference/API_DescribeQueryDefinitions.html">DescribeQueryDefinitions</a>.',
        ),
      ),
    ]),
    queryDefinitionId: v.optional(
      v.intersect([
        QueryIdSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>If you are updating a query definition, use this parameter to specify the ID of the query definition that you want to update. You can use <a href="https://docs.aws.amazon.com/AmazonCloudWatchLogs/latest/APIReference/API_DescribeQueryDefinitions.html">DescribeQueryDefinitions</a> to retrieve the IDs of your saved query definitions.</p> <p>If you are creating a query definition, do not specify this parameter. CloudWatch generates a unique ID for the new query definition and include it in the response to this operation.</p>',
          ),
        ),
      ]),
    ),
    logGroupNames: v.optional(
      v.intersect([
        LogGroupNamesSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Use this parameter to include specific log groups as part of your query definition.</p> <p>If you are updating a query definition and you omit this parameter, then the updated definition will contain no log groups.</p>',
          ),
        ),
      ]),
    ),
    queryString: v.intersect([
      QueryDefinitionStringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The query string to use for this definition. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/CWL_QuerySyntax.html">CloudWatch Logs Insights Query Syntax</a>.',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'PutQueryDefinitionRequest' }),
)

export type PutQueryDefinitionRequest = v.InferOutput<typeof PutQueryDefinitionRequestSchema>

export const PutResourcePolicyResponseSchema = v.pipe(
  v.partial(
    v.object({
      resourcePolicy: v.intersect([
        ResourcePolicySchema,
        v.pipe(v.any(), v.description('The new policy.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'PutResourcePolicyResponse' }),
)

export type PutResourcePolicyResponse = v.InferOutput<typeof PutResourcePolicyResponseSchema>

export const PutResourcePolicyRequestSchema = v.pipe(
  v.partial(
    v.object({
      policyName: v.intersect([
        PolicyNameSchema,
        v.pipe(v.any(), v.description('Name of the new policy. This parameter is required.')),
      ]),
      policyDocument: v.intersect([
        PolicyDocumentSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Details of the new policy, including the identity of the principal that is enabled to put logs to this account. This is formatted as a JSON string. This parameter is required.</p> <p>The following example creates a resource policy enabling the Route 53 service to put DNS query logs in to the specified log group. Replace <code>"logArn"</code> with the ARN of your CloudWatch Logs resource, such as a log group or log stream.</p> <p>CloudWatch Logs also supports <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_condition-keys.html#condition-keys-sourcearn">aws:SourceArn</a> and <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_condition-keys.html#condition-keys-sourceaccount">aws:SourceAccount</a> condition context keys.</p> <p>In the example resource policy, you would replace the value of <code>SourceArn</code> with the resource making the call from Route 53 to CloudWatch Logs. You would also replace the value of <code>SourceAccount</code> with the Amazon Web Services account ID making that call.</p> <p/> <p> <code>{ "Version": "2012-10-17", "Statement": [ { "Sid": "Route53LogsToCloudWatchLogs", "Effect": "Allow", "Principal": { "Service": [ "route53.amazonaws.com" ] }, "Action": "logs:PutLogEvents", "Resource": "logArn", "Condition": { "ArnLike": { "aws:SourceArn": "myRoute53ResourceArn" }, "StringEquals": { "aws:SourceAccount": "myAwsAccountId" } } } ] }</code> </p>',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'PutResourcePolicyRequest' }),
)

export type PutResourcePolicyRequest = v.InferOutput<typeof PutResourcePolicyRequestSchema>

export const PutRetentionPolicyRequestSchema = v.pipe(
  v.object({
    logGroupName: v.intersect([
      LogGroupNameSchema,
      v.pipe(v.any(), v.description('The name of the log group.')),
    ]),
    retentionInDays: DaysSchema,
  }),
  v.metadata({ ref: 'PutRetentionPolicyRequest' }),
)

export type PutRetentionPolicyRequest = v.InferOutput<typeof PutRetentionPolicyRequestSchema>

export const PutSubscriptionFilterRequestSchema = v.pipe(
  v.object({
    logGroupName: v.intersect([
      LogGroupNameSchema,
      v.pipe(v.any(), v.description('The name of the log group.')),
    ]),
    filterName: v.intersect([
      FilterNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'A name for the subscription filter. If you are updating an existing filter, you must specify the correct name in <code>filterName</code>. To find the name of the filter currently associated with a log group, use <a href="https://docs.aws.amazon.com/AmazonCloudWatchLogs/latest/APIReference/API_DescribeSubscriptionFilters.html">DescribeSubscriptionFilters</a>.',
        ),
      ),
    ]),
    filterPattern: v.intersect([
      FilterPatternSchema,
      v.pipe(
        v.any(),
        v.description('A filter pattern for subscribing to a filtered stream of log events.'),
      ),
    ]),
    destinationArn: v.intersect([
      DestinationArnSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The ARN of the destination to deliver matching log events to. Currently, the supported destinations are:</p> <ul> <li> <p>An Amazon Kinesis stream belonging to the same account as the subscription filter, for same-account delivery.</p> </li> <li> <p>A logical destination (specified using an ARN) belonging to a different account, for cross-account delivery.</p> <p>If you\'re setting up a cross-account subscription, the destination must have an IAM policy associated with it. The IAM policy must allow the sender to send logs to the destination. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatchLogs/latest/APIReference/API_PutDestinationPolicy.html">PutDestinationPolicy</a>.</p> </li> <li> <p>A Kinesis Data Firehose delivery stream belonging to the same account as the subscription filter, for same-account delivery.</p> </li> <li> <p>A Lambda function belonging to the same account as the subscription filter, for same-account delivery.</p> </li> </ul>',
        ),
      ),
    ]),
    roleArn: v.optional(
      v.intersect([
        RoleArnSchema,
        v.pipe(
          v.any(),
          v.description(
            "The ARN of an IAM role that grants CloudWatch Logs permissions to deliver ingested log events to the destination stream. You don't need to provide the ARN when you are working with a logical destination for cross-account delivery.",
          ),
        ),
      ]),
    ),
    distribution: v.optional(
      v.intersect([
        DistributionSchema,
        v.pipe(
          v.any(),
          v.description(
            'The method used to distribute log data to the destination. By default, log data is grouped by log stream, but the grouping can be set to random for a more even distribution. This property is only applicable when the destination is an Amazon Kinesis data stream. ',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'PutSubscriptionFilterRequest' }),
)

export type PutSubscriptionFilterRequest = v.InferOutput<typeof PutSubscriptionFilterRequestSchema>

export const StartQueryResponseSchema = v.pipe(
  v.partial(
    v.object({
      queryId: v.intersect([
        QueryIdSchema,
        v.pipe(v.any(), v.description('The unique ID of the query. ')),
      ]),
    }),
  ),
  v.metadata({ ref: 'StartQueryResponse' }),
)

export type StartQueryResponse = v.InferOutput<typeof StartQueryResponseSchema>

export const LogGroupIdentifiersSchema = v.pipe(
  v.array(LogGroupIdentifierSchema),
  v.metadata({ ref: 'LogGroupIdentifiers' }),
)

export type LogGroupIdentifiers = v.InferOutput<typeof LogGroupIdentifiersSchema>

export const StartQueryRequestSchema = v.pipe(
  v.object({
    logGroupName: v.optional(
      v.intersect([
        LogGroupNameSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The log group on which to perform the query.</p> <note> <p>A <code>StartQuery</code> operation must include exactly one of the following parameters: <code>logGroupName</code>, <code>logGroupNames</code>, or <code>logGroupIdentifiers</code>. </p> </note>',
          ),
        ),
      ]),
    ),
    logGroupNames: v.optional(
      v.intersect([
        LogGroupNamesSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The list of log groups to be queried. You can include up to 50 log groups.</p> <note> <p>A <code>StartQuery</code> operation must include exactly one of the following parameters: <code>logGroupName</code>, <code>logGroupNames</code>, or <code>logGroupIdentifiers</code>. </p> </note>',
          ),
        ),
      ]),
    ),
    logGroupIdentifiers: v.optional(
      v.intersect([
        LogGroupIdentifiersSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The list of log groups to query. You can include up to 50 log groups.</p> <p>You can specify them by the log group name or ARN. If a log group that you're querying is in a source account and you're using a monitoring account, you must specify the ARN of the log group here. The query definition must also be defined in the monitoring account.</p> <p>If you specify an ARN, the ARN can't end with an asterisk (*).</p> <p>A <code>StartQuery</code> operation must include exactly one of the following parameters: <code>logGroupName</code>, <code>logGroupNames</code>, or <code>logGroupIdentifiers</code>. </p>",
          ),
        ),
      ]),
    ),
    startTime: v.intersect([
      TimestampSchema,
      v.pipe(
        v.any(),
        v.description(
          'The beginning of the time range to query. The range is inclusive, so the specified start time is included in the query. Specified as epoch time, the number of seconds since <code>January 1, 1970, 00:00:00 UTC</code>.',
        ),
      ),
    ]),
    endTime: v.intersect([
      TimestampSchema,
      v.pipe(
        v.any(),
        v.description(
          'The end of the time range to query. The range is inclusive, so the specified end time is included in the query. Specified as epoch time, the number of seconds since <code>January 1, 1970, 00:00:00 UTC</code>.',
        ),
      ),
    ]),
    queryString: v.intersect([
      QueryStringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The query string to use. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/CWL_QuerySyntax.html">CloudWatch Logs Insights Query Syntax</a>.',
        ),
      ),
    ]),
    limit: v.optional(
      v.intersect([
        EventsLimitSchema,
        v.pipe(
          v.any(),
          v.description(
            'The maximum number of log events to return in the query. If the query string uses the <code>fields</code> command, only the specified fields and their values are returned. The default is 1000.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'StartQueryRequest' }),
)

export type StartQueryRequest = v.InferOutput<typeof StartQueryRequestSchema>

export const MalformedQueryExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'MalformedQueryException' }),
)

export type MalformedQueryException = v.InferOutput<typeof MalformedQueryExceptionSchema>

export const StopQueryResponseSchema = v.pipe(
  v.partial(
    v.object({
      success: v.intersect([
        SuccessSchema,
        v.pipe(
          v.any(),
          v.description(
            'This is true if the query was stopped by the <code>StopQuery</code> operation.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'StopQueryResponse' }),
)

export type StopQueryResponse = v.InferOutput<typeof StopQueryResponseSchema>

export const StopQueryRequestSchema = v.pipe(
  v.object({
    queryId: v.intersect([
      QueryIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The ID number of the query to stop. To find this ID number, use <code>DescribeQueries</code>.',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'StopQueryRequest' }),
)

export type StopQueryRequest = v.InferOutput<typeof StopQueryRequestSchema>

export const TagLogGroupRequestSchema = v.pipe(
  v.pipe(
    v.object({
      logGroupName: v.intersect([
        LogGroupNameSchema,
        v.pipe(v.any(), v.description('The name of the log group.')),
      ]),
      tags: v.intersect([
        TagsSchema,
        v.pipe(v.any(), v.description('The key-value pairs to use for the tags.')),
      ]),
    }),
    v.description('Please use the generic tagging API model TagResourceRequest'),
    v.metadata({ deprecated: true }),
  ),
  v.metadata({ ref: 'TagLogGroupRequest' }),
)

export type TagLogGroupRequest = v.InferOutput<typeof TagLogGroupRequestSchema>

export const TagResourceRequestSchema = v.pipe(
  v.object({
    resourceArn: v.intersect([
      AmazonResourceNameSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The ARN of the resource that you\'re adding tags to.</p> <p>The ARN format of a log group is <code>arn:aws:logs:<i>Region</i>:<i>account-id</i>:log-group:<i>log-group-name</i> </code> </p> <p>The ARN format of a destination is <code>arn:aws:logs:<i>Region</i>:<i>account-id</i>:destination:<i>destination-name</i> </code> </p> <p>For more information about ARN format, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/iam-access-control-overview-cwl.html">CloudWatch Logs resources and operations</a>.</p>',
        ),
      ),
    ]),
    tags: v.intersect([
      TagsSchema,
      v.pipe(v.any(), v.description('The list of key-value pairs to associate with the resource.')),
    ]),
  }),
  v.metadata({ ref: 'TagResourceRequest' }),
)

export type TagResourceRequest = v.InferOutput<typeof TagResourceRequestSchema>

export const TooManyTagsExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'TooManyTagsException' }),
)

export type TooManyTagsException = v.InferOutput<typeof TooManyTagsExceptionSchema>

export const EventNumberSchema = v.pipe(
  v.pipe(v.number(), v.integer()),
  v.metadata({ ref: 'EventNumber' }),
)

export type EventNumber = v.InferOutput<typeof EventNumberSchema>

export const ExtractedValuesSchema = v.pipe(
  v.record(v.string(), ValueSchema),
  v.metadata({ ref: 'ExtractedValues' }),
)

export type ExtractedValues = v.InferOutput<typeof ExtractedValuesSchema>

export const MetricFilterMatchRecordSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        eventNumber: v.intersect([
          EventNumberSchema,
          v.pipe(v.any(), v.description('The event number.')),
        ]),
        eventMessage: v.intersect([
          EventMessageSchema,
          v.pipe(v.any(), v.description('The raw event data.')),
        ]),
        extractedValues: v.intersect([
          ExtractedValuesSchema,
          v.pipe(v.any(), v.description('The values extracted from the event data by the filter.')),
        ]),
      }),
    ),
    v.description('Represents a matched event.'),
  ),
  v.metadata({ ref: 'MetricFilterMatchRecord' }),
)

export type MetricFilterMatchRecord = v.InferOutput<typeof MetricFilterMatchRecordSchema>

export const MetricFilterMatchesSchema = v.pipe(
  v.array(MetricFilterMatchRecordSchema),
  v.metadata({ ref: 'MetricFilterMatches' }),
)

export type MetricFilterMatches = v.InferOutput<typeof MetricFilterMatchesSchema>

export const TestMetricFilterResponseSchema = v.pipe(
  v.partial(
    v.object({
      matches: v.intersect([
        MetricFilterMatchesSchema,
        v.pipe(v.any(), v.description('The matched events.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'TestMetricFilterResponse' }),
)

export type TestMetricFilterResponse = v.InferOutput<typeof TestMetricFilterResponseSchema>

export const TestEventMessagesSchema = v.pipe(
  v.pipe(v.array(EventMessageSchema), v.minLength(1), v.maxLength(50)),
  v.metadata({ ref: 'TestEventMessages' }),
)

export type TestEventMessages = v.InferOutput<typeof TestEventMessagesSchema>

export const TestMetricFilterRequestSchema = v.pipe(
  v.object({
    filterPattern: FilterPatternSchema,
    logEventMessages: v.intersect([
      TestEventMessagesSchema,
      v.pipe(v.any(), v.description('The log event messages to test.')),
    ]),
  }),
  v.metadata({ ref: 'TestMetricFilterRequest' }),
)

export type TestMetricFilterRequest = v.InferOutput<typeof TestMetricFilterRequestSchema>

export const TagKeySchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]+)$/u),
    v.minCodePoints(1),
    v.maxCodePoints(128),
  ),
  v.metadata({ ref: 'TagKey' }),
)

export type TagKey = v.InferOutput<typeof TagKeySchema>

export const TagListSchema = v.pipe(
  v.pipe(v.array(TagKeySchema), v.minLength(1)),
  v.metadata({ ref: 'TagList' }),
)

export type TagList = v.InferOutput<typeof TagListSchema>

export const UntagLogGroupRequestSchema = v.pipe(
  v.pipe(
    v.object({
      logGroupName: v.intersect([
        LogGroupNameSchema,
        v.pipe(v.any(), v.description('The name of the log group.')),
      ]),
      tags: v.intersect([
        TagListSchema,
        v.pipe(
          v.any(),
          v.description('The tag keys. The corresponding tags are removed from the log group.'),
        ),
      ]),
    }),
    v.description('Please use the generic tagging API model UntagResourceRequest'),
    v.metadata({ deprecated: true }),
  ),
  v.metadata({ ref: 'UntagLogGroupRequest' }),
)

export type UntagLogGroupRequest = v.InferOutput<typeof UntagLogGroupRequestSchema>

export const TagKeyListSchema = v.pipe(
  v.pipe(v.array(TagKeySchema), v.minLength(0), v.maxLength(50)),
  v.metadata({ ref: 'TagKeyList' }),
)

export type TagKeyList = v.InferOutput<typeof TagKeyListSchema>

export const UntagResourceRequestSchema = v.pipe(
  v.object({
    resourceArn: v.intersect([
      AmazonResourceNameSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The ARN of the CloudWatch Logs resource that you\'re removing tags from.</p> <p>The ARN format of a log group is <code>arn:aws:logs:<i>Region</i>:<i>account-id</i>:log-group:<i>log-group-name</i> </code> </p> <p>The ARN format of a destination is <code>arn:aws:logs:<i>Region</i>:<i>account-id</i>:destination:<i>destination-name</i> </code> </p> <p>For more information about ARN format, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/iam-access-control-overview-cwl.html">CloudWatch Logs resources and operations</a>.</p>',
        ),
      ),
    ]),
    tagKeys: v.intersect([
      TagKeyListSchema,
      v.pipe(v.any(), v.description('The list of tag keys to remove from the resource.')),
    ]),
  }),
  v.metadata({ ref: 'UntagResourceRequest' }),
)

export type UntagResourceRequest = v.InferOutput<typeof UntagResourceRequestSchema>

export const DimensionsKeySchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(255)),
  v.metadata({ ref: 'DimensionsKey' }),
)

export type DimensionsKey = v.InferOutput<typeof DimensionsKeySchema>

export const TokenSchema = v.pipe(v.string(), v.metadata({ ref: 'Token' }))

export type Token = v.InferOutput<typeof TokenSchema>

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
