import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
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
    sValidator(
      'param',
      v.object({
        FunctionName: v.pipe(
          v.string(),
          v.regex(
            /(arn:(aws[a-zA-Z-]*)?:lambda:)?([a-z]{2}(-gov)?-[a-z]+-\d{1}:)?(\d{12}:)?(function:)?([a-zA-Z0-9-_\.]+)(:(\$LATEST|[a-zA-Z0-9-_]+))?/,
          ),
          v.minCodePoints(1),
          v.maxCodePoints(170),
        ),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          Qualifier: v.pipe(
            v.string(),
            v.regex(/(|[a-zA-Z0-9$_-]+)/),
            v.minCodePoints(1),
            v.maxCodePoints(128),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2015-03-31/functions/:FunctionName/policy',
    sValidator(
      'param',
      v.object({
        FunctionName: v.pipe(
          v.string(),
          v.regex(
            /(arn:(aws[a-zA-Z-]*)?:lambda:)?([a-z]{2}(-gov)?-[a-z]+-\d{1}:)?(\d{12}:)?(function:)?([a-zA-Z0-9-_]+)(:(\$LATEST|[a-zA-Z0-9-_]+))?/,
          ),
          v.minCodePoints(1),
          v.maxCodePoints(140),
        ),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          Qualifier: v.pipe(
            v.string(),
            v.regex(/(|[a-zA-Z0-9$_-]+)/),
            v.minCodePoints(1),
            v.maxCodePoints(128),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.object({
        StatementId: v.pipe(
          v.pipe(v.string(), v.regex(/([a-zA-Z0-9-_]+)/), v.minCodePoints(1), v.maxCodePoints(100)),
          v.description(
            'A statement identifier that differentiates the statement from others in the same policy.',
          ),
        ),
        Action: v.pipe(
          v.pipe(v.string(), v.regex(/(lambda:[*]|lambda:[a-zA-Z]+|[*])/)),
          v.description(
            'The action that the principal can use on the function. For example, <code>lambda:InvokeFunction</code> or <code>lambda:GetFunction</code>.',
          ),
        ),
        Principal: v.pipe(
          v.pipe(v.string(), v.regex(/[^\s]+/)),
          v.description(
            'The Amazon Web Service or Amazon Web Services account that invokes the function. If you specify a service, use <code>SourceArn</code> or <code>SourceAccount</code> to limit who can invoke the function through that service.',
          ),
        ),
        SourceArn: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /arn:(aws[a-zA-Z0-9-]*):([a-zA-Z0-9\-])+:([a-z]{2}(-gov)?-[a-z]+-\d{1})?:(\d{12})?:(.*)/,
              ),
            ),
            v.description(
              '<p>For Amazon Web Services, the ARN of the Amazon Web Services resource that invokes the function. For example, an Amazon S3 bucket or Amazon SNS topic.</p> <p>Note that Lambda configures the comparison using the <code>StringLike</code> operator.</p>',
            ),
          ),
        ),
        SourceAccount: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/\d{12}/), v.maxCodePoints(12)),
            v.description(
              'For Amazon Web Service, the ID of the Amazon Web Services account that owns the resource. Use this together with <code>SourceArn</code> to ensure that the specified account owns the resource. It is possible for an Amazon S3 bucket to be deleted by its owner and recreated by another account.',
            ),
          ),
        ),
        EventSourceToken: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/[a-zA-Z0-9._\-]+/),
              v.minCodePoints(0),
              v.maxCodePoints(256),
            ),
            v.description('For Alexa Smart Home functions, a token that the invoker must supply.'),
          ),
        ),
        RevisionId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Update the policy only if the revision ID matches the ID that's specified. Use this option to avoid modifying a policy that has changed since you last read it.",
            ),
          ),
        ),
        PrincipalOrgID: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^o-[a-z0-9]{10,32}$/),
              v.minCodePoints(12),
              v.maxCodePoints(34),
            ),
            v.description(
              'The identifier for your organization in Organizations. Use this to grant permissions to all the Amazon Web Services accounts under this organization.',
            ),
          ),
        ),
        FunctionUrlAuthType: v.optional(
          v.pipe(
            v.picklist(['NONE', 'AWS_IAM']),
            v.description(
              'The type of authentication that your function URL uses. Set to <code>AWS_IAM</code> if you want to restrict access to authenticated users only. Set to <code>NONE</code> if you want to bypass IAM authentication to create a public endpoint. For more information, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/urls-auth.html">Security and auth model for Lambda function URLs</a>.',
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2015-03-31/functions/:FunctionName/aliases',
    sValidator(
      'param',
      v.object({
        FunctionName: v.pipe(
          v.string(),
          v.regex(
            /(arn:(aws[a-zA-Z-]*)?:lambda:)?([a-z]{2}(-gov)?-[a-z]+-\d{1}:)?(\d{12}:)?(function:)?([a-zA-Z0-9-_]+)(:(\$LATEST|[a-zA-Z0-9-_]+))?/,
          ),
          v.minCodePoints(1),
          v.maxCodePoints(140),
        ),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          FunctionVersion: v.pipe(
            v.string(),
            v.regex(/(\$LATEST|[0-9]+)/),
            v.minCodePoints(1),
            v.maxCodePoints(1024),
          ),
          Marker: v.string(),
          MaxItems: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 10000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(10000),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2015-03-31/functions/:FunctionName/aliases',
    sValidator(
      'param',
      v.object({
        FunctionName: v.pipe(
          v.string(),
          v.regex(
            /(arn:(aws[a-zA-Z-]*)?:lambda:)?([a-z]{2}(-gov)?-[a-z]+-\d{1}:)?(\d{12}:)?(function:)?([a-zA-Z0-9-_]+)(:(\$LATEST|[a-zA-Z0-9-_]+))?/,
          ),
          v.minCodePoints(1),
          v.maxCodePoints(140),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.object({
        Name: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/(?!^[0-9]+$)([a-zA-Z0-9-_]+)/),
            v.minCodePoints(1),
            v.maxCodePoints(128),
          ),
          v.description('The name of the alias.'),
        ),
        FunctionVersion: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/(\$LATEST|[0-9]+)/),
            v.minCodePoints(1),
            v.maxCodePoints(1024),
          ),
          v.description('The function version that the alias invokes.'),
        ),
        Description: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(256)),
            v.description('A description of the alias.'),
          ),
        ),
        RoutingConfig: v.optional(
          v.pipe(
            v.partial(
              v.object({
                AdditionalVersionWeights: v.intersect([
                  AdditionalVersionWeightsSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      "The second version, and the percentage of traffic that's routed to it.",
                    ),
                  ),
                ]),
              }),
            ),
            v.description(
              'The <a href="https://docs.aws.amazon.com/lambda/latest/dg/lambda-traffic-shifting-using-aliases.html">traffic-shifting</a> configuration of a Lambda function alias.',
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2015-03-31/event-source-mappings/',
    sValidator(
      'query',
      v.partial(
        v.object({
          EventSourceArn: v.pipe(
            v.string(),
            v.regex(
              /arn:(aws[a-zA-Z0-9-]*):([a-zA-Z0-9\-])+:([a-z]{2}(-gov)?-[a-z]+-\d{1})?:(\d{12})?:(.*)/,
            ),
          ),
          FunctionName: v.pipe(
            v.string(),
            v.regex(
              /(arn:(aws[a-zA-Z-]*)?:lambda:)?([a-z]{2}(-gov)?-[a-z]+-\d{1}:)?(\d{12}:)?(function:)?([a-zA-Z0-9-_]+)(:(\$LATEST|[a-zA-Z0-9-_]+))?/,
            ),
            v.minCodePoints(1),
            v.maxCodePoints(140),
          ),
          Marker: v.string(),
          MaxItems: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 10000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(10000),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2015-03-31/event-source-mappings/',
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.object({
        EventSourceArn: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /arn:(aws[a-zA-Z0-9-]*):([a-zA-Z0-9\-])+:([a-z]{2}(-gov)?-[a-z]+-\d{1})?:(\d{12})?:(.*)/,
              ),
            ),
            v.description(
              '<p>The Amazon Resource Name (ARN) of the event source.</p> <ul> <li> <p> <b>Amazon Kinesis</b> – The ARN of the data stream or a stream consumer.</p> </li> <li> <p> <b>Amazon DynamoDB Streams</b> – The ARN of the stream.</p> </li> <li> <p> <b>Amazon Simple Queue Service</b> – The ARN of the queue.</p> </li> <li> <p> <b>Amazon Managed Streaming for Apache Kafka</b> – The ARN of the cluster.</p> </li> <li> <p> <b>Amazon MQ</b> – The ARN of the broker.</p> </li> <li> <p> <b>Amazon DocumentDB</b> – The ARN of the DocumentDB change stream.</p> </li> </ul>',
            ),
          ),
        ),
        FunctionName: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /(arn:(aws[a-zA-Z-]*)?:lambda:)?([a-z]{2}(-gov)?-[a-z]+-\d{1}:)?(\d{12}:)?(function:)?([a-zA-Z0-9-_]+)(:(\$LATEST|[a-zA-Z0-9-_]+))?/,
            ),
            v.minCodePoints(1),
            v.maxCodePoints(140),
          ),
          v.description(
            '<p>The name of the Lambda function.</p> <p class="title"> <b>Name formats</b> </p> <ul> <li> <p> <b>Function name</b> – <code>MyFunction</code>.</p> </li> <li> <p> <b>Function ARN</b> – <code>arn:aws:lambda:us-west-2:123456789012:function:MyFunction</code>.</p> </li> <li> <p> <b>Version or Alias ARN</b> – <code>arn:aws:lambda:us-west-2:123456789012:function:MyFunction:PROD</code>.</p> </li> <li> <p> <b>Partial ARN</b> – <code>123456789012:function:MyFunction</code>.</p> </li> </ul> <p>The length constraint applies only to the full ARN. If you specify only the function name, it\'s limited to 64 characters in length.</p>',
          ),
        ),
        Enabled: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              '<p>When true, the event source mapping is active. When false, Lambda pauses polling and invocation.</p> <p>Default: True</p>',
            ),
          ),
        ),
        BatchSize: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(10000)),
            v.description(
              '<p>The maximum number of records in each batch that Lambda pulls from your stream or queue and sends to your function. Lambda passes all of the records in the batch to the function in a single call, up to the payload limit for synchronous invocation (6 MB).</p> <ul> <li> <p> <b>Amazon Kinesis</b> – Default 100. Max 10,000.</p> </li> <li> <p> <b>Amazon DynamoDB Streams</b> – Default 100. Max 10,000.</p> </li> <li> <p> <b>Amazon Simple Queue Service</b> – Default 10. For standard queues the max is 10,000. For FIFO queues the max is 10.</p> </li> <li> <p> <b>Amazon Managed Streaming for Apache Kafka</b> – Default 100. Max 10,000.</p> </li> <li> <p> <b>Self-managed Apache Kafka</b> – Default 100. Max 10,000.</p> </li> <li> <p> <b>Amazon MQ (ActiveMQ and RabbitMQ)</b> – Default 100. Max 10,000.</p> </li> <li> <p> <b>DocumentDB</b> – Default 100. Max 10,000.</p> </li> </ul>',
            ),
          ),
        ),
        FilterCriteria: v.optional(
          v.pipe(
            v.partial(
              v.object({
                Filters: v.intersect([
                  FilterListSchema,
                  v.pipe(v.any(), v.description(' A list of filters. ')),
                ]),
              }),
            ),
            v.description(' An object that contains the filters for an event source. '),
          ),
        ),
        MaximumBatchingWindowInSeconds: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(300)),
            v.description(
              '<p>The maximum amount of time, in seconds, that Lambda spends gathering records before invoking the function. You can configure <code>MaximumBatchingWindowInSeconds</code> to any value from 0 seconds to 300 seconds in increments of seconds.</p> <p>For streams and Amazon SQS event sources, the default batching window is 0 seconds. For Amazon MSK, Self-managed Apache Kafka, Amazon MQ, and DocumentDB event sources, the default batching window is 500 ms. Note that because you can only change <code>MaximumBatchingWindowInSeconds</code> in increments of seconds, you cannot revert back to the 500 ms default batching window after you have changed it. To restore the default batching window, you must create a new event source mapping.</p> <p>Related setting: For streams and Amazon SQS event sources, when you set <code>BatchSize</code> to a value greater than 10, you must set <code>MaximumBatchingWindowInSeconds</code> to at least 1.</p>',
            ),
          ),
        ),
        ParallelizationFactor: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(10)),
            v.description(
              '(Kinesis and DynamoDB Streams only) The number of batches to process from each shard concurrently.',
            ),
          ),
        ),
        StartingPosition: v.optional(
          v.pipe(
            v.picklist(['TRIM_HORIZON', 'LATEST', 'AT_TIMESTAMP']),
            v.description(
              'The position in a stream from which to start reading. Required for Amazon Kinesis and Amazon DynamoDB Stream event sources. <code>AT_TIMESTAMP</code> is supported only for Amazon Kinesis streams, Amazon DocumentDB, Amazon MSK, and self-managed Apache Kafka.',
            ),
          ),
        ),
        StartingPositionTimestamp: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'With <code>StartingPosition</code> set to <code>AT_TIMESTAMP</code>, the time from which to start reading. <code>StartingPositionTimestamp</code> cannot be in the future.',
            ),
          ),
        ),
        DestinationConfig: v.optional(
          v.pipe(
            v.partial(
              v.object({
                OnSuccess: v.intersect([
                  OnSuccessSchema,
                  v.pipe(
                    v.any(),
                    v.description('The destination configuration for successful invocations.'),
                  ),
                ]),
                OnFailure: v.intersect([
                  OnFailureSchema,
                  v.pipe(
                    v.any(),
                    v.description('The destination configuration for failed invocations.'),
                  ),
                ]),
              }),
            ),
            v.description(
              'A configuration object that specifies the destination of an event after Lambda processes it.',
            ),
          ),
        ),
        MaximumRecordAgeInSeconds: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-1), v.maxValue(604800)),
            v.description(
              '(Kinesis and DynamoDB Streams only) Discard records older than the specified age. The default value is infinite (-1).',
            ),
          ),
        ),
        BisectBatchOnFunctionError: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              '(Kinesis and DynamoDB Streams only) If the function returns an error, split the batch in two and retry.',
            ),
          ),
        ),
        MaximumRetryAttempts: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-1), v.maxValue(10000)),
            v.description(
              '(Kinesis and DynamoDB Streams only) Discard records after the specified number of retries. The default value is infinite (-1). When set to infinite (-1), failed records are retried until the record expires.',
            ),
          ),
        ),
        TumblingWindowInSeconds: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(900)),
            v.description(
              '(Kinesis and DynamoDB Streams only) The duration in seconds of a processing window for DynamoDB and Kinesis Streams event sources. A value of 0 seconds indicates no tumbling window.',
            ),
          ),
        ),
        Topics: v.optional(
          v.pipe(
            v.pipe(v.array(TopicSchema), v.length(1)),
            v.description('The name of the Kafka topic.'),
          ),
        ),
        Queues: v.optional(
          v.pipe(
            v.pipe(v.array(QueueSchema), v.length(1)),
            v.description(' (MQ) The name of the Amazon MQ broker destination queue to consume. '),
          ),
        ),
        SourceAccessConfigurations: v.optional(
          v.pipe(
            v.pipe(v.array(SourceAccessConfigurationSchema), v.minLength(0), v.maxLength(22)),
            v.description(
              'An array of authentication protocols or VPC components required to secure your event source.',
            ),
          ),
        ),
        SelfManagedEventSource: v.optional(
          v.pipe(
            v.partial(
              v.object({
                Endpoints: v.intersect([
                  EndpointsSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The list of bootstrap servers for your Kafka brokers in the following format: <code>"KAFKA_BOOTSTRAP_SERVERS": ["abc.xyz.com:xxxx","abc2.xyz.com:xxxx"]</code>.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description('The self-managed Apache Kafka cluster for your event source.'),
          ),
        ),
        FunctionResponseTypes: v.optional(
          v.pipe(
            v.pipe(v.array(FunctionResponseTypeSchema), v.minLength(0), v.maxLength(1)),
            v.description(
              '(Kinesis, DynamoDB Streams, and Amazon SQS) A list of current response type enums applied to the event source mapping.',
            ),
          ),
        ),
        AmazonManagedKafkaEventSourceConfig: v.optional(
          v.pipe(
            v.partial(
              v.object({
                ConsumerGroupId: v.intersect([
                  URISchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The identifier for the Kafka consumer group to join. The consumer group ID must be unique among all your Kafka event sources. After creating a Kafka event source mapping with the consumer group ID specified, you cannot update this value. For more information, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/with-msk.html#services-msk-consumer-group-id">Customizable consumer group ID</a>.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description(
              'Specific configuration settings for an Amazon Managed Streaming for Apache Kafka (Amazon MSK) event source.',
            ),
          ),
        ),
        SelfManagedKafkaEventSourceConfig: v.optional(
          v.pipe(
            v.partial(
              v.object({
                ConsumerGroupId: v.intersect([
                  URISchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The identifier for the Kafka consumer group to join. The consumer group ID must be unique among all your Kafka event sources. After creating a Kafka event source mapping with the consumer group ID specified, you cannot update this value. For more information, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/with-msk.html#services-msk-consumer-group-id">Customizable consumer group ID</a>.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description(
              'Specific configuration settings for a self-managed Apache Kafka event source.',
            ),
          ),
        ),
        ScalingConfig: v.optional(
          v.pipe(
            v.partial(
              v.object({
                MaximumConcurrency: v.intersect([
                  MaximumConcurrencySchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Limits the number of concurrent instances that the Amazon SQS event source can invoke.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description(
              '(Amazon SQS only) The scaling configuration for the event source. To remove the configuration, pass an empty value.',
            ),
          ),
        ),
        DocumentDBEventSourceConfig: v.optional(
          v.pipe(
            v.partial(
              v.object({
                DatabaseName: v.intersect([
                  DatabaseNameSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      ' The name of the database to consume within the DocumentDB cluster. ',
                    ),
                  ),
                ]),
                CollectionName: v.intersect([
                  CollectionNameSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      ' The name of the collection to consume within the database. If you do not specify a collection, Lambda consumes all collections. ',
                    ),
                  ),
                ]),
                FullDocument: v.intersect([
                  FullDocumentSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      ' Determines what DocumentDB sends to your event stream during document update operations. If set to UpdateLookup, DocumentDB sends a delta describing the changes, along with a copy of the entire document. Otherwise, DocumentDB sends only a partial document that contains the changes. ',
                    ),
                  ),
                ]),
              }),
            ),
            v.description(' Specific configuration settings for a DocumentDB event source. '),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2015-03-31/functions',
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.object({
        FunctionName: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /(arn:(aws[a-zA-Z-]*)?:lambda:)?([a-z]{2}(-gov)?-[a-z]+-\d{1}:)?(\d{12}:)?(function:)?([a-zA-Z0-9-_]+)(:(\$LATEST|[a-zA-Z0-9-_]+))?/,
            ),
            v.minCodePoints(1),
            v.maxCodePoints(140),
          ),
          v.description(
            '<p>The name of the Lambda function.</p> <p class="title"> <b>Name formats</b> </p> <ul> <li> <p> <b>Function name</b> – <code>my-function</code>.</p> </li> <li> <p> <b>Function ARN</b> – <code>arn:aws:lambda:us-west-2:123456789012:function:my-function</code>.</p> </li> <li> <p> <b>Partial ARN</b> – <code>123456789012:function:my-function</code>.</p> </li> </ul> <p>The length constraint applies only to the full ARN. If you specify only the function name, it is limited to 64 characters in length.</p>',
          ),
        ),
        Runtime: v.optional(
          v.pipe(
            v.picklist([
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
            ]),
            v.description(
              '<p>The identifier of the function\'s <a href="https://docs.aws.amazon.com/lambda/latest/dg/lambda-runtimes.html">runtime</a>. Runtime is required if the deployment package is a .zip file archive.</p> <p>The following list includes deprecated runtimes. For more information, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/lambda-runtimes.html#runtime-support-policy">Runtime deprecation policy</a>.</p>',
            ),
          ),
        ),
        Role: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/arn:(aws[a-zA-Z-]*)?:iam::\d{12}:role\/?[a-zA-Z_0-9+=,.@\-_\/]+/),
          ),
          v.description("The Amazon Resource Name (ARN) of the function's execution role."),
        ),
        Handler: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/[^\s]+/), v.maxCodePoints(128)),
            v.description(
              'The name of the method within your code that Lambda calls to run your function. Handler is required if the deployment package is a .zip file archive. The format includes the file name. It can also include namespaces and other qualifiers, depending on the runtime. For more information, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/foundation-progmodel.html">Lambda programming model</a>.',
            ),
          ),
        ),
        Code: v.pipe(
          v.partial(
            v.object({
              ZipFile: v.intersect([
                BlobSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The base64-encoded contents of the deployment package. Amazon Web Services SDK and CLI clients handle the encoding for you.',
                  ),
                ),
              ]),
              S3Bucket: v.intersect([
                S3BucketSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'An Amazon S3 bucket in the same Amazon Web Services Region as your function. The bucket can be in a different Amazon Web Services account.',
                  ),
                ),
              ]),
              S3Key: v.intersect([
                S3KeySchema,
                v.pipe(v.any(), v.description('The Amazon S3 key of the deployment package.')),
              ]),
              S3ObjectVersion: v.intersect([
                S3ObjectVersionSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'For versioned objects, the version of the deployment package object to use.',
                  ),
                ),
              ]),
              ImageUri: v.intersect([
                StringSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'URI of a <a href="https://docs.aws.amazon.com/lambda/latest/dg/lambda-images.html">container image</a> in the Amazon ECR registry.',
                  ),
                ),
              ]),
            }),
          ),
          v.description(
            'The code for the Lambda function. You can either specify an object in Amazon S3, upload a .zip file archive deployment package directly, or specify the URI of a container image.',
          ),
        ),
        Description: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(256)),
            v.description('A description of the function.'),
          ),
        ),
        Timeout: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(1)),
            v.description(
              'The amount of time (in seconds) that Lambda allows a function to run before stopping it. The default is 3 seconds. The maximum allowed value is 900 seconds. For more information, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/runtimes-context.html">Lambda execution environment</a>.',
            ),
          ),
        ),
        MemorySize: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(128), v.maxValue(10240)),
            v.description(
              'The amount of <a href="https://docs.aws.amazon.com/lambda/latest/dg/configuration-function-common.html#configuration-memory-console">memory available to the function</a> at runtime. Increasing the function memory also increases its CPU allocation. The default value is 128 MB. The value can be any multiple of 1 MB.',
            ),
          ),
        ),
        Publish: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Set to true to publish the first version of the function during creation.',
            ),
          ),
        ),
        VpcConfig: v.optional(
          v.pipe(
            v.partial(
              v.object({
                SubnetIds: v.intersect([
                  SubnetIdsSchema,
                  v.pipe(v.any(), v.description('A list of VPC subnet IDs.')),
                ]),
                SecurityGroupIds: v.intersect([
                  SecurityGroupIdsSchema,
                  v.pipe(v.any(), v.description('A list of VPC security group IDs.')),
                ]),
              }),
            ),
            v.description(
              'The VPC security groups and subnets that are attached to a Lambda function. For more information, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/configuration-vpc.html">Configuring a Lambda function to access resources in a VPC</a>.',
            ),
          ),
        ),
        PackageType: v.optional(
          v.pipe(
            v.picklist(['Zip', 'Image']),
            v.description(
              'The type of deployment package. Set to <code>Image</code> for container image and set to <code>Zip</code> for .zip file archive.',
            ),
          ),
        ),
        DeadLetterConfig: v.optional(
          v.pipe(
            v.partial(
              v.object({
                TargetArn: v.intersect([
                  ResourceArnSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The Amazon Resource Name (ARN) of an Amazon SQS queue or Amazon SNS topic.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description(
              'The <a href="https://docs.aws.amazon.com/lambda/latest/dg/invocation-async.html#dlq">dead-letter queue</a> for failed asynchronous invocations.',
            ),
          ),
        ),
        Environment: v.optional(
          v.pipe(
            v.partial(
              v.object({
                Variables: v.intersect([
                  EnvironmentVariablesSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Environment variable key-value pairs. For more information, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/configuration-envvars.html">Using Lambda environment variables</a>.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description(
              "A function's environment variable settings. You can use environment variables to adjust your function's behavior without updating code. An environment variable is a pair of strings that are stored in a function's version-specific configuration.",
            ),
          ),
        ),
        KMSKeyArn: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/(arn:(aws[a-zA-Z-]*)?:[a-z0-9-.]+:.*)|()/)),
            v.description(
              "The ARN of the Key Management Service (KMS) customer managed key that's used to encrypt your function's <a href=\"https://docs.aws.amazon.com/lambda/latest/dg/configuration-envvars.html#configuration-envvars-encryption\">environment variables</a>. When <a href=\"https://docs.aws.amazon.com/lambda/latest/dg/snapstart-security.html\">Lambda SnapStart</a> is activated, Lambda also uses this key is to encrypt your function's snapshot. If you deploy your function using a container image, Lambda also uses this key to encrypt your function when it's deployed. Note that this is not the same key that's used to protect your container image in the Amazon Elastic Container Registry (Amazon ECR). If you don't provide a customer managed key, Lambda uses a default service key.",
            ),
          ),
        ),
        TracingConfig: v.optional(
          v.pipe(
            v.partial(
              v.object({
                Mode: v.intersect([
                  TracingModeSchema,
                  v.pipe(v.any(), v.description('The tracing mode.')),
                ]),
              }),
            ),
            v.description(
              'The function\'s <a href="https://docs.aws.amazon.com/lambda/latest/dg/services-xray.html">X-Ray</a> tracing configuration. To sample and record incoming requests, set <code>Mode</code> to <code>Active</code>.',
            ),
          ),
        ),
        Tags: v.optional(
          v.pipe(
            v.record(v.string(), TagValueSchema),
            v.description(
              'A list of <a href="https://docs.aws.amazon.com/lambda/latest/dg/tagging.html">tags</a> to apply to the function.',
            ),
          ),
        ),
        Layers: v.optional(
          v.pipe(
            v.array(LayerVersionArnSchema),
            v.description(
              'A list of <a href="https://docs.aws.amazon.com/lambda/latest/dg/configuration-layers.html">function layers</a> to add to the function\'s execution environment. Specify each layer by its ARN, including the version.',
            ),
          ),
        ),
        FileSystemConfigs: v.optional(
          v.pipe(
            v.pipe(v.array(FileSystemConfigSchema), v.maxLength(1)),
            v.description('Connection settings for an Amazon EFS file system.'),
          ),
        ),
        ImageConfig: v.optional(
          v.pipe(
            v.partial(
              v.object({
                EntryPoint: v.intersect([
                  StringListSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Specifies the entry point to their application, which is typically the location of the runtime executable.',
                    ),
                  ),
                ]),
                Command: v.intersect([
                  StringListSchema,
                  v.pipe(
                    v.any(),
                    v.description('Specifies parameters that you want to pass in with ENTRYPOINT.'),
                  ),
                ]),
                WorkingDirectory: v.intersect([
                  WorkingDirectorySchema,
                  v.pipe(v.any(), v.description('Specifies the working directory.')),
                ]),
              }),
            ),
            v.description(
              'Configuration values that override the container image Dockerfile settings. For more information, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/images-create.html#images-parms">Container image settings</a>.',
            ),
          ),
        ),
        CodeSigningConfigArn: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /arn:(aws[a-zA-Z-]*)?:lambda:[a-z]{2}((-gov)|(-iso(b?)))?-[a-z]+-\d{1}:\d{12}:code-signing-config:csc-[a-z0-9]{17}/,
              ),
              v.maxCodePoints(200),
            ),
            v.description(
              'To enable code signing for this function, specify the ARN of a code-signing configuration. A code-signing configuration includes a set of signing profiles, which define the trusted publishers for this function.',
            ),
          ),
        ),
        Architectures: v.optional(
          v.pipe(
            v.pipe(v.array(ArchitectureSchema), v.length(1)),
            v.description(
              'The instruction set architecture that the function supports. Enter a string array with one of the valid values (arm64 or x86_64). The default value is <code>x86_64</code>.',
            ),
          ),
        ),
        EphemeralStorage: v.optional(
          v.pipe(
            v.partial(
              v.object({
                Size: v.intersect([
                  EphemeralStorageSizeSchema,
                  v.pipe(
                    v.any(),
                    v.description("The size of the function's <code>/tmp</code> directory."),
                  ),
                ]),
              }),
            ),
            v.description(
              "The size of the function's <code>/tmp</code> directory in MB. The default value is 512, but it can be any whole number between 512 and 10,240 MB.",
            ),
          ),
        ),
        SnapStart: v.optional(
          v.pipe(
            v.partial(
              v.object({
                ApplyOn: v.intersect([
                  SnapStartApplyOnSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Set to <code>PublishedVersions</code> to create a snapshot of the initialized execution environment when you publish a function version.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description(
              'The function\'s <a href="https://docs.aws.amazon.com/lambda/latest/dg/snapstart.html">Lambda SnapStart</a> setting. Set <code>ApplyOn</code> to <code>PublishedVersions</code> to create a snapshot of the initialized execution environment when you publish a function version.',
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2015-03-31/functions/:FunctionName/aliases/:Name',
    sValidator(
      'param',
      v.object({
        FunctionName: v.pipe(
          v.string(),
          v.regex(
            /(arn:(aws[a-zA-Z-]*)?:lambda:)?([a-z]{2}(-gov)?-[a-z]+-\d{1}:)?(\d{12}:)?(function:)?([a-zA-Z0-9-_]+)(:(\$LATEST|[a-zA-Z0-9-_]+))?/,
          ),
          v.minCodePoints(1),
          v.maxCodePoints(140),
        ),
        Name: v.pipe(
          v.string(),
          v.regex(/(?!^[0-9]+$)([a-zA-Z0-9-_]+)/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/2015-03-31/functions/:FunctionName/aliases/:Name',
    sValidator(
      'param',
      v.object({
        FunctionName: v.pipe(
          v.string(),
          v.regex(
            /(arn:(aws[a-zA-Z-]*)?:lambda:)?([a-z]{2}(-gov)?-[a-z]+-\d{1}:)?(\d{12}:)?(function:)?([a-zA-Z0-9-_]+)(:(\$LATEST|[a-zA-Z0-9-_]+))?/,
          ),
          v.minCodePoints(1),
          v.maxCodePoints(140),
        ),
        Name: v.pipe(
          v.string(),
          v.regex(/(?!^[0-9]+$)([a-zA-Z0-9-_]+)/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          FunctionVersion: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/(\$LATEST|[0-9]+)/),
              v.minCodePoints(1),
              v.maxCodePoints(1024),
            ),
            v.description('The function version that the alias invokes.'),
          ),
          Description: v.pipe(
            v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(256)),
            v.description('A description of the alias.'),
          ),
          RoutingConfig: v.pipe(
            v.partial(
              v.object({
                AdditionalVersionWeights: v.intersect([
                  AdditionalVersionWeightsSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      "The second version, and the percentage of traffic that's routed to it.",
                    ),
                  ),
                ]),
              }),
            ),
            v.description(
              'The <a href="https://docs.aws.amazon.com/lambda/latest/dg/lambda-traffic-shifting-using-aliases.html">traffic-shifting</a> configuration of a Lambda function alias.',
            ),
          ),
          RevisionId: v.pipe(
            v.string(),
            v.description(
              "Only update the alias if the revision ID matches the ID that's specified. Use this option to avoid modifying an alias that has changed since you last read it.",
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/2015-03-31/functions/:FunctionName/aliases/:Name',
    sValidator(
      'param',
      v.object({
        FunctionName: v.pipe(
          v.string(),
          v.regex(
            /(arn:(aws[a-zA-Z-]*)?:lambda:)?([a-z]{2}(-gov)?-[a-z]+-\d{1}:)?(\d{12}:)?(function:)?([a-zA-Z0-9-_]+)(:(\$LATEST|[a-zA-Z0-9-_]+))?/,
          ),
          v.minCodePoints(1),
          v.maxCodePoints(140),
        ),
        Name: v.pipe(
          v.string(),
          v.regex(/(?!^[0-9]+$)([a-zA-Z0-9-_]+)/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2015-03-31/event-source-mappings/:UUID',
    sValidator('param', v.object({ UUID: v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/2015-03-31/event-source-mappings/:UUID',
    sValidator('param', v.object({ UUID: v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          FunctionName: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /(arn:(aws[a-zA-Z-]*)?:lambda:)?([a-z]{2}(-gov)?-[a-z]+-\d{1}:)?(\d{12}:)?(function:)?([a-zA-Z0-9-_]+)(:(\$LATEST|[a-zA-Z0-9-_]+))?/,
              ),
              v.minCodePoints(1),
              v.maxCodePoints(140),
            ),
            v.description(
              '<p>The name of the Lambda function.</p> <p class="title"> <b>Name formats</b> </p> <ul> <li> <p> <b>Function name</b> – <code>MyFunction</code>.</p> </li> <li> <p> <b>Function ARN</b> – <code>arn:aws:lambda:us-west-2:123456789012:function:MyFunction</code>.</p> </li> <li> <p> <b>Version or Alias ARN</b> – <code>arn:aws:lambda:us-west-2:123456789012:function:MyFunction:PROD</code>.</p> </li> <li> <p> <b>Partial ARN</b> – <code>123456789012:function:MyFunction</code>.</p> </li> </ul> <p>The length constraint applies only to the full ARN. If you specify only the function name, it\'s limited to 64 characters in length.</p>',
            ),
          ),
          Enabled: v.pipe(
            v.boolean(),
            v.description(
              '<p>When true, the event source mapping is active. When false, Lambda pauses polling and invocation.</p> <p>Default: True</p>',
            ),
          ),
          BatchSize: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(10000)),
            v.description(
              '<p>The maximum number of records in each batch that Lambda pulls from your stream or queue and sends to your function. Lambda passes all of the records in the batch to the function in a single call, up to the payload limit for synchronous invocation (6 MB).</p> <ul> <li> <p> <b>Amazon Kinesis</b> – Default 100. Max 10,000.</p> </li> <li> <p> <b>Amazon DynamoDB Streams</b> – Default 100. Max 10,000.</p> </li> <li> <p> <b>Amazon Simple Queue Service</b> – Default 10. For standard queues the max is 10,000. For FIFO queues the max is 10.</p> </li> <li> <p> <b>Amazon Managed Streaming for Apache Kafka</b> – Default 100. Max 10,000.</p> </li> <li> <p> <b>Self-managed Apache Kafka</b> – Default 100. Max 10,000.</p> </li> <li> <p> <b>Amazon MQ (ActiveMQ and RabbitMQ)</b> – Default 100. Max 10,000.</p> </li> <li> <p> <b>DocumentDB</b> – Default 100. Max 10,000.</p> </li> </ul>',
            ),
          ),
          FilterCriteria: v.pipe(
            v.partial(
              v.object({
                Filters: v.intersect([
                  FilterListSchema,
                  v.pipe(v.any(), v.description(' A list of filters. ')),
                ]),
              }),
            ),
            v.description(' An object that contains the filters for an event source. '),
          ),
          MaximumBatchingWindowInSeconds: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(300)),
            v.description(
              '<p>The maximum amount of time, in seconds, that Lambda spends gathering records before invoking the function. You can configure <code>MaximumBatchingWindowInSeconds</code> to any value from 0 seconds to 300 seconds in increments of seconds.</p> <p>For streams and Amazon SQS event sources, the default batching window is 0 seconds. For Amazon MSK, Self-managed Apache Kafka, Amazon MQ, and DocumentDB event sources, the default batching window is 500 ms. Note that because you can only change <code>MaximumBatchingWindowInSeconds</code> in increments of seconds, you cannot revert back to the 500 ms default batching window after you have changed it. To restore the default batching window, you must create a new event source mapping.</p> <p>Related setting: For streams and Amazon SQS event sources, when you set <code>BatchSize</code> to a value greater than 10, you must set <code>MaximumBatchingWindowInSeconds</code> to at least 1.</p>',
            ),
          ),
          DestinationConfig: v.pipe(
            v.partial(
              v.object({
                OnSuccess: v.intersect([
                  OnSuccessSchema,
                  v.pipe(
                    v.any(),
                    v.description('The destination configuration for successful invocations.'),
                  ),
                ]),
                OnFailure: v.intersect([
                  OnFailureSchema,
                  v.pipe(
                    v.any(),
                    v.description('The destination configuration for failed invocations.'),
                  ),
                ]),
              }),
            ),
            v.description(
              'A configuration object that specifies the destination of an event after Lambda processes it.',
            ),
          ),
          MaximumRecordAgeInSeconds: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-1), v.maxValue(604800)),
            v.description(
              '(Kinesis and DynamoDB Streams only) Discard records older than the specified age. The default value is infinite (-1).',
            ),
          ),
          BisectBatchOnFunctionError: v.pipe(
            v.boolean(),
            v.description(
              '(Kinesis and DynamoDB Streams only) If the function returns an error, split the batch in two and retry.',
            ),
          ),
          MaximumRetryAttempts: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-1), v.maxValue(10000)),
            v.description(
              '(Kinesis and DynamoDB Streams only) Discard records after the specified number of retries. The default value is infinite (-1). When set to infinite (-1), failed records are retried until the record expires.',
            ),
          ),
          ParallelizationFactor: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(10)),
            v.description(
              '(Kinesis and DynamoDB Streams only) The number of batches to process from each shard concurrently.',
            ),
          ),
          SourceAccessConfigurations: v.pipe(
            v.pipe(v.array(SourceAccessConfigurationSchema), v.minLength(0), v.maxLength(22)),
            v.description(
              'An array of authentication protocols or VPC components required to secure your event source.',
            ),
          ),
          TumblingWindowInSeconds: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(900)),
            v.description(
              '(Kinesis and DynamoDB Streams only) The duration in seconds of a processing window for DynamoDB and Kinesis Streams event sources. A value of 0 seconds indicates no tumbling window.',
            ),
          ),
          FunctionResponseTypes: v.pipe(
            v.pipe(v.array(FunctionResponseTypeSchema), v.minLength(0), v.maxLength(1)),
            v.description(
              '(Kinesis, DynamoDB Streams, and Amazon SQS) A list of current response type enums applied to the event source mapping.',
            ),
          ),
          ScalingConfig: v.pipe(
            v.partial(
              v.object({
                MaximumConcurrency: v.intersect([
                  MaximumConcurrencySchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Limits the number of concurrent instances that the Amazon SQS event source can invoke.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description(
              '(Amazon SQS only) The scaling configuration for the event source. To remove the configuration, pass an empty value.',
            ),
          ),
          DocumentDBEventSourceConfig: v.pipe(
            v.partial(
              v.object({
                DatabaseName: v.intersect([
                  DatabaseNameSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      ' The name of the database to consume within the DocumentDB cluster. ',
                    ),
                  ),
                ]),
                CollectionName: v.intersect([
                  CollectionNameSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      ' The name of the collection to consume within the database. If you do not specify a collection, Lambda consumes all collections. ',
                    ),
                  ),
                ]),
                FullDocument: v.intersect([
                  FullDocumentSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      ' Determines what DocumentDB sends to your event stream during document update operations. If set to UpdateLookup, DocumentDB sends a delta describing the changes, along with a copy of the entire document. Otherwise, DocumentDB sends only a partial document that contains the changes. ',
                    ),
                  ),
                ]),
              }),
            ),
            v.description(' Specific configuration settings for a DocumentDB event source. '),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/2015-03-31/event-source-mappings/:UUID',
    sValidator('param', v.object({ UUID: v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2015-03-31/functions/:FunctionName',
    sValidator(
      'param',
      v.object({
        FunctionName: v.pipe(
          v.string(),
          v.regex(
            /(arn:(aws[a-zA-Z-]*)?:lambda:)?([a-z]{2}(-gov)?-[a-z]+-\d{1}:)?(\d{12}:)?(function:)?([a-zA-Z0-9-_\.]+)(:(\$LATEST|[a-zA-Z0-9-_]+))?/,
          ),
          v.minCodePoints(1),
          v.maxCodePoints(170),
        ),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          Qualifier: v.pipe(
            v.string(),
            v.regex(/(|[a-zA-Z0-9$_-]+)/),
            v.minCodePoints(1),
            v.maxCodePoints(128),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/2015-03-31/functions/:FunctionName',
    sValidator(
      'param',
      v.object({
        FunctionName: v.pipe(
          v.string(),
          v.regex(
            /(arn:(aws[a-zA-Z-]*)?:lambda:)?([a-z]{2}(-gov)?-[a-z]+-\d{1}:)?(\d{12}:)?(function:)?([a-zA-Z0-9-_]+)(:(\$LATEST|[a-zA-Z0-9-_]+))?/,
          ),
          v.minCodePoints(1),
          v.maxCodePoints(140),
        ),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          Qualifier: v.pipe(
            v.string(),
            v.regex(/(|[a-zA-Z0-9$_-]+)/),
            v.minCodePoints(1),
            v.maxCodePoints(128),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2015-03-31/functions/:FunctionName/configuration',
    sValidator(
      'param',
      v.object({
        FunctionName: v.pipe(
          v.string(),
          v.regex(
            /(arn:(aws[a-zA-Z-]*)?:lambda:)?([a-z]{2}(-gov)?-[a-z]+-\d{1}:)?(\d{12}:)?(function:)?([a-zA-Z0-9-_\.]+)(:(\$LATEST|[a-zA-Z0-9-_]+))?/,
          ),
          v.minCodePoints(1),
          v.maxCodePoints(170),
        ),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          Qualifier: v.pipe(
            v.string(),
            v.regex(/(|[a-zA-Z0-9$_-]+)/),
            v.minCodePoints(1),
            v.maxCodePoints(128),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/2015-03-31/functions/:FunctionName/configuration',
    sValidator(
      'param',
      v.object({
        FunctionName: v.pipe(
          v.string(),
          v.regex(
            /(arn:(aws[a-zA-Z-]*)?:lambda:)?([a-z]{2}(-gov)?-[a-z]+-\d{1}:)?(\d{12}:)?(function:)?([a-zA-Z0-9-_]+)(:(\$LATEST|[a-zA-Z0-9-_]+))?/,
          ),
          v.minCodePoints(1),
          v.maxCodePoints(140),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          Role: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/arn:(aws[a-zA-Z-]*)?:iam::\d{12}:role\/?[a-zA-Z_0-9+=,.@\-_\/]+/),
            ),
            v.description("The Amazon Resource Name (ARN) of the function's execution role."),
          ),
          Handler: v.pipe(
            v.pipe(v.string(), v.regex(/[^\s]+/), v.maxCodePoints(128)),
            v.description(
              'The name of the method within your code that Lambda calls to run your function. Handler is required if the deployment package is a .zip file archive. The format includes the file name. It can also include namespaces and other qualifiers, depending on the runtime. For more information, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/foundation-progmodel.html">Lambda programming model</a>.',
            ),
          ),
          Description: v.pipe(
            v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(256)),
            v.description('A description of the function.'),
          ),
          Timeout: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(1)),
            v.description(
              'The amount of time (in seconds) that Lambda allows a function to run before stopping it. The default is 3 seconds. The maximum allowed value is 900 seconds. For more information, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/runtimes-context.html">Lambda execution environment</a>.',
            ),
          ),
          MemorySize: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(128), v.maxValue(10240)),
            v.description(
              'The amount of <a href="https://docs.aws.amazon.com/lambda/latest/dg/configuration-function-common.html#configuration-memory-console">memory available to the function</a> at runtime. Increasing the function memory also increases its CPU allocation. The default value is 128 MB. The value can be any multiple of 1 MB.',
            ),
          ),
          VpcConfig: v.pipe(
            v.partial(
              v.object({
                SubnetIds: v.intersect([
                  SubnetIdsSchema,
                  v.pipe(v.any(), v.description('A list of VPC subnet IDs.')),
                ]),
                SecurityGroupIds: v.intersect([
                  SecurityGroupIdsSchema,
                  v.pipe(v.any(), v.description('A list of VPC security group IDs.')),
                ]),
              }),
            ),
            v.description(
              'The VPC security groups and subnets that are attached to a Lambda function. For more information, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/configuration-vpc.html">Configuring a Lambda function to access resources in a VPC</a>.',
            ),
          ),
          Environment: v.pipe(
            v.partial(
              v.object({
                Variables: v.intersect([
                  EnvironmentVariablesSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Environment variable key-value pairs. For more information, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/configuration-envvars.html">Using Lambda environment variables</a>.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description(
              "A function's environment variable settings. You can use environment variables to adjust your function's behavior without updating code. An environment variable is a pair of strings that are stored in a function's version-specific configuration.",
            ),
          ),
          Runtime: v.pipe(
            v.picklist([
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
            ]),
            v.description(
              '<p>The identifier of the function\'s <a href="https://docs.aws.amazon.com/lambda/latest/dg/lambda-runtimes.html">runtime</a>. Runtime is required if the deployment package is a .zip file archive.</p> <p>The following list includes deprecated runtimes. For more information, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/lambda-runtimes.html#runtime-support-policy">Runtime deprecation policy</a>.</p>',
            ),
          ),
          DeadLetterConfig: v.pipe(
            v.partial(
              v.object({
                TargetArn: v.intersect([
                  ResourceArnSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The Amazon Resource Name (ARN) of an Amazon SQS queue or Amazon SNS topic.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description(
              'The <a href="https://docs.aws.amazon.com/lambda/latest/dg/invocation-async.html#dlq">dead-letter queue</a> for failed asynchronous invocations.',
            ),
          ),
          KMSKeyArn: v.pipe(
            v.pipe(v.string(), v.regex(/(arn:(aws[a-zA-Z-]*)?:[a-z0-9-.]+:.*)|()/)),
            v.description(
              "The ARN of the Key Management Service (KMS) customer managed key that's used to encrypt your function's <a href=\"https://docs.aws.amazon.com/lambda/latest/dg/configuration-envvars.html#configuration-envvars-encryption\">environment variables</a>. When <a href=\"https://docs.aws.amazon.com/lambda/latest/dg/snapstart-security.html\">Lambda SnapStart</a> is activated, Lambda also uses this key is to encrypt your function's snapshot. If you deploy your function using a container image, Lambda also uses this key to encrypt your function when it's deployed. Note that this is not the same key that's used to protect your container image in the Amazon Elastic Container Registry (Amazon ECR). If you don't provide a customer managed key, Lambda uses a default service key.",
            ),
          ),
          TracingConfig: v.pipe(
            v.partial(
              v.object({
                Mode: v.intersect([
                  TracingModeSchema,
                  v.pipe(v.any(), v.description('The tracing mode.')),
                ]),
              }),
            ),
            v.description(
              'The function\'s <a href="https://docs.aws.amazon.com/lambda/latest/dg/services-xray.html">X-Ray</a> tracing configuration. To sample and record incoming requests, set <code>Mode</code> to <code>Active</code>.',
            ),
          ),
          RevisionId: v.pipe(
            v.string(),
            v.description(
              "Update the function only if the revision ID matches the ID that's specified. Use this option to avoid modifying a function that has changed since you last read it.",
            ),
          ),
          Layers: v.pipe(
            v.array(LayerVersionArnSchema),
            v.description(
              'A list of <a href="https://docs.aws.amazon.com/lambda/latest/dg/configuration-layers.html">function layers</a> to add to the function\'s execution environment. Specify each layer by its ARN, including the version.',
            ),
          ),
          FileSystemConfigs: v.pipe(
            v.pipe(v.array(FileSystemConfigSchema), v.maxLength(1)),
            v.description('Connection settings for an Amazon EFS file system.'),
          ),
          ImageConfig: v.pipe(
            v.partial(
              v.object({
                EntryPoint: v.intersect([
                  StringListSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Specifies the entry point to their application, which is typically the location of the runtime executable.',
                    ),
                  ),
                ]),
                Command: v.intersect([
                  StringListSchema,
                  v.pipe(
                    v.any(),
                    v.description('Specifies parameters that you want to pass in with ENTRYPOINT.'),
                  ),
                ]),
                WorkingDirectory: v.intersect([
                  WorkingDirectorySchema,
                  v.pipe(v.any(), v.description('Specifies the working directory.')),
                ]),
              }),
            ),
            v.description(
              'Configuration values that override the container image Dockerfile settings. For more information, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/images-create.html#images-parms">Container image settings</a>.',
            ),
          ),
          EphemeralStorage: v.pipe(
            v.partial(
              v.object({
                Size: v.intersect([
                  EphemeralStorageSizeSchema,
                  v.pipe(
                    v.any(),
                    v.description("The size of the function's <code>/tmp</code> directory."),
                  ),
                ]),
              }),
            ),
            v.description(
              "The size of the function's <code>/tmp</code> directory in MB. The default value is 512, but it can be any whole number between 512 and 10,240 MB.",
            ),
          ),
          SnapStart: v.pipe(
            v.partial(
              v.object({
                ApplyOn: v.intersect([
                  SnapStartApplyOnSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Set to <code>PublishedVersions</code> to create a snapshot of the initialized execution environment when you publish a function version.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description(
              'The function\'s <a href="https://docs.aws.amazon.com/lambda/latest/dg/snapstart.html">Lambda SnapStart</a> setting. Set <code>ApplyOn</code> to <code>PublishedVersions</code> to create a snapshot of the initialized execution environment when you publish a function version.',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2015-03-31/functions/:FunctionName/invocations',
    sValidator(
      'param',
      v.object({
        FunctionName: v.pipe(
          v.string(),
          v.regex(
            /(arn:(aws[a-zA-Z-]*)?:lambda:)?([a-z]{2}(-gov)?-[a-z]+-\d{1}:)?(\d{12}:)?(function:)?([a-zA-Z0-9-_\.]+)(:(\$LATEST|[a-zA-Z0-9-_]+))?/,
          ),
          v.minCodePoints(1),
          v.maxCodePoints(170),
        ),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          Qualifier: v.pipe(
            v.string(),
            v.regex(/(|[a-zA-Z0-9$_-]+)/),
            v.minCodePoints(1),
            v.maxCodePoints(128),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
          'x-amz-invocation-type': v.picklist(['Event', 'RequestResponse', 'DryRun']),
          'x-amz-log-type': v.picklist(['None', 'Tail']),
          'x-amz-client-context': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          Payload: v.pipe(
            v.string(),
            v.description(
              '<p>The JSON that you want to provide to your Lambda function as input.</p> <p>You can enter the JSON directly. For example, <code>--payload \'{ "key": "value" }\'</code>. You can also specify a file path. For example, <code>--payload file://payload.json</code>.</p>',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2015-03-31/functions/',
    sValidator(
      'query',
      v.partial(
        v.object({
          MasterRegion: v.pipe(v.string(), v.regex(/ALL|[a-z]{2}(-gov)?-[a-z]+-\d{1}/)),
          FunctionVersion: v.literal('ALL'),
          Marker: v.string(),
          MaxItems: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 10000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(10000),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2015-03-31/functions/:FunctionName/versions',
    sValidator(
      'param',
      v.object({
        FunctionName: v.pipe(
          v.string(),
          v.regex(
            /(arn:(aws[a-zA-Z-]*)?:lambda:)?([a-z]{2}(-gov)?-[a-z]+-\d{1}:)?(\d{12}:)?(function:)?([a-zA-Z0-9-_\.]+)(:(\$LATEST|[a-zA-Z0-9-_]+))?/,
          ),
          v.minCodePoints(1),
          v.maxCodePoints(170),
        ),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          Marker: v.string(),
          MaxItems: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 10000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(10000),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2015-03-31/functions/:FunctionName/versions',
    sValidator(
      'param',
      v.object({
        FunctionName: v.pipe(
          v.string(),
          v.regex(
            /(arn:(aws[a-zA-Z-]*)?:lambda:)?([a-z]{2}(-gov)?-[a-z]+-\d{1}:)?(\d{12}:)?(function:)?([a-zA-Z0-9-_]+)(:(\$LATEST|[a-zA-Z0-9-_]+))?/,
          ),
          v.minCodePoints(1),
          v.maxCodePoints(140),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          CodeSha256: v.pipe(
            v.string(),
            v.description(
              "Only publish a version if the hash value matches the value that's specified. Use this option to avoid publishing a version if the function code has changed since you last updated it. You can get the hash for the version that you uploaded from the output of <a>UpdateFunctionCode</a>.",
            ),
          ),
          Description: v.pipe(
            v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(256)),
            v.description(
              'A description for the version to override the description in the function configuration.',
            ),
          ),
          RevisionId: v.pipe(
            v.string(),
            v.description(
              "Only update the function if the revision ID matches the ID that's specified. Use this option to avoid publishing a version if the function configuration has changed since you last updated it.",
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/2015-03-31/functions/:FunctionName/policy/:StatementId',
    sValidator(
      'param',
      v.object({
        FunctionName: v.pipe(
          v.string(),
          v.regex(
            /(arn:(aws[a-zA-Z-]*)?:lambda:)?([a-z]{2}(-gov)?-[a-z]+-\d{1}:)?(\d{12}:)?(function:)?([a-zA-Z0-9-_]+)(:(\$LATEST|[a-zA-Z0-9-_]+))?/,
          ),
          v.minCodePoints(1),
          v.maxCodePoints(140),
        ),
        StatementId: v.pipe(
          v.string(),
          v.regex(/([a-zA-Z0-9-_.]+)/),
          v.minCodePoints(1),
          v.maxCodePoints(100),
        ),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          Qualifier: v.pipe(
            v.string(),
            v.regex(/(|[a-zA-Z0-9$_-]+)/),
            v.minCodePoints(1),
            v.maxCodePoints(128),
          ),
          RevisionId: v.string(),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/2015-03-31/functions/:FunctionName/code',
    sValidator(
      'param',
      v.object({
        FunctionName: v.pipe(
          v.string(),
          v.regex(
            /(arn:(aws[a-zA-Z-]*)?:lambda:)?([a-z]{2}(-gov)?-[a-z]+-\d{1}:)?(\d{12}:)?(function:)?([a-zA-Z0-9-_]+)(:(\$LATEST|[a-zA-Z0-9-_]+))?/,
          ),
          v.minCodePoints(1),
          v.maxCodePoints(140),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          ZipFile: v.pipe(
            v.string(),
            v.description(
              'The base64-encoded contents of the deployment package. Amazon Web Services SDK and CLI clients handle the encoding for you. Use only with a function defined with a .zip file archive deployment package.',
            ),
          ),
          S3Bucket: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^[0-9A-Za-z\.\-_]*(?<!\.)$/),
              v.minCodePoints(3),
              v.maxCodePoints(63),
            ),
            v.description(
              'An Amazon S3 bucket in the same Amazon Web Services Region as your function. The bucket can be in a different Amazon Web Services account. Use only with a function defined with a .zip file archive deployment package.',
            ),
          ),
          S3Key: v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024)),
            v.description(
              'The Amazon S3 key of the deployment package. Use only with a function defined with a .zip file archive deployment package.',
            ),
          ),
          S3ObjectVersion: v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024)),
            v.description(
              'For versioned objects, the version of the deployment package object to use.',
            ),
          ),
          ImageUri: v.pipe(
            v.string(),
            v.description(
              'URI of a container image in the Amazon ECR registry. Do not use for a function defined with a .zip file archive.',
            ),
          ),
          Publish: v.pipe(
            v.boolean(),
            v.description(
              'Set to true to publish a new version of the function after updating the code. This has the same effect as calling <a>PublishVersion</a> separately.',
            ),
          ),
          DryRun: v.pipe(
            v.boolean(),
            v.description(
              'Set to true to validate the request parameters and access permissions without modifying the function code.',
            ),
          ),
          RevisionId: v.pipe(
            v.string(),
            v.description(
              "Update the function only if the revision ID matches the ID that's specified. Use this option to avoid modifying a function that has changed since you last read it.",
            ),
          ),
          Architectures: v.pipe(
            v.pipe(v.array(ArchitectureSchema), v.length(1)),
            v.description(
              'The instruction set architecture that the function supports. Enter a string array with one of the valid values (arm64 or x86_64). The default value is <code>x86_64</code>.',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
