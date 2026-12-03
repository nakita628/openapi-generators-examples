import { t, type UnwrapSchema } from 'elysia'
import {
  AdditionalVersionWeightsSchema,
  ArchitectureSchema,
  BlobSchema,
  CollectionNameSchema,
  DatabaseNameSchema,
  EndpointsSchema,
  EnvironmentVariablesSchema,
  EphemeralStorageSizeSchema,
  FileSystemConfigSchema,
  FilterListSchema,
  FullDocumentSchema,
  FunctionResponseTypeSchema,
  LayerVersionArnSchema,
  MaximumConcurrencySchema,
  OnFailureSchema,
  OnSuccessSchema,
  QueueSchema,
  ResourceArnSchema,
  S3BucketSchema,
  S3KeySchema,
  S3ObjectVersionSchema,
  SecurityGroupIdsSchema,
  SnapStartApplyOnSchema,
  SourceAccessConfigurationSchema,
  StringSchema,
  StringListSchema,
  SubnetIdsSchema,
  TagValueSchema,
  TopicSchema,
  TracingModeSchema,
  URISchema,
  WorkingDirectorySchema,
} from '../../components/schemas'

export const _20150331Model = {
  GetPolicyParams: t.Object({
    FunctionName: t.String({
      pattern:
        '(arn:(aws[a-zA-Z-]*)?:lambda:)?([a-z]{2}(-gov)?-[a-z]+-\\d{1}:)?(\\d{12}:)?(function:)?([a-zA-Z0-9-_\\.]+)(:(\\$LATEST|[a-zA-Z0-9-_]+))?',
      minLength: 1,
      maxLength: 170,
    }),
  }),
  GetPolicyQuery: t.Object({
    Qualifier: t.Optional(
      t.String({ pattern: '(|[a-zA-Z0-9$_-]+)', minLength: 1, maxLength: 128 }),
    ),
  }),
  GetPolicyHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  AddPermissionParams: t.Object({
    FunctionName: t.String({
      pattern:
        '(arn:(aws[a-zA-Z-]*)?:lambda:)?([a-z]{2}(-gov)?-[a-z]+-\\d{1}:)?(\\d{12}:)?(function:)?([a-zA-Z0-9-_]+)(:(\\$LATEST|[a-zA-Z0-9-_]+))?',
      minLength: 1,
      maxLength: 140,
    }),
  }),
  AddPermissionQuery: t.Object({
    Qualifier: t.Optional(
      t.String({ pattern: '(|[a-zA-Z0-9$_-]+)', minLength: 1, maxLength: 128 }),
    ),
  }),
  AddPermissionHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  AddPermissionBody: t.Object({
    StatementId: t.String({
      pattern: '([a-zA-Z0-9-_]+)',
      minLength: 1,
      maxLength: 100,
      description:
        'A statement identifier that differentiates the statement from others in the same policy.',
    }),
    Action: t.String({
      pattern: '(lambda:[*]|lambda:[a-zA-Z]+|[*])',
      description:
        'The action that the principal can use on the function. For example, <code>lambda:InvokeFunction</code> or <code>lambda:GetFunction</code>.',
    }),
    Principal: t.String({
      pattern: '[^\\s]+',
      description:
        'The Amazon Web Service or Amazon Web Services account that invokes the function. If you specify a service, use <code>SourceArn</code> or <code>SourceAccount</code> to limit who can invoke the function through that service.',
    }),
    SourceArn: t.Optional(
      t.String({
        pattern:
          'arn:(aws[a-zA-Z0-9-]*):([a-zA-Z0-9\\-])+:([a-z]{2}(-gov)?-[a-z]+-\\d{1})?:(\\d{12})?:(.*)',
        description:
          '<p>For Amazon Web Services, the ARN of the Amazon Web Services resource that invokes the function. For example, an Amazon S3 bucket or Amazon SNS topic.</p> <p>Note that Lambda configures the comparison using the <code>StringLike</code> operator.</p>',
      }),
    ),
    SourceAccount: t.Optional(
      t.String({
        pattern: '\\d{12}',
        maxLength: 12,
        description:
          'For Amazon Web Service, the ID of the Amazon Web Services account that owns the resource. Use this together with <code>SourceArn</code> to ensure that the specified account owns the resource. It is possible for an Amazon S3 bucket to be deleted by its owner and recreated by another account.',
      }),
    ),
    EventSourceToken: t.Optional(
      t.String({
        pattern: '[a-zA-Z0-9._\\-]+',
        minLength: 0,
        maxLength: 256,
        description: 'For Alexa Smart Home functions, a token that the invoker must supply.',
      }),
    ),
    RevisionId: t.Optional(
      t.String({
        description:
          "Update the policy only if the revision ID matches the ID that's specified. Use this option to avoid modifying a policy that has changed since you last read it.",
      }),
    ),
    PrincipalOrgID: t.Optional(
      t.String({
        pattern: '^o-[a-z0-9]{10,32}$',
        minLength: 12,
        maxLength: 34,
        description:
          'The identifier for your organization in Organizations. Use this to grant permissions to all the Amazon Web Services accounts under this organization.',
      }),
    ),
    FunctionUrlAuthType: t.Optional(
      t.UnionEnum(['NONE', 'AWS_IAM'], {
        description:
          'The type of authentication that your function URL uses. Set to <code>AWS_IAM</code> if you want to restrict access to authenticated users only. Set to <code>NONE</code> if you want to bypass IAM authentication to create a public endpoint. For more information, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/urls-auth.html">Security and auth model for Lambda function URLs</a>.',
        default: undefined,
      }),
    ),
  }),
  ListAliasesParams: t.Object({
    FunctionName: t.String({
      pattern:
        '(arn:(aws[a-zA-Z-]*)?:lambda:)?([a-z]{2}(-gov)?-[a-z]+-\\d{1}:)?(\\d{12}:)?(function:)?([a-zA-Z0-9-_]+)(:(\\$LATEST|[a-zA-Z0-9-_]+))?',
      minLength: 1,
      maxLength: 140,
    }),
  }),
  ListAliasesQuery: t.Object({
    FunctionVersion: t.Optional(
      t.String({ pattern: '(\\$LATEST|[0-9]+)', minLength: 1, maxLength: 1024 }),
    ),
    Marker: t.Optional(t.String()),
    MaxItems: t.Optional(t.Integer({ minimum: 1, maximum: 10000 })),
  }),
  ListAliasesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateAliasParams: t.Object({
    FunctionName: t.String({
      pattern:
        '(arn:(aws[a-zA-Z-]*)?:lambda:)?([a-z]{2}(-gov)?-[a-z]+-\\d{1}:)?(\\d{12}:)?(function:)?([a-zA-Z0-9-_]+)(:(\\$LATEST|[a-zA-Z0-9-_]+))?',
      minLength: 1,
      maxLength: 140,
    }),
  }),
  CreateAliasHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateAliasBody: t.Object({
    Name: t.String({
      pattern: '(?!^[0-9]+$)([a-zA-Z0-9-_]+)',
      minLength: 1,
      maxLength: 128,
      description: 'The name of the alias.',
    }),
    FunctionVersion: t.String({
      pattern: '(\\$LATEST|[0-9]+)',
      minLength: 1,
      maxLength: 1024,
      description: 'The function version that the alias invokes.',
    }),
    Description: t.Optional(
      t.String({ minLength: 0, maxLength: 256, description: 'A description of the alias.' }),
    ),
    RoutingConfig: t.Optional(
      t.Object(
        {
          AdditionalVersionWeights: t.Optional(
            t.Intersect([AdditionalVersionWeightsSchema, t.Unknown()]),
          ),
        },
        {
          description:
            'The <a href="https://docs.aws.amazon.com/lambda/latest/dg/lambda-traffic-shifting-using-aliases.html">traffic-shifting</a> configuration of a Lambda function alias.',
        },
      ),
    ),
  }),
  ListEventSourceMappingsQuery: t.Object({
    EventSourceArn: t.Optional(
      t.String({
        pattern:
          'arn:(aws[a-zA-Z0-9-]*):([a-zA-Z0-9\\-])+:([a-z]{2}(-gov)?-[a-z]+-\\d{1})?:(\\d{12})?:(.*)',
      }),
    ),
    FunctionName: t.Optional(
      t.String({
        pattern:
          '(arn:(aws[a-zA-Z-]*)?:lambda:)?([a-z]{2}(-gov)?-[a-z]+-\\d{1}:)?(\\d{12}:)?(function:)?([a-zA-Z0-9-_]+)(:(\\$LATEST|[a-zA-Z0-9-_]+))?',
        minLength: 1,
        maxLength: 140,
      }),
    ),
    Marker: t.Optional(t.String()),
    MaxItems: t.Optional(t.Integer({ minimum: 1, maximum: 10000 })),
  }),
  ListEventSourceMappingsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateEventSourceMappingHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateEventSourceMappingBody: t.Object({
    EventSourceArn: t.Optional(
      t.String({
        pattern:
          'arn:(aws[a-zA-Z0-9-]*):([a-zA-Z0-9\\-])+:([a-z]{2}(-gov)?-[a-z]+-\\d{1})?:(\\d{12})?:(.*)',
        description:
          '<p>The Amazon Resource Name (ARN) of the event source.</p> <ul> <li> <p> <b>Amazon Kinesis</b> – The ARN of the data stream or a stream consumer.</p> </li> <li> <p> <b>Amazon DynamoDB Streams</b> – The ARN of the stream.</p> </li> <li> <p> <b>Amazon Simple Queue Service</b> – The ARN of the queue.</p> </li> <li> <p> <b>Amazon Managed Streaming for Apache Kafka</b> – The ARN of the cluster.</p> </li> <li> <p> <b>Amazon MQ</b> – The ARN of the broker.</p> </li> <li> <p> <b>Amazon DocumentDB</b> – The ARN of the DocumentDB change stream.</p> </li> </ul>',
      }),
    ),
    FunctionName: t.String({
      pattern:
        '(arn:(aws[a-zA-Z-]*)?:lambda:)?([a-z]{2}(-gov)?-[a-z]+-\\d{1}:)?(\\d{12}:)?(function:)?([a-zA-Z0-9-_]+)(:(\\$LATEST|[a-zA-Z0-9-_]+))?',
      minLength: 1,
      maxLength: 140,
      description:
        '<p>The name of the Lambda function.</p> <p class="title"> <b>Name formats</b> </p> <ul> <li> <p> <b>Function name</b> – <code>MyFunction</code>.</p> </li> <li> <p> <b>Function ARN</b> – <code>arn:aws:lambda:us-west-2:123456789012:function:MyFunction</code>.</p> </li> <li> <p> <b>Version or Alias ARN</b> – <code>arn:aws:lambda:us-west-2:123456789012:function:MyFunction:PROD</code>.</p> </li> <li> <p> <b>Partial ARN</b> – <code>123456789012:function:MyFunction</code>.</p> </li> </ul> <p>The length constraint applies only to the full ARN. If you specify only the function name, it\'s limited to 64 characters in length.</p>',
    }),
    Enabled: t.Optional(
      t.Boolean({
        description:
          '<p>When true, the event source mapping is active. When false, Lambda pauses polling and invocation.</p> <p>Default: True</p>',
      }),
    ),
    BatchSize: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 10000,
        description:
          '<p>The maximum number of records in each batch that Lambda pulls from your stream or queue and sends to your function. Lambda passes all of the records in the batch to the function in a single call, up to the payload limit for synchronous invocation (6 MB).</p> <ul> <li> <p> <b>Amazon Kinesis</b> – Default 100. Max 10,000.</p> </li> <li> <p> <b>Amazon DynamoDB Streams</b> – Default 100. Max 10,000.</p> </li> <li> <p> <b>Amazon Simple Queue Service</b> – Default 10. For standard queues the max is 10,000. For FIFO queues the max is 10.</p> </li> <li> <p> <b>Amazon Managed Streaming for Apache Kafka</b> – Default 100. Max 10,000.</p> </li> <li> <p> <b>Self-managed Apache Kafka</b> – Default 100. Max 10,000.</p> </li> <li> <p> <b>Amazon MQ (ActiveMQ and RabbitMQ)</b> – Default 100. Max 10,000.</p> </li> <li> <p> <b>DocumentDB</b> – Default 100. Max 10,000.</p> </li> </ul>',
      }),
    ),
    FilterCriteria: t.Optional(
      t.Object(
        { Filters: t.Optional(t.Intersect([FilterListSchema, t.Unknown()])) },
        { description: ' An object that contains the filters for an event source. ' },
      ),
    ),
    MaximumBatchingWindowInSeconds: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 300,
        description:
          '<p>The maximum amount of time, in seconds, that Lambda spends gathering records before invoking the function. You can configure <code>MaximumBatchingWindowInSeconds</code> to any value from 0 seconds to 300 seconds in increments of seconds.</p> <p>For streams and Amazon SQS event sources, the default batching window is 0 seconds. For Amazon MSK, Self-managed Apache Kafka, Amazon MQ, and DocumentDB event sources, the default batching window is 500 ms. Note that because you can only change <code>MaximumBatchingWindowInSeconds</code> in increments of seconds, you cannot revert back to the 500 ms default batching window after you have changed it. To restore the default batching window, you must create a new event source mapping.</p> <p>Related setting: For streams and Amazon SQS event sources, when you set <code>BatchSize</code> to a value greater than 10, you must set <code>MaximumBatchingWindowInSeconds</code> to at least 1.</p>',
      }),
    ),
    ParallelizationFactor: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 10,
        description:
          '(Kinesis and DynamoDB Streams only) The number of batches to process from each shard concurrently.',
      }),
    ),
    StartingPosition: t.Optional(
      t.UnionEnum(['TRIM_HORIZON', 'LATEST', 'AT_TIMESTAMP'], {
        description:
          'The position in a stream from which to start reading. Required for Amazon Kinesis and Amazon DynamoDB Stream event sources. <code>AT_TIMESTAMP</code> is supported only for Amazon Kinesis streams, Amazon DocumentDB, Amazon MSK, and self-managed Apache Kafka.',
        default: undefined,
      }),
    ),
    StartingPositionTimestamp: t.Optional(
      t.Date({
        description:
          'With <code>StartingPosition</code> set to <code>AT_TIMESTAMP</code>, the time from which to start reading. <code>StartingPositionTimestamp</code> cannot be in the future.',
      }),
    ),
    DestinationConfig: t.Optional(
      t.Object(
        {
          OnSuccess: t.Optional(t.Intersect([OnSuccessSchema, t.Unknown()])),
          OnFailure: t.Optional(t.Intersect([OnFailureSchema, t.Unknown()])),
        },
        {
          description:
            'A configuration object that specifies the destination of an event after Lambda processes it.',
        },
      ),
    ),
    MaximumRecordAgeInSeconds: t.Optional(
      t.Integer({
        minimum: -1,
        maximum: 604800,
        description:
          '(Kinesis and DynamoDB Streams only) Discard records older than the specified age. The default value is infinite (-1).',
      }),
    ),
    BisectBatchOnFunctionError: t.Optional(
      t.Boolean({
        description:
          '(Kinesis and DynamoDB Streams only) If the function returns an error, split the batch in two and retry.',
      }),
    ),
    MaximumRetryAttempts: t.Optional(
      t.Integer({
        minimum: -1,
        maximum: 10000,
        description:
          '(Kinesis and DynamoDB Streams only) Discard records after the specified number of retries. The default value is infinite (-1). When set to infinite (-1), failed records are retried until the record expires.',
      }),
    ),
    TumblingWindowInSeconds: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 900,
        description:
          '(Kinesis and DynamoDB Streams only) The duration in seconds of a processing window for DynamoDB and Kinesis Streams event sources. A value of 0 seconds indicates no tumbling window.',
      }),
    ),
    Topics: t.Optional(
      t.Array(TopicSchema, {
        minItems: 1,
        maxItems: 1,
        description: 'The name of the Kafka topic.',
      }),
    ),
    Queues: t.Optional(
      t.Array(QueueSchema, {
        minItems: 1,
        maxItems: 1,
        description: ' (MQ) The name of the Amazon MQ broker destination queue to consume. ',
      }),
    ),
    SourceAccessConfigurations: t.Optional(
      t.Array(SourceAccessConfigurationSchema, {
        minItems: 0,
        maxItems: 22,
        description:
          'An array of authentication protocols or VPC components required to secure your event source.',
      }),
    ),
    SelfManagedEventSource: t.Optional(
      t.Object(
        { Endpoints: t.Optional(t.Intersect([EndpointsSchema, t.Unknown()])) },
        { description: 'The self-managed Apache Kafka cluster for your event source.' },
      ),
    ),
    FunctionResponseTypes: t.Optional(
      t.Array(FunctionResponseTypeSchema, {
        minItems: 0,
        maxItems: 1,
        description:
          '(Kinesis, DynamoDB Streams, and Amazon SQS) A list of current response type enums applied to the event source mapping.',
      }),
    ),
    AmazonManagedKafkaEventSourceConfig: t.Optional(
      t.Object(
        { ConsumerGroupId: t.Optional(t.Intersect([URISchema, t.Unknown()])) },
        {
          description:
            'Specific configuration settings for an Amazon Managed Streaming for Apache Kafka (Amazon MSK) event source.',
        },
      ),
    ),
    SelfManagedKafkaEventSourceConfig: t.Optional(
      t.Object(
        { ConsumerGroupId: t.Optional(t.Intersect([URISchema, t.Unknown()])) },
        {
          description:
            'Specific configuration settings for a self-managed Apache Kafka event source.',
        },
      ),
    ),
    ScalingConfig: t.Optional(
      t.Object(
        { MaximumConcurrency: t.Optional(t.Intersect([MaximumConcurrencySchema, t.Unknown()])) },
        {
          description:
            '(Amazon SQS only) The scaling configuration for the event source. To remove the configuration, pass an empty value.',
        },
      ),
    ),
    DocumentDBEventSourceConfig: t.Optional(
      t.Object(
        {
          DatabaseName: t.Optional(t.Intersect([DatabaseNameSchema, t.Unknown()])),
          CollectionName: t.Optional(t.Intersect([CollectionNameSchema, t.Unknown()])),
          FullDocument: t.Optional(t.Intersect([FullDocumentSchema, t.Unknown()])),
        },
        { description: ' Specific configuration settings for a DocumentDB event source. ' },
      ),
    ),
  }),
  CreateFunctionHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateFunctionBody: t.Object({
    FunctionName: t.String({
      pattern:
        '(arn:(aws[a-zA-Z-]*)?:lambda:)?([a-z]{2}(-gov)?-[a-z]+-\\d{1}:)?(\\d{12}:)?(function:)?([a-zA-Z0-9-_]+)(:(\\$LATEST|[a-zA-Z0-9-_]+))?',
      minLength: 1,
      maxLength: 140,
      description:
        '<p>The name of the Lambda function.</p> <p class="title"> <b>Name formats</b> </p> <ul> <li> <p> <b>Function name</b> – <code>my-function</code>.</p> </li> <li> <p> <b>Function ARN</b> – <code>arn:aws:lambda:us-west-2:123456789012:function:my-function</code>.</p> </li> <li> <p> <b>Partial ARN</b> – <code>123456789012:function:my-function</code>.</p> </li> </ul> <p>The length constraint applies only to the full ARN. If you specify only the function name, it is limited to 64 characters in length.</p>',
    }),
    Runtime: t.Optional(
      t.UnionEnum(
        [
          'nodejs',
          'nodejs4.3',
          'nodejs6.10',
          'nodejs8.10',
          'nodejs10.x',
          'nodejs12.x',
          'nodejs14.x',
          'nodejs16.x',
          'java8',
          'java8.al2',
          'java11',
          'python2.7',
          'python3.6',
          'python3.7',
          'python3.8',
          'python3.9',
          'dotnetcore1.0',
          'dotnetcore2.0',
          'dotnetcore2.1',
          'dotnetcore3.1',
          'dotnet6',
          'nodejs4.3-edge',
          'go1.x',
          'ruby2.5',
          'ruby2.7',
          'provided',
          'provided.al2',
          'nodejs18.x',
          'python3.10',
          'java17',
          'ruby3.2',
          'python3.11',
        ],
        {
          description:
            '<p>The identifier of the function\'s <a href="https://docs.aws.amazon.com/lambda/latest/dg/lambda-runtimes.html">runtime</a>. Runtime is required if the deployment package is a .zip file archive.</p> <p>The following list includes deprecated runtimes. For more information, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/lambda-runtimes.html#runtime-support-policy">Runtime deprecation policy</a>.</p>',
          default: undefined,
        },
      ),
    ),
    Role: t.String({
      pattern: 'arn:(aws[a-zA-Z-]*)?:iam::\\d{12}:role/?[a-zA-Z_0-9+=,.@\\-_/]+',
      description: "The Amazon Resource Name (ARN) of the function's execution role.",
    }),
    Handler: t.Optional(
      t.String({
        pattern: '[^\\s]+',
        maxLength: 128,
        description:
          'The name of the method within your code that Lambda calls to run your function. Handler is required if the deployment package is a .zip file archive. The format includes the file name. It can also include namespaces and other qualifiers, depending on the runtime. For more information, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/foundation-progmodel.html">Lambda programming model</a>.',
      }),
    ),
    Code: t.Object(
      {
        ZipFile: t.Optional(t.Intersect([BlobSchema, t.Unknown()])),
        S3Bucket: t.Optional(t.Intersect([S3BucketSchema, t.Unknown()])),
        S3Key: t.Optional(t.Intersect([S3KeySchema, t.Unknown()])),
        S3ObjectVersion: t.Optional(t.Intersect([S3ObjectVersionSchema, t.Unknown()])),
        ImageUri: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
      },
      {
        description:
          'The code for the Lambda function. You can either specify an object in Amazon S3, upload a .zip file archive deployment package directly, or specify the URI of a container image.',
      },
    ),
    Description: t.Optional(
      t.String({ minLength: 0, maxLength: 256, description: 'A description of the function.' }),
    ),
    Timeout: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 9007199254740991,
        description:
          'The amount of time (in seconds) that Lambda allows a function to run before stopping it. The default is 3 seconds. The maximum allowed value is 900 seconds. For more information, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/runtimes-context.html">Lambda execution environment</a>.',
      }),
    ),
    MemorySize: t.Optional(
      t.Integer({
        minimum: 128,
        maximum: 10240,
        description:
          'The amount of <a href="https://docs.aws.amazon.com/lambda/latest/dg/configuration-function-common.html#configuration-memory-console">memory available to the function</a> at runtime. Increasing the function memory also increases its CPU allocation. The default value is 128 MB. The value can be any multiple of 1 MB.',
      }),
    ),
    Publish: t.Optional(
      t.Boolean({
        description: 'Set to true to publish the first version of the function during creation.',
      }),
    ),
    VpcConfig: t.Optional(
      t.Object(
        {
          SubnetIds: t.Optional(t.Intersect([SubnetIdsSchema, t.Unknown()])),
          SecurityGroupIds: t.Optional(t.Intersect([SecurityGroupIdsSchema, t.Unknown()])),
        },
        {
          description:
            'The VPC security groups and subnets that are attached to a Lambda function. For more information, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/configuration-vpc.html">Configuring a Lambda function to access resources in a VPC</a>.',
        },
      ),
    ),
    PackageType: t.Optional(
      t.UnionEnum(['Zip', 'Image'], {
        description:
          'The type of deployment package. Set to <code>Image</code> for container image and set to <code>Zip</code> for .zip file archive.',
        default: undefined,
      }),
    ),
    DeadLetterConfig: t.Optional(
      t.Object(
        { TargetArn: t.Optional(t.Intersect([ResourceArnSchema, t.Unknown()])) },
        {
          description:
            'The <a href="https://docs.aws.amazon.com/lambda/latest/dg/invocation-async.html#dlq">dead-letter queue</a> for failed asynchronous invocations.',
        },
      ),
    ),
    Environment: t.Optional(
      t.Object(
        { Variables: t.Optional(t.Intersect([EnvironmentVariablesSchema, t.Unknown()])) },
        {
          description:
            "A function's environment variable settings. You can use environment variables to adjust your function's behavior without updating code. An environment variable is a pair of strings that are stored in a function's version-specific configuration.",
        },
      ),
    ),
    KMSKeyArn: t.Optional(
      t.String({
        pattern: '(arn:(aws[a-zA-Z-]*)?:[a-z0-9-.]+:.*)|()',
        description:
          "The ARN of the Key Management Service (KMS) customer managed key that's used to encrypt your function's <a href=\"https://docs.aws.amazon.com/lambda/latest/dg/configuration-envvars.html#configuration-envvars-encryption\">environment variables</a>. When <a href=\"https://docs.aws.amazon.com/lambda/latest/dg/snapstart-security.html\">Lambda SnapStart</a> is activated, Lambda also uses this key is to encrypt your function's snapshot. If you deploy your function using a container image, Lambda also uses this key to encrypt your function when it's deployed. Note that this is not the same key that's used to protect your container image in the Amazon Elastic Container Registry (Amazon ECR). If you don't provide a customer managed key, Lambda uses a default service key.",
      }),
    ),
    TracingConfig: t.Optional(
      t.Object(
        { Mode: t.Optional(t.Intersect([TracingModeSchema, t.Unknown()])) },
        {
          description:
            'The function\'s <a href="https://docs.aws.amazon.com/lambda/latest/dg/services-xray.html">X-Ray</a> tracing configuration. To sample and record incoming requests, set <code>Mode</code> to <code>Active</code>.',
        },
      ),
    ),
    Tags: t.Optional(
      t.Record(t.String(), TagValueSchema, {
        description:
          'A list of <a href="https://docs.aws.amazon.com/lambda/latest/dg/tagging.html">tags</a> to apply to the function.',
      }),
    ),
    Layers: t.Optional(
      t.Array(LayerVersionArnSchema, {
        description:
          'A list of <a href="https://docs.aws.amazon.com/lambda/latest/dg/configuration-layers.html">function layers</a> to add to the function\'s execution environment. Specify each layer by its ARN, including the version.',
      }),
    ),
    FileSystemConfigs: t.Optional(
      t.Array(FileSystemConfigSchema, {
        maxItems: 1,
        description: 'Connection settings for an Amazon EFS file system.',
      }),
    ),
    ImageConfig: t.Optional(
      t.Object(
        {
          EntryPoint: t.Optional(t.Intersect([StringListSchema, t.Unknown()])),
          Command: t.Optional(t.Intersect([StringListSchema, t.Unknown()])),
          WorkingDirectory: t.Optional(t.Intersect([WorkingDirectorySchema, t.Unknown()])),
        },
        {
          description:
            'Configuration values that override the container image Dockerfile settings. For more information, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/images-create.html#images-parms">Container image settings</a>.',
        },
      ),
    ),
    CodeSigningConfigArn: t.Optional(
      t.String({
        pattern:
          'arn:(aws[a-zA-Z-]*)?:lambda:[a-z]{2}((-gov)|(-iso(b?)))?-[a-z]+-\\d{1}:\\d{12}:code-signing-config:csc-[a-z0-9]{17}',
        maxLength: 200,
        description:
          'To enable code signing for this function, specify the ARN of a code-signing configuration. A code-signing configuration includes a set of signing profiles, which define the trusted publishers for this function.',
      }),
    ),
    Architectures: t.Optional(
      t.Array(ArchitectureSchema, {
        minItems: 1,
        maxItems: 1,
        description:
          'The instruction set architecture that the function supports. Enter a string array with one of the valid values (arm64 or x86_64). The default value is <code>x86_64</code>.',
      }),
    ),
    EphemeralStorage: t.Optional(
      t.Object(
        { Size: t.Optional(t.Intersect([EphemeralStorageSizeSchema, t.Unknown()])) },
        {
          description:
            "The size of the function's <code>/tmp</code> directory in MB. The default value is 512, but it can be any whole number between 512 and 10,240 MB.",
        },
      ),
    ),
    SnapStart: t.Optional(
      t.Object(
        { ApplyOn: t.Optional(t.Intersect([SnapStartApplyOnSchema, t.Unknown()])) },
        {
          description:
            'The function\'s <a href="https://docs.aws.amazon.com/lambda/latest/dg/snapstart.html">Lambda SnapStart</a> setting. Set <code>ApplyOn</code> to <code>PublishedVersions</code> to create a snapshot of the initialized execution environment when you publish a function version.',
        },
      ),
    ),
  }),
  GetAliasParams: t.Object({
    FunctionName: t.String({
      pattern:
        '(arn:(aws[a-zA-Z-]*)?:lambda:)?([a-z]{2}(-gov)?-[a-z]+-\\d{1}:)?(\\d{12}:)?(function:)?([a-zA-Z0-9-_]+)(:(\\$LATEST|[a-zA-Z0-9-_]+))?',
      minLength: 1,
      maxLength: 140,
    }),
    Name: t.String({ pattern: '(?!^[0-9]+$)([a-zA-Z0-9-_]+)', minLength: 1, maxLength: 128 }),
  }),
  GetAliasHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateAliasParams: t.Object({
    FunctionName: t.String({
      pattern:
        '(arn:(aws[a-zA-Z-]*)?:lambda:)?([a-z]{2}(-gov)?-[a-z]+-\\d{1}:)?(\\d{12}:)?(function:)?([a-zA-Z0-9-_]+)(:(\\$LATEST|[a-zA-Z0-9-_]+))?',
      minLength: 1,
      maxLength: 140,
    }),
    Name: t.String({ pattern: '(?!^[0-9]+$)([a-zA-Z0-9-_]+)', minLength: 1, maxLength: 128 }),
  }),
  UpdateAliasHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateAliasBody: t.Object({
    FunctionVersion: t.Optional(
      t.String({
        pattern: '(\\$LATEST|[0-9]+)',
        minLength: 1,
        maxLength: 1024,
        description: 'The function version that the alias invokes.',
      }),
    ),
    Description: t.Optional(
      t.String({ minLength: 0, maxLength: 256, description: 'A description of the alias.' }),
    ),
    RoutingConfig: t.Optional(
      t.Object(
        {
          AdditionalVersionWeights: t.Optional(
            t.Intersect([AdditionalVersionWeightsSchema, t.Unknown()]),
          ),
        },
        {
          description:
            'The <a href="https://docs.aws.amazon.com/lambda/latest/dg/lambda-traffic-shifting-using-aliases.html">traffic-shifting</a> configuration of a Lambda function alias.',
        },
      ),
    ),
    RevisionId: t.Optional(
      t.String({
        description:
          "Only update the alias if the revision ID matches the ID that's specified. Use this option to avoid modifying an alias that has changed since you last read it.",
      }),
    ),
  }),
  DeleteAliasParams: t.Object({
    FunctionName: t.String({
      pattern:
        '(arn:(aws[a-zA-Z-]*)?:lambda:)?([a-z]{2}(-gov)?-[a-z]+-\\d{1}:)?(\\d{12}:)?(function:)?([a-zA-Z0-9-_]+)(:(\\$LATEST|[a-zA-Z0-9-_]+))?',
      minLength: 1,
      maxLength: 140,
    }),
    Name: t.String({ pattern: '(?!^[0-9]+$)([a-zA-Z0-9-_]+)', minLength: 1, maxLength: 128 }),
  }),
  DeleteAliasHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  GetEventSourceMappingParams: t.Object({ UUID: t.String() }),
  GetEventSourceMappingHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateEventSourceMappingParams: t.Object({ UUID: t.String() }),
  UpdateEventSourceMappingHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateEventSourceMappingBody: t.Object({
    FunctionName: t.Optional(
      t.String({
        pattern:
          '(arn:(aws[a-zA-Z-]*)?:lambda:)?([a-z]{2}(-gov)?-[a-z]+-\\d{1}:)?(\\d{12}:)?(function:)?([a-zA-Z0-9-_]+)(:(\\$LATEST|[a-zA-Z0-9-_]+))?',
        minLength: 1,
        maxLength: 140,
        description:
          '<p>The name of the Lambda function.</p> <p class="title"> <b>Name formats</b> </p> <ul> <li> <p> <b>Function name</b> – <code>MyFunction</code>.</p> </li> <li> <p> <b>Function ARN</b> – <code>arn:aws:lambda:us-west-2:123456789012:function:MyFunction</code>.</p> </li> <li> <p> <b>Version or Alias ARN</b> – <code>arn:aws:lambda:us-west-2:123456789012:function:MyFunction:PROD</code>.</p> </li> <li> <p> <b>Partial ARN</b> – <code>123456789012:function:MyFunction</code>.</p> </li> </ul> <p>The length constraint applies only to the full ARN. If you specify only the function name, it\'s limited to 64 characters in length.</p>',
      }),
    ),
    Enabled: t.Optional(
      t.Boolean({
        description:
          '<p>When true, the event source mapping is active. When false, Lambda pauses polling and invocation.</p> <p>Default: True</p>',
      }),
    ),
    BatchSize: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 10000,
        description:
          '<p>The maximum number of records in each batch that Lambda pulls from your stream or queue and sends to your function. Lambda passes all of the records in the batch to the function in a single call, up to the payload limit for synchronous invocation (6 MB).</p> <ul> <li> <p> <b>Amazon Kinesis</b> – Default 100. Max 10,000.</p> </li> <li> <p> <b>Amazon DynamoDB Streams</b> – Default 100. Max 10,000.</p> </li> <li> <p> <b>Amazon Simple Queue Service</b> – Default 10. For standard queues the max is 10,000. For FIFO queues the max is 10.</p> </li> <li> <p> <b>Amazon Managed Streaming for Apache Kafka</b> – Default 100. Max 10,000.</p> </li> <li> <p> <b>Self-managed Apache Kafka</b> – Default 100. Max 10,000.</p> </li> <li> <p> <b>Amazon MQ (ActiveMQ and RabbitMQ)</b> – Default 100. Max 10,000.</p> </li> <li> <p> <b>DocumentDB</b> – Default 100. Max 10,000.</p> </li> </ul>',
      }),
    ),
    FilterCriteria: t.Optional(
      t.Object(
        { Filters: t.Optional(t.Intersect([FilterListSchema, t.Unknown()])) },
        { description: ' An object that contains the filters for an event source. ' },
      ),
    ),
    MaximumBatchingWindowInSeconds: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 300,
        description:
          '<p>The maximum amount of time, in seconds, that Lambda spends gathering records before invoking the function. You can configure <code>MaximumBatchingWindowInSeconds</code> to any value from 0 seconds to 300 seconds in increments of seconds.</p> <p>For streams and Amazon SQS event sources, the default batching window is 0 seconds. For Amazon MSK, Self-managed Apache Kafka, Amazon MQ, and DocumentDB event sources, the default batching window is 500 ms. Note that because you can only change <code>MaximumBatchingWindowInSeconds</code> in increments of seconds, you cannot revert back to the 500 ms default batching window after you have changed it. To restore the default batching window, you must create a new event source mapping.</p> <p>Related setting: For streams and Amazon SQS event sources, when you set <code>BatchSize</code> to a value greater than 10, you must set <code>MaximumBatchingWindowInSeconds</code> to at least 1.</p>',
      }),
    ),
    DestinationConfig: t.Optional(
      t.Object(
        {
          OnSuccess: t.Optional(t.Intersect([OnSuccessSchema, t.Unknown()])),
          OnFailure: t.Optional(t.Intersect([OnFailureSchema, t.Unknown()])),
        },
        {
          description:
            'A configuration object that specifies the destination of an event after Lambda processes it.',
        },
      ),
    ),
    MaximumRecordAgeInSeconds: t.Optional(
      t.Integer({
        minimum: -1,
        maximum: 604800,
        description:
          '(Kinesis and DynamoDB Streams only) Discard records older than the specified age. The default value is infinite (-1).',
      }),
    ),
    BisectBatchOnFunctionError: t.Optional(
      t.Boolean({
        description:
          '(Kinesis and DynamoDB Streams only) If the function returns an error, split the batch in two and retry.',
      }),
    ),
    MaximumRetryAttempts: t.Optional(
      t.Integer({
        minimum: -1,
        maximum: 10000,
        description:
          '(Kinesis and DynamoDB Streams only) Discard records after the specified number of retries. The default value is infinite (-1). When set to infinite (-1), failed records are retried until the record expires.',
      }),
    ),
    ParallelizationFactor: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 10,
        description:
          '(Kinesis and DynamoDB Streams only) The number of batches to process from each shard concurrently.',
      }),
    ),
    SourceAccessConfigurations: t.Optional(
      t.Array(SourceAccessConfigurationSchema, {
        minItems: 0,
        maxItems: 22,
        description:
          'An array of authentication protocols or VPC components required to secure your event source.',
      }),
    ),
    TumblingWindowInSeconds: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 900,
        description:
          '(Kinesis and DynamoDB Streams only) The duration in seconds of a processing window for DynamoDB and Kinesis Streams event sources. A value of 0 seconds indicates no tumbling window.',
      }),
    ),
    FunctionResponseTypes: t.Optional(
      t.Array(FunctionResponseTypeSchema, {
        minItems: 0,
        maxItems: 1,
        description:
          '(Kinesis, DynamoDB Streams, and Amazon SQS) A list of current response type enums applied to the event source mapping.',
      }),
    ),
    ScalingConfig: t.Optional(
      t.Object(
        { MaximumConcurrency: t.Optional(t.Intersect([MaximumConcurrencySchema, t.Unknown()])) },
        {
          description:
            '(Amazon SQS only) The scaling configuration for the event source. To remove the configuration, pass an empty value.',
        },
      ),
    ),
    DocumentDBEventSourceConfig: t.Optional(
      t.Object(
        {
          DatabaseName: t.Optional(t.Intersect([DatabaseNameSchema, t.Unknown()])),
          CollectionName: t.Optional(t.Intersect([CollectionNameSchema, t.Unknown()])),
          FullDocument: t.Optional(t.Intersect([FullDocumentSchema, t.Unknown()])),
        },
        { description: ' Specific configuration settings for a DocumentDB event source. ' },
      ),
    ),
  }),
  DeleteEventSourceMappingParams: t.Object({ UUID: t.String() }),
  DeleteEventSourceMappingHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  GetFunctionParams: t.Object({
    FunctionName: t.String({
      pattern:
        '(arn:(aws[a-zA-Z-]*)?:lambda:)?([a-z]{2}(-gov)?-[a-z]+-\\d{1}:)?(\\d{12}:)?(function:)?([a-zA-Z0-9-_\\.]+)(:(\\$LATEST|[a-zA-Z0-9-_]+))?',
      minLength: 1,
      maxLength: 170,
    }),
  }),
  GetFunctionQuery: t.Object({
    Qualifier: t.Optional(
      t.String({ pattern: '(|[a-zA-Z0-9$_-]+)', minLength: 1, maxLength: 128 }),
    ),
  }),
  GetFunctionHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DeleteFunctionParams: t.Object({
    FunctionName: t.String({
      pattern:
        '(arn:(aws[a-zA-Z-]*)?:lambda:)?([a-z]{2}(-gov)?-[a-z]+-\\d{1}:)?(\\d{12}:)?(function:)?([a-zA-Z0-9-_]+)(:(\\$LATEST|[a-zA-Z0-9-_]+))?',
      minLength: 1,
      maxLength: 140,
    }),
  }),
  DeleteFunctionQuery: t.Object({
    Qualifier: t.Optional(
      t.String({ pattern: '(|[a-zA-Z0-9$_-]+)', minLength: 1, maxLength: 128 }),
    ),
  }),
  DeleteFunctionHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  GetFunctionConfigurationParams: t.Object({
    FunctionName: t.String({
      pattern:
        '(arn:(aws[a-zA-Z-]*)?:lambda:)?([a-z]{2}(-gov)?-[a-z]+-\\d{1}:)?(\\d{12}:)?(function:)?([a-zA-Z0-9-_\\.]+)(:(\\$LATEST|[a-zA-Z0-9-_]+))?',
      minLength: 1,
      maxLength: 170,
    }),
  }),
  GetFunctionConfigurationQuery: t.Object({
    Qualifier: t.Optional(
      t.String({ pattern: '(|[a-zA-Z0-9$_-]+)', minLength: 1, maxLength: 128 }),
    ),
  }),
  GetFunctionConfigurationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateFunctionConfigurationParams: t.Object({
    FunctionName: t.String({
      pattern:
        '(arn:(aws[a-zA-Z-]*)?:lambda:)?([a-z]{2}(-gov)?-[a-z]+-\\d{1}:)?(\\d{12}:)?(function:)?([a-zA-Z0-9-_]+)(:(\\$LATEST|[a-zA-Z0-9-_]+))?',
      minLength: 1,
      maxLength: 140,
    }),
  }),
  UpdateFunctionConfigurationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateFunctionConfigurationBody: t.Object({
    Role: t.Optional(
      t.String({
        pattern: 'arn:(aws[a-zA-Z-]*)?:iam::\\d{12}:role/?[a-zA-Z_0-9+=,.@\\-_/]+',
        description: "The Amazon Resource Name (ARN) of the function's execution role.",
      }),
    ),
    Handler: t.Optional(
      t.String({
        pattern: '[^\\s]+',
        maxLength: 128,
        description:
          'The name of the method within your code that Lambda calls to run your function. Handler is required if the deployment package is a .zip file archive. The format includes the file name. It can also include namespaces and other qualifiers, depending on the runtime. For more information, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/foundation-progmodel.html">Lambda programming model</a>.',
      }),
    ),
    Description: t.Optional(
      t.String({ minLength: 0, maxLength: 256, description: 'A description of the function.' }),
    ),
    Timeout: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 9007199254740991,
        description:
          'The amount of time (in seconds) that Lambda allows a function to run before stopping it. The default is 3 seconds. The maximum allowed value is 900 seconds. For more information, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/runtimes-context.html">Lambda execution environment</a>.',
      }),
    ),
    MemorySize: t.Optional(
      t.Integer({
        minimum: 128,
        maximum: 10240,
        description:
          'The amount of <a href="https://docs.aws.amazon.com/lambda/latest/dg/configuration-function-common.html#configuration-memory-console">memory available to the function</a> at runtime. Increasing the function memory also increases its CPU allocation. The default value is 128 MB. The value can be any multiple of 1 MB.',
      }),
    ),
    VpcConfig: t.Optional(
      t.Object(
        {
          SubnetIds: t.Optional(t.Intersect([SubnetIdsSchema, t.Unknown()])),
          SecurityGroupIds: t.Optional(t.Intersect([SecurityGroupIdsSchema, t.Unknown()])),
        },
        {
          description:
            'The VPC security groups and subnets that are attached to a Lambda function. For more information, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/configuration-vpc.html">Configuring a Lambda function to access resources in a VPC</a>.',
        },
      ),
    ),
    Environment: t.Optional(
      t.Object(
        { Variables: t.Optional(t.Intersect([EnvironmentVariablesSchema, t.Unknown()])) },
        {
          description:
            "A function's environment variable settings. You can use environment variables to adjust your function's behavior without updating code. An environment variable is a pair of strings that are stored in a function's version-specific configuration.",
        },
      ),
    ),
    Runtime: t.Optional(
      t.UnionEnum(
        [
          'nodejs',
          'nodejs4.3',
          'nodejs6.10',
          'nodejs8.10',
          'nodejs10.x',
          'nodejs12.x',
          'nodejs14.x',
          'nodejs16.x',
          'java8',
          'java8.al2',
          'java11',
          'python2.7',
          'python3.6',
          'python3.7',
          'python3.8',
          'python3.9',
          'dotnetcore1.0',
          'dotnetcore2.0',
          'dotnetcore2.1',
          'dotnetcore3.1',
          'dotnet6',
          'nodejs4.3-edge',
          'go1.x',
          'ruby2.5',
          'ruby2.7',
          'provided',
          'provided.al2',
          'nodejs18.x',
          'python3.10',
          'java17',
          'ruby3.2',
          'python3.11',
        ],
        {
          description:
            '<p>The identifier of the function\'s <a href="https://docs.aws.amazon.com/lambda/latest/dg/lambda-runtimes.html">runtime</a>. Runtime is required if the deployment package is a .zip file archive.</p> <p>The following list includes deprecated runtimes. For more information, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/lambda-runtimes.html#runtime-support-policy">Runtime deprecation policy</a>.</p>',
          default: undefined,
        },
      ),
    ),
    DeadLetterConfig: t.Optional(
      t.Object(
        { TargetArn: t.Optional(t.Intersect([ResourceArnSchema, t.Unknown()])) },
        {
          description:
            'The <a href="https://docs.aws.amazon.com/lambda/latest/dg/invocation-async.html#dlq">dead-letter queue</a> for failed asynchronous invocations.',
        },
      ),
    ),
    KMSKeyArn: t.Optional(
      t.String({
        pattern: '(arn:(aws[a-zA-Z-]*)?:[a-z0-9-.]+:.*)|()',
        description:
          "The ARN of the Key Management Service (KMS) customer managed key that's used to encrypt your function's <a href=\"https://docs.aws.amazon.com/lambda/latest/dg/configuration-envvars.html#configuration-envvars-encryption\">environment variables</a>. When <a href=\"https://docs.aws.amazon.com/lambda/latest/dg/snapstart-security.html\">Lambda SnapStart</a> is activated, Lambda also uses this key is to encrypt your function's snapshot. If you deploy your function using a container image, Lambda also uses this key to encrypt your function when it's deployed. Note that this is not the same key that's used to protect your container image in the Amazon Elastic Container Registry (Amazon ECR). If you don't provide a customer managed key, Lambda uses a default service key.",
      }),
    ),
    TracingConfig: t.Optional(
      t.Object(
        { Mode: t.Optional(t.Intersect([TracingModeSchema, t.Unknown()])) },
        {
          description:
            'The function\'s <a href="https://docs.aws.amazon.com/lambda/latest/dg/services-xray.html">X-Ray</a> tracing configuration. To sample and record incoming requests, set <code>Mode</code> to <code>Active</code>.',
        },
      ),
    ),
    RevisionId: t.Optional(
      t.String({
        description:
          "Update the function only if the revision ID matches the ID that's specified. Use this option to avoid modifying a function that has changed since you last read it.",
      }),
    ),
    Layers: t.Optional(
      t.Array(LayerVersionArnSchema, {
        description:
          'A list of <a href="https://docs.aws.amazon.com/lambda/latest/dg/configuration-layers.html">function layers</a> to add to the function\'s execution environment. Specify each layer by its ARN, including the version.',
      }),
    ),
    FileSystemConfigs: t.Optional(
      t.Array(FileSystemConfigSchema, {
        maxItems: 1,
        description: 'Connection settings for an Amazon EFS file system.',
      }),
    ),
    ImageConfig: t.Optional(
      t.Object(
        {
          EntryPoint: t.Optional(t.Intersect([StringListSchema, t.Unknown()])),
          Command: t.Optional(t.Intersect([StringListSchema, t.Unknown()])),
          WorkingDirectory: t.Optional(t.Intersect([WorkingDirectorySchema, t.Unknown()])),
        },
        {
          description:
            'Configuration values that override the container image Dockerfile settings. For more information, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/images-create.html#images-parms">Container image settings</a>.',
        },
      ),
    ),
    EphemeralStorage: t.Optional(
      t.Object(
        { Size: t.Optional(t.Intersect([EphemeralStorageSizeSchema, t.Unknown()])) },
        {
          description:
            "The size of the function's <code>/tmp</code> directory in MB. The default value is 512, but it can be any whole number between 512 and 10,240 MB.",
        },
      ),
    ),
    SnapStart: t.Optional(
      t.Object(
        { ApplyOn: t.Optional(t.Intersect([SnapStartApplyOnSchema, t.Unknown()])) },
        {
          description:
            'The function\'s <a href="https://docs.aws.amazon.com/lambda/latest/dg/snapstart.html">Lambda SnapStart</a> setting. Set <code>ApplyOn</code> to <code>PublishedVersions</code> to create a snapshot of the initialized execution environment when you publish a function version.',
        },
      ),
    ),
  }),
  InvokeParams: t.Object({
    FunctionName: t.String({
      pattern:
        '(arn:(aws[a-zA-Z-]*)?:lambda:)?([a-z]{2}(-gov)?-[a-z]+-\\d{1}:)?(\\d{12}:)?(function:)?([a-zA-Z0-9-_\\.]+)(:(\\$LATEST|[a-zA-Z0-9-_]+))?',
      minLength: 1,
      maxLength: 170,
    }),
  }),
  InvokeQuery: t.Object({
    Qualifier: t.Optional(
      t.String({ pattern: '(|[a-zA-Z0-9$_-]+)', minLength: 1, maxLength: 128 }),
    ),
  }),
  InvokeHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-invocation-type': t.Optional(
      t.UnionEnum(['Event', 'RequestResponse', 'DryRun'], { default: undefined }),
    ),
    'x-amz-log-type': t.Optional(t.UnionEnum(['None', 'Tail'], { default: undefined })),
    'x-amz-client-context': t.Optional(t.String()),
  }),
  InvokeBody: t.Object({
    Payload: t.Optional(
      t.String({
        description:
          '<p>The JSON that you want to provide to your Lambda function as input.</p> <p>You can enter the JSON directly. For example, <code>--payload \'{ "key": "value" }\'</code>. You can also specify a file path. For example, <code>--payload file://payload.json</code>.</p>',
      }),
    ),
  }),
  ListFunctionsQuery: t.Object({
    MasterRegion: t.Optional(t.String({ pattern: 'ALL|[a-z]{2}(-gov)?-[a-z]+-\\d{1}' })),
    FunctionVersion: t.Optional(t.Literal('ALL')),
    Marker: t.Optional(t.String()),
    MaxItems: t.Optional(t.Integer({ minimum: 1, maximum: 10000 })),
  }),
  ListFunctionsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ListVersionsByFunctionParams: t.Object({
    FunctionName: t.String({
      pattern:
        '(arn:(aws[a-zA-Z-]*)?:lambda:)?([a-z]{2}(-gov)?-[a-z]+-\\d{1}:)?(\\d{12}:)?(function:)?([a-zA-Z0-9-_\\.]+)(:(\\$LATEST|[a-zA-Z0-9-_]+))?',
      minLength: 1,
      maxLength: 170,
    }),
  }),
  ListVersionsByFunctionQuery: t.Object({
    Marker: t.Optional(t.String()),
    MaxItems: t.Optional(t.Integer({ minimum: 1, maximum: 10000 })),
  }),
  ListVersionsByFunctionHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  PublishVersionParams: t.Object({
    FunctionName: t.String({
      pattern:
        '(arn:(aws[a-zA-Z-]*)?:lambda:)?([a-z]{2}(-gov)?-[a-z]+-\\d{1}:)?(\\d{12}:)?(function:)?([a-zA-Z0-9-_]+)(:(\\$LATEST|[a-zA-Z0-9-_]+))?',
      minLength: 1,
      maxLength: 140,
    }),
  }),
  PublishVersionHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  PublishVersionBody: t.Object({
    CodeSha256: t.Optional(
      t.String({
        description:
          "Only publish a version if the hash value matches the value that's specified. Use this option to avoid publishing a version if the function code has changed since you last updated it. You can get the hash for the version that you uploaded from the output of <a>UpdateFunctionCode</a>.",
      }),
    ),
    Description: t.Optional(
      t.String({
        minLength: 0,
        maxLength: 256,
        description:
          'A description for the version to override the description in the function configuration.',
      }),
    ),
    RevisionId: t.Optional(
      t.String({
        description:
          "Only update the function if the revision ID matches the ID that's specified. Use this option to avoid publishing a version if the function configuration has changed since you last updated it.",
      }),
    ),
  }),
  RemovePermissionParams: t.Object({
    FunctionName: t.String({
      pattern:
        '(arn:(aws[a-zA-Z-]*)?:lambda:)?([a-z]{2}(-gov)?-[a-z]+-\\d{1}:)?(\\d{12}:)?(function:)?([a-zA-Z0-9-_]+)(:(\\$LATEST|[a-zA-Z0-9-_]+))?',
      minLength: 1,
      maxLength: 140,
    }),
    StatementId: t.String({ pattern: '([a-zA-Z0-9-_.]+)', minLength: 1, maxLength: 100 }),
  }),
  RemovePermissionQuery: t.Object({
    Qualifier: t.Optional(
      t.String({ pattern: '(|[a-zA-Z0-9$_-]+)', minLength: 1, maxLength: 128 }),
    ),
    RevisionId: t.Optional(t.String()),
  }),
  RemovePermissionHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateFunctionCodeParams: t.Object({
    FunctionName: t.String({
      pattern:
        '(arn:(aws[a-zA-Z-]*)?:lambda:)?([a-z]{2}(-gov)?-[a-z]+-\\d{1}:)?(\\d{12}:)?(function:)?([a-zA-Z0-9-_]+)(:(\\$LATEST|[a-zA-Z0-9-_]+))?',
      minLength: 1,
      maxLength: 140,
    }),
  }),
  UpdateFunctionCodeHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateFunctionCodeBody: t.Object({
    ZipFile: t.Optional(
      t.String({
        description:
          'The base64-encoded contents of the deployment package. Amazon Web Services SDK and CLI clients handle the encoding for you. Use only with a function defined with a .zip file archive deployment package.',
      }),
    ),
    S3Bucket: t.Optional(
      t.String({
        pattern: '^[0-9A-Za-z\\.\\-_]*(?<!\\.)$',
        minLength: 3,
        maxLength: 63,
        description:
          'An Amazon S3 bucket in the same Amazon Web Services Region as your function. The bucket can be in a different Amazon Web Services account. Use only with a function defined with a .zip file archive deployment package.',
      }),
    ),
    S3Key: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 1024,
        description:
          'The Amazon S3 key of the deployment package. Use only with a function defined with a .zip file archive deployment package.',
      }),
    ),
    S3ObjectVersion: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 1024,
        description: 'For versioned objects, the version of the deployment package object to use.',
      }),
    ),
    ImageUri: t.Optional(
      t.String({
        description:
          'URI of a container image in the Amazon ECR registry. Do not use for a function defined with a .zip file archive.',
      }),
    ),
    Publish: t.Optional(
      t.Boolean({
        description:
          'Set to true to publish a new version of the function after updating the code. This has the same effect as calling <a>PublishVersion</a> separately.',
      }),
    ),
    DryRun: t.Optional(
      t.Boolean({
        description:
          'Set to true to validate the request parameters and access permissions without modifying the function code.',
      }),
    ),
    RevisionId: t.Optional(
      t.String({
        description:
          "Update the function only if the revision ID matches the ID that's specified. Use this option to avoid modifying a function that has changed since you last read it.",
      }),
    ),
    Architectures: t.Optional(
      t.Array(ArchitectureSchema, {
        minItems: 1,
        maxItems: 1,
        description:
          'The instruction set architecture that the function supports. Enter a string array with one of the valid values (arm64 or x86_64). The default value is <code>x86_64</code>.',
      }),
    ),
  }),
} as const

export type _20150331Model = {
  [k in keyof typeof _20150331Model]: UnwrapSchema<(typeof _20150331Model)[k]>
}
