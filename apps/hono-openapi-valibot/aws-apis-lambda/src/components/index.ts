import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const StringSchema = v.pipe(v.string(), v.metadata({ ref: 'String' }))

export type String = v.InferOutput<typeof StringSchema>

export const AddLayerVersionPermissionResponseSchema = v.pipe(
  v.partial(
    v.object({
      Statement: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The permission statement.')),
      ]),
      RevisionId: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('A unique identifier for the current revision of the policy.'),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'AddLayerVersionPermissionResponse' }),
)

export type AddLayerVersionPermissionResponse = v.InferOutput<
  typeof AddLayerVersionPermissionResponseSchema
>

export const ServiceExceptionSchema = v.pipe(v.any(), v.metadata({ ref: 'ServiceException' }))

export type ServiceException = v.InferOutput<typeof ServiceExceptionSchema>

export const ResourceNotFoundExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ResourceNotFoundException' }),
)

export type ResourceNotFoundException = v.InferOutput<typeof ResourceNotFoundExceptionSchema>

export const ResourceConflictExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ResourceConflictException' }),
)

export type ResourceConflictException = v.InferOutput<typeof ResourceConflictExceptionSchema>

export const TooManyRequestsExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'TooManyRequestsException' }),
)

export type TooManyRequestsException = v.InferOutput<typeof TooManyRequestsExceptionSchema>

export const InvalidParameterValueExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidParameterValueException' }),
)

export type InvalidParameterValueException = v.InferOutput<
  typeof InvalidParameterValueExceptionSchema
>

export const PolicyLengthExceededExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'PolicyLengthExceededException' }),
)

export type PolicyLengthExceededException = v.InferOutput<
  typeof PolicyLengthExceededExceptionSchema
>

export const PreconditionFailedExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'PreconditionFailedException' }),
)

export type PreconditionFailedException = v.InferOutput<typeof PreconditionFailedExceptionSchema>

export const AddPermissionResponseSchema = v.pipe(
  v.partial(
    v.object({
      Statement: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description("The permission statement that's added to the function policy."),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'AddPermissionResponse' }),
)

export type AddPermissionResponse = v.InferOutput<typeof AddPermissionResponseSchema>

export const FunctionArnSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /arn:(aws[a-zA-Z-]*)?:lambda:[a-z]{2}(-gov)?-[a-z]+-\d{1}:\d{12}:function:[a-zA-Z0-9-_]+(:(\$LATEST|[a-zA-Z0-9-_]+))?/,
    ),
  ),
  v.metadata({ ref: 'FunctionArn' }),
)

export type FunctionArn = v.InferOutput<typeof FunctionArnSchema>

export const AliasSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/(?!^[0-9]+$)([a-zA-Z0-9-_]+)/),
    v.minCodePoints(1),
    v.maxCodePoints(128),
  ),
  v.metadata({ ref: 'Alias' }),
)

export type Alias = v.InferOutput<typeof AliasSchema>

export const VersionSchema = v.pipe(
  v.pipe(v.string(), v.regex(/(\$LATEST|[0-9]+)/), v.minCodePoints(1), v.maxCodePoints(1024)),
  v.metadata({ ref: 'Version' }),
)

export type Version = v.InferOutput<typeof VersionSchema>

export const DescriptionSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(256)),
  v.metadata({ ref: 'Description' }),
)

export type Description = v.InferOutput<typeof DescriptionSchema>

export const WeightSchema = v.pipe(
  v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
  v.metadata({ ref: 'Weight' }),
)

export type Weight = v.InferOutput<typeof WeightSchema>

export const AdditionalVersionWeightsSchema = v.pipe(
  v.record(v.string(), WeightSchema),
  v.metadata({ ref: 'AdditionalVersionWeights' }),
)

export type AdditionalVersionWeights = v.InferOutput<typeof AdditionalVersionWeightsSchema>

export const AliasRoutingConfigurationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        AdditionalVersionWeights: v.intersect([
          AdditionalVersionWeightsSchema,
          v.pipe(
            v.any(),
            v.description("The second version, and the percentage of traffic that's routed to it."),
          ),
        ]),
      }),
    ),
    v.description(
      'The <a href="https://docs.aws.amazon.com/lambda/latest/dg/lambda-traffic-shifting-using-aliases.html">traffic-shifting</a> configuration of a Lambda function alias.',
    ),
  ),
  v.metadata({ ref: 'AliasRoutingConfiguration' }),
)

export type AliasRoutingConfiguration = v.InferOutput<typeof AliasRoutingConfigurationSchema>

export const AliasConfigurationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        AliasArn: v.intersect([
          FunctionArnSchema,
          v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the alias.')),
        ]),
        Name: v.intersect([AliasSchema, v.pipe(v.any(), v.description('The name of the alias.'))]),
        FunctionVersion: v.intersect([
          VersionSchema,
          v.pipe(v.any(), v.description('The function version that the alias invokes.')),
        ]),
        Description: v.intersect([
          DescriptionSchema,
          v.pipe(v.any(), v.description('A description of the alias.')),
        ]),
        RoutingConfig: v.intersect([
          AliasRoutingConfigurationSchema,
          v.pipe(
            v.any(),
            v.description(
              'The <a href="https://docs.aws.amazon.com/lambda/latest/dg/lambda-traffic-shifting-using-aliases.html">routing configuration</a> of the alias.',
            ),
          ),
        ]),
        RevisionId: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description('A unique identifier that changes when you update the alias.'),
          ),
        ]),
      }),
    ),
    v.description(
      'Provides configuration information about a Lambda function <a href="https://docs.aws.amazon.com/lambda/latest/dg/configuration-aliases.html">alias</a>.',
    ),
  ),
  v.metadata({ ref: 'AliasConfiguration' }),
)

export type AliasConfiguration = v.InferOutput<typeof AliasConfigurationSchema>

export const CodeSigningConfigIdSchema = v.pipe(
  v.pipe(v.string(), v.regex(/csc-[a-zA-Z0-9-_\.]{17}/)),
  v.metadata({ ref: 'CodeSigningConfigId' }),
)

export type CodeSigningConfigId = v.InferOutput<typeof CodeSigningConfigIdSchema>

export const CodeSigningConfigArnSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /arn:(aws[a-zA-Z-]*)?:lambda:[a-z]{2}((-gov)|(-iso(b?)))?-[a-z]+-\d{1}:\d{12}:code-signing-config:csc-[a-z0-9]{17}/,
    ),
    v.maxCodePoints(200),
  ),
  v.metadata({ ref: 'CodeSigningConfigArn' }),
)

export type CodeSigningConfigArn = v.InferOutput<typeof CodeSigningConfigArnSchema>

export const ArnSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /arn:(aws[a-zA-Z0-9-]*):([a-zA-Z0-9\-])+:([a-z]{2}(-gov)?-[a-z]+-\d{1})?:(\d{12})?:(.*)/,
    ),
  ),
  v.metadata({ ref: 'Arn' }),
)

export type Arn = v.InferOutput<typeof ArnSchema>

export const SigningProfileVersionArnsSchema = v.pipe(
  v.pipe(v.array(ArnSchema), v.minLength(1), v.maxLength(20)),
  v.metadata({ ref: 'SigningProfileVersionArns' }),
)

export type SigningProfileVersionArns = v.InferOutput<typeof SigningProfileVersionArnsSchema>

export const AllowedPublishersSchema = v.pipe(
  v.pipe(
    v.object({
      SigningProfileVersionArns: v.intersect([
        SigningProfileVersionArnsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) for each of the signing profiles. A signing profile defines a trusted user who can sign a code package. ',
          ),
        ),
      ]),
    }),
    v.description('List of signing profiles that can sign a code package. '),
  ),
  v.metadata({ ref: 'AllowedPublishers' }),
)

export type AllowedPublishers = v.InferOutput<typeof AllowedPublishersSchema>

export const CodeSigningPolicySchema = v.pipe(
  v.picklist(['Warn', 'Enforce']),
  v.metadata({ ref: 'CodeSigningPolicy' }),
)

export type CodeSigningPolicy = v.InferOutput<typeof CodeSigningPolicySchema>

export const CodeSigningPoliciesSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        UntrustedArtifactOnDeployment: v.intersect([
          CodeSigningPolicySchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>Code signing configuration policy for deployment validation failure. If you set the policy to <code>Enforce</code>, Lambda blocks the deployment request if signature validation checks fail. If you set the policy to <code>Warn</code>, Lambda allows the deployment and creates a CloudWatch log. </p> <p>Default value: <code>Warn</code> </p>',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'Code signing configuration <a href="https://docs.aws.amazon.com/lambda/latest/dg/configuration-codesigning.html#config-codesigning-policies">policies</a> specify the validation failure action for signature mismatch or expiry.',
    ),
  ),
  v.metadata({ ref: 'CodeSigningPolicies' }),
)

export type CodeSigningPolicies = v.InferOutput<typeof CodeSigningPoliciesSchema>

export const TimestampSchema = v.pipe(v.string(), v.metadata({ ref: 'Timestamp' }))

export type Timestamp = v.InferOutput<typeof TimestampSchema>

export const CodeSigningConfigSchema = v.pipe(
  v.pipe(
    v.object({
      CodeSigningConfigId: v.intersect([
        CodeSigningConfigIdSchema,
        v.pipe(v.any(), v.description('Unique identifer for the Code signing configuration.')),
      ]),
      CodeSigningConfigArn: v.intersect([
        CodeSigningConfigArnSchema,
        v.pipe(
          v.any(),
          v.description('The Amazon Resource Name (ARN) of the Code signing configuration.'),
        ),
      ]),
      Description: v.optional(
        v.intersect([
          DescriptionSchema,
          v.pipe(v.any(), v.description('Code signing configuration description.')),
        ]),
      ),
      AllowedPublishers: v.intersect([
        AllowedPublishersSchema,
        v.pipe(v.any(), v.description('List of allowed publishers.')),
      ]),
      CodeSigningPolicies: v.intersect([
        CodeSigningPoliciesSchema,
        v.pipe(
          v.any(),
          v.description(
            'The code signing policy controls the validation failure action for signature mismatch or expiry.',
          ),
        ),
      ]),
      LastModified: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            'The date and time that the Code signing configuration was last modified, in ISO-8601 format (YYYY-MM-DDThh:mm:ss.sTZD). ',
          ),
        ),
      ]),
    }),
    v.description(
      'Details about a <a href="https://docs.aws.amazon.com/lambda/latest/dg/configuration-codesigning.html">Code signing configuration</a>. ',
    ),
  ),
  v.metadata({ ref: 'CodeSigningConfig' }),
)

export type CodeSigningConfig = v.InferOutput<typeof CodeSigningConfigSchema>

export const CreateCodeSigningConfigResponseSchema = v.pipe(
  v.object({
    CodeSigningConfig: v.intersect([
      CodeSigningConfigSchema,
      v.pipe(v.any(), v.description('The code signing configuration.')),
    ]),
  }),
  v.metadata({ ref: 'CreateCodeSigningConfigResponse' }),
)

export type CreateCodeSigningConfigResponse = v.InferOutput<
  typeof CreateCodeSigningConfigResponseSchema
>

export const EventSourcePositionSchema = v.pipe(
  v.picklist(['TRIM_HORIZON', 'LATEST', 'AT_TIMESTAMP']),
  v.metadata({ ref: 'EventSourcePosition' }),
)

export type EventSourcePosition = v.InferOutput<typeof EventSourcePositionSchema>

export const DateSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  v.metadata({ ref: 'Date' }),
)

export type Date = v.InferOutput<typeof DateSchema>

export const BatchSizeSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(10000)),
  v.metadata({ ref: 'BatchSize' }),
)

export type BatchSize = v.InferOutput<typeof BatchSizeSchema>

export const MaximumBatchingWindowInSecondsSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(300)),
  v.metadata({ ref: 'MaximumBatchingWindowInSeconds' }),
)

export type MaximumBatchingWindowInSeconds = v.InferOutput<
  typeof MaximumBatchingWindowInSecondsSchema
>

export const ParallelizationFactorSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(10)),
  v.metadata({ ref: 'ParallelizationFactor' }),
)

export type ParallelizationFactor = v.InferOutput<typeof ParallelizationFactorSchema>

export const PatternSchema = v.pipe(
  v.pipe(v.string(), v.regex(/.*/), v.minCodePoints(0), v.maxCodePoints(4096)),
  v.metadata({ ref: 'Pattern' }),
)

export type Pattern = v.InferOutput<typeof PatternSchema>

export const FilterSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Pattern: v.intersect([
          PatternSchema,
          v.pipe(
            v.any(),
            v.description(
              ' A filter pattern. For more information on the syntax of a filter pattern, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/invocation-eventfiltering.html#filtering-syntax"> Filter rule syntax</a>. ',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      ' A structure within a <code>FilterCriteria</code> object that defines an event filtering pattern. ',
    ),
  ),
  v.metadata({ ref: 'Filter' }),
)

export type Filter = v.InferOutput<typeof FilterSchema>

export const FilterListSchema = v.pipe(v.array(FilterSchema), v.metadata({ ref: 'FilterList' }))

export type FilterList = v.InferOutput<typeof FilterListSchema>

export const FilterCriteriaSchema = v.pipe(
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
  v.metadata({ ref: 'FilterCriteria' }),
)

export type FilterCriteria = v.InferOutput<typeof FilterCriteriaSchema>

export const DestinationArnSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^$|arn:(aws[a-zA-Z0-9-]*):([a-zA-Z0-9\-])+:([a-z]{2}(-gov)?-[a-z]+-\d{1})?:(\d{12})?:(.*)/,
    ),
    v.minCodePoints(0),
    v.maxCodePoints(350),
  ),
  v.metadata({ ref: 'DestinationArn' }),
)

export type DestinationArn = v.InferOutput<typeof DestinationArnSchema>

export const OnSuccessSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Destination: v.intersect([
          DestinationArnSchema,
          v.pipe(
            v.any(),
            v.description('The Amazon Resource Name (ARN) of the destination resource.'),
          ),
        ]),
      }),
    ),
    v.description('A destination for events that were processed successfully.'),
  ),
  v.metadata({ ref: 'OnSuccess' }),
)

export type OnSuccess = v.InferOutput<typeof OnSuccessSchema>

export const OnFailureSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Destination: v.intersect([
          DestinationArnSchema,
          v.pipe(
            v.any(),
            v.description('The Amazon Resource Name (ARN) of the destination resource.'),
          ),
        ]),
      }),
    ),
    v.description('A destination for events that failed processing.'),
  ),
  v.metadata({ ref: 'OnFailure' }),
)

export type OnFailure = v.InferOutput<typeof OnFailureSchema>

export const DestinationConfigSchema = v.pipe(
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
          v.pipe(v.any(), v.description('The destination configuration for failed invocations.')),
        ]),
      }),
    ),
    v.description(
      'A configuration object that specifies the destination of an event after Lambda processes it.',
    ),
  ),
  v.metadata({ ref: 'DestinationConfig' }),
)

export type DestinationConfig = v.InferOutput<typeof DestinationConfigSchema>

export const TopicSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[^.]([a-zA-Z0-9\-_.]+)/), v.minCodePoints(1), v.maxCodePoints(249)),
  v.metadata({ ref: 'Topic' }),
)

export type Topic = v.InferOutput<typeof TopicSchema>

export const TopicsSchema = v.pipe(
  v.pipe(v.array(TopicSchema), v.length(1)),
  v.metadata({ ref: 'Topics' }),
)

export type Topics = v.InferOutput<typeof TopicsSchema>

export const QueueSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[\s\S]*/), v.minCodePoints(1), v.maxCodePoints(1000)),
  v.metadata({ ref: 'Queue' }),
)

export type Queue = v.InferOutput<typeof QueueSchema>

export const QueuesSchema = v.pipe(
  v.pipe(v.array(QueueSchema), v.length(1)),
  v.metadata({ ref: 'Queues' }),
)

export type Queues = v.InferOutput<typeof QueuesSchema>

export const SourceAccessTypeSchema = v.pipe(
  v.picklist([
    'BASIC_AUTH',
    'VPC_SUBNET',
    'VPC_SECURITY_GROUP',
    'SASL_SCRAM_512_AUTH',
    'SASL_SCRAM_256_AUTH',
    'VIRTUAL_HOST',
    'CLIENT_CERTIFICATE_TLS_AUTH',
    'SERVER_ROOT_CA_CERTIFICATE',
  ]),
  v.metadata({ ref: 'SourceAccessType' }),
)

export type SourceAccessType = v.InferOutput<typeof SourceAccessTypeSchema>

export const URISchema = v.pipe(
  v.pipe(v.string(), v.regex(/[a-zA-Z0-9-\/*:_+=.@-]*/), v.minCodePoints(1), v.maxCodePoints(200)),
  v.metadata({ ref: 'URI' }),
)

export type URI = v.InferOutput<typeof URISchema>

export const SourceAccessConfigurationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Type: v.intersect([
          SourceAccessTypeSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The type of authentication protocol, VPC components, or virtual host for your event source. For example: <code>"Type":"SASL_SCRAM_512_AUTH"</code>.</p> <ul> <li> <p> <code>BASIC_AUTH</code> – (Amazon MQ) The Secrets Manager secret that stores your broker credentials.</p> </li> <li> <p> <code>BASIC_AUTH</code> – (Self-managed Apache Kafka) The Secrets Manager ARN of your secret key used for SASL/PLAIN authentication of your Apache Kafka brokers.</p> </li> <li> <p> <code>VPC_SUBNET</code> – (Self-managed Apache Kafka) The subnets associated with your VPC. Lambda connects to these subnets to fetch data from your self-managed Apache Kafka cluster.</p> </li> <li> <p> <code>VPC_SECURITY_GROUP</code> – (Self-managed Apache Kafka) The VPC security group used to manage access to your self-managed Apache Kafka brokers.</p> </li> <li> <p> <code>SASL_SCRAM_256_AUTH</code> – (Self-managed Apache Kafka) The Secrets Manager ARN of your secret key used for SASL SCRAM-256 authentication of your self-managed Apache Kafka brokers.</p> </li> <li> <p> <code>SASL_SCRAM_512_AUTH</code> – (Amazon MSK, Self-managed Apache Kafka) The Secrets Manager ARN of your secret key used for SASL SCRAM-512 authentication of your self-managed Apache Kafka brokers.</p> </li> <li> <p> <code>VIRTUAL_HOST</code> –- (RabbitMQ) The name of the virtual host in your RabbitMQ broker. Lambda uses this RabbitMQ host as the event source. This property cannot be specified in an UpdateEventSourceMapping API call.</p> </li> <li> <p> <code>CLIENT_CERTIFICATE_TLS_AUTH</code> – (Amazon MSK, self-managed Apache Kafka) The Secrets Manager ARN of your secret key containing the certificate chain (X.509 PEM), private key (PKCS#8 PEM), and private key password (optional) used for mutual TLS authentication of your MSK/Apache Kafka brokers.</p> </li> <li> <p> <code>SERVER_ROOT_CA_CERTIFICATE</code> – (Self-managed Apache Kafka) The Secrets Manager ARN of your secret key containing the root CA certificate (X.509 PEM) used for TLS encryption of your Apache Kafka brokers. </p> </li> </ul>',
            ),
          ),
        ]),
        URI: v.intersect([
          URISchema,
          v.pipe(
            v.any(),
            v.description(
              'The value for your chosen configuration in <code>Type</code>. For example: <code>"URI": "arn:aws:secretsmanager:us-east-1:01234567890:secret:MyBrokerSecretName"</code>.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'To secure and define access to your event source, you can specify the authentication protocol, VPC components, or virtual host.',
    ),
  ),
  v.metadata({ ref: 'SourceAccessConfiguration' }),
)

export type SourceAccessConfiguration = v.InferOutput<typeof SourceAccessConfigurationSchema>

export const SourceAccessConfigurationsSchema = v.pipe(
  v.pipe(v.array(SourceAccessConfigurationSchema), v.minLength(0), v.maxLength(22)),
  v.metadata({ ref: 'SourceAccessConfigurations' }),
)

export type SourceAccessConfigurations = v.InferOutput<typeof SourceAccessConfigurationsSchema>

export const EndpointSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(([a-zA-Z0-9]|[a-zA-Z0-9][a-zA-Z0-9\-]*[a-zA-Z0-9])\.)*([A-Za-z0-9]|[A-Za-z0-9][A-Za-z0-9\-]*[A-Za-z0-9]):[0-9]{1,5}/,
    ),
    v.minCodePoints(1),
    v.maxCodePoints(300),
  ),
  v.metadata({ ref: 'Endpoint' }),
)

export type Endpoint = v.InferOutput<typeof EndpointSchema>

export const EndpointListsSchema = v.pipe(
  v.pipe(v.array(EndpointSchema), v.minLength(1), v.maxLength(10)),
  v.metadata({ ref: 'EndpointLists' }),
)

export type EndpointLists = v.InferOutput<typeof EndpointListsSchema>

export const EndpointsSchema = v.pipe(
  v.record(v.string(), EndpointListsSchema),
  v.metadata({ ref: 'Endpoints' }),
)

export type Endpoints = v.InferOutput<typeof EndpointsSchema>

export const SelfManagedEventSourceSchema = v.pipe(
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
  v.metadata({ ref: 'SelfManagedEventSource' }),
)

export type SelfManagedEventSource = v.InferOutput<typeof SelfManagedEventSourceSchema>

export const MaximumRecordAgeInSecondsSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(-1), v.maxValue(604800)),
  v.metadata({ ref: 'MaximumRecordAgeInSeconds' }),
)

export type MaximumRecordAgeInSeconds = v.InferOutput<typeof MaximumRecordAgeInSecondsSchema>

export const BisectBatchOnFunctionErrorSchema = v.pipe(
  v.boolean(),
  v.metadata({ ref: 'BisectBatchOnFunctionError' }),
)

export type BisectBatchOnFunctionError = v.InferOutput<typeof BisectBatchOnFunctionErrorSchema>

export const MaximumRetryAttemptsEventSourceMappingSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(-1), v.maxValue(10000)),
  v.metadata({ ref: 'MaximumRetryAttemptsEventSourceMapping' }),
)

export type MaximumRetryAttemptsEventSourceMapping = v.InferOutput<
  typeof MaximumRetryAttemptsEventSourceMappingSchema
>

export const TumblingWindowInSecondsSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(900)),
  v.metadata({ ref: 'TumblingWindowInSeconds' }),
)

export type TumblingWindowInSeconds = v.InferOutput<typeof TumblingWindowInSecondsSchema>

export const FunctionResponseTypeSchema = v.pipe(
  v.literal('ReportBatchItemFailures'),
  v.metadata({ ref: 'FunctionResponseType' }),
)

export type FunctionResponseType = v.InferOutput<typeof FunctionResponseTypeSchema>

export const FunctionResponseTypeListSchema = v.pipe(
  v.pipe(v.array(FunctionResponseTypeSchema), v.minLength(0), v.maxLength(1)),
  v.metadata({ ref: 'FunctionResponseTypeList' }),
)

export type FunctionResponseTypeList = v.InferOutput<typeof FunctionResponseTypeListSchema>

export const AmazonManagedKafkaEventSourceConfigSchema = v.pipe(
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
  v.metadata({ ref: 'AmazonManagedKafkaEventSourceConfig' }),
)

export type AmazonManagedKafkaEventSourceConfig = v.InferOutput<
  typeof AmazonManagedKafkaEventSourceConfigSchema
>

export const SelfManagedKafkaEventSourceConfigSchema = v.pipe(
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
    v.description('Specific configuration settings for a self-managed Apache Kafka event source.'),
  ),
  v.metadata({ ref: 'SelfManagedKafkaEventSourceConfig' }),
)

export type SelfManagedKafkaEventSourceConfig = v.InferOutput<
  typeof SelfManagedKafkaEventSourceConfigSchema
>

export const MaximumConcurrencySchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(2), v.maxValue(1000)),
  v.metadata({ ref: 'MaximumConcurrency' }),
)

export type MaximumConcurrency = v.InferOutput<typeof MaximumConcurrencySchema>

export const ScalingConfigSchema = v.pipe(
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
  v.metadata({ ref: 'ScalingConfig' }),
)

export type ScalingConfig = v.InferOutput<typeof ScalingConfigSchema>

export const DatabaseNameSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[^ \/\.$\x22]*/), v.minCodePoints(1), v.maxCodePoints(63)),
  v.metadata({ ref: 'DatabaseName' }),
)

export type DatabaseName = v.InferOutput<typeof DatabaseNameSchema>

export const CollectionNameSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/(^(?!(system\x2e)))(^[_a-zA-Z0-9])([^$]*)/),
    v.minCodePoints(1),
    v.maxCodePoints(57),
  ),
  v.metadata({ ref: 'CollectionName' }),
)

export type CollectionName = v.InferOutput<typeof CollectionNameSchema>

export const FullDocumentSchema = v.pipe(
  v.picklist(['UpdateLookup', 'Default']),
  v.metadata({ ref: 'FullDocument' }),
)

export type FullDocument = v.InferOutput<typeof FullDocumentSchema>

export const DocumentDBEventSourceConfigSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        DatabaseName: v.intersect([
          DatabaseNameSchema,
          v.pipe(
            v.any(),
            v.description(' The name of the database to consume within the DocumentDB cluster. '),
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
  v.metadata({ ref: 'DocumentDBEventSourceConfig' }),
)

export type DocumentDBEventSourceConfig = v.InferOutput<typeof DocumentDBEventSourceConfigSchema>

export const EventSourceMappingConfigurationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        UUID: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The identifier of the event source mapping.')),
        ]),
        StartingPosition: v.intersect([
          EventSourcePositionSchema,
          v.pipe(
            v.any(),
            v.description(
              'The position in a stream from which to start reading. Required for Amazon Kinesis and Amazon DynamoDB Stream event sources. <code>AT_TIMESTAMP</code> is supported only for Amazon Kinesis streams, Amazon DocumentDB, Amazon MSK, and self-managed Apache Kafka.',
            ),
          ),
        ]),
        StartingPositionTimestamp: v.intersect([
          DateSchema,
          v.pipe(
            v.any(),
            v.description(
              'With <code>StartingPosition</code> set to <code>AT_TIMESTAMP</code>, the time from which to start reading. <code>StartingPositionTimestamp</code> cannot be in the future.',
            ),
          ),
        ]),
        BatchSize: v.intersect([
          BatchSizeSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The maximum number of records in each batch that Lambda pulls from your stream or queue and sends to your function. Lambda passes all of the records in the batch to the function in a single call, up to the payload limit for synchronous invocation (6 MB).</p> <p>Default value: Varies by service. For Amazon SQS, the default is 10. For all other services, the default is 100.</p> <p>Related setting: When you set <code>BatchSize</code> to a value greater than 10, you must set <code>MaximumBatchingWindowInSeconds</code> to at least 1.</p>',
            ),
          ),
        ]),
        MaximumBatchingWindowInSeconds: v.intersect([
          MaximumBatchingWindowInSecondsSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The maximum amount of time, in seconds, that Lambda spends gathering records before invoking the function. You can configure <code>MaximumBatchingWindowInSeconds</code> to any value from 0 seconds to 300 seconds in increments of seconds.</p> <p>For streams and Amazon SQS event sources, the default batching window is 0 seconds. For Amazon MSK, Self-managed Apache Kafka, Amazon MQ, and DocumentDB event sources, the default batching window is 500 ms. Note that because you can only change <code>MaximumBatchingWindowInSeconds</code> in increments of seconds, you cannot revert back to the 500 ms default batching window after you have changed it. To restore the default batching window, you must create a new event source mapping.</p> <p>Related setting: For streams and Amazon SQS event sources, when you set <code>BatchSize</code> to a value greater than 10, you must set <code>MaximumBatchingWindowInSeconds</code> to at least 1.</p>',
            ),
          ),
        ]),
        ParallelizationFactor: v.intersect([
          ParallelizationFactorSchema,
          v.pipe(
            v.any(),
            v.description(
              '(Kinesis and DynamoDB Streams only) The number of batches to process concurrently from each shard. The default value is 1.',
            ),
          ),
        ]),
        EventSourceArn: v.intersect([
          ArnSchema,
          v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the event source.')),
        ]),
        FilterCriteria: v.intersect([
          FilterCriteriaSchema,
          v.pipe(
            v.any(),
            v.description(
              'An object that defines the filter criteria that determine whether Lambda should process an event. For more information, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/invocation-eventfiltering.html">Lambda event filtering</a>.',
            ),
          ),
        ]),
        FunctionArn: v.intersect([
          FunctionArnSchema,
          v.pipe(v.any(), v.description('The ARN of the Lambda function.')),
        ]),
        LastModified: v.intersect([
          DateSchema,
          v.pipe(
            v.any(),
            v.description(
              'The date that the event source mapping was last updated or that its state changed.',
            ),
          ),
        ]),
        LastProcessingResult: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description('The result of the last Lambda invocation of your function.'),
          ),
        ]),
        State: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The state of the event source mapping. It can be one of the following: <code>Creating</code>, <code>Enabling</code>, <code>Enabled</code>, <code>Disabling</code>, <code>Disabled</code>, <code>Updating</code>, or <code>Deleting</code>.',
            ),
          ),
        ]),
        StateTransitionReason: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'Indicates whether a user or Lambda made the last change to the event source mapping.',
            ),
          ),
        ]),
        DestinationConfig: v.intersect([
          DestinationConfigSchema,
          v.pipe(
            v.any(),
            v.description(
              '(Kinesis and DynamoDB Streams only) An Amazon SQS queue or Amazon SNS topic destination for discarded records.',
            ),
          ),
        ]),
        Topics: v.intersect([
          TopicsSchema,
          v.pipe(v.any(), v.description('The name of the Kafka topic.')),
        ]),
        Queues: v.intersect([
          QueuesSchema,
          v.pipe(
            v.any(),
            v.description(
              ' (Amazon MQ) The name of the Amazon MQ broker destination queue to consume.',
            ),
          ),
        ]),
        SourceAccessConfigurations: v.intersect([
          SourceAccessConfigurationsSchema,
          v.pipe(
            v.any(),
            v.description(
              'An array of the authentication protocol, VPC components, or virtual host to secure and define your event source.',
            ),
          ),
        ]),
        SelfManagedEventSource: v.intersect([
          SelfManagedEventSourceSchema,
          v.pipe(
            v.any(),
            v.description('The self-managed Apache Kafka cluster for your event source.'),
          ),
        ]),
        MaximumRecordAgeInSeconds: v.intersect([
          MaximumRecordAgeInSecondsSchema,
          v.pipe(
            v.any(),
            v.description(
              "<p>(Kinesis and DynamoDB Streams only) Discard records older than the specified age. The default value is -1, which sets the maximum age to infinite. When the value is set to infinite, Lambda never discards old records.</p> <note> <p>The minimum valid value for maximum record age is 60s. Although values less than 60 and greater than -1 fall within the parameter's absolute range, they are not allowed</p> </note>",
            ),
          ),
        ]),
        BisectBatchOnFunctionError: v.intersect([
          BisectBatchOnFunctionErrorSchema,
          v.pipe(
            v.any(),
            v.description(
              '(Kinesis and DynamoDB Streams only) If the function returns an error, split the batch in two and retry. The default value is false.',
            ),
          ),
        ]),
        MaximumRetryAttempts: v.intersect([
          MaximumRetryAttemptsEventSourceMappingSchema,
          v.pipe(
            v.any(),
            v.description(
              '(Kinesis and DynamoDB Streams only) Discard records after the specified number of retries. The default value is -1, which sets the maximum number of retries to infinite. When MaximumRetryAttempts is infinite, Lambda retries failed records until the record expires in the event source.',
            ),
          ),
        ]),
        TumblingWindowInSeconds: v.intersect([
          TumblingWindowInSecondsSchema,
          v.pipe(
            v.any(),
            v.description(
              '(Kinesis and DynamoDB Streams only) The duration in seconds of a processing window for DynamoDB and Kinesis Streams event sources. A value of 0 seconds indicates no tumbling window.',
            ),
          ),
        ]),
        FunctionResponseTypes: v.intersect([
          FunctionResponseTypeListSchema,
          v.pipe(
            v.any(),
            v.description(
              '(Kinesis, DynamoDB Streams, and Amazon SQS) A list of current response type enums applied to the event source mapping.',
            ),
          ),
        ]),
        AmazonManagedKafkaEventSourceConfig: v.intersect([
          AmazonManagedKafkaEventSourceConfigSchema,
          v.pipe(
            v.any(),
            v.description(
              'Specific configuration settings for an Amazon Managed Streaming for Apache Kafka (Amazon MSK) event source.',
            ),
          ),
        ]),
        SelfManagedKafkaEventSourceConfig: v.intersect([
          SelfManagedKafkaEventSourceConfigSchema,
          v.pipe(
            v.any(),
            v.description(
              'Specific configuration settings for a self-managed Apache Kafka event source.',
            ),
          ),
        ]),
        ScalingConfig: v.intersect([
          ScalingConfigSchema,
          v.pipe(
            v.any(),
            v.description(
              '(Amazon SQS only) The scaling configuration for the event source. For more information, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/with-sqs.html#events-sqs-max-concurrency">Configuring maximum concurrency for Amazon SQS event sources</a>.',
            ),
          ),
        ]),
        DocumentDBEventSourceConfig: v.intersect([
          DocumentDBEventSourceConfigSchema,
          v.pipe(
            v.any(),
            v.description('Specific configuration settings for a DocumentDB event source.'),
          ),
        ]),
      }),
    ),
    v.description(
      'A mapping between an Amazon Web Services resource and a Lambda function. For details, see <a>CreateEventSourceMapping</a>.',
    ),
  ),
  v.metadata({ ref: 'EventSourceMappingConfiguration' }),
)

export type EventSourceMappingConfiguration = v.InferOutput<
  typeof EventSourceMappingConfigurationSchema
>

export const NamespacedFunctionNameSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /(arn:(aws[a-zA-Z-]*)?:lambda:)?([a-z]{2}(-gov)?-[a-z]+-\d{1}:)?(\d{12}:)?(function:)?([a-zA-Z0-9-_\.]+)(:(\$LATEST|[a-zA-Z0-9-_]+))?/,
    ),
    v.minCodePoints(1),
    v.maxCodePoints(170),
  ),
  v.metadata({ ref: 'NamespacedFunctionName' }),
)

export type NamespacedFunctionName = v.InferOutput<typeof NamespacedFunctionNameSchema>

export const NameSpacedFunctionArnSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /arn:(aws[a-zA-Z-]*)?:lambda:[a-z]{2}(-gov)?-[a-z]+-\d{1}:\d{12}:function:[a-zA-Z0-9-_\.]+(:(\$LATEST|[a-zA-Z0-9-_]+))?/,
    ),
  ),
  v.metadata({ ref: 'NameSpacedFunctionArn' }),
)

export type NameSpacedFunctionArn = v.InferOutput<typeof NameSpacedFunctionArnSchema>

export const RuntimeSchema = v.pipe(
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
  v.metadata({ ref: 'Runtime' }),
)

export type Runtime = v.InferOutput<typeof RuntimeSchema>

export const RoleArnSchema = v.pipe(
  v.pipe(v.string(), v.regex(/arn:(aws[a-zA-Z-]*)?:iam::\d{12}:role\/?[a-zA-Z_0-9+=,.@\-_\/]+/)),
  v.metadata({ ref: 'RoleArn' }),
)

export type RoleArn = v.InferOutput<typeof RoleArnSchema>

export const HandlerSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[^\s]+/), v.maxCodePoints(128)),
  v.metadata({ ref: 'Handler' }),
)

export type Handler = v.InferOutput<typeof HandlerSchema>

export const LongSchema = v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ ref: 'Long' }))

export type Long = v.InferOutput<typeof LongSchema>

export const TimeoutSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1)),
  v.metadata({ ref: 'Timeout' }),
)

export type Timeout = v.InferOutput<typeof TimeoutSchema>

export const MemorySizeSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(128), v.maxValue(10240)),
  v.metadata({ ref: 'MemorySize' }),
)

export type MemorySize = v.InferOutput<typeof MemorySizeSchema>

export const SubnetIdSchema = v.pipe(v.string(), v.metadata({ ref: 'SubnetId' }))

export type SubnetId = v.InferOutput<typeof SubnetIdSchema>

export const SubnetIdsSchema = v.pipe(
  v.pipe(v.array(SubnetIdSchema), v.maxLength(16)),
  v.metadata({ ref: 'SubnetIds' }),
)

export type SubnetIds = v.InferOutput<typeof SubnetIdsSchema>

export const SecurityGroupIdSchema = v.pipe(v.string(), v.metadata({ ref: 'SecurityGroupId' }))

export type SecurityGroupId = v.InferOutput<typeof SecurityGroupIdSchema>

export const SecurityGroupIdsSchema = v.pipe(
  v.pipe(v.array(SecurityGroupIdSchema), v.maxLength(5)),
  v.metadata({ ref: 'SecurityGroupIds' }),
)

export type SecurityGroupIds = v.InferOutput<typeof SecurityGroupIdsSchema>

export const VpcIdSchema = v.pipe(v.string(), v.metadata({ ref: 'VpcId' }))

export type VpcId = v.InferOutput<typeof VpcIdSchema>

export const VpcConfigResponseSchema = v.pipe(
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
        VpcId: v.intersect([VpcIdSchema, v.pipe(v.any(), v.description('The ID of the VPC.'))]),
      }),
    ),
    v.description('The VPC security groups and subnets that are attached to a Lambda function.'),
  ),
  v.metadata({ ref: 'VpcConfigResponse' }),
)

export type VpcConfigResponse = v.InferOutput<typeof VpcConfigResponseSchema>

export const ResourceArnSchema = v.pipe(
  v.pipe(v.string(), v.regex(/(arn:(aws[a-zA-Z-]*)?:[a-z0-9-.]+:.*)|()/)),
  v.metadata({ ref: 'ResourceArn' }),
)

export type ResourceArn = v.InferOutput<typeof ResourceArnSchema>

export const DeadLetterConfigSchema = v.pipe(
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
  v.metadata({ ref: 'DeadLetterConfig' }),
)

export type DeadLetterConfig = v.InferOutput<typeof DeadLetterConfigSchema>

export const EnvironmentVariableValueSchema = v.pipe(
  v.string(),
  v.metadata({ ref: 'EnvironmentVariableValue' }),
)

export type EnvironmentVariableValue = v.InferOutput<typeof EnvironmentVariableValueSchema>

export const EnvironmentVariablesSchema = v.pipe(
  v.record(v.string(), EnvironmentVariableValueSchema),
  v.metadata({ ref: 'EnvironmentVariables' }),
)

export type EnvironmentVariables = v.InferOutput<typeof EnvironmentVariablesSchema>

export const SensitiveStringSchema = v.pipe(v.string(), v.metadata({ ref: 'SensitiveString' }))

export type SensitiveString = v.InferOutput<typeof SensitiveStringSchema>

export const EnvironmentErrorSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ErrorCode: v.intersect([StringSchema, v.pipe(v.any(), v.description('The error code.'))]),
        Message: v.intersect([
          SensitiveStringSchema,
          v.pipe(v.any(), v.description('The error message.')),
        ]),
      }),
    ),
    v.description("Error messages for environment variables that couldn't be applied."),
  ),
  v.metadata({ ref: 'EnvironmentError' }),
)

export type EnvironmentError = v.InferOutput<typeof EnvironmentErrorSchema>

export const EnvironmentResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Variables: v.intersect([
          EnvironmentVariablesSchema,
          v.pipe(
            v.any(),
            v.description('Environment variable key-value pairs. Omitted from CloudTrail logs.'),
          ),
        ]),
        Error: v.intersect([
          EnvironmentErrorSchema,
          v.pipe(
            v.any(),
            v.description("Error messages for environment variables that couldn't be applied."),
          ),
        ]),
      }),
    ),
    v.description(
      'The results of an operation to update or read environment variables. If the operation succeeds, the response contains the environment variables. If it fails, the response contains details about the error.',
    ),
  ),
  v.metadata({ ref: 'EnvironmentResponse' }),
)

export type EnvironmentResponse = v.InferOutput<typeof EnvironmentResponseSchema>

export const KMSKeyArnSchema = v.pipe(
  v.pipe(v.string(), v.regex(/(arn:(aws[a-zA-Z-]*)?:[a-z0-9-.]+:.*)|()/)),
  v.metadata({ ref: 'KMSKeyArn' }),
)

export type KMSKeyArn = v.InferOutput<typeof KMSKeyArnSchema>

export const TracingModeSchema = v.pipe(
  v.picklist(['Active', 'PassThrough']),
  v.metadata({ ref: 'TracingMode' }),
)

export type TracingMode = v.InferOutput<typeof TracingModeSchema>

export const TracingConfigResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Mode: v.intersect([TracingModeSchema, v.pipe(v.any(), v.description('The tracing mode.'))]),
      }),
    ),
    v.description("The function's X-Ray tracing configuration."),
  ),
  v.metadata({ ref: 'TracingConfigResponse' }),
)

export type TracingConfigResponse = v.InferOutput<typeof TracingConfigResponseSchema>

export const LayerVersionArnSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/arn:[a-zA-Z0-9-]+:lambda:[a-zA-Z0-9-]+:\d{12}:layer:[a-zA-Z0-9-_]+:[0-9]+/),
    v.minCodePoints(1),
    v.maxCodePoints(140),
  ),
  v.metadata({ ref: 'LayerVersionArn' }),
)

export type LayerVersionArn = v.InferOutput<typeof LayerVersionArnSchema>

export const LayerSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Arn: v.intersect([
          LayerVersionArnSchema,
          v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the function layer.')),
        ]),
        CodeSize: v.intersect([
          LongSchema,
          v.pipe(v.any(), v.description('The size of the layer archive in bytes.')),
        ]),
        SigningProfileVersionArn: v.intersect([
          ArnSchema,
          v.pipe(
            v.any(),
            v.description('The Amazon Resource Name (ARN) for a signing profile version.'),
          ),
        ]),
        SigningJobArn: v.intersect([
          ArnSchema,
          v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of a signing job.')),
        ]),
      }),
    ),
    v.description(
      'An <a href="https://docs.aws.amazon.com/lambda/latest/dg/configuration-layers.html">Lambda layer</a>.',
    ),
  ),
  v.metadata({ ref: 'Layer' }),
)

export type Layer = v.InferOutput<typeof LayerSchema>

export const LayersReferenceListSchema = v.pipe(
  v.array(LayerSchema),
  v.metadata({ ref: 'LayersReferenceList' }),
)

export type LayersReferenceList = v.InferOutput<typeof LayersReferenceListSchema>

export const StateSchema = v.pipe(
  v.picklist(['Pending', 'Active', 'Inactive', 'Failed']),
  v.metadata({ ref: 'State' }),
)

export type State = v.InferOutput<typeof StateSchema>

export const StateReasonSchema = v.pipe(v.string(), v.metadata({ ref: 'StateReason' }))

export type StateReason = v.InferOutput<typeof StateReasonSchema>

export const StateReasonCodeSchema = v.pipe(
  v.picklist([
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
  ]),
  v.metadata({ ref: 'StateReasonCode' }),
)

export type StateReasonCode = v.InferOutput<typeof StateReasonCodeSchema>

export const LastUpdateStatusSchema = v.pipe(
  v.picklist(['Successful', 'Failed', 'InProgress']),
  v.metadata({ ref: 'LastUpdateStatus' }),
)

export type LastUpdateStatus = v.InferOutput<typeof LastUpdateStatusSchema>

export const LastUpdateStatusReasonSchema = v.pipe(
  v.string(),
  v.metadata({ ref: 'LastUpdateStatusReason' }),
)

export type LastUpdateStatusReason = v.InferOutput<typeof LastUpdateStatusReasonSchema>

export const LastUpdateStatusReasonCodeSchema = v.pipe(
  v.picklist([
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
  ]),
  v.metadata({ ref: 'LastUpdateStatusReasonCode' }),
)

export type LastUpdateStatusReasonCode = v.InferOutput<typeof LastUpdateStatusReasonCodeSchema>

export const FileSystemArnSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /arn:aws[a-zA-Z-]*:elasticfilesystem:[a-z]{2}((-gov)|(-iso(b?)))?-[a-z]+-\d{1}:\d{12}:access-point\/fsap-[a-f0-9]{17}/,
    ),
    v.maxCodePoints(200),
  ),
  v.metadata({ ref: 'FileSystemArn' }),
)

export type FileSystemArn = v.InferOutput<typeof FileSystemArnSchema>

export const LocalMountPathSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^\/mnt\/[a-zA-Z0-9-_.]+$/), v.maxCodePoints(160)),
  v.metadata({ ref: 'LocalMountPath' }),
)

export type LocalMountPath = v.InferOutput<typeof LocalMountPathSchema>

export const FileSystemConfigSchema = v.pipe(
  v.pipe(
    v.object({
      Arn: v.intersect([
        FileSystemArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of the Amazon EFS access point that provides access to the file system.',
          ),
        ),
      ]),
      LocalMountPath: v.intersect([
        LocalMountPathSchema,
        v.pipe(
          v.any(),
          v.description(
            'The path where the function can access the file system, starting with <code>/mnt/</code>.',
          ),
        ),
      ]),
    }),
    v.description(
      'Details about the connection between a Lambda function and an <a href="https://docs.aws.amazon.com/lambda/latest/dg/configuration-filesystem.html">Amazon EFS file system</a>.',
    ),
  ),
  v.metadata({ ref: 'FileSystemConfig' }),
)

export type FileSystemConfig = v.InferOutput<typeof FileSystemConfigSchema>

export const FileSystemConfigListSchema = v.pipe(
  v.pipe(v.array(FileSystemConfigSchema), v.maxLength(1)),
  v.metadata({ ref: 'FileSystemConfigList' }),
)

export type FileSystemConfigList = v.InferOutput<typeof FileSystemConfigListSchema>

export const PackageTypeSchema = v.pipe(
  v.picklist(['Zip', 'Image']),
  v.metadata({ ref: 'PackageType' }),
)

export type PackageType = v.InferOutput<typeof PackageTypeSchema>

export const StringListSchema = v.pipe(
  v.pipe(v.array(StringSchema), v.maxLength(1500)),
  v.metadata({ ref: 'StringList' }),
)

export type StringList = v.InferOutput<typeof StringListSchema>

export const WorkingDirectorySchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(1000)),
  v.metadata({ ref: 'WorkingDirectory' }),
)

export type WorkingDirectory = v.InferOutput<typeof WorkingDirectorySchema>

export const ImageConfigSchema = v.pipe(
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
  v.metadata({ ref: 'ImageConfig' }),
)

export type ImageConfig = v.InferOutput<typeof ImageConfigSchema>

export const ImageConfigErrorSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ErrorCode: v.intersect([StringSchema, v.pipe(v.any(), v.description('Error code.'))]),
        Message: v.intersect([
          SensitiveStringSchema,
          v.pipe(v.any(), v.description('Error message.')),
        ]),
      }),
    ),
    v.description('Error response to <code>GetFunctionConfiguration</code>.'),
  ),
  v.metadata({ ref: 'ImageConfigError' }),
)

export type ImageConfigError = v.InferOutput<typeof ImageConfigErrorSchema>

export const ImageConfigResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ImageConfig: v.intersect([
          ImageConfigSchema,
          v.pipe(
            v.any(),
            v.description('Configuration values that override the container image Dockerfile.'),
          ),
        ]),
        Error: v.intersect([
          ImageConfigErrorSchema,
          v.pipe(
            v.any(),
            v.description('Error response to <code>GetFunctionConfiguration</code>.'),
          ),
        ]),
      }),
    ),
    v.description('Response to a <code>GetFunctionConfiguration</code> request.'),
  ),
  v.metadata({ ref: 'ImageConfigResponse' }),
)

export type ImageConfigResponse = v.InferOutput<typeof ImageConfigResponseSchema>

export const ArchitectureSchema = v.pipe(
  v.picklist(['x86_64', 'arm64']),
  v.metadata({ ref: 'Architecture' }),
)

export type Architecture = v.InferOutput<typeof ArchitectureSchema>

export const ArchitecturesListSchema = v.pipe(
  v.pipe(v.array(ArchitectureSchema), v.length(1)),
  v.metadata({ ref: 'ArchitecturesList' }),
)

export type ArchitecturesList = v.InferOutput<typeof ArchitecturesListSchema>

export const EphemeralStorageSizeSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(512), v.maxValue(10240)),
  v.metadata({ ref: 'EphemeralStorageSize' }),
)

export type EphemeralStorageSize = v.InferOutput<typeof EphemeralStorageSizeSchema>

export const EphemeralStorageSchema = v.pipe(
  v.pipe(
    v.object({
      Size: v.intersect([
        EphemeralStorageSizeSchema,
        v.pipe(v.any(), v.description("The size of the function's <code>/tmp</code> directory.")),
      ]),
    }),
    v.description(
      "The size of the function's <code>/tmp</code> directory in MB. The default value is 512, but it can be any whole number between 512 and 10,240 MB.",
    ),
  ),
  v.metadata({ ref: 'EphemeralStorage' }),
)

export type EphemeralStorage = v.InferOutput<typeof EphemeralStorageSchema>

export const SnapStartApplyOnSchema = v.pipe(
  v.picklist(['PublishedVersions', 'None']),
  v.metadata({ ref: 'SnapStartApplyOn' }),
)

export type SnapStartApplyOn = v.InferOutput<typeof SnapStartApplyOnSchema>

export const SnapStartOptimizationStatusSchema = v.pipe(
  v.picklist(['On', 'Off']),
  v.metadata({ ref: 'SnapStartOptimizationStatus' }),
)

export type SnapStartOptimizationStatus = v.InferOutput<typeof SnapStartOptimizationStatusSchema>

export const SnapStartResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ApplyOn: v.intersect([
          SnapStartApplyOnSchema,
          v.pipe(
            v.any(),
            v.description(
              'When set to <code>PublishedVersions</code>, Lambda creates a snapshot of the execution environment when you publish a function version.',
            ),
          ),
        ]),
        OptimizationStatus: v.intersect([
          SnapStartOptimizationStatusSchema,
          v.pipe(
            v.any(),
            v.description(
              'When you provide a <a href="https://docs.aws.amazon.com/lambda/latest/dg/configuration-versions.html#versioning-versions-using">qualified Amazon Resource Name (ARN)</a>, this response element indicates whether SnapStart is activated for the specified function version.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'The function\'s <a href="https://docs.aws.amazon.com/lambda/latest/dg/snapstart.html">SnapStart</a> setting.',
    ),
  ),
  v.metadata({ ref: 'SnapStartResponse' }),
)

export type SnapStartResponse = v.InferOutput<typeof SnapStartResponseSchema>

export const RuntimeVersionArnSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/^arn:(aws[a-zA-Z-]*):lambda:[a-z]{2}((-gov)|(-iso(b?)))?-[a-z]+-\d{1}::runtime:.+$/),
    v.minCodePoints(26),
    v.maxCodePoints(2048),
  ),
  v.metadata({ ref: 'RuntimeVersionArn' }),
)

export type RuntimeVersionArn = v.InferOutput<typeof RuntimeVersionArnSchema>

export const RuntimeVersionErrorSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ErrorCode: v.intersect([StringSchema, v.pipe(v.any(), v.description('The error code.'))]),
        Message: v.intersect([
          SensitiveStringSchema,
          v.pipe(v.any(), v.description('The error message.')),
        ]),
      }),
    ),
    v.description(
      'Any error returned when the runtime version information for the function could not be retrieved.',
    ),
  ),
  v.metadata({ ref: 'RuntimeVersionError' }),
)

export type RuntimeVersionError = v.InferOutput<typeof RuntimeVersionErrorSchema>

export const RuntimeVersionConfigSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        RuntimeVersionArn: v.intersect([
          RuntimeVersionArnSchema,
          v.pipe(
            v.any(),
            v.description('The ARN of the runtime version you want the function to use.'),
          ),
        ]),
        Error: v.intersect([
          RuntimeVersionErrorSchema,
          v.pipe(
            v.any(),
            v.description(
              'Error response when Lambda is unable to retrieve the runtime version for a function.',
            ),
          ),
        ]),
      }),
    ),
    v.description('The ARN of the runtime and any errors that occured.'),
  ),
  v.metadata({ ref: 'RuntimeVersionConfig' }),
)

export type RuntimeVersionConfig = v.InferOutput<typeof RuntimeVersionConfigSchema>

export const FunctionConfigurationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        FunctionName: v.intersect([
          NamespacedFunctionNameSchema,
          v.pipe(v.any(), v.description('The name of the function.')),
        ]),
        FunctionArn: v.intersect([
          NameSpacedFunctionArnSchema,
          v.pipe(v.any(), v.description("The function's Amazon Resource Name (ARN).")),
        ]),
        Runtime: v.intersect([
          RuntimeSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The identifier of the function\'s <a href="https://docs.aws.amazon.com/lambda/latest/dg/lambda-runtimes.html">runtime</a>. Runtime is required if the deployment package is a .zip file archive.</p> <p>The following list includes deprecated runtimes. For more information, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/lambda-runtimes.html#runtime-support-policy">Runtime deprecation policy</a>.</p>',
            ),
          ),
        ]),
        Role: v.intersect([
          RoleArnSchema,
          v.pipe(v.any(), v.description("The function's execution role.")),
        ]),
        Handler: v.intersect([
          HandlerSchema,
          v.pipe(
            v.any(),
            v.description('The function that Lambda calls to begin running your function.'),
          ),
        ]),
        CodeSize: v.intersect([
          LongSchema,
          v.pipe(
            v.any(),
            v.description("The size of the function's deployment package, in bytes."),
          ),
        ]),
        Description: v.intersect([
          DescriptionSchema,
          v.pipe(v.any(), v.description("The function's description.")),
        ]),
        Timeout: v.intersect([
          TimeoutSchema,
          v.pipe(
            v.any(),
            v.description(
              'The amount of time in seconds that Lambda allows a function to run before stopping it.',
            ),
          ),
        ]),
        MemorySize: v.intersect([
          MemorySizeSchema,
          v.pipe(
            v.any(),
            v.description('The amount of memory available to the function at runtime.'),
          ),
        ]),
        LastModified: v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description(
              'The date and time that the function was last updated, in <a href="https://www.w3.org/TR/NOTE-datetime">ISO-8601 format</a> (YYYY-MM-DDThh:mm:ss.sTZD).',
            ),
          ),
        ]),
        CodeSha256: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description("The SHA256 hash of the function's deployment package.")),
        ]),
        Version: v.intersect([
          VersionSchema,
          v.pipe(v.any(), v.description('The version of the Lambda function.')),
        ]),
        VpcConfig: v.intersect([
          VpcConfigResponseSchema,
          v.pipe(v.any(), v.description("The function's networking configuration.")),
        ]),
        DeadLetterConfig: v.intersect([
          DeadLetterConfigSchema,
          v.pipe(v.any(), v.description("The function's dead letter queue.")),
        ]),
        Environment: v.intersect([
          EnvironmentResponseSchema,
          v.pipe(
            v.any(),
            v.description(
              'The function\'s <a href="https://docs.aws.amazon.com/lambda/latest/dg/configuration-envvars.html">environment variables</a>. Omitted from CloudTrail logs.',
            ),
          ),
        ]),
        KMSKeyArn: v.intersect([
          KMSKeyArnSchema,
          v.pipe(
            v.any(),
            v.description(
              'The KMS key that\'s used to encrypt the function\'s <a href="https://docs.aws.amazon.com/lambda/latest/dg/configuration-envvars.html#configuration-envvars-encryption">environment variables</a>. When <a href="https://docs.aws.amazon.com/lambda/latest/dg/snapstart-security.html">Lambda SnapStart</a> is activated, this key is also used to encrypt the function\'s snapshot. This key is returned only if you\'ve configured a customer managed key.',
            ),
          ),
        ]),
        TracingConfig: v.intersect([
          TracingConfigResponseSchema,
          v.pipe(v.any(), v.description("The function's X-Ray tracing configuration.")),
        ]),
        MasterArn: v.intersect([
          FunctionArnSchema,
          v.pipe(
            v.any(),
            v.description('For Lambda@Edge functions, the ARN of the main function.'),
          ),
        ]),
        RevisionId: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The latest updated revision of the function or alias.')),
        ]),
        Layers: v.intersect([
          LayersReferenceListSchema,
          v.pipe(
            v.any(),
            v.description(
              'The function\'s <a href="https://docs.aws.amazon.com/lambda/latest/dg/configuration-layers.html">layers</a>.',
            ),
          ),
        ]),
        State: v.intersect([
          StateSchema,
          v.pipe(
            v.any(),
            v.description(
              'The current state of the function. When the state is <code>Inactive</code>, you can reactivate the function by invoking it.',
            ),
          ),
        ]),
        StateReason: v.intersect([
          StateReasonSchema,
          v.pipe(v.any(), v.description("The reason for the function's current state.")),
        ]),
        StateReasonCode: v.intersect([
          StateReasonCodeSchema,
          v.pipe(
            v.any(),
            v.description(
              "The reason code for the function's current state. When the code is <code>Creating</code>, you can't invoke or modify the function.",
            ),
          ),
        ]),
        LastUpdateStatus: v.intersect([
          LastUpdateStatusSchema,
          v.pipe(
            v.any(),
            v.description(
              'The status of the last update that was performed on the function. This is first set to <code>Successful</code> after function creation completes.',
            ),
          ),
        ]),
        LastUpdateStatusReason: v.intersect([
          LastUpdateStatusReasonSchema,
          v.pipe(
            v.any(),
            v.description('The reason for the last update that was performed on the function.'),
          ),
        ]),
        LastUpdateStatusReasonCode: v.intersect([
          LastUpdateStatusReasonCodeSchema,
          v.pipe(
            v.any(),
            v.description(
              'The reason code for the last update that was performed on the function.',
            ),
          ),
        ]),
        FileSystemConfigs: v.intersect([
          FileSystemConfigListSchema,
          v.pipe(
            v.any(),
            v.description(
              'Connection settings for an <a href="https://docs.aws.amazon.com/lambda/latest/dg/configuration-filesystem.html">Amazon EFS file system</a>.',
            ),
          ),
        ]),
        PackageType: v.intersect([
          PackageTypeSchema,
          v.pipe(
            v.any(),
            v.description(
              'The type of deployment package. Set to <code>Image</code> for container image and set <code>Zip</code> for .zip file archive.',
            ),
          ),
        ]),
        ImageConfigResponse: v.intersect([
          ImageConfigResponseSchema,
          v.pipe(v.any(), v.description("The function's image configuration values.")),
        ]),
        SigningProfileVersionArn: v.intersect([
          ArnSchema,
          v.pipe(v.any(), v.description('The ARN of the signing profile version.')),
        ]),
        SigningJobArn: v.intersect([
          ArnSchema,
          v.pipe(v.any(), v.description('The ARN of the signing job.')),
        ]),
        Architectures: v.intersect([
          ArchitecturesListSchema,
          v.pipe(
            v.any(),
            v.description(
              'The instruction set architecture that the function supports. Architecture is a string array with one of the valid values. The default architecture value is <code>x86_64</code>.',
            ),
          ),
        ]),
        EphemeralStorage: v.intersect([
          EphemeralStorageSchema,
          v.pipe(
            v.any(),
            v.description(
              'The size of the function’s <code>/tmp</code> directory in MB. The default value is 512, but it can be any whole number between 512 and 10,240 MB.',
            ),
          ),
        ]),
        SnapStart: v.intersect([
          SnapStartResponseSchema,
          v.pipe(
            v.any(),
            v.description(
              'Set <code>ApplyOn</code> to <code>PublishedVersions</code> to create a snapshot of the initialized execution environment when you publish a function version. For more information, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/snapstart.html">Improving startup performance with Lambda SnapStart</a>.',
            ),
          ),
        ]),
        RuntimeVersionConfig: v.intersect([
          RuntimeVersionConfigSchema,
          v.pipe(v.any(), v.description('The ARN of the runtime and any errors that occured.')),
        ]),
      }),
    ),
    v.description("Details about a function's configuration."),
  ),
  v.metadata({ ref: 'FunctionConfiguration' }),
)

export type FunctionConfiguration = v.InferOutput<typeof FunctionConfigurationSchema>

export const BlobSchema = v.pipe(v.string(), v.metadata({ ref: 'Blob' }))

export type Blob = v.InferOutput<typeof BlobSchema>

export const S3BucketSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/^[0-9A-Za-z\.\-_]*(?<!\.)$/),
    v.minCodePoints(3),
    v.maxCodePoints(63),
  ),
  v.metadata({ ref: 'S3Bucket' }),
)

export type S3Bucket = v.InferOutput<typeof S3BucketSchema>

export const S3KeySchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024)),
  v.metadata({ ref: 'S3Key' }),
)

export type S3Key = v.InferOutput<typeof S3KeySchema>

export const S3ObjectVersionSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024)),
  v.metadata({ ref: 'S3ObjectVersion' }),
)

export type S3ObjectVersion = v.InferOutput<typeof S3ObjectVersionSchema>

export const TagValueSchema = v.pipe(v.string(), v.metadata({ ref: 'TagValue' }))

export type TagValue = v.InferOutput<typeof TagValueSchema>

export const CodeStorageExceededExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'CodeStorageExceededException' }),
)

export type CodeStorageExceededException = v.InferOutput<typeof CodeStorageExceededExceptionSchema>

export const CodeVerificationFailedExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'CodeVerificationFailedException' }),
)

export type CodeVerificationFailedException = v.InferOutput<
  typeof CodeVerificationFailedExceptionSchema
>

export const InvalidCodeSignatureExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidCodeSignatureException' }),
)

export type InvalidCodeSignatureException = v.InferOutput<
  typeof InvalidCodeSignatureExceptionSchema
>

export const CodeSigningConfigNotFoundExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'CodeSigningConfigNotFoundException' }),
)

export type CodeSigningConfigNotFoundException = v.InferOutput<
  typeof CodeSigningConfigNotFoundExceptionSchema
>

export const FunctionUrlSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(40), v.maxCodePoints(100)),
  v.metadata({ ref: 'FunctionUrl' }),
)

export type FunctionUrl = v.InferOutput<typeof FunctionUrlSchema>

export const FunctionUrlAuthTypeSchema = v.pipe(
  v.picklist(['NONE', 'AWS_IAM']),
  v.metadata({ ref: 'FunctionUrlAuthType' }),
)

export type FunctionUrlAuthType = v.InferOutput<typeof FunctionUrlAuthTypeSchema>

export const AllowCredentialsSchema = v.pipe(v.boolean(), v.metadata({ ref: 'AllowCredentials' }))

export type AllowCredentials = v.InferOutput<typeof AllowCredentialsSchema>

export const HeaderSchema = v.pipe(
  v.pipe(v.string(), v.regex(/.*/), v.maxCodePoints(1024)),
  v.metadata({ ref: 'Header' }),
)

export type Header = v.InferOutput<typeof HeaderSchema>

export const HeadersListSchema = v.pipe(
  v.pipe(v.array(HeaderSchema), v.maxLength(100)),
  v.metadata({ ref: 'HeadersList' }),
)

export type HeadersList = v.InferOutput<typeof HeadersListSchema>

export const MethodSchema = v.pipe(
  v.pipe(v.string(), v.regex(/.*/), v.maxCodePoints(6)),
  v.metadata({ ref: 'Method' }),
)

export type Method = v.InferOutput<typeof MethodSchema>

export const AllowMethodsListSchema = v.pipe(
  v.pipe(v.array(MethodSchema), v.maxLength(6)),
  v.metadata({ ref: 'AllowMethodsList' }),
)

export type AllowMethodsList = v.InferOutput<typeof AllowMethodsListSchema>

export const OriginSchema = v.pipe(
  v.pipe(v.string(), v.regex(/.*/), v.minCodePoints(1), v.maxCodePoints(253)),
  v.metadata({ ref: 'Origin' }),
)

export type Origin = v.InferOutput<typeof OriginSchema>

export const AllowOriginsListSchema = v.pipe(
  v.pipe(v.array(OriginSchema), v.maxLength(100)),
  v.metadata({ ref: 'AllowOriginsList' }),
)

export type AllowOriginsList = v.InferOutput<typeof AllowOriginsListSchema>

export const MaxAgeSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(86400)),
  v.metadata({ ref: 'MaxAge' }),
)

export type MaxAge = v.InferOutput<typeof MaxAgeSchema>

export const CorsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        AllowCredentials: v.intersect([
          AllowCredentialsSchema,
          v.pipe(
            v.any(),
            v.description(
              'Whether to allow cookies or other credentials in requests to your function URL. The default is <code>false</code>.',
            ),
          ),
        ]),
        AllowHeaders: v.intersect([
          HeadersListSchema,
          v.pipe(
            v.any(),
            v.description(
              'The HTTP headers that origins can include in requests to your function URL. For example: <code>Date</code>, <code>Keep-Alive</code>, <code>X-Custom-Header</code>.',
            ),
          ),
        ]),
        AllowMethods: v.intersect([
          AllowMethodsListSchema,
          v.pipe(
            v.any(),
            v.description(
              'The HTTP methods that are allowed when calling your function URL. For example: <code>GET</code>, <code>POST</code>, <code>DELETE</code>, or the wildcard character (<code>*</code>).',
            ),
          ),
        ]),
        AllowOrigins: v.intersect([
          AllowOriginsListSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The origins that can access your function URL. You can list any number of specific origins, separated by a comma. For example: <code>https://www.example.com</code>, <code>http://localhost:60905</code>.</p> <p>Alternatively, you can grant access to all origins using the wildcard character (<code>*</code>).</p>',
            ),
          ),
        ]),
        ExposeHeaders: v.intersect([
          HeadersListSchema,
          v.pipe(
            v.any(),
            v.description(
              'The HTTP headers in your function response that you want to expose to origins that call your function URL. For example: <code>Date</code>, <code>Keep-Alive</code>, <code>X-Custom-Header</code>.',
            ),
          ),
        ]),
        MaxAge: v.intersect([
          MaxAgeSchema,
          v.pipe(
            v.any(),
            v.description(
              "The maximum amount of time, in seconds, that web browsers can cache results of a preflight request. By default, this is set to <code>0</code>, which means that the browser doesn't cache results.",
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'The <a href="https://developer.mozilla.org/en-US/docs/Web/HTTP/CORS">cross-origin resource sharing (CORS)</a> settings for your Lambda function URL. Use CORS to grant access to your function URL from any origin. You can also use CORS to control access for specific HTTP headers and methods in requests to your function URL.',
    ),
  ),
  v.metadata({ ref: 'Cors' }),
)

export type Cors = v.InferOutput<typeof CorsSchema>

export const InvokeModeSchema = v.pipe(
  v.picklist(['BUFFERED', 'RESPONSE_STREAM']),
  v.metadata({ ref: 'InvokeMode' }),
)

export type InvokeMode = v.InferOutput<typeof InvokeModeSchema>

export const CreateFunctionUrlConfigResponseSchema = v.pipe(
  v.object({
    FunctionUrl: v.intersect([
      FunctionUrlSchema,
      v.pipe(v.any(), v.description('The HTTP URL endpoint for your function.')),
    ]),
    FunctionArn: v.intersect([
      FunctionArnSchema,
      v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of your function.')),
    ]),
    AuthType: v.intersect([
      FunctionUrlAuthTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'The type of authentication that your function URL uses. Set to <code>AWS_IAM</code> if you want to restrict access to authenticated users only. Set to <code>NONE</code> if you want to bypass IAM authentication to create a public endpoint. For more information, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/urls-auth.html">Security and auth model for Lambda function URLs</a>.',
        ),
      ),
    ]),
    Cors: v.optional(
      v.intersect([
        CorsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The <a href="https://developer.mozilla.org/en-US/docs/Web/HTTP/CORS">cross-origin resource sharing (CORS)</a> settings for your function URL.',
          ),
        ),
      ]),
    ),
    CreationTime: v.intersect([
      TimestampSchema,
      v.pipe(
        v.any(),
        v.description(
          'When the function URL was created, in <a href="https://www.w3.org/TR/NOTE-datetime">ISO-8601 format</a> (YYYY-MM-DDThh:mm:ss.sTZD).',
        ),
      ),
    ]),
    InvokeMode: v.optional(
      v.intersect([
        InvokeModeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Use one of the following options:</p> <ul> <li> <p> <code>BUFFERED</code> – This is the default option. Lambda invokes your function using the <code>Invoke</code> API operation. Invocation results are available when the payload is complete. The maximum payload size is 6 MB.</p> </li> <li> <p> <code>RESPONSE_STREAM</code> – Your function streams payload results as they become available. Lambda invokes your function using the <code>InvokeWithResponseStream</code> API operation. The maximum response payload size is 20 MB, however, you can <a href="https://docs.aws.amazon.com/servicequotas/latest/userguide/request-quota-increase.html">request a quota increase</a>.</p> </li> </ul>',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'CreateFunctionUrlConfigResponse' }),
)

export type CreateFunctionUrlConfigResponse = v.InferOutput<
  typeof CreateFunctionUrlConfigResponseSchema
>

export const DeleteCodeSigningConfigResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteCodeSigningConfigResponse' }),
)

export type DeleteCodeSigningConfigResponse = v.InferOutput<
  typeof DeleteCodeSigningConfigResponseSchema
>

export const ResourceInUseExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ResourceInUseException' }),
)

export type ResourceInUseException = v.InferOutput<typeof ResourceInUseExceptionSchema>

export const IntegerSchema = v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ ref: 'Integer' }))

export type Integer = v.InferOutput<typeof IntegerSchema>

export const UnreservedConcurrentExecutionsSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(0)),
  v.metadata({ ref: 'UnreservedConcurrentExecutions' }),
)

export type UnreservedConcurrentExecutions = v.InferOutput<
  typeof UnreservedConcurrentExecutionsSchema
>

export const AccountLimitSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        TotalCodeSize: v.intersect([
          LongSchema,
          v.pipe(
            v.any(),
            v.description(
              'The amount of storage space that you can use for all deployment packages and layer archives.',
            ),
          ),
        ]),
        CodeSizeUnzipped: v.intersect([
          LongSchema,
          v.pipe(
            v.any(),
            v.description(
              "The maximum size of a function's deployment package and layers when they're extracted.",
            ),
          ),
        ]),
        CodeSizeZipped: v.intersect([
          LongSchema,
          v.pipe(
            v.any(),
            v.description(
              "The maximum size of a deployment package when it's uploaded directly to Lambda. Use Amazon S3 for larger files.",
            ),
          ),
        ]),
        ConcurrentExecutions: v.intersect([
          IntegerSchema,
          v.pipe(v.any(), v.description('The maximum number of simultaneous function executions.')),
        ]),
        UnreservedConcurrentExecutions: v.intersect([
          UnreservedConcurrentExecutionsSchema,
          v.pipe(
            v.any(),
            v.description(
              "The maximum number of simultaneous function executions, minus the capacity that's reserved for individual functions with <a>PutFunctionConcurrency</a>.",
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'Limits that are related to concurrency and storage. All file and storage sizes are in bytes.',
    ),
  ),
  v.metadata({ ref: 'AccountLimit' }),
)

export type AccountLimit = v.InferOutput<typeof AccountLimitSchema>

export const AccountUsageSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        TotalCodeSize: v.intersect([
          LongSchema,
          v.pipe(
            v.any(),
            v.description(
              "The amount of storage space, in bytes, that's being used by deployment packages and layer archives.",
            ),
          ),
        ]),
        FunctionCount: v.intersect([
          LongSchema,
          v.pipe(v.any(), v.description('The number of Lambda functions.')),
        ]),
      }),
    ),
    v.description('The number of functions and amount of storage in use.'),
  ),
  v.metadata({ ref: 'AccountUsage' }),
)

export type AccountUsage = v.InferOutput<typeof AccountUsageSchema>

export const GetAccountSettingsResponseSchema = v.pipe(
  v.partial(
    v.object({
      AccountLimit: v.intersect([
        AccountLimitSchema,
        v.pipe(v.any(), v.description('Limits that are related to concurrency and code storage.')),
      ]),
      AccountUsage: v.intersect([
        AccountUsageSchema,
        v.pipe(v.any(), v.description('The number of functions and amount of storage in use.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetAccountSettingsResponse' }),
)

export type GetAccountSettingsResponse = v.InferOutput<typeof GetAccountSettingsResponseSchema>

export const GetCodeSigningConfigResponseSchema = v.pipe(
  v.object({
    CodeSigningConfig: v.intersect([
      CodeSigningConfigSchema,
      v.pipe(v.any(), v.description('The code signing configuration')),
    ]),
  }),
  v.metadata({ ref: 'GetCodeSigningConfigResponse' }),
)

export type GetCodeSigningConfigResponse = v.InferOutput<typeof GetCodeSigningConfigResponseSchema>

export const FunctionCodeLocationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        RepositoryType: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description("The service that's hosting the file.")),
        ]),
        Location: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description('A presigned URL that you can use to download the deployment package.'),
          ),
        ]),
        ImageUri: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('URI of a container image in the Amazon ECR registry.')),
        ]),
        ResolvedImageUri: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The resolved URI for the image.')),
        ]),
      }),
    ),
    v.description("Details about a function's deployment package."),
  ),
  v.metadata({ ref: 'FunctionCodeLocation' }),
)

export type FunctionCodeLocation = v.InferOutput<typeof FunctionCodeLocationSchema>

export const TagsSchema = v.pipe(v.record(v.string(), TagValueSchema), v.metadata({ ref: 'Tags' }))

export type Tags = v.InferOutput<typeof TagsSchema>

export const ReservedConcurrentExecutionsSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(0)),
  v.metadata({ ref: 'ReservedConcurrentExecutions' }),
)

export type ReservedConcurrentExecutions = v.InferOutput<typeof ReservedConcurrentExecutionsSchema>

export const ConcurrencySchema = v.pipe(
  v.partial(
    v.object({
      ReservedConcurrentExecutions: v.intersect([
        ReservedConcurrentExecutionsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The number of concurrent executions that are reserved for this function. For more information, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/configuration-concurrency.html">Managing Lambda reserved concurrency</a>.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'Concurrency' }),
)

export type Concurrency = v.InferOutput<typeof ConcurrencySchema>

export const GetFunctionResponseSchema = v.pipe(
  v.partial(
    v.object({
      Configuration: v.intersect([
        FunctionConfigurationSchema,
        v.pipe(v.any(), v.description('The configuration of the function or version.')),
      ]),
      Code: v.intersect([
        FunctionCodeLocationSchema,
        v.pipe(v.any(), v.description('The deployment package of the function or version.')),
      ]),
      Tags: v.intersect([
        TagsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The function\'s <a href="https://docs.aws.amazon.com/lambda/latest/dg/tagging.html">tags</a>.',
          ),
        ),
      ]),
      Concurrency: v.intersect([
        ConcurrencySchema,
        v.pipe(
          v.any(),
          v.description(
            'The function\'s <a href="https://docs.aws.amazon.com/lambda/latest/dg/concurrent-executions.html">reserved concurrency</a>.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetFunctionResponse' }),
)

export type GetFunctionResponse = v.InferOutput<typeof GetFunctionResponseSchema>

export const FunctionNameSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /(arn:(aws[a-zA-Z-]*)?:lambda:)?([a-z]{2}(-gov)?-[a-z]+-\d{1}:)?(\d{12}:)?(function:)?([a-zA-Z0-9-_]+)(:(\$LATEST|[a-zA-Z0-9-_]+))?/,
    ),
    v.minCodePoints(1),
    v.maxCodePoints(140),
  ),
  v.metadata({ ref: 'FunctionName' }),
)

export type FunctionName = v.InferOutput<typeof FunctionNameSchema>

export const GetFunctionCodeSigningConfigResponseSchema = v.pipe(
  v.object({
    CodeSigningConfigArn: v.intersect([
      CodeSigningConfigArnSchema,
      v.pipe(
        v.any(),
        v.description('The The Amazon Resource Name (ARN) of the code signing configuration.'),
      ),
    ]),
    FunctionName: v.intersect([
      FunctionNameSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The name of the Lambda function.</p> <p class="title"> <b>Name formats</b> </p> <ul> <li> <p> <b>Function name</b> - <code>MyFunction</code>.</p> </li> <li> <p> <b>Function ARN</b> - <code>arn:aws:lambda:us-west-2:123456789012:function:MyFunction</code>.</p> </li> <li> <p> <b>Partial ARN</b> - <code>123456789012:function:MyFunction</code>.</p> </li> </ul> <p>The length constraint applies only to the full ARN. If you specify only the function name, it is limited to 64 characters in length.</p>',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'GetFunctionCodeSigningConfigResponse' }),
)

export type GetFunctionCodeSigningConfigResponse = v.InferOutput<
  typeof GetFunctionCodeSigningConfigResponseSchema
>

export const GetFunctionConcurrencyResponseSchema = v.pipe(
  v.partial(
    v.object({
      ReservedConcurrentExecutions: v.intersect([
        ReservedConcurrentExecutionsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The number of simultaneous executions that are reserved for the function.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetFunctionConcurrencyResponse' }),
)

export type GetFunctionConcurrencyResponse = v.InferOutput<
  typeof GetFunctionConcurrencyResponseSchema
>

export const MaximumRetryAttemptsSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2)),
  v.metadata({ ref: 'MaximumRetryAttempts' }),
)

export type MaximumRetryAttempts = v.InferOutput<typeof MaximumRetryAttemptsSchema>

export const MaximumEventAgeInSecondsSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(60), v.maxValue(21600)),
  v.metadata({ ref: 'MaximumEventAgeInSeconds' }),
)

export type MaximumEventAgeInSeconds = v.InferOutput<typeof MaximumEventAgeInSecondsSchema>

export const FunctionEventInvokeConfigSchema = v.pipe(
  v.partial(
    v.object({
      LastModified: v.intersect([
        DateSchema,
        v.pipe(
          v.any(),
          v.description('The date and time that the configuration was last updated.'),
        ),
      ]),
      FunctionArn: v.intersect([
        FunctionArnSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the function.')),
      ]),
      MaximumRetryAttempts: v.intersect([
        MaximumRetryAttemptsSchema,
        v.pipe(
          v.any(),
          v.description('The maximum number of times to retry when the function returns an error.'),
        ),
      ]),
      MaximumEventAgeInSeconds: v.intersect([
        MaximumEventAgeInSecondsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The maximum age of a request that Lambda sends to a function for processing.',
          ),
        ),
      ]),
      DestinationConfig: v.intersect([
        DestinationConfigSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A destination for events after they have been sent to a function for processing.</p> <p class="title"> <b>Destinations</b> </p> <ul> <li> <p> <b>Function</b> - The Amazon Resource Name (ARN) of a Lambda function.</p> </li> <li> <p> <b>Queue</b> - The ARN of a standard SQS queue.</p> </li> <li> <p> <b>Topic</b> - The ARN of a standard SNS topic.</p> </li> <li> <p> <b>Event Bus</b> - The ARN of an Amazon EventBridge event bus.</p> </li> </ul>',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'FunctionEventInvokeConfig' }),
)

export type FunctionEventInvokeConfig = v.InferOutput<typeof FunctionEventInvokeConfigSchema>

export const GetFunctionUrlConfigResponseSchema = v.pipe(
  v.object({
    FunctionUrl: v.intersect([
      FunctionUrlSchema,
      v.pipe(v.any(), v.description('The HTTP URL endpoint for your function.')),
    ]),
    FunctionArn: v.intersect([
      FunctionArnSchema,
      v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of your function.')),
    ]),
    AuthType: v.intersect([
      FunctionUrlAuthTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'The type of authentication that your function URL uses. Set to <code>AWS_IAM</code> if you want to restrict access to authenticated users only. Set to <code>NONE</code> if you want to bypass IAM authentication to create a public endpoint. For more information, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/urls-auth.html">Security and auth model for Lambda function URLs</a>.',
        ),
      ),
    ]),
    Cors: v.optional(
      v.intersect([
        CorsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The <a href="https://developer.mozilla.org/en-US/docs/Web/HTTP/CORS">cross-origin resource sharing (CORS)</a> settings for your function URL.',
          ),
        ),
      ]),
    ),
    CreationTime: v.intersect([
      TimestampSchema,
      v.pipe(
        v.any(),
        v.description(
          'When the function URL was created, in <a href="https://www.w3.org/TR/NOTE-datetime">ISO-8601 format</a> (YYYY-MM-DDThh:mm:ss.sTZD).',
        ),
      ),
    ]),
    LastModifiedTime: v.intersect([
      TimestampSchema,
      v.pipe(
        v.any(),
        v.description(
          'When the function URL configuration was last updated, in <a href="https://www.w3.org/TR/NOTE-datetime">ISO-8601 format</a> (YYYY-MM-DDThh:mm:ss.sTZD).',
        ),
      ),
    ]),
    InvokeMode: v.optional(
      v.intersect([
        InvokeModeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Use one of the following options:</p> <ul> <li> <p> <code>BUFFERED</code> – This is the default option. Lambda invokes your function using the <code>Invoke</code> API operation. Invocation results are available when the payload is complete. The maximum payload size is 6 MB.</p> </li> <li> <p> <code>RESPONSE_STREAM</code> – Your function streams payload results as they become available. Lambda invokes your function using the <code>InvokeWithResponseStream</code> API operation. The maximum response payload size is 20 MB, however, you can <a href="https://docs.aws.amazon.com/servicequotas/latest/userguide/request-quota-increase.html">request a quota increase</a>.</p> </li> </ul>',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'GetFunctionUrlConfigResponse' }),
)

export type GetFunctionUrlConfigResponse = v.InferOutput<typeof GetFunctionUrlConfigResponseSchema>

export const LayerVersionContentOutputSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Location: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description('A link to the layer archive in Amazon S3 that is valid for 10 minutes.'),
          ),
        ]),
        CodeSha256: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The SHA-256 hash of the layer archive.')),
        ]),
        CodeSize: v.intersect([
          LongSchema,
          v.pipe(v.any(), v.description('The size of the layer archive in bytes.')),
        ]),
        SigningProfileVersionArn: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description('The Amazon Resource Name (ARN) for a signing profile version.'),
          ),
        ]),
        SigningJobArn: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of a signing job.')),
        ]),
      }),
    ),
    v.description(
      'Details about a version of an <a href="https://docs.aws.amazon.com/lambda/latest/dg/configuration-layers.html">Lambda layer</a>.',
    ),
  ),
  v.metadata({ ref: 'LayerVersionContentOutput' }),
)

export type LayerVersionContentOutput = v.InferOutput<typeof LayerVersionContentOutputSchema>

export const LayerArnSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/arn:[a-zA-Z0-9-]+:lambda:[a-zA-Z0-9-]+:\d{12}:layer:[a-zA-Z0-9-_]+/),
    v.minCodePoints(1),
    v.maxCodePoints(140),
  ),
  v.metadata({ ref: 'LayerArn' }),
)

export type LayerArn = v.InferOutput<typeof LayerArnSchema>

export const LayerVersionNumberSchema = v.pipe(
  v.pipe(v.number(), v.integer()),
  v.metadata({ ref: 'LayerVersionNumber' }),
)

export type LayerVersionNumber = v.InferOutput<typeof LayerVersionNumberSchema>

export const CompatibleRuntimesSchema = v.pipe(
  v.pipe(v.array(RuntimeSchema), v.maxLength(15)),
  v.metadata({ ref: 'CompatibleRuntimes' }),
)

export type CompatibleRuntimes = v.InferOutput<typeof CompatibleRuntimesSchema>

export const LicenseInfoSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(512)),
  v.metadata({ ref: 'LicenseInfo' }),
)

export type LicenseInfo = v.InferOutput<typeof LicenseInfoSchema>

export const CompatibleArchitecturesSchema = v.pipe(
  v.pipe(v.array(ArchitectureSchema), v.maxLength(2)),
  v.metadata({ ref: 'CompatibleArchitectures' }),
)

export type CompatibleArchitectures = v.InferOutput<typeof CompatibleArchitecturesSchema>

export const GetLayerVersionResponseSchema = v.pipe(
  v.partial(
    v.object({
      Content: v.intersect([
        LayerVersionContentOutputSchema,
        v.pipe(v.any(), v.description('Details about the layer version.')),
      ]),
      LayerArn: v.intersect([
        LayerArnSchema,
        v.pipe(v.any(), v.description('The ARN of the layer.')),
      ]),
      LayerVersionArn: v.intersect([
        LayerVersionArnSchema,
        v.pipe(v.any(), v.description('The ARN of the layer version.')),
      ]),
      Description: v.intersect([
        DescriptionSchema,
        v.pipe(v.any(), v.description('The description of the version.')),
      ]),
      CreatedDate: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            'The date that the layer version was created, in <a href="https://www.w3.org/TR/NOTE-datetime">ISO-8601 format</a> (YYYY-MM-DDThh:mm:ss.sTZD).',
          ),
        ),
      ]),
      Version: v.intersect([
        LayerVersionNumberSchema,
        v.pipe(v.any(), v.description('The version number.')),
      ]),
      CompatibleRuntimes: v.intersect([
        CompatibleRuntimesSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The layer\'s compatible runtimes.</p> <p>The following list includes deprecated runtimes. For more information, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/lambda-runtimes.html#runtime-support-policy">Runtime deprecation policy</a>.</p>',
          ),
        ),
      ]),
      LicenseInfo: v.intersect([
        LicenseInfoSchema,
        v.pipe(v.any(), v.description("The layer's software license.")),
      ]),
      CompatibleArchitectures: v.intersect([
        CompatibleArchitecturesSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of compatible <a href="https://docs.aws.amazon.com/lambda/latest/dg/foundation-arch.html">instruction set architectures</a>.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetLayerVersionResponse' }),
)

export type GetLayerVersionResponse = v.InferOutput<typeof GetLayerVersionResponseSchema>

export const GetLayerVersionPolicyResponseSchema = v.pipe(
  v.partial(
    v.object({
      Policy: v.intersect([StringSchema, v.pipe(v.any(), v.description('The policy document.'))]),
      RevisionId: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('A unique identifier for the current revision of the policy.'),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetLayerVersionPolicyResponse' }),
)

export type GetLayerVersionPolicyResponse = v.InferOutput<
  typeof GetLayerVersionPolicyResponseSchema
>

export const GetPolicyResponseSchema = v.pipe(
  v.partial(
    v.object({
      Policy: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The resource-based policy.')),
      ]),
      RevisionId: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('A unique identifier for the current revision of the policy.'),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetPolicyResponse' }),
)

export type GetPolicyResponse = v.InferOutput<typeof GetPolicyResponseSchema>

export const PositiveIntegerSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1)),
  v.metadata({ ref: 'PositiveInteger' }),
)

export type PositiveInteger = v.InferOutput<typeof PositiveIntegerSchema>

export const NonNegativeIntegerSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(0)),
  v.metadata({ ref: 'NonNegativeInteger' }),
)

export type NonNegativeInteger = v.InferOutput<typeof NonNegativeIntegerSchema>

export const ProvisionedConcurrencyStatusEnumSchema = v.pipe(
  v.picklist(['IN_PROGRESS', 'READY', 'FAILED']),
  v.metadata({ ref: 'ProvisionedConcurrencyStatusEnum' }),
)

export type ProvisionedConcurrencyStatusEnum = v.InferOutput<
  typeof ProvisionedConcurrencyStatusEnumSchema
>

export const GetProvisionedConcurrencyConfigResponseSchema = v.pipe(
  v.partial(
    v.object({
      RequestedProvisionedConcurrentExecutions: v.intersect([
        PositiveIntegerSchema,
        v.pipe(v.any(), v.description('The amount of provisioned concurrency requested.')),
      ]),
      AvailableProvisionedConcurrentExecutions: v.intersect([
        NonNegativeIntegerSchema,
        v.pipe(v.any(), v.description('The amount of provisioned concurrency available.')),
      ]),
      AllocatedProvisionedConcurrentExecutions: v.intersect([
        NonNegativeIntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            'The amount of provisioned concurrency allocated. When a weighted alias is used during linear and canary deployments, this value fluctuates depending on the amount of concurrency that is provisioned for the function versions.',
          ),
        ),
      ]),
      Status: v.intersect([
        ProvisionedConcurrencyStatusEnumSchema,
        v.pipe(v.any(), v.description('The status of the allocation process.')),
      ]),
      StatusReason: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'For failed allocations, the reason that provisioned concurrency could not be allocated.',
          ),
        ),
      ]),
      LastModified: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            'The date and time that a user last updated the configuration, in <a href="https://www.iso.org/iso-8601-date-and-time-format.html">ISO 8601 format</a>.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetProvisionedConcurrencyConfigResponse' }),
)

export type GetProvisionedConcurrencyConfigResponse = v.InferOutput<
  typeof GetProvisionedConcurrencyConfigResponseSchema
>

export const ProvisionedConcurrencyConfigNotFoundExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ProvisionedConcurrencyConfigNotFoundException' }),
)

export type ProvisionedConcurrencyConfigNotFoundException = v.InferOutput<
  typeof ProvisionedConcurrencyConfigNotFoundExceptionSchema
>

export const UpdateRuntimeOnSchema = v.pipe(
  v.picklist(['Auto', 'Manual', 'FunctionUpdate']),
  v.metadata({ ref: 'UpdateRuntimeOn' }),
)

export type UpdateRuntimeOn = v.InferOutput<typeof UpdateRuntimeOnSchema>

export const GetRuntimeManagementConfigResponseSchema = v.pipe(
  v.partial(
    v.object({
      UpdateRuntimeOn: v.intersect([
        UpdateRuntimeOnSchema,
        v.pipe(v.any(), v.description('The current runtime update mode of the function.')),
      ]),
      RuntimeVersionArn: v.intersect([
        RuntimeVersionArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ARN of the runtime the function is configured to use. If the runtime update mode is <b>Manual</b>, the ARN is returned, otherwise <code>null</code> is returned.',
          ),
        ),
      ]),
      FunctionArn: v.intersect([
        NameSpacedFunctionArnSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of your function.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetRuntimeManagementConfigResponse' }),
)

export type GetRuntimeManagementConfigResponse = v.InferOutput<
  typeof GetRuntimeManagementConfigResponseSchema
>

export const InvocationResponseSchema = v.pipe(
  v.partial(
    v.object({
      StatusCode: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            'The HTTP status code is in the 200 range for a successful request. For the <code>RequestResponse</code> invocation type, this status code is 200. For the <code>Event</code> invocation type, this status code is 202. For the <code>DryRun</code> invocation type, the status code is 204.',
          ),
        ),
      ]),
      Payload: v.intersect([
        BlobSchema,
        v.pipe(v.any(), v.description('The response from the function, or an error object.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'InvocationResponse' }),
)

export type InvocationResponse = v.InferOutput<typeof InvocationResponseSchema>

export const InvalidRequestContentExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidRequestContentException' }),
)

export type InvalidRequestContentException = v.InferOutput<
  typeof InvalidRequestContentExceptionSchema
>

export const RequestTooLargeExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'RequestTooLargeException' }),
)

export type RequestTooLargeException = v.InferOutput<typeof RequestTooLargeExceptionSchema>

export const UnsupportedMediaTypeExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'UnsupportedMediaTypeException' }),
)

export type UnsupportedMediaTypeException = v.InferOutput<
  typeof UnsupportedMediaTypeExceptionSchema
>

export const EC2UnexpectedExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'EC2UnexpectedException' }),
)

export type EC2UnexpectedException = v.InferOutput<typeof EC2UnexpectedExceptionSchema>

export const SubnetIPAddressLimitReachedExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'SubnetIPAddressLimitReachedException' }),
)

export type SubnetIPAddressLimitReachedException = v.InferOutput<
  typeof SubnetIPAddressLimitReachedExceptionSchema
>

export const ENILimitReachedExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ENILimitReachedException' }),
)

export type ENILimitReachedException = v.InferOutput<typeof ENILimitReachedExceptionSchema>

export const EFSMountConnectivityExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'EFSMountConnectivityException' }),
)

export type EFSMountConnectivityException = v.InferOutput<
  typeof EFSMountConnectivityExceptionSchema
>

export const EFSMountFailureExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'EFSMountFailureException' }),
)

export type EFSMountFailureException = v.InferOutput<typeof EFSMountFailureExceptionSchema>

export const EFSMountTimeoutExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'EFSMountTimeoutException' }),
)

export type EFSMountTimeoutException = v.InferOutput<typeof EFSMountTimeoutExceptionSchema>

export const EFSIOExceptionSchema = v.pipe(v.any(), v.metadata({ ref: 'EFSIOException' }))

export type EFSIOException = v.InferOutput<typeof EFSIOExceptionSchema>

export const SnapStartExceptionSchema = v.pipe(v.any(), v.metadata({ ref: 'SnapStartException' }))

export type SnapStartException = v.InferOutput<typeof SnapStartExceptionSchema>

export const SnapStartTimeoutExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'SnapStartTimeoutException' }),
)

export type SnapStartTimeoutException = v.InferOutput<typeof SnapStartTimeoutExceptionSchema>

export const SnapStartNotReadyExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'SnapStartNotReadyException' }),
)

export type SnapStartNotReadyException = v.InferOutput<typeof SnapStartNotReadyExceptionSchema>

export const EC2ThrottledExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'EC2ThrottledException' }),
)

export type EC2ThrottledException = v.InferOutput<typeof EC2ThrottledExceptionSchema>

export const EC2AccessDeniedExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'EC2AccessDeniedException' }),
)

export type EC2AccessDeniedException = v.InferOutput<typeof EC2AccessDeniedExceptionSchema>

export const InvalidSubnetIDExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidSubnetIDException' }),
)

export type InvalidSubnetIDException = v.InferOutput<typeof InvalidSubnetIDExceptionSchema>

export const InvalidSecurityGroupIDExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidSecurityGroupIDException' }),
)

export type InvalidSecurityGroupIDException = v.InferOutput<
  typeof InvalidSecurityGroupIDExceptionSchema
>

export const InvalidZipFileExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidZipFileException' }),
)

export type InvalidZipFileException = v.InferOutput<typeof InvalidZipFileExceptionSchema>

export const KMSDisabledExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'KMSDisabledException' }),
)

export type KMSDisabledException = v.InferOutput<typeof KMSDisabledExceptionSchema>

export const KMSInvalidStateExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'KMSInvalidStateException' }),
)

export type KMSInvalidStateException = v.InferOutput<typeof KMSInvalidStateExceptionSchema>

export const KMSAccessDeniedExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'KMSAccessDeniedException' }),
)

export type KMSAccessDeniedException = v.InferOutput<typeof KMSAccessDeniedExceptionSchema>

export const KMSNotFoundExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'KMSNotFoundException' }),
)

export type KMSNotFoundException = v.InferOutput<typeof KMSNotFoundExceptionSchema>

export const InvalidRuntimeExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidRuntimeException' }),
)

export type InvalidRuntimeException = v.InferOutput<typeof InvalidRuntimeExceptionSchema>

export const ResourceNotReadyExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ResourceNotReadyException' }),
)

export type ResourceNotReadyException = v.InferOutput<typeof ResourceNotReadyExceptionSchema>

export const RecursiveInvocationExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'RecursiveInvocationException' }),
)

export type RecursiveInvocationException = v.InferOutput<typeof RecursiveInvocationExceptionSchema>

export const HttpStatusSchema = v.pipe(
  v.pipe(v.number(), v.integer()),
  v.metadata({ ref: 'HttpStatus' }),
)

export type HttpStatus = v.InferOutput<typeof HttpStatusSchema>

export const InvokeAsyncResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Status: v.intersect([HttpStatusSchema, v.pipe(v.any(), v.description('The status code.'))]),
      }),
    ),
    v.description(
      'A success response (<code>202 Accepted</code>) indicates that the request is queued for invocation.',
    ),
    v.metadata({ deprecated: true }),
  ),
  v.metadata({ ref: 'InvokeAsyncResponse' }),
)

export type InvokeAsyncResponse = v.InferOutput<typeof InvokeAsyncResponseSchema>

export const InvokeResponseStreamUpdateSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Payload: v.intersect([
          BlobSchema,
          v.pipe(v.any(), v.description('Data returned by your Lambda function.')),
        ]),
      }),
    ),
    v.description('A chunk of the streamed response payload.'),
  ),
  v.metadata({ ref: 'InvokeResponseStreamUpdate' }),
)

export type InvokeResponseStreamUpdate = v.InferOutput<typeof InvokeResponseStreamUpdateSchema>

export const InvokeWithResponseStreamCompleteEventSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ErrorCode: v.intersect([StringSchema, v.pipe(v.any(), v.description('An error code.'))]),
        ErrorDetails: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The details of any returned error.')),
        ]),
        LogResult: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description('The last 4 KB of the execution log, which is base64-encoded.'),
          ),
        ]),
      }),
    ),
    v.description('A response confirming that the event stream is complete.'),
  ),
  v.metadata({ ref: 'InvokeWithResponseStreamCompleteEvent' }),
)

export type InvokeWithResponseStreamCompleteEvent = v.InferOutput<
  typeof InvokeWithResponseStreamCompleteEventSchema
>

export const InvokeWithResponseStreamResponseEventSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        PayloadChunk: v.intersect([
          InvokeResponseStreamUpdateSchema,
          v.pipe(v.any(), v.description('A chunk of the streamed response payload.')),
        ]),
        InvokeComplete: v.intersect([
          InvokeWithResponseStreamCompleteEventSchema,
          v.pipe(
            v.any(),
            v.description(
              "An object that's returned when the stream has ended and all the payload chunks have been returned.",
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'An object that includes a chunk of the response payload. When the stream has ended, Lambda includes a <code>InvokeComplete</code> object.',
    ),
  ),
  v.metadata({ ref: 'InvokeWithResponseStreamResponseEvent' }),
)

export type InvokeWithResponseStreamResponseEvent = v.InferOutput<
  typeof InvokeWithResponseStreamResponseEventSchema
>

export const InvokeWithResponseStreamResponseSchema = v.pipe(
  v.partial(
    v.object({
      StatusCode: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            'For a successful request, the HTTP status code is in the 200 range. For the <code>RequestResponse</code> invocation type, this status code is 200. For the <code>DryRun</code> invocation type, this status code is 204.',
          ),
        ),
      ]),
      EventStream: v.intersect([
        InvokeWithResponseStreamResponseEventSchema,
        v.pipe(v.any(), v.description('The stream of response payloads.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'InvokeWithResponseStreamResponse' }),
)

export type InvokeWithResponseStreamResponse = v.InferOutput<
  typeof InvokeWithResponseStreamResponseSchema
>

export const AliasListSchema = v.pipe(
  v.array(AliasConfigurationSchema),
  v.metadata({ ref: 'AliasList' }),
)

export type AliasList = v.InferOutput<typeof AliasListSchema>

export const ListAliasesResponseSchema = v.pipe(
  v.partial(
    v.object({
      NextMarker: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description("The pagination token that's included if more results are available."),
        ),
      ]),
      Aliases: v.intersect([AliasListSchema, v.pipe(v.any(), v.description('A list of aliases.'))]),
    }),
  ),
  v.metadata({ ref: 'ListAliasesResponse' }),
)

export type ListAliasesResponse = v.InferOutput<typeof ListAliasesResponseSchema>

export const CodeSigningConfigListSchema = v.pipe(
  v.array(CodeSigningConfigSchema),
  v.metadata({ ref: 'CodeSigningConfigList' }),
)

export type CodeSigningConfigList = v.InferOutput<typeof CodeSigningConfigListSchema>

export const ListCodeSigningConfigsResponseSchema = v.pipe(
  v.partial(
    v.object({
      NextMarker: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description("The pagination token that's included if more results are available."),
        ),
      ]),
      CodeSigningConfigs: v.intersect([
        CodeSigningConfigListSchema,
        v.pipe(v.any(), v.description('The code signing configurations')),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListCodeSigningConfigsResponse' }),
)

export type ListCodeSigningConfigsResponse = v.InferOutput<
  typeof ListCodeSigningConfigsResponseSchema
>

export const EventSourceMappingsListSchema = v.pipe(
  v.array(EventSourceMappingConfigurationSchema),
  v.metadata({ ref: 'EventSourceMappingsList' }),
)

export type EventSourceMappingsList = v.InferOutput<typeof EventSourceMappingsListSchema>

export const ListEventSourceMappingsResponseSchema = v.pipe(
  v.partial(
    v.object({
      NextMarker: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "A pagination token that's returned when the response doesn't contain all event source mappings.",
          ),
        ),
      ]),
      EventSourceMappings: v.intersect([
        EventSourceMappingsListSchema,
        v.pipe(v.any(), v.description('A list of event source mappings.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListEventSourceMappingsResponse' }),
)

export type ListEventSourceMappingsResponse = v.InferOutput<
  typeof ListEventSourceMappingsResponseSchema
>

export const FunctionEventInvokeConfigListSchema = v.pipe(
  v.array(FunctionEventInvokeConfigSchema),
  v.metadata({ ref: 'FunctionEventInvokeConfigList' }),
)

export type FunctionEventInvokeConfigList = v.InferOutput<
  typeof FunctionEventInvokeConfigListSchema
>

export const ListFunctionEventInvokeConfigsResponseSchema = v.pipe(
  v.partial(
    v.object({
      FunctionEventInvokeConfigs: v.intersect([
        FunctionEventInvokeConfigListSchema,
        v.pipe(v.any(), v.description('A list of configurations.')),
      ]),
      NextMarker: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description("The pagination token that's included if more results are available."),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListFunctionEventInvokeConfigsResponse' }),
)

export type ListFunctionEventInvokeConfigsResponse = v.InferOutput<
  typeof ListFunctionEventInvokeConfigsResponseSchema
>

export const FunctionUrlConfigSchema = v.pipe(
  v.pipe(
    v.object({
      FunctionUrl: v.intersect([
        FunctionUrlSchema,
        v.pipe(v.any(), v.description('The HTTP URL endpoint for your function.')),
      ]),
      FunctionArn: v.intersect([
        FunctionArnSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of your function.')),
      ]),
      CreationTime: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            'When the function URL was created, in <a href="https://www.w3.org/TR/NOTE-datetime">ISO-8601 format</a> (YYYY-MM-DDThh:mm:ss.sTZD).',
          ),
        ),
      ]),
      LastModifiedTime: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            'When the function URL configuration was last updated, in <a href="https://www.w3.org/TR/NOTE-datetime">ISO-8601 format</a> (YYYY-MM-DDThh:mm:ss.sTZD).',
          ),
        ),
      ]),
      Cors: v.optional(
        v.intersect([
          CorsSchema,
          v.pipe(
            v.any(),
            v.description(
              'The <a href="https://developer.mozilla.org/en-US/docs/Web/HTTP/CORS">cross-origin resource sharing (CORS)</a> settings for your function URL.',
            ),
          ),
        ]),
      ),
      AuthType: v.intersect([
        FunctionUrlAuthTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The type of authentication that your function URL uses. Set to <code>AWS_IAM</code> if you want to restrict access to authenticated users only. Set to <code>NONE</code> if you want to bypass IAM authentication to create a public endpoint. For more information, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/urls-auth.html">Security and auth model for Lambda function URLs</a>.',
          ),
        ),
      ]),
      InvokeMode: v.optional(
        v.intersect([
          InvokeModeSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>Use one of the following options:</p> <ul> <li> <p> <code>BUFFERED</code> – This is the default option. Lambda invokes your function using the <code>Invoke</code> API operation. Invocation results are available when the payload is complete. The maximum payload size is 6 MB.</p> </li> <li> <p> <code>RESPONSE_STREAM</code> – Your function streams payload results as they become available. Lambda invokes your function using the <code>InvokeWithResponseStream</code> API operation. The maximum response payload size is 20 MB, however, you can <a href="https://docs.aws.amazon.com/servicequotas/latest/userguide/request-quota-increase.html">request a quota increase</a>.</p> </li> </ul>',
            ),
          ),
        ]),
      ),
    }),
    v.description('Details about a Lambda function URL.'),
  ),
  v.metadata({ ref: 'FunctionUrlConfig' }),
)

export type FunctionUrlConfig = v.InferOutput<typeof FunctionUrlConfigSchema>

export const FunctionUrlConfigListSchema = v.pipe(
  v.array(FunctionUrlConfigSchema),
  v.metadata({ ref: 'FunctionUrlConfigList' }),
)

export type FunctionUrlConfigList = v.InferOutput<typeof FunctionUrlConfigListSchema>

export const ListFunctionUrlConfigsResponseSchema = v.pipe(
  v.object({
    FunctionUrlConfigs: v.intersect([
      FunctionUrlConfigListSchema,
      v.pipe(v.any(), v.description('A list of function URL configurations.')),
    ]),
    NextMarker: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description("The pagination token that's included if more results are available."),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'ListFunctionUrlConfigsResponse' }),
)

export type ListFunctionUrlConfigsResponse = v.InferOutput<
  typeof ListFunctionUrlConfigsResponseSchema
>

export const FunctionListSchema = v.pipe(
  v.array(FunctionConfigurationSchema),
  v.metadata({ ref: 'FunctionList' }),
)

export type FunctionList = v.InferOutput<typeof FunctionListSchema>

export const ListFunctionsResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        NextMarker: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description("The pagination token that's included if more results are available."),
          ),
        ]),
        Functions: v.intersect([
          FunctionListSchema,
          v.pipe(v.any(), v.description('A list of Lambda functions.')),
        ]),
      }),
    ),
    v.description('A list of Lambda functions.'),
  ),
  v.metadata({ ref: 'ListFunctionsResponse' }),
)

export type ListFunctionsResponse = v.InferOutput<typeof ListFunctionsResponseSchema>

export const FunctionArnListSchema = v.pipe(
  v.array(FunctionArnSchema),
  v.metadata({ ref: 'FunctionArnList' }),
)

export type FunctionArnList = v.InferOutput<typeof FunctionArnListSchema>

export const ListFunctionsByCodeSigningConfigResponseSchema = v.pipe(
  v.partial(
    v.object({
      NextMarker: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description("The pagination token that's included if more results are available."),
        ),
      ]),
      FunctionArns: v.intersect([
        FunctionArnListSchema,
        v.pipe(v.any(), v.description('The function ARNs. ')),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListFunctionsByCodeSigningConfigResponse' }),
)

export type ListFunctionsByCodeSigningConfigResponse = v.InferOutput<
  typeof ListFunctionsByCodeSigningConfigResponseSchema
>

export const LayerVersionsListItemSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        LayerVersionArn: v.intersect([
          LayerVersionArnSchema,
          v.pipe(v.any(), v.description('The ARN of the layer version.')),
        ]),
        Version: v.intersect([
          LayerVersionNumberSchema,
          v.pipe(v.any(), v.description('The version number.')),
        ]),
        Description: v.intersect([
          DescriptionSchema,
          v.pipe(v.any(), v.description('The description of the version.')),
        ]),
        CreatedDate: v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description(
              'The date that the version was created, in ISO 8601 format. For example, <code>2018-11-27T15:10:45.123+0000</code>.',
            ),
          ),
        ]),
        CompatibleRuntimes: v.intersect([
          CompatibleRuntimesSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The layer\'s compatible runtimes.</p> <p>The following list includes deprecated runtimes. For more information, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/lambda-runtimes.html#runtime-support-policy">Runtime deprecation policy</a>.</p>',
            ),
          ),
        ]),
        LicenseInfo: v.intersect([
          LicenseInfoSchema,
          v.pipe(v.any(), v.description("The layer's open-source license.")),
        ]),
        CompatibleArchitectures: v.intersect([
          CompatibleArchitecturesSchema,
          v.pipe(
            v.any(),
            v.description(
              'A list of compatible <a href="https://docs.aws.amazon.com/lambda/latest/dg/foundation-arch.html">instruction set architectures</a>.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'Details about a version of an <a href="https://docs.aws.amazon.com/lambda/latest/dg/configuration-layers.html">Lambda layer</a>.',
    ),
  ),
  v.metadata({ ref: 'LayerVersionsListItem' }),
)

export type LayerVersionsListItem = v.InferOutput<typeof LayerVersionsListItemSchema>

export const LayerVersionsListSchema = v.pipe(
  v.array(LayerVersionsListItemSchema),
  v.metadata({ ref: 'LayerVersionsList' }),
)

export type LayerVersionsList = v.InferOutput<typeof LayerVersionsListSchema>

export const ListLayerVersionsResponseSchema = v.pipe(
  v.partial(
    v.object({
      NextMarker: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "A pagination token returned when the response doesn't contain all versions.",
          ),
        ),
      ]),
      LayerVersions: v.intersect([
        LayerVersionsListSchema,
        v.pipe(v.any(), v.description('A list of versions.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListLayerVersionsResponse' }),
)

export type ListLayerVersionsResponse = v.InferOutput<typeof ListLayerVersionsResponseSchema>

export const LayerNameSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/(arn:[a-zA-Z0-9-]+:lambda:[a-zA-Z0-9-]+:\d{12}:layer:[a-zA-Z0-9-_]+)|[a-zA-Z0-9-_]+/),
    v.minCodePoints(1),
    v.maxCodePoints(140),
  ),
  v.metadata({ ref: 'LayerName' }),
)

export type LayerName = v.InferOutput<typeof LayerNameSchema>

export const LayersListItemSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        LayerName: v.intersect([
          LayerNameSchema,
          v.pipe(v.any(), v.description('The name of the layer.')),
        ]),
        LayerArn: v.intersect([
          LayerArnSchema,
          v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the function layer.')),
        ]),
        LatestMatchingVersion: v.intersect([
          LayerVersionsListItemSchema,
          v.pipe(v.any(), v.description('The newest version of the layer.')),
        ]),
      }),
    ),
    v.description(
      'Details about an <a href="https://docs.aws.amazon.com/lambda/latest/dg/configuration-layers.html">Lambda layer</a>.',
    ),
  ),
  v.metadata({ ref: 'LayersListItem' }),
)

export type LayersListItem = v.InferOutput<typeof LayersListItemSchema>

export const LayersListSchema = v.pipe(
  v.array(LayersListItemSchema),
  v.metadata({ ref: 'LayersList' }),
)

export type LayersList = v.InferOutput<typeof LayersListSchema>

export const ListLayersResponseSchema = v.pipe(
  v.partial(
    v.object({
      NextMarker: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "A pagination token returned when the response doesn't contain all layers.",
          ),
        ),
      ]),
      Layers: v.intersect([
        LayersListSchema,
        v.pipe(v.any(), v.description('A list of function layers.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListLayersResponse' }),
)

export type ListLayersResponse = v.InferOutput<typeof ListLayersResponseSchema>

export const ProvisionedConcurrencyConfigListItemSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        FunctionArn: v.intersect([
          FunctionArnSchema,
          v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the alias or version.')),
        ]),
        RequestedProvisionedConcurrentExecutions: v.intersect([
          PositiveIntegerSchema,
          v.pipe(v.any(), v.description('The amount of provisioned concurrency requested.')),
        ]),
        AvailableProvisionedConcurrentExecutions: v.intersect([
          NonNegativeIntegerSchema,
          v.pipe(v.any(), v.description('The amount of provisioned concurrency available.')),
        ]),
        AllocatedProvisionedConcurrentExecutions: v.intersect([
          NonNegativeIntegerSchema,
          v.pipe(
            v.any(),
            v.description(
              'The amount of provisioned concurrency allocated. When a weighted alias is used during linear and canary deployments, this value fluctuates depending on the amount of concurrency that is provisioned for the function versions.',
            ),
          ),
        ]),
        Status: v.intersect([
          ProvisionedConcurrencyStatusEnumSchema,
          v.pipe(v.any(), v.description('The status of the allocation process.')),
        ]),
        StatusReason: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'For failed allocations, the reason that provisioned concurrency could not be allocated.',
            ),
          ),
        ]),
        LastModified: v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description(
              'The date and time that a user last updated the configuration, in <a href="https://www.iso.org/iso-8601-date-and-time-format.html">ISO 8601 format</a>.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'Details about the provisioned concurrency configuration for a function alias or version.',
    ),
  ),
  v.metadata({ ref: 'ProvisionedConcurrencyConfigListItem' }),
)

export type ProvisionedConcurrencyConfigListItem = v.InferOutput<
  typeof ProvisionedConcurrencyConfigListItemSchema
>

export const ProvisionedConcurrencyConfigListSchema = v.pipe(
  v.array(ProvisionedConcurrencyConfigListItemSchema),
  v.metadata({ ref: 'ProvisionedConcurrencyConfigList' }),
)

export type ProvisionedConcurrencyConfigList = v.InferOutput<
  typeof ProvisionedConcurrencyConfigListSchema
>

export const ListProvisionedConcurrencyConfigsResponseSchema = v.pipe(
  v.partial(
    v.object({
      ProvisionedConcurrencyConfigs: v.intersect([
        ProvisionedConcurrencyConfigListSchema,
        v.pipe(v.any(), v.description('A list of provisioned concurrency configurations.')),
      ]),
      NextMarker: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description("The pagination token that's included if more results are available."),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListProvisionedConcurrencyConfigsResponse' }),
)

export type ListProvisionedConcurrencyConfigsResponse = v.InferOutput<
  typeof ListProvisionedConcurrencyConfigsResponseSchema
>

export const ListTagsResponseSchema = v.pipe(
  v.partial(
    v.object({
      Tags: v.intersect([TagsSchema, v.pipe(v.any(), v.description("The function's tags."))]),
    }),
  ),
  v.metadata({ ref: 'ListTagsResponse' }),
)

export type ListTagsResponse = v.InferOutput<typeof ListTagsResponseSchema>

export const ListVersionsByFunctionResponseSchema = v.pipe(
  v.partial(
    v.object({
      NextMarker: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description("The pagination token that's included if more results are available."),
        ),
      ]),
      Versions: v.intersect([
        FunctionListSchema,
        v.pipe(v.any(), v.description('A list of Lambda function versions.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListVersionsByFunctionResponse' }),
)

export type ListVersionsByFunctionResponse = v.InferOutput<
  typeof ListVersionsByFunctionResponseSchema
>

export const PublishLayerVersionResponseSchema = v.pipe(
  v.partial(
    v.object({
      Content: v.intersect([
        LayerVersionContentOutputSchema,
        v.pipe(v.any(), v.description('Details about the layer version.')),
      ]),
      LayerArn: v.intersect([
        LayerArnSchema,
        v.pipe(v.any(), v.description('The ARN of the layer.')),
      ]),
      LayerVersionArn: v.intersect([
        LayerVersionArnSchema,
        v.pipe(v.any(), v.description('The ARN of the layer version.')),
      ]),
      Description: v.intersect([
        DescriptionSchema,
        v.pipe(v.any(), v.description('The description of the version.')),
      ]),
      CreatedDate: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            'The date that the layer version was created, in <a href="https://www.w3.org/TR/NOTE-datetime">ISO-8601 format</a> (YYYY-MM-DDThh:mm:ss.sTZD).',
          ),
        ),
      ]),
      Version: v.intersect([
        LayerVersionNumberSchema,
        v.pipe(v.any(), v.description('The version number.')),
      ]),
      CompatibleRuntimes: v.intersect([
        CompatibleRuntimesSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The layer\'s compatible runtimes.</p> <p>The following list includes deprecated runtimes. For more information, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/lambda-runtimes.html#runtime-support-policy">Runtime deprecation policy</a>.</p>',
          ),
        ),
      ]),
      LicenseInfo: v.intersect([
        LicenseInfoSchema,
        v.pipe(v.any(), v.description("The layer's software license.")),
      ]),
      CompatibleArchitectures: v.intersect([
        CompatibleArchitecturesSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of compatible <a href="https://docs.aws.amazon.com/lambda/latest/dg/foundation-arch.html">instruction set architectures</a>.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'PublishLayerVersionResponse' }),
)

export type PublishLayerVersionResponse = v.InferOutput<typeof PublishLayerVersionResponseSchema>

export const PutFunctionCodeSigningConfigResponseSchema = v.pipe(
  v.object({
    CodeSigningConfigArn: v.intersect([
      CodeSigningConfigArnSchema,
      v.pipe(
        v.any(),
        v.description('The The Amazon Resource Name (ARN) of the code signing configuration.'),
      ),
    ]),
    FunctionName: v.intersect([
      FunctionNameSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The name of the Lambda function.</p> <p class="title"> <b>Name formats</b> </p> <ul> <li> <p> <b>Function name</b> - <code>MyFunction</code>.</p> </li> <li> <p> <b>Function ARN</b> - <code>arn:aws:lambda:us-west-2:123456789012:function:MyFunction</code>.</p> </li> <li> <p> <b>Partial ARN</b> - <code>123456789012:function:MyFunction</code>.</p> </li> </ul> <p>The length constraint applies only to the full ARN. If you specify only the function name, it is limited to 64 characters in length.</p>',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'PutFunctionCodeSigningConfigResponse' }),
)

export type PutFunctionCodeSigningConfigResponse = v.InferOutput<
  typeof PutFunctionCodeSigningConfigResponseSchema
>

export const PutProvisionedConcurrencyConfigResponseSchema = v.pipe(
  v.partial(
    v.object({
      RequestedProvisionedConcurrentExecutions: v.intersect([
        PositiveIntegerSchema,
        v.pipe(v.any(), v.description('The amount of provisioned concurrency requested.')),
      ]),
      AvailableProvisionedConcurrentExecutions: v.intersect([
        NonNegativeIntegerSchema,
        v.pipe(v.any(), v.description('The amount of provisioned concurrency available.')),
      ]),
      AllocatedProvisionedConcurrentExecutions: v.intersect([
        NonNegativeIntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            'The amount of provisioned concurrency allocated. When a weighted alias is used during linear and canary deployments, this value fluctuates depending on the amount of concurrency that is provisioned for the function versions.',
          ),
        ),
      ]),
      Status: v.intersect([
        ProvisionedConcurrencyStatusEnumSchema,
        v.pipe(v.any(), v.description('The status of the allocation process.')),
      ]),
      StatusReason: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'For failed allocations, the reason that provisioned concurrency could not be allocated.',
          ),
        ),
      ]),
      LastModified: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            'The date and time that a user last updated the configuration, in <a href="https://www.iso.org/iso-8601-date-and-time-format.html">ISO 8601 format</a>.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'PutProvisionedConcurrencyConfigResponse' }),
)

export type PutProvisionedConcurrencyConfigResponse = v.InferOutput<
  typeof PutProvisionedConcurrencyConfigResponseSchema
>

export const PutRuntimeManagementConfigResponseSchema = v.pipe(
  v.object({
    UpdateRuntimeOn: v.intersect([
      UpdateRuntimeOnSchema,
      v.pipe(v.any(), v.description('The runtime update mode.')),
    ]),
    FunctionArn: v.intersect([
      FunctionArnSchema,
      v.pipe(v.any(), v.description('The ARN of the function')),
    ]),
    RuntimeVersionArn: v.optional(
      v.intersect([
        RuntimeVersionArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ARN of the runtime the function is configured to use. If the runtime update mode is <b>manual</b>, the ARN is returned, otherwise <code>null</code> is returned.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'PutRuntimeManagementConfigResponse' }),
)

export type PutRuntimeManagementConfigResponse = v.InferOutput<
  typeof PutRuntimeManagementConfigResponseSchema
>

export const TagKeySchema = v.pipe(v.string(), v.metadata({ ref: 'TagKey' }))

export type TagKey = v.InferOutput<typeof TagKeySchema>

export const UpdateCodeSigningConfigResponseSchema = v.pipe(
  v.object({
    CodeSigningConfig: v.intersect([
      CodeSigningConfigSchema,
      v.pipe(v.any(), v.description('The code signing configuration')),
    ]),
  }),
  v.metadata({ ref: 'UpdateCodeSigningConfigResponse' }),
)

export type UpdateCodeSigningConfigResponse = v.InferOutput<
  typeof UpdateCodeSigningConfigResponseSchema
>

export const UpdateFunctionUrlConfigResponseSchema = v.pipe(
  v.object({
    FunctionUrl: v.intersect([
      FunctionUrlSchema,
      v.pipe(v.any(), v.description('The HTTP URL endpoint for your function.')),
    ]),
    FunctionArn: v.intersect([
      FunctionArnSchema,
      v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of your function.')),
    ]),
    AuthType: v.intersect([
      FunctionUrlAuthTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'The type of authentication that your function URL uses. Set to <code>AWS_IAM</code> if you want to restrict access to authenticated users only. Set to <code>NONE</code> if you want to bypass IAM authentication to create a public endpoint. For more information, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/urls-auth.html">Security and auth model for Lambda function URLs</a>.',
        ),
      ),
    ]),
    Cors: v.optional(
      v.intersect([
        CorsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The <a href="https://developer.mozilla.org/en-US/docs/Web/HTTP/CORS">cross-origin resource sharing (CORS)</a> settings for your function URL.',
          ),
        ),
      ]),
    ),
    CreationTime: v.intersect([
      TimestampSchema,
      v.pipe(
        v.any(),
        v.description(
          'When the function URL was created, in <a href="https://www.w3.org/TR/NOTE-datetime">ISO-8601 format</a> (YYYY-MM-DDThh:mm:ss.sTZD).',
        ),
      ),
    ]),
    LastModifiedTime: v.intersect([
      TimestampSchema,
      v.pipe(
        v.any(),
        v.description(
          'When the function URL configuration was last updated, in <a href="https://www.w3.org/TR/NOTE-datetime">ISO-8601 format</a> (YYYY-MM-DDThh:mm:ss.sTZD).',
        ),
      ),
    ]),
    InvokeMode: v.optional(
      v.intersect([
        InvokeModeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Use one of the following options:</p> <ul> <li> <p> <code>BUFFERED</code> – This is the default option. Lambda invokes your function using the <code>Invoke</code> API operation. Invocation results are available when the payload is complete. The maximum payload size is 6 MB.</p> </li> <li> <p> <code>RESPONSE_STREAM</code> – Your function streams payload results as they become available. Lambda invokes your function using the <code>InvokeWithResponseStream</code> API operation. The maximum response payload size is 20 MB, however, you can <a href="https://docs.aws.amazon.com/servicequotas/latest/userguide/request-quota-increase.html">request a quota increase</a>.</p> </li> </ul>',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'UpdateFunctionUrlConfigResponse' }),
)

export type UpdateFunctionUrlConfigResponse = v.InferOutput<
  typeof UpdateFunctionUrlConfigResponseSchema
>

export const ActionSchema = v.pipe(
  v.pipe(v.string(), v.regex(/(lambda:[*]|lambda:[a-zA-Z]+|[*])/)),
  v.metadata({ ref: 'Action' }),
)

export type Action = v.InferOutput<typeof ActionSchema>

export const StatementIdSchema = v.pipe(
  v.pipe(v.string(), v.regex(/([a-zA-Z0-9-_]+)/), v.minCodePoints(1), v.maxCodePoints(100)),
  v.metadata({ ref: 'StatementId' }),
)

export type StatementId = v.InferOutput<typeof StatementIdSchema>

export const LayerPermissionAllowedActionSchema = v.pipe(
  v.pipe(v.string(), v.regex(/lambda:GetLayerVersion/), v.maxCodePoints(22)),
  v.metadata({ ref: 'LayerPermissionAllowedAction' }),
)

export type LayerPermissionAllowedAction = v.InferOutput<typeof LayerPermissionAllowedActionSchema>

export const LayerPermissionAllowedPrincipalSchema = v.pipe(
  v.pipe(v.string(), v.regex(/\d{12}|\*|arn:(aws[a-zA-Z-]*):iam::\d{12}:root/)),
  v.metadata({ ref: 'LayerPermissionAllowedPrincipal' }),
)

export type LayerPermissionAllowedPrincipal = v.InferOutput<
  typeof LayerPermissionAllowedPrincipalSchema
>

export const OrganizationIdSchema = v.pipe(
  v.pipe(v.string(), v.regex(/o-[a-z0-9]{10,32}/), v.maxCodePoints(34)),
  v.metadata({ ref: 'OrganizationId' }),
)

export type OrganizationId = v.InferOutput<typeof OrganizationIdSchema>

export const AddLayerVersionPermissionRequestSchema = v.pipe(
  v.object({
    StatementId: v.intersect([
      StatementIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'An identifier that distinguishes the policy from others on the same layer version.',
        ),
      ),
    ]),
    Action: v.intersect([
      LayerPermissionAllowedActionSchema,
      v.pipe(
        v.any(),
        v.description(
          'The API action that grants access to the layer. For example, <code>lambda:GetLayerVersion</code>.',
        ),
      ),
    ]),
    Principal: v.intersect([
      LayerPermissionAllowedPrincipalSchema,
      v.pipe(
        v.any(),
        v.description(
          'An account ID, or <code>*</code> to grant layer usage permission to all accounts in an organization, or all Amazon Web Services accounts (if <code>organizationId</code> is not specified). For the last case, make sure that you really do want all Amazon Web Services accounts to have usage permission to this layer. ',
        ),
      ),
    ]),
    OrganizationId: v.optional(
      v.intersect([
        OrganizationIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'With the principal set to <code>*</code>, grant permission to all accounts in the specified organization.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'AddLayerVersionPermissionRequest' }),
)

export type AddLayerVersionPermissionRequest = v.InferOutput<
  typeof AddLayerVersionPermissionRequestSchema
>

export const PrincipalSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[^\s]+/)),
  v.metadata({ ref: 'Principal' }),
)

export type Principal = v.InferOutput<typeof PrincipalSchema>

export const SourceOwnerSchema = v.pipe(
  v.pipe(v.string(), v.regex(/\d{12}/), v.maxCodePoints(12)),
  v.metadata({ ref: 'SourceOwner' }),
)

export type SourceOwner = v.InferOutput<typeof SourceOwnerSchema>

export const EventSourceTokenSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[a-zA-Z0-9._\-]+/), v.minCodePoints(0), v.maxCodePoints(256)),
  v.metadata({ ref: 'EventSourceToken' }),
)

export type EventSourceToken = v.InferOutput<typeof EventSourceTokenSchema>

export const QualifierSchema = v.pipe(
  v.pipe(v.string(), v.regex(/(|[a-zA-Z0-9$_-]+)/), v.minCodePoints(1), v.maxCodePoints(128)),
  v.metadata({ ref: 'Qualifier' }),
)

export type Qualifier = v.InferOutput<typeof QualifierSchema>

export const PrincipalOrgIDSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^o-[a-z0-9]{10,32}$/), v.minCodePoints(12), v.maxCodePoints(34)),
  v.metadata({ ref: 'PrincipalOrgID' }),
)

export type PrincipalOrgID = v.InferOutput<typeof PrincipalOrgIDSchema>

export const AddPermissionRequestSchema = v.pipe(
  v.object({
    StatementId: v.intersect([
      StatementIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'A statement identifier that differentiates the statement from others in the same policy.',
        ),
      ),
    ]),
    Action: v.intersect([
      ActionSchema,
      v.pipe(
        v.any(),
        v.description(
          'The action that the principal can use on the function. For example, <code>lambda:InvokeFunction</code> or <code>lambda:GetFunction</code>.',
        ),
      ),
    ]),
    Principal: v.intersect([
      PrincipalSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Web Service or Amazon Web Services account that invokes the function. If you specify a service, use <code>SourceArn</code> or <code>SourceAccount</code> to limit who can invoke the function through that service.',
        ),
      ),
    ]),
    SourceArn: v.optional(
      v.intersect([
        ArnSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>For Amazon Web Services, the ARN of the Amazon Web Services resource that invokes the function. For example, an Amazon S3 bucket or Amazon SNS topic.</p> <p>Note that Lambda configures the comparison using the <code>StringLike</code> operator.</p>',
          ),
        ),
      ]),
    ),
    SourceAccount: v.optional(
      v.intersect([
        SourceOwnerSchema,
        v.pipe(
          v.any(),
          v.description(
            'For Amazon Web Service, the ID of the Amazon Web Services account that owns the resource. Use this together with <code>SourceArn</code> to ensure that the specified account owns the resource. It is possible for an Amazon S3 bucket to be deleted by its owner and recreated by another account.',
          ),
        ),
      ]),
    ),
    EventSourceToken: v.optional(
      v.intersect([
        EventSourceTokenSchema,
        v.pipe(
          v.any(),
          v.description('For Alexa Smart Home functions, a token that the invoker must supply.'),
        ),
      ]),
    ),
    RevisionId: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "Update the policy only if the revision ID matches the ID that's specified. Use this option to avoid modifying a policy that has changed since you last read it.",
          ),
        ),
      ]),
    ),
    PrincipalOrgID: v.optional(
      v.intersect([
        PrincipalOrgIDSchema,
        v.pipe(
          v.any(),
          v.description(
            'The identifier for your organization in Organizations. Use this to grant permissions to all the Amazon Web Services accounts under this organization.',
          ),
        ),
      ]),
    ),
    FunctionUrlAuthType: v.optional(
      v.intersect([
        FunctionUrlAuthTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The type of authentication that your function URL uses. Set to <code>AWS_IAM</code> if you want to restrict access to authenticated users only. Set to <code>NONE</code> if you want to bypass IAM authentication to create a public endpoint. For more information, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/urls-auth.html">Security and auth model for Lambda function URLs</a>.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'AddPermissionRequest' }),
)

export type AddPermissionRequest = v.InferOutput<typeof AddPermissionRequestSchema>

export const AdditionalVersionSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[0-9]+/), v.minCodePoints(1), v.maxCodePoints(1024)),
  v.metadata({ ref: 'AdditionalVersion' }),
)

export type AdditionalVersion = v.InferOutput<typeof AdditionalVersionSchema>

export const BlobStreamSchema = v.pipe(v.string(), v.metadata({ ref: 'BlobStream' }))

export type BlobStream = v.InferOutput<typeof BlobStreamSchema>

export const BooleanSchema = v.pipe(v.boolean(), v.metadata({ ref: 'Boolean' }))

export type Boolean = v.InferOutput<typeof BooleanSchema>

export const CreateAliasRequestSchema = v.pipe(
  v.object({
    Name: v.intersect([AliasSchema, v.pipe(v.any(), v.description('The name of the alias.'))]),
    FunctionVersion: v.intersect([
      VersionSchema,
      v.pipe(v.any(), v.description('The function version that the alias invokes.')),
    ]),
    Description: v.optional(
      v.intersect([
        DescriptionSchema,
        v.pipe(v.any(), v.description('A description of the alias.')),
      ]),
    ),
    RoutingConfig: v.optional(
      v.intersect([
        AliasRoutingConfigurationSchema,
        v.pipe(
          v.any(),
          v.description(
            'The <a href="https://docs.aws.amazon.com/lambda/latest/dg/configuration-aliases.html#configuring-alias-routing">routing configuration</a> of the alias.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'CreateAliasRequest' }),
)

export type CreateAliasRequest = v.InferOutput<typeof CreateAliasRequestSchema>

export const CreateCodeSigningConfigRequestSchema = v.pipe(
  v.object({
    Description: v.optional(
      v.intersect([
        DescriptionSchema,
        v.pipe(v.any(), v.description('Descriptive name for this code signing configuration.')),
      ]),
    ),
    AllowedPublishers: v.intersect([
      AllowedPublishersSchema,
      v.pipe(v.any(), v.description('Signing profiles for this code signing configuration.')),
    ]),
    CodeSigningPolicies: v.optional(
      v.intersect([
        CodeSigningPoliciesSchema,
        v.pipe(
          v.any(),
          v.description(
            'The code signing policies define the actions to take if the validation checks fail. ',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'CreateCodeSigningConfigRequest' }),
)

export type CreateCodeSigningConfigRequest = v.InferOutput<
  typeof CreateCodeSigningConfigRequestSchema
>

export const EnabledSchema = v.pipe(v.boolean(), v.metadata({ ref: 'Enabled' }))

export type Enabled = v.InferOutput<typeof EnabledSchema>

export const CreateEventSourceMappingRequestSchema = v.pipe(
  v.object({
    EventSourceArn: v.optional(
      v.intersect([
        ArnSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The Amazon Resource Name (ARN) of the event source.</p> <ul> <li> <p> <b>Amazon Kinesis</b> – The ARN of the data stream or a stream consumer.</p> </li> <li> <p> <b>Amazon DynamoDB Streams</b> – The ARN of the stream.</p> </li> <li> <p> <b>Amazon Simple Queue Service</b> – The ARN of the queue.</p> </li> <li> <p> <b>Amazon Managed Streaming for Apache Kafka</b> – The ARN of the cluster.</p> </li> <li> <p> <b>Amazon MQ</b> – The ARN of the broker.</p> </li> <li> <p> <b>Amazon DocumentDB</b> – The ARN of the DocumentDB change stream.</p> </li> </ul>',
          ),
        ),
      ]),
    ),
    FunctionName: v.intersect([
      FunctionNameSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The name of the Lambda function.</p> <p class="title"> <b>Name formats</b> </p> <ul> <li> <p> <b>Function name</b> – <code>MyFunction</code>.</p> </li> <li> <p> <b>Function ARN</b> – <code>arn:aws:lambda:us-west-2:123456789012:function:MyFunction</code>.</p> </li> <li> <p> <b>Version or Alias ARN</b> – <code>arn:aws:lambda:us-west-2:123456789012:function:MyFunction:PROD</code>.</p> </li> <li> <p> <b>Partial ARN</b> – <code>123456789012:function:MyFunction</code>.</p> </li> </ul> <p>The length constraint applies only to the full ARN. If you specify only the function name, it\'s limited to 64 characters in length.</p>',
        ),
      ),
    ]),
    Enabled: v.optional(
      v.intersect([
        EnabledSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>When true, the event source mapping is active. When false, Lambda pauses polling and invocation.</p> <p>Default: True</p>',
          ),
        ),
      ]),
    ),
    BatchSize: v.optional(
      v.intersect([
        BatchSizeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The maximum number of records in each batch that Lambda pulls from your stream or queue and sends to your function. Lambda passes all of the records in the batch to the function in a single call, up to the payload limit for synchronous invocation (6 MB).</p> <ul> <li> <p> <b>Amazon Kinesis</b> – Default 100. Max 10,000.</p> </li> <li> <p> <b>Amazon DynamoDB Streams</b> – Default 100. Max 10,000.</p> </li> <li> <p> <b>Amazon Simple Queue Service</b> – Default 10. For standard queues the max is 10,000. For FIFO queues the max is 10.</p> </li> <li> <p> <b>Amazon Managed Streaming for Apache Kafka</b> – Default 100. Max 10,000.</p> </li> <li> <p> <b>Self-managed Apache Kafka</b> – Default 100. Max 10,000.</p> </li> <li> <p> <b>Amazon MQ (ActiveMQ and RabbitMQ)</b> – Default 100. Max 10,000.</p> </li> <li> <p> <b>DocumentDB</b> – Default 100. Max 10,000.</p> </li> </ul>',
          ),
        ),
      ]),
    ),
    FilterCriteria: v.optional(
      v.intersect([
        FilterCriteriaSchema,
        v.pipe(
          v.any(),
          v.description(
            'An object that defines the filter criteria that determine whether Lambda should process an event. For more information, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/invocation-eventfiltering.html">Lambda event filtering</a>.',
          ),
        ),
      ]),
    ),
    MaximumBatchingWindowInSeconds: v.optional(
      v.intersect([
        MaximumBatchingWindowInSecondsSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The maximum amount of time, in seconds, that Lambda spends gathering records before invoking the function. You can configure <code>MaximumBatchingWindowInSeconds</code> to any value from 0 seconds to 300 seconds in increments of seconds.</p> <p>For streams and Amazon SQS event sources, the default batching window is 0 seconds. For Amazon MSK, Self-managed Apache Kafka, Amazon MQ, and DocumentDB event sources, the default batching window is 500 ms. Note that because you can only change <code>MaximumBatchingWindowInSeconds</code> in increments of seconds, you cannot revert back to the 500 ms default batching window after you have changed it. To restore the default batching window, you must create a new event source mapping.</p> <p>Related setting: For streams and Amazon SQS event sources, when you set <code>BatchSize</code> to a value greater than 10, you must set <code>MaximumBatchingWindowInSeconds</code> to at least 1.</p>',
          ),
        ),
      ]),
    ),
    ParallelizationFactor: v.optional(
      v.intersect([
        ParallelizationFactorSchema,
        v.pipe(
          v.any(),
          v.description(
            '(Kinesis and DynamoDB Streams only) The number of batches to process from each shard concurrently.',
          ),
        ),
      ]),
    ),
    StartingPosition: v.optional(
      v.intersect([
        EventSourcePositionSchema,
        v.pipe(
          v.any(),
          v.description(
            'The position in a stream from which to start reading. Required for Amazon Kinesis and Amazon DynamoDB Stream event sources. <code>AT_TIMESTAMP</code> is supported only for Amazon Kinesis streams, Amazon DocumentDB, Amazon MSK, and self-managed Apache Kafka.',
          ),
        ),
      ]),
    ),
    StartingPositionTimestamp: v.optional(
      v.intersect([
        DateSchema,
        v.pipe(
          v.any(),
          v.description(
            'With <code>StartingPosition</code> set to <code>AT_TIMESTAMP</code>, the time from which to start reading. <code>StartingPositionTimestamp</code> cannot be in the future.',
          ),
        ),
      ]),
    ),
    DestinationConfig: v.optional(
      v.intersect([
        DestinationConfigSchema,
        v.pipe(
          v.any(),
          v.description(
            '(Kinesis and DynamoDB Streams only) A standard Amazon SQS queue or standard Amazon SNS topic destination for discarded records.',
          ),
        ),
      ]),
    ),
    MaximumRecordAgeInSeconds: v.optional(
      v.intersect([
        MaximumRecordAgeInSecondsSchema,
        v.pipe(
          v.any(),
          v.description(
            '(Kinesis and DynamoDB Streams only) Discard records older than the specified age. The default value is infinite (-1).',
          ),
        ),
      ]),
    ),
    BisectBatchOnFunctionError: v.optional(
      v.intersect([
        BisectBatchOnFunctionErrorSchema,
        v.pipe(
          v.any(),
          v.description(
            '(Kinesis and DynamoDB Streams only) If the function returns an error, split the batch in two and retry.',
          ),
        ),
      ]),
    ),
    MaximumRetryAttempts: v.optional(
      v.intersect([
        MaximumRetryAttemptsEventSourceMappingSchema,
        v.pipe(
          v.any(),
          v.description(
            '(Kinesis and DynamoDB Streams only) Discard records after the specified number of retries. The default value is infinite (-1). When set to infinite (-1), failed records are retried until the record expires.',
          ),
        ),
      ]),
    ),
    TumblingWindowInSeconds: v.optional(
      v.intersect([
        TumblingWindowInSecondsSchema,
        v.pipe(
          v.any(),
          v.description(
            '(Kinesis and DynamoDB Streams only) The duration in seconds of a processing window for DynamoDB and Kinesis Streams event sources. A value of 0 seconds indicates no tumbling window.',
          ),
        ),
      ]),
    ),
    Topics: v.optional(
      v.intersect([TopicsSchema, v.pipe(v.any(), v.description('The name of the Kafka topic.'))]),
    ),
    Queues: v.optional(
      v.intersect([
        QueuesSchema,
        v.pipe(
          v.any(),
          v.description(' (MQ) The name of the Amazon MQ broker destination queue to consume. '),
        ),
      ]),
    ),
    SourceAccessConfigurations: v.optional(
      v.intersect([
        SourceAccessConfigurationsSchema,
        v.pipe(
          v.any(),
          v.description(
            'An array of authentication protocols or VPC components required to secure your event source.',
          ),
        ),
      ]),
    ),
    SelfManagedEventSource: v.optional(
      v.intersect([
        SelfManagedEventSourceSchema,
        v.pipe(
          v.any(),
          v.description('The self-managed Apache Kafka cluster to receive records from.'),
        ),
      ]),
    ),
    FunctionResponseTypes: v.optional(
      v.intersect([
        FunctionResponseTypeListSchema,
        v.pipe(
          v.any(),
          v.description(
            '(Kinesis, DynamoDB Streams, and Amazon SQS) A list of current response type enums applied to the event source mapping.',
          ),
        ),
      ]),
    ),
    AmazonManagedKafkaEventSourceConfig: v.optional(
      v.intersect([
        AmazonManagedKafkaEventSourceConfigSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specific configuration settings for an Amazon Managed Streaming for Apache Kafka (Amazon MSK) event source.',
          ),
        ),
      ]),
    ),
    SelfManagedKafkaEventSourceConfig: v.optional(
      v.intersect([
        SelfManagedKafkaEventSourceConfigSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specific configuration settings for a self-managed Apache Kafka event source.',
          ),
        ),
      ]),
    ),
    ScalingConfig: v.optional(
      v.intersect([
        ScalingConfigSchema,
        v.pipe(
          v.any(),
          v.description(
            '(Amazon SQS only) The scaling configuration for the event source. For more information, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/with-sqs.html#events-sqs-max-concurrency">Configuring maximum concurrency for Amazon SQS event sources</a>.',
          ),
        ),
      ]),
    ),
    DocumentDBEventSourceConfig: v.optional(
      v.intersect([
        DocumentDBEventSourceConfigSchema,
        v.pipe(
          v.any(),
          v.description('Specific configuration settings for a DocumentDB event source.'),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'CreateEventSourceMappingRequest' }),
)

export type CreateEventSourceMappingRequest = v.InferOutput<
  typeof CreateEventSourceMappingRequestSchema
>

export const FunctionCodeSchema = v.pipe(
  v.pipe(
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
  v.metadata({ ref: 'FunctionCode' }),
)

export type FunctionCode = v.InferOutput<typeof FunctionCodeSchema>

export const VpcConfigSchema = v.pipe(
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
  v.metadata({ ref: 'VpcConfig' }),
)

export type VpcConfig = v.InferOutput<typeof VpcConfigSchema>

export const EnvironmentSchema = v.pipe(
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
  v.metadata({ ref: 'Environment' }),
)

export type Environment = v.InferOutput<typeof EnvironmentSchema>

export const TracingConfigSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Mode: v.intersect([TracingModeSchema, v.pipe(v.any(), v.description('The tracing mode.'))]),
      }),
    ),
    v.description(
      'The function\'s <a href="https://docs.aws.amazon.com/lambda/latest/dg/services-xray.html">X-Ray</a> tracing configuration. To sample and record incoming requests, set <code>Mode</code> to <code>Active</code>.',
    ),
  ),
  v.metadata({ ref: 'TracingConfig' }),
)

export type TracingConfig = v.InferOutput<typeof TracingConfigSchema>

export const LayerListSchema = v.pipe(
  v.array(LayerVersionArnSchema),
  v.metadata({ ref: 'LayerList' }),
)

export type LayerList = v.InferOutput<typeof LayerListSchema>

export const SnapStartSchema = v.pipe(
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
  v.metadata({ ref: 'SnapStart' }),
)

export type SnapStart = v.InferOutput<typeof SnapStartSchema>

export const CreateFunctionRequestSchema = v.pipe(
  v.object({
    FunctionName: v.intersect([
      FunctionNameSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The name of the Lambda function.</p> <p class="title"> <b>Name formats</b> </p> <ul> <li> <p> <b>Function name</b> – <code>my-function</code>.</p> </li> <li> <p> <b>Function ARN</b> – <code>arn:aws:lambda:us-west-2:123456789012:function:my-function</code>.</p> </li> <li> <p> <b>Partial ARN</b> – <code>123456789012:function:my-function</code>.</p> </li> </ul> <p>The length constraint applies only to the full ARN. If you specify only the function name, it is limited to 64 characters in length.</p>',
        ),
      ),
    ]),
    Runtime: v.optional(
      v.intersect([
        RuntimeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The identifier of the function\'s <a href="https://docs.aws.amazon.com/lambda/latest/dg/lambda-runtimes.html">runtime</a>. Runtime is required if the deployment package is a .zip file archive.</p> <p>The following list includes deprecated runtimes. For more information, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/lambda-runtimes.html#runtime-support-policy">Runtime deprecation policy</a>.</p>',
          ),
        ),
      ]),
    ),
    Role: v.intersect([
      RoleArnSchema,
      v.pipe(
        v.any(),
        v.description("The Amazon Resource Name (ARN) of the function's execution role."),
      ),
    ]),
    Handler: v.optional(
      v.intersect([
        HandlerSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the method within your code that Lambda calls to run your function. Handler is required if the deployment package is a .zip file archive. The format includes the file name. It can also include namespaces and other qualifiers, depending on the runtime. For more information, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/foundation-progmodel.html">Lambda programming model</a>.',
          ),
        ),
      ]),
    ),
    Code: v.intersect([
      FunctionCodeSchema,
      v.pipe(v.any(), v.description('The code for the function.')),
    ]),
    Description: v.optional(
      v.intersect([
        DescriptionSchema,
        v.pipe(v.any(), v.description('A description of the function.')),
      ]),
    ),
    Timeout: v.optional(
      v.intersect([
        TimeoutSchema,
        v.pipe(
          v.any(),
          v.description(
            'The amount of time (in seconds) that Lambda allows a function to run before stopping it. The default is 3 seconds. The maximum allowed value is 900 seconds. For more information, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/runtimes-context.html">Lambda execution environment</a>.',
          ),
        ),
      ]),
    ),
    MemorySize: v.optional(
      v.intersect([
        MemorySizeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The amount of <a href="https://docs.aws.amazon.com/lambda/latest/dg/configuration-function-common.html#configuration-memory-console">memory available to the function</a> at runtime. Increasing the function memory also increases its CPU allocation. The default value is 128 MB. The value can be any multiple of 1 MB.',
          ),
        ),
      ]),
    ),
    Publish: v.optional(
      v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'Set to true to publish the first version of the function during creation.',
          ),
        ),
      ]),
    ),
    VpcConfig: v.optional(
      v.intersect([
        VpcConfigSchema,
        v.pipe(
          v.any(),
          v.description(
            'For network connectivity to Amazon Web Services resources in a VPC, specify a list of security groups and subnets in the VPC. When you connect a function to a VPC, it can access resources and the internet only through that VPC. For more information, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/configuration-vpc.html">Configuring a Lambda function to access resources in a VPC</a>.',
          ),
        ),
      ]),
    ),
    PackageType: v.optional(
      v.intersect([
        PackageTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The type of deployment package. Set to <code>Image</code> for container image and set to <code>Zip</code> for .zip file archive.',
          ),
        ),
      ]),
    ),
    DeadLetterConfig: v.optional(
      v.intersect([
        DeadLetterConfigSchema,
        v.pipe(
          v.any(),
          v.description(
            'A dead-letter queue configuration that specifies the queue or topic where Lambda sends asynchronous events when they fail processing. For more information, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/invocation-async.html#invocation-dlq">Dead-letter queues</a>.',
          ),
        ),
      ]),
    ),
    Environment: v.optional(
      v.intersect([
        EnvironmentSchema,
        v.pipe(
          v.any(),
          v.description(
            'Environment variables that are accessible from function code during execution.',
          ),
        ),
      ]),
    ),
    KMSKeyArn: v.optional(
      v.intersect([
        KMSKeyArnSchema,
        v.pipe(
          v.any(),
          v.description(
            "The ARN of the Key Management Service (KMS) customer managed key that's used to encrypt your function's <a href=\"https://docs.aws.amazon.com/lambda/latest/dg/configuration-envvars.html#configuration-envvars-encryption\">environment variables</a>. When <a href=\"https://docs.aws.amazon.com/lambda/latest/dg/snapstart-security.html\">Lambda SnapStart</a> is activated, Lambda also uses this key is to encrypt your function's snapshot. If you deploy your function using a container image, Lambda also uses this key to encrypt your function when it's deployed. Note that this is not the same key that's used to protect your container image in the Amazon Elastic Container Registry (Amazon ECR). If you don't provide a customer managed key, Lambda uses a default service key.",
          ),
        ),
      ]),
    ),
    TracingConfig: v.optional(
      v.intersect([
        TracingConfigSchema,
        v.pipe(
          v.any(),
          v.description(
            'Set <code>Mode</code> to <code>Active</code> to sample and trace a subset of incoming requests with <a href="https://docs.aws.amazon.com/lambda/latest/dg/services-xray.html">X-Ray</a>.',
          ),
        ),
      ]),
    ),
    Tags: v.optional(
      v.intersect([
        TagsSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of <a href="https://docs.aws.amazon.com/lambda/latest/dg/tagging.html">tags</a> to apply to the function.',
          ),
        ),
      ]),
    ),
    Layers: v.optional(
      v.intersect([
        LayerListSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of <a href="https://docs.aws.amazon.com/lambda/latest/dg/configuration-layers.html">function layers</a> to add to the function\'s execution environment. Specify each layer by its ARN, including the version.',
          ),
        ),
      ]),
    ),
    FileSystemConfigs: v.optional(
      v.intersect([
        FileSystemConfigListSchema,
        v.pipe(v.any(), v.description('Connection settings for an Amazon EFS file system.')),
      ]),
    ),
    ImageConfig: v.optional(
      v.intersect([
        ImageConfigSchema,
        v.pipe(
          v.any(),
          v.description(
            'Container image <a href="https://docs.aws.amazon.com/lambda/latest/dg/configuration-images.html#configuration-images-settings">configuration values</a> that override the values in the container image Dockerfile.',
          ),
        ),
      ]),
    ),
    CodeSigningConfigArn: v.optional(
      v.intersect([
        CodeSigningConfigArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'To enable code signing for this function, specify the ARN of a code-signing configuration. A code-signing configuration includes a set of signing profiles, which define the trusted publishers for this function.',
          ),
        ),
      ]),
    ),
    Architectures: v.optional(
      v.intersect([
        ArchitecturesListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The instruction set architecture that the function supports. Enter a string array with one of the valid values (arm64 or x86_64). The default value is <code>x86_64</code>.',
          ),
        ),
      ]),
    ),
    EphemeralStorage: v.optional(
      v.intersect([
        EphemeralStorageSchema,
        v.pipe(
          v.any(),
          v.description(
            "The size of the function's <code>/tmp</code> directory in MB. The default value is 512, but can be any whole number between 512 and 10,240 MB.",
          ),
        ),
      ]),
    ),
    SnapStart: v.optional(
      v.intersect([
        SnapStartSchema,
        v.pipe(
          v.any(),
          v.description(
            'The function\'s <a href="https://docs.aws.amazon.com/lambda/latest/dg/snapstart.html">SnapStart</a> setting.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'CreateFunctionRequest' }),
)

export type CreateFunctionRequest = v.InferOutput<typeof CreateFunctionRequestSchema>

export const FunctionUrlQualifierSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/(^\$LATEST$)|((?!^[0-9]+$)([a-zA-Z0-9-_]+))/),
    v.minCodePoints(1),
    v.maxCodePoints(128),
  ),
  v.metadata({ ref: 'FunctionUrlQualifier' }),
)

export type FunctionUrlQualifier = v.InferOutput<typeof FunctionUrlQualifierSchema>

export const CreateFunctionUrlConfigRequestSchema = v.pipe(
  v.object({
    AuthType: v.intersect([
      FunctionUrlAuthTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'The type of authentication that your function URL uses. Set to <code>AWS_IAM</code> if you want to restrict access to authenticated users only. Set to <code>NONE</code> if you want to bypass IAM authentication to create a public endpoint. For more information, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/urls-auth.html">Security and auth model for Lambda function URLs</a>.',
        ),
      ),
    ]),
    Cors: v.optional(
      v.intersect([
        CorsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The <a href="https://developer.mozilla.org/en-US/docs/Web/HTTP/CORS">cross-origin resource sharing (CORS)</a> settings for your function URL.',
          ),
        ),
      ]),
    ),
    InvokeMode: v.optional(
      v.intersect([
        InvokeModeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Use one of the following options:</p> <ul> <li> <p> <code>BUFFERED</code> – This is the default option. Lambda invokes your function using the <code>Invoke</code> API operation. Invocation results are available when the payload is complete. The maximum payload size is 6 MB.</p> </li> <li> <p> <code>RESPONSE_STREAM</code> – Your function streams payload results as they become available. Lambda invokes your function using the <code>InvokeWithResponseStream</code> API operation. The maximum response payload size is 20 MB, however, you can <a href="https://docs.aws.amazon.com/servicequotas/latest/userguide/request-quota-increase.html">request a quota increase</a>.</p> </li> </ul>',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'CreateFunctionUrlConfigRequest' }),
)

export type CreateFunctionUrlConfigRequest = v.InferOutput<
  typeof CreateFunctionUrlConfigRequestSchema
>

export const DeleteAliasRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteAliasRequest' }),
)

export type DeleteAliasRequest = v.InferOutput<typeof DeleteAliasRequestSchema>

export const DeleteCodeSigningConfigRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteCodeSigningConfigRequest' }),
)

export type DeleteCodeSigningConfigRequest = v.InferOutput<
  typeof DeleteCodeSigningConfigRequestSchema
>

export const DeleteEventSourceMappingRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteEventSourceMappingRequest' }),
)

export type DeleteEventSourceMappingRequest = v.InferOutput<
  typeof DeleteEventSourceMappingRequestSchema
>

export const DeleteFunctionCodeSigningConfigRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteFunctionCodeSigningConfigRequest' }),
)

export type DeleteFunctionCodeSigningConfigRequest = v.InferOutput<
  typeof DeleteFunctionCodeSigningConfigRequestSchema
>

export const DeleteFunctionConcurrencyRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteFunctionConcurrencyRequest' }),
)

export type DeleteFunctionConcurrencyRequest = v.InferOutput<
  typeof DeleteFunctionConcurrencyRequestSchema
>

export const DeleteFunctionEventInvokeConfigRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteFunctionEventInvokeConfigRequest' }),
)

export type DeleteFunctionEventInvokeConfigRequest = v.InferOutput<
  typeof DeleteFunctionEventInvokeConfigRequestSchema
>

export const DeleteFunctionRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteFunctionRequest' }),
)

export type DeleteFunctionRequest = v.InferOutput<typeof DeleteFunctionRequestSchema>

export const DeleteFunctionUrlConfigRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteFunctionUrlConfigRequest' }),
)

export type DeleteFunctionUrlConfigRequest = v.InferOutput<
  typeof DeleteFunctionUrlConfigRequestSchema
>

export const DeleteLayerVersionRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteLayerVersionRequest' }),
)

export type DeleteLayerVersionRequest = v.InferOutput<typeof DeleteLayerVersionRequestSchema>

export const DeleteProvisionedConcurrencyConfigRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteProvisionedConcurrencyConfigRequest' }),
)

export type DeleteProvisionedConcurrencyConfigRequest = v.InferOutput<
  typeof DeleteProvisionedConcurrencyConfigRequestSchema
>

export const EndPointTypeSchema = v.pipe(
  v.literal('KAFKA_BOOTSTRAP_SERVERS'),
  v.metadata({ ref: 'EndPointType' }),
)

export type EndPointType = v.InferOutput<typeof EndPointTypeSchema>

export const EnvironmentVariableNameSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[a-zA-Z]([a-zA-Z0-9_])+/)),
  v.metadata({ ref: 'EnvironmentVariableName' }),
)

export type EnvironmentVariableName = v.InferOutput<typeof EnvironmentVariableNameSchema>

export const FunctionVersionSchema = v.pipe(
  v.literal('ALL'),
  v.metadata({ ref: 'FunctionVersion' }),
)

export type FunctionVersion = v.InferOutput<typeof FunctionVersionSchema>

export const GetAccountSettingsRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'GetAccountSettingsRequest' }),
)

export type GetAccountSettingsRequest = v.InferOutput<typeof GetAccountSettingsRequestSchema>

export const GetAliasRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'GetAliasRequest' }),
)

export type GetAliasRequest = v.InferOutput<typeof GetAliasRequestSchema>

export const GetCodeSigningConfigRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'GetCodeSigningConfigRequest' }),
)

export type GetCodeSigningConfigRequest = v.InferOutput<typeof GetCodeSigningConfigRequestSchema>

export const GetEventSourceMappingRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'GetEventSourceMappingRequest' }),
)

export type GetEventSourceMappingRequest = v.InferOutput<typeof GetEventSourceMappingRequestSchema>

export const GetFunctionCodeSigningConfigRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'GetFunctionCodeSigningConfigRequest' }),
)

export type GetFunctionCodeSigningConfigRequest = v.InferOutput<
  typeof GetFunctionCodeSigningConfigRequestSchema
>

export const GetFunctionConcurrencyRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'GetFunctionConcurrencyRequest' }),
)

export type GetFunctionConcurrencyRequest = v.InferOutput<
  typeof GetFunctionConcurrencyRequestSchema
>

export const GetFunctionConfigurationRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'GetFunctionConfigurationRequest' }),
)

export type GetFunctionConfigurationRequest = v.InferOutput<
  typeof GetFunctionConfigurationRequestSchema
>

export const GetFunctionEventInvokeConfigRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'GetFunctionEventInvokeConfigRequest' }),
)

export type GetFunctionEventInvokeConfigRequest = v.InferOutput<
  typeof GetFunctionEventInvokeConfigRequestSchema
>

export const GetFunctionRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'GetFunctionRequest' }),
)

export type GetFunctionRequest = v.InferOutput<typeof GetFunctionRequestSchema>

export const GetFunctionUrlConfigRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'GetFunctionUrlConfigRequest' }),
)

export type GetFunctionUrlConfigRequest = v.InferOutput<typeof GetFunctionUrlConfigRequestSchema>

export const GetLayerVersionByArnRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'GetLayerVersionByArnRequest' }),
)

export type GetLayerVersionByArnRequest = v.InferOutput<typeof GetLayerVersionByArnRequestSchema>

export const GetLayerVersionPolicyRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'GetLayerVersionPolicyRequest' }),
)

export type GetLayerVersionPolicyRequest = v.InferOutput<typeof GetLayerVersionPolicyRequestSchema>

export const GetLayerVersionRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'GetLayerVersionRequest' }),
)

export type GetLayerVersionRequest = v.InferOutput<typeof GetLayerVersionRequestSchema>

export const GetPolicyRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'GetPolicyRequest' }),
)

export type GetPolicyRequest = v.InferOutput<typeof GetPolicyRequestSchema>

export const GetProvisionedConcurrencyConfigRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'GetProvisionedConcurrencyConfigRequest' }),
)

export type GetProvisionedConcurrencyConfigRequest = v.InferOutput<
  typeof GetProvisionedConcurrencyConfigRequestSchema
>

export const GetRuntimeManagementConfigRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'GetRuntimeManagementConfigRequest' }),
)

export type GetRuntimeManagementConfigRequest = v.InferOutput<
  typeof GetRuntimeManagementConfigRequestSchema
>

export const InvocationTypeSchema = v.pipe(
  v.picklist(['Event', 'RequestResponse', 'DryRun']),
  v.metadata({ ref: 'InvocationType' }),
)

export type InvocationType = v.InferOutput<typeof InvocationTypeSchema>

export const LogTypeSchema = v.pipe(v.picklist(['None', 'Tail']), v.metadata({ ref: 'LogType' }))

export type LogType = v.InferOutput<typeof LogTypeSchema>

export const InvocationRequestSchema = v.pipe(
  v.partial(
    v.object({
      Payload: v.intersect([
        BlobSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The JSON that you want to provide to your Lambda function as input.</p> <p>You can enter the JSON directly. For example, <code>--payload \'{ "key": "value" }\'</code>. You can also specify a file path. For example, <code>--payload file://payload.json</code>.</p>',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'InvocationRequest' }),
)

export type InvocationRequest = v.InferOutput<typeof InvocationRequestSchema>

export const InvokeAsyncRequestSchema = v.pipe(
  v.pipe(
    v.object({
      InvokeArgs: v.intersect([
        BlobStreamSchema,
        v.pipe(
          v.any(),
          v.description('The JSON that you want to provide to your Lambda function as input.'),
        ),
      ]),
    }),
    v.metadata({ deprecated: true }),
  ),
  v.metadata({ ref: 'InvokeAsyncRequest' }),
)

export type InvokeAsyncRequest = v.InferOutput<typeof InvokeAsyncRequestSchema>

export const ResponseStreamingInvocationTypeSchema = v.pipe(
  v.picklist(['RequestResponse', 'DryRun']),
  v.metadata({ ref: 'ResponseStreamingInvocationType' }),
)

export type ResponseStreamingInvocationType = v.InferOutput<
  typeof ResponseStreamingInvocationTypeSchema
>

export const InvokeWithResponseStreamRequestSchema = v.pipe(
  v.partial(
    v.object({
      Payload: v.intersect([
        BlobSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The JSON that you want to provide to your Lambda function as input.</p> <p>You can enter the JSON directly. For example, <code>--payload \'{ "key": "value" }\'</code>. You can also specify a file path. For example, <code>--payload file://payload.json</code>.</p>',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'InvokeWithResponseStreamRequest' }),
)

export type InvokeWithResponseStreamRequest = v.InferOutput<
  typeof InvokeWithResponseStreamRequestSchema
>

export const LayerVersionContentInputSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        S3Bucket: v.intersect([
          S3BucketSchema,
          v.pipe(v.any(), v.description('The Amazon S3 bucket of the layer archive.')),
        ]),
        S3Key: v.intersect([
          S3KeySchema,
          v.pipe(v.any(), v.description('The Amazon S3 key of the layer archive.')),
        ]),
        S3ObjectVersion: v.intersect([
          S3ObjectVersionSchema,
          v.pipe(
            v.any(),
            v.description('For versioned objects, the version of the layer archive object to use.'),
          ),
        ]),
        ZipFile: v.intersect([
          BlobSchema,
          v.pipe(
            v.any(),
            v.description(
              'The base64-encoded contents of the layer archive. Amazon Web Services SDK and Amazon Web Services CLI clients handle the encoding for you.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'A ZIP archive that contains the contents of an <a href="https://docs.aws.amazon.com/lambda/latest/dg/configuration-layers.html">Lambda layer</a>. You can specify either an Amazon S3 location, or upload a layer archive directly.',
    ),
  ),
  v.metadata({ ref: 'LayerVersionContentInput' }),
)

export type LayerVersionContentInput = v.InferOutput<typeof LayerVersionContentInputSchema>

export const MaxListItemsSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(10000)),
  v.metadata({ ref: 'MaxListItems' }),
)

export type MaxListItems = v.InferOutput<typeof MaxListItemsSchema>

export const ListAliasesRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ListAliasesRequest' }),
)

export type ListAliasesRequest = v.InferOutput<typeof ListAliasesRequestSchema>

export const ListCodeSigningConfigsRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ListCodeSigningConfigsRequest' }),
)

export type ListCodeSigningConfigsRequest = v.InferOutput<
  typeof ListCodeSigningConfigsRequestSchema
>

export const ListEventSourceMappingsRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ListEventSourceMappingsRequest' }),
)

export type ListEventSourceMappingsRequest = v.InferOutput<
  typeof ListEventSourceMappingsRequestSchema
>

export const MaxFunctionEventInvokeConfigListItemsSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(50)),
  v.metadata({ ref: 'MaxFunctionEventInvokeConfigListItems' }),
)

export type MaxFunctionEventInvokeConfigListItems = v.InferOutput<
  typeof MaxFunctionEventInvokeConfigListItemsSchema
>

export const ListFunctionEventInvokeConfigsRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ListFunctionEventInvokeConfigsRequest' }),
)

export type ListFunctionEventInvokeConfigsRequest = v.InferOutput<
  typeof ListFunctionEventInvokeConfigsRequestSchema
>

export const MaxItemsSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(50)),
  v.metadata({ ref: 'MaxItems' }),
)

export type MaxItems = v.InferOutput<typeof MaxItemsSchema>

export const ListFunctionUrlConfigsRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ListFunctionUrlConfigsRequest' }),
)

export type ListFunctionUrlConfigsRequest = v.InferOutput<
  typeof ListFunctionUrlConfigsRequestSchema
>

export const ListFunctionsByCodeSigningConfigRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ListFunctionsByCodeSigningConfigRequest' }),
)

export type ListFunctionsByCodeSigningConfigRequest = v.InferOutput<
  typeof ListFunctionsByCodeSigningConfigRequestSchema
>

export const MasterRegionSchema = v.pipe(
  v.pipe(v.string(), v.regex(/ALL|[a-z]{2}(-gov)?-[a-z]+-\d{1}/)),
  v.metadata({ ref: 'MasterRegion' }),
)

export type MasterRegion = v.InferOutput<typeof MasterRegionSchema>

export const ListFunctionsRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ListFunctionsRequest' }),
)

export type ListFunctionsRequest = v.InferOutput<typeof ListFunctionsRequestSchema>

export const MaxLayerListItemsSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(50)),
  v.metadata({ ref: 'MaxLayerListItems' }),
)

export type MaxLayerListItems = v.InferOutput<typeof MaxLayerListItemsSchema>

export const ListLayerVersionsRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ListLayerVersionsRequest' }),
)

export type ListLayerVersionsRequest = v.InferOutput<typeof ListLayerVersionsRequestSchema>

export const ListLayersRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ListLayersRequest' }),
)

export type ListLayersRequest = v.InferOutput<typeof ListLayersRequestSchema>

export const MaxProvisionedConcurrencyConfigListItemsSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(50)),
  v.metadata({ ref: 'MaxProvisionedConcurrencyConfigListItems' }),
)

export type MaxProvisionedConcurrencyConfigListItems = v.InferOutput<
  typeof MaxProvisionedConcurrencyConfigListItemsSchema
>

export const ListProvisionedConcurrencyConfigsRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ListProvisionedConcurrencyConfigsRequest' }),
)

export type ListProvisionedConcurrencyConfigsRequest = v.InferOutput<
  typeof ListProvisionedConcurrencyConfigsRequestSchema
>

export const ListTagsRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ListTagsRequest' }),
)

export type ListTagsRequest = v.InferOutput<typeof ListTagsRequestSchema>

export const ListVersionsByFunctionRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ListVersionsByFunctionRequest' }),
)

export type ListVersionsByFunctionRequest = v.InferOutput<
  typeof ListVersionsByFunctionRequestSchema
>

export const NamespacedStatementIdSchema = v.pipe(
  v.pipe(v.string(), v.regex(/([a-zA-Z0-9-_.]+)/), v.minCodePoints(1), v.maxCodePoints(100)),
  v.metadata({ ref: 'NamespacedStatementId' }),
)

export type NamespacedStatementId = v.InferOutput<typeof NamespacedStatementIdSchema>

export const PublishLayerVersionRequestSchema = v.pipe(
  v.object({
    Description: v.optional(
      v.intersect([
        DescriptionSchema,
        v.pipe(v.any(), v.description('The description of the version.')),
      ]),
    ),
    Content: v.intersect([
      LayerVersionContentInputSchema,
      v.pipe(v.any(), v.description('The function layer archive.')),
    ]),
    CompatibleRuntimes: v.optional(
      v.intersect([
        CompatibleRuntimesSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A list of compatible <a href="https://docs.aws.amazon.com/lambda/latest/dg/lambda-runtimes.html">function runtimes</a>. Used for filtering with <a>ListLayers</a> and <a>ListLayerVersions</a>.</p> <p>The following list includes deprecated runtimes. For more information, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/lambda-runtimes.html#runtime-support-policy">Runtime deprecation policy</a>.</p>',
          ),
        ),
      ]),
    ),
    LicenseInfo: v.optional(
      v.intersect([
        LicenseInfoSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The layer\'s software license. It can be any of the following:</p> <ul> <li> <p>An <a href="https://spdx.org/licenses/">SPDX license identifier</a>. For example, <code>MIT</code>.</p> </li> <li> <p>The URL of a license hosted on the internet. For example, <code>https://opensource.org/licenses/MIT</code>.</p> </li> <li> <p>The full text of the license.</p> </li> </ul>',
          ),
        ),
      ]),
    ),
    CompatibleArchitectures: v.optional(
      v.intersect([
        CompatibleArchitecturesSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of compatible <a href="https://docs.aws.amazon.com/lambda/latest/dg/foundation-arch.html">instruction set architectures</a>.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'PublishLayerVersionRequest' }),
)

export type PublishLayerVersionRequest = v.InferOutput<typeof PublishLayerVersionRequestSchema>

export const PublishVersionRequestSchema = v.pipe(
  v.partial(
    v.object({
      CodeSha256: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "Only publish a version if the hash value matches the value that's specified. Use this option to avoid publishing a version if the function code has changed since you last updated it. You can get the hash for the version that you uploaded from the output of <a>UpdateFunctionCode</a>.",
          ),
        ),
      ]),
      Description: v.intersect([
        DescriptionSchema,
        v.pipe(
          v.any(),
          v.description(
            'A description for the version to override the description in the function configuration.',
          ),
        ),
      ]),
      RevisionId: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "Only update the function if the revision ID matches the ID that's specified. Use this option to avoid publishing a version if the function configuration has changed since you last updated it.",
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'PublishVersionRequest' }),
)

export type PublishVersionRequest = v.InferOutput<typeof PublishVersionRequestSchema>

export const PutFunctionCodeSigningConfigRequestSchema = v.pipe(
  v.object({
    CodeSigningConfigArn: v.intersect([
      CodeSigningConfigArnSchema,
      v.pipe(
        v.any(),
        v.description('The The Amazon Resource Name (ARN) of the code signing configuration.'),
      ),
    ]),
  }),
  v.metadata({ ref: 'PutFunctionCodeSigningConfigRequest' }),
)

export type PutFunctionCodeSigningConfigRequest = v.InferOutput<
  typeof PutFunctionCodeSigningConfigRequestSchema
>

export const PutFunctionConcurrencyRequestSchema = v.pipe(
  v.object({
    ReservedConcurrentExecutions: v.intersect([
      ReservedConcurrentExecutionsSchema,
      v.pipe(
        v.any(),
        v.description('The number of simultaneous executions to reserve for the function.'),
      ),
    ]),
  }),
  v.metadata({ ref: 'PutFunctionConcurrencyRequest' }),
)

export type PutFunctionConcurrencyRequest = v.InferOutput<
  typeof PutFunctionConcurrencyRequestSchema
>

export const PutFunctionEventInvokeConfigRequestSchema = v.pipe(
  v.partial(
    v.object({
      MaximumRetryAttempts: v.intersect([
        MaximumRetryAttemptsSchema,
        v.pipe(
          v.any(),
          v.description('The maximum number of times to retry when the function returns an error.'),
        ),
      ]),
      MaximumEventAgeInSeconds: v.intersect([
        MaximumEventAgeInSecondsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The maximum age of a request that Lambda sends to a function for processing.',
          ),
        ),
      ]),
      DestinationConfig: v.intersect([
        DestinationConfigSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A destination for events after they have been sent to a function for processing.</p> <p class="title"> <b>Destinations</b> </p> <ul> <li> <p> <b>Function</b> - The Amazon Resource Name (ARN) of a Lambda function.</p> </li> <li> <p> <b>Queue</b> - The ARN of a standard SQS queue.</p> </li> <li> <p> <b>Topic</b> - The ARN of a standard SNS topic.</p> </li> <li> <p> <b>Event Bus</b> - The ARN of an Amazon EventBridge event bus.</p> </li> </ul>',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'PutFunctionEventInvokeConfigRequest' }),
)

export type PutFunctionEventInvokeConfigRequest = v.InferOutput<
  typeof PutFunctionEventInvokeConfigRequestSchema
>

export const PutProvisionedConcurrencyConfigRequestSchema = v.pipe(
  v.object({
    ProvisionedConcurrentExecutions: v.intersect([
      PositiveIntegerSchema,
      v.pipe(
        v.any(),
        v.description(
          'The amount of provisioned concurrency to allocate for the version or alias.',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'PutProvisionedConcurrencyConfigRequest' }),
)

export type PutProvisionedConcurrencyConfigRequest = v.InferOutput<
  typeof PutProvisionedConcurrencyConfigRequestSchema
>

export const PutRuntimeManagementConfigRequestSchema = v.pipe(
  v.object({
    UpdateRuntimeOn: v.intersect([
      UpdateRuntimeOnSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Specify the runtime update mode.</p> <ul> <li> <p> <b>Auto (default)</b> - Automatically update to the most recent and secure runtime version using a <a href="https://docs.aws.amazon.com/lambda/latest/dg/runtimes-update.html#runtime-management-two-phase">Two-phase runtime version rollout</a>. This is the best choice for most customers to ensure they always benefit from runtime updates.</p> </li> <li> <p> <b>Function update</b> - Lambda updates the runtime of your function to the most recent and secure runtime version when you update your function. This approach synchronizes runtime updates with function deployments, giving you control over when runtime updates are applied and allowing you to detect and mitigate rare runtime update incompatibilities early. When using this setting, you need to regularly update your functions to keep their runtime up-to-date.</p> </li> <li> <p> <b>Manual</b> - You specify a runtime version in your function configuration. The function will use this runtime version indefinitely. In the rare case where a new runtime version is incompatible with an existing function, this allows you to roll back your function to an earlier runtime version. For more information, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/runtimes-update.html#runtime-management-rollback">Roll back a runtime version</a>.</p> </li> </ul>',
        ),
      ),
    ]),
    RuntimeVersionArn: v.optional(
      v.intersect([
        RuntimeVersionArnSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The ARN of the runtime version you want the function to use.</p> <note> <p>This is only required if you're using the <b>Manual</b> runtime update mode.</p> </note>",
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'PutRuntimeManagementConfigRequest' }),
)

export type PutRuntimeManagementConfigRequest = v.InferOutput<
  typeof PutRuntimeManagementConfigRequestSchema
>

export const RemoveLayerVersionPermissionRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'RemoveLayerVersionPermissionRequest' }),
)

export type RemoveLayerVersionPermissionRequest = v.InferOutput<
  typeof RemoveLayerVersionPermissionRequestSchema
>

export const RemovePermissionRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'RemovePermissionRequest' }),
)

export type RemovePermissionRequest = v.InferOutput<typeof RemovePermissionRequestSchema>

export const TagKeyListSchema = v.pipe(v.array(TagKeySchema), v.metadata({ ref: 'TagKeyList' }))

export type TagKeyList = v.InferOutput<typeof TagKeyListSchema>

export const TagResourceRequestSchema = v.pipe(
  v.object({
    Tags: v.intersect([
      TagsSchema,
      v.pipe(v.any(), v.description('A list of tags to apply to the function.')),
    ]),
  }),
  v.metadata({ ref: 'TagResourceRequest' }),
)

export type TagResourceRequest = v.InferOutput<typeof TagResourceRequestSchema>

export const UntagResourceRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'UntagResourceRequest' }),
)

export type UntagResourceRequest = v.InferOutput<typeof UntagResourceRequestSchema>

export const UpdateAliasRequestSchema = v.pipe(
  v.partial(
    v.object({
      FunctionVersion: v.intersect([
        VersionSchema,
        v.pipe(v.any(), v.description('The function version that the alias invokes.')),
      ]),
      Description: v.intersect([
        DescriptionSchema,
        v.pipe(v.any(), v.description('A description of the alias.')),
      ]),
      RoutingConfig: v.intersect([
        AliasRoutingConfigurationSchema,
        v.pipe(
          v.any(),
          v.description(
            'The <a href="https://docs.aws.amazon.com/lambda/latest/dg/configuration-aliases.html#configuring-alias-routing">routing configuration</a> of the alias.',
          ),
        ),
      ]),
      RevisionId: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "Only update the alias if the revision ID matches the ID that's specified. Use this option to avoid modifying an alias that has changed since you last read it.",
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'UpdateAliasRequest' }),
)

export type UpdateAliasRequest = v.InferOutput<typeof UpdateAliasRequestSchema>

export const UpdateCodeSigningConfigRequestSchema = v.pipe(
  v.partial(
    v.object({
      Description: v.intersect([
        DescriptionSchema,
        v.pipe(v.any(), v.description('Descriptive name for this code signing configuration.')),
      ]),
      AllowedPublishers: v.intersect([
        AllowedPublishersSchema,
        v.pipe(v.any(), v.description('Signing profiles for this code signing configuration.')),
      ]),
      CodeSigningPolicies: v.intersect([
        CodeSigningPoliciesSchema,
        v.pipe(v.any(), v.description('The code signing policy.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'UpdateCodeSigningConfigRequest' }),
)

export type UpdateCodeSigningConfigRequest = v.InferOutput<
  typeof UpdateCodeSigningConfigRequestSchema
>

export const UpdateEventSourceMappingRequestSchema = v.pipe(
  v.partial(
    v.object({
      FunctionName: v.intersect([
        FunctionNameSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The name of the Lambda function.</p> <p class="title"> <b>Name formats</b> </p> <ul> <li> <p> <b>Function name</b> – <code>MyFunction</code>.</p> </li> <li> <p> <b>Function ARN</b> – <code>arn:aws:lambda:us-west-2:123456789012:function:MyFunction</code>.</p> </li> <li> <p> <b>Version or Alias ARN</b> – <code>arn:aws:lambda:us-west-2:123456789012:function:MyFunction:PROD</code>.</p> </li> <li> <p> <b>Partial ARN</b> – <code>123456789012:function:MyFunction</code>.</p> </li> </ul> <p>The length constraint applies only to the full ARN. If you specify only the function name, it\'s limited to 64 characters in length.</p>',
          ),
        ),
      ]),
      Enabled: v.intersect([
        EnabledSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>When true, the event source mapping is active. When false, Lambda pauses polling and invocation.</p> <p>Default: True</p>',
          ),
        ),
      ]),
      BatchSize: v.intersect([
        BatchSizeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The maximum number of records in each batch that Lambda pulls from your stream or queue and sends to your function. Lambda passes all of the records in the batch to the function in a single call, up to the payload limit for synchronous invocation (6 MB).</p> <ul> <li> <p> <b>Amazon Kinesis</b> – Default 100. Max 10,000.</p> </li> <li> <p> <b>Amazon DynamoDB Streams</b> – Default 100. Max 10,000.</p> </li> <li> <p> <b>Amazon Simple Queue Service</b> – Default 10. For standard queues the max is 10,000. For FIFO queues the max is 10.</p> </li> <li> <p> <b>Amazon Managed Streaming for Apache Kafka</b> – Default 100. Max 10,000.</p> </li> <li> <p> <b>Self-managed Apache Kafka</b> – Default 100. Max 10,000.</p> </li> <li> <p> <b>Amazon MQ (ActiveMQ and RabbitMQ)</b> – Default 100. Max 10,000.</p> </li> <li> <p> <b>DocumentDB</b> – Default 100. Max 10,000.</p> </li> </ul>',
          ),
        ),
      ]),
      FilterCriteria: v.intersect([
        FilterCriteriaSchema,
        v.pipe(
          v.any(),
          v.description(
            'An object that defines the filter criteria that determine whether Lambda should process an event. For more information, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/invocation-eventfiltering.html">Lambda event filtering</a>.',
          ),
        ),
      ]),
      MaximumBatchingWindowInSeconds: v.intersect([
        MaximumBatchingWindowInSecondsSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The maximum amount of time, in seconds, that Lambda spends gathering records before invoking the function. You can configure <code>MaximumBatchingWindowInSeconds</code> to any value from 0 seconds to 300 seconds in increments of seconds.</p> <p>For streams and Amazon SQS event sources, the default batching window is 0 seconds. For Amazon MSK, Self-managed Apache Kafka, Amazon MQ, and DocumentDB event sources, the default batching window is 500 ms. Note that because you can only change <code>MaximumBatchingWindowInSeconds</code> in increments of seconds, you cannot revert back to the 500 ms default batching window after you have changed it. To restore the default batching window, you must create a new event source mapping.</p> <p>Related setting: For streams and Amazon SQS event sources, when you set <code>BatchSize</code> to a value greater than 10, you must set <code>MaximumBatchingWindowInSeconds</code> to at least 1.</p>',
          ),
        ),
      ]),
      DestinationConfig: v.intersect([
        DestinationConfigSchema,
        v.pipe(
          v.any(),
          v.description(
            '(Kinesis and DynamoDB Streams only) A standard Amazon SQS queue or standard Amazon SNS topic destination for discarded records.',
          ),
        ),
      ]),
      MaximumRecordAgeInSeconds: v.intersect([
        MaximumRecordAgeInSecondsSchema,
        v.pipe(
          v.any(),
          v.description(
            '(Kinesis and DynamoDB Streams only) Discard records older than the specified age. The default value is infinite (-1).',
          ),
        ),
      ]),
      BisectBatchOnFunctionError: v.intersect([
        BisectBatchOnFunctionErrorSchema,
        v.pipe(
          v.any(),
          v.description(
            '(Kinesis and DynamoDB Streams only) If the function returns an error, split the batch in two and retry.',
          ),
        ),
      ]),
      MaximumRetryAttempts: v.intersect([
        MaximumRetryAttemptsEventSourceMappingSchema,
        v.pipe(
          v.any(),
          v.description(
            '(Kinesis and DynamoDB Streams only) Discard records after the specified number of retries. The default value is infinite (-1). When set to infinite (-1), failed records are retried until the record expires.',
          ),
        ),
      ]),
      ParallelizationFactor: v.intersect([
        ParallelizationFactorSchema,
        v.pipe(
          v.any(),
          v.description(
            '(Kinesis and DynamoDB Streams only) The number of batches to process from each shard concurrently.',
          ),
        ),
      ]),
      SourceAccessConfigurations: v.intersect([
        SourceAccessConfigurationsSchema,
        v.pipe(
          v.any(),
          v.description(
            'An array of authentication protocols or VPC components required to secure your event source.',
          ),
        ),
      ]),
      TumblingWindowInSeconds: v.intersect([
        TumblingWindowInSecondsSchema,
        v.pipe(
          v.any(),
          v.description(
            '(Kinesis and DynamoDB Streams only) The duration in seconds of a processing window for DynamoDB and Kinesis Streams event sources. A value of 0 seconds indicates no tumbling window.',
          ),
        ),
      ]),
      FunctionResponseTypes: v.intersect([
        FunctionResponseTypeListSchema,
        v.pipe(
          v.any(),
          v.description(
            '(Kinesis, DynamoDB Streams, and Amazon SQS) A list of current response type enums applied to the event source mapping.',
          ),
        ),
      ]),
      ScalingConfig: v.intersect([
        ScalingConfigSchema,
        v.pipe(
          v.any(),
          v.description(
            '(Amazon SQS only) The scaling configuration for the event source. For more information, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/with-sqs.html#events-sqs-max-concurrency">Configuring maximum concurrency for Amazon SQS event sources</a>.',
          ),
        ),
      ]),
      DocumentDBEventSourceConfig: v.intersect([
        DocumentDBEventSourceConfigSchema,
        v.pipe(
          v.any(),
          v.description('Specific configuration settings for a DocumentDB event source.'),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'UpdateEventSourceMappingRequest' }),
)

export type UpdateEventSourceMappingRequest = v.InferOutput<
  typeof UpdateEventSourceMappingRequestSchema
>

export const UpdateFunctionCodeRequestSchema = v.pipe(
  v.partial(
    v.object({
      ZipFile: v.intersect([
        BlobSchema,
        v.pipe(
          v.any(),
          v.description(
            'The base64-encoded contents of the deployment package. Amazon Web Services SDK and CLI clients handle the encoding for you. Use only with a function defined with a .zip file archive deployment package.',
          ),
        ),
      ]),
      S3Bucket: v.intersect([
        S3BucketSchema,
        v.pipe(
          v.any(),
          v.description(
            'An Amazon S3 bucket in the same Amazon Web Services Region as your function. The bucket can be in a different Amazon Web Services account. Use only with a function defined with a .zip file archive deployment package.',
          ),
        ),
      ]),
      S3Key: v.intersect([
        S3KeySchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon S3 key of the deployment package. Use only with a function defined with a .zip file archive deployment package.',
          ),
        ),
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
            'URI of a container image in the Amazon ECR registry. Do not use for a function defined with a .zip file archive.',
          ),
        ),
      ]),
      Publish: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'Set to true to publish a new version of the function after updating the code. This has the same effect as calling <a>PublishVersion</a> separately.',
          ),
        ),
      ]),
      DryRun: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'Set to true to validate the request parameters and access permissions without modifying the function code.',
          ),
        ),
      ]),
      RevisionId: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "Update the function only if the revision ID matches the ID that's specified. Use this option to avoid modifying a function that has changed since you last read it.",
          ),
        ),
      ]),
      Architectures: v.intersect([
        ArchitecturesListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The instruction set architecture that the function supports. Enter a string array with one of the valid values (arm64 or x86_64). The default value is <code>x86_64</code>.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'UpdateFunctionCodeRequest' }),
)

export type UpdateFunctionCodeRequest = v.InferOutput<typeof UpdateFunctionCodeRequestSchema>

export const UpdateFunctionConfigurationRequestSchema = v.pipe(
  v.partial(
    v.object({
      Role: v.intersect([
        RoleArnSchema,
        v.pipe(
          v.any(),
          v.description("The Amazon Resource Name (ARN) of the function's execution role."),
        ),
      ]),
      Handler: v.intersect([
        HandlerSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the method within your code that Lambda calls to run your function. Handler is required if the deployment package is a .zip file archive. The format includes the file name. It can also include namespaces and other qualifiers, depending on the runtime. For more information, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/foundation-progmodel.html">Lambda programming model</a>.',
          ),
        ),
      ]),
      Description: v.intersect([
        DescriptionSchema,
        v.pipe(v.any(), v.description('A description of the function.')),
      ]),
      Timeout: v.intersect([
        TimeoutSchema,
        v.pipe(
          v.any(),
          v.description(
            'The amount of time (in seconds) that Lambda allows a function to run before stopping it. The default is 3 seconds. The maximum allowed value is 900 seconds. For more information, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/runtimes-context.html">Lambda execution environment</a>.',
          ),
        ),
      ]),
      MemorySize: v.intersect([
        MemorySizeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The amount of <a href="https://docs.aws.amazon.com/lambda/latest/dg/configuration-function-common.html#configuration-memory-console">memory available to the function</a> at runtime. Increasing the function memory also increases its CPU allocation. The default value is 128 MB. The value can be any multiple of 1 MB.',
          ),
        ),
      ]),
      VpcConfig: v.intersect([
        VpcConfigSchema,
        v.pipe(
          v.any(),
          v.description(
            'For network connectivity to Amazon Web Services resources in a VPC, specify a list of security groups and subnets in the VPC. When you connect a function to a VPC, it can access resources and the internet only through that VPC. For more information, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/configuration-vpc.html">Configuring a Lambda function to access resources in a VPC</a>.',
          ),
        ),
      ]),
      Environment: v.intersect([
        EnvironmentSchema,
        v.pipe(
          v.any(),
          v.description(
            'Environment variables that are accessible from function code during execution.',
          ),
        ),
      ]),
      Runtime: v.intersect([
        RuntimeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The identifier of the function\'s <a href="https://docs.aws.amazon.com/lambda/latest/dg/lambda-runtimes.html">runtime</a>. Runtime is required if the deployment package is a .zip file archive.</p> <p>The following list includes deprecated runtimes. For more information, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/lambda-runtimes.html#runtime-support-policy">Runtime deprecation policy</a>.</p>',
          ),
        ),
      ]),
      DeadLetterConfig: v.intersect([
        DeadLetterConfigSchema,
        v.pipe(
          v.any(),
          v.description(
            'A dead-letter queue configuration that specifies the queue or topic where Lambda sends asynchronous events when they fail processing. For more information, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/invocation-async.html#invocation-dlq">Dead-letter queues</a>.',
          ),
        ),
      ]),
      KMSKeyArn: v.intersect([
        KMSKeyArnSchema,
        v.pipe(
          v.any(),
          v.description(
            "The ARN of the Key Management Service (KMS) customer managed key that's used to encrypt your function's <a href=\"https://docs.aws.amazon.com/lambda/latest/dg/configuration-envvars.html#configuration-envvars-encryption\">environment variables</a>. When <a href=\"https://docs.aws.amazon.com/lambda/latest/dg/snapstart-security.html\">Lambda SnapStart</a> is activated, Lambda also uses this key is to encrypt your function's snapshot. If you deploy your function using a container image, Lambda also uses this key to encrypt your function when it's deployed. Note that this is not the same key that's used to protect your container image in the Amazon Elastic Container Registry (Amazon ECR). If you don't provide a customer managed key, Lambda uses a default service key.",
          ),
        ),
      ]),
      TracingConfig: v.intersect([
        TracingConfigSchema,
        v.pipe(
          v.any(),
          v.description(
            'Set <code>Mode</code> to <code>Active</code> to sample and trace a subset of incoming requests with <a href="https://docs.aws.amazon.com/lambda/latest/dg/services-xray.html">X-Ray</a>.',
          ),
        ),
      ]),
      RevisionId: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "Update the function only if the revision ID matches the ID that's specified. Use this option to avoid modifying a function that has changed since you last read it.",
          ),
        ),
      ]),
      Layers: v.intersect([
        LayerListSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of <a href="https://docs.aws.amazon.com/lambda/latest/dg/configuration-layers.html">function layers</a> to add to the function\'s execution environment. Specify each layer by its ARN, including the version.',
          ),
        ),
      ]),
      FileSystemConfigs: v.intersect([
        FileSystemConfigListSchema,
        v.pipe(v.any(), v.description('Connection settings for an Amazon EFS file system.')),
      ]),
      ImageConfig: v.intersect([
        ImageConfigSchema,
        v.pipe(
          v.any(),
          v.description(
            ' <a href="https://docs.aws.amazon.com/lambda/latest/dg/images-parms.html">Container image configuration values</a> that override the values in the container image Docker file.',
          ),
        ),
      ]),
      EphemeralStorage: v.intersect([
        EphemeralStorageSchema,
        v.pipe(
          v.any(),
          v.description(
            "The size of the function's <code>/tmp</code> directory in MB. The default value is 512, but can be any whole number between 512 and 10,240 MB.",
          ),
        ),
      ]),
      SnapStart: v.intersect([
        SnapStartSchema,
        v.pipe(
          v.any(),
          v.description(
            'The function\'s <a href="https://docs.aws.amazon.com/lambda/latest/dg/snapstart.html">SnapStart</a> setting.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'UpdateFunctionConfigurationRequest' }),
)

export type UpdateFunctionConfigurationRequest = v.InferOutput<
  typeof UpdateFunctionConfigurationRequestSchema
>

export const UpdateFunctionEventInvokeConfigRequestSchema = v.pipe(
  v.partial(
    v.object({
      MaximumRetryAttempts: v.intersect([
        MaximumRetryAttemptsSchema,
        v.pipe(
          v.any(),
          v.description('The maximum number of times to retry when the function returns an error.'),
        ),
      ]),
      MaximumEventAgeInSeconds: v.intersect([
        MaximumEventAgeInSecondsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The maximum age of a request that Lambda sends to a function for processing.',
          ),
        ),
      ]),
      DestinationConfig: v.intersect([
        DestinationConfigSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A destination for events after they have been sent to a function for processing.</p> <p class="title"> <b>Destinations</b> </p> <ul> <li> <p> <b>Function</b> - The Amazon Resource Name (ARN) of a Lambda function.</p> </li> <li> <p> <b>Queue</b> - The ARN of a standard SQS queue.</p> </li> <li> <p> <b>Topic</b> - The ARN of a standard SNS topic.</p> </li> <li> <p> <b>Event Bus</b> - The ARN of an Amazon EventBridge event bus.</p> </li> </ul>',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'UpdateFunctionEventInvokeConfigRequest' }),
)

export type UpdateFunctionEventInvokeConfigRequest = v.InferOutput<
  typeof UpdateFunctionEventInvokeConfigRequestSchema
>

export const UpdateFunctionUrlConfigRequestSchema = v.pipe(
  v.partial(
    v.object({
      AuthType: v.intersect([
        FunctionUrlAuthTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The type of authentication that your function URL uses. Set to <code>AWS_IAM</code> if you want to restrict access to authenticated users only. Set to <code>NONE</code> if you want to bypass IAM authentication to create a public endpoint. For more information, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/urls-auth.html">Security and auth model for Lambda function URLs</a>.',
          ),
        ),
      ]),
      Cors: v.intersect([
        CorsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The <a href="https://developer.mozilla.org/en-US/docs/Web/HTTP/CORS">cross-origin resource sharing (CORS)</a> settings for your function URL.',
          ),
        ),
      ]),
      InvokeMode: v.intersect([
        InvokeModeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Use one of the following options:</p> <ul> <li> <p> <code>BUFFERED</code> – This is the default option. Lambda invokes your function using the <code>Invoke</code> API operation. Invocation results are available when the payload is complete. The maximum payload size is 6 MB.</p> </li> <li> <p> <code>RESPONSE_STREAM</code> – Your function streams payload results as they become available. Lambda invokes your function using the <code>InvokeWithResponseStream</code> API operation. The maximum response payload size is 20 MB, however, you can <a href="https://docs.aws.amazon.com/servicequotas/latest/userguide/request-quota-increase.html">request a quota increase</a>.</p> </li> </ul>',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'UpdateFunctionUrlConfigRequest' }),
)

export type UpdateFunctionUrlConfigRequest = v.InferOutput<
  typeof UpdateFunctionUrlConfigRequestSchema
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
