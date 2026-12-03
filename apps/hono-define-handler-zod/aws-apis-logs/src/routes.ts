import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const LogGroupNameSchema = z
  .string()
  .regex(/[\.\-_\/#A-Za-z0-9]+/)
  .min(1)
  .max(512)

export type LogGroupName = z.infer<typeof LogGroupNameSchema>

export const KmsKeyIdSchema = z.string().max(256)

export type KmsKeyId = z.infer<typeof KmsKeyIdSchema>

export const ResourceIdentifierSchema = z
  .string()
  .regex(/[\w+=\/:,.@\-\*]*/)
  .min(1)
  .max(2048)

export type ResourceIdentifier = z.infer<typeof ResourceIdentifierSchema>

export const AssociateKmsKeyRequestSchema = z.object({
  logGroupName: z
    .intersection(
      LogGroupNameSchema,
      z
        .any()
        .meta({
          description:
            "<p>The name of the log group.</p> <p>In your <code>AssociateKmsKey</code> operation, you must specify either the <code>resourceIdentifier</code> parameter or the <code>logGroup</code> parameter, but you can't specify both.</p>",
        }),
    )
    .exactOptional(),
  kmsKeyId: z.intersection(
    KmsKeyIdSchema,
    z
      .any()
      .meta({
        description:
          'The Amazon Resource Name (ARN) of the KMS key to use when encrypting log data. This must be a symmetric KMS key. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html#arn-syntax-kms">Amazon Resource Names</a> and <a href="https://docs.aws.amazon.com/kms/latest/developerguide/symmetric-asymmetric.html">Using Symmetric and Asymmetric Keys</a>.',
      }),
  ),
  resourceIdentifier: z
    .intersection(
      ResourceIdentifierSchema,
      z
        .any()
        .meta({
          description:
            '<p>Specifies the target for this operation. You must specify one of the following:</p> <ul> <li> <p>Specify the following ARN to have future <a href="https://docs.aws.amazon.com/AmazonCloudWatchLogs/latest/APIReference/API_GetQueryResults.html">GetQueryResults</a> operations in this account encrypt the results with the specified KMS key. Replace <i>REGION</i> and <i>ACCOUNT_ID</i> with your Region and account ID.</p> <p> <code>arn:aws:logs:<i>REGION</i>:<i>ACCOUNT_ID</i>:query-result:*</code> </p> </li> <li> <p>Specify the ARN of a log group to have CloudWatch Logs use the KMS key to encrypt log events that are ingested and stored by that log group. The log group ARN must be in the following format. Replace <i>REGION</i> and <i>ACCOUNT_ID</i> with your Region and account ID.</p> <p> <code>arn:aws:logs:<i>REGION</i>:<i>ACCOUNT_ID</i>:log-group:<i>LOG_GROUP_NAME</i> </code> </p> </li> </ul> <p>In your <code>AssociateKmsKey</code> operation, you must specify either the <code>resourceIdentifier</code> parameter or the <code>logGroup</code> parameter, but you can\'t specify both.</p>',
        }),
    )
    .exactOptional(),
})

export type AssociateKmsKeyRequest = z.infer<typeof AssociateKmsKeyRequestSchema>

export const InvalidParameterExceptionSchema = z.any()

export type InvalidParameterException = z.infer<typeof InvalidParameterExceptionSchema>

export const ResourceNotFoundExceptionSchema = z.any()

export type ResourceNotFoundException = z.infer<typeof ResourceNotFoundExceptionSchema>

export const OperationAbortedExceptionSchema = z.any()

export type OperationAbortedException = z.infer<typeof OperationAbortedExceptionSchema>

export const ServiceUnavailableExceptionSchema = z.any()

export type ServiceUnavailableException = z.infer<typeof ServiceUnavailableExceptionSchema>

export const ExportTaskIdSchema = z.string().min(1).max(512)

export type ExportTaskId = z.infer<typeof ExportTaskIdSchema>

export const CancelExportTaskRequestSchema = z.object({
  taskId: z.intersection(
    ExportTaskIdSchema,
    z.any().meta({ description: 'The ID of the export task.' }),
  ),
})

export type CancelExportTaskRequest = z.infer<typeof CancelExportTaskRequestSchema>

export const InvalidOperationExceptionSchema = z.any()

export type InvalidOperationException = z.infer<typeof InvalidOperationExceptionSchema>

export const CreateExportTaskResponseSchema = z.object({
  taskId: z
    .intersection(ExportTaskIdSchema, z.any().meta({ description: 'The ID of the export task.' }))
    .exactOptional(),
})

export type CreateExportTaskResponse = z.infer<typeof CreateExportTaskResponseSchema>

export const ExportTaskNameSchema = z.string().min(1).max(512)

export type ExportTaskName = z.infer<typeof ExportTaskNameSchema>

export const LogStreamNameSchema = z
  .string()
  .regex(/[^:*]*/)
  .min(1)
  .max(512)

export type LogStreamName = z.infer<typeof LogStreamNameSchema>

export const TimestampSchema = z.int().min(0)

export type Timestamp = z.infer<typeof TimestampSchema>

export const ExportDestinationBucketSchema = z.string().min(1).max(512)

export type ExportDestinationBucket = z.infer<typeof ExportDestinationBucketSchema>

export const ExportDestinationPrefixSchema = z.string()

export type ExportDestinationPrefix = z.infer<typeof ExportDestinationPrefixSchema>

export const CreateExportTaskRequestSchema = z.object({
  taskName: z
    .intersection(
      ExportTaskNameSchema,
      z.any().meta({ description: 'The name of the export task.' }),
    )
    .exactOptional(),
  logGroupName: z.intersection(
    LogGroupNameSchema,
    z.any().meta({ description: 'The name of the log group.' }),
  ),
  logStreamNamePrefix: z
    .intersection(
      LogStreamNameSchema,
      z
        .any()
        .meta({
          description:
            "Export only log streams that match the provided prefix. If you don't specify a value, no prefix filter is applied.",
        }),
    )
    .exactOptional(),
  from: z.intersection(
    TimestampSchema,
    z
      .any()
      .meta({
        description:
          'The start time of the range for the request, expressed as the number of milliseconds after <code>Jan 1, 1970 00:00:00 UTC</code>. Events with a timestamp earlier than this time are not exported.',
      }),
  ),
  to: z.intersection(
    TimestampSchema,
    z
      .any()
      .meta({
        description:
          '<p>The end time of the range for the request, expressed as the number of milliseconds after <code>Jan 1, 1970 00:00:00 UTC</code>. Events with a timestamp later than this time are not exported.</p> <p>You must specify a time that is not earlier than when this log group was created.</p>',
      }),
  ),
  destination: z.intersection(
    ExportDestinationBucketSchema,
    z
      .any()
      .meta({
        description:
          'The name of S3 bucket for the exported log data. The bucket must be in the same Amazon Web Services Region.',
      }),
  ),
  destinationPrefix: z
    .intersection(
      ExportDestinationPrefixSchema,
      z
        .any()
        .meta({
          description:
            "The prefix used as the start of the key for every object exported. If you don't specify a value, the default is <code>exportedlogs</code>.",
        }),
    )
    .exactOptional(),
})

export type CreateExportTaskRequest = z.infer<typeof CreateExportTaskRequestSchema>

export const LimitExceededExceptionSchema = z.any()

export type LimitExceededException = z.infer<typeof LimitExceededExceptionSchema>

export const ResourceAlreadyExistsExceptionSchema = z.any()

export type ResourceAlreadyExistsException = z.infer<typeof ResourceAlreadyExistsExceptionSchema>

export const TagValueSchema = z
  .string()
  .regex(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u)
  .max(256)

export type TagValue = z.infer<typeof TagValueSchema>

export const TagsSchema = z.record(z.string(), TagValueSchema)

export type Tags = z.infer<typeof TagsSchema>

export const CreateLogGroupRequestSchema = z.object({
  logGroupName: z.intersection(
    LogGroupNameSchema,
    z.any().meta({ description: 'The name of the log group.' }),
  ),
  kmsKeyId: z
    .intersection(
      KmsKeyIdSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the KMS key to use when encrypting log data. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html#arn-syntax-kms">Amazon Resource Names</a>.',
        }),
    )
    .exactOptional(),
  tags: z
    .intersection(
      TagsSchema,
      z
        .any()
        .meta({
          description:
            '<p>The key-value pairs to use for the tags.</p> <p>You can grant users access to certain log groups while preventing them from accessing other log groups. To do so, tag your groups and use IAM policies that refer to those tags. To assign tags when you create a log group, you must have either the <code>logs:TagResource</code> or <code>logs:TagLogGroup</code> permission. For more information about tagging, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws_tagging.html">Tagging Amazon Web Services resources</a>. For more information about using tags to control access, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access_tags.html">Controlling access to Amazon Web Services resources using tags</a>.</p>',
        }),
    )
    .exactOptional(),
})

export type CreateLogGroupRequest = z.infer<typeof CreateLogGroupRequestSchema>

export const CreateLogStreamRequestSchema = z.object({
  logGroupName: z.intersection(
    LogGroupNameSchema,
    z.any().meta({ description: 'The name of the log group.' }),
  ),
  logStreamName: z.intersection(
    LogStreamNameSchema,
    z.any().meta({ description: 'The name of the log stream.' }),
  ),
})

export type CreateLogStreamRequest = z.infer<typeof CreateLogStreamRequestSchema>

export const PolicyNameSchema = z.string()

export type PolicyName = z.infer<typeof PolicyNameSchema>

export const PolicyTypeSchema = z.literal('DATA_PROTECTION_POLICY')

export type PolicyType = z.infer<typeof PolicyTypeSchema>

export const DeleteAccountPolicyRequestSchema = z.object({
  policyName: z.intersection(
    PolicyNameSchema,
    z.any().meta({ description: 'The name of the policy to delete.' }),
  ),
  policyType: z.intersection(
    PolicyTypeSchema,
    z
      .any()
      .meta({
        description:
          'The type of policy to delete. Currently, the only valid value is <code>DATA_PROTECTION_POLICY</code>.',
      }),
  ),
})

export type DeleteAccountPolicyRequest = z.infer<typeof DeleteAccountPolicyRequestSchema>

export const LogGroupIdentifierSchema = z
  .string()
  .regex(/[\w#+=\/:,.@-]*/)
  .min(1)
  .max(2048)

export type LogGroupIdentifier = z.infer<typeof LogGroupIdentifierSchema>

export const DeleteDataProtectionPolicyRequestSchema = z.object({
  logGroupIdentifier: z.intersection(
    LogGroupIdentifierSchema,
    z
      .any()
      .meta({
        description:
          'The name or ARN of the log group that you want to delete the data protection policy for.',
      }),
  ),
})

export type DeleteDataProtectionPolicyRequest = z.infer<
  typeof DeleteDataProtectionPolicyRequestSchema
>

export const DestinationNameSchema = z
  .string()
  .regex(/[^:*]*/)
  .min(1)
  .max(512)

export type DestinationName = z.infer<typeof DestinationNameSchema>

export const DeleteDestinationRequestSchema = z.object({
  destinationName: z.intersection(
    DestinationNameSchema,
    z.any().meta({ description: 'The name of the destination.' }),
  ),
})

export type DeleteDestinationRequest = z.infer<typeof DeleteDestinationRequestSchema>

export const DeleteLogGroupRequestSchema = z.object({
  logGroupName: z.intersection(
    LogGroupNameSchema,
    z.any().meta({ description: 'The name of the log group.' }),
  ),
})

export type DeleteLogGroupRequest = z.infer<typeof DeleteLogGroupRequestSchema>

export const DeleteLogStreamRequestSchema = z.object({
  logGroupName: z.intersection(
    LogGroupNameSchema,
    z.any().meta({ description: 'The name of the log group.' }),
  ),
  logStreamName: z.intersection(
    LogStreamNameSchema,
    z.any().meta({ description: 'The name of the log stream.' }),
  ),
})

export type DeleteLogStreamRequest = z.infer<typeof DeleteLogStreamRequestSchema>

export const FilterNameSchema = z
  .string()
  .regex(/[^:*]*/)
  .min(1)
  .max(512)

export type FilterName = z.infer<typeof FilterNameSchema>

export const DeleteMetricFilterRequestSchema = z.object({
  logGroupName: z.intersection(
    LogGroupNameSchema,
    z.any().meta({ description: 'The name of the log group.' }),
  ),
  filterName: z.intersection(
    FilterNameSchema,
    z.any().meta({ description: 'The name of the metric filter.' }),
  ),
})

export type DeleteMetricFilterRequest = z.infer<typeof DeleteMetricFilterRequestSchema>

export const SuccessSchema = z.boolean()

export type Success = z.infer<typeof SuccessSchema>

export const DeleteQueryDefinitionResponseSchema = z.object({
  success: z
    .intersection(
      SuccessSchema,
      z
        .any()
        .meta({
          description:
            'A value of TRUE indicates that the operation succeeded. FALSE indicates that the operation failed.',
        }),
    )
    .exactOptional(),
})

export type DeleteQueryDefinitionResponse = z.infer<typeof DeleteQueryDefinitionResponseSchema>

export const QueryIdSchema = z.string().min(0).max(256)

export type QueryId = z.infer<typeof QueryIdSchema>

export const DeleteQueryDefinitionRequestSchema = z.object({
  queryDefinitionId: z.intersection(
    QueryIdSchema,
    z
      .any()
      .meta({
        description:
          'The ID of the query definition that you want to delete. You can use <a href="https://docs.aws.amazon.com/AmazonCloudWatchLogs/latest/APIReference/API_DescribeQueryDefinitions.html">DescribeQueryDefinitions</a> to retrieve the IDs of your saved query definitions.',
      }),
  ),
})

export type DeleteQueryDefinitionRequest = z.infer<typeof DeleteQueryDefinitionRequestSchema>

export const DeleteResourcePolicyRequestSchema = z.object({
  policyName: z
    .intersection(
      PolicyNameSchema,
      z
        .any()
        .meta({ description: 'The name of the policy to be revoked. This parameter is required.' }),
    )
    .exactOptional(),
})

export type DeleteResourcePolicyRequest = z.infer<typeof DeleteResourcePolicyRequestSchema>

export const DeleteRetentionPolicyRequestSchema = z.object({
  logGroupName: z.intersection(
    LogGroupNameSchema,
    z.any().meta({ description: 'The name of the log group.' }),
  ),
})

export type DeleteRetentionPolicyRequest = z.infer<typeof DeleteRetentionPolicyRequestSchema>

export const DeleteSubscriptionFilterRequestSchema = z.object({
  logGroupName: z.intersection(
    LogGroupNameSchema,
    z.any().meta({ description: 'The name of the log group.' }),
  ),
  filterName: z.intersection(
    FilterNameSchema,
    z.any().meta({ description: 'The name of the subscription filter.' }),
  ),
})

export type DeleteSubscriptionFilterRequest = z.infer<typeof DeleteSubscriptionFilterRequestSchema>

export const AccountPolicyDocumentSchema = z.string()

export type AccountPolicyDocument = z.infer<typeof AccountPolicyDocumentSchema>

export const ScopeSchema = z.literal('ALL')

export type Scope = z.infer<typeof ScopeSchema>

export const AccountIdSchema = z
  .string()
  .regex(/^\d{12}$/)
  .length(12)

export type AccountId = z.infer<typeof AccountIdSchema>

export const AccountPolicySchema = z
  .object({
    policyName: z
      .intersection(
        PolicyNameSchema,
        z.any().meta({ description: 'The name of the account policy.' }),
      )
      .exactOptional(),
    policyDocument: z
      .intersection(
        AccountPolicyDocumentSchema,
        z
          .any()
          .meta({
            description:
              '<p>The policy document for this account policy.</p> <p>The JSON specified in <code>policyDocument</code> can be up to 30,720 characters.</p>',
          }),
      )
      .exactOptional(),
    lastUpdatedTime: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({ description: 'The date and time that this policy was most recently updated.' }),
      )
      .exactOptional(),
    policyType: z
      .intersection(
        PolicyTypeSchema,
        z.any().meta({ description: 'The type of policy for this account policy.' }),
      )
      .exactOptional(),
    scope: z
      .intersection(ScopeSchema, z.any().meta({ description: 'The scope of the account policy.' }))
      .exactOptional(),
    accountId: z
      .intersection(
        AccountIdSchema,
        z
          .any()
          .meta({ description: 'The Amazon Web Services account ID that the policy applies to.' }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'A structure that contains information about one CloudWatch Logs account policy.',
  })

export type AccountPolicy = z.infer<typeof AccountPolicySchema>

export const AccountPoliciesSchema = z.array(AccountPolicySchema)

export type AccountPolicies = z.infer<typeof AccountPoliciesSchema>

export const DescribeAccountPoliciesResponseSchema = z.object({
  accountPolicies: z
    .intersection(
      AccountPoliciesSchema,
      z
        .any()
        .meta({
          description:
            'An array of structures that contain information about the CloudWatch Logs account policies that match the specified filters.',
        }),
    )
    .exactOptional(),
})

export type DescribeAccountPoliciesResponse = z.infer<typeof DescribeAccountPoliciesResponseSchema>

export const AccountIdsSchema = z.array(AccountIdSchema).min(0).max(20)

export type AccountIds = z.infer<typeof AccountIdsSchema>

export const DescribeAccountPoliciesRequestSchema = z.object({
  policyType: z.intersection(
    PolicyTypeSchema,
    z
      .any()
      .meta({
        description:
          'Use this parameter to limit the returned policies to only the policies that match the policy type that you specify. Currently, the only valid value is <code>DATA_PROTECTION_POLICY</code>.',
      }),
  ),
  policyName: z
    .intersection(
      PolicyNameSchema,
      z
        .any()
        .meta({
          description:
            'Use this parameter to limit the returned policies to only the policy with the name that you specify.',
        }),
    )
    .exactOptional(),
  accountIdentifiers: z
    .intersection(
      AccountIdsSchema,
      z
        .any()
        .meta({
          description:
            '<p>If you are using an account that is set up as a monitoring account for CloudWatch unified cross-account observability, you can use this to specify the account ID of a source account. If you do, the operation returns the account policy for the specified account. Currently, you can specify only one account ID in this parameter.</p> <p>If you omit this parameter, only the policy in the current account is returned.</p>',
        }),
    )
    .exactOptional(),
})

export type DescribeAccountPoliciesRequest = z.infer<typeof DescribeAccountPoliciesRequestSchema>

export const TargetArnSchema = z.string().min(1)

export type TargetArn = z.infer<typeof TargetArnSchema>

export const RoleArnSchema = z.string().min(1)

export type RoleArn = z.infer<typeof RoleArnSchema>

export const AccessPolicySchema = z.string().min(1)

export type AccessPolicy = z.infer<typeof AccessPolicySchema>

export const ArnSchema = z.string()

export type Arn = z.infer<typeof ArnSchema>

export const DestinationSchema = z
  .object({
    destinationName: z
      .intersection(
        DestinationNameSchema,
        z.any().meta({ description: 'The name of the destination.' }),
      )
      .exactOptional(),
    targetArn: z
      .intersection(
        TargetArnSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the physical target where the log events are delivered (for example, a Kinesis stream).',
          }),
      )
      .exactOptional(),
    roleArn: z
      .intersection(
        RoleArnSchema,
        z
          .any()
          .meta({
            description: 'A role for impersonation, used when delivering log events to the target.',
          }),
      )
      .exactOptional(),
    accessPolicy: z
      .intersection(
        AccessPolicySchema,
        z
          .any()
          .meta({
            description:
              'An IAM policy document that governs which Amazon Web Services accounts can create subscription filters against this destination.',
          }),
      )
      .exactOptional(),
    arn: z
      .intersection(ArnSchema, z.any().meta({ description: 'The ARN of this destination.' }))
      .exactOptional(),
    creationTime: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'The creation time of the destination, expressed as the number of milliseconds after Jan 1, 1970 00:00:00 UTC.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Represents a cross-account destination that receives subscription log events.',
  })

export type Destination = z.infer<typeof DestinationSchema>

export const DestinationsSchema = z.array(DestinationSchema)

export type Destinations = z.infer<typeof DestinationsSchema>

export const NextTokenSchema = z
  .string()
  .min(1)
  .meta({
    description: 'The token for the next set of items to return. The token expires after 24 hours.',
  })

export type NextToken = z.infer<typeof NextTokenSchema>

export const DescribeDestinationsResponseSchema = z.object({
  destinations: z
    .intersection(DestinationsSchema, z.any().meta({ description: 'The destinations.' }))
    .exactOptional(),
  nextToken: NextTokenSchema.exactOptional(),
})

export type DescribeDestinationsResponse = z.infer<typeof DescribeDestinationsResponseSchema>

export const DescribeLimitSchema = z.int().min(1).max(50)

export type DescribeLimit = z.infer<typeof DescribeLimitSchema>

export const DescribeDestinationsRequestSchema = z.object({
  DestinationNamePrefix: z
    .intersection(
      DestinationNameSchema,
      z
        .any()
        .meta({
          description:
            "The prefix to match. If you don't specify a value, no prefix filter is applied.",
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
            'The token for the next set of items to return. (You received this token from a previous call.)',
        }),
    )
    .exactOptional(),
  limit: z
    .intersection(
      DescribeLimitSchema,
      z
        .any()
        .meta({
          description:
            "The maximum number of items returned. If you don't specify a value, the default maximum value of 50 items is used.",
        }),
    )
    .exactOptional(),
})

export type DescribeDestinationsRequest = z.infer<typeof DescribeDestinationsRequestSchema>

export const ExportTaskStatusCodeSchema = z.enum([
  'CANCELLED',
  'COMPLETED',
  'FAILED',
  'PENDING',
  'PENDING_CANCEL',
  'RUNNING',
])

export type ExportTaskStatusCode = z.infer<typeof ExportTaskStatusCodeSchema>

export const ExportTaskStatusMessageSchema = z.string()

export type ExportTaskStatusMessage = z.infer<typeof ExportTaskStatusMessageSchema>

export const ExportTaskStatusSchema = z
  .object({
    code: z
      .intersection(
        ExportTaskStatusCodeSchema,
        z.any().meta({ description: 'The status code of the export task.' }),
      )
      .exactOptional(),
    message: z
      .intersection(
        ExportTaskStatusMessageSchema,
        z.any().meta({ description: 'The status message related to the status code.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents the status of an export task.' })

export type ExportTaskStatus = z.infer<typeof ExportTaskStatusSchema>

export const ExportTaskExecutionInfoSchema = z
  .object({
    creationTime: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'The creation time of the export task, expressed as the number of milliseconds after <code>Jan 1, 1970 00:00:00 UTC</code>.',
          }),
      )
      .exactOptional(),
    completionTime: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'The completion time of the export task, expressed as the number of milliseconds after <code>Jan 1, 1970 00:00:00 UTC</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents the status of an export task.' })

export type ExportTaskExecutionInfo = z.infer<typeof ExportTaskExecutionInfoSchema>

export const ExportTaskSchema = z
  .object({
    taskId: z
      .intersection(ExportTaskIdSchema, z.any().meta({ description: 'The ID of the export task.' }))
      .exactOptional(),
    taskName: z
      .intersection(
        ExportTaskNameSchema,
        z.any().meta({ description: 'The name of the export task.' }),
      )
      .exactOptional(),
    logGroupName: z
      .intersection(
        LogGroupNameSchema,
        z
          .any()
          .meta({ description: 'The name of the log group from which logs data was exported.' }),
      )
      .exactOptional(),
    from: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'The start time, expressed as the number of milliseconds after <code>Jan 1, 1970 00:00:00 UTC</code>. Events with a timestamp before this time are not exported.',
          }),
      )
      .exactOptional(),
    to: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'The end time, expressed as the number of milliseconds after <code>Jan 1, 1970 00:00:00 UTC</code>. Events with a timestamp later than this time are not exported.',
          }),
      )
      .exactOptional(),
    destination: z
      .intersection(
        ExportDestinationBucketSchema,
        z
          .any()
          .meta({ description: 'The name of the S3 bucket to which the log data was exported.' }),
      )
      .exactOptional(),
    destinationPrefix: z
      .intersection(
        ExportDestinationPrefixSchema,
        z
          .any()
          .meta({
            description:
              'The prefix that was used as the start of Amazon S3 key for every object exported.',
          }),
      )
      .exactOptional(),
    status: z
      .intersection(
        ExportTaskStatusSchema,
        z.any().meta({ description: 'The status of the export task.' }),
      )
      .exactOptional(),
    executionInfo: z
      .intersection(
        ExportTaskExecutionInfoSchema,
        z.any().meta({ description: 'Execution information about the export task.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents an export task.' })

export type ExportTask = z.infer<typeof ExportTaskSchema>

export const ExportTasksSchema = z.array(ExportTaskSchema)

export type ExportTasks = z.infer<typeof ExportTasksSchema>

export const DescribeExportTasksResponseSchema = z.object({
  exportTasks: z
    .intersection(ExportTasksSchema, z.any().meta({ description: 'The export tasks.' }))
    .exactOptional(),
  nextToken: NextTokenSchema.exactOptional(),
})

export type DescribeExportTasksResponse = z.infer<typeof DescribeExportTasksResponseSchema>

export const DescribeExportTasksRequestSchema = z.object({
  taskId: z
    .intersection(
      ExportTaskIdSchema,
      z
        .any()
        .meta({
          description:
            'The ID of the export task. Specifying a task ID filters the results to one or zero export tasks.',
        }),
    )
    .exactOptional(),
  statusCode: z
    .intersection(
      ExportTaskStatusCodeSchema,
      z
        .any()
        .meta({
          description:
            'The status code of the export task. Specifying a status code filters the results to zero or more export tasks.',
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
            'The token for the next set of items to return. (You received this token from a previous call.)',
        }),
    )
    .exactOptional(),
  limit: z
    .intersection(
      DescribeLimitSchema,
      z
        .any()
        .meta({
          description:
            "The maximum number of items returned. If you don't specify a value, the default is up to 50 items.",
        }),
    )
    .exactOptional(),
})

export type DescribeExportTasksRequest = z.infer<typeof DescribeExportTasksRequestSchema>

export const DaysSchema = z
  .int()
  .meta({
    description:
      '<p>The number of days to retain the log events in the specified log group. Possible values are: 1, 3, 5, 7, 14, 30, 60, 90, 120, 150, 180, 365, 400, 545, 731, 1096, 1827, 2192, 2557, 2922, 3288, and 3653.</p> <p>To set a log group so that its log events do not expire, use <a href="https://docs.aws.amazon.com/AmazonCloudWatchLogs/latest/APIReference/API_DeleteRetentionPolicy.html">DeleteRetentionPolicy</a>. </p>',
  })

export type Days = z.infer<typeof DaysSchema>

export const FilterCountSchema = z.int()

export type FilterCount = z.infer<typeof FilterCountSchema>

export const StoredBytesSchema = z.int().min(0)

export type StoredBytes = z.infer<typeof StoredBytesSchema>

export const DataProtectionStatusSchema = z.enum(['ACTIVATED', 'DELETED', 'ARCHIVED', 'DISABLED'])

export type DataProtectionStatus = z.infer<typeof DataProtectionStatusSchema>

export const InheritedPropertySchema = z.literal('ACCOUNT_DATA_PROTECTION')

export type InheritedProperty = z.infer<typeof InheritedPropertySchema>

export const InheritedPropertiesSchema = z.array(InheritedPropertySchema)

export type InheritedProperties = z.infer<typeof InheritedPropertiesSchema>

export const LogGroupSchema = z
  .object({
    logGroupName: z
      .intersection(LogGroupNameSchema, z.any().meta({ description: 'The name of the log group.' }))
      .exactOptional(),
    creationTime: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'The creation time of the log group, expressed as the number of milliseconds after Jan 1, 1970 00:00:00 UTC.',
          }),
      )
      .exactOptional(),
    retentionInDays: DaysSchema.exactOptional(),
    metricFilterCount: z
      .intersection(
        FilterCountSchema,
        z.any().meta({ description: 'The number of metric filters.' }),
      )
      .exactOptional(),
    arn: z
      .intersection(
        ArnSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the log group.' }),
      )
      .exactOptional(),
    storedBytes: z
      .intersection(StoredBytesSchema, z.any().meta({ description: 'The number of bytes stored.' }))
      .exactOptional(),
    kmsKeyId: z
      .intersection(
        KmsKeyIdSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the KMS key to use when encrypting log data.',
          }),
      )
      .exactOptional(),
    dataProtectionStatus: z
      .intersection(
        DataProtectionStatusSchema,
        z
          .any()
          .meta({
            description:
              'Displays whether this log group has a protection policy, or whether it had one in the past. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatchLogs/latest/APIReference/API_PutDataProtectionPolicy.html">PutDataProtectionPolicy</a>.',
          }),
      )
      .exactOptional(),
    inheritedProperties: z
      .intersection(
        InheritedPropertiesSchema,
        z
          .any()
          .meta({
            description:
              'Displays all the properties that this log group has inherited from account-level settings.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents a log group.' })

export type LogGroup = z.infer<typeof LogGroupSchema>

export const LogGroupsSchema = z.array(LogGroupSchema)

export type LogGroups = z.infer<typeof LogGroupsSchema>

export const DescribeLogGroupsResponseSchema = z.object({
  logGroups: z
    .intersection(
      LogGroupsSchema,
      z
        .any()
        .meta({
          description:
            "<p>The log groups.</p> <p>If the <code>retentionInDays</code> value is not included for a log group, then that log group's events do not expire.</p>",
        }),
    )
    .exactOptional(),
  nextToken: NextTokenSchema.exactOptional(),
})

export type DescribeLogGroupsResponse = z.infer<typeof DescribeLogGroupsResponseSchema>

export const LogGroupNamePatternSchema = z
  .string()
  .regex(/[\.\-_\/#A-Za-z0-9]*/)
  .min(0)
  .max(512)

export type LogGroupNamePattern = z.infer<typeof LogGroupNamePatternSchema>

export const IncludeLinkedAccountsSchema = z.boolean()

export type IncludeLinkedAccounts = z.infer<typeof IncludeLinkedAccountsSchema>

export const DescribeLogGroupsRequestSchema = z.object({
  accountIdentifiers: z
    .intersection(
      AccountIdsSchema,
      z
        .any()
        .meta({
          description:
            'When <code>includeLinkedAccounts</code> is set to <code>True</code>, use this parameter to specify the list of accounts to search. You can specify as many as 20 account IDs in the array. ',
        }),
    )
    .exactOptional(),
  logGroupNamePrefix: z
    .intersection(
      LogGroupNameSchema,
      z
        .any()
        .meta({
          description:
            '<p>The prefix to match.</p> <note> <p> <code>logGroupNamePrefix</code> and <code>logGroupNamePattern</code> are mutually exclusive. Only one of these parameters can be passed. </p> </note>',
        }),
    )
    .exactOptional(),
  logGroupNamePattern: z
    .intersection(
      LogGroupNamePatternSchema,
      z
        .any()
        .meta({
          description:
            '<p>If you specify a string for this parameter, the operation returns only log groups that have names that match the string based on a case-sensitive substring search. For example, if you specify <code>Foo</code>, log groups named <code>FooBar</code>, <code>aws/Foo</code>, and <code>GroupFoo</code> would match, but <code>foo</code>, <code>F/o/o</code> and <code>Froo</code> would not match.</p> <p>If you specify <code>logGroupNamePattern</code> in your request, then only <code>arn</code>, <code>creationTime</code>, and <code>logGroupName</code> are included in the response. </p> <note> <p> <code>logGroupNamePattern</code> and <code>logGroupNamePrefix</code> are mutually exclusive. Only one of these parameters can be passed. </p> </note>',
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
            'The token for the next set of items to return. (You received this token from a previous call.)',
        }),
    )
    .exactOptional(),
  limit: z
    .intersection(
      DescribeLimitSchema,
      z
        .any()
        .meta({
          description:
            "The maximum number of items returned. If you don't specify a value, the default is up to 50 items.",
        }),
    )
    .exactOptional(),
  includeLinkedAccounts: z
    .intersection(
      IncludeLinkedAccountsSchema,
      z
        .any()
        .meta({
          description:
            '<p>If you are using a monitoring account, set this to <code>True</code> to have the operation return log groups in the accounts listed in <code>accountIdentifiers</code>.</p> <p>If this parameter is set to <code>true</code> and <code>accountIdentifiers</code> contains a null value, the operation returns all log groups in the monitoring account and all log groups in all source accounts that are linked to the monitoring account. </p>',
        }),
    )
    .exactOptional(),
})

export type DescribeLogGroupsRequest = z.infer<typeof DescribeLogGroupsRequestSchema>

export const SequenceTokenSchema = z.string().min(1)

export type SequenceToken = z.infer<typeof SequenceTokenSchema>

export const LogStreamSchema = z
  .object({
    logStreamName: z
      .intersection(
        LogStreamNameSchema,
        z.any().meta({ description: 'The name of the log stream.' }),
      )
      .exactOptional(),
    creationTime: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'The creation time of the stream, expressed as the number of milliseconds after <code>Jan 1, 1970 00:00:00 UTC</code>.',
          }),
      )
      .exactOptional(),
    firstEventTimestamp: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'The time of the first event, expressed as the number of milliseconds after <code>Jan 1, 1970 00:00:00 UTC</code>.',
          }),
      )
      .exactOptional(),
    lastEventTimestamp: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'The time of the most recent log event in the log stream in CloudWatch Logs. This number is expressed as the number of milliseconds after <code>Jan 1, 1970 00:00:00 UTC</code>. The <code>lastEventTime</code> value updates on an eventual consistency basis. It typically updates in less than an hour from ingestion, but in rare situations might take longer.',
          }),
      )
      .exactOptional(),
    lastIngestionTime: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'The ingestion time, expressed as the number of milliseconds after <code>Jan 1, 1970 00:00:00 UTC</code> The <code>lastIngestionTime</code> value updates on an eventual consistency basis. It typically updates in less than an hour after ingestion, but in rare situations might take longer.',
          }),
      )
      .exactOptional(),
    uploadSequenceToken: z
      .intersection(
        SequenceTokenSchema,
        z
          .any()
          .meta({
            description:
              "<p>The sequence token.</p> <important> <p>The sequence token is now ignored in <code>PutLogEvents</code> actions. <code>PutLogEvents</code> actions are always accepted regardless of receiving an invalid sequence token. You don't need to obtain <code>uploadSequenceToken</code> to use a <code>PutLogEvents</code> action.</p> </important>",
          }),
      )
      .exactOptional(),
    arn: z
      .intersection(
        ArnSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the log stream.' }),
      )
      .exactOptional(),
    storedBytes: z
      .intersection(
        StoredBytesSchema,
        z
          .any()
          .meta({
            description:
              '<p>The number of bytes stored.</p> <p> <b>Important:</b> As of June 17, 2019, this parameter is no longer supported for log streams, and is always reported as zero. This change applies only to log streams. The <code>storedBytes</code> parameter for log groups is not affected.</p>Starting on June 17, 2019, this parameter will be deprecated for log streams, and will be reported as zero. This change applies only to log streams. The storedBytes parameter for log groups is not affected.',
            deprecated: true,
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Represents a log stream, which is a sequence of log events from a single emitter of logs.',
  })

export type LogStream = z.infer<typeof LogStreamSchema>

export const LogStreamsSchema = z.array(LogStreamSchema)

export type LogStreams = z.infer<typeof LogStreamsSchema>

export const DescribeLogStreamsResponseSchema = z.object({
  logStreams: z
    .intersection(LogStreamsSchema, z.any().meta({ description: 'The log streams.' }))
    .exactOptional(),
  nextToken: NextTokenSchema.exactOptional(),
})

export type DescribeLogStreamsResponse = z.infer<typeof DescribeLogStreamsResponseSchema>

export const OrderBySchema = z.enum(['LogStreamName', 'LastEventTime'])

export type OrderBy = z.infer<typeof OrderBySchema>

export const DescendingSchema = z.boolean()

export type Descending = z.infer<typeof DescendingSchema>

export const DescribeLogStreamsRequestSchema = z.object({
  logGroupName: z
    .intersection(
      LogGroupNameSchema,
      z
        .any()
        .meta({
          description:
            '<p>The name of the log group.</p> <note> <p> You must include either <code>logGroupIdentifier</code> or <code>logGroupName</code>, but not both. </p> </note>',
        }),
    )
    .exactOptional(),
  logGroupIdentifier: z
    .intersection(
      LogGroupIdentifierSchema,
      z
        .any()
        .meta({
          description:
            '<p>Specify either the name or ARN of the log group to view. If the log group is in a source account and you are using a monitoring account, you must use the log group ARN.</p> <note> <p> You must include either <code>logGroupIdentifier</code> or <code>logGroupName</code>, but not both. </p> </note>',
        }),
    )
    .exactOptional(),
  logStreamNamePrefix: z
    .intersection(
      LogStreamNameSchema,
      z
        .any()
        .meta({
          description:
            '<p>The prefix to match.</p> <p>If <code>orderBy</code> is <code>LastEventTime</code>, you cannot specify this parameter.</p>',
        }),
    )
    .exactOptional(),
  orderBy: z
    .intersection(
      OrderBySchema,
      z
        .any()
        .meta({
          description:
            '<p>If the value is <code>LogStreamName</code>, the results are ordered by log stream name. If the value is <code>LastEventTime</code>, the results are ordered by the event time. The default value is <code>LogStreamName</code>.</p> <p>If you order the results by event time, you cannot specify the <code>logStreamNamePrefix</code> parameter.</p> <p> <code>lastEventTimestamp</code> represents the time of the most recent log event in the log stream in CloudWatch Logs. This number is expressed as the number of milliseconds after <code>Jan 1, 1970 00:00:00 UTC</code>. <code>lastEventTimestamp</code> updates on an eventual consistency basis. It typically updates in less than an hour from ingestion, but in rare situations might take longer.</p>',
        }),
    )
    .exactOptional(),
  descending: z
    .intersection(
      DescendingSchema,
      z
        .any()
        .meta({
          description:
            'If the value is true, results are returned in descending order. If the value is to false, results are returned in ascending order. The default value is false.',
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
            'The token for the next set of items to return. (You received this token from a previous call.)',
        }),
    )
    .exactOptional(),
  limit: z
    .intersection(
      DescribeLimitSchema,
      z
        .any()
        .meta({
          description:
            "The maximum number of items returned. If you don't specify a value, the default is up to 50 items.",
        }),
    )
    .exactOptional(),
})

export type DescribeLogStreamsRequest = z.infer<typeof DescribeLogStreamsRequestSchema>

export const FilterPatternSchema = z
  .string()
  .min(0)
  .max(1024)
  .meta({
    description:
      'A symbolic description of how CloudWatch Logs should interpret the data in each log event. For example, a log event can contain timestamps, IP addresses, strings, and so on. You use the filter pattern to specify what to look for in the log event message.',
  })

export type FilterPattern = z.infer<typeof FilterPatternSchema>

export const MetricNameSchema = z
  .string()
  .regex(/[^:*$]*/)
  .max(255)
  .meta({
    description:
      'The name of the CloudWatch metric to which the monitored log information should be published. For example, you might publish to a metric named ErrorCount.',
  })

export type MetricName = z.infer<typeof MetricNameSchema>

export const MetricNamespaceSchema = z
  .string()
  .regex(/[^:*$]*/)
  .max(255)

export type MetricNamespace = z.infer<typeof MetricNamespaceSchema>

export const MetricValueSchema = z
  .string()
  .max(100)
  .meta({
    description:
      "The value to publish to the CloudWatch metric. For example, if you're counting the occurrences of a term like <code>Error</code>, the value is <code>1</code> for each occurrence. If you're counting the bytes transferred, the value is the value in the log event.",
  })

export type MetricValue = z.infer<typeof MetricValueSchema>

export const DefaultValueSchema = z.number()

export type DefaultValue = z.infer<typeof DefaultValueSchema>

export const DimensionsValueSchema = z.string().max(255)

export type DimensionsValue = z.infer<typeof DimensionsValueSchema>

export const DimensionsSchema = z.record(z.string(), DimensionsValueSchema)

export type Dimensions = z.infer<typeof DimensionsSchema>

export const StandardUnitSchema = z.enum([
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
])

export type StandardUnit = z.infer<typeof StandardUnitSchema>

export const MetricTransformationSchema = z
  .object({
    metricName: z.intersection(
      MetricNameSchema,
      z.any().meta({ description: 'The name of the CloudWatch metric.' }),
    ),
    metricNamespace: z.intersection(
      MetricNamespaceSchema,
      z
        .any()
        .meta({
          description:
            'A custom namespace to contain your metric in CloudWatch. Use namespaces to group together metrics that are similar. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/cloudwatch_concepts.html#Namespace">Namespaces</a>.',
        }),
    ),
    metricValue: z.intersection(
      MetricValueSchema,
      z
        .any()
        .meta({
          description:
            'The value to publish to the CloudWatch metric when a filter pattern matches a log event.',
        }),
    ),
    defaultValue: z
      .intersection(
        DefaultValueSchema,
        z
          .any()
          .meta({
            description:
              '(Optional) The value to emit when a filter pattern does not match a log event. This value can be null.',
          }),
      )
      .exactOptional(),
    dimensions: z
      .intersection(
        DimensionsSchema,
        z
          .any()
          .meta({
            description:
              '<p>The fields to use as dimensions for the metric. One metric filter can include as many as three dimensions.</p> <important> <p>Metrics extracted from log events are charged as custom metrics. To prevent unexpected high charges, do not specify high-cardinality fields such as <code>IPAddress</code> or <code>requestID</code> as dimensions. Each different value found for a dimension is treated as a separate metric and accrues charges as a separate custom metric. </p> <p>CloudWatch Logs disables a metric filter if it generates 1000 different name/value pairs for your specified dimensions within a certain amount of time. This helps to prevent accidental high charges.</p> <p>You can also set up a billing alarm to alert you if your charges are higher than expected. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/monitor_estimated_charges_with_cloudwatch.html"> Creating a Billing Alarm to Monitor Your Estimated Amazon Web Services Charges</a>. </p> </important>',
          }),
      )
      .exactOptional(),
    unit: z
      .intersection(
        StandardUnitSchema,
        z
          .any()
          .meta({
            description:
              'The unit to assign to the metric. If you omit this, the unit is set as <code>None</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Indicates how to transform ingested log events to metric data in a CloudWatch metric.',
  })

export type MetricTransformation = z.infer<typeof MetricTransformationSchema>

export const MetricTransformationsSchema = z.array(MetricTransformationSchema).length(1)

export type MetricTransformations = z.infer<typeof MetricTransformationsSchema>

export const MetricFilterSchema = z
  .object({
    filterName: z
      .intersection(
        FilterNameSchema,
        z.any().meta({ description: 'The name of the metric filter.' }),
      )
      .exactOptional(),
    filterPattern: FilterPatternSchema.exactOptional(),
    metricTransformations: z
      .intersection(
        MetricTransformationsSchema,
        z.any().meta({ description: 'The metric transformations.' }),
      )
      .exactOptional(),
    creationTime: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'The creation time of the metric filter, expressed as the number of milliseconds after <code>Jan 1, 1970 00:00:00 UTC</code>.',
          }),
      )
      .exactOptional(),
    logGroupName: z
      .intersection(LogGroupNameSchema, z.any().meta({ description: 'The name of the log group.' }))
      .exactOptional(),
  })
  .meta({
    description:
      'Metric filters express how CloudWatch Logs would extract metric observations from ingested log events and transform them into metric data in a CloudWatch metric.',
  })

export type MetricFilter = z.infer<typeof MetricFilterSchema>

export const MetricFiltersSchema = z.array(MetricFilterSchema)

export type MetricFilters = z.infer<typeof MetricFiltersSchema>

export const DescribeMetricFiltersResponseSchema = z.object({
  metricFilters: z
    .intersection(MetricFiltersSchema, z.any().meta({ description: 'The metric filters.' }))
    .exactOptional(),
  nextToken: NextTokenSchema.exactOptional(),
})

export type DescribeMetricFiltersResponse = z.infer<typeof DescribeMetricFiltersResponseSchema>

export const DescribeMetricFiltersRequestSchema = z.object({
  logGroupName: z
    .intersection(LogGroupNameSchema, z.any().meta({ description: 'The name of the log group.' }))
    .exactOptional(),
  filterNamePrefix: z
    .intersection(
      FilterNameSchema,
      z
        .any()
        .meta({
          description:
            'The prefix to match. CloudWatch Logs uses the value that you set here only if you also include the <code>logGroupName</code> parameter in your request.',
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
            'The token for the next set of items to return. (You received this token from a previous call.)',
        }),
    )
    .exactOptional(),
  limit: z
    .intersection(
      DescribeLimitSchema,
      z
        .any()
        .meta({
          description:
            "The maximum number of items returned. If you don't specify a value, the default is up to 50 items.",
        }),
    )
    .exactOptional(),
  metricName: z
    .intersection(
      MetricNameSchema,
      z
        .any()
        .meta({
          description:
            'Filters results to include only those with the specified metric name. If you include this parameter in your request, you must also include the <code>metricNamespace</code> parameter.',
        }),
    )
    .exactOptional(),
  metricNamespace: z
    .intersection(
      MetricNamespaceSchema,
      z
        .any()
        .meta({
          description:
            'Filters results to include only those in the specified namespace. If you include this parameter in your request, you must also include the <code>metricName</code> parameter.',
        }),
    )
    .exactOptional(),
})

export type DescribeMetricFiltersRequest = z.infer<typeof DescribeMetricFiltersRequestSchema>

export const QueryStringSchema = z.string().min(0).max(10000)

export type QueryString = z.infer<typeof QueryStringSchema>

export const QueryStatusSchema = z.enum([
  'Scheduled',
  'Running',
  'Complete',
  'Failed',
  'Cancelled',
  'Timeout',
  'Unknown',
])

export type QueryStatus = z.infer<typeof QueryStatusSchema>

export const QueryInfoSchema = z
  .object({
    queryId: z
      .intersection(
        QueryIdSchema,
        z.any().meta({ description: 'The unique ID number of this query.' }),
      )
      .exactOptional(),
    queryString: z
      .intersection(
        QueryStringSchema,
        z.any().meta({ description: 'The query string used in this query.' }),
      )
      .exactOptional(),
    status: z
      .intersection(
        QueryStatusSchema,
        z
          .any()
          .meta({
            description:
              'The status of this query. Possible values are <code>Cancelled</code>, <code>Complete</code>, <code>Failed</code>, <code>Running</code>, <code>Scheduled</code>, and <code>Unknown</code>.',
          }),
      )
      .exactOptional(),
    createTime: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The date and time that this query was created.' }),
      )
      .exactOptional(),
    logGroupName: z
      .intersection(
        LogGroupNameSchema,
        z.any().meta({ description: 'The name of the log group scanned by this query.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Information about one CloudWatch Logs Insights query that matches the request in a <code>DescribeQueries</code> operation. ',
  })

export type QueryInfo = z.infer<typeof QueryInfoSchema>

export const QueryInfoListSchema = z.array(QueryInfoSchema)

export type QueryInfoList = z.infer<typeof QueryInfoListSchema>

export const DescribeQueriesResponseSchema = z.object({
  queries: z
    .intersection(
      QueryInfoListSchema,
      z.any().meta({ description: 'The list of queries that match the request.' }),
    )
    .exactOptional(),
  nextToken: NextTokenSchema.exactOptional(),
})

export type DescribeQueriesResponse = z.infer<typeof DescribeQueriesResponseSchema>

export const DescribeQueriesMaxResultsSchema = z.int().min(1).max(1000)

export type DescribeQueriesMaxResults = z.infer<typeof DescribeQueriesMaxResultsSchema>

export const DescribeQueriesRequestSchema = z.object({
  logGroupName: z
    .intersection(
      LogGroupNameSchema,
      z
        .any()
        .meta({
          description: 'Limits the returned queries to only those for the specified log group.',
        }),
    )
    .exactOptional(),
  status: z
    .intersection(
      QueryStatusSchema,
      z
        .any()
        .meta({
          description:
            'Limits the returned queries to only those that have the specified status. Valid values are <code>Cancelled</code>, <code>Complete</code>, <code>Failed</code>, <code>Running</code>, and <code>Scheduled</code>.',
        }),
    )
    .exactOptional(),
  maxResults: z
    .intersection(
      DescribeQueriesMaxResultsSchema,
      z
        .any()
        .meta({ description: 'Limits the number of returned queries to the specified number.' }),
    )
    .exactOptional(),
  nextToken: NextTokenSchema.exactOptional(),
})

export type DescribeQueriesRequest = z.infer<typeof DescribeQueriesRequestSchema>

export const QueryDefinitionNameSchema = z.string().min(1).max(255)

export type QueryDefinitionName = z.infer<typeof QueryDefinitionNameSchema>

export const QueryDefinitionStringSchema = z.string().min(1).max(10000)

export type QueryDefinitionString = z.infer<typeof QueryDefinitionStringSchema>

export const LogGroupNamesSchema = z.array(LogGroupNameSchema)

export type LogGroupNames = z.infer<typeof LogGroupNamesSchema>

export const QueryDefinitionSchema = z
  .object({
    queryDefinitionId: z
      .intersection(
        QueryIdSchema,
        z.any().meta({ description: 'The unique ID of the query definition.' }),
      )
      .exactOptional(),
    name: z
      .intersection(
        QueryDefinitionNameSchema,
        z.any().meta({ description: 'The name of the query definition.' }),
      )
      .exactOptional(),
    queryString: z
      .intersection(
        QueryDefinitionStringSchema,
        z
          .any()
          .meta({
            description:
              'The query string to use for this definition. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/CWL_QuerySyntax.html">CloudWatch Logs Insights Query Syntax</a>.',
          }),
      )
      .exactOptional(),
    lastModified: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({ description: 'The date that the query definition was most recently modified.' }),
      )
      .exactOptional(),
    logGroupNames: z
      .intersection(
        LogGroupNamesSchema,
        z
          .any()
          .meta({
            description:
              'If this query definition contains a list of log groups that it is limited to, that list appears here.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'This structure contains details about a saved CloudWatch Logs Insights query definition.',
  })

export type QueryDefinition = z.infer<typeof QueryDefinitionSchema>

export const QueryDefinitionListSchema = z.array(QueryDefinitionSchema)

export type QueryDefinitionList = z.infer<typeof QueryDefinitionListSchema>

export const DescribeQueryDefinitionsResponseSchema = z.object({
  queryDefinitions: z
    .intersection(
      QueryDefinitionListSchema,
      z.any().meta({ description: 'The list of query definitions that match your request.' }),
    )
    .exactOptional(),
  nextToken: NextTokenSchema.exactOptional(),
})

export type DescribeQueryDefinitionsResponse = z.infer<
  typeof DescribeQueryDefinitionsResponseSchema
>

export const QueryListMaxResultsSchema = z.int().min(1).max(1000)

export type QueryListMaxResults = z.infer<typeof QueryListMaxResultsSchema>

export const DescribeQueryDefinitionsRequestSchema = z.object({
  queryDefinitionNamePrefix: z
    .intersection(
      QueryDefinitionNameSchema,
      z
        .any()
        .meta({
          description:
            'Use this parameter to filter your results to only the query definitions that have names that start with the prefix you specify.',
        }),
    )
    .exactOptional(),
  maxResults: z
    .intersection(
      QueryListMaxResultsSchema,
      z
        .any()
        .meta({
          description: 'Limits the number of returned query definitions to the specified number.',
        }),
    )
    .exactOptional(),
  nextToken: NextTokenSchema.exactOptional(),
})

export type DescribeQueryDefinitionsRequest = z.infer<typeof DescribeQueryDefinitionsRequestSchema>

export const PolicyDocumentSchema = z.string().min(1).max(5120)

export type PolicyDocument = z.infer<typeof PolicyDocumentSchema>

export const ResourcePolicySchema = z
  .object({
    policyName: z
      .intersection(
        PolicyNameSchema,
        z.any().meta({ description: 'The name of the resource policy.' }),
      )
      .exactOptional(),
    policyDocument: z
      .intersection(
        PolicyDocumentSchema,
        z.any().meta({ description: 'The details of the policy.' }),
      )
      .exactOptional(),
    lastUpdatedTime: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'Timestamp showing when this policy was last updated, expressed as the number of milliseconds after <code>Jan 1, 1970 00:00:00 UTC</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A policy enabling one or more entities to put logs to a log group in this account.',
  })

export type ResourcePolicy = z.infer<typeof ResourcePolicySchema>

export const ResourcePoliciesSchema = z.array(ResourcePolicySchema)

export type ResourcePolicies = z.infer<typeof ResourcePoliciesSchema>

export const DescribeResourcePoliciesResponseSchema = z.object({
  resourcePolicies: z
    .intersection(
      ResourcePoliciesSchema,
      z.any().meta({ description: 'The resource policies that exist in this account.' }),
    )
    .exactOptional(),
  nextToken: NextTokenSchema.exactOptional(),
})

export type DescribeResourcePoliciesResponse = z.infer<
  typeof DescribeResourcePoliciesResponseSchema
>

export const DescribeResourcePoliciesRequestSchema = z.object({
  nextToken: NextTokenSchema.exactOptional(),
  limit: z
    .intersection(
      DescribeLimitSchema,
      z
        .any()
        .meta({
          description:
            'The maximum number of resource policies to be displayed with one call of this API.',
        }),
    )
    .exactOptional(),
})

export type DescribeResourcePoliciesRequest = z.infer<typeof DescribeResourcePoliciesRequestSchema>

export const DestinationArnSchema = z.string().min(1)

export type DestinationArn = z.infer<typeof DestinationArnSchema>

export const DistributionSchema = z
  .enum(['Random', 'ByLogStream'])
  .meta({
    description:
      'The method used to distribute log data to the destination, which can be either random or grouped by log stream.',
  })

export type Distribution = z.infer<typeof DistributionSchema>

export const SubscriptionFilterSchema = z
  .object({
    filterName: z
      .intersection(
        FilterNameSchema,
        z.any().meta({ description: 'The name of the subscription filter.' }),
      )
      .exactOptional(),
    logGroupName: z
      .intersection(LogGroupNameSchema, z.any().meta({ description: 'The name of the log group.' }))
      .exactOptional(),
    filterPattern: FilterPatternSchema.exactOptional(),
    destinationArn: z
      .intersection(
        DestinationArnSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the destination.' }),
      )
      .exactOptional(),
    roleArn: z.intersection(RoleArnSchema, z.any().meta({ description: '<p/>' })).exactOptional(),
    distribution: DistributionSchema.exactOptional(),
    creationTime: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'The creation time of the subscription filter, expressed as the number of milliseconds after <code>Jan 1, 1970 00:00:00 UTC</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents a subscription filter.' })

export type SubscriptionFilter = z.infer<typeof SubscriptionFilterSchema>

export const SubscriptionFiltersSchema = z.array(SubscriptionFilterSchema)

export type SubscriptionFilters = z.infer<typeof SubscriptionFiltersSchema>

export const DescribeSubscriptionFiltersResponseSchema = z.object({
  subscriptionFilters: z
    .intersection(
      SubscriptionFiltersSchema,
      z.any().meta({ description: 'The subscription filters.' }),
    )
    .exactOptional(),
  nextToken: NextTokenSchema.exactOptional(),
})

export type DescribeSubscriptionFiltersResponse = z.infer<
  typeof DescribeSubscriptionFiltersResponseSchema
>

export const DescribeSubscriptionFiltersRequestSchema = z.object({
  logGroupName: z.intersection(
    LogGroupNameSchema,
    z.any().meta({ description: 'The name of the log group.' }),
  ),
  filterNamePrefix: z
    .intersection(
      FilterNameSchema,
      z
        .any()
        .meta({
          description:
            "The prefix to match. If you don't specify a value, no prefix filter is applied.",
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
            'The token for the next set of items to return. (You received this token from a previous call.)',
        }),
    )
    .exactOptional(),
  limit: z
    .intersection(
      DescribeLimitSchema,
      z
        .any()
        .meta({
          description:
            "The maximum number of items returned. If you don't specify a value, the default is up to 50 items.",
        }),
    )
    .exactOptional(),
})

export type DescribeSubscriptionFiltersRequest = z.infer<
  typeof DescribeSubscriptionFiltersRequestSchema
>

export const DisassociateKmsKeyRequestSchema = z.object({
  logGroupName: z
    .intersection(
      LogGroupNameSchema,
      z
        .any()
        .meta({
          description:
            "<p>The name of the log group.</p> <p>In your <code>DisassociateKmsKey</code> operation, you must specify either the <code>resourceIdentifier</code> parameter or the <code>logGroup</code> parameter, but you can't specify both.</p>",
        }),
    )
    .exactOptional(),
  resourceIdentifier: z
    .intersection(
      ResourceIdentifierSchema,
      z
        .any()
        .meta({
          description:
            '<p>Specifies the target for this operation. You must specify one of the following:</p> <ul> <li> <p>Specify the ARN of a log group to stop having CloudWatch Logs use the KMS key to encrypt log events that are ingested and stored by that log group. After you run this operation, CloudWatch Logs encrypts ingested log events with the default CloudWatch Logs method. The log group ARN must be in the following format. Replace <i>REGION</i> and <i>ACCOUNT_ID</i> with your Region and account ID.</p> <p> <code>arn:aws:logs:<i>REGION</i>:<i>ACCOUNT_ID</i>:log-group:<i>LOG_GROUP_NAME</i> </code> </p> </li> <li> <p>Specify the following ARN to stop using this key to encrypt the results of future <a href="https://docs.aws.amazon.com/AmazonCloudWatchLogs/latest/APIReference/API_StartQuery.html">StartQuery</a> operations in this account. Replace <i>REGION</i> and <i>ACCOUNT_ID</i> with your Region and account ID.</p> <p> <code>arn:aws:logs:<i>REGION</i>:<i>ACCOUNT_ID</i>:query-result:*</code> </p> </li> </ul> <p>In your <code>DisssociateKmsKey</code> operation, you must specify either the <code>resourceIdentifier</code> parameter or the <code>logGroup</code> parameter, but you can\'t specify both.</p>',
        }),
    )
    .exactOptional(),
})

export type DisassociateKmsKeyRequest = z.infer<typeof DisassociateKmsKeyRequestSchema>

export const EventMessageSchema = z.string().min(1)

export type EventMessage = z.infer<typeof EventMessageSchema>

export const EventIdSchema = z.string()

export type EventId = z.infer<typeof EventIdSchema>

export const FilteredLogEventSchema = z
  .object({
    logStreamName: z
      .intersection(
        LogStreamNameSchema,
        z.any().meta({ description: 'The name of the log stream to which this event belongs.' }),
      )
      .exactOptional(),
    timestamp: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'The time the event occurred, expressed as the number of milliseconds after <code>Jan 1, 1970 00:00:00 UTC</code>.',
          }),
      )
      .exactOptional(),
    message: z
      .intersection(
        EventMessageSchema,
        z.any().meta({ description: 'The data contained in the log event.' }),
      )
      .exactOptional(),
    ingestionTime: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'The time the event was ingested, expressed as the number of milliseconds after <code>Jan 1, 1970 00:00:00 UTC</code>.',
          }),
      )
      .exactOptional(),
    eventId: z
      .intersection(EventIdSchema, z.any().meta({ description: 'The ID of the event.' }))
      .exactOptional(),
  })
  .meta({ description: 'Represents a matched event.' })

export type FilteredLogEvent = z.infer<typeof FilteredLogEventSchema>

export const FilteredLogEventsSchema = z.array(FilteredLogEventSchema)

export type FilteredLogEvents = z.infer<typeof FilteredLogEventsSchema>

export const LogStreamSearchedCompletelySchema = z.boolean()

export type LogStreamSearchedCompletely = z.infer<typeof LogStreamSearchedCompletelySchema>

export const SearchedLogStreamSchema = z
  .object({
    logStreamName: z
      .intersection(
        LogStreamNameSchema,
        z.any().meta({ description: 'The name of the log stream.' }),
      )
      .exactOptional(),
    searchedCompletely: z
      .intersection(
        LogStreamSearchedCompletelySchema,
        z
          .any()
          .meta({
            description: 'Indicates whether all the events in this log stream were searched.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents the search status of a log stream.' })

export type SearchedLogStream = z.infer<typeof SearchedLogStreamSchema>

export const SearchedLogStreamsSchema = z.array(SearchedLogStreamSchema)

export type SearchedLogStreams = z.infer<typeof SearchedLogStreamsSchema>

export const FilterLogEventsResponseSchema = z.object({
  events: z
    .intersection(FilteredLogEventsSchema, z.any().meta({ description: 'The matched events.' }))
    .exactOptional(),
  searchedLogStreams: z
    .intersection(
      SearchedLogStreamsSchema,
      z
        .any()
        .meta({
          description:
            '<p> <b>Important</b> As of May 15, 2020, this parameter is no longer supported. This parameter returns an empty list.</p> <p>Indicates which log streams have been searched and whether each has been searched completely.</p>',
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
            'The token to use when requesting the next set of items. The token expires after 24 hours.',
        }),
    )
    .exactOptional(),
})

export type FilterLogEventsResponse = z.infer<typeof FilterLogEventsResponseSchema>

export const InputLogStreamNamesSchema = z.array(LogStreamNameSchema).min(1).max(100)

export type InputLogStreamNames = z.infer<typeof InputLogStreamNamesSchema>

export const EventsLimitSchema = z.int().min(1).max(10000)

export type EventsLimit = z.infer<typeof EventsLimitSchema>

export const InterleavedSchema = z.boolean()

export type Interleaved = z.infer<typeof InterleavedSchema>

export const UnmaskSchema = z.boolean()

export type Unmask = z.infer<typeof UnmaskSchema>

export const FilterLogEventsRequestSchema = z.object({
  logGroupName: z
    .intersection(
      LogGroupNameSchema,
      z
        .any()
        .meta({
          description:
            '<p>The name of the log group to search.</p> <note> <p> You must include either <code>logGroupIdentifier</code> or <code>logGroupName</code>, but not both. </p> </note>',
        }),
    )
    .exactOptional(),
  logGroupIdentifier: z
    .intersection(
      LogGroupIdentifierSchema,
      z
        .any()
        .meta({
          description:
            '<p>Specify either the name or ARN of the log group to view log events from. If the log group is in a source account and you are using a monitoring account, you must use the log group ARN.</p> <note> <p> You must include either <code>logGroupIdentifier</code> or <code>logGroupName</code>, but not both. </p> </note>',
        }),
    )
    .exactOptional(),
  logStreamNames: z
    .intersection(
      InputLogStreamNamesSchema,
      z
        .any()
        .meta({
          description:
            '<p>Filters the results to only logs from the log streams in this list.</p> <p>If you specify a value for both <code>logStreamNamePrefix</code> and <code>logStreamNames</code>, the action returns an <code>InvalidParameterException</code> error.</p>',
        }),
    )
    .exactOptional(),
  logStreamNamePrefix: z
    .intersection(
      LogStreamNameSchema,
      z
        .any()
        .meta({
          description:
            '<p>Filters the results to include only events from log streams that have names starting with this prefix.</p> <p>If you specify a value for both <code>logStreamNamePrefix</code> and <code>logStreamNames</code>, but the value for <code>logStreamNamePrefix</code> does not match any log stream names specified in <code>logStreamNames</code>, the action returns an <code>InvalidParameterException</code> error.</p>',
        }),
    )
    .exactOptional(),
  startTime: z
    .intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description:
            'The start of the time range, expressed as the number of milliseconds after <code>Jan 1, 1970 00:00:00 UTC</code>. Events with a timestamp before this time are not returned.',
        }),
    )
    .exactOptional(),
  endTime: z
    .intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description:
            'The end of the time range, expressed as the number of milliseconds after <code>Jan 1, 1970 00:00:00 UTC</code>. Events with a timestamp later than this time are not returned.',
        }),
    )
    .exactOptional(),
  filterPattern: z
    .intersection(
      FilterPatternSchema,
      z
        .any()
        .meta({
          description:
            '<p>The filter pattern to use. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/FilterAndPatternSyntax.html">Filter and Pattern Syntax</a>.</p> <p>If not provided, all the events are matched.</p>',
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
            'The token for the next set of events to return. (You received this token from a previous call.)',
        }),
    )
    .exactOptional(),
  limit: z
    .intersection(
      EventsLimitSchema,
      z
        .any()
        .meta({
          description: 'The maximum number of events to return. The default is 10,000 events.',
        }),
    )
    .exactOptional(),
  interleaved: z
    .intersection(
      InterleavedSchema,
      z
        .any()
        .meta({
          description:
            '<p>If the value is true, the operation attempts to provide responses that contain events from multiple log streams within the log group, interleaved in a single response. If the value is false, all the matched log events in the first log stream are searched first, then those in the next log stream, and so on.</p> <p> <b>Important</b> As of June 17, 2019, this parameter is ignored and the value is assumed to be true. The response from this operation always interleaves events from multiple log streams within a log group.</p>Starting on June 17, 2019, this parameter will be ignored and the value will be assumed to be true. The response from this operation will always interleave events from multiple log streams within a log group.',
          deprecated: true,
        }),
    )
    .exactOptional(),
  unmask: z
    .intersection(
      UnmaskSchema,
      z
        .any()
        .meta({
          description:
            '<p>Specify <code>true</code> to display the log event fields with all sensitive data unmasked and visible. The default is <code>false</code>.</p> <p>To use this operation with this parameter, you must be signed into an account with the <code>logs:Unmask</code> permission.</p>',
        }),
    )
    .exactOptional(),
})

export type FilterLogEventsRequest = z.infer<typeof FilterLogEventsRequestSchema>

export const DataProtectionPolicyDocumentSchema = z.string()

export type DataProtectionPolicyDocument = z.infer<typeof DataProtectionPolicyDocumentSchema>

export const GetDataProtectionPolicyResponseSchema = z.object({
  logGroupIdentifier: z
    .intersection(
      LogGroupIdentifierSchema,
      z
        .any()
        .meta({ description: 'The log group name or ARN that you specified in your request.' }),
    )
    .exactOptional(),
  policyDocument: z
    .intersection(
      DataProtectionPolicyDocumentSchema,
      z.any().meta({ description: 'The data protection policy document for this log group.' }),
    )
    .exactOptional(),
  lastUpdatedTime: z
    .intersection(
      TimestampSchema,
      z
        .any()
        .meta({ description: 'The date and time that this policy was most recently updated.' }),
    )
    .exactOptional(),
})

export type GetDataProtectionPolicyResponse = z.infer<typeof GetDataProtectionPolicyResponseSchema>

export const GetDataProtectionPolicyRequestSchema = z.object({
  logGroupIdentifier: z.intersection(
    LogGroupIdentifierSchema,
    z
      .any()
      .meta({
        description:
          'The name or ARN of the log group that contains the data protection policy that you want to see.',
      }),
  ),
})

export type GetDataProtectionPolicyRequest = z.infer<typeof GetDataProtectionPolicyRequestSchema>

export const OutputLogEventSchema = z
  .object({
    timestamp: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'The time the event occurred, expressed as the number of milliseconds after <code>Jan 1, 1970 00:00:00 UTC</code>.',
          }),
      )
      .exactOptional(),
    message: z
      .intersection(
        EventMessageSchema,
        z.any().meta({ description: 'The data contained in the log event.' }),
      )
      .exactOptional(),
    ingestionTime: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'The time the event was ingested, expressed as the number of milliseconds after <code>Jan 1, 1970 00:00:00 UTC</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents a log event.' })

export type OutputLogEvent = z.infer<typeof OutputLogEventSchema>

export const OutputLogEventsSchema = z.array(OutputLogEventSchema)

export type OutputLogEvents = z.infer<typeof OutputLogEventsSchema>

export const GetLogEventsResponseSchema = z.object({
  events: z
    .intersection(OutputLogEventsSchema, z.any().meta({ description: 'The events.' }))
    .exactOptional(),
  nextForwardToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The token for the next set of items in the forward direction. The token expires after 24 hours. If you have reached the end of the stream, it returns the same token you passed in.',
        }),
    )
    .exactOptional(),
  nextBackwardToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The token for the next set of items in the backward direction. The token expires after 24 hours. This token is not null. If you have reached the end of the stream, it returns the same token you passed in.',
        }),
    )
    .exactOptional(),
})

export type GetLogEventsResponse = z.infer<typeof GetLogEventsResponseSchema>

export const StartFromHeadSchema = z.boolean()

export type StartFromHead = z.infer<typeof StartFromHeadSchema>

export const GetLogEventsRequestSchema = z.object({
  logGroupName: z
    .intersection(
      LogGroupNameSchema,
      z
        .any()
        .meta({
          description:
            '<p>The name of the log group.</p> <note> <p> You must include either <code>logGroupIdentifier</code> or <code>logGroupName</code>, but not both. </p> </note>',
        }),
    )
    .exactOptional(),
  logGroupIdentifier: z
    .intersection(
      LogGroupIdentifierSchema,
      z
        .any()
        .meta({
          description:
            '<p>Specify either the name or ARN of the log group to view events from. If the log group is in a source account and you are using a monitoring account, you must use the log group ARN.</p> <note> <p> You must include either <code>logGroupIdentifier</code> or <code>logGroupName</code>, but not both. </p> </note>',
        }),
    )
    .exactOptional(),
  logStreamName: z.intersection(
    LogStreamNameSchema,
    z.any().meta({ description: 'The name of the log stream.' }),
  ),
  startTime: z
    .intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description:
            'The start of the time range, expressed as the number of milliseconds after <code>Jan 1, 1970 00:00:00 UTC</code>. Events with a timestamp equal to this time or later than this time are included. Events with a timestamp earlier than this time are not included.',
        }),
    )
    .exactOptional(),
  endTime: z
    .intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description:
            'The end of the time range, expressed as the number of milliseconds after <code>Jan 1, 1970 00:00:00 UTC</code>. Events with a timestamp equal to or later than this time are not included.',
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
            'The token for the next set of items to return. (You received this token from a previous call.)',
        }),
    )
    .exactOptional(),
  limit: z
    .intersection(
      EventsLimitSchema,
      z
        .any()
        .meta({
          description:
            "The maximum number of log events returned. If you don't specify a limit, the default is as many log events as can fit in a response size of 1 MB (up to 10,000 log events).",
        }),
    )
    .exactOptional(),
  startFromHead: z
    .intersection(
      StartFromHeadSchema,
      z
        .any()
        .meta({
          description:
            '<p>If the value is true, the earliest log events are returned first. If the value is false, the latest log events are returned first. The default value is false.</p> <p>If you are using a previous <code>nextForwardToken</code> value as the <code>nextToken</code> in this operation, you must specify <code>true</code> for <code>startFromHead</code>.</p>',
        }),
    )
    .exactOptional(),
  unmask: z
    .intersection(
      UnmaskSchema,
      z
        .any()
        .meta({
          description:
            '<p>Specify <code>true</code> to display the log event fields with all sensitive data unmasked and visible. The default is <code>false</code>.</p> <p>To use this operation with this parameter, you must be signed into an account with the <code>logs:Unmask</code> permission.</p>',
        }),
    )
    .exactOptional(),
})

export type GetLogEventsRequest = z.infer<typeof GetLogEventsRequestSchema>

export const FieldSchema = z.string()

export type Field = z.infer<typeof FieldSchema>

export const PercentageSchema = z.int().min(0).max(100)

export type Percentage = z.infer<typeof PercentageSchema>

export const LogGroupFieldSchema = z
  .object({
    name: z
      .intersection(FieldSchema, z.any().meta({ description: 'The name of a log field.' }))
      .exactOptional(),
    percent: z
      .intersection(
        PercentageSchema,
        z
          .any()
          .meta({ description: 'The percentage of log events queried that contained the field.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The fields contained in log events found by a <code>GetLogGroupFields</code> operation, along with the percentage of queried log events in which each field appears.',
  })

export type LogGroupField = z.infer<typeof LogGroupFieldSchema>

export const LogGroupFieldListSchema = z.array(LogGroupFieldSchema)

export type LogGroupFieldList = z.infer<typeof LogGroupFieldListSchema>

export const GetLogGroupFieldsResponseSchema = z.object({
  logGroupFields: z
    .intersection(
      LogGroupFieldListSchema,
      z
        .any()
        .meta({
          description:
            'The array of fields found in the query. Each object in the array contains the name of the field, along with the percentage of time it appeared in the log events that were queried.',
        }),
    )
    .exactOptional(),
})

export type GetLogGroupFieldsResponse = z.infer<typeof GetLogGroupFieldsResponseSchema>

export const GetLogGroupFieldsRequestSchema = z.object({
  logGroupName: z
    .intersection(
      LogGroupNameSchema,
      z
        .any()
        .meta({
          description:
            '<p>The name of the log group to search.</p> <note> <p> You must include either <code>logGroupIdentifier</code> or <code>logGroupName</code>, but not both. </p> </note>',
        }),
    )
    .exactOptional(),
  time: z
    .intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description:
            '<p>The time to set as the center of the query. If you specify <code>time</code>, the 8 minutes before and 8 minutes after this time are searched. If you omit <code>time</code>, the most recent 15 minutes up to the current time are searched.</p> <p>The <code>time</code> value is specified as epoch time, which is the number of seconds since <code>January 1, 1970, 00:00:00 UTC</code>.</p>',
        }),
    )
    .exactOptional(),
  logGroupIdentifier: z
    .intersection(
      LogGroupIdentifierSchema,
      z
        .any()
        .meta({
          description:
            '<p>Specify either the name or ARN of the log group to view. If the log group is in a source account and you are using a monitoring account, you must specify the ARN.</p> <note> <p> You must include either <code>logGroupIdentifier</code> or <code>logGroupName</code>, but not both. </p> </note>',
        }),
    )
    .exactOptional(),
})

export type GetLogGroupFieldsRequest = z.infer<typeof GetLogGroupFieldsRequestSchema>

export const ValueSchema = z.string()

export type Value = z.infer<typeof ValueSchema>

export const LogRecordSchema = z.record(z.string(), ValueSchema)

export type LogRecord = z.infer<typeof LogRecordSchema>

export const GetLogRecordResponseSchema = z.object({
  logRecord: z
    .intersection(
      LogRecordSchema,
      z.any().meta({ description: 'The requested log event, as a JSON string.' }),
    )
    .exactOptional(),
})

export type GetLogRecordResponse = z.infer<typeof GetLogRecordResponseSchema>

export const LogRecordPointerSchema = z.string()

export type LogRecordPointer = z.infer<typeof LogRecordPointerSchema>

export const GetLogRecordRequestSchema = z.object({
  logRecordPointer: z.intersection(
    LogRecordPointerSchema,
    z
      .any()
      .meta({
        description:
          'The pointer corresponding to the log event record you want to retrieve. You get this from the response of a <code>GetQueryResults</code> operation. In that response, the value of the <code>@ptr</code> field for a log event is the value to use as <code>logRecordPointer</code> to retrieve that complete log event record.',
      }),
  ),
  unmask: z
    .intersection(
      UnmaskSchema,
      z
        .any()
        .meta({
          description:
            '<p>Specify <code>true</code> to display the log event fields with all sensitive data unmasked and visible. The default is <code>false</code>.</p> <p>To use this operation with this parameter, you must be signed into an account with the <code>logs:Unmask</code> permission.</p>',
        }),
    )
    .exactOptional(),
})

export type GetLogRecordRequest = z.infer<typeof GetLogRecordRequestSchema>

export const ResultFieldSchema = z
  .object({
    field: z
      .intersection(FieldSchema, z.any().meta({ description: 'The log event field.' }))
      .exactOptional(),
    value: z
      .intersection(ValueSchema, z.any().meta({ description: 'The value of this field.' }))
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Contains one field from one log event returned by a CloudWatch Logs Insights query, along with the value of that field.</p> <p>For more information about the fields that are generated by CloudWatch logs, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/CWL_AnalyzeLogData-discoverable-fields.html">Supported Logs and Discovered Fields</a>.</p>',
  })

export type ResultField = z.infer<typeof ResultFieldSchema>

export const ResultRowsSchema = z.array(ResultFieldSchema)

export type ResultRows = z.infer<typeof ResultRowsSchema>

export const QueryResultsSchema = z.array(ResultRowsSchema)

export type QueryResults = z.infer<typeof QueryResultsSchema>

export const StatsValueSchema = z.number()

export type StatsValue = z.infer<typeof StatsValueSchema>

export const QueryStatisticsSchema = z
  .object({
    recordsMatched: z
      .intersection(
        StatsValueSchema,
        z.any().meta({ description: 'The number of log events that matched the query string.' }),
      )
      .exactOptional(),
    recordsScanned: z
      .intersection(
        StatsValueSchema,
        z.any().meta({ description: 'The total number of log events scanned during the query.' }),
      )
      .exactOptional(),
    bytesScanned: z
      .intersection(
        StatsValueSchema,
        z
          .any()
          .meta({
            description: 'The total number of bytes in the log events scanned during the query.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Contains the number of log events scanned by the query, the number of log events that matched the query criteria, and the total number of bytes in the log events that were scanned.',
  })

export type QueryStatistics = z.infer<typeof QueryStatisticsSchema>

export const EncryptionKeySchema = z.string().max(256)

export type EncryptionKey = z.infer<typeof EncryptionKeySchema>

export const GetQueryResultsResponseSchema = z.object({
  results: z
    .intersection(
      QueryResultsSchema,
      z
        .any()
        .meta({
          description:
            '<p>The log events that matched the query criteria during the most recent time it ran.</p> <p>The <code>results</code> value is an array of arrays. Each log event is one object in the top-level array. Each of these log event objects is an array of <code>field</code>/<code>value</code> pairs.</p>',
        }),
    )
    .exactOptional(),
  statistics: z
    .intersection(
      QueryStatisticsSchema,
      z
        .any()
        .meta({
          description:
            'Includes the number of log events scanned by the query, the number of log events that matched the query criteria, and the total number of bytes in the scanned log events. These values reflect the full raw results of the query.',
        }),
    )
    .exactOptional(),
  status: z
    .intersection(
      QueryStatusSchema,
      z
        .any()
        .meta({
          description:
            '<p>The status of the most recent running of the query. Possible values are <code>Cancelled</code>, <code>Complete</code>, <code>Failed</code>, <code>Running</code>, <code>Scheduled</code>, <code>Timeout</code>, and <code>Unknown</code>.</p> <p>Queries time out after 60 minutes of runtime. To avoid having your queries time out, reduce the time range being searched or partition your query into a number of queries.</p>',
        }),
    )
    .exactOptional(),
  encryptionKey: z
    .intersection(
      EncryptionKeySchema,
      z
        .any()
        .meta({
          description:
            'If you associated an KMS key with the CloudWatch Logs Insights query results in this account, this field displays the ARN of the key that\'s used to encrypt the query results when <a href="https://docs.aws.amazon.com/AmazonCloudWatchLogs/latest/APIReference/API_StartQuery.html">StartQuery</a> stores them.',
        }),
    )
    .exactOptional(),
})

export type GetQueryResultsResponse = z.infer<typeof GetQueryResultsResponseSchema>

export const GetQueryResultsRequestSchema = z.object({
  queryId: z.intersection(
    QueryIdSchema,
    z.any().meta({ description: 'The ID number of the query.' }),
  ),
})

export type GetQueryResultsRequest = z.infer<typeof GetQueryResultsRequestSchema>

export const ListTagsForResourceResponseSchema = z.object({
  tags: z
    .intersection(
      TagsSchema,
      z.any().meta({ description: 'The list of tags associated with the requested resource.&gt;' }),
    )
    .exactOptional(),
})

export type ListTagsForResourceResponse = z.infer<typeof ListTagsForResourceResponseSchema>

export const AmazonResourceNameSchema = z
  .string()
  .regex(/[\w+=\/:,.@-]*/)
  .min(1)
  .max(1011)

export type AmazonResourceName = z.infer<typeof AmazonResourceNameSchema>

export const ListTagsForResourceRequestSchema = z.object({
  resourceArn: z.intersection(
    AmazonResourceNameSchema,
    z
      .any()
      .meta({
        description:
          '<p>The ARN of the resource that you want to view tags for.</p> <p>The ARN format of a log group is <code>arn:aws:logs:<i>Region</i>:<i>account-id</i>:log-group:<i>log-group-name</i> </code> </p> <p>The ARN format of a destination is <code>arn:aws:logs:<i>Region</i>:<i>account-id</i>:destination:<i>destination-name</i> </code> </p> <p>For more information about ARN format, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/iam-access-control-overview-cwl.html">CloudWatch Logs resources and operations</a>.</p>',
      }),
  ),
})

export type ListTagsForResourceRequest = z.infer<typeof ListTagsForResourceRequestSchema>

export const ListTagsLogGroupResponseSchema = z
  .object({
    tags: z
      .intersection(TagsSchema, z.any().meta({ description: 'The tags for the log group.' }))
      .exactOptional(),
  })
  .meta({
    description:
      'Please use the generic tagging API model ListTagsForResourceRequest and ListTagsForResourceResponse',
    deprecated: true,
  })

export type ListTagsLogGroupResponse = z.infer<typeof ListTagsLogGroupResponseSchema>

export const ListTagsLogGroupRequestSchema = z
  .object({
    logGroupName: z.intersection(
      LogGroupNameSchema,
      z.any().meta({ description: 'The name of the log group.' }),
    ),
  })
  .meta({
    description:
      'Please use the generic tagging API model ListTagsForResourceRequest and ListTagsForResourceResponse',
    deprecated: true,
  })

export type ListTagsLogGroupRequest = z.infer<typeof ListTagsLogGroupRequestSchema>

export const PutAccountPolicyResponseSchema = z.object({
  accountPolicy: z
    .intersection(
      AccountPolicySchema,
      z.any().meta({ description: 'The account policy that you created.' }),
    )
    .exactOptional(),
})

export type PutAccountPolicyResponse = z.infer<typeof PutAccountPolicyResponseSchema>

export const PutAccountPolicyRequestSchema = z.object({
  policyName: z.intersection(
    PolicyNameSchema,
    z.any().meta({ description: 'A name for the policy. This must be unique within the account.' }),
  ),
  policyDocument: z.intersection(
    AccountPolicyDocumentSchema,
    z
      .any()
      .meta({
        description:
          '<p>Specify the data protection policy, in JSON.</p> <p>This policy must include two JSON blocks:</p> <ul> <li> <p>The first block must include both a <code>DataIdentifer</code> array and an <code>Operation</code> property with an <code>Audit</code> action. The <code>DataIdentifer</code> array lists the types of sensitive data that you want to mask. For more information about the available options, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/mask-sensitive-log-data-types.html">Types of data that you can mask</a>.</p> <p>The <code>Operation</code> property with an <code>Audit</code> action is required to find the sensitive data terms. This <code>Audit</code> action must contain a <code>FindingsDestination</code> object. You can optionally use that <code>FindingsDestination</code> object to list one or more destinations to send audit findings to. If you specify destinations such as log groups, Kinesis Data Firehose streams, and S3 buckets, they must already exist.</p> </li> <li> <p>The second block must include both a <code>DataIdentifer</code> array and an <code>Operation</code> property with an <code>Deidentify</code> action. The <code>DataIdentifer</code> array must exactly match the <code>DataIdentifer</code> array in the first block of the policy.</p> <p>The <code>Operation</code> property with the <code>Deidentify</code> action is what actually masks the data, and it must contain the <code> "MaskConfig": {}</code> object. The <code> "MaskConfig": {}</code> object must be empty.</p> </li> </ul> <p>For an example data protection policy, see the <b>Examples</b> section on this page.</p> <important> <p>The contents of the two <code>DataIdentifer</code> arrays must match exactly.</p> </important> <p>In addition to the two JSON blocks, the <code>policyDocument</code> can also include <code>Name</code>, <code>Description</code>, and <code>Version</code> fields. The <code>Name</code> is different than the operation\'s <code>policyName</code> parameter, and is used as a dimension when CloudWatch Logs reports audit findings metrics to CloudWatch.</p> <p>The JSON specified in <code>policyDocument</code> can be up to 30,720 characters.</p>',
      }),
  ),
  policyType: z.intersection(
    PolicyTypeSchema,
    z
      .any()
      .meta({
        description:
          'Currently the only valid value for this parameter is <code>DATA_PROTECTION_POLICY</code>.',
      }),
  ),
  scope: z
    .intersection(
      ScopeSchema,
      z
        .any()
        .meta({
          description:
            'Currently the only valid value for this parameter is <code>ALL</code>, which specifies that the data protection policy applies to all log groups in the account. If you omit this parameter, the default of <code>ALL</code> is used.',
        }),
    )
    .exactOptional(),
})

export type PutAccountPolicyRequest = z.infer<typeof PutAccountPolicyRequestSchema>

export const PutDataProtectionPolicyResponseSchema = z.object({
  logGroupIdentifier: z
    .intersection(
      LogGroupIdentifierSchema,
      z
        .any()
        .meta({ description: 'The log group name or ARN that you specified in your request.' }),
    )
    .exactOptional(),
  policyDocument: z
    .intersection(
      DataProtectionPolicyDocumentSchema,
      z.any().meta({ description: 'The data protection policy used for this log group.' }),
    )
    .exactOptional(),
  lastUpdatedTime: z
    .intersection(
      TimestampSchema,
      z
        .any()
        .meta({ description: 'The date and time that this policy was most recently updated.' }),
    )
    .exactOptional(),
})

export type PutDataProtectionPolicyResponse = z.infer<typeof PutDataProtectionPolicyResponseSchema>

export const PutDataProtectionPolicyRequestSchema = z.object({
  logGroupIdentifier: z.intersection(
    LogGroupIdentifierSchema,
    z.any().meta({ description: 'Specify either the log group name or log group ARN.' }),
  ),
  policyDocument: z.intersection(
    DataProtectionPolicyDocumentSchema,
    z
      .any()
      .meta({
        description:
          '<p>Specify the data protection policy, in JSON.</p> <p>This policy must include two JSON blocks:</p> <ul> <li> <p>The first block must include both a <code>DataIdentifer</code> array and an <code>Operation</code> property with an <code>Audit</code> action. The <code>DataIdentifer</code> array lists the types of sensitive data that you want to mask. For more information about the available options, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/mask-sensitive-log-data-types.html">Types of data that you can mask</a>.</p> <p>The <code>Operation</code> property with an <code>Audit</code> action is required to find the sensitive data terms. This <code>Audit</code> action must contain a <code>FindingsDestination</code> object. You can optionally use that <code>FindingsDestination</code> object to list one or more destinations to send audit findings to. If you specify destinations such as log groups, Kinesis Data Firehose streams, and S3 buckets, they must already exist.</p> </li> <li> <p>The second block must include both a <code>DataIdentifer</code> array and an <code>Operation</code> property with an <code>Deidentify</code> action. The <code>DataIdentifer</code> array must exactly match the <code>DataIdentifer</code> array in the first block of the policy.</p> <p>The <code>Operation</code> property with the <code>Deidentify</code> action is what actually masks the data, and it must contain the <code> "MaskConfig": {}</code> object. The <code> "MaskConfig": {}</code> object must be empty.</p> </li> </ul> <p>For an example data protection policy, see the <b>Examples</b> section on this page.</p> <important> <p>The contents of the two <code>DataIdentifer</code> arrays must match exactly.</p> </important> <p>In addition to the two JSON blocks, the <code>policyDocument</code> can also include <code>Name</code>, <code>Description</code>, and <code>Version</code> fields. The <code>Name</code> is used as a dimension when CloudWatch Logs reports audit findings metrics to CloudWatch.</p> <p>The JSON specified in <code>policyDocument</code> can be up to 30,720 characters.</p>',
      }),
  ),
})

export type PutDataProtectionPolicyRequest = z.infer<typeof PutDataProtectionPolicyRequestSchema>

export const PutDestinationResponseSchema = z.object({
  destination: z
    .intersection(DestinationSchema, z.any().meta({ description: 'The destination.' }))
    .exactOptional(),
})

export type PutDestinationResponse = z.infer<typeof PutDestinationResponseSchema>

export const PutDestinationRequestSchema = z.object({
  destinationName: z.intersection(
    DestinationNameSchema,
    z.any().meta({ description: 'A name for the destination.' }),
  ),
  targetArn: z.intersection(
    TargetArnSchema,
    z
      .any()
      .meta({
        description: 'The ARN of an Amazon Kinesis stream to which to deliver matching log events.',
      }),
  ),
  roleArn: z.intersection(
    RoleArnSchema,
    z
      .any()
      .meta({
        description:
          'The ARN of an IAM role that grants CloudWatch Logs permissions to call the Amazon Kinesis <code>PutRecord</code> operation on the destination stream.',
      }),
  ),
  tags: z
    .intersection(
      TagsSchema,
      z
        .any()
        .meta({
          description:
            '<p>An optional list of key-value pairs to associate with the resource.</p> <p>For more information about tagging, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws_tagging.html">Tagging Amazon Web Services resources</a> </p>',
        }),
    )
    .exactOptional(),
})

export type PutDestinationRequest = z.infer<typeof PutDestinationRequestSchema>

export const ForceUpdateSchema = z.boolean()

export type ForceUpdate = z.infer<typeof ForceUpdateSchema>

export const PutDestinationPolicyRequestSchema = z.object({
  destinationName: z.intersection(
    DestinationNameSchema,
    z.any().meta({ description: 'A name for an existing destination.' }),
  ),
  accessPolicy: z.intersection(
    AccessPolicySchema,
    z
      .any()
      .meta({
        description:
          'An IAM policy document that authorizes cross-account users to deliver their log events to the associated destination. This can be up to 5120 bytes.',
      }),
  ),
  forceUpdate: z
    .intersection(
      ForceUpdateSchema,
      z
        .any()
        .meta({
          description:
            '<p>Specify true if you are updating an existing destination policy to grant permission to an organization ID instead of granting permission to individual Amazon Web Services accounts. Before you update a destination policy this way, you must first update the subscription filters in the accounts that send logs to this destination. If you do not, the subscription filters might stop working. By specifying <code>true</code> for <code>forceUpdate</code>, you are affirming that you have already updated the subscription filters. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/Cross-Account-Log_Subscription-Update.html"> Updating an existing cross-account subscription</a> </p> <p>If you omit this parameter, the default of <code>false</code> is used.</p>',
        }),
    )
    .exactOptional(),
})

export type PutDestinationPolicyRequest = z.infer<typeof PutDestinationPolicyRequestSchema>

export const LogEventIndexSchema = z.int()

export type LogEventIndex = z.infer<typeof LogEventIndexSchema>

export const RejectedLogEventsInfoSchema = z
  .object({
    tooNewLogEventStartIndex: z
      .intersection(
        LogEventIndexSchema,
        z.any().meta({ description: 'The log events that are too new.' }),
      )
      .exactOptional(),
    tooOldLogEventEndIndex: z
      .intersection(
        LogEventIndexSchema,
        z.any().meta({ description: 'The log events that are dated too far in the past.' }),
      )
      .exactOptional(),
    expiredLogEventEndIndex: z
      .intersection(LogEventIndexSchema, z.any().meta({ description: 'The expired log events.' }))
      .exactOptional(),
  })
  .meta({ description: 'Represents the rejected events.' })

export type RejectedLogEventsInfo = z.infer<typeof RejectedLogEventsInfoSchema>

export const PutLogEventsResponseSchema = z.object({
  nextSequenceToken: z
    .intersection(
      SequenceTokenSchema,
      z
        .any()
        .meta({
          description:
            '<p>The next sequence token.</p> <important> <p>This field has been deprecated.</p> <p>The sequence token is now ignored in <code>PutLogEvents</code> actions. <code>PutLogEvents</code> actions are always accepted even if the sequence token is not valid. You can use parallel <code>PutLogEvents</code> actions on the same log stream and you do not need to wait for the response of a previous <code>PutLogEvents</code> action to obtain the <code>nextSequenceToken</code> value.</p> </important>',
        }),
    )
    .exactOptional(),
  rejectedLogEventsInfo: z
    .intersection(
      RejectedLogEventsInfoSchema,
      z.any().meta({ description: 'The rejected events.' }),
    )
    .exactOptional(),
})

export type PutLogEventsResponse = z.infer<typeof PutLogEventsResponseSchema>

export const InputLogEventSchema = z
  .object({
    timestamp: z.intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description:
            'The time the event occurred, expressed as the number of milliseconds after <code>Jan 1, 1970 00:00:00 UTC</code>.',
        }),
    ),
    message: z.intersection(
      EventMessageSchema,
      z
        .any()
        .meta({
          description: 'The raw event message. Each log event can be no larger than 256 KB.',
        }),
    ),
  })
  .meta({
    description:
      'Represents a log event, which is a record of activity that was recorded by the application or resource being monitored.',
  })

export type InputLogEvent = z.infer<typeof InputLogEventSchema>

export const InputLogEventsSchema = z.array(InputLogEventSchema).min(1).max(10000)

export type InputLogEvents = z.infer<typeof InputLogEventsSchema>

export const PutLogEventsRequestSchema = z.object({
  logGroupName: z.intersection(
    LogGroupNameSchema,
    z.any().meta({ description: 'The name of the log group.' }),
  ),
  logStreamName: z.intersection(
    LogStreamNameSchema,
    z.any().meta({ description: 'The name of the log stream.' }),
  ),
  logEvents: z.intersection(InputLogEventsSchema, z.any().meta({ description: 'The log events.' })),
  sequenceToken: z
    .intersection(
      SequenceTokenSchema,
      z
        .any()
        .meta({
          description:
            '<p>The sequence token obtained from the response of the previous <code>PutLogEvents</code> call.</p> <important> <p>The <code>sequenceToken</code> parameter is now ignored in <code>PutLogEvents</code> actions. <code>PutLogEvents</code> actions are now accepted and never return <code>InvalidSequenceTokenException</code> or <code>DataAlreadyAcceptedException</code> even if the sequence token is not valid.</p> </important>',
        }),
    )
    .exactOptional(),
})

export type PutLogEventsRequest = z.infer<typeof PutLogEventsRequestSchema>

export const InvalidSequenceTokenExceptionSchema = z.any()

export type InvalidSequenceTokenException = z.infer<typeof InvalidSequenceTokenExceptionSchema>

export const DataAlreadyAcceptedExceptionSchema = z.any()

export type DataAlreadyAcceptedException = z.infer<typeof DataAlreadyAcceptedExceptionSchema>

export const UnrecognizedClientExceptionSchema = z.any()

export type UnrecognizedClientException = z.infer<typeof UnrecognizedClientExceptionSchema>

export const PutMetricFilterRequestSchema = z.object({
  logGroupName: z.intersection(
    LogGroupNameSchema,
    z.any().meta({ description: 'The name of the log group.' }),
  ),
  filterName: z.intersection(
    FilterNameSchema,
    z.any().meta({ description: 'A name for the metric filter.' }),
  ),
  filterPattern: z.intersection(
    FilterPatternSchema,
    z
      .any()
      .meta({
        description: 'A filter pattern for extracting metric data out of ingested log events.',
      }),
  ),
  metricTransformations: z.intersection(
    MetricTransformationsSchema,
    z
      .any()
      .meta({
        description: 'A collection of information that defines how metric data gets emitted.',
      }),
  ),
})

export type PutMetricFilterRequest = z.infer<typeof PutMetricFilterRequestSchema>

export const PutQueryDefinitionResponseSchema = z.object({
  queryDefinitionId: z
    .intersection(QueryIdSchema, z.any().meta({ description: 'The ID of the query definition.' }))
    .exactOptional(),
})

export type PutQueryDefinitionResponse = z.infer<typeof PutQueryDefinitionResponseSchema>

export const PutQueryDefinitionRequestSchema = z.object({
  name: z.intersection(
    QueryDefinitionNameSchema,
    z
      .any()
      .meta({
        description:
          'A name for the query definition. If you are saving numerous query definitions, we recommend that you name them. This way, you can find the ones you want by using the first part of the name as a filter in the <code>queryDefinitionNamePrefix</code> parameter of <a href="https://docs.aws.amazon.com/AmazonCloudWatchLogs/latest/APIReference/API_DescribeQueryDefinitions.html">DescribeQueryDefinitions</a>.',
      }),
  ),
  queryDefinitionId: z
    .intersection(
      QueryIdSchema,
      z
        .any()
        .meta({
          description:
            '<p>If you are updating a query definition, use this parameter to specify the ID of the query definition that you want to update. You can use <a href="https://docs.aws.amazon.com/AmazonCloudWatchLogs/latest/APIReference/API_DescribeQueryDefinitions.html">DescribeQueryDefinitions</a> to retrieve the IDs of your saved query definitions.</p> <p>If you are creating a query definition, do not specify this parameter. CloudWatch generates a unique ID for the new query definition and include it in the response to this operation.</p>',
        }),
    )
    .exactOptional(),
  logGroupNames: z
    .intersection(
      LogGroupNamesSchema,
      z
        .any()
        .meta({
          description:
            '<p>Use this parameter to include specific log groups as part of your query definition.</p> <p>If you are updating a query definition and you omit this parameter, then the updated definition will contain no log groups.</p>',
        }),
    )
    .exactOptional(),
  queryString: z.intersection(
    QueryDefinitionStringSchema,
    z
      .any()
      .meta({
        description:
          'The query string to use for this definition. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/CWL_QuerySyntax.html">CloudWatch Logs Insights Query Syntax</a>.',
      }),
  ),
})

export type PutQueryDefinitionRequest = z.infer<typeof PutQueryDefinitionRequestSchema>

export const PutResourcePolicyResponseSchema = z.object({
  resourcePolicy: z
    .intersection(ResourcePolicySchema, z.any().meta({ description: 'The new policy.' }))
    .exactOptional(),
})

export type PutResourcePolicyResponse = z.infer<typeof PutResourcePolicyResponseSchema>

export const PutResourcePolicyRequestSchema = z.object({
  policyName: z
    .intersection(
      PolicyNameSchema,
      z.any().meta({ description: 'Name of the new policy. This parameter is required.' }),
    )
    .exactOptional(),
  policyDocument: z
    .intersection(
      PolicyDocumentSchema,
      z
        .any()
        .meta({
          description:
            '<p>Details of the new policy, including the identity of the principal that is enabled to put logs to this account. This is formatted as a JSON string. This parameter is required.</p> <p>The following example creates a resource policy enabling the Route 53 service to put DNS query logs in to the specified log group. Replace <code>"logArn"</code> with the ARN of your CloudWatch Logs resource, such as a log group or log stream.</p> <p>CloudWatch Logs also supports <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_condition-keys.html#condition-keys-sourcearn">aws:SourceArn</a> and <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_condition-keys.html#condition-keys-sourceaccount">aws:SourceAccount</a> condition context keys.</p> <p>In the example resource policy, you would replace the value of <code>SourceArn</code> with the resource making the call from Route 53 to CloudWatch Logs. You would also replace the value of <code>SourceAccount</code> with the Amazon Web Services account ID making that call.</p> <p/> <p> <code>{ "Version": "2012-10-17", "Statement": [ { "Sid": "Route53LogsToCloudWatchLogs", "Effect": "Allow", "Principal": { "Service": [ "route53.amazonaws.com" ] }, "Action": "logs:PutLogEvents", "Resource": "logArn", "Condition": { "ArnLike": { "aws:SourceArn": "myRoute53ResourceArn" }, "StringEquals": { "aws:SourceAccount": "myAwsAccountId" } } } ] }</code> </p>',
        }),
    )
    .exactOptional(),
})

export type PutResourcePolicyRequest = z.infer<typeof PutResourcePolicyRequestSchema>

export const PutRetentionPolicyRequestSchema = z.object({
  logGroupName: z.intersection(
    LogGroupNameSchema,
    z.any().meta({ description: 'The name of the log group.' }),
  ),
  retentionInDays: DaysSchema,
})

export type PutRetentionPolicyRequest = z.infer<typeof PutRetentionPolicyRequestSchema>

export const PutSubscriptionFilterRequestSchema = z.object({
  logGroupName: z.intersection(
    LogGroupNameSchema,
    z.any().meta({ description: 'The name of the log group.' }),
  ),
  filterName: z.intersection(
    FilterNameSchema,
    z
      .any()
      .meta({
        description:
          'A name for the subscription filter. If you are updating an existing filter, you must specify the correct name in <code>filterName</code>. To find the name of the filter currently associated with a log group, use <a href="https://docs.aws.amazon.com/AmazonCloudWatchLogs/latest/APIReference/API_DescribeSubscriptionFilters.html">DescribeSubscriptionFilters</a>.',
      }),
  ),
  filterPattern: z.intersection(
    FilterPatternSchema,
    z
      .any()
      .meta({
        description: 'A filter pattern for subscribing to a filtered stream of log events.',
      }),
  ),
  destinationArn: z.intersection(
    DestinationArnSchema,
    z
      .any()
      .meta({
        description:
          '<p>The ARN of the destination to deliver matching log events to. Currently, the supported destinations are:</p> <ul> <li> <p>An Amazon Kinesis stream belonging to the same account as the subscription filter, for same-account delivery.</p> </li> <li> <p>A logical destination (specified using an ARN) belonging to a different account, for cross-account delivery.</p> <p>If you\'re setting up a cross-account subscription, the destination must have an IAM policy associated with it. The IAM policy must allow the sender to send logs to the destination. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatchLogs/latest/APIReference/API_PutDestinationPolicy.html">PutDestinationPolicy</a>.</p> </li> <li> <p>A Kinesis Data Firehose delivery stream belonging to the same account as the subscription filter, for same-account delivery.</p> </li> <li> <p>A Lambda function belonging to the same account as the subscription filter, for same-account delivery.</p> </li> </ul>',
      }),
  ),
  roleArn: z
    .intersection(
      RoleArnSchema,
      z
        .any()
        .meta({
          description:
            "The ARN of an IAM role that grants CloudWatch Logs permissions to deliver ingested log events to the destination stream. You don't need to provide the ARN when you are working with a logical destination for cross-account delivery.",
        }),
    )
    .exactOptional(),
  distribution: z
    .intersection(
      DistributionSchema,
      z
        .any()
        .meta({
          description:
            'The method used to distribute log data to the destination. By default, log data is grouped by log stream, but the grouping can be set to random for a more even distribution. This property is only applicable when the destination is an Amazon Kinesis data stream. ',
        }),
    )
    .exactOptional(),
})

export type PutSubscriptionFilterRequest = z.infer<typeof PutSubscriptionFilterRequestSchema>

export const StartQueryResponseSchema = z.object({
  queryId: z
    .intersection(QueryIdSchema, z.any().meta({ description: 'The unique ID of the query. ' }))
    .exactOptional(),
})

export type StartQueryResponse = z.infer<typeof StartQueryResponseSchema>

export const LogGroupIdentifiersSchema = z.array(LogGroupIdentifierSchema)

export type LogGroupIdentifiers = z.infer<typeof LogGroupIdentifiersSchema>

export const StartQueryRequestSchema = z.object({
  logGroupName: z
    .intersection(
      LogGroupNameSchema,
      z
        .any()
        .meta({
          description:
            '<p>The log group on which to perform the query.</p> <note> <p>A <code>StartQuery</code> operation must include exactly one of the following parameters: <code>logGroupName</code>, <code>logGroupNames</code>, or <code>logGroupIdentifiers</code>. </p> </note>',
        }),
    )
    .exactOptional(),
  logGroupNames: z
    .intersection(
      LogGroupNamesSchema,
      z
        .any()
        .meta({
          description:
            '<p>The list of log groups to be queried. You can include up to 50 log groups.</p> <note> <p>A <code>StartQuery</code> operation must include exactly one of the following parameters: <code>logGroupName</code>, <code>logGroupNames</code>, or <code>logGroupIdentifiers</code>. </p> </note>',
        }),
    )
    .exactOptional(),
  logGroupIdentifiers: z
    .intersection(
      LogGroupIdentifiersSchema,
      z
        .any()
        .meta({
          description:
            "<p>The list of log groups to query. You can include up to 50 log groups.</p> <p>You can specify them by the log group name or ARN. If a log group that you're querying is in a source account and you're using a monitoring account, you must specify the ARN of the log group here. The query definition must also be defined in the monitoring account.</p> <p>If you specify an ARN, the ARN can't end with an asterisk (*).</p> <p>A <code>StartQuery</code> operation must include exactly one of the following parameters: <code>logGroupName</code>, <code>logGroupNames</code>, or <code>logGroupIdentifiers</code>. </p>",
        }),
    )
    .exactOptional(),
  startTime: z.intersection(
    TimestampSchema,
    z
      .any()
      .meta({
        description:
          'The beginning of the time range to query. The range is inclusive, so the specified start time is included in the query. Specified as epoch time, the number of seconds since <code>January 1, 1970, 00:00:00 UTC</code>.',
      }),
  ),
  endTime: z.intersection(
    TimestampSchema,
    z
      .any()
      .meta({
        description:
          'The end of the time range to query. The range is inclusive, so the specified end time is included in the query. Specified as epoch time, the number of seconds since <code>January 1, 1970, 00:00:00 UTC</code>.',
      }),
  ),
  queryString: z.intersection(
    QueryStringSchema,
    z
      .any()
      .meta({
        description:
          'The query string to use. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/CWL_QuerySyntax.html">CloudWatch Logs Insights Query Syntax</a>.',
      }),
  ),
  limit: z
    .intersection(
      EventsLimitSchema,
      z
        .any()
        .meta({
          description:
            'The maximum number of log events to return in the query. If the query string uses the <code>fields</code> command, only the specified fields and their values are returned. The default is 1000.',
        }),
    )
    .exactOptional(),
})

export type StartQueryRequest = z.infer<typeof StartQueryRequestSchema>

export const MalformedQueryExceptionSchema = z.any()

export type MalformedQueryException = z.infer<typeof MalformedQueryExceptionSchema>

export const StopQueryResponseSchema = z.object({
  success: z
    .intersection(
      SuccessSchema,
      z
        .any()
        .meta({
          description:
            'This is true if the query was stopped by the <code>StopQuery</code> operation.',
        }),
    )
    .exactOptional(),
})

export type StopQueryResponse = z.infer<typeof StopQueryResponseSchema>

export const StopQueryRequestSchema = z.object({
  queryId: z.intersection(
    QueryIdSchema,
    z
      .any()
      .meta({
        description:
          'The ID number of the query to stop. To find this ID number, use <code>DescribeQueries</code>.',
      }),
  ),
})

export type StopQueryRequest = z.infer<typeof StopQueryRequestSchema>

export const TagLogGroupRequestSchema = z
  .object({
    logGroupName: z.intersection(
      LogGroupNameSchema,
      z.any().meta({ description: 'The name of the log group.' }),
    ),
    tags: z.intersection(
      TagsSchema,
      z.any().meta({ description: 'The key-value pairs to use for the tags.' }),
    ),
  })
  .meta({
    description: 'Please use the generic tagging API model TagResourceRequest',
    deprecated: true,
  })

export type TagLogGroupRequest = z.infer<typeof TagLogGroupRequestSchema>

export const TagResourceRequestSchema = z.object({
  resourceArn: z.intersection(
    AmazonResourceNameSchema,
    z
      .any()
      .meta({
        description:
          '<p>The ARN of the resource that you\'re adding tags to.</p> <p>The ARN format of a log group is <code>arn:aws:logs:<i>Region</i>:<i>account-id</i>:log-group:<i>log-group-name</i> </code> </p> <p>The ARN format of a destination is <code>arn:aws:logs:<i>Region</i>:<i>account-id</i>:destination:<i>destination-name</i> </code> </p> <p>For more information about ARN format, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/iam-access-control-overview-cwl.html">CloudWatch Logs resources and operations</a>.</p>',
      }),
  ),
  tags: z.intersection(
    TagsSchema,
    z.any().meta({ description: 'The list of key-value pairs to associate with the resource.' }),
  ),
})

export type TagResourceRequest = z.infer<typeof TagResourceRequestSchema>

export const TooManyTagsExceptionSchema = z.any()

export type TooManyTagsException = z.infer<typeof TooManyTagsExceptionSchema>

export const EventNumberSchema = z.int()

export type EventNumber = z.infer<typeof EventNumberSchema>

export const ExtractedValuesSchema = z.record(z.string(), ValueSchema)

export type ExtractedValues = z.infer<typeof ExtractedValuesSchema>

export const MetricFilterMatchRecordSchema = z
  .object({
    eventNumber: z
      .intersection(EventNumberSchema, z.any().meta({ description: 'The event number.' }))
      .exactOptional(),
    eventMessage: z
      .intersection(EventMessageSchema, z.any().meta({ description: 'The raw event data.' }))
      .exactOptional(),
    extractedValues: z
      .intersection(
        ExtractedValuesSchema,
        z.any().meta({ description: 'The values extracted from the event data by the filter.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents a matched event.' })

export type MetricFilterMatchRecord = z.infer<typeof MetricFilterMatchRecordSchema>

export const MetricFilterMatchesSchema = z.array(MetricFilterMatchRecordSchema)

export type MetricFilterMatches = z.infer<typeof MetricFilterMatchesSchema>

export const TestMetricFilterResponseSchema = z.object({
  matches: z
    .intersection(MetricFilterMatchesSchema, z.any().meta({ description: 'The matched events.' }))
    .exactOptional(),
})

export type TestMetricFilterResponse = z.infer<typeof TestMetricFilterResponseSchema>

export const TestEventMessagesSchema = z.array(EventMessageSchema).min(1).max(50)

export type TestEventMessages = z.infer<typeof TestEventMessagesSchema>

export const TestMetricFilterRequestSchema = z.object({
  filterPattern: FilterPatternSchema,
  logEventMessages: z.intersection(
    TestEventMessagesSchema,
    z.any().meta({ description: 'The log event messages to test.' }),
  ),
})

export type TestMetricFilterRequest = z.infer<typeof TestMetricFilterRequestSchema>

export const TagKeySchema = z
  .string()
  .regex(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]+)$/u)
  .min(1)
  .max(128)

export type TagKey = z.infer<typeof TagKeySchema>

export const TagListSchema = z.array(TagKeySchema).min(1)

export type TagList = z.infer<typeof TagListSchema>

export const UntagLogGroupRequestSchema = z
  .object({
    logGroupName: z.intersection(
      LogGroupNameSchema,
      z.any().meta({ description: 'The name of the log group.' }),
    ),
    tags: z.intersection(
      TagListSchema,
      z
        .any()
        .meta({
          description: 'The tag keys. The corresponding tags are removed from the log group.',
        }),
    ),
  })
  .meta({
    description: 'Please use the generic tagging API model UntagResourceRequest',
    deprecated: true,
  })

export type UntagLogGroupRequest = z.infer<typeof UntagLogGroupRequestSchema>

export const TagKeyListSchema = z.array(TagKeySchema).min(0).max(50)

export type TagKeyList = z.infer<typeof TagKeyListSchema>

export const UntagResourceRequestSchema = z.object({
  resourceArn: z.intersection(
    AmazonResourceNameSchema,
    z
      .any()
      .meta({
        description:
          '<p>The ARN of the CloudWatch Logs resource that you\'re removing tags from.</p> <p>The ARN format of a log group is <code>arn:aws:logs:<i>Region</i>:<i>account-id</i>:log-group:<i>log-group-name</i> </code> </p> <p>The ARN format of a destination is <code>arn:aws:logs:<i>Region</i>:<i>account-id</i>:destination:<i>destination-name</i> </code> </p> <p>For more information about ARN format, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/iam-access-control-overview-cwl.html">CloudWatch Logs resources and operations</a>.</p>',
      }),
  ),
  tagKeys: z.intersection(
    TagKeyListSchema,
    z.any().meta({ description: 'The list of tag keys to remove from the resource.' }),
  ),
})

export type UntagResourceRequest = z.infer<typeof UntagResourceRequestSchema>

export const DimensionsKeySchema = z.string().max(255)

export type DimensionsKey = z.infer<typeof DimensionsKeySchema>

export const TokenSchema = z.string()

export type Token = z.infer<typeof TokenSchema>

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

export const postXAmzTargetLogs20140328AssociateKmsKeyHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Logs_20140328.AssociateKmsKey'),
  }),
  json: AssociateKmsKeyRequestSchema,
})

export const postXAmzTargetLogs20140328CancelExportTaskHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Logs_20140328.CancelExportTask'),
  }),
  json: CancelExportTaskRequestSchema,
})

export const postXAmzTargetLogs20140328CreateExportTaskHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Logs_20140328.CreateExportTask'),
  }),
  json: CreateExportTaskRequestSchema,
  response: CreateExportTaskResponseSchema,
})

export const postXAmzTargetLogs20140328CreateLogGroupHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Logs_20140328.CreateLogGroup'),
  }),
  json: CreateLogGroupRequestSchema,
})

export const postXAmzTargetLogs20140328CreateLogStreamHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Logs_20140328.CreateLogStream'),
  }),
  json: CreateLogStreamRequestSchema,
})

export const postXAmzTargetLogs20140328DeleteAccountPolicyHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Logs_20140328.DeleteAccountPolicy'),
  }),
  json: DeleteAccountPolicyRequestSchema,
})

export const postXAmzTargetLogs20140328DeleteDataProtectionPolicyHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Logs_20140328.DeleteDataProtectionPolicy'),
  }),
  json: DeleteDataProtectionPolicyRequestSchema,
})

export const postXAmzTargetLogs20140328DeleteDestinationHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Logs_20140328.DeleteDestination'),
  }),
  json: DeleteDestinationRequestSchema,
})

export const postXAmzTargetLogs20140328DeleteLogGroupHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Logs_20140328.DeleteLogGroup'),
  }),
  json: DeleteLogGroupRequestSchema,
})

export const postXAmzTargetLogs20140328DeleteLogStreamHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Logs_20140328.DeleteLogStream'),
  }),
  json: DeleteLogStreamRequestSchema,
})

export const postXAmzTargetLogs20140328DeleteMetricFilterHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Logs_20140328.DeleteMetricFilter'),
  }),
  json: DeleteMetricFilterRequestSchema,
})

export const postXAmzTargetLogs20140328DeleteQueryDefinitionHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Logs_20140328.DeleteQueryDefinition'),
  }),
  json: DeleteQueryDefinitionRequestSchema,
  response: DeleteQueryDefinitionResponseSchema,
})

export const postXAmzTargetLogs20140328DeleteResourcePolicyHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Logs_20140328.DeleteResourcePolicy'),
  }),
  json: DeleteResourcePolicyRequestSchema,
})

export const postXAmzTargetLogs20140328DeleteRetentionPolicyHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Logs_20140328.DeleteRetentionPolicy'),
  }),
  json: DeleteRetentionPolicyRequestSchema,
})

export const postXAmzTargetLogs20140328DeleteSubscriptionFilterHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Logs_20140328.DeleteSubscriptionFilter'),
  }),
  json: DeleteSubscriptionFilterRequestSchema,
})

export const postXAmzTargetLogs20140328DescribeAccountPoliciesHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Logs_20140328.DescribeAccountPolicies'),
  }),
  json: DescribeAccountPoliciesRequestSchema,
  response: DescribeAccountPoliciesResponseSchema,
})

export const postXAmzTargetLogs20140328DescribeDestinationsHandler = defineHandler({
  query: z.object({ limit: z.string().exactOptional(), nextToken: z.string().exactOptional() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Logs_20140328.DescribeDestinations'),
  }),
  json: DescribeDestinationsRequestSchema,
  response: DescribeDestinationsResponseSchema,
})

export const postXAmzTargetLogs20140328DescribeExportTasksHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Logs_20140328.DescribeExportTasks'),
  }),
  json: DescribeExportTasksRequestSchema,
  response: DescribeExportTasksResponseSchema,
})

export const postXAmzTargetLogs20140328DescribeLogGroupsHandler = defineHandler({
  query: z.object({ limit: z.string().exactOptional(), nextToken: z.string().exactOptional() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Logs_20140328.DescribeLogGroups'),
  }),
  json: DescribeLogGroupsRequestSchema,
  response: DescribeLogGroupsResponseSchema,
})

export const postXAmzTargetLogs20140328DescribeLogStreamsHandler = defineHandler({
  query: z.object({ limit: z.string().exactOptional(), nextToken: z.string().exactOptional() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Logs_20140328.DescribeLogStreams'),
  }),
  json: DescribeLogStreamsRequestSchema,
  response: DescribeLogStreamsResponseSchema,
})

export const postXAmzTargetLogs20140328DescribeMetricFiltersHandler = defineHandler({
  query: z.object({ limit: z.string().exactOptional(), nextToken: z.string().exactOptional() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Logs_20140328.DescribeMetricFilters'),
  }),
  json: DescribeMetricFiltersRequestSchema,
  response: DescribeMetricFiltersResponseSchema,
})

export const postXAmzTargetLogs20140328DescribeQueriesHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Logs_20140328.DescribeQueries'),
  }),
  json: DescribeQueriesRequestSchema,
  response: DescribeQueriesResponseSchema,
})

export const postXAmzTargetLogs20140328DescribeQueryDefinitionsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Logs_20140328.DescribeQueryDefinitions'),
  }),
  json: DescribeQueryDefinitionsRequestSchema,
  response: DescribeQueryDefinitionsResponseSchema,
})

export const postXAmzTargetLogs20140328DescribeResourcePoliciesHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Logs_20140328.DescribeResourcePolicies'),
  }),
  json: DescribeResourcePoliciesRequestSchema,
  response: DescribeResourcePoliciesResponseSchema,
})

export const postXAmzTargetLogs20140328DescribeSubscriptionFiltersHandler = defineHandler({
  query: z.object({ limit: z.string().exactOptional(), nextToken: z.string().exactOptional() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Logs_20140328.DescribeSubscriptionFilters'),
  }),
  json: DescribeSubscriptionFiltersRequestSchema,
  response: DescribeSubscriptionFiltersResponseSchema,
})

export const postXAmzTargetLogs20140328DisassociateKmsKeyHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Logs_20140328.DisassociateKmsKey'),
  }),
  json: DisassociateKmsKeyRequestSchema,
})

export const postXAmzTargetLogs20140328FilterLogEventsHandler = defineHandler({
  query: z.object({ limit: z.string().exactOptional(), nextToken: z.string().exactOptional() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Logs_20140328.FilterLogEvents'),
  }),
  json: FilterLogEventsRequestSchema,
  response: FilterLogEventsResponseSchema,
})

export const postXAmzTargetLogs20140328GetDataProtectionPolicyHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Logs_20140328.GetDataProtectionPolicy'),
  }),
  json: GetDataProtectionPolicyRequestSchema,
  response: GetDataProtectionPolicyResponseSchema,
})

export const postXAmzTargetLogs20140328GetLogEventsHandler = defineHandler({
  query: z.object({ limit: z.string().exactOptional(), nextToken: z.string().exactOptional() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Logs_20140328.GetLogEvents'),
  }),
  json: GetLogEventsRequestSchema,
  response: GetLogEventsResponseSchema,
})

export const postXAmzTargetLogs20140328GetLogGroupFieldsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Logs_20140328.GetLogGroupFields'),
  }),
  json: GetLogGroupFieldsRequestSchema,
  response: GetLogGroupFieldsResponseSchema,
})

export const postXAmzTargetLogs20140328GetLogRecordHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Logs_20140328.GetLogRecord'),
  }),
  json: GetLogRecordRequestSchema,
  response: GetLogRecordResponseSchema,
})

export const postXAmzTargetLogs20140328GetQueryResultsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Logs_20140328.GetQueryResults'),
  }),
  json: GetQueryResultsRequestSchema,
  response: GetQueryResultsResponseSchema,
})

export const postXAmzTargetLogs20140328ListTagsForResourceHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Logs_20140328.ListTagsForResource'),
  }),
  json: ListTagsForResourceRequestSchema,
  response: ListTagsForResourceResponseSchema,
})

export const postXAmzTargetLogs20140328ListTagsLogGroupHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Logs_20140328.ListTagsLogGroup'),
  }),
  json: ListTagsLogGroupRequestSchema,
  response: ListTagsLogGroupResponseSchema,
})

export const postXAmzTargetLogs20140328PutAccountPolicyHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Logs_20140328.PutAccountPolicy'),
  }),
  json: PutAccountPolicyRequestSchema,
  response: PutAccountPolicyResponseSchema,
})

export const postXAmzTargetLogs20140328PutDataProtectionPolicyHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Logs_20140328.PutDataProtectionPolicy'),
  }),
  json: PutDataProtectionPolicyRequestSchema,
  response: PutDataProtectionPolicyResponseSchema,
})

export const postXAmzTargetLogs20140328PutDestinationHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Logs_20140328.PutDestination'),
  }),
  json: PutDestinationRequestSchema,
  response: PutDestinationResponseSchema,
})

export const postXAmzTargetLogs20140328PutDestinationPolicyHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Logs_20140328.PutDestinationPolicy'),
  }),
  json: PutDestinationPolicyRequestSchema,
})

export const postXAmzTargetLogs20140328PutLogEventsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Logs_20140328.PutLogEvents'),
  }),
  json: PutLogEventsRequestSchema,
  response: PutLogEventsResponseSchema,
})

export const postXAmzTargetLogs20140328PutMetricFilterHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Logs_20140328.PutMetricFilter'),
  }),
  json: PutMetricFilterRequestSchema,
})

export const postXAmzTargetLogs20140328PutQueryDefinitionHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Logs_20140328.PutQueryDefinition'),
  }),
  json: PutQueryDefinitionRequestSchema,
  response: PutQueryDefinitionResponseSchema,
})

export const postXAmzTargetLogs20140328PutResourcePolicyHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Logs_20140328.PutResourcePolicy'),
  }),
  json: PutResourcePolicyRequestSchema,
  response: PutResourcePolicyResponseSchema,
})

export const postXAmzTargetLogs20140328PutRetentionPolicyHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Logs_20140328.PutRetentionPolicy'),
  }),
  json: PutRetentionPolicyRequestSchema,
})

export const postXAmzTargetLogs20140328PutSubscriptionFilterHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Logs_20140328.PutSubscriptionFilter'),
  }),
  json: PutSubscriptionFilterRequestSchema,
})

export const postXAmzTargetLogs20140328StartQueryHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Logs_20140328.StartQuery'),
  }),
  json: StartQueryRequestSchema,
  response: StartQueryResponseSchema,
})

export const postXAmzTargetLogs20140328StopQueryHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Logs_20140328.StopQuery'),
  }),
  json: StopQueryRequestSchema,
  response: StopQueryResponseSchema,
})

export const postXAmzTargetLogs20140328TagLogGroupHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Logs_20140328.TagLogGroup'),
  }),
  json: TagLogGroupRequestSchema,
})

export const postXAmzTargetLogs20140328TagResourceHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Logs_20140328.TagResource'),
  }),
  json: TagResourceRequestSchema,
})

export const postXAmzTargetLogs20140328TestMetricFilterHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Logs_20140328.TestMetricFilter'),
  }),
  json: TestMetricFilterRequestSchema,
  response: TestMetricFilterResponseSchema,
})

export const postXAmzTargetLogs20140328UntagLogGroupHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Logs_20140328.UntagLogGroup'),
  }),
  json: UntagLogGroupRequestSchema,
})

export const postXAmzTargetLogs20140328UntagResourceHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Logs_20140328.UntagResource'),
  }),
  json: UntagResourceRequestSchema,
})
