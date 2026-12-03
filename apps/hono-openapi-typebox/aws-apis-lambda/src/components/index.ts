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

export const StringSchema = Type.String({ ref: 'String' })

export type String = Static<typeof StringSchema>

export const AddLayerVersionPermissionResponseSchema = Type.Object(
  {
    Statement: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The permission statement.' })]),
    ),
    RevisionId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'A unique identifier for the current revision of the policy.' }),
      ]),
    ),
  },
  { ref: 'AddLayerVersionPermissionResponse' },
)

export type AddLayerVersionPermissionResponse = Static<
  typeof AddLayerVersionPermissionResponseSchema
>

export const ServiceExceptionSchema = Type.Any({ ref: 'ServiceException' })

export type ServiceException = Static<typeof ServiceExceptionSchema>

export const ResourceNotFoundExceptionSchema = Type.Any({ ref: 'ResourceNotFoundException' })

export type ResourceNotFoundException = Static<typeof ResourceNotFoundExceptionSchema>

export const ResourceConflictExceptionSchema = Type.Any({ ref: 'ResourceConflictException' })

export type ResourceConflictException = Static<typeof ResourceConflictExceptionSchema>

export const TooManyRequestsExceptionSchema = Type.Any({ ref: 'TooManyRequestsException' })

export type TooManyRequestsException = Static<typeof TooManyRequestsExceptionSchema>

export const InvalidParameterValueExceptionSchema = Type.Any({
  ref: 'InvalidParameterValueException',
})

export type InvalidParameterValueException = Static<typeof InvalidParameterValueExceptionSchema>

export const PolicyLengthExceededExceptionSchema = Type.Any({
  ref: 'PolicyLengthExceededException',
})

export type PolicyLengthExceededException = Static<typeof PolicyLengthExceededExceptionSchema>

export const PreconditionFailedExceptionSchema = Type.Any({ ref: 'PreconditionFailedException' })

export type PreconditionFailedException = Static<typeof PreconditionFailedExceptionSchema>

export const AddPermissionResponseSchema = Type.Object(
  {
    Statement: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: "The permission statement that's added to the function policy." }),
      ]),
    ),
  },
  { ref: 'AddPermissionResponse' },
)

export type AddPermissionResponse = Static<typeof AddPermissionResponseSchema>

export const FunctionArnSchema = Type.String({
  ref: 'FunctionArn',
  pattern:
    'arn:(aws[a-zA-Z-]*)?:lambda:[a-z]{2}(-gov)?-[a-z]+-\\d{1}:\\d{12}:function:[a-zA-Z0-9-_]+(:(\\$LATEST|[a-zA-Z0-9-_]+))?',
})

export type FunctionArn = Static<typeof FunctionArnSchema>

export const AliasSchema = Type.String({
  ref: 'Alias',
  pattern: '(?!^[0-9]+$)([a-zA-Z0-9-_]+)',
  minLength: 1,
  maxLength: 128,
})

export type Alias = Static<typeof AliasSchema>

export const VersionSchema = Type.String({
  ref: 'Version',
  pattern: '(\\$LATEST|[0-9]+)',
  minLength: 1,
  maxLength: 1024,
})

export type Version = Static<typeof VersionSchema>

export const DescriptionSchema = Type.String({ ref: 'Description', minLength: 0, maxLength: 256 })

export type Description = Static<typeof DescriptionSchema>

export const WeightSchema = Type.Number({ ref: 'Weight', minimum: 0, maximum: 1 })

export type Weight = Static<typeof WeightSchema>

export const AdditionalVersionWeightsSchema = Type.Record(Type.String(), WeightSchema, {
  ref: 'AdditionalVersionWeights',
})

export type AdditionalVersionWeights = Static<typeof AdditionalVersionWeightsSchema>

export const AliasRoutingConfigurationSchema = Type.Object(
  {
    AdditionalVersionWeights: Type.Optional(
      Type.Intersect([
        AdditionalVersionWeightsSchema,
        Type.Any({
          description: "The second version, and the percentage of traffic that's routed to it.",
        }),
      ]),
    ),
  },
  {
    ref: 'AliasRoutingConfiguration',
    description:
      'The <a href="https://docs.aws.amazon.com/lambda/latest/dg/lambda-traffic-shifting-using-aliases.html">traffic-shifting</a> configuration of a Lambda function alias.',
  },
)

export type AliasRoutingConfiguration = Static<typeof AliasRoutingConfigurationSchema>

export const AliasConfigurationSchema = Type.Object(
  {
    AliasArn: Type.Optional(
      Type.Intersect([
        FunctionArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the alias.' }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([AliasSchema, Type.Any({ description: 'The name of the alias.' })]),
    ),
    FunctionVersion: Type.Optional(
      Type.Intersect([
        VersionSchema,
        Type.Any({ description: 'The function version that the alias invokes.' }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([DescriptionSchema, Type.Any({ description: 'A description of the alias.' })]),
    ),
    RoutingConfig: Type.Optional(
      Type.Intersect([
        AliasRoutingConfigurationSchema,
        Type.Any({
          description:
            'The <a href="https://docs.aws.amazon.com/lambda/latest/dg/lambda-traffic-shifting-using-aliases.html">routing configuration</a> of the alias.',
        }),
      ]),
    ),
    RevisionId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'A unique identifier that changes when you update the alias.' }),
      ]),
    ),
  },
  {
    ref: 'AliasConfiguration',
    description:
      'Provides configuration information about a Lambda function <a href="https://docs.aws.amazon.com/lambda/latest/dg/configuration-aliases.html">alias</a>.',
  },
)

export type AliasConfiguration = Static<typeof AliasConfigurationSchema>

export const CodeSigningConfigIdSchema = Type.String({
  ref: 'CodeSigningConfigId',
  pattern: 'csc-[a-zA-Z0-9-_\\.]{17}',
})

export type CodeSigningConfigId = Static<typeof CodeSigningConfigIdSchema>

export const CodeSigningConfigArnSchema = Type.String({
  ref: 'CodeSigningConfigArn',
  pattern:
    'arn:(aws[a-zA-Z-]*)?:lambda:[a-z]{2}((-gov)|(-iso(b?)))?-[a-z]+-\\d{1}:\\d{12}:code-signing-config:csc-[a-z0-9]{17}',
  maxLength: 200,
})

export type CodeSigningConfigArn = Static<typeof CodeSigningConfigArnSchema>

export const ArnSchema = Type.String({
  ref: 'Arn',
  pattern:
    'arn:(aws[a-zA-Z0-9-]*):([a-zA-Z0-9\\-])+:([a-z]{2}(-gov)?-[a-z]+-\\d{1})?:(\\d{12})?:(.*)',
})

export type Arn = Static<typeof ArnSchema>

export const SigningProfileVersionArnsSchema = Type.Array(ArnSchema, {
  ref: 'SigningProfileVersionArns',
  minItems: 1,
  maxItems: 20,
})

export type SigningProfileVersionArns = Static<typeof SigningProfileVersionArnsSchema>

export const AllowedPublishersSchema = Type.Object(
  {
    SigningProfileVersionArns: Type.Intersect([
      SigningProfileVersionArnsSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) for each of the signing profiles. A signing profile defines a trusted user who can sign a code package. ',
      }),
    ]),
  },
  {
    ref: 'AllowedPublishers',
    description: 'List of signing profiles that can sign a code package. ',
  },
)

export type AllowedPublishers = Static<typeof AllowedPublishersSchema>

export const CodeSigningPolicySchema = Type.Union([Type.Literal('Warn'), Type.Literal('Enforce')], {
  ref: 'CodeSigningPolicy',
})

export type CodeSigningPolicy = Static<typeof CodeSigningPolicySchema>

export const CodeSigningPoliciesSchema = Type.Object(
  {
    UntrustedArtifactOnDeployment: Type.Optional(
      Type.Intersect([
        CodeSigningPolicySchema,
        Type.Any({
          description:
            '<p>Code signing configuration policy for deployment validation failure. If you set the policy to <code>Enforce</code>, Lambda blocks the deployment request if signature validation checks fail. If you set the policy to <code>Warn</code>, Lambda allows the deployment and creates a CloudWatch log. </p> <p>Default value: <code>Warn</code> </p>',
        }),
      ]),
    ),
  },
  {
    ref: 'CodeSigningPolicies',
    description:
      'Code signing configuration <a href="https://docs.aws.amazon.com/lambda/latest/dg/configuration-codesigning.html#config-codesigning-policies">policies</a> specify the validation failure action for signature mismatch or expiry.',
  },
)

export type CodeSigningPolicies = Static<typeof CodeSigningPoliciesSchema>

export const TimestampSchema = Type.String({ ref: 'Timestamp' })

export type Timestamp = Static<typeof TimestampSchema>

export const CodeSigningConfigSchema = Type.Object(
  {
    CodeSigningConfigId: Type.Intersect([
      CodeSigningConfigIdSchema,
      Type.Any({ description: 'Unique identifer for the Code signing configuration.' }),
    ]),
    CodeSigningConfigArn: Type.Intersect([
      CodeSigningConfigArnSchema,
      Type.Any({
        description: 'The Amazon Resource Name (ARN) of the Code signing configuration.',
      }),
    ]),
    Description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({ description: 'Code signing configuration description.' }),
      ]),
    ),
    AllowedPublishers: Type.Intersect([
      AllowedPublishersSchema,
      Type.Any({ description: 'List of allowed publishers.' }),
    ]),
    CodeSigningPolicies: Type.Intersect([
      CodeSigningPoliciesSchema,
      Type.Any({
        description:
          'The code signing policy controls the validation failure action for signature mismatch or expiry.',
      }),
    ]),
    LastModified: Type.Intersect([
      TimestampSchema,
      Type.Any({
        description:
          'The date and time that the Code signing configuration was last modified, in ISO-8601 format (YYYY-MM-DDThh:mm:ss.sTZD). ',
      }),
    ]),
  },
  {
    ref: 'CodeSigningConfig',
    description:
      'Details about a <a href="https://docs.aws.amazon.com/lambda/latest/dg/configuration-codesigning.html">Code signing configuration</a>. ',
  },
)

export type CodeSigningConfig = Static<typeof CodeSigningConfigSchema>

export const CreateCodeSigningConfigResponseSchema = Type.Object(
  {
    CodeSigningConfig: Type.Intersect([
      CodeSigningConfigSchema,
      Type.Any({ description: 'The code signing configuration.' }),
    ]),
  },
  { ref: 'CreateCodeSigningConfigResponse' },
)

export type CreateCodeSigningConfigResponse = Static<typeof CreateCodeSigningConfigResponseSchema>

export const EventSourcePositionSchema = Type.Union(
  [Type.Literal('TRIM_HORIZON'), Type.Literal('LATEST'), Type.Literal('AT_TIMESTAMP')],
  { ref: 'EventSourcePosition' },
)

export type EventSourcePosition = Static<typeof EventSourcePositionSchema>

export const DateSchema = Type.String({ ref: 'Date', format: 'date-time' })

export type Date = Static<typeof DateSchema>

export const BatchSizeSchema = Type.Integer({ ref: 'BatchSize', minimum: 1, maximum: 10000 })

export type BatchSize = Static<typeof BatchSizeSchema>

export const MaximumBatchingWindowInSecondsSchema = Type.Integer({
  ref: 'MaximumBatchingWindowInSeconds',
  minimum: 0,
  maximum: 300,
})

export type MaximumBatchingWindowInSeconds = Static<typeof MaximumBatchingWindowInSecondsSchema>

export const ParallelizationFactorSchema = Type.Integer({
  ref: 'ParallelizationFactor',
  minimum: 1,
  maximum: 10,
})

export type ParallelizationFactor = Static<typeof ParallelizationFactorSchema>

export const PatternSchema = Type.String({
  ref: 'Pattern',
  pattern: '.*',
  minLength: 0,
  maxLength: 4096,
})

export type Pattern = Static<typeof PatternSchema>

export const FilterSchema = Type.Object(
  {
    Pattern: Type.Optional(
      Type.Intersect([
        PatternSchema,
        Type.Any({
          description:
            ' A filter pattern. For more information on the syntax of a filter pattern, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/invocation-eventfiltering.html#filtering-syntax"> Filter rule syntax</a>. ',
        }),
      ]),
    ),
  },
  {
    ref: 'Filter',
    description:
      ' A structure within a <code>FilterCriteria</code> object that defines an event filtering pattern. ',
  },
)

export type Filter = Static<typeof FilterSchema>

export const FilterListSchema = Type.Array(FilterSchema, { ref: 'FilterList' })

export type FilterList = Static<typeof FilterListSchema>

export const FilterCriteriaSchema = Type.Object(
  {
    Filters: Type.Optional(
      Type.Intersect([FilterListSchema, Type.Any({ description: ' A list of filters. ' })]),
    ),
  },
  {
    ref: 'FilterCriteria',
    description: ' An object that contains the filters for an event source. ',
  },
)

export type FilterCriteria = Static<typeof FilterCriteriaSchema>

export const DestinationArnSchema = Type.String({
  ref: 'DestinationArn',
  pattern:
    '^$|arn:(aws[a-zA-Z0-9-]*):([a-zA-Z0-9\\-])+:([a-z]{2}(-gov)?-[a-z]+-\\d{1})?:(\\d{12})?:(.*)',
  minLength: 0,
  maxLength: 350,
})

export type DestinationArn = Static<typeof DestinationArnSchema>

export const OnSuccessSchema = Type.Object(
  {
    Destination: Type.Optional(
      Type.Intersect([
        DestinationArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the destination resource.' }),
      ]),
    ),
  },
  { ref: 'OnSuccess', description: 'A destination for events that were processed successfully.' },
)

export type OnSuccess = Static<typeof OnSuccessSchema>

export const OnFailureSchema = Type.Object(
  {
    Destination: Type.Optional(
      Type.Intersect([
        DestinationArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the destination resource.' }),
      ]),
    ),
  },
  { ref: 'OnFailure', description: 'A destination for events that failed processing.' },
)

export type OnFailure = Static<typeof OnFailureSchema>

export const DestinationConfigSchema = Type.Object(
  {
    OnSuccess: Type.Optional(
      Type.Intersect([
        OnSuccessSchema,
        Type.Any({ description: 'The destination configuration for successful invocations.' }),
      ]),
    ),
    OnFailure: Type.Optional(
      Type.Intersect([
        OnFailureSchema,
        Type.Any({ description: 'The destination configuration for failed invocations.' }),
      ]),
    ),
  },
  {
    ref: 'DestinationConfig',
    description:
      'A configuration object that specifies the destination of an event after Lambda processes it.',
  },
)

export type DestinationConfig = Static<typeof DestinationConfigSchema>

export const TopicSchema = Type.String({
  ref: 'Topic',
  pattern: '^[^.]([a-zA-Z0-9\\-_.]+)',
  minLength: 1,
  maxLength: 249,
})

export type Topic = Static<typeof TopicSchema>

export const TopicsSchema = Type.Array(TopicSchema, { ref: 'Topics', minItems: 1, maxItems: 1 })

export type Topics = Static<typeof TopicsSchema>

export const QueueSchema = Type.String({
  ref: 'Queue',
  pattern: '[\\s\\S]*',
  minLength: 1,
  maxLength: 1000,
})

export type Queue = Static<typeof QueueSchema>

export const QueuesSchema = Type.Array(QueueSchema, { ref: 'Queues', minItems: 1, maxItems: 1 })

export type Queues = Static<typeof QueuesSchema>

export const SourceAccessTypeSchema = Type.Union(
  [
    Type.Literal('BASIC_AUTH'),
    Type.Literal('VPC_SUBNET'),
    Type.Literal('VPC_SECURITY_GROUP'),
    Type.Literal('SASL_SCRAM_512_AUTH'),
    Type.Literal('SASL_SCRAM_256_AUTH'),
    Type.Literal('VIRTUAL_HOST'),
    Type.Literal('CLIENT_CERTIFICATE_TLS_AUTH'),
    Type.Literal('SERVER_ROOT_CA_CERTIFICATE'),
  ],
  { ref: 'SourceAccessType' },
)

export type SourceAccessType = Static<typeof SourceAccessTypeSchema>

export const URISchema = Type.String({
  ref: 'URI',
  pattern: '[a-zA-Z0-9-\\/*:_+=.@-]*',
  minLength: 1,
  maxLength: 200,
})

export type URI = Static<typeof URISchema>

export const SourceAccessConfigurationSchema = Type.Object(
  {
    Type: Type.Optional(
      Type.Intersect([
        SourceAccessTypeSchema,
        Type.Any({
          description:
            '<p>The type of authentication protocol, VPC components, or virtual host for your event source. For example: <code>"Type":"SASL_SCRAM_512_AUTH"</code>.</p> <ul> <li> <p> <code>BASIC_AUTH</code> – (Amazon MQ) The Secrets Manager secret that stores your broker credentials.</p> </li> <li> <p> <code>BASIC_AUTH</code> – (Self-managed Apache Kafka) The Secrets Manager ARN of your secret key used for SASL/PLAIN authentication of your Apache Kafka brokers.</p> </li> <li> <p> <code>VPC_SUBNET</code> – (Self-managed Apache Kafka) The subnets associated with your VPC. Lambda connects to these subnets to fetch data from your self-managed Apache Kafka cluster.</p> </li> <li> <p> <code>VPC_SECURITY_GROUP</code> – (Self-managed Apache Kafka) The VPC security group used to manage access to your self-managed Apache Kafka brokers.</p> </li> <li> <p> <code>SASL_SCRAM_256_AUTH</code> – (Self-managed Apache Kafka) The Secrets Manager ARN of your secret key used for SASL SCRAM-256 authentication of your self-managed Apache Kafka brokers.</p> </li> <li> <p> <code>SASL_SCRAM_512_AUTH</code> – (Amazon MSK, Self-managed Apache Kafka) The Secrets Manager ARN of your secret key used for SASL SCRAM-512 authentication of your self-managed Apache Kafka brokers.</p> </li> <li> <p> <code>VIRTUAL_HOST</code> –- (RabbitMQ) The name of the virtual host in your RabbitMQ broker. Lambda uses this RabbitMQ host as the event source. This property cannot be specified in an UpdateEventSourceMapping API call.</p> </li> <li> <p> <code>CLIENT_CERTIFICATE_TLS_AUTH</code> – (Amazon MSK, self-managed Apache Kafka) The Secrets Manager ARN of your secret key containing the certificate chain (X.509 PEM), private key (PKCS#8 PEM), and private key password (optional) used for mutual TLS authentication of your MSK/Apache Kafka brokers.</p> </li> <li> <p> <code>SERVER_ROOT_CA_CERTIFICATE</code> – (Self-managed Apache Kafka) The Secrets Manager ARN of your secret key containing the root CA certificate (X.509 PEM) used for TLS encryption of your Apache Kafka brokers. </p> </li> </ul>',
        }),
      ]),
    ),
    URI: Type.Optional(
      Type.Intersect([
        URISchema,
        Type.Any({
          description:
            'The value for your chosen configuration in <code>Type</code>. For example: <code>"URI": "arn:aws:secretsmanager:us-east-1:01234567890:secret:MyBrokerSecretName"</code>.',
        }),
      ]),
    ),
  },
  {
    ref: 'SourceAccessConfiguration',
    description:
      'To secure and define access to your event source, you can specify the authentication protocol, VPC components, or virtual host.',
  },
)

export type SourceAccessConfiguration = Static<typeof SourceAccessConfigurationSchema>

export const SourceAccessConfigurationsSchema = Type.Array(SourceAccessConfigurationSchema, {
  ref: 'SourceAccessConfigurations',
  minItems: 0,
  maxItems: 22,
})

export type SourceAccessConfigurations = Static<typeof SourceAccessConfigurationsSchema>

export const EndpointSchema = Type.String({
  ref: 'Endpoint',
  pattern:
    '^(([a-zA-Z0-9]|[a-zA-Z0-9][a-zA-Z0-9\\-]*[a-zA-Z0-9])\\.)*([A-Za-z0-9]|[A-Za-z0-9][A-Za-z0-9\\-]*[A-Za-z0-9]):[0-9]{1,5}',
  minLength: 1,
  maxLength: 300,
})

export type Endpoint = Static<typeof EndpointSchema>

export const EndpointListsSchema = Type.Array(EndpointSchema, {
  ref: 'EndpointLists',
  minItems: 1,
  maxItems: 10,
})

export type EndpointLists = Static<typeof EndpointListsSchema>

export const EndpointsSchema = Type.Record(Type.String(), EndpointListsSchema, {
  ref: 'Endpoints',
  minProperties: 1,
  maxProperties: 2,
})

export type Endpoints = Static<typeof EndpointsSchema>

export const SelfManagedEventSourceSchema = Type.Object(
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
  {
    ref: 'SelfManagedEventSource',
    description: 'The self-managed Apache Kafka cluster for your event source.',
  },
)

export type SelfManagedEventSource = Static<typeof SelfManagedEventSourceSchema>

export const MaximumRecordAgeInSecondsSchema = Type.Integer({
  ref: 'MaximumRecordAgeInSeconds',
  minimum: -1,
  maximum: 604800,
})

export type MaximumRecordAgeInSeconds = Static<typeof MaximumRecordAgeInSecondsSchema>

export const BisectBatchOnFunctionErrorSchema = Type.Boolean({ ref: 'BisectBatchOnFunctionError' })

export type BisectBatchOnFunctionError = Static<typeof BisectBatchOnFunctionErrorSchema>

export const MaximumRetryAttemptsEventSourceMappingSchema = Type.Integer({
  ref: 'MaximumRetryAttemptsEventSourceMapping',
  minimum: -1,
  maximum: 10000,
})

export type MaximumRetryAttemptsEventSourceMapping = Static<
  typeof MaximumRetryAttemptsEventSourceMappingSchema
>

export const TumblingWindowInSecondsSchema = Type.Integer({
  ref: 'TumblingWindowInSeconds',
  minimum: 0,
  maximum: 900,
})

export type TumblingWindowInSeconds = Static<typeof TumblingWindowInSecondsSchema>

export const FunctionResponseTypeSchema = Type.Literal('ReportBatchItemFailures', {
  ref: 'FunctionResponseType',
})

export type FunctionResponseType = Static<typeof FunctionResponseTypeSchema>

export const FunctionResponseTypeListSchema = Type.Array(FunctionResponseTypeSchema, {
  ref: 'FunctionResponseTypeList',
  minItems: 0,
  maxItems: 1,
})

export type FunctionResponseTypeList = Static<typeof FunctionResponseTypeListSchema>

export const AmazonManagedKafkaEventSourceConfigSchema = Type.Object(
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
    ref: 'AmazonManagedKafkaEventSourceConfig',
    description:
      'Specific configuration settings for an Amazon Managed Streaming for Apache Kafka (Amazon MSK) event source.',
  },
)

export type AmazonManagedKafkaEventSourceConfig = Static<
  typeof AmazonManagedKafkaEventSourceConfigSchema
>

export const SelfManagedKafkaEventSourceConfigSchema = Type.Object(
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
    ref: 'SelfManagedKafkaEventSourceConfig',
    description: 'Specific configuration settings for a self-managed Apache Kafka event source.',
  },
)

export type SelfManagedKafkaEventSourceConfig = Static<
  typeof SelfManagedKafkaEventSourceConfigSchema
>

export const MaximumConcurrencySchema = Type.Integer({
  ref: 'MaximumConcurrency',
  minimum: 2,
  maximum: 1000,
})

export type MaximumConcurrency = Static<typeof MaximumConcurrencySchema>

export const ScalingConfigSchema = Type.Object(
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
    ref: 'ScalingConfig',
    description:
      '(Amazon SQS only) The scaling configuration for the event source. To remove the configuration, pass an empty value.',
  },
)

export type ScalingConfig = Static<typeof ScalingConfigSchema>

export const DatabaseNameSchema = Type.String({
  ref: 'DatabaseName',
  pattern: '[^ /\\.$\\x22]*',
  minLength: 1,
  maxLength: 63,
})

export type DatabaseName = Static<typeof DatabaseNameSchema>

export const CollectionNameSchema = Type.String({
  ref: 'CollectionName',
  pattern: '(^(?!(system\\x2e)))(^[_a-zA-Z0-9])([^$]*)',
  minLength: 1,
  maxLength: 57,
})

export type CollectionName = Static<typeof CollectionNameSchema>

export const FullDocumentSchema = Type.Union(
  [Type.Literal('UpdateLookup'), Type.Literal('Default')],
  { ref: 'FullDocument' },
)

export type FullDocument = Static<typeof FullDocumentSchema>

export const DocumentDBEventSourceConfigSchema = Type.Object(
  {
    DatabaseName: Type.Optional(
      Type.Intersect([
        DatabaseNameSchema,
        Type.Any({
          description: ' The name of the database to consume within the DocumentDB cluster. ',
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
  {
    ref: 'DocumentDBEventSourceConfig',
    description: ' Specific configuration settings for a DocumentDB event source. ',
  },
)

export type DocumentDBEventSourceConfig = Static<typeof DocumentDBEventSourceConfigSchema>

export const EventSourceMappingConfigurationSchema = Type.Object(
  {
    UUID: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The identifier of the event source mapping.' }),
      ]),
    ),
    StartingPosition: Type.Optional(
      Type.Intersect([
        EventSourcePositionSchema,
        Type.Any({
          description:
            'The position in a stream from which to start reading. Required for Amazon Kinesis and Amazon DynamoDB Stream event sources. <code>AT_TIMESTAMP</code> is supported only for Amazon Kinesis streams, Amazon DocumentDB, Amazon MSK, and self-managed Apache Kafka.',
        }),
      ]),
    ),
    StartingPositionTimestamp: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({
          description:
            'With <code>StartingPosition</code> set to <code>AT_TIMESTAMP</code>, the time from which to start reading. <code>StartingPositionTimestamp</code> cannot be in the future.',
        }),
      ]),
    ),
    BatchSize: Type.Optional(
      Type.Intersect([
        BatchSizeSchema,
        Type.Any({
          description:
            '<p>The maximum number of records in each batch that Lambda pulls from your stream or queue and sends to your function. Lambda passes all of the records in the batch to the function in a single call, up to the payload limit for synchronous invocation (6 MB).</p> <p>Default value: Varies by service. For Amazon SQS, the default is 10. For all other services, the default is 100.</p> <p>Related setting: When you set <code>BatchSize</code> to a value greater than 10, you must set <code>MaximumBatchingWindowInSeconds</code> to at least 1.</p>',
        }),
      ]),
    ),
    MaximumBatchingWindowInSeconds: Type.Optional(
      Type.Intersect([
        MaximumBatchingWindowInSecondsSchema,
        Type.Any({
          description:
            '<p>The maximum amount of time, in seconds, that Lambda spends gathering records before invoking the function. You can configure <code>MaximumBatchingWindowInSeconds</code> to any value from 0 seconds to 300 seconds in increments of seconds.</p> <p>For streams and Amazon SQS event sources, the default batching window is 0 seconds. For Amazon MSK, Self-managed Apache Kafka, Amazon MQ, and DocumentDB event sources, the default batching window is 500 ms. Note that because you can only change <code>MaximumBatchingWindowInSeconds</code> in increments of seconds, you cannot revert back to the 500 ms default batching window after you have changed it. To restore the default batching window, you must create a new event source mapping.</p> <p>Related setting: For streams and Amazon SQS event sources, when you set <code>BatchSize</code> to a value greater than 10, you must set <code>MaximumBatchingWindowInSeconds</code> to at least 1.</p>',
        }),
      ]),
    ),
    ParallelizationFactor: Type.Optional(
      Type.Intersect([
        ParallelizationFactorSchema,
        Type.Any({
          description:
            '(Kinesis and DynamoDB Streams only) The number of batches to process concurrently from each shard. The default value is 1.',
        }),
      ]),
    ),
    EventSourceArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the event source.' }),
      ]),
    ),
    FilterCriteria: Type.Optional(
      Type.Intersect([
        FilterCriteriaSchema,
        Type.Any({
          description:
            'An object that defines the filter criteria that determine whether Lambda should process an event. For more information, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/invocation-eventfiltering.html">Lambda event filtering</a>.',
        }),
      ]),
    ),
    FunctionArn: Type.Optional(
      Type.Intersect([
        FunctionArnSchema,
        Type.Any({ description: 'The ARN of the Lambda function.' }),
      ]),
    ),
    LastModified: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({
          description:
            'The date that the event source mapping was last updated or that its state changed.',
        }),
      ]),
    ),
    LastProcessingResult: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The result of the last Lambda invocation of your function.' }),
      ]),
    ),
    State: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The state of the event source mapping. It can be one of the following: <code>Creating</code>, <code>Enabling</code>, <code>Enabled</code>, <code>Disabling</code>, <code>Disabled</code>, <code>Updating</code>, or <code>Deleting</code>.',
        }),
      ]),
    ),
    StateTransitionReason: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Indicates whether a user or Lambda made the last change to the event source mapping.',
        }),
      ]),
    ),
    DestinationConfig: Type.Optional(
      Type.Intersect([
        DestinationConfigSchema,
        Type.Any({
          description:
            '(Kinesis and DynamoDB Streams only) An Amazon SQS queue or Amazon SNS topic destination for discarded records.',
        }),
      ]),
    ),
    Topics: Type.Optional(
      Type.Intersect([TopicsSchema, Type.Any({ description: 'The name of the Kafka topic.' })]),
    ),
    Queues: Type.Optional(
      Type.Intersect([
        QueuesSchema,
        Type.Any({
          description:
            ' (Amazon MQ) The name of the Amazon MQ broker destination queue to consume.',
        }),
      ]),
    ),
    SourceAccessConfigurations: Type.Optional(
      Type.Intersect([
        SourceAccessConfigurationsSchema,
        Type.Any({
          description:
            'An array of the authentication protocol, VPC components, or virtual host to secure and define your event source.',
        }),
      ]),
    ),
    SelfManagedEventSource: Type.Optional(
      Type.Intersect([
        SelfManagedEventSourceSchema,
        Type.Any({ description: 'The self-managed Apache Kafka cluster for your event source.' }),
      ]),
    ),
    MaximumRecordAgeInSeconds: Type.Optional(
      Type.Intersect([
        MaximumRecordAgeInSecondsSchema,
        Type.Any({
          description:
            "<p>(Kinesis and DynamoDB Streams only) Discard records older than the specified age. The default value is -1, which sets the maximum age to infinite. When the value is set to infinite, Lambda never discards old records.</p> <note> <p>The minimum valid value for maximum record age is 60s. Although values less than 60 and greater than -1 fall within the parameter's absolute range, they are not allowed</p> </note>",
        }),
      ]),
    ),
    BisectBatchOnFunctionError: Type.Optional(
      Type.Intersect([
        BisectBatchOnFunctionErrorSchema,
        Type.Any({
          description:
            '(Kinesis and DynamoDB Streams only) If the function returns an error, split the batch in two and retry. The default value is false.',
        }),
      ]),
    ),
    MaximumRetryAttempts: Type.Optional(
      Type.Intersect([
        MaximumRetryAttemptsEventSourceMappingSchema,
        Type.Any({
          description:
            '(Kinesis and DynamoDB Streams only) Discard records after the specified number of retries. The default value is -1, which sets the maximum number of retries to infinite. When MaximumRetryAttempts is infinite, Lambda retries failed records until the record expires in the event source.',
        }),
      ]),
    ),
    TumblingWindowInSeconds: Type.Optional(
      Type.Intersect([
        TumblingWindowInSecondsSchema,
        Type.Any({
          description:
            '(Kinesis and DynamoDB Streams only) The duration in seconds of a processing window for DynamoDB and Kinesis Streams event sources. A value of 0 seconds indicates no tumbling window.',
        }),
      ]),
    ),
    FunctionResponseTypes: Type.Optional(
      Type.Intersect([
        FunctionResponseTypeListSchema,
        Type.Any({
          description:
            '(Kinesis, DynamoDB Streams, and Amazon SQS) A list of current response type enums applied to the event source mapping.',
        }),
      ]),
    ),
    AmazonManagedKafkaEventSourceConfig: Type.Optional(
      Type.Intersect([
        AmazonManagedKafkaEventSourceConfigSchema,
        Type.Any({
          description:
            'Specific configuration settings for an Amazon Managed Streaming for Apache Kafka (Amazon MSK) event source.',
        }),
      ]),
    ),
    SelfManagedKafkaEventSourceConfig: Type.Optional(
      Type.Intersect([
        SelfManagedKafkaEventSourceConfigSchema,
        Type.Any({
          description:
            'Specific configuration settings for a self-managed Apache Kafka event source.',
        }),
      ]),
    ),
    ScalingConfig: Type.Optional(
      Type.Intersect([
        ScalingConfigSchema,
        Type.Any({
          description:
            '(Amazon SQS only) The scaling configuration for the event source. For more information, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/with-sqs.html#events-sqs-max-concurrency">Configuring maximum concurrency for Amazon SQS event sources</a>.',
        }),
      ]),
    ),
    DocumentDBEventSourceConfig: Type.Optional(
      Type.Intersect([
        DocumentDBEventSourceConfigSchema,
        Type.Any({ description: 'Specific configuration settings for a DocumentDB event source.' }),
      ]),
    ),
  },
  {
    ref: 'EventSourceMappingConfiguration',
    description:
      'A mapping between an Amazon Web Services resource and a Lambda function. For details, see <a>CreateEventSourceMapping</a>.',
  },
)

export type EventSourceMappingConfiguration = Static<typeof EventSourceMappingConfigurationSchema>

export const NamespacedFunctionNameSchema = Type.String({
  ref: 'NamespacedFunctionName',
  pattern:
    '(arn:(aws[a-zA-Z-]*)?:lambda:)?([a-z]{2}(-gov)?-[a-z]+-\\d{1}:)?(\\d{12}:)?(function:)?([a-zA-Z0-9-_\\.]+)(:(\\$LATEST|[a-zA-Z0-9-_]+))?',
  minLength: 1,
  maxLength: 170,
})

export type NamespacedFunctionName = Static<typeof NamespacedFunctionNameSchema>

export const NameSpacedFunctionArnSchema = Type.String({
  ref: 'NameSpacedFunctionArn',
  pattern:
    'arn:(aws[a-zA-Z-]*)?:lambda:[a-z]{2}(-gov)?-[a-z]+-\\d{1}:\\d{12}:function:[a-zA-Z0-9-_\\.]+(:(\\$LATEST|[a-zA-Z0-9-_]+))?',
})

export type NameSpacedFunctionArn = Static<typeof NameSpacedFunctionArnSchema>

export const RuntimeSchema = Type.Union(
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
  { ref: 'Runtime' },
)

export type Runtime = Static<typeof RuntimeSchema>

export const RoleArnSchema = Type.String({
  ref: 'RoleArn',
  pattern: 'arn:(aws[a-zA-Z-]*)?:iam::\\d{12}:role/?[a-zA-Z_0-9+=,.@\\-_/]+',
})

export type RoleArn = Static<typeof RoleArnSchema>

export const HandlerSchema = Type.String({ ref: 'Handler', pattern: '[^\\s]+', maxLength: 128 })

export type Handler = Static<typeof HandlerSchema>

export const LongSchema = Type.Integer({ ref: 'Long' })

export type Long = Static<typeof LongSchema>

export const TimeoutSchema = Type.Integer({ ref: 'Timeout', minimum: 1 })

export type Timeout = Static<typeof TimeoutSchema>

export const MemorySizeSchema = Type.Integer({ ref: 'MemorySize', minimum: 128, maximum: 10240 })

export type MemorySize = Static<typeof MemorySizeSchema>

export const SubnetIdSchema = Type.String({ ref: 'SubnetId' })

export type SubnetId = Static<typeof SubnetIdSchema>

export const SubnetIdsSchema = Type.Array(SubnetIdSchema, { ref: 'SubnetIds', maxItems: 16 })

export type SubnetIds = Static<typeof SubnetIdsSchema>

export const SecurityGroupIdSchema = Type.String({ ref: 'SecurityGroupId' })

export type SecurityGroupId = Static<typeof SecurityGroupIdSchema>

export const SecurityGroupIdsSchema = Type.Array(SecurityGroupIdSchema, {
  ref: 'SecurityGroupIds',
  maxItems: 5,
})

export type SecurityGroupIds = Static<typeof SecurityGroupIdsSchema>

export const VpcIdSchema = Type.String({ ref: 'VpcId' })

export type VpcId = Static<typeof VpcIdSchema>

export const VpcConfigResponseSchema = Type.Object(
  {
    SubnetIds: Type.Optional(
      Type.Intersect([SubnetIdsSchema, Type.Any({ description: 'A list of VPC subnet IDs.' })]),
    ),
    SecurityGroupIds: Type.Optional(
      Type.Intersect([
        SecurityGroupIdsSchema,
        Type.Any({ description: 'A list of VPC security group IDs.' }),
      ]),
    ),
    VpcId: Type.Optional(
      Type.Intersect([VpcIdSchema, Type.Any({ description: 'The ID of the VPC.' })]),
    ),
  },
  {
    ref: 'VpcConfigResponse',
    description: 'The VPC security groups and subnets that are attached to a Lambda function.',
  },
)

export type VpcConfigResponse = Static<typeof VpcConfigResponseSchema>

export const ResourceArnSchema = Type.String({
  ref: 'ResourceArn',
  pattern: '(arn:(aws[a-zA-Z-]*)?:[a-z0-9-.]+:.*)|()',
})

export type ResourceArn = Static<typeof ResourceArnSchema>

export const DeadLetterConfigSchema = Type.Object(
  {
    TargetArn: Type.Optional(
      Type.Intersect([
        ResourceArnSchema,
        Type.Any({
          description: 'The Amazon Resource Name (ARN) of an Amazon SQS queue or Amazon SNS topic.',
        }),
      ]),
    ),
  },
  {
    ref: 'DeadLetterConfig',
    description:
      'The <a href="https://docs.aws.amazon.com/lambda/latest/dg/invocation-async.html#dlq">dead-letter queue</a> for failed asynchronous invocations.',
  },
)

export type DeadLetterConfig = Static<typeof DeadLetterConfigSchema>

export const EnvironmentVariableValueSchema = Type.String({ ref: 'EnvironmentVariableValue' })

export type EnvironmentVariableValue = Static<typeof EnvironmentVariableValueSchema>

export const EnvironmentVariablesSchema = Type.Record(
  Type.String(),
  EnvironmentVariableValueSchema,
  { ref: 'EnvironmentVariables' },
)

export type EnvironmentVariables = Static<typeof EnvironmentVariablesSchema>

export const SensitiveStringSchema = Type.String({ ref: 'SensitiveString' })

export type SensitiveString = Static<typeof SensitiveStringSchema>

export const EnvironmentErrorSchema = Type.Object(
  {
    ErrorCode: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The error code.' })]),
    ),
    Message: Type.Optional(
      Type.Intersect([SensitiveStringSchema, Type.Any({ description: 'The error message.' })]),
    ),
  },
  {
    ref: 'EnvironmentError',
    description: "Error messages for environment variables that couldn't be applied.",
  },
)

export type EnvironmentError = Static<typeof EnvironmentErrorSchema>

export const EnvironmentResponseSchema = Type.Object(
  {
    Variables: Type.Optional(
      Type.Intersect([
        EnvironmentVariablesSchema,
        Type.Any({
          description: 'Environment variable key-value pairs. Omitted from CloudTrail logs.',
        }),
      ]),
    ),
    Error: Type.Optional(
      Type.Intersect([
        EnvironmentErrorSchema,
        Type.Any({
          description: "Error messages for environment variables that couldn't be applied.",
        }),
      ]),
    ),
  },
  {
    ref: 'EnvironmentResponse',
    description:
      'The results of an operation to update or read environment variables. If the operation succeeds, the response contains the environment variables. If it fails, the response contains details about the error.',
  },
)

export type EnvironmentResponse = Static<typeof EnvironmentResponseSchema>

export const KMSKeyArnSchema = Type.String({
  ref: 'KMSKeyArn',
  pattern: '(arn:(aws[a-zA-Z-]*)?:[a-z0-9-.]+:.*)|()',
})

export type KMSKeyArn = Static<typeof KMSKeyArnSchema>

export const TracingModeSchema = Type.Union([Type.Literal('Active'), Type.Literal('PassThrough')], {
  ref: 'TracingMode',
})

export type TracingMode = Static<typeof TracingModeSchema>

export const TracingConfigResponseSchema = Type.Object(
  {
    Mode: Type.Optional(
      Type.Intersect([TracingModeSchema, Type.Any({ description: 'The tracing mode.' })]),
    ),
  },
  { ref: 'TracingConfigResponse', description: "The function's X-Ray tracing configuration." },
)

export type TracingConfigResponse = Static<typeof TracingConfigResponseSchema>

export const LayerVersionArnSchema = Type.String({
  ref: 'LayerVersionArn',
  pattern: 'arn:[a-zA-Z0-9-]+:lambda:[a-zA-Z0-9-]+:\\d{12}:layer:[a-zA-Z0-9-_]+:[0-9]+',
  minLength: 1,
  maxLength: 140,
})

export type LayerVersionArn = Static<typeof LayerVersionArnSchema>

export const LayerSchema = Type.Object(
  {
    Arn: Type.Optional(
      Type.Intersect([
        LayerVersionArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the function layer.' }),
      ]),
    ),
    CodeSize: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({ description: 'The size of the layer archive in bytes.' }),
      ]),
    ),
    SigningProfileVersionArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) for a signing profile version.' }),
      ]),
    ),
    SigningJobArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of a signing job.' }),
      ]),
    ),
  },
  {
    ref: 'Layer',
    description:
      'An <a href="https://docs.aws.amazon.com/lambda/latest/dg/configuration-layers.html">Lambda layer</a>.',
  },
)

export type Layer = Static<typeof LayerSchema>

export const LayersReferenceListSchema = Type.Array(LayerSchema, { ref: 'LayersReferenceList' })

export type LayersReferenceList = Static<typeof LayersReferenceListSchema>

export const StateSchema = Type.Union(
  [
    Type.Literal('Pending'),
    Type.Literal('Active'),
    Type.Literal('Inactive'),
    Type.Literal('Failed'),
  ],
  { ref: 'State' },
)

export type State = Static<typeof StateSchema>

export const StateReasonSchema = Type.String({ ref: 'StateReason' })

export type StateReason = Static<typeof StateReasonSchema>

export const StateReasonCodeSchema = Type.Union(
  [
    Type.Literal('Idle'),
    Type.Literal('Creating'),
    Type.Literal('Restoring'),
    Type.Literal('EniLimitExceeded'),
    Type.Literal('InsufficientRolePermissions'),
    Type.Literal('InvalidConfiguration'),
    Type.Literal('InternalError'),
    Type.Literal('SubnetOutOfIPAddresses'),
    Type.Literal('InvalidSubnet'),
    Type.Literal('InvalidSecurityGroup'),
    Type.Literal('ImageDeleted'),
    Type.Literal('ImageAccessDenied'),
    Type.Literal('InvalidImage'),
    Type.Literal('KMSKeyAccessDenied'),
    Type.Literal('KMSKeyNotFound'),
    Type.Literal('InvalidStateKMSKey'),
    Type.Literal('DisabledKMSKey'),
    Type.Literal('EFSIOError'),
    Type.Literal('EFSMountConnectivityError'),
    Type.Literal('EFSMountFailure'),
    Type.Literal('EFSMountTimeout'),
    Type.Literal('InvalidRuntime'),
    Type.Literal('InvalidZipFileException'),
    Type.Literal('FunctionError'),
  ],
  { ref: 'StateReasonCode' },
)

export type StateReasonCode = Static<typeof StateReasonCodeSchema>

export const LastUpdateStatusSchema = Type.Union(
  [Type.Literal('Successful'), Type.Literal('Failed'), Type.Literal('InProgress')],
  { ref: 'LastUpdateStatus' },
)

export type LastUpdateStatus = Static<typeof LastUpdateStatusSchema>

export const LastUpdateStatusReasonSchema = Type.String({ ref: 'LastUpdateStatusReason' })

export type LastUpdateStatusReason = Static<typeof LastUpdateStatusReasonSchema>

export const LastUpdateStatusReasonCodeSchema = Type.Union(
  [
    Type.Literal('EniLimitExceeded'),
    Type.Literal('InsufficientRolePermissions'),
    Type.Literal('InvalidConfiguration'),
    Type.Literal('InternalError'),
    Type.Literal('SubnetOutOfIPAddresses'),
    Type.Literal('InvalidSubnet'),
    Type.Literal('InvalidSecurityGroup'),
    Type.Literal('ImageDeleted'),
    Type.Literal('ImageAccessDenied'),
    Type.Literal('InvalidImage'),
    Type.Literal('KMSKeyAccessDenied'),
    Type.Literal('KMSKeyNotFound'),
    Type.Literal('InvalidStateKMSKey'),
    Type.Literal('DisabledKMSKey'),
    Type.Literal('EFSIOError'),
    Type.Literal('EFSMountConnectivityError'),
    Type.Literal('EFSMountFailure'),
    Type.Literal('EFSMountTimeout'),
    Type.Literal('InvalidRuntime'),
    Type.Literal('InvalidZipFileException'),
    Type.Literal('FunctionError'),
  ],
  { ref: 'LastUpdateStatusReasonCode' },
)

export type LastUpdateStatusReasonCode = Static<typeof LastUpdateStatusReasonCodeSchema>

export const FileSystemArnSchema = Type.String({
  ref: 'FileSystemArn',
  pattern:
    'arn:aws[a-zA-Z-]*:elasticfilesystem:[a-z]{2}((-gov)|(-iso(b?)))?-[a-z]+-\\d{1}:\\d{12}:access-point/fsap-[a-f0-9]{17}',
  maxLength: 200,
})

export type FileSystemArn = Static<typeof FileSystemArnSchema>

export const LocalMountPathSchema = Type.String({
  ref: 'LocalMountPath',
  pattern: '^/mnt/[a-zA-Z0-9-_.]+$',
  maxLength: 160,
})

export type LocalMountPath = Static<typeof LocalMountPathSchema>

export const FileSystemConfigSchema = Type.Object(
  {
    Arn: Type.Intersect([
      FileSystemArnSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the Amazon EFS access point that provides access to the file system.',
      }),
    ]),
    LocalMountPath: Type.Intersect([
      LocalMountPathSchema,
      Type.Any({
        description:
          'The path where the function can access the file system, starting with <code>/mnt/</code>.',
      }),
    ]),
  },
  {
    ref: 'FileSystemConfig',
    description:
      'Details about the connection between a Lambda function and an <a href="https://docs.aws.amazon.com/lambda/latest/dg/configuration-filesystem.html">Amazon EFS file system</a>.',
  },
)

export type FileSystemConfig = Static<typeof FileSystemConfigSchema>

export const FileSystemConfigListSchema = Type.Array(FileSystemConfigSchema, {
  ref: 'FileSystemConfigList',
  maxItems: 1,
})

export type FileSystemConfigList = Static<typeof FileSystemConfigListSchema>

export const PackageTypeSchema = Type.Union([Type.Literal('Zip'), Type.Literal('Image')], {
  ref: 'PackageType',
})

export type PackageType = Static<typeof PackageTypeSchema>

export const StringListSchema = Type.Array(StringSchema, { ref: 'StringList', maxItems: 1500 })

export type StringList = Static<typeof StringListSchema>

export const WorkingDirectorySchema = Type.String({ ref: 'WorkingDirectory', maxLength: 1000 })

export type WorkingDirectory = Static<typeof WorkingDirectorySchema>

export const ImageConfigSchema = Type.Object(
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
        Type.Any({ description: 'Specifies parameters that you want to pass in with ENTRYPOINT.' }),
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
    ref: 'ImageConfig',
    description:
      'Configuration values that override the container image Dockerfile settings. For more information, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/images-create.html#images-parms">Container image settings</a>.',
  },
)

export type ImageConfig = Static<typeof ImageConfigSchema>

export const ImageConfigErrorSchema = Type.Object(
  {
    ErrorCode: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'Error code.' })]),
    ),
    Message: Type.Optional(
      Type.Intersect([SensitiveStringSchema, Type.Any({ description: 'Error message.' })]),
    ),
  },
  {
    ref: 'ImageConfigError',
    description: 'Error response to <code>GetFunctionConfiguration</code>.',
  },
)

export type ImageConfigError = Static<typeof ImageConfigErrorSchema>

export const ImageConfigResponseSchema = Type.Object(
  {
    ImageConfig: Type.Optional(
      Type.Intersect([
        ImageConfigSchema,
        Type.Any({
          description: 'Configuration values that override the container image Dockerfile.',
        }),
      ]),
    ),
    Error: Type.Optional(
      Type.Intersect([
        ImageConfigErrorSchema,
        Type.Any({ description: 'Error response to <code>GetFunctionConfiguration</code>.' }),
      ]),
    ),
  },
  {
    ref: 'ImageConfigResponse',
    description: 'Response to a <code>GetFunctionConfiguration</code> request.',
  },
)

export type ImageConfigResponse = Static<typeof ImageConfigResponseSchema>

export const ArchitectureSchema = Type.Union([Type.Literal('x86_64'), Type.Literal('arm64')], {
  ref: 'Architecture',
})

export type Architecture = Static<typeof ArchitectureSchema>

export const ArchitecturesListSchema = Type.Array(ArchitectureSchema, {
  ref: 'ArchitecturesList',
  minItems: 1,
  maxItems: 1,
})

export type ArchitecturesList = Static<typeof ArchitecturesListSchema>

export const EphemeralStorageSizeSchema = Type.Integer({
  ref: 'EphemeralStorageSize',
  minimum: 512,
  maximum: 10240,
})

export type EphemeralStorageSize = Static<typeof EphemeralStorageSizeSchema>

export const EphemeralStorageSchema = Type.Object(
  {
    Size: Type.Intersect([
      EphemeralStorageSizeSchema,
      Type.Any({ description: "The size of the function's <code>/tmp</code> directory." }),
    ]),
  },
  {
    ref: 'EphemeralStorage',
    description:
      "The size of the function's <code>/tmp</code> directory in MB. The default value is 512, but it can be any whole number between 512 and 10,240 MB.",
  },
)

export type EphemeralStorage = Static<typeof EphemeralStorageSchema>

export const SnapStartApplyOnSchema = Type.Union(
  [Type.Literal('PublishedVersions'), Type.Literal('None')],
  { ref: 'SnapStartApplyOn' },
)

export type SnapStartApplyOn = Static<typeof SnapStartApplyOnSchema>

export const SnapStartOptimizationStatusSchema = Type.Union(
  [Type.Literal('On'), Type.Literal('Off')],
  { ref: 'SnapStartOptimizationStatus' },
)

export type SnapStartOptimizationStatus = Static<typeof SnapStartOptimizationStatusSchema>

export const SnapStartResponseSchema = Type.Object(
  {
    ApplyOn: Type.Optional(
      Type.Intersect([
        SnapStartApplyOnSchema,
        Type.Any({
          description:
            'When set to <code>PublishedVersions</code>, Lambda creates a snapshot of the execution environment when you publish a function version.',
        }),
      ]),
    ),
    OptimizationStatus: Type.Optional(
      Type.Intersect([
        SnapStartOptimizationStatusSchema,
        Type.Any({
          description:
            'When you provide a <a href="https://docs.aws.amazon.com/lambda/latest/dg/configuration-versions.html#versioning-versions-using">qualified Amazon Resource Name (ARN)</a>, this response element indicates whether SnapStart is activated for the specified function version.',
        }),
      ]),
    ),
  },
  {
    ref: 'SnapStartResponse',
    description:
      'The function\'s <a href="https://docs.aws.amazon.com/lambda/latest/dg/snapstart.html">SnapStart</a> setting.',
  },
)

export type SnapStartResponse = Static<typeof SnapStartResponseSchema>

export const RuntimeVersionArnSchema = Type.String({
  ref: 'RuntimeVersionArn',
  pattern: '^arn:(aws[a-zA-Z-]*):lambda:[a-z]{2}((-gov)|(-iso(b?)))?-[a-z]+-\\d{1}::runtime:.+$',
  minLength: 26,
  maxLength: 2048,
})

export type RuntimeVersionArn = Static<typeof RuntimeVersionArnSchema>

export const RuntimeVersionErrorSchema = Type.Object(
  {
    ErrorCode: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The error code.' })]),
    ),
    Message: Type.Optional(
      Type.Intersect([SensitiveStringSchema, Type.Any({ description: 'The error message.' })]),
    ),
  },
  {
    ref: 'RuntimeVersionError',
    description:
      'Any error returned when the runtime version information for the function could not be retrieved.',
  },
)

export type RuntimeVersionError = Static<typeof RuntimeVersionErrorSchema>

export const RuntimeVersionConfigSchema = Type.Object(
  {
    RuntimeVersionArn: Type.Optional(
      Type.Intersect([
        RuntimeVersionArnSchema,
        Type.Any({ description: 'The ARN of the runtime version you want the function to use.' }),
      ]),
    ),
    Error: Type.Optional(
      Type.Intersect([
        RuntimeVersionErrorSchema,
        Type.Any({
          description:
            'Error response when Lambda is unable to retrieve the runtime version for a function.',
        }),
      ]),
    ),
  },
  {
    ref: 'RuntimeVersionConfig',
    description: 'The ARN of the runtime and any errors that occured.',
  },
)

export type RuntimeVersionConfig = Static<typeof RuntimeVersionConfigSchema>

export const FunctionConfigurationSchema = Type.Object(
  {
    FunctionName: Type.Optional(
      Type.Intersect([
        NamespacedFunctionNameSchema,
        Type.Any({ description: 'The name of the function.' }),
      ]),
    ),
    FunctionArn: Type.Optional(
      Type.Intersect([
        NameSpacedFunctionArnSchema,
        Type.Any({ description: "The function's Amazon Resource Name (ARN)." }),
      ]),
    ),
    Runtime: Type.Optional(
      Type.Intersect([
        RuntimeSchema,
        Type.Any({
          description:
            '<p>The identifier of the function\'s <a href="https://docs.aws.amazon.com/lambda/latest/dg/lambda-runtimes.html">runtime</a>. Runtime is required if the deployment package is a .zip file archive.</p> <p>The following list includes deprecated runtimes. For more information, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/lambda-runtimes.html#runtime-support-policy">Runtime deprecation policy</a>.</p>',
        }),
      ]),
    ),
    Role: Type.Optional(
      Type.Intersect([RoleArnSchema, Type.Any({ description: "The function's execution role." })]),
    ),
    Handler: Type.Optional(
      Type.Intersect([
        HandlerSchema,
        Type.Any({ description: 'The function that Lambda calls to begin running your function.' }),
      ]),
    ),
    CodeSize: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({ description: "The size of the function's deployment package, in bytes." }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([DescriptionSchema, Type.Any({ description: "The function's description." })]),
    ),
    Timeout: Type.Optional(
      Type.Intersect([
        TimeoutSchema,
        Type.Any({
          description:
            'The amount of time in seconds that Lambda allows a function to run before stopping it.',
        }),
      ]),
    ),
    MemorySize: Type.Optional(
      Type.Intersect([
        MemorySizeSchema,
        Type.Any({ description: 'The amount of memory available to the function at runtime.' }),
      ]),
    ),
    LastModified: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'The date and time that the function was last updated, in <a href="https://www.w3.org/TR/NOTE-datetime">ISO-8601 format</a> (YYYY-MM-DDThh:mm:ss.sTZD).',
        }),
      ]),
    ),
    CodeSha256: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: "The SHA256 hash of the function's deployment package." }),
      ]),
    ),
    Version: Type.Optional(
      Type.Intersect([
        VersionSchema,
        Type.Any({ description: 'The version of the Lambda function.' }),
      ]),
    ),
    VpcConfig: Type.Optional(
      Type.Intersect([
        VpcConfigResponseSchema,
        Type.Any({ description: "The function's networking configuration." }),
      ]),
    ),
    DeadLetterConfig: Type.Optional(
      Type.Intersect([
        DeadLetterConfigSchema,
        Type.Any({ description: "The function's dead letter queue." }),
      ]),
    ),
    Environment: Type.Optional(
      Type.Intersect([
        EnvironmentResponseSchema,
        Type.Any({
          description:
            'The function\'s <a href="https://docs.aws.amazon.com/lambda/latest/dg/configuration-envvars.html">environment variables</a>. Omitted from CloudTrail logs.',
        }),
      ]),
    ),
    KMSKeyArn: Type.Optional(
      Type.Intersect([
        KMSKeyArnSchema,
        Type.Any({
          description:
            'The KMS key that\'s used to encrypt the function\'s <a href="https://docs.aws.amazon.com/lambda/latest/dg/configuration-envvars.html#configuration-envvars-encryption">environment variables</a>. When <a href="https://docs.aws.amazon.com/lambda/latest/dg/snapstart-security.html">Lambda SnapStart</a> is activated, this key is also used to encrypt the function\'s snapshot. This key is returned only if you\'ve configured a customer managed key.',
        }),
      ]),
    ),
    TracingConfig: Type.Optional(
      Type.Intersect([
        TracingConfigResponseSchema,
        Type.Any({ description: "The function's X-Ray tracing configuration." }),
      ]),
    ),
    MasterArn: Type.Optional(
      Type.Intersect([
        FunctionArnSchema,
        Type.Any({ description: 'For Lambda@Edge functions, the ARN of the main function.' }),
      ]),
    ),
    RevisionId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The latest updated revision of the function or alias.' }),
      ]),
    ),
    Layers: Type.Optional(
      Type.Intersect([
        LayersReferenceListSchema,
        Type.Any({
          description:
            'The function\'s <a href="https://docs.aws.amazon.com/lambda/latest/dg/configuration-layers.html">layers</a>.',
        }),
      ]),
    ),
    State: Type.Optional(
      Type.Intersect([
        StateSchema,
        Type.Any({
          description:
            'The current state of the function. When the state is <code>Inactive</code>, you can reactivate the function by invoking it.',
        }),
      ]),
    ),
    StateReason: Type.Optional(
      Type.Intersect([
        StateReasonSchema,
        Type.Any({ description: "The reason for the function's current state." }),
      ]),
    ),
    StateReasonCode: Type.Optional(
      Type.Intersect([
        StateReasonCodeSchema,
        Type.Any({
          description:
            "The reason code for the function's current state. When the code is <code>Creating</code>, you can't invoke or modify the function.",
        }),
      ]),
    ),
    LastUpdateStatus: Type.Optional(
      Type.Intersect([
        LastUpdateStatusSchema,
        Type.Any({
          description:
            'The status of the last update that was performed on the function. This is first set to <code>Successful</code> after function creation completes.',
        }),
      ]),
    ),
    LastUpdateStatusReason: Type.Optional(
      Type.Intersect([
        LastUpdateStatusReasonSchema,
        Type.Any({
          description: 'The reason for the last update that was performed on the function.',
        }),
      ]),
    ),
    LastUpdateStatusReasonCode: Type.Optional(
      Type.Intersect([
        LastUpdateStatusReasonCodeSchema,
        Type.Any({
          description: 'The reason code for the last update that was performed on the function.',
        }),
      ]),
    ),
    FileSystemConfigs: Type.Optional(
      Type.Intersect([
        FileSystemConfigListSchema,
        Type.Any({
          description:
            'Connection settings for an <a href="https://docs.aws.amazon.com/lambda/latest/dg/configuration-filesystem.html">Amazon EFS file system</a>.',
        }),
      ]),
    ),
    PackageType: Type.Optional(
      Type.Intersect([
        PackageTypeSchema,
        Type.Any({
          description:
            'The type of deployment package. Set to <code>Image</code> for container image and set <code>Zip</code> for .zip file archive.',
        }),
      ]),
    ),
    ImageConfigResponse: Type.Optional(
      Type.Intersect([
        ImageConfigResponseSchema,
        Type.Any({ description: "The function's image configuration values." }),
      ]),
    ),
    SigningProfileVersionArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({ description: 'The ARN of the signing profile version.' }),
      ]),
    ),
    SigningJobArn: Type.Optional(
      Type.Intersect([ArnSchema, Type.Any({ description: 'The ARN of the signing job.' })]),
    ),
    Architectures: Type.Optional(
      Type.Intersect([
        ArchitecturesListSchema,
        Type.Any({
          description:
            'The instruction set architecture that the function supports. Architecture is a string array with one of the valid values. The default architecture value is <code>x86_64</code>.',
        }),
      ]),
    ),
    EphemeralStorage: Type.Optional(
      Type.Intersect([
        EphemeralStorageSchema,
        Type.Any({
          description:
            'The size of the function’s <code>/tmp</code> directory in MB. The default value is 512, but it can be any whole number between 512 and 10,240 MB.',
        }),
      ]),
    ),
    SnapStart: Type.Optional(
      Type.Intersect([
        SnapStartResponseSchema,
        Type.Any({
          description:
            'Set <code>ApplyOn</code> to <code>PublishedVersions</code> to create a snapshot of the initialized execution environment when you publish a function version. For more information, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/snapstart.html">Improving startup performance with Lambda SnapStart</a>.',
        }),
      ]),
    ),
    RuntimeVersionConfig: Type.Optional(
      Type.Intersect([
        RuntimeVersionConfigSchema,
        Type.Any({ description: 'The ARN of the runtime and any errors that occured.' }),
      ]),
    ),
  },
  { ref: 'FunctionConfiguration', description: "Details about a function's configuration." },
)

export type FunctionConfiguration = Static<typeof FunctionConfigurationSchema>

export const BlobSchema = Type.String({ ref: 'Blob' })

export type Blob = Static<typeof BlobSchema>

export const S3BucketSchema = Type.String({
  ref: 'S3Bucket',
  pattern: '^[0-9A-Za-z\\.\\-_]*(?<!\\.)$',
  minLength: 3,
  maxLength: 63,
})

export type S3Bucket = Static<typeof S3BucketSchema>

export const S3KeySchema = Type.String({ ref: 'S3Key', minLength: 1, maxLength: 1024 })

export type S3Key = Static<typeof S3KeySchema>

export const S3ObjectVersionSchema = Type.String({
  ref: 'S3ObjectVersion',
  minLength: 1,
  maxLength: 1024,
})

export type S3ObjectVersion = Static<typeof S3ObjectVersionSchema>

export const TagValueSchema = Type.String({ ref: 'TagValue' })

export type TagValue = Static<typeof TagValueSchema>

export const CodeStorageExceededExceptionSchema = Type.Any({ ref: 'CodeStorageExceededException' })

export type CodeStorageExceededException = Static<typeof CodeStorageExceededExceptionSchema>

export const CodeVerificationFailedExceptionSchema = Type.Any({
  ref: 'CodeVerificationFailedException',
})

export type CodeVerificationFailedException = Static<typeof CodeVerificationFailedExceptionSchema>

export const InvalidCodeSignatureExceptionSchema = Type.Any({
  ref: 'InvalidCodeSignatureException',
})

export type InvalidCodeSignatureException = Static<typeof InvalidCodeSignatureExceptionSchema>

export const CodeSigningConfigNotFoundExceptionSchema = Type.Any({
  ref: 'CodeSigningConfigNotFoundException',
})

export type CodeSigningConfigNotFoundException = Static<
  typeof CodeSigningConfigNotFoundExceptionSchema
>

export const FunctionUrlSchema = Type.String({ ref: 'FunctionUrl', minLength: 40, maxLength: 100 })

export type FunctionUrl = Static<typeof FunctionUrlSchema>

export const FunctionUrlAuthTypeSchema = Type.Union(
  [Type.Literal('NONE'), Type.Literal('AWS_IAM')],
  { ref: 'FunctionUrlAuthType' },
)

export type FunctionUrlAuthType = Static<typeof FunctionUrlAuthTypeSchema>

export const AllowCredentialsSchema = Type.Boolean({ ref: 'AllowCredentials' })

export type AllowCredentials = Static<typeof AllowCredentialsSchema>

export const HeaderSchema = Type.String({ ref: 'Header', pattern: '.*', maxLength: 1024 })

export type Header = Static<typeof HeaderSchema>

export const HeadersListSchema = Type.Array(HeaderSchema, { ref: 'HeadersList', maxItems: 100 })

export type HeadersList = Static<typeof HeadersListSchema>

export const MethodSchema = Type.String({ ref: 'Method', pattern: '.*', maxLength: 6 })

export type Method = Static<typeof MethodSchema>

export const AllowMethodsListSchema = Type.Array(MethodSchema, {
  ref: 'AllowMethodsList',
  maxItems: 6,
})

export type AllowMethodsList = Static<typeof AllowMethodsListSchema>

export const OriginSchema = Type.String({
  ref: 'Origin',
  pattern: '.*',
  minLength: 1,
  maxLength: 253,
})

export type Origin = Static<typeof OriginSchema>

export const AllowOriginsListSchema = Type.Array(OriginSchema, {
  ref: 'AllowOriginsList',
  maxItems: 100,
})

export type AllowOriginsList = Static<typeof AllowOriginsListSchema>

export const MaxAgeSchema = Type.Integer({ ref: 'MaxAge', minimum: 0, maximum: 86400 })

export type MaxAge = Static<typeof MaxAgeSchema>

export const CorsSchema = Type.Object(
  {
    AllowCredentials: Type.Optional(
      Type.Intersect([
        AllowCredentialsSchema,
        Type.Any({
          description:
            'Whether to allow cookies or other credentials in requests to your function URL. The default is <code>false</code>.',
        }),
      ]),
    ),
    AllowHeaders: Type.Optional(
      Type.Intersect([
        HeadersListSchema,
        Type.Any({
          description:
            'The HTTP headers that origins can include in requests to your function URL. For example: <code>Date</code>, <code>Keep-Alive</code>, <code>X-Custom-Header</code>.',
        }),
      ]),
    ),
    AllowMethods: Type.Optional(
      Type.Intersect([
        AllowMethodsListSchema,
        Type.Any({
          description:
            'The HTTP methods that are allowed when calling your function URL. For example: <code>GET</code>, <code>POST</code>, <code>DELETE</code>, or the wildcard character (<code>*</code>).',
        }),
      ]),
    ),
    AllowOrigins: Type.Optional(
      Type.Intersect([
        AllowOriginsListSchema,
        Type.Any({
          description:
            '<p>The origins that can access your function URL. You can list any number of specific origins, separated by a comma. For example: <code>https://www.example.com</code>, <code>http://localhost:60905</code>.</p> <p>Alternatively, you can grant access to all origins using the wildcard character (<code>*</code>).</p>',
        }),
      ]),
    ),
    ExposeHeaders: Type.Optional(
      Type.Intersect([
        HeadersListSchema,
        Type.Any({
          description:
            'The HTTP headers in your function response that you want to expose to origins that call your function URL. For example: <code>Date</code>, <code>Keep-Alive</code>, <code>X-Custom-Header</code>.',
        }),
      ]),
    ),
    MaxAge: Type.Optional(
      Type.Intersect([
        MaxAgeSchema,
        Type.Any({
          description:
            "The maximum amount of time, in seconds, that web browsers can cache results of a preflight request. By default, this is set to <code>0</code>, which means that the browser doesn't cache results.",
        }),
      ]),
    ),
  },
  {
    ref: 'Cors',
    description:
      'The <a href="https://developer.mozilla.org/en-US/docs/Web/HTTP/CORS">cross-origin resource sharing (CORS)</a> settings for your Lambda function URL. Use CORS to grant access to your function URL from any origin. You can also use CORS to control access for specific HTTP headers and methods in requests to your function URL.',
  },
)

export type Cors = Static<typeof CorsSchema>

export const InvokeModeSchema = Type.Union(
  [Type.Literal('BUFFERED'), Type.Literal('RESPONSE_STREAM')],
  { ref: 'InvokeMode' },
)

export type InvokeMode = Static<typeof InvokeModeSchema>

export const CreateFunctionUrlConfigResponseSchema = Type.Object(
  {
    FunctionUrl: Type.Intersect([
      FunctionUrlSchema,
      Type.Any({ description: 'The HTTP URL endpoint for your function.' }),
    ]),
    FunctionArn: Type.Intersect([
      FunctionArnSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of your function.' }),
    ]),
    AuthType: Type.Intersect([
      FunctionUrlAuthTypeSchema,
      Type.Any({
        description:
          'The type of authentication that your function URL uses. Set to <code>AWS_IAM</code> if you want to restrict access to authenticated users only. Set to <code>NONE</code> if you want to bypass IAM authentication to create a public endpoint. For more information, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/urls-auth.html">Security and auth model for Lambda function URLs</a>.',
      }),
    ]),
    Cors: Type.Optional(
      Type.Intersect([
        CorsSchema,
        Type.Any({
          description:
            'The <a href="https://developer.mozilla.org/en-US/docs/Web/HTTP/CORS">cross-origin resource sharing (CORS)</a> settings for your function URL.',
        }),
      ]),
    ),
    CreationTime: Type.Intersect([
      TimestampSchema,
      Type.Any({
        description:
          'When the function URL was created, in <a href="https://www.w3.org/TR/NOTE-datetime">ISO-8601 format</a> (YYYY-MM-DDThh:mm:ss.sTZD).',
      }),
    ]),
    InvokeMode: Type.Optional(
      Type.Intersect([
        InvokeModeSchema,
        Type.Any({
          description:
            '<p>Use one of the following options:</p> <ul> <li> <p> <code>BUFFERED</code> – This is the default option. Lambda invokes your function using the <code>Invoke</code> API operation. Invocation results are available when the payload is complete. The maximum payload size is 6 MB.</p> </li> <li> <p> <code>RESPONSE_STREAM</code> – Your function streams payload results as they become available. Lambda invokes your function using the <code>InvokeWithResponseStream</code> API operation. The maximum response payload size is 20 MB, however, you can <a href="https://docs.aws.amazon.com/servicequotas/latest/userguide/request-quota-increase.html">request a quota increase</a>.</p> </li> </ul>',
        }),
      ]),
    ),
  },
  { ref: 'CreateFunctionUrlConfigResponse' },
)

export type CreateFunctionUrlConfigResponse = Static<typeof CreateFunctionUrlConfigResponseSchema>

export const DeleteCodeSigningConfigResponseSchema = Type.Object(
  {},
  { ref: 'DeleteCodeSigningConfigResponse' },
)

export type DeleteCodeSigningConfigResponse = Static<typeof DeleteCodeSigningConfigResponseSchema>

export const ResourceInUseExceptionSchema = Type.Any({ ref: 'ResourceInUseException' })

export type ResourceInUseException = Static<typeof ResourceInUseExceptionSchema>

export const IntegerSchema = Type.Integer({ ref: 'Integer' })

export type Integer = Static<typeof IntegerSchema>

export const UnreservedConcurrentExecutionsSchema = Type.Integer({
  ref: 'UnreservedConcurrentExecutions',
  minimum: 0,
})

export type UnreservedConcurrentExecutions = Static<typeof UnreservedConcurrentExecutionsSchema>

export const AccountLimitSchema = Type.Object(
  {
    TotalCodeSize: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({
          description:
            'The amount of storage space that you can use for all deployment packages and layer archives.',
        }),
      ]),
    ),
    CodeSizeUnzipped: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({
          description:
            "The maximum size of a function's deployment package and layers when they're extracted.",
        }),
      ]),
    ),
    CodeSizeZipped: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({
          description:
            "The maximum size of a deployment package when it's uploaded directly to Lambda. Use Amazon S3 for larger files.",
        }),
      ]),
    ),
    ConcurrentExecutions: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({ description: 'The maximum number of simultaneous function executions.' }),
      ]),
    ),
    UnreservedConcurrentExecutions: Type.Optional(
      Type.Intersect([
        UnreservedConcurrentExecutionsSchema,
        Type.Any({
          description:
            "The maximum number of simultaneous function executions, minus the capacity that's reserved for individual functions with <a>PutFunctionConcurrency</a>.",
        }),
      ]),
    ),
  },
  {
    ref: 'AccountLimit',
    description:
      'Limits that are related to concurrency and storage. All file and storage sizes are in bytes.',
  },
)

export type AccountLimit = Static<typeof AccountLimitSchema>

export const AccountUsageSchema = Type.Object(
  {
    TotalCodeSize: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({
          description:
            "The amount of storage space, in bytes, that's being used by deployment packages and layer archives.",
        }),
      ]),
    ),
    FunctionCount: Type.Optional(
      Type.Intersect([LongSchema, Type.Any({ description: 'The number of Lambda functions.' })]),
    ),
  },
  { ref: 'AccountUsage', description: 'The number of functions and amount of storage in use.' },
)

export type AccountUsage = Static<typeof AccountUsageSchema>

export const GetAccountSettingsResponseSchema = Type.Object(
  {
    AccountLimit: Type.Optional(
      Type.Intersect([
        AccountLimitSchema,
        Type.Any({ description: 'Limits that are related to concurrency and code storage.' }),
      ]),
    ),
    AccountUsage: Type.Optional(
      Type.Intersect([
        AccountUsageSchema,
        Type.Any({ description: 'The number of functions and amount of storage in use.' }),
      ]),
    ),
  },
  { ref: 'GetAccountSettingsResponse' },
)

export type GetAccountSettingsResponse = Static<typeof GetAccountSettingsResponseSchema>

export const GetCodeSigningConfigResponseSchema = Type.Object(
  {
    CodeSigningConfig: Type.Intersect([
      CodeSigningConfigSchema,
      Type.Any({ description: 'The code signing configuration' }),
    ]),
  },
  { ref: 'GetCodeSigningConfigResponse' },
)

export type GetCodeSigningConfigResponse = Static<typeof GetCodeSigningConfigResponseSchema>

export const FunctionCodeLocationSchema = Type.Object(
  {
    RepositoryType: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: "The service that's hosting the file." }),
      ]),
    ),
    Location: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'A presigned URL that you can use to download the deployment package.',
        }),
      ]),
    ),
    ImageUri: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'URI of a container image in the Amazon ECR registry.' }),
      ]),
    ),
    ResolvedImageUri: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The resolved URI for the image.' })]),
    ),
  },
  { ref: 'FunctionCodeLocation', description: "Details about a function's deployment package." },
)

export type FunctionCodeLocation = Static<typeof FunctionCodeLocationSchema>

export const TagsSchema = Type.Record(Type.String(), TagValueSchema, { ref: 'Tags' })

export type Tags = Static<typeof TagsSchema>

export const ReservedConcurrentExecutionsSchema = Type.Integer({
  ref: 'ReservedConcurrentExecutions',
  minimum: 0,
})

export type ReservedConcurrentExecutions = Static<typeof ReservedConcurrentExecutionsSchema>

export const ConcurrencySchema = Type.Object(
  {
    ReservedConcurrentExecutions: Type.Optional(
      Type.Intersect([
        ReservedConcurrentExecutionsSchema,
        Type.Any({
          description:
            'The number of concurrent executions that are reserved for this function. For more information, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/configuration-concurrency.html">Managing Lambda reserved concurrency</a>.',
        }),
      ]),
    ),
  },
  { ref: 'Concurrency' },
)

export type Concurrency = Static<typeof ConcurrencySchema>

export const GetFunctionResponseSchema = Type.Object(
  {
    Configuration: Type.Optional(
      Type.Intersect([
        FunctionConfigurationSchema,
        Type.Any({ description: 'The configuration of the function or version.' }),
      ]),
    ),
    Code: Type.Optional(
      Type.Intersect([
        FunctionCodeLocationSchema,
        Type.Any({ description: 'The deployment package of the function or version.' }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagsSchema,
        Type.Any({
          description:
            'The function\'s <a href="https://docs.aws.amazon.com/lambda/latest/dg/tagging.html">tags</a>.',
        }),
      ]),
    ),
    Concurrency: Type.Optional(
      Type.Intersect([
        ConcurrencySchema,
        Type.Any({
          description:
            'The function\'s <a href="https://docs.aws.amazon.com/lambda/latest/dg/concurrent-executions.html">reserved concurrency</a>.',
        }),
      ]),
    ),
  },
  { ref: 'GetFunctionResponse' },
)

export type GetFunctionResponse = Static<typeof GetFunctionResponseSchema>

export const FunctionNameSchema = Type.String({
  ref: 'FunctionName',
  pattern:
    '(arn:(aws[a-zA-Z-]*)?:lambda:)?([a-z]{2}(-gov)?-[a-z]+-\\d{1}:)?(\\d{12}:)?(function:)?([a-zA-Z0-9-_]+)(:(\\$LATEST|[a-zA-Z0-9-_]+))?',
  minLength: 1,
  maxLength: 140,
})

export type FunctionName = Static<typeof FunctionNameSchema>

export const GetFunctionCodeSigningConfigResponseSchema = Type.Object(
  {
    CodeSigningConfigArn: Type.Intersect([
      CodeSigningConfigArnSchema,
      Type.Any({
        description: 'The The Amazon Resource Name (ARN) of the code signing configuration.',
      }),
    ]),
    FunctionName: Type.Intersect([
      FunctionNameSchema,
      Type.Any({
        description:
          '<p>The name of the Lambda function.</p> <p class="title"> <b>Name formats</b> </p> <ul> <li> <p> <b>Function name</b> - <code>MyFunction</code>.</p> </li> <li> <p> <b>Function ARN</b> - <code>arn:aws:lambda:us-west-2:123456789012:function:MyFunction</code>.</p> </li> <li> <p> <b>Partial ARN</b> - <code>123456789012:function:MyFunction</code>.</p> </li> </ul> <p>The length constraint applies only to the full ARN. If you specify only the function name, it is limited to 64 characters in length.</p>',
      }),
    ]),
  },
  { ref: 'GetFunctionCodeSigningConfigResponse' },
)

export type GetFunctionCodeSigningConfigResponse = Static<
  typeof GetFunctionCodeSigningConfigResponseSchema
>

export const GetFunctionConcurrencyResponseSchema = Type.Object(
  {
    ReservedConcurrentExecutions: Type.Optional(
      Type.Intersect([
        ReservedConcurrentExecutionsSchema,
        Type.Any({
          description: 'The number of simultaneous executions that are reserved for the function.',
        }),
      ]),
    ),
  },
  { ref: 'GetFunctionConcurrencyResponse' },
)

export type GetFunctionConcurrencyResponse = Static<typeof GetFunctionConcurrencyResponseSchema>

export const MaximumRetryAttemptsSchema = Type.Integer({
  ref: 'MaximumRetryAttempts',
  minimum: 0,
  maximum: 2,
})

export type MaximumRetryAttempts = Static<typeof MaximumRetryAttemptsSchema>

export const MaximumEventAgeInSecondsSchema = Type.Integer({
  ref: 'MaximumEventAgeInSeconds',
  minimum: 60,
  maximum: 21600,
})

export type MaximumEventAgeInSeconds = Static<typeof MaximumEventAgeInSecondsSchema>

export const FunctionEventInvokeConfigSchema = Type.Object(
  {
    LastModified: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({ description: 'The date and time that the configuration was last updated.' }),
      ]),
    ),
    FunctionArn: Type.Optional(
      Type.Intersect([
        FunctionArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the function.' }),
      ]),
    ),
    MaximumRetryAttempts: Type.Optional(
      Type.Intersect([
        MaximumRetryAttemptsSchema,
        Type.Any({
          description: 'The maximum number of times to retry when the function returns an error.',
        }),
      ]),
    ),
    MaximumEventAgeInSeconds: Type.Optional(
      Type.Intersect([
        MaximumEventAgeInSecondsSchema,
        Type.Any({
          description:
            'The maximum age of a request that Lambda sends to a function for processing.',
        }),
      ]),
    ),
    DestinationConfig: Type.Optional(
      Type.Intersect([
        DestinationConfigSchema,
        Type.Any({
          description:
            '<p>A destination for events after they have been sent to a function for processing.</p> <p class="title"> <b>Destinations</b> </p> <ul> <li> <p> <b>Function</b> - The Amazon Resource Name (ARN) of a Lambda function.</p> </li> <li> <p> <b>Queue</b> - The ARN of a standard SQS queue.</p> </li> <li> <p> <b>Topic</b> - The ARN of a standard SNS topic.</p> </li> <li> <p> <b>Event Bus</b> - The ARN of an Amazon EventBridge event bus.</p> </li> </ul>',
        }),
      ]),
    ),
  },
  { ref: 'FunctionEventInvokeConfig' },
)

export type FunctionEventInvokeConfig = Static<typeof FunctionEventInvokeConfigSchema>

export const GetFunctionUrlConfigResponseSchema = Type.Object(
  {
    FunctionUrl: Type.Intersect([
      FunctionUrlSchema,
      Type.Any({ description: 'The HTTP URL endpoint for your function.' }),
    ]),
    FunctionArn: Type.Intersect([
      FunctionArnSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of your function.' }),
    ]),
    AuthType: Type.Intersect([
      FunctionUrlAuthTypeSchema,
      Type.Any({
        description:
          'The type of authentication that your function URL uses. Set to <code>AWS_IAM</code> if you want to restrict access to authenticated users only. Set to <code>NONE</code> if you want to bypass IAM authentication to create a public endpoint. For more information, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/urls-auth.html">Security and auth model for Lambda function URLs</a>.',
      }),
    ]),
    Cors: Type.Optional(
      Type.Intersect([
        CorsSchema,
        Type.Any({
          description:
            'The <a href="https://developer.mozilla.org/en-US/docs/Web/HTTP/CORS">cross-origin resource sharing (CORS)</a> settings for your function URL.',
        }),
      ]),
    ),
    CreationTime: Type.Intersect([
      TimestampSchema,
      Type.Any({
        description:
          'When the function URL was created, in <a href="https://www.w3.org/TR/NOTE-datetime">ISO-8601 format</a> (YYYY-MM-DDThh:mm:ss.sTZD).',
      }),
    ]),
    LastModifiedTime: Type.Intersect([
      TimestampSchema,
      Type.Any({
        description:
          'When the function URL configuration was last updated, in <a href="https://www.w3.org/TR/NOTE-datetime">ISO-8601 format</a> (YYYY-MM-DDThh:mm:ss.sTZD).',
      }),
    ]),
    InvokeMode: Type.Optional(
      Type.Intersect([
        InvokeModeSchema,
        Type.Any({
          description:
            '<p>Use one of the following options:</p> <ul> <li> <p> <code>BUFFERED</code> – This is the default option. Lambda invokes your function using the <code>Invoke</code> API operation. Invocation results are available when the payload is complete. The maximum payload size is 6 MB.</p> </li> <li> <p> <code>RESPONSE_STREAM</code> – Your function streams payload results as they become available. Lambda invokes your function using the <code>InvokeWithResponseStream</code> API operation. The maximum response payload size is 20 MB, however, you can <a href="https://docs.aws.amazon.com/servicequotas/latest/userguide/request-quota-increase.html">request a quota increase</a>.</p> </li> </ul>',
        }),
      ]),
    ),
  },
  { ref: 'GetFunctionUrlConfigResponse' },
)

export type GetFunctionUrlConfigResponse = Static<typeof GetFunctionUrlConfigResponseSchema>

export const LayerVersionContentOutputSchema = Type.Object(
  {
    Location: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'A link to the layer archive in Amazon S3 that is valid for 10 minutes.',
        }),
      ]),
    ),
    CodeSha256: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The SHA-256 hash of the layer archive.' }),
      ]),
    ),
    CodeSize: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({ description: 'The size of the layer archive in bytes.' }),
      ]),
    ),
    SigningProfileVersionArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) for a signing profile version.' }),
      ]),
    ),
    SigningJobArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of a signing job.' }),
      ]),
    ),
  },
  {
    ref: 'LayerVersionContentOutput',
    description:
      'Details about a version of an <a href="https://docs.aws.amazon.com/lambda/latest/dg/configuration-layers.html">Lambda layer</a>.',
  },
)

export type LayerVersionContentOutput = Static<typeof LayerVersionContentOutputSchema>

export const LayerArnSchema = Type.String({
  ref: 'LayerArn',
  pattern: 'arn:[a-zA-Z0-9-]+:lambda:[a-zA-Z0-9-]+:\\d{12}:layer:[a-zA-Z0-9-_]+',
  minLength: 1,
  maxLength: 140,
})

export type LayerArn = Static<typeof LayerArnSchema>

export const LayerVersionNumberSchema = Type.Integer({ ref: 'LayerVersionNumber' })

export type LayerVersionNumber = Static<typeof LayerVersionNumberSchema>

export const CompatibleRuntimesSchema = Type.Array(RuntimeSchema, {
  ref: 'CompatibleRuntimes',
  maxItems: 15,
})

export type CompatibleRuntimes = Static<typeof CompatibleRuntimesSchema>

export const LicenseInfoSchema = Type.String({ ref: 'LicenseInfo', maxLength: 512 })

export type LicenseInfo = Static<typeof LicenseInfoSchema>

export const CompatibleArchitecturesSchema = Type.Array(ArchitectureSchema, {
  ref: 'CompatibleArchitectures',
  maxItems: 2,
})

export type CompatibleArchitectures = Static<typeof CompatibleArchitecturesSchema>

export const GetLayerVersionResponseSchema = Type.Object(
  {
    Content: Type.Optional(
      Type.Intersect([
        LayerVersionContentOutputSchema,
        Type.Any({ description: 'Details about the layer version.' }),
      ]),
    ),
    LayerArn: Type.Optional(
      Type.Intersect([LayerArnSchema, Type.Any({ description: 'The ARN of the layer.' })]),
    ),
    LayerVersionArn: Type.Optional(
      Type.Intersect([
        LayerVersionArnSchema,
        Type.Any({ description: 'The ARN of the layer version.' }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({ description: 'The description of the version.' }),
      ]),
    ),
    CreatedDate: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'The date that the layer version was created, in <a href="https://www.w3.org/TR/NOTE-datetime">ISO-8601 format</a> (YYYY-MM-DDThh:mm:ss.sTZD).',
        }),
      ]),
    ),
    Version: Type.Optional(
      Type.Intersect([LayerVersionNumberSchema, Type.Any({ description: 'The version number.' })]),
    ),
    CompatibleRuntimes: Type.Optional(
      Type.Intersect([
        CompatibleRuntimesSchema,
        Type.Any({
          description:
            '<p>The layer\'s compatible runtimes.</p> <p>The following list includes deprecated runtimes. For more information, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/lambda-runtimes.html#runtime-support-policy">Runtime deprecation policy</a>.</p>',
        }),
      ]),
    ),
    LicenseInfo: Type.Optional(
      Type.Intersect([
        LicenseInfoSchema,
        Type.Any({ description: "The layer's software license." }),
      ]),
    ),
    CompatibleArchitectures: Type.Optional(
      Type.Intersect([
        CompatibleArchitecturesSchema,
        Type.Any({
          description:
            'A list of compatible <a href="https://docs.aws.amazon.com/lambda/latest/dg/foundation-arch.html">instruction set architectures</a>.',
        }),
      ]),
    ),
  },
  { ref: 'GetLayerVersionResponse' },
)

export type GetLayerVersionResponse = Static<typeof GetLayerVersionResponseSchema>

export const GetLayerVersionPolicyResponseSchema = Type.Object(
  {
    Policy: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The policy document.' })]),
    ),
    RevisionId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'A unique identifier for the current revision of the policy.' }),
      ]),
    ),
  },
  { ref: 'GetLayerVersionPolicyResponse' },
)

export type GetLayerVersionPolicyResponse = Static<typeof GetLayerVersionPolicyResponseSchema>

export const GetPolicyResponseSchema = Type.Object(
  {
    Policy: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The resource-based policy.' })]),
    ),
    RevisionId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'A unique identifier for the current revision of the policy.' }),
      ]),
    ),
  },
  { ref: 'GetPolicyResponse' },
)

export type GetPolicyResponse = Static<typeof GetPolicyResponseSchema>

export const PositiveIntegerSchema = Type.Integer({ ref: 'PositiveInteger', minimum: 1 })

export type PositiveInteger = Static<typeof PositiveIntegerSchema>

export const NonNegativeIntegerSchema = Type.Integer({ ref: 'NonNegativeInteger', minimum: 0 })

export type NonNegativeInteger = Static<typeof NonNegativeIntegerSchema>

export const ProvisionedConcurrencyStatusEnumSchema = Type.Union(
  [Type.Literal('IN_PROGRESS'), Type.Literal('READY'), Type.Literal('FAILED')],
  { ref: 'ProvisionedConcurrencyStatusEnum' },
)

export type ProvisionedConcurrencyStatusEnum = Static<typeof ProvisionedConcurrencyStatusEnumSchema>

export const GetProvisionedConcurrencyConfigResponseSchema = Type.Object(
  {
    RequestedProvisionedConcurrentExecutions: Type.Optional(
      Type.Intersect([
        PositiveIntegerSchema,
        Type.Any({ description: 'The amount of provisioned concurrency requested.' }),
      ]),
    ),
    AvailableProvisionedConcurrentExecutions: Type.Optional(
      Type.Intersect([
        NonNegativeIntegerSchema,
        Type.Any({ description: 'The amount of provisioned concurrency available.' }),
      ]),
    ),
    AllocatedProvisionedConcurrentExecutions: Type.Optional(
      Type.Intersect([
        NonNegativeIntegerSchema,
        Type.Any({
          description:
            'The amount of provisioned concurrency allocated. When a weighted alias is used during linear and canary deployments, this value fluctuates depending on the amount of concurrency that is provisioned for the function versions.',
        }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        ProvisionedConcurrencyStatusEnumSchema,
        Type.Any({ description: 'The status of the allocation process.' }),
      ]),
    ),
    StatusReason: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'For failed allocations, the reason that provisioned concurrency could not be allocated.',
        }),
      ]),
    ),
    LastModified: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'The date and time that a user last updated the configuration, in <a href="https://www.iso.org/iso-8601-date-and-time-format.html">ISO 8601 format</a>.',
        }),
      ]),
    ),
  },
  { ref: 'GetProvisionedConcurrencyConfigResponse' },
)

export type GetProvisionedConcurrencyConfigResponse = Static<
  typeof GetProvisionedConcurrencyConfigResponseSchema
>

export const ProvisionedConcurrencyConfigNotFoundExceptionSchema = Type.Any({
  ref: 'ProvisionedConcurrencyConfigNotFoundException',
})

export type ProvisionedConcurrencyConfigNotFoundException = Static<
  typeof ProvisionedConcurrencyConfigNotFoundExceptionSchema
>

export const UpdateRuntimeOnSchema = Type.Union(
  [Type.Literal('Auto'), Type.Literal('Manual'), Type.Literal('FunctionUpdate')],
  { ref: 'UpdateRuntimeOn' },
)

export type UpdateRuntimeOn = Static<typeof UpdateRuntimeOnSchema>

export const GetRuntimeManagementConfigResponseSchema = Type.Object(
  {
    UpdateRuntimeOn: Type.Optional(
      Type.Intersect([
        UpdateRuntimeOnSchema,
        Type.Any({ description: 'The current runtime update mode of the function.' }),
      ]),
    ),
    RuntimeVersionArn: Type.Optional(
      Type.Intersect([
        RuntimeVersionArnSchema,
        Type.Any({
          description:
            'The ARN of the runtime the function is configured to use. If the runtime update mode is <b>Manual</b>, the ARN is returned, otherwise <code>null</code> is returned.',
        }),
      ]),
    ),
    FunctionArn: Type.Optional(
      Type.Intersect([
        NameSpacedFunctionArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of your function.' }),
      ]),
    ),
  },
  { ref: 'GetRuntimeManagementConfigResponse' },
)

export type GetRuntimeManagementConfigResponse = Static<
  typeof GetRuntimeManagementConfigResponseSchema
>

export const InvocationResponseSchema = Type.Object(
  {
    StatusCode: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            'The HTTP status code is in the 200 range for a successful request. For the <code>RequestResponse</code> invocation type, this status code is 200. For the <code>Event</code> invocation type, this status code is 202. For the <code>DryRun</code> invocation type, the status code is 204.',
        }),
      ]),
    ),
    Payload: Type.Optional(
      Type.Intersect([
        BlobSchema,
        Type.Any({ description: 'The response from the function, or an error object.' }),
      ]),
    ),
  },
  { ref: 'InvocationResponse' },
)

export type InvocationResponse = Static<typeof InvocationResponseSchema>

export const InvalidRequestContentExceptionSchema = Type.Any({
  ref: 'InvalidRequestContentException',
})

export type InvalidRequestContentException = Static<typeof InvalidRequestContentExceptionSchema>

export const RequestTooLargeExceptionSchema = Type.Any({ ref: 'RequestTooLargeException' })

export type RequestTooLargeException = Static<typeof RequestTooLargeExceptionSchema>

export const UnsupportedMediaTypeExceptionSchema = Type.Any({
  ref: 'UnsupportedMediaTypeException',
})

export type UnsupportedMediaTypeException = Static<typeof UnsupportedMediaTypeExceptionSchema>

export const EC2UnexpectedExceptionSchema = Type.Any({ ref: 'EC2UnexpectedException' })

export type EC2UnexpectedException = Static<typeof EC2UnexpectedExceptionSchema>

export const SubnetIPAddressLimitReachedExceptionSchema = Type.Any({
  ref: 'SubnetIPAddressLimitReachedException',
})

export type SubnetIPAddressLimitReachedException = Static<
  typeof SubnetIPAddressLimitReachedExceptionSchema
>

export const ENILimitReachedExceptionSchema = Type.Any({ ref: 'ENILimitReachedException' })

export type ENILimitReachedException = Static<typeof ENILimitReachedExceptionSchema>

export const EFSMountConnectivityExceptionSchema = Type.Any({
  ref: 'EFSMountConnectivityException',
})

export type EFSMountConnectivityException = Static<typeof EFSMountConnectivityExceptionSchema>

export const EFSMountFailureExceptionSchema = Type.Any({ ref: 'EFSMountFailureException' })

export type EFSMountFailureException = Static<typeof EFSMountFailureExceptionSchema>

export const EFSMountTimeoutExceptionSchema = Type.Any({ ref: 'EFSMountTimeoutException' })

export type EFSMountTimeoutException = Static<typeof EFSMountTimeoutExceptionSchema>

export const EFSIOExceptionSchema = Type.Any({ ref: 'EFSIOException' })

export type EFSIOException = Static<typeof EFSIOExceptionSchema>

export const SnapStartExceptionSchema = Type.Any({ ref: 'SnapStartException' })

export type SnapStartException = Static<typeof SnapStartExceptionSchema>

export const SnapStartTimeoutExceptionSchema = Type.Any({ ref: 'SnapStartTimeoutException' })

export type SnapStartTimeoutException = Static<typeof SnapStartTimeoutExceptionSchema>

export const SnapStartNotReadyExceptionSchema = Type.Any({ ref: 'SnapStartNotReadyException' })

export type SnapStartNotReadyException = Static<typeof SnapStartNotReadyExceptionSchema>

export const EC2ThrottledExceptionSchema = Type.Any({ ref: 'EC2ThrottledException' })

export type EC2ThrottledException = Static<typeof EC2ThrottledExceptionSchema>

export const EC2AccessDeniedExceptionSchema = Type.Any({ ref: 'EC2AccessDeniedException' })

export type EC2AccessDeniedException = Static<typeof EC2AccessDeniedExceptionSchema>

export const InvalidSubnetIDExceptionSchema = Type.Any({ ref: 'InvalidSubnetIDException' })

export type InvalidSubnetIDException = Static<typeof InvalidSubnetIDExceptionSchema>

export const InvalidSecurityGroupIDExceptionSchema = Type.Any({
  ref: 'InvalidSecurityGroupIDException',
})

export type InvalidSecurityGroupIDException = Static<typeof InvalidSecurityGroupIDExceptionSchema>

export const InvalidZipFileExceptionSchema = Type.Any({ ref: 'InvalidZipFileException' })

export type InvalidZipFileException = Static<typeof InvalidZipFileExceptionSchema>

export const KMSDisabledExceptionSchema = Type.Any({ ref: 'KMSDisabledException' })

export type KMSDisabledException = Static<typeof KMSDisabledExceptionSchema>

export const KMSInvalidStateExceptionSchema = Type.Any({ ref: 'KMSInvalidStateException' })

export type KMSInvalidStateException = Static<typeof KMSInvalidStateExceptionSchema>

export const KMSAccessDeniedExceptionSchema = Type.Any({ ref: 'KMSAccessDeniedException' })

export type KMSAccessDeniedException = Static<typeof KMSAccessDeniedExceptionSchema>

export const KMSNotFoundExceptionSchema = Type.Any({ ref: 'KMSNotFoundException' })

export type KMSNotFoundException = Static<typeof KMSNotFoundExceptionSchema>

export const InvalidRuntimeExceptionSchema = Type.Any({ ref: 'InvalidRuntimeException' })

export type InvalidRuntimeException = Static<typeof InvalidRuntimeExceptionSchema>

export const ResourceNotReadyExceptionSchema = Type.Any({ ref: 'ResourceNotReadyException' })

export type ResourceNotReadyException = Static<typeof ResourceNotReadyExceptionSchema>

export const RecursiveInvocationExceptionSchema = Type.Any({ ref: 'RecursiveInvocationException' })

export type RecursiveInvocationException = Static<typeof RecursiveInvocationExceptionSchema>

export const HttpStatusSchema = Type.Integer({ ref: 'HttpStatus' })

export type HttpStatus = Static<typeof HttpStatusSchema>

export const InvokeAsyncResponseSchema = Type.Object(
  {
    Status: Type.Optional(
      Type.Intersect([HttpStatusSchema, Type.Any({ description: 'The status code.' })]),
    ),
  },
  {
    ref: 'InvokeAsyncResponse',
    description:
      'A success response (<code>202 Accepted</code>) indicates that the request is queued for invocation.',
    deprecated: true,
  },
)

export type InvokeAsyncResponse = Static<typeof InvokeAsyncResponseSchema>

export const InvokeResponseStreamUpdateSchema = Type.Object(
  {
    Payload: Type.Optional(
      Type.Intersect([
        BlobSchema,
        Type.Any({ description: 'Data returned by your Lambda function.' }),
      ]),
    ),
  },
  { ref: 'InvokeResponseStreamUpdate', description: 'A chunk of the streamed response payload.' },
)

export type InvokeResponseStreamUpdate = Static<typeof InvokeResponseStreamUpdateSchema>

export const InvokeWithResponseStreamCompleteEventSchema = Type.Object(
  {
    ErrorCode: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'An error code.' })]),
    ),
    ErrorDetails: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The details of any returned error.' }),
      ]),
    ),
    LogResult: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The last 4 KB of the execution log, which is base64-encoded.' }),
      ]),
    ),
  },
  {
    ref: 'InvokeWithResponseStreamCompleteEvent',
    description: 'A response confirming that the event stream is complete.',
  },
)

export type InvokeWithResponseStreamCompleteEvent = Static<
  typeof InvokeWithResponseStreamCompleteEventSchema
>

export const InvokeWithResponseStreamResponseEventSchema = Type.Object(
  {
    PayloadChunk: Type.Optional(
      Type.Intersect([
        InvokeResponseStreamUpdateSchema,
        Type.Any({ description: 'A chunk of the streamed response payload.' }),
      ]),
    ),
    InvokeComplete: Type.Optional(
      Type.Intersect([
        InvokeWithResponseStreamCompleteEventSchema,
        Type.Any({
          description:
            "An object that's returned when the stream has ended and all the payload chunks have been returned.",
        }),
      ]),
    ),
  },
  {
    ref: 'InvokeWithResponseStreamResponseEvent',
    description:
      'An object that includes a chunk of the response payload. When the stream has ended, Lambda includes a <code>InvokeComplete</code> object.',
  },
)

export type InvokeWithResponseStreamResponseEvent = Static<
  typeof InvokeWithResponseStreamResponseEventSchema
>

export const InvokeWithResponseStreamResponseSchema = Type.Object(
  {
    StatusCode: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            'For a successful request, the HTTP status code is in the 200 range. For the <code>RequestResponse</code> invocation type, this status code is 200. For the <code>DryRun</code> invocation type, this status code is 204.',
        }),
      ]),
    ),
    EventStream: Type.Optional(
      Type.Intersect([
        InvokeWithResponseStreamResponseEventSchema,
        Type.Any({ description: 'The stream of response payloads.' }),
      ]),
    ),
  },
  { ref: 'InvokeWithResponseStreamResponse' },
)

export type InvokeWithResponseStreamResponse = Static<typeof InvokeWithResponseStreamResponseSchema>

export const AliasListSchema = Type.Array(AliasConfigurationSchema, { ref: 'AliasList' })

export type AliasList = Static<typeof AliasListSchema>

export const ListAliasesResponseSchema = Type.Object(
  {
    NextMarker: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: "The pagination token that's included if more results are available.",
        }),
      ]),
    ),
    Aliases: Type.Optional(
      Type.Intersect([AliasListSchema, Type.Any({ description: 'A list of aliases.' })]),
    ),
  },
  { ref: 'ListAliasesResponse' },
)

export type ListAliasesResponse = Static<typeof ListAliasesResponseSchema>

export const CodeSigningConfigListSchema = Type.Array(CodeSigningConfigSchema, {
  ref: 'CodeSigningConfigList',
})

export type CodeSigningConfigList = Static<typeof CodeSigningConfigListSchema>

export const ListCodeSigningConfigsResponseSchema = Type.Object(
  {
    NextMarker: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: "The pagination token that's included if more results are available.",
        }),
      ]),
    ),
    CodeSigningConfigs: Type.Optional(
      Type.Intersect([
        CodeSigningConfigListSchema,
        Type.Any({ description: 'The code signing configurations' }),
      ]),
    ),
  },
  { ref: 'ListCodeSigningConfigsResponse' },
)

export type ListCodeSigningConfigsResponse = Static<typeof ListCodeSigningConfigsResponseSchema>

export const EventSourceMappingsListSchema = Type.Array(EventSourceMappingConfigurationSchema, {
  ref: 'EventSourceMappingsList',
})

export type EventSourceMappingsList = Static<typeof EventSourceMappingsListSchema>

export const ListEventSourceMappingsResponseSchema = Type.Object(
  {
    NextMarker: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "A pagination token that's returned when the response doesn't contain all event source mappings.",
        }),
      ]),
    ),
    EventSourceMappings: Type.Optional(
      Type.Intersect([
        EventSourceMappingsListSchema,
        Type.Any({ description: 'A list of event source mappings.' }),
      ]),
    ),
  },
  { ref: 'ListEventSourceMappingsResponse' },
)

export type ListEventSourceMappingsResponse = Static<typeof ListEventSourceMappingsResponseSchema>

export const FunctionEventInvokeConfigListSchema = Type.Array(FunctionEventInvokeConfigSchema, {
  ref: 'FunctionEventInvokeConfigList',
})

export type FunctionEventInvokeConfigList = Static<typeof FunctionEventInvokeConfigListSchema>

export const ListFunctionEventInvokeConfigsResponseSchema = Type.Object(
  {
    FunctionEventInvokeConfigs: Type.Optional(
      Type.Intersect([
        FunctionEventInvokeConfigListSchema,
        Type.Any({ description: 'A list of configurations.' }),
      ]),
    ),
    NextMarker: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: "The pagination token that's included if more results are available.",
        }),
      ]),
    ),
  },
  { ref: 'ListFunctionEventInvokeConfigsResponse' },
)

export type ListFunctionEventInvokeConfigsResponse = Static<
  typeof ListFunctionEventInvokeConfigsResponseSchema
>

export const FunctionUrlConfigSchema = Type.Object(
  {
    FunctionUrl: Type.Intersect([
      FunctionUrlSchema,
      Type.Any({ description: 'The HTTP URL endpoint for your function.' }),
    ]),
    FunctionArn: Type.Intersect([
      FunctionArnSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of your function.' }),
    ]),
    CreationTime: Type.Intersect([
      TimestampSchema,
      Type.Any({
        description:
          'When the function URL was created, in <a href="https://www.w3.org/TR/NOTE-datetime">ISO-8601 format</a> (YYYY-MM-DDThh:mm:ss.sTZD).',
      }),
    ]),
    LastModifiedTime: Type.Intersect([
      TimestampSchema,
      Type.Any({
        description:
          'When the function URL configuration was last updated, in <a href="https://www.w3.org/TR/NOTE-datetime">ISO-8601 format</a> (YYYY-MM-DDThh:mm:ss.sTZD).',
      }),
    ]),
    Cors: Type.Optional(
      Type.Intersect([
        CorsSchema,
        Type.Any({
          description:
            'The <a href="https://developer.mozilla.org/en-US/docs/Web/HTTP/CORS">cross-origin resource sharing (CORS)</a> settings for your function URL.',
        }),
      ]),
    ),
    AuthType: Type.Intersect([
      FunctionUrlAuthTypeSchema,
      Type.Any({
        description:
          'The type of authentication that your function URL uses. Set to <code>AWS_IAM</code> if you want to restrict access to authenticated users only. Set to <code>NONE</code> if you want to bypass IAM authentication to create a public endpoint. For more information, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/urls-auth.html">Security and auth model for Lambda function URLs</a>.',
      }),
    ]),
    InvokeMode: Type.Optional(
      Type.Intersect([
        InvokeModeSchema,
        Type.Any({
          description:
            '<p>Use one of the following options:</p> <ul> <li> <p> <code>BUFFERED</code> – This is the default option. Lambda invokes your function using the <code>Invoke</code> API operation. Invocation results are available when the payload is complete. The maximum payload size is 6 MB.</p> </li> <li> <p> <code>RESPONSE_STREAM</code> – Your function streams payload results as they become available. Lambda invokes your function using the <code>InvokeWithResponseStream</code> API operation. The maximum response payload size is 20 MB, however, you can <a href="https://docs.aws.amazon.com/servicequotas/latest/userguide/request-quota-increase.html">request a quota increase</a>.</p> </li> </ul>',
        }),
      ]),
    ),
  },
  { ref: 'FunctionUrlConfig', description: 'Details about a Lambda function URL.' },
)

export type FunctionUrlConfig = Static<typeof FunctionUrlConfigSchema>

export const FunctionUrlConfigListSchema = Type.Array(FunctionUrlConfigSchema, {
  ref: 'FunctionUrlConfigList',
})

export type FunctionUrlConfigList = Static<typeof FunctionUrlConfigListSchema>

export const ListFunctionUrlConfigsResponseSchema = Type.Object(
  {
    FunctionUrlConfigs: Type.Intersect([
      FunctionUrlConfigListSchema,
      Type.Any({ description: 'A list of function URL configurations.' }),
    ]),
    NextMarker: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: "The pagination token that's included if more results are available.",
        }),
      ]),
    ),
  },
  { ref: 'ListFunctionUrlConfigsResponse' },
)

export type ListFunctionUrlConfigsResponse = Static<typeof ListFunctionUrlConfigsResponseSchema>

export const FunctionListSchema = Type.Array(FunctionConfigurationSchema, { ref: 'FunctionList' })

export type FunctionList = Static<typeof FunctionListSchema>

export const ListFunctionsResponseSchema = Type.Object(
  {
    NextMarker: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: "The pagination token that's included if more results are available.",
        }),
      ]),
    ),
    Functions: Type.Optional(
      Type.Intersect([
        FunctionListSchema,
        Type.Any({ description: 'A list of Lambda functions.' }),
      ]),
    ),
  },
  { ref: 'ListFunctionsResponse', description: 'A list of Lambda functions.' },
)

export type ListFunctionsResponse = Static<typeof ListFunctionsResponseSchema>

export const FunctionArnListSchema = Type.Array(FunctionArnSchema, { ref: 'FunctionArnList' })

export type FunctionArnList = Static<typeof FunctionArnListSchema>

export const ListFunctionsByCodeSigningConfigResponseSchema = Type.Object(
  {
    NextMarker: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: "The pagination token that's included if more results are available.",
        }),
      ]),
    ),
    FunctionArns: Type.Optional(
      Type.Intersect([FunctionArnListSchema, Type.Any({ description: 'The function ARNs. ' })]),
    ),
  },
  { ref: 'ListFunctionsByCodeSigningConfigResponse' },
)

export type ListFunctionsByCodeSigningConfigResponse = Static<
  typeof ListFunctionsByCodeSigningConfigResponseSchema
>

export const LayerVersionsListItemSchema = Type.Object(
  {
    LayerVersionArn: Type.Optional(
      Type.Intersect([
        LayerVersionArnSchema,
        Type.Any({ description: 'The ARN of the layer version.' }),
      ]),
    ),
    Version: Type.Optional(
      Type.Intersect([LayerVersionNumberSchema, Type.Any({ description: 'The version number.' })]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({ description: 'The description of the version.' }),
      ]),
    ),
    CreatedDate: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'The date that the version was created, in ISO 8601 format. For example, <code>2018-11-27T15:10:45.123+0000</code>.',
        }),
      ]),
    ),
    CompatibleRuntimes: Type.Optional(
      Type.Intersect([
        CompatibleRuntimesSchema,
        Type.Any({
          description:
            '<p>The layer\'s compatible runtimes.</p> <p>The following list includes deprecated runtimes. For more information, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/lambda-runtimes.html#runtime-support-policy">Runtime deprecation policy</a>.</p>',
        }),
      ]),
    ),
    LicenseInfo: Type.Optional(
      Type.Intersect([
        LicenseInfoSchema,
        Type.Any({ description: "The layer's open-source license." }),
      ]),
    ),
    CompatibleArchitectures: Type.Optional(
      Type.Intersect([
        CompatibleArchitecturesSchema,
        Type.Any({
          description:
            'A list of compatible <a href="https://docs.aws.amazon.com/lambda/latest/dg/foundation-arch.html">instruction set architectures</a>.',
        }),
      ]),
    ),
  },
  {
    ref: 'LayerVersionsListItem',
    description:
      'Details about a version of an <a href="https://docs.aws.amazon.com/lambda/latest/dg/configuration-layers.html">Lambda layer</a>.',
  },
)

export type LayerVersionsListItem = Static<typeof LayerVersionsListItemSchema>

export const LayerVersionsListSchema = Type.Array(LayerVersionsListItemSchema, {
  ref: 'LayerVersionsList',
})

export type LayerVersionsList = Static<typeof LayerVersionsListSchema>

export const ListLayerVersionsResponseSchema = Type.Object(
  {
    NextMarker: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "A pagination token returned when the response doesn't contain all versions.",
        }),
      ]),
    ),
    LayerVersions: Type.Optional(
      Type.Intersect([LayerVersionsListSchema, Type.Any({ description: 'A list of versions.' })]),
    ),
  },
  { ref: 'ListLayerVersionsResponse' },
)

export type ListLayerVersionsResponse = Static<typeof ListLayerVersionsResponseSchema>

export const LayerNameSchema = Type.String({
  ref: 'LayerName',
  pattern: '(arn:[a-zA-Z0-9-]+:lambda:[a-zA-Z0-9-]+:\\d{12}:layer:[a-zA-Z0-9-_]+)|[a-zA-Z0-9-_]+',
  minLength: 1,
  maxLength: 140,
})

export type LayerName = Static<typeof LayerNameSchema>

export const LayersListItemSchema = Type.Object(
  {
    LayerName: Type.Optional(
      Type.Intersect([LayerNameSchema, Type.Any({ description: 'The name of the layer.' })]),
    ),
    LayerArn: Type.Optional(
      Type.Intersect([
        LayerArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the function layer.' }),
      ]),
    ),
    LatestMatchingVersion: Type.Optional(
      Type.Intersect([
        LayerVersionsListItemSchema,
        Type.Any({ description: 'The newest version of the layer.' }),
      ]),
    ),
  },
  {
    ref: 'LayersListItem',
    description:
      'Details about an <a href="https://docs.aws.amazon.com/lambda/latest/dg/configuration-layers.html">Lambda layer</a>.',
  },
)

export type LayersListItem = Static<typeof LayersListItemSchema>

export const LayersListSchema = Type.Array(LayersListItemSchema, { ref: 'LayersList' })

export type LayersList = Static<typeof LayersListSchema>

export const ListLayersResponseSchema = Type.Object(
  {
    NextMarker: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: "A pagination token returned when the response doesn't contain all layers.",
        }),
      ]),
    ),
    Layers: Type.Optional(
      Type.Intersect([LayersListSchema, Type.Any({ description: 'A list of function layers.' })]),
    ),
  },
  { ref: 'ListLayersResponse' },
)

export type ListLayersResponse = Static<typeof ListLayersResponseSchema>

export const ProvisionedConcurrencyConfigListItemSchema = Type.Object(
  {
    FunctionArn: Type.Optional(
      Type.Intersect([
        FunctionArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the alias or version.' }),
      ]),
    ),
    RequestedProvisionedConcurrentExecutions: Type.Optional(
      Type.Intersect([
        PositiveIntegerSchema,
        Type.Any({ description: 'The amount of provisioned concurrency requested.' }),
      ]),
    ),
    AvailableProvisionedConcurrentExecutions: Type.Optional(
      Type.Intersect([
        NonNegativeIntegerSchema,
        Type.Any({ description: 'The amount of provisioned concurrency available.' }),
      ]),
    ),
    AllocatedProvisionedConcurrentExecutions: Type.Optional(
      Type.Intersect([
        NonNegativeIntegerSchema,
        Type.Any({
          description:
            'The amount of provisioned concurrency allocated. When a weighted alias is used during linear and canary deployments, this value fluctuates depending on the amount of concurrency that is provisioned for the function versions.',
        }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        ProvisionedConcurrencyStatusEnumSchema,
        Type.Any({ description: 'The status of the allocation process.' }),
      ]),
    ),
    StatusReason: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'For failed allocations, the reason that provisioned concurrency could not be allocated.',
        }),
      ]),
    ),
    LastModified: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'The date and time that a user last updated the configuration, in <a href="https://www.iso.org/iso-8601-date-and-time-format.html">ISO 8601 format</a>.',
        }),
      ]),
    ),
  },
  {
    ref: 'ProvisionedConcurrencyConfigListItem',
    description:
      'Details about the provisioned concurrency configuration for a function alias or version.',
  },
)

export type ProvisionedConcurrencyConfigListItem = Static<
  typeof ProvisionedConcurrencyConfigListItemSchema
>

export const ProvisionedConcurrencyConfigListSchema = Type.Array(
  ProvisionedConcurrencyConfigListItemSchema,
  { ref: 'ProvisionedConcurrencyConfigList' },
)

export type ProvisionedConcurrencyConfigList = Static<typeof ProvisionedConcurrencyConfigListSchema>

export const ListProvisionedConcurrencyConfigsResponseSchema = Type.Object(
  {
    ProvisionedConcurrencyConfigs: Type.Optional(
      Type.Intersect([
        ProvisionedConcurrencyConfigListSchema,
        Type.Any({ description: 'A list of provisioned concurrency configurations.' }),
      ]),
    ),
    NextMarker: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: "The pagination token that's included if more results are available.",
        }),
      ]),
    ),
  },
  { ref: 'ListProvisionedConcurrencyConfigsResponse' },
)

export type ListProvisionedConcurrencyConfigsResponse = Static<
  typeof ListProvisionedConcurrencyConfigsResponseSchema
>

export const ListTagsResponseSchema = Type.Object(
  {
    Tags: Type.Optional(
      Type.Intersect([TagsSchema, Type.Any({ description: "The function's tags." })]),
    ),
  },
  { ref: 'ListTagsResponse' },
)

export type ListTagsResponse = Static<typeof ListTagsResponseSchema>

export const ListVersionsByFunctionResponseSchema = Type.Object(
  {
    NextMarker: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: "The pagination token that's included if more results are available.",
        }),
      ]),
    ),
    Versions: Type.Optional(
      Type.Intersect([
        FunctionListSchema,
        Type.Any({ description: 'A list of Lambda function versions.' }),
      ]),
    ),
  },
  { ref: 'ListVersionsByFunctionResponse' },
)

export type ListVersionsByFunctionResponse = Static<typeof ListVersionsByFunctionResponseSchema>

export const PublishLayerVersionResponseSchema = Type.Object(
  {
    Content: Type.Optional(
      Type.Intersect([
        LayerVersionContentOutputSchema,
        Type.Any({ description: 'Details about the layer version.' }),
      ]),
    ),
    LayerArn: Type.Optional(
      Type.Intersect([LayerArnSchema, Type.Any({ description: 'The ARN of the layer.' })]),
    ),
    LayerVersionArn: Type.Optional(
      Type.Intersect([
        LayerVersionArnSchema,
        Type.Any({ description: 'The ARN of the layer version.' }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({ description: 'The description of the version.' }),
      ]),
    ),
    CreatedDate: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'The date that the layer version was created, in <a href="https://www.w3.org/TR/NOTE-datetime">ISO-8601 format</a> (YYYY-MM-DDThh:mm:ss.sTZD).',
        }),
      ]),
    ),
    Version: Type.Optional(
      Type.Intersect([LayerVersionNumberSchema, Type.Any({ description: 'The version number.' })]),
    ),
    CompatibleRuntimes: Type.Optional(
      Type.Intersect([
        CompatibleRuntimesSchema,
        Type.Any({
          description:
            '<p>The layer\'s compatible runtimes.</p> <p>The following list includes deprecated runtimes. For more information, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/lambda-runtimes.html#runtime-support-policy">Runtime deprecation policy</a>.</p>',
        }),
      ]),
    ),
    LicenseInfo: Type.Optional(
      Type.Intersect([
        LicenseInfoSchema,
        Type.Any({ description: "The layer's software license." }),
      ]),
    ),
    CompatibleArchitectures: Type.Optional(
      Type.Intersect([
        CompatibleArchitecturesSchema,
        Type.Any({
          description:
            'A list of compatible <a href="https://docs.aws.amazon.com/lambda/latest/dg/foundation-arch.html">instruction set architectures</a>.',
        }),
      ]),
    ),
  },
  { ref: 'PublishLayerVersionResponse' },
)

export type PublishLayerVersionResponse = Static<typeof PublishLayerVersionResponseSchema>

export const PutFunctionCodeSigningConfigResponseSchema = Type.Object(
  {
    CodeSigningConfigArn: Type.Intersect([
      CodeSigningConfigArnSchema,
      Type.Any({
        description: 'The The Amazon Resource Name (ARN) of the code signing configuration.',
      }),
    ]),
    FunctionName: Type.Intersect([
      FunctionNameSchema,
      Type.Any({
        description:
          '<p>The name of the Lambda function.</p> <p class="title"> <b>Name formats</b> </p> <ul> <li> <p> <b>Function name</b> - <code>MyFunction</code>.</p> </li> <li> <p> <b>Function ARN</b> - <code>arn:aws:lambda:us-west-2:123456789012:function:MyFunction</code>.</p> </li> <li> <p> <b>Partial ARN</b> - <code>123456789012:function:MyFunction</code>.</p> </li> </ul> <p>The length constraint applies only to the full ARN. If you specify only the function name, it is limited to 64 characters in length.</p>',
      }),
    ]),
  },
  { ref: 'PutFunctionCodeSigningConfigResponse' },
)

export type PutFunctionCodeSigningConfigResponse = Static<
  typeof PutFunctionCodeSigningConfigResponseSchema
>

export const PutProvisionedConcurrencyConfigResponseSchema = Type.Object(
  {
    RequestedProvisionedConcurrentExecutions: Type.Optional(
      Type.Intersect([
        PositiveIntegerSchema,
        Type.Any({ description: 'The amount of provisioned concurrency requested.' }),
      ]),
    ),
    AvailableProvisionedConcurrentExecutions: Type.Optional(
      Type.Intersect([
        NonNegativeIntegerSchema,
        Type.Any({ description: 'The amount of provisioned concurrency available.' }),
      ]),
    ),
    AllocatedProvisionedConcurrentExecutions: Type.Optional(
      Type.Intersect([
        NonNegativeIntegerSchema,
        Type.Any({
          description:
            'The amount of provisioned concurrency allocated. When a weighted alias is used during linear and canary deployments, this value fluctuates depending on the amount of concurrency that is provisioned for the function versions.',
        }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        ProvisionedConcurrencyStatusEnumSchema,
        Type.Any({ description: 'The status of the allocation process.' }),
      ]),
    ),
    StatusReason: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'For failed allocations, the reason that provisioned concurrency could not be allocated.',
        }),
      ]),
    ),
    LastModified: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'The date and time that a user last updated the configuration, in <a href="https://www.iso.org/iso-8601-date-and-time-format.html">ISO 8601 format</a>.',
        }),
      ]),
    ),
  },
  { ref: 'PutProvisionedConcurrencyConfigResponse' },
)

export type PutProvisionedConcurrencyConfigResponse = Static<
  typeof PutProvisionedConcurrencyConfigResponseSchema
>

export const PutRuntimeManagementConfigResponseSchema = Type.Object(
  {
    UpdateRuntimeOn: Type.Intersect([
      UpdateRuntimeOnSchema,
      Type.Any({ description: 'The runtime update mode.' }),
    ]),
    FunctionArn: Type.Intersect([
      FunctionArnSchema,
      Type.Any({ description: 'The ARN of the function' }),
    ]),
    RuntimeVersionArn: Type.Optional(
      Type.Intersect([
        RuntimeVersionArnSchema,
        Type.Any({
          description:
            'The ARN of the runtime the function is configured to use. If the runtime update mode is <b>manual</b>, the ARN is returned, otherwise <code>null</code> is returned.',
        }),
      ]),
    ),
  },
  { ref: 'PutRuntimeManagementConfigResponse' },
)

export type PutRuntimeManagementConfigResponse = Static<
  typeof PutRuntimeManagementConfigResponseSchema
>

export const TagKeySchema = Type.String({ ref: 'TagKey' })

export type TagKey = Static<typeof TagKeySchema>

export const UpdateCodeSigningConfigResponseSchema = Type.Object(
  {
    CodeSigningConfig: Type.Intersect([
      CodeSigningConfigSchema,
      Type.Any({ description: 'The code signing configuration' }),
    ]),
  },
  { ref: 'UpdateCodeSigningConfigResponse' },
)

export type UpdateCodeSigningConfigResponse = Static<typeof UpdateCodeSigningConfigResponseSchema>

export const UpdateFunctionUrlConfigResponseSchema = Type.Object(
  {
    FunctionUrl: Type.Intersect([
      FunctionUrlSchema,
      Type.Any({ description: 'The HTTP URL endpoint for your function.' }),
    ]),
    FunctionArn: Type.Intersect([
      FunctionArnSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of your function.' }),
    ]),
    AuthType: Type.Intersect([
      FunctionUrlAuthTypeSchema,
      Type.Any({
        description:
          'The type of authentication that your function URL uses. Set to <code>AWS_IAM</code> if you want to restrict access to authenticated users only. Set to <code>NONE</code> if you want to bypass IAM authentication to create a public endpoint. For more information, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/urls-auth.html">Security and auth model for Lambda function URLs</a>.',
      }),
    ]),
    Cors: Type.Optional(
      Type.Intersect([
        CorsSchema,
        Type.Any({
          description:
            'The <a href="https://developer.mozilla.org/en-US/docs/Web/HTTP/CORS">cross-origin resource sharing (CORS)</a> settings for your function URL.',
        }),
      ]),
    ),
    CreationTime: Type.Intersect([
      TimestampSchema,
      Type.Any({
        description:
          'When the function URL was created, in <a href="https://www.w3.org/TR/NOTE-datetime">ISO-8601 format</a> (YYYY-MM-DDThh:mm:ss.sTZD).',
      }),
    ]),
    LastModifiedTime: Type.Intersect([
      TimestampSchema,
      Type.Any({
        description:
          'When the function URL configuration was last updated, in <a href="https://www.w3.org/TR/NOTE-datetime">ISO-8601 format</a> (YYYY-MM-DDThh:mm:ss.sTZD).',
      }),
    ]),
    InvokeMode: Type.Optional(
      Type.Intersect([
        InvokeModeSchema,
        Type.Any({
          description:
            '<p>Use one of the following options:</p> <ul> <li> <p> <code>BUFFERED</code> – This is the default option. Lambda invokes your function using the <code>Invoke</code> API operation. Invocation results are available when the payload is complete. The maximum payload size is 6 MB.</p> </li> <li> <p> <code>RESPONSE_STREAM</code> – Your function streams payload results as they become available. Lambda invokes your function using the <code>InvokeWithResponseStream</code> API operation. The maximum response payload size is 20 MB, however, you can <a href="https://docs.aws.amazon.com/servicequotas/latest/userguide/request-quota-increase.html">request a quota increase</a>.</p> </li> </ul>',
        }),
      ]),
    ),
  },
  { ref: 'UpdateFunctionUrlConfigResponse' },
)

export type UpdateFunctionUrlConfigResponse = Static<typeof UpdateFunctionUrlConfigResponseSchema>

export const ActionSchema = Type.String({
  ref: 'Action',
  pattern: '(lambda:[*]|lambda:[a-zA-Z]+|[*])',
})

export type Action = Static<typeof ActionSchema>

export const StatementIdSchema = Type.String({
  ref: 'StatementId',
  pattern: '([a-zA-Z0-9-_]+)',
  minLength: 1,
  maxLength: 100,
})

export type StatementId = Static<typeof StatementIdSchema>

export const LayerPermissionAllowedActionSchema = Type.String({
  ref: 'LayerPermissionAllowedAction',
  pattern: 'lambda:GetLayerVersion',
  maxLength: 22,
})

export type LayerPermissionAllowedAction = Static<typeof LayerPermissionAllowedActionSchema>

export const LayerPermissionAllowedPrincipalSchema = Type.String({
  ref: 'LayerPermissionAllowedPrincipal',
  pattern: '\\d{12}|\\*|arn:(aws[a-zA-Z-]*):iam::\\d{12}:root',
})

export type LayerPermissionAllowedPrincipal = Static<typeof LayerPermissionAllowedPrincipalSchema>

export const OrganizationIdSchema = Type.String({
  ref: 'OrganizationId',
  pattern: 'o-[a-z0-9]{10,32}',
  maxLength: 34,
})

export type OrganizationId = Static<typeof OrganizationIdSchema>

export const AddLayerVersionPermissionRequestSchema = Type.Object(
  {
    StatementId: Type.Intersect([
      StatementIdSchema,
      Type.Any({
        description:
          'An identifier that distinguishes the policy from others on the same layer version.',
      }),
    ]),
    Action: Type.Intersect([
      LayerPermissionAllowedActionSchema,
      Type.Any({
        description:
          'The API action that grants access to the layer. For example, <code>lambda:GetLayerVersion</code>.',
      }),
    ]),
    Principal: Type.Intersect([
      LayerPermissionAllowedPrincipalSchema,
      Type.Any({
        description:
          'An account ID, or <code>*</code> to grant layer usage permission to all accounts in an organization, or all Amazon Web Services accounts (if <code>organizationId</code> is not specified). For the last case, make sure that you really do want all Amazon Web Services accounts to have usage permission to this layer. ',
      }),
    ]),
    OrganizationId: Type.Optional(
      Type.Intersect([
        OrganizationIdSchema,
        Type.Any({
          description:
            'With the principal set to <code>*</code>, grant permission to all accounts in the specified organization.',
        }),
      ]),
    ),
  },
  { ref: 'AddLayerVersionPermissionRequest' },
)

export type AddLayerVersionPermissionRequest = Static<typeof AddLayerVersionPermissionRequestSchema>

export const PrincipalSchema = Type.String({ ref: 'Principal', pattern: '[^\\s]+' })

export type Principal = Static<typeof PrincipalSchema>

export const SourceOwnerSchema = Type.String({
  ref: 'SourceOwner',
  pattern: '\\d{12}',
  maxLength: 12,
})

export type SourceOwner = Static<typeof SourceOwnerSchema>

export const EventSourceTokenSchema = Type.String({
  ref: 'EventSourceToken',
  pattern: '[a-zA-Z0-9._\\-]+',
  minLength: 0,
  maxLength: 256,
})

export type EventSourceToken = Static<typeof EventSourceTokenSchema>

export const QualifierSchema = Type.String({
  ref: 'Qualifier',
  pattern: '(|[a-zA-Z0-9$_-]+)',
  minLength: 1,
  maxLength: 128,
})

export type Qualifier = Static<typeof QualifierSchema>

export const PrincipalOrgIDSchema = Type.String({
  ref: 'PrincipalOrgID',
  pattern: '^o-[a-z0-9]{10,32}$',
  minLength: 12,
  maxLength: 34,
})

export type PrincipalOrgID = Static<typeof PrincipalOrgIDSchema>

export const AddPermissionRequestSchema = Type.Object(
  {
    StatementId: Type.Intersect([
      StatementIdSchema,
      Type.Any({
        description:
          'A statement identifier that differentiates the statement from others in the same policy.',
      }),
    ]),
    Action: Type.Intersect([
      ActionSchema,
      Type.Any({
        description:
          'The action that the principal can use on the function. For example, <code>lambda:InvokeFunction</code> or <code>lambda:GetFunction</code>.',
      }),
    ]),
    Principal: Type.Intersect([
      PrincipalSchema,
      Type.Any({
        description:
          'The Amazon Web Service or Amazon Web Services account that invokes the function. If you specify a service, use <code>SourceArn</code> or <code>SourceAccount</code> to limit who can invoke the function through that service.',
      }),
    ]),
    SourceArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({
          description:
            '<p>For Amazon Web Services, the ARN of the Amazon Web Services resource that invokes the function. For example, an Amazon S3 bucket or Amazon SNS topic.</p> <p>Note that Lambda configures the comparison using the <code>StringLike</code> operator.</p>',
        }),
      ]),
    ),
    SourceAccount: Type.Optional(
      Type.Intersect([
        SourceOwnerSchema,
        Type.Any({
          description:
            'For Amazon Web Service, the ID of the Amazon Web Services account that owns the resource. Use this together with <code>SourceArn</code> to ensure that the specified account owns the resource. It is possible for an Amazon S3 bucket to be deleted by its owner and recreated by another account.',
        }),
      ]),
    ),
    EventSourceToken: Type.Optional(
      Type.Intersect([
        EventSourceTokenSchema,
        Type.Any({
          description: 'For Alexa Smart Home functions, a token that the invoker must supply.',
        }),
      ]),
    ),
    RevisionId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "Update the policy only if the revision ID matches the ID that's specified. Use this option to avoid modifying a policy that has changed since you last read it.",
        }),
      ]),
    ),
    PrincipalOrgID: Type.Optional(
      Type.Intersect([
        PrincipalOrgIDSchema,
        Type.Any({
          description:
            'The identifier for your organization in Organizations. Use this to grant permissions to all the Amazon Web Services accounts under this organization.',
        }),
      ]),
    ),
    FunctionUrlAuthType: Type.Optional(
      Type.Intersect([
        FunctionUrlAuthTypeSchema,
        Type.Any({
          description:
            'The type of authentication that your function URL uses. Set to <code>AWS_IAM</code> if you want to restrict access to authenticated users only. Set to <code>NONE</code> if you want to bypass IAM authentication to create a public endpoint. For more information, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/urls-auth.html">Security and auth model for Lambda function URLs</a>.',
        }),
      ]),
    ),
  },
  { ref: 'AddPermissionRequest' },
)

export type AddPermissionRequest = Static<typeof AddPermissionRequestSchema>

export const AdditionalVersionSchema = Type.String({
  ref: 'AdditionalVersion',
  pattern: '[0-9]+',
  minLength: 1,
  maxLength: 1024,
})

export type AdditionalVersion = Static<typeof AdditionalVersionSchema>

export const BlobStreamSchema = Type.String({ ref: 'BlobStream' })

export type BlobStream = Static<typeof BlobStreamSchema>

export const BooleanSchema = Type.Boolean({ ref: 'Boolean' })

export type Boolean = Static<typeof BooleanSchema>

export const CreateAliasRequestSchema = Type.Object(
  {
    Name: Type.Intersect([AliasSchema, Type.Any({ description: 'The name of the alias.' })]),
    FunctionVersion: Type.Intersect([
      VersionSchema,
      Type.Any({ description: 'The function version that the alias invokes.' }),
    ]),
    Description: Type.Optional(
      Type.Intersect([DescriptionSchema, Type.Any({ description: 'A description of the alias.' })]),
    ),
    RoutingConfig: Type.Optional(
      Type.Intersect([
        AliasRoutingConfigurationSchema,
        Type.Any({
          description:
            'The <a href="https://docs.aws.amazon.com/lambda/latest/dg/configuration-aliases.html#configuring-alias-routing">routing configuration</a> of the alias.',
        }),
      ]),
    ),
  },
  { ref: 'CreateAliasRequest' },
)

export type CreateAliasRequest = Static<typeof CreateAliasRequestSchema>

export const CreateCodeSigningConfigRequestSchema = Type.Object(
  {
    Description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({ description: 'Descriptive name for this code signing configuration.' }),
      ]),
    ),
    AllowedPublishers: Type.Intersect([
      AllowedPublishersSchema,
      Type.Any({ description: 'Signing profiles for this code signing configuration.' }),
    ]),
    CodeSigningPolicies: Type.Optional(
      Type.Intersect([
        CodeSigningPoliciesSchema,
        Type.Any({
          description:
            'The code signing policies define the actions to take if the validation checks fail. ',
        }),
      ]),
    ),
  },
  { ref: 'CreateCodeSigningConfigRequest' },
)

export type CreateCodeSigningConfigRequest = Static<typeof CreateCodeSigningConfigRequestSchema>

export const EnabledSchema = Type.Boolean({ ref: 'Enabled' })

export type Enabled = Static<typeof EnabledSchema>

export const CreateEventSourceMappingRequestSchema = Type.Object(
  {
    EventSourceArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({
          description:
            '<p>The Amazon Resource Name (ARN) of the event source.</p> <ul> <li> <p> <b>Amazon Kinesis</b> – The ARN of the data stream or a stream consumer.</p> </li> <li> <p> <b>Amazon DynamoDB Streams</b> – The ARN of the stream.</p> </li> <li> <p> <b>Amazon Simple Queue Service</b> – The ARN of the queue.</p> </li> <li> <p> <b>Amazon Managed Streaming for Apache Kafka</b> – The ARN of the cluster.</p> </li> <li> <p> <b>Amazon MQ</b> – The ARN of the broker.</p> </li> <li> <p> <b>Amazon DocumentDB</b> – The ARN of the DocumentDB change stream.</p> </li> </ul>',
        }),
      ]),
    ),
    FunctionName: Type.Intersect([
      FunctionNameSchema,
      Type.Any({
        description:
          '<p>The name of the Lambda function.</p> <p class="title"> <b>Name formats</b> </p> <ul> <li> <p> <b>Function name</b> – <code>MyFunction</code>.</p> </li> <li> <p> <b>Function ARN</b> – <code>arn:aws:lambda:us-west-2:123456789012:function:MyFunction</code>.</p> </li> <li> <p> <b>Version or Alias ARN</b> – <code>arn:aws:lambda:us-west-2:123456789012:function:MyFunction:PROD</code>.</p> </li> <li> <p> <b>Partial ARN</b> – <code>123456789012:function:MyFunction</code>.</p> </li> </ul> <p>The length constraint applies only to the full ARN. If you specify only the function name, it\'s limited to 64 characters in length.</p>',
      }),
    ]),
    Enabled: Type.Optional(
      Type.Intersect([
        EnabledSchema,
        Type.Any({
          description:
            '<p>When true, the event source mapping is active. When false, Lambda pauses polling and invocation.</p> <p>Default: True</p>',
        }),
      ]),
    ),
    BatchSize: Type.Optional(
      Type.Intersect([
        BatchSizeSchema,
        Type.Any({
          description:
            '<p>The maximum number of records in each batch that Lambda pulls from your stream or queue and sends to your function. Lambda passes all of the records in the batch to the function in a single call, up to the payload limit for synchronous invocation (6 MB).</p> <ul> <li> <p> <b>Amazon Kinesis</b> – Default 100. Max 10,000.</p> </li> <li> <p> <b>Amazon DynamoDB Streams</b> – Default 100. Max 10,000.</p> </li> <li> <p> <b>Amazon Simple Queue Service</b> – Default 10. For standard queues the max is 10,000. For FIFO queues the max is 10.</p> </li> <li> <p> <b>Amazon Managed Streaming for Apache Kafka</b> – Default 100. Max 10,000.</p> </li> <li> <p> <b>Self-managed Apache Kafka</b> – Default 100. Max 10,000.</p> </li> <li> <p> <b>Amazon MQ (ActiveMQ and RabbitMQ)</b> – Default 100. Max 10,000.</p> </li> <li> <p> <b>DocumentDB</b> – Default 100. Max 10,000.</p> </li> </ul>',
        }),
      ]),
    ),
    FilterCriteria: Type.Optional(
      Type.Intersect([
        FilterCriteriaSchema,
        Type.Any({
          description:
            'An object that defines the filter criteria that determine whether Lambda should process an event. For more information, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/invocation-eventfiltering.html">Lambda event filtering</a>.',
        }),
      ]),
    ),
    MaximumBatchingWindowInSeconds: Type.Optional(
      Type.Intersect([
        MaximumBatchingWindowInSecondsSchema,
        Type.Any({
          description:
            '<p>The maximum amount of time, in seconds, that Lambda spends gathering records before invoking the function. You can configure <code>MaximumBatchingWindowInSeconds</code> to any value from 0 seconds to 300 seconds in increments of seconds.</p> <p>For streams and Amazon SQS event sources, the default batching window is 0 seconds. For Amazon MSK, Self-managed Apache Kafka, Amazon MQ, and DocumentDB event sources, the default batching window is 500 ms. Note that because you can only change <code>MaximumBatchingWindowInSeconds</code> in increments of seconds, you cannot revert back to the 500 ms default batching window after you have changed it. To restore the default batching window, you must create a new event source mapping.</p> <p>Related setting: For streams and Amazon SQS event sources, when you set <code>BatchSize</code> to a value greater than 10, you must set <code>MaximumBatchingWindowInSeconds</code> to at least 1.</p>',
        }),
      ]),
    ),
    ParallelizationFactor: Type.Optional(
      Type.Intersect([
        ParallelizationFactorSchema,
        Type.Any({
          description:
            '(Kinesis and DynamoDB Streams only) The number of batches to process from each shard concurrently.',
        }),
      ]),
    ),
    StartingPosition: Type.Optional(
      Type.Intersect([
        EventSourcePositionSchema,
        Type.Any({
          description:
            'The position in a stream from which to start reading. Required for Amazon Kinesis and Amazon DynamoDB Stream event sources. <code>AT_TIMESTAMP</code> is supported only for Amazon Kinesis streams, Amazon DocumentDB, Amazon MSK, and self-managed Apache Kafka.',
        }),
      ]),
    ),
    StartingPositionTimestamp: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({
          description:
            'With <code>StartingPosition</code> set to <code>AT_TIMESTAMP</code>, the time from which to start reading. <code>StartingPositionTimestamp</code> cannot be in the future.',
        }),
      ]),
    ),
    DestinationConfig: Type.Optional(
      Type.Intersect([
        DestinationConfigSchema,
        Type.Any({
          description:
            '(Kinesis and DynamoDB Streams only) A standard Amazon SQS queue or standard Amazon SNS topic destination for discarded records.',
        }),
      ]),
    ),
    MaximumRecordAgeInSeconds: Type.Optional(
      Type.Intersect([
        MaximumRecordAgeInSecondsSchema,
        Type.Any({
          description:
            '(Kinesis and DynamoDB Streams only) Discard records older than the specified age. The default value is infinite (-1).',
        }),
      ]),
    ),
    BisectBatchOnFunctionError: Type.Optional(
      Type.Intersect([
        BisectBatchOnFunctionErrorSchema,
        Type.Any({
          description:
            '(Kinesis and DynamoDB Streams only) If the function returns an error, split the batch in two and retry.',
        }),
      ]),
    ),
    MaximumRetryAttempts: Type.Optional(
      Type.Intersect([
        MaximumRetryAttemptsEventSourceMappingSchema,
        Type.Any({
          description:
            '(Kinesis and DynamoDB Streams only) Discard records after the specified number of retries. The default value is infinite (-1). When set to infinite (-1), failed records are retried until the record expires.',
        }),
      ]),
    ),
    TumblingWindowInSeconds: Type.Optional(
      Type.Intersect([
        TumblingWindowInSecondsSchema,
        Type.Any({
          description:
            '(Kinesis and DynamoDB Streams only) The duration in seconds of a processing window for DynamoDB and Kinesis Streams event sources. A value of 0 seconds indicates no tumbling window.',
        }),
      ]),
    ),
    Topics: Type.Optional(
      Type.Intersect([TopicsSchema, Type.Any({ description: 'The name of the Kafka topic.' })]),
    ),
    Queues: Type.Optional(
      Type.Intersect([
        QueuesSchema,
        Type.Any({
          description: ' (MQ) The name of the Amazon MQ broker destination queue to consume. ',
        }),
      ]),
    ),
    SourceAccessConfigurations: Type.Optional(
      Type.Intersect([
        SourceAccessConfigurationsSchema,
        Type.Any({
          description:
            'An array of authentication protocols or VPC components required to secure your event source.',
        }),
      ]),
    ),
    SelfManagedEventSource: Type.Optional(
      Type.Intersect([
        SelfManagedEventSourceSchema,
        Type.Any({ description: 'The self-managed Apache Kafka cluster to receive records from.' }),
      ]),
    ),
    FunctionResponseTypes: Type.Optional(
      Type.Intersect([
        FunctionResponseTypeListSchema,
        Type.Any({
          description:
            '(Kinesis, DynamoDB Streams, and Amazon SQS) A list of current response type enums applied to the event source mapping.',
        }),
      ]),
    ),
    AmazonManagedKafkaEventSourceConfig: Type.Optional(
      Type.Intersect([
        AmazonManagedKafkaEventSourceConfigSchema,
        Type.Any({
          description:
            'Specific configuration settings for an Amazon Managed Streaming for Apache Kafka (Amazon MSK) event source.',
        }),
      ]),
    ),
    SelfManagedKafkaEventSourceConfig: Type.Optional(
      Type.Intersect([
        SelfManagedKafkaEventSourceConfigSchema,
        Type.Any({
          description:
            'Specific configuration settings for a self-managed Apache Kafka event source.',
        }),
      ]),
    ),
    ScalingConfig: Type.Optional(
      Type.Intersect([
        ScalingConfigSchema,
        Type.Any({
          description:
            '(Amazon SQS only) The scaling configuration for the event source. For more information, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/with-sqs.html#events-sqs-max-concurrency">Configuring maximum concurrency for Amazon SQS event sources</a>.',
        }),
      ]),
    ),
    DocumentDBEventSourceConfig: Type.Optional(
      Type.Intersect([
        DocumentDBEventSourceConfigSchema,
        Type.Any({ description: 'Specific configuration settings for a DocumentDB event source.' }),
      ]),
    ),
  },
  { ref: 'CreateEventSourceMappingRequest' },
)

export type CreateEventSourceMappingRequest = Static<typeof CreateEventSourceMappingRequestSchema>

export const FunctionCodeSchema = Type.Object(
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
    ref: 'FunctionCode',
    description:
      'The code for the Lambda function. You can either specify an object in Amazon S3, upload a .zip file archive deployment package directly, or specify the URI of a container image.',
  },
)

export type FunctionCode = Static<typeof FunctionCodeSchema>

export const VpcConfigSchema = Type.Object(
  {
    SubnetIds: Type.Optional(
      Type.Intersect([SubnetIdsSchema, Type.Any({ description: 'A list of VPC subnet IDs.' })]),
    ),
    SecurityGroupIds: Type.Optional(
      Type.Intersect([
        SecurityGroupIdsSchema,
        Type.Any({ description: 'A list of VPC security group IDs.' }),
      ]),
    ),
  },
  {
    ref: 'VpcConfig',
    description:
      'The VPC security groups and subnets that are attached to a Lambda function. For more information, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/configuration-vpc.html">Configuring a Lambda function to access resources in a VPC</a>.',
  },
)

export type VpcConfig = Static<typeof VpcConfigSchema>

export const EnvironmentSchema = Type.Object(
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
    ref: 'Environment',
    description:
      "A function's environment variable settings. You can use environment variables to adjust your function's behavior without updating code. An environment variable is a pair of strings that are stored in a function's version-specific configuration.",
  },
)

export type Environment = Static<typeof EnvironmentSchema>

export const TracingConfigSchema = Type.Object(
  {
    Mode: Type.Optional(
      Type.Intersect([TracingModeSchema, Type.Any({ description: 'The tracing mode.' })]),
    ),
  },
  {
    ref: 'TracingConfig',
    description:
      'The function\'s <a href="https://docs.aws.amazon.com/lambda/latest/dg/services-xray.html">X-Ray</a> tracing configuration. To sample and record incoming requests, set <code>Mode</code> to <code>Active</code>.',
  },
)

export type TracingConfig = Static<typeof TracingConfigSchema>

export const LayerListSchema = Type.Array(LayerVersionArnSchema, { ref: 'LayerList' })

export type LayerList = Static<typeof LayerListSchema>

export const SnapStartSchema = Type.Object(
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
    ref: 'SnapStart',
    description:
      'The function\'s <a href="https://docs.aws.amazon.com/lambda/latest/dg/snapstart.html">Lambda SnapStart</a> setting. Set <code>ApplyOn</code> to <code>PublishedVersions</code> to create a snapshot of the initialized execution environment when you publish a function version.',
  },
)

export type SnapStart = Static<typeof SnapStartSchema>

export const CreateFunctionRequestSchema = Type.Object(
  {
    FunctionName: Type.Intersect([
      FunctionNameSchema,
      Type.Any({
        description:
          '<p>The name of the Lambda function.</p> <p class="title"> <b>Name formats</b> </p> <ul> <li> <p> <b>Function name</b> – <code>my-function</code>.</p> </li> <li> <p> <b>Function ARN</b> – <code>arn:aws:lambda:us-west-2:123456789012:function:my-function</code>.</p> </li> <li> <p> <b>Partial ARN</b> – <code>123456789012:function:my-function</code>.</p> </li> </ul> <p>The length constraint applies only to the full ARN. If you specify only the function name, it is limited to 64 characters in length.</p>',
      }),
    ]),
    Runtime: Type.Optional(
      Type.Intersect([
        RuntimeSchema,
        Type.Any({
          description:
            '<p>The identifier of the function\'s <a href="https://docs.aws.amazon.com/lambda/latest/dg/lambda-runtimes.html">runtime</a>. Runtime is required if the deployment package is a .zip file archive.</p> <p>The following list includes deprecated runtimes. For more information, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/lambda-runtimes.html#runtime-support-policy">Runtime deprecation policy</a>.</p>',
        }),
      ]),
    ),
    Role: Type.Intersect([
      RoleArnSchema,
      Type.Any({ description: "The Amazon Resource Name (ARN) of the function's execution role." }),
    ]),
    Handler: Type.Optional(
      Type.Intersect([
        HandlerSchema,
        Type.Any({
          description:
            'The name of the method within your code that Lambda calls to run your function. Handler is required if the deployment package is a .zip file archive. The format includes the file name. It can also include namespaces and other qualifiers, depending on the runtime. For more information, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/foundation-progmodel.html">Lambda programming model</a>.',
        }),
      ]),
    ),
    Code: Type.Intersect([
      FunctionCodeSchema,
      Type.Any({ description: 'The code for the function.' }),
    ]),
    Description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({ description: 'A description of the function.' }),
      ]),
    ),
    Timeout: Type.Optional(
      Type.Intersect([
        TimeoutSchema,
        Type.Any({
          description:
            'The amount of time (in seconds) that Lambda allows a function to run before stopping it. The default is 3 seconds. The maximum allowed value is 900 seconds. For more information, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/runtimes-context.html">Lambda execution environment</a>.',
        }),
      ]),
    ),
    MemorySize: Type.Optional(
      Type.Intersect([
        MemorySizeSchema,
        Type.Any({
          description:
            'The amount of <a href="https://docs.aws.amazon.com/lambda/latest/dg/configuration-function-common.html#configuration-memory-console">memory available to the function</a> at runtime. Increasing the function memory also increases its CPU allocation. The default value is 128 MB. The value can be any multiple of 1 MB.',
        }),
      ]),
    ),
    Publish: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description: 'Set to true to publish the first version of the function during creation.',
        }),
      ]),
    ),
    VpcConfig: Type.Optional(
      Type.Intersect([
        VpcConfigSchema,
        Type.Any({
          description:
            'For network connectivity to Amazon Web Services resources in a VPC, specify a list of security groups and subnets in the VPC. When you connect a function to a VPC, it can access resources and the internet only through that VPC. For more information, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/configuration-vpc.html">Configuring a Lambda function to access resources in a VPC</a>.',
        }),
      ]),
    ),
    PackageType: Type.Optional(
      Type.Intersect([
        PackageTypeSchema,
        Type.Any({
          description:
            'The type of deployment package. Set to <code>Image</code> for container image and set to <code>Zip</code> for .zip file archive.',
        }),
      ]),
    ),
    DeadLetterConfig: Type.Optional(
      Type.Intersect([
        DeadLetterConfigSchema,
        Type.Any({
          description:
            'A dead-letter queue configuration that specifies the queue or topic where Lambda sends asynchronous events when they fail processing. For more information, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/invocation-async.html#invocation-dlq">Dead-letter queues</a>.',
        }),
      ]),
    ),
    Environment: Type.Optional(
      Type.Intersect([
        EnvironmentSchema,
        Type.Any({
          description:
            'Environment variables that are accessible from function code during execution.',
        }),
      ]),
    ),
    KMSKeyArn: Type.Optional(
      Type.Intersect([
        KMSKeyArnSchema,
        Type.Any({
          description:
            "The ARN of the Key Management Service (KMS) customer managed key that's used to encrypt your function's <a href=\"https://docs.aws.amazon.com/lambda/latest/dg/configuration-envvars.html#configuration-envvars-encryption\">environment variables</a>. When <a href=\"https://docs.aws.amazon.com/lambda/latest/dg/snapstart-security.html\">Lambda SnapStart</a> is activated, Lambda also uses this key is to encrypt your function's snapshot. If you deploy your function using a container image, Lambda also uses this key to encrypt your function when it's deployed. Note that this is not the same key that's used to protect your container image in the Amazon Elastic Container Registry (Amazon ECR). If you don't provide a customer managed key, Lambda uses a default service key.",
        }),
      ]),
    ),
    TracingConfig: Type.Optional(
      Type.Intersect([
        TracingConfigSchema,
        Type.Any({
          description:
            'Set <code>Mode</code> to <code>Active</code> to sample and trace a subset of incoming requests with <a href="https://docs.aws.amazon.com/lambda/latest/dg/services-xray.html">X-Ray</a>.',
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagsSchema,
        Type.Any({
          description:
            'A list of <a href="https://docs.aws.amazon.com/lambda/latest/dg/tagging.html">tags</a> to apply to the function.',
        }),
      ]),
    ),
    Layers: Type.Optional(
      Type.Intersect([
        LayerListSchema,
        Type.Any({
          description:
            'A list of <a href="https://docs.aws.amazon.com/lambda/latest/dg/configuration-layers.html">function layers</a> to add to the function\'s execution environment. Specify each layer by its ARN, including the version.',
        }),
      ]),
    ),
    FileSystemConfigs: Type.Optional(
      Type.Intersect([
        FileSystemConfigListSchema,
        Type.Any({ description: 'Connection settings for an Amazon EFS file system.' }),
      ]),
    ),
    ImageConfig: Type.Optional(
      Type.Intersect([
        ImageConfigSchema,
        Type.Any({
          description:
            'Container image <a href="https://docs.aws.amazon.com/lambda/latest/dg/configuration-images.html#configuration-images-settings">configuration values</a> that override the values in the container image Dockerfile.',
        }),
      ]),
    ),
    CodeSigningConfigArn: Type.Optional(
      Type.Intersect([
        CodeSigningConfigArnSchema,
        Type.Any({
          description:
            'To enable code signing for this function, specify the ARN of a code-signing configuration. A code-signing configuration includes a set of signing profiles, which define the trusted publishers for this function.',
        }),
      ]),
    ),
    Architectures: Type.Optional(
      Type.Intersect([
        ArchitecturesListSchema,
        Type.Any({
          description:
            'The instruction set architecture that the function supports. Enter a string array with one of the valid values (arm64 or x86_64). The default value is <code>x86_64</code>.',
        }),
      ]),
    ),
    EphemeralStorage: Type.Optional(
      Type.Intersect([
        EphemeralStorageSchema,
        Type.Any({
          description:
            "The size of the function's <code>/tmp</code> directory in MB. The default value is 512, but can be any whole number between 512 and 10,240 MB.",
        }),
      ]),
    ),
    SnapStart: Type.Optional(
      Type.Intersect([
        SnapStartSchema,
        Type.Any({
          description:
            'The function\'s <a href="https://docs.aws.amazon.com/lambda/latest/dg/snapstart.html">SnapStart</a> setting.',
        }),
      ]),
    ),
  },
  { ref: 'CreateFunctionRequest' },
)

export type CreateFunctionRequest = Static<typeof CreateFunctionRequestSchema>

export const FunctionUrlQualifierSchema = Type.String({
  ref: 'FunctionUrlQualifier',
  pattern: '(^\\$LATEST$)|((?!^[0-9]+$)([a-zA-Z0-9-_]+))',
  minLength: 1,
  maxLength: 128,
})

export type FunctionUrlQualifier = Static<typeof FunctionUrlQualifierSchema>

export const CreateFunctionUrlConfigRequestSchema = Type.Object(
  {
    AuthType: Type.Intersect([
      FunctionUrlAuthTypeSchema,
      Type.Any({
        description:
          'The type of authentication that your function URL uses. Set to <code>AWS_IAM</code> if you want to restrict access to authenticated users only. Set to <code>NONE</code> if you want to bypass IAM authentication to create a public endpoint. For more information, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/urls-auth.html">Security and auth model for Lambda function URLs</a>.',
      }),
    ]),
    Cors: Type.Optional(
      Type.Intersect([
        CorsSchema,
        Type.Any({
          description:
            'The <a href="https://developer.mozilla.org/en-US/docs/Web/HTTP/CORS">cross-origin resource sharing (CORS)</a> settings for your function URL.',
        }),
      ]),
    ),
    InvokeMode: Type.Optional(
      Type.Intersect([
        InvokeModeSchema,
        Type.Any({
          description:
            '<p>Use one of the following options:</p> <ul> <li> <p> <code>BUFFERED</code> – This is the default option. Lambda invokes your function using the <code>Invoke</code> API operation. Invocation results are available when the payload is complete. The maximum payload size is 6 MB.</p> </li> <li> <p> <code>RESPONSE_STREAM</code> – Your function streams payload results as they become available. Lambda invokes your function using the <code>InvokeWithResponseStream</code> API operation. The maximum response payload size is 20 MB, however, you can <a href="https://docs.aws.amazon.com/servicequotas/latest/userguide/request-quota-increase.html">request a quota increase</a>.</p> </li> </ul>',
        }),
      ]),
    ),
  },
  { ref: 'CreateFunctionUrlConfigRequest' },
)

export type CreateFunctionUrlConfigRequest = Static<typeof CreateFunctionUrlConfigRequestSchema>

export const DeleteAliasRequestSchema = Type.Object({}, { ref: 'DeleteAliasRequest' })

export type DeleteAliasRequest = Static<typeof DeleteAliasRequestSchema>

export const DeleteCodeSigningConfigRequestSchema = Type.Object(
  {},
  { ref: 'DeleteCodeSigningConfigRequest' },
)

export type DeleteCodeSigningConfigRequest = Static<typeof DeleteCodeSigningConfigRequestSchema>

export const DeleteEventSourceMappingRequestSchema = Type.Object(
  {},
  { ref: 'DeleteEventSourceMappingRequest' },
)

export type DeleteEventSourceMappingRequest = Static<typeof DeleteEventSourceMappingRequestSchema>

export const DeleteFunctionCodeSigningConfigRequestSchema = Type.Object(
  {},
  { ref: 'DeleteFunctionCodeSigningConfigRequest' },
)

export type DeleteFunctionCodeSigningConfigRequest = Static<
  typeof DeleteFunctionCodeSigningConfigRequestSchema
>

export const DeleteFunctionConcurrencyRequestSchema = Type.Object(
  {},
  { ref: 'DeleteFunctionConcurrencyRequest' },
)

export type DeleteFunctionConcurrencyRequest = Static<typeof DeleteFunctionConcurrencyRequestSchema>

export const DeleteFunctionEventInvokeConfigRequestSchema = Type.Object(
  {},
  { ref: 'DeleteFunctionEventInvokeConfigRequest' },
)

export type DeleteFunctionEventInvokeConfigRequest = Static<
  typeof DeleteFunctionEventInvokeConfigRequestSchema
>

export const DeleteFunctionRequestSchema = Type.Object({}, { ref: 'DeleteFunctionRequest' })

export type DeleteFunctionRequest = Static<typeof DeleteFunctionRequestSchema>

export const DeleteFunctionUrlConfigRequestSchema = Type.Object(
  {},
  { ref: 'DeleteFunctionUrlConfigRequest' },
)

export type DeleteFunctionUrlConfigRequest = Static<typeof DeleteFunctionUrlConfigRequestSchema>

export const DeleteLayerVersionRequestSchema = Type.Object({}, { ref: 'DeleteLayerVersionRequest' })

export type DeleteLayerVersionRequest = Static<typeof DeleteLayerVersionRequestSchema>

export const DeleteProvisionedConcurrencyConfigRequestSchema = Type.Object(
  {},
  { ref: 'DeleteProvisionedConcurrencyConfigRequest' },
)

export type DeleteProvisionedConcurrencyConfigRequest = Static<
  typeof DeleteProvisionedConcurrencyConfigRequestSchema
>

export const EndPointTypeSchema = Type.Literal('KAFKA_BOOTSTRAP_SERVERS', { ref: 'EndPointType' })

export type EndPointType = Static<typeof EndPointTypeSchema>

export const EnvironmentVariableNameSchema = Type.String({
  ref: 'EnvironmentVariableName',
  pattern: '[a-zA-Z]([a-zA-Z0-9_])+',
})

export type EnvironmentVariableName = Static<typeof EnvironmentVariableNameSchema>

export const FunctionVersionSchema = Type.Literal('ALL', { ref: 'FunctionVersion' })

export type FunctionVersion = Static<typeof FunctionVersionSchema>

export const GetAccountSettingsRequestSchema = Type.Object({}, { ref: 'GetAccountSettingsRequest' })

export type GetAccountSettingsRequest = Static<typeof GetAccountSettingsRequestSchema>

export const GetAliasRequestSchema = Type.Object({}, { ref: 'GetAliasRequest' })

export type GetAliasRequest = Static<typeof GetAliasRequestSchema>

export const GetCodeSigningConfigRequestSchema = Type.Object(
  {},
  { ref: 'GetCodeSigningConfigRequest' },
)

export type GetCodeSigningConfigRequest = Static<typeof GetCodeSigningConfigRequestSchema>

export const GetEventSourceMappingRequestSchema = Type.Object(
  {},
  { ref: 'GetEventSourceMappingRequest' },
)

export type GetEventSourceMappingRequest = Static<typeof GetEventSourceMappingRequestSchema>

export const GetFunctionCodeSigningConfigRequestSchema = Type.Object(
  {},
  { ref: 'GetFunctionCodeSigningConfigRequest' },
)

export type GetFunctionCodeSigningConfigRequest = Static<
  typeof GetFunctionCodeSigningConfigRequestSchema
>

export const GetFunctionConcurrencyRequestSchema = Type.Object(
  {},
  { ref: 'GetFunctionConcurrencyRequest' },
)

export type GetFunctionConcurrencyRequest = Static<typeof GetFunctionConcurrencyRequestSchema>

export const GetFunctionConfigurationRequestSchema = Type.Object(
  {},
  { ref: 'GetFunctionConfigurationRequest' },
)

export type GetFunctionConfigurationRequest = Static<typeof GetFunctionConfigurationRequestSchema>

export const GetFunctionEventInvokeConfigRequestSchema = Type.Object(
  {},
  { ref: 'GetFunctionEventInvokeConfigRequest' },
)

export type GetFunctionEventInvokeConfigRequest = Static<
  typeof GetFunctionEventInvokeConfigRequestSchema
>

export const GetFunctionRequestSchema = Type.Object({}, { ref: 'GetFunctionRequest' })

export type GetFunctionRequest = Static<typeof GetFunctionRequestSchema>

export const GetFunctionUrlConfigRequestSchema = Type.Object(
  {},
  { ref: 'GetFunctionUrlConfigRequest' },
)

export type GetFunctionUrlConfigRequest = Static<typeof GetFunctionUrlConfigRequestSchema>

export const GetLayerVersionByArnRequestSchema = Type.Object(
  {},
  { ref: 'GetLayerVersionByArnRequest' },
)

export type GetLayerVersionByArnRequest = Static<typeof GetLayerVersionByArnRequestSchema>

export const GetLayerVersionPolicyRequestSchema = Type.Object(
  {},
  { ref: 'GetLayerVersionPolicyRequest' },
)

export type GetLayerVersionPolicyRequest = Static<typeof GetLayerVersionPolicyRequestSchema>

export const GetLayerVersionRequestSchema = Type.Object({}, { ref: 'GetLayerVersionRequest' })

export type GetLayerVersionRequest = Static<typeof GetLayerVersionRequestSchema>

export const GetPolicyRequestSchema = Type.Object({}, { ref: 'GetPolicyRequest' })

export type GetPolicyRequest = Static<typeof GetPolicyRequestSchema>

export const GetProvisionedConcurrencyConfigRequestSchema = Type.Object(
  {},
  { ref: 'GetProvisionedConcurrencyConfigRequest' },
)

export type GetProvisionedConcurrencyConfigRequest = Static<
  typeof GetProvisionedConcurrencyConfigRequestSchema
>

export const GetRuntimeManagementConfigRequestSchema = Type.Object(
  {},
  { ref: 'GetRuntimeManagementConfigRequest' },
)

export type GetRuntimeManagementConfigRequest = Static<
  typeof GetRuntimeManagementConfigRequestSchema
>

export const InvocationTypeSchema = Type.Union(
  [Type.Literal('Event'), Type.Literal('RequestResponse'), Type.Literal('DryRun')],
  { ref: 'InvocationType' },
)

export type InvocationType = Static<typeof InvocationTypeSchema>

export const LogTypeSchema = Type.Union([Type.Literal('None'), Type.Literal('Tail')], {
  ref: 'LogType',
})

export type LogType = Static<typeof LogTypeSchema>

export const InvocationRequestSchema = Type.Object(
  {
    Payload: Type.Optional(
      Type.Intersect([
        BlobSchema,
        Type.Any({
          description:
            '<p>The JSON that you want to provide to your Lambda function as input.</p> <p>You can enter the JSON directly. For example, <code>--payload \'{ "key": "value" }\'</code>. You can also specify a file path. For example, <code>--payload file://payload.json</code>.</p>',
        }),
      ]),
    ),
  },
  { ref: 'InvocationRequest' },
)

export type InvocationRequest = Static<typeof InvocationRequestSchema>

export const InvokeAsyncRequestSchema = Type.Object(
  {
    InvokeArgs: Type.Intersect([
      BlobStreamSchema,
      Type.Any({
        description: 'The JSON that you want to provide to your Lambda function as input.',
      }),
    ]),
  },
  { ref: 'InvokeAsyncRequest', deprecated: true },
)

export type InvokeAsyncRequest = Static<typeof InvokeAsyncRequestSchema>

export const ResponseStreamingInvocationTypeSchema = Type.Union(
  [Type.Literal('RequestResponse'), Type.Literal('DryRun')],
  { ref: 'ResponseStreamingInvocationType' },
)

export type ResponseStreamingInvocationType = Static<typeof ResponseStreamingInvocationTypeSchema>

export const InvokeWithResponseStreamRequestSchema = Type.Object(
  {
    Payload: Type.Optional(
      Type.Intersect([
        BlobSchema,
        Type.Any({
          description:
            '<p>The JSON that you want to provide to your Lambda function as input.</p> <p>You can enter the JSON directly. For example, <code>--payload \'{ "key": "value" }\'</code>. You can also specify a file path. For example, <code>--payload file://payload.json</code>.</p>',
        }),
      ]),
    ),
  },
  { ref: 'InvokeWithResponseStreamRequest' },
)

export type InvokeWithResponseStreamRequest = Static<typeof InvokeWithResponseStreamRequestSchema>

export const LayerVersionContentInputSchema = Type.Object(
  {
    S3Bucket: Type.Optional(
      Type.Intersect([
        S3BucketSchema,
        Type.Any({ description: 'The Amazon S3 bucket of the layer archive.' }),
      ]),
    ),
    S3Key: Type.Optional(
      Type.Intersect([
        S3KeySchema,
        Type.Any({ description: 'The Amazon S3 key of the layer archive.' }),
      ]),
    ),
    S3ObjectVersion: Type.Optional(
      Type.Intersect([
        S3ObjectVersionSchema,
        Type.Any({
          description: 'For versioned objects, the version of the layer archive object to use.',
        }),
      ]),
    ),
    ZipFile: Type.Optional(
      Type.Intersect([
        BlobSchema,
        Type.Any({
          description:
            'The base64-encoded contents of the layer archive. Amazon Web Services SDK and Amazon Web Services CLI clients handle the encoding for you.',
        }),
      ]),
    ),
  },
  {
    ref: 'LayerVersionContentInput',
    description:
      'A ZIP archive that contains the contents of an <a href="https://docs.aws.amazon.com/lambda/latest/dg/configuration-layers.html">Lambda layer</a>. You can specify either an Amazon S3 location, or upload a layer archive directly.',
  },
)

export type LayerVersionContentInput = Static<typeof LayerVersionContentInputSchema>

export const MaxListItemsSchema = Type.Integer({ ref: 'MaxListItems', minimum: 1, maximum: 10000 })

export type MaxListItems = Static<typeof MaxListItemsSchema>

export const ListAliasesRequestSchema = Type.Object({}, { ref: 'ListAliasesRequest' })

export type ListAliasesRequest = Static<typeof ListAliasesRequestSchema>

export const ListCodeSigningConfigsRequestSchema = Type.Object(
  {},
  { ref: 'ListCodeSigningConfigsRequest' },
)

export type ListCodeSigningConfigsRequest = Static<typeof ListCodeSigningConfigsRequestSchema>

export const ListEventSourceMappingsRequestSchema = Type.Object(
  {},
  { ref: 'ListEventSourceMappingsRequest' },
)

export type ListEventSourceMappingsRequest = Static<typeof ListEventSourceMappingsRequestSchema>

export const MaxFunctionEventInvokeConfigListItemsSchema = Type.Integer({
  ref: 'MaxFunctionEventInvokeConfigListItems',
  minimum: 1,
  maximum: 50,
})

export type MaxFunctionEventInvokeConfigListItems = Static<
  typeof MaxFunctionEventInvokeConfigListItemsSchema
>

export const ListFunctionEventInvokeConfigsRequestSchema = Type.Object(
  {},
  { ref: 'ListFunctionEventInvokeConfigsRequest' },
)

export type ListFunctionEventInvokeConfigsRequest = Static<
  typeof ListFunctionEventInvokeConfigsRequestSchema
>

export const MaxItemsSchema = Type.Integer({ ref: 'MaxItems', minimum: 1, maximum: 50 })

export type MaxItems = Static<typeof MaxItemsSchema>

export const ListFunctionUrlConfigsRequestSchema = Type.Object(
  {},
  { ref: 'ListFunctionUrlConfigsRequest' },
)

export type ListFunctionUrlConfigsRequest = Static<typeof ListFunctionUrlConfigsRequestSchema>

export const ListFunctionsByCodeSigningConfigRequestSchema = Type.Object(
  {},
  { ref: 'ListFunctionsByCodeSigningConfigRequest' },
)

export type ListFunctionsByCodeSigningConfigRequest = Static<
  typeof ListFunctionsByCodeSigningConfigRequestSchema
>

export const MasterRegionSchema = Type.String({
  ref: 'MasterRegion',
  pattern: 'ALL|[a-z]{2}(-gov)?-[a-z]+-\\d{1}',
})

export type MasterRegion = Static<typeof MasterRegionSchema>

export const ListFunctionsRequestSchema = Type.Object({}, { ref: 'ListFunctionsRequest' })

export type ListFunctionsRequest = Static<typeof ListFunctionsRequestSchema>

export const MaxLayerListItemsSchema = Type.Integer({
  ref: 'MaxLayerListItems',
  minimum: 1,
  maximum: 50,
})

export type MaxLayerListItems = Static<typeof MaxLayerListItemsSchema>

export const ListLayerVersionsRequestSchema = Type.Object({}, { ref: 'ListLayerVersionsRequest' })

export type ListLayerVersionsRequest = Static<typeof ListLayerVersionsRequestSchema>

export const ListLayersRequestSchema = Type.Object({}, { ref: 'ListLayersRequest' })

export type ListLayersRequest = Static<typeof ListLayersRequestSchema>

export const MaxProvisionedConcurrencyConfigListItemsSchema = Type.Integer({
  ref: 'MaxProvisionedConcurrencyConfigListItems',
  minimum: 1,
  maximum: 50,
})

export type MaxProvisionedConcurrencyConfigListItems = Static<
  typeof MaxProvisionedConcurrencyConfigListItemsSchema
>

export const ListProvisionedConcurrencyConfigsRequestSchema = Type.Object(
  {},
  { ref: 'ListProvisionedConcurrencyConfigsRequest' },
)

export type ListProvisionedConcurrencyConfigsRequest = Static<
  typeof ListProvisionedConcurrencyConfigsRequestSchema
>

export const ListTagsRequestSchema = Type.Object({}, { ref: 'ListTagsRequest' })

export type ListTagsRequest = Static<typeof ListTagsRequestSchema>

export const ListVersionsByFunctionRequestSchema = Type.Object(
  {},
  { ref: 'ListVersionsByFunctionRequest' },
)

export type ListVersionsByFunctionRequest = Static<typeof ListVersionsByFunctionRequestSchema>

export const NamespacedStatementIdSchema = Type.String({
  ref: 'NamespacedStatementId',
  pattern: '([a-zA-Z0-9-_.]+)',
  minLength: 1,
  maxLength: 100,
})

export type NamespacedStatementId = Static<typeof NamespacedStatementIdSchema>

export const PublishLayerVersionRequestSchema = Type.Object(
  {
    Description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({ description: 'The description of the version.' }),
      ]),
    ),
    Content: Type.Intersect([
      LayerVersionContentInputSchema,
      Type.Any({ description: 'The function layer archive.' }),
    ]),
    CompatibleRuntimes: Type.Optional(
      Type.Intersect([
        CompatibleRuntimesSchema,
        Type.Any({
          description:
            '<p>A list of compatible <a href="https://docs.aws.amazon.com/lambda/latest/dg/lambda-runtimes.html">function runtimes</a>. Used for filtering with <a>ListLayers</a> and <a>ListLayerVersions</a>.</p> <p>The following list includes deprecated runtimes. For more information, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/lambda-runtimes.html#runtime-support-policy">Runtime deprecation policy</a>.</p>',
        }),
      ]),
    ),
    LicenseInfo: Type.Optional(
      Type.Intersect([
        LicenseInfoSchema,
        Type.Any({
          description:
            '<p>The layer\'s software license. It can be any of the following:</p> <ul> <li> <p>An <a href="https://spdx.org/licenses/">SPDX license identifier</a>. For example, <code>MIT</code>.</p> </li> <li> <p>The URL of a license hosted on the internet. For example, <code>https://opensource.org/licenses/MIT</code>.</p> </li> <li> <p>The full text of the license.</p> </li> </ul>',
        }),
      ]),
    ),
    CompatibleArchitectures: Type.Optional(
      Type.Intersect([
        CompatibleArchitecturesSchema,
        Type.Any({
          description:
            'A list of compatible <a href="https://docs.aws.amazon.com/lambda/latest/dg/foundation-arch.html">instruction set architectures</a>.',
        }),
      ]),
    ),
  },
  { ref: 'PublishLayerVersionRequest' },
)

export type PublishLayerVersionRequest = Static<typeof PublishLayerVersionRequestSchema>

export const PublishVersionRequestSchema = Type.Object(
  {
    CodeSha256: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "Only publish a version if the hash value matches the value that's specified. Use this option to avoid publishing a version if the function code has changed since you last updated it. You can get the hash for the version that you uploaded from the output of <a>UpdateFunctionCode</a>.",
        }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({
          description:
            'A description for the version to override the description in the function configuration.',
        }),
      ]),
    ),
    RevisionId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "Only update the function if the revision ID matches the ID that's specified. Use this option to avoid publishing a version if the function configuration has changed since you last updated it.",
        }),
      ]),
    ),
  },
  { ref: 'PublishVersionRequest' },
)

export type PublishVersionRequest = Static<typeof PublishVersionRequestSchema>

export const PutFunctionCodeSigningConfigRequestSchema = Type.Object(
  {
    CodeSigningConfigArn: Type.Intersect([
      CodeSigningConfigArnSchema,
      Type.Any({
        description: 'The The Amazon Resource Name (ARN) of the code signing configuration.',
      }),
    ]),
  },
  { ref: 'PutFunctionCodeSigningConfigRequest' },
)

export type PutFunctionCodeSigningConfigRequest = Static<
  typeof PutFunctionCodeSigningConfigRequestSchema
>

export const PutFunctionConcurrencyRequestSchema = Type.Object(
  {
    ReservedConcurrentExecutions: Type.Intersect([
      ReservedConcurrentExecutionsSchema,
      Type.Any({
        description: 'The number of simultaneous executions to reserve for the function.',
      }),
    ]),
  },
  { ref: 'PutFunctionConcurrencyRequest' },
)

export type PutFunctionConcurrencyRequest = Static<typeof PutFunctionConcurrencyRequestSchema>

export const PutFunctionEventInvokeConfigRequestSchema = Type.Object(
  {
    MaximumRetryAttempts: Type.Optional(
      Type.Intersect([
        MaximumRetryAttemptsSchema,
        Type.Any({
          description: 'The maximum number of times to retry when the function returns an error.',
        }),
      ]),
    ),
    MaximumEventAgeInSeconds: Type.Optional(
      Type.Intersect([
        MaximumEventAgeInSecondsSchema,
        Type.Any({
          description:
            'The maximum age of a request that Lambda sends to a function for processing.',
        }),
      ]),
    ),
    DestinationConfig: Type.Optional(
      Type.Intersect([
        DestinationConfigSchema,
        Type.Any({
          description:
            '<p>A destination for events after they have been sent to a function for processing.</p> <p class="title"> <b>Destinations</b> </p> <ul> <li> <p> <b>Function</b> - The Amazon Resource Name (ARN) of a Lambda function.</p> </li> <li> <p> <b>Queue</b> - The ARN of a standard SQS queue.</p> </li> <li> <p> <b>Topic</b> - The ARN of a standard SNS topic.</p> </li> <li> <p> <b>Event Bus</b> - The ARN of an Amazon EventBridge event bus.</p> </li> </ul>',
        }),
      ]),
    ),
  },
  { ref: 'PutFunctionEventInvokeConfigRequest' },
)

export type PutFunctionEventInvokeConfigRequest = Static<
  typeof PutFunctionEventInvokeConfigRequestSchema
>

export const PutProvisionedConcurrencyConfigRequestSchema = Type.Object(
  {
    ProvisionedConcurrentExecutions: Type.Intersect([
      PositiveIntegerSchema,
      Type.Any({
        description: 'The amount of provisioned concurrency to allocate for the version or alias.',
      }),
    ]),
  },
  { ref: 'PutProvisionedConcurrencyConfigRequest' },
)

export type PutProvisionedConcurrencyConfigRequest = Static<
  typeof PutProvisionedConcurrencyConfigRequestSchema
>

export const PutRuntimeManagementConfigRequestSchema = Type.Object(
  {
    UpdateRuntimeOn: Type.Intersect([
      UpdateRuntimeOnSchema,
      Type.Any({
        description:
          '<p>Specify the runtime update mode.</p> <ul> <li> <p> <b>Auto (default)</b> - Automatically update to the most recent and secure runtime version using a <a href="https://docs.aws.amazon.com/lambda/latest/dg/runtimes-update.html#runtime-management-two-phase">Two-phase runtime version rollout</a>. This is the best choice for most customers to ensure they always benefit from runtime updates.</p> </li> <li> <p> <b>Function update</b> - Lambda updates the runtime of your function to the most recent and secure runtime version when you update your function. This approach synchronizes runtime updates with function deployments, giving you control over when runtime updates are applied and allowing you to detect and mitigate rare runtime update incompatibilities early. When using this setting, you need to regularly update your functions to keep their runtime up-to-date.</p> </li> <li> <p> <b>Manual</b> - You specify a runtime version in your function configuration. The function will use this runtime version indefinitely. In the rare case where a new runtime version is incompatible with an existing function, this allows you to roll back your function to an earlier runtime version. For more information, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/runtimes-update.html#runtime-management-rollback">Roll back a runtime version</a>.</p> </li> </ul>',
      }),
    ]),
    RuntimeVersionArn: Type.Optional(
      Type.Intersect([
        RuntimeVersionArnSchema,
        Type.Any({
          description:
            "<p>The ARN of the runtime version you want the function to use.</p> <note> <p>This is only required if you're using the <b>Manual</b> runtime update mode.</p> </note>",
        }),
      ]),
    ),
  },
  { ref: 'PutRuntimeManagementConfigRequest' },
)

export type PutRuntimeManagementConfigRequest = Static<
  typeof PutRuntimeManagementConfigRequestSchema
>

export const RemoveLayerVersionPermissionRequestSchema = Type.Object(
  {},
  { ref: 'RemoveLayerVersionPermissionRequest' },
)

export type RemoveLayerVersionPermissionRequest = Static<
  typeof RemoveLayerVersionPermissionRequestSchema
>

export const RemovePermissionRequestSchema = Type.Object({}, { ref: 'RemovePermissionRequest' })

export type RemovePermissionRequest = Static<typeof RemovePermissionRequestSchema>

export const TagKeyListSchema = Type.Array(TagKeySchema, { ref: 'TagKeyList' })

export type TagKeyList = Static<typeof TagKeyListSchema>

export const TagResourceRequestSchema = Type.Object(
  {
    Tags: Type.Intersect([
      TagsSchema,
      Type.Any({ description: 'A list of tags to apply to the function.' }),
    ]),
  },
  { ref: 'TagResourceRequest' },
)

export type TagResourceRequest = Static<typeof TagResourceRequestSchema>

export const UntagResourceRequestSchema = Type.Object({}, { ref: 'UntagResourceRequest' })

export type UntagResourceRequest = Static<typeof UntagResourceRequestSchema>

export const UpdateAliasRequestSchema = Type.Object(
  {
    FunctionVersion: Type.Optional(
      Type.Intersect([
        VersionSchema,
        Type.Any({ description: 'The function version that the alias invokes.' }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([DescriptionSchema, Type.Any({ description: 'A description of the alias.' })]),
    ),
    RoutingConfig: Type.Optional(
      Type.Intersect([
        AliasRoutingConfigurationSchema,
        Type.Any({
          description:
            'The <a href="https://docs.aws.amazon.com/lambda/latest/dg/configuration-aliases.html#configuring-alias-routing">routing configuration</a> of the alias.',
        }),
      ]),
    ),
    RevisionId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "Only update the alias if the revision ID matches the ID that's specified. Use this option to avoid modifying an alias that has changed since you last read it.",
        }),
      ]),
    ),
  },
  { ref: 'UpdateAliasRequest' },
)

export type UpdateAliasRequest = Static<typeof UpdateAliasRequestSchema>

export const UpdateCodeSigningConfigRequestSchema = Type.Object(
  {
    Description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({ description: 'Descriptive name for this code signing configuration.' }),
      ]),
    ),
    AllowedPublishers: Type.Optional(
      Type.Intersect([
        AllowedPublishersSchema,
        Type.Any({ description: 'Signing profiles for this code signing configuration.' }),
      ]),
    ),
    CodeSigningPolicies: Type.Optional(
      Type.Intersect([
        CodeSigningPoliciesSchema,
        Type.Any({ description: 'The code signing policy.' }),
      ]),
    ),
  },
  { ref: 'UpdateCodeSigningConfigRequest' },
)

export type UpdateCodeSigningConfigRequest = Static<typeof UpdateCodeSigningConfigRequestSchema>

export const UpdateEventSourceMappingRequestSchema = Type.Object(
  {
    FunctionName: Type.Optional(
      Type.Intersect([
        FunctionNameSchema,
        Type.Any({
          description:
            '<p>The name of the Lambda function.</p> <p class="title"> <b>Name formats</b> </p> <ul> <li> <p> <b>Function name</b> – <code>MyFunction</code>.</p> </li> <li> <p> <b>Function ARN</b> – <code>arn:aws:lambda:us-west-2:123456789012:function:MyFunction</code>.</p> </li> <li> <p> <b>Version or Alias ARN</b> – <code>arn:aws:lambda:us-west-2:123456789012:function:MyFunction:PROD</code>.</p> </li> <li> <p> <b>Partial ARN</b> – <code>123456789012:function:MyFunction</code>.</p> </li> </ul> <p>The length constraint applies only to the full ARN. If you specify only the function name, it\'s limited to 64 characters in length.</p>',
        }),
      ]),
    ),
    Enabled: Type.Optional(
      Type.Intersect([
        EnabledSchema,
        Type.Any({
          description:
            '<p>When true, the event source mapping is active. When false, Lambda pauses polling and invocation.</p> <p>Default: True</p>',
        }),
      ]),
    ),
    BatchSize: Type.Optional(
      Type.Intersect([
        BatchSizeSchema,
        Type.Any({
          description:
            '<p>The maximum number of records in each batch that Lambda pulls from your stream or queue and sends to your function. Lambda passes all of the records in the batch to the function in a single call, up to the payload limit for synchronous invocation (6 MB).</p> <ul> <li> <p> <b>Amazon Kinesis</b> – Default 100. Max 10,000.</p> </li> <li> <p> <b>Amazon DynamoDB Streams</b> – Default 100. Max 10,000.</p> </li> <li> <p> <b>Amazon Simple Queue Service</b> – Default 10. For standard queues the max is 10,000. For FIFO queues the max is 10.</p> </li> <li> <p> <b>Amazon Managed Streaming for Apache Kafka</b> – Default 100. Max 10,000.</p> </li> <li> <p> <b>Self-managed Apache Kafka</b> – Default 100. Max 10,000.</p> </li> <li> <p> <b>Amazon MQ (ActiveMQ and RabbitMQ)</b> – Default 100. Max 10,000.</p> </li> <li> <p> <b>DocumentDB</b> – Default 100. Max 10,000.</p> </li> </ul>',
        }),
      ]),
    ),
    FilterCriteria: Type.Optional(
      Type.Intersect([
        FilterCriteriaSchema,
        Type.Any({
          description:
            'An object that defines the filter criteria that determine whether Lambda should process an event. For more information, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/invocation-eventfiltering.html">Lambda event filtering</a>.',
        }),
      ]),
    ),
    MaximumBatchingWindowInSeconds: Type.Optional(
      Type.Intersect([
        MaximumBatchingWindowInSecondsSchema,
        Type.Any({
          description:
            '<p>The maximum amount of time, in seconds, that Lambda spends gathering records before invoking the function. You can configure <code>MaximumBatchingWindowInSeconds</code> to any value from 0 seconds to 300 seconds in increments of seconds.</p> <p>For streams and Amazon SQS event sources, the default batching window is 0 seconds. For Amazon MSK, Self-managed Apache Kafka, Amazon MQ, and DocumentDB event sources, the default batching window is 500 ms. Note that because you can only change <code>MaximumBatchingWindowInSeconds</code> in increments of seconds, you cannot revert back to the 500 ms default batching window after you have changed it. To restore the default batching window, you must create a new event source mapping.</p> <p>Related setting: For streams and Amazon SQS event sources, when you set <code>BatchSize</code> to a value greater than 10, you must set <code>MaximumBatchingWindowInSeconds</code> to at least 1.</p>',
        }),
      ]),
    ),
    DestinationConfig: Type.Optional(
      Type.Intersect([
        DestinationConfigSchema,
        Type.Any({
          description:
            '(Kinesis and DynamoDB Streams only) A standard Amazon SQS queue or standard Amazon SNS topic destination for discarded records.',
        }),
      ]),
    ),
    MaximumRecordAgeInSeconds: Type.Optional(
      Type.Intersect([
        MaximumRecordAgeInSecondsSchema,
        Type.Any({
          description:
            '(Kinesis and DynamoDB Streams only) Discard records older than the specified age. The default value is infinite (-1).',
        }),
      ]),
    ),
    BisectBatchOnFunctionError: Type.Optional(
      Type.Intersect([
        BisectBatchOnFunctionErrorSchema,
        Type.Any({
          description:
            '(Kinesis and DynamoDB Streams only) If the function returns an error, split the batch in two and retry.',
        }),
      ]),
    ),
    MaximumRetryAttempts: Type.Optional(
      Type.Intersect([
        MaximumRetryAttemptsEventSourceMappingSchema,
        Type.Any({
          description:
            '(Kinesis and DynamoDB Streams only) Discard records after the specified number of retries. The default value is infinite (-1). When set to infinite (-1), failed records are retried until the record expires.',
        }),
      ]),
    ),
    ParallelizationFactor: Type.Optional(
      Type.Intersect([
        ParallelizationFactorSchema,
        Type.Any({
          description:
            '(Kinesis and DynamoDB Streams only) The number of batches to process from each shard concurrently.',
        }),
      ]),
    ),
    SourceAccessConfigurations: Type.Optional(
      Type.Intersect([
        SourceAccessConfigurationsSchema,
        Type.Any({
          description:
            'An array of authentication protocols or VPC components required to secure your event source.',
        }),
      ]),
    ),
    TumblingWindowInSeconds: Type.Optional(
      Type.Intersect([
        TumblingWindowInSecondsSchema,
        Type.Any({
          description:
            '(Kinesis and DynamoDB Streams only) The duration in seconds of a processing window for DynamoDB and Kinesis Streams event sources. A value of 0 seconds indicates no tumbling window.',
        }),
      ]),
    ),
    FunctionResponseTypes: Type.Optional(
      Type.Intersect([
        FunctionResponseTypeListSchema,
        Type.Any({
          description:
            '(Kinesis, DynamoDB Streams, and Amazon SQS) A list of current response type enums applied to the event source mapping.',
        }),
      ]),
    ),
    ScalingConfig: Type.Optional(
      Type.Intersect([
        ScalingConfigSchema,
        Type.Any({
          description:
            '(Amazon SQS only) The scaling configuration for the event source. For more information, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/with-sqs.html#events-sqs-max-concurrency">Configuring maximum concurrency for Amazon SQS event sources</a>.',
        }),
      ]),
    ),
    DocumentDBEventSourceConfig: Type.Optional(
      Type.Intersect([
        DocumentDBEventSourceConfigSchema,
        Type.Any({ description: 'Specific configuration settings for a DocumentDB event source.' }),
      ]),
    ),
  },
  { ref: 'UpdateEventSourceMappingRequest' },
)

export type UpdateEventSourceMappingRequest = Static<typeof UpdateEventSourceMappingRequestSchema>

export const UpdateFunctionCodeRequestSchema = Type.Object(
  {
    ZipFile: Type.Optional(
      Type.Intersect([
        BlobSchema,
        Type.Any({
          description:
            'The base64-encoded contents of the deployment package. Amazon Web Services SDK and CLI clients handle the encoding for you. Use only with a function defined with a .zip file archive deployment package.',
        }),
      ]),
    ),
    S3Bucket: Type.Optional(
      Type.Intersect([
        S3BucketSchema,
        Type.Any({
          description:
            'An Amazon S3 bucket in the same Amazon Web Services Region as your function. The bucket can be in a different Amazon Web Services account. Use only with a function defined with a .zip file archive deployment package.',
        }),
      ]),
    ),
    S3Key: Type.Optional(
      Type.Intersect([
        S3KeySchema,
        Type.Any({
          description:
            'The Amazon S3 key of the deployment package. Use only with a function defined with a .zip file archive deployment package.',
        }),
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
            'URI of a container image in the Amazon ECR registry. Do not use for a function defined with a .zip file archive.',
        }),
      ]),
    ),
    Publish: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Set to true to publish a new version of the function after updating the code. This has the same effect as calling <a>PublishVersion</a> separately.',
        }),
      ]),
    ),
    DryRun: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Set to true to validate the request parameters and access permissions without modifying the function code.',
        }),
      ]),
    ),
    RevisionId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "Update the function only if the revision ID matches the ID that's specified. Use this option to avoid modifying a function that has changed since you last read it.",
        }),
      ]),
    ),
    Architectures: Type.Optional(
      Type.Intersect([
        ArchitecturesListSchema,
        Type.Any({
          description:
            'The instruction set architecture that the function supports. Enter a string array with one of the valid values (arm64 or x86_64). The default value is <code>x86_64</code>.',
        }),
      ]),
    ),
  },
  { ref: 'UpdateFunctionCodeRequest' },
)

export type UpdateFunctionCodeRequest = Static<typeof UpdateFunctionCodeRequestSchema>

export const UpdateFunctionConfigurationRequestSchema = Type.Object(
  {
    Role: Type.Optional(
      Type.Intersect([
        RoleArnSchema,
        Type.Any({
          description: "The Amazon Resource Name (ARN) of the function's execution role.",
        }),
      ]),
    ),
    Handler: Type.Optional(
      Type.Intersect([
        HandlerSchema,
        Type.Any({
          description:
            'The name of the method within your code that Lambda calls to run your function. Handler is required if the deployment package is a .zip file archive. The format includes the file name. It can also include namespaces and other qualifiers, depending on the runtime. For more information, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/foundation-progmodel.html">Lambda programming model</a>.',
        }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({ description: 'A description of the function.' }),
      ]),
    ),
    Timeout: Type.Optional(
      Type.Intersect([
        TimeoutSchema,
        Type.Any({
          description:
            'The amount of time (in seconds) that Lambda allows a function to run before stopping it. The default is 3 seconds. The maximum allowed value is 900 seconds. For more information, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/runtimes-context.html">Lambda execution environment</a>.',
        }),
      ]),
    ),
    MemorySize: Type.Optional(
      Type.Intersect([
        MemorySizeSchema,
        Type.Any({
          description:
            'The amount of <a href="https://docs.aws.amazon.com/lambda/latest/dg/configuration-function-common.html#configuration-memory-console">memory available to the function</a> at runtime. Increasing the function memory also increases its CPU allocation. The default value is 128 MB. The value can be any multiple of 1 MB.',
        }),
      ]),
    ),
    VpcConfig: Type.Optional(
      Type.Intersect([
        VpcConfigSchema,
        Type.Any({
          description:
            'For network connectivity to Amazon Web Services resources in a VPC, specify a list of security groups and subnets in the VPC. When you connect a function to a VPC, it can access resources and the internet only through that VPC. For more information, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/configuration-vpc.html">Configuring a Lambda function to access resources in a VPC</a>.',
        }),
      ]),
    ),
    Environment: Type.Optional(
      Type.Intersect([
        EnvironmentSchema,
        Type.Any({
          description:
            'Environment variables that are accessible from function code during execution.',
        }),
      ]),
    ),
    Runtime: Type.Optional(
      Type.Intersect([
        RuntimeSchema,
        Type.Any({
          description:
            '<p>The identifier of the function\'s <a href="https://docs.aws.amazon.com/lambda/latest/dg/lambda-runtimes.html">runtime</a>. Runtime is required if the deployment package is a .zip file archive.</p> <p>The following list includes deprecated runtimes. For more information, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/lambda-runtimes.html#runtime-support-policy">Runtime deprecation policy</a>.</p>',
        }),
      ]),
    ),
    DeadLetterConfig: Type.Optional(
      Type.Intersect([
        DeadLetterConfigSchema,
        Type.Any({
          description:
            'A dead-letter queue configuration that specifies the queue or topic where Lambda sends asynchronous events when they fail processing. For more information, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/invocation-async.html#invocation-dlq">Dead-letter queues</a>.',
        }),
      ]),
    ),
    KMSKeyArn: Type.Optional(
      Type.Intersect([
        KMSKeyArnSchema,
        Type.Any({
          description:
            "The ARN of the Key Management Service (KMS) customer managed key that's used to encrypt your function's <a href=\"https://docs.aws.amazon.com/lambda/latest/dg/configuration-envvars.html#configuration-envvars-encryption\">environment variables</a>. When <a href=\"https://docs.aws.amazon.com/lambda/latest/dg/snapstart-security.html\">Lambda SnapStart</a> is activated, Lambda also uses this key is to encrypt your function's snapshot. If you deploy your function using a container image, Lambda also uses this key to encrypt your function when it's deployed. Note that this is not the same key that's used to protect your container image in the Amazon Elastic Container Registry (Amazon ECR). If you don't provide a customer managed key, Lambda uses a default service key.",
        }),
      ]),
    ),
    TracingConfig: Type.Optional(
      Type.Intersect([
        TracingConfigSchema,
        Type.Any({
          description:
            'Set <code>Mode</code> to <code>Active</code> to sample and trace a subset of incoming requests with <a href="https://docs.aws.amazon.com/lambda/latest/dg/services-xray.html">X-Ray</a>.',
        }),
      ]),
    ),
    RevisionId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "Update the function only if the revision ID matches the ID that's specified. Use this option to avoid modifying a function that has changed since you last read it.",
        }),
      ]),
    ),
    Layers: Type.Optional(
      Type.Intersect([
        LayerListSchema,
        Type.Any({
          description:
            'A list of <a href="https://docs.aws.amazon.com/lambda/latest/dg/configuration-layers.html">function layers</a> to add to the function\'s execution environment. Specify each layer by its ARN, including the version.',
        }),
      ]),
    ),
    FileSystemConfigs: Type.Optional(
      Type.Intersect([
        FileSystemConfigListSchema,
        Type.Any({ description: 'Connection settings for an Amazon EFS file system.' }),
      ]),
    ),
    ImageConfig: Type.Optional(
      Type.Intersect([
        ImageConfigSchema,
        Type.Any({
          description:
            ' <a href="https://docs.aws.amazon.com/lambda/latest/dg/images-parms.html">Container image configuration values</a> that override the values in the container image Docker file.',
        }),
      ]),
    ),
    EphemeralStorage: Type.Optional(
      Type.Intersect([
        EphemeralStorageSchema,
        Type.Any({
          description:
            "The size of the function's <code>/tmp</code> directory in MB. The default value is 512, but can be any whole number between 512 and 10,240 MB.",
        }),
      ]),
    ),
    SnapStart: Type.Optional(
      Type.Intersect([
        SnapStartSchema,
        Type.Any({
          description:
            'The function\'s <a href="https://docs.aws.amazon.com/lambda/latest/dg/snapstart.html">SnapStart</a> setting.',
        }),
      ]),
    ),
  },
  { ref: 'UpdateFunctionConfigurationRequest' },
)

export type UpdateFunctionConfigurationRequest = Static<
  typeof UpdateFunctionConfigurationRequestSchema
>

export const UpdateFunctionEventInvokeConfigRequestSchema = Type.Object(
  {
    MaximumRetryAttempts: Type.Optional(
      Type.Intersect([
        MaximumRetryAttemptsSchema,
        Type.Any({
          description: 'The maximum number of times to retry when the function returns an error.',
        }),
      ]),
    ),
    MaximumEventAgeInSeconds: Type.Optional(
      Type.Intersect([
        MaximumEventAgeInSecondsSchema,
        Type.Any({
          description:
            'The maximum age of a request that Lambda sends to a function for processing.',
        }),
      ]),
    ),
    DestinationConfig: Type.Optional(
      Type.Intersect([
        DestinationConfigSchema,
        Type.Any({
          description:
            '<p>A destination for events after they have been sent to a function for processing.</p> <p class="title"> <b>Destinations</b> </p> <ul> <li> <p> <b>Function</b> - The Amazon Resource Name (ARN) of a Lambda function.</p> </li> <li> <p> <b>Queue</b> - The ARN of a standard SQS queue.</p> </li> <li> <p> <b>Topic</b> - The ARN of a standard SNS topic.</p> </li> <li> <p> <b>Event Bus</b> - The ARN of an Amazon EventBridge event bus.</p> </li> </ul>',
        }),
      ]),
    ),
  },
  { ref: 'UpdateFunctionEventInvokeConfigRequest' },
)

export type UpdateFunctionEventInvokeConfigRequest = Static<
  typeof UpdateFunctionEventInvokeConfigRequestSchema
>

export const UpdateFunctionUrlConfigRequestSchema = Type.Object(
  {
    AuthType: Type.Optional(
      Type.Intersect([
        FunctionUrlAuthTypeSchema,
        Type.Any({
          description:
            'The type of authentication that your function URL uses. Set to <code>AWS_IAM</code> if you want to restrict access to authenticated users only. Set to <code>NONE</code> if you want to bypass IAM authentication to create a public endpoint. For more information, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/urls-auth.html">Security and auth model for Lambda function URLs</a>.',
        }),
      ]),
    ),
    Cors: Type.Optional(
      Type.Intersect([
        CorsSchema,
        Type.Any({
          description:
            'The <a href="https://developer.mozilla.org/en-US/docs/Web/HTTP/CORS">cross-origin resource sharing (CORS)</a> settings for your function URL.',
        }),
      ]),
    ),
    InvokeMode: Type.Optional(
      Type.Intersect([
        InvokeModeSchema,
        Type.Any({
          description:
            '<p>Use one of the following options:</p> <ul> <li> <p> <code>BUFFERED</code> – This is the default option. Lambda invokes your function using the <code>Invoke</code> API operation. Invocation results are available when the payload is complete. The maximum payload size is 6 MB.</p> </li> <li> <p> <code>RESPONSE_STREAM</code> – Your function streams payload results as they become available. Lambda invokes your function using the <code>InvokeWithResponseStream</code> API operation. The maximum response payload size is 20 MB, however, you can <a href="https://docs.aws.amazon.com/servicequotas/latest/userguide/request-quota-increase.html">request a quota increase</a>.</p> </li> </ul>',
        }),
      ]),
    ),
  },
  { ref: 'UpdateFunctionUrlConfigRequest' },
)

export type UpdateFunctionUrlConfigRequest = Static<typeof UpdateFunctionUrlConfigRequestSchema>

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
