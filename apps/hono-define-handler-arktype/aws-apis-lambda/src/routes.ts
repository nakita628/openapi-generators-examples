import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const StringSchema = type('string')

export type String = typeof StringSchema.infer

export const AddLayerVersionPermissionResponseSchema = type({
  'Statement?': type(StringSchema).and(type('unknown').describe('The permission statement.')),
  'RevisionId?': type(StringSchema).and(
    type('unknown').describe('A unique identifier for the current revision of the policy.'),
  ),
})

export type AddLayerVersionPermissionResponse = typeof AddLayerVersionPermissionResponseSchema.infer

export const ServiceExceptionSchema = type('unknown')

export type ServiceException = typeof ServiceExceptionSchema.infer

export const ResourceNotFoundExceptionSchema = type('unknown')

export type ResourceNotFoundException = typeof ResourceNotFoundExceptionSchema.infer

export const ResourceConflictExceptionSchema = type('unknown')

export type ResourceConflictException = typeof ResourceConflictExceptionSchema.infer

export const TooManyRequestsExceptionSchema = type('unknown')

export type TooManyRequestsException = typeof TooManyRequestsExceptionSchema.infer

export const InvalidParameterValueExceptionSchema = type('unknown')

export type InvalidParameterValueException = typeof InvalidParameterValueExceptionSchema.infer

export const PolicyLengthExceededExceptionSchema = type('unknown')

export type PolicyLengthExceededException = typeof PolicyLengthExceededExceptionSchema.infer

export const PreconditionFailedExceptionSchema = type('unknown')

export type PreconditionFailedException = typeof PreconditionFailedExceptionSchema.infer

export const AddPermissionResponseSchema = type({
  'Statement?': type(StringSchema).and(
    type('unknown').describe("The permission statement that's added to the function policy."),
  ),
})

export type AddPermissionResponse = typeof AddPermissionResponseSchema.infer

export const FunctionArnSchema = type('string').and(
  /arn:(aws[a-zA-Z-]*)?:lambda:[a-z]{2}(-gov)?-[a-z]+-\d{1}:\d{12}:function:[a-zA-Z0-9-_]+(:(\$LATEST|[a-zA-Z0-9-_]+))?/,
)

export type FunctionArn = typeof FunctionArnSchema.infer

export const AliasSchema = type('string')
  .and(/(?!^[0-9]+$)([a-zA-Z0-9-_]+)/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type Alias = typeof AliasSchema.infer

export const VersionSchema = type('string')
  .and(/(\$LATEST|[0-9]+)/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type Version = typeof VersionSchema.infer

export const DescriptionSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type Description = typeof DescriptionSchema.infer

export const WeightSchema = type('number >= 0 & number <= 1')

export type Weight = typeof WeightSchema.infer

export const AdditionalVersionWeightsSchema = type({ '[string]': WeightSchema })

export type AdditionalVersionWeights = typeof AdditionalVersionWeightsSchema.infer

export const AliasRoutingConfigurationSchema = type({
  'AdditionalVersionWeights?': type(AdditionalVersionWeightsSchema).and(
    type('unknown').describe(
      "The second version, and the percentage of traffic that's routed to it.",
    ),
  ),
}).describe(
  'The <a href="https://docs.aws.amazon.com/lambda/latest/dg/lambda-traffic-shifting-using-aliases.html">traffic-shifting</a> configuration of a Lambda function alias.',
)

export type AliasRoutingConfiguration = typeof AliasRoutingConfigurationSchema.infer

export const AliasConfigurationSchema = type({
  'AliasArn?': type(FunctionArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the alias.'),
  ),
  'Name?': type(AliasSchema).and(type('unknown').describe('The name of the alias.')),
  'FunctionVersion?': type(VersionSchema).and(
    type('unknown').describe('The function version that the alias invokes.'),
  ),
  'Description?': type(DescriptionSchema).and(
    type('unknown').describe('A description of the alias.'),
  ),
  'RoutingConfig?': type(AliasRoutingConfigurationSchema).and(
    type('unknown').describe(
      'The <a href="https://docs.aws.amazon.com/lambda/latest/dg/lambda-traffic-shifting-using-aliases.html">routing configuration</a> of the alias.',
    ),
  ),
  'RevisionId?': type(StringSchema).and(
    type('unknown').describe('A unique identifier that changes when you update the alias.'),
  ),
}).describe(
  'Provides configuration information about a Lambda function <a href="https://docs.aws.amazon.com/lambda/latest/dg/configuration-aliases.html">alias</a>.',
)

export type AliasConfiguration = typeof AliasConfigurationSchema.infer

export const CodeSigningConfigIdSchema = type('string').and(/csc-[a-zA-Z0-9-_\.]{17}/)

export type CodeSigningConfigId = typeof CodeSigningConfigIdSchema.infer

export const CodeSigningConfigArnSchema = type('string')
  .and(
    /arn:(aws[a-zA-Z-]*)?:lambda:[a-z]{2}((-gov)|(-iso(b?)))?-[a-z]+-\d{1}:\d{12}:code-signing-config:csc-[a-z0-9]{17}/,
  )
  .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))

export type CodeSigningConfigArn = typeof CodeSigningConfigArnSchema.infer

export const ArnSchema = type('string').and(
  /arn:(aws[a-zA-Z0-9-]*):([a-zA-Z0-9\-])+:([a-z]{2}(-gov)?-[a-z]+-\d{1})?:(\d{12})?:(.*)/,
)

export type Arn = typeof ArnSchema.infer

export const SigningProfileVersionArnsSchema = type(type(ArnSchema).array()).and(
  type('1 <= unknown[] <= 20'),
)

export type SigningProfileVersionArns = typeof SigningProfileVersionArnsSchema.infer

export const AllowedPublishersSchema = type({
  SigningProfileVersionArns: type(SigningProfileVersionArnsSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) for each of the signing profiles. A signing profile defines a trusted user who can sign a code package. ',
    ),
  ),
}).describe('List of signing profiles that can sign a code package. ')

export type AllowedPublishers = typeof AllowedPublishersSchema.infer

export const CodeSigningPolicySchema = type("'Warn' | 'Enforce'")

export type CodeSigningPolicy = typeof CodeSigningPolicySchema.infer

export const CodeSigningPoliciesSchema = type({
  'UntrustedArtifactOnDeployment?': type(CodeSigningPolicySchema).and(
    type('unknown').describe(
      '<p>Code signing configuration policy for deployment validation failure. If you set the policy to <code>Enforce</code>, Lambda blocks the deployment request if signature validation checks fail. If you set the policy to <code>Warn</code>, Lambda allows the deployment and creates a CloudWatch log. </p> <p>Default value: <code>Warn</code> </p>',
    ),
  ),
}).describe(
  'Code signing configuration <a href="https://docs.aws.amazon.com/lambda/latest/dg/configuration-codesigning.html#config-codesigning-policies">policies</a> specify the validation failure action for signature mismatch or expiry.',
)

export type CodeSigningPolicies = typeof CodeSigningPoliciesSchema.infer

export const TimestampSchema = type('string')

export type Timestamp = typeof TimestampSchema.infer

export const CodeSigningConfigSchema = type({
  CodeSigningConfigId: type(CodeSigningConfigIdSchema).and(
    type('unknown').describe('Unique identifer for the Code signing configuration.'),
  ),
  CodeSigningConfigArn: type(CodeSigningConfigArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the Code signing configuration.'),
  ),
  'Description?': type(DescriptionSchema).and(
    type('unknown').describe('Code signing configuration description.'),
  ),
  AllowedPublishers: type(AllowedPublishersSchema).and(
    type('unknown').describe('List of allowed publishers.'),
  ),
  CodeSigningPolicies: type(CodeSigningPoliciesSchema).and(
    type('unknown').describe(
      'The code signing policy controls the validation failure action for signature mismatch or expiry.',
    ),
  ),
  LastModified: type(TimestampSchema).and(
    type('unknown').describe(
      'The date and time that the Code signing configuration was last modified, in ISO-8601 format (YYYY-MM-DDThh:mm:ss.sTZD). ',
    ),
  ),
}).describe(
  'Details about a <a href="https://docs.aws.amazon.com/lambda/latest/dg/configuration-codesigning.html">Code signing configuration</a>. ',
)

export type CodeSigningConfig = typeof CodeSigningConfigSchema.infer

export const CreateCodeSigningConfigResponseSchema = type({
  CodeSigningConfig: type(CodeSigningConfigSchema).and(
    type('unknown').describe('The code signing configuration.'),
  ),
})

export type CreateCodeSigningConfigResponse = typeof CreateCodeSigningConfigResponseSchema.infer

export const EventSourcePositionSchema = type("'TRIM_HORIZON' | 'LATEST' | 'AT_TIMESTAMP'")

export type EventSourcePosition = typeof EventSourcePositionSchema.infer

export const DateSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type Date = typeof DateSchema.infer

export const BatchSizeSchema = type('number.integer >= 1 & number.integer <= 10000')

export type BatchSize = typeof BatchSizeSchema.infer

export const MaximumBatchingWindowInSecondsSchema = type(
  'number.integer >= 0 & number.integer <= 300',
)

export type MaximumBatchingWindowInSeconds = typeof MaximumBatchingWindowInSecondsSchema.infer

export const ParallelizationFactorSchema = type('number.integer >= 1 & number.integer <= 10')

export type ParallelizationFactor = typeof ParallelizationFactorSchema.infer

export const PatternSchema = type('string')
  .and(/.*/)
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'))

export type Pattern = typeof PatternSchema.infer

export const FilterSchema = type({
  'Pattern?': type(PatternSchema).and(
    type('unknown').describe(
      ' A filter pattern. For more information on the syntax of a filter pattern, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/invocation-eventfiltering.html#filtering-syntax"> Filter rule syntax</a>. ',
    ),
  ),
}).describe(
  ' A structure within a <code>FilterCriteria</code> object that defines an event filtering pattern. ',
)

export type Filter = typeof FilterSchema.infer

export const FilterListSchema = type(FilterSchema).array()

export type FilterList = typeof FilterListSchema.infer

export const FilterCriteriaSchema = type({
  'Filters?': type(FilterListSchema).and(type('unknown').describe(' A list of filters. ')),
}).describe(' An object that contains the filters for an event source. ')

export type FilterCriteria = typeof FilterCriteriaSchema.infer

export const DestinationArnSchema = type('string')
  .and(/^$|arn:(aws[a-zA-Z0-9-]*):([a-zA-Z0-9\-])+:([a-z]{2}(-gov)?-[a-z]+-\d{1})?:(\d{12})?:(.*)/)
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 350 || ctx.mustBe('at most 350 characters'))

export type DestinationArn = typeof DestinationArnSchema.infer

export const OnSuccessSchema = type({
  'Destination?': type(DestinationArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the destination resource.'),
  ),
}).describe('A destination for events that were processed successfully.')

export type OnSuccess = typeof OnSuccessSchema.infer

export const OnFailureSchema = type({
  'Destination?': type(DestinationArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the destination resource.'),
  ),
}).describe('A destination for events that failed processing.')

export type OnFailure = typeof OnFailureSchema.infer

export const DestinationConfigSchema = type({
  'OnSuccess?': type(OnSuccessSchema).and(
    type('unknown').describe('The destination configuration for successful invocations.'),
  ),
  'OnFailure?': type(OnFailureSchema).and(
    type('unknown').describe('The destination configuration for failed invocations.'),
  ),
}).describe(
  'A configuration object that specifies the destination of an event after Lambda processes it.',
)

export type DestinationConfig = typeof DestinationConfigSchema.infer

export const TopicSchema = type('string')
  .and(/^[^.]([a-zA-Z0-9\-_.]+)/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 249 || ctx.mustBe('at most 249 characters'))

export type Topic = typeof TopicSchema.infer

export const TopicsSchema = type(type(TopicSchema).array()).and(type('unknown[] == 1'))

export type Topics = typeof TopicsSchema.infer

export const QueueSchema = type('string')
  .and(/[\s\S]*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))

export type Queue = typeof QueueSchema.infer

export const QueuesSchema = type(type(QueueSchema).array()).and(type('unknown[] == 1'))

export type Queues = typeof QueuesSchema.infer

export const SourceAccessTypeSchema = type(
  "'BASIC_AUTH' | 'VPC_SUBNET' | 'VPC_SECURITY_GROUP' | 'SASL_SCRAM_512_AUTH' | 'SASL_SCRAM_256_AUTH' | 'VIRTUAL_HOST' | 'CLIENT_CERTIFICATE_TLS_AUTH' | 'SERVER_ROOT_CA_CERTIFICATE'",
)

export type SourceAccessType = typeof SourceAccessTypeSchema.infer

export const URISchema = type('string')
  .and(/[a-zA-Z0-9-\/*:_+=.@-]*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))

export type URI = typeof URISchema.infer

export const SourceAccessConfigurationSchema = type({
  'Type?': type(SourceAccessTypeSchema).and(
    type('unknown').describe(
      '<p>The type of authentication protocol, VPC components, or virtual host for your event source. For example: <code>"Type":"SASL_SCRAM_512_AUTH"</code>.</p> <ul> <li> <p> <code>BASIC_AUTH</code> – (Amazon MQ) The Secrets Manager secret that stores your broker credentials.</p> </li> <li> <p> <code>BASIC_AUTH</code> – (Self-managed Apache Kafka) The Secrets Manager ARN of your secret key used for SASL/PLAIN authentication of your Apache Kafka brokers.</p> </li> <li> <p> <code>VPC_SUBNET</code> – (Self-managed Apache Kafka) The subnets associated with your VPC. Lambda connects to these subnets to fetch data from your self-managed Apache Kafka cluster.</p> </li> <li> <p> <code>VPC_SECURITY_GROUP</code> – (Self-managed Apache Kafka) The VPC security group used to manage access to your self-managed Apache Kafka brokers.</p> </li> <li> <p> <code>SASL_SCRAM_256_AUTH</code> – (Self-managed Apache Kafka) The Secrets Manager ARN of your secret key used for SASL SCRAM-256 authentication of your self-managed Apache Kafka brokers.</p> </li> <li> <p> <code>SASL_SCRAM_512_AUTH</code> – (Amazon MSK, Self-managed Apache Kafka) The Secrets Manager ARN of your secret key used for SASL SCRAM-512 authentication of your self-managed Apache Kafka brokers.</p> </li> <li> <p> <code>VIRTUAL_HOST</code> –- (RabbitMQ) The name of the virtual host in your RabbitMQ broker. Lambda uses this RabbitMQ host as the event source. This property cannot be specified in an UpdateEventSourceMapping API call.</p> </li> <li> <p> <code>CLIENT_CERTIFICATE_TLS_AUTH</code> – (Amazon MSK, self-managed Apache Kafka) The Secrets Manager ARN of your secret key containing the certificate chain (X.509 PEM), private key (PKCS#8 PEM), and private key password (optional) used for mutual TLS authentication of your MSK/Apache Kafka brokers.</p> </li> <li> <p> <code>SERVER_ROOT_CA_CERTIFICATE</code> – (Self-managed Apache Kafka) The Secrets Manager ARN of your secret key containing the root CA certificate (X.509 PEM) used for TLS encryption of your Apache Kafka brokers. </p> </li> </ul>',
    ),
  ),
  'URI?': type(URISchema).and(
    type('unknown').describe(
      'The value for your chosen configuration in <code>Type</code>. For example: <code>"URI": "arn:aws:secretsmanager:us-east-1:01234567890:secret:MyBrokerSecretName"</code>.',
    ),
  ),
}).describe(
  'To secure and define access to your event source, you can specify the authentication protocol, VPC components, or virtual host.',
)

export type SourceAccessConfiguration = typeof SourceAccessConfigurationSchema.infer

export const SourceAccessConfigurationsSchema = type(
  type(SourceAccessConfigurationSchema).array(),
).and(type('0 <= unknown[] <= 22'))

export type SourceAccessConfigurations = typeof SourceAccessConfigurationsSchema.infer

export const EndpointSchema = type('string')
  .and(
    /^(([a-zA-Z0-9]|[a-zA-Z0-9][a-zA-Z0-9\-]*[a-zA-Z0-9])\.)*([A-Za-z0-9]|[A-Za-z0-9][A-Za-z0-9\-]*[A-Za-z0-9]):[0-9]{1,5}/,
  )
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters'))

export type Endpoint = typeof EndpointSchema.infer

export const EndpointListsSchema = type(type(EndpointSchema).array()).and(
  type('1 <= unknown[] <= 10'),
)

export type EndpointLists = typeof EndpointListsSchema.infer

export const EndpointsSchema = type({ '[string]': EndpointListsSchema })

export type Endpoints = typeof EndpointsSchema.infer

export const SelfManagedEventSourceSchema = type({
  'Endpoints?': type(EndpointsSchema).and(
    type('unknown').describe(
      'The list of bootstrap servers for your Kafka brokers in the following format: <code>"KAFKA_BOOTSTRAP_SERVERS": ["abc.xyz.com:xxxx","abc2.xyz.com:xxxx"]</code>.',
    ),
  ),
}).describe('The self-managed Apache Kafka cluster for your event source.')

export type SelfManagedEventSource = typeof SelfManagedEventSourceSchema.infer

export const MaximumRecordAgeInSecondsSchema = type(
  'number.integer >= -1 & number.integer <= 604800',
)

export type MaximumRecordAgeInSeconds = typeof MaximumRecordAgeInSecondsSchema.infer

export const BisectBatchOnFunctionErrorSchema = type('boolean')

export type BisectBatchOnFunctionError = typeof BisectBatchOnFunctionErrorSchema.infer

export const MaximumRetryAttemptsEventSourceMappingSchema = type(
  'number.integer >= -1 & number.integer <= 10000',
)

export type MaximumRetryAttemptsEventSourceMapping =
  typeof MaximumRetryAttemptsEventSourceMappingSchema.infer

export const TumblingWindowInSecondsSchema = type('number.integer >= 0 & number.integer <= 900')

export type TumblingWindowInSeconds = typeof TumblingWindowInSecondsSchema.infer

export const FunctionResponseTypeSchema = type("'ReportBatchItemFailures'")

export type FunctionResponseType = typeof FunctionResponseTypeSchema.infer

export const FunctionResponseTypeListSchema = type(type(FunctionResponseTypeSchema).array()).and(
  type('0 <= unknown[] <= 1'),
)

export type FunctionResponseTypeList = typeof FunctionResponseTypeListSchema.infer

export const AmazonManagedKafkaEventSourceConfigSchema = type({
  'ConsumerGroupId?': type(URISchema).and(
    type('unknown').describe(
      'The identifier for the Kafka consumer group to join. The consumer group ID must be unique among all your Kafka event sources. After creating a Kafka event source mapping with the consumer group ID specified, you cannot update this value. For more information, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/with-msk.html#services-msk-consumer-group-id">Customizable consumer group ID</a>.',
    ),
  ),
}).describe(
  'Specific configuration settings for an Amazon Managed Streaming for Apache Kafka (Amazon MSK) event source.',
)

export type AmazonManagedKafkaEventSourceConfig =
  typeof AmazonManagedKafkaEventSourceConfigSchema.infer

export const SelfManagedKafkaEventSourceConfigSchema = type({
  'ConsumerGroupId?': type(URISchema).and(
    type('unknown').describe(
      'The identifier for the Kafka consumer group to join. The consumer group ID must be unique among all your Kafka event sources. After creating a Kafka event source mapping with the consumer group ID specified, you cannot update this value. For more information, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/with-msk.html#services-msk-consumer-group-id">Customizable consumer group ID</a>.',
    ),
  ),
}).describe('Specific configuration settings for a self-managed Apache Kafka event source.')

export type SelfManagedKafkaEventSourceConfig = typeof SelfManagedKafkaEventSourceConfigSchema.infer

export const MaximumConcurrencySchema = type('number.integer >= 2 & number.integer <= 1000')

export type MaximumConcurrency = typeof MaximumConcurrencySchema.infer

export const ScalingConfigSchema = type({
  'MaximumConcurrency?': type(MaximumConcurrencySchema).and(
    type('unknown').describe(
      'Limits the number of concurrent instances that the Amazon SQS event source can invoke.',
    ),
  ),
}).describe(
  '(Amazon SQS only) The scaling configuration for the event source. To remove the configuration, pass an empty value.',
)

export type ScalingConfig = typeof ScalingConfigSchema.infer

export const DatabaseNameSchema = type('string')
  .and(/[^ \/\.$\x22]*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters'))

export type DatabaseName = typeof DatabaseNameSchema.infer

export const CollectionNameSchema = type('string')
  .and(/(^(?!(system\x2e)))(^[_a-zA-Z0-9])([^$]*)/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 57 || ctx.mustBe('at most 57 characters'))

export type CollectionName = typeof CollectionNameSchema.infer

export const FullDocumentSchema = type("'UpdateLookup' | 'Default'")

export type FullDocument = typeof FullDocumentSchema.infer

export const DocumentDBEventSourceConfigSchema = type({
  'DatabaseName?': type(DatabaseNameSchema).and(
    type('unknown').describe(
      ' The name of the database to consume within the DocumentDB cluster. ',
    ),
  ),
  'CollectionName?': type(CollectionNameSchema).and(
    type('unknown').describe(
      ' The name of the collection to consume within the database. If you do not specify a collection, Lambda consumes all collections. ',
    ),
  ),
  'FullDocument?': type(FullDocumentSchema).and(
    type('unknown').describe(
      ' Determines what DocumentDB sends to your event stream during document update operations. If set to UpdateLookup, DocumentDB sends a delta describing the changes, along with a copy of the entire document. Otherwise, DocumentDB sends only a partial document that contains the changes. ',
    ),
  ),
}).describe(' Specific configuration settings for a DocumentDB event source. ')

export type DocumentDBEventSourceConfig = typeof DocumentDBEventSourceConfigSchema.infer

export const EventSourceMappingConfigurationSchema = type({
  'UUID?': type(StringSchema).and(
    type('unknown').describe('The identifier of the event source mapping.'),
  ),
  'StartingPosition?': type(EventSourcePositionSchema).and(
    type('unknown').describe(
      'The position in a stream from which to start reading. Required for Amazon Kinesis and Amazon DynamoDB Stream event sources. <code>AT_TIMESTAMP</code> is supported only for Amazon Kinesis streams, Amazon DocumentDB, Amazon MSK, and self-managed Apache Kafka.',
    ),
  ),
  'StartingPositionTimestamp?': type(DateSchema).and(
    type('unknown').describe(
      'With <code>StartingPosition</code> set to <code>AT_TIMESTAMP</code>, the time from which to start reading. <code>StartingPositionTimestamp</code> cannot be in the future.',
    ),
  ),
  'BatchSize?': type(BatchSizeSchema).and(
    type('unknown').describe(
      '<p>The maximum number of records in each batch that Lambda pulls from your stream or queue and sends to your function. Lambda passes all of the records in the batch to the function in a single call, up to the payload limit for synchronous invocation (6 MB).</p> <p>Default value: Varies by service. For Amazon SQS, the default is 10. For all other services, the default is 100.</p> <p>Related setting: When you set <code>BatchSize</code> to a value greater than 10, you must set <code>MaximumBatchingWindowInSeconds</code> to at least 1.</p>',
    ),
  ),
  'MaximumBatchingWindowInSeconds?': type(MaximumBatchingWindowInSecondsSchema).and(
    type('unknown').describe(
      '<p>The maximum amount of time, in seconds, that Lambda spends gathering records before invoking the function. You can configure <code>MaximumBatchingWindowInSeconds</code> to any value from 0 seconds to 300 seconds in increments of seconds.</p> <p>For streams and Amazon SQS event sources, the default batching window is 0 seconds. For Amazon MSK, Self-managed Apache Kafka, Amazon MQ, and DocumentDB event sources, the default batching window is 500 ms. Note that because you can only change <code>MaximumBatchingWindowInSeconds</code> in increments of seconds, you cannot revert back to the 500 ms default batching window after you have changed it. To restore the default batching window, you must create a new event source mapping.</p> <p>Related setting: For streams and Amazon SQS event sources, when you set <code>BatchSize</code> to a value greater than 10, you must set <code>MaximumBatchingWindowInSeconds</code> to at least 1.</p>',
    ),
  ),
  'ParallelizationFactor?': type(ParallelizationFactorSchema).and(
    type('unknown').describe(
      '(Kinesis and DynamoDB Streams only) The number of batches to process concurrently from each shard. The default value is 1.',
    ),
  ),
  'EventSourceArn?': type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the event source.'),
  ),
  'FilterCriteria?': type(FilterCriteriaSchema).and(
    type('unknown').describe(
      'An object that defines the filter criteria that determine whether Lambda should process an event. For more information, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/invocation-eventfiltering.html">Lambda event filtering</a>.',
    ),
  ),
  'FunctionArn?': type(FunctionArnSchema).and(
    type('unknown').describe('The ARN of the Lambda function.'),
  ),
  'LastModified?': type(DateSchema).and(
    type('unknown').describe(
      'The date that the event source mapping was last updated or that its state changed.',
    ),
  ),
  'LastProcessingResult?': type(StringSchema).and(
    type('unknown').describe('The result of the last Lambda invocation of your function.'),
  ),
  'State?': type(StringSchema).and(
    type('unknown').describe(
      'The state of the event source mapping. It can be one of the following: <code>Creating</code>, <code>Enabling</code>, <code>Enabled</code>, <code>Disabling</code>, <code>Disabled</code>, <code>Updating</code>, or <code>Deleting</code>.',
    ),
  ),
  'StateTransitionReason?': type(StringSchema).and(
    type('unknown').describe(
      'Indicates whether a user or Lambda made the last change to the event source mapping.',
    ),
  ),
  'DestinationConfig?': type(DestinationConfigSchema).and(
    type('unknown').describe(
      '(Kinesis and DynamoDB Streams only) An Amazon SQS queue or Amazon SNS topic destination for discarded records.',
    ),
  ),
  'Topics?': type(TopicsSchema).and(type('unknown').describe('The name of the Kafka topic.')),
  'Queues?': type(QueuesSchema).and(
    type('unknown').describe(
      ' (Amazon MQ) The name of the Amazon MQ broker destination queue to consume.',
    ),
  ),
  'SourceAccessConfigurations?': type(SourceAccessConfigurationsSchema).and(
    type('unknown').describe(
      'An array of the authentication protocol, VPC components, or virtual host to secure and define your event source.',
    ),
  ),
  'SelfManagedEventSource?': type(SelfManagedEventSourceSchema).and(
    type('unknown').describe('The self-managed Apache Kafka cluster for your event source.'),
  ),
  'MaximumRecordAgeInSeconds?': type(MaximumRecordAgeInSecondsSchema).and(
    type('unknown').describe(
      "<p>(Kinesis and DynamoDB Streams only) Discard records older than the specified age. The default value is -1, which sets the maximum age to infinite. When the value is set to infinite, Lambda never discards old records.</p> <note> <p>The minimum valid value for maximum record age is 60s. Although values less than 60 and greater than -1 fall within the parameter's absolute range, they are not allowed</p> </note>",
    ),
  ),
  'BisectBatchOnFunctionError?': type(BisectBatchOnFunctionErrorSchema).and(
    type('unknown').describe(
      '(Kinesis and DynamoDB Streams only) If the function returns an error, split the batch in two and retry. The default value is false.',
    ),
  ),
  'MaximumRetryAttempts?': type(MaximumRetryAttemptsEventSourceMappingSchema).and(
    type('unknown').describe(
      '(Kinesis and DynamoDB Streams only) Discard records after the specified number of retries. The default value is -1, which sets the maximum number of retries to infinite. When MaximumRetryAttempts is infinite, Lambda retries failed records until the record expires in the event source.',
    ),
  ),
  'TumblingWindowInSeconds?': type(TumblingWindowInSecondsSchema).and(
    type('unknown').describe(
      '(Kinesis and DynamoDB Streams only) The duration in seconds of a processing window for DynamoDB and Kinesis Streams event sources. A value of 0 seconds indicates no tumbling window.',
    ),
  ),
  'FunctionResponseTypes?': type(FunctionResponseTypeListSchema).and(
    type('unknown').describe(
      '(Kinesis, DynamoDB Streams, and Amazon SQS) A list of current response type enums applied to the event source mapping.',
    ),
  ),
  'AmazonManagedKafkaEventSourceConfig?': type(AmazonManagedKafkaEventSourceConfigSchema).and(
    type('unknown').describe(
      'Specific configuration settings for an Amazon Managed Streaming for Apache Kafka (Amazon MSK) event source.',
    ),
  ),
  'SelfManagedKafkaEventSourceConfig?': type(SelfManagedKafkaEventSourceConfigSchema).and(
    type('unknown').describe(
      'Specific configuration settings for a self-managed Apache Kafka event source.',
    ),
  ),
  'ScalingConfig?': type(ScalingConfigSchema).and(
    type('unknown').describe(
      '(Amazon SQS only) The scaling configuration for the event source. For more information, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/with-sqs.html#events-sqs-max-concurrency">Configuring maximum concurrency for Amazon SQS event sources</a>.',
    ),
  ),
  'DocumentDBEventSourceConfig?': type(DocumentDBEventSourceConfigSchema).and(
    type('unknown').describe('Specific configuration settings for a DocumentDB event source.'),
  ),
}).describe(
  'A mapping between an Amazon Web Services resource and a Lambda function. For details, see <a>CreateEventSourceMapping</a>.',
)

export type EventSourceMappingConfiguration = typeof EventSourceMappingConfigurationSchema.infer

export const NamespacedFunctionNameSchema = type('string')
  .and(
    /(arn:(aws[a-zA-Z-]*)?:lambda:)?([a-z]{2}(-gov)?-[a-z]+-\d{1}:)?(\d{12}:)?(function:)?([a-zA-Z0-9-_\.]+)(:(\$LATEST|[a-zA-Z0-9-_]+))?/,
  )
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 170 || ctx.mustBe('at most 170 characters'))

export type NamespacedFunctionName = typeof NamespacedFunctionNameSchema.infer

export const NameSpacedFunctionArnSchema = type('string').and(
  /arn:(aws[a-zA-Z-]*)?:lambda:[a-z]{2}(-gov)?-[a-z]+-\d{1}:\d{12}:function:[a-zA-Z0-9-_\.]+(:(\$LATEST|[a-zA-Z0-9-_]+))?/,
)

export type NameSpacedFunctionArn = typeof NameSpacedFunctionArnSchema.infer

export const RuntimeSchema = type.enumerated(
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
)

export type Runtime = typeof RuntimeSchema.infer

export const RoleArnSchema = type('string').and(
  /arn:(aws[a-zA-Z-]*)?:iam::\d{12}:role\/?[a-zA-Z_0-9+=,.@\-_\/]+/,
)

export type RoleArn = typeof RoleArnSchema.infer

export const HandlerSchema = type('string')
  .and(/[^\s]+/)
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type Handler = typeof HandlerSchema.infer

export const LongSchema = type('number.integer')

export type Long = typeof LongSchema.infer

export const TimeoutSchema = type('number.integer >= 1')

export type Timeout = typeof TimeoutSchema.infer

export const MemorySizeSchema = type('number.integer >= 128 & number.integer <= 10240')

export type MemorySize = typeof MemorySizeSchema.infer

export const SubnetIdSchema = type('string')

export type SubnetId = typeof SubnetIdSchema.infer

export const SubnetIdsSchema = type(type(SubnetIdSchema).array()).and(type('unknown[] <= 16'))

export type SubnetIds = typeof SubnetIdsSchema.infer

export const SecurityGroupIdSchema = type('string')

export type SecurityGroupId = typeof SecurityGroupIdSchema.infer

export const SecurityGroupIdsSchema = type(type(SecurityGroupIdSchema).array()).and(
  type('unknown[] <= 5'),
)

export type SecurityGroupIds = typeof SecurityGroupIdsSchema.infer

export const VpcIdSchema = type('string')

export type VpcId = typeof VpcIdSchema.infer

export const VpcConfigResponseSchema = type({
  'SubnetIds?': type(SubnetIdsSchema).and(type('unknown').describe('A list of VPC subnet IDs.')),
  'SecurityGroupIds?': type(SecurityGroupIdsSchema).and(
    type('unknown').describe('A list of VPC security group IDs.'),
  ),
  'VpcId?': type(VpcIdSchema).and(type('unknown').describe('The ID of the VPC.')),
}).describe('The VPC security groups and subnets that are attached to a Lambda function.')

export type VpcConfigResponse = typeof VpcConfigResponseSchema.infer

export const ResourceArnSchema = type('string').and(/(arn:(aws[a-zA-Z-]*)?:[a-z0-9-.]+:.*)|()/)

export type ResourceArn = typeof ResourceArnSchema.infer

export const DeadLetterConfigSchema = type({
  'TargetArn?': type(ResourceArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of an Amazon SQS queue or Amazon SNS topic.',
    ),
  ),
}).describe(
  'The <a href="https://docs.aws.amazon.com/lambda/latest/dg/invocation-async.html#dlq">dead-letter queue</a> for failed asynchronous invocations.',
)

export type DeadLetterConfig = typeof DeadLetterConfigSchema.infer

export const EnvironmentVariableValueSchema = type('string')

export type EnvironmentVariableValue = typeof EnvironmentVariableValueSchema.infer

export const EnvironmentVariablesSchema = type({ '[string]': EnvironmentVariableValueSchema })

export type EnvironmentVariables = typeof EnvironmentVariablesSchema.infer

export const SensitiveStringSchema = type('string')

export type SensitiveString = typeof SensitiveStringSchema.infer

export const EnvironmentErrorSchema = type({
  'ErrorCode?': type(StringSchema).and(type('unknown').describe('The error code.')),
  'Message?': type(SensitiveStringSchema).and(type('unknown').describe('The error message.')),
}).describe("Error messages for environment variables that couldn't be applied.")

export type EnvironmentError = typeof EnvironmentErrorSchema.infer

export const EnvironmentResponseSchema = type({
  'Variables?': type(EnvironmentVariablesSchema).and(
    type('unknown').describe('Environment variable key-value pairs. Omitted from CloudTrail logs.'),
  ),
  'Error?': type(EnvironmentErrorSchema).and(
    type('unknown').describe("Error messages for environment variables that couldn't be applied."),
  ),
}).describe(
  'The results of an operation to update or read environment variables. If the operation succeeds, the response contains the environment variables. If it fails, the response contains details about the error.',
)

export type EnvironmentResponse = typeof EnvironmentResponseSchema.infer

export const KMSKeyArnSchema = type('string').and(/(arn:(aws[a-zA-Z-]*)?:[a-z0-9-.]+:.*)|()/)

export type KMSKeyArn = typeof KMSKeyArnSchema.infer

export const TracingModeSchema = type("'Active' | 'PassThrough'")

export type TracingMode = typeof TracingModeSchema.infer

export const TracingConfigResponseSchema = type({
  'Mode?': type(TracingModeSchema).and(type('unknown').describe('The tracing mode.')),
}).describe("The function's X-Ray tracing configuration.")

export type TracingConfigResponse = typeof TracingConfigResponseSchema.infer

export const LayerVersionArnSchema = type('string')
  .and(/arn:[a-zA-Z0-9-]+:lambda:[a-zA-Z0-9-]+:\d{12}:layer:[a-zA-Z0-9-_]+:[0-9]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 140 || ctx.mustBe('at most 140 characters'))

export type LayerVersionArn = typeof LayerVersionArnSchema.infer

export const LayerSchema = type({
  'Arn?': type(LayerVersionArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the function layer.'),
  ),
  'CodeSize?': type(LongSchema).and(
    type('unknown').describe('The size of the layer archive in bytes.'),
  ),
  'SigningProfileVersionArn?': type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) for a signing profile version.'),
  ),
  'SigningJobArn?': type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of a signing job.'),
  ),
}).describe(
  'An <a href="https://docs.aws.amazon.com/lambda/latest/dg/configuration-layers.html">Lambda layer</a>.',
)

export type Layer = typeof LayerSchema.infer

export const LayersReferenceListSchema = type(LayerSchema).array()

export type LayersReferenceList = typeof LayersReferenceListSchema.infer

export const StateSchema = type("'Pending' | 'Active' | 'Inactive' | 'Failed'")

export type State = typeof StateSchema.infer

export const StateReasonSchema = type('string')

export type StateReason = typeof StateReasonSchema.infer

export const StateReasonCodeSchema = type.enumerated(
  'Idle',
  'Creating',
  'Restoring',
  'EniLimitExceeded',
  'InsufficientRolePermissions',
  'InvalidConfiguration',
  'InternalError',
  'SubnetOutOfIPAddresses',
  'InvalidSubnet',
  'InvalidSecurityGroup',
  'ImageDeleted',
  'ImageAccessDenied',
  'InvalidImage',
  'KMSKeyAccessDenied',
  'KMSKeyNotFound',
  'InvalidStateKMSKey',
  'DisabledKMSKey',
  'EFSIOError',
  'EFSMountConnectivityError',
  'EFSMountFailure',
  'EFSMountTimeout',
  'InvalidRuntime',
  'InvalidZipFileException',
  'FunctionError',
)

export type StateReasonCode = typeof StateReasonCodeSchema.infer

export const LastUpdateStatusSchema = type("'Successful' | 'Failed' | 'InProgress'")

export type LastUpdateStatus = typeof LastUpdateStatusSchema.infer

export const LastUpdateStatusReasonSchema = type('string')

export type LastUpdateStatusReason = typeof LastUpdateStatusReasonSchema.infer

export const LastUpdateStatusReasonCodeSchema = type.enumerated(
  'EniLimitExceeded',
  'InsufficientRolePermissions',
  'InvalidConfiguration',
  'InternalError',
  'SubnetOutOfIPAddresses',
  'InvalidSubnet',
  'InvalidSecurityGroup',
  'ImageDeleted',
  'ImageAccessDenied',
  'InvalidImage',
  'KMSKeyAccessDenied',
  'KMSKeyNotFound',
  'InvalidStateKMSKey',
  'DisabledKMSKey',
  'EFSIOError',
  'EFSMountConnectivityError',
  'EFSMountFailure',
  'EFSMountTimeout',
  'InvalidRuntime',
  'InvalidZipFileException',
  'FunctionError',
)

export type LastUpdateStatusReasonCode = typeof LastUpdateStatusReasonCodeSchema.infer

export const FileSystemArnSchema = type('string')
  .and(
    /arn:aws[a-zA-Z-]*:elasticfilesystem:[a-z]{2}((-gov)|(-iso(b?)))?-[a-z]+-\d{1}:\d{12}:access-point\/fsap-[a-f0-9]{17}/,
  )
  .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))

export type FileSystemArn = typeof FileSystemArnSchema.infer

export const LocalMountPathSchema = type('string')
  .and(/^\/mnt\/[a-zA-Z0-9-_.]+$/)
  .narrow((data, ctx) => [...data].length <= 160 || ctx.mustBe('at most 160 characters'))

export type LocalMountPath = typeof LocalMountPathSchema.infer

export const FileSystemConfigSchema = type({
  Arn: type(FileSystemArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the Amazon EFS access point that provides access to the file system.',
    ),
  ),
  LocalMountPath: type(LocalMountPathSchema).and(
    type('unknown').describe(
      'The path where the function can access the file system, starting with <code>/mnt/</code>.',
    ),
  ),
}).describe(
  'Details about the connection between a Lambda function and an <a href="https://docs.aws.amazon.com/lambda/latest/dg/configuration-filesystem.html">Amazon EFS file system</a>.',
)

export type FileSystemConfig = typeof FileSystemConfigSchema.infer

export const FileSystemConfigListSchema = type(type(FileSystemConfigSchema).array()).and(
  type('unknown[] <= 1'),
)

export type FileSystemConfigList = typeof FileSystemConfigListSchema.infer

export const PackageTypeSchema = type("'Zip' | 'Image'")

export type PackageType = typeof PackageTypeSchema.infer

export const StringListSchema = type(type(StringSchema).array()).and(type('unknown[] <= 1500'))

export type StringList = typeof StringListSchema.infer

export const WorkingDirectorySchema = type('string').narrow(
  (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
)

export type WorkingDirectory = typeof WorkingDirectorySchema.infer

export const ImageConfigSchema = type({
  'EntryPoint?': type(StringListSchema).and(
    type('unknown').describe(
      'Specifies the entry point to their application, which is typically the location of the runtime executable.',
    ),
  ),
  'Command?': type(StringListSchema).and(
    type('unknown').describe('Specifies parameters that you want to pass in with ENTRYPOINT.'),
  ),
  'WorkingDirectory?': type(WorkingDirectorySchema).and(
    type('unknown').describe('Specifies the working directory.'),
  ),
}).describe(
  'Configuration values that override the container image Dockerfile settings. For more information, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/images-create.html#images-parms">Container image settings</a>.',
)

export type ImageConfig = typeof ImageConfigSchema.infer

export const ImageConfigErrorSchema = type({
  'ErrorCode?': type(StringSchema).and(type('unknown').describe('Error code.')),
  'Message?': type(SensitiveStringSchema).and(type('unknown').describe('Error message.')),
}).describe('Error response to <code>GetFunctionConfiguration</code>.')

export type ImageConfigError = typeof ImageConfigErrorSchema.infer

export const ImageConfigResponseSchema = type({
  'ImageConfig?': type(ImageConfigSchema).and(
    type('unknown').describe('Configuration values that override the container image Dockerfile.'),
  ),
  'Error?': type(ImageConfigErrorSchema).and(
    type('unknown').describe('Error response to <code>GetFunctionConfiguration</code>.'),
  ),
}).describe('Response to a <code>GetFunctionConfiguration</code> request.')

export type ImageConfigResponse = typeof ImageConfigResponseSchema.infer

export const ArchitectureSchema = type("'x86_64' | 'arm64'")

export type Architecture = typeof ArchitectureSchema.infer

export const ArchitecturesListSchema = type(type(ArchitectureSchema).array()).and(
  type('unknown[] == 1'),
)

export type ArchitecturesList = typeof ArchitecturesListSchema.infer

export const EphemeralStorageSizeSchema = type('number.integer >= 512 & number.integer <= 10240')

export type EphemeralStorageSize = typeof EphemeralStorageSizeSchema.infer

export const EphemeralStorageSchema = type({
  Size: type(EphemeralStorageSizeSchema).and(
    type('unknown').describe("The size of the function's <code>/tmp</code> directory."),
  ),
}).describe(
  "The size of the function's <code>/tmp</code> directory in MB. The default value is 512, but it can be any whole number between 512 and 10,240 MB.",
)

export type EphemeralStorage = typeof EphemeralStorageSchema.infer

export const SnapStartApplyOnSchema = type("'PublishedVersions' | 'None'")

export type SnapStartApplyOn = typeof SnapStartApplyOnSchema.infer

export const SnapStartOptimizationStatusSchema = type("'On' | 'Off'")

export type SnapStartOptimizationStatus = typeof SnapStartOptimizationStatusSchema.infer

export const SnapStartResponseSchema = type({
  'ApplyOn?': type(SnapStartApplyOnSchema).and(
    type('unknown').describe(
      'When set to <code>PublishedVersions</code>, Lambda creates a snapshot of the execution environment when you publish a function version.',
    ),
  ),
  'OptimizationStatus?': type(SnapStartOptimizationStatusSchema).and(
    type('unknown').describe(
      'When you provide a <a href="https://docs.aws.amazon.com/lambda/latest/dg/configuration-versions.html#versioning-versions-using">qualified Amazon Resource Name (ARN)</a>, this response element indicates whether SnapStart is activated for the specified function version.',
    ),
  ),
}).describe(
  'The function\'s <a href="https://docs.aws.amazon.com/lambda/latest/dg/snapstart.html">SnapStart</a> setting.',
)

export type SnapStartResponse = typeof SnapStartResponseSchema.infer

export const RuntimeVersionArnSchema = type('string')
  .and(/^arn:(aws[a-zA-Z-]*):lambda:[a-z]{2}((-gov)|(-iso(b?)))?-[a-z]+-\d{1}::runtime:.+$/)
  .narrow((data, ctx) => [...data].length >= 26 || ctx.mustBe('at least 26 characters'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))

export type RuntimeVersionArn = typeof RuntimeVersionArnSchema.infer

export const RuntimeVersionErrorSchema = type({
  'ErrorCode?': type(StringSchema).and(type('unknown').describe('The error code.')),
  'Message?': type(SensitiveStringSchema).and(type('unknown').describe('The error message.')),
}).describe(
  'Any error returned when the runtime version information for the function could not be retrieved.',
)

export type RuntimeVersionError = typeof RuntimeVersionErrorSchema.infer

export const RuntimeVersionConfigSchema = type({
  'RuntimeVersionArn?': type(RuntimeVersionArnSchema).and(
    type('unknown').describe('The ARN of the runtime version you want the function to use.'),
  ),
  'Error?': type(RuntimeVersionErrorSchema).and(
    type('unknown').describe(
      'Error response when Lambda is unable to retrieve the runtime version for a function.',
    ),
  ),
}).describe('The ARN of the runtime and any errors that occured.')

export type RuntimeVersionConfig = typeof RuntimeVersionConfigSchema.infer

export const FunctionConfigurationSchema = type({
  'FunctionName?': type(NamespacedFunctionNameSchema).and(
    type('unknown').describe('The name of the function.'),
  ),
  'FunctionArn?': type(NameSpacedFunctionArnSchema).and(
    type('unknown').describe("The function's Amazon Resource Name (ARN)."),
  ),
  'Runtime?': type(RuntimeSchema).and(
    type('unknown').describe(
      '<p>The identifier of the function\'s <a href="https://docs.aws.amazon.com/lambda/latest/dg/lambda-runtimes.html">runtime</a>. Runtime is required if the deployment package is a .zip file archive.</p> <p>The following list includes deprecated runtimes. For more information, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/lambda-runtimes.html#runtime-support-policy">Runtime deprecation policy</a>.</p>',
    ),
  ),
  'Role?': type(RoleArnSchema).and(type('unknown').describe("The function's execution role.")),
  'Handler?': type(HandlerSchema).and(
    type('unknown').describe('The function that Lambda calls to begin running your function.'),
  ),
  'CodeSize?': type(LongSchema).and(
    type('unknown').describe("The size of the function's deployment package, in bytes."),
  ),
  'Description?': type(DescriptionSchema).and(
    type('unknown').describe("The function's description."),
  ),
  'Timeout?': type(TimeoutSchema).and(
    type('unknown').describe(
      'The amount of time in seconds that Lambda allows a function to run before stopping it.',
    ),
  ),
  'MemorySize?': type(MemorySizeSchema).and(
    type('unknown').describe('The amount of memory available to the function at runtime.'),
  ),
  'LastModified?': type(TimestampSchema).and(
    type('unknown').describe(
      'The date and time that the function was last updated, in <a href="https://www.w3.org/TR/NOTE-datetime">ISO-8601 format</a> (YYYY-MM-DDThh:mm:ss.sTZD).',
    ),
  ),
  'CodeSha256?': type(StringSchema).and(
    type('unknown').describe("The SHA256 hash of the function's deployment package."),
  ),
  'Version?': type(VersionSchema).and(
    type('unknown').describe('The version of the Lambda function.'),
  ),
  'VpcConfig?': type(VpcConfigResponseSchema).and(
    type('unknown').describe("The function's networking configuration."),
  ),
  'DeadLetterConfig?': type(DeadLetterConfigSchema).and(
    type('unknown').describe("The function's dead letter queue."),
  ),
  'Environment?': type(EnvironmentResponseSchema).and(
    type('unknown').describe(
      'The function\'s <a href="https://docs.aws.amazon.com/lambda/latest/dg/configuration-envvars.html">environment variables</a>. Omitted from CloudTrail logs.',
    ),
  ),
  'KMSKeyArn?': type(KMSKeyArnSchema).and(
    type('unknown').describe(
      'The KMS key that\'s used to encrypt the function\'s <a href="https://docs.aws.amazon.com/lambda/latest/dg/configuration-envvars.html#configuration-envvars-encryption">environment variables</a>. When <a href="https://docs.aws.amazon.com/lambda/latest/dg/snapstart-security.html">Lambda SnapStart</a> is activated, this key is also used to encrypt the function\'s snapshot. This key is returned only if you\'ve configured a customer managed key.',
    ),
  ),
  'TracingConfig?': type(TracingConfigResponseSchema).and(
    type('unknown').describe("The function's X-Ray tracing configuration."),
  ),
  'MasterArn?': type(FunctionArnSchema).and(
    type('unknown').describe('For Lambda@Edge functions, the ARN of the main function.'),
  ),
  'RevisionId?': type(StringSchema).and(
    type('unknown').describe('The latest updated revision of the function or alias.'),
  ),
  'Layers?': type(LayersReferenceListSchema).and(
    type('unknown').describe(
      'The function\'s <a href="https://docs.aws.amazon.com/lambda/latest/dg/configuration-layers.html">layers</a>.',
    ),
  ),
  'State?': type(StateSchema).and(
    type('unknown').describe(
      'The current state of the function. When the state is <code>Inactive</code>, you can reactivate the function by invoking it.',
    ),
  ),
  'StateReason?': type(StateReasonSchema).and(
    type('unknown').describe("The reason for the function's current state."),
  ),
  'StateReasonCode?': type(StateReasonCodeSchema).and(
    type('unknown').describe(
      "The reason code for the function's current state. When the code is <code>Creating</code>, you can't invoke or modify the function.",
    ),
  ),
  'LastUpdateStatus?': type(LastUpdateStatusSchema).and(
    type('unknown').describe(
      'The status of the last update that was performed on the function. This is first set to <code>Successful</code> after function creation completes.',
    ),
  ),
  'LastUpdateStatusReason?': type(LastUpdateStatusReasonSchema).and(
    type('unknown').describe('The reason for the last update that was performed on the function.'),
  ),
  'LastUpdateStatusReasonCode?': type(LastUpdateStatusReasonCodeSchema).and(
    type('unknown').describe(
      'The reason code for the last update that was performed on the function.',
    ),
  ),
  'FileSystemConfigs?': type(FileSystemConfigListSchema).and(
    type('unknown').describe(
      'Connection settings for an <a href="https://docs.aws.amazon.com/lambda/latest/dg/configuration-filesystem.html">Amazon EFS file system</a>.',
    ),
  ),
  'PackageType?': type(PackageTypeSchema).and(
    type('unknown').describe(
      'The type of deployment package. Set to <code>Image</code> for container image and set <code>Zip</code> for .zip file archive.',
    ),
  ),
  'ImageConfigResponse?': type(ImageConfigResponseSchema).and(
    type('unknown').describe("The function's image configuration values."),
  ),
  'SigningProfileVersionArn?': type(ArnSchema).and(
    type('unknown').describe('The ARN of the signing profile version.'),
  ),
  'SigningJobArn?': type(ArnSchema).and(type('unknown').describe('The ARN of the signing job.')),
  'Architectures?': type(ArchitecturesListSchema).and(
    type('unknown').describe(
      'The instruction set architecture that the function supports. Architecture is a string array with one of the valid values. The default architecture value is <code>x86_64</code>.',
    ),
  ),
  'EphemeralStorage?': type(EphemeralStorageSchema).and(
    type('unknown').describe(
      'The size of the function’s <code>/tmp</code> directory in MB. The default value is 512, but it can be any whole number between 512 and 10,240 MB.',
    ),
  ),
  'SnapStart?': type(SnapStartResponseSchema).and(
    type('unknown').describe(
      'Set <code>ApplyOn</code> to <code>PublishedVersions</code> to create a snapshot of the initialized execution environment when you publish a function version. For more information, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/snapstart.html">Improving startup performance with Lambda SnapStart</a>.',
    ),
  ),
  'RuntimeVersionConfig?': type(RuntimeVersionConfigSchema).and(
    type('unknown').describe('The ARN of the runtime and any errors that occured.'),
  ),
}).describe("Details about a function's configuration.")

export type FunctionConfiguration = typeof FunctionConfigurationSchema.infer

export const BlobSchema = type('string')

export type Blob = typeof BlobSchema.infer

export const S3BucketSchema = type('string')
  .and(/^[0-9A-Za-z\.\-_]*(?<!\.)$/)
  .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
  .narrow((data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters'))

export type S3Bucket = typeof S3BucketSchema.infer

export const S3KeySchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type S3Key = typeof S3KeySchema.infer

export const S3ObjectVersionSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type S3ObjectVersion = typeof S3ObjectVersionSchema.infer

export const TagValueSchema = type('string')

export type TagValue = typeof TagValueSchema.infer

export const CodeStorageExceededExceptionSchema = type('unknown')

export type CodeStorageExceededException = typeof CodeStorageExceededExceptionSchema.infer

export const CodeVerificationFailedExceptionSchema = type('unknown')

export type CodeVerificationFailedException = typeof CodeVerificationFailedExceptionSchema.infer

export const InvalidCodeSignatureExceptionSchema = type('unknown')

export type InvalidCodeSignatureException = typeof InvalidCodeSignatureExceptionSchema.infer

export const CodeSigningConfigNotFoundExceptionSchema = type('unknown')

export type CodeSigningConfigNotFoundException =
  typeof CodeSigningConfigNotFoundExceptionSchema.infer

export const FunctionUrlSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 40 || ctx.mustBe('at least 40 characters'))
  .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))

export type FunctionUrl = typeof FunctionUrlSchema.infer

export const FunctionUrlAuthTypeSchema = type("'NONE' | 'AWS_IAM'")

export type FunctionUrlAuthType = typeof FunctionUrlAuthTypeSchema.infer

export const AllowCredentialsSchema = type('boolean')

export type AllowCredentials = typeof AllowCredentialsSchema.infer

export const HeaderSchema = type('string')
  .and(/.*/)
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type Header = typeof HeaderSchema.infer

export const HeadersListSchema = type(type(HeaderSchema).array()).and(type('unknown[] <= 100'))

export type HeadersList = typeof HeadersListSchema.infer

export const MethodSchema = type('string')
  .and(/.*/)
  .narrow((data, ctx) => [...data].length <= 6 || ctx.mustBe('at most 6 characters'))

export type Method = typeof MethodSchema.infer

export const AllowMethodsListSchema = type(type(MethodSchema).array()).and(type('unknown[] <= 6'))

export type AllowMethodsList = typeof AllowMethodsListSchema.infer

export const OriginSchema = type('string')
  .and(/.*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 253 || ctx.mustBe('at most 253 characters'))

export type Origin = typeof OriginSchema.infer

export const AllowOriginsListSchema = type(type(OriginSchema).array()).and(type('unknown[] <= 100'))

export type AllowOriginsList = typeof AllowOriginsListSchema.infer

export const MaxAgeSchema = type('number.integer >= 0 & number.integer <= 86400')

export type MaxAge = typeof MaxAgeSchema.infer

export const CorsSchema = type({
  'AllowCredentials?': type(AllowCredentialsSchema).and(
    type('unknown').describe(
      'Whether to allow cookies or other credentials in requests to your function URL. The default is <code>false</code>.',
    ),
  ),
  'AllowHeaders?': type(HeadersListSchema).and(
    type('unknown').describe(
      'The HTTP headers that origins can include in requests to your function URL. For example: <code>Date</code>, <code>Keep-Alive</code>, <code>X-Custom-Header</code>.',
    ),
  ),
  'AllowMethods?': type(AllowMethodsListSchema).and(
    type('unknown').describe(
      'The HTTP methods that are allowed when calling your function URL. For example: <code>GET</code>, <code>POST</code>, <code>DELETE</code>, or the wildcard character (<code>*</code>).',
    ),
  ),
  'AllowOrigins?': type(AllowOriginsListSchema).and(
    type('unknown').describe(
      '<p>The origins that can access your function URL. You can list any number of specific origins, separated by a comma. For example: <code>https://www.example.com</code>, <code>http://localhost:60905</code>.</p> <p>Alternatively, you can grant access to all origins using the wildcard character (<code>*</code>).</p>',
    ),
  ),
  'ExposeHeaders?': type(HeadersListSchema).and(
    type('unknown').describe(
      'The HTTP headers in your function response that you want to expose to origins that call your function URL. For example: <code>Date</code>, <code>Keep-Alive</code>, <code>X-Custom-Header</code>.',
    ),
  ),
  'MaxAge?': type(MaxAgeSchema).and(
    type('unknown').describe(
      "The maximum amount of time, in seconds, that web browsers can cache results of a preflight request. By default, this is set to <code>0</code>, which means that the browser doesn't cache results.",
    ),
  ),
}).describe(
  'The <a href="https://developer.mozilla.org/en-US/docs/Web/HTTP/CORS">cross-origin resource sharing (CORS)</a> settings for your Lambda function URL. Use CORS to grant access to your function URL from any origin. You can also use CORS to control access for specific HTTP headers and methods in requests to your function URL.',
)

export type Cors = typeof CorsSchema.infer

export const InvokeModeSchema = type("'BUFFERED' | 'RESPONSE_STREAM'")

export type InvokeMode = typeof InvokeModeSchema.infer

export const CreateFunctionUrlConfigResponseSchema = type({
  FunctionUrl: type(FunctionUrlSchema).and(
    type('unknown').describe('The HTTP URL endpoint for your function.'),
  ),
  FunctionArn: type(FunctionArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of your function.'),
  ),
  AuthType: type(FunctionUrlAuthTypeSchema).and(
    type('unknown').describe(
      'The type of authentication that your function URL uses. Set to <code>AWS_IAM</code> if you want to restrict access to authenticated users only. Set to <code>NONE</code> if you want to bypass IAM authentication to create a public endpoint. For more information, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/urls-auth.html">Security and auth model for Lambda function URLs</a>.',
    ),
  ),
  'Cors?': type(CorsSchema).and(
    type('unknown').describe(
      'The <a href="https://developer.mozilla.org/en-US/docs/Web/HTTP/CORS">cross-origin resource sharing (CORS)</a> settings for your function URL.',
    ),
  ),
  CreationTime: type(TimestampSchema).and(
    type('unknown').describe(
      'When the function URL was created, in <a href="https://www.w3.org/TR/NOTE-datetime">ISO-8601 format</a> (YYYY-MM-DDThh:mm:ss.sTZD).',
    ),
  ),
  'InvokeMode?': type(InvokeModeSchema).and(
    type('unknown').describe(
      '<p>Use one of the following options:</p> <ul> <li> <p> <code>BUFFERED</code> – This is the default option. Lambda invokes your function using the <code>Invoke</code> API operation. Invocation results are available when the payload is complete. The maximum payload size is 6 MB.</p> </li> <li> <p> <code>RESPONSE_STREAM</code> – Your function streams payload results as they become available. Lambda invokes your function using the <code>InvokeWithResponseStream</code> API operation. The maximum response payload size is 20 MB, however, you can <a href="https://docs.aws.amazon.com/servicequotas/latest/userguide/request-quota-increase.html">request a quota increase</a>.</p> </li> </ul>',
    ),
  ),
})

export type CreateFunctionUrlConfigResponse = typeof CreateFunctionUrlConfigResponseSchema.infer

export const DeleteCodeSigningConfigResponseSchema = type({})

export type DeleteCodeSigningConfigResponse = typeof DeleteCodeSigningConfigResponseSchema.infer

export const ResourceInUseExceptionSchema = type('unknown')

export type ResourceInUseException = typeof ResourceInUseExceptionSchema.infer

export const IntegerSchema = type('number.integer')

export type Integer = typeof IntegerSchema.infer

export const UnreservedConcurrentExecutionsSchema = type('number.integer >= 0')

export type UnreservedConcurrentExecutions = typeof UnreservedConcurrentExecutionsSchema.infer

export const AccountLimitSchema = type({
  'TotalCodeSize?': type(LongSchema).and(
    type('unknown').describe(
      'The amount of storage space that you can use for all deployment packages and layer archives.',
    ),
  ),
  'CodeSizeUnzipped?': type(LongSchema).and(
    type('unknown').describe(
      "The maximum size of a function's deployment package and layers when they're extracted.",
    ),
  ),
  'CodeSizeZipped?': type(LongSchema).and(
    type('unknown').describe(
      "The maximum size of a deployment package when it's uploaded directly to Lambda. Use Amazon S3 for larger files.",
    ),
  ),
  'ConcurrentExecutions?': type(IntegerSchema).and(
    type('unknown').describe('The maximum number of simultaneous function executions.'),
  ),
  'UnreservedConcurrentExecutions?': type(UnreservedConcurrentExecutionsSchema).and(
    type('unknown').describe(
      "The maximum number of simultaneous function executions, minus the capacity that's reserved for individual functions with <a>PutFunctionConcurrency</a>.",
    ),
  ),
}).describe(
  'Limits that are related to concurrency and storage. All file and storage sizes are in bytes.',
)

export type AccountLimit = typeof AccountLimitSchema.infer

export const AccountUsageSchema = type({
  'TotalCodeSize?': type(LongSchema).and(
    type('unknown').describe(
      "The amount of storage space, in bytes, that's being used by deployment packages and layer archives.",
    ),
  ),
  'FunctionCount?': type(LongSchema).and(
    type('unknown').describe('The number of Lambda functions.'),
  ),
}).describe('The number of functions and amount of storage in use.')

export type AccountUsage = typeof AccountUsageSchema.infer

export const GetAccountSettingsResponseSchema = type({
  'AccountLimit?': type(AccountLimitSchema).and(
    type('unknown').describe('Limits that are related to concurrency and code storage.'),
  ),
  'AccountUsage?': type(AccountUsageSchema).and(
    type('unknown').describe('The number of functions and amount of storage in use.'),
  ),
})

export type GetAccountSettingsResponse = typeof GetAccountSettingsResponseSchema.infer

export const GetCodeSigningConfigResponseSchema = type({
  CodeSigningConfig: type(CodeSigningConfigSchema).and(
    type('unknown').describe('The code signing configuration'),
  ),
})

export type GetCodeSigningConfigResponse = typeof GetCodeSigningConfigResponseSchema.infer

export const FunctionCodeLocationSchema = type({
  'RepositoryType?': type(StringSchema).and(
    type('unknown').describe("The service that's hosting the file."),
  ),
  'Location?': type(StringSchema).and(
    type('unknown').describe(
      'A presigned URL that you can use to download the deployment package.',
    ),
  ),
  'ImageUri?': type(StringSchema).and(
    type('unknown').describe('URI of a container image in the Amazon ECR registry.'),
  ),
  'ResolvedImageUri?': type(StringSchema).and(
    type('unknown').describe('The resolved URI for the image.'),
  ),
}).describe("Details about a function's deployment package.")

export type FunctionCodeLocation = typeof FunctionCodeLocationSchema.infer

export const TagsSchema = type({ '[string]': TagValueSchema })

export type Tags = typeof TagsSchema.infer

export const ReservedConcurrentExecutionsSchema = type('number.integer >= 0')

export type ReservedConcurrentExecutions = typeof ReservedConcurrentExecutionsSchema.infer

export const ConcurrencySchema = type({
  'ReservedConcurrentExecutions?': type(ReservedConcurrentExecutionsSchema).and(
    type('unknown').describe(
      'The number of concurrent executions that are reserved for this function. For more information, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/configuration-concurrency.html">Managing Lambda reserved concurrency</a>.',
    ),
  ),
})

export type Concurrency = typeof ConcurrencySchema.infer

export const GetFunctionResponseSchema = type({
  'Configuration?': type(FunctionConfigurationSchema).and(
    type('unknown').describe('The configuration of the function or version.'),
  ),
  'Code?': type(FunctionCodeLocationSchema).and(
    type('unknown').describe('The deployment package of the function or version.'),
  ),
  'Tags?': type(TagsSchema).and(
    type('unknown').describe(
      'The function\'s <a href="https://docs.aws.amazon.com/lambda/latest/dg/tagging.html">tags</a>.',
    ),
  ),
  'Concurrency?': type(ConcurrencySchema).and(
    type('unknown').describe(
      'The function\'s <a href="https://docs.aws.amazon.com/lambda/latest/dg/concurrent-executions.html">reserved concurrency</a>.',
    ),
  ),
})

export type GetFunctionResponse = typeof GetFunctionResponseSchema.infer

export const FunctionNameSchema = type('string')
  .and(
    /(arn:(aws[a-zA-Z-]*)?:lambda:)?([a-z]{2}(-gov)?-[a-z]+-\d{1}:)?(\d{12}:)?(function:)?([a-zA-Z0-9-_]+)(:(\$LATEST|[a-zA-Z0-9-_]+))?/,
  )
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 140 || ctx.mustBe('at most 140 characters'))

export type FunctionName = typeof FunctionNameSchema.infer

export const GetFunctionCodeSigningConfigResponseSchema = type({
  CodeSigningConfigArn: type(CodeSigningConfigArnSchema).and(
    type('unknown').describe(
      'The The Amazon Resource Name (ARN) of the code signing configuration.',
    ),
  ),
  FunctionName: type(FunctionNameSchema).and(
    type('unknown').describe(
      '<p>The name of the Lambda function.</p> <p class="title"> <b>Name formats</b> </p> <ul> <li> <p> <b>Function name</b> - <code>MyFunction</code>.</p> </li> <li> <p> <b>Function ARN</b> - <code>arn:aws:lambda:us-west-2:123456789012:function:MyFunction</code>.</p> </li> <li> <p> <b>Partial ARN</b> - <code>123456789012:function:MyFunction</code>.</p> </li> </ul> <p>The length constraint applies only to the full ARN. If you specify only the function name, it is limited to 64 characters in length.</p>',
    ),
  ),
})

export type GetFunctionCodeSigningConfigResponse =
  typeof GetFunctionCodeSigningConfigResponseSchema.infer

export const GetFunctionConcurrencyResponseSchema = type({
  'ReservedConcurrentExecutions?': type(ReservedConcurrentExecutionsSchema).and(
    type('unknown').describe(
      'The number of simultaneous executions that are reserved for the function.',
    ),
  ),
})

export type GetFunctionConcurrencyResponse = typeof GetFunctionConcurrencyResponseSchema.infer

export const MaximumRetryAttemptsSchema = type('number.integer >= 0 & number.integer <= 2')

export type MaximumRetryAttempts = typeof MaximumRetryAttemptsSchema.infer

export const MaximumEventAgeInSecondsSchema = type('number.integer >= 60 & number.integer <= 21600')

export type MaximumEventAgeInSeconds = typeof MaximumEventAgeInSecondsSchema.infer

export const FunctionEventInvokeConfigSchema = type({
  'LastModified?': type(DateSchema).and(
    type('unknown').describe('The date and time that the configuration was last updated.'),
  ),
  'FunctionArn?': type(FunctionArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the function.'),
  ),
  'MaximumRetryAttempts?': type(MaximumRetryAttemptsSchema).and(
    type('unknown').describe(
      'The maximum number of times to retry when the function returns an error.',
    ),
  ),
  'MaximumEventAgeInSeconds?': type(MaximumEventAgeInSecondsSchema).and(
    type('unknown').describe(
      'The maximum age of a request that Lambda sends to a function for processing.',
    ),
  ),
  'DestinationConfig?': type(DestinationConfigSchema).and(
    type('unknown').describe(
      '<p>A destination for events after they have been sent to a function for processing.</p> <p class="title"> <b>Destinations</b> </p> <ul> <li> <p> <b>Function</b> - The Amazon Resource Name (ARN) of a Lambda function.</p> </li> <li> <p> <b>Queue</b> - The ARN of a standard SQS queue.</p> </li> <li> <p> <b>Topic</b> - The ARN of a standard SNS topic.</p> </li> <li> <p> <b>Event Bus</b> - The ARN of an Amazon EventBridge event bus.</p> </li> </ul>',
    ),
  ),
})

export type FunctionEventInvokeConfig = typeof FunctionEventInvokeConfigSchema.infer

export const GetFunctionUrlConfigResponseSchema = type({
  FunctionUrl: type(FunctionUrlSchema).and(
    type('unknown').describe('The HTTP URL endpoint for your function.'),
  ),
  FunctionArn: type(FunctionArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of your function.'),
  ),
  AuthType: type(FunctionUrlAuthTypeSchema).and(
    type('unknown').describe(
      'The type of authentication that your function URL uses. Set to <code>AWS_IAM</code> if you want to restrict access to authenticated users only. Set to <code>NONE</code> if you want to bypass IAM authentication to create a public endpoint. For more information, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/urls-auth.html">Security and auth model for Lambda function URLs</a>.',
    ),
  ),
  'Cors?': type(CorsSchema).and(
    type('unknown').describe(
      'The <a href="https://developer.mozilla.org/en-US/docs/Web/HTTP/CORS">cross-origin resource sharing (CORS)</a> settings for your function URL.',
    ),
  ),
  CreationTime: type(TimestampSchema).and(
    type('unknown').describe(
      'When the function URL was created, in <a href="https://www.w3.org/TR/NOTE-datetime">ISO-8601 format</a> (YYYY-MM-DDThh:mm:ss.sTZD).',
    ),
  ),
  LastModifiedTime: type(TimestampSchema).and(
    type('unknown').describe(
      'When the function URL configuration was last updated, in <a href="https://www.w3.org/TR/NOTE-datetime">ISO-8601 format</a> (YYYY-MM-DDThh:mm:ss.sTZD).',
    ),
  ),
  'InvokeMode?': type(InvokeModeSchema).and(
    type('unknown').describe(
      '<p>Use one of the following options:</p> <ul> <li> <p> <code>BUFFERED</code> – This is the default option. Lambda invokes your function using the <code>Invoke</code> API operation. Invocation results are available when the payload is complete. The maximum payload size is 6 MB.</p> </li> <li> <p> <code>RESPONSE_STREAM</code> – Your function streams payload results as they become available. Lambda invokes your function using the <code>InvokeWithResponseStream</code> API operation. The maximum response payload size is 20 MB, however, you can <a href="https://docs.aws.amazon.com/servicequotas/latest/userguide/request-quota-increase.html">request a quota increase</a>.</p> </li> </ul>',
    ),
  ),
})

export type GetFunctionUrlConfigResponse = typeof GetFunctionUrlConfigResponseSchema.infer

export const LayerVersionContentOutputSchema = type({
  'Location?': type(StringSchema).and(
    type('unknown').describe(
      'A link to the layer archive in Amazon S3 that is valid for 10 minutes.',
    ),
  ),
  'CodeSha256?': type(StringSchema).and(
    type('unknown').describe('The SHA-256 hash of the layer archive.'),
  ),
  'CodeSize?': type(LongSchema).and(
    type('unknown').describe('The size of the layer archive in bytes.'),
  ),
  'SigningProfileVersionArn?': type(StringSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) for a signing profile version.'),
  ),
  'SigningJobArn?': type(StringSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of a signing job.'),
  ),
}).describe(
  'Details about a version of an <a href="https://docs.aws.amazon.com/lambda/latest/dg/configuration-layers.html">Lambda layer</a>.',
)

export type LayerVersionContentOutput = typeof LayerVersionContentOutputSchema.infer

export const LayerArnSchema = type('string')
  .and(/arn:[a-zA-Z0-9-]+:lambda:[a-zA-Z0-9-]+:\d{12}:layer:[a-zA-Z0-9-_]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 140 || ctx.mustBe('at most 140 characters'))

export type LayerArn = typeof LayerArnSchema.infer

export const LayerVersionNumberSchema = type('number.integer')

export type LayerVersionNumber = typeof LayerVersionNumberSchema.infer

export const CompatibleRuntimesSchema = type(type(RuntimeSchema).array()).and(
  type('unknown[] <= 15'),
)

export type CompatibleRuntimes = typeof CompatibleRuntimesSchema.infer

export const LicenseInfoSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'),
)

export type LicenseInfo = typeof LicenseInfoSchema.infer

export const CompatibleArchitecturesSchema = type(type(ArchitectureSchema).array()).and(
  type('unknown[] <= 2'),
)

export type CompatibleArchitectures = typeof CompatibleArchitecturesSchema.infer

export const GetLayerVersionResponseSchema = type({
  'Content?': type(LayerVersionContentOutputSchema).and(
    type('unknown').describe('Details about the layer version.'),
  ),
  'LayerArn?': type(LayerArnSchema).and(type('unknown').describe('The ARN of the layer.')),
  'LayerVersionArn?': type(LayerVersionArnSchema).and(
    type('unknown').describe('The ARN of the layer version.'),
  ),
  'Description?': type(DescriptionSchema).and(
    type('unknown').describe('The description of the version.'),
  ),
  'CreatedDate?': type(TimestampSchema).and(
    type('unknown').describe(
      'The date that the layer version was created, in <a href="https://www.w3.org/TR/NOTE-datetime">ISO-8601 format</a> (YYYY-MM-DDThh:mm:ss.sTZD).',
    ),
  ),
  'Version?': type(LayerVersionNumberSchema).and(type('unknown').describe('The version number.')),
  'CompatibleRuntimes?': type(CompatibleRuntimesSchema).and(
    type('unknown').describe(
      '<p>The layer\'s compatible runtimes.</p> <p>The following list includes deprecated runtimes. For more information, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/lambda-runtimes.html#runtime-support-policy">Runtime deprecation policy</a>.</p>',
    ),
  ),
  'LicenseInfo?': type(LicenseInfoSchema).and(
    type('unknown').describe("The layer's software license."),
  ),
  'CompatibleArchitectures?': type(CompatibleArchitecturesSchema).and(
    type('unknown').describe(
      'A list of compatible <a href="https://docs.aws.amazon.com/lambda/latest/dg/foundation-arch.html">instruction set architectures</a>.',
    ),
  ),
})

export type GetLayerVersionResponse = typeof GetLayerVersionResponseSchema.infer

export const GetLayerVersionPolicyResponseSchema = type({
  'Policy?': type(StringSchema).and(type('unknown').describe('The policy document.')),
  'RevisionId?': type(StringSchema).and(
    type('unknown').describe('A unique identifier for the current revision of the policy.'),
  ),
})

export type GetLayerVersionPolicyResponse = typeof GetLayerVersionPolicyResponseSchema.infer

export const GetPolicyResponseSchema = type({
  'Policy?': type(StringSchema).and(type('unknown').describe('The resource-based policy.')),
  'RevisionId?': type(StringSchema).and(
    type('unknown').describe('A unique identifier for the current revision of the policy.'),
  ),
})

export type GetPolicyResponse = typeof GetPolicyResponseSchema.infer

export const PositiveIntegerSchema = type('number.integer >= 1')

export type PositiveInteger = typeof PositiveIntegerSchema.infer

export const NonNegativeIntegerSchema = type('number.integer >= 0')

export type NonNegativeInteger = typeof NonNegativeIntegerSchema.infer

export const ProvisionedConcurrencyStatusEnumSchema = type("'IN_PROGRESS' | 'READY' | 'FAILED'")

export type ProvisionedConcurrencyStatusEnum = typeof ProvisionedConcurrencyStatusEnumSchema.infer

export const GetProvisionedConcurrencyConfigResponseSchema = type({
  'RequestedProvisionedConcurrentExecutions?': type(PositiveIntegerSchema).and(
    type('unknown').describe('The amount of provisioned concurrency requested.'),
  ),
  'AvailableProvisionedConcurrentExecutions?': type(NonNegativeIntegerSchema).and(
    type('unknown').describe('The amount of provisioned concurrency available.'),
  ),
  'AllocatedProvisionedConcurrentExecutions?': type(NonNegativeIntegerSchema).and(
    type('unknown').describe(
      'The amount of provisioned concurrency allocated. When a weighted alias is used during linear and canary deployments, this value fluctuates depending on the amount of concurrency that is provisioned for the function versions.',
    ),
  ),
  'Status?': type(ProvisionedConcurrencyStatusEnumSchema).and(
    type('unknown').describe('The status of the allocation process.'),
  ),
  'StatusReason?': type(StringSchema).and(
    type('unknown').describe(
      'For failed allocations, the reason that provisioned concurrency could not be allocated.',
    ),
  ),
  'LastModified?': type(TimestampSchema).and(
    type('unknown').describe(
      'The date and time that a user last updated the configuration, in <a href="https://www.iso.org/iso-8601-date-and-time-format.html">ISO 8601 format</a>.',
    ),
  ),
})

export type GetProvisionedConcurrencyConfigResponse =
  typeof GetProvisionedConcurrencyConfigResponseSchema.infer

export const ProvisionedConcurrencyConfigNotFoundExceptionSchema = type('unknown')

export type ProvisionedConcurrencyConfigNotFoundException =
  typeof ProvisionedConcurrencyConfigNotFoundExceptionSchema.infer

export const UpdateRuntimeOnSchema = type("'Auto' | 'Manual' | 'FunctionUpdate'")

export type UpdateRuntimeOn = typeof UpdateRuntimeOnSchema.infer

export const GetRuntimeManagementConfigResponseSchema = type({
  'UpdateRuntimeOn?': type(UpdateRuntimeOnSchema).and(
    type('unknown').describe('The current runtime update mode of the function.'),
  ),
  'RuntimeVersionArn?': type(RuntimeVersionArnSchema).and(
    type('unknown').describe(
      'The ARN of the runtime the function is configured to use. If the runtime update mode is <b>Manual</b>, the ARN is returned, otherwise <code>null</code> is returned.',
    ),
  ),
  'FunctionArn?': type(NameSpacedFunctionArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of your function.'),
  ),
})

export type GetRuntimeManagementConfigResponse =
  typeof GetRuntimeManagementConfigResponseSchema.infer

export const InvocationResponseSchema = type({
  'StatusCode?': type(IntegerSchema).and(
    type('unknown').describe(
      'The HTTP status code is in the 200 range for a successful request. For the <code>RequestResponse</code> invocation type, this status code is 200. For the <code>Event</code> invocation type, this status code is 202. For the <code>DryRun</code> invocation type, the status code is 204.',
    ),
  ),
  'Payload?': type(BlobSchema).and(
    type('unknown').describe('The response from the function, or an error object.'),
  ),
})

export type InvocationResponse = typeof InvocationResponseSchema.infer

export const InvalidRequestContentExceptionSchema = type('unknown')

export type InvalidRequestContentException = typeof InvalidRequestContentExceptionSchema.infer

export const RequestTooLargeExceptionSchema = type('unknown')

export type RequestTooLargeException = typeof RequestTooLargeExceptionSchema.infer

export const UnsupportedMediaTypeExceptionSchema = type('unknown')

export type UnsupportedMediaTypeException = typeof UnsupportedMediaTypeExceptionSchema.infer

export const EC2UnexpectedExceptionSchema = type('unknown')

export type EC2UnexpectedException = typeof EC2UnexpectedExceptionSchema.infer

export const SubnetIPAddressLimitReachedExceptionSchema = type('unknown')

export type SubnetIPAddressLimitReachedException =
  typeof SubnetIPAddressLimitReachedExceptionSchema.infer

export const ENILimitReachedExceptionSchema = type('unknown')

export type ENILimitReachedException = typeof ENILimitReachedExceptionSchema.infer

export const EFSMountConnectivityExceptionSchema = type('unknown')

export type EFSMountConnectivityException = typeof EFSMountConnectivityExceptionSchema.infer

export const EFSMountFailureExceptionSchema = type('unknown')

export type EFSMountFailureException = typeof EFSMountFailureExceptionSchema.infer

export const EFSMountTimeoutExceptionSchema = type('unknown')

export type EFSMountTimeoutException = typeof EFSMountTimeoutExceptionSchema.infer

export const EFSIOExceptionSchema = type('unknown')

export type EFSIOException = typeof EFSIOExceptionSchema.infer

export const SnapStartExceptionSchema = type('unknown')

export type SnapStartException = typeof SnapStartExceptionSchema.infer

export const SnapStartTimeoutExceptionSchema = type('unknown')

export type SnapStartTimeoutException = typeof SnapStartTimeoutExceptionSchema.infer

export const SnapStartNotReadyExceptionSchema = type('unknown')

export type SnapStartNotReadyException = typeof SnapStartNotReadyExceptionSchema.infer

export const EC2ThrottledExceptionSchema = type('unknown')

export type EC2ThrottledException = typeof EC2ThrottledExceptionSchema.infer

export const EC2AccessDeniedExceptionSchema = type('unknown')

export type EC2AccessDeniedException = typeof EC2AccessDeniedExceptionSchema.infer

export const InvalidSubnetIDExceptionSchema = type('unknown')

export type InvalidSubnetIDException = typeof InvalidSubnetIDExceptionSchema.infer

export const InvalidSecurityGroupIDExceptionSchema = type('unknown')

export type InvalidSecurityGroupIDException = typeof InvalidSecurityGroupIDExceptionSchema.infer

export const InvalidZipFileExceptionSchema = type('unknown')

export type InvalidZipFileException = typeof InvalidZipFileExceptionSchema.infer

export const KMSDisabledExceptionSchema = type('unknown')

export type KMSDisabledException = typeof KMSDisabledExceptionSchema.infer

export const KMSInvalidStateExceptionSchema = type('unknown')

export type KMSInvalidStateException = typeof KMSInvalidStateExceptionSchema.infer

export const KMSAccessDeniedExceptionSchema = type('unknown')

export type KMSAccessDeniedException = typeof KMSAccessDeniedExceptionSchema.infer

export const KMSNotFoundExceptionSchema = type('unknown')

export type KMSNotFoundException = typeof KMSNotFoundExceptionSchema.infer

export const InvalidRuntimeExceptionSchema = type('unknown')

export type InvalidRuntimeException = typeof InvalidRuntimeExceptionSchema.infer

export const ResourceNotReadyExceptionSchema = type('unknown')

export type ResourceNotReadyException = typeof ResourceNotReadyExceptionSchema.infer

export const RecursiveInvocationExceptionSchema = type('unknown')

export type RecursiveInvocationException = typeof RecursiveInvocationExceptionSchema.infer

export const HttpStatusSchema = type('number.integer')

export type HttpStatus = typeof HttpStatusSchema.infer

export const InvokeAsyncResponseSchema = type({
  'Status?': type(HttpStatusSchema).and(type('unknown').describe('The status code.')),
}).describe(
  'A success response (<code>202 Accepted</code>) indicates that the request is queued for invocation.',
)

export type InvokeAsyncResponse = typeof InvokeAsyncResponseSchema.infer

export const InvokeResponseStreamUpdateSchema = type({
  'Payload?': type(BlobSchema).and(
    type('unknown').describe('Data returned by your Lambda function.'),
  ),
}).describe('A chunk of the streamed response payload.')

export type InvokeResponseStreamUpdate = typeof InvokeResponseStreamUpdateSchema.infer

export const InvokeWithResponseStreamCompleteEventSchema = type({
  'ErrorCode?': type(StringSchema).and(type('unknown').describe('An error code.')),
  'ErrorDetails?': type(StringSchema).and(
    type('unknown').describe('The details of any returned error.'),
  ),
  'LogResult?': type(StringSchema).and(
    type('unknown').describe('The last 4 KB of the execution log, which is base64-encoded.'),
  ),
}).describe('A response confirming that the event stream is complete.')

export type InvokeWithResponseStreamCompleteEvent =
  typeof InvokeWithResponseStreamCompleteEventSchema.infer

export const InvokeWithResponseStreamResponseEventSchema = type({
  'PayloadChunk?': type(InvokeResponseStreamUpdateSchema).and(
    type('unknown').describe('A chunk of the streamed response payload.'),
  ),
  'InvokeComplete?': type(InvokeWithResponseStreamCompleteEventSchema).and(
    type('unknown').describe(
      "An object that's returned when the stream has ended and all the payload chunks have been returned.",
    ),
  ),
}).describe(
  'An object that includes a chunk of the response payload. When the stream has ended, Lambda includes a <code>InvokeComplete</code> object.',
)

export type InvokeWithResponseStreamResponseEvent =
  typeof InvokeWithResponseStreamResponseEventSchema.infer

export const InvokeWithResponseStreamResponseSchema = type({
  'StatusCode?': type(IntegerSchema).and(
    type('unknown').describe(
      'For a successful request, the HTTP status code is in the 200 range. For the <code>RequestResponse</code> invocation type, this status code is 200. For the <code>DryRun</code> invocation type, this status code is 204.',
    ),
  ),
  'EventStream?': type(InvokeWithResponseStreamResponseEventSchema).and(
    type('unknown').describe('The stream of response payloads.'),
  ),
})

export type InvokeWithResponseStreamResponse = typeof InvokeWithResponseStreamResponseSchema.infer

export const AliasListSchema = type(AliasConfigurationSchema).array()

export type AliasList = typeof AliasListSchema.infer

export const ListAliasesResponseSchema = type({
  'NextMarker?': type(StringSchema).and(
    type('unknown').describe("The pagination token that's included if more results are available."),
  ),
  'Aliases?': type(AliasListSchema).and(type('unknown').describe('A list of aliases.')),
})

export type ListAliasesResponse = typeof ListAliasesResponseSchema.infer

export const CodeSigningConfigListSchema = type(CodeSigningConfigSchema).array()

export type CodeSigningConfigList = typeof CodeSigningConfigListSchema.infer

export const ListCodeSigningConfigsResponseSchema = type({
  'NextMarker?': type(StringSchema).and(
    type('unknown').describe("The pagination token that's included if more results are available."),
  ),
  'CodeSigningConfigs?': type(CodeSigningConfigListSchema).and(
    type('unknown').describe('The code signing configurations'),
  ),
})

export type ListCodeSigningConfigsResponse = typeof ListCodeSigningConfigsResponseSchema.infer

export const EventSourceMappingsListSchema = type(EventSourceMappingConfigurationSchema).array()

export type EventSourceMappingsList = typeof EventSourceMappingsListSchema.infer

export const ListEventSourceMappingsResponseSchema = type({
  'NextMarker?': type(StringSchema).and(
    type('unknown').describe(
      "A pagination token that's returned when the response doesn't contain all event source mappings.",
    ),
  ),
  'EventSourceMappings?': type(EventSourceMappingsListSchema).and(
    type('unknown').describe('A list of event source mappings.'),
  ),
})

export type ListEventSourceMappingsResponse = typeof ListEventSourceMappingsResponseSchema.infer

export const FunctionEventInvokeConfigListSchema = type(FunctionEventInvokeConfigSchema).array()

export type FunctionEventInvokeConfigList = typeof FunctionEventInvokeConfigListSchema.infer

export const ListFunctionEventInvokeConfigsResponseSchema = type({
  'FunctionEventInvokeConfigs?': type(FunctionEventInvokeConfigListSchema).and(
    type('unknown').describe('A list of configurations.'),
  ),
  'NextMarker?': type(StringSchema).and(
    type('unknown').describe("The pagination token that's included if more results are available."),
  ),
})

export type ListFunctionEventInvokeConfigsResponse =
  typeof ListFunctionEventInvokeConfigsResponseSchema.infer

export const FunctionUrlConfigSchema = type({
  FunctionUrl: type(FunctionUrlSchema).and(
    type('unknown').describe('The HTTP URL endpoint for your function.'),
  ),
  FunctionArn: type(FunctionArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of your function.'),
  ),
  CreationTime: type(TimestampSchema).and(
    type('unknown').describe(
      'When the function URL was created, in <a href="https://www.w3.org/TR/NOTE-datetime">ISO-8601 format</a> (YYYY-MM-DDThh:mm:ss.sTZD).',
    ),
  ),
  LastModifiedTime: type(TimestampSchema).and(
    type('unknown').describe(
      'When the function URL configuration was last updated, in <a href="https://www.w3.org/TR/NOTE-datetime">ISO-8601 format</a> (YYYY-MM-DDThh:mm:ss.sTZD).',
    ),
  ),
  'Cors?': type(CorsSchema).and(
    type('unknown').describe(
      'The <a href="https://developer.mozilla.org/en-US/docs/Web/HTTP/CORS">cross-origin resource sharing (CORS)</a> settings for your function URL.',
    ),
  ),
  AuthType: type(FunctionUrlAuthTypeSchema).and(
    type('unknown').describe(
      'The type of authentication that your function URL uses. Set to <code>AWS_IAM</code> if you want to restrict access to authenticated users only. Set to <code>NONE</code> if you want to bypass IAM authentication to create a public endpoint. For more information, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/urls-auth.html">Security and auth model for Lambda function URLs</a>.',
    ),
  ),
  'InvokeMode?': type(InvokeModeSchema).and(
    type('unknown').describe(
      '<p>Use one of the following options:</p> <ul> <li> <p> <code>BUFFERED</code> – This is the default option. Lambda invokes your function using the <code>Invoke</code> API operation. Invocation results are available when the payload is complete. The maximum payload size is 6 MB.</p> </li> <li> <p> <code>RESPONSE_STREAM</code> – Your function streams payload results as they become available. Lambda invokes your function using the <code>InvokeWithResponseStream</code> API operation. The maximum response payload size is 20 MB, however, you can <a href="https://docs.aws.amazon.com/servicequotas/latest/userguide/request-quota-increase.html">request a quota increase</a>.</p> </li> </ul>',
    ),
  ),
}).describe('Details about a Lambda function URL.')

export type FunctionUrlConfig = typeof FunctionUrlConfigSchema.infer

export const FunctionUrlConfigListSchema = type(FunctionUrlConfigSchema).array()

export type FunctionUrlConfigList = typeof FunctionUrlConfigListSchema.infer

export const ListFunctionUrlConfigsResponseSchema = type({
  FunctionUrlConfigs: type(FunctionUrlConfigListSchema).and(
    type('unknown').describe('A list of function URL configurations.'),
  ),
  'NextMarker?': type(StringSchema).and(
    type('unknown').describe("The pagination token that's included if more results are available."),
  ),
})

export type ListFunctionUrlConfigsResponse = typeof ListFunctionUrlConfigsResponseSchema.infer

export const FunctionListSchema = type(FunctionConfigurationSchema).array()

export type FunctionList = typeof FunctionListSchema.infer

export const ListFunctionsResponseSchema = type({
  'NextMarker?': type(StringSchema).and(
    type('unknown').describe("The pagination token that's included if more results are available."),
  ),
  'Functions?': type(FunctionListSchema).and(
    type('unknown').describe('A list of Lambda functions.'),
  ),
}).describe('A list of Lambda functions.')

export type ListFunctionsResponse = typeof ListFunctionsResponseSchema.infer

export const FunctionArnListSchema = type(FunctionArnSchema).array()

export type FunctionArnList = typeof FunctionArnListSchema.infer

export const ListFunctionsByCodeSigningConfigResponseSchema = type({
  'NextMarker?': type(StringSchema).and(
    type('unknown').describe("The pagination token that's included if more results are available."),
  ),
  'FunctionArns?': type(FunctionArnListSchema).and(type('unknown').describe('The function ARNs. ')),
})

export type ListFunctionsByCodeSigningConfigResponse =
  typeof ListFunctionsByCodeSigningConfigResponseSchema.infer

export const LayerVersionsListItemSchema = type({
  'LayerVersionArn?': type(LayerVersionArnSchema).and(
    type('unknown').describe('The ARN of the layer version.'),
  ),
  'Version?': type(LayerVersionNumberSchema).and(type('unknown').describe('The version number.')),
  'Description?': type(DescriptionSchema).and(
    type('unknown').describe('The description of the version.'),
  ),
  'CreatedDate?': type(TimestampSchema).and(
    type('unknown').describe(
      'The date that the version was created, in ISO 8601 format. For example, <code>2018-11-27T15:10:45.123+0000</code>.',
    ),
  ),
  'CompatibleRuntimes?': type(CompatibleRuntimesSchema).and(
    type('unknown').describe(
      '<p>The layer\'s compatible runtimes.</p> <p>The following list includes deprecated runtimes. For more information, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/lambda-runtimes.html#runtime-support-policy">Runtime deprecation policy</a>.</p>',
    ),
  ),
  'LicenseInfo?': type(LicenseInfoSchema).and(
    type('unknown').describe("The layer's open-source license."),
  ),
  'CompatibleArchitectures?': type(CompatibleArchitecturesSchema).and(
    type('unknown').describe(
      'A list of compatible <a href="https://docs.aws.amazon.com/lambda/latest/dg/foundation-arch.html">instruction set architectures</a>.',
    ),
  ),
}).describe(
  'Details about a version of an <a href="https://docs.aws.amazon.com/lambda/latest/dg/configuration-layers.html">Lambda layer</a>.',
)

export type LayerVersionsListItem = typeof LayerVersionsListItemSchema.infer

export const LayerVersionsListSchema = type(LayerVersionsListItemSchema).array()

export type LayerVersionsList = typeof LayerVersionsListSchema.infer

export const ListLayerVersionsResponseSchema = type({
  'NextMarker?': type(StringSchema).and(
    type('unknown').describe(
      "A pagination token returned when the response doesn't contain all versions.",
    ),
  ),
  'LayerVersions?': type(LayerVersionsListSchema).and(
    type('unknown').describe('A list of versions.'),
  ),
})

export type ListLayerVersionsResponse = typeof ListLayerVersionsResponseSchema.infer

export const LayerNameSchema = type('string')
  .and(/(arn:[a-zA-Z0-9-]+:lambda:[a-zA-Z0-9-]+:\d{12}:layer:[a-zA-Z0-9-_]+)|[a-zA-Z0-9-_]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 140 || ctx.mustBe('at most 140 characters'))

export type LayerName = typeof LayerNameSchema.infer

export const LayersListItemSchema = type({
  'LayerName?': type(LayerNameSchema).and(type('unknown').describe('The name of the layer.')),
  'LayerArn?': type(LayerArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the function layer.'),
  ),
  'LatestMatchingVersion?': type(LayerVersionsListItemSchema).and(
    type('unknown').describe('The newest version of the layer.'),
  ),
}).describe(
  'Details about an <a href="https://docs.aws.amazon.com/lambda/latest/dg/configuration-layers.html">Lambda layer</a>.',
)

export type LayersListItem = typeof LayersListItemSchema.infer

export const LayersListSchema = type(LayersListItemSchema).array()

export type LayersList = typeof LayersListSchema.infer

export const ListLayersResponseSchema = type({
  'NextMarker?': type(StringSchema).and(
    type('unknown').describe(
      "A pagination token returned when the response doesn't contain all layers.",
    ),
  ),
  'Layers?': type(LayersListSchema).and(type('unknown').describe('A list of function layers.')),
})

export type ListLayersResponse = typeof ListLayersResponseSchema.infer

export const ProvisionedConcurrencyConfigListItemSchema = type({
  'FunctionArn?': type(FunctionArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the alias or version.'),
  ),
  'RequestedProvisionedConcurrentExecutions?': type(PositiveIntegerSchema).and(
    type('unknown').describe('The amount of provisioned concurrency requested.'),
  ),
  'AvailableProvisionedConcurrentExecutions?': type(NonNegativeIntegerSchema).and(
    type('unknown').describe('The amount of provisioned concurrency available.'),
  ),
  'AllocatedProvisionedConcurrentExecutions?': type(NonNegativeIntegerSchema).and(
    type('unknown').describe(
      'The amount of provisioned concurrency allocated. When a weighted alias is used during linear and canary deployments, this value fluctuates depending on the amount of concurrency that is provisioned for the function versions.',
    ),
  ),
  'Status?': type(ProvisionedConcurrencyStatusEnumSchema).and(
    type('unknown').describe('The status of the allocation process.'),
  ),
  'StatusReason?': type(StringSchema).and(
    type('unknown').describe(
      'For failed allocations, the reason that provisioned concurrency could not be allocated.',
    ),
  ),
  'LastModified?': type(TimestampSchema).and(
    type('unknown').describe(
      'The date and time that a user last updated the configuration, in <a href="https://www.iso.org/iso-8601-date-and-time-format.html">ISO 8601 format</a>.',
    ),
  ),
}).describe(
  'Details about the provisioned concurrency configuration for a function alias or version.',
)

export type ProvisionedConcurrencyConfigListItem =
  typeof ProvisionedConcurrencyConfigListItemSchema.infer

export const ProvisionedConcurrencyConfigListSchema = type(
  ProvisionedConcurrencyConfigListItemSchema,
).array()

export type ProvisionedConcurrencyConfigList = typeof ProvisionedConcurrencyConfigListSchema.infer

export const ListProvisionedConcurrencyConfigsResponseSchema = type({
  'ProvisionedConcurrencyConfigs?': type(ProvisionedConcurrencyConfigListSchema).and(
    type('unknown').describe('A list of provisioned concurrency configurations.'),
  ),
  'NextMarker?': type(StringSchema).and(
    type('unknown').describe("The pagination token that's included if more results are available."),
  ),
})

export type ListProvisionedConcurrencyConfigsResponse =
  typeof ListProvisionedConcurrencyConfigsResponseSchema.infer

export const ListTagsResponseSchema = type({
  'Tags?': type(TagsSchema).and(type('unknown').describe("The function's tags.")),
})

export type ListTagsResponse = typeof ListTagsResponseSchema.infer

export const ListVersionsByFunctionResponseSchema = type({
  'NextMarker?': type(StringSchema).and(
    type('unknown').describe("The pagination token that's included if more results are available."),
  ),
  'Versions?': type(FunctionListSchema).and(
    type('unknown').describe('A list of Lambda function versions.'),
  ),
})

export type ListVersionsByFunctionResponse = typeof ListVersionsByFunctionResponseSchema.infer

export const PublishLayerVersionResponseSchema = type({
  'Content?': type(LayerVersionContentOutputSchema).and(
    type('unknown').describe('Details about the layer version.'),
  ),
  'LayerArn?': type(LayerArnSchema).and(type('unknown').describe('The ARN of the layer.')),
  'LayerVersionArn?': type(LayerVersionArnSchema).and(
    type('unknown').describe('The ARN of the layer version.'),
  ),
  'Description?': type(DescriptionSchema).and(
    type('unknown').describe('The description of the version.'),
  ),
  'CreatedDate?': type(TimestampSchema).and(
    type('unknown').describe(
      'The date that the layer version was created, in <a href="https://www.w3.org/TR/NOTE-datetime">ISO-8601 format</a> (YYYY-MM-DDThh:mm:ss.sTZD).',
    ),
  ),
  'Version?': type(LayerVersionNumberSchema).and(type('unknown').describe('The version number.')),
  'CompatibleRuntimes?': type(CompatibleRuntimesSchema).and(
    type('unknown').describe(
      '<p>The layer\'s compatible runtimes.</p> <p>The following list includes deprecated runtimes. For more information, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/lambda-runtimes.html#runtime-support-policy">Runtime deprecation policy</a>.</p>',
    ),
  ),
  'LicenseInfo?': type(LicenseInfoSchema).and(
    type('unknown').describe("The layer's software license."),
  ),
  'CompatibleArchitectures?': type(CompatibleArchitecturesSchema).and(
    type('unknown').describe(
      'A list of compatible <a href="https://docs.aws.amazon.com/lambda/latest/dg/foundation-arch.html">instruction set architectures</a>.',
    ),
  ),
})

export type PublishLayerVersionResponse = typeof PublishLayerVersionResponseSchema.infer

export const PutFunctionCodeSigningConfigResponseSchema = type({
  CodeSigningConfigArn: type(CodeSigningConfigArnSchema).and(
    type('unknown').describe(
      'The The Amazon Resource Name (ARN) of the code signing configuration.',
    ),
  ),
  FunctionName: type(FunctionNameSchema).and(
    type('unknown').describe(
      '<p>The name of the Lambda function.</p> <p class="title"> <b>Name formats</b> </p> <ul> <li> <p> <b>Function name</b> - <code>MyFunction</code>.</p> </li> <li> <p> <b>Function ARN</b> - <code>arn:aws:lambda:us-west-2:123456789012:function:MyFunction</code>.</p> </li> <li> <p> <b>Partial ARN</b> - <code>123456789012:function:MyFunction</code>.</p> </li> </ul> <p>The length constraint applies only to the full ARN. If you specify only the function name, it is limited to 64 characters in length.</p>',
    ),
  ),
})

export type PutFunctionCodeSigningConfigResponse =
  typeof PutFunctionCodeSigningConfigResponseSchema.infer

export const PutProvisionedConcurrencyConfigResponseSchema = type({
  'RequestedProvisionedConcurrentExecutions?': type(PositiveIntegerSchema).and(
    type('unknown').describe('The amount of provisioned concurrency requested.'),
  ),
  'AvailableProvisionedConcurrentExecutions?': type(NonNegativeIntegerSchema).and(
    type('unknown').describe('The amount of provisioned concurrency available.'),
  ),
  'AllocatedProvisionedConcurrentExecutions?': type(NonNegativeIntegerSchema).and(
    type('unknown').describe(
      'The amount of provisioned concurrency allocated. When a weighted alias is used during linear and canary deployments, this value fluctuates depending on the amount of concurrency that is provisioned for the function versions.',
    ),
  ),
  'Status?': type(ProvisionedConcurrencyStatusEnumSchema).and(
    type('unknown').describe('The status of the allocation process.'),
  ),
  'StatusReason?': type(StringSchema).and(
    type('unknown').describe(
      'For failed allocations, the reason that provisioned concurrency could not be allocated.',
    ),
  ),
  'LastModified?': type(TimestampSchema).and(
    type('unknown').describe(
      'The date and time that a user last updated the configuration, in <a href="https://www.iso.org/iso-8601-date-and-time-format.html">ISO 8601 format</a>.',
    ),
  ),
})

export type PutProvisionedConcurrencyConfigResponse =
  typeof PutProvisionedConcurrencyConfigResponseSchema.infer

export const PutRuntimeManagementConfigResponseSchema = type({
  UpdateRuntimeOn: type(UpdateRuntimeOnSchema).and(
    type('unknown').describe('The runtime update mode.'),
  ),
  FunctionArn: type(FunctionArnSchema).and(type('unknown').describe('The ARN of the function')),
  'RuntimeVersionArn?': type(RuntimeVersionArnSchema).and(
    type('unknown').describe(
      'The ARN of the runtime the function is configured to use. If the runtime update mode is <b>manual</b>, the ARN is returned, otherwise <code>null</code> is returned.',
    ),
  ),
})

export type PutRuntimeManagementConfigResponse =
  typeof PutRuntimeManagementConfigResponseSchema.infer

export const TagKeySchema = type('string')

export type TagKey = typeof TagKeySchema.infer

export const UpdateCodeSigningConfigResponseSchema = type({
  CodeSigningConfig: type(CodeSigningConfigSchema).and(
    type('unknown').describe('The code signing configuration'),
  ),
})

export type UpdateCodeSigningConfigResponse = typeof UpdateCodeSigningConfigResponseSchema.infer

export const UpdateFunctionUrlConfigResponseSchema = type({
  FunctionUrl: type(FunctionUrlSchema).and(
    type('unknown').describe('The HTTP URL endpoint for your function.'),
  ),
  FunctionArn: type(FunctionArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of your function.'),
  ),
  AuthType: type(FunctionUrlAuthTypeSchema).and(
    type('unknown').describe(
      'The type of authentication that your function URL uses. Set to <code>AWS_IAM</code> if you want to restrict access to authenticated users only. Set to <code>NONE</code> if you want to bypass IAM authentication to create a public endpoint. For more information, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/urls-auth.html">Security and auth model for Lambda function URLs</a>.',
    ),
  ),
  'Cors?': type(CorsSchema).and(
    type('unknown').describe(
      'The <a href="https://developer.mozilla.org/en-US/docs/Web/HTTP/CORS">cross-origin resource sharing (CORS)</a> settings for your function URL.',
    ),
  ),
  CreationTime: type(TimestampSchema).and(
    type('unknown').describe(
      'When the function URL was created, in <a href="https://www.w3.org/TR/NOTE-datetime">ISO-8601 format</a> (YYYY-MM-DDThh:mm:ss.sTZD).',
    ),
  ),
  LastModifiedTime: type(TimestampSchema).and(
    type('unknown').describe(
      'When the function URL configuration was last updated, in <a href="https://www.w3.org/TR/NOTE-datetime">ISO-8601 format</a> (YYYY-MM-DDThh:mm:ss.sTZD).',
    ),
  ),
  'InvokeMode?': type(InvokeModeSchema).and(
    type('unknown').describe(
      '<p>Use one of the following options:</p> <ul> <li> <p> <code>BUFFERED</code> – This is the default option. Lambda invokes your function using the <code>Invoke</code> API operation. Invocation results are available when the payload is complete. The maximum payload size is 6 MB.</p> </li> <li> <p> <code>RESPONSE_STREAM</code> – Your function streams payload results as they become available. Lambda invokes your function using the <code>InvokeWithResponseStream</code> API operation. The maximum response payload size is 20 MB, however, you can <a href="https://docs.aws.amazon.com/servicequotas/latest/userguide/request-quota-increase.html">request a quota increase</a>.</p> </li> </ul>',
    ),
  ),
})

export type UpdateFunctionUrlConfigResponse = typeof UpdateFunctionUrlConfigResponseSchema.infer

export const ActionSchema = type('string').and(/(lambda:[*]|lambda:[a-zA-Z]+|[*])/)

export type Action = typeof ActionSchema.infer

export const StatementIdSchema = type('string')
  .and(/([a-zA-Z0-9-_]+)/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))

export type StatementId = typeof StatementIdSchema.infer

export const LayerPermissionAllowedActionSchema = type('string')
  .and(/lambda:GetLayerVersion/)
  .narrow((data, ctx) => [...data].length <= 22 || ctx.mustBe('at most 22 characters'))

export type LayerPermissionAllowedAction = typeof LayerPermissionAllowedActionSchema.infer

export const LayerPermissionAllowedPrincipalSchema = type('string').and(
  /\d{12}|\*|arn:(aws[a-zA-Z-]*):iam::\d{12}:root/,
)

export type LayerPermissionAllowedPrincipal = typeof LayerPermissionAllowedPrincipalSchema.infer

export const OrganizationIdSchema = type('string')
  .and(/o-[a-z0-9]{10,32}/)
  .narrow((data, ctx) => [...data].length <= 34 || ctx.mustBe('at most 34 characters'))

export type OrganizationId = typeof OrganizationIdSchema.infer

export const AddLayerVersionPermissionRequestSchema = type({
  StatementId: type(StatementIdSchema).and(
    type('unknown').describe(
      'An identifier that distinguishes the policy from others on the same layer version.',
    ),
  ),
  Action: type(LayerPermissionAllowedActionSchema).and(
    type('unknown').describe(
      'The API action that grants access to the layer. For example, <code>lambda:GetLayerVersion</code>.',
    ),
  ),
  Principal: type(LayerPermissionAllowedPrincipalSchema).and(
    type('unknown').describe(
      'An account ID, or <code>*</code> to grant layer usage permission to all accounts in an organization, or all Amazon Web Services accounts (if <code>organizationId</code> is not specified). For the last case, make sure that you really do want all Amazon Web Services accounts to have usage permission to this layer. ',
    ),
  ),
  'OrganizationId?': type(OrganizationIdSchema).and(
    type('unknown').describe(
      'With the principal set to <code>*</code>, grant permission to all accounts in the specified organization.',
    ),
  ),
})

export type AddLayerVersionPermissionRequest = typeof AddLayerVersionPermissionRequestSchema.infer

export const PrincipalSchema = type('string').and(/[^\s]+/)

export type Principal = typeof PrincipalSchema.infer

export const SourceOwnerSchema = type('string')
  .and(/\d{12}/)
  .narrow((data, ctx) => [...data].length <= 12 || ctx.mustBe('at most 12 characters'))

export type SourceOwner = typeof SourceOwnerSchema.infer

export const EventSourceTokenSchema = type('string')
  .and(/[a-zA-Z0-9._\-]+/)
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type EventSourceToken = typeof EventSourceTokenSchema.infer

export const QualifierSchema = type('string')
  .and(/(|[a-zA-Z0-9$_-]+)/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type Qualifier = typeof QualifierSchema.infer

export const PrincipalOrgIDSchema = type('string')
  .and(/^o-[a-z0-9]{10,32}$/)
  .narrow((data, ctx) => [...data].length >= 12 || ctx.mustBe('at least 12 characters'))
  .narrow((data, ctx) => [...data].length <= 34 || ctx.mustBe('at most 34 characters'))

export type PrincipalOrgID = typeof PrincipalOrgIDSchema.infer

export const AddPermissionRequestSchema = type({
  StatementId: type(StatementIdSchema).and(
    type('unknown').describe(
      'A statement identifier that differentiates the statement from others in the same policy.',
    ),
  ),
  Action: type(ActionSchema).and(
    type('unknown').describe(
      'The action that the principal can use on the function. For example, <code>lambda:InvokeFunction</code> or <code>lambda:GetFunction</code>.',
    ),
  ),
  Principal: type(PrincipalSchema).and(
    type('unknown').describe(
      'The Amazon Web Service or Amazon Web Services account that invokes the function. If you specify a service, use <code>SourceArn</code> or <code>SourceAccount</code> to limit who can invoke the function through that service.',
    ),
  ),
  'SourceArn?': type(ArnSchema).and(
    type('unknown').describe(
      '<p>For Amazon Web Services, the ARN of the Amazon Web Services resource that invokes the function. For example, an Amazon S3 bucket or Amazon SNS topic.</p> <p>Note that Lambda configures the comparison using the <code>StringLike</code> operator.</p>',
    ),
  ),
  'SourceAccount?': type(SourceOwnerSchema).and(
    type('unknown').describe(
      'For Amazon Web Service, the ID of the Amazon Web Services account that owns the resource. Use this together with <code>SourceArn</code> to ensure that the specified account owns the resource. It is possible for an Amazon S3 bucket to be deleted by its owner and recreated by another account.',
    ),
  ),
  'EventSourceToken?': type(EventSourceTokenSchema).and(
    type('unknown').describe(
      'For Alexa Smart Home functions, a token that the invoker must supply.',
    ),
  ),
  'RevisionId?': type(StringSchema).and(
    type('unknown').describe(
      "Update the policy only if the revision ID matches the ID that's specified. Use this option to avoid modifying a policy that has changed since you last read it.",
    ),
  ),
  'PrincipalOrgID?': type(PrincipalOrgIDSchema).and(
    type('unknown').describe(
      'The identifier for your organization in Organizations. Use this to grant permissions to all the Amazon Web Services accounts under this organization.',
    ),
  ),
  'FunctionUrlAuthType?': type(FunctionUrlAuthTypeSchema).and(
    type('unknown').describe(
      'The type of authentication that your function URL uses. Set to <code>AWS_IAM</code> if you want to restrict access to authenticated users only. Set to <code>NONE</code> if you want to bypass IAM authentication to create a public endpoint. For more information, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/urls-auth.html">Security and auth model for Lambda function URLs</a>.',
    ),
  ),
})

export type AddPermissionRequest = typeof AddPermissionRequestSchema.infer

export const AdditionalVersionSchema = type('string')
  .and(/[0-9]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type AdditionalVersion = typeof AdditionalVersionSchema.infer

export const BlobStreamSchema = type('string')

export type BlobStream = typeof BlobStreamSchema.infer

export const BooleanSchema = type('boolean')

export type Boolean = typeof BooleanSchema.infer

export const CreateAliasRequestSchema = type({
  Name: type(AliasSchema).and(type('unknown').describe('The name of the alias.')),
  FunctionVersion: type(VersionSchema).and(
    type('unknown').describe('The function version that the alias invokes.'),
  ),
  'Description?': type(DescriptionSchema).and(
    type('unknown').describe('A description of the alias.'),
  ),
  'RoutingConfig?': type(AliasRoutingConfigurationSchema).and(
    type('unknown').describe(
      'The <a href="https://docs.aws.amazon.com/lambda/latest/dg/configuration-aliases.html#configuring-alias-routing">routing configuration</a> of the alias.',
    ),
  ),
})

export type CreateAliasRequest = typeof CreateAliasRequestSchema.infer

export const CreateCodeSigningConfigRequestSchema = type({
  'Description?': type(DescriptionSchema).and(
    type('unknown').describe('Descriptive name for this code signing configuration.'),
  ),
  AllowedPublishers: type(AllowedPublishersSchema).and(
    type('unknown').describe('Signing profiles for this code signing configuration.'),
  ),
  'CodeSigningPolicies?': type(CodeSigningPoliciesSchema).and(
    type('unknown').describe(
      'The code signing policies define the actions to take if the validation checks fail. ',
    ),
  ),
})

export type CreateCodeSigningConfigRequest = typeof CreateCodeSigningConfigRequestSchema.infer

export const EnabledSchema = type('boolean')

export type Enabled = typeof EnabledSchema.infer

export const CreateEventSourceMappingRequestSchema = type({
  'EventSourceArn?': type(ArnSchema).and(
    type('unknown').describe(
      '<p>The Amazon Resource Name (ARN) of the event source.</p> <ul> <li> <p> <b>Amazon Kinesis</b> – The ARN of the data stream or a stream consumer.</p> </li> <li> <p> <b>Amazon DynamoDB Streams</b> – The ARN of the stream.</p> </li> <li> <p> <b>Amazon Simple Queue Service</b> – The ARN of the queue.</p> </li> <li> <p> <b>Amazon Managed Streaming for Apache Kafka</b> – The ARN of the cluster.</p> </li> <li> <p> <b>Amazon MQ</b> – The ARN of the broker.</p> </li> <li> <p> <b>Amazon DocumentDB</b> – The ARN of the DocumentDB change stream.</p> </li> </ul>',
    ),
  ),
  FunctionName: type(FunctionNameSchema).and(
    type('unknown').describe(
      '<p>The name of the Lambda function.</p> <p class="title"> <b>Name formats</b> </p> <ul> <li> <p> <b>Function name</b> – <code>MyFunction</code>.</p> </li> <li> <p> <b>Function ARN</b> – <code>arn:aws:lambda:us-west-2:123456789012:function:MyFunction</code>.</p> </li> <li> <p> <b>Version or Alias ARN</b> – <code>arn:aws:lambda:us-west-2:123456789012:function:MyFunction:PROD</code>.</p> </li> <li> <p> <b>Partial ARN</b> – <code>123456789012:function:MyFunction</code>.</p> </li> </ul> <p>The length constraint applies only to the full ARN. If you specify only the function name, it\'s limited to 64 characters in length.</p>',
    ),
  ),
  'Enabled?': type(EnabledSchema).and(
    type('unknown').describe(
      '<p>When true, the event source mapping is active. When false, Lambda pauses polling and invocation.</p> <p>Default: True</p>',
    ),
  ),
  'BatchSize?': type(BatchSizeSchema).and(
    type('unknown').describe(
      '<p>The maximum number of records in each batch that Lambda pulls from your stream or queue and sends to your function. Lambda passes all of the records in the batch to the function in a single call, up to the payload limit for synchronous invocation (6 MB).</p> <ul> <li> <p> <b>Amazon Kinesis</b> – Default 100. Max 10,000.</p> </li> <li> <p> <b>Amazon DynamoDB Streams</b> – Default 100. Max 10,000.</p> </li> <li> <p> <b>Amazon Simple Queue Service</b> – Default 10. For standard queues the max is 10,000. For FIFO queues the max is 10.</p> </li> <li> <p> <b>Amazon Managed Streaming for Apache Kafka</b> – Default 100. Max 10,000.</p> </li> <li> <p> <b>Self-managed Apache Kafka</b> – Default 100. Max 10,000.</p> </li> <li> <p> <b>Amazon MQ (ActiveMQ and RabbitMQ)</b> – Default 100. Max 10,000.</p> </li> <li> <p> <b>DocumentDB</b> – Default 100. Max 10,000.</p> </li> </ul>',
    ),
  ),
  'FilterCriteria?': type(FilterCriteriaSchema).and(
    type('unknown').describe(
      'An object that defines the filter criteria that determine whether Lambda should process an event. For more information, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/invocation-eventfiltering.html">Lambda event filtering</a>.',
    ),
  ),
  'MaximumBatchingWindowInSeconds?': type(MaximumBatchingWindowInSecondsSchema).and(
    type('unknown').describe(
      '<p>The maximum amount of time, in seconds, that Lambda spends gathering records before invoking the function. You can configure <code>MaximumBatchingWindowInSeconds</code> to any value from 0 seconds to 300 seconds in increments of seconds.</p> <p>For streams and Amazon SQS event sources, the default batching window is 0 seconds. For Amazon MSK, Self-managed Apache Kafka, Amazon MQ, and DocumentDB event sources, the default batching window is 500 ms. Note that because you can only change <code>MaximumBatchingWindowInSeconds</code> in increments of seconds, you cannot revert back to the 500 ms default batching window after you have changed it. To restore the default batching window, you must create a new event source mapping.</p> <p>Related setting: For streams and Amazon SQS event sources, when you set <code>BatchSize</code> to a value greater than 10, you must set <code>MaximumBatchingWindowInSeconds</code> to at least 1.</p>',
    ),
  ),
  'ParallelizationFactor?': type(ParallelizationFactorSchema).and(
    type('unknown').describe(
      '(Kinesis and DynamoDB Streams only) The number of batches to process from each shard concurrently.',
    ),
  ),
  'StartingPosition?': type(EventSourcePositionSchema).and(
    type('unknown').describe(
      'The position in a stream from which to start reading. Required for Amazon Kinesis and Amazon DynamoDB Stream event sources. <code>AT_TIMESTAMP</code> is supported only for Amazon Kinesis streams, Amazon DocumentDB, Amazon MSK, and self-managed Apache Kafka.',
    ),
  ),
  'StartingPositionTimestamp?': type(DateSchema).and(
    type('unknown').describe(
      'With <code>StartingPosition</code> set to <code>AT_TIMESTAMP</code>, the time from which to start reading. <code>StartingPositionTimestamp</code> cannot be in the future.',
    ),
  ),
  'DestinationConfig?': type(DestinationConfigSchema).and(
    type('unknown').describe(
      '(Kinesis and DynamoDB Streams only) A standard Amazon SQS queue or standard Amazon SNS topic destination for discarded records.',
    ),
  ),
  'MaximumRecordAgeInSeconds?': type(MaximumRecordAgeInSecondsSchema).and(
    type('unknown').describe(
      '(Kinesis and DynamoDB Streams only) Discard records older than the specified age. The default value is infinite (-1).',
    ),
  ),
  'BisectBatchOnFunctionError?': type(BisectBatchOnFunctionErrorSchema).and(
    type('unknown').describe(
      '(Kinesis and DynamoDB Streams only) If the function returns an error, split the batch in two and retry.',
    ),
  ),
  'MaximumRetryAttempts?': type(MaximumRetryAttemptsEventSourceMappingSchema).and(
    type('unknown').describe(
      '(Kinesis and DynamoDB Streams only) Discard records after the specified number of retries. The default value is infinite (-1). When set to infinite (-1), failed records are retried until the record expires.',
    ),
  ),
  'TumblingWindowInSeconds?': type(TumblingWindowInSecondsSchema).and(
    type('unknown').describe(
      '(Kinesis and DynamoDB Streams only) The duration in seconds of a processing window for DynamoDB and Kinesis Streams event sources. A value of 0 seconds indicates no tumbling window.',
    ),
  ),
  'Topics?': type(TopicsSchema).and(type('unknown').describe('The name of the Kafka topic.')),
  'Queues?': type(QueuesSchema).and(
    type('unknown').describe(
      ' (MQ) The name of the Amazon MQ broker destination queue to consume. ',
    ),
  ),
  'SourceAccessConfigurations?': type(SourceAccessConfigurationsSchema).and(
    type('unknown').describe(
      'An array of authentication protocols or VPC components required to secure your event source.',
    ),
  ),
  'SelfManagedEventSource?': type(SelfManagedEventSourceSchema).and(
    type('unknown').describe('The self-managed Apache Kafka cluster to receive records from.'),
  ),
  'FunctionResponseTypes?': type(FunctionResponseTypeListSchema).and(
    type('unknown').describe(
      '(Kinesis, DynamoDB Streams, and Amazon SQS) A list of current response type enums applied to the event source mapping.',
    ),
  ),
  'AmazonManagedKafkaEventSourceConfig?': type(AmazonManagedKafkaEventSourceConfigSchema).and(
    type('unknown').describe(
      'Specific configuration settings for an Amazon Managed Streaming for Apache Kafka (Amazon MSK) event source.',
    ),
  ),
  'SelfManagedKafkaEventSourceConfig?': type(SelfManagedKafkaEventSourceConfigSchema).and(
    type('unknown').describe(
      'Specific configuration settings for a self-managed Apache Kafka event source.',
    ),
  ),
  'ScalingConfig?': type(ScalingConfigSchema).and(
    type('unknown').describe(
      '(Amazon SQS only) The scaling configuration for the event source. For more information, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/with-sqs.html#events-sqs-max-concurrency">Configuring maximum concurrency for Amazon SQS event sources</a>.',
    ),
  ),
  'DocumentDBEventSourceConfig?': type(DocumentDBEventSourceConfigSchema).and(
    type('unknown').describe('Specific configuration settings for a DocumentDB event source.'),
  ),
})

export type CreateEventSourceMappingRequest = typeof CreateEventSourceMappingRequestSchema.infer

export const FunctionCodeSchema = type({
  'ZipFile?': type(BlobSchema).and(
    type('unknown').describe(
      'The base64-encoded contents of the deployment package. Amazon Web Services SDK and CLI clients handle the encoding for you.',
    ),
  ),
  'S3Bucket?': type(S3BucketSchema).and(
    type('unknown').describe(
      'An Amazon S3 bucket in the same Amazon Web Services Region as your function. The bucket can be in a different Amazon Web Services account.',
    ),
  ),
  'S3Key?': type(S3KeySchema).and(
    type('unknown').describe('The Amazon S3 key of the deployment package.'),
  ),
  'S3ObjectVersion?': type(S3ObjectVersionSchema).and(
    type('unknown').describe(
      'For versioned objects, the version of the deployment package object to use.',
    ),
  ),
  'ImageUri?': type(StringSchema).and(
    type('unknown').describe(
      'URI of a <a href="https://docs.aws.amazon.com/lambda/latest/dg/lambda-images.html">container image</a> in the Amazon ECR registry.',
    ),
  ),
}).describe(
  'The code for the Lambda function. You can either specify an object in Amazon S3, upload a .zip file archive deployment package directly, or specify the URI of a container image.',
)

export type FunctionCode = typeof FunctionCodeSchema.infer

export const VpcConfigSchema = type({
  'SubnetIds?': type(SubnetIdsSchema).and(type('unknown').describe('A list of VPC subnet IDs.')),
  'SecurityGroupIds?': type(SecurityGroupIdsSchema).and(
    type('unknown').describe('A list of VPC security group IDs.'),
  ),
}).describe(
  'The VPC security groups and subnets that are attached to a Lambda function. For more information, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/configuration-vpc.html">Configuring a Lambda function to access resources in a VPC</a>.',
)

export type VpcConfig = typeof VpcConfigSchema.infer

export const EnvironmentSchema = type({
  'Variables?': type(EnvironmentVariablesSchema).and(
    type('unknown').describe(
      'Environment variable key-value pairs. For more information, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/configuration-envvars.html">Using Lambda environment variables</a>.',
    ),
  ),
}).describe(
  "A function's environment variable settings. You can use environment variables to adjust your function's behavior without updating code. An environment variable is a pair of strings that are stored in a function's version-specific configuration.",
)

export type Environment = typeof EnvironmentSchema.infer

export const TracingConfigSchema = type({
  'Mode?': type(TracingModeSchema).and(type('unknown').describe('The tracing mode.')),
}).describe(
  'The function\'s <a href="https://docs.aws.amazon.com/lambda/latest/dg/services-xray.html">X-Ray</a> tracing configuration. To sample and record incoming requests, set <code>Mode</code> to <code>Active</code>.',
)

export type TracingConfig = typeof TracingConfigSchema.infer

export const LayerListSchema = type(LayerVersionArnSchema).array()

export type LayerList = typeof LayerListSchema.infer

export const SnapStartSchema = type({
  'ApplyOn?': type(SnapStartApplyOnSchema).and(
    type('unknown').describe(
      'Set to <code>PublishedVersions</code> to create a snapshot of the initialized execution environment when you publish a function version.',
    ),
  ),
}).describe(
  'The function\'s <a href="https://docs.aws.amazon.com/lambda/latest/dg/snapstart.html">Lambda SnapStart</a> setting. Set <code>ApplyOn</code> to <code>PublishedVersions</code> to create a snapshot of the initialized execution environment when you publish a function version.',
)

export type SnapStart = typeof SnapStartSchema.infer

export const CreateFunctionRequestSchema = type({
  FunctionName: type(FunctionNameSchema).and(
    type('unknown').describe(
      '<p>The name of the Lambda function.</p> <p class="title"> <b>Name formats</b> </p> <ul> <li> <p> <b>Function name</b> – <code>my-function</code>.</p> </li> <li> <p> <b>Function ARN</b> – <code>arn:aws:lambda:us-west-2:123456789012:function:my-function</code>.</p> </li> <li> <p> <b>Partial ARN</b> – <code>123456789012:function:my-function</code>.</p> </li> </ul> <p>The length constraint applies only to the full ARN. If you specify only the function name, it is limited to 64 characters in length.</p>',
    ),
  ),
  'Runtime?': type(RuntimeSchema).and(
    type('unknown').describe(
      '<p>The identifier of the function\'s <a href="https://docs.aws.amazon.com/lambda/latest/dg/lambda-runtimes.html">runtime</a>. Runtime is required if the deployment package is a .zip file archive.</p> <p>The following list includes deprecated runtimes. For more information, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/lambda-runtimes.html#runtime-support-policy">Runtime deprecation policy</a>.</p>',
    ),
  ),
  Role: type(RoleArnSchema).and(
    type('unknown').describe("The Amazon Resource Name (ARN) of the function's execution role."),
  ),
  'Handler?': type(HandlerSchema).and(
    type('unknown').describe(
      'The name of the method within your code that Lambda calls to run your function. Handler is required if the deployment package is a .zip file archive. The format includes the file name. It can also include namespaces and other qualifiers, depending on the runtime. For more information, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/foundation-progmodel.html">Lambda programming model</a>.',
    ),
  ),
  Code: type(FunctionCodeSchema).and(type('unknown').describe('The code for the function.')),
  'Description?': type(DescriptionSchema).and(
    type('unknown').describe('A description of the function.'),
  ),
  'Timeout?': type(TimeoutSchema).and(
    type('unknown').describe(
      'The amount of time (in seconds) that Lambda allows a function to run before stopping it. The default is 3 seconds. The maximum allowed value is 900 seconds. For more information, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/runtimes-context.html">Lambda execution environment</a>.',
    ),
  ),
  'MemorySize?': type(MemorySizeSchema).and(
    type('unknown').describe(
      'The amount of <a href="https://docs.aws.amazon.com/lambda/latest/dg/configuration-function-common.html#configuration-memory-console">memory available to the function</a> at runtime. Increasing the function memory also increases its CPU allocation. The default value is 128 MB. The value can be any multiple of 1 MB.',
    ),
  ),
  'Publish?': type(BooleanSchema).and(
    type('unknown').describe(
      'Set to true to publish the first version of the function during creation.',
    ),
  ),
  'VpcConfig?': type(VpcConfigSchema).and(
    type('unknown').describe(
      'For network connectivity to Amazon Web Services resources in a VPC, specify a list of security groups and subnets in the VPC. When you connect a function to a VPC, it can access resources and the internet only through that VPC. For more information, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/configuration-vpc.html">Configuring a Lambda function to access resources in a VPC</a>.',
    ),
  ),
  'PackageType?': type(PackageTypeSchema).and(
    type('unknown').describe(
      'The type of deployment package. Set to <code>Image</code> for container image and set to <code>Zip</code> for .zip file archive.',
    ),
  ),
  'DeadLetterConfig?': type(DeadLetterConfigSchema).and(
    type('unknown').describe(
      'A dead-letter queue configuration that specifies the queue or topic where Lambda sends asynchronous events when they fail processing. For more information, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/invocation-async.html#invocation-dlq">Dead-letter queues</a>.',
    ),
  ),
  'Environment?': type(EnvironmentSchema).and(
    type('unknown').describe(
      'Environment variables that are accessible from function code during execution.',
    ),
  ),
  'KMSKeyArn?': type(KMSKeyArnSchema).and(
    type('unknown').describe(
      "The ARN of the Key Management Service (KMS) customer managed key that's used to encrypt your function's <a href=\"https://docs.aws.amazon.com/lambda/latest/dg/configuration-envvars.html#configuration-envvars-encryption\">environment variables</a>. When <a href=\"https://docs.aws.amazon.com/lambda/latest/dg/snapstart-security.html\">Lambda SnapStart</a> is activated, Lambda also uses this key is to encrypt your function's snapshot. If you deploy your function using a container image, Lambda also uses this key to encrypt your function when it's deployed. Note that this is not the same key that's used to protect your container image in the Amazon Elastic Container Registry (Amazon ECR). If you don't provide a customer managed key, Lambda uses a default service key.",
    ),
  ),
  'TracingConfig?': type(TracingConfigSchema).and(
    type('unknown').describe(
      'Set <code>Mode</code> to <code>Active</code> to sample and trace a subset of incoming requests with <a href="https://docs.aws.amazon.com/lambda/latest/dg/services-xray.html">X-Ray</a>.',
    ),
  ),
  'Tags?': type(TagsSchema).and(
    type('unknown').describe(
      'A list of <a href="https://docs.aws.amazon.com/lambda/latest/dg/tagging.html">tags</a> to apply to the function.',
    ),
  ),
  'Layers?': type(LayerListSchema).and(
    type('unknown').describe(
      'A list of <a href="https://docs.aws.amazon.com/lambda/latest/dg/configuration-layers.html">function layers</a> to add to the function\'s execution environment. Specify each layer by its ARN, including the version.',
    ),
  ),
  'FileSystemConfigs?': type(FileSystemConfigListSchema).and(
    type('unknown').describe('Connection settings for an Amazon EFS file system.'),
  ),
  'ImageConfig?': type(ImageConfigSchema).and(
    type('unknown').describe(
      'Container image <a href="https://docs.aws.amazon.com/lambda/latest/dg/configuration-images.html#configuration-images-settings">configuration values</a> that override the values in the container image Dockerfile.',
    ),
  ),
  'CodeSigningConfigArn?': type(CodeSigningConfigArnSchema).and(
    type('unknown').describe(
      'To enable code signing for this function, specify the ARN of a code-signing configuration. A code-signing configuration includes a set of signing profiles, which define the trusted publishers for this function.',
    ),
  ),
  'Architectures?': type(ArchitecturesListSchema).and(
    type('unknown').describe(
      'The instruction set architecture that the function supports. Enter a string array with one of the valid values (arm64 or x86_64). The default value is <code>x86_64</code>.',
    ),
  ),
  'EphemeralStorage?': type(EphemeralStorageSchema).and(
    type('unknown').describe(
      "The size of the function's <code>/tmp</code> directory in MB. The default value is 512, but can be any whole number between 512 and 10,240 MB.",
    ),
  ),
  'SnapStart?': type(SnapStartSchema).and(
    type('unknown').describe(
      'The function\'s <a href="https://docs.aws.amazon.com/lambda/latest/dg/snapstart.html">SnapStart</a> setting.',
    ),
  ),
})

export type CreateFunctionRequest = typeof CreateFunctionRequestSchema.infer

export const FunctionUrlQualifierSchema = type('string')
  .and(/(^\$LATEST$)|((?!^[0-9]+$)([a-zA-Z0-9-_]+))/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type FunctionUrlQualifier = typeof FunctionUrlQualifierSchema.infer

export const CreateFunctionUrlConfigRequestSchema = type({
  AuthType: type(FunctionUrlAuthTypeSchema).and(
    type('unknown').describe(
      'The type of authentication that your function URL uses. Set to <code>AWS_IAM</code> if you want to restrict access to authenticated users only. Set to <code>NONE</code> if you want to bypass IAM authentication to create a public endpoint. For more information, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/urls-auth.html">Security and auth model for Lambda function URLs</a>.',
    ),
  ),
  'Cors?': type(CorsSchema).and(
    type('unknown').describe(
      'The <a href="https://developer.mozilla.org/en-US/docs/Web/HTTP/CORS">cross-origin resource sharing (CORS)</a> settings for your function URL.',
    ),
  ),
  'InvokeMode?': type(InvokeModeSchema).and(
    type('unknown').describe(
      '<p>Use one of the following options:</p> <ul> <li> <p> <code>BUFFERED</code> – This is the default option. Lambda invokes your function using the <code>Invoke</code> API operation. Invocation results are available when the payload is complete. The maximum payload size is 6 MB.</p> </li> <li> <p> <code>RESPONSE_STREAM</code> – Your function streams payload results as they become available. Lambda invokes your function using the <code>InvokeWithResponseStream</code> API operation. The maximum response payload size is 20 MB, however, you can <a href="https://docs.aws.amazon.com/servicequotas/latest/userguide/request-quota-increase.html">request a quota increase</a>.</p> </li> </ul>',
    ),
  ),
})

export type CreateFunctionUrlConfigRequest = typeof CreateFunctionUrlConfigRequestSchema.infer

export const DeleteAliasRequestSchema = type({})

export type DeleteAliasRequest = typeof DeleteAliasRequestSchema.infer

export const DeleteCodeSigningConfigRequestSchema = type({})

export type DeleteCodeSigningConfigRequest = typeof DeleteCodeSigningConfigRequestSchema.infer

export const DeleteEventSourceMappingRequestSchema = type({})

export type DeleteEventSourceMappingRequest = typeof DeleteEventSourceMappingRequestSchema.infer

export const DeleteFunctionCodeSigningConfigRequestSchema = type({})

export type DeleteFunctionCodeSigningConfigRequest =
  typeof DeleteFunctionCodeSigningConfigRequestSchema.infer

export const DeleteFunctionConcurrencyRequestSchema = type({})

export type DeleteFunctionConcurrencyRequest = typeof DeleteFunctionConcurrencyRequestSchema.infer

export const DeleteFunctionEventInvokeConfigRequestSchema = type({})

export type DeleteFunctionEventInvokeConfigRequest =
  typeof DeleteFunctionEventInvokeConfigRequestSchema.infer

export const DeleteFunctionRequestSchema = type({})

export type DeleteFunctionRequest = typeof DeleteFunctionRequestSchema.infer

export const DeleteFunctionUrlConfigRequestSchema = type({})

export type DeleteFunctionUrlConfigRequest = typeof DeleteFunctionUrlConfigRequestSchema.infer

export const DeleteLayerVersionRequestSchema = type({})

export type DeleteLayerVersionRequest = typeof DeleteLayerVersionRequestSchema.infer

export const DeleteProvisionedConcurrencyConfigRequestSchema = type({})

export type DeleteProvisionedConcurrencyConfigRequest =
  typeof DeleteProvisionedConcurrencyConfigRequestSchema.infer

export const EndPointTypeSchema = type("'KAFKA_BOOTSTRAP_SERVERS'")

export type EndPointType = typeof EndPointTypeSchema.infer

export const EnvironmentVariableNameSchema = type('string').and(/[a-zA-Z]([a-zA-Z0-9_])+/)

export type EnvironmentVariableName = typeof EnvironmentVariableNameSchema.infer

export const FunctionVersionSchema = type("'ALL'")

export type FunctionVersion = typeof FunctionVersionSchema.infer

export const GetAccountSettingsRequestSchema = type({})

export type GetAccountSettingsRequest = typeof GetAccountSettingsRequestSchema.infer

export const GetAliasRequestSchema = type({})

export type GetAliasRequest = typeof GetAliasRequestSchema.infer

export const GetCodeSigningConfigRequestSchema = type({})

export type GetCodeSigningConfigRequest = typeof GetCodeSigningConfigRequestSchema.infer

export const GetEventSourceMappingRequestSchema = type({})

export type GetEventSourceMappingRequest = typeof GetEventSourceMappingRequestSchema.infer

export const GetFunctionCodeSigningConfigRequestSchema = type({})

export type GetFunctionCodeSigningConfigRequest =
  typeof GetFunctionCodeSigningConfigRequestSchema.infer

export const GetFunctionConcurrencyRequestSchema = type({})

export type GetFunctionConcurrencyRequest = typeof GetFunctionConcurrencyRequestSchema.infer

export const GetFunctionConfigurationRequestSchema = type({})

export type GetFunctionConfigurationRequest = typeof GetFunctionConfigurationRequestSchema.infer

export const GetFunctionEventInvokeConfigRequestSchema = type({})

export type GetFunctionEventInvokeConfigRequest =
  typeof GetFunctionEventInvokeConfigRequestSchema.infer

export const GetFunctionRequestSchema = type({})

export type GetFunctionRequest = typeof GetFunctionRequestSchema.infer

export const GetFunctionUrlConfigRequestSchema = type({})

export type GetFunctionUrlConfigRequest = typeof GetFunctionUrlConfigRequestSchema.infer

export const GetLayerVersionByArnRequestSchema = type({})

export type GetLayerVersionByArnRequest = typeof GetLayerVersionByArnRequestSchema.infer

export const GetLayerVersionPolicyRequestSchema = type({})

export type GetLayerVersionPolicyRequest = typeof GetLayerVersionPolicyRequestSchema.infer

export const GetLayerVersionRequestSchema = type({})

export type GetLayerVersionRequest = typeof GetLayerVersionRequestSchema.infer

export const GetPolicyRequestSchema = type({})

export type GetPolicyRequest = typeof GetPolicyRequestSchema.infer

export const GetProvisionedConcurrencyConfigRequestSchema = type({})

export type GetProvisionedConcurrencyConfigRequest =
  typeof GetProvisionedConcurrencyConfigRequestSchema.infer

export const GetRuntimeManagementConfigRequestSchema = type({})

export type GetRuntimeManagementConfigRequest = typeof GetRuntimeManagementConfigRequestSchema.infer

export const InvocationTypeSchema = type("'Event' | 'RequestResponse' | 'DryRun'")

export type InvocationType = typeof InvocationTypeSchema.infer

export const LogTypeSchema = type("'None' | 'Tail'")

export type LogType = typeof LogTypeSchema.infer

export const InvocationRequestSchema = type({
  'Payload?': type(BlobSchema).and(
    type('unknown').describe(
      '<p>The JSON that you want to provide to your Lambda function as input.</p> <p>You can enter the JSON directly. For example, <code>--payload \'{ "key": "value" }\'</code>. You can also specify a file path. For example, <code>--payload file://payload.json</code>.</p>',
    ),
  ),
})

export type InvocationRequest = typeof InvocationRequestSchema.infer

export const InvokeAsyncRequestSchema = type({
  InvokeArgs: type(BlobStreamSchema).and(
    type('unknown').describe('The JSON that you want to provide to your Lambda function as input.'),
  ),
})

export type InvokeAsyncRequest = typeof InvokeAsyncRequestSchema.infer

export const ResponseStreamingInvocationTypeSchema = type("'RequestResponse' | 'DryRun'")

export type ResponseStreamingInvocationType = typeof ResponseStreamingInvocationTypeSchema.infer

export const InvokeWithResponseStreamRequestSchema = type({
  'Payload?': type(BlobSchema).and(
    type('unknown').describe(
      '<p>The JSON that you want to provide to your Lambda function as input.</p> <p>You can enter the JSON directly. For example, <code>--payload \'{ "key": "value" }\'</code>. You can also specify a file path. For example, <code>--payload file://payload.json</code>.</p>',
    ),
  ),
})

export type InvokeWithResponseStreamRequest = typeof InvokeWithResponseStreamRequestSchema.infer

export const LayerVersionContentInputSchema = type({
  'S3Bucket?': type(S3BucketSchema).and(
    type('unknown').describe('The Amazon S3 bucket of the layer archive.'),
  ),
  'S3Key?': type(S3KeySchema).and(
    type('unknown').describe('The Amazon S3 key of the layer archive.'),
  ),
  'S3ObjectVersion?': type(S3ObjectVersionSchema).and(
    type('unknown').describe(
      'For versioned objects, the version of the layer archive object to use.',
    ),
  ),
  'ZipFile?': type(BlobSchema).and(
    type('unknown').describe(
      'The base64-encoded contents of the layer archive. Amazon Web Services SDK and Amazon Web Services CLI clients handle the encoding for you.',
    ),
  ),
}).describe(
  'A ZIP archive that contains the contents of an <a href="https://docs.aws.amazon.com/lambda/latest/dg/configuration-layers.html">Lambda layer</a>. You can specify either an Amazon S3 location, or upload a layer archive directly.',
)

export type LayerVersionContentInput = typeof LayerVersionContentInputSchema.infer

export const MaxListItemsSchema = type('number.integer >= 1 & number.integer <= 10000')

export type MaxListItems = typeof MaxListItemsSchema.infer

export const ListAliasesRequestSchema = type({})

export type ListAliasesRequest = typeof ListAliasesRequestSchema.infer

export const ListCodeSigningConfigsRequestSchema = type({})

export type ListCodeSigningConfigsRequest = typeof ListCodeSigningConfigsRequestSchema.infer

export const ListEventSourceMappingsRequestSchema = type({})

export type ListEventSourceMappingsRequest = typeof ListEventSourceMappingsRequestSchema.infer

export const MaxFunctionEventInvokeConfigListItemsSchema = type(
  'number.integer >= 1 & number.integer <= 50',
)

export type MaxFunctionEventInvokeConfigListItems =
  typeof MaxFunctionEventInvokeConfigListItemsSchema.infer

export const ListFunctionEventInvokeConfigsRequestSchema = type({})

export type ListFunctionEventInvokeConfigsRequest =
  typeof ListFunctionEventInvokeConfigsRequestSchema.infer

export const MaxItemsSchema = type('number.integer >= 1 & number.integer <= 50')

export type MaxItems = typeof MaxItemsSchema.infer

export const ListFunctionUrlConfigsRequestSchema = type({})

export type ListFunctionUrlConfigsRequest = typeof ListFunctionUrlConfigsRequestSchema.infer

export const ListFunctionsByCodeSigningConfigRequestSchema = type({})

export type ListFunctionsByCodeSigningConfigRequest =
  typeof ListFunctionsByCodeSigningConfigRequestSchema.infer

export const MasterRegionSchema = type('string').and(/ALL|[a-z]{2}(-gov)?-[a-z]+-\d{1}/)

export type MasterRegion = typeof MasterRegionSchema.infer

export const ListFunctionsRequestSchema = type({})

export type ListFunctionsRequest = typeof ListFunctionsRequestSchema.infer

export const MaxLayerListItemsSchema = type('number.integer >= 1 & number.integer <= 50')

export type MaxLayerListItems = typeof MaxLayerListItemsSchema.infer

export const ListLayerVersionsRequestSchema = type({})

export type ListLayerVersionsRequest = typeof ListLayerVersionsRequestSchema.infer

export const ListLayersRequestSchema = type({})

export type ListLayersRequest = typeof ListLayersRequestSchema.infer

export const MaxProvisionedConcurrencyConfigListItemsSchema = type(
  'number.integer >= 1 & number.integer <= 50',
)

export type MaxProvisionedConcurrencyConfigListItems =
  typeof MaxProvisionedConcurrencyConfigListItemsSchema.infer

export const ListProvisionedConcurrencyConfigsRequestSchema = type({})

export type ListProvisionedConcurrencyConfigsRequest =
  typeof ListProvisionedConcurrencyConfigsRequestSchema.infer

export const ListTagsRequestSchema = type({})

export type ListTagsRequest = typeof ListTagsRequestSchema.infer

export const ListVersionsByFunctionRequestSchema = type({})

export type ListVersionsByFunctionRequest = typeof ListVersionsByFunctionRequestSchema.infer

export const NamespacedStatementIdSchema = type('string')
  .and(/([a-zA-Z0-9-_.]+)/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))

export type NamespacedStatementId = typeof NamespacedStatementIdSchema.infer

export const PublishLayerVersionRequestSchema = type({
  'Description?': type(DescriptionSchema).and(
    type('unknown').describe('The description of the version.'),
  ),
  Content: type(LayerVersionContentInputSchema).and(
    type('unknown').describe('The function layer archive.'),
  ),
  'CompatibleRuntimes?': type(CompatibleRuntimesSchema).and(
    type('unknown').describe(
      '<p>A list of compatible <a href="https://docs.aws.amazon.com/lambda/latest/dg/lambda-runtimes.html">function runtimes</a>. Used for filtering with <a>ListLayers</a> and <a>ListLayerVersions</a>.</p> <p>The following list includes deprecated runtimes. For more information, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/lambda-runtimes.html#runtime-support-policy">Runtime deprecation policy</a>.</p>',
    ),
  ),
  'LicenseInfo?': type(LicenseInfoSchema).and(
    type('unknown').describe(
      '<p>The layer\'s software license. It can be any of the following:</p> <ul> <li> <p>An <a href="https://spdx.org/licenses/">SPDX license identifier</a>. For example, <code>MIT</code>.</p> </li> <li> <p>The URL of a license hosted on the internet. For example, <code>https://opensource.org/licenses/MIT</code>.</p> </li> <li> <p>The full text of the license.</p> </li> </ul>',
    ),
  ),
  'CompatibleArchitectures?': type(CompatibleArchitecturesSchema).and(
    type('unknown').describe(
      'A list of compatible <a href="https://docs.aws.amazon.com/lambda/latest/dg/foundation-arch.html">instruction set architectures</a>.',
    ),
  ),
})

export type PublishLayerVersionRequest = typeof PublishLayerVersionRequestSchema.infer

export const PublishVersionRequestSchema = type({
  'CodeSha256?': type(StringSchema).and(
    type('unknown').describe(
      "Only publish a version if the hash value matches the value that's specified. Use this option to avoid publishing a version if the function code has changed since you last updated it. You can get the hash for the version that you uploaded from the output of <a>UpdateFunctionCode</a>.",
    ),
  ),
  'Description?': type(DescriptionSchema).and(
    type('unknown').describe(
      'A description for the version to override the description in the function configuration.',
    ),
  ),
  'RevisionId?': type(StringSchema).and(
    type('unknown').describe(
      "Only update the function if the revision ID matches the ID that's specified. Use this option to avoid publishing a version if the function configuration has changed since you last updated it.",
    ),
  ),
})

export type PublishVersionRequest = typeof PublishVersionRequestSchema.infer

export const PutFunctionCodeSigningConfigRequestSchema = type({
  CodeSigningConfigArn: type(CodeSigningConfigArnSchema).and(
    type('unknown').describe(
      'The The Amazon Resource Name (ARN) of the code signing configuration.',
    ),
  ),
})

export type PutFunctionCodeSigningConfigRequest =
  typeof PutFunctionCodeSigningConfigRequestSchema.infer

export const PutFunctionConcurrencyRequestSchema = type({
  ReservedConcurrentExecutions: type(ReservedConcurrentExecutionsSchema).and(
    type('unknown').describe('The number of simultaneous executions to reserve for the function.'),
  ),
})

export type PutFunctionConcurrencyRequest = typeof PutFunctionConcurrencyRequestSchema.infer

export const PutFunctionEventInvokeConfigRequestSchema = type({
  'MaximumRetryAttempts?': type(MaximumRetryAttemptsSchema).and(
    type('unknown').describe(
      'The maximum number of times to retry when the function returns an error.',
    ),
  ),
  'MaximumEventAgeInSeconds?': type(MaximumEventAgeInSecondsSchema).and(
    type('unknown').describe(
      'The maximum age of a request that Lambda sends to a function for processing.',
    ),
  ),
  'DestinationConfig?': type(DestinationConfigSchema).and(
    type('unknown').describe(
      '<p>A destination for events after they have been sent to a function for processing.</p> <p class="title"> <b>Destinations</b> </p> <ul> <li> <p> <b>Function</b> - The Amazon Resource Name (ARN) of a Lambda function.</p> </li> <li> <p> <b>Queue</b> - The ARN of a standard SQS queue.</p> </li> <li> <p> <b>Topic</b> - The ARN of a standard SNS topic.</p> </li> <li> <p> <b>Event Bus</b> - The ARN of an Amazon EventBridge event bus.</p> </li> </ul>',
    ),
  ),
})

export type PutFunctionEventInvokeConfigRequest =
  typeof PutFunctionEventInvokeConfigRequestSchema.infer

export const PutProvisionedConcurrencyConfigRequestSchema = type({
  ProvisionedConcurrentExecutions: type(PositiveIntegerSchema).and(
    type('unknown').describe(
      'The amount of provisioned concurrency to allocate for the version or alias.',
    ),
  ),
})

export type PutProvisionedConcurrencyConfigRequest =
  typeof PutProvisionedConcurrencyConfigRequestSchema.infer

export const PutRuntimeManagementConfigRequestSchema = type({
  UpdateRuntimeOn: type(UpdateRuntimeOnSchema).and(
    type('unknown').describe(
      '<p>Specify the runtime update mode.</p> <ul> <li> <p> <b>Auto (default)</b> - Automatically update to the most recent and secure runtime version using a <a href="https://docs.aws.amazon.com/lambda/latest/dg/runtimes-update.html#runtime-management-two-phase">Two-phase runtime version rollout</a>. This is the best choice for most customers to ensure they always benefit from runtime updates.</p> </li> <li> <p> <b>Function update</b> - Lambda updates the runtime of your function to the most recent and secure runtime version when you update your function. This approach synchronizes runtime updates with function deployments, giving you control over when runtime updates are applied and allowing you to detect and mitigate rare runtime update incompatibilities early. When using this setting, you need to regularly update your functions to keep their runtime up-to-date.</p> </li> <li> <p> <b>Manual</b> - You specify a runtime version in your function configuration. The function will use this runtime version indefinitely. In the rare case where a new runtime version is incompatible with an existing function, this allows you to roll back your function to an earlier runtime version. For more information, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/runtimes-update.html#runtime-management-rollback">Roll back a runtime version</a>.</p> </li> </ul>',
    ),
  ),
  'RuntimeVersionArn?': type(RuntimeVersionArnSchema).and(
    type('unknown').describe(
      "<p>The ARN of the runtime version you want the function to use.</p> <note> <p>This is only required if you're using the <b>Manual</b> runtime update mode.</p> </note>",
    ),
  ),
})

export type PutRuntimeManagementConfigRequest = typeof PutRuntimeManagementConfigRequestSchema.infer

export const RemoveLayerVersionPermissionRequestSchema = type({})

export type RemoveLayerVersionPermissionRequest =
  typeof RemoveLayerVersionPermissionRequestSchema.infer

export const RemovePermissionRequestSchema = type({})

export type RemovePermissionRequest = typeof RemovePermissionRequestSchema.infer

export const TagKeyListSchema = type(TagKeySchema).array()

export type TagKeyList = typeof TagKeyListSchema.infer

export const TagResourceRequestSchema = type({
  Tags: type(TagsSchema).and(type('unknown').describe('A list of tags to apply to the function.')),
})

export type TagResourceRequest = typeof TagResourceRequestSchema.infer

export const UntagResourceRequestSchema = type({})

export type UntagResourceRequest = typeof UntagResourceRequestSchema.infer

export const UpdateAliasRequestSchema = type({
  'FunctionVersion?': type(VersionSchema).and(
    type('unknown').describe('The function version that the alias invokes.'),
  ),
  'Description?': type(DescriptionSchema).and(
    type('unknown').describe('A description of the alias.'),
  ),
  'RoutingConfig?': type(AliasRoutingConfigurationSchema).and(
    type('unknown').describe(
      'The <a href="https://docs.aws.amazon.com/lambda/latest/dg/configuration-aliases.html#configuring-alias-routing">routing configuration</a> of the alias.',
    ),
  ),
  'RevisionId?': type(StringSchema).and(
    type('unknown').describe(
      "Only update the alias if the revision ID matches the ID that's specified. Use this option to avoid modifying an alias that has changed since you last read it.",
    ),
  ),
})

export type UpdateAliasRequest = typeof UpdateAliasRequestSchema.infer

export const UpdateCodeSigningConfigRequestSchema = type({
  'Description?': type(DescriptionSchema).and(
    type('unknown').describe('Descriptive name for this code signing configuration.'),
  ),
  'AllowedPublishers?': type(AllowedPublishersSchema).and(
    type('unknown').describe('Signing profiles for this code signing configuration.'),
  ),
  'CodeSigningPolicies?': type(CodeSigningPoliciesSchema).and(
    type('unknown').describe('The code signing policy.'),
  ),
})

export type UpdateCodeSigningConfigRequest = typeof UpdateCodeSigningConfigRequestSchema.infer

export const UpdateEventSourceMappingRequestSchema = type({
  'FunctionName?': type(FunctionNameSchema).and(
    type('unknown').describe(
      '<p>The name of the Lambda function.</p> <p class="title"> <b>Name formats</b> </p> <ul> <li> <p> <b>Function name</b> – <code>MyFunction</code>.</p> </li> <li> <p> <b>Function ARN</b> – <code>arn:aws:lambda:us-west-2:123456789012:function:MyFunction</code>.</p> </li> <li> <p> <b>Version or Alias ARN</b> – <code>arn:aws:lambda:us-west-2:123456789012:function:MyFunction:PROD</code>.</p> </li> <li> <p> <b>Partial ARN</b> – <code>123456789012:function:MyFunction</code>.</p> </li> </ul> <p>The length constraint applies only to the full ARN. If you specify only the function name, it\'s limited to 64 characters in length.</p>',
    ),
  ),
  'Enabled?': type(EnabledSchema).and(
    type('unknown').describe(
      '<p>When true, the event source mapping is active. When false, Lambda pauses polling and invocation.</p> <p>Default: True</p>',
    ),
  ),
  'BatchSize?': type(BatchSizeSchema).and(
    type('unknown').describe(
      '<p>The maximum number of records in each batch that Lambda pulls from your stream or queue and sends to your function. Lambda passes all of the records in the batch to the function in a single call, up to the payload limit for synchronous invocation (6 MB).</p> <ul> <li> <p> <b>Amazon Kinesis</b> – Default 100. Max 10,000.</p> </li> <li> <p> <b>Amazon DynamoDB Streams</b> – Default 100. Max 10,000.</p> </li> <li> <p> <b>Amazon Simple Queue Service</b> – Default 10. For standard queues the max is 10,000. For FIFO queues the max is 10.</p> </li> <li> <p> <b>Amazon Managed Streaming for Apache Kafka</b> – Default 100. Max 10,000.</p> </li> <li> <p> <b>Self-managed Apache Kafka</b> – Default 100. Max 10,000.</p> </li> <li> <p> <b>Amazon MQ (ActiveMQ and RabbitMQ)</b> – Default 100. Max 10,000.</p> </li> <li> <p> <b>DocumentDB</b> – Default 100. Max 10,000.</p> </li> </ul>',
    ),
  ),
  'FilterCriteria?': type(FilterCriteriaSchema).and(
    type('unknown').describe(
      'An object that defines the filter criteria that determine whether Lambda should process an event. For more information, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/invocation-eventfiltering.html">Lambda event filtering</a>.',
    ),
  ),
  'MaximumBatchingWindowInSeconds?': type(MaximumBatchingWindowInSecondsSchema).and(
    type('unknown').describe(
      '<p>The maximum amount of time, in seconds, that Lambda spends gathering records before invoking the function. You can configure <code>MaximumBatchingWindowInSeconds</code> to any value from 0 seconds to 300 seconds in increments of seconds.</p> <p>For streams and Amazon SQS event sources, the default batching window is 0 seconds. For Amazon MSK, Self-managed Apache Kafka, Amazon MQ, and DocumentDB event sources, the default batching window is 500 ms. Note that because you can only change <code>MaximumBatchingWindowInSeconds</code> in increments of seconds, you cannot revert back to the 500 ms default batching window after you have changed it. To restore the default batching window, you must create a new event source mapping.</p> <p>Related setting: For streams and Amazon SQS event sources, when you set <code>BatchSize</code> to a value greater than 10, you must set <code>MaximumBatchingWindowInSeconds</code> to at least 1.</p>',
    ),
  ),
  'DestinationConfig?': type(DestinationConfigSchema).and(
    type('unknown').describe(
      '(Kinesis and DynamoDB Streams only) A standard Amazon SQS queue or standard Amazon SNS topic destination for discarded records.',
    ),
  ),
  'MaximumRecordAgeInSeconds?': type(MaximumRecordAgeInSecondsSchema).and(
    type('unknown').describe(
      '(Kinesis and DynamoDB Streams only) Discard records older than the specified age. The default value is infinite (-1).',
    ),
  ),
  'BisectBatchOnFunctionError?': type(BisectBatchOnFunctionErrorSchema).and(
    type('unknown').describe(
      '(Kinesis and DynamoDB Streams only) If the function returns an error, split the batch in two and retry.',
    ),
  ),
  'MaximumRetryAttempts?': type(MaximumRetryAttemptsEventSourceMappingSchema).and(
    type('unknown').describe(
      '(Kinesis and DynamoDB Streams only) Discard records after the specified number of retries. The default value is infinite (-1). When set to infinite (-1), failed records are retried until the record expires.',
    ),
  ),
  'ParallelizationFactor?': type(ParallelizationFactorSchema).and(
    type('unknown').describe(
      '(Kinesis and DynamoDB Streams only) The number of batches to process from each shard concurrently.',
    ),
  ),
  'SourceAccessConfigurations?': type(SourceAccessConfigurationsSchema).and(
    type('unknown').describe(
      'An array of authentication protocols or VPC components required to secure your event source.',
    ),
  ),
  'TumblingWindowInSeconds?': type(TumblingWindowInSecondsSchema).and(
    type('unknown').describe(
      '(Kinesis and DynamoDB Streams only) The duration in seconds of a processing window for DynamoDB and Kinesis Streams event sources. A value of 0 seconds indicates no tumbling window.',
    ),
  ),
  'FunctionResponseTypes?': type(FunctionResponseTypeListSchema).and(
    type('unknown').describe(
      '(Kinesis, DynamoDB Streams, and Amazon SQS) A list of current response type enums applied to the event source mapping.',
    ),
  ),
  'ScalingConfig?': type(ScalingConfigSchema).and(
    type('unknown').describe(
      '(Amazon SQS only) The scaling configuration for the event source. For more information, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/with-sqs.html#events-sqs-max-concurrency">Configuring maximum concurrency for Amazon SQS event sources</a>.',
    ),
  ),
  'DocumentDBEventSourceConfig?': type(DocumentDBEventSourceConfigSchema).and(
    type('unknown').describe('Specific configuration settings for a DocumentDB event source.'),
  ),
})

export type UpdateEventSourceMappingRequest = typeof UpdateEventSourceMappingRequestSchema.infer

export const UpdateFunctionCodeRequestSchema = type({
  'ZipFile?': type(BlobSchema).and(
    type('unknown').describe(
      'The base64-encoded contents of the deployment package. Amazon Web Services SDK and CLI clients handle the encoding for you. Use only with a function defined with a .zip file archive deployment package.',
    ),
  ),
  'S3Bucket?': type(S3BucketSchema).and(
    type('unknown').describe(
      'An Amazon S3 bucket in the same Amazon Web Services Region as your function. The bucket can be in a different Amazon Web Services account. Use only with a function defined with a .zip file archive deployment package.',
    ),
  ),
  'S3Key?': type(S3KeySchema).and(
    type('unknown').describe(
      'The Amazon S3 key of the deployment package. Use only with a function defined with a .zip file archive deployment package.',
    ),
  ),
  'S3ObjectVersion?': type(S3ObjectVersionSchema).and(
    type('unknown').describe(
      'For versioned objects, the version of the deployment package object to use.',
    ),
  ),
  'ImageUri?': type(StringSchema).and(
    type('unknown').describe(
      'URI of a container image in the Amazon ECR registry. Do not use for a function defined with a .zip file archive.',
    ),
  ),
  'Publish?': type(BooleanSchema).and(
    type('unknown').describe(
      'Set to true to publish a new version of the function after updating the code. This has the same effect as calling <a>PublishVersion</a> separately.',
    ),
  ),
  'DryRun?': type(BooleanSchema).and(
    type('unknown').describe(
      'Set to true to validate the request parameters and access permissions without modifying the function code.',
    ),
  ),
  'RevisionId?': type(StringSchema).and(
    type('unknown').describe(
      "Update the function only if the revision ID matches the ID that's specified. Use this option to avoid modifying a function that has changed since you last read it.",
    ),
  ),
  'Architectures?': type(ArchitecturesListSchema).and(
    type('unknown').describe(
      'The instruction set architecture that the function supports. Enter a string array with one of the valid values (arm64 or x86_64). The default value is <code>x86_64</code>.',
    ),
  ),
})

export type UpdateFunctionCodeRequest = typeof UpdateFunctionCodeRequestSchema.infer

export const UpdateFunctionConfigurationRequestSchema = type({
  'Role?': type(RoleArnSchema).and(
    type('unknown').describe("The Amazon Resource Name (ARN) of the function's execution role."),
  ),
  'Handler?': type(HandlerSchema).and(
    type('unknown').describe(
      'The name of the method within your code that Lambda calls to run your function. Handler is required if the deployment package is a .zip file archive. The format includes the file name. It can also include namespaces and other qualifiers, depending on the runtime. For more information, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/foundation-progmodel.html">Lambda programming model</a>.',
    ),
  ),
  'Description?': type(DescriptionSchema).and(
    type('unknown').describe('A description of the function.'),
  ),
  'Timeout?': type(TimeoutSchema).and(
    type('unknown').describe(
      'The amount of time (in seconds) that Lambda allows a function to run before stopping it. The default is 3 seconds. The maximum allowed value is 900 seconds. For more information, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/runtimes-context.html">Lambda execution environment</a>.',
    ),
  ),
  'MemorySize?': type(MemorySizeSchema).and(
    type('unknown').describe(
      'The amount of <a href="https://docs.aws.amazon.com/lambda/latest/dg/configuration-function-common.html#configuration-memory-console">memory available to the function</a> at runtime. Increasing the function memory also increases its CPU allocation. The default value is 128 MB. The value can be any multiple of 1 MB.',
    ),
  ),
  'VpcConfig?': type(VpcConfigSchema).and(
    type('unknown').describe(
      'For network connectivity to Amazon Web Services resources in a VPC, specify a list of security groups and subnets in the VPC. When you connect a function to a VPC, it can access resources and the internet only through that VPC. For more information, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/configuration-vpc.html">Configuring a Lambda function to access resources in a VPC</a>.',
    ),
  ),
  'Environment?': type(EnvironmentSchema).and(
    type('unknown').describe(
      'Environment variables that are accessible from function code during execution.',
    ),
  ),
  'Runtime?': type(RuntimeSchema).and(
    type('unknown').describe(
      '<p>The identifier of the function\'s <a href="https://docs.aws.amazon.com/lambda/latest/dg/lambda-runtimes.html">runtime</a>. Runtime is required if the deployment package is a .zip file archive.</p> <p>The following list includes deprecated runtimes. For more information, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/lambda-runtimes.html#runtime-support-policy">Runtime deprecation policy</a>.</p>',
    ),
  ),
  'DeadLetterConfig?': type(DeadLetterConfigSchema).and(
    type('unknown').describe(
      'A dead-letter queue configuration that specifies the queue or topic where Lambda sends asynchronous events when they fail processing. For more information, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/invocation-async.html#invocation-dlq">Dead-letter queues</a>.',
    ),
  ),
  'KMSKeyArn?': type(KMSKeyArnSchema).and(
    type('unknown').describe(
      "The ARN of the Key Management Service (KMS) customer managed key that's used to encrypt your function's <a href=\"https://docs.aws.amazon.com/lambda/latest/dg/configuration-envvars.html#configuration-envvars-encryption\">environment variables</a>. When <a href=\"https://docs.aws.amazon.com/lambda/latest/dg/snapstart-security.html\">Lambda SnapStart</a> is activated, Lambda also uses this key is to encrypt your function's snapshot. If you deploy your function using a container image, Lambda also uses this key to encrypt your function when it's deployed. Note that this is not the same key that's used to protect your container image in the Amazon Elastic Container Registry (Amazon ECR). If you don't provide a customer managed key, Lambda uses a default service key.",
    ),
  ),
  'TracingConfig?': type(TracingConfigSchema).and(
    type('unknown').describe(
      'Set <code>Mode</code> to <code>Active</code> to sample and trace a subset of incoming requests with <a href="https://docs.aws.amazon.com/lambda/latest/dg/services-xray.html">X-Ray</a>.',
    ),
  ),
  'RevisionId?': type(StringSchema).and(
    type('unknown').describe(
      "Update the function only if the revision ID matches the ID that's specified. Use this option to avoid modifying a function that has changed since you last read it.",
    ),
  ),
  'Layers?': type(LayerListSchema).and(
    type('unknown').describe(
      'A list of <a href="https://docs.aws.amazon.com/lambda/latest/dg/configuration-layers.html">function layers</a> to add to the function\'s execution environment. Specify each layer by its ARN, including the version.',
    ),
  ),
  'FileSystemConfigs?': type(FileSystemConfigListSchema).and(
    type('unknown').describe('Connection settings for an Amazon EFS file system.'),
  ),
  'ImageConfig?': type(ImageConfigSchema).and(
    type('unknown').describe(
      ' <a href="https://docs.aws.amazon.com/lambda/latest/dg/images-parms.html">Container image configuration values</a> that override the values in the container image Docker file.',
    ),
  ),
  'EphemeralStorage?': type(EphemeralStorageSchema).and(
    type('unknown').describe(
      "The size of the function's <code>/tmp</code> directory in MB. The default value is 512, but can be any whole number between 512 and 10,240 MB.",
    ),
  ),
  'SnapStart?': type(SnapStartSchema).and(
    type('unknown').describe(
      'The function\'s <a href="https://docs.aws.amazon.com/lambda/latest/dg/snapstart.html">SnapStart</a> setting.',
    ),
  ),
})

export type UpdateFunctionConfigurationRequest =
  typeof UpdateFunctionConfigurationRequestSchema.infer

export const UpdateFunctionEventInvokeConfigRequestSchema = type({
  'MaximumRetryAttempts?': type(MaximumRetryAttemptsSchema).and(
    type('unknown').describe(
      'The maximum number of times to retry when the function returns an error.',
    ),
  ),
  'MaximumEventAgeInSeconds?': type(MaximumEventAgeInSecondsSchema).and(
    type('unknown').describe(
      'The maximum age of a request that Lambda sends to a function for processing.',
    ),
  ),
  'DestinationConfig?': type(DestinationConfigSchema).and(
    type('unknown').describe(
      '<p>A destination for events after they have been sent to a function for processing.</p> <p class="title"> <b>Destinations</b> </p> <ul> <li> <p> <b>Function</b> - The Amazon Resource Name (ARN) of a Lambda function.</p> </li> <li> <p> <b>Queue</b> - The ARN of a standard SQS queue.</p> </li> <li> <p> <b>Topic</b> - The ARN of a standard SNS topic.</p> </li> <li> <p> <b>Event Bus</b> - The ARN of an Amazon EventBridge event bus.</p> </li> </ul>',
    ),
  ),
})

export type UpdateFunctionEventInvokeConfigRequest =
  typeof UpdateFunctionEventInvokeConfigRequestSchema.infer

export const UpdateFunctionUrlConfigRequestSchema = type({
  'AuthType?': type(FunctionUrlAuthTypeSchema).and(
    type('unknown').describe(
      'The type of authentication that your function URL uses. Set to <code>AWS_IAM</code> if you want to restrict access to authenticated users only. Set to <code>NONE</code> if you want to bypass IAM authentication to create a public endpoint. For more information, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/urls-auth.html">Security and auth model for Lambda function URLs</a>.',
    ),
  ),
  'Cors?': type(CorsSchema).and(
    type('unknown').describe(
      'The <a href="https://developer.mozilla.org/en-US/docs/Web/HTTP/CORS">cross-origin resource sharing (CORS)</a> settings for your function URL.',
    ),
  ),
  'InvokeMode?': type(InvokeModeSchema).and(
    type('unknown').describe(
      '<p>Use one of the following options:</p> <ul> <li> <p> <code>BUFFERED</code> – This is the default option. Lambda invokes your function using the <code>Invoke</code> API operation. Invocation results are available when the payload is complete. The maximum payload size is 6 MB.</p> </li> <li> <p> <code>RESPONSE_STREAM</code> – Your function streams payload results as they become available. Lambda invokes your function using the <code>InvokeWithResponseStream</code> API operation. The maximum response payload size is 20 MB, however, you can <a href="https://docs.aws.amazon.com/servicequotas/latest/userguide/request-quota-increase.html">request a quota increase</a>.</p> </li> </ul>',
    ),
  ),
})

export type UpdateFunctionUrlConfigRequest = typeof UpdateFunctionUrlConfigRequestSchema.infer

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

export const get20181031LayersLayerNameVersionsVersionNumberPolicyHandler = defineHandler({
  param: {
    '~standard': type({
      LayerName: type('string')
        .and(/(arn:[a-zA-Z0-9-]+:lambda:[a-zA-Z0-9-]+:\d{12}:layer:[a-zA-Z0-9-_]+)|[a-zA-Z0-9-_]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 140 || ctx.mustBe('at most 140 characters')),
      VersionNumber: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': GetLayerVersionPolicyResponseSchema['~standard'] },
})

export const post20181031LayersLayerNameVersionsVersionNumberPolicyHandler = defineHandler({
  param: {
    '~standard': type({
      LayerName: type('string')
        .and(/(arn:[a-zA-Z0-9-]+:lambda:[a-zA-Z0-9-]+:\d{12}:layer:[a-zA-Z0-9-_]+)|[a-zA-Z0-9-_]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 140 || ctx.mustBe('at most 140 characters')),
      VersionNumber: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  query: { '~standard': type({ 'RevisionId?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      StatementId: type('string')
        .and(/([a-zA-Z0-9-_]+)/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
        .describe(
          'An identifier that distinguishes the policy from others on the same layer version.',
        ),
      Action: type('string')
        .and(/lambda:GetLayerVersion/)
        .narrow((data, ctx) => [...data].length <= 22 || ctx.mustBe('at most 22 characters'))
        .describe(
          'The API action that grants access to the layer. For example, <code>lambda:GetLayerVersion</code>.',
        ),
      Principal: type('string')
        .and(/\d{12}|\*|arn:(aws[a-zA-Z-]*):iam::\d{12}:root/)
        .describe(
          'An account ID, or <code>*</code> to grant layer usage permission to all accounts in an organization, or all Amazon Web Services accounts (if <code>organizationId</code> is not specified). For the last case, make sure that you really do want all Amazon Web Services accounts to have usage permission to this layer. ',
        ),
      'OrganizationId?': type('string')
        .and(/o-[a-z0-9]{10,32}/)
        .narrow((data, ctx) => [...data].length <= 34 || ctx.mustBe('at most 34 characters'))
        .describe(
          'With the principal set to <code>*</code>, grant permission to all accounts in the specified organization.',
        ),
    })['~standard'],
  },
  response: { '~standard': AddLayerVersionPermissionResponseSchema['~standard'] },
})

export const get20181031LayersLayerNameVersionsVersionNumberHandler = defineHandler({
  param: {
    '~standard': type({
      LayerName: type('string')
        .and(/(arn:[a-zA-Z0-9-]+:lambda:[a-zA-Z0-9-]+:\d{12}:layer:[a-zA-Z0-9-_]+)|[a-zA-Z0-9-_]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 140 || ctx.mustBe('at most 140 characters')),
      VersionNumber: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': GetLayerVersionResponseSchema['~standard'] },
})

export const delete20181031LayersLayerNameVersionsVersionNumberHandler = defineHandler({
  param: {
    '~standard': type({
      LayerName: type('string')
        .and(/(arn:[a-zA-Z0-9-]+:lambda:[a-zA-Z0-9-]+:\d{12}:layer:[a-zA-Z0-9-_]+)|[a-zA-Z0-9-_]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 140 || ctx.mustBe('at most 140 characters')),
      VersionNumber: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const get20181031LayersFindLayerVersionArnHandler = defineHandler({
  query: {
    '~standard': type({
      Arn: type('string')
        .and(/arn:[a-zA-Z0-9-]+:lambda:[a-zA-Z0-9-]+:\d{12}:layer:[a-zA-Z0-9-_]+:[0-9]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 140 || ctx.mustBe('at most 140 characters')),
      find: "'LayerVersion'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': GetLayerVersionResponseSchema['~standard'] },
})

export const get20181031LayersLayerNameVersionsHandler = defineHandler({
  param: {
    '~standard': type({
      LayerName: type('string')
        .and(/(arn:[a-zA-Z0-9-]+:lambda:[a-zA-Z0-9-]+:\d{12}:layer:[a-zA-Z0-9-_]+)|[a-zA-Z0-9-_]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 140 || ctx.mustBe('at most 140 characters')),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'CompatibleRuntime?': type.enumerated(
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
      ),
      'Marker?': 'string',
      'MaxItems?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 50'),
      'CompatibleArchitecture?': "'x86_64' | 'arm64'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListLayerVersionsResponseSchema['~standard'] },
})

export const post20181031LayersLayerNameVersionsHandler = defineHandler({
  param: {
    '~standard': type({
      LayerName: type('string')
        .and(/(arn:[a-zA-Z0-9-]+:lambda:[a-zA-Z0-9-]+:\d{12}:layer:[a-zA-Z0-9-_]+)|[a-zA-Z0-9-_]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 140 || ctx.mustBe('at most 140 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'Description?': type('string')
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe('The description of the version.'),
      Content: type({
        'S3Bucket?': type(S3BucketSchema).and(
          type('unknown').describe('The Amazon S3 bucket of the layer archive.'),
        ),
        'S3Key?': type(S3KeySchema).and(
          type('unknown').describe('The Amazon S3 key of the layer archive.'),
        ),
        'S3ObjectVersion?': type(S3ObjectVersionSchema).and(
          type('unknown').describe(
            'For versioned objects, the version of the layer archive object to use.',
          ),
        ),
        'ZipFile?': type(BlobSchema).and(
          type('unknown').describe(
            'The base64-encoded contents of the layer archive. Amazon Web Services SDK and Amazon Web Services CLI clients handle the encoding for you.',
          ),
        ),
      }).describe(
        'A ZIP archive that contains the contents of an <a href="https://docs.aws.amazon.com/lambda/latest/dg/configuration-layers.html">Lambda layer</a>. You can specify either an Amazon S3 location, or upload a layer archive directly.',
      ),
      'CompatibleRuntimes?': type(type(RuntimeSchema).array())
        .and(type('unknown[] <= 15'))
        .describe(
          '<p>A list of compatible <a href="https://docs.aws.amazon.com/lambda/latest/dg/lambda-runtimes.html">function runtimes</a>. Used for filtering with <a>ListLayers</a> and <a>ListLayerVersions</a>.</p> <p>The following list includes deprecated runtimes. For more information, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/lambda-runtimes.html#runtime-support-policy">Runtime deprecation policy</a>.</p>',
        ),
      'LicenseInfo?': type('string')
        .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'))
        .describe(
          '<p>The layer\'s software license. It can be any of the following:</p> <ul> <li> <p>An <a href="https://spdx.org/licenses/">SPDX license identifier</a>. For example, <code>MIT</code>.</p> </li> <li> <p>The URL of a license hosted on the internet. For example, <code>https://opensource.org/licenses/MIT</code>.</p> </li> <li> <p>The full text of the license.</p> </li> </ul>',
        ),
      'CompatibleArchitectures?': type(type(ArchitectureSchema).array())
        .and(type('unknown[] <= 2'))
        .describe(
          'A list of compatible <a href="https://docs.aws.amazon.com/lambda/latest/dg/foundation-arch.html">instruction set architectures</a>.',
        ),
    })['~standard'],
  },
  response: { '~standard': PublishLayerVersionResponseSchema['~standard'] },
})

export const get20181031LayersHandler = defineHandler({
  query: {
    '~standard': type({
      'CompatibleRuntime?': type.enumerated(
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
      ),
      'Marker?': 'string',
      'MaxItems?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 50'),
      'CompatibleArchitecture?': "'x86_64' | 'arm64'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListLayersResponseSchema['~standard'] },
})

export const delete20181031LayersLayerNameVersionsVersionNumberPolicyStatementIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        LayerName: type('string')
          .and(
            /(arn:[a-zA-Z0-9-]+:lambda:[a-zA-Z0-9-]+:\d{12}:layer:[a-zA-Z0-9-_]+)|[a-zA-Z0-9-_]+/,
          )
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 140 || ctx.mustBe('at most 140 characters')),
        VersionNumber: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        StatementId: type('string')
          .and(/([a-zA-Z0-9-_]+)/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      })['~standard'],
    },
    query: { '~standard': type({ 'RevisionId?': 'string' })['~standard'] },
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      })['~standard'],
    },
  })

export const get20150331FunctionsFunctionNamePolicyHandler = defineHandler({
  param: {
    '~standard': type({
      FunctionName: type('string')
        .and(
          /(arn:(aws[a-zA-Z-]*)?:lambda:)?([a-z]{2}(-gov)?-[a-z]+-\d{1}:)?(\d{12}:)?(function:)?([a-zA-Z0-9-_\.]+)(:(\$LATEST|[a-zA-Z0-9-_]+))?/,
        )
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 170 || ctx.mustBe('at most 170 characters')),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'Qualifier?': type('string')
        .and(/(|[a-zA-Z0-9$_-]+)/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': GetPolicyResponseSchema['~standard'] },
})

export const post20150331FunctionsFunctionNamePolicyHandler = defineHandler({
  param: {
    '~standard': type({
      FunctionName: type('string')
        .and(
          /(arn:(aws[a-zA-Z-]*)?:lambda:)?([a-z]{2}(-gov)?-[a-z]+-\d{1}:)?(\d{12}:)?(function:)?([a-zA-Z0-9-_]+)(:(\$LATEST|[a-zA-Z0-9-_]+))?/,
        )
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 140 || ctx.mustBe('at most 140 characters')),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'Qualifier?': type('string')
        .and(/(|[a-zA-Z0-9$_-]+)/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      StatementId: type('string')
        .and(/([a-zA-Z0-9-_]+)/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
        .describe(
          'A statement identifier that differentiates the statement from others in the same policy.',
        ),
      Action: type('string')
        .and(/(lambda:[*]|lambda:[a-zA-Z]+|[*])/)
        .describe(
          'The action that the principal can use on the function. For example, <code>lambda:InvokeFunction</code> or <code>lambda:GetFunction</code>.',
        ),
      Principal: type('string')
        .and(/[^\s]+/)
        .describe(
          'The Amazon Web Service or Amazon Web Services account that invokes the function. If you specify a service, use <code>SourceArn</code> or <code>SourceAccount</code> to limit who can invoke the function through that service.',
        ),
      'SourceArn?': type('string')
        .and(
          /arn:(aws[a-zA-Z0-9-]*):([a-zA-Z0-9\-])+:([a-z]{2}(-gov)?-[a-z]+-\d{1})?:(\d{12})?:(.*)/,
        )
        .describe(
          '<p>For Amazon Web Services, the ARN of the Amazon Web Services resource that invokes the function. For example, an Amazon S3 bucket or Amazon SNS topic.</p> <p>Note that Lambda configures the comparison using the <code>StringLike</code> operator.</p>',
        ),
      'SourceAccount?': type('string')
        .and(/\d{12}/)
        .narrow((data, ctx) => [...data].length <= 12 || ctx.mustBe('at most 12 characters'))
        .describe(
          'For Amazon Web Service, the ID of the Amazon Web Services account that owns the resource. Use this together with <code>SourceArn</code> to ensure that the specified account owns the resource. It is possible for an Amazon S3 bucket to be deleted by its owner and recreated by another account.',
        ),
      'EventSourceToken?': type('string')
        .and(/[a-zA-Z0-9._\-]+/)
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe('For Alexa Smart Home functions, a token that the invoker must supply.'),
      'RevisionId?': type('string').describe(
        "Update the policy only if the revision ID matches the ID that's specified. Use this option to avoid modifying a policy that has changed since you last read it.",
      ),
      'PrincipalOrgID?': type('string')
        .and(/^o-[a-z0-9]{10,32}$/)
        .narrow((data, ctx) => [...data].length >= 12 || ctx.mustBe('at least 12 characters'))
        .narrow((data, ctx) => [...data].length <= 34 || ctx.mustBe('at most 34 characters'))
        .describe(
          'The identifier for your organization in Organizations. Use this to grant permissions to all the Amazon Web Services accounts under this organization.',
        ),
      'FunctionUrlAuthType?': type("'NONE' | 'AWS_IAM'").describe(
        'The type of authentication that your function URL uses. Set to <code>AWS_IAM</code> if you want to restrict access to authenticated users only. Set to <code>NONE</code> if you want to bypass IAM authentication to create a public endpoint. For more information, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/urls-auth.html">Security and auth model for Lambda function URLs</a>.',
      ),
    })['~standard'],
  },
  response: { '~standard': AddPermissionResponseSchema['~standard'] },
})

export const get20150331FunctionsFunctionNameAliasesHandler = defineHandler({
  param: {
    '~standard': type({
      FunctionName: type('string')
        .and(
          /(arn:(aws[a-zA-Z-]*)?:lambda:)?([a-z]{2}(-gov)?-[a-z]+-\d{1}:)?(\d{12}:)?(function:)?([a-zA-Z0-9-_]+)(:(\$LATEST|[a-zA-Z0-9-_]+))?/,
        )
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 140 || ctx.mustBe('at most 140 characters')),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'FunctionVersion?': type('string')
        .and(/(\$LATEST|[0-9]+)/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
      'Marker?': 'string',
      'MaxItems?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 10000'),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListAliasesResponseSchema['~standard'] },
})

export const post20150331FunctionsFunctionNameAliasesHandler = defineHandler({
  param: {
    '~standard': type({
      FunctionName: type('string')
        .and(
          /(arn:(aws[a-zA-Z-]*)?:lambda:)?([a-z]{2}(-gov)?-[a-z]+-\d{1}:)?(\d{12}:)?(function:)?([a-zA-Z0-9-_]+)(:(\$LATEST|[a-zA-Z0-9-_]+))?/,
        )
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 140 || ctx.mustBe('at most 140 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      Name: type('string')
        .and(/(?!^[0-9]+$)([a-zA-Z0-9-_]+)/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe('The name of the alias.'),
      FunctionVersion: type('string')
        .and(/(\$LATEST|[0-9]+)/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
        .describe('The function version that the alias invokes.'),
      'Description?': type('string')
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe('A description of the alias.'),
      'RoutingConfig?': type({
        'AdditionalVersionWeights?': type(AdditionalVersionWeightsSchema).and(
          type('unknown').describe(
            "The second version, and the percentage of traffic that's routed to it.",
          ),
        ),
      }).describe(
        'The <a href="https://docs.aws.amazon.com/lambda/latest/dg/lambda-traffic-shifting-using-aliases.html">traffic-shifting</a> configuration of a Lambda function alias.',
      ),
    })['~standard'],
  },
  response: { '~standard': AliasConfigurationSchema['~standard'] },
})

export const get20150331EventSourceMappingsIndexHandler = defineHandler({
  query: {
    '~standard': type({
      'EventSourceArn?': type('string').and(
        /arn:(aws[a-zA-Z0-9-]*):([a-zA-Z0-9\-])+:([a-z]{2}(-gov)?-[a-z]+-\d{1})?:(\d{12})?:(.*)/,
      ),
      'FunctionName?': type('string')
        .and(
          /(arn:(aws[a-zA-Z-]*)?:lambda:)?([a-z]{2}(-gov)?-[a-z]+-\d{1}:)?(\d{12}:)?(function:)?([a-zA-Z0-9-_]+)(:(\$LATEST|[a-zA-Z0-9-_]+))?/,
        )
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 140 || ctx.mustBe('at most 140 characters')),
      'Marker?': 'string',
      'MaxItems?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 10000'),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListEventSourceMappingsResponseSchema['~standard'] },
})

export const post20150331EventSourceMappingsIndexHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'EventSourceArn?': type('string')
        .and(
          /arn:(aws[a-zA-Z0-9-]*):([a-zA-Z0-9\-])+:([a-z]{2}(-gov)?-[a-z]+-\d{1})?:(\d{12})?:(.*)/,
        )
        .describe(
          '<p>The Amazon Resource Name (ARN) of the event source.</p> <ul> <li> <p> <b>Amazon Kinesis</b> – The ARN of the data stream or a stream consumer.</p> </li> <li> <p> <b>Amazon DynamoDB Streams</b> – The ARN of the stream.</p> </li> <li> <p> <b>Amazon Simple Queue Service</b> – The ARN of the queue.</p> </li> <li> <p> <b>Amazon Managed Streaming for Apache Kafka</b> – The ARN of the cluster.</p> </li> <li> <p> <b>Amazon MQ</b> – The ARN of the broker.</p> </li> <li> <p> <b>Amazon DocumentDB</b> – The ARN of the DocumentDB change stream.</p> </li> </ul>',
        ),
      FunctionName: type('string')
        .and(
          /(arn:(aws[a-zA-Z-]*)?:lambda:)?([a-z]{2}(-gov)?-[a-z]+-\d{1}:)?(\d{12}:)?(function:)?([a-zA-Z0-9-_]+)(:(\$LATEST|[a-zA-Z0-9-_]+))?/,
        )
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 140 || ctx.mustBe('at most 140 characters'))
        .describe(
          '<p>The name of the Lambda function.</p> <p class="title"> <b>Name formats</b> </p> <ul> <li> <p> <b>Function name</b> – <code>MyFunction</code>.</p> </li> <li> <p> <b>Function ARN</b> – <code>arn:aws:lambda:us-west-2:123456789012:function:MyFunction</code>.</p> </li> <li> <p> <b>Version or Alias ARN</b> – <code>arn:aws:lambda:us-west-2:123456789012:function:MyFunction:PROD</code>.</p> </li> <li> <p> <b>Partial ARN</b> – <code>123456789012:function:MyFunction</code>.</p> </li> </ul> <p>The length constraint applies only to the full ARN. If you specify only the function name, it\'s limited to 64 characters in length.</p>',
        ),
      'Enabled?': type('boolean').describe(
        '<p>When true, the event source mapping is active. When false, Lambda pauses polling and invocation.</p> <p>Default: True</p>',
      ),
      'BatchSize?': type('number.integer >= 1 & number.integer <= 10000').describe(
        '<p>The maximum number of records in each batch that Lambda pulls from your stream or queue and sends to your function. Lambda passes all of the records in the batch to the function in a single call, up to the payload limit for synchronous invocation (6 MB).</p> <ul> <li> <p> <b>Amazon Kinesis</b> – Default 100. Max 10,000.</p> </li> <li> <p> <b>Amazon DynamoDB Streams</b> – Default 100. Max 10,000.</p> </li> <li> <p> <b>Amazon Simple Queue Service</b> – Default 10. For standard queues the max is 10,000. For FIFO queues the max is 10.</p> </li> <li> <p> <b>Amazon Managed Streaming for Apache Kafka</b> – Default 100. Max 10,000.</p> </li> <li> <p> <b>Self-managed Apache Kafka</b> – Default 100. Max 10,000.</p> </li> <li> <p> <b>Amazon MQ (ActiveMQ and RabbitMQ)</b> – Default 100. Max 10,000.</p> </li> <li> <p> <b>DocumentDB</b> – Default 100. Max 10,000.</p> </li> </ul>',
      ),
      'FilterCriteria?': type({
        'Filters?': type(FilterListSchema).and(type('unknown').describe(' A list of filters. ')),
      }).describe(' An object that contains the filters for an event source. '),
      'MaximumBatchingWindowInSeconds?': type(
        'number.integer >= 0 & number.integer <= 300',
      ).describe(
        '<p>The maximum amount of time, in seconds, that Lambda spends gathering records before invoking the function. You can configure <code>MaximumBatchingWindowInSeconds</code> to any value from 0 seconds to 300 seconds in increments of seconds.</p> <p>For streams and Amazon SQS event sources, the default batching window is 0 seconds. For Amazon MSK, Self-managed Apache Kafka, Amazon MQ, and DocumentDB event sources, the default batching window is 500 ms. Note that because you can only change <code>MaximumBatchingWindowInSeconds</code> in increments of seconds, you cannot revert back to the 500 ms default batching window after you have changed it. To restore the default batching window, you must create a new event source mapping.</p> <p>Related setting: For streams and Amazon SQS event sources, when you set <code>BatchSize</code> to a value greater than 10, you must set <code>MaximumBatchingWindowInSeconds</code> to at least 1.</p>',
      ),
      'ParallelizationFactor?': type('number.integer >= 1 & number.integer <= 10').describe(
        '(Kinesis and DynamoDB Streams only) The number of batches to process from each shard concurrently.',
      ),
      'StartingPosition?': type("'TRIM_HORIZON' | 'LATEST' | 'AT_TIMESTAMP'").describe(
        'The position in a stream from which to start reading. Required for Amazon Kinesis and Amazon DynamoDB Stream event sources. <code>AT_TIMESTAMP</code> is supported only for Amazon Kinesis streams, Amazon DocumentDB, Amazon MSK, and self-managed Apache Kafka.',
      ),
      'StartingPositionTimestamp?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'With <code>StartingPosition</code> set to <code>AT_TIMESTAMP</code>, the time from which to start reading. <code>StartingPositionTimestamp</code> cannot be in the future.',
      ),
      'DestinationConfig?': type({
        'OnSuccess?': type(OnSuccessSchema).and(
          type('unknown').describe('The destination configuration for successful invocations.'),
        ),
        'OnFailure?': type(OnFailureSchema).and(
          type('unknown').describe('The destination configuration for failed invocations.'),
        ),
      }).describe(
        'A configuration object that specifies the destination of an event after Lambda processes it.',
      ),
      'MaximumRecordAgeInSeconds?': type(
        'number.integer >= -1 & number.integer <= 604800',
      ).describe(
        '(Kinesis and DynamoDB Streams only) Discard records older than the specified age. The default value is infinite (-1).',
      ),
      'BisectBatchOnFunctionError?': type('boolean').describe(
        '(Kinesis and DynamoDB Streams only) If the function returns an error, split the batch in two and retry.',
      ),
      'MaximumRetryAttempts?': type('number.integer >= -1 & number.integer <= 10000').describe(
        '(Kinesis and DynamoDB Streams only) Discard records after the specified number of retries. The default value is infinite (-1). When set to infinite (-1), failed records are retried until the record expires.',
      ),
      'TumblingWindowInSeconds?': type('number.integer >= 0 & number.integer <= 900').describe(
        '(Kinesis and DynamoDB Streams only) The duration in seconds of a processing window for DynamoDB and Kinesis Streams event sources. A value of 0 seconds indicates no tumbling window.',
      ),
      'Topics?': type(type(TopicSchema).array())
        .and(type('unknown[] == 1'))
        .describe('The name of the Kafka topic.'),
      'Queues?': type(type(QueueSchema).array())
        .and(type('unknown[] == 1'))
        .describe(' (MQ) The name of the Amazon MQ broker destination queue to consume. '),
      'SourceAccessConfigurations?': type(type(SourceAccessConfigurationSchema).array())
        .and(type('0 <= unknown[] <= 22'))
        .describe(
          'An array of authentication protocols or VPC components required to secure your event source.',
        ),
      'SelfManagedEventSource?': type({
        'Endpoints?': type(EndpointsSchema).and(
          type('unknown').describe(
            'The list of bootstrap servers for your Kafka brokers in the following format: <code>"KAFKA_BOOTSTRAP_SERVERS": ["abc.xyz.com:xxxx","abc2.xyz.com:xxxx"]</code>.',
          ),
        ),
      }).describe('The self-managed Apache Kafka cluster for your event source.'),
      'FunctionResponseTypes?': type(type(FunctionResponseTypeSchema).array())
        .and(type('0 <= unknown[] <= 1'))
        .describe(
          '(Kinesis, DynamoDB Streams, and Amazon SQS) A list of current response type enums applied to the event source mapping.',
        ),
      'AmazonManagedKafkaEventSourceConfig?': type({
        'ConsumerGroupId?': type(URISchema).and(
          type('unknown').describe(
            'The identifier for the Kafka consumer group to join. The consumer group ID must be unique among all your Kafka event sources. After creating a Kafka event source mapping with the consumer group ID specified, you cannot update this value. For more information, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/with-msk.html#services-msk-consumer-group-id">Customizable consumer group ID</a>.',
          ),
        ),
      }).describe(
        'Specific configuration settings for an Amazon Managed Streaming for Apache Kafka (Amazon MSK) event source.',
      ),
      'SelfManagedKafkaEventSourceConfig?': type({
        'ConsumerGroupId?': type(URISchema).and(
          type('unknown').describe(
            'The identifier for the Kafka consumer group to join. The consumer group ID must be unique among all your Kafka event sources. After creating a Kafka event source mapping with the consumer group ID specified, you cannot update this value. For more information, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/with-msk.html#services-msk-consumer-group-id">Customizable consumer group ID</a>.',
          ),
        ),
      }).describe('Specific configuration settings for a self-managed Apache Kafka event source.'),
      'ScalingConfig?': type({
        'MaximumConcurrency?': type(MaximumConcurrencySchema).and(
          type('unknown').describe(
            'Limits the number of concurrent instances that the Amazon SQS event source can invoke.',
          ),
        ),
      }).describe(
        '(Amazon SQS only) The scaling configuration for the event source. To remove the configuration, pass an empty value.',
      ),
      'DocumentDBEventSourceConfig?': type({
        'DatabaseName?': type(DatabaseNameSchema).and(
          type('unknown').describe(
            ' The name of the database to consume within the DocumentDB cluster. ',
          ),
        ),
        'CollectionName?': type(CollectionNameSchema).and(
          type('unknown').describe(
            ' The name of the collection to consume within the database. If you do not specify a collection, Lambda consumes all collections. ',
          ),
        ),
        'FullDocument?': type(FullDocumentSchema).and(
          type('unknown').describe(
            ' Determines what DocumentDB sends to your event stream during document update operations. If set to UpdateLookup, DocumentDB sends a delta describing the changes, along with a copy of the entire document. Otherwise, DocumentDB sends only a partial document that contains the changes. ',
          ),
        ),
      }).describe(' Specific configuration settings for a DocumentDB event source. '),
    })['~standard'],
  },
  response: { '~standard': EventSourceMappingConfigurationSchema['~standard'] },
})

export const post20150331FunctionsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      FunctionName: type('string')
        .and(
          /(arn:(aws[a-zA-Z-]*)?:lambda:)?([a-z]{2}(-gov)?-[a-z]+-\d{1}:)?(\d{12}:)?(function:)?([a-zA-Z0-9-_]+)(:(\$LATEST|[a-zA-Z0-9-_]+))?/,
        )
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 140 || ctx.mustBe('at most 140 characters'))
        .describe(
          '<p>The name of the Lambda function.</p> <p class="title"> <b>Name formats</b> </p> <ul> <li> <p> <b>Function name</b> – <code>my-function</code>.</p> </li> <li> <p> <b>Function ARN</b> – <code>arn:aws:lambda:us-west-2:123456789012:function:my-function</code>.</p> </li> <li> <p> <b>Partial ARN</b> – <code>123456789012:function:my-function</code>.</p> </li> </ul> <p>The length constraint applies only to the full ARN. If you specify only the function name, it is limited to 64 characters in length.</p>',
        ),
      'Runtime?': type
        .enumerated(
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
        )
        .describe(
          '<p>The identifier of the function\'s <a href="https://docs.aws.amazon.com/lambda/latest/dg/lambda-runtimes.html">runtime</a>. Runtime is required if the deployment package is a .zip file archive.</p> <p>The following list includes deprecated runtimes. For more information, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/lambda-runtimes.html#runtime-support-policy">Runtime deprecation policy</a>.</p>',
        ),
      Role: type('string')
        .and(/arn:(aws[a-zA-Z-]*)?:iam::\d{12}:role\/?[a-zA-Z_0-9+=,.@\-_\/]+/)
        .describe("The Amazon Resource Name (ARN) of the function's execution role."),
      'Handler?': type('string')
        .and(/[^\s]+/)
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe(
          'The name of the method within your code that Lambda calls to run your function. Handler is required if the deployment package is a .zip file archive. The format includes the file name. It can also include namespaces and other qualifiers, depending on the runtime. For more information, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/foundation-progmodel.html">Lambda programming model</a>.',
        ),
      Code: type({
        'ZipFile?': type(BlobSchema).and(
          type('unknown').describe(
            'The base64-encoded contents of the deployment package. Amazon Web Services SDK and CLI clients handle the encoding for you.',
          ),
        ),
        'S3Bucket?': type(S3BucketSchema).and(
          type('unknown').describe(
            'An Amazon S3 bucket in the same Amazon Web Services Region as your function. The bucket can be in a different Amazon Web Services account.',
          ),
        ),
        'S3Key?': type(S3KeySchema).and(
          type('unknown').describe('The Amazon S3 key of the deployment package.'),
        ),
        'S3ObjectVersion?': type(S3ObjectVersionSchema).and(
          type('unknown').describe(
            'For versioned objects, the version of the deployment package object to use.',
          ),
        ),
        'ImageUri?': type(StringSchema).and(
          type('unknown').describe(
            'URI of a <a href="https://docs.aws.amazon.com/lambda/latest/dg/lambda-images.html">container image</a> in the Amazon ECR registry.',
          ),
        ),
      }).describe(
        'The code for the Lambda function. You can either specify an object in Amazon S3, upload a .zip file archive deployment package directly, or specify the URI of a container image.',
      ),
      'Description?': type('string')
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe('A description of the function.'),
      'Timeout?': type('number.integer >= 1').describe(
        'The amount of time (in seconds) that Lambda allows a function to run before stopping it. The default is 3 seconds. The maximum allowed value is 900 seconds. For more information, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/runtimes-context.html">Lambda execution environment</a>.',
      ),
      'MemorySize?': type('number.integer >= 128 & number.integer <= 10240').describe(
        'The amount of <a href="https://docs.aws.amazon.com/lambda/latest/dg/configuration-function-common.html#configuration-memory-console">memory available to the function</a> at runtime. Increasing the function memory also increases its CPU allocation. The default value is 128 MB. The value can be any multiple of 1 MB.',
      ),
      'Publish?': type('boolean').describe(
        'Set to true to publish the first version of the function during creation.',
      ),
      'VpcConfig?': type({
        'SubnetIds?': type(SubnetIdsSchema).and(
          type('unknown').describe('A list of VPC subnet IDs.'),
        ),
        'SecurityGroupIds?': type(SecurityGroupIdsSchema).and(
          type('unknown').describe('A list of VPC security group IDs.'),
        ),
      }).describe(
        'The VPC security groups and subnets that are attached to a Lambda function. For more information, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/configuration-vpc.html">Configuring a Lambda function to access resources in a VPC</a>.',
      ),
      'PackageType?': type("'Zip' | 'Image'").describe(
        'The type of deployment package. Set to <code>Image</code> for container image and set to <code>Zip</code> for .zip file archive.',
      ),
      'DeadLetterConfig?': type({
        'TargetArn?': type(ResourceArnSchema).and(
          type('unknown').describe(
            'The Amazon Resource Name (ARN) of an Amazon SQS queue or Amazon SNS topic.',
          ),
        ),
      }).describe(
        'The <a href="https://docs.aws.amazon.com/lambda/latest/dg/invocation-async.html#dlq">dead-letter queue</a> for failed asynchronous invocations.',
      ),
      'Environment?': type({
        'Variables?': type(EnvironmentVariablesSchema).and(
          type('unknown').describe(
            'Environment variable key-value pairs. For more information, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/configuration-envvars.html">Using Lambda environment variables</a>.',
          ),
        ),
      }).describe(
        "A function's environment variable settings. You can use environment variables to adjust your function's behavior without updating code. An environment variable is a pair of strings that are stored in a function's version-specific configuration.",
      ),
      'KMSKeyArn?': type('string')
        .and(/(arn:(aws[a-zA-Z-]*)?:[a-z0-9-.]+:.*)|()/)
        .describe(
          "The ARN of the Key Management Service (KMS) customer managed key that's used to encrypt your function's <a href=\"https://docs.aws.amazon.com/lambda/latest/dg/configuration-envvars.html#configuration-envvars-encryption\">environment variables</a>. When <a href=\"https://docs.aws.amazon.com/lambda/latest/dg/snapstart-security.html\">Lambda SnapStart</a> is activated, Lambda also uses this key is to encrypt your function's snapshot. If you deploy your function using a container image, Lambda also uses this key to encrypt your function when it's deployed. Note that this is not the same key that's used to protect your container image in the Amazon Elastic Container Registry (Amazon ECR). If you don't provide a customer managed key, Lambda uses a default service key.",
        ),
      'TracingConfig?': type({
        'Mode?': type(TracingModeSchema).and(type('unknown').describe('The tracing mode.')),
      }).describe(
        'The function\'s <a href="https://docs.aws.amazon.com/lambda/latest/dg/services-xray.html">X-Ray</a> tracing configuration. To sample and record incoming requests, set <code>Mode</code> to <code>Active</code>.',
      ),
      'Tags?': type({ '[string]': TagValueSchema }).describe(
        'A list of <a href="https://docs.aws.amazon.com/lambda/latest/dg/tagging.html">tags</a> to apply to the function.',
      ),
      'Layers?': type(LayerVersionArnSchema)
        .array()
        .describe(
          'A list of <a href="https://docs.aws.amazon.com/lambda/latest/dg/configuration-layers.html">function layers</a> to add to the function\'s execution environment. Specify each layer by its ARN, including the version.',
        ),
      'FileSystemConfigs?': type(type(FileSystemConfigSchema).array())
        .and(type('unknown[] <= 1'))
        .describe('Connection settings for an Amazon EFS file system.'),
      'ImageConfig?': type({
        'EntryPoint?': type(StringListSchema).and(
          type('unknown').describe(
            'Specifies the entry point to their application, which is typically the location of the runtime executable.',
          ),
        ),
        'Command?': type(StringListSchema).and(
          type('unknown').describe(
            'Specifies parameters that you want to pass in with ENTRYPOINT.',
          ),
        ),
        'WorkingDirectory?': type(WorkingDirectorySchema).and(
          type('unknown').describe('Specifies the working directory.'),
        ),
      }).describe(
        'Configuration values that override the container image Dockerfile settings. For more information, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/images-create.html#images-parms">Container image settings</a>.',
      ),
      'CodeSigningConfigArn?': type('string')
        .and(
          /arn:(aws[a-zA-Z-]*)?:lambda:[a-z]{2}((-gov)|(-iso(b?)))?-[a-z]+-\d{1}:\d{12}:code-signing-config:csc-[a-z0-9]{17}/,
        )
        .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
        .describe(
          'To enable code signing for this function, specify the ARN of a code-signing configuration. A code-signing configuration includes a set of signing profiles, which define the trusted publishers for this function.',
        ),
      'Architectures?': type(type(ArchitectureSchema).array())
        .and(type('unknown[] == 1'))
        .describe(
          'The instruction set architecture that the function supports. Enter a string array with one of the valid values (arm64 or x86_64). The default value is <code>x86_64</code>.',
        ),
      'EphemeralStorage?': type({
        'Size?': type(EphemeralStorageSizeSchema).and(
          type('unknown').describe("The size of the function's <code>/tmp</code> directory."),
        ),
      }).describe(
        "The size of the function's <code>/tmp</code> directory in MB. The default value is 512, but it can be any whole number between 512 and 10,240 MB.",
      ),
      'SnapStart?': type({
        'ApplyOn?': type(SnapStartApplyOnSchema).and(
          type('unknown').describe(
            'Set to <code>PublishedVersions</code> to create a snapshot of the initialized execution environment when you publish a function version.',
          ),
        ),
      }).describe(
        'The function\'s <a href="https://docs.aws.amazon.com/lambda/latest/dg/snapstart.html">Lambda SnapStart</a> setting. Set <code>ApplyOn</code> to <code>PublishedVersions</code> to create a snapshot of the initialized execution environment when you publish a function version.',
      ),
    })['~standard'],
  },
  response: { '~standard': FunctionConfigurationSchema['~standard'] },
})

export const get20150331FunctionsFunctionNameAliasesNameHandler = defineHandler({
  param: {
    '~standard': type({
      FunctionName: type('string')
        .and(
          /(arn:(aws[a-zA-Z-]*)?:lambda:)?([a-z]{2}(-gov)?-[a-z]+-\d{1}:)?(\d{12}:)?(function:)?([a-zA-Z0-9-_]+)(:(\$LATEST|[a-zA-Z0-9-_]+))?/,
        )
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 140 || ctx.mustBe('at most 140 characters')),
      Name: type('string')
        .and(/(?!^[0-9]+$)([a-zA-Z0-9-_]+)/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': AliasConfigurationSchema['~standard'] },
})

export const put20150331FunctionsFunctionNameAliasesNameHandler = defineHandler({
  param: {
    '~standard': type({
      FunctionName: type('string')
        .and(
          /(arn:(aws[a-zA-Z-]*)?:lambda:)?([a-z]{2}(-gov)?-[a-z]+-\d{1}:)?(\d{12}:)?(function:)?([a-zA-Z0-9-_]+)(:(\$LATEST|[a-zA-Z0-9-_]+))?/,
        )
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 140 || ctx.mustBe('at most 140 characters')),
      Name: type('string')
        .and(/(?!^[0-9]+$)([a-zA-Z0-9-_]+)/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'FunctionVersion?': type('string')
        .and(/(\$LATEST|[0-9]+)/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
        .describe('The function version that the alias invokes.'),
      'Description?': type('string')
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe('A description of the alias.'),
      'RoutingConfig?': type({
        'AdditionalVersionWeights?': type(AdditionalVersionWeightsSchema).and(
          type('unknown').describe(
            "The second version, and the percentage of traffic that's routed to it.",
          ),
        ),
      }).describe(
        'The <a href="https://docs.aws.amazon.com/lambda/latest/dg/lambda-traffic-shifting-using-aliases.html">traffic-shifting</a> configuration of a Lambda function alias.',
      ),
      'RevisionId?': type('string').describe(
        "Only update the alias if the revision ID matches the ID that's specified. Use this option to avoid modifying an alias that has changed since you last read it.",
      ),
    })['~standard'],
  },
  response: { '~standard': AliasConfigurationSchema['~standard'] },
})

export const delete20150331FunctionsFunctionNameAliasesNameHandler = defineHandler({
  param: {
    '~standard': type({
      FunctionName: type('string')
        .and(
          /(arn:(aws[a-zA-Z-]*)?:lambda:)?([a-z]{2}(-gov)?-[a-z]+-\d{1}:)?(\d{12}:)?(function:)?([a-zA-Z0-9-_]+)(:(\$LATEST|[a-zA-Z0-9-_]+))?/,
        )
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 140 || ctx.mustBe('at most 140 characters')),
      Name: type('string')
        .and(/(?!^[0-9]+$)([a-zA-Z0-9-_]+)/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const get20150331EventSourceMappingsUUIDHandler = defineHandler({
  param: { '~standard': type({ UUID: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': EventSourceMappingConfigurationSchema['~standard'] },
})

export const put20150331EventSourceMappingsUUIDHandler = defineHandler({
  param: { '~standard': type({ UUID: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'FunctionName?': type('string')
        .and(
          /(arn:(aws[a-zA-Z-]*)?:lambda:)?([a-z]{2}(-gov)?-[a-z]+-\d{1}:)?(\d{12}:)?(function:)?([a-zA-Z0-9-_]+)(:(\$LATEST|[a-zA-Z0-9-_]+))?/,
        )
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 140 || ctx.mustBe('at most 140 characters'))
        .describe(
          '<p>The name of the Lambda function.</p> <p class="title"> <b>Name formats</b> </p> <ul> <li> <p> <b>Function name</b> – <code>MyFunction</code>.</p> </li> <li> <p> <b>Function ARN</b> – <code>arn:aws:lambda:us-west-2:123456789012:function:MyFunction</code>.</p> </li> <li> <p> <b>Version or Alias ARN</b> – <code>arn:aws:lambda:us-west-2:123456789012:function:MyFunction:PROD</code>.</p> </li> <li> <p> <b>Partial ARN</b> – <code>123456789012:function:MyFunction</code>.</p> </li> </ul> <p>The length constraint applies only to the full ARN. If you specify only the function name, it\'s limited to 64 characters in length.</p>',
        ),
      'Enabled?': type('boolean').describe(
        '<p>When true, the event source mapping is active. When false, Lambda pauses polling and invocation.</p> <p>Default: True</p>',
      ),
      'BatchSize?': type('number.integer >= 1 & number.integer <= 10000').describe(
        '<p>The maximum number of records in each batch that Lambda pulls from your stream or queue and sends to your function. Lambda passes all of the records in the batch to the function in a single call, up to the payload limit for synchronous invocation (6 MB).</p> <ul> <li> <p> <b>Amazon Kinesis</b> – Default 100. Max 10,000.</p> </li> <li> <p> <b>Amazon DynamoDB Streams</b> – Default 100. Max 10,000.</p> </li> <li> <p> <b>Amazon Simple Queue Service</b> – Default 10. For standard queues the max is 10,000. For FIFO queues the max is 10.</p> </li> <li> <p> <b>Amazon Managed Streaming for Apache Kafka</b> – Default 100. Max 10,000.</p> </li> <li> <p> <b>Self-managed Apache Kafka</b> – Default 100. Max 10,000.</p> </li> <li> <p> <b>Amazon MQ (ActiveMQ and RabbitMQ)</b> – Default 100. Max 10,000.</p> </li> <li> <p> <b>DocumentDB</b> – Default 100. Max 10,000.</p> </li> </ul>',
      ),
      'FilterCriteria?': type({
        'Filters?': type(FilterListSchema).and(type('unknown').describe(' A list of filters. ')),
      }).describe(' An object that contains the filters for an event source. '),
      'MaximumBatchingWindowInSeconds?': type(
        'number.integer >= 0 & number.integer <= 300',
      ).describe(
        '<p>The maximum amount of time, in seconds, that Lambda spends gathering records before invoking the function. You can configure <code>MaximumBatchingWindowInSeconds</code> to any value from 0 seconds to 300 seconds in increments of seconds.</p> <p>For streams and Amazon SQS event sources, the default batching window is 0 seconds. For Amazon MSK, Self-managed Apache Kafka, Amazon MQ, and DocumentDB event sources, the default batching window is 500 ms. Note that because you can only change <code>MaximumBatchingWindowInSeconds</code> in increments of seconds, you cannot revert back to the 500 ms default batching window after you have changed it. To restore the default batching window, you must create a new event source mapping.</p> <p>Related setting: For streams and Amazon SQS event sources, when you set <code>BatchSize</code> to a value greater than 10, you must set <code>MaximumBatchingWindowInSeconds</code> to at least 1.</p>',
      ),
      'DestinationConfig?': type({
        'OnSuccess?': type(OnSuccessSchema).and(
          type('unknown').describe('The destination configuration for successful invocations.'),
        ),
        'OnFailure?': type(OnFailureSchema).and(
          type('unknown').describe('The destination configuration for failed invocations.'),
        ),
      }).describe(
        'A configuration object that specifies the destination of an event after Lambda processes it.',
      ),
      'MaximumRecordAgeInSeconds?': type(
        'number.integer >= -1 & number.integer <= 604800',
      ).describe(
        '(Kinesis and DynamoDB Streams only) Discard records older than the specified age. The default value is infinite (-1).',
      ),
      'BisectBatchOnFunctionError?': type('boolean').describe(
        '(Kinesis and DynamoDB Streams only) If the function returns an error, split the batch in two and retry.',
      ),
      'MaximumRetryAttempts?': type('number.integer >= -1 & number.integer <= 10000').describe(
        '(Kinesis and DynamoDB Streams only) Discard records after the specified number of retries. The default value is infinite (-1). When set to infinite (-1), failed records are retried until the record expires.',
      ),
      'ParallelizationFactor?': type('number.integer >= 1 & number.integer <= 10').describe(
        '(Kinesis and DynamoDB Streams only) The number of batches to process from each shard concurrently.',
      ),
      'SourceAccessConfigurations?': type(type(SourceAccessConfigurationSchema).array())
        .and(type('0 <= unknown[] <= 22'))
        .describe(
          'An array of authentication protocols or VPC components required to secure your event source.',
        ),
      'TumblingWindowInSeconds?': type('number.integer >= 0 & number.integer <= 900').describe(
        '(Kinesis and DynamoDB Streams only) The duration in seconds of a processing window for DynamoDB and Kinesis Streams event sources. A value of 0 seconds indicates no tumbling window.',
      ),
      'FunctionResponseTypes?': type(type(FunctionResponseTypeSchema).array())
        .and(type('0 <= unknown[] <= 1'))
        .describe(
          '(Kinesis, DynamoDB Streams, and Amazon SQS) A list of current response type enums applied to the event source mapping.',
        ),
      'ScalingConfig?': type({
        'MaximumConcurrency?': type(MaximumConcurrencySchema).and(
          type('unknown').describe(
            'Limits the number of concurrent instances that the Amazon SQS event source can invoke.',
          ),
        ),
      }).describe(
        '(Amazon SQS only) The scaling configuration for the event source. To remove the configuration, pass an empty value.',
      ),
      'DocumentDBEventSourceConfig?': type({
        'DatabaseName?': type(DatabaseNameSchema).and(
          type('unknown').describe(
            ' The name of the database to consume within the DocumentDB cluster. ',
          ),
        ),
        'CollectionName?': type(CollectionNameSchema).and(
          type('unknown').describe(
            ' The name of the collection to consume within the database. If you do not specify a collection, Lambda consumes all collections. ',
          ),
        ),
        'FullDocument?': type(FullDocumentSchema).and(
          type('unknown').describe(
            ' Determines what DocumentDB sends to your event stream during document update operations. If set to UpdateLookup, DocumentDB sends a delta describing the changes, along with a copy of the entire document. Otherwise, DocumentDB sends only a partial document that contains the changes. ',
          ),
        ),
      }).describe(' Specific configuration settings for a DocumentDB event source. '),
    })['~standard'],
  },
  response: { '~standard': EventSourceMappingConfigurationSchema['~standard'] },
})

export const delete20150331EventSourceMappingsUUIDHandler = defineHandler({
  param: { '~standard': type({ UUID: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': EventSourceMappingConfigurationSchema['~standard'] },
})

export const get20150331FunctionsFunctionNameHandler = defineHandler({
  param: {
    '~standard': type({
      FunctionName: type('string')
        .and(
          /(arn:(aws[a-zA-Z-]*)?:lambda:)?([a-z]{2}(-gov)?-[a-z]+-\d{1}:)?(\d{12}:)?(function:)?([a-zA-Z0-9-_\.]+)(:(\$LATEST|[a-zA-Z0-9-_]+))?/,
        )
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 170 || ctx.mustBe('at most 170 characters')),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'Qualifier?': type('string')
        .and(/(|[a-zA-Z0-9$_-]+)/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': GetFunctionResponseSchema['~standard'] },
})

export const delete20150331FunctionsFunctionNameHandler = defineHandler({
  param: {
    '~standard': type({
      FunctionName: type('string')
        .and(
          /(arn:(aws[a-zA-Z-]*)?:lambda:)?([a-z]{2}(-gov)?-[a-z]+-\d{1}:)?(\d{12}:)?(function:)?([a-zA-Z0-9-_]+)(:(\$LATEST|[a-zA-Z0-9-_]+))?/,
        )
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 140 || ctx.mustBe('at most 140 characters')),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'Qualifier?': type('string')
        .and(/(|[a-zA-Z0-9$_-]+)/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const get20150331FunctionsFunctionNameConfigurationHandler = defineHandler({
  param: {
    '~standard': type({
      FunctionName: type('string')
        .and(
          /(arn:(aws[a-zA-Z-]*)?:lambda:)?([a-z]{2}(-gov)?-[a-z]+-\d{1}:)?(\d{12}:)?(function:)?([a-zA-Z0-9-_\.]+)(:(\$LATEST|[a-zA-Z0-9-_]+))?/,
        )
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 170 || ctx.mustBe('at most 170 characters')),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'Qualifier?': type('string')
        .and(/(|[a-zA-Z0-9$_-]+)/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': FunctionConfigurationSchema['~standard'] },
})

export const put20150331FunctionsFunctionNameConfigurationHandler = defineHandler({
  param: {
    '~standard': type({
      FunctionName: type('string')
        .and(
          /(arn:(aws[a-zA-Z-]*)?:lambda:)?([a-z]{2}(-gov)?-[a-z]+-\d{1}:)?(\d{12}:)?(function:)?([a-zA-Z0-9-_]+)(:(\$LATEST|[a-zA-Z0-9-_]+))?/,
        )
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 140 || ctx.mustBe('at most 140 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'Role?': type('string')
        .and(/arn:(aws[a-zA-Z-]*)?:iam::\d{12}:role\/?[a-zA-Z_0-9+=,.@\-_\/]+/)
        .describe("The Amazon Resource Name (ARN) of the function's execution role."),
      'Handler?': type('string')
        .and(/[^\s]+/)
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe(
          'The name of the method within your code that Lambda calls to run your function. Handler is required if the deployment package is a .zip file archive. The format includes the file name. It can also include namespaces and other qualifiers, depending on the runtime. For more information, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/foundation-progmodel.html">Lambda programming model</a>.',
        ),
      'Description?': type('string')
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe('A description of the function.'),
      'Timeout?': type('number.integer >= 1').describe(
        'The amount of time (in seconds) that Lambda allows a function to run before stopping it. The default is 3 seconds. The maximum allowed value is 900 seconds. For more information, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/runtimes-context.html">Lambda execution environment</a>.',
      ),
      'MemorySize?': type('number.integer >= 128 & number.integer <= 10240').describe(
        'The amount of <a href="https://docs.aws.amazon.com/lambda/latest/dg/configuration-function-common.html#configuration-memory-console">memory available to the function</a> at runtime. Increasing the function memory also increases its CPU allocation. The default value is 128 MB. The value can be any multiple of 1 MB.',
      ),
      'VpcConfig?': type({
        'SubnetIds?': type(SubnetIdsSchema).and(
          type('unknown').describe('A list of VPC subnet IDs.'),
        ),
        'SecurityGroupIds?': type(SecurityGroupIdsSchema).and(
          type('unknown').describe('A list of VPC security group IDs.'),
        ),
      }).describe(
        'The VPC security groups and subnets that are attached to a Lambda function. For more information, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/configuration-vpc.html">Configuring a Lambda function to access resources in a VPC</a>.',
      ),
      'Environment?': type({
        'Variables?': type(EnvironmentVariablesSchema).and(
          type('unknown').describe(
            'Environment variable key-value pairs. For more information, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/configuration-envvars.html">Using Lambda environment variables</a>.',
          ),
        ),
      }).describe(
        "A function's environment variable settings. You can use environment variables to adjust your function's behavior without updating code. An environment variable is a pair of strings that are stored in a function's version-specific configuration.",
      ),
      'Runtime?': type
        .enumerated(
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
        )
        .describe(
          '<p>The identifier of the function\'s <a href="https://docs.aws.amazon.com/lambda/latest/dg/lambda-runtimes.html">runtime</a>. Runtime is required if the deployment package is a .zip file archive.</p> <p>The following list includes deprecated runtimes. For more information, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/lambda-runtimes.html#runtime-support-policy">Runtime deprecation policy</a>.</p>',
        ),
      'DeadLetterConfig?': type({
        'TargetArn?': type(ResourceArnSchema).and(
          type('unknown').describe(
            'The Amazon Resource Name (ARN) of an Amazon SQS queue or Amazon SNS topic.',
          ),
        ),
      }).describe(
        'The <a href="https://docs.aws.amazon.com/lambda/latest/dg/invocation-async.html#dlq">dead-letter queue</a> for failed asynchronous invocations.',
      ),
      'KMSKeyArn?': type('string')
        .and(/(arn:(aws[a-zA-Z-]*)?:[a-z0-9-.]+:.*)|()/)
        .describe(
          "The ARN of the Key Management Service (KMS) customer managed key that's used to encrypt your function's <a href=\"https://docs.aws.amazon.com/lambda/latest/dg/configuration-envvars.html#configuration-envvars-encryption\">environment variables</a>. When <a href=\"https://docs.aws.amazon.com/lambda/latest/dg/snapstart-security.html\">Lambda SnapStart</a> is activated, Lambda also uses this key is to encrypt your function's snapshot. If you deploy your function using a container image, Lambda also uses this key to encrypt your function when it's deployed. Note that this is not the same key that's used to protect your container image in the Amazon Elastic Container Registry (Amazon ECR). If you don't provide a customer managed key, Lambda uses a default service key.",
        ),
      'TracingConfig?': type({
        'Mode?': type(TracingModeSchema).and(type('unknown').describe('The tracing mode.')),
      }).describe(
        'The function\'s <a href="https://docs.aws.amazon.com/lambda/latest/dg/services-xray.html">X-Ray</a> tracing configuration. To sample and record incoming requests, set <code>Mode</code> to <code>Active</code>.',
      ),
      'RevisionId?': type('string').describe(
        "Update the function only if the revision ID matches the ID that's specified. Use this option to avoid modifying a function that has changed since you last read it.",
      ),
      'Layers?': type(LayerVersionArnSchema)
        .array()
        .describe(
          'A list of <a href="https://docs.aws.amazon.com/lambda/latest/dg/configuration-layers.html">function layers</a> to add to the function\'s execution environment. Specify each layer by its ARN, including the version.',
        ),
      'FileSystemConfigs?': type(type(FileSystemConfigSchema).array())
        .and(type('unknown[] <= 1'))
        .describe('Connection settings for an Amazon EFS file system.'),
      'ImageConfig?': type({
        'EntryPoint?': type(StringListSchema).and(
          type('unknown').describe(
            'Specifies the entry point to their application, which is typically the location of the runtime executable.',
          ),
        ),
        'Command?': type(StringListSchema).and(
          type('unknown').describe(
            'Specifies parameters that you want to pass in with ENTRYPOINT.',
          ),
        ),
        'WorkingDirectory?': type(WorkingDirectorySchema).and(
          type('unknown').describe('Specifies the working directory.'),
        ),
      }).describe(
        'Configuration values that override the container image Dockerfile settings. For more information, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/images-create.html#images-parms">Container image settings</a>.',
      ),
      'EphemeralStorage?': type({
        'Size?': type(EphemeralStorageSizeSchema).and(
          type('unknown').describe("The size of the function's <code>/tmp</code> directory."),
        ),
      }).describe(
        "The size of the function's <code>/tmp</code> directory in MB. The default value is 512, but it can be any whole number between 512 and 10,240 MB.",
      ),
      'SnapStart?': type({
        'ApplyOn?': type(SnapStartApplyOnSchema).and(
          type('unknown').describe(
            'Set to <code>PublishedVersions</code> to create a snapshot of the initialized execution environment when you publish a function version.',
          ),
        ),
      }).describe(
        'The function\'s <a href="https://docs.aws.amazon.com/lambda/latest/dg/snapstart.html">Lambda SnapStart</a> setting. Set <code>ApplyOn</code> to <code>PublishedVersions</code> to create a snapshot of the initialized execution environment when you publish a function version.',
      ),
    })['~standard'],
  },
  response: { '~standard': FunctionConfigurationSchema['~standard'] },
})

export const post20150331FunctionsFunctionNameInvocationsHandler = defineHandler({
  param: {
    '~standard': type({
      FunctionName: type('string')
        .and(
          /(arn:(aws[a-zA-Z-]*)?:lambda:)?([a-z]{2}(-gov)?-[a-z]+-\d{1}:)?(\d{12}:)?(function:)?([a-zA-Z0-9-_\.]+)(:(\$LATEST|[a-zA-Z0-9-_]+))?/,
        )
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 170 || ctx.mustBe('at most 170 characters')),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'Qualifier?': type('string')
        .and(/(|[a-zA-Z0-9$_-]+)/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-invocation-type?': "'Event' | 'RequestResponse' | 'DryRun'",
      'x-amz-log-type?': "'None' | 'Tail'",
      'x-amz-client-context?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'Payload?': type('string').describe(
        '<p>The JSON that you want to provide to your Lambda function as input.</p> <p>You can enter the JSON directly. For example, <code>--payload \'{ "key": "value" }\'</code>. You can also specify a file path. For example, <code>--payload file://payload.json</code>.</p>',
      ),
    })['~standard'],
  },
  response: { '~standard': InvocationResponseSchema['~standard'] },
})

export const get20150331FunctionsIndexHandler = defineHandler({
  query: {
    '~standard': type({
      'MasterRegion?': type('string').and(/ALL|[a-z]{2}(-gov)?-[a-z]+-\d{1}/),
      'FunctionVersion?': "'ALL'",
      'Marker?': 'string',
      'MaxItems?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 10000'),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListFunctionsResponseSchema['~standard'] },
})

export const get20150331FunctionsFunctionNameVersionsHandler = defineHandler({
  param: {
    '~standard': type({
      FunctionName: type('string')
        .and(
          /(arn:(aws[a-zA-Z-]*)?:lambda:)?([a-z]{2}(-gov)?-[a-z]+-\d{1}:)?(\d{12}:)?(function:)?([a-zA-Z0-9-_\.]+)(:(\$LATEST|[a-zA-Z0-9-_]+))?/,
        )
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 170 || ctx.mustBe('at most 170 characters')),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'Marker?': 'string',
      'MaxItems?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 10000'),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListVersionsByFunctionResponseSchema['~standard'] },
})

export const post20150331FunctionsFunctionNameVersionsHandler = defineHandler({
  param: {
    '~standard': type({
      FunctionName: type('string')
        .and(
          /(arn:(aws[a-zA-Z-]*)?:lambda:)?([a-z]{2}(-gov)?-[a-z]+-\d{1}:)?(\d{12}:)?(function:)?([a-zA-Z0-9-_]+)(:(\$LATEST|[a-zA-Z0-9-_]+))?/,
        )
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 140 || ctx.mustBe('at most 140 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'CodeSha256?': type('string').describe(
        "Only publish a version if the hash value matches the value that's specified. Use this option to avoid publishing a version if the function code has changed since you last updated it. You can get the hash for the version that you uploaded from the output of <a>UpdateFunctionCode</a>.",
      ),
      'Description?': type('string')
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe(
          'A description for the version to override the description in the function configuration.',
        ),
      'RevisionId?': type('string').describe(
        "Only update the function if the revision ID matches the ID that's specified. Use this option to avoid publishing a version if the function configuration has changed since you last updated it.",
      ),
    })['~standard'],
  },
  response: { '~standard': FunctionConfigurationSchema['~standard'] },
})

export const delete20150331FunctionsFunctionNamePolicyStatementIdHandler = defineHandler({
  param: {
    '~standard': type({
      FunctionName: type('string')
        .and(
          /(arn:(aws[a-zA-Z-]*)?:lambda:)?([a-z]{2}(-gov)?-[a-z]+-\d{1}:)?(\d{12}:)?(function:)?([a-zA-Z0-9-_]+)(:(\$LATEST|[a-zA-Z0-9-_]+))?/,
        )
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 140 || ctx.mustBe('at most 140 characters')),
      StatementId: type('string')
        .and(/([a-zA-Z0-9-_.]+)/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'Qualifier?': type('string')
        .and(/(|[a-zA-Z0-9$_-]+)/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      'RevisionId?': 'string',
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const put20150331FunctionsFunctionNameCodeHandler = defineHandler({
  param: {
    '~standard': type({
      FunctionName: type('string')
        .and(
          /(arn:(aws[a-zA-Z-]*)?:lambda:)?([a-z]{2}(-gov)?-[a-z]+-\d{1}:)?(\d{12}:)?(function:)?([a-zA-Z0-9-_]+)(:(\$LATEST|[a-zA-Z0-9-_]+))?/,
        )
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 140 || ctx.mustBe('at most 140 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'ZipFile?': type('string').describe(
        'The base64-encoded contents of the deployment package. Amazon Web Services SDK and CLI clients handle the encoding for you. Use only with a function defined with a .zip file archive deployment package.',
      ),
      'S3Bucket?': type('string')
        .and(/^[0-9A-Za-z\.\-_]*(?<!\.)$/)
        .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
        .narrow((data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters'))
        .describe(
          'An Amazon S3 bucket in the same Amazon Web Services Region as your function. The bucket can be in a different Amazon Web Services account. Use only with a function defined with a .zip file archive deployment package.',
        ),
      'S3Key?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
        .describe(
          'The Amazon S3 key of the deployment package. Use only with a function defined with a .zip file archive deployment package.',
        ),
      'S3ObjectVersion?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
        .describe('For versioned objects, the version of the deployment package object to use.'),
      'ImageUri?': type('string').describe(
        'URI of a container image in the Amazon ECR registry. Do not use for a function defined with a .zip file archive.',
      ),
      'Publish?': type('boolean').describe(
        'Set to true to publish a new version of the function after updating the code. This has the same effect as calling <a>PublishVersion</a> separately.',
      ),
      'DryRun?': type('boolean').describe(
        'Set to true to validate the request parameters and access permissions without modifying the function code.',
      ),
      'RevisionId?': type('string').describe(
        "Update the function only if the revision ID matches the ID that's specified. Use this option to avoid modifying a function that has changed since you last read it.",
      ),
      'Architectures?': type(type(ArchitectureSchema).array())
        .and(type('unknown[] == 1'))
        .describe(
          'The instruction set architecture that the function supports. Enter a string array with one of the valid values (arm64 or x86_64). The default value is <code>x86_64</code>.',
        ),
    })['~standard'],
  },
  response: { '~standard': FunctionConfigurationSchema['~standard'] },
})

export const get20200422CodeSigningConfigsIndexHandler = defineHandler({
  query: {
    '~standard': type({
      'Marker?': 'string',
      'MaxItems?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 10000'),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListCodeSigningConfigsResponseSchema['~standard'] },
})

export const post20200422CodeSigningConfigsIndexHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'Description?': type('string')
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe('Descriptive name for this code signing configuration.'),
      AllowedPublishers: type({
        'SigningProfileVersionArns?': type(SigningProfileVersionArnsSchema).and(
          type('unknown').describe(
            'The Amazon Resource Name (ARN) for each of the signing profiles. A signing profile defines a trusted user who can sign a code package. ',
          ),
        ),
      }).describe('List of signing profiles that can sign a code package. '),
      'CodeSigningPolicies?': type({
        'UntrustedArtifactOnDeployment?': type(CodeSigningPolicySchema).and(
          type('unknown').describe(
            '<p>Code signing configuration policy for deployment validation failure. If you set the policy to <code>Enforce</code>, Lambda blocks the deployment request if signature validation checks fail. If you set the policy to <code>Warn</code>, Lambda allows the deployment and creates a CloudWatch log. </p> <p>Default value: <code>Warn</code> </p>',
          ),
        ),
      }).describe(
        'Code signing configuration <a href="https://docs.aws.amazon.com/lambda/latest/dg/configuration-codesigning.html#config-codesigning-policies">policies</a> specify the validation failure action for signature mismatch or expiry.',
      ),
    })['~standard'],
  },
  response: { '~standard': CreateCodeSigningConfigResponseSchema['~standard'] },
})

export const get20200422CodeSigningConfigsCodeSigningConfigArnHandler = defineHandler({
  param: {
    '~standard': type({
      CodeSigningConfigArn: type('string')
        .and(
          /arn:(aws[a-zA-Z-]*)?:lambda:[a-z]{2}((-gov)|(-iso(b?)))?-[a-z]+-\d{1}:\d{12}:code-signing-config:csc-[a-z0-9]{17}/,
        )
        .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': GetCodeSigningConfigResponseSchema['~standard'] },
})

export const put20200422CodeSigningConfigsCodeSigningConfigArnHandler = defineHandler({
  param: {
    '~standard': type({
      CodeSigningConfigArn: type('string')
        .and(
          /arn:(aws[a-zA-Z-]*)?:lambda:[a-z]{2}((-gov)|(-iso(b?)))?-[a-z]+-\d{1}:\d{12}:code-signing-config:csc-[a-z0-9]{17}/,
        )
        .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'Description?': type('string')
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe('Descriptive name for this code signing configuration.'),
      'AllowedPublishers?': type({
        'SigningProfileVersionArns?': type(SigningProfileVersionArnsSchema).and(
          type('unknown').describe(
            'The Amazon Resource Name (ARN) for each of the signing profiles. A signing profile defines a trusted user who can sign a code package. ',
          ),
        ),
      }).describe('List of signing profiles that can sign a code package. '),
      'CodeSigningPolicies?': type({
        'UntrustedArtifactOnDeployment?': type(CodeSigningPolicySchema).and(
          type('unknown').describe(
            '<p>Code signing configuration policy for deployment validation failure. If you set the policy to <code>Enforce</code>, Lambda blocks the deployment request if signature validation checks fail. If you set the policy to <code>Warn</code>, Lambda allows the deployment and creates a CloudWatch log. </p> <p>Default value: <code>Warn</code> </p>',
          ),
        ),
      }).describe(
        'Code signing configuration <a href="https://docs.aws.amazon.com/lambda/latest/dg/configuration-codesigning.html#config-codesigning-policies">policies</a> specify the validation failure action for signature mismatch or expiry.',
      ),
    })['~standard'],
  },
  response: { '~standard': UpdateCodeSigningConfigResponseSchema['~standard'] },
})

export const delete20200422CodeSigningConfigsCodeSigningConfigArnHandler = defineHandler({
  param: {
    '~standard': type({
      CodeSigningConfigArn: type('string')
        .and(
          /arn:(aws[a-zA-Z-]*)?:lambda:[a-z]{2}((-gov)|(-iso(b?)))?-[a-z]+-\d{1}:\d{12}:code-signing-config:csc-[a-z0-9]{17}/,
        )
        .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': DeleteCodeSigningConfigResponseSchema['~standard'] },
})

export const get20200422CodeSigningConfigsCodeSigningConfigArnFunctionsHandler = defineHandler({
  param: {
    '~standard': type({
      CodeSigningConfigArn: type('string')
        .and(
          /arn:(aws[a-zA-Z-]*)?:lambda:[a-z]{2}((-gov)|(-iso(b?)))?-[a-z]+-\d{1}:\d{12}:code-signing-config:csc-[a-z0-9]{17}/,
        )
        .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters')),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'Marker?': 'string',
      'MaxItems?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 10000'),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListFunctionsByCodeSigningConfigResponseSchema['~standard'] },
})

export const get20211031FunctionsFunctionNameUrlHandler = defineHandler({
  param: {
    '~standard': type({
      FunctionName: type('string')
        .and(
          /(arn:(aws[a-zA-Z-]*)?:lambda:)?([a-z]{2}(-gov)?-[a-z]+-\d{1}:)?(\d{12}:)?(function:)?([a-zA-Z0-9-_]+)(:(\$LATEST|[a-zA-Z0-9-_]+))?/,
        )
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 140 || ctx.mustBe('at most 140 characters')),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'Qualifier?': type('string')
        .and(/(^\$LATEST$)|((?!^[0-9]+$)([a-zA-Z0-9-_]+))/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': GetFunctionUrlConfigResponseSchema['~standard'] },
})

export const put20211031FunctionsFunctionNameUrlHandler = defineHandler({
  param: {
    '~standard': type({
      FunctionName: type('string')
        .and(
          /(arn:(aws[a-zA-Z-]*)?:lambda:)?([a-z]{2}(-gov)?-[a-z]+-\d{1}:)?(\d{12}:)?(function:)?([a-zA-Z0-9-_]+)(:(\$LATEST|[a-zA-Z0-9-_]+))?/,
        )
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 140 || ctx.mustBe('at most 140 characters')),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'Qualifier?': type('string')
        .and(/(^\$LATEST$)|((?!^[0-9]+$)([a-zA-Z0-9-_]+))/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'AuthType?': type("'NONE' | 'AWS_IAM'").describe(
        'The type of authentication that your function URL uses. Set to <code>AWS_IAM</code> if you want to restrict access to authenticated users only. Set to <code>NONE</code> if you want to bypass IAM authentication to create a public endpoint. For more information, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/urls-auth.html">Security and auth model for Lambda function URLs</a>.',
      ),
      'Cors?': type({
        'AllowCredentials?': type(AllowCredentialsSchema).and(
          type('unknown').describe(
            'Whether to allow cookies or other credentials in requests to your function URL. The default is <code>false</code>.',
          ),
        ),
        'AllowHeaders?': type(HeadersListSchema).and(
          type('unknown').describe(
            'The HTTP headers that origins can include in requests to your function URL. For example: <code>Date</code>, <code>Keep-Alive</code>, <code>X-Custom-Header</code>.',
          ),
        ),
        'AllowMethods?': type(AllowMethodsListSchema).and(
          type('unknown').describe(
            'The HTTP methods that are allowed when calling your function URL. For example: <code>GET</code>, <code>POST</code>, <code>DELETE</code>, or the wildcard character (<code>*</code>).',
          ),
        ),
        'AllowOrigins?': type(AllowOriginsListSchema).and(
          type('unknown').describe(
            '<p>The origins that can access your function URL. You can list any number of specific origins, separated by a comma. For example: <code>https://www.example.com</code>, <code>http://localhost:60905</code>.</p> <p>Alternatively, you can grant access to all origins using the wildcard character (<code>*</code>).</p>',
          ),
        ),
        'ExposeHeaders?': type(HeadersListSchema).and(
          type('unknown').describe(
            'The HTTP headers in your function response that you want to expose to origins that call your function URL. For example: <code>Date</code>, <code>Keep-Alive</code>, <code>X-Custom-Header</code>.',
          ),
        ),
        'MaxAge?': type(MaxAgeSchema).and(
          type('unknown').describe(
            "The maximum amount of time, in seconds, that web browsers can cache results of a preflight request. By default, this is set to <code>0</code>, which means that the browser doesn't cache results.",
          ),
        ),
      }).describe(
        'The <a href="https://developer.mozilla.org/en-US/docs/Web/HTTP/CORS">cross-origin resource sharing (CORS)</a> settings for your Lambda function URL. Use CORS to grant access to your function URL from any origin. You can also use CORS to control access for specific HTTP headers and methods in requests to your function URL.',
      ),
      'InvokeMode?': type("'BUFFERED' | 'RESPONSE_STREAM'").describe(
        '<p>Use one of the following options:</p> <ul> <li> <p> <code>BUFFERED</code> – This is the default option. Lambda invokes your function using the <code>Invoke</code> API operation. Invocation results are available when the payload is complete. The maximum payload size is 6 MB.</p> </li> <li> <p> <code>RESPONSE_STREAM</code> – Your function streams payload results as they become available. Lambda invokes your function using the <code>InvokeWithResponseStream</code> API operation. The maximum response payload size is 20 MB, however, you can <a href="https://docs.aws.amazon.com/servicequotas/latest/userguide/request-quota-increase.html">request a quota increase</a>.</p> </li> </ul>',
      ),
    })['~standard'],
  },
  response: { '~standard': UpdateFunctionUrlConfigResponseSchema['~standard'] },
})

export const post20211031FunctionsFunctionNameUrlHandler = defineHandler({
  param: {
    '~standard': type({
      FunctionName: type('string')
        .and(
          /(arn:(aws[a-zA-Z-]*)?:lambda:)?([a-z]{2}(-gov)?-[a-z]+-\d{1}:)?(\d{12}:)?(function:)?([a-zA-Z0-9-_]+)(:(\$LATEST|[a-zA-Z0-9-_]+))?/,
        )
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 140 || ctx.mustBe('at most 140 characters')),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'Qualifier?': type('string')
        .and(/(^\$LATEST$)|((?!^[0-9]+$)([a-zA-Z0-9-_]+))/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      AuthType: type("'NONE' | 'AWS_IAM'").describe(
        'The type of authentication that your function URL uses. Set to <code>AWS_IAM</code> if you want to restrict access to authenticated users only. Set to <code>NONE</code> if you want to bypass IAM authentication to create a public endpoint. For more information, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/urls-auth.html">Security and auth model for Lambda function URLs</a>.',
      ),
      'Cors?': type({
        'AllowCredentials?': type(AllowCredentialsSchema).and(
          type('unknown').describe(
            'Whether to allow cookies or other credentials in requests to your function URL. The default is <code>false</code>.',
          ),
        ),
        'AllowHeaders?': type(HeadersListSchema).and(
          type('unknown').describe(
            'The HTTP headers that origins can include in requests to your function URL. For example: <code>Date</code>, <code>Keep-Alive</code>, <code>X-Custom-Header</code>.',
          ),
        ),
        'AllowMethods?': type(AllowMethodsListSchema).and(
          type('unknown').describe(
            'The HTTP methods that are allowed when calling your function URL. For example: <code>GET</code>, <code>POST</code>, <code>DELETE</code>, or the wildcard character (<code>*</code>).',
          ),
        ),
        'AllowOrigins?': type(AllowOriginsListSchema).and(
          type('unknown').describe(
            '<p>The origins that can access your function URL. You can list any number of specific origins, separated by a comma. For example: <code>https://www.example.com</code>, <code>http://localhost:60905</code>.</p> <p>Alternatively, you can grant access to all origins using the wildcard character (<code>*</code>).</p>',
          ),
        ),
        'ExposeHeaders?': type(HeadersListSchema).and(
          type('unknown').describe(
            'The HTTP headers in your function response that you want to expose to origins that call your function URL. For example: <code>Date</code>, <code>Keep-Alive</code>, <code>X-Custom-Header</code>.',
          ),
        ),
        'MaxAge?': type(MaxAgeSchema).and(
          type('unknown').describe(
            "The maximum amount of time, in seconds, that web browsers can cache results of a preflight request. By default, this is set to <code>0</code>, which means that the browser doesn't cache results.",
          ),
        ),
      }).describe(
        'The <a href="https://developer.mozilla.org/en-US/docs/Web/HTTP/CORS">cross-origin resource sharing (CORS)</a> settings for your Lambda function URL. Use CORS to grant access to your function URL from any origin. You can also use CORS to control access for specific HTTP headers and methods in requests to your function URL.',
      ),
      'InvokeMode?': type("'BUFFERED' | 'RESPONSE_STREAM'").describe(
        '<p>Use one of the following options:</p> <ul> <li> <p> <code>BUFFERED</code> – This is the default option. Lambda invokes your function using the <code>Invoke</code> API operation. Invocation results are available when the payload is complete. The maximum payload size is 6 MB.</p> </li> <li> <p> <code>RESPONSE_STREAM</code> – Your function streams payload results as they become available. Lambda invokes your function using the <code>InvokeWithResponseStream</code> API operation. The maximum response payload size is 20 MB, however, you can <a href="https://docs.aws.amazon.com/servicequotas/latest/userguide/request-quota-increase.html">request a quota increase</a>.</p> </li> </ul>',
      ),
    })['~standard'],
  },
  response: { '~standard': CreateFunctionUrlConfigResponseSchema['~standard'] },
})

export const delete20211031FunctionsFunctionNameUrlHandler = defineHandler({
  param: {
    '~standard': type({
      FunctionName: type('string')
        .and(
          /(arn:(aws[a-zA-Z-]*)?:lambda:)?([a-z]{2}(-gov)?-[a-z]+-\d{1}:)?(\d{12}:)?(function:)?([a-zA-Z0-9-_]+)(:(\$LATEST|[a-zA-Z0-9-_]+))?/,
        )
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 140 || ctx.mustBe('at most 140 characters')),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'Qualifier?': type('string')
        .and(/(^\$LATEST$)|((?!^[0-9]+$)([a-zA-Z0-9-_]+))/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const get20211031FunctionsFunctionNameUrlsHandler = defineHandler({
  param: {
    '~standard': type({
      FunctionName: type('string')
        .and(
          /(arn:(aws[a-zA-Z-]*)?:lambda:)?([a-z]{2}(-gov)?-[a-z]+-\d{1}:)?(\d{12}:)?(function:)?([a-zA-Z0-9-_]+)(:(\$LATEST|[a-zA-Z0-9-_]+))?/,
        )
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 140 || ctx.mustBe('at most 140 characters')),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'Marker?': 'string',
      'MaxItems?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 50'),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListFunctionUrlConfigsResponseSchema['~standard'] },
})

export const get20200630FunctionsFunctionNameCodeSigningConfigHandler = defineHandler({
  param: {
    '~standard': type({
      FunctionName: type('string')
        .and(
          /(arn:(aws[a-zA-Z-]*)?:lambda:)?([a-z]{2}(-gov)?-[a-z]+-\d{1}:)?(\d{12}:)?(function:)?([a-zA-Z0-9-_]+)(:(\$LATEST|[a-zA-Z0-9-_]+))?/,
        )
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 140 || ctx.mustBe('at most 140 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': GetFunctionCodeSigningConfigResponseSchema['~standard'] },
})

export const put20200630FunctionsFunctionNameCodeSigningConfigHandler = defineHandler({
  param: {
    '~standard': type({
      FunctionName: type('string')
        .and(
          /(arn:(aws[a-zA-Z-]*)?:lambda:)?([a-z]{2}(-gov)?-[a-z]+-\d{1}:)?(\d{12}:)?(function:)?([a-zA-Z0-9-_]+)(:(\$LATEST|[a-zA-Z0-9-_]+))?/,
        )
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 140 || ctx.mustBe('at most 140 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      CodeSigningConfigArn: type('string')
        .and(
          /arn:(aws[a-zA-Z-]*)?:lambda:[a-z]{2}((-gov)|(-iso(b?)))?-[a-z]+-\d{1}:\d{12}:code-signing-config:csc-[a-z0-9]{17}/,
        )
        .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
        .describe('The The Amazon Resource Name (ARN) of the code signing configuration.'),
    })['~standard'],
  },
  response: { '~standard': PutFunctionCodeSigningConfigResponseSchema['~standard'] },
})

export const delete20200630FunctionsFunctionNameCodeSigningConfigHandler = defineHandler({
  param: {
    '~standard': type({
      FunctionName: type('string')
        .and(
          /(arn:(aws[a-zA-Z-]*)?:lambda:)?([a-z]{2}(-gov)?-[a-z]+-\d{1}:)?(\d{12}:)?(function:)?([a-zA-Z0-9-_]+)(:(\$LATEST|[a-zA-Z0-9-_]+))?/,
        )
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 140 || ctx.mustBe('at most 140 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const put20171031FunctionsFunctionNameConcurrencyHandler = defineHandler({
  param: {
    '~standard': type({
      FunctionName: type('string')
        .and(
          /(arn:(aws[a-zA-Z-]*)?:lambda:)?([a-z]{2}(-gov)?-[a-z]+-\d{1}:)?(\d{12}:)?(function:)?([a-zA-Z0-9-_]+)(:(\$LATEST|[a-zA-Z0-9-_]+))?/,
        )
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 140 || ctx.mustBe('at most 140 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      ReservedConcurrentExecutions: type('number.integer >= 0').describe(
        'The number of simultaneous executions to reserve for the function.',
      ),
    })['~standard'],
  },
  response: { '~standard': ConcurrencySchema['~standard'] },
})

export const delete20171031FunctionsFunctionNameConcurrencyHandler = defineHandler({
  param: {
    '~standard': type({
      FunctionName: type('string')
        .and(
          /(arn:(aws[a-zA-Z-]*)?:lambda:)?([a-z]{2}(-gov)?-[a-z]+-\d{1}:)?(\d{12}:)?(function:)?([a-zA-Z0-9-_]+)(:(\$LATEST|[a-zA-Z0-9-_]+))?/,
        )
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 140 || ctx.mustBe('at most 140 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const get20190925FunctionsFunctionNameEventInvokeConfigHandler = defineHandler({
  param: {
    '~standard': type({
      FunctionName: type('string')
        .and(
          /(arn:(aws[a-zA-Z-]*)?:lambda:)?([a-z]{2}(-gov)?-[a-z]+-\d{1}:)?(\d{12}:)?(function:)?([a-zA-Z0-9-_]+)(:(\$LATEST|[a-zA-Z0-9-_]+))?/,
        )
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 140 || ctx.mustBe('at most 140 characters')),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'Qualifier?': type('string')
        .and(/(|[a-zA-Z0-9$_-]+)/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': FunctionEventInvokeConfigSchema['~standard'] },
})

export const put20190925FunctionsFunctionNameEventInvokeConfigHandler = defineHandler({
  param: {
    '~standard': type({
      FunctionName: type('string')
        .and(
          /(arn:(aws[a-zA-Z-]*)?:lambda:)?([a-z]{2}(-gov)?-[a-z]+-\d{1}:)?(\d{12}:)?(function:)?([a-zA-Z0-9-_]+)(:(\$LATEST|[a-zA-Z0-9-_]+))?/,
        )
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 140 || ctx.mustBe('at most 140 characters')),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'Qualifier?': type('string')
        .and(/(|[a-zA-Z0-9$_-]+)/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'MaximumRetryAttempts?': type('number.integer >= 0 & number.integer <= 2').describe(
        'The maximum number of times to retry when the function returns an error.',
      ),
      'MaximumEventAgeInSeconds?': type('number.integer >= 60 & number.integer <= 21600').describe(
        'The maximum age of a request that Lambda sends to a function for processing.',
      ),
      'DestinationConfig?': type({
        'OnSuccess?': type(OnSuccessSchema).and(
          type('unknown').describe('The destination configuration for successful invocations.'),
        ),
        'OnFailure?': type(OnFailureSchema).and(
          type('unknown').describe('The destination configuration for failed invocations.'),
        ),
      }).describe(
        'A configuration object that specifies the destination of an event after Lambda processes it.',
      ),
    })['~standard'],
  },
  response: { '~standard': FunctionEventInvokeConfigSchema['~standard'] },
})

export const post20190925FunctionsFunctionNameEventInvokeConfigHandler = defineHandler({
  param: {
    '~standard': type({
      FunctionName: type('string')
        .and(
          /(arn:(aws[a-zA-Z-]*)?:lambda:)?([a-z]{2}(-gov)?-[a-z]+-\d{1}:)?(\d{12}:)?(function:)?([a-zA-Z0-9-_]+)(:(\$LATEST|[a-zA-Z0-9-_]+))?/,
        )
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 140 || ctx.mustBe('at most 140 characters')),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'Qualifier?': type('string')
        .and(/(|[a-zA-Z0-9$_-]+)/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'MaximumRetryAttempts?': type('number.integer >= 0 & number.integer <= 2').describe(
        'The maximum number of times to retry when the function returns an error.',
      ),
      'MaximumEventAgeInSeconds?': type('number.integer >= 60 & number.integer <= 21600').describe(
        'The maximum age of a request that Lambda sends to a function for processing.',
      ),
      'DestinationConfig?': type({
        'OnSuccess?': type(OnSuccessSchema).and(
          type('unknown').describe('The destination configuration for successful invocations.'),
        ),
        'OnFailure?': type(OnFailureSchema).and(
          type('unknown').describe('The destination configuration for failed invocations.'),
        ),
      }).describe(
        'A configuration object that specifies the destination of an event after Lambda processes it.',
      ),
    })['~standard'],
  },
  response: { '~standard': FunctionEventInvokeConfigSchema['~standard'] },
})

export const delete20190925FunctionsFunctionNameEventInvokeConfigHandler = defineHandler({
  param: {
    '~standard': type({
      FunctionName: type('string')
        .and(
          /(arn:(aws[a-zA-Z-]*)?:lambda:)?([a-z]{2}(-gov)?-[a-z]+-\d{1}:)?(\d{12}:)?(function:)?([a-zA-Z0-9-_]+)(:(\$LATEST|[a-zA-Z0-9-_]+))?/,
        )
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 140 || ctx.mustBe('at most 140 characters')),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'Qualifier?': type('string')
        .and(/(|[a-zA-Z0-9$_-]+)/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const get20190925FunctionsFunctionNameEventInvokeConfigListHandler = defineHandler({
  param: {
    '~standard': type({
      FunctionName: type('string')
        .and(
          /(arn:(aws[a-zA-Z-]*)?:lambda:)?([a-z]{2}(-gov)?-[a-z]+-\d{1}:)?(\d{12}:)?(function:)?([a-zA-Z0-9-_]+)(:(\$LATEST|[a-zA-Z0-9-_]+))?/,
        )
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 140 || ctx.mustBe('at most 140 characters')),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'Marker?': 'string',
      'MaxItems?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 50'),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListFunctionEventInvokeConfigsResponseSchema['~standard'] },
})

export const get20190930FunctionsFunctionNameProvisionedConcurrencyQualifierHandler = defineHandler(
  {
    param: {
      '~standard': type({
        FunctionName: type('string')
          .and(
            /(arn:(aws[a-zA-Z-]*)?:lambda:)?([a-z]{2}(-gov)?-[a-z]+-\d{1}:)?(\d{12}:)?(function:)?([a-zA-Z0-9-_]+)(:(\$LATEST|[a-zA-Z0-9-_]+))?/,
          )
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 140 || ctx.mustBe('at most 140 characters')),
      })['~standard'],
    },
    query: {
      '~standard': type({
        Qualifier: type('string')
          .and(/(|[a-zA-Z0-9$_-]+)/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      })['~standard'],
    },
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      })['~standard'],
    },
    response: { '~standard': GetProvisionedConcurrencyConfigResponseSchema['~standard'] },
  },
)

export const put20190930FunctionsFunctionNameProvisionedConcurrencyQualifierHandler = defineHandler(
  {
    param: {
      '~standard': type({
        FunctionName: type('string')
          .and(
            /(arn:(aws[a-zA-Z-]*)?:lambda:)?([a-z]{2}(-gov)?-[a-z]+-\d{1}:)?(\d{12}:)?(function:)?([a-zA-Z0-9-_]+)(:(\$LATEST|[a-zA-Z0-9-_]+))?/,
          )
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 140 || ctx.mustBe('at most 140 characters')),
      })['~standard'],
    },
    query: {
      '~standard': type({
        Qualifier: type('string')
          .and(/(|[a-zA-Z0-9$_-]+)/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      })['~standard'],
    },
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      })['~standard'],
    },
    json: {
      '~standard': type({
        ProvisionedConcurrentExecutions: type('number.integer >= 1').describe(
          'The amount of provisioned concurrency to allocate for the version or alias.',
        ),
      })['~standard'],
    },
    response: { '~standard': PutProvisionedConcurrencyConfigResponseSchema['~standard'] },
  },
)

export const delete20190930FunctionsFunctionNameProvisionedConcurrencyQualifierHandler =
  defineHandler({
    param: {
      '~standard': type({
        FunctionName: type('string')
          .and(
            /(arn:(aws[a-zA-Z-]*)?:lambda:)?([a-z]{2}(-gov)?-[a-z]+-\d{1}:)?(\d{12}:)?(function:)?([a-zA-Z0-9-_]+)(:(\$LATEST|[a-zA-Z0-9-_]+))?/,
          )
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 140 || ctx.mustBe('at most 140 characters')),
      })['~standard'],
    },
    query: {
      '~standard': type({
        Qualifier: type('string')
          .and(/(|[a-zA-Z0-9$_-]+)/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      })['~standard'],
    },
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      })['~standard'],
    },
  })

export const get20190930FunctionsFunctionNameConcurrencyHandler = defineHandler({
  param: {
    '~standard': type({
      FunctionName: type('string')
        .and(
          /(arn:(aws[a-zA-Z-]*)?:lambda:)?([a-z]{2}(-gov)?-[a-z]+-\d{1}:)?(\d{12}:)?(function:)?([a-zA-Z0-9-_]+)(:(\$LATEST|[a-zA-Z0-9-_]+))?/,
        )
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 140 || ctx.mustBe('at most 140 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': GetFunctionConcurrencyResponseSchema['~standard'] },
})

export const get20190930FunctionsFunctionNameProvisionedConcurrencyListALLHandler = defineHandler({
  param: {
    '~standard': type({
      FunctionName: type('string')
        .and(
          /(arn:(aws[a-zA-Z-]*)?:lambda:)?([a-z]{2}(-gov)?-[a-z]+-\d{1}:)?(\d{12}:)?(function:)?([a-zA-Z0-9-_]+)(:(\$LATEST|[a-zA-Z0-9-_]+))?/,
        )
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 140 || ctx.mustBe('at most 140 characters')),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'Marker?': 'string',
      'MaxItems?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 50'),
      List: "'ALL'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListProvisionedConcurrencyConfigsResponseSchema['~standard'] },
})

export const get20160819AccountSettingsIndexHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': GetAccountSettingsResponseSchema['~standard'] },
})

export const get20210720FunctionsFunctionNameRuntimeManagementConfigHandler = defineHandler({
  param: {
    '~standard': type({
      FunctionName: type('string')
        .and(
          /(arn:(aws[a-zA-Z-]*)?:lambda:)?([a-z]{2}(-gov)?-[a-z]+-\d{1}:)?(\d{12}:)?(function:)?([a-zA-Z0-9-_\.]+)(:(\$LATEST|[a-zA-Z0-9-_]+))?/,
        )
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 170 || ctx.mustBe('at most 170 characters')),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'Qualifier?': type('string')
        .and(/(|[a-zA-Z0-9$_-]+)/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': GetRuntimeManagementConfigResponseSchema['~standard'] },
})

export const put20210720FunctionsFunctionNameRuntimeManagementConfigHandler = defineHandler({
  param: {
    '~standard': type({
      FunctionName: type('string')
        .and(
          /(arn:(aws[a-zA-Z-]*)?:lambda:)?([a-z]{2}(-gov)?-[a-z]+-\d{1}:)?(\d{12}:)?(function:)?([a-zA-Z0-9-_]+)(:(\$LATEST|[a-zA-Z0-9-_]+))?/,
        )
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 140 || ctx.mustBe('at most 140 characters')),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'Qualifier?': type('string')
        .and(/(|[a-zA-Z0-9$_-]+)/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      UpdateRuntimeOn: type("'Auto' | 'Manual' | 'FunctionUpdate'").describe(
        '<p>Specify the runtime update mode.</p> <ul> <li> <p> <b>Auto (default)</b> - Automatically update to the most recent and secure runtime version using a <a href="https://docs.aws.amazon.com/lambda/latest/dg/runtimes-update.html#runtime-management-two-phase">Two-phase runtime version rollout</a>. This is the best choice for most customers to ensure they always benefit from runtime updates.</p> </li> <li> <p> <b>Function update</b> - Lambda updates the runtime of your function to the most recent and secure runtime version when you update your function. This approach synchronizes runtime updates with function deployments, giving you control over when runtime updates are applied and allowing you to detect and mitigate rare runtime update incompatibilities early. When using this setting, you need to regularly update your functions to keep their runtime up-to-date.</p> </li> <li> <p> <b>Manual</b> - You specify a runtime version in your function configuration. The function will use this runtime version indefinitely. In the rare case where a new runtime version is incompatible with an existing function, this allows you to roll back your function to an earlier runtime version. For more information, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/runtimes-update.html#runtime-management-rollback">Roll back a runtime version</a>.</p> </li> </ul>',
      ),
      'RuntimeVersionArn?': type('string')
        .and(/^arn:(aws[a-zA-Z-]*):lambda:[a-z]{2}((-gov)|(-iso(b?)))?-[a-z]+-\d{1}::runtime:.+$/)
        .narrow((data, ctx) => [...data].length >= 26 || ctx.mustBe('at least 26 characters'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
        .describe(
          "<p>The ARN of the runtime version you want the function to use.</p> <note> <p>This is only required if you're using the <b>Manual</b> runtime update mode.</p> </note>",
        ),
    })['~standard'],
  },
  response: { '~standard': PutRuntimeManagementConfigResponseSchema['~standard'] },
})

export const post20141113FunctionsFunctionNameInvokeAsyncIndexHandler = defineHandler({
  param: {
    '~standard': type({
      FunctionName: type('string')
        .and(
          /(arn:(aws[a-zA-Z-]*)?:lambda:)?([a-z]{2}(-gov)?-[a-z]+-\d{1}:)?(\d{12}:)?(function:)?([a-zA-Z0-9-_\.]+)(:(\$LATEST|[a-zA-Z0-9-_]+))?/,
        )
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 170 || ctx.mustBe('at most 170 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      InvokeArgs: type('string').describe(
        'The JSON that you want to provide to your Lambda function as input.',
      ),
    })['~standard'],
  },
  response: { '~standard': InvokeAsyncResponseSchema['~standard'] },
})

export const post20211115FunctionsFunctionNameResponseStreamingInvocationsHandler = defineHandler({
  param: {
    '~standard': type({
      FunctionName: type('string')
        .and(
          /(arn:(aws[a-zA-Z-]*)?:lambda:)?([a-z]{2}(-gov)?-[a-z]+-\d{1}:)?(\d{12}:)?(function:)?([a-zA-Z0-9-_\.]+)(:(\$LATEST|[a-zA-Z0-9-_]+))?/,
        )
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 170 || ctx.mustBe('at most 170 characters')),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'Qualifier?': type('string')
        .and(/(|[a-zA-Z0-9$_-]+)/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-invocation-type?': "'RequestResponse' | 'DryRun'",
      'x-amz-log-type?': "'None' | 'Tail'",
      'x-amz-client-context?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'Payload?': type('string').describe(
        '<p>The JSON that you want to provide to your Lambda function as input.</p> <p>You can enter the JSON directly. For example, <code>--payload \'{ "key": "value" }\'</code>. You can also specify a file path. For example, <code>--payload file://payload.json</code>.</p>',
      ),
    })['~standard'],
  },
  response: { '~standard': InvokeWithResponseStreamResponseSchema['~standard'] },
})

export const get20170331TagsARNHandler = defineHandler({
  param: {
    '~standard': type({
      ARN: type('string').and(
        /arn:(aws[a-zA-Z-]*)?:lambda:[a-z]{2}(-gov)?-[a-z]+-\d{1}:\d{12}:function:[a-zA-Z0-9-_]+(:(\$LATEST|[a-zA-Z0-9-_]+))?/,
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListTagsResponseSchema['~standard'] },
})

export const post20170331TagsARNHandler = defineHandler({
  param: {
    '~standard': type({
      ARN: type('string').and(
        /arn:(aws[a-zA-Z-]*)?:lambda:[a-z]{2}(-gov)?-[a-z]+-\d{1}:\d{12}:function:[a-zA-Z0-9-_]+(:(\$LATEST|[a-zA-Z0-9-_]+))?/,
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      Tags: type({ '[string]': TagValueSchema }).describe(
        'A list of tags to apply to the function.',
      ),
    })['~standard'],
  },
})

export const delete20170331TagsARNTagKeysHandler = defineHandler({
  param: {
    '~standard': type({
      ARN: type('string').and(
        /arn:(aws[a-zA-Z-]*)?:lambda:[a-z]{2}(-gov)?-[a-z]+-\d{1}:\d{12}:function:[a-zA-Z0-9-_]+(:(\$LATEST|[a-zA-Z0-9-_]+))?/,
      ),
    })['~standard'],
  },
  query: {
    '~standard': type({
      tagKeys: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(TagKeySchema).array(),
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})
