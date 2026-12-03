import { t } from 'elysia'

export const StringSchema = t.String({ pattern: '.*', minLength: 0, maxLength: 51200 })

export const AppRunnerResourceArnSchema = t.String({
  pattern:
    'arn:aws(-[\\w]+)*:[a-z0-9-\\\\.]{0,63}:[a-z0-9-\\\\.]{0,63}:[0-9]{12}:(\\w|\\/|-){1,1011}',
  minLength: 1,
  maxLength: 1011,
})

export const DomainNameSchema = t.String({
  pattern: '[A-Za-z0-9*.-]{1,255}',
  minLength: 1,
  maxLength: 255,
})

export const NullableBooleanSchema = t.Boolean()

export const CertificateValidationRecordStatusSchema = t.UnionEnum(
  ['PENDING_VALIDATION', 'SUCCESS', 'FAILED'],
  { default: undefined },
)

export const CertificateValidationRecordSchema = t.Object(
  {
    Name: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Type: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Value: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([CertificateValidationRecordStatusSchema, t.Unknown()])),
  },
  {
    description:
      'Describes a certificate CNAME record to add to your DNS. For more information, see <a href="https://docs.aws.amazon.com/apprunner/latest/api/API_AssociateCustomDomain.html">AssociateCustomDomain</a>.',
  },
)

export const CertificateValidationRecordListSchema = t.Array(CertificateValidationRecordSchema)

export const CustomDomainAssociationStatusSchema = t.UnionEnum(
  [
    'CREATING',
    'CREATE_FAILED',
    'ACTIVE',
    'DELETING',
    'DELETE_FAILED',
    'PENDING_CERTIFICATE_DNS_VALIDATION',
    'BINDING_CERTIFICATE',
  ],
  { default: undefined },
)

export const CustomDomainSchema = t.Object(
  {
    DomainName: t.Intersect([DomainNameSchema, t.Unknown()]),
    EnableWWWSubdomain: t.Intersect([NullableBooleanSchema, t.Unknown()]),
    CertificateValidationRecords: t.Optional(
      t.Intersect([CertificateValidationRecordListSchema, t.Unknown()]),
    ),
    Status: t.Intersect([CustomDomainAssociationStatusSchema, t.Unknown()]),
  },
  { description: "Describes a custom domain that's associated with an App Runner service." },
)

export const VpcDNSTargetSchema = t.Object(
  {
    VpcIngressConnectionArn: t.Optional(t.Intersect([AppRunnerResourceArnSchema, t.Unknown()])),
    VpcId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DomainName: t.Optional(t.Intersect([DomainNameSchema, t.Unknown()])),
  },
  { description: 'DNS Target record for a custom domain of this Amazon VPC.' },
)

export const VpcDNSTargetListSchema = t.Array(VpcDNSTargetSchema)

export const AssociateCustomDomainResponseSchema = t.Object({
  DNSTarget: t.Intersect([StringSchema, t.Unknown()]),
  ServiceArn: t.Intersect([AppRunnerResourceArnSchema, t.Unknown()]),
  CustomDomain: t.Intersect([CustomDomainSchema, t.Unknown()]),
  VpcDNSTargets: t.Intersect([VpcDNSTargetListSchema, t.Unknown()]),
})

export const AssociateCustomDomainRequestSchema = t.Object(
  {
    ServiceArn: t.Intersect([AppRunnerResourceArnSchema, t.Unknown()]),
    DomainName: t.Intersect([DomainNameSchema, t.Unknown()]),
    EnableWWWSubdomain: t.Optional(t.Intersect([NullableBooleanSchema, t.Unknown()])),
  },
  { title: 'AssociateCustomDomainRequest' },
)

export const InvalidRequestExceptionSchema = t.Unknown()

export const InternalServiceErrorExceptionSchema = t.Unknown()

export const InvalidStateExceptionSchema = t.Unknown()

export const AutoScalingConfigurationNameSchema = t.String({
  pattern: '[A-Za-z0-9][A-Za-z0-9\\-_]{3,31}',
  minLength: 4,
  maxLength: 32,
})

export const IntegerSchema = t.Integer({ maximum: 9007199254740991 })

export const BooleanSchema = t.Boolean()

export const AutoScalingConfigurationStatusSchema = t.UnionEnum(['ACTIVE', 'INACTIVE'], {
  default: undefined,
})

export const TimestampSchema = t.Date()

export const AutoScalingConfigurationSchema = t.Object(
  {
    AutoScalingConfigurationArn: t.Optional(t.Intersect([AppRunnerResourceArnSchema, t.Unknown()])),
    AutoScalingConfigurationName: t.Optional(
      t.Intersect([AutoScalingConfigurationNameSchema, t.Unknown()]),
    ),
    AutoScalingConfigurationRevision: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    Latest: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([AutoScalingConfigurationStatusSchema, t.Unknown()])),
    MaxConcurrency: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    MinSize: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    MaxSize: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    CreatedAt: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    DeletedAt: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Describes an App Runner automatic scaling configuration resource.</p> <p>A higher <code>MinSize</code> increases the spread of your App Runner service over more Availability Zones in the Amazon Web Services Region. The tradeoff is a higher minimal cost.</p> <p>A lower <code>MaxSize</code> controls your cost. The tradeoff is lower responsiveness during peak demand.</p> <p>Multiple revisions of a configuration might have the same <code>AutoScalingConfigurationName</code> and different <code>AutoScalingConfigurationRevision</code> values.</p>',
  },
)

export const CreateAutoScalingConfigurationResponseSchema = t.Object({
  AutoScalingConfiguration: t.Intersect([AutoScalingConfigurationSchema, t.Unknown()]),
})

export const ASConfigMaxConcurrencySchema = t.Integer({ minimum: 1, maximum: 200 })

export const ASConfigMinSizeSchema = t.Integer({ minimum: 1, maximum: 25 })

export const ASConfigMaxSizeSchema = t.Integer({ minimum: 1, maximum: 9007199254740991 })

export const TagKeySchema = t.String({ pattern: '^(?!aws:).+', minLength: 1, maxLength: 128 })

export const TagValueSchema = t.String({ pattern: '.*', minLength: 0, maxLength: 256 })

export const TagSchema = t.Object(
  {
    Key: t.Optional(t.Intersect([TagKeySchema, t.Unknown()])),
    Value: t.Optional(t.Intersect([TagValueSchema, t.Unknown()])),
  },
  {
    description:
      'Describes a tag that is applied to an App Runner resource. A tag is a metadata item consisting of a key-value pair.',
  },
)

export const TagListSchema = t.Array(TagSchema)

export const CreateAutoScalingConfigurationRequestSchema = t.Object(
  {
    AutoScalingConfigurationName: t.Intersect([AutoScalingConfigurationNameSchema, t.Unknown()]),
    MaxConcurrency: t.Optional(t.Intersect([ASConfigMaxConcurrencySchema, t.Unknown()])),
    MinSize: t.Optional(t.Intersect([ASConfigMinSizeSchema, t.Unknown()])),
    MaxSize: t.Optional(t.Intersect([ASConfigMaxSizeSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { title: 'CreateAutoScalingConfigurationRequest' },
)

export const ServiceQuotaExceededExceptionSchema = t.Unknown()

export const ConnectionNameSchema = t.String({
  pattern: '[A-Za-z0-9][A-Za-z0-9\\-_]{3,31}',
  minLength: 4,
  maxLength: 32,
})

export const ProviderTypeSchema = t.Literal('GITHUB')

export const ConnectionStatusSchema = t.UnionEnum(
  ['PENDING_HANDSHAKE', 'AVAILABLE', 'ERROR', 'DELETED'],
  { default: undefined },
)

export const ConnectionSchema = t.Object(
  {
    ConnectionName: t.Optional(t.Intersect([ConnectionNameSchema, t.Unknown()])),
    ConnectionArn: t.Optional(t.Intersect([AppRunnerResourceArnSchema, t.Unknown()])),
    ProviderType: t.Optional(t.Intersect([ProviderTypeSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([ConnectionStatusSchema, t.Unknown()])),
    CreatedAt: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  },
  { description: 'Describes an App Runner connection resource.' },
)

export const CreateConnectionResponseSchema = t.Object({
  Connection: t.Intersect([ConnectionSchema, t.Unknown()]),
})

export const CreateConnectionRequestSchema = t.Object(
  {
    ConnectionName: t.Intersect([ConnectionNameSchema, t.Unknown()]),
    ProviderType: t.Intersect([ProviderTypeSchema, t.Unknown()]),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { title: 'CreateConnectionRequest' },
)

export const ObservabilityConfigurationNameSchema = t.String({
  pattern: '[A-Za-z0-9][A-Za-z0-9\\-_]{3,31}',
  minLength: 4,
  maxLength: 32,
})

export const TracingVendorSchema = t.Literal('AWSXRAY')

export const TraceConfigurationSchema = t.Object(
  { Vendor: t.Intersect([TracingVendorSchema, t.Unknown()]) },
  {
    description:
      'Describes the configuration of the tracing feature within an App Runner observability configuration.',
  },
)

export const ObservabilityConfigurationStatusSchema = t.UnionEnum(['ACTIVE', 'INACTIVE'], {
  default: undefined,
})

export const ObservabilityConfigurationSchema = t.Object(
  {
    ObservabilityConfigurationArn: t.Optional(
      t.Intersect([AppRunnerResourceArnSchema, t.Unknown()]),
    ),
    ObservabilityConfigurationName: t.Optional(
      t.Intersect([ObservabilityConfigurationNameSchema, t.Unknown()]),
    ),
    TraceConfiguration: t.Optional(t.Intersect([TraceConfigurationSchema, t.Unknown()])),
    ObservabilityConfigurationRevision: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    Latest: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([ObservabilityConfigurationStatusSchema, t.Unknown()])),
    CreatedAt: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    DeletedAt: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  },
  {
    description:
      "<p>Describes an App Runner observability configuration resource. Multiple revisions of a configuration have the same <code>ObservabilityConfigurationName</code> and different <code>ObservabilityConfigurationRevision</code> values.</p> <p>The resource is designed to configure multiple features (currently one feature, tracing). This type contains optional members that describe the configuration of these features (currently one member, <code>TraceConfiguration</code>). If a feature member isn't specified, the feature isn't enabled.</p>",
  },
)

export const CreateObservabilityConfigurationResponseSchema = t.Object({
  ObservabilityConfiguration: t.Intersect([ObservabilityConfigurationSchema, t.Unknown()]),
})

export const CreateObservabilityConfigurationRequestSchema = t.Object(
  {
    ObservabilityConfigurationName: t.Intersect([
      ObservabilityConfigurationNameSchema,
      t.Unknown(),
    ]),
    TraceConfiguration: t.Optional(t.Intersect([TraceConfigurationSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { title: 'CreateObservabilityConfigurationRequest' },
)

export const ServiceNameSchema = t.String({
  pattern: '[A-Za-z0-9][A-Za-z0-9-_]{3,39}',
  minLength: 4,
  maxLength: 40,
})

export const ServiceIdSchema = t.String({
  pattern:
    '[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-5][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}',
  minLength: 32,
  maxLength: 32,
})

export const ServiceStatusSchema = t.UnionEnum(
  ['CREATE_FAILED', 'RUNNING', 'DELETED', 'DELETE_FAILED', 'PAUSED', 'OPERATION_IN_PROGRESS'],
  { default: undefined },
)

export const SourceCodeVersionTypeSchema = t.Literal('BRANCH')

export const SourceCodeVersionSchema = t.Object(
  {
    Type: t.Intersect([SourceCodeVersionTypeSchema, t.Unknown()]),
    Value: t.Intersect([StringSchema, t.Unknown()]),
  },
  {
    description:
      'Identifies a version of code that App Runner refers to within a source code repository.',
  },
)

export const ConfigurationSourceSchema = t.UnionEnum(['REPOSITORY', 'API'], { default: undefined })

export const RuntimeSchema = t.UnionEnum(
  [
    'PYTHON_3',
    'NODEJS_12',
    'NODEJS_14',
    'CORRETTO_8',
    'CORRETTO_11',
    'NODEJS_16',
    'GO_1',
    'DOTNET_6',
    'PHP_81',
    'RUBY_31',
  ],
  { default: undefined },
)

export const BuildCommandSchema = t.String({ pattern: '[^\\x0a\\x0d]+' })

export const StartCommandSchema = t.String({ pattern: '[^\\x0a\\x0d]+' })

export const RuntimeEnvironmentVariablesValueSchema = t.String({
  pattern: '.*',
  minLength: 0,
  maxLength: 51200,
})

export const RuntimeEnvironmentVariablesSchema = t.Record(
  t.String(),
  RuntimeEnvironmentVariablesValueSchema,
)

export const RuntimeEnvironmentSecretsValueSchema = t.String({ minLength: 1, maxLength: 2048 })

export const RuntimeEnvironmentSecretsSchema = t.Record(
  t.String(),
  RuntimeEnvironmentSecretsValueSchema,
)

export const CodeConfigurationValuesSchema = t.Object(
  {
    Runtime: t.Intersect([RuntimeSchema, t.Unknown()]),
    BuildCommand: t.Optional(t.Intersect([BuildCommandSchema, t.Unknown()])),
    StartCommand: t.Optional(t.Intersect([StartCommandSchema, t.Unknown()])),
    Port: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    RuntimeEnvironmentVariables: t.Optional(
      t.Intersect([RuntimeEnvironmentVariablesSchema, t.Unknown()]),
    ),
    RuntimeEnvironmentSecrets: t.Optional(
      t.Intersect([RuntimeEnvironmentSecretsSchema, t.Unknown()]),
    ),
  },
  {
    description:
      "Describes the basic configuration needed for building and running an App Runner service. This type doesn't support the full set of possible configuration options. Fur full configuration capabilities, use a <code>apprunner.yaml</code> file in the source code repository.",
  },
)

export const CodeConfigurationSchema = t.Object(
  {
    ConfigurationSource: t.Intersect([ConfigurationSourceSchema, t.Unknown()]),
    CodeConfigurationValues: t.Optional(t.Intersect([CodeConfigurationValuesSchema, t.Unknown()])),
  },
  {
    description:
      'Describes the configuration that App Runner uses to build and run an App Runner service from a source code repository.',
  },
)

export const CodeRepositorySchema = t.Object(
  {
    RepositoryUrl: t.Intersect([StringSchema, t.Unknown()]),
    SourceCodeVersion: t.Intersect([SourceCodeVersionSchema, t.Unknown()]),
    CodeConfiguration: t.Optional(t.Intersect([CodeConfigurationSchema, t.Unknown()])),
  },
  { description: 'Describes a source code repository.' },
)

export const ImageIdentifierSchema = t.String({
  pattern:
    '([0-9]{12}.dkr.ecr.[a-z\\-]+-[0-9]{1}.amazonaws.com\\/((?:[a-z0-9]+(?:[._-][a-z0-9]+)*\\/)*[a-z0-9]+(?:[._-][a-z0-9]+)*)(:([\\w\\d+\\-=._:\\/@])+|@([\\w\\d\\:]+))?)|(^public\\.ecr\\.aws\\/.+\\/((?:[a-z0-9]+(?:[._-][a-z0-9]+)*\\/)*[a-z0-9]+(?:[._-][a-z0-9]+)*)(:([\\w\\d+\\-=._:\\/@])+|@([\\w\\d\\:]+))?)',
  minLength: 1,
  maxLength: 1024,
})

export const ImageConfigurationSchema = t.Object(
  {
    RuntimeEnvironmentVariables: t.Optional(
      t.Intersect([RuntimeEnvironmentVariablesSchema, t.Unknown()]),
    ),
    StartCommand: t.Optional(t.Intersect([StartCommandSchema, t.Unknown()])),
    Port: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    RuntimeEnvironmentSecrets: t.Optional(
      t.Intersect([RuntimeEnvironmentSecretsSchema, t.Unknown()]),
    ),
  },
  {
    description:
      'Describes the configuration that App Runner uses to run an App Runner service using an image pulled from a source image repository.',
  },
)

export const ImageRepositoryTypeSchema = t.UnionEnum(['ECR', 'ECR_PUBLIC'], { default: undefined })

export const ImageRepositorySchema = t.Object(
  {
    ImageIdentifier: t.Intersect([ImageIdentifierSchema, t.Unknown()]),
    ImageConfiguration: t.Optional(t.Intersect([ImageConfigurationSchema, t.Unknown()])),
    ImageRepositoryType: t.Intersect([ImageRepositoryTypeSchema, t.Unknown()]),
  },
  { description: 'Describes a source image repository.' },
)

export const RoleArnSchema = t.String({
  pattern:
    'arn:(aws|aws-us-gov|aws-cn|aws-iso|aws-iso-b):iam::[0-9]{12}:(role|role\\/service-role)\\/[\\w+=,.@\\-/]{1,1000}',
  minLength: 29,
  maxLength: 1024,
})

export const AuthenticationConfigurationSchema = t.Object(
  {
    ConnectionArn: t.Optional(t.Intersect([AppRunnerResourceArnSchema, t.Unknown()])),
    AccessRoleArn: t.Optional(t.Intersect([RoleArnSchema, t.Unknown()])),
  },
  {
    description:
      'Describes resources needed to authenticate access to some source repositories. The specific resource depends on the repository provider.',
  },
)

export const SourceConfigurationSchema = t.Object(
  {
    CodeRepository: t.Optional(t.Intersect([CodeRepositorySchema, t.Unknown()])),
    ImageRepository: t.Optional(t.Intersect([ImageRepositorySchema, t.Unknown()])),
    AutoDeploymentsEnabled: t.Optional(t.Intersect([NullableBooleanSchema, t.Unknown()])),
    AuthenticationConfiguration: t.Optional(
      t.Intersect([AuthenticationConfigurationSchema, t.Unknown()]),
    ),
  },
  {
    description:
      'Describes the source deployed to an App Runner service. It can be a code or an image repository.',
  },
)

export const CpuSchema = t.String({
  pattern: '256|512|1024|2048|4096|(0.25|0.5|1|2|4) vCPU',
  minLength: 3,
  maxLength: 9,
})

export const MemorySchema = t.String({
  pattern: '512|1024|2048|3072|4096|6144|8192|10240|12288|(0.5|1|2|3|4|6|8|10|12) GB',
  minLength: 3,
  maxLength: 6,
})

export const InstanceConfigurationSchema = t.Object(
  {
    Cpu: t.Optional(t.Intersect([CpuSchema, t.Unknown()])),
    Memory: t.Optional(t.Intersect([MemorySchema, t.Unknown()])),
    InstanceRoleArn: t.Optional(t.Intersect([RoleArnSchema, t.Unknown()])),
  },
  {
    description:
      'Describes the runtime configuration of an App Runner service instance (scaling unit).',
  },
)

export const KmsKeyArnSchema = t.String({
  pattern:
    'arn:aws(-[\\w]+)*:kms:[a-z\\-]+-[0-9]{1}:[0-9]{12}:key\\/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}',
  minLength: 0,
  maxLength: 256,
})

export const EncryptionConfigurationSchema = t.Object(
  { KmsKey: t.Intersect([KmsKeyArnSchema, t.Unknown()]) },
  {
    description:
      'Describes a custom encryption key that App Runner uses to encrypt copies of the source repository and service logs.',
  },
)

export const HealthCheckProtocolSchema = t.UnionEnum(['TCP', 'HTTP'], { default: undefined })

export const HealthCheckPathSchema = t.String({ minLength: 1 })

export const HealthCheckIntervalSchema = t.Integer({ minimum: 1, maximum: 20 })

export const HealthCheckTimeoutSchema = t.Integer({ minimum: 1, maximum: 20 })

export const HealthCheckHealthyThresholdSchema = t.Integer({ minimum: 1, maximum: 20 })

export const HealthCheckUnhealthyThresholdSchema = t.Integer({ minimum: 1, maximum: 20 })

export const HealthCheckConfigurationSchema = t.Object(
  {
    Protocol: t.Optional(t.Intersect([HealthCheckProtocolSchema, t.Unknown()])),
    Path: t.Optional(t.Intersect([HealthCheckPathSchema, t.Unknown()])),
    Interval: t.Optional(t.Intersect([HealthCheckIntervalSchema, t.Unknown()])),
    Timeout: t.Optional(t.Intersect([HealthCheckTimeoutSchema, t.Unknown()])),
    HealthyThreshold: t.Optional(t.Intersect([HealthCheckHealthyThresholdSchema, t.Unknown()])),
    UnhealthyThreshold: t.Optional(t.Intersect([HealthCheckUnhealthyThresholdSchema, t.Unknown()])),
  },
  {
    description:
      'Describes the settings for the health check that App Runner performs to monitor the health of a service.',
  },
)

export const AutoScalingConfigurationSummarySchema = t.Object(
  {
    AutoScalingConfigurationArn: t.Optional(t.Intersect([AppRunnerResourceArnSchema, t.Unknown()])),
    AutoScalingConfigurationName: t.Optional(
      t.Intersect([AutoScalingConfigurationNameSchema, t.Unknown()]),
    ),
    AutoScalingConfigurationRevision: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
  },
  {
    description:
      "<p>Provides summary information about an App Runner automatic scaling configuration resource.</p> <p>This type contains limited information about an auto scaling configuration. It includes only identification information, without configuration details. It's returned by the <a>ListAutoScalingConfigurations</a> action. Complete configuration information is returned by the <a>CreateAutoScalingConfiguration</a>, <a>DescribeAutoScalingConfiguration</a>, and <a>DeleteAutoScalingConfiguration</a> actions using the <a>AutoScalingConfiguration</a> type.</p>",
  },
)

export const EgressTypeSchema = t.UnionEnum(['DEFAULT', 'VPC'], { default: undefined })

export const EgressConfigurationSchema = t.Object(
  {
    EgressType: t.Optional(t.Intersect([EgressTypeSchema, t.Unknown()])),
    VpcConnectorArn: t.Optional(t.Intersect([AppRunnerResourceArnSchema, t.Unknown()])),
  },
  {
    description:
      'Describes configuration settings related to outbound network traffic of an App Runner service.',
  },
)

export const IngressConfigurationSchema = t.Object(
  { IsPubliclyAccessible: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])) },
  { description: 'Network configuration settings for inbound network traffic.' },
)

export const NetworkConfigurationSchema = t.Object(
  {
    EgressConfiguration: t.Optional(t.Intersect([EgressConfigurationSchema, t.Unknown()])),
    IngressConfiguration: t.Optional(t.Intersect([IngressConfigurationSchema, t.Unknown()])),
  },
  {
    description:
      'Describes configuration settings related to network traffic of an App Runner service. Consists of embedded objects for each configurable network feature.',
  },
)

export const ServiceObservabilityConfigurationSchema = t.Object(
  {
    ObservabilityEnabled: t.Intersect([BooleanSchema, t.Unknown()]),
    ObservabilityConfigurationArn: t.Optional(
      t.Intersect([AppRunnerResourceArnSchema, t.Unknown()]),
    ),
  },
  {
    description:
      "Describes the observability configuration of an App Runner service. These are additional observability features, like tracing, that you choose to enable. They're configured in a separate resource that you associate with your service.",
  },
)

export const ServiceSchema = t.Object(
  {
    ServiceName: t.Intersect([ServiceNameSchema, t.Unknown()]),
    ServiceId: t.Intersect([ServiceIdSchema, t.Unknown()]),
    ServiceArn: t.Intersect([AppRunnerResourceArnSchema, t.Unknown()]),
    ServiceUrl: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    CreatedAt: t.Intersect([TimestampSchema, t.Unknown()]),
    UpdatedAt: t.Intersect([TimestampSchema, t.Unknown()]),
    DeletedAt: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    Status: t.Intersect([ServiceStatusSchema, t.Unknown()]),
    SourceConfiguration: t.Intersect([SourceConfigurationSchema, t.Unknown()]),
    InstanceConfiguration: t.Intersect([InstanceConfigurationSchema, t.Unknown()]),
    EncryptionConfiguration: t.Optional(t.Intersect([EncryptionConfigurationSchema, t.Unknown()])),
    HealthCheckConfiguration: t.Optional(
      t.Intersect([HealthCheckConfigurationSchema, t.Unknown()]),
    ),
    AutoScalingConfigurationSummary: t.Intersect([
      AutoScalingConfigurationSummarySchema,
      t.Unknown(),
    ]),
    NetworkConfiguration: t.Intersect([NetworkConfigurationSchema, t.Unknown()]),
    ObservabilityConfiguration: t.Optional(
      t.Intersect([ServiceObservabilityConfigurationSchema, t.Unknown()]),
    ),
  },
  {
    description:
      '<p>Describes an App Runner service. It can describe a service in any state, including deleted services.</p> <p>This type contains the full information about a service, including configuration details. It\'s returned by the <a href="https://docs.aws.amazon.com/apprunner/latest/api/API_CreateService.html">CreateService</a>, <a href="https://docs.aws.amazon.com/apprunner/latest/api/API_DescribeService.html">DescribeService</a>, and <a href="https://docs.aws.amazon.com/apprunner/latest/api/API_DeleteService.html">DeleteService</a> actions. A subset of this information is returned by the <a href="https://docs.aws.amazon.com/apprunner/latest/api/API_ListServices.html">ListServices</a> action using the <a href="https://docs.aws.amazon.com/apprunner/latest/api/API_ServiceSummary.html">ServiceSummary</a> type.</p>',
  },
)

export const UUIDSchema = t.String({
  pattern:
    '[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-5][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}',
  minLength: 36,
  maxLength: 36,
})

export const CreateServiceResponseSchema = t.Object({
  Service: t.Intersect([ServiceSchema, t.Unknown()]),
  OperationId: t.Intersect([UUIDSchema, t.Unknown()]),
})

export const CreateServiceRequestSchema = t.Object(
  {
    ServiceName: t.Intersect([ServiceNameSchema, t.Unknown()]),
    SourceConfiguration: t.Intersect([SourceConfigurationSchema, t.Unknown()]),
    InstanceConfiguration: t.Optional(t.Intersect([InstanceConfigurationSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
    EncryptionConfiguration: t.Optional(t.Intersect([EncryptionConfigurationSchema, t.Unknown()])),
    HealthCheckConfiguration: t.Optional(
      t.Intersect([HealthCheckConfigurationSchema, t.Unknown()]),
    ),
    AutoScalingConfigurationArn: t.Optional(t.Intersect([AppRunnerResourceArnSchema, t.Unknown()])),
    NetworkConfiguration: t.Optional(t.Intersect([NetworkConfigurationSchema, t.Unknown()])),
    ObservabilityConfiguration: t.Optional(
      t.Intersect([ServiceObservabilityConfigurationSchema, t.Unknown()]),
    ),
  },
  { title: 'CreateServiceRequest' },
)

export const VpcConnectorNameSchema = t.String({
  pattern: '[A-Za-z0-9][A-Za-z0-9\\-_]{3,39}',
  minLength: 4,
  maxLength: 40,
})

export const StringListSchema = t.Array(StringSchema)

export const VpcConnectorStatusSchema = t.UnionEnum(['ACTIVE', 'INACTIVE'], { default: undefined })

export const VpcConnectorSchema = t.Object(
  {
    VpcConnectorName: t.Optional(t.Intersect([VpcConnectorNameSchema, t.Unknown()])),
    VpcConnectorArn: t.Optional(t.Intersect([AppRunnerResourceArnSchema, t.Unknown()])),
    VpcConnectorRevision: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    Subnets: t.Optional(t.Intersect([StringListSchema, t.Unknown()])),
    SecurityGroups: t.Optional(t.Intersect([StringListSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([VpcConnectorStatusSchema, t.Unknown()])),
    CreatedAt: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    DeletedAt: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Describes an App Runner VPC connector resource. A VPC connector describes the Amazon Virtual Private Cloud (Amazon VPC) that an App Runner service is associated with, and the subnets and security group that are used.</p> <p>Multiple revisions of a connector might have the same <code>Name</code> and different <code>Revision</code> values.</p> <note> <p>At this time, App Runner supports only one revision per name.</p> </note>',
  },
)

export const CreateVpcConnectorResponseSchema = t.Object({
  VpcConnector: t.Intersect([VpcConnectorSchema, t.Unknown()]),
})

export const CreateVpcConnectorRequestSchema = t.Object(
  {
    VpcConnectorName: t.Intersect([VpcConnectorNameSchema, t.Unknown()]),
    Subnets: t.Intersect([StringListSchema, t.Unknown()]),
    SecurityGroups: t.Optional(t.Intersect([StringListSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { title: 'CreateVpcConnectorRequest' },
)

export const VpcIngressConnectionNameSchema = t.String({
  pattern: '[A-Za-z0-9][A-Za-z0-9\\-_]{3,39}',
  minLength: 4,
  maxLength: 40,
})

export const VpcIngressConnectionStatusSchema = t.UnionEnum(
  [
    'AVAILABLE',
    'PENDING_CREATION',
    'PENDING_UPDATE',
    'PENDING_DELETION',
    'FAILED_CREATION',
    'FAILED_UPDATE',
    'FAILED_DELETION',
    'DELETED',
  ],
  { default: undefined },
)

export const CustomerAccountIdSchema = t.String({
  pattern: '[0-9]{12}',
  minLength: 12,
  maxLength: 12,
})

export const IngressVpcConfigurationSchema = t.Object(
  {
    VpcId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    VpcEndpointId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      'The configuration of your VPC and the associated VPC endpoint. The VPC endpoint is an Amazon Web Services PrivateLink resource that allows access to your App Runner services from within an Amazon VPC.',
  },
)

export const VpcIngressConnectionSchema = t.Object(
  {
    VpcIngressConnectionArn: t.Optional(t.Intersect([AppRunnerResourceArnSchema, t.Unknown()])),
    VpcIngressConnectionName: t.Optional(
      t.Intersect([VpcIngressConnectionNameSchema, t.Unknown()]),
    ),
    ServiceArn: t.Optional(t.Intersect([AppRunnerResourceArnSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([VpcIngressConnectionStatusSchema, t.Unknown()])),
    AccountId: t.Optional(t.Intersect([CustomerAccountIdSchema, t.Unknown()])),
    DomainName: t.Optional(t.Intersect([DomainNameSchema, t.Unknown()])),
    IngressVpcConfiguration: t.Optional(t.Intersect([IngressVpcConfigurationSchema, t.Unknown()])),
    CreatedAt: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    DeletedAt: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  },
  {
    description:
      'The App Runner resource that specifies an App Runner endpoint for incoming traffic. It establishes a connection between a VPC interface endpoint and a App Runner service, to make your App Runner service accessible from only within an Amazon VPC.',
  },
)

export const CreateVpcIngressConnectionResponseSchema = t.Object({
  VpcIngressConnection: t.Intersect([VpcIngressConnectionSchema, t.Unknown()]),
})

export const CreateVpcIngressConnectionRequestSchema = t.Object(
  {
    ServiceArn: t.Intersect([AppRunnerResourceArnSchema, t.Unknown()]),
    VpcIngressConnectionName: t.Intersect([VpcIngressConnectionNameSchema, t.Unknown()]),
    IngressVpcConfiguration: t.Intersect([IngressVpcConfigurationSchema, t.Unknown()]),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { title: 'CreateVpcIngressConnectionRequest' },
)

export const DeleteAutoScalingConfigurationResponseSchema = t.Object({
  AutoScalingConfiguration: t.Intersect([AutoScalingConfigurationSchema, t.Unknown()]),
})

export const DeleteAutoScalingConfigurationRequestSchema = t.Object(
  { AutoScalingConfigurationArn: t.Intersect([AppRunnerResourceArnSchema, t.Unknown()]) },
  { title: 'DeleteAutoScalingConfigurationRequest' },
)

export const ResourceNotFoundExceptionSchema = t.Unknown()

export const DeleteConnectionResponseSchema = t.Object({
  Connection: t.Optional(t.Intersect([ConnectionSchema, t.Unknown()])),
})

export const DeleteConnectionRequestSchema = t.Object(
  { ConnectionArn: t.Intersect([AppRunnerResourceArnSchema, t.Unknown()]) },
  { title: 'DeleteConnectionRequest' },
)

export const DeleteObservabilityConfigurationResponseSchema = t.Object({
  ObservabilityConfiguration: t.Intersect([ObservabilityConfigurationSchema, t.Unknown()]),
})

export const DeleteObservabilityConfigurationRequestSchema = t.Object(
  { ObservabilityConfigurationArn: t.Intersect([AppRunnerResourceArnSchema, t.Unknown()]) },
  { title: 'DeleteObservabilityConfigurationRequest' },
)

export const DeleteServiceResponseSchema = t.Object({
  Service: t.Intersect([ServiceSchema, t.Unknown()]),
  OperationId: t.Intersect([UUIDSchema, t.Unknown()]),
})

export const DeleteServiceRequestSchema = t.Object(
  { ServiceArn: t.Intersect([AppRunnerResourceArnSchema, t.Unknown()]) },
  { title: 'DeleteServiceRequest' },
)

export const DeleteVpcConnectorResponseSchema = t.Object({
  VpcConnector: t.Intersect([VpcConnectorSchema, t.Unknown()]),
})

export const DeleteVpcConnectorRequestSchema = t.Object(
  { VpcConnectorArn: t.Intersect([AppRunnerResourceArnSchema, t.Unknown()]) },
  { title: 'DeleteVpcConnectorRequest' },
)

export const DeleteVpcIngressConnectionResponseSchema = t.Object({
  VpcIngressConnection: t.Intersect([VpcIngressConnectionSchema, t.Unknown()]),
})

export const DeleteVpcIngressConnectionRequestSchema = t.Object(
  { VpcIngressConnectionArn: t.Intersect([AppRunnerResourceArnSchema, t.Unknown()]) },
  { title: 'DeleteVpcIngressConnectionRequest' },
)

export const DescribeAutoScalingConfigurationResponseSchema = t.Object({
  AutoScalingConfiguration: t.Intersect([AutoScalingConfigurationSchema, t.Unknown()]),
})

export const DescribeAutoScalingConfigurationRequestSchema = t.Object(
  { AutoScalingConfigurationArn: t.Intersect([AppRunnerResourceArnSchema, t.Unknown()]) },
  { title: 'DescribeAutoScalingConfigurationRequest' },
)

export const CustomDomainListSchema = t.Array(CustomDomainSchema)

export const DescribeCustomDomainsResponseSchema = t.Object({
  DNSTarget: t.Intersect([StringSchema, t.Unknown()]),
  ServiceArn: t.Intersect([AppRunnerResourceArnSchema, t.Unknown()]),
  CustomDomains: t.Intersect([CustomDomainListSchema, t.Unknown()]),
  VpcDNSTargets: t.Intersect([VpcDNSTargetListSchema, t.Unknown()]),
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const DescribeCustomDomainsMaxResultsSchema = t.Integer({ minimum: 1, maximum: 5 })

export const DescribeCustomDomainsRequestSchema = t.Object(
  {
    ServiceArn: t.Intersect([AppRunnerResourceArnSchema, t.Unknown()]),
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([DescribeCustomDomainsMaxResultsSchema, t.Unknown()])),
  },
  { title: 'DescribeCustomDomainsRequest' },
)

export const DescribeObservabilityConfigurationResponseSchema = t.Object({
  ObservabilityConfiguration: t.Intersect([ObservabilityConfigurationSchema, t.Unknown()]),
})

export const DescribeObservabilityConfigurationRequestSchema = t.Object(
  { ObservabilityConfigurationArn: t.Intersect([AppRunnerResourceArnSchema, t.Unknown()]) },
  { title: 'DescribeObservabilityConfigurationRequest' },
)

export const DescribeServiceResponseSchema = t.Object({
  Service: t.Intersect([ServiceSchema, t.Unknown()]),
})

export const DescribeServiceRequestSchema = t.Object(
  { ServiceArn: t.Intersect([AppRunnerResourceArnSchema, t.Unknown()]) },
  { title: 'DescribeServiceRequest' },
)

export const DescribeVpcConnectorResponseSchema = t.Object({
  VpcConnector: t.Intersect([VpcConnectorSchema, t.Unknown()]),
})

export const DescribeVpcConnectorRequestSchema = t.Object(
  { VpcConnectorArn: t.Intersect([AppRunnerResourceArnSchema, t.Unknown()]) },
  { title: 'DescribeVpcConnectorRequest' },
)

export const DescribeVpcIngressConnectionResponseSchema = t.Object({
  VpcIngressConnection: t.Intersect([VpcIngressConnectionSchema, t.Unknown()]),
})

export const DescribeVpcIngressConnectionRequestSchema = t.Object(
  { VpcIngressConnectionArn: t.Intersect([AppRunnerResourceArnSchema, t.Unknown()]) },
  { title: 'DescribeVpcIngressConnectionRequest' },
)

export const DisassociateCustomDomainResponseSchema = t.Object({
  DNSTarget: t.Intersect([StringSchema, t.Unknown()]),
  ServiceArn: t.Intersect([AppRunnerResourceArnSchema, t.Unknown()]),
  CustomDomain: t.Intersect([CustomDomainSchema, t.Unknown()]),
  VpcDNSTargets: t.Intersect([VpcDNSTargetListSchema, t.Unknown()]),
})

export const DisassociateCustomDomainRequestSchema = t.Object(
  {
    ServiceArn: t.Intersect([AppRunnerResourceArnSchema, t.Unknown()]),
    DomainName: t.Intersect([DomainNameSchema, t.Unknown()]),
  },
  { title: 'DisassociateCustomDomainRequest' },
)

export const AutoScalingConfigurationSummaryListSchema = t.Array(
  AutoScalingConfigurationSummarySchema,
)

export const NextTokenSchema = t.String({ pattern: '.*', minLength: 1, maxLength: 1024 })

export const ListAutoScalingConfigurationsResponseSchema = t.Object({
  AutoScalingConfigurationSummaryList: t.Intersect([
    AutoScalingConfigurationSummaryListSchema,
    t.Unknown(),
  ]),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const MaxResultsSchema = t.Integer({ minimum: 1, maximum: 100 })

export const ListAutoScalingConfigurationsRequestSchema = t.Object(
  {
    AutoScalingConfigurationName: t.Optional(
      t.Intersect([AutoScalingConfigurationNameSchema, t.Unknown()]),
    ),
    LatestOnly: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  { title: 'ListAutoScalingConfigurationsRequest' },
)

export const ConnectionSummarySchema = t.Object(
  {
    ConnectionName: t.Optional(t.Intersect([ConnectionNameSchema, t.Unknown()])),
    ConnectionArn: t.Optional(t.Intersect([AppRunnerResourceArnSchema, t.Unknown()])),
    ProviderType: t.Optional(t.Intersect([ProviderTypeSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([ConnectionStatusSchema, t.Unknown()])),
    CreatedAt: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  },
  { description: 'Provides summary information about an App Runner connection resource.' },
)

export const ConnectionSummaryListSchema = t.Array(ConnectionSummarySchema)

export const ListConnectionsResponseSchema = t.Object({
  ConnectionSummaryList: t.Intersect([ConnectionSummaryListSchema, t.Unknown()]),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const ListConnectionsRequestSchema = t.Object(
  {
    ConnectionName: t.Optional(t.Intersect([ConnectionNameSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  { title: 'ListConnectionsRequest' },
)

export const ObservabilityConfigurationSummarySchema = t.Object(
  {
    ObservabilityConfigurationArn: t.Optional(
      t.Intersect([AppRunnerResourceArnSchema, t.Unknown()]),
    ),
    ObservabilityConfigurationName: t.Optional(
      t.Intersect([ObservabilityConfigurationNameSchema, t.Unknown()]),
    ),
    ObservabilityConfigurationRevision: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
  },
  {
    description:
      "<p>Provides summary information about an App Runner observability configuration resource.</p> <p>This type contains limited information about an observability configuration. It includes only identification information, without configuration details. It's returned by the <a>ListObservabilityConfigurations</a> action. Complete configuration information is returned by the <a>CreateObservabilityConfiguration</a>, <a>DescribeObservabilityConfiguration</a>, and <a>DeleteObservabilityConfiguration</a> actions using the <a>ObservabilityConfiguration</a> type.</p>",
  },
)

export const ObservabilityConfigurationSummaryListSchema = t.Array(
  ObservabilityConfigurationSummarySchema,
)

export const ListObservabilityConfigurationsResponseSchema = t.Object({
  ObservabilityConfigurationSummaryList: t.Intersect([
    ObservabilityConfigurationSummaryListSchema,
    t.Unknown(),
  ]),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const ListObservabilityConfigurationsRequestSchema = t.Object(
  {
    ObservabilityConfigurationName: t.Optional(
      t.Intersect([ObservabilityConfigurationNameSchema, t.Unknown()]),
    ),
    LatestOnly: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  { title: 'ListObservabilityConfigurationsRequest' },
)

export const OperationTypeSchema = t.UnionEnum(
  [
    'START_DEPLOYMENT',
    'CREATE_SERVICE',
    'PAUSE_SERVICE',
    'RESUME_SERVICE',
    'DELETE_SERVICE',
    'UPDATE_SERVICE',
  ],
  { default: undefined },
)

export const OperationStatusSchema = t.UnionEnum(
  [
    'PENDING',
    'IN_PROGRESS',
    'FAILED',
    'SUCCEEDED',
    'ROLLBACK_IN_PROGRESS',
    'ROLLBACK_FAILED',
    'ROLLBACK_SUCCEEDED',
  ],
  { default: undefined },
)

export const OperationSummarySchema = t.Object(
  {
    Id: t.Optional(t.Intersect([UUIDSchema, t.Unknown()])),
    Type: t.Optional(t.Intersect([OperationTypeSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([OperationStatusSchema, t.Unknown()])),
    TargetArn: t.Optional(t.Intersect([AppRunnerResourceArnSchema, t.Unknown()])),
    StartedAt: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    EndedAt: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    UpdatedAt: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  },
  {
    description:
      'Provides summary information for an operation that occurred on an App Runner service.',
  },
)

export const OperationSummaryListSchema = t.Array(OperationSummarySchema)

export const ListOperationsResponseSchema = t.Object({
  OperationSummaryList: t.Optional(t.Intersect([OperationSummaryListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const ListOperationsMaxResultsSchema = t.Integer({ minimum: 1, maximum: 20 })

export const ListOperationsRequestSchema = t.Object(
  {
    ServiceArn: t.Intersect([AppRunnerResourceArnSchema, t.Unknown()]),
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([ListOperationsMaxResultsSchema, t.Unknown()])),
  },
  { title: 'ListOperationsRequest' },
)

export const ServiceSummarySchema = t.Object(
  {
    ServiceName: t.Optional(t.Intersect([ServiceNameSchema, t.Unknown()])),
    ServiceId: t.Optional(t.Intersect([ServiceIdSchema, t.Unknown()])),
    ServiceArn: t.Optional(t.Intersect([AppRunnerResourceArnSchema, t.Unknown()])),
    ServiceUrl: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    CreatedAt: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    UpdatedAt: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([ServiceStatusSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Provides summary information for an App Runner service.</p> <p>This type contains limited information about a service. It doesn\'t include configuration details. It\'s returned by the <a href="https://docs.aws.amazon.com/apprunner/latest/api/API_ListServices.html">ListServices</a> action. Complete service information is returned by the <a href="https://docs.aws.amazon.com/apprunner/latest/api/API_CreateService.html">CreateService</a>, <a href="https://docs.aws.amazon.com/apprunner/latest/api/API_DescribeService.html">DescribeService</a>, and <a href="https://docs.aws.amazon.com/apprunner/latest/api/API_DeleteService.html">DeleteService</a> actions using the <a href="https://docs.aws.amazon.com/apprunner/latest/api/API_Service.html">Service</a> type.</p>',
  },
)

export const ServiceSummaryListSchema = t.Array(ServiceSummarySchema)

export const ListServicesResponseSchema = t.Object({
  ServiceSummaryList: t.Intersect([ServiceSummaryListSchema, t.Unknown()]),
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const ServiceMaxResultsSchema = t.Integer({ minimum: 1, maximum: 20 })

export const ListServicesRequestSchema = t.Object(
  {
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([ServiceMaxResultsSchema, t.Unknown()])),
  },
  { title: 'ListServicesRequest' },
)

export const ListTagsForResourceResponseSchema = t.Object({
  Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
})

export const ListTagsForResourceRequestSchema = t.Object(
  { ResourceArn: t.Intersect([AppRunnerResourceArnSchema, t.Unknown()]) },
  { title: 'ListTagsForResourceRequest' },
)

export const VpcConnectorsSchema = t.Array(VpcConnectorSchema)

export const ListVpcConnectorsResponseSchema = t.Object({
  VpcConnectors: t.Intersect([VpcConnectorsSchema, t.Unknown()]),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const ListVpcConnectorsRequestSchema = t.Object(
  {
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  { title: 'ListVpcConnectorsRequest' },
)

export const VpcIngressConnectionSummarySchema = t.Object(
  {
    VpcIngressConnectionArn: t.Optional(t.Intersect([AppRunnerResourceArnSchema, t.Unknown()])),
    ServiceArn: t.Optional(t.Intersect([AppRunnerResourceArnSchema, t.Unknown()])),
  },
  {
    description:
      'Provides summary information about an VPC Ingress Connection, which includes its VPC Ingress Connection ARN and its associated Service ARN.',
  },
)

export const VpcIngressConnectionSummaryListSchema = t.Array(VpcIngressConnectionSummarySchema)

export const ListVpcIngressConnectionsResponseSchema = t.Object({
  VpcIngressConnectionSummaryList: t.Intersect([
    VpcIngressConnectionSummaryListSchema,
    t.Unknown(),
  ]),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const ListVpcIngressConnectionsFilterSchema = t.Object(
  {
    ServiceArn: t.Optional(t.Intersect([AppRunnerResourceArnSchema, t.Unknown()])),
    VpcEndpointId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      'Returns a list of VPC Ingress Connections based on the filter provided. It can return either <code>ServiceArn</code> or <code>VpcEndpointId</code>, or both.',
  },
)

export const ListVpcIngressConnectionsRequestSchema = t.Object(
  {
    Filter: t.Optional(t.Intersect([ListVpcIngressConnectionsFilterSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  { title: 'ListVpcIngressConnectionsRequest' },
)

export const PauseServiceResponseSchema = t.Object({
  Service: t.Intersect([ServiceSchema, t.Unknown()]),
  OperationId: t.Optional(t.Intersect([UUIDSchema, t.Unknown()])),
})

export const PauseServiceRequestSchema = t.Object(
  { ServiceArn: t.Intersect([AppRunnerResourceArnSchema, t.Unknown()]) },
  { title: 'PauseServiceRequest' },
)

export const ResumeServiceResponseSchema = t.Object({
  Service: t.Intersect([ServiceSchema, t.Unknown()]),
  OperationId: t.Optional(t.Intersect([UUIDSchema, t.Unknown()])),
})

export const ResumeServiceRequestSchema = t.Object(
  { ServiceArn: t.Intersect([AppRunnerResourceArnSchema, t.Unknown()]) },
  { title: 'ResumeServiceRequest' },
)

export const StartDeploymentResponseSchema = t.Object({
  OperationId: t.Intersect([UUIDSchema, t.Unknown()]),
})

export const StartDeploymentRequestSchema = t.Object(
  { ServiceArn: t.Intersect([AppRunnerResourceArnSchema, t.Unknown()]) },
  { title: 'StartDeploymentRequest' },
)

export const TagResourceResponseSchema = t.Object({})

export const TagResourceRequestSchema = t.Object(
  {
    ResourceArn: t.Intersect([AppRunnerResourceArnSchema, t.Unknown()]),
    Tags: t.Intersect([TagListSchema, t.Unknown()]),
  },
  { title: 'TagResourceRequest' },
)

export const UntagResourceResponseSchema = t.Object({})

export const TagKeyListSchema = t.Array(TagKeySchema)

export const UntagResourceRequestSchema = t.Object(
  {
    ResourceArn: t.Intersect([AppRunnerResourceArnSchema, t.Unknown()]),
    TagKeys: t.Intersect([TagKeyListSchema, t.Unknown()]),
  },
  { title: 'UntagResourceRequest' },
)

export const UpdateServiceResponseSchema = t.Object({
  Service: t.Intersect([ServiceSchema, t.Unknown()]),
  OperationId: t.Intersect([UUIDSchema, t.Unknown()]),
})

export const UpdateServiceRequestSchema = t.Object(
  {
    ServiceArn: t.Intersect([AppRunnerResourceArnSchema, t.Unknown()]),
    SourceConfiguration: t.Optional(t.Intersect([SourceConfigurationSchema, t.Unknown()])),
    InstanceConfiguration: t.Optional(t.Intersect([InstanceConfigurationSchema, t.Unknown()])),
    AutoScalingConfigurationArn: t.Optional(t.Intersect([AppRunnerResourceArnSchema, t.Unknown()])),
    HealthCheckConfiguration: t.Optional(
      t.Intersect([HealthCheckConfigurationSchema, t.Unknown()]),
    ),
    NetworkConfiguration: t.Optional(t.Intersect([NetworkConfigurationSchema, t.Unknown()])),
    ObservabilityConfiguration: t.Optional(
      t.Intersect([ServiceObservabilityConfigurationSchema, t.Unknown()]),
    ),
  },
  { title: 'UpdateServiceRequest' },
)

export const UpdateVpcIngressConnectionResponseSchema = t.Object({
  VpcIngressConnection: t.Intersect([VpcIngressConnectionSchema, t.Unknown()]),
})

export const UpdateVpcIngressConnectionRequestSchema = t.Object(
  {
    VpcIngressConnectionArn: t.Intersect([AppRunnerResourceArnSchema, t.Unknown()]),
    IngressVpcConfiguration: t.Intersect([IngressVpcConfigurationSchema, t.Unknown()]),
  },
  { title: 'UpdateVpcIngressConnectionRequest' },
)

export const RuntimeEnvironmentSecretsNameSchema = t.String({ minLength: 1, maxLength: 2048 })

export const RuntimeEnvironmentVariablesKeySchema = t.String({
  pattern: '.*',
  minLength: 1,
  maxLength: 51200,
})
