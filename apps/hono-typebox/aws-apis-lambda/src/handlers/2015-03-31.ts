import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  AdditionalVersionWeightsSchema,
  FilterListSchema,
  OnSuccessSchema,
  OnFailureSchema,
  TopicSchema,
  QueueSchema,
  SourceAccessConfigurationSchema,
  EndpointsSchema,
  FunctionResponseTypeSchema,
  URISchema,
  MaximumConcurrencySchema,
  DatabaseNameSchema,
  CollectionNameSchema,
  FullDocumentSchema,
  BlobSchema,
  S3BucketSchema,
  S3KeySchema,
  S3ObjectVersionSchema,
  StringSchema,
  SubnetIdsSchema,
  SecurityGroupIdsSchema,
  ResourceArnSchema,
  EnvironmentVariablesSchema,
  TracingModeSchema,
  TagValueSchema,
  LayerVersionArnSchema,
  FileSystemConfigSchema,
  StringListSchema,
  WorkingDirectorySchema,
  ArchitectureSchema,
  EphemeralStorageSizeSchema,
  SnapStartApplyOnSchema,
} from '../components'

export const _20150331Handler = new Hono()
  .get(
    '/2015-03-31/functions/:FunctionName/policy',
    tbValidator(
      'param',
      Type.Object({
        FunctionName: Type.String({
          pattern:
            '(arn:(aws[a-zA-Z-]*)?:lambda:)?([a-z]{2}(-gov)?-[a-z]+-\\d{1}:)?(\\d{12}:)?(function:)?([a-zA-Z0-9-_\\.]+)(:(\\$LATEST|[a-zA-Z0-9-_]+))?',
          minLength: 1,
          maxLength: 170,
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        Qualifier: Type.Optional(
          Type.String({ pattern: '(|[a-zA-Z0-9$_-]+)', minLength: 1, maxLength: 128 }),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2015-03-31/functions/:FunctionName/policy',
    tbValidator(
      'param',
      Type.Object({
        FunctionName: Type.String({
          pattern:
            '(arn:(aws[a-zA-Z-]*)?:lambda:)?([a-z]{2}(-gov)?-[a-z]+-\\d{1}:)?(\\d{12}:)?(function:)?([a-zA-Z0-9-_]+)(:(\\$LATEST|[a-zA-Z0-9-_]+))?',
          minLength: 1,
          maxLength: 140,
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        Qualifier: Type.Optional(
          Type.String({ pattern: '(|[a-zA-Z0-9$_-]+)', minLength: 1, maxLength: 128 }),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        StatementId: Type.String({
          pattern: '([a-zA-Z0-9-_]+)',
          minLength: 1,
          maxLength: 100,
          description:
            'A statement identifier that differentiates the statement from others in the same policy.',
        }),
        Action: Type.String({
          pattern: '(lambda:[*]|lambda:[a-zA-Z]+|[*])',
          description:
            'The action that the principal can use on the function. For example, <code>lambda:InvokeFunction</code> or <code>lambda:GetFunction</code>.',
        }),
        Principal: Type.String({
          pattern: '[^\\s]+',
          description:
            'The Amazon Web Service or Amazon Web Services account that invokes the function. If you specify a service, use <code>SourceArn</code> or <code>SourceAccount</code> to limit who can invoke the function through that service.',
        }),
        SourceArn: Type.Optional(
          Type.String({
            pattern:
              'arn:(aws[a-zA-Z0-9-]*):([a-zA-Z0-9\\-])+:([a-z]{2}(-gov)?-[a-z]+-\\d{1})?:(\\d{12})?:(.*)',
            description:
              '<p>For Amazon Web Services, the ARN of the Amazon Web Services resource that invokes the function. For example, an Amazon S3 bucket or Amazon SNS topic.</p> <p>Note that Lambda configures the comparison using the <code>StringLike</code> operator.</p>',
          }),
        ),
        SourceAccount: Type.Optional(
          Type.String({
            pattern: '\\d{12}',
            maxLength: 12,
            description:
              'For Amazon Web Service, the ID of the Amazon Web Services account that owns the resource. Use this together with <code>SourceArn</code> to ensure that the specified account owns the resource. It is possible for an Amazon S3 bucket to be deleted by its owner and recreated by another account.',
          }),
        ),
        EventSourceToken: Type.Optional(
          Type.String({
            pattern: '[a-zA-Z0-9._\\-]+',
            minLength: 0,
            maxLength: 256,
            description: 'For Alexa Smart Home functions, a token that the invoker must supply.',
          }),
        ),
        RevisionId: Type.Optional(
          Type.String({
            description:
              "Update the policy only if the revision ID matches the ID that's specified. Use this option to avoid modifying a policy that has changed since you last read it.",
          }),
        ),
        PrincipalOrgID: Type.Optional(
          Type.String({
            pattern: '^o-[a-z0-9]{10,32}$',
            minLength: 12,
            maxLength: 34,
            description:
              'The identifier for your organization in Organizations. Use this to grant permissions to all the Amazon Web Services accounts under this organization.',
          }),
        ),
        FunctionUrlAuthType: Type.Optional(
          Type.Union([Type.Literal('NONE'), Type.Literal('AWS_IAM')], {
            description:
              'The type of authentication that your function URL uses. Set to <code>AWS_IAM</code> if you want to restrict access to authenticated users only. Set to <code>NONE</code> if you want to bypass IAM authentication to create a public endpoint. For more information, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/urls-auth.html">Security and auth model for Lambda function URLs</a>.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2015-03-31/functions/:FunctionName/aliases',
    tbValidator(
      'param',
      Type.Object({
        FunctionName: Type.String({
          pattern:
            '(arn:(aws[a-zA-Z-]*)?:lambda:)?([a-z]{2}(-gov)?-[a-z]+-\\d{1}:)?(\\d{12}:)?(function:)?([a-zA-Z0-9-_]+)(:(\\$LATEST|[a-zA-Z0-9-_]+))?',
          minLength: 1,
          maxLength: 140,
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        FunctionVersion: Type.Optional(
          Type.String({ pattern: '(\\$LATEST|[0-9]+)', minLength: 1, maxLength: 1024 }),
        ),
        Marker: Type.Optional(Type.String()),
        MaxItems: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 10000,
              () => 'must be <= 10000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2015-03-31/functions/:FunctionName/aliases',
    tbValidator(
      'param',
      Type.Object({
        FunctionName: Type.String({
          pattern:
            '(arn:(aws[a-zA-Z-]*)?:lambda:)?([a-z]{2}(-gov)?-[a-z]+-\\d{1}:)?(\\d{12}:)?(function:)?([a-zA-Z0-9-_]+)(:(\\$LATEST|[a-zA-Z0-9-_]+))?',
          minLength: 1,
          maxLength: 140,
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        Name: Type.String({
          pattern: '(?!^[0-9]+$)([a-zA-Z0-9-_]+)',
          minLength: 1,
          maxLength: 128,
          description: 'The name of the alias.',
        }),
        FunctionVersion: Type.String({
          pattern: '(\\$LATEST|[0-9]+)',
          minLength: 1,
          maxLength: 1024,
          description: 'The function version that the alias invokes.',
        }),
        Description: Type.Optional(
          Type.String({ minLength: 0, maxLength: 256, description: 'A description of the alias.' }),
        ),
        RoutingConfig: Type.Optional(
          Type.Object(
            {
              AdditionalVersionWeights: Type.Optional(
                Type.Intersect([
                  AdditionalVersionWeightsSchema,
                  Type.Any({
                    description:
                      "The second version, and the percentage of traffic that's routed to it.",
                  }),
                ]),
              ),
            },
            {
              description:
                'The <a href="https://docs.aws.amazon.com/lambda/latest/dg/lambda-traffic-shifting-using-aliases.html">traffic-shifting</a> configuration of a Lambda function alias.',
            },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2015-03-31/event-source-mappings/',
    tbValidator(
      'query',
      Type.Object({
        EventSourceArn: Type.Optional(
          Type.String({
            pattern:
              'arn:(aws[a-zA-Z0-9-]*):([a-zA-Z0-9\\-])+:([a-z]{2}(-gov)?-[a-z]+-\\d{1})?:(\\d{12})?:(.*)',
          }),
        ),
        FunctionName: Type.Optional(
          Type.String({
            pattern:
              '(arn:(aws[a-zA-Z-]*)?:lambda:)?([a-z]{2}(-gov)?-[a-z]+-\\d{1}:)?(\\d{12}:)?(function:)?([a-zA-Z0-9-_]+)(:(\\$LATEST|[a-zA-Z0-9-_]+))?',
            minLength: 1,
            maxLength: 140,
          }),
        ),
        Marker: Type.Optional(Type.String()),
        MaxItems: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 10000,
              () => 'must be <= 10000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2015-03-31/event-source-mappings/',
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        EventSourceArn: Type.Optional(
          Type.String({
            pattern:
              'arn:(aws[a-zA-Z0-9-]*):([a-zA-Z0-9\\-])+:([a-z]{2}(-gov)?-[a-z]+-\\d{1})?:(\\d{12})?:(.*)',
            description:
              '<p>The Amazon Resource Name (ARN) of the event source.</p> <ul> <li> <p> <b>Amazon Kinesis</b> – The ARN of the data stream or a stream consumer.</p> </li> <li> <p> <b>Amazon DynamoDB Streams</b> – The ARN of the stream.</p> </li> <li> <p> <b>Amazon Simple Queue Service</b> – The ARN of the queue.</p> </li> <li> <p> <b>Amazon Managed Streaming for Apache Kafka</b> – The ARN of the cluster.</p> </li> <li> <p> <b>Amazon MQ</b> – The ARN of the broker.</p> </li> <li> <p> <b>Amazon DocumentDB</b> – The ARN of the DocumentDB change stream.</p> </li> </ul>',
          }),
        ),
        FunctionName: Type.String({
          pattern:
            '(arn:(aws[a-zA-Z-]*)?:lambda:)?([a-z]{2}(-gov)?-[a-z]+-\\d{1}:)?(\\d{12}:)?(function:)?([a-zA-Z0-9-_]+)(:(\\$LATEST|[a-zA-Z0-9-_]+))?',
          minLength: 1,
          maxLength: 140,
          description:
            '<p>The name of the Lambda function.</p> <p class="title"> <b>Name formats</b> </p> <ul> <li> <p> <b>Function name</b> – <code>MyFunction</code>.</p> </li> <li> <p> <b>Function ARN</b> – <code>arn:aws:lambda:us-west-2:123456789012:function:MyFunction</code>.</p> </li> <li> <p> <b>Version or Alias ARN</b> – <code>arn:aws:lambda:us-west-2:123456789012:function:MyFunction:PROD</code>.</p> </li> <li> <p> <b>Partial ARN</b> – <code>123456789012:function:MyFunction</code>.</p> </li> </ul> <p>The length constraint applies only to the full ARN. If you specify only the function name, it\'s limited to 64 characters in length.</p>',
        }),
        Enabled: Type.Optional(
          Type.Boolean({
            description:
              '<p>When true, the event source mapping is active. When false, Lambda pauses polling and invocation.</p> <p>Default: True</p>',
          }),
        ),
        BatchSize: Type.Optional(
          Type.Integer({
            minimum: 1,
            maximum: 10000,
            description:
              '<p>The maximum number of records in each batch that Lambda pulls from your stream or queue and sends to your function. Lambda passes all of the records in the batch to the function in a single call, up to the payload limit for synchronous invocation (6 MB).</p> <ul> <li> <p> <b>Amazon Kinesis</b> – Default 100. Max 10,000.</p> </li> <li> <p> <b>Amazon DynamoDB Streams</b> – Default 100. Max 10,000.</p> </li> <li> <p> <b>Amazon Simple Queue Service</b> – Default 10. For standard queues the max is 10,000. For FIFO queues the max is 10.</p> </li> <li> <p> <b>Amazon Managed Streaming for Apache Kafka</b> – Default 100. Max 10,000.</p> </li> <li> <p> <b>Self-managed Apache Kafka</b> – Default 100. Max 10,000.</p> </li> <li> <p> <b>Amazon MQ (ActiveMQ and RabbitMQ)</b> – Default 100. Max 10,000.</p> </li> <li> <p> <b>DocumentDB</b> – Default 100. Max 10,000.</p> </li> </ul>',
          }),
        ),
        FilterCriteria: Type.Optional(
          Type.Object(
            {
              Filters: Type.Optional(
                Type.Intersect([
                  FilterListSchema,
                  Type.Any({ description: ' A list of filters. ' }),
                ]),
              ),
            },
            { description: ' An object that contains the filters for an event source. ' },
          ),
        ),
        MaximumBatchingWindowInSeconds: Type.Optional(
          Type.Integer({
            minimum: 0,
            maximum: 300,
            description:
              '<p>The maximum amount of time, in seconds, that Lambda spends gathering records before invoking the function. You can configure <code>MaximumBatchingWindowInSeconds</code> to any value from 0 seconds to 300 seconds in increments of seconds.</p> <p>For streams and Amazon SQS event sources, the default batching window is 0 seconds. For Amazon MSK, Self-managed Apache Kafka, Amazon MQ, and DocumentDB event sources, the default batching window is 500 ms. Note that because you can only change <code>MaximumBatchingWindowInSeconds</code> in increments of seconds, you cannot revert back to the 500 ms default batching window after you have changed it. To restore the default batching window, you must create a new event source mapping.</p> <p>Related setting: For streams and Amazon SQS event sources, when you set <code>BatchSize</code> to a value greater than 10, you must set <code>MaximumBatchingWindowInSeconds</code> to at least 1.</p>',
          }),
        ),
        ParallelizationFactor: Type.Optional(
          Type.Integer({
            minimum: 1,
            maximum: 10,
            description:
              '(Kinesis and DynamoDB Streams only) The number of batches to process from each shard concurrently.',
          }),
        ),
        StartingPosition: Type.Optional(
          Type.Union(
            [Type.Literal('TRIM_HORIZON'), Type.Literal('LATEST'), Type.Literal('AT_TIMESTAMP')],
            {
              description:
                'The position in a stream from which to start reading. Required for Amazon Kinesis and Amazon DynamoDB Stream event sources. <code>AT_TIMESTAMP</code> is supported only for Amazon Kinesis streams, Amazon DocumentDB, Amazon MSK, and self-managed Apache Kafka.',
            },
          ),
        ),
        StartingPositionTimestamp: Type.Optional(
          Type.String({
            format: 'date-time',
            description:
              'With <code>StartingPosition</code> set to <code>AT_TIMESTAMP</code>, the time from which to start reading. <code>StartingPositionTimestamp</code> cannot be in the future.',
          }),
        ),
        DestinationConfig: Type.Optional(
          Type.Object(
            {
              OnSuccess: Type.Optional(
                Type.Intersect([
                  OnSuccessSchema,
                  Type.Any({
                    description: 'The destination configuration for successful invocations.',
                  }),
                ]),
              ),
              OnFailure: Type.Optional(
                Type.Intersect([
                  OnFailureSchema,
                  Type.Any({
                    description: 'The destination configuration for failed invocations.',
                  }),
                ]),
              ),
            },
            {
              description:
                'A configuration object that specifies the destination of an event after Lambda processes it.',
            },
          ),
        ),
        MaximumRecordAgeInSeconds: Type.Optional(
          Type.Integer({
            minimum: -1,
            maximum: 604800,
            description:
              '(Kinesis and DynamoDB Streams only) Discard records older than the specified age. The default value is infinite (-1).',
          }),
        ),
        BisectBatchOnFunctionError: Type.Optional(
          Type.Boolean({
            description:
              '(Kinesis and DynamoDB Streams only) If the function returns an error, split the batch in two and retry.',
          }),
        ),
        MaximumRetryAttempts: Type.Optional(
          Type.Integer({
            minimum: -1,
            maximum: 10000,
            description:
              '(Kinesis and DynamoDB Streams only) Discard records after the specified number of retries. The default value is infinite (-1). When set to infinite (-1), failed records are retried until the record expires.',
          }),
        ),
        TumblingWindowInSeconds: Type.Optional(
          Type.Integer({
            minimum: 0,
            maximum: 900,
            description:
              '(Kinesis and DynamoDB Streams only) The duration in seconds of a processing window for DynamoDB and Kinesis Streams event sources. A value of 0 seconds indicates no tumbling window.',
          }),
        ),
        Topics: Type.Optional(
          Type.Array(TopicSchema, {
            minItems: 1,
            maxItems: 1,
            description: 'The name of the Kafka topic.',
          }),
        ),
        Queues: Type.Optional(
          Type.Array(QueueSchema, {
            minItems: 1,
            maxItems: 1,
            description: ' (MQ) The name of the Amazon MQ broker destination queue to consume. ',
          }),
        ),
        SourceAccessConfigurations: Type.Optional(
          Type.Array(SourceAccessConfigurationSchema, {
            minItems: 0,
            maxItems: 22,
            description:
              'An array of authentication protocols or VPC components required to secure your event source.',
          }),
        ),
        SelfManagedEventSource: Type.Optional(
          Type.Object(
            {
              Endpoints: Type.Optional(
                Type.Intersect([
                  EndpointsSchema,
                  Type.Any({
                    description:
                      'The list of bootstrap servers for your Kafka brokers in the following format: <code>"KAFKA_BOOTSTRAP_SERVERS": ["abc.xyz.com:xxxx","abc2.xyz.com:xxxx"]</code>.',
                  }),
                ]),
              ),
            },
            { description: 'The self-managed Apache Kafka cluster for your event source.' },
          ),
        ),
        FunctionResponseTypes: Type.Optional(
          Type.Array(FunctionResponseTypeSchema, {
            minItems: 0,
            maxItems: 1,
            description:
              '(Kinesis, DynamoDB Streams, and Amazon SQS) A list of current response type enums applied to the event source mapping.',
          }),
        ),
        AmazonManagedKafkaEventSourceConfig: Type.Optional(
          Type.Object(
            {
              ConsumerGroupId: Type.Optional(
                Type.Intersect([
                  URISchema,
                  Type.Any({
                    description:
                      'The identifier for the Kafka consumer group to join. The consumer group ID must be unique among all your Kafka event sources. After creating a Kafka event source mapping with the consumer group ID specified, you cannot update this value. For more information, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/with-msk.html#services-msk-consumer-group-id">Customizable consumer group ID</a>.',
                  }),
                ]),
              ),
            },
            {
              description:
                'Specific configuration settings for an Amazon Managed Streaming for Apache Kafka (Amazon MSK) event source.',
            },
          ),
        ),
        SelfManagedKafkaEventSourceConfig: Type.Optional(
          Type.Object(
            {
              ConsumerGroupId: Type.Optional(
                Type.Intersect([
                  URISchema,
                  Type.Any({
                    description:
                      'The identifier for the Kafka consumer group to join. The consumer group ID must be unique among all your Kafka event sources. After creating a Kafka event source mapping with the consumer group ID specified, you cannot update this value. For more information, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/with-msk.html#services-msk-consumer-group-id">Customizable consumer group ID</a>.',
                  }),
                ]),
              ),
            },
            {
              description:
                'Specific configuration settings for a self-managed Apache Kafka event source.',
            },
          ),
        ),
        ScalingConfig: Type.Optional(
          Type.Object(
            {
              MaximumConcurrency: Type.Optional(
                Type.Intersect([
                  MaximumConcurrencySchema,
                  Type.Any({
                    description:
                      'Limits the number of concurrent instances that the Amazon SQS event source can invoke.',
                  }),
                ]),
              ),
            },
            {
              description:
                '(Amazon SQS only) The scaling configuration for the event source. To remove the configuration, pass an empty value.',
            },
          ),
        ),
        DocumentDBEventSourceConfig: Type.Optional(
          Type.Object(
            {
              DatabaseName: Type.Optional(
                Type.Intersect([
                  DatabaseNameSchema,
                  Type.Any({
                    description:
                      ' The name of the database to consume within the DocumentDB cluster. ',
                  }),
                ]),
              ),
              CollectionName: Type.Optional(
                Type.Intersect([
                  CollectionNameSchema,
                  Type.Any({
                    description:
                      ' The name of the collection to consume within the database. If you do not specify a collection, Lambda consumes all collections. ',
                  }),
                ]),
              ),
              FullDocument: Type.Optional(
                Type.Intersect([
                  FullDocumentSchema,
                  Type.Any({
                    description:
                      ' Determines what DocumentDB sends to your event stream during document update operations. If set to UpdateLookup, DocumentDB sends a delta describing the changes, along with a copy of the entire document. Otherwise, DocumentDB sends only a partial document that contains the changes. ',
                  }),
                ]),
              ),
            },
            { description: ' Specific configuration settings for a DocumentDB event source. ' },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2015-03-31/functions',
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        FunctionName: Type.String({
          pattern:
            '(arn:(aws[a-zA-Z-]*)?:lambda:)?([a-z]{2}(-gov)?-[a-z]+-\\d{1}:)?(\\d{12}:)?(function:)?([a-zA-Z0-9-_]+)(:(\\$LATEST|[a-zA-Z0-9-_]+))?',
          minLength: 1,
          maxLength: 140,
          description:
            '<p>The name of the Lambda function.</p> <p class="title"> <b>Name formats</b> </p> <ul> <li> <p> <b>Function name</b> – <code>my-function</code>.</p> </li> <li> <p> <b>Function ARN</b> – <code>arn:aws:lambda:us-west-2:123456789012:function:my-function</code>.</p> </li> <li> <p> <b>Partial ARN</b> – <code>123456789012:function:my-function</code>.</p> </li> </ul> <p>The length constraint applies only to the full ARN. If you specify only the function name, it is limited to 64 characters in length.</p>',
        }),
        Runtime: Type.Optional(
          Type.Union(
            [
              Type.Literal('nodejs'),
              Type.Literal('nodejs4.3'),
              Type.Literal('nodejs6.10'),
              Type.Literal('nodejs8.10'),
              Type.Literal('nodejs10.x'),
              Type.Literal('nodejs12.x'),
              Type.Literal('nodejs14.x'),
              Type.Literal('nodejs16.x'),
              Type.Literal('java8'),
              Type.Literal('java8.al2'),
              Type.Literal('java11'),
              Type.Literal('python2.7'),
              Type.Literal('python3.6'),
              Type.Literal('python3.7'),
              Type.Literal('python3.8'),
              Type.Literal('python3.9'),
              Type.Literal('dotnetcore1.0'),
              Type.Literal('dotnetcore2.0'),
              Type.Literal('dotnetcore2.1'),
              Type.Literal('dotnetcore3.1'),
              Type.Literal('dotnet6'),
              Type.Literal('nodejs4.3-edge'),
              Type.Literal('go1.x'),
              Type.Literal('ruby2.5'),
              Type.Literal('ruby2.7'),
              Type.Literal('provided'),
              Type.Literal('provided.al2'),
              Type.Literal('nodejs18.x'),
              Type.Literal('python3.10'),
              Type.Literal('java17'),
              Type.Literal('ruby3.2'),
              Type.Literal('python3.11'),
            ],
            {
              description:
                '<p>The identifier of the function\'s <a href="https://docs.aws.amazon.com/lambda/latest/dg/lambda-runtimes.html">runtime</a>. Runtime is required if the deployment package is a .zip file archive.</p> <p>The following list includes deprecated runtimes. For more information, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/lambda-runtimes.html#runtime-support-policy">Runtime deprecation policy</a>.</p>',
            },
          ),
        ),
        Role: Type.String({
          pattern: 'arn:(aws[a-zA-Z-]*)?:iam::\\d{12}:role/?[a-zA-Z_0-9+=,.@\\-_/]+',
          description: "The Amazon Resource Name (ARN) of the function's execution role.",
        }),
        Handler: Type.Optional(
          Type.String({
            pattern: '[^\\s]+',
            maxLength: 128,
            description:
              'The name of the method within your code that Lambda calls to run your function. Handler is required if the deployment package is a .zip file archive. The format includes the file name. It can also include namespaces and other qualifiers, depending on the runtime. For more information, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/foundation-progmodel.html">Lambda programming model</a>.',
          }),
        ),
        Code: Type.Object(
          {
            ZipFile: Type.Optional(
              Type.Intersect([
                BlobSchema,
                Type.Any({
                  description:
                    'The base64-encoded contents of the deployment package. Amazon Web Services SDK and CLI clients handle the encoding for you.',
                }),
              ]),
            ),
            S3Bucket: Type.Optional(
              Type.Intersect([
                S3BucketSchema,
                Type.Any({
                  description:
                    'An Amazon S3 bucket in the same Amazon Web Services Region as your function. The bucket can be in a different Amazon Web Services account.',
                }),
              ]),
            ),
            S3Key: Type.Optional(
              Type.Intersect([
                S3KeySchema,
                Type.Any({ description: 'The Amazon S3 key of the deployment package.' }),
              ]),
            ),
            S3ObjectVersion: Type.Optional(
              Type.Intersect([
                S3ObjectVersionSchema,
                Type.Any({
                  description:
                    'For versioned objects, the version of the deployment package object to use.',
                }),
              ]),
            ),
            ImageUri: Type.Optional(
              Type.Intersect([
                StringSchema,
                Type.Any({
                  description:
                    'URI of a <a href="https://docs.aws.amazon.com/lambda/latest/dg/lambda-images.html">container image</a> in the Amazon ECR registry.',
                }),
              ]),
            ),
          },
          {
            description:
              'The code for the Lambda function. You can either specify an object in Amazon S3, upload a .zip file archive deployment package directly, or specify the URI of a container image.',
          },
        ),
        Description: Type.Optional(
          Type.String({
            minLength: 0,
            maxLength: 256,
            description: 'A description of the function.',
          }),
        ),
        Timeout: Type.Optional(
          Type.Integer({
            minimum: 1,
            description:
              'The amount of time (in seconds) that Lambda allows a function to run before stopping it. The default is 3 seconds. The maximum allowed value is 900 seconds. For more information, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/runtimes-context.html">Lambda execution environment</a>.',
          }),
        ),
        MemorySize: Type.Optional(
          Type.Integer({
            minimum: 128,
            maximum: 10240,
            description:
              'The amount of <a href="https://docs.aws.amazon.com/lambda/latest/dg/configuration-function-common.html#configuration-memory-console">memory available to the function</a> at runtime. Increasing the function memory also increases its CPU allocation. The default value is 128 MB. The value can be any multiple of 1 MB.',
          }),
        ),
        Publish: Type.Optional(
          Type.Boolean({
            description:
              'Set to true to publish the first version of the function during creation.',
          }),
        ),
        VpcConfig: Type.Optional(
          Type.Object(
            {
              SubnetIds: Type.Optional(
                Type.Intersect([
                  SubnetIdsSchema,
                  Type.Any({ description: 'A list of VPC subnet IDs.' }),
                ]),
              ),
              SecurityGroupIds: Type.Optional(
                Type.Intersect([
                  SecurityGroupIdsSchema,
                  Type.Any({ description: 'A list of VPC security group IDs.' }),
                ]),
              ),
            },
            {
              description:
                'The VPC security groups and subnets that are attached to a Lambda function. For more information, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/configuration-vpc.html">Configuring a Lambda function to access resources in a VPC</a>.',
            },
          ),
        ),
        PackageType: Type.Optional(
          Type.Union([Type.Literal('Zip'), Type.Literal('Image')], {
            description:
              'The type of deployment package. Set to <code>Image</code> for container image and set to <code>Zip</code> for .zip file archive.',
          }),
        ),
        DeadLetterConfig: Type.Optional(
          Type.Object(
            {
              TargetArn: Type.Optional(
                Type.Intersect([
                  ResourceArnSchema,
                  Type.Any({
                    description:
                      'The Amazon Resource Name (ARN) of an Amazon SQS queue or Amazon SNS topic.',
                  }),
                ]),
              ),
            },
            {
              description:
                'The <a href="https://docs.aws.amazon.com/lambda/latest/dg/invocation-async.html#dlq">dead-letter queue</a> for failed asynchronous invocations.',
            },
          ),
        ),
        Environment: Type.Optional(
          Type.Object(
            {
              Variables: Type.Optional(
                Type.Intersect([
                  EnvironmentVariablesSchema,
                  Type.Any({
                    description:
                      'Environment variable key-value pairs. For more information, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/configuration-envvars.html">Using Lambda environment variables</a>.',
                  }),
                ]),
              ),
            },
            {
              description:
                "A function's environment variable settings. You can use environment variables to adjust your function's behavior without updating code. An environment variable is a pair of strings that are stored in a function's version-specific configuration.",
            },
          ),
        ),
        KMSKeyArn: Type.Optional(
          Type.String({
            pattern: '(arn:(aws[a-zA-Z-]*)?:[a-z0-9-.]+:.*)|()',
            description:
              "The ARN of the Key Management Service (KMS) customer managed key that's used to encrypt your function's <a href=\"https://docs.aws.amazon.com/lambda/latest/dg/configuration-envvars.html#configuration-envvars-encryption\">environment variables</a>. When <a href=\"https://docs.aws.amazon.com/lambda/latest/dg/snapstart-security.html\">Lambda SnapStart</a> is activated, Lambda also uses this key is to encrypt your function's snapshot. If you deploy your function using a container image, Lambda also uses this key to encrypt your function when it's deployed. Note that this is not the same key that's used to protect your container image in the Amazon Elastic Container Registry (Amazon ECR). If you don't provide a customer managed key, Lambda uses a default service key.",
          }),
        ),
        TracingConfig: Type.Optional(
          Type.Object(
            {
              Mode: Type.Optional(
                Type.Intersect([TracingModeSchema, Type.Any({ description: 'The tracing mode.' })]),
              ),
            },
            {
              description:
                'The function\'s <a href="https://docs.aws.amazon.com/lambda/latest/dg/services-xray.html">X-Ray</a> tracing configuration. To sample and record incoming requests, set <code>Mode</code> to <code>Active</code>.',
            },
          ),
        ),
        Tags: Type.Optional(
          Type.Record(Type.String(), TagValueSchema, {
            description:
              'A list of <a href="https://docs.aws.amazon.com/lambda/latest/dg/tagging.html">tags</a> to apply to the function.',
          }),
        ),
        Layers: Type.Optional(
          Type.Array(LayerVersionArnSchema, {
            description:
              'A list of <a href="https://docs.aws.amazon.com/lambda/latest/dg/configuration-layers.html">function layers</a> to add to the function\'s execution environment. Specify each layer by its ARN, including the version.',
          }),
        ),
        FileSystemConfigs: Type.Optional(
          Type.Array(FileSystemConfigSchema, {
            maxItems: 1,
            description: 'Connection settings for an Amazon EFS file system.',
          }),
        ),
        ImageConfig: Type.Optional(
          Type.Object(
            {
              EntryPoint: Type.Optional(
                Type.Intersect([
                  StringListSchema,
                  Type.Any({
                    description:
                      'Specifies the entry point to their application, which is typically the location of the runtime executable.',
                  }),
                ]),
              ),
              Command: Type.Optional(
                Type.Intersect([
                  StringListSchema,
                  Type.Any({
                    description: 'Specifies parameters that you want to pass in with ENTRYPOINT.',
                  }),
                ]),
              ),
              WorkingDirectory: Type.Optional(
                Type.Intersect([
                  WorkingDirectorySchema,
                  Type.Any({ description: 'Specifies the working directory.' }),
                ]),
              ),
            },
            {
              description:
                'Configuration values that override the container image Dockerfile settings. For more information, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/images-create.html#images-parms">Container image settings</a>.',
            },
          ),
        ),
        CodeSigningConfigArn: Type.Optional(
          Type.String({
            pattern:
              'arn:(aws[a-zA-Z-]*)?:lambda:[a-z]{2}((-gov)|(-iso(b?)))?-[a-z]+-\\d{1}:\\d{12}:code-signing-config:csc-[a-z0-9]{17}',
            maxLength: 200,
            description:
              'To enable code signing for this function, specify the ARN of a code-signing configuration. A code-signing configuration includes a set of signing profiles, which define the trusted publishers for this function.',
          }),
        ),
        Architectures: Type.Optional(
          Type.Array(ArchitectureSchema, {
            minItems: 1,
            maxItems: 1,
            description:
              'The instruction set architecture that the function supports. Enter a string array with one of the valid values (arm64 or x86_64). The default value is <code>x86_64</code>.',
          }),
        ),
        EphemeralStorage: Type.Optional(
          Type.Object(
            {
              Size: Type.Optional(
                Type.Intersect([
                  EphemeralStorageSizeSchema,
                  Type.Any({
                    description: "The size of the function's <code>/tmp</code> directory.",
                  }),
                ]),
              ),
            },
            {
              description:
                "The size of the function's <code>/tmp</code> directory in MB. The default value is 512, but it can be any whole number between 512 and 10,240 MB.",
            },
          ),
        ),
        SnapStart: Type.Optional(
          Type.Object(
            {
              ApplyOn: Type.Optional(
                Type.Intersect([
                  SnapStartApplyOnSchema,
                  Type.Any({
                    description:
                      'Set to <code>PublishedVersions</code> to create a snapshot of the initialized execution environment when you publish a function version.',
                  }),
                ]),
              ),
            },
            {
              description:
                'The function\'s <a href="https://docs.aws.amazon.com/lambda/latest/dg/snapstart.html">Lambda SnapStart</a> setting. Set <code>ApplyOn</code> to <code>PublishedVersions</code> to create a snapshot of the initialized execution environment when you publish a function version.',
            },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2015-03-31/functions/:FunctionName/aliases/:Name',
    tbValidator(
      'param',
      Type.Object({
        FunctionName: Type.String({
          pattern:
            '(arn:(aws[a-zA-Z-]*)?:lambda:)?([a-z]{2}(-gov)?-[a-z]+-\\d{1}:)?(\\d{12}:)?(function:)?([a-zA-Z0-9-_]+)(:(\\$LATEST|[a-zA-Z0-9-_]+))?',
          minLength: 1,
          maxLength: 140,
        }),
        Name: Type.String({
          pattern: '(?!^[0-9]+$)([a-zA-Z0-9-_]+)',
          minLength: 1,
          maxLength: 128,
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/2015-03-31/functions/:FunctionName/aliases/:Name',
    tbValidator(
      'param',
      Type.Object({
        FunctionName: Type.String({
          pattern:
            '(arn:(aws[a-zA-Z-]*)?:lambda:)?([a-z]{2}(-gov)?-[a-z]+-\\d{1}:)?(\\d{12}:)?(function:)?([a-zA-Z0-9-_]+)(:(\\$LATEST|[a-zA-Z0-9-_]+))?',
          minLength: 1,
          maxLength: 140,
        }),
        Name: Type.String({
          pattern: '(?!^[0-9]+$)([a-zA-Z0-9-_]+)',
          minLength: 1,
          maxLength: 128,
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        FunctionVersion: Type.Optional(
          Type.String({
            pattern: '(\\$LATEST|[0-9]+)',
            minLength: 1,
            maxLength: 1024,
            description: 'The function version that the alias invokes.',
          }),
        ),
        Description: Type.Optional(
          Type.String({ minLength: 0, maxLength: 256, description: 'A description of the alias.' }),
        ),
        RoutingConfig: Type.Optional(
          Type.Object(
            {
              AdditionalVersionWeights: Type.Optional(
                Type.Intersect([
                  AdditionalVersionWeightsSchema,
                  Type.Any({
                    description:
                      "The second version, and the percentage of traffic that's routed to it.",
                  }),
                ]),
              ),
            },
            {
              description:
                'The <a href="https://docs.aws.amazon.com/lambda/latest/dg/lambda-traffic-shifting-using-aliases.html">traffic-shifting</a> configuration of a Lambda function alias.',
            },
          ),
        ),
        RevisionId: Type.Optional(
          Type.String({
            description:
              "Only update the alias if the revision ID matches the ID that's specified. Use this option to avoid modifying an alias that has changed since you last read it.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/2015-03-31/functions/:FunctionName/aliases/:Name',
    tbValidator(
      'param',
      Type.Object({
        FunctionName: Type.String({
          pattern:
            '(arn:(aws[a-zA-Z-]*)?:lambda:)?([a-z]{2}(-gov)?-[a-z]+-\\d{1}:)?(\\d{12}:)?(function:)?([a-zA-Z0-9-_]+)(:(\\$LATEST|[a-zA-Z0-9-_]+))?',
          minLength: 1,
          maxLength: 140,
        }),
        Name: Type.String({
          pattern: '(?!^[0-9]+$)([a-zA-Z0-9-_]+)',
          minLength: 1,
          maxLength: 128,
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2015-03-31/event-source-mappings/:UUID',
    tbValidator('param', Type.Object({ UUID: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/2015-03-31/event-source-mappings/:UUID',
    tbValidator('param', Type.Object({ UUID: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        FunctionName: Type.Optional(
          Type.String({
            pattern:
              '(arn:(aws[a-zA-Z-]*)?:lambda:)?([a-z]{2}(-gov)?-[a-z]+-\\d{1}:)?(\\d{12}:)?(function:)?([a-zA-Z0-9-_]+)(:(\\$LATEST|[a-zA-Z0-9-_]+))?',
            minLength: 1,
            maxLength: 140,
            description:
              '<p>The name of the Lambda function.</p> <p class="title"> <b>Name formats</b> </p> <ul> <li> <p> <b>Function name</b> – <code>MyFunction</code>.</p> </li> <li> <p> <b>Function ARN</b> – <code>arn:aws:lambda:us-west-2:123456789012:function:MyFunction</code>.</p> </li> <li> <p> <b>Version or Alias ARN</b> – <code>arn:aws:lambda:us-west-2:123456789012:function:MyFunction:PROD</code>.</p> </li> <li> <p> <b>Partial ARN</b> – <code>123456789012:function:MyFunction</code>.</p> </li> </ul> <p>The length constraint applies only to the full ARN. If you specify only the function name, it\'s limited to 64 characters in length.</p>',
          }),
        ),
        Enabled: Type.Optional(
          Type.Boolean({
            description:
              '<p>When true, the event source mapping is active. When false, Lambda pauses polling and invocation.</p> <p>Default: True</p>',
          }),
        ),
        BatchSize: Type.Optional(
          Type.Integer({
            minimum: 1,
            maximum: 10000,
            description:
              '<p>The maximum number of records in each batch that Lambda pulls from your stream or queue and sends to your function. Lambda passes all of the records in the batch to the function in a single call, up to the payload limit for synchronous invocation (6 MB).</p> <ul> <li> <p> <b>Amazon Kinesis</b> – Default 100. Max 10,000.</p> </li> <li> <p> <b>Amazon DynamoDB Streams</b> – Default 100. Max 10,000.</p> </li> <li> <p> <b>Amazon Simple Queue Service</b> – Default 10. For standard queues the max is 10,000. For FIFO queues the max is 10.</p> </li> <li> <p> <b>Amazon Managed Streaming for Apache Kafka</b> – Default 100. Max 10,000.</p> </li> <li> <p> <b>Self-managed Apache Kafka</b> – Default 100. Max 10,000.</p> </li> <li> <p> <b>Amazon MQ (ActiveMQ and RabbitMQ)</b> – Default 100. Max 10,000.</p> </li> <li> <p> <b>DocumentDB</b> – Default 100. Max 10,000.</p> </li> </ul>',
          }),
        ),
        FilterCriteria: Type.Optional(
          Type.Object(
            {
              Filters: Type.Optional(
                Type.Intersect([
                  FilterListSchema,
                  Type.Any({ description: ' A list of filters. ' }),
                ]),
              ),
            },
            { description: ' An object that contains the filters for an event source. ' },
          ),
        ),
        MaximumBatchingWindowInSeconds: Type.Optional(
          Type.Integer({
            minimum: 0,
            maximum: 300,
            description:
              '<p>The maximum amount of time, in seconds, that Lambda spends gathering records before invoking the function. You can configure <code>MaximumBatchingWindowInSeconds</code> to any value from 0 seconds to 300 seconds in increments of seconds.</p> <p>For streams and Amazon SQS event sources, the default batching window is 0 seconds. For Amazon MSK, Self-managed Apache Kafka, Amazon MQ, and DocumentDB event sources, the default batching window is 500 ms. Note that because you can only change <code>MaximumBatchingWindowInSeconds</code> in increments of seconds, you cannot revert back to the 500 ms default batching window after you have changed it. To restore the default batching window, you must create a new event source mapping.</p> <p>Related setting: For streams and Amazon SQS event sources, when you set <code>BatchSize</code> to a value greater than 10, you must set <code>MaximumBatchingWindowInSeconds</code> to at least 1.</p>',
          }),
        ),
        DestinationConfig: Type.Optional(
          Type.Object(
            {
              OnSuccess: Type.Optional(
                Type.Intersect([
                  OnSuccessSchema,
                  Type.Any({
                    description: 'The destination configuration for successful invocations.',
                  }),
                ]),
              ),
              OnFailure: Type.Optional(
                Type.Intersect([
                  OnFailureSchema,
                  Type.Any({
                    description: 'The destination configuration for failed invocations.',
                  }),
                ]),
              ),
            },
            {
              description:
                'A configuration object that specifies the destination of an event after Lambda processes it.',
            },
          ),
        ),
        MaximumRecordAgeInSeconds: Type.Optional(
          Type.Integer({
            minimum: -1,
            maximum: 604800,
            description:
              '(Kinesis and DynamoDB Streams only) Discard records older than the specified age. The default value is infinite (-1).',
          }),
        ),
        BisectBatchOnFunctionError: Type.Optional(
          Type.Boolean({
            description:
              '(Kinesis and DynamoDB Streams only) If the function returns an error, split the batch in two and retry.',
          }),
        ),
        MaximumRetryAttempts: Type.Optional(
          Type.Integer({
            minimum: -1,
            maximum: 10000,
            description:
              '(Kinesis and DynamoDB Streams only) Discard records after the specified number of retries. The default value is infinite (-1). When set to infinite (-1), failed records are retried until the record expires.',
          }),
        ),
        ParallelizationFactor: Type.Optional(
          Type.Integer({
            minimum: 1,
            maximum: 10,
            description:
              '(Kinesis and DynamoDB Streams only) The number of batches to process from each shard concurrently.',
          }),
        ),
        SourceAccessConfigurations: Type.Optional(
          Type.Array(SourceAccessConfigurationSchema, {
            minItems: 0,
            maxItems: 22,
            description:
              'An array of authentication protocols or VPC components required to secure your event source.',
          }),
        ),
        TumblingWindowInSeconds: Type.Optional(
          Type.Integer({
            minimum: 0,
            maximum: 900,
            description:
              '(Kinesis and DynamoDB Streams only) The duration in seconds of a processing window for DynamoDB and Kinesis Streams event sources. A value of 0 seconds indicates no tumbling window.',
          }),
        ),
        FunctionResponseTypes: Type.Optional(
          Type.Array(FunctionResponseTypeSchema, {
            minItems: 0,
            maxItems: 1,
            description:
              '(Kinesis, DynamoDB Streams, and Amazon SQS) A list of current response type enums applied to the event source mapping.',
          }),
        ),
        ScalingConfig: Type.Optional(
          Type.Object(
            {
              MaximumConcurrency: Type.Optional(
                Type.Intersect([
                  MaximumConcurrencySchema,
                  Type.Any({
                    description:
                      'Limits the number of concurrent instances that the Amazon SQS event source can invoke.',
                  }),
                ]),
              ),
            },
            {
              description:
                '(Amazon SQS only) The scaling configuration for the event source. To remove the configuration, pass an empty value.',
            },
          ),
        ),
        DocumentDBEventSourceConfig: Type.Optional(
          Type.Object(
            {
              DatabaseName: Type.Optional(
                Type.Intersect([
                  DatabaseNameSchema,
                  Type.Any({
                    description:
                      ' The name of the database to consume within the DocumentDB cluster. ',
                  }),
                ]),
              ),
              CollectionName: Type.Optional(
                Type.Intersect([
                  CollectionNameSchema,
                  Type.Any({
                    description:
                      ' The name of the collection to consume within the database. If you do not specify a collection, Lambda consumes all collections. ',
                  }),
                ]),
              ),
              FullDocument: Type.Optional(
                Type.Intersect([
                  FullDocumentSchema,
                  Type.Any({
                    description:
                      ' Determines what DocumentDB sends to your event stream during document update operations. If set to UpdateLookup, DocumentDB sends a delta describing the changes, along with a copy of the entire document. Otherwise, DocumentDB sends only a partial document that contains the changes. ',
                  }),
                ]),
              ),
            },
            { description: ' Specific configuration settings for a DocumentDB event source. ' },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/2015-03-31/event-source-mappings/:UUID',
    tbValidator('param', Type.Object({ UUID: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2015-03-31/functions/:FunctionName',
    tbValidator(
      'param',
      Type.Object({
        FunctionName: Type.String({
          pattern:
            '(arn:(aws[a-zA-Z-]*)?:lambda:)?([a-z]{2}(-gov)?-[a-z]+-\\d{1}:)?(\\d{12}:)?(function:)?([a-zA-Z0-9-_\\.]+)(:(\\$LATEST|[a-zA-Z0-9-_]+))?',
          minLength: 1,
          maxLength: 170,
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        Qualifier: Type.Optional(
          Type.String({ pattern: '(|[a-zA-Z0-9$_-]+)', minLength: 1, maxLength: 128 }),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/2015-03-31/functions/:FunctionName',
    tbValidator(
      'param',
      Type.Object({
        FunctionName: Type.String({
          pattern:
            '(arn:(aws[a-zA-Z-]*)?:lambda:)?([a-z]{2}(-gov)?-[a-z]+-\\d{1}:)?(\\d{12}:)?(function:)?([a-zA-Z0-9-_]+)(:(\\$LATEST|[a-zA-Z0-9-_]+))?',
          minLength: 1,
          maxLength: 140,
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        Qualifier: Type.Optional(
          Type.String({ pattern: '(|[a-zA-Z0-9$_-]+)', minLength: 1, maxLength: 128 }),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2015-03-31/functions/:FunctionName/configuration',
    tbValidator(
      'param',
      Type.Object({
        FunctionName: Type.String({
          pattern:
            '(arn:(aws[a-zA-Z-]*)?:lambda:)?([a-z]{2}(-gov)?-[a-z]+-\\d{1}:)?(\\d{12}:)?(function:)?([a-zA-Z0-9-_\\.]+)(:(\\$LATEST|[a-zA-Z0-9-_]+))?',
          minLength: 1,
          maxLength: 170,
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        Qualifier: Type.Optional(
          Type.String({ pattern: '(|[a-zA-Z0-9$_-]+)', minLength: 1, maxLength: 128 }),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/2015-03-31/functions/:FunctionName/configuration',
    tbValidator(
      'param',
      Type.Object({
        FunctionName: Type.String({
          pattern:
            '(arn:(aws[a-zA-Z-]*)?:lambda:)?([a-z]{2}(-gov)?-[a-z]+-\\d{1}:)?(\\d{12}:)?(function:)?([a-zA-Z0-9-_]+)(:(\\$LATEST|[a-zA-Z0-9-_]+))?',
          minLength: 1,
          maxLength: 140,
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        Role: Type.Optional(
          Type.String({
            pattern: 'arn:(aws[a-zA-Z-]*)?:iam::\\d{12}:role/?[a-zA-Z_0-9+=,.@\\-_/]+',
            description: "The Amazon Resource Name (ARN) of the function's execution role.",
          }),
        ),
        Handler: Type.Optional(
          Type.String({
            pattern: '[^\\s]+',
            maxLength: 128,
            description:
              'The name of the method within your code that Lambda calls to run your function. Handler is required if the deployment package is a .zip file archive. The format includes the file name. It can also include namespaces and other qualifiers, depending on the runtime. For more information, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/foundation-progmodel.html">Lambda programming model</a>.',
          }),
        ),
        Description: Type.Optional(
          Type.String({
            minLength: 0,
            maxLength: 256,
            description: 'A description of the function.',
          }),
        ),
        Timeout: Type.Optional(
          Type.Integer({
            minimum: 1,
            description:
              'The amount of time (in seconds) that Lambda allows a function to run before stopping it. The default is 3 seconds. The maximum allowed value is 900 seconds. For more information, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/runtimes-context.html">Lambda execution environment</a>.',
          }),
        ),
        MemorySize: Type.Optional(
          Type.Integer({
            minimum: 128,
            maximum: 10240,
            description:
              'The amount of <a href="https://docs.aws.amazon.com/lambda/latest/dg/configuration-function-common.html#configuration-memory-console">memory available to the function</a> at runtime. Increasing the function memory also increases its CPU allocation. The default value is 128 MB. The value can be any multiple of 1 MB.',
          }),
        ),
        VpcConfig: Type.Optional(
          Type.Object(
            {
              SubnetIds: Type.Optional(
                Type.Intersect([
                  SubnetIdsSchema,
                  Type.Any({ description: 'A list of VPC subnet IDs.' }),
                ]),
              ),
              SecurityGroupIds: Type.Optional(
                Type.Intersect([
                  SecurityGroupIdsSchema,
                  Type.Any({ description: 'A list of VPC security group IDs.' }),
                ]),
              ),
            },
            {
              description:
                'The VPC security groups and subnets that are attached to a Lambda function. For more information, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/configuration-vpc.html">Configuring a Lambda function to access resources in a VPC</a>.',
            },
          ),
        ),
        Environment: Type.Optional(
          Type.Object(
            {
              Variables: Type.Optional(
                Type.Intersect([
                  EnvironmentVariablesSchema,
                  Type.Any({
                    description:
                      'Environment variable key-value pairs. For more information, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/configuration-envvars.html">Using Lambda environment variables</a>.',
                  }),
                ]),
              ),
            },
            {
              description:
                "A function's environment variable settings. You can use environment variables to adjust your function's behavior without updating code. An environment variable is a pair of strings that are stored in a function's version-specific configuration.",
            },
          ),
        ),
        Runtime: Type.Optional(
          Type.Union(
            [
              Type.Literal('nodejs'),
              Type.Literal('nodejs4.3'),
              Type.Literal('nodejs6.10'),
              Type.Literal('nodejs8.10'),
              Type.Literal('nodejs10.x'),
              Type.Literal('nodejs12.x'),
              Type.Literal('nodejs14.x'),
              Type.Literal('nodejs16.x'),
              Type.Literal('java8'),
              Type.Literal('java8.al2'),
              Type.Literal('java11'),
              Type.Literal('python2.7'),
              Type.Literal('python3.6'),
              Type.Literal('python3.7'),
              Type.Literal('python3.8'),
              Type.Literal('python3.9'),
              Type.Literal('dotnetcore1.0'),
              Type.Literal('dotnetcore2.0'),
              Type.Literal('dotnetcore2.1'),
              Type.Literal('dotnetcore3.1'),
              Type.Literal('dotnet6'),
              Type.Literal('nodejs4.3-edge'),
              Type.Literal('go1.x'),
              Type.Literal('ruby2.5'),
              Type.Literal('ruby2.7'),
              Type.Literal('provided'),
              Type.Literal('provided.al2'),
              Type.Literal('nodejs18.x'),
              Type.Literal('python3.10'),
              Type.Literal('java17'),
              Type.Literal('ruby3.2'),
              Type.Literal('python3.11'),
            ],
            {
              description:
                '<p>The identifier of the function\'s <a href="https://docs.aws.amazon.com/lambda/latest/dg/lambda-runtimes.html">runtime</a>. Runtime is required if the deployment package is a .zip file archive.</p> <p>The following list includes deprecated runtimes. For more information, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/lambda-runtimes.html#runtime-support-policy">Runtime deprecation policy</a>.</p>',
            },
          ),
        ),
        DeadLetterConfig: Type.Optional(
          Type.Object(
            {
              TargetArn: Type.Optional(
                Type.Intersect([
                  ResourceArnSchema,
                  Type.Any({
                    description:
                      'The Amazon Resource Name (ARN) of an Amazon SQS queue or Amazon SNS topic.',
                  }),
                ]),
              ),
            },
            {
              description:
                'The <a href="https://docs.aws.amazon.com/lambda/latest/dg/invocation-async.html#dlq">dead-letter queue</a> for failed asynchronous invocations.',
            },
          ),
        ),
        KMSKeyArn: Type.Optional(
          Type.String({
            pattern: '(arn:(aws[a-zA-Z-]*)?:[a-z0-9-.]+:.*)|()',
            description:
              "The ARN of the Key Management Service (KMS) customer managed key that's used to encrypt your function's <a href=\"https://docs.aws.amazon.com/lambda/latest/dg/configuration-envvars.html#configuration-envvars-encryption\">environment variables</a>. When <a href=\"https://docs.aws.amazon.com/lambda/latest/dg/snapstart-security.html\">Lambda SnapStart</a> is activated, Lambda also uses this key is to encrypt your function's snapshot. If you deploy your function using a container image, Lambda also uses this key to encrypt your function when it's deployed. Note that this is not the same key that's used to protect your container image in the Amazon Elastic Container Registry (Amazon ECR). If you don't provide a customer managed key, Lambda uses a default service key.",
          }),
        ),
        TracingConfig: Type.Optional(
          Type.Object(
            {
              Mode: Type.Optional(
                Type.Intersect([TracingModeSchema, Type.Any({ description: 'The tracing mode.' })]),
              ),
            },
            {
              description:
                'The function\'s <a href="https://docs.aws.amazon.com/lambda/latest/dg/services-xray.html">X-Ray</a> tracing configuration. To sample and record incoming requests, set <code>Mode</code> to <code>Active</code>.',
            },
          ),
        ),
        RevisionId: Type.Optional(
          Type.String({
            description:
              "Update the function only if the revision ID matches the ID that's specified. Use this option to avoid modifying a function that has changed since you last read it.",
          }),
        ),
        Layers: Type.Optional(
          Type.Array(LayerVersionArnSchema, {
            description:
              'A list of <a href="https://docs.aws.amazon.com/lambda/latest/dg/configuration-layers.html">function layers</a> to add to the function\'s execution environment. Specify each layer by its ARN, including the version.',
          }),
        ),
        FileSystemConfigs: Type.Optional(
          Type.Array(FileSystemConfigSchema, {
            maxItems: 1,
            description: 'Connection settings for an Amazon EFS file system.',
          }),
        ),
        ImageConfig: Type.Optional(
          Type.Object(
            {
              EntryPoint: Type.Optional(
                Type.Intersect([
                  StringListSchema,
                  Type.Any({
                    description:
                      'Specifies the entry point to their application, which is typically the location of the runtime executable.',
                  }),
                ]),
              ),
              Command: Type.Optional(
                Type.Intersect([
                  StringListSchema,
                  Type.Any({
                    description: 'Specifies parameters that you want to pass in with ENTRYPOINT.',
                  }),
                ]),
              ),
              WorkingDirectory: Type.Optional(
                Type.Intersect([
                  WorkingDirectorySchema,
                  Type.Any({ description: 'Specifies the working directory.' }),
                ]),
              ),
            },
            {
              description:
                'Configuration values that override the container image Dockerfile settings. For more information, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/images-create.html#images-parms">Container image settings</a>.',
            },
          ),
        ),
        EphemeralStorage: Type.Optional(
          Type.Object(
            {
              Size: Type.Optional(
                Type.Intersect([
                  EphemeralStorageSizeSchema,
                  Type.Any({
                    description: "The size of the function's <code>/tmp</code> directory.",
                  }),
                ]),
              ),
            },
            {
              description:
                "The size of the function's <code>/tmp</code> directory in MB. The default value is 512, but it can be any whole number between 512 and 10,240 MB.",
            },
          ),
        ),
        SnapStart: Type.Optional(
          Type.Object(
            {
              ApplyOn: Type.Optional(
                Type.Intersect([
                  SnapStartApplyOnSchema,
                  Type.Any({
                    description:
                      'Set to <code>PublishedVersions</code> to create a snapshot of the initialized execution environment when you publish a function version.',
                  }),
                ]),
              ),
            },
            {
              description:
                'The function\'s <a href="https://docs.aws.amazon.com/lambda/latest/dg/snapstart.html">Lambda SnapStart</a> setting. Set <code>ApplyOn</code> to <code>PublishedVersions</code> to create a snapshot of the initialized execution environment when you publish a function version.',
            },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2015-03-31/functions/:FunctionName/invocations',
    tbValidator(
      'param',
      Type.Object({
        FunctionName: Type.String({
          pattern:
            '(arn:(aws[a-zA-Z-]*)?:lambda:)?([a-z]{2}(-gov)?-[a-z]+-\\d{1}:)?(\\d{12}:)?(function:)?([a-zA-Z0-9-_\\.]+)(:(\\$LATEST|[a-zA-Z0-9-_]+))?',
          minLength: 1,
          maxLength: 170,
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        Qualifier: Type.Optional(
          Type.String({ pattern: '(|[a-zA-Z0-9$_-]+)', minLength: 1, maxLength: 128 }),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
        'x-amz-invocation-type': Type.Optional(
          Type.Union([
            Type.Literal('Event'),
            Type.Literal('RequestResponse'),
            Type.Literal('DryRun'),
          ]),
        ),
        'x-amz-log-type': Type.Optional(Type.Union([Type.Literal('None'), Type.Literal('Tail')])),
        'x-amz-client-context': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        Payload: Type.Optional(
          Type.String({
            description:
              '<p>The JSON that you want to provide to your Lambda function as input.</p> <p>You can enter the JSON directly. For example, <code>--payload \'{ "key": "value" }\'</code>. You can also specify a file path. For example, <code>--payload file://payload.json</code>.</p>',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2015-03-31/functions/',
    tbValidator(
      'query',
      Type.Object({
        MasterRegion: Type.Optional(Type.String({ pattern: 'ALL|[a-z]{2}(-gov)?-[a-z]+-\\d{1}' })),
        FunctionVersion: Type.Optional(Type.Literal('ALL')),
        Marker: Type.Optional(Type.String()),
        MaxItems: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 10000,
              () => 'must be <= 10000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2015-03-31/functions/:FunctionName/versions',
    tbValidator(
      'param',
      Type.Object({
        FunctionName: Type.String({
          pattern:
            '(arn:(aws[a-zA-Z-]*)?:lambda:)?([a-z]{2}(-gov)?-[a-z]+-\\d{1}:)?(\\d{12}:)?(function:)?([a-zA-Z0-9-_\\.]+)(:(\\$LATEST|[a-zA-Z0-9-_]+))?',
          minLength: 1,
          maxLength: 170,
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        Marker: Type.Optional(Type.String()),
        MaxItems: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 10000,
              () => 'must be <= 10000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2015-03-31/functions/:FunctionName/versions',
    tbValidator(
      'param',
      Type.Object({
        FunctionName: Type.String({
          pattern:
            '(arn:(aws[a-zA-Z-]*)?:lambda:)?([a-z]{2}(-gov)?-[a-z]+-\\d{1}:)?(\\d{12}:)?(function:)?([a-zA-Z0-9-_]+)(:(\\$LATEST|[a-zA-Z0-9-_]+))?',
          minLength: 1,
          maxLength: 140,
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        CodeSha256: Type.Optional(
          Type.String({
            description:
              "Only publish a version if the hash value matches the value that's specified. Use this option to avoid publishing a version if the function code has changed since you last updated it. You can get the hash for the version that you uploaded from the output of <a>UpdateFunctionCode</a>.",
          }),
        ),
        Description: Type.Optional(
          Type.String({
            minLength: 0,
            maxLength: 256,
            description:
              'A description for the version to override the description in the function configuration.',
          }),
        ),
        RevisionId: Type.Optional(
          Type.String({
            description:
              "Only update the function if the revision ID matches the ID that's specified. Use this option to avoid publishing a version if the function configuration has changed since you last updated it.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/2015-03-31/functions/:FunctionName/policy/:StatementId',
    tbValidator(
      'param',
      Type.Object({
        FunctionName: Type.String({
          pattern:
            '(arn:(aws[a-zA-Z-]*)?:lambda:)?([a-z]{2}(-gov)?-[a-z]+-\\d{1}:)?(\\d{12}:)?(function:)?([a-zA-Z0-9-_]+)(:(\\$LATEST|[a-zA-Z0-9-_]+))?',
          minLength: 1,
          maxLength: 140,
        }),
        StatementId: Type.String({ pattern: '([a-zA-Z0-9-_.]+)', minLength: 1, maxLength: 100 }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        Qualifier: Type.Optional(
          Type.String({ pattern: '(|[a-zA-Z0-9$_-]+)', minLength: 1, maxLength: 128 }),
        ),
        RevisionId: Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/2015-03-31/functions/:FunctionName/code',
    tbValidator(
      'param',
      Type.Object({
        FunctionName: Type.String({
          pattern:
            '(arn:(aws[a-zA-Z-]*)?:lambda:)?([a-z]{2}(-gov)?-[a-z]+-\\d{1}:)?(\\d{12}:)?(function:)?([a-zA-Z0-9-_]+)(:(\\$LATEST|[a-zA-Z0-9-_]+))?',
          minLength: 1,
          maxLength: 140,
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        ZipFile: Type.Optional(
          Type.String({
            description:
              'The base64-encoded contents of the deployment package. Amazon Web Services SDK and CLI clients handle the encoding for you. Use only with a function defined with a .zip file archive deployment package.',
          }),
        ),
        S3Bucket: Type.Optional(
          Type.String({
            pattern: '^[0-9A-Za-z\\.\\-_]*(?<!\\.)$',
            minLength: 3,
            maxLength: 63,
            description:
              'An Amazon S3 bucket in the same Amazon Web Services Region as your function. The bucket can be in a different Amazon Web Services account. Use only with a function defined with a .zip file archive deployment package.',
          }),
        ),
        S3Key: Type.Optional(
          Type.String({
            minLength: 1,
            maxLength: 1024,
            description:
              'The Amazon S3 key of the deployment package. Use only with a function defined with a .zip file archive deployment package.',
          }),
        ),
        S3ObjectVersion: Type.Optional(
          Type.String({
            minLength: 1,
            maxLength: 1024,
            description:
              'For versioned objects, the version of the deployment package object to use.',
          }),
        ),
        ImageUri: Type.Optional(
          Type.String({
            description:
              'URI of a container image in the Amazon ECR registry. Do not use for a function defined with a .zip file archive.',
          }),
        ),
        Publish: Type.Optional(
          Type.Boolean({
            description:
              'Set to true to publish a new version of the function after updating the code. This has the same effect as calling <a>PublishVersion</a> separately.',
          }),
        ),
        DryRun: Type.Optional(
          Type.Boolean({
            description:
              'Set to true to validate the request parameters and access permissions without modifying the function code.',
          }),
        ),
        RevisionId: Type.Optional(
          Type.String({
            description:
              "Update the function only if the revision ID matches the ID that's specified. Use this option to avoid modifying a function that has changed since you last read it.",
          }),
        ),
        Architectures: Type.Optional(
          Type.Array(ArchitectureSchema, {
            minItems: 1,
            maxItems: 1,
            description:
              'The instruction set architecture that the function supports. Enter a string array with one of the valid values (arm64 or x86_64). The default value is <code>x86_64</code>.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
