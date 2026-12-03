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

export const LogGroupNameSchema = Type.String({
  ref: 'LogGroupName',
  pattern: '[\\.\\-_/#A-Za-z0-9]+',
  minLength: 1,
  maxLength: 512,
})

export type LogGroupName = Static<typeof LogGroupNameSchema>

export const KmsKeyIdSchema = Type.String({ ref: 'KmsKeyId', maxLength: 256 })

export type KmsKeyId = Static<typeof KmsKeyIdSchema>

export const ResourceIdentifierSchema = Type.String({
  ref: 'ResourceIdentifier',
  pattern: '[\\w+=/:,.@\\-\\*]*',
  minLength: 1,
  maxLength: 2048,
})

export type ResourceIdentifier = Static<typeof ResourceIdentifierSchema>

export const AssociateKmsKeyRequestSchema = Type.Object(
  {
    logGroupName: Type.Optional(
      Type.Intersect([
        LogGroupNameSchema,
        Type.Any({
          description:
            "<p>The name of the log group.</p> <p>In your <code>AssociateKmsKey</code> operation, you must specify either the <code>resourceIdentifier</code> parameter or the <code>logGroup</code> parameter, but you can't specify both.</p>",
        }),
      ]),
    ),
    kmsKeyId: Type.Intersect([
      KmsKeyIdSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the KMS key to use when encrypting log data. This must be a symmetric KMS key. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html#arn-syntax-kms">Amazon Resource Names</a> and <a href="https://docs.aws.amazon.com/kms/latest/developerguide/symmetric-asymmetric.html">Using Symmetric and Asymmetric Keys</a>.',
      }),
    ]),
    resourceIdentifier: Type.Optional(
      Type.Intersect([
        ResourceIdentifierSchema,
        Type.Any({
          description:
            '<p>Specifies the target for this operation. You must specify one of the following:</p> <ul> <li> <p>Specify the following ARN to have future <a href="https://docs.aws.amazon.com/AmazonCloudWatchLogs/latest/APIReference/API_GetQueryResults.html">GetQueryResults</a> operations in this account encrypt the results with the specified KMS key. Replace <i>REGION</i> and <i>ACCOUNT_ID</i> with your Region and account ID.</p> <p> <code>arn:aws:logs:<i>REGION</i>:<i>ACCOUNT_ID</i>:query-result:*</code> </p> </li> <li> <p>Specify the ARN of a log group to have CloudWatch Logs use the KMS key to encrypt log events that are ingested and stored by that log group. The log group ARN must be in the following format. Replace <i>REGION</i> and <i>ACCOUNT_ID</i> with your Region and account ID.</p> <p> <code>arn:aws:logs:<i>REGION</i>:<i>ACCOUNT_ID</i>:log-group:<i>LOG_GROUP_NAME</i> </code> </p> </li> </ul> <p>In your <code>AssociateKmsKey</code> operation, you must specify either the <code>resourceIdentifier</code> parameter or the <code>logGroup</code> parameter, but you can\'t specify both.</p>',
        }),
      ]),
    ),
  },
  { ref: 'AssociateKmsKeyRequest' },
)

export type AssociateKmsKeyRequest = Static<typeof AssociateKmsKeyRequestSchema>

export const InvalidParameterExceptionSchema = Type.Any({ ref: 'InvalidParameterException' })

export type InvalidParameterException = Static<typeof InvalidParameterExceptionSchema>

export const ResourceNotFoundExceptionSchema = Type.Any({ ref: 'ResourceNotFoundException' })

export type ResourceNotFoundException = Static<typeof ResourceNotFoundExceptionSchema>

export const OperationAbortedExceptionSchema = Type.Any({ ref: 'OperationAbortedException' })

export type OperationAbortedException = Static<typeof OperationAbortedExceptionSchema>

export const ServiceUnavailableExceptionSchema = Type.Any({ ref: 'ServiceUnavailableException' })

export type ServiceUnavailableException = Static<typeof ServiceUnavailableExceptionSchema>

export const ExportTaskIdSchema = Type.String({ ref: 'ExportTaskId', minLength: 1, maxLength: 512 })

export type ExportTaskId = Static<typeof ExportTaskIdSchema>

export const CancelExportTaskRequestSchema = Type.Object(
  {
    taskId: Type.Intersect([
      ExportTaskIdSchema,
      Type.Any({ description: 'The ID of the export task.' }),
    ]),
  },
  { ref: 'CancelExportTaskRequest' },
)

export type CancelExportTaskRequest = Static<typeof CancelExportTaskRequestSchema>

export const InvalidOperationExceptionSchema = Type.Any({ ref: 'InvalidOperationException' })

export type InvalidOperationException = Static<typeof InvalidOperationExceptionSchema>

export const CreateExportTaskResponseSchema = Type.Object(
  {
    taskId: Type.Optional(
      Type.Intersect([ExportTaskIdSchema, Type.Any({ description: 'The ID of the export task.' })]),
    ),
  },
  { ref: 'CreateExportTaskResponse' },
)

export type CreateExportTaskResponse = Static<typeof CreateExportTaskResponseSchema>

export const ExportTaskNameSchema = Type.String({
  ref: 'ExportTaskName',
  minLength: 1,
  maxLength: 512,
})

export type ExportTaskName = Static<typeof ExportTaskNameSchema>

export const LogStreamNameSchema = Type.String({
  ref: 'LogStreamName',
  pattern: '[^:*]*',
  minLength: 1,
  maxLength: 512,
})

export type LogStreamName = Static<typeof LogStreamNameSchema>

export const TimestampSchema = Type.Integer({ ref: 'Timestamp', minimum: 0 })

export type Timestamp = Static<typeof TimestampSchema>

export const ExportDestinationBucketSchema = Type.String({
  ref: 'ExportDestinationBucket',
  minLength: 1,
  maxLength: 512,
})

export type ExportDestinationBucket = Static<typeof ExportDestinationBucketSchema>

export const ExportDestinationPrefixSchema = Type.String({ ref: 'ExportDestinationPrefix' })

export type ExportDestinationPrefix = Static<typeof ExportDestinationPrefixSchema>

export const CreateExportTaskRequestSchema = Type.Object(
  {
    taskName: Type.Optional(
      Type.Intersect([
        ExportTaskNameSchema,
        Type.Any({ description: 'The name of the export task.' }),
      ]),
    ),
    logGroupName: Type.Intersect([
      LogGroupNameSchema,
      Type.Any({ description: 'The name of the log group.' }),
    ]),
    logStreamNamePrefix: Type.Optional(
      Type.Intersect([
        LogStreamNameSchema,
        Type.Any({
          description:
            "Export only log streams that match the provided prefix. If you don't specify a value, no prefix filter is applied.",
        }),
      ]),
    ),
    from: Type.Intersect([
      TimestampSchema,
      Type.Any({
        description:
          'The start time of the range for the request, expressed as the number of milliseconds after <code>Jan 1, 1970 00:00:00 UTC</code>. Events with a timestamp earlier than this time are not exported.',
      }),
    ]),
    to: Type.Intersect([
      TimestampSchema,
      Type.Any({
        description:
          '<p>The end time of the range for the request, expressed as the number of milliseconds after <code>Jan 1, 1970 00:00:00 UTC</code>. Events with a timestamp later than this time are not exported.</p> <p>You must specify a time that is not earlier than when this log group was created.</p>',
      }),
    ]),
    destination: Type.Intersect([
      ExportDestinationBucketSchema,
      Type.Any({
        description:
          'The name of S3 bucket for the exported log data. The bucket must be in the same Amazon Web Services Region.',
      }),
    ]),
    destinationPrefix: Type.Optional(
      Type.Intersect([
        ExportDestinationPrefixSchema,
        Type.Any({
          description:
            "The prefix used as the start of the key for every object exported. If you don't specify a value, the default is <code>exportedlogs</code>.",
        }),
      ]),
    ),
  },
  { ref: 'CreateExportTaskRequest' },
)

export type CreateExportTaskRequest = Static<typeof CreateExportTaskRequestSchema>

export const LimitExceededExceptionSchema = Type.Any({ ref: 'LimitExceededException' })

export type LimitExceededException = Static<typeof LimitExceededExceptionSchema>

export const ResourceAlreadyExistsExceptionSchema = Type.Any({
  ref: 'ResourceAlreadyExistsException',
})

export type ResourceAlreadyExistsException = Static<typeof ResourceAlreadyExistsExceptionSchema>

export const TagValueSchema = Type.String({
  ref: 'TagValue',
  pattern: '^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$',
  maxLength: 256,
})

export type TagValue = Static<typeof TagValueSchema>

export const TagsSchema = Type.Record(Type.String(), TagValueSchema, {
  ref: 'Tags',
  minProperties: 1,
  maxProperties: 50,
})

export type Tags = Static<typeof TagsSchema>

export const CreateLogGroupRequestSchema = Type.Object(
  {
    logGroupName: Type.Intersect([
      LogGroupNameSchema,
      Type.Any({ description: 'The name of the log group.' }),
    ]),
    kmsKeyId: Type.Optional(
      Type.Intersect([
        KmsKeyIdSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the KMS key to use when encrypting log data. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html#arn-syntax-kms">Amazon Resource Names</a>.',
        }),
      ]),
    ),
    tags: Type.Optional(
      Type.Intersect([
        TagsSchema,
        Type.Any({
          description:
            '<p>The key-value pairs to use for the tags.</p> <p>You can grant users access to certain log groups while preventing them from accessing other log groups. To do so, tag your groups and use IAM policies that refer to those tags. To assign tags when you create a log group, you must have either the <code>logs:TagResource</code> or <code>logs:TagLogGroup</code> permission. For more information about tagging, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws_tagging.html">Tagging Amazon Web Services resources</a>. For more information about using tags to control access, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access_tags.html">Controlling access to Amazon Web Services resources using tags</a>.</p>',
        }),
      ]),
    ),
  },
  { ref: 'CreateLogGroupRequest' },
)

export type CreateLogGroupRequest = Static<typeof CreateLogGroupRequestSchema>

export const CreateLogStreamRequestSchema = Type.Object(
  {
    logGroupName: Type.Intersect([
      LogGroupNameSchema,
      Type.Any({ description: 'The name of the log group.' }),
    ]),
    logStreamName: Type.Intersect([
      LogStreamNameSchema,
      Type.Any({ description: 'The name of the log stream.' }),
    ]),
  },
  { ref: 'CreateLogStreamRequest' },
)

export type CreateLogStreamRequest = Static<typeof CreateLogStreamRequestSchema>

export const PolicyNameSchema = Type.String({ ref: 'PolicyName' })

export type PolicyName = Static<typeof PolicyNameSchema>

export const PolicyTypeSchema = Type.Literal('DATA_PROTECTION_POLICY', { ref: 'PolicyType' })

export type PolicyType = Static<typeof PolicyTypeSchema>

export const DeleteAccountPolicyRequestSchema = Type.Object(
  {
    policyName: Type.Intersect([
      PolicyNameSchema,
      Type.Any({ description: 'The name of the policy to delete.' }),
    ]),
    policyType: Type.Intersect([
      PolicyTypeSchema,
      Type.Any({
        description:
          'The type of policy to delete. Currently, the only valid value is <code>DATA_PROTECTION_POLICY</code>.',
      }),
    ]),
  },
  { ref: 'DeleteAccountPolicyRequest' },
)

export type DeleteAccountPolicyRequest = Static<typeof DeleteAccountPolicyRequestSchema>

export const LogGroupIdentifierSchema = Type.String({
  ref: 'LogGroupIdentifier',
  pattern: '[\\w#+=/:,.@-]*',
  minLength: 1,
  maxLength: 2048,
})

export type LogGroupIdentifier = Static<typeof LogGroupIdentifierSchema>

export const DeleteDataProtectionPolicyRequestSchema = Type.Object(
  {
    logGroupIdentifier: Type.Intersect([
      LogGroupIdentifierSchema,
      Type.Any({
        description:
          'The name or ARN of the log group that you want to delete the data protection policy for.',
      }),
    ]),
  },
  { ref: 'DeleteDataProtectionPolicyRequest' },
)

export type DeleteDataProtectionPolicyRequest = Static<
  typeof DeleteDataProtectionPolicyRequestSchema
>

export const DestinationNameSchema = Type.String({
  ref: 'DestinationName',
  pattern: '[^:*]*',
  minLength: 1,
  maxLength: 512,
})

export type DestinationName = Static<typeof DestinationNameSchema>

export const DeleteDestinationRequestSchema = Type.Object(
  {
    destinationName: Type.Intersect([
      DestinationNameSchema,
      Type.Any({ description: 'The name of the destination.' }),
    ]),
  },
  { ref: 'DeleteDestinationRequest' },
)

export type DeleteDestinationRequest = Static<typeof DeleteDestinationRequestSchema>

export const DeleteLogGroupRequestSchema = Type.Object(
  {
    logGroupName: Type.Intersect([
      LogGroupNameSchema,
      Type.Any({ description: 'The name of the log group.' }),
    ]),
  },
  { ref: 'DeleteLogGroupRequest' },
)

export type DeleteLogGroupRequest = Static<typeof DeleteLogGroupRequestSchema>

export const DeleteLogStreamRequestSchema = Type.Object(
  {
    logGroupName: Type.Intersect([
      LogGroupNameSchema,
      Type.Any({ description: 'The name of the log group.' }),
    ]),
    logStreamName: Type.Intersect([
      LogStreamNameSchema,
      Type.Any({ description: 'The name of the log stream.' }),
    ]),
  },
  { ref: 'DeleteLogStreamRequest' },
)

export type DeleteLogStreamRequest = Static<typeof DeleteLogStreamRequestSchema>

export const FilterNameSchema = Type.String({
  ref: 'FilterName',
  pattern: '[^:*]*',
  minLength: 1,
  maxLength: 512,
})

export type FilterName = Static<typeof FilterNameSchema>

export const DeleteMetricFilterRequestSchema = Type.Object(
  {
    logGroupName: Type.Intersect([
      LogGroupNameSchema,
      Type.Any({ description: 'The name of the log group.' }),
    ]),
    filterName: Type.Intersect([
      FilterNameSchema,
      Type.Any({ description: 'The name of the metric filter.' }),
    ]),
  },
  { ref: 'DeleteMetricFilterRequest' },
)

export type DeleteMetricFilterRequest = Static<typeof DeleteMetricFilterRequestSchema>

export const SuccessSchema = Type.Boolean({ ref: 'Success' })

export type Success = Static<typeof SuccessSchema>

export const DeleteQueryDefinitionResponseSchema = Type.Object(
  {
    success: Type.Optional(
      Type.Intersect([
        SuccessSchema,
        Type.Any({
          description:
            'A value of TRUE indicates that the operation succeeded. FALSE indicates that the operation failed.',
        }),
      ]),
    ),
  },
  { ref: 'DeleteQueryDefinitionResponse' },
)

export type DeleteQueryDefinitionResponse = Static<typeof DeleteQueryDefinitionResponseSchema>

export const QueryIdSchema = Type.String({ ref: 'QueryId', minLength: 0, maxLength: 256 })

export type QueryId = Static<typeof QueryIdSchema>

export const DeleteQueryDefinitionRequestSchema = Type.Object(
  {
    queryDefinitionId: Type.Intersect([
      QueryIdSchema,
      Type.Any({
        description:
          'The ID of the query definition that you want to delete. You can use <a href="https://docs.aws.amazon.com/AmazonCloudWatchLogs/latest/APIReference/API_DescribeQueryDefinitions.html">DescribeQueryDefinitions</a> to retrieve the IDs of your saved query definitions.',
      }),
    ]),
  },
  { ref: 'DeleteQueryDefinitionRequest' },
)

export type DeleteQueryDefinitionRequest = Static<typeof DeleteQueryDefinitionRequestSchema>

export const DeleteResourcePolicyRequestSchema = Type.Object(
  {
    policyName: Type.Optional(
      Type.Intersect([
        PolicyNameSchema,
        Type.Any({
          description: 'The name of the policy to be revoked. This parameter is required.',
        }),
      ]),
    ),
  },
  { ref: 'DeleteResourcePolicyRequest' },
)

export type DeleteResourcePolicyRequest = Static<typeof DeleteResourcePolicyRequestSchema>

export const DeleteRetentionPolicyRequestSchema = Type.Object(
  {
    logGroupName: Type.Intersect([
      LogGroupNameSchema,
      Type.Any({ description: 'The name of the log group.' }),
    ]),
  },
  { ref: 'DeleteRetentionPolicyRequest' },
)

export type DeleteRetentionPolicyRequest = Static<typeof DeleteRetentionPolicyRequestSchema>

export const DeleteSubscriptionFilterRequestSchema = Type.Object(
  {
    logGroupName: Type.Intersect([
      LogGroupNameSchema,
      Type.Any({ description: 'The name of the log group.' }),
    ]),
    filterName: Type.Intersect([
      FilterNameSchema,
      Type.Any({ description: 'The name of the subscription filter.' }),
    ]),
  },
  { ref: 'DeleteSubscriptionFilterRequest' },
)

export type DeleteSubscriptionFilterRequest = Static<typeof DeleteSubscriptionFilterRequestSchema>

export const AccountPolicyDocumentSchema = Type.String({ ref: 'AccountPolicyDocument' })

export type AccountPolicyDocument = Static<typeof AccountPolicyDocumentSchema>

export const ScopeSchema = Type.Literal('ALL', { ref: 'Scope' })

export type Scope = Static<typeof ScopeSchema>

export const AccountIdSchema = Type.String({
  ref: 'AccountId',
  pattern: '^\\d{12}$',
  minLength: 12,
  maxLength: 12,
})

export type AccountId = Static<typeof AccountIdSchema>

export const AccountPolicySchema = Type.Object(
  {
    policyName: Type.Optional(
      Type.Intersect([
        PolicyNameSchema,
        Type.Any({ description: 'The name of the account policy.' }),
      ]),
    ),
    policyDocument: Type.Optional(
      Type.Intersect([
        AccountPolicyDocumentSchema,
        Type.Any({
          description:
            '<p>The policy document for this account policy.</p> <p>The JSON specified in <code>policyDocument</code> can be up to 30,720 characters.</p>',
        }),
      ]),
    ),
    lastUpdatedTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The date and time that this policy was most recently updated.' }),
      ]),
    ),
    policyType: Type.Optional(
      Type.Intersect([
        PolicyTypeSchema,
        Type.Any({ description: 'The type of policy for this account policy.' }),
      ]),
    ),
    scope: Type.Optional(
      Type.Intersect([ScopeSchema, Type.Any({ description: 'The scope of the account policy.' })]),
    ),
    accountId: Type.Optional(
      Type.Intersect([
        AccountIdSchema,
        Type.Any({ description: 'The Amazon Web Services account ID that the policy applies to.' }),
      ]),
    ),
  },
  {
    ref: 'AccountPolicy',
    description: 'A structure that contains information about one CloudWatch Logs account policy.',
  },
)

export type AccountPolicy = Static<typeof AccountPolicySchema>

export const AccountPoliciesSchema = Type.Array(AccountPolicySchema, { ref: 'AccountPolicies' })

export type AccountPolicies = Static<typeof AccountPoliciesSchema>

export const DescribeAccountPoliciesResponseSchema = Type.Object(
  {
    accountPolicies: Type.Optional(
      Type.Intersect([
        AccountPoliciesSchema,
        Type.Any({
          description:
            'An array of structures that contain information about the CloudWatch Logs account policies that match the specified filters.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeAccountPoliciesResponse' },
)

export type DescribeAccountPoliciesResponse = Static<typeof DescribeAccountPoliciesResponseSchema>

export const AccountIdsSchema = Type.Array(AccountIdSchema, {
  ref: 'AccountIds',
  minItems: 0,
  maxItems: 20,
})

export type AccountIds = Static<typeof AccountIdsSchema>

export const DescribeAccountPoliciesRequestSchema = Type.Object(
  {
    policyType: Type.Intersect([
      PolicyTypeSchema,
      Type.Any({
        description:
          'Use this parameter to limit the returned policies to only the policies that match the policy type that you specify. Currently, the only valid value is <code>DATA_PROTECTION_POLICY</code>.',
      }),
    ]),
    policyName: Type.Optional(
      Type.Intersect([
        PolicyNameSchema,
        Type.Any({
          description:
            'Use this parameter to limit the returned policies to only the policy with the name that you specify.',
        }),
      ]),
    ),
    accountIdentifiers: Type.Optional(
      Type.Intersect([
        AccountIdsSchema,
        Type.Any({
          description:
            '<p>If you are using an account that is set up as a monitoring account for CloudWatch unified cross-account observability, you can use this to specify the account ID of a source account. If you do, the operation returns the account policy for the specified account. Currently, you can specify only one account ID in this parameter.</p> <p>If you omit this parameter, only the policy in the current account is returned.</p>',
        }),
      ]),
    ),
  },
  { ref: 'DescribeAccountPoliciesRequest' },
)

export type DescribeAccountPoliciesRequest = Static<typeof DescribeAccountPoliciesRequestSchema>

export const TargetArnSchema = Type.String({ ref: 'TargetArn', minLength: 1 })

export type TargetArn = Static<typeof TargetArnSchema>

export const RoleArnSchema = Type.String({ ref: 'RoleArn', minLength: 1 })

export type RoleArn = Static<typeof RoleArnSchema>

export const AccessPolicySchema = Type.String({ ref: 'AccessPolicy', minLength: 1 })

export type AccessPolicy = Static<typeof AccessPolicySchema>

export const ArnSchema = Type.String({ ref: 'Arn' })

export type Arn = Static<typeof ArnSchema>

export const DestinationSchema = Type.Object(
  {
    destinationName: Type.Optional(
      Type.Intersect([
        DestinationNameSchema,
        Type.Any({ description: 'The name of the destination.' }),
      ]),
    ),
    targetArn: Type.Optional(
      Type.Intersect([
        TargetArnSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the physical target where the log events are delivered (for example, a Kinesis stream).',
        }),
      ]),
    ),
    roleArn: Type.Optional(
      Type.Intersect([
        RoleArnSchema,
        Type.Any({
          description: 'A role for impersonation, used when delivering log events to the target.',
        }),
      ]),
    ),
    accessPolicy: Type.Optional(
      Type.Intersect([
        AccessPolicySchema,
        Type.Any({
          description:
            'An IAM policy document that governs which Amazon Web Services accounts can create subscription filters against this destination.',
        }),
      ]),
    ),
    arn: Type.Optional(
      Type.Intersect([ArnSchema, Type.Any({ description: 'The ARN of this destination.' })]),
    ),
    creationTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'The creation time of the destination, expressed as the number of milliseconds after Jan 1, 1970 00:00:00 UTC.',
        }),
      ]),
    ),
  },
  {
    ref: 'Destination',
    description: 'Represents a cross-account destination that receives subscription log events.',
  },
)

export type Destination = Static<typeof DestinationSchema>

export const DestinationsSchema = Type.Array(DestinationSchema, { ref: 'Destinations' })

export type Destinations = Static<typeof DestinationsSchema>

export const NextTokenSchema = Type.String({
  ref: 'NextToken',
  minLength: 1,
  description: 'The token for the next set of items to return. The token expires after 24 hours.',
})

export type NextToken = Static<typeof NextTokenSchema>

export const DescribeDestinationsResponseSchema = Type.Object(
  {
    destinations: Type.Optional(
      Type.Intersect([DestinationsSchema, Type.Any({ description: 'The destinations.' })]),
    ),
    nextToken: Type.Optional(NextTokenSchema),
  },
  { ref: 'DescribeDestinationsResponse' },
)

export type DescribeDestinationsResponse = Static<typeof DescribeDestinationsResponseSchema>

export const DescribeLimitSchema = Type.Integer({ ref: 'DescribeLimit', minimum: 1, maximum: 50 })

export type DescribeLimit = Static<typeof DescribeLimitSchema>

export const DescribeDestinationsRequestSchema = Type.Object(
  {
    DestinationNamePrefix: Type.Optional(
      Type.Intersect([
        DestinationNameSchema,
        Type.Any({
          description:
            "The prefix to match. If you don't specify a value, no prefix filter is applied.",
        }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The token for the next set of items to return. (You received this token from a previous call.)',
        }),
      ]),
    ),
    limit: Type.Optional(
      Type.Intersect([
        DescribeLimitSchema,
        Type.Any({
          description:
            "The maximum number of items returned. If you don't specify a value, the default maximum value of 50 items is used.",
        }),
      ]),
    ),
  },
  { ref: 'DescribeDestinationsRequest' },
)

export type DescribeDestinationsRequest = Static<typeof DescribeDestinationsRequestSchema>

export const ExportTaskStatusCodeSchema = Type.Union(
  [
    Type.Literal('CANCELLED'),
    Type.Literal('COMPLETED'),
    Type.Literal('FAILED'),
    Type.Literal('PENDING'),
    Type.Literal('PENDING_CANCEL'),
    Type.Literal('RUNNING'),
  ],
  { ref: 'ExportTaskStatusCode' },
)

export type ExportTaskStatusCode = Static<typeof ExportTaskStatusCodeSchema>

export const ExportTaskStatusMessageSchema = Type.String({ ref: 'ExportTaskStatusMessage' })

export type ExportTaskStatusMessage = Static<typeof ExportTaskStatusMessageSchema>

export const ExportTaskStatusSchema = Type.Object(
  {
    code: Type.Optional(
      Type.Intersect([
        ExportTaskStatusCodeSchema,
        Type.Any({ description: 'The status code of the export task.' }),
      ]),
    ),
    message: Type.Optional(
      Type.Intersect([
        ExportTaskStatusMessageSchema,
        Type.Any({ description: 'The status message related to the status code.' }),
      ]),
    ),
  },
  { ref: 'ExportTaskStatus', description: 'Represents the status of an export task.' },
)

export type ExportTaskStatus = Static<typeof ExportTaskStatusSchema>

export const ExportTaskExecutionInfoSchema = Type.Object(
  {
    creationTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'The creation time of the export task, expressed as the number of milliseconds after <code>Jan 1, 1970 00:00:00 UTC</code>.',
        }),
      ]),
    ),
    completionTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'The completion time of the export task, expressed as the number of milliseconds after <code>Jan 1, 1970 00:00:00 UTC</code>.',
        }),
      ]),
    ),
  },
  { ref: 'ExportTaskExecutionInfo', description: 'Represents the status of an export task.' },
)

export type ExportTaskExecutionInfo = Static<typeof ExportTaskExecutionInfoSchema>

export const ExportTaskSchema = Type.Object(
  {
    taskId: Type.Optional(
      Type.Intersect([ExportTaskIdSchema, Type.Any({ description: 'The ID of the export task.' })]),
    ),
    taskName: Type.Optional(
      Type.Intersect([
        ExportTaskNameSchema,
        Type.Any({ description: 'The name of the export task.' }),
      ]),
    ),
    logGroupName: Type.Optional(
      Type.Intersect([
        LogGroupNameSchema,
        Type.Any({ description: 'The name of the log group from which logs data was exported.' }),
      ]),
    ),
    from: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'The start time, expressed as the number of milliseconds after <code>Jan 1, 1970 00:00:00 UTC</code>. Events with a timestamp before this time are not exported.',
        }),
      ]),
    ),
    to: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'The end time, expressed as the number of milliseconds after <code>Jan 1, 1970 00:00:00 UTC</code>. Events with a timestamp later than this time are not exported.',
        }),
      ]),
    ),
    destination: Type.Optional(
      Type.Intersect([
        ExportDestinationBucketSchema,
        Type.Any({ description: 'The name of the S3 bucket to which the log data was exported.' }),
      ]),
    ),
    destinationPrefix: Type.Optional(
      Type.Intersect([
        ExportDestinationPrefixSchema,
        Type.Any({
          description:
            'The prefix that was used as the start of Amazon S3 key for every object exported.',
        }),
      ]),
    ),
    status: Type.Optional(
      Type.Intersect([
        ExportTaskStatusSchema,
        Type.Any({ description: 'The status of the export task.' }),
      ]),
    ),
    executionInfo: Type.Optional(
      Type.Intersect([
        ExportTaskExecutionInfoSchema,
        Type.Any({ description: 'Execution information about the export task.' }),
      ]),
    ),
  },
  { ref: 'ExportTask', description: 'Represents an export task.' },
)

export type ExportTask = Static<typeof ExportTaskSchema>

export const ExportTasksSchema = Type.Array(ExportTaskSchema, { ref: 'ExportTasks' })

export type ExportTasks = Static<typeof ExportTasksSchema>

export const DescribeExportTasksResponseSchema = Type.Object(
  {
    exportTasks: Type.Optional(
      Type.Intersect([ExportTasksSchema, Type.Any({ description: 'The export tasks.' })]),
    ),
    nextToken: Type.Optional(NextTokenSchema),
  },
  { ref: 'DescribeExportTasksResponse' },
)

export type DescribeExportTasksResponse = Static<typeof DescribeExportTasksResponseSchema>

export const DescribeExportTasksRequestSchema = Type.Object(
  {
    taskId: Type.Optional(
      Type.Intersect([
        ExportTaskIdSchema,
        Type.Any({
          description:
            'The ID of the export task. Specifying a task ID filters the results to one or zero export tasks.',
        }),
      ]),
    ),
    statusCode: Type.Optional(
      Type.Intersect([
        ExportTaskStatusCodeSchema,
        Type.Any({
          description:
            'The status code of the export task. Specifying a status code filters the results to zero or more export tasks.',
        }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The token for the next set of items to return. (You received this token from a previous call.)',
        }),
      ]),
    ),
    limit: Type.Optional(
      Type.Intersect([
        DescribeLimitSchema,
        Type.Any({
          description:
            "The maximum number of items returned. If you don't specify a value, the default is up to 50 items.",
        }),
      ]),
    ),
  },
  { ref: 'DescribeExportTasksRequest' },
)

export type DescribeExportTasksRequest = Static<typeof DescribeExportTasksRequestSchema>

export const DaysSchema = Type.Integer({
  ref: 'Days',
  description:
    '<p>The number of days to retain the log events in the specified log group. Possible values are: 1, 3, 5, 7, 14, 30, 60, 90, 120, 150, 180, 365, 400, 545, 731, 1096, 1827, 2192, 2557, 2922, 3288, and 3653.</p> <p>To set a log group so that its log events do not expire, use <a href="https://docs.aws.amazon.com/AmazonCloudWatchLogs/latest/APIReference/API_DeleteRetentionPolicy.html">DeleteRetentionPolicy</a>. </p>',
})

export type Days = Static<typeof DaysSchema>

export const FilterCountSchema = Type.Integer({ ref: 'FilterCount' })

export type FilterCount = Static<typeof FilterCountSchema>

export const StoredBytesSchema = Type.Integer({ ref: 'StoredBytes', minimum: 0 })

export type StoredBytes = Static<typeof StoredBytesSchema>

export const DataProtectionStatusSchema = Type.Union(
  [
    Type.Literal('ACTIVATED'),
    Type.Literal('DELETED'),
    Type.Literal('ARCHIVED'),
    Type.Literal('DISABLED'),
  ],
  { ref: 'DataProtectionStatus' },
)

export type DataProtectionStatus = Static<typeof DataProtectionStatusSchema>

export const InheritedPropertySchema = Type.Literal('ACCOUNT_DATA_PROTECTION', {
  ref: 'InheritedProperty',
})

export type InheritedProperty = Static<typeof InheritedPropertySchema>

export const InheritedPropertiesSchema = Type.Array(InheritedPropertySchema, {
  ref: 'InheritedProperties',
})

export type InheritedProperties = Static<typeof InheritedPropertiesSchema>

export const LogGroupSchema = Type.Object(
  {
    logGroupName: Type.Optional(
      Type.Intersect([LogGroupNameSchema, Type.Any({ description: 'The name of the log group.' })]),
    ),
    creationTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'The creation time of the log group, expressed as the number of milliseconds after Jan 1, 1970 00:00:00 UTC.',
        }),
      ]),
    ),
    retentionInDays: Type.Optional(DaysSchema),
    metricFilterCount: Type.Optional(
      Type.Intersect([
        FilterCountSchema,
        Type.Any({ description: 'The number of metric filters.' }),
      ]),
    ),
    arn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the log group.' }),
      ]),
    ),
    storedBytes: Type.Optional(
      Type.Intersect([StoredBytesSchema, Type.Any({ description: 'The number of bytes stored.' })]),
    ),
    kmsKeyId: Type.Optional(
      Type.Intersect([
        KmsKeyIdSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the KMS key to use when encrypting log data.',
        }),
      ]),
    ),
    dataProtectionStatus: Type.Optional(
      Type.Intersect([
        DataProtectionStatusSchema,
        Type.Any({
          description:
            'Displays whether this log group has a protection policy, or whether it had one in the past. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatchLogs/latest/APIReference/API_PutDataProtectionPolicy.html">PutDataProtectionPolicy</a>.',
        }),
      ]),
    ),
    inheritedProperties: Type.Optional(
      Type.Intersect([
        InheritedPropertiesSchema,
        Type.Any({
          description:
            'Displays all the properties that this log group has inherited from account-level settings.',
        }),
      ]),
    ),
  },
  { ref: 'LogGroup', description: 'Represents a log group.' },
)

export type LogGroup = Static<typeof LogGroupSchema>

export const LogGroupsSchema = Type.Array(LogGroupSchema, { ref: 'LogGroups' })

export type LogGroups = Static<typeof LogGroupsSchema>

export const DescribeLogGroupsResponseSchema = Type.Object(
  {
    logGroups: Type.Optional(
      Type.Intersect([
        LogGroupsSchema,
        Type.Any({
          description:
            "<p>The log groups.</p> <p>If the <code>retentionInDays</code> value is not included for a log group, then that log group's events do not expire.</p>",
        }),
      ]),
    ),
    nextToken: Type.Optional(NextTokenSchema),
  },
  { ref: 'DescribeLogGroupsResponse' },
)

export type DescribeLogGroupsResponse = Static<typeof DescribeLogGroupsResponseSchema>

export const LogGroupNamePatternSchema = Type.String({
  ref: 'LogGroupNamePattern',
  pattern: '[\\.\\-_/#A-Za-z0-9]*',
  minLength: 0,
  maxLength: 512,
})

export type LogGroupNamePattern = Static<typeof LogGroupNamePatternSchema>

export const IncludeLinkedAccountsSchema = Type.Boolean({ ref: 'IncludeLinkedAccounts' })

export type IncludeLinkedAccounts = Static<typeof IncludeLinkedAccountsSchema>

export const DescribeLogGroupsRequestSchema = Type.Object(
  {
    accountIdentifiers: Type.Optional(
      Type.Intersect([
        AccountIdsSchema,
        Type.Any({
          description:
            'When <code>includeLinkedAccounts</code> is set to <code>True</code>, use this parameter to specify the list of accounts to search. You can specify as many as 20 account IDs in the array. ',
        }),
      ]),
    ),
    logGroupNamePrefix: Type.Optional(
      Type.Intersect([
        LogGroupNameSchema,
        Type.Any({
          description:
            '<p>The prefix to match.</p> <note> <p> <code>logGroupNamePrefix</code> and <code>logGroupNamePattern</code> are mutually exclusive. Only one of these parameters can be passed. </p> </note>',
        }),
      ]),
    ),
    logGroupNamePattern: Type.Optional(
      Type.Intersect([
        LogGroupNamePatternSchema,
        Type.Any({
          description:
            '<p>If you specify a string for this parameter, the operation returns only log groups that have names that match the string based on a case-sensitive substring search. For example, if you specify <code>Foo</code>, log groups named <code>FooBar</code>, <code>aws/Foo</code>, and <code>GroupFoo</code> would match, but <code>foo</code>, <code>F/o/o</code> and <code>Froo</code> would not match.</p> <p>If you specify <code>logGroupNamePattern</code> in your request, then only <code>arn</code>, <code>creationTime</code>, and <code>logGroupName</code> are included in the response. </p> <note> <p> <code>logGroupNamePattern</code> and <code>logGroupNamePrefix</code> are mutually exclusive. Only one of these parameters can be passed. </p> </note>',
        }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The token for the next set of items to return. (You received this token from a previous call.)',
        }),
      ]),
    ),
    limit: Type.Optional(
      Type.Intersect([
        DescribeLimitSchema,
        Type.Any({
          description:
            "The maximum number of items returned. If you don't specify a value, the default is up to 50 items.",
        }),
      ]),
    ),
    includeLinkedAccounts: Type.Optional(
      Type.Intersect([
        IncludeLinkedAccountsSchema,
        Type.Any({
          description:
            '<p>If you are using a monitoring account, set this to <code>True</code> to have the operation return log groups in the accounts listed in <code>accountIdentifiers</code>.</p> <p>If this parameter is set to <code>true</code> and <code>accountIdentifiers</code> contains a null value, the operation returns all log groups in the monitoring account and all log groups in all source accounts that are linked to the monitoring account. </p>',
        }),
      ]),
    ),
  },
  { ref: 'DescribeLogGroupsRequest' },
)

export type DescribeLogGroupsRequest = Static<typeof DescribeLogGroupsRequestSchema>

export const SequenceTokenSchema = Type.String({ ref: 'SequenceToken', minLength: 1 })

export type SequenceToken = Static<typeof SequenceTokenSchema>

export const LogStreamSchema = Type.Object(
  {
    logStreamName: Type.Optional(
      Type.Intersect([
        LogStreamNameSchema,
        Type.Any({ description: 'The name of the log stream.' }),
      ]),
    ),
    creationTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'The creation time of the stream, expressed as the number of milliseconds after <code>Jan 1, 1970 00:00:00 UTC</code>.',
        }),
      ]),
    ),
    firstEventTimestamp: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'The time of the first event, expressed as the number of milliseconds after <code>Jan 1, 1970 00:00:00 UTC</code>.',
        }),
      ]),
    ),
    lastEventTimestamp: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'The time of the most recent log event in the log stream in CloudWatch Logs. This number is expressed as the number of milliseconds after <code>Jan 1, 1970 00:00:00 UTC</code>. The <code>lastEventTime</code> value updates on an eventual consistency basis. It typically updates in less than an hour from ingestion, but in rare situations might take longer.',
        }),
      ]),
    ),
    lastIngestionTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'The ingestion time, expressed as the number of milliseconds after <code>Jan 1, 1970 00:00:00 UTC</code> The <code>lastIngestionTime</code> value updates on an eventual consistency basis. It typically updates in less than an hour after ingestion, but in rare situations might take longer.',
        }),
      ]),
    ),
    uploadSequenceToken: Type.Optional(
      Type.Intersect([
        SequenceTokenSchema,
        Type.Any({
          description:
            "<p>The sequence token.</p> <important> <p>The sequence token is now ignored in <code>PutLogEvents</code> actions. <code>PutLogEvents</code> actions are always accepted regardless of receiving an invalid sequence token. You don't need to obtain <code>uploadSequenceToken</code> to use a <code>PutLogEvents</code> action.</p> </important>",
        }),
      ]),
    ),
    arn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the log stream.' }),
      ]),
    ),
    storedBytes: Type.Optional(
      Type.Intersect([
        StoredBytesSchema,
        Type.Any({
          description:
            '<p>The number of bytes stored.</p> <p> <b>Important:</b> As of June 17, 2019, this parameter is no longer supported for log streams, and is always reported as zero. This change applies only to log streams. The <code>storedBytes</code> parameter for log groups is not affected.</p>Starting on June 17, 2019, this parameter will be deprecated for log streams, and will be reported as zero. This change applies only to log streams. The storedBytes parameter for log groups is not affected.',
          deprecated: true,
        }),
      ]),
    ),
  },
  {
    ref: 'LogStream',
    description:
      'Represents a log stream, which is a sequence of log events from a single emitter of logs.',
  },
)

export type LogStream = Static<typeof LogStreamSchema>

export const LogStreamsSchema = Type.Array(LogStreamSchema, { ref: 'LogStreams' })

export type LogStreams = Static<typeof LogStreamsSchema>

export const DescribeLogStreamsResponseSchema = Type.Object(
  {
    logStreams: Type.Optional(
      Type.Intersect([LogStreamsSchema, Type.Any({ description: 'The log streams.' })]),
    ),
    nextToken: Type.Optional(NextTokenSchema),
  },
  { ref: 'DescribeLogStreamsResponse' },
)

export type DescribeLogStreamsResponse = Static<typeof DescribeLogStreamsResponseSchema>

export const OrderBySchema = Type.Union(
  [Type.Literal('LogStreamName'), Type.Literal('LastEventTime')],
  { ref: 'OrderBy' },
)

export type OrderBy = Static<typeof OrderBySchema>

export const DescendingSchema = Type.Boolean({ ref: 'Descending' })

export type Descending = Static<typeof DescendingSchema>

export const DescribeLogStreamsRequestSchema = Type.Object(
  {
    logGroupName: Type.Optional(
      Type.Intersect([
        LogGroupNameSchema,
        Type.Any({
          description:
            '<p>The name of the log group.</p> <note> <p> You must include either <code>logGroupIdentifier</code> or <code>logGroupName</code>, but not both. </p> </note>',
        }),
      ]),
    ),
    logGroupIdentifier: Type.Optional(
      Type.Intersect([
        LogGroupIdentifierSchema,
        Type.Any({
          description:
            '<p>Specify either the name or ARN of the log group to view. If the log group is in a source account and you are using a monitoring account, you must use the log group ARN.</p> <note> <p> You must include either <code>logGroupIdentifier</code> or <code>logGroupName</code>, but not both. </p> </note>',
        }),
      ]),
    ),
    logStreamNamePrefix: Type.Optional(
      Type.Intersect([
        LogStreamNameSchema,
        Type.Any({
          description:
            '<p>The prefix to match.</p> <p>If <code>orderBy</code> is <code>LastEventTime</code>, you cannot specify this parameter.</p>',
        }),
      ]),
    ),
    orderBy: Type.Optional(
      Type.Intersect([
        OrderBySchema,
        Type.Any({
          description:
            '<p>If the value is <code>LogStreamName</code>, the results are ordered by log stream name. If the value is <code>LastEventTime</code>, the results are ordered by the event time. The default value is <code>LogStreamName</code>.</p> <p>If you order the results by event time, you cannot specify the <code>logStreamNamePrefix</code> parameter.</p> <p> <code>lastEventTimestamp</code> represents the time of the most recent log event in the log stream in CloudWatch Logs. This number is expressed as the number of milliseconds after <code>Jan 1, 1970 00:00:00 UTC</code>. <code>lastEventTimestamp</code> updates on an eventual consistency basis. It typically updates in less than an hour from ingestion, but in rare situations might take longer.</p>',
        }),
      ]),
    ),
    descending: Type.Optional(
      Type.Intersect([
        DescendingSchema,
        Type.Any({
          description:
            'If the value is true, results are returned in descending order. If the value is to false, results are returned in ascending order. The default value is false.',
        }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The token for the next set of items to return. (You received this token from a previous call.)',
        }),
      ]),
    ),
    limit: Type.Optional(
      Type.Intersect([
        DescribeLimitSchema,
        Type.Any({
          description:
            "The maximum number of items returned. If you don't specify a value, the default is up to 50 items.",
        }),
      ]),
    ),
  },
  { ref: 'DescribeLogStreamsRequest' },
)

export type DescribeLogStreamsRequest = Static<typeof DescribeLogStreamsRequestSchema>

export const FilterPatternSchema = Type.String({
  ref: 'FilterPattern',
  minLength: 0,
  maxLength: 1024,
  description:
    'A symbolic description of how CloudWatch Logs should interpret the data in each log event. For example, a log event can contain timestamps, IP addresses, strings, and so on. You use the filter pattern to specify what to look for in the log event message.',
})

export type FilterPattern = Static<typeof FilterPatternSchema>

export const MetricNameSchema = Type.String({
  ref: 'MetricName',
  pattern: '[^:*$]*',
  maxLength: 255,
  description:
    'The name of the CloudWatch metric to which the monitored log information should be published. For example, you might publish to a metric named ErrorCount.',
})

export type MetricName = Static<typeof MetricNameSchema>

export const MetricNamespaceSchema = Type.String({
  ref: 'MetricNamespace',
  pattern: '[^:*$]*',
  maxLength: 255,
})

export type MetricNamespace = Static<typeof MetricNamespaceSchema>

export const MetricValueSchema = Type.String({
  ref: 'MetricValue',
  maxLength: 100,
  description:
    "The value to publish to the CloudWatch metric. For example, if you're counting the occurrences of a term like <code>Error</code>, the value is <code>1</code> for each occurrence. If you're counting the bytes transferred, the value is the value in the log event.",
})

export type MetricValue = Static<typeof MetricValueSchema>

export const DefaultValueSchema = Type.Number({ ref: 'DefaultValue' })

export type DefaultValue = Static<typeof DefaultValueSchema>

export const DimensionsValueSchema = Type.String({ ref: 'DimensionsValue', maxLength: 255 })

export type DimensionsValue = Static<typeof DimensionsValueSchema>

export const DimensionsSchema = Type.Record(Type.String(), DimensionsValueSchema, {
  ref: 'Dimensions',
})

export type Dimensions = Static<typeof DimensionsSchema>

export const StandardUnitSchema = Type.Union(
  [
    Type.Literal('Seconds'),
    Type.Literal('Microseconds'),
    Type.Literal('Milliseconds'),
    Type.Literal('Bytes'),
    Type.Literal('Kilobytes'),
    Type.Literal('Megabytes'),
    Type.Literal('Gigabytes'),
    Type.Literal('Terabytes'),
    Type.Literal('Bits'),
    Type.Literal('Kilobits'),
    Type.Literal('Megabits'),
    Type.Literal('Gigabits'),
    Type.Literal('Terabits'),
    Type.Literal('Percent'),
    Type.Literal('Count'),
    Type.Literal('Bytes/Second'),
    Type.Literal('Kilobytes/Second'),
    Type.Literal('Megabytes/Second'),
    Type.Literal('Gigabytes/Second'),
    Type.Literal('Terabytes/Second'),
    Type.Literal('Bits/Second'),
    Type.Literal('Kilobits/Second'),
    Type.Literal('Megabits/Second'),
    Type.Literal('Gigabits/Second'),
    Type.Literal('Terabits/Second'),
    Type.Literal('Count/Second'),
    Type.Literal('None'),
  ],
  { ref: 'StandardUnit' },
)

export type StandardUnit = Static<typeof StandardUnitSchema>

export const MetricTransformationSchema = Type.Object(
  {
    metricName: Type.Intersect([
      MetricNameSchema,
      Type.Any({ description: 'The name of the CloudWatch metric.' }),
    ]),
    metricNamespace: Type.Intersect([
      MetricNamespaceSchema,
      Type.Any({
        description:
          'A custom namespace to contain your metric in CloudWatch. Use namespaces to group together metrics that are similar. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/cloudwatch_concepts.html#Namespace">Namespaces</a>.',
      }),
    ]),
    metricValue: Type.Intersect([
      MetricValueSchema,
      Type.Any({
        description:
          'The value to publish to the CloudWatch metric when a filter pattern matches a log event.',
      }),
    ]),
    defaultValue: Type.Optional(
      Type.Intersect([
        DefaultValueSchema,
        Type.Any({
          description:
            '(Optional) The value to emit when a filter pattern does not match a log event. This value can be null.',
        }),
      ]),
    ),
    dimensions: Type.Optional(
      Type.Intersect([
        DimensionsSchema,
        Type.Any({
          description:
            '<p>The fields to use as dimensions for the metric. One metric filter can include as many as three dimensions.</p> <important> <p>Metrics extracted from log events are charged as custom metrics. To prevent unexpected high charges, do not specify high-cardinality fields such as <code>IPAddress</code> or <code>requestID</code> as dimensions. Each different value found for a dimension is treated as a separate metric and accrues charges as a separate custom metric. </p> <p>CloudWatch Logs disables a metric filter if it generates 1000 different name/value pairs for your specified dimensions within a certain amount of time. This helps to prevent accidental high charges.</p> <p>You can also set up a billing alarm to alert you if your charges are higher than expected. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/monitor_estimated_charges_with_cloudwatch.html"> Creating a Billing Alarm to Monitor Your Estimated Amazon Web Services Charges</a>. </p> </important>',
        }),
      ]),
    ),
    unit: Type.Optional(
      Type.Intersect([
        StandardUnitSchema,
        Type.Any({
          description:
            'The unit to assign to the metric. If you omit this, the unit is set as <code>None</code>.',
        }),
      ]),
    ),
  },
  {
    ref: 'MetricTransformation',
    description:
      'Indicates how to transform ingested log events to metric data in a CloudWatch metric.',
  },
)

export type MetricTransformation = Static<typeof MetricTransformationSchema>

export const MetricTransformationsSchema = Type.Array(MetricTransformationSchema, {
  ref: 'MetricTransformations',
  minItems: 1,
  maxItems: 1,
})

export type MetricTransformations = Static<typeof MetricTransformationsSchema>

export const MetricFilterSchema = Type.Object(
  {
    filterName: Type.Optional(
      Type.Intersect([
        FilterNameSchema,
        Type.Any({ description: 'The name of the metric filter.' }),
      ]),
    ),
    filterPattern: Type.Optional(FilterPatternSchema),
    metricTransformations: Type.Optional(
      Type.Intersect([
        MetricTransformationsSchema,
        Type.Any({ description: 'The metric transformations.' }),
      ]),
    ),
    creationTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'The creation time of the metric filter, expressed as the number of milliseconds after <code>Jan 1, 1970 00:00:00 UTC</code>.',
        }),
      ]),
    ),
    logGroupName: Type.Optional(
      Type.Intersect([LogGroupNameSchema, Type.Any({ description: 'The name of the log group.' })]),
    ),
  },
  {
    ref: 'MetricFilter',
    description:
      'Metric filters express how CloudWatch Logs would extract metric observations from ingested log events and transform them into metric data in a CloudWatch metric.',
  },
)

export type MetricFilter = Static<typeof MetricFilterSchema>

export const MetricFiltersSchema = Type.Array(MetricFilterSchema, { ref: 'MetricFilters' })

export type MetricFilters = Static<typeof MetricFiltersSchema>

export const DescribeMetricFiltersResponseSchema = Type.Object(
  {
    metricFilters: Type.Optional(
      Type.Intersect([MetricFiltersSchema, Type.Any({ description: 'The metric filters.' })]),
    ),
    nextToken: Type.Optional(NextTokenSchema),
  },
  { ref: 'DescribeMetricFiltersResponse' },
)

export type DescribeMetricFiltersResponse = Static<typeof DescribeMetricFiltersResponseSchema>

export const DescribeMetricFiltersRequestSchema = Type.Object(
  {
    logGroupName: Type.Optional(
      Type.Intersect([LogGroupNameSchema, Type.Any({ description: 'The name of the log group.' })]),
    ),
    filterNamePrefix: Type.Optional(
      Type.Intersect([
        FilterNameSchema,
        Type.Any({
          description:
            'The prefix to match. CloudWatch Logs uses the value that you set here only if you also include the <code>logGroupName</code> parameter in your request.',
        }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The token for the next set of items to return. (You received this token from a previous call.)',
        }),
      ]),
    ),
    limit: Type.Optional(
      Type.Intersect([
        DescribeLimitSchema,
        Type.Any({
          description:
            "The maximum number of items returned. If you don't specify a value, the default is up to 50 items.",
        }),
      ]),
    ),
    metricName: Type.Optional(
      Type.Intersect([
        MetricNameSchema,
        Type.Any({
          description:
            'Filters results to include only those with the specified metric name. If you include this parameter in your request, you must also include the <code>metricNamespace</code> parameter.',
        }),
      ]),
    ),
    metricNamespace: Type.Optional(
      Type.Intersect([
        MetricNamespaceSchema,
        Type.Any({
          description:
            'Filters results to include only those in the specified namespace. If you include this parameter in your request, you must also include the <code>metricName</code> parameter.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeMetricFiltersRequest' },
)

export type DescribeMetricFiltersRequest = Static<typeof DescribeMetricFiltersRequestSchema>

export const QueryStringSchema = Type.String({ ref: 'QueryString', minLength: 0, maxLength: 10000 })

export type QueryString = Static<typeof QueryStringSchema>

export const QueryStatusSchema = Type.Union(
  [
    Type.Literal('Scheduled'),
    Type.Literal('Running'),
    Type.Literal('Complete'),
    Type.Literal('Failed'),
    Type.Literal('Cancelled'),
    Type.Literal('Timeout'),
    Type.Literal('Unknown'),
  ],
  { ref: 'QueryStatus' },
)

export type QueryStatus = Static<typeof QueryStatusSchema>

export const QueryInfoSchema = Type.Object(
  {
    queryId: Type.Optional(
      Type.Intersect([
        QueryIdSchema,
        Type.Any({ description: 'The unique ID number of this query.' }),
      ]),
    ),
    queryString: Type.Optional(
      Type.Intersect([
        QueryStringSchema,
        Type.Any({ description: 'The query string used in this query.' }),
      ]),
    ),
    status: Type.Optional(
      Type.Intersect([
        QueryStatusSchema,
        Type.Any({
          description:
            'The status of this query. Possible values are <code>Cancelled</code>, <code>Complete</code>, <code>Failed</code>, <code>Running</code>, <code>Scheduled</code>, and <code>Unknown</code>.',
        }),
      ]),
    ),
    createTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The date and time that this query was created.' }),
      ]),
    ),
    logGroupName: Type.Optional(
      Type.Intersect([
        LogGroupNameSchema,
        Type.Any({ description: 'The name of the log group scanned by this query.' }),
      ]),
    ),
  },
  {
    ref: 'QueryInfo',
    description:
      'Information about one CloudWatch Logs Insights query that matches the request in a <code>DescribeQueries</code> operation. ',
  },
)

export type QueryInfo = Static<typeof QueryInfoSchema>

export const QueryInfoListSchema = Type.Array(QueryInfoSchema, { ref: 'QueryInfoList' })

export type QueryInfoList = Static<typeof QueryInfoListSchema>

export const DescribeQueriesResponseSchema = Type.Object(
  {
    queries: Type.Optional(
      Type.Intersect([
        QueryInfoListSchema,
        Type.Any({ description: 'The list of queries that match the request.' }),
      ]),
    ),
    nextToken: Type.Optional(NextTokenSchema),
  },
  { ref: 'DescribeQueriesResponse' },
)

export type DescribeQueriesResponse = Static<typeof DescribeQueriesResponseSchema>

export const DescribeQueriesMaxResultsSchema = Type.Integer({
  ref: 'DescribeQueriesMaxResults',
  minimum: 1,
  maximum: 1000,
})

export type DescribeQueriesMaxResults = Static<typeof DescribeQueriesMaxResultsSchema>

export const DescribeQueriesRequestSchema = Type.Object(
  {
    logGroupName: Type.Optional(
      Type.Intersect([
        LogGroupNameSchema,
        Type.Any({
          description: 'Limits the returned queries to only those for the specified log group.',
        }),
      ]),
    ),
    status: Type.Optional(
      Type.Intersect([
        QueryStatusSchema,
        Type.Any({
          description:
            'Limits the returned queries to only those that have the specified status. Valid values are <code>Cancelled</code>, <code>Complete</code>, <code>Failed</code>, <code>Running</code>, and <code>Scheduled</code>.',
        }),
      ]),
    ),
    maxResults: Type.Optional(
      Type.Intersect([
        DescribeQueriesMaxResultsSchema,
        Type.Any({ description: 'Limits the number of returned queries to the specified number.' }),
      ]),
    ),
    nextToken: Type.Optional(NextTokenSchema),
  },
  { ref: 'DescribeQueriesRequest' },
)

export type DescribeQueriesRequest = Static<typeof DescribeQueriesRequestSchema>

export const QueryDefinitionNameSchema = Type.String({
  ref: 'QueryDefinitionName',
  minLength: 1,
  maxLength: 255,
})

export type QueryDefinitionName = Static<typeof QueryDefinitionNameSchema>

export const QueryDefinitionStringSchema = Type.String({
  ref: 'QueryDefinitionString',
  minLength: 1,
  maxLength: 10000,
})

export type QueryDefinitionString = Static<typeof QueryDefinitionStringSchema>

export const LogGroupNamesSchema = Type.Array(LogGroupNameSchema, { ref: 'LogGroupNames' })

export type LogGroupNames = Static<typeof LogGroupNamesSchema>

export const QueryDefinitionSchema = Type.Object(
  {
    queryDefinitionId: Type.Optional(
      Type.Intersect([
        QueryIdSchema,
        Type.Any({ description: 'The unique ID of the query definition.' }),
      ]),
    ),
    name: Type.Optional(
      Type.Intersect([
        QueryDefinitionNameSchema,
        Type.Any({ description: 'The name of the query definition.' }),
      ]),
    ),
    queryString: Type.Optional(
      Type.Intersect([
        QueryDefinitionStringSchema,
        Type.Any({
          description:
            'The query string to use for this definition. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/CWL_QuerySyntax.html">CloudWatch Logs Insights Query Syntax</a>.',
        }),
      ]),
    ),
    lastModified: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The date that the query definition was most recently modified.' }),
      ]),
    ),
    logGroupNames: Type.Optional(
      Type.Intersect([
        LogGroupNamesSchema,
        Type.Any({
          description:
            'If this query definition contains a list of log groups that it is limited to, that list appears here.',
        }),
      ]),
    ),
  },
  {
    ref: 'QueryDefinition',
    description:
      'This structure contains details about a saved CloudWatch Logs Insights query definition.',
  },
)

export type QueryDefinition = Static<typeof QueryDefinitionSchema>

export const QueryDefinitionListSchema = Type.Array(QueryDefinitionSchema, {
  ref: 'QueryDefinitionList',
})

export type QueryDefinitionList = Static<typeof QueryDefinitionListSchema>

export const DescribeQueryDefinitionsResponseSchema = Type.Object(
  {
    queryDefinitions: Type.Optional(
      Type.Intersect([
        QueryDefinitionListSchema,
        Type.Any({ description: 'The list of query definitions that match your request.' }),
      ]),
    ),
    nextToken: Type.Optional(NextTokenSchema),
  },
  { ref: 'DescribeQueryDefinitionsResponse' },
)

export type DescribeQueryDefinitionsResponse = Static<typeof DescribeQueryDefinitionsResponseSchema>

export const QueryListMaxResultsSchema = Type.Integer({
  ref: 'QueryListMaxResults',
  minimum: 1,
  maximum: 1000,
})

export type QueryListMaxResults = Static<typeof QueryListMaxResultsSchema>

export const DescribeQueryDefinitionsRequestSchema = Type.Object(
  {
    queryDefinitionNamePrefix: Type.Optional(
      Type.Intersect([
        QueryDefinitionNameSchema,
        Type.Any({
          description:
            'Use this parameter to filter your results to only the query definitions that have names that start with the prefix you specify.',
        }),
      ]),
    ),
    maxResults: Type.Optional(
      Type.Intersect([
        QueryListMaxResultsSchema,
        Type.Any({
          description: 'Limits the number of returned query definitions to the specified number.',
        }),
      ]),
    ),
    nextToken: Type.Optional(NextTokenSchema),
  },
  { ref: 'DescribeQueryDefinitionsRequest' },
)

export type DescribeQueryDefinitionsRequest = Static<typeof DescribeQueryDefinitionsRequestSchema>

export const PolicyDocumentSchema = Type.String({
  ref: 'PolicyDocument',
  minLength: 1,
  maxLength: 5120,
})

export type PolicyDocument = Static<typeof PolicyDocumentSchema>

export const ResourcePolicySchema = Type.Object(
  {
    policyName: Type.Optional(
      Type.Intersect([
        PolicyNameSchema,
        Type.Any({ description: 'The name of the resource policy.' }),
      ]),
    ),
    policyDocument: Type.Optional(
      Type.Intersect([
        PolicyDocumentSchema,
        Type.Any({ description: 'The details of the policy.' }),
      ]),
    ),
    lastUpdatedTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'Timestamp showing when this policy was last updated, expressed as the number of milliseconds after <code>Jan 1, 1970 00:00:00 UTC</code>.',
        }),
      ]),
    ),
  },
  {
    ref: 'ResourcePolicy',
    description:
      'A policy enabling one or more entities to put logs to a log group in this account.',
  },
)

export type ResourcePolicy = Static<typeof ResourcePolicySchema>

export const ResourcePoliciesSchema = Type.Array(ResourcePolicySchema, { ref: 'ResourcePolicies' })

export type ResourcePolicies = Static<typeof ResourcePoliciesSchema>

export const DescribeResourcePoliciesResponseSchema = Type.Object(
  {
    resourcePolicies: Type.Optional(
      Type.Intersect([
        ResourcePoliciesSchema,
        Type.Any({ description: 'The resource policies that exist in this account.' }),
      ]),
    ),
    nextToken: Type.Optional(NextTokenSchema),
  },
  { ref: 'DescribeResourcePoliciesResponse' },
)

export type DescribeResourcePoliciesResponse = Static<typeof DescribeResourcePoliciesResponseSchema>

export const DescribeResourcePoliciesRequestSchema = Type.Object(
  {
    nextToken: Type.Optional(NextTokenSchema),
    limit: Type.Optional(
      Type.Intersect([
        DescribeLimitSchema,
        Type.Any({
          description:
            'The maximum number of resource policies to be displayed with one call of this API.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeResourcePoliciesRequest' },
)

export type DescribeResourcePoliciesRequest = Static<typeof DescribeResourcePoliciesRequestSchema>

export const DestinationArnSchema = Type.String({ ref: 'DestinationArn', minLength: 1 })

export type DestinationArn = Static<typeof DestinationArnSchema>

export const DistributionSchema = Type.Union(
  [Type.Literal('Random'), Type.Literal('ByLogStream')],
  {
    ref: 'Distribution',
    description:
      'The method used to distribute log data to the destination, which can be either random or grouped by log stream.',
  },
)

export type Distribution = Static<typeof DistributionSchema>

export const SubscriptionFilterSchema = Type.Object(
  {
    filterName: Type.Optional(
      Type.Intersect([
        FilterNameSchema,
        Type.Any({ description: 'The name of the subscription filter.' }),
      ]),
    ),
    logGroupName: Type.Optional(
      Type.Intersect([LogGroupNameSchema, Type.Any({ description: 'The name of the log group.' })]),
    ),
    filterPattern: Type.Optional(FilterPatternSchema),
    destinationArn: Type.Optional(
      Type.Intersect([
        DestinationArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the destination.' }),
      ]),
    ),
    roleArn: Type.Optional(Type.Intersect([RoleArnSchema, Type.Any({ description: '<p/>' })])),
    distribution: Type.Optional(DistributionSchema),
    creationTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'The creation time of the subscription filter, expressed as the number of milliseconds after <code>Jan 1, 1970 00:00:00 UTC</code>.',
        }),
      ]),
    ),
  },
  { ref: 'SubscriptionFilter', description: 'Represents a subscription filter.' },
)

export type SubscriptionFilter = Static<typeof SubscriptionFilterSchema>

export const SubscriptionFiltersSchema = Type.Array(SubscriptionFilterSchema, {
  ref: 'SubscriptionFilters',
})

export type SubscriptionFilters = Static<typeof SubscriptionFiltersSchema>

export const DescribeSubscriptionFiltersResponseSchema = Type.Object(
  {
    subscriptionFilters: Type.Optional(
      Type.Intersect([
        SubscriptionFiltersSchema,
        Type.Any({ description: 'The subscription filters.' }),
      ]),
    ),
    nextToken: Type.Optional(NextTokenSchema),
  },
  { ref: 'DescribeSubscriptionFiltersResponse' },
)

export type DescribeSubscriptionFiltersResponse = Static<
  typeof DescribeSubscriptionFiltersResponseSchema
>

export const DescribeSubscriptionFiltersRequestSchema = Type.Object(
  {
    logGroupName: Type.Intersect([
      LogGroupNameSchema,
      Type.Any({ description: 'The name of the log group.' }),
    ]),
    filterNamePrefix: Type.Optional(
      Type.Intersect([
        FilterNameSchema,
        Type.Any({
          description:
            "The prefix to match. If you don't specify a value, no prefix filter is applied.",
        }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The token for the next set of items to return. (You received this token from a previous call.)',
        }),
      ]),
    ),
    limit: Type.Optional(
      Type.Intersect([
        DescribeLimitSchema,
        Type.Any({
          description:
            "The maximum number of items returned. If you don't specify a value, the default is up to 50 items.",
        }),
      ]),
    ),
  },
  { ref: 'DescribeSubscriptionFiltersRequest' },
)

export type DescribeSubscriptionFiltersRequest = Static<
  typeof DescribeSubscriptionFiltersRequestSchema
>

export const DisassociateKmsKeyRequestSchema = Type.Object(
  {
    logGroupName: Type.Optional(
      Type.Intersect([
        LogGroupNameSchema,
        Type.Any({
          description:
            "<p>The name of the log group.</p> <p>In your <code>DisassociateKmsKey</code> operation, you must specify either the <code>resourceIdentifier</code> parameter or the <code>logGroup</code> parameter, but you can't specify both.</p>",
        }),
      ]),
    ),
    resourceIdentifier: Type.Optional(
      Type.Intersect([
        ResourceIdentifierSchema,
        Type.Any({
          description:
            '<p>Specifies the target for this operation. You must specify one of the following:</p> <ul> <li> <p>Specify the ARN of a log group to stop having CloudWatch Logs use the KMS key to encrypt log events that are ingested and stored by that log group. After you run this operation, CloudWatch Logs encrypts ingested log events with the default CloudWatch Logs method. The log group ARN must be in the following format. Replace <i>REGION</i> and <i>ACCOUNT_ID</i> with your Region and account ID.</p> <p> <code>arn:aws:logs:<i>REGION</i>:<i>ACCOUNT_ID</i>:log-group:<i>LOG_GROUP_NAME</i> </code> </p> </li> <li> <p>Specify the following ARN to stop using this key to encrypt the results of future <a href="https://docs.aws.amazon.com/AmazonCloudWatchLogs/latest/APIReference/API_StartQuery.html">StartQuery</a> operations in this account. Replace <i>REGION</i> and <i>ACCOUNT_ID</i> with your Region and account ID.</p> <p> <code>arn:aws:logs:<i>REGION</i>:<i>ACCOUNT_ID</i>:query-result:*</code> </p> </li> </ul> <p>In your <code>DisssociateKmsKey</code> operation, you must specify either the <code>resourceIdentifier</code> parameter or the <code>logGroup</code> parameter, but you can\'t specify both.</p>',
        }),
      ]),
    ),
  },
  { ref: 'DisassociateKmsKeyRequest' },
)

export type DisassociateKmsKeyRequest = Static<typeof DisassociateKmsKeyRequestSchema>

export const EventMessageSchema = Type.String({ ref: 'EventMessage', minLength: 1 })

export type EventMessage = Static<typeof EventMessageSchema>

export const EventIdSchema = Type.String({ ref: 'EventId' })

export type EventId = Static<typeof EventIdSchema>

export const FilteredLogEventSchema = Type.Object(
  {
    logStreamName: Type.Optional(
      Type.Intersect([
        LogStreamNameSchema,
        Type.Any({ description: 'The name of the log stream to which this event belongs.' }),
      ]),
    ),
    timestamp: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'The time the event occurred, expressed as the number of milliseconds after <code>Jan 1, 1970 00:00:00 UTC</code>.',
        }),
      ]),
    ),
    message: Type.Optional(
      Type.Intersect([
        EventMessageSchema,
        Type.Any({ description: 'The data contained in the log event.' }),
      ]),
    ),
    ingestionTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'The time the event was ingested, expressed as the number of milliseconds after <code>Jan 1, 1970 00:00:00 UTC</code>.',
        }),
      ]),
    ),
    eventId: Type.Optional(
      Type.Intersect([EventIdSchema, Type.Any({ description: 'The ID of the event.' })]),
    ),
  },
  { ref: 'FilteredLogEvent', description: 'Represents a matched event.' },
)

export type FilteredLogEvent = Static<typeof FilteredLogEventSchema>

export const FilteredLogEventsSchema = Type.Array(FilteredLogEventSchema, {
  ref: 'FilteredLogEvents',
})

export type FilteredLogEvents = Static<typeof FilteredLogEventsSchema>

export const LogStreamSearchedCompletelySchema = Type.Boolean({
  ref: 'LogStreamSearchedCompletely',
})

export type LogStreamSearchedCompletely = Static<typeof LogStreamSearchedCompletelySchema>

export const SearchedLogStreamSchema = Type.Object(
  {
    logStreamName: Type.Optional(
      Type.Intersect([
        LogStreamNameSchema,
        Type.Any({ description: 'The name of the log stream.' }),
      ]),
    ),
    searchedCompletely: Type.Optional(
      Type.Intersect([
        LogStreamSearchedCompletelySchema,
        Type.Any({
          description: 'Indicates whether all the events in this log stream were searched.',
        }),
      ]),
    ),
  },
  { ref: 'SearchedLogStream', description: 'Represents the search status of a log stream.' },
)

export type SearchedLogStream = Static<typeof SearchedLogStreamSchema>

export const SearchedLogStreamsSchema = Type.Array(SearchedLogStreamSchema, {
  ref: 'SearchedLogStreams',
})

export type SearchedLogStreams = Static<typeof SearchedLogStreamsSchema>

export const FilterLogEventsResponseSchema = Type.Object(
  {
    events: Type.Optional(
      Type.Intersect([FilteredLogEventsSchema, Type.Any({ description: 'The matched events.' })]),
    ),
    searchedLogStreams: Type.Optional(
      Type.Intersect([
        SearchedLogStreamsSchema,
        Type.Any({
          description:
            '<p> <b>Important</b> As of May 15, 2020, this parameter is no longer supported. This parameter returns an empty list.</p> <p>Indicates which log streams have been searched and whether each has been searched completely.</p>',
        }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The token to use when requesting the next set of items. The token expires after 24 hours.',
        }),
      ]),
    ),
  },
  { ref: 'FilterLogEventsResponse' },
)

export type FilterLogEventsResponse = Static<typeof FilterLogEventsResponseSchema>

export const InputLogStreamNamesSchema = Type.Array(LogStreamNameSchema, {
  ref: 'InputLogStreamNames',
  minItems: 1,
  maxItems: 100,
})

export type InputLogStreamNames = Static<typeof InputLogStreamNamesSchema>

export const EventsLimitSchema = Type.Integer({ ref: 'EventsLimit', minimum: 1, maximum: 10000 })

export type EventsLimit = Static<typeof EventsLimitSchema>

export const InterleavedSchema = Type.Boolean({ ref: 'Interleaved' })

export type Interleaved = Static<typeof InterleavedSchema>

export const UnmaskSchema = Type.Boolean({ ref: 'Unmask' })

export type Unmask = Static<typeof UnmaskSchema>

export const FilterLogEventsRequestSchema = Type.Object(
  {
    logGroupName: Type.Optional(
      Type.Intersect([
        LogGroupNameSchema,
        Type.Any({
          description:
            '<p>The name of the log group to search.</p> <note> <p> You must include either <code>logGroupIdentifier</code> or <code>logGroupName</code>, but not both. </p> </note>',
        }),
      ]),
    ),
    logGroupIdentifier: Type.Optional(
      Type.Intersect([
        LogGroupIdentifierSchema,
        Type.Any({
          description:
            '<p>Specify either the name or ARN of the log group to view log events from. If the log group is in a source account and you are using a monitoring account, you must use the log group ARN.</p> <note> <p> You must include either <code>logGroupIdentifier</code> or <code>logGroupName</code>, but not both. </p> </note>',
        }),
      ]),
    ),
    logStreamNames: Type.Optional(
      Type.Intersect([
        InputLogStreamNamesSchema,
        Type.Any({
          description:
            '<p>Filters the results to only logs from the log streams in this list.</p> <p>If you specify a value for both <code>logStreamNamePrefix</code> and <code>logStreamNames</code>, the action returns an <code>InvalidParameterException</code> error.</p>',
        }),
      ]),
    ),
    logStreamNamePrefix: Type.Optional(
      Type.Intersect([
        LogStreamNameSchema,
        Type.Any({
          description:
            '<p>Filters the results to include only events from log streams that have names starting with this prefix.</p> <p>If you specify a value for both <code>logStreamNamePrefix</code> and <code>logStreamNames</code>, but the value for <code>logStreamNamePrefix</code> does not match any log stream names specified in <code>logStreamNames</code>, the action returns an <code>InvalidParameterException</code> error.</p>',
        }),
      ]),
    ),
    startTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'The start of the time range, expressed as the number of milliseconds after <code>Jan 1, 1970 00:00:00 UTC</code>. Events with a timestamp before this time are not returned.',
        }),
      ]),
    ),
    endTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'The end of the time range, expressed as the number of milliseconds after <code>Jan 1, 1970 00:00:00 UTC</code>. Events with a timestamp later than this time are not returned.',
        }),
      ]),
    ),
    filterPattern: Type.Optional(
      Type.Intersect([
        FilterPatternSchema,
        Type.Any({
          description:
            '<p>The filter pattern to use. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/FilterAndPatternSyntax.html">Filter and Pattern Syntax</a>.</p> <p>If not provided, all the events are matched.</p>',
        }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The token for the next set of events to return. (You received this token from a previous call.)',
        }),
      ]),
    ),
    limit: Type.Optional(
      Type.Intersect([
        EventsLimitSchema,
        Type.Any({
          description: 'The maximum number of events to return. The default is 10,000 events.',
        }),
      ]),
    ),
    interleaved: Type.Optional(
      Type.Intersect([
        InterleavedSchema,
        Type.Any({
          description:
            '<p>If the value is true, the operation attempts to provide responses that contain events from multiple log streams within the log group, interleaved in a single response. If the value is false, all the matched log events in the first log stream are searched first, then those in the next log stream, and so on.</p> <p> <b>Important</b> As of June 17, 2019, this parameter is ignored and the value is assumed to be true. The response from this operation always interleaves events from multiple log streams within a log group.</p>Starting on June 17, 2019, this parameter will be ignored and the value will be assumed to be true. The response from this operation will always interleave events from multiple log streams within a log group.',
          deprecated: true,
        }),
      ]),
    ),
    unmask: Type.Optional(
      Type.Intersect([
        UnmaskSchema,
        Type.Any({
          description:
            '<p>Specify <code>true</code> to display the log event fields with all sensitive data unmasked and visible. The default is <code>false</code>.</p> <p>To use this operation with this parameter, you must be signed into an account with the <code>logs:Unmask</code> permission.</p>',
        }),
      ]),
    ),
  },
  { ref: 'FilterLogEventsRequest' },
)

export type FilterLogEventsRequest = Static<typeof FilterLogEventsRequestSchema>

export const DataProtectionPolicyDocumentSchema = Type.String({
  ref: 'DataProtectionPolicyDocument',
})

export type DataProtectionPolicyDocument = Static<typeof DataProtectionPolicyDocumentSchema>

export const GetDataProtectionPolicyResponseSchema = Type.Object(
  {
    logGroupIdentifier: Type.Optional(
      Type.Intersect([
        LogGroupIdentifierSchema,
        Type.Any({ description: 'The log group name or ARN that you specified in your request.' }),
      ]),
    ),
    policyDocument: Type.Optional(
      Type.Intersect([
        DataProtectionPolicyDocumentSchema,
        Type.Any({ description: 'The data protection policy document for this log group.' }),
      ]),
    ),
    lastUpdatedTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The date and time that this policy was most recently updated.' }),
      ]),
    ),
  },
  { ref: 'GetDataProtectionPolicyResponse' },
)

export type GetDataProtectionPolicyResponse = Static<typeof GetDataProtectionPolicyResponseSchema>

export const GetDataProtectionPolicyRequestSchema = Type.Object(
  {
    logGroupIdentifier: Type.Intersect([
      LogGroupIdentifierSchema,
      Type.Any({
        description:
          'The name or ARN of the log group that contains the data protection policy that you want to see.',
      }),
    ]),
  },
  { ref: 'GetDataProtectionPolicyRequest' },
)

export type GetDataProtectionPolicyRequest = Static<typeof GetDataProtectionPolicyRequestSchema>

export const OutputLogEventSchema = Type.Object(
  {
    timestamp: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'The time the event occurred, expressed as the number of milliseconds after <code>Jan 1, 1970 00:00:00 UTC</code>.',
        }),
      ]),
    ),
    message: Type.Optional(
      Type.Intersect([
        EventMessageSchema,
        Type.Any({ description: 'The data contained in the log event.' }),
      ]),
    ),
    ingestionTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'The time the event was ingested, expressed as the number of milliseconds after <code>Jan 1, 1970 00:00:00 UTC</code>.',
        }),
      ]),
    ),
  },
  { ref: 'OutputLogEvent', description: 'Represents a log event.' },
)

export type OutputLogEvent = Static<typeof OutputLogEventSchema>

export const OutputLogEventsSchema = Type.Array(OutputLogEventSchema, { ref: 'OutputLogEvents' })

export type OutputLogEvents = Static<typeof OutputLogEventsSchema>

export const GetLogEventsResponseSchema = Type.Object(
  {
    events: Type.Optional(
      Type.Intersect([OutputLogEventsSchema, Type.Any({ description: 'The events.' })]),
    ),
    nextForwardToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The token for the next set of items in the forward direction. The token expires after 24 hours. If you have reached the end of the stream, it returns the same token you passed in.',
        }),
      ]),
    ),
    nextBackwardToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The token for the next set of items in the backward direction. The token expires after 24 hours. This token is not null. If you have reached the end of the stream, it returns the same token you passed in.',
        }),
      ]),
    ),
  },
  { ref: 'GetLogEventsResponse' },
)

export type GetLogEventsResponse = Static<typeof GetLogEventsResponseSchema>

export const StartFromHeadSchema = Type.Boolean({ ref: 'StartFromHead' })

export type StartFromHead = Static<typeof StartFromHeadSchema>

export const GetLogEventsRequestSchema = Type.Object(
  {
    logGroupName: Type.Optional(
      Type.Intersect([
        LogGroupNameSchema,
        Type.Any({
          description:
            '<p>The name of the log group.</p> <note> <p> You must include either <code>logGroupIdentifier</code> or <code>logGroupName</code>, but not both. </p> </note>',
        }),
      ]),
    ),
    logGroupIdentifier: Type.Optional(
      Type.Intersect([
        LogGroupIdentifierSchema,
        Type.Any({
          description:
            '<p>Specify either the name or ARN of the log group to view events from. If the log group is in a source account and you are using a monitoring account, you must use the log group ARN.</p> <note> <p> You must include either <code>logGroupIdentifier</code> or <code>logGroupName</code>, but not both. </p> </note>',
        }),
      ]),
    ),
    logStreamName: Type.Intersect([
      LogStreamNameSchema,
      Type.Any({ description: 'The name of the log stream.' }),
    ]),
    startTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'The start of the time range, expressed as the number of milliseconds after <code>Jan 1, 1970 00:00:00 UTC</code>. Events with a timestamp equal to this time or later than this time are included. Events with a timestamp earlier than this time are not included.',
        }),
      ]),
    ),
    endTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'The end of the time range, expressed as the number of milliseconds after <code>Jan 1, 1970 00:00:00 UTC</code>. Events with a timestamp equal to or later than this time are not included.',
        }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The token for the next set of items to return. (You received this token from a previous call.)',
        }),
      ]),
    ),
    limit: Type.Optional(
      Type.Intersect([
        EventsLimitSchema,
        Type.Any({
          description:
            "The maximum number of log events returned. If you don't specify a limit, the default is as many log events as can fit in a response size of 1 MB (up to 10,000 log events).",
        }),
      ]),
    ),
    startFromHead: Type.Optional(
      Type.Intersect([
        StartFromHeadSchema,
        Type.Any({
          description:
            '<p>If the value is true, the earliest log events are returned first. If the value is false, the latest log events are returned first. The default value is false.</p> <p>If you are using a previous <code>nextForwardToken</code> value as the <code>nextToken</code> in this operation, you must specify <code>true</code> for <code>startFromHead</code>.</p>',
        }),
      ]),
    ),
    unmask: Type.Optional(
      Type.Intersect([
        UnmaskSchema,
        Type.Any({
          description:
            '<p>Specify <code>true</code> to display the log event fields with all sensitive data unmasked and visible. The default is <code>false</code>.</p> <p>To use this operation with this parameter, you must be signed into an account with the <code>logs:Unmask</code> permission.</p>',
        }),
      ]),
    ),
  },
  { ref: 'GetLogEventsRequest' },
)

export type GetLogEventsRequest = Static<typeof GetLogEventsRequestSchema>

export const FieldSchema = Type.String({ ref: 'Field' })

export type Field = Static<typeof FieldSchema>

export const PercentageSchema = Type.Integer({ ref: 'Percentage', minimum: 0, maximum: 100 })

export type Percentage = Static<typeof PercentageSchema>

export const LogGroupFieldSchema = Type.Object(
  {
    name: Type.Optional(
      Type.Intersect([FieldSchema, Type.Any({ description: 'The name of a log field.' })]),
    ),
    percent: Type.Optional(
      Type.Intersect([
        PercentageSchema,
        Type.Any({ description: 'The percentage of log events queried that contained the field.' }),
      ]),
    ),
  },
  {
    ref: 'LogGroupField',
    description:
      'The fields contained in log events found by a <code>GetLogGroupFields</code> operation, along with the percentage of queried log events in which each field appears.',
  },
)

export type LogGroupField = Static<typeof LogGroupFieldSchema>

export const LogGroupFieldListSchema = Type.Array(LogGroupFieldSchema, { ref: 'LogGroupFieldList' })

export type LogGroupFieldList = Static<typeof LogGroupFieldListSchema>

export const GetLogGroupFieldsResponseSchema = Type.Object(
  {
    logGroupFields: Type.Optional(
      Type.Intersect([
        LogGroupFieldListSchema,
        Type.Any({
          description:
            'The array of fields found in the query. Each object in the array contains the name of the field, along with the percentage of time it appeared in the log events that were queried.',
        }),
      ]),
    ),
  },
  { ref: 'GetLogGroupFieldsResponse' },
)

export type GetLogGroupFieldsResponse = Static<typeof GetLogGroupFieldsResponseSchema>

export const GetLogGroupFieldsRequestSchema = Type.Object(
  {
    logGroupName: Type.Optional(
      Type.Intersect([
        LogGroupNameSchema,
        Type.Any({
          description:
            '<p>The name of the log group to search.</p> <note> <p> You must include either <code>logGroupIdentifier</code> or <code>logGroupName</code>, but not both. </p> </note>',
        }),
      ]),
    ),
    time: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            '<p>The time to set as the center of the query. If you specify <code>time</code>, the 8 minutes before and 8 minutes after this time are searched. If you omit <code>time</code>, the most recent 15 minutes up to the current time are searched.</p> <p>The <code>time</code> value is specified as epoch time, which is the number of seconds since <code>January 1, 1970, 00:00:00 UTC</code>.</p>',
        }),
      ]),
    ),
    logGroupIdentifier: Type.Optional(
      Type.Intersect([
        LogGroupIdentifierSchema,
        Type.Any({
          description:
            '<p>Specify either the name or ARN of the log group to view. If the log group is in a source account and you are using a monitoring account, you must specify the ARN.</p> <note> <p> You must include either <code>logGroupIdentifier</code> or <code>logGroupName</code>, but not both. </p> </note>',
        }),
      ]),
    ),
  },
  { ref: 'GetLogGroupFieldsRequest' },
)

export type GetLogGroupFieldsRequest = Static<typeof GetLogGroupFieldsRequestSchema>

export const ValueSchema = Type.String({ ref: 'Value' })

export type Value = Static<typeof ValueSchema>

export const LogRecordSchema = Type.Record(Type.String(), ValueSchema, { ref: 'LogRecord' })

export type LogRecord = Static<typeof LogRecordSchema>

export const GetLogRecordResponseSchema = Type.Object(
  {
    logRecord: Type.Optional(
      Type.Intersect([
        LogRecordSchema,
        Type.Any({ description: 'The requested log event, as a JSON string.' }),
      ]),
    ),
  },
  { ref: 'GetLogRecordResponse' },
)

export type GetLogRecordResponse = Static<typeof GetLogRecordResponseSchema>

export const LogRecordPointerSchema = Type.String({ ref: 'LogRecordPointer' })

export type LogRecordPointer = Static<typeof LogRecordPointerSchema>

export const GetLogRecordRequestSchema = Type.Object(
  {
    logRecordPointer: Type.Intersect([
      LogRecordPointerSchema,
      Type.Any({
        description:
          'The pointer corresponding to the log event record you want to retrieve. You get this from the response of a <code>GetQueryResults</code> operation. In that response, the value of the <code>@ptr</code> field for a log event is the value to use as <code>logRecordPointer</code> to retrieve that complete log event record.',
      }),
    ]),
    unmask: Type.Optional(
      Type.Intersect([
        UnmaskSchema,
        Type.Any({
          description:
            '<p>Specify <code>true</code> to display the log event fields with all sensitive data unmasked and visible. The default is <code>false</code>.</p> <p>To use this operation with this parameter, you must be signed into an account with the <code>logs:Unmask</code> permission.</p>',
        }),
      ]),
    ),
  },
  { ref: 'GetLogRecordRequest' },
)

export type GetLogRecordRequest = Static<typeof GetLogRecordRequestSchema>

export const ResultFieldSchema = Type.Object(
  {
    field: Type.Optional(
      Type.Intersect([FieldSchema, Type.Any({ description: 'The log event field.' })]),
    ),
    value: Type.Optional(
      Type.Intersect([ValueSchema, Type.Any({ description: 'The value of this field.' })]),
    ),
  },
  {
    ref: 'ResultField',
    description:
      '<p>Contains one field from one log event returned by a CloudWatch Logs Insights query, along with the value of that field.</p> <p>For more information about the fields that are generated by CloudWatch logs, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/CWL_AnalyzeLogData-discoverable-fields.html">Supported Logs and Discovered Fields</a>.</p>',
  },
)

export type ResultField = Static<typeof ResultFieldSchema>

export const ResultRowsSchema = Type.Array(ResultFieldSchema, { ref: 'ResultRows' })

export type ResultRows = Static<typeof ResultRowsSchema>

export const QueryResultsSchema = Type.Array(ResultRowsSchema, { ref: 'QueryResults' })

export type QueryResults = Static<typeof QueryResultsSchema>

export const StatsValueSchema = Type.Number({ ref: 'StatsValue' })

export type StatsValue = Static<typeof StatsValueSchema>

export const QueryStatisticsSchema = Type.Object(
  {
    recordsMatched: Type.Optional(
      Type.Intersect([
        StatsValueSchema,
        Type.Any({ description: 'The number of log events that matched the query string.' }),
      ]),
    ),
    recordsScanned: Type.Optional(
      Type.Intersect([
        StatsValueSchema,
        Type.Any({ description: 'The total number of log events scanned during the query.' }),
      ]),
    ),
    bytesScanned: Type.Optional(
      Type.Intersect([
        StatsValueSchema,
        Type.Any({
          description: 'The total number of bytes in the log events scanned during the query.',
        }),
      ]),
    ),
  },
  {
    ref: 'QueryStatistics',
    description:
      'Contains the number of log events scanned by the query, the number of log events that matched the query criteria, and the total number of bytes in the log events that were scanned.',
  },
)

export type QueryStatistics = Static<typeof QueryStatisticsSchema>

export const EncryptionKeySchema = Type.String({ ref: 'EncryptionKey', maxLength: 256 })

export type EncryptionKey = Static<typeof EncryptionKeySchema>

export const GetQueryResultsResponseSchema = Type.Object(
  {
    results: Type.Optional(
      Type.Intersect([
        QueryResultsSchema,
        Type.Any({
          description:
            '<p>The log events that matched the query criteria during the most recent time it ran.</p> <p>The <code>results</code> value is an array of arrays. Each log event is one object in the top-level array. Each of these log event objects is an array of <code>field</code>/<code>value</code> pairs.</p>',
        }),
      ]),
    ),
    statistics: Type.Optional(
      Type.Intersect([
        QueryStatisticsSchema,
        Type.Any({
          description:
            'Includes the number of log events scanned by the query, the number of log events that matched the query criteria, and the total number of bytes in the scanned log events. These values reflect the full raw results of the query.',
        }),
      ]),
    ),
    status: Type.Optional(
      Type.Intersect([
        QueryStatusSchema,
        Type.Any({
          description:
            '<p>The status of the most recent running of the query. Possible values are <code>Cancelled</code>, <code>Complete</code>, <code>Failed</code>, <code>Running</code>, <code>Scheduled</code>, <code>Timeout</code>, and <code>Unknown</code>.</p> <p>Queries time out after 60 minutes of runtime. To avoid having your queries time out, reduce the time range being searched or partition your query into a number of queries.</p>',
        }),
      ]),
    ),
    encryptionKey: Type.Optional(
      Type.Intersect([
        EncryptionKeySchema,
        Type.Any({
          description:
            'If you associated an KMS key with the CloudWatch Logs Insights query results in this account, this field displays the ARN of the key that\'s used to encrypt the query results when <a href="https://docs.aws.amazon.com/AmazonCloudWatchLogs/latest/APIReference/API_StartQuery.html">StartQuery</a> stores them.',
        }),
      ]),
    ),
  },
  { ref: 'GetQueryResultsResponse' },
)

export type GetQueryResultsResponse = Static<typeof GetQueryResultsResponseSchema>

export const GetQueryResultsRequestSchema = Type.Object(
  {
    queryId: Type.Intersect([
      QueryIdSchema,
      Type.Any({ description: 'The ID number of the query.' }),
    ]),
  },
  { ref: 'GetQueryResultsRequest' },
)

export type GetQueryResultsRequest = Static<typeof GetQueryResultsRequestSchema>

export const ListTagsForResourceResponseSchema = Type.Object(
  {
    tags: Type.Optional(
      Type.Intersect([
        TagsSchema,
        Type.Any({ description: 'The list of tags associated with the requested resource.&gt;' }),
      ]),
    ),
  },
  { ref: 'ListTagsForResourceResponse' },
)

export type ListTagsForResourceResponse = Static<typeof ListTagsForResourceResponseSchema>

export const AmazonResourceNameSchema = Type.String({
  ref: 'AmazonResourceName',
  pattern: '[\\w+=/:,.@-]*',
  minLength: 1,
  maxLength: 1011,
})

export type AmazonResourceName = Static<typeof AmazonResourceNameSchema>

export const ListTagsForResourceRequestSchema = Type.Object(
  {
    resourceArn: Type.Intersect([
      AmazonResourceNameSchema,
      Type.Any({
        description:
          '<p>The ARN of the resource that you want to view tags for.</p> <p>The ARN format of a log group is <code>arn:aws:logs:<i>Region</i>:<i>account-id</i>:log-group:<i>log-group-name</i> </code> </p> <p>The ARN format of a destination is <code>arn:aws:logs:<i>Region</i>:<i>account-id</i>:destination:<i>destination-name</i> </code> </p> <p>For more information about ARN format, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/iam-access-control-overview-cwl.html">CloudWatch Logs resources and operations</a>.</p>',
      }),
    ]),
  },
  { ref: 'ListTagsForResourceRequest' },
)

export type ListTagsForResourceRequest = Static<typeof ListTagsForResourceRequestSchema>

export const ListTagsLogGroupResponseSchema = Type.Object(
  {
    tags: Type.Optional(
      Type.Intersect([TagsSchema, Type.Any({ description: 'The tags for the log group.' })]),
    ),
  },
  {
    ref: 'ListTagsLogGroupResponse',
    description:
      'Please use the generic tagging API model ListTagsForResourceRequest and ListTagsForResourceResponse',
    deprecated: true,
  },
)

export type ListTagsLogGroupResponse = Static<typeof ListTagsLogGroupResponseSchema>

export const ListTagsLogGroupRequestSchema = Type.Object(
  {
    logGroupName: Type.Intersect([
      LogGroupNameSchema,
      Type.Any({ description: 'The name of the log group.' }),
    ]),
  },
  {
    ref: 'ListTagsLogGroupRequest',
    description:
      'Please use the generic tagging API model ListTagsForResourceRequest and ListTagsForResourceResponse',
    deprecated: true,
  },
)

export type ListTagsLogGroupRequest = Static<typeof ListTagsLogGroupRequestSchema>

export const PutAccountPolicyResponseSchema = Type.Object(
  {
    accountPolicy: Type.Optional(
      Type.Intersect([
        AccountPolicySchema,
        Type.Any({ description: 'The account policy that you created.' }),
      ]),
    ),
  },
  { ref: 'PutAccountPolicyResponse' },
)

export type PutAccountPolicyResponse = Static<typeof PutAccountPolicyResponseSchema>

export const PutAccountPolicyRequestSchema = Type.Object(
  {
    policyName: Type.Intersect([
      PolicyNameSchema,
      Type.Any({ description: 'A name for the policy. This must be unique within the account.' }),
    ]),
    policyDocument: Type.Intersect([
      AccountPolicyDocumentSchema,
      Type.Any({
        description:
          '<p>Specify the data protection policy, in JSON.</p> <p>This policy must include two JSON blocks:</p> <ul> <li> <p>The first block must include both a <code>DataIdentifer</code> array and an <code>Operation</code> property with an <code>Audit</code> action. The <code>DataIdentifer</code> array lists the types of sensitive data that you want to mask. For more information about the available options, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/mask-sensitive-log-data-types.html">Types of data that you can mask</a>.</p> <p>The <code>Operation</code> property with an <code>Audit</code> action is required to find the sensitive data terms. This <code>Audit</code> action must contain a <code>FindingsDestination</code> object. You can optionally use that <code>FindingsDestination</code> object to list one or more destinations to send audit findings to. If you specify destinations such as log groups, Kinesis Data Firehose streams, and S3 buckets, they must already exist.</p> </li> <li> <p>The second block must include both a <code>DataIdentifer</code> array and an <code>Operation</code> property with an <code>Deidentify</code> action. The <code>DataIdentifer</code> array must exactly match the <code>DataIdentifer</code> array in the first block of the policy.</p> <p>The <code>Operation</code> property with the <code>Deidentify</code> action is what actually masks the data, and it must contain the <code> "MaskConfig": {}</code> object. The <code> "MaskConfig": {}</code> object must be empty.</p> </li> </ul> <p>For an example data protection policy, see the <b>Examples</b> section on this page.</p> <important> <p>The contents of the two <code>DataIdentifer</code> arrays must match exactly.</p> </important> <p>In addition to the two JSON blocks, the <code>policyDocument</code> can also include <code>Name</code>, <code>Description</code>, and <code>Version</code> fields. The <code>Name</code> is different than the operation\'s <code>policyName</code> parameter, and is used as a dimension when CloudWatch Logs reports audit findings metrics to CloudWatch.</p> <p>The JSON specified in <code>policyDocument</code> can be up to 30,720 characters.</p>',
      }),
    ]),
    policyType: Type.Intersect([
      PolicyTypeSchema,
      Type.Any({
        description:
          'Currently the only valid value for this parameter is <code>DATA_PROTECTION_POLICY</code>.',
      }),
    ]),
    scope: Type.Optional(
      Type.Intersect([
        ScopeSchema,
        Type.Any({
          description:
            'Currently the only valid value for this parameter is <code>ALL</code>, which specifies that the data protection policy applies to all log groups in the account. If you omit this parameter, the default of <code>ALL</code> is used.',
        }),
      ]),
    ),
  },
  { ref: 'PutAccountPolicyRequest' },
)

export type PutAccountPolicyRequest = Static<typeof PutAccountPolicyRequestSchema>

export const PutDataProtectionPolicyResponseSchema = Type.Object(
  {
    logGroupIdentifier: Type.Optional(
      Type.Intersect([
        LogGroupIdentifierSchema,
        Type.Any({ description: 'The log group name or ARN that you specified in your request.' }),
      ]),
    ),
    policyDocument: Type.Optional(
      Type.Intersect([
        DataProtectionPolicyDocumentSchema,
        Type.Any({ description: 'The data protection policy used for this log group.' }),
      ]),
    ),
    lastUpdatedTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The date and time that this policy was most recently updated.' }),
      ]),
    ),
  },
  { ref: 'PutDataProtectionPolicyResponse' },
)

export type PutDataProtectionPolicyResponse = Static<typeof PutDataProtectionPolicyResponseSchema>

export const PutDataProtectionPolicyRequestSchema = Type.Object(
  {
    logGroupIdentifier: Type.Intersect([
      LogGroupIdentifierSchema,
      Type.Any({ description: 'Specify either the log group name or log group ARN.' }),
    ]),
    policyDocument: Type.Intersect([
      DataProtectionPolicyDocumentSchema,
      Type.Any({
        description:
          '<p>Specify the data protection policy, in JSON.</p> <p>This policy must include two JSON blocks:</p> <ul> <li> <p>The first block must include both a <code>DataIdentifer</code> array and an <code>Operation</code> property with an <code>Audit</code> action. The <code>DataIdentifer</code> array lists the types of sensitive data that you want to mask. For more information about the available options, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/mask-sensitive-log-data-types.html">Types of data that you can mask</a>.</p> <p>The <code>Operation</code> property with an <code>Audit</code> action is required to find the sensitive data terms. This <code>Audit</code> action must contain a <code>FindingsDestination</code> object. You can optionally use that <code>FindingsDestination</code> object to list one or more destinations to send audit findings to. If you specify destinations such as log groups, Kinesis Data Firehose streams, and S3 buckets, they must already exist.</p> </li> <li> <p>The second block must include both a <code>DataIdentifer</code> array and an <code>Operation</code> property with an <code>Deidentify</code> action. The <code>DataIdentifer</code> array must exactly match the <code>DataIdentifer</code> array in the first block of the policy.</p> <p>The <code>Operation</code> property with the <code>Deidentify</code> action is what actually masks the data, and it must contain the <code> "MaskConfig": {}</code> object. The <code> "MaskConfig": {}</code> object must be empty.</p> </li> </ul> <p>For an example data protection policy, see the <b>Examples</b> section on this page.</p> <important> <p>The contents of the two <code>DataIdentifer</code> arrays must match exactly.</p> </important> <p>In addition to the two JSON blocks, the <code>policyDocument</code> can also include <code>Name</code>, <code>Description</code>, and <code>Version</code> fields. The <code>Name</code> is used as a dimension when CloudWatch Logs reports audit findings metrics to CloudWatch.</p> <p>The JSON specified in <code>policyDocument</code> can be up to 30,720 characters.</p>',
      }),
    ]),
  },
  { ref: 'PutDataProtectionPolicyRequest' },
)

export type PutDataProtectionPolicyRequest = Static<typeof PutDataProtectionPolicyRequestSchema>

export const PutDestinationResponseSchema = Type.Object(
  {
    destination: Type.Optional(
      Type.Intersect([DestinationSchema, Type.Any({ description: 'The destination.' })]),
    ),
  },
  { ref: 'PutDestinationResponse' },
)

export type PutDestinationResponse = Static<typeof PutDestinationResponseSchema>

export const PutDestinationRequestSchema = Type.Object(
  {
    destinationName: Type.Intersect([
      DestinationNameSchema,
      Type.Any({ description: 'A name for the destination.' }),
    ]),
    targetArn: Type.Intersect([
      TargetArnSchema,
      Type.Any({
        description: 'The ARN of an Amazon Kinesis stream to which to deliver matching log events.',
      }),
    ]),
    roleArn: Type.Intersect([
      RoleArnSchema,
      Type.Any({
        description:
          'The ARN of an IAM role that grants CloudWatch Logs permissions to call the Amazon Kinesis <code>PutRecord</code> operation on the destination stream.',
      }),
    ]),
    tags: Type.Optional(
      Type.Intersect([
        TagsSchema,
        Type.Any({
          description:
            '<p>An optional list of key-value pairs to associate with the resource.</p> <p>For more information about tagging, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws_tagging.html">Tagging Amazon Web Services resources</a> </p>',
        }),
      ]),
    ),
  },
  { ref: 'PutDestinationRequest' },
)

export type PutDestinationRequest = Static<typeof PutDestinationRequestSchema>

export const ForceUpdateSchema = Type.Boolean({ ref: 'ForceUpdate' })

export type ForceUpdate = Static<typeof ForceUpdateSchema>

export const PutDestinationPolicyRequestSchema = Type.Object(
  {
    destinationName: Type.Intersect([
      DestinationNameSchema,
      Type.Any({ description: 'A name for an existing destination.' }),
    ]),
    accessPolicy: Type.Intersect([
      AccessPolicySchema,
      Type.Any({
        description:
          'An IAM policy document that authorizes cross-account users to deliver their log events to the associated destination. This can be up to 5120 bytes.',
      }),
    ]),
    forceUpdate: Type.Optional(
      Type.Intersect([
        ForceUpdateSchema,
        Type.Any({
          description:
            '<p>Specify true if you are updating an existing destination policy to grant permission to an organization ID instead of granting permission to individual Amazon Web Services accounts. Before you update a destination policy this way, you must first update the subscription filters in the accounts that send logs to this destination. If you do not, the subscription filters might stop working. By specifying <code>true</code> for <code>forceUpdate</code>, you are affirming that you have already updated the subscription filters. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/Cross-Account-Log_Subscription-Update.html"> Updating an existing cross-account subscription</a> </p> <p>If you omit this parameter, the default of <code>false</code> is used.</p>',
        }),
      ]),
    ),
  },
  { ref: 'PutDestinationPolicyRequest' },
)

export type PutDestinationPolicyRequest = Static<typeof PutDestinationPolicyRequestSchema>

export const LogEventIndexSchema = Type.Integer({ ref: 'LogEventIndex' })

export type LogEventIndex = Static<typeof LogEventIndexSchema>

export const RejectedLogEventsInfoSchema = Type.Object(
  {
    tooNewLogEventStartIndex: Type.Optional(
      Type.Intersect([
        LogEventIndexSchema,
        Type.Any({ description: 'The log events that are too new.' }),
      ]),
    ),
    tooOldLogEventEndIndex: Type.Optional(
      Type.Intersect([
        LogEventIndexSchema,
        Type.Any({ description: 'The log events that are dated too far in the past.' }),
      ]),
    ),
    expiredLogEventEndIndex: Type.Optional(
      Type.Intersect([LogEventIndexSchema, Type.Any({ description: 'The expired log events.' })]),
    ),
  },
  { ref: 'RejectedLogEventsInfo', description: 'Represents the rejected events.' },
)

export type RejectedLogEventsInfo = Static<typeof RejectedLogEventsInfoSchema>

export const PutLogEventsResponseSchema = Type.Object(
  {
    nextSequenceToken: Type.Optional(
      Type.Intersect([
        SequenceTokenSchema,
        Type.Any({
          description:
            '<p>The next sequence token.</p> <important> <p>This field has been deprecated.</p> <p>The sequence token is now ignored in <code>PutLogEvents</code> actions. <code>PutLogEvents</code> actions are always accepted even if the sequence token is not valid. You can use parallel <code>PutLogEvents</code> actions on the same log stream and you do not need to wait for the response of a previous <code>PutLogEvents</code> action to obtain the <code>nextSequenceToken</code> value.</p> </important>',
        }),
      ]),
    ),
    rejectedLogEventsInfo: Type.Optional(
      Type.Intersect([
        RejectedLogEventsInfoSchema,
        Type.Any({ description: 'The rejected events.' }),
      ]),
    ),
  },
  { ref: 'PutLogEventsResponse' },
)

export type PutLogEventsResponse = Static<typeof PutLogEventsResponseSchema>

export const InputLogEventSchema = Type.Object(
  {
    timestamp: Type.Intersect([
      TimestampSchema,
      Type.Any({
        description:
          'The time the event occurred, expressed as the number of milliseconds after <code>Jan 1, 1970 00:00:00 UTC</code>.',
      }),
    ]),
    message: Type.Intersect([
      EventMessageSchema,
      Type.Any({
        description: 'The raw event message. Each log event can be no larger than 256 KB.',
      }),
    ]),
  },
  {
    ref: 'InputLogEvent',
    description:
      'Represents a log event, which is a record of activity that was recorded by the application or resource being monitored.',
  },
)

export type InputLogEvent = Static<typeof InputLogEventSchema>

export const InputLogEventsSchema = Type.Array(InputLogEventSchema, {
  ref: 'InputLogEvents',
  minItems: 1,
  maxItems: 10000,
})

export type InputLogEvents = Static<typeof InputLogEventsSchema>

export const PutLogEventsRequestSchema = Type.Object(
  {
    logGroupName: Type.Intersect([
      LogGroupNameSchema,
      Type.Any({ description: 'The name of the log group.' }),
    ]),
    logStreamName: Type.Intersect([
      LogStreamNameSchema,
      Type.Any({ description: 'The name of the log stream.' }),
    ]),
    logEvents: Type.Intersect([InputLogEventsSchema, Type.Any({ description: 'The log events.' })]),
    sequenceToken: Type.Optional(
      Type.Intersect([
        SequenceTokenSchema,
        Type.Any({
          description:
            '<p>The sequence token obtained from the response of the previous <code>PutLogEvents</code> call.</p> <important> <p>The <code>sequenceToken</code> parameter is now ignored in <code>PutLogEvents</code> actions. <code>PutLogEvents</code> actions are now accepted and never return <code>InvalidSequenceTokenException</code> or <code>DataAlreadyAcceptedException</code> even if the sequence token is not valid.</p> </important>',
        }),
      ]),
    ),
  },
  { ref: 'PutLogEventsRequest' },
)

export type PutLogEventsRequest = Static<typeof PutLogEventsRequestSchema>

export const InvalidSequenceTokenExceptionSchema = Type.Any({
  ref: 'InvalidSequenceTokenException',
})

export type InvalidSequenceTokenException = Static<typeof InvalidSequenceTokenExceptionSchema>

export const DataAlreadyAcceptedExceptionSchema = Type.Any({ ref: 'DataAlreadyAcceptedException' })

export type DataAlreadyAcceptedException = Static<typeof DataAlreadyAcceptedExceptionSchema>

export const UnrecognizedClientExceptionSchema = Type.Any({ ref: 'UnrecognizedClientException' })

export type UnrecognizedClientException = Static<typeof UnrecognizedClientExceptionSchema>

export const PutMetricFilterRequestSchema = Type.Object(
  {
    logGroupName: Type.Intersect([
      LogGroupNameSchema,
      Type.Any({ description: 'The name of the log group.' }),
    ]),
    filterName: Type.Intersect([
      FilterNameSchema,
      Type.Any({ description: 'A name for the metric filter.' }),
    ]),
    filterPattern: Type.Intersect([
      FilterPatternSchema,
      Type.Any({
        description: 'A filter pattern for extracting metric data out of ingested log events.',
      }),
    ]),
    metricTransformations: Type.Intersect([
      MetricTransformationsSchema,
      Type.Any({
        description: 'A collection of information that defines how metric data gets emitted.',
      }),
    ]),
  },
  { ref: 'PutMetricFilterRequest' },
)

export type PutMetricFilterRequest = Static<typeof PutMetricFilterRequestSchema>

export const PutQueryDefinitionResponseSchema = Type.Object(
  {
    queryDefinitionId: Type.Optional(
      Type.Intersect([QueryIdSchema, Type.Any({ description: 'The ID of the query definition.' })]),
    ),
  },
  { ref: 'PutQueryDefinitionResponse' },
)

export type PutQueryDefinitionResponse = Static<typeof PutQueryDefinitionResponseSchema>

export const PutQueryDefinitionRequestSchema = Type.Object(
  {
    name: Type.Intersect([
      QueryDefinitionNameSchema,
      Type.Any({
        description:
          'A name for the query definition. If you are saving numerous query definitions, we recommend that you name them. This way, you can find the ones you want by using the first part of the name as a filter in the <code>queryDefinitionNamePrefix</code> parameter of <a href="https://docs.aws.amazon.com/AmazonCloudWatchLogs/latest/APIReference/API_DescribeQueryDefinitions.html">DescribeQueryDefinitions</a>.',
      }),
    ]),
    queryDefinitionId: Type.Optional(
      Type.Intersect([
        QueryIdSchema,
        Type.Any({
          description:
            '<p>If you are updating a query definition, use this parameter to specify the ID of the query definition that you want to update. You can use <a href="https://docs.aws.amazon.com/AmazonCloudWatchLogs/latest/APIReference/API_DescribeQueryDefinitions.html">DescribeQueryDefinitions</a> to retrieve the IDs of your saved query definitions.</p> <p>If you are creating a query definition, do not specify this parameter. CloudWatch generates a unique ID for the new query definition and include it in the response to this operation.</p>',
        }),
      ]),
    ),
    logGroupNames: Type.Optional(
      Type.Intersect([
        LogGroupNamesSchema,
        Type.Any({
          description:
            '<p>Use this parameter to include specific log groups as part of your query definition.</p> <p>If you are updating a query definition and you omit this parameter, then the updated definition will contain no log groups.</p>',
        }),
      ]),
    ),
    queryString: Type.Intersect([
      QueryDefinitionStringSchema,
      Type.Any({
        description:
          'The query string to use for this definition. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/CWL_QuerySyntax.html">CloudWatch Logs Insights Query Syntax</a>.',
      }),
    ]),
  },
  { ref: 'PutQueryDefinitionRequest' },
)

export type PutQueryDefinitionRequest = Static<typeof PutQueryDefinitionRequestSchema>

export const PutResourcePolicyResponseSchema = Type.Object(
  {
    resourcePolicy: Type.Optional(
      Type.Intersect([ResourcePolicySchema, Type.Any({ description: 'The new policy.' })]),
    ),
  },
  { ref: 'PutResourcePolicyResponse' },
)

export type PutResourcePolicyResponse = Static<typeof PutResourcePolicyResponseSchema>

export const PutResourcePolicyRequestSchema = Type.Object(
  {
    policyName: Type.Optional(
      Type.Intersect([
        PolicyNameSchema,
        Type.Any({ description: 'Name of the new policy. This parameter is required.' }),
      ]),
    ),
    policyDocument: Type.Optional(
      Type.Intersect([
        PolicyDocumentSchema,
        Type.Any({
          description:
            '<p>Details of the new policy, including the identity of the principal that is enabled to put logs to this account. This is formatted as a JSON string. This parameter is required.</p> <p>The following example creates a resource policy enabling the Route 53 service to put DNS query logs in to the specified log group. Replace <code>"logArn"</code> with the ARN of your CloudWatch Logs resource, such as a log group or log stream.</p> <p>CloudWatch Logs also supports <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_condition-keys.html#condition-keys-sourcearn">aws:SourceArn</a> and <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_condition-keys.html#condition-keys-sourceaccount">aws:SourceAccount</a> condition context keys.</p> <p>In the example resource policy, you would replace the value of <code>SourceArn</code> with the resource making the call from Route 53 to CloudWatch Logs. You would also replace the value of <code>SourceAccount</code> with the Amazon Web Services account ID making that call.</p> <p/> <p> <code>{ "Version": "2012-10-17", "Statement": [ { "Sid": "Route53LogsToCloudWatchLogs", "Effect": "Allow", "Principal": { "Service": [ "route53.amazonaws.com" ] }, "Action": "logs:PutLogEvents", "Resource": "logArn", "Condition": { "ArnLike": { "aws:SourceArn": "myRoute53ResourceArn" }, "StringEquals": { "aws:SourceAccount": "myAwsAccountId" } } } ] }</code> </p>',
        }),
      ]),
    ),
  },
  { ref: 'PutResourcePolicyRequest' },
)

export type PutResourcePolicyRequest = Static<typeof PutResourcePolicyRequestSchema>

export const PutRetentionPolicyRequestSchema = Type.Object(
  {
    logGroupName: Type.Intersect([
      LogGroupNameSchema,
      Type.Any({ description: 'The name of the log group.' }),
    ]),
    retentionInDays: DaysSchema,
  },
  { ref: 'PutRetentionPolicyRequest' },
)

export type PutRetentionPolicyRequest = Static<typeof PutRetentionPolicyRequestSchema>

export const PutSubscriptionFilterRequestSchema = Type.Object(
  {
    logGroupName: Type.Intersect([
      LogGroupNameSchema,
      Type.Any({ description: 'The name of the log group.' }),
    ]),
    filterName: Type.Intersect([
      FilterNameSchema,
      Type.Any({
        description:
          'A name for the subscription filter. If you are updating an existing filter, you must specify the correct name in <code>filterName</code>. To find the name of the filter currently associated with a log group, use <a href="https://docs.aws.amazon.com/AmazonCloudWatchLogs/latest/APIReference/API_DescribeSubscriptionFilters.html">DescribeSubscriptionFilters</a>.',
      }),
    ]),
    filterPattern: Type.Intersect([
      FilterPatternSchema,
      Type.Any({
        description: 'A filter pattern for subscribing to a filtered stream of log events.',
      }),
    ]),
    destinationArn: Type.Intersect([
      DestinationArnSchema,
      Type.Any({
        description:
          '<p>The ARN of the destination to deliver matching log events to. Currently, the supported destinations are:</p> <ul> <li> <p>An Amazon Kinesis stream belonging to the same account as the subscription filter, for same-account delivery.</p> </li> <li> <p>A logical destination (specified using an ARN) belonging to a different account, for cross-account delivery.</p> <p>If you\'re setting up a cross-account subscription, the destination must have an IAM policy associated with it. The IAM policy must allow the sender to send logs to the destination. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatchLogs/latest/APIReference/API_PutDestinationPolicy.html">PutDestinationPolicy</a>.</p> </li> <li> <p>A Kinesis Data Firehose delivery stream belonging to the same account as the subscription filter, for same-account delivery.</p> </li> <li> <p>A Lambda function belonging to the same account as the subscription filter, for same-account delivery.</p> </li> </ul>',
      }),
    ]),
    roleArn: Type.Optional(
      Type.Intersect([
        RoleArnSchema,
        Type.Any({
          description:
            "The ARN of an IAM role that grants CloudWatch Logs permissions to deliver ingested log events to the destination stream. You don't need to provide the ARN when you are working with a logical destination for cross-account delivery.",
        }),
      ]),
    ),
    distribution: Type.Optional(
      Type.Intersect([
        DistributionSchema,
        Type.Any({
          description:
            'The method used to distribute log data to the destination. By default, log data is grouped by log stream, but the grouping can be set to random for a more even distribution. This property is only applicable when the destination is an Amazon Kinesis data stream. ',
        }),
      ]),
    ),
  },
  { ref: 'PutSubscriptionFilterRequest' },
)

export type PutSubscriptionFilterRequest = Static<typeof PutSubscriptionFilterRequestSchema>

export const StartQueryResponseSchema = Type.Object(
  {
    queryId: Type.Optional(
      Type.Intersect([QueryIdSchema, Type.Any({ description: 'The unique ID of the query. ' })]),
    ),
  },
  { ref: 'StartQueryResponse' },
)

export type StartQueryResponse = Static<typeof StartQueryResponseSchema>

export const LogGroupIdentifiersSchema = Type.Array(LogGroupIdentifierSchema, {
  ref: 'LogGroupIdentifiers',
})

export type LogGroupIdentifiers = Static<typeof LogGroupIdentifiersSchema>

export const StartQueryRequestSchema = Type.Object(
  {
    logGroupName: Type.Optional(
      Type.Intersect([
        LogGroupNameSchema,
        Type.Any({
          description:
            '<p>The log group on which to perform the query.</p> <note> <p>A <code>StartQuery</code> operation must include exactly one of the following parameters: <code>logGroupName</code>, <code>logGroupNames</code>, or <code>logGroupIdentifiers</code>. </p> </note>',
        }),
      ]),
    ),
    logGroupNames: Type.Optional(
      Type.Intersect([
        LogGroupNamesSchema,
        Type.Any({
          description:
            '<p>The list of log groups to be queried. You can include up to 50 log groups.</p> <note> <p>A <code>StartQuery</code> operation must include exactly one of the following parameters: <code>logGroupName</code>, <code>logGroupNames</code>, or <code>logGroupIdentifiers</code>. </p> </note>',
        }),
      ]),
    ),
    logGroupIdentifiers: Type.Optional(
      Type.Intersect([
        LogGroupIdentifiersSchema,
        Type.Any({
          description:
            "<p>The list of log groups to query. You can include up to 50 log groups.</p> <p>You can specify them by the log group name or ARN. If a log group that you're querying is in a source account and you're using a monitoring account, you must specify the ARN of the log group here. The query definition must also be defined in the monitoring account.</p> <p>If you specify an ARN, the ARN can't end with an asterisk (*).</p> <p>A <code>StartQuery</code> operation must include exactly one of the following parameters: <code>logGroupName</code>, <code>logGroupNames</code>, or <code>logGroupIdentifiers</code>. </p>",
        }),
      ]),
    ),
    startTime: Type.Intersect([
      TimestampSchema,
      Type.Any({
        description:
          'The beginning of the time range to query. The range is inclusive, so the specified start time is included in the query. Specified as epoch time, the number of seconds since <code>January 1, 1970, 00:00:00 UTC</code>.',
      }),
    ]),
    endTime: Type.Intersect([
      TimestampSchema,
      Type.Any({
        description:
          'The end of the time range to query. The range is inclusive, so the specified end time is included in the query. Specified as epoch time, the number of seconds since <code>January 1, 1970, 00:00:00 UTC</code>.',
      }),
    ]),
    queryString: Type.Intersect([
      QueryStringSchema,
      Type.Any({
        description:
          'The query string to use. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/CWL_QuerySyntax.html">CloudWatch Logs Insights Query Syntax</a>.',
      }),
    ]),
    limit: Type.Optional(
      Type.Intersect([
        EventsLimitSchema,
        Type.Any({
          description:
            'The maximum number of log events to return in the query. If the query string uses the <code>fields</code> command, only the specified fields and their values are returned. The default is 1000.',
        }),
      ]),
    ),
  },
  { ref: 'StartQueryRequest' },
)

export type StartQueryRequest = Static<typeof StartQueryRequestSchema>

export const MalformedQueryExceptionSchema = Type.Any({ ref: 'MalformedQueryException' })

export type MalformedQueryException = Static<typeof MalformedQueryExceptionSchema>

export const StopQueryResponseSchema = Type.Object(
  {
    success: Type.Optional(
      Type.Intersect([
        SuccessSchema,
        Type.Any({
          description:
            'This is true if the query was stopped by the <code>StopQuery</code> operation.',
        }),
      ]),
    ),
  },
  { ref: 'StopQueryResponse' },
)

export type StopQueryResponse = Static<typeof StopQueryResponseSchema>

export const StopQueryRequestSchema = Type.Object(
  {
    queryId: Type.Intersect([
      QueryIdSchema,
      Type.Any({
        description:
          'The ID number of the query to stop. To find this ID number, use <code>DescribeQueries</code>.',
      }),
    ]),
  },
  { ref: 'StopQueryRequest' },
)

export type StopQueryRequest = Static<typeof StopQueryRequestSchema>

export const TagLogGroupRequestSchema = Type.Object(
  {
    logGroupName: Type.Intersect([
      LogGroupNameSchema,
      Type.Any({ description: 'The name of the log group.' }),
    ]),
    tags: Type.Intersect([
      TagsSchema,
      Type.Any({ description: 'The key-value pairs to use for the tags.' }),
    ]),
  },
  {
    ref: 'TagLogGroupRequest',
    description: 'Please use the generic tagging API model TagResourceRequest',
    deprecated: true,
  },
)

export type TagLogGroupRequest = Static<typeof TagLogGroupRequestSchema>

export const TagResourceRequestSchema = Type.Object(
  {
    resourceArn: Type.Intersect([
      AmazonResourceNameSchema,
      Type.Any({
        description:
          '<p>The ARN of the resource that you\'re adding tags to.</p> <p>The ARN format of a log group is <code>arn:aws:logs:<i>Region</i>:<i>account-id</i>:log-group:<i>log-group-name</i> </code> </p> <p>The ARN format of a destination is <code>arn:aws:logs:<i>Region</i>:<i>account-id</i>:destination:<i>destination-name</i> </code> </p> <p>For more information about ARN format, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/iam-access-control-overview-cwl.html">CloudWatch Logs resources and operations</a>.</p>',
      }),
    ]),
    tags: Type.Intersect([
      TagsSchema,
      Type.Any({ description: 'The list of key-value pairs to associate with the resource.' }),
    ]),
  },
  { ref: 'TagResourceRequest' },
)

export type TagResourceRequest = Static<typeof TagResourceRequestSchema>

export const TooManyTagsExceptionSchema = Type.Any({ ref: 'TooManyTagsException' })

export type TooManyTagsException = Static<typeof TooManyTagsExceptionSchema>

export const EventNumberSchema = Type.Integer({ ref: 'EventNumber' })

export type EventNumber = Static<typeof EventNumberSchema>

export const ExtractedValuesSchema = Type.Record(Type.String(), ValueSchema, {
  ref: 'ExtractedValues',
})

export type ExtractedValues = Static<typeof ExtractedValuesSchema>

export const MetricFilterMatchRecordSchema = Type.Object(
  {
    eventNumber: Type.Optional(
      Type.Intersect([EventNumberSchema, Type.Any({ description: 'The event number.' })]),
    ),
    eventMessage: Type.Optional(
      Type.Intersect([EventMessageSchema, Type.Any({ description: 'The raw event data.' })]),
    ),
    extractedValues: Type.Optional(
      Type.Intersect([
        ExtractedValuesSchema,
        Type.Any({ description: 'The values extracted from the event data by the filter.' }),
      ]),
    ),
  },
  { ref: 'MetricFilterMatchRecord', description: 'Represents a matched event.' },
)

export type MetricFilterMatchRecord = Static<typeof MetricFilterMatchRecordSchema>

export const MetricFilterMatchesSchema = Type.Array(MetricFilterMatchRecordSchema, {
  ref: 'MetricFilterMatches',
})

export type MetricFilterMatches = Static<typeof MetricFilterMatchesSchema>

export const TestMetricFilterResponseSchema = Type.Object(
  {
    matches: Type.Optional(
      Type.Intersect([MetricFilterMatchesSchema, Type.Any({ description: 'The matched events.' })]),
    ),
  },
  { ref: 'TestMetricFilterResponse' },
)

export type TestMetricFilterResponse = Static<typeof TestMetricFilterResponseSchema>

export const TestEventMessagesSchema = Type.Array(EventMessageSchema, {
  ref: 'TestEventMessages',
  minItems: 1,
  maxItems: 50,
})

export type TestEventMessages = Static<typeof TestEventMessagesSchema>

export const TestMetricFilterRequestSchema = Type.Object(
  {
    filterPattern: FilterPatternSchema,
    logEventMessages: Type.Intersect([
      TestEventMessagesSchema,
      Type.Any({ description: 'The log event messages to test.' }),
    ]),
  },
  { ref: 'TestMetricFilterRequest' },
)

export type TestMetricFilterRequest = Static<typeof TestMetricFilterRequestSchema>

export const TagKeySchema = Type.String({
  ref: 'TagKey',
  pattern: '^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]+)$',
  minLength: 1,
  maxLength: 128,
})

export type TagKey = Static<typeof TagKeySchema>

export const TagListSchema = Type.Array(TagKeySchema, { ref: 'TagList', minItems: 1 })

export type TagList = Static<typeof TagListSchema>

export const UntagLogGroupRequestSchema = Type.Object(
  {
    logGroupName: Type.Intersect([
      LogGroupNameSchema,
      Type.Any({ description: 'The name of the log group.' }),
    ]),
    tags: Type.Intersect([
      TagListSchema,
      Type.Any({
        description: 'The tag keys. The corresponding tags are removed from the log group.',
      }),
    ]),
  },
  {
    ref: 'UntagLogGroupRequest',
    description: 'Please use the generic tagging API model UntagResourceRequest',
    deprecated: true,
  },
)

export type UntagLogGroupRequest = Static<typeof UntagLogGroupRequestSchema>

export const TagKeyListSchema = Type.Array(TagKeySchema, {
  ref: 'TagKeyList',
  minItems: 0,
  maxItems: 50,
})

export type TagKeyList = Static<typeof TagKeyListSchema>

export const UntagResourceRequestSchema = Type.Object(
  {
    resourceArn: Type.Intersect([
      AmazonResourceNameSchema,
      Type.Any({
        description:
          '<p>The ARN of the CloudWatch Logs resource that you\'re removing tags from.</p> <p>The ARN format of a log group is <code>arn:aws:logs:<i>Region</i>:<i>account-id</i>:log-group:<i>log-group-name</i> </code> </p> <p>The ARN format of a destination is <code>arn:aws:logs:<i>Region</i>:<i>account-id</i>:destination:<i>destination-name</i> </code> </p> <p>For more information about ARN format, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/iam-access-control-overview-cwl.html">CloudWatch Logs resources and operations</a>.</p>',
      }),
    ]),
    tagKeys: Type.Intersect([
      TagKeyListSchema,
      Type.Any({ description: 'The list of tag keys to remove from the resource.' }),
    ]),
  },
  { ref: 'UntagResourceRequest' },
)

export type UntagResourceRequest = Static<typeof UntagResourceRequestSchema>

export const DimensionsKeySchema = Type.String({ ref: 'DimensionsKey', maxLength: 255 })

export type DimensionsKey = Static<typeof DimensionsKeySchema>

export const TokenSchema = Type.String({ ref: 'Token' })

export type Token = Static<typeof TokenSchema>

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
