import { t } from 'elysia'

export const StringSchema = t.String()

export const AddLayerVersionPermissionResponseSchema = t.Object({
  Statement: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  RevisionId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const ServiceExceptionSchema = t.Unknown()

export const ResourceNotFoundExceptionSchema = t.Unknown()

export const ResourceConflictExceptionSchema = t.Unknown()

export const TooManyRequestsExceptionSchema = t.Unknown()

export const InvalidParameterValueExceptionSchema = t.Unknown()

export const PolicyLengthExceededExceptionSchema = t.Unknown()

export const PreconditionFailedExceptionSchema = t.Unknown()

export const AddPermissionResponseSchema = t.Object({
  Statement: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const FunctionArnSchema = t.String({
  pattern:
    'arn:(aws[a-zA-Z-]*)?:lambda:[a-z]{2}(-gov)?-[a-z]+-\\d{1}:\\d{12}:function:[a-zA-Z0-9-_]+(:(\\$LATEST|[a-zA-Z0-9-_]+))?',
})

export const AliasSchema = t.String({
  pattern: '(?!^[0-9]+$)([a-zA-Z0-9-_]+)',
  minLength: 1,
  maxLength: 128,
})

export const VersionSchema = t.String({
  pattern: '(\\$LATEST|[0-9]+)',
  minLength: 1,
  maxLength: 1024,
})

export const DescriptionSchema = t.String({ minLength: 0, maxLength: 256 })

export const WeightSchema = t.Number({ format: 'double', minimum: 0, maximum: 1 })

export const AdditionalVersionWeightsSchema = t.Record(t.String(), WeightSchema)

export const AliasRoutingConfigurationSchema = t.Object(
  {
    AdditionalVersionWeights: t.Optional(
      t.Intersect([AdditionalVersionWeightsSchema, t.Unknown()]),
    ),
  },
  {
    description:
      'The <a href="https://docs.aws.amazon.com/lambda/latest/dg/lambda-traffic-shifting-using-aliases.html">traffic-shifting</a> configuration of a Lambda function alias.',
  },
)

export const AliasConfigurationSchema = t.Object(
  {
    AliasArn: t.Optional(t.Intersect([FunctionArnSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([AliasSchema, t.Unknown()])),
    FunctionVersion: t.Optional(t.Intersect([VersionSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
    RoutingConfig: t.Optional(t.Intersect([AliasRoutingConfigurationSchema, t.Unknown()])),
    RevisionId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      'Provides configuration information about a Lambda function <a href="https://docs.aws.amazon.com/lambda/latest/dg/configuration-aliases.html">alias</a>.',
  },
)

export const CodeSigningConfigIdSchema = t.String({ pattern: 'csc-[a-zA-Z0-9-_\\.]{17}' })

export const CodeSigningConfigArnSchema = t.String({
  pattern:
    'arn:(aws[a-zA-Z-]*)?:lambda:[a-z]{2}((-gov)|(-iso(b?)))?-[a-z]+-\\d{1}:\\d{12}:code-signing-config:csc-[a-z0-9]{17}',
  maxLength: 200,
})

export const ArnSchema = t.String({
  pattern:
    'arn:(aws[a-zA-Z0-9-]*):([a-zA-Z0-9\\-])+:([a-z]{2}(-gov)?-[a-z]+-\\d{1})?:(\\d{12})?:(.*)',
})

export const SigningProfileVersionArnsSchema = t.Array(ArnSchema, { minItems: 1, maxItems: 20 })

export const AllowedPublishersSchema = t.Object(
  { SigningProfileVersionArns: t.Intersect([SigningProfileVersionArnsSchema, t.Unknown()]) },
  { description: 'List of signing profiles that can sign a code package. ' },
)

export const CodeSigningPolicySchema = t.UnionEnum(['Warn', 'Enforce'], { default: undefined })

export const CodeSigningPoliciesSchema = t.Object(
  {
    UntrustedArtifactOnDeployment: t.Optional(t.Intersect([CodeSigningPolicySchema, t.Unknown()])),
  },
  {
    description:
      'Code signing configuration <a href="https://docs.aws.amazon.com/lambda/latest/dg/configuration-codesigning.html#config-codesigning-policies">policies</a> specify the validation failure action for signature mismatch or expiry.',
  },
)

export const TimestampSchema = t.String()

export const CodeSigningConfigSchema = t.Object(
  {
    CodeSigningConfigId: t.Intersect([CodeSigningConfigIdSchema, t.Unknown()]),
    CodeSigningConfigArn: t.Intersect([CodeSigningConfigArnSchema, t.Unknown()]),
    Description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
    AllowedPublishers: t.Intersect([AllowedPublishersSchema, t.Unknown()]),
    CodeSigningPolicies: t.Intersect([CodeSigningPoliciesSchema, t.Unknown()]),
    LastModified: t.Intersect([TimestampSchema, t.Unknown()]),
  },
  {
    description:
      'Details about a <a href="https://docs.aws.amazon.com/lambda/latest/dg/configuration-codesigning.html">Code signing configuration</a>. ',
  },
)

export const CreateCodeSigningConfigResponseSchema = t.Object({
  CodeSigningConfig: t.Intersect([CodeSigningConfigSchema, t.Unknown()]),
})

export const EventSourcePositionSchema = t.UnionEnum(['TRIM_HORIZON', 'LATEST', 'AT_TIMESTAMP'], {
  default: undefined,
})

export const DateSchema = t.Date()

export const BatchSizeSchema = t.Integer({ minimum: 1, maximum: 10000 })

export const MaximumBatchingWindowInSecondsSchema = t.Integer({ minimum: 0, maximum: 300 })

export const ParallelizationFactorSchema = t.Integer({ minimum: 1, maximum: 10 })

export const PatternSchema = t.String({ pattern: '.*', minLength: 0, maxLength: 4096 })

export const FilterSchema = t.Object(
  { Pattern: t.Optional(t.Intersect([PatternSchema, t.Unknown()])) },
  {
    description:
      ' A structure within a <code>FilterCriteria</code> object that defines an event filtering pattern. ',
  },
)

export const FilterListSchema = t.Array(FilterSchema)

export const FilterCriteriaSchema = t.Object(
  { Filters: t.Optional(t.Intersect([FilterListSchema, t.Unknown()])) },
  { description: ' An object that contains the filters for an event source. ' },
)

export const DestinationArnSchema = t.String({
  pattern:
    '^$|arn:(aws[a-zA-Z0-9-]*):([a-zA-Z0-9\\-])+:([a-z]{2}(-gov)?-[a-z]+-\\d{1})?:(\\d{12})?:(.*)',
  minLength: 0,
  maxLength: 350,
})

export const OnSuccessSchema = t.Object(
  { Destination: t.Optional(t.Intersect([DestinationArnSchema, t.Unknown()])) },
  { description: 'A destination for events that were processed successfully.' },
)

export const OnFailureSchema = t.Object(
  { Destination: t.Optional(t.Intersect([DestinationArnSchema, t.Unknown()])) },
  { description: 'A destination for events that failed processing.' },
)

export const DestinationConfigSchema = t.Object(
  {
    OnSuccess: t.Optional(t.Intersect([OnSuccessSchema, t.Unknown()])),
    OnFailure: t.Optional(t.Intersect([OnFailureSchema, t.Unknown()])),
  },
  {
    description:
      'A configuration object that specifies the destination of an event after Lambda processes it.',
  },
)

export const TopicSchema = t.String({
  pattern: '^[^.]([a-zA-Z0-9\\-_.]+)',
  minLength: 1,
  maxLength: 249,
})

export const TopicsSchema = t.Array(TopicSchema, { minItems: 1, maxItems: 1 })

export const QueueSchema = t.String({ pattern: '[\\s\\S]*', minLength: 1, maxLength: 1000 })

export const QueuesSchema = t.Array(QueueSchema, { minItems: 1, maxItems: 1 })

export const SourceAccessTypeSchema = t.UnionEnum(
  [
    'BASIC_AUTH',
    'VPC_SUBNET',
    'VPC_SECURITY_GROUP',
    'SASL_SCRAM_512_AUTH',
    'SASL_SCRAM_256_AUTH',
    'VIRTUAL_HOST',
    'CLIENT_CERTIFICATE_TLS_AUTH',
    'SERVER_ROOT_CA_CERTIFICATE',
  ],
  { default: undefined },
)

export const URISchema = t.String({
  pattern: '[a-zA-Z0-9-\\/*:_+=.@-]*',
  minLength: 1,
  maxLength: 200,
})

export const SourceAccessConfigurationSchema = t.Object(
  {
    Type: t.Optional(t.Intersect([SourceAccessTypeSchema, t.Unknown()])),
    URI: t.Optional(t.Intersect([URISchema, t.Unknown()])),
  },
  {
    description:
      'To secure and define access to your event source, you can specify the authentication protocol, VPC components, or virtual host.',
  },
)

export const SourceAccessConfigurationsSchema = t.Array(SourceAccessConfigurationSchema, {
  minItems: 0,
  maxItems: 22,
})

export const EndpointSchema = t.String({
  pattern:
    '^(([a-zA-Z0-9]|[a-zA-Z0-9][a-zA-Z0-9\\-]*[a-zA-Z0-9])\\.)*([A-Za-z0-9]|[A-Za-z0-9][A-Za-z0-9\\-]*[A-Za-z0-9]):[0-9]{1,5}',
  minLength: 1,
  maxLength: 300,
})

export const EndpointListsSchema = t.Array(EndpointSchema, { minItems: 1, maxItems: 10 })

export const EndpointsSchema = t.Record(t.String(), EndpointListsSchema, {
  minProperties: 1,
  maxProperties: 2,
})

export const SelfManagedEventSourceSchema = t.Object(
  { Endpoints: t.Optional(t.Intersect([EndpointsSchema, t.Unknown()])) },
  { description: 'The self-managed Apache Kafka cluster for your event source.' },
)

export const MaximumRecordAgeInSecondsSchema = t.Integer({ minimum: -1, maximum: 604800 })

export const BisectBatchOnFunctionErrorSchema = t.Boolean()

export const MaximumRetryAttemptsEventSourceMappingSchema = t.Integer({
  minimum: -1,
  maximum: 10000,
})

export const TumblingWindowInSecondsSchema = t.Integer({ minimum: 0, maximum: 900 })

export const FunctionResponseTypeSchema = t.Literal('ReportBatchItemFailures')

export const FunctionResponseTypeListSchema = t.Array(FunctionResponseTypeSchema, {
  minItems: 0,
  maxItems: 1,
})

export const AmazonManagedKafkaEventSourceConfigSchema = t.Object(
  { ConsumerGroupId: t.Optional(t.Intersect([URISchema, t.Unknown()])) },
  {
    description:
      'Specific configuration settings for an Amazon Managed Streaming for Apache Kafka (Amazon MSK) event source.',
  },
)

export const SelfManagedKafkaEventSourceConfigSchema = t.Object(
  { ConsumerGroupId: t.Optional(t.Intersect([URISchema, t.Unknown()])) },
  { description: 'Specific configuration settings for a self-managed Apache Kafka event source.' },
)

export const MaximumConcurrencySchema = t.Integer({ minimum: 2, maximum: 1000 })

export const ScalingConfigSchema = t.Object(
  { MaximumConcurrency: t.Optional(t.Intersect([MaximumConcurrencySchema, t.Unknown()])) },
  {
    description:
      '(Amazon SQS only) The scaling configuration for the event source. To remove the configuration, pass an empty value.',
  },
)

export const DatabaseNameSchema = t.String({
  pattern: '[^ /\\.$\\x22]*',
  minLength: 1,
  maxLength: 63,
})

export const CollectionNameSchema = t.String({
  pattern: '(^(?!(system\\x2e)))(^[_a-zA-Z0-9])([^$]*)',
  minLength: 1,
  maxLength: 57,
})

export const FullDocumentSchema = t.UnionEnum(['UpdateLookup', 'Default'], { default: undefined })

export const DocumentDBEventSourceConfigSchema = t.Object(
  {
    DatabaseName: t.Optional(t.Intersect([DatabaseNameSchema, t.Unknown()])),
    CollectionName: t.Optional(t.Intersect([CollectionNameSchema, t.Unknown()])),
    FullDocument: t.Optional(t.Intersect([FullDocumentSchema, t.Unknown()])),
  },
  { description: ' Specific configuration settings for a DocumentDB event source. ' },
)

export const EventSourceMappingConfigurationSchema = t.Object(
  {
    UUID: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    StartingPosition: t.Optional(t.Intersect([EventSourcePositionSchema, t.Unknown()])),
    StartingPositionTimestamp: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
    BatchSize: t.Optional(t.Intersect([BatchSizeSchema, t.Unknown()])),
    MaximumBatchingWindowInSeconds: t.Optional(
      t.Intersect([MaximumBatchingWindowInSecondsSchema, t.Unknown()]),
    ),
    ParallelizationFactor: t.Optional(t.Intersect([ParallelizationFactorSchema, t.Unknown()])),
    EventSourceArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    FilterCriteria: t.Optional(t.Intersect([FilterCriteriaSchema, t.Unknown()])),
    FunctionArn: t.Optional(t.Intersect([FunctionArnSchema, t.Unknown()])),
    LastModified: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
    LastProcessingResult: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    State: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    StateTransitionReason: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DestinationConfig: t.Optional(t.Intersect([DestinationConfigSchema, t.Unknown()])),
    Topics: t.Optional(t.Intersect([TopicsSchema, t.Unknown()])),
    Queues: t.Optional(t.Intersect([QueuesSchema, t.Unknown()])),
    SourceAccessConfigurations: t.Optional(
      t.Intersect([SourceAccessConfigurationsSchema, t.Unknown()]),
    ),
    SelfManagedEventSource: t.Optional(t.Intersect([SelfManagedEventSourceSchema, t.Unknown()])),
    MaximumRecordAgeInSeconds: t.Optional(
      t.Intersect([MaximumRecordAgeInSecondsSchema, t.Unknown()]),
    ),
    BisectBatchOnFunctionError: t.Optional(
      t.Intersect([BisectBatchOnFunctionErrorSchema, t.Unknown()]),
    ),
    MaximumRetryAttempts: t.Optional(
      t.Intersect([MaximumRetryAttemptsEventSourceMappingSchema, t.Unknown()]),
    ),
    TumblingWindowInSeconds: t.Optional(t.Intersect([TumblingWindowInSecondsSchema, t.Unknown()])),
    FunctionResponseTypes: t.Optional(t.Intersect([FunctionResponseTypeListSchema, t.Unknown()])),
    AmazonManagedKafkaEventSourceConfig: t.Optional(
      t.Intersect([AmazonManagedKafkaEventSourceConfigSchema, t.Unknown()]),
    ),
    SelfManagedKafkaEventSourceConfig: t.Optional(
      t.Intersect([SelfManagedKafkaEventSourceConfigSchema, t.Unknown()]),
    ),
    ScalingConfig: t.Optional(t.Intersect([ScalingConfigSchema, t.Unknown()])),
    DocumentDBEventSourceConfig: t.Optional(
      t.Intersect([DocumentDBEventSourceConfigSchema, t.Unknown()]),
    ),
  },
  {
    description:
      'A mapping between an Amazon Web Services resource and a Lambda function. For details, see <a>CreateEventSourceMapping</a>.',
  },
)

export const NamespacedFunctionNameSchema = t.String({
  pattern:
    '(arn:(aws[a-zA-Z-]*)?:lambda:)?([a-z]{2}(-gov)?-[a-z]+-\\d{1}:)?(\\d{12}:)?(function:)?([a-zA-Z0-9-_\\.]+)(:(\\$LATEST|[a-zA-Z0-9-_]+))?',
  minLength: 1,
  maxLength: 170,
})

export const NameSpacedFunctionArnSchema = t.String({
  pattern:
    'arn:(aws[a-zA-Z-]*)?:lambda:[a-z]{2}(-gov)?-[a-z]+-\\d{1}:\\d{12}:function:[a-zA-Z0-9-_\\.]+(:(\\$LATEST|[a-zA-Z0-9-_]+))?',
})

export const RuntimeSchema = t.UnionEnum(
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
  { default: undefined },
)

export const RoleArnSchema = t.String({
  pattern: 'arn:(aws[a-zA-Z-]*)?:iam::\\d{12}:role/?[a-zA-Z_0-9+=,.@\\-_/]+',
})

export const HandlerSchema = t.String({ pattern: '[^\\s]+', maxLength: 128 })

export const LongSchema = t.Integer({ maximum: 9007199254740991 })

export const TimeoutSchema = t.Integer({ minimum: 1, maximum: 9007199254740991 })

export const MemorySizeSchema = t.Integer({ minimum: 128, maximum: 10240 })

export const SubnetIdSchema = t.String()

export const SubnetIdsSchema = t.Array(SubnetIdSchema, { maxItems: 16 })

export const SecurityGroupIdSchema = t.String()

export const SecurityGroupIdsSchema = t.Array(SecurityGroupIdSchema, { maxItems: 5 })

export const VpcIdSchema = t.String()

export const VpcConfigResponseSchema = t.Object(
  {
    SubnetIds: t.Optional(t.Intersect([SubnetIdsSchema, t.Unknown()])),
    SecurityGroupIds: t.Optional(t.Intersect([SecurityGroupIdsSchema, t.Unknown()])),
    VpcId: t.Optional(t.Intersect([VpcIdSchema, t.Unknown()])),
  },
  { description: 'The VPC security groups and subnets that are attached to a Lambda function.' },
)

export const ResourceArnSchema = t.String({ pattern: '(arn:(aws[a-zA-Z-]*)?:[a-z0-9-.]+:.*)|()' })

export const DeadLetterConfigSchema = t.Object(
  { TargetArn: t.Optional(t.Intersect([ResourceArnSchema, t.Unknown()])) },
  {
    description:
      'The <a href="https://docs.aws.amazon.com/lambda/latest/dg/invocation-async.html#dlq">dead-letter queue</a> for failed asynchronous invocations.',
  },
)

export const EnvironmentVariableValueSchema = t.String()

export const EnvironmentVariablesSchema = t.Record(t.String(), EnvironmentVariableValueSchema)

export const SensitiveStringSchema = t.String()

export const EnvironmentErrorSchema = t.Object(
  {
    ErrorCode: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Message: t.Optional(t.Intersect([SensitiveStringSchema, t.Unknown()])),
  },
  { description: "Error messages for environment variables that couldn't be applied." },
)

export const EnvironmentResponseSchema = t.Object(
  {
    Variables: t.Optional(t.Intersect([EnvironmentVariablesSchema, t.Unknown()])),
    Error: t.Optional(t.Intersect([EnvironmentErrorSchema, t.Unknown()])),
  },
  {
    description:
      'The results of an operation to update or read environment variables. If the operation succeeds, the response contains the environment variables. If it fails, the response contains details about the error.',
  },
)

export const KMSKeyArnSchema = t.String({ pattern: '(arn:(aws[a-zA-Z-]*)?:[a-z0-9-.]+:.*)|()' })

export const TracingModeSchema = t.UnionEnum(['Active', 'PassThrough'], { default: undefined })

export const TracingConfigResponseSchema = t.Object(
  { Mode: t.Optional(t.Intersect([TracingModeSchema, t.Unknown()])) },
  { description: "The function's X-Ray tracing configuration." },
)

export const LayerVersionArnSchema = t.String({
  pattern: 'arn:[a-zA-Z0-9-]+:lambda:[a-zA-Z0-9-]+:\\d{12}:layer:[a-zA-Z0-9-_]+:[0-9]+',
  minLength: 1,
  maxLength: 140,
})

export const LayerSchema = t.Object(
  {
    Arn: t.Optional(t.Intersect([LayerVersionArnSchema, t.Unknown()])),
    CodeSize: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    SigningProfileVersionArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    SigningJobArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
  },
  {
    description:
      'An <a href="https://docs.aws.amazon.com/lambda/latest/dg/configuration-layers.html">Lambda layer</a>.',
  },
)

export const LayersReferenceListSchema = t.Array(LayerSchema)

export const StateSchema = t.UnionEnum(['Pending', 'Active', 'Inactive', 'Failed'], {
  default: undefined,
})

export const StateReasonSchema = t.String()

export const StateReasonCodeSchema = t.UnionEnum(
  [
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
  ],
  { default: undefined },
)

export const LastUpdateStatusSchema = t.UnionEnum(['Successful', 'Failed', 'InProgress'], {
  default: undefined,
})

export const LastUpdateStatusReasonSchema = t.String()

export const LastUpdateStatusReasonCodeSchema = t.UnionEnum(
  [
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
  ],
  { default: undefined },
)

export const FileSystemArnSchema = t.String({
  pattern:
    'arn:aws[a-zA-Z-]*:elasticfilesystem:[a-z]{2}((-gov)|(-iso(b?)))?-[a-z]+-\\d{1}:\\d{12}:access-point/fsap-[a-f0-9]{17}',
  maxLength: 200,
})

export const LocalMountPathSchema = t.String({ pattern: '^/mnt/[a-zA-Z0-9-_.]+$', maxLength: 160 })

export const FileSystemConfigSchema = t.Object(
  {
    Arn: t.Intersect([FileSystemArnSchema, t.Unknown()]),
    LocalMountPath: t.Intersect([LocalMountPathSchema, t.Unknown()]),
  },
  {
    description:
      'Details about the connection between a Lambda function and an <a href="https://docs.aws.amazon.com/lambda/latest/dg/configuration-filesystem.html">Amazon EFS file system</a>.',
  },
)

export const FileSystemConfigListSchema = t.Array(FileSystemConfigSchema, { maxItems: 1 })

export const PackageTypeSchema = t.UnionEnum(['Zip', 'Image'], { default: undefined })

export const StringListSchema = t.Array(StringSchema, { maxItems: 1500 })

export const WorkingDirectorySchema = t.String({ maxLength: 1000 })

export const ImageConfigSchema = t.Object(
  {
    EntryPoint: t.Optional(t.Intersect([StringListSchema, t.Unknown()])),
    Command: t.Optional(t.Intersect([StringListSchema, t.Unknown()])),
    WorkingDirectory: t.Optional(t.Intersect([WorkingDirectorySchema, t.Unknown()])),
  },
  {
    description:
      'Configuration values that override the container image Dockerfile settings. For more information, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/images-create.html#images-parms">Container image settings</a>.',
  },
)

export const ImageConfigErrorSchema = t.Object(
  {
    ErrorCode: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Message: t.Optional(t.Intersect([SensitiveStringSchema, t.Unknown()])),
  },
  { description: 'Error response to <code>GetFunctionConfiguration</code>.' },
)

export const ImageConfigResponseSchema = t.Object(
  {
    ImageConfig: t.Optional(t.Intersect([ImageConfigSchema, t.Unknown()])),
    Error: t.Optional(t.Intersect([ImageConfigErrorSchema, t.Unknown()])),
  },
  { description: 'Response to a <code>GetFunctionConfiguration</code> request.' },
)

export const ArchitectureSchema = t.UnionEnum(['x86_64', 'arm64'], { default: undefined })

export const ArchitecturesListSchema = t.Array(ArchitectureSchema, { minItems: 1, maxItems: 1 })

export const EphemeralStorageSizeSchema = t.Integer({ minimum: 512, maximum: 10240 })

export const EphemeralStorageSchema = t.Object(
  { Size: t.Intersect([EphemeralStorageSizeSchema, t.Unknown()]) },
  {
    description:
      "The size of the function's <code>/tmp</code> directory in MB. The default value is 512, but it can be any whole number between 512 and 10,240 MB.",
  },
)

export const SnapStartApplyOnSchema = t.UnionEnum(['PublishedVersions', 'None'], {
  default: undefined,
})

export const SnapStartOptimizationStatusSchema = t.UnionEnum(['On', 'Off'], { default: undefined })

export const SnapStartResponseSchema = t.Object(
  {
    ApplyOn: t.Optional(t.Intersect([SnapStartApplyOnSchema, t.Unknown()])),
    OptimizationStatus: t.Optional(t.Intersect([SnapStartOptimizationStatusSchema, t.Unknown()])),
  },
  {
    description:
      'The function\'s <a href="https://docs.aws.amazon.com/lambda/latest/dg/snapstart.html">SnapStart</a> setting.',
  },
)

export const RuntimeVersionArnSchema = t.String({
  pattern: '^arn:(aws[a-zA-Z-]*):lambda:[a-z]{2}((-gov)|(-iso(b?)))?-[a-z]+-\\d{1}::runtime:.+$',
  minLength: 26,
  maxLength: 2048,
})

export const RuntimeVersionErrorSchema = t.Object(
  {
    ErrorCode: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Message: t.Optional(t.Intersect([SensitiveStringSchema, t.Unknown()])),
  },
  {
    description:
      'Any error returned when the runtime version information for the function could not be retrieved.',
  },
)

export const RuntimeVersionConfigSchema = t.Object(
  {
    RuntimeVersionArn: t.Optional(t.Intersect([RuntimeVersionArnSchema, t.Unknown()])),
    Error: t.Optional(t.Intersect([RuntimeVersionErrorSchema, t.Unknown()])),
  },
  { description: 'The ARN of the runtime and any errors that occured.' },
)

export const FunctionConfigurationSchema = t.Object(
  {
    FunctionName: t.Optional(t.Intersect([NamespacedFunctionNameSchema, t.Unknown()])),
    FunctionArn: t.Optional(t.Intersect([NameSpacedFunctionArnSchema, t.Unknown()])),
    Runtime: t.Optional(t.Intersect([RuntimeSchema, t.Unknown()])),
    Role: t.Optional(t.Intersect([RoleArnSchema, t.Unknown()])),
    Handler: t.Optional(t.Intersect([HandlerSchema, t.Unknown()])),
    CodeSize: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
    Timeout: t.Optional(t.Intersect([TimeoutSchema, t.Unknown()])),
    MemorySize: t.Optional(t.Intersect([MemorySizeSchema, t.Unknown()])),
    LastModified: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    CodeSha256: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Version: t.Optional(t.Intersect([VersionSchema, t.Unknown()])),
    VpcConfig: t.Optional(t.Intersect([VpcConfigResponseSchema, t.Unknown()])),
    DeadLetterConfig: t.Optional(t.Intersect([DeadLetterConfigSchema, t.Unknown()])),
    Environment: t.Optional(t.Intersect([EnvironmentResponseSchema, t.Unknown()])),
    KMSKeyArn: t.Optional(t.Intersect([KMSKeyArnSchema, t.Unknown()])),
    TracingConfig: t.Optional(t.Intersect([TracingConfigResponseSchema, t.Unknown()])),
    MasterArn: t.Optional(t.Intersect([FunctionArnSchema, t.Unknown()])),
    RevisionId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Layers: t.Optional(t.Intersect([LayersReferenceListSchema, t.Unknown()])),
    State: t.Optional(t.Intersect([StateSchema, t.Unknown()])),
    StateReason: t.Optional(t.Intersect([StateReasonSchema, t.Unknown()])),
    StateReasonCode: t.Optional(t.Intersect([StateReasonCodeSchema, t.Unknown()])),
    LastUpdateStatus: t.Optional(t.Intersect([LastUpdateStatusSchema, t.Unknown()])),
    LastUpdateStatusReason: t.Optional(t.Intersect([LastUpdateStatusReasonSchema, t.Unknown()])),
    LastUpdateStatusReasonCode: t.Optional(
      t.Intersect([LastUpdateStatusReasonCodeSchema, t.Unknown()]),
    ),
    FileSystemConfigs: t.Optional(t.Intersect([FileSystemConfigListSchema, t.Unknown()])),
    PackageType: t.Optional(t.Intersect([PackageTypeSchema, t.Unknown()])),
    ImageConfigResponse: t.Optional(t.Intersect([ImageConfigResponseSchema, t.Unknown()])),
    SigningProfileVersionArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    SigningJobArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    Architectures: t.Optional(t.Intersect([ArchitecturesListSchema, t.Unknown()])),
    EphemeralStorage: t.Optional(t.Intersect([EphemeralStorageSchema, t.Unknown()])),
    SnapStart: t.Optional(t.Intersect([SnapStartResponseSchema, t.Unknown()])),
    RuntimeVersionConfig: t.Optional(t.Intersect([RuntimeVersionConfigSchema, t.Unknown()])),
  },
  { description: "Details about a function's configuration." },
)

export const BlobSchema = t.String()

export const S3BucketSchema = t.String({
  pattern: '^[0-9A-Za-z\\.\\-_]*(?<!\\.)$',
  minLength: 3,
  maxLength: 63,
})

export const S3KeySchema = t.String({ minLength: 1, maxLength: 1024 })

export const S3ObjectVersionSchema = t.String({ minLength: 1, maxLength: 1024 })

export const TagValueSchema = t.String()

export const CodeStorageExceededExceptionSchema = t.Unknown()

export const CodeVerificationFailedExceptionSchema = t.Unknown()

export const InvalidCodeSignatureExceptionSchema = t.Unknown()

export const CodeSigningConfigNotFoundExceptionSchema = t.Unknown()

export const FunctionUrlSchema = t.String({ minLength: 40, maxLength: 100 })

export const FunctionUrlAuthTypeSchema = t.UnionEnum(['NONE', 'AWS_IAM'], { default: undefined })

export const AllowCredentialsSchema = t.Boolean()

export const HeaderSchema = t.String({ pattern: '.*', maxLength: 1024 })

export const HeadersListSchema = t.Array(HeaderSchema, { maxItems: 100 })

export const MethodSchema = t.String({ pattern: '.*', maxLength: 6 })

export const AllowMethodsListSchema = t.Array(MethodSchema, { maxItems: 6 })

export const OriginSchema = t.String({ pattern: '.*', minLength: 1, maxLength: 253 })

export const AllowOriginsListSchema = t.Array(OriginSchema, { maxItems: 100 })

export const MaxAgeSchema = t.Integer({ minimum: 0, maximum: 86400 })

export const CorsSchema = t.Object(
  {
    AllowCredentials: t.Optional(t.Intersect([AllowCredentialsSchema, t.Unknown()])),
    AllowHeaders: t.Optional(t.Intersect([HeadersListSchema, t.Unknown()])),
    AllowMethods: t.Optional(t.Intersect([AllowMethodsListSchema, t.Unknown()])),
    AllowOrigins: t.Optional(t.Intersect([AllowOriginsListSchema, t.Unknown()])),
    ExposeHeaders: t.Optional(t.Intersect([HeadersListSchema, t.Unknown()])),
    MaxAge: t.Optional(t.Intersect([MaxAgeSchema, t.Unknown()])),
  },
  {
    description:
      'The <a href="https://developer.mozilla.org/en-US/docs/Web/HTTP/CORS">cross-origin resource sharing (CORS)</a> settings for your Lambda function URL. Use CORS to grant access to your function URL from any origin. You can also use CORS to control access for specific HTTP headers and methods in requests to your function URL.',
  },
)

export const InvokeModeSchema = t.UnionEnum(['BUFFERED', 'RESPONSE_STREAM'], { default: undefined })

export const CreateFunctionUrlConfigResponseSchema = t.Object({
  FunctionUrl: t.Intersect([FunctionUrlSchema, t.Unknown()]),
  FunctionArn: t.Intersect([FunctionArnSchema, t.Unknown()]),
  AuthType: t.Intersect([FunctionUrlAuthTypeSchema, t.Unknown()]),
  Cors: t.Optional(t.Intersect([CorsSchema, t.Unknown()])),
  CreationTime: t.Intersect([TimestampSchema, t.Unknown()]),
  InvokeMode: t.Optional(t.Intersect([InvokeModeSchema, t.Unknown()])),
})

export const DeleteCodeSigningConfigResponseSchema = t.Object({})

export const ResourceInUseExceptionSchema = t.Unknown()

export const IntegerSchema = t.Integer({ maximum: 9007199254740991 })

export const UnreservedConcurrentExecutionsSchema = t.Integer({
  minimum: 0,
  maximum: 9007199254740991,
})

export const AccountLimitSchema = t.Object(
  {
    TotalCodeSize: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    CodeSizeUnzipped: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    CodeSizeZipped: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    ConcurrentExecutions: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    UnreservedConcurrentExecutions: t.Optional(
      t.Intersect([UnreservedConcurrentExecutionsSchema, t.Unknown()]),
    ),
  },
  {
    description:
      'Limits that are related to concurrency and storage. All file and storage sizes are in bytes.',
  },
)

export const AccountUsageSchema = t.Object(
  {
    TotalCodeSize: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    FunctionCount: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
  },
  { description: 'The number of functions and amount of storage in use.' },
)

export const GetAccountSettingsResponseSchema = t.Object({
  AccountLimit: t.Optional(t.Intersect([AccountLimitSchema, t.Unknown()])),
  AccountUsage: t.Optional(t.Intersect([AccountUsageSchema, t.Unknown()])),
})

export const GetCodeSigningConfigResponseSchema = t.Object({
  CodeSigningConfig: t.Intersect([CodeSigningConfigSchema, t.Unknown()]),
})

export const FunctionCodeLocationSchema = t.Object(
  {
    RepositoryType: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Location: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ImageUri: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ResolvedImageUri: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: "Details about a function's deployment package." },
)

export const TagsSchema = t.Record(t.String(), TagValueSchema)

export const ReservedConcurrentExecutionsSchema = t.Integer({
  minimum: 0,
  maximum: 9007199254740991,
})

export const ConcurrencySchema = t.Object({
  ReservedConcurrentExecutions: t.Optional(
    t.Intersect([ReservedConcurrentExecutionsSchema, t.Unknown()]),
  ),
})

export const GetFunctionResponseSchema = t.Object({
  Configuration: t.Optional(t.Intersect([FunctionConfigurationSchema, t.Unknown()])),
  Code: t.Optional(t.Intersect([FunctionCodeLocationSchema, t.Unknown()])),
  Tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
  Concurrency: t.Optional(t.Intersect([ConcurrencySchema, t.Unknown()])),
})

export const FunctionNameSchema = t.String({
  pattern:
    '(arn:(aws[a-zA-Z-]*)?:lambda:)?([a-z]{2}(-gov)?-[a-z]+-\\d{1}:)?(\\d{12}:)?(function:)?([a-zA-Z0-9-_]+)(:(\\$LATEST|[a-zA-Z0-9-_]+))?',
  minLength: 1,
  maxLength: 140,
})

export const GetFunctionCodeSigningConfigResponseSchema = t.Object({
  CodeSigningConfigArn: t.Intersect([CodeSigningConfigArnSchema, t.Unknown()]),
  FunctionName: t.Intersect([FunctionNameSchema, t.Unknown()]),
})

export const GetFunctionConcurrencyResponseSchema = t.Object({
  ReservedConcurrentExecutions: t.Optional(
    t.Intersect([ReservedConcurrentExecutionsSchema, t.Unknown()]),
  ),
})

export const MaximumRetryAttemptsSchema = t.Integer({ minimum: 0, maximum: 2 })

export const MaximumEventAgeInSecondsSchema = t.Integer({ minimum: 60, maximum: 21600 })

export const FunctionEventInvokeConfigSchema = t.Object({
  LastModified: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
  FunctionArn: t.Optional(t.Intersect([FunctionArnSchema, t.Unknown()])),
  MaximumRetryAttempts: t.Optional(t.Intersect([MaximumRetryAttemptsSchema, t.Unknown()])),
  MaximumEventAgeInSeconds: t.Optional(t.Intersect([MaximumEventAgeInSecondsSchema, t.Unknown()])),
  DestinationConfig: t.Optional(t.Intersect([DestinationConfigSchema, t.Unknown()])),
})

export const GetFunctionUrlConfigResponseSchema = t.Object({
  FunctionUrl: t.Intersect([FunctionUrlSchema, t.Unknown()]),
  FunctionArn: t.Intersect([FunctionArnSchema, t.Unknown()]),
  AuthType: t.Intersect([FunctionUrlAuthTypeSchema, t.Unknown()]),
  Cors: t.Optional(t.Intersect([CorsSchema, t.Unknown()])),
  CreationTime: t.Intersect([TimestampSchema, t.Unknown()]),
  LastModifiedTime: t.Intersect([TimestampSchema, t.Unknown()]),
  InvokeMode: t.Optional(t.Intersect([InvokeModeSchema, t.Unknown()])),
})

export const LayerVersionContentOutputSchema = t.Object(
  {
    Location: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    CodeSha256: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    CodeSize: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    SigningProfileVersionArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SigningJobArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      'Details about a version of an <a href="https://docs.aws.amazon.com/lambda/latest/dg/configuration-layers.html">Lambda layer</a>.',
  },
)

export const LayerArnSchema = t.String({
  pattern: 'arn:[a-zA-Z0-9-]+:lambda:[a-zA-Z0-9-]+:\\d{12}:layer:[a-zA-Z0-9-_]+',
  minLength: 1,
  maxLength: 140,
})

export const LayerVersionNumberSchema = t.Integer({ maximum: 9007199254740991 })

export const CompatibleRuntimesSchema = t.Array(RuntimeSchema, { maxItems: 15 })

export const LicenseInfoSchema = t.String({ maxLength: 512 })

export const CompatibleArchitecturesSchema = t.Array(ArchitectureSchema, { maxItems: 2 })

export const GetLayerVersionResponseSchema = t.Object({
  Content: t.Optional(t.Intersect([LayerVersionContentOutputSchema, t.Unknown()])),
  LayerArn: t.Optional(t.Intersect([LayerArnSchema, t.Unknown()])),
  LayerVersionArn: t.Optional(t.Intersect([LayerVersionArnSchema, t.Unknown()])),
  Description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
  CreatedDate: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  Version: t.Optional(t.Intersect([LayerVersionNumberSchema, t.Unknown()])),
  CompatibleRuntimes: t.Optional(t.Intersect([CompatibleRuntimesSchema, t.Unknown()])),
  LicenseInfo: t.Optional(t.Intersect([LicenseInfoSchema, t.Unknown()])),
  CompatibleArchitectures: t.Optional(t.Intersect([CompatibleArchitecturesSchema, t.Unknown()])),
})

export const GetLayerVersionPolicyResponseSchema = t.Object({
  Policy: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  RevisionId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const GetPolicyResponseSchema = t.Object({
  Policy: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  RevisionId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const PositiveIntegerSchema = t.Integer({ minimum: 1, maximum: 9007199254740991 })

export const NonNegativeIntegerSchema = t.Integer({ minimum: 0, maximum: 9007199254740991 })

export const ProvisionedConcurrencyStatusEnumSchema = t.UnionEnum(
  ['IN_PROGRESS', 'READY', 'FAILED'],
  { default: undefined },
)

export const GetProvisionedConcurrencyConfigResponseSchema = t.Object({
  RequestedProvisionedConcurrentExecutions: t.Optional(
    t.Intersect([PositiveIntegerSchema, t.Unknown()]),
  ),
  AvailableProvisionedConcurrentExecutions: t.Optional(
    t.Intersect([NonNegativeIntegerSchema, t.Unknown()]),
  ),
  AllocatedProvisionedConcurrentExecutions: t.Optional(
    t.Intersect([NonNegativeIntegerSchema, t.Unknown()]),
  ),
  Status: t.Optional(t.Intersect([ProvisionedConcurrencyStatusEnumSchema, t.Unknown()])),
  StatusReason: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  LastModified: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
})

export const ProvisionedConcurrencyConfigNotFoundExceptionSchema = t.Unknown()

export const UpdateRuntimeOnSchema = t.UnionEnum(['Auto', 'Manual', 'FunctionUpdate'], {
  default: undefined,
})

export const GetRuntimeManagementConfigResponseSchema = t.Object({
  UpdateRuntimeOn: t.Optional(t.Intersect([UpdateRuntimeOnSchema, t.Unknown()])),
  RuntimeVersionArn: t.Optional(t.Intersect([RuntimeVersionArnSchema, t.Unknown()])),
  FunctionArn: t.Optional(t.Intersect([NameSpacedFunctionArnSchema, t.Unknown()])),
})

export const InvocationResponseSchema = t.Object({
  StatusCode: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
  Payload: t.Optional(t.Intersect([BlobSchema, t.Unknown()])),
})

export const InvalidRequestContentExceptionSchema = t.Unknown()

export const RequestTooLargeExceptionSchema = t.Unknown()

export const UnsupportedMediaTypeExceptionSchema = t.Unknown()

export const EC2UnexpectedExceptionSchema = t.Unknown()

export const SubnetIPAddressLimitReachedExceptionSchema = t.Unknown()

export const ENILimitReachedExceptionSchema = t.Unknown()

export const EFSMountConnectivityExceptionSchema = t.Unknown()

export const EFSMountFailureExceptionSchema = t.Unknown()

export const EFSMountTimeoutExceptionSchema = t.Unknown()

export const EFSIOExceptionSchema = t.Unknown()

export const SnapStartExceptionSchema = t.Unknown()

export const SnapStartTimeoutExceptionSchema = t.Unknown()

export const SnapStartNotReadyExceptionSchema = t.Unknown()

export const EC2ThrottledExceptionSchema = t.Unknown()

export const EC2AccessDeniedExceptionSchema = t.Unknown()

export const InvalidSubnetIDExceptionSchema = t.Unknown()

export const InvalidSecurityGroupIDExceptionSchema = t.Unknown()

export const InvalidZipFileExceptionSchema = t.Unknown()

export const KMSDisabledExceptionSchema = t.Unknown()

export const KMSInvalidStateExceptionSchema = t.Unknown()

export const KMSAccessDeniedExceptionSchema = t.Unknown()

export const KMSNotFoundExceptionSchema = t.Unknown()

export const InvalidRuntimeExceptionSchema = t.Unknown()

export const ResourceNotReadyExceptionSchema = t.Unknown()

export const RecursiveInvocationExceptionSchema = t.Unknown()

export const HttpStatusSchema = t.Integer({ maximum: 9007199254740991 })

export const InvokeAsyncResponseSchema = t.Object(
  { Status: t.Optional(t.Intersect([HttpStatusSchema, t.Unknown()])) },
  {
    description:
      'A success response (<code>202 Accepted</code>) indicates that the request is queued for invocation.',
    deprecated: true,
  },
)

export const InvokeResponseStreamUpdateSchema = t.Object(
  { Payload: t.Optional(t.Intersect([BlobSchema, t.Unknown()])) },
  { description: 'A chunk of the streamed response payload.' },
)

export const InvokeWithResponseStreamCompleteEventSchema = t.Object(
  {
    ErrorCode: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ErrorDetails: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    LogResult: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'A response confirming that the event stream is complete.' },
)

export const InvokeWithResponseStreamResponseEventSchema = t.Object(
  {
    PayloadChunk: t.Optional(t.Intersect([InvokeResponseStreamUpdateSchema, t.Unknown()])),
    InvokeComplete: t.Optional(
      t.Intersect([InvokeWithResponseStreamCompleteEventSchema, t.Unknown()]),
    ),
  },
  {
    description:
      'An object that includes a chunk of the response payload. When the stream has ended, Lambda includes a <code>InvokeComplete</code> object.',
  },
)

export const InvokeWithResponseStreamResponseSchema = t.Object({
  StatusCode: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
  EventStream: t.Optional(t.Intersect([InvokeWithResponseStreamResponseEventSchema, t.Unknown()])),
})

export const AliasListSchema = t.Array(AliasConfigurationSchema)

export const ListAliasesResponseSchema = t.Object({
  NextMarker: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Aliases: t.Optional(t.Intersect([AliasListSchema, t.Unknown()])),
})

export const CodeSigningConfigListSchema = t.Array(CodeSigningConfigSchema)

export const ListCodeSigningConfigsResponseSchema = t.Object({
  NextMarker: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  CodeSigningConfigs: t.Optional(t.Intersect([CodeSigningConfigListSchema, t.Unknown()])),
})

export const EventSourceMappingsListSchema = t.Array(EventSourceMappingConfigurationSchema)

export const ListEventSourceMappingsResponseSchema = t.Object({
  NextMarker: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  EventSourceMappings: t.Optional(t.Intersect([EventSourceMappingsListSchema, t.Unknown()])),
})

export const FunctionEventInvokeConfigListSchema = t.Array(FunctionEventInvokeConfigSchema)

export const ListFunctionEventInvokeConfigsResponseSchema = t.Object({
  FunctionEventInvokeConfigs: t.Optional(
    t.Intersect([FunctionEventInvokeConfigListSchema, t.Unknown()]),
  ),
  NextMarker: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const FunctionUrlConfigSchema = t.Object(
  {
    FunctionUrl: t.Intersect([FunctionUrlSchema, t.Unknown()]),
    FunctionArn: t.Intersect([FunctionArnSchema, t.Unknown()]),
    CreationTime: t.Intersect([TimestampSchema, t.Unknown()]),
    LastModifiedTime: t.Intersect([TimestampSchema, t.Unknown()]),
    Cors: t.Optional(t.Intersect([CorsSchema, t.Unknown()])),
    AuthType: t.Intersect([FunctionUrlAuthTypeSchema, t.Unknown()]),
    InvokeMode: t.Optional(t.Intersect([InvokeModeSchema, t.Unknown()])),
  },
  { description: 'Details about a Lambda function URL.' },
)

export const FunctionUrlConfigListSchema = t.Array(FunctionUrlConfigSchema)

export const ListFunctionUrlConfigsResponseSchema = t.Object({
  FunctionUrlConfigs: t.Intersect([FunctionUrlConfigListSchema, t.Unknown()]),
  NextMarker: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const FunctionListSchema = t.Array(FunctionConfigurationSchema)

export const ListFunctionsResponseSchema = t.Object(
  {
    NextMarker: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Functions: t.Optional(t.Intersect([FunctionListSchema, t.Unknown()])),
  },
  { description: 'A list of Lambda functions.' },
)

export const FunctionArnListSchema = t.Array(FunctionArnSchema)

export const ListFunctionsByCodeSigningConfigResponseSchema = t.Object({
  NextMarker: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  FunctionArns: t.Optional(t.Intersect([FunctionArnListSchema, t.Unknown()])),
})

export const LayerVersionsListItemSchema = t.Object(
  {
    LayerVersionArn: t.Optional(t.Intersect([LayerVersionArnSchema, t.Unknown()])),
    Version: t.Optional(t.Intersect([LayerVersionNumberSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
    CreatedDate: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    CompatibleRuntimes: t.Optional(t.Intersect([CompatibleRuntimesSchema, t.Unknown()])),
    LicenseInfo: t.Optional(t.Intersect([LicenseInfoSchema, t.Unknown()])),
    CompatibleArchitectures: t.Optional(t.Intersect([CompatibleArchitecturesSchema, t.Unknown()])),
  },
  {
    description:
      'Details about a version of an <a href="https://docs.aws.amazon.com/lambda/latest/dg/configuration-layers.html">Lambda layer</a>.',
  },
)

export const LayerVersionsListSchema = t.Array(LayerVersionsListItemSchema)

export const ListLayerVersionsResponseSchema = t.Object({
  NextMarker: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  LayerVersions: t.Optional(t.Intersect([LayerVersionsListSchema, t.Unknown()])),
})

export const LayerNameSchema = t.String({
  pattern: '(arn:[a-zA-Z0-9-]+:lambda:[a-zA-Z0-9-]+:\\d{12}:layer:[a-zA-Z0-9-_]+)|[a-zA-Z0-9-_]+',
  minLength: 1,
  maxLength: 140,
})

export const LayersListItemSchema = t.Object(
  {
    LayerName: t.Optional(t.Intersect([LayerNameSchema, t.Unknown()])),
    LayerArn: t.Optional(t.Intersect([LayerArnSchema, t.Unknown()])),
    LatestMatchingVersion: t.Optional(t.Intersect([LayerVersionsListItemSchema, t.Unknown()])),
  },
  {
    description:
      'Details about an <a href="https://docs.aws.amazon.com/lambda/latest/dg/configuration-layers.html">Lambda layer</a>.',
  },
)

export const LayersListSchema = t.Array(LayersListItemSchema)

export const ListLayersResponseSchema = t.Object({
  NextMarker: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Layers: t.Optional(t.Intersect([LayersListSchema, t.Unknown()])),
})

export const ProvisionedConcurrencyConfigListItemSchema = t.Object(
  {
    FunctionArn: t.Optional(t.Intersect([FunctionArnSchema, t.Unknown()])),
    RequestedProvisionedConcurrentExecutions: t.Optional(
      t.Intersect([PositiveIntegerSchema, t.Unknown()]),
    ),
    AvailableProvisionedConcurrentExecutions: t.Optional(
      t.Intersect([NonNegativeIntegerSchema, t.Unknown()]),
    ),
    AllocatedProvisionedConcurrentExecutions: t.Optional(
      t.Intersect([NonNegativeIntegerSchema, t.Unknown()]),
    ),
    Status: t.Optional(t.Intersect([ProvisionedConcurrencyStatusEnumSchema, t.Unknown()])),
    StatusReason: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    LastModified: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  },
  {
    description:
      'Details about the provisioned concurrency configuration for a function alias or version.',
  },
)

export const ProvisionedConcurrencyConfigListSchema = t.Array(
  ProvisionedConcurrencyConfigListItemSchema,
)

export const ListProvisionedConcurrencyConfigsResponseSchema = t.Object({
  ProvisionedConcurrencyConfigs: t.Optional(
    t.Intersect([ProvisionedConcurrencyConfigListSchema, t.Unknown()]),
  ),
  NextMarker: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const ListTagsResponseSchema = t.Object({
  Tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
})

export const ListVersionsByFunctionResponseSchema = t.Object({
  NextMarker: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Versions: t.Optional(t.Intersect([FunctionListSchema, t.Unknown()])),
})

export const PublishLayerVersionResponseSchema = t.Object({
  Content: t.Optional(t.Intersect([LayerVersionContentOutputSchema, t.Unknown()])),
  LayerArn: t.Optional(t.Intersect([LayerArnSchema, t.Unknown()])),
  LayerVersionArn: t.Optional(t.Intersect([LayerVersionArnSchema, t.Unknown()])),
  Description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
  CreatedDate: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  Version: t.Optional(t.Intersect([LayerVersionNumberSchema, t.Unknown()])),
  CompatibleRuntimes: t.Optional(t.Intersect([CompatibleRuntimesSchema, t.Unknown()])),
  LicenseInfo: t.Optional(t.Intersect([LicenseInfoSchema, t.Unknown()])),
  CompatibleArchitectures: t.Optional(t.Intersect([CompatibleArchitecturesSchema, t.Unknown()])),
})

export const PutFunctionCodeSigningConfigResponseSchema = t.Object({
  CodeSigningConfigArn: t.Intersect([CodeSigningConfigArnSchema, t.Unknown()]),
  FunctionName: t.Intersect([FunctionNameSchema, t.Unknown()]),
})

export const PutProvisionedConcurrencyConfigResponseSchema = t.Object({
  RequestedProvisionedConcurrentExecutions: t.Optional(
    t.Intersect([PositiveIntegerSchema, t.Unknown()]),
  ),
  AvailableProvisionedConcurrentExecutions: t.Optional(
    t.Intersect([NonNegativeIntegerSchema, t.Unknown()]),
  ),
  AllocatedProvisionedConcurrentExecutions: t.Optional(
    t.Intersect([NonNegativeIntegerSchema, t.Unknown()]),
  ),
  Status: t.Optional(t.Intersect([ProvisionedConcurrencyStatusEnumSchema, t.Unknown()])),
  StatusReason: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  LastModified: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
})

export const PutRuntimeManagementConfigResponseSchema = t.Object({
  UpdateRuntimeOn: t.Intersect([UpdateRuntimeOnSchema, t.Unknown()]),
  FunctionArn: t.Intersect([FunctionArnSchema, t.Unknown()]),
  RuntimeVersionArn: t.Optional(t.Intersect([RuntimeVersionArnSchema, t.Unknown()])),
})

export const TagKeySchema = t.String()

export const UpdateCodeSigningConfigResponseSchema = t.Object({
  CodeSigningConfig: t.Intersect([CodeSigningConfigSchema, t.Unknown()]),
})

export const UpdateFunctionUrlConfigResponseSchema = t.Object({
  FunctionUrl: t.Intersect([FunctionUrlSchema, t.Unknown()]),
  FunctionArn: t.Intersect([FunctionArnSchema, t.Unknown()]),
  AuthType: t.Intersect([FunctionUrlAuthTypeSchema, t.Unknown()]),
  Cors: t.Optional(t.Intersect([CorsSchema, t.Unknown()])),
  CreationTime: t.Intersect([TimestampSchema, t.Unknown()]),
  LastModifiedTime: t.Intersect([TimestampSchema, t.Unknown()]),
  InvokeMode: t.Optional(t.Intersect([InvokeModeSchema, t.Unknown()])),
})

export const ActionSchema = t.String({ pattern: '(lambda:[*]|lambda:[a-zA-Z]+|[*])' })

export const StatementIdSchema = t.String({
  pattern: '([a-zA-Z0-9-_]+)',
  minLength: 1,
  maxLength: 100,
})

export const LayerPermissionAllowedActionSchema = t.String({
  pattern: 'lambda:GetLayerVersion',
  maxLength: 22,
})

export const LayerPermissionAllowedPrincipalSchema = t.String({
  pattern: '\\d{12}|\\*|arn:(aws[a-zA-Z-]*):iam::\\d{12}:root',
})

export const OrganizationIdSchema = t.String({ pattern: 'o-[a-z0-9]{10,32}', maxLength: 34 })

export const AddLayerVersionPermissionRequestSchema = t.Object(
  {
    StatementId: t.Intersect([StatementIdSchema, t.Unknown()]),
    Action: t.Intersect([LayerPermissionAllowedActionSchema, t.Unknown()]),
    Principal: t.Intersect([LayerPermissionAllowedPrincipalSchema, t.Unknown()]),
    OrganizationId: t.Optional(t.Intersect([OrganizationIdSchema, t.Unknown()])),
  },
  { title: 'AddLayerVersionPermissionRequest' },
)

export const PrincipalSchema = t.String({ pattern: '[^\\s]+' })

export const SourceOwnerSchema = t.String({ pattern: '\\d{12}', maxLength: 12 })

export const EventSourceTokenSchema = t.String({
  pattern: '[a-zA-Z0-9._\\-]+',
  minLength: 0,
  maxLength: 256,
})

export const QualifierSchema = t.String({
  pattern: '(|[a-zA-Z0-9$_-]+)',
  minLength: 1,
  maxLength: 128,
})

export const PrincipalOrgIDSchema = t.String({
  pattern: '^o-[a-z0-9]{10,32}$',
  minLength: 12,
  maxLength: 34,
})

export const AddPermissionRequestSchema = t.Object(
  {
    StatementId: t.Intersect([StatementIdSchema, t.Unknown()]),
    Action: t.Intersect([ActionSchema, t.Unknown()]),
    Principal: t.Intersect([PrincipalSchema, t.Unknown()]),
    SourceArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    SourceAccount: t.Optional(t.Intersect([SourceOwnerSchema, t.Unknown()])),
    EventSourceToken: t.Optional(t.Intersect([EventSourceTokenSchema, t.Unknown()])),
    RevisionId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    PrincipalOrgID: t.Optional(t.Intersect([PrincipalOrgIDSchema, t.Unknown()])),
    FunctionUrlAuthType: t.Optional(t.Intersect([FunctionUrlAuthTypeSchema, t.Unknown()])),
  },
  { title: 'AddPermissionRequest' },
)

export const AdditionalVersionSchema = t.String({
  pattern: '[0-9]+',
  minLength: 1,
  maxLength: 1024,
})

export const BlobStreamSchema = t.String()

export const BooleanSchema = t.Boolean()

export const CreateAliasRequestSchema = t.Object(
  {
    Name: t.Intersect([AliasSchema, t.Unknown()]),
    FunctionVersion: t.Intersect([VersionSchema, t.Unknown()]),
    Description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
    RoutingConfig: t.Optional(t.Intersect([AliasRoutingConfigurationSchema, t.Unknown()])),
  },
  { title: 'CreateAliasRequest' },
)

export const CreateCodeSigningConfigRequestSchema = t.Object(
  {
    Description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
    AllowedPublishers: t.Intersect([AllowedPublishersSchema, t.Unknown()]),
    CodeSigningPolicies: t.Optional(t.Intersect([CodeSigningPoliciesSchema, t.Unknown()])),
  },
  { title: 'CreateCodeSigningConfigRequest' },
)

export const EnabledSchema = t.Boolean()

export const CreateEventSourceMappingRequestSchema = t.Object(
  {
    EventSourceArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    FunctionName: t.Intersect([FunctionNameSchema, t.Unknown()]),
    Enabled: t.Optional(t.Intersect([EnabledSchema, t.Unknown()])),
    BatchSize: t.Optional(t.Intersect([BatchSizeSchema, t.Unknown()])),
    FilterCriteria: t.Optional(t.Intersect([FilterCriteriaSchema, t.Unknown()])),
    MaximumBatchingWindowInSeconds: t.Optional(
      t.Intersect([MaximumBatchingWindowInSecondsSchema, t.Unknown()]),
    ),
    ParallelizationFactor: t.Optional(t.Intersect([ParallelizationFactorSchema, t.Unknown()])),
    StartingPosition: t.Optional(t.Intersect([EventSourcePositionSchema, t.Unknown()])),
    StartingPositionTimestamp: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
    DestinationConfig: t.Optional(t.Intersect([DestinationConfigSchema, t.Unknown()])),
    MaximumRecordAgeInSeconds: t.Optional(
      t.Intersect([MaximumRecordAgeInSecondsSchema, t.Unknown()]),
    ),
    BisectBatchOnFunctionError: t.Optional(
      t.Intersect([BisectBatchOnFunctionErrorSchema, t.Unknown()]),
    ),
    MaximumRetryAttempts: t.Optional(
      t.Intersect([MaximumRetryAttemptsEventSourceMappingSchema, t.Unknown()]),
    ),
    TumblingWindowInSeconds: t.Optional(t.Intersect([TumblingWindowInSecondsSchema, t.Unknown()])),
    Topics: t.Optional(t.Intersect([TopicsSchema, t.Unknown()])),
    Queues: t.Optional(t.Intersect([QueuesSchema, t.Unknown()])),
    SourceAccessConfigurations: t.Optional(
      t.Intersect([SourceAccessConfigurationsSchema, t.Unknown()]),
    ),
    SelfManagedEventSource: t.Optional(t.Intersect([SelfManagedEventSourceSchema, t.Unknown()])),
    FunctionResponseTypes: t.Optional(t.Intersect([FunctionResponseTypeListSchema, t.Unknown()])),
    AmazonManagedKafkaEventSourceConfig: t.Optional(
      t.Intersect([AmazonManagedKafkaEventSourceConfigSchema, t.Unknown()]),
    ),
    SelfManagedKafkaEventSourceConfig: t.Optional(
      t.Intersect([SelfManagedKafkaEventSourceConfigSchema, t.Unknown()]),
    ),
    ScalingConfig: t.Optional(t.Intersect([ScalingConfigSchema, t.Unknown()])),
    DocumentDBEventSourceConfig: t.Optional(
      t.Intersect([DocumentDBEventSourceConfigSchema, t.Unknown()]),
    ),
  },
  { title: 'CreateEventSourceMappingRequest' },
)

export const FunctionCodeSchema = t.Object(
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
)

export const VpcConfigSchema = t.Object(
  {
    SubnetIds: t.Optional(t.Intersect([SubnetIdsSchema, t.Unknown()])),
    SecurityGroupIds: t.Optional(t.Intersect([SecurityGroupIdsSchema, t.Unknown()])),
  },
  {
    description:
      'The VPC security groups and subnets that are attached to a Lambda function. For more information, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/configuration-vpc.html">Configuring a Lambda function to access resources in a VPC</a>.',
  },
)

export const EnvironmentSchema = t.Object(
  { Variables: t.Optional(t.Intersect([EnvironmentVariablesSchema, t.Unknown()])) },
  {
    description:
      "A function's environment variable settings. You can use environment variables to adjust your function's behavior without updating code. An environment variable is a pair of strings that are stored in a function's version-specific configuration.",
  },
)

export const TracingConfigSchema = t.Object(
  { Mode: t.Optional(t.Intersect([TracingModeSchema, t.Unknown()])) },
  {
    description:
      'The function\'s <a href="https://docs.aws.amazon.com/lambda/latest/dg/services-xray.html">X-Ray</a> tracing configuration. To sample and record incoming requests, set <code>Mode</code> to <code>Active</code>.',
  },
)

export const LayerListSchema = t.Array(LayerVersionArnSchema)

export const SnapStartSchema = t.Object(
  { ApplyOn: t.Optional(t.Intersect([SnapStartApplyOnSchema, t.Unknown()])) },
  {
    description:
      'The function\'s <a href="https://docs.aws.amazon.com/lambda/latest/dg/snapstart.html">Lambda SnapStart</a> setting. Set <code>ApplyOn</code> to <code>PublishedVersions</code> to create a snapshot of the initialized execution environment when you publish a function version.',
  },
)

export const CreateFunctionRequestSchema = t.Object(
  {
    FunctionName: t.Intersect([FunctionNameSchema, t.Unknown()]),
    Runtime: t.Optional(t.Intersect([RuntimeSchema, t.Unknown()])),
    Role: t.Intersect([RoleArnSchema, t.Unknown()]),
    Handler: t.Optional(t.Intersect([HandlerSchema, t.Unknown()])),
    Code: t.Intersect([FunctionCodeSchema, t.Unknown()]),
    Description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
    Timeout: t.Optional(t.Intersect([TimeoutSchema, t.Unknown()])),
    MemorySize: t.Optional(t.Intersect([MemorySizeSchema, t.Unknown()])),
    Publish: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    VpcConfig: t.Optional(t.Intersect([VpcConfigSchema, t.Unknown()])),
    PackageType: t.Optional(t.Intersect([PackageTypeSchema, t.Unknown()])),
    DeadLetterConfig: t.Optional(t.Intersect([DeadLetterConfigSchema, t.Unknown()])),
    Environment: t.Optional(t.Intersect([EnvironmentSchema, t.Unknown()])),
    KMSKeyArn: t.Optional(t.Intersect([KMSKeyArnSchema, t.Unknown()])),
    TracingConfig: t.Optional(t.Intersect([TracingConfigSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
    Layers: t.Optional(t.Intersect([LayerListSchema, t.Unknown()])),
    FileSystemConfigs: t.Optional(t.Intersect([FileSystemConfigListSchema, t.Unknown()])),
    ImageConfig: t.Optional(t.Intersect([ImageConfigSchema, t.Unknown()])),
    CodeSigningConfigArn: t.Optional(t.Intersect([CodeSigningConfigArnSchema, t.Unknown()])),
    Architectures: t.Optional(t.Intersect([ArchitecturesListSchema, t.Unknown()])),
    EphemeralStorage: t.Optional(t.Intersect([EphemeralStorageSchema, t.Unknown()])),
    SnapStart: t.Optional(t.Intersect([SnapStartSchema, t.Unknown()])),
  },
  { title: 'CreateFunctionRequest' },
)

export const FunctionUrlQualifierSchema = t.String({
  pattern: '(^\\$LATEST$)|((?!^[0-9]+$)([a-zA-Z0-9-_]+))',
  minLength: 1,
  maxLength: 128,
})

export const CreateFunctionUrlConfigRequestSchema = t.Object(
  {
    AuthType: t.Intersect([FunctionUrlAuthTypeSchema, t.Unknown()]),
    Cors: t.Optional(t.Intersect([CorsSchema, t.Unknown()])),
    InvokeMode: t.Optional(t.Intersect([InvokeModeSchema, t.Unknown()])),
  },
  { title: 'CreateFunctionUrlConfigRequest' },
)

export const DeleteAliasRequestSchema = t.Object({}, { title: 'DeleteAliasRequest' })

export const DeleteCodeSigningConfigRequestSchema = t.Object(
  {},
  { title: 'DeleteCodeSigningConfigRequest' },
)

export const DeleteEventSourceMappingRequestSchema = t.Object(
  {},
  { title: 'DeleteEventSourceMappingRequest' },
)

export const DeleteFunctionCodeSigningConfigRequestSchema = t.Object(
  {},
  { title: 'DeleteFunctionCodeSigningConfigRequest' },
)

export const DeleteFunctionConcurrencyRequestSchema = t.Object(
  {},
  { title: 'DeleteFunctionConcurrencyRequest' },
)

export const DeleteFunctionEventInvokeConfigRequestSchema = t.Object(
  {},
  { title: 'DeleteFunctionEventInvokeConfigRequest' },
)

export const DeleteFunctionRequestSchema = t.Object({}, { title: 'DeleteFunctionRequest' })

export const DeleteFunctionUrlConfigRequestSchema = t.Object(
  {},
  { title: 'DeleteFunctionUrlConfigRequest' },
)

export const DeleteLayerVersionRequestSchema = t.Object({}, { title: 'DeleteLayerVersionRequest' })

export const DeleteProvisionedConcurrencyConfigRequestSchema = t.Object(
  {},
  { title: 'DeleteProvisionedConcurrencyConfigRequest' },
)

export const EndPointTypeSchema = t.Literal('KAFKA_BOOTSTRAP_SERVERS')

export const EnvironmentVariableNameSchema = t.String({ pattern: '[a-zA-Z]([a-zA-Z0-9_])+' })

export const FunctionVersionSchema = t.Literal('ALL')

export const GetAccountSettingsRequestSchema = t.Object({}, { title: 'GetAccountSettingsRequest' })

export const GetAliasRequestSchema = t.Object({}, { title: 'GetAliasRequest' })

export const GetCodeSigningConfigRequestSchema = t.Object(
  {},
  { title: 'GetCodeSigningConfigRequest' },
)

export const GetEventSourceMappingRequestSchema = t.Object(
  {},
  { title: 'GetEventSourceMappingRequest' },
)

export const GetFunctionCodeSigningConfigRequestSchema = t.Object(
  {},
  { title: 'GetFunctionCodeSigningConfigRequest' },
)

export const GetFunctionConcurrencyRequestSchema = t.Object(
  {},
  { title: 'GetFunctionConcurrencyRequest' },
)

export const GetFunctionConfigurationRequestSchema = t.Object(
  {},
  { title: 'GetFunctionConfigurationRequest' },
)

export const GetFunctionEventInvokeConfigRequestSchema = t.Object(
  {},
  { title: 'GetFunctionEventInvokeConfigRequest' },
)

export const GetFunctionRequestSchema = t.Object({}, { title: 'GetFunctionRequest' })

export const GetFunctionUrlConfigRequestSchema = t.Object(
  {},
  { title: 'GetFunctionUrlConfigRequest' },
)

export const GetLayerVersionByArnRequestSchema = t.Object(
  {},
  { title: 'GetLayerVersionByArnRequest' },
)

export const GetLayerVersionPolicyRequestSchema = t.Object(
  {},
  { title: 'GetLayerVersionPolicyRequest' },
)

export const GetLayerVersionRequestSchema = t.Object({}, { title: 'GetLayerVersionRequest' })

export const GetPolicyRequestSchema = t.Object({}, { title: 'GetPolicyRequest' })

export const GetProvisionedConcurrencyConfigRequestSchema = t.Object(
  {},
  { title: 'GetProvisionedConcurrencyConfigRequest' },
)

export const GetRuntimeManagementConfigRequestSchema = t.Object(
  {},
  { title: 'GetRuntimeManagementConfigRequest' },
)

export const InvocationTypeSchema = t.UnionEnum(['Event', 'RequestResponse', 'DryRun'], {
  default: undefined,
})

export const LogTypeSchema = t.UnionEnum(['None', 'Tail'], { default: undefined })

export const InvocationRequestSchema = t.Object(
  { Payload: t.Optional(t.Intersect([BlobSchema, t.Unknown()])) },
  { title: 'InvocationRequest' },
)

export const InvokeAsyncRequestSchema = t.Object(
  { InvokeArgs: t.Intersect([BlobStreamSchema, t.Unknown()]) },
  { title: 'InvokeAsyncRequest', deprecated: true },
)

export const ResponseStreamingInvocationTypeSchema = t.UnionEnum(['RequestResponse', 'DryRun'], {
  default: undefined,
})

export const InvokeWithResponseStreamRequestSchema = t.Object(
  { Payload: t.Optional(t.Intersect([BlobSchema, t.Unknown()])) },
  { title: 'InvokeWithResponseStreamRequest' },
)

export const LayerVersionContentInputSchema = t.Object(
  {
    S3Bucket: t.Optional(t.Intersect([S3BucketSchema, t.Unknown()])),
    S3Key: t.Optional(t.Intersect([S3KeySchema, t.Unknown()])),
    S3ObjectVersion: t.Optional(t.Intersect([S3ObjectVersionSchema, t.Unknown()])),
    ZipFile: t.Optional(t.Intersect([BlobSchema, t.Unknown()])),
  },
  {
    description:
      'A ZIP archive that contains the contents of an <a href="https://docs.aws.amazon.com/lambda/latest/dg/configuration-layers.html">Lambda layer</a>. You can specify either an Amazon S3 location, or upload a layer archive directly.',
  },
)

export const MaxListItemsSchema = t.Integer({ minimum: 1, maximum: 10000 })

export const ListAliasesRequestSchema = t.Object({}, { title: 'ListAliasesRequest' })

export const ListCodeSigningConfigsRequestSchema = t.Object(
  {},
  { title: 'ListCodeSigningConfigsRequest' },
)

export const ListEventSourceMappingsRequestSchema = t.Object(
  {},
  { title: 'ListEventSourceMappingsRequest' },
)

export const MaxFunctionEventInvokeConfigListItemsSchema = t.Integer({ minimum: 1, maximum: 50 })

export const ListFunctionEventInvokeConfigsRequestSchema = t.Object(
  {},
  { title: 'ListFunctionEventInvokeConfigsRequest' },
)

export const MaxItemsSchema = t.Integer({ minimum: 1, maximum: 50 })

export const ListFunctionUrlConfigsRequestSchema = t.Object(
  {},
  { title: 'ListFunctionUrlConfigsRequest' },
)

export const ListFunctionsByCodeSigningConfigRequestSchema = t.Object(
  {},
  { title: 'ListFunctionsByCodeSigningConfigRequest' },
)

export const MasterRegionSchema = t.String({ pattern: 'ALL|[a-z]{2}(-gov)?-[a-z]+-\\d{1}' })

export const ListFunctionsRequestSchema = t.Object({}, { title: 'ListFunctionsRequest' })

export const MaxLayerListItemsSchema = t.Integer({ minimum: 1, maximum: 50 })

export const ListLayerVersionsRequestSchema = t.Object({}, { title: 'ListLayerVersionsRequest' })

export const ListLayersRequestSchema = t.Object({}, { title: 'ListLayersRequest' })

export const MaxProvisionedConcurrencyConfigListItemsSchema = t.Integer({ minimum: 1, maximum: 50 })

export const ListProvisionedConcurrencyConfigsRequestSchema = t.Object(
  {},
  { title: 'ListProvisionedConcurrencyConfigsRequest' },
)

export const ListTagsRequestSchema = t.Object({}, { title: 'ListTagsRequest' })

export const ListVersionsByFunctionRequestSchema = t.Object(
  {},
  { title: 'ListVersionsByFunctionRequest' },
)

export const NamespacedStatementIdSchema = t.String({
  pattern: '([a-zA-Z0-9-_.]+)',
  minLength: 1,
  maxLength: 100,
})

export const PublishLayerVersionRequestSchema = t.Object(
  {
    Description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
    Content: t.Intersect([LayerVersionContentInputSchema, t.Unknown()]),
    CompatibleRuntimes: t.Optional(t.Intersect([CompatibleRuntimesSchema, t.Unknown()])),
    LicenseInfo: t.Optional(t.Intersect([LicenseInfoSchema, t.Unknown()])),
    CompatibleArchitectures: t.Optional(t.Intersect([CompatibleArchitecturesSchema, t.Unknown()])),
  },
  { title: 'PublishLayerVersionRequest' },
)

export const PublishVersionRequestSchema = t.Object(
  {
    CodeSha256: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
    RevisionId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'PublishVersionRequest' },
)

export const PutFunctionCodeSigningConfigRequestSchema = t.Object(
  { CodeSigningConfigArn: t.Intersect([CodeSigningConfigArnSchema, t.Unknown()]) },
  { title: 'PutFunctionCodeSigningConfigRequest' },
)

export const PutFunctionConcurrencyRequestSchema = t.Object(
  { ReservedConcurrentExecutions: t.Intersect([ReservedConcurrentExecutionsSchema, t.Unknown()]) },
  { title: 'PutFunctionConcurrencyRequest' },
)

export const PutFunctionEventInvokeConfigRequestSchema = t.Object(
  {
    MaximumRetryAttempts: t.Optional(t.Intersect([MaximumRetryAttemptsSchema, t.Unknown()])),
    MaximumEventAgeInSeconds: t.Optional(
      t.Intersect([MaximumEventAgeInSecondsSchema, t.Unknown()]),
    ),
    DestinationConfig: t.Optional(t.Intersect([DestinationConfigSchema, t.Unknown()])),
  },
  { title: 'PutFunctionEventInvokeConfigRequest' },
)

export const PutProvisionedConcurrencyConfigRequestSchema = t.Object(
  { ProvisionedConcurrentExecutions: t.Intersect([PositiveIntegerSchema, t.Unknown()]) },
  { title: 'PutProvisionedConcurrencyConfigRequest' },
)

export const PutRuntimeManagementConfigRequestSchema = t.Object(
  {
    UpdateRuntimeOn: t.Intersect([UpdateRuntimeOnSchema, t.Unknown()]),
    RuntimeVersionArn: t.Optional(t.Intersect([RuntimeVersionArnSchema, t.Unknown()])),
  },
  { title: 'PutRuntimeManagementConfigRequest' },
)

export const RemoveLayerVersionPermissionRequestSchema = t.Object(
  {},
  { title: 'RemoveLayerVersionPermissionRequest' },
)

export const RemovePermissionRequestSchema = t.Object({}, { title: 'RemovePermissionRequest' })

export const TagKeyListSchema = t.Array(TagKeySchema)

export const TagResourceRequestSchema = t.Object(
  { Tags: t.Intersect([TagsSchema, t.Unknown()]) },
  { title: 'TagResourceRequest' },
)

export const UntagResourceRequestSchema = t.Object({}, { title: 'UntagResourceRequest' })

export const UpdateAliasRequestSchema = t.Object(
  {
    FunctionVersion: t.Optional(t.Intersect([VersionSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
    RoutingConfig: t.Optional(t.Intersect([AliasRoutingConfigurationSchema, t.Unknown()])),
    RevisionId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'UpdateAliasRequest' },
)

export const UpdateCodeSigningConfigRequestSchema = t.Object(
  {
    Description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
    AllowedPublishers: t.Optional(t.Intersect([AllowedPublishersSchema, t.Unknown()])),
    CodeSigningPolicies: t.Optional(t.Intersect([CodeSigningPoliciesSchema, t.Unknown()])),
  },
  { title: 'UpdateCodeSigningConfigRequest' },
)

export const UpdateEventSourceMappingRequestSchema = t.Object(
  {
    FunctionName: t.Optional(t.Intersect([FunctionNameSchema, t.Unknown()])),
    Enabled: t.Optional(t.Intersect([EnabledSchema, t.Unknown()])),
    BatchSize: t.Optional(t.Intersect([BatchSizeSchema, t.Unknown()])),
    FilterCriteria: t.Optional(t.Intersect([FilterCriteriaSchema, t.Unknown()])),
    MaximumBatchingWindowInSeconds: t.Optional(
      t.Intersect([MaximumBatchingWindowInSecondsSchema, t.Unknown()]),
    ),
    DestinationConfig: t.Optional(t.Intersect([DestinationConfigSchema, t.Unknown()])),
    MaximumRecordAgeInSeconds: t.Optional(
      t.Intersect([MaximumRecordAgeInSecondsSchema, t.Unknown()]),
    ),
    BisectBatchOnFunctionError: t.Optional(
      t.Intersect([BisectBatchOnFunctionErrorSchema, t.Unknown()]),
    ),
    MaximumRetryAttempts: t.Optional(
      t.Intersect([MaximumRetryAttemptsEventSourceMappingSchema, t.Unknown()]),
    ),
    ParallelizationFactor: t.Optional(t.Intersect([ParallelizationFactorSchema, t.Unknown()])),
    SourceAccessConfigurations: t.Optional(
      t.Intersect([SourceAccessConfigurationsSchema, t.Unknown()]),
    ),
    TumblingWindowInSeconds: t.Optional(t.Intersect([TumblingWindowInSecondsSchema, t.Unknown()])),
    FunctionResponseTypes: t.Optional(t.Intersect([FunctionResponseTypeListSchema, t.Unknown()])),
    ScalingConfig: t.Optional(t.Intersect([ScalingConfigSchema, t.Unknown()])),
    DocumentDBEventSourceConfig: t.Optional(
      t.Intersect([DocumentDBEventSourceConfigSchema, t.Unknown()]),
    ),
  },
  { title: 'UpdateEventSourceMappingRequest' },
)

export const UpdateFunctionCodeRequestSchema = t.Object(
  {
    ZipFile: t.Optional(t.Intersect([BlobSchema, t.Unknown()])),
    S3Bucket: t.Optional(t.Intersect([S3BucketSchema, t.Unknown()])),
    S3Key: t.Optional(t.Intersect([S3KeySchema, t.Unknown()])),
    S3ObjectVersion: t.Optional(t.Intersect([S3ObjectVersionSchema, t.Unknown()])),
    ImageUri: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Publish: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    RevisionId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Architectures: t.Optional(t.Intersect([ArchitecturesListSchema, t.Unknown()])),
  },
  { title: 'UpdateFunctionCodeRequest' },
)

export const UpdateFunctionConfigurationRequestSchema = t.Object(
  {
    Role: t.Optional(t.Intersect([RoleArnSchema, t.Unknown()])),
    Handler: t.Optional(t.Intersect([HandlerSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
    Timeout: t.Optional(t.Intersect([TimeoutSchema, t.Unknown()])),
    MemorySize: t.Optional(t.Intersect([MemorySizeSchema, t.Unknown()])),
    VpcConfig: t.Optional(t.Intersect([VpcConfigSchema, t.Unknown()])),
    Environment: t.Optional(t.Intersect([EnvironmentSchema, t.Unknown()])),
    Runtime: t.Optional(t.Intersect([RuntimeSchema, t.Unknown()])),
    DeadLetterConfig: t.Optional(t.Intersect([DeadLetterConfigSchema, t.Unknown()])),
    KMSKeyArn: t.Optional(t.Intersect([KMSKeyArnSchema, t.Unknown()])),
    TracingConfig: t.Optional(t.Intersect([TracingConfigSchema, t.Unknown()])),
    RevisionId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Layers: t.Optional(t.Intersect([LayerListSchema, t.Unknown()])),
    FileSystemConfigs: t.Optional(t.Intersect([FileSystemConfigListSchema, t.Unknown()])),
    ImageConfig: t.Optional(t.Intersect([ImageConfigSchema, t.Unknown()])),
    EphemeralStorage: t.Optional(t.Intersect([EphemeralStorageSchema, t.Unknown()])),
    SnapStart: t.Optional(t.Intersect([SnapStartSchema, t.Unknown()])),
  },
  { title: 'UpdateFunctionConfigurationRequest' },
)

export const UpdateFunctionEventInvokeConfigRequestSchema = t.Object(
  {
    MaximumRetryAttempts: t.Optional(t.Intersect([MaximumRetryAttemptsSchema, t.Unknown()])),
    MaximumEventAgeInSeconds: t.Optional(
      t.Intersect([MaximumEventAgeInSecondsSchema, t.Unknown()]),
    ),
    DestinationConfig: t.Optional(t.Intersect([DestinationConfigSchema, t.Unknown()])),
  },
  { title: 'UpdateFunctionEventInvokeConfigRequest' },
)

export const UpdateFunctionUrlConfigRequestSchema = t.Object(
  {
    AuthType: t.Optional(t.Intersect([FunctionUrlAuthTypeSchema, t.Unknown()])),
    Cors: t.Optional(t.Intersect([CorsSchema, t.Unknown()])),
    InvokeMode: t.Optional(t.Intersect([InvokeModeSchema, t.Unknown()])),
  },
  { title: 'UpdateFunctionUrlConfigRequest' },
)
