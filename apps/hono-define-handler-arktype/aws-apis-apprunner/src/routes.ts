import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const StringSchema = type('string')
  .and(/.*/)
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 51200 || ctx.mustBe('at most 51200 characters'))

export type String = typeof StringSchema.infer

export const AppRunnerResourceArnSchema = type('string')
  .and(/arn:aws(-[\w]+)*:[a-z0-9-\\.]{0,63}:[a-z0-9-\\.]{0,63}:[0-9]{12}:(\w|\/|-){1,1011}/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1011 || ctx.mustBe('at most 1011 characters'))

export type AppRunnerResourceArn = typeof AppRunnerResourceArnSchema.infer

export const DomainNameSchema = type('string')
  .and(/[A-Za-z0-9*.-]{1,255}/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))

export type DomainName = typeof DomainNameSchema.infer

export const NullableBooleanSchema = type('boolean')

export type NullableBoolean = typeof NullableBooleanSchema.infer

export const CertificateValidationRecordStatusSchema = type(
  "'PENDING_VALIDATION' | 'SUCCESS' | 'FAILED'",
)

export type CertificateValidationRecordStatus = typeof CertificateValidationRecordStatusSchema.infer

export const CertificateValidationRecordSchema = type({
  'Name?': type(StringSchema).and(type('unknown').describe('The certificate CNAME record name.')),
  'Type?': type(StringSchema).and(
    type('unknown').describe('The record type, always <code>CNAME</code>.'),
  ),
  'Value?': type(StringSchema).and(type('unknown').describe('The certificate CNAME record value.')),
  'Status?': type(CertificateValidationRecordStatusSchema).and(
    type('unknown').describe(
      'The current state of the certificate CNAME record validation. It should change to <code>SUCCESS</code> after App Runner completes validation with your DNS.',
    ),
  ),
}).describe(
  'Describes a certificate CNAME record to add to your DNS. For more information, see <a href="https://docs.aws.amazon.com/apprunner/latest/api/API_AssociateCustomDomain.html">AssociateCustomDomain</a>.',
)

export type CertificateValidationRecord = typeof CertificateValidationRecordSchema.infer

export const CertificateValidationRecordListSchema = type(CertificateValidationRecordSchema).array()

export type CertificateValidationRecordList = typeof CertificateValidationRecordListSchema.infer

export const CustomDomainAssociationStatusSchema = type(
  "'CREATING' | 'CREATE_FAILED' | 'ACTIVE' | 'DELETING' | 'DELETE_FAILED' | 'PENDING_CERTIFICATE_DNS_VALIDATION' | 'BINDING_CERTIFICATE'",
)

export type CustomDomainAssociationStatus = typeof CustomDomainAssociationStatusSchema.infer

export const CustomDomainSchema = type({
  DomainName: type(DomainNameSchema).and(
    type('unknown').describe(
      'An associated custom domain endpoint. It can be a root domain (for example, <code>example.com</code>), a subdomain (for example, <code>login.example.com</code> or <code>admin.login.example.com</code>), or a wildcard (for example, <code>*.example.com</code>).',
    ),
  ),
  EnableWWWSubdomain: type(NullableBooleanSchema).and(
    type('unknown').describe(
      'When <code>true</code>, the subdomain <code>www.<i>DomainName</i> </code> is associated with the App Runner service in addition to the base domain.',
    ),
  ),
  'CertificateValidationRecords?': type(CertificateValidationRecordListSchema).and(
    type('unknown').describe(
      "A list of certificate CNAME records that's used for this domain name.",
    ),
  ),
  Status: type(CustomDomainAssociationStatusSchema).and(
    type('unknown').describe('The current state of the domain name association.'),
  ),
}).describe("Describes a custom domain that's associated with an App Runner service.")

export type CustomDomain = typeof CustomDomainSchema.infer

export const VpcDNSTargetSchema = type({
  'VpcIngressConnectionArn?': type(AppRunnerResourceArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the VPC Ingress Connection that is associated with your service.',
    ),
  ),
  'VpcId?': type(StringSchema).and(
    type('unknown').describe(
      'The ID of the Amazon VPC that is associated with the custom domain name of the target DNS.',
    ),
  ),
  'DomainName?': type(DomainNameSchema).and(
    type('unknown').describe(
      'The domain name of your target DNS that is associated with the Amazon VPC.',
    ),
  ),
}).describe('DNS Target record for a custom domain of this Amazon VPC.')

export type VpcDNSTarget = typeof VpcDNSTargetSchema.infer

export const VpcDNSTargetListSchema = type(VpcDNSTargetSchema).array()

export type VpcDNSTargetList = typeof VpcDNSTargetListSchema.infer

export const AssociateCustomDomainResponseSchema = type({
  DNSTarget: type(StringSchema).and(
    type('unknown').describe(
      'The App Runner subdomain of the App Runner service. The custom domain name is mapped to this target name.',
    ),
  ),
  ServiceArn: type(AppRunnerResourceArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the App Runner service with which a custom domain name is associated.',
    ),
  ),
  CustomDomain: type(CustomDomainSchema).and(
    type('unknown').describe("A description of the domain name that's being associated."),
  ),
  VpcDNSTargets: type(VpcDNSTargetListSchema).and(
    type('unknown').describe('DNS Target records for the custom domains of this Amazon VPC. '),
  ),
})

export type AssociateCustomDomainResponse = typeof AssociateCustomDomainResponseSchema.infer

export const AssociateCustomDomainRequestSchema = type({
  ServiceArn: type(AppRunnerResourceArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the App Runner service that you want to associate a custom domain name with.',
    ),
  ),
  DomainName: type(DomainNameSchema).and(
    type('unknown').describe(
      'A custom domain endpoint to associate. Specify a root domain (for example, <code>example.com</code>), a subdomain (for example, <code>login.example.com</code> or <code>admin.login.example.com</code>), or a wildcard (for example, <code>*.example.com</code>).',
    ),
  ),
  'EnableWWWSubdomain?': type(NullableBooleanSchema).and(
    type('unknown').describe(
      '<p>Set to <code>true</code> to associate the subdomain <code>www.<i>DomainName</i> </code> with the App Runner service in addition to the base domain.</p> <p>Default: <code>true</code> </p>',
    ),
  ),
})

export type AssociateCustomDomainRequest = typeof AssociateCustomDomainRequestSchema.infer

export const InvalidRequestExceptionSchema = type('unknown')

export type InvalidRequestException = typeof InvalidRequestExceptionSchema.infer

export const InternalServiceErrorExceptionSchema = type('unknown')

export type InternalServiceErrorException = typeof InternalServiceErrorExceptionSchema.infer

export const InvalidStateExceptionSchema = type('unknown')

export type InvalidStateException = typeof InvalidStateExceptionSchema.infer

export const AutoScalingConfigurationNameSchema = type('string')
  .and(/[A-Za-z0-9][A-Za-z0-9\-_]{3,31}/)
  .narrow((data, ctx) => [...data].length >= 4 || ctx.mustBe('at least 4 characters'))
  .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'))

export type AutoScalingConfigurationName = typeof AutoScalingConfigurationNameSchema.infer

export const IntegerSchema = type('number.integer')

export type Integer = typeof IntegerSchema.infer

export const BooleanSchema = type('boolean')

export type Boolean = typeof BooleanSchema.infer

export const AutoScalingConfigurationStatusSchema = type("'ACTIVE' | 'INACTIVE'")

export type AutoScalingConfigurationStatus = typeof AutoScalingConfigurationStatusSchema.infer

export const TimestampSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type Timestamp = typeof TimestampSchema.infer

export const AutoScalingConfigurationSchema = type({
  'AutoScalingConfigurationArn?': type(AppRunnerResourceArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of this auto scaling configuration.'),
  ),
  'AutoScalingConfigurationName?': type(AutoScalingConfigurationNameSchema).and(
    type('unknown').describe(
      'The customer-provided auto scaling configuration name. It can be used in multiple revisions of a configuration.',
    ),
  ),
  'AutoScalingConfigurationRevision?': type(IntegerSchema).and(
    type('unknown').describe(
      'The revision of this auto scaling configuration. It\'s unique among all the active configurations (<code>"Status": "ACTIVE"</code>) that share the same <code>AutoScalingConfigurationName</code>.',
    ),
  ),
  'Latest?': type(BooleanSchema).and(
    type('unknown').describe(
      "It's set to <code>true</code> for the configuration with the highest <code>Revision</code> among all configurations that share the same <code>AutoScalingConfigurationName</code>. It's set to <code>false</code> otherwise.",
    ),
  ),
  'Status?': type(AutoScalingConfigurationStatusSchema).and(
    type('unknown').describe(
      "The current state of the auto scaling configuration. If the status of a configuration revision is <code>INACTIVE</code>, it was deleted and can't be used. Inactive configuration revisions are permanently removed some time after they are deleted.",
    ),
  ),
  'MaxConcurrency?': type(IntegerSchema).and(
    type('unknown').describe(
      'The maximum number of concurrent requests that an instance processes. If the number of concurrent requests exceeds this limit, App Runner scales the service up.',
    ),
  ),
  'MinSize?': type(IntegerSchema).and(
    type('unknown').describe(
      '<p>The minimum number of instances that App Runner provisions for a service. The service always has at least <code>MinSize</code> provisioned instances. Some of them actively serve traffic. The rest of them (provisioned and inactive instances) are a cost-effective compute capacity reserve and are ready to be quickly activated. You pay for memory usage of all the provisioned instances. You pay for CPU usage of only the active subset.</p> <p>App Runner temporarily doubles the number of provisioned instances during deployments, to maintain the same capacity for both old and new code.</p>',
    ),
  ),
  'MaxSize?': type(IntegerSchema).and(
    type('unknown').describe(
      'The maximum number of instances that a service scales up to. At most <code>MaxSize</code> instances actively serve traffic for your service.',
    ),
  ),
  'CreatedAt?': type(TimestampSchema).and(
    type('unknown').describe(
      "The time when the auto scaling configuration was created. It's in Unix time stamp format.",
    ),
  ),
  'DeletedAt?': type(TimestampSchema).and(
    type('unknown').describe(
      "The time when the auto scaling configuration was deleted. It's in Unix time stamp format.",
    ),
  ),
}).describe(
  '<p>Describes an App Runner automatic scaling configuration resource.</p> <p>A higher <code>MinSize</code> increases the spread of your App Runner service over more Availability Zones in the Amazon Web Services Region. The tradeoff is a higher minimal cost.</p> <p>A lower <code>MaxSize</code> controls your cost. The tradeoff is lower responsiveness during peak demand.</p> <p>Multiple revisions of a configuration might have the same <code>AutoScalingConfigurationName</code> and different <code>AutoScalingConfigurationRevision</code> values.</p>',
)

export type AutoScalingConfiguration = typeof AutoScalingConfigurationSchema.infer

export const CreateAutoScalingConfigurationResponseSchema = type({
  AutoScalingConfiguration: type(AutoScalingConfigurationSchema).and(
    type('unknown').describe(
      "A description of the App Runner auto scaling configuration that's created by this request.",
    ),
  ),
})

export type CreateAutoScalingConfigurationResponse =
  typeof CreateAutoScalingConfigurationResponseSchema.infer

export const ASConfigMaxConcurrencySchema = type('number.integer >= 1 & number.integer <= 200')

export type ASConfigMaxConcurrency = typeof ASConfigMaxConcurrencySchema.infer

export const ASConfigMinSizeSchema = type('number.integer >= 1 & number.integer <= 25')

export type ASConfigMinSize = typeof ASConfigMinSizeSchema.infer

export const ASConfigMaxSizeSchema = type('number.integer >= 1')

export type ASConfigMaxSize = typeof ASConfigMaxSizeSchema.infer

export const TagKeySchema = type('string')
  .and(/^(?!aws:).+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type TagKey = typeof TagKeySchema.infer

export const TagValueSchema = type('string')
  .and(/.*/)
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type TagValue = typeof TagValueSchema.infer

export const TagSchema = type({
  'Key?': type(TagKeySchema).and(type('unknown').describe('The key of the tag.')),
  'Value?': type(TagValueSchema).and(type('unknown').describe('The value of the tag.')),
}).describe(
  'Describes a tag that is applied to an App Runner resource. A tag is a metadata item consisting of a key-value pair.',
)

export type Tag = typeof TagSchema.infer

export const TagListSchema = type(TagSchema).array()

export type TagList = typeof TagListSchema.infer

export const CreateAutoScalingConfigurationRequestSchema = type({
  AutoScalingConfigurationName: type(AutoScalingConfigurationNameSchema).and(
    type('unknown').describe(
      "<p>A name for the auto scaling configuration. When you use it for the first time in an Amazon Web Services Region, App Runner creates revision number <code>1</code> of this name. When you use the same name in subsequent calls, App Runner creates incremental revisions of the configuration.</p> <note> <p>The name <code>DefaultConfiguration</code> is reserved (it's the configuration that App Runner uses if you don't provide a custome one). You can't use it to create a new auto scaling configuration, and you can't create a revision of it.</p> <p>When you want to use your own auto scaling configuration for your App Runner service, <i>create a configuration with a different name</i>, and then provide it when you create or update your service.</p> </note>",
    ),
  ),
  'MaxConcurrency?': type(ASConfigMaxConcurrencySchema).and(
    type('unknown').describe(
      '<p>The maximum number of concurrent requests that you want an instance to process. If the number of concurrent requests exceeds this limit, App Runner scales up your service.</p> <p>Default: <code>100</code> </p>',
    ),
  ),
  'MinSize?': type(ASConfigMinSizeSchema).and(
    type('unknown').describe(
      '<p>The minimum number of instances that App Runner provisions for your service. The service always has at least <code>MinSize</code> provisioned instances. Some of them actively serve traffic. The rest of them (provisioned and inactive instances) are a cost-effective compute capacity reserve and are ready to be quickly activated. You pay for memory usage of all the provisioned instances. You pay for CPU usage of only the active subset.</p> <p>App Runner temporarily doubles the number of provisioned instances during deployments, to maintain the same capacity for both old and new code.</p> <p>Default: <code>1</code> </p>',
    ),
  ),
  'MaxSize?': type(ASConfigMaxSizeSchema).and(
    type('unknown').describe(
      '<p>The maximum number of instances that your service scales up to. At most <code>MaxSize</code> instances actively serve traffic for your service.</p> <p>Default: <code>25</code> </p>',
    ),
  ),
  'Tags?': type(TagListSchema).and(
    type('unknown').describe(
      'A list of metadata items that you can associate with your auto scaling configuration resource. A tag is a key-value pair.',
    ),
  ),
})

export type CreateAutoScalingConfigurationRequest =
  typeof CreateAutoScalingConfigurationRequestSchema.infer

export const ServiceQuotaExceededExceptionSchema = type('unknown')

export type ServiceQuotaExceededException = typeof ServiceQuotaExceededExceptionSchema.infer

export const ConnectionNameSchema = type('string')
  .and(/[A-Za-z0-9][A-Za-z0-9\-_]{3,31}/)
  .narrow((data, ctx) => [...data].length >= 4 || ctx.mustBe('at least 4 characters'))
  .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'))

export type ConnectionName = typeof ConnectionNameSchema.infer

export const ProviderTypeSchema = type("'GITHUB'")

export type ProviderType = typeof ProviderTypeSchema.infer

export const ConnectionStatusSchema = type(
  "'PENDING_HANDSHAKE' | 'AVAILABLE' | 'ERROR' | 'DELETED'",
)

export type ConnectionStatus = typeof ConnectionStatusSchema.infer

export const ConnectionSchema = type({
  'ConnectionName?': type(ConnectionNameSchema).and(
    type('unknown').describe('The customer-provided connection name.'),
  ),
  'ConnectionArn?': type(AppRunnerResourceArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of this connection.'),
  ),
  'ProviderType?': type(ProviderTypeSchema).and(
    type('unknown').describe('The source repository provider.'),
  ),
  'Status?': type(ConnectionStatusSchema).and(
    type('unknown').describe(
      'The current state of the App Runner connection. When the state is <code>AVAILABLE</code>, you can use the connection to create an App Runner service.',
    ),
  ),
  'CreatedAt?': type(TimestampSchema).and(
    type('unknown').describe(
      'The App Runner connection creation time, expressed as a Unix time stamp.',
    ),
  ),
}).describe('Describes an App Runner connection resource.')

export type Connection = typeof ConnectionSchema.infer

export const CreateConnectionResponseSchema = type({
  Connection: type(ConnectionSchema).and(
    type('unknown').describe(
      "A description of the App Runner connection that's created by this request.",
    ),
  ),
})

export type CreateConnectionResponse = typeof CreateConnectionResponseSchema.infer

export const CreateConnectionRequestSchema = type({
  ConnectionName: type(ConnectionNameSchema).and(
    type('unknown').describe(
      'A name for the new connection. It must be unique across all App Runner connections for the Amazon Web Services account in the Amazon Web Services Region.',
    ),
  ),
  ProviderType: type(ProviderTypeSchema).and(
    type('unknown').describe('The source repository provider.'),
  ),
  'Tags?': type(TagListSchema).and(
    type('unknown').describe(
      'A list of metadata items that you can associate with your connection resource. A tag is a key-value pair.',
    ),
  ),
})

export type CreateConnectionRequest = typeof CreateConnectionRequestSchema.infer

export const ObservabilityConfigurationNameSchema = type('string')
  .and(/[A-Za-z0-9][A-Za-z0-9\-_]{3,31}/)
  .narrow((data, ctx) => [...data].length >= 4 || ctx.mustBe('at least 4 characters'))
  .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'))

export type ObservabilityConfigurationName = typeof ObservabilityConfigurationNameSchema.infer

export const TracingVendorSchema = type("'AWSXRAY'")

export type TracingVendor = typeof TracingVendorSchema.infer

export const TraceConfigurationSchema = type({
  Vendor: type(TracingVendorSchema).and(
    type('unknown').describe('The implementation provider chosen for tracing App Runner services.'),
  ),
}).describe(
  'Describes the configuration of the tracing feature within an App Runner observability configuration.',
)

export type TraceConfiguration = typeof TraceConfigurationSchema.infer

export const ObservabilityConfigurationStatusSchema = type("'ACTIVE' | 'INACTIVE'")

export type ObservabilityConfigurationStatus = typeof ObservabilityConfigurationStatusSchema.infer

export const ObservabilityConfigurationSchema = type({
  'ObservabilityConfigurationArn?': type(AppRunnerResourceArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of this observability configuration.'),
  ),
  'ObservabilityConfigurationName?': type(ObservabilityConfigurationNameSchema).and(
    type('unknown').describe(
      'The customer-provided observability configuration name. It can be used in multiple revisions of a configuration.',
    ),
  ),
  'TraceConfiguration?': type(TraceConfigurationSchema).and(
    type('unknown').describe(
      "The configuration of the tracing feature within this observability configuration. If not specified, tracing isn't enabled.",
    ),
  ),
  'ObservabilityConfigurationRevision?': type(IntegerSchema).and(
    type('unknown').describe(
      'The revision of this observability configuration. It\'s unique among all the active configurations (<code>"Status": "ACTIVE"</code>) that share the same <code>ObservabilityConfigurationName</code>.',
    ),
  ),
  'Latest?': type(BooleanSchema).and(
    type('unknown').describe(
      "It's set to <code>true</code> for the configuration with the highest <code>Revision</code> among all configurations that share the same <code>ObservabilityConfigurationName</code>. It's set to <code>false</code> otherwise.",
    ),
  ),
  'Status?': type(ObservabilityConfigurationStatusSchema).and(
    type('unknown').describe(
      "The current state of the observability configuration. If the status of a configuration revision is <code>INACTIVE</code>, it was deleted and can't be used. Inactive configuration revisions are permanently removed some time after they are deleted.",
    ),
  ),
  'CreatedAt?': type(TimestampSchema).and(
    type('unknown').describe(
      "The time when the observability configuration was created. It's in Unix time stamp format.",
    ),
  ),
  'DeletedAt?': type(TimestampSchema).and(
    type('unknown').describe(
      "The time when the observability configuration was deleted. It's in Unix time stamp format.",
    ),
  ),
}).describe(
  "<p>Describes an App Runner observability configuration resource. Multiple revisions of a configuration have the same <code>ObservabilityConfigurationName</code> and different <code>ObservabilityConfigurationRevision</code> values.</p> <p>The resource is designed to configure multiple features (currently one feature, tracing). This type contains optional members that describe the configuration of these features (currently one member, <code>TraceConfiguration</code>). If a feature member isn't specified, the feature isn't enabled.</p>",
)

export type ObservabilityConfiguration = typeof ObservabilityConfigurationSchema.infer

export const CreateObservabilityConfigurationResponseSchema = type({
  ObservabilityConfiguration: type(ObservabilityConfigurationSchema).and(
    type('unknown').describe(
      "A description of the App Runner observability configuration that's created by this request.",
    ),
  ),
})

export type CreateObservabilityConfigurationResponse =
  typeof CreateObservabilityConfigurationResponseSchema.infer

export const CreateObservabilityConfigurationRequestSchema = type({
  ObservabilityConfigurationName: type(ObservabilityConfigurationNameSchema).and(
    type('unknown').describe(
      "<p>A name for the observability configuration. When you use it for the first time in an Amazon Web Services Region, App Runner creates revision number <code>1</code> of this name. When you use the same name in subsequent calls, App Runner creates incremental revisions of the configuration.</p> <note> <p>The name <code>DefaultConfiguration</code> is reserved. You can't use it to create a new observability configuration, and you can't create a revision of it.</p> <p>When you want to use your own observability configuration for your App Runner service, <i>create a configuration with a different name</i>, and then provide it when you create or update your service.</p> </note>",
    ),
  ),
  'TraceConfiguration?': type(TraceConfigurationSchema).and(
    type('unknown').describe(
      "The configuration of the tracing feature within this observability configuration. If you don't specify it, App Runner doesn't enable tracing.",
    ),
  ),
  'Tags?': type(TagListSchema).and(
    type('unknown').describe(
      'A list of metadata items that you can associate with your observability configuration resource. A tag is a key-value pair.',
    ),
  ),
})

export type CreateObservabilityConfigurationRequest =
  typeof CreateObservabilityConfigurationRequestSchema.infer

export const ServiceNameSchema = type('string')
  .and(/[A-Za-z0-9][A-Za-z0-9-_]{3,39}/)
  .narrow((data, ctx) => [...data].length >= 4 || ctx.mustBe('at least 4 characters'))
  .narrow((data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters'))

export type ServiceName = typeof ServiceNameSchema.infer

export const ServiceIdSchema = type('string')
  .and(/[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-5][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}/)
  .narrow((data, ctx) => [...data].length === 32 || ctx.mustBe('exactly 32 characters'))

export type ServiceId = typeof ServiceIdSchema.infer

export const ServiceStatusSchema = type(
  "'CREATE_FAILED' | 'RUNNING' | 'DELETED' | 'DELETE_FAILED' | 'PAUSED' | 'OPERATION_IN_PROGRESS'",
)

export type ServiceStatus = typeof ServiceStatusSchema.infer

export const SourceCodeVersionTypeSchema = type("'BRANCH'")

export type SourceCodeVersionType = typeof SourceCodeVersionTypeSchema.infer

export const SourceCodeVersionSchema = type({
  Type: type(SourceCodeVersionTypeSchema).and(
    type('unknown').describe(
      '<p>The type of version identifier.</p> <p>For a git-based repository, branches represent versions.</p>',
    ),
  ),
  Value: type(StringSchema).and(
    type('unknown').describe(
      '<p>A source code version.</p> <p>For a git-based repository, a branch name maps to a specific version. App Runner uses the most recent commit to the branch.</p>',
    ),
  ),
}).describe(
  'Identifies a version of code that App Runner refers to within a source code repository.',
)

export type SourceCodeVersion = typeof SourceCodeVersionSchema.infer

export const ConfigurationSourceSchema = type("'REPOSITORY' | 'API'")

export type ConfigurationSource = typeof ConfigurationSourceSchema.infer

export const RuntimeSchema = type(
  "'PYTHON_3' | 'NODEJS_12' | 'NODEJS_14' | 'CORRETTO_8' | 'CORRETTO_11' | 'NODEJS_16' | 'GO_1' | 'DOTNET_6' | 'PHP_81' | 'RUBY_31'",
)

export type Runtime = typeof RuntimeSchema.infer

export const BuildCommandSchema = type('string').and(/[^\x0a\x0d]+/)

export type BuildCommand = typeof BuildCommandSchema.infer

export const StartCommandSchema = type('string').and(/[^\x0a\x0d]+/)

export type StartCommand = typeof StartCommandSchema.infer

export const RuntimeEnvironmentVariablesValueSchema = type('string')
  .and(/.*/)
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 51200 || ctx.mustBe('at most 51200 characters'))

export type RuntimeEnvironmentVariablesValue = typeof RuntimeEnvironmentVariablesValueSchema.infer

export const RuntimeEnvironmentVariablesSchema = type({
  '[string]': RuntimeEnvironmentVariablesValueSchema,
})

export type RuntimeEnvironmentVariables = typeof RuntimeEnvironmentVariablesSchema.infer

export const RuntimeEnvironmentSecretsValueSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))

export type RuntimeEnvironmentSecretsValue = typeof RuntimeEnvironmentSecretsValueSchema.infer

export const RuntimeEnvironmentSecretsSchema = type({
  '[string]': RuntimeEnvironmentSecretsValueSchema,
})

export type RuntimeEnvironmentSecrets = typeof RuntimeEnvironmentSecretsSchema.infer

export const CodeConfigurationValuesSchema = type({
  Runtime: type(RuntimeSchema).and(
    type('unknown').describe(
      'A runtime environment type for building and running an App Runner service. It represents a programming language runtime.',
    ),
  ),
  'BuildCommand?': type(BuildCommandSchema).and(
    type('unknown').describe('The command App Runner runs to build your application.'),
  ),
  'StartCommand?': type(StartCommandSchema).and(
    type('unknown').describe('The command App Runner runs to start your application.'),
  ),
  'Port?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The port that your application listens to in the container.</p> <p>Default: <code>8080</code> </p>',
    ),
  ),
  'RuntimeEnvironmentVariables?': type(RuntimeEnvironmentVariablesSchema).and(
    type('unknown').describe(
      'The environment variables that are available to your running App Runner service. An array of key-value pairs.',
    ),
  ),
  'RuntimeEnvironmentSecrets?': type(RuntimeEnvironmentSecretsSchema).and(
    type('unknown').describe(
      "<p>An array of key-value pairs representing the secrets and parameters that get referenced to your service as an environment variable. The supported values are either the full Amazon Resource Name (ARN) of the Secrets Manager secret or the full ARN of the parameter in the Amazon Web Services Systems Manager Parameter Store.</p> <note> <ul> <li> <p> If the Amazon Web Services Systems Manager Parameter Store parameter exists in the same Amazon Web Services Region as the service that you're launching, you can use either the full ARN or name of the secret. If the parameter exists in a different Region, then the full ARN must be specified. </p> </li> <li> <p> Currently, cross account referencing of Amazon Web Services Systems Manager Parameter Store parameter is not supported. </p> </li> </ul> </note>",
    ),
  ),
}).describe(
  "Describes the basic configuration needed for building and running an App Runner service. This type doesn't support the full set of possible configuration options. Fur full configuration capabilities, use a <code>apprunner.yaml</code> file in the source code repository.",
)

export type CodeConfigurationValues = typeof CodeConfigurationValuesSchema.infer

export const CodeConfigurationSchema = type({
  ConfigurationSource: type(ConfigurationSourceSchema).and(
    type('unknown').describe(
      '<p>The source of the App Runner configuration. Values are interpreted as follows:</p> <ul> <li> <p> <code>REPOSITORY</code> – App Runner reads configuration values from the <code>apprunner.yaml</code> file in the source code repository and ignores <code>CodeConfigurationValues</code>.</p> </li> <li> <p> <code>API</code> – App Runner uses configuration values provided in <code>CodeConfigurationValues</code> and ignores the <code>apprunner.yaml</code> file in the source code repository.</p> </li> </ul>',
    ),
  ),
  'CodeConfigurationValues?': type(CodeConfigurationValuesSchema).and(
    type('unknown').describe(
      'The basic configuration for building and running the App Runner service. Use it to quickly launch an App Runner service without providing a <code>apprunner.yaml</code> file in the source code repository (or ignoring the file if it exists).',
    ),
  ),
}).describe(
  'Describes the configuration that App Runner uses to build and run an App Runner service from a source code repository.',
)

export type CodeConfiguration = typeof CodeConfigurationSchema.infer

export const CodeRepositorySchema = type({
  RepositoryUrl: type(StringSchema).and(
    type('unknown').describe('The location of the repository that contains the source code.'),
  ),
  SourceCodeVersion: type(SourceCodeVersionSchema).and(
    type('unknown').describe('The version that should be used within the source code repository.'),
  ),
  'CodeConfiguration?': type(CodeConfigurationSchema).and(
    type('unknown').describe(
      '<p>Configuration for building and running the service from a source code repository.</p> <note> <p> <code>CodeConfiguration</code> is required only for <code>CreateService</code> request.</p> </note>',
    ),
  ),
}).describe('Describes a source code repository.')

export type CodeRepository = typeof CodeRepositorySchema.infer

export const ImageIdentifierSchema = type('string')
  .and(
    /([0-9]{12}.dkr.ecr.[a-z\-]+-[0-9]{1}.amazonaws.com\/((?:[a-z0-9]+(?:[._-][a-z0-9]+)*\/)*[a-z0-9]+(?:[._-][a-z0-9]+)*)(:([\w\d+\-=._:\/@])+|@([\w\d\:]+))?)|(^public\.ecr\.aws\/.+\/((?:[a-z0-9]+(?:[._-][a-z0-9]+)*\/)*[a-z0-9]+(?:[._-][a-z0-9]+)*)(:([\w\d+\-=._:\/@])+|@([\w\d\:]+))?)/,
  )
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type ImageIdentifier = typeof ImageIdentifierSchema.infer

export const ImageConfigurationSchema = type({
  'RuntimeEnvironmentVariables?': type(RuntimeEnvironmentVariablesSchema).and(
    type('unknown').describe(
      'Environment variables that are available to your running App Runner service. An array of key-value pairs.',
    ),
  ),
  'StartCommand?': type(StartCommandSchema).and(
    type('unknown').describe(
      'An optional command that App Runner runs to start the application in the source image. If specified, this command overrides the Docker image’s default start command.',
    ),
  ),
  'Port?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The port that your application listens to in the container.</p> <p>Default: <code>8080</code> </p>',
    ),
  ),
  'RuntimeEnvironmentSecrets?': type(RuntimeEnvironmentSecretsSchema).and(
    type('unknown').describe(
      "<p>An array of key-value pairs representing the secrets and parameters that get referenced to your service as an environment variable. The supported values are either the full Amazon Resource Name (ARN) of the Secrets Manager secret or the full ARN of the parameter in the Amazon Web Services Systems Manager Parameter Store.</p> <note> <ul> <li> <p> If the Amazon Web Services Systems Manager Parameter Store parameter exists in the same Amazon Web Services Region as the service that you're launching, you can use either the full ARN or name of the secret. If the parameter exists in a different Region, then the full ARN must be specified. </p> </li> <li> <p> Currently, cross account referencing of Amazon Web Services Systems Manager Parameter Store parameter is not supported. </p> </li> </ul> </note>",
    ),
  ),
}).describe(
  'Describes the configuration that App Runner uses to run an App Runner service using an image pulled from a source image repository.',
)

export type ImageConfiguration = typeof ImageConfigurationSchema.infer

export const ImageRepositoryTypeSchema = type("'ECR' | 'ECR_PUBLIC'")

export type ImageRepositoryType = typeof ImageRepositoryTypeSchema.infer

export const ImageRepositorySchema = type({
  ImageIdentifier: type(ImageIdentifierSchema).and(
    type('unknown').describe(
      '<p>The identifier of an image.</p> <p>For an image in Amazon Elastic Container Registry (Amazon ECR), this is an image name. For the image name format, see <a href="https://docs.aws.amazon.com/AmazonECR/latest/userguide/docker-pull-ecr-image.html">Pulling an image</a> in the <i>Amazon ECR User Guide</i>.</p>',
    ),
  ),
  'ImageConfiguration?': type(ImageConfigurationSchema).and(
    type('unknown').describe('Configuration for running the identified image.'),
  ),
  ImageRepositoryType: type(ImageRepositoryTypeSchema).and(
    type('unknown').describe(
      'The type of the image repository. This reflects the repository provider and whether the repository is private or public.',
    ),
  ),
}).describe('Describes a source image repository.')

export type ImageRepository = typeof ImageRepositorySchema.infer

export const RoleArnSchema = type('string')
  .and(
    /arn:(aws|aws-us-gov|aws-cn|aws-iso|aws-iso-b):iam::[0-9]{12}:(role|role\/service-role)\/[\w+=,.@\-\/]{1,1000}/,
  )
  .narrow((data, ctx) => [...data].length >= 29 || ctx.mustBe('at least 29 characters'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type RoleArn = typeof RoleArnSchema.infer

export const AuthenticationConfigurationSchema = type({
  'ConnectionArn?': type(AppRunnerResourceArnSchema).and(
    type('unknown').describe(
      "The Amazon Resource Name (ARN) of the App Runner connection that enables the App Runner service to connect to a source repository. It's required for GitHub code repositories.",
    ),
  ),
  'AccessRoleArn?': type(RoleArnSchema).and(
    type('unknown').describe(
      "The Amazon Resource Name (ARN) of the IAM role that grants the App Runner service access to a source repository. It's required for ECR image repositories (but not for ECR Public repositories).",
    ),
  ),
}).describe(
  'Describes resources needed to authenticate access to some source repositories. The specific resource depends on the repository provider.',
)

export type AuthenticationConfiguration = typeof AuthenticationConfigurationSchema.infer

export const SourceConfigurationSchema = type({
  'CodeRepository?': type(CodeRepositorySchema).and(
    type('unknown').describe(
      '<p>The description of a source code repository.</p> <p>You must provide either this member or <code>ImageRepository</code> (but not both).</p>',
    ),
  ),
  'ImageRepository?': type(ImageRepositorySchema).and(
    type('unknown').describe(
      '<p>The description of a source image repository.</p> <p>You must provide either this member or <code>CodeRepository</code> (but not both).</p>',
    ),
  ),
  'AutoDeploymentsEnabled?': type(NullableBooleanSchema).and(
    type('unknown').describe(
      "<p>If <code>true</code>, continuous integration from the source repository is enabled for the App Runner service. Each repository change (including any source code commit or new image version) starts a deployment.</p> <p>Default: App Runner sets to <code>false</code> for a source image that uses an ECR Public repository or an ECR repository that's in an Amazon Web Services account other than the one that the service is in. App Runner sets to <code>true</code> in all other cases (which currently include a source code repository or a source image using a same-account ECR repository).</p>",
    ),
  ),
  'AuthenticationConfiguration?': type(AuthenticationConfigurationSchema).and(
    type('unknown').describe(
      'Describes the resources that are needed to authenticate access to some source repositories.',
    ),
  ),
}).describe(
  'Describes the source deployed to an App Runner service. It can be a code or an image repository.',
)

export type SourceConfiguration = typeof SourceConfigurationSchema.infer

export const CpuSchema = type('string')
  .and(/256|512|1024|2048|4096|(0.25|0.5|1|2|4) vCPU/)
  .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
  .narrow((data, ctx) => [...data].length <= 9 || ctx.mustBe('at most 9 characters'))

export type Cpu = typeof CpuSchema.infer

export const MemorySchema = type('string')
  .and(/512|1024|2048|3072|4096|6144|8192|10240|12288|(0.5|1|2|3|4|6|8|10|12) GB/)
  .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
  .narrow((data, ctx) => [...data].length <= 6 || ctx.mustBe('at most 6 characters'))

export type Memory = typeof MemorySchema.infer

export const InstanceConfigurationSchema = type({
  'Cpu?': type(CpuSchema).and(
    type('unknown').describe(
      '<p>The number of CPU units reserved for each instance of your App Runner service.</p> <p>Default: <code>1 vCPU</code> </p>',
    ),
  ),
  'Memory?': type(MemorySchema).and(
    type('unknown').describe(
      '<p>The amount of memory, in MB or GB, reserved for each instance of your App Runner service.</p> <p>Default: <code>2 GB</code> </p>',
    ),
  ),
  'InstanceRoleArn?': type(RoleArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of an IAM role that provides permissions to your App Runner service. These are permissions that your code needs when it calls any Amazon Web Services APIs.',
    ),
  ),
}).describe('Describes the runtime configuration of an App Runner service instance (scaling unit).')

export type InstanceConfiguration = typeof InstanceConfigurationSchema.infer

export const KmsKeyArnSchema = type('string')
  .and(
    /arn:aws(-[\w]+)*:kms:[a-z\-]+-[0-9]{1}:[0-9]{12}:key\/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}/,
  )
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type KmsKeyArn = typeof KmsKeyArnSchema.infer

export const EncryptionConfigurationSchema = type({
  KmsKey: type(KmsKeyArnSchema).and(
    type('unknown').describe("The ARN of the KMS key that's used for encryption."),
  ),
}).describe(
  'Describes a custom encryption key that App Runner uses to encrypt copies of the source repository and service logs.',
)

export type EncryptionConfiguration = typeof EncryptionConfigurationSchema.infer

export const HealthCheckProtocolSchema = type("'TCP' | 'HTTP'")

export type HealthCheckProtocol = typeof HealthCheckProtocolSchema.infer

export const HealthCheckPathSchema = type('string').narrow(
  (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
)

export type HealthCheckPath = typeof HealthCheckPathSchema.infer

export const HealthCheckIntervalSchema = type('number.integer >= 1 & number.integer <= 20')

export type HealthCheckInterval = typeof HealthCheckIntervalSchema.infer

export const HealthCheckTimeoutSchema = type('number.integer >= 1 & number.integer <= 20')

export type HealthCheckTimeout = typeof HealthCheckTimeoutSchema.infer

export const HealthCheckHealthyThresholdSchema = type('number.integer >= 1 & number.integer <= 20')

export type HealthCheckHealthyThreshold = typeof HealthCheckHealthyThresholdSchema.infer

export const HealthCheckUnhealthyThresholdSchema = type(
  'number.integer >= 1 & number.integer <= 20',
)

export type HealthCheckUnhealthyThreshold = typeof HealthCheckUnhealthyThresholdSchema.infer

export const HealthCheckConfigurationSchema = type({
  'Protocol?': type(HealthCheckProtocolSchema).and(
    type('unknown').describe(
      '<p>The IP protocol that App Runner uses to perform health checks for your service.</p> <p>If you set <code>Protocol</code> to <code>HTTP</code>, App Runner sends health check requests to the HTTP path specified by <code>Path</code>.</p> <p>Default: <code>TCP</code> </p>',
    ),
  ),
  'Path?': type(HealthCheckPathSchema).and(
    type('unknown').describe(
      '<p>The URL that health check requests are sent to.</p> <p> <code>Path</code> is only applicable when you set <code>Protocol</code> to <code>HTTP</code>.</p> <p>Default: <code>"/"</code> </p>',
    ),
  ),
  'Interval?': type(HealthCheckIntervalSchema).and(
    type('unknown').describe(
      '<p>The time interval, in seconds, between health checks.</p> <p>Default: <code>5</code> </p>',
    ),
  ),
  'Timeout?': type(HealthCheckTimeoutSchema).and(
    type('unknown').describe(
      '<p>The time, in seconds, to wait for a health check response before deciding it failed.</p> <p>Default: <code>2</code> </p>',
    ),
  ),
  'HealthyThreshold?': type(HealthCheckHealthyThresholdSchema).and(
    type('unknown').describe(
      '<p>The number of consecutive checks that must succeed before App Runner decides that the service is healthy.</p> <p>Default: <code>1</code> </p>',
    ),
  ),
  'UnhealthyThreshold?': type(HealthCheckUnhealthyThresholdSchema).and(
    type('unknown').describe(
      '<p>The number of consecutive checks that must fail before App Runner decides that the service is unhealthy.</p> <p>Default: <code>5</code> </p>',
    ),
  ),
}).describe(
  'Describes the settings for the health check that App Runner performs to monitor the health of a service.',
)

export type HealthCheckConfiguration = typeof HealthCheckConfigurationSchema.infer

export const AutoScalingConfigurationSummarySchema = type({
  'AutoScalingConfigurationArn?': type(AppRunnerResourceArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of this auto scaling configuration.'),
  ),
  'AutoScalingConfigurationName?': type(AutoScalingConfigurationNameSchema).and(
    type('unknown').describe(
      'The customer-provided auto scaling configuration name. It can be used in multiple revisions of a configuration.',
    ),
  ),
  'AutoScalingConfigurationRevision?': type(IntegerSchema).and(
    type('unknown').describe(
      'The revision of this auto scaling configuration. It\'s unique among all the active configurations (<code>"Status": "ACTIVE"</code>) with the same <code>AutoScalingConfigurationName</code>.',
    ),
  ),
}).describe(
  "<p>Provides summary information about an App Runner automatic scaling configuration resource.</p> <p>This type contains limited information about an auto scaling configuration. It includes only identification information, without configuration details. It's returned by the <a>ListAutoScalingConfigurations</a> action. Complete configuration information is returned by the <a>CreateAutoScalingConfiguration</a>, <a>DescribeAutoScalingConfiguration</a>, and <a>DeleteAutoScalingConfiguration</a> actions using the <a>AutoScalingConfiguration</a> type.</p>",
)

export type AutoScalingConfigurationSummary = typeof AutoScalingConfigurationSummarySchema.infer

export const EgressTypeSchema = type("'DEFAULT' | 'VPC'")

export type EgressType = typeof EgressTypeSchema.infer

export const EgressConfigurationSchema = type({
  'EgressType?': type(EgressTypeSchema).and(
    type('unknown').describe(
      '<p>The type of egress configuration.</p> <p>Set to <code>DEFAULT</code> for access to resources hosted on public networks.</p> <p>Set to <code>VPC</code> to associate your service to a custom VPC specified by <code>VpcConnectorArn</code>.</p>',
    ),
  ),
  'VpcConnectorArn?': type(AppRunnerResourceArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the App Runner VPC connector that you want to associate with your App Runner service. Only valid when <code>EgressType = VPC</code>.',
    ),
  ),
}).describe(
  'Describes configuration settings related to outbound network traffic of an App Runner service.',
)

export type EgressConfiguration = typeof EgressConfigurationSchema.infer

export const IngressConfigurationSchema = type({
  'IsPubliclyAccessible?': type(BooleanSchema).and(
    type('unknown').describe(
      'Specifies whether your App Runner service is publicly accessible. To make the service publicly accessible set it to <code>True</code>. To make the service privately accessible, from only within an Amazon VPC set it to <code>False</code>. ',
    ),
  ),
}).describe('Network configuration settings for inbound network traffic.')

export type IngressConfiguration = typeof IngressConfigurationSchema.infer

export const NetworkConfigurationSchema = type({
  'EgressConfiguration?': type(EgressConfigurationSchema).and(
    type('unknown').describe('Network configuration settings for outbound message traffic.'),
  ),
  'IngressConfiguration?': type(IngressConfigurationSchema).and(
    type('unknown').describe('Network configuration settings for inbound message traffic.'),
  ),
}).describe(
  'Describes configuration settings related to network traffic of an App Runner service. Consists of embedded objects for each configurable network feature.',
)

export type NetworkConfiguration = typeof NetworkConfigurationSchema.infer

export const ServiceObservabilityConfigurationSchema = type({
  ObservabilityEnabled: type(BooleanSchema).and(
    type('unknown').describe(
      'When <code>true</code>, an observability configuration resource is associated with the service, and an <code>ObservabilityConfigurationArn</code> is specified.',
    ),
  ),
  'ObservabilityConfigurationArn?': type(AppRunnerResourceArnSchema).and(
    type('unknown').describe(
      '<p>The Amazon Resource Name (ARN) of the observability configuration that is associated with the service. Specified only when <code>ObservabilityEnabled</code> is <code>true</code>.</p> <p>Specify an ARN with a name and a revision number to associate that revision. For example: <code>arn:aws:apprunner:us-east-1:123456789012:observabilityconfiguration/xray-tracing/3</code> </p> <p>Specify just the name to associate the latest revision. For example: <code>arn:aws:apprunner:us-east-1:123456789012:observabilityconfiguration/xray-tracing</code> </p>',
    ),
  ),
}).describe(
  "Describes the observability configuration of an App Runner service. These are additional observability features, like tracing, that you choose to enable. They're configured in a separate resource that you associate with your service.",
)

export type ServiceObservabilityConfiguration = typeof ServiceObservabilityConfigurationSchema.infer

export const ServiceSchema = type({
  ServiceName: type(ServiceNameSchema).and(
    type('unknown').describe('The customer-provided service name.'),
  ),
  ServiceId: type(ServiceIdSchema).and(
    type('unknown').describe(
      "An ID that App Runner generated for this service. It's unique within the Amazon Web Services Region.",
    ),
  ),
  ServiceArn: type(AppRunnerResourceArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of this service.'),
  ),
  'ServiceUrl?': type(StringSchema).and(
    type('unknown').describe(
      'A subdomain URL that App Runner generated for this service. You can use this URL to access your service web application.',
    ),
  ),
  CreatedAt: type(TimestampSchema).and(
    type('unknown').describe(
      "The time when the App Runner service was created. It's in the Unix time stamp format.",
    ),
  ),
  UpdatedAt: type(TimestampSchema).and(
    type('unknown').describe(
      "The time when the App Runner service was last updated at. It's in the Unix time stamp format.",
    ),
  ),
  'DeletedAt?': type(TimestampSchema).and(
    type('unknown').describe(
      "The time when the App Runner service was deleted. It's in the Unix time stamp format.",
    ),
  ),
  Status: type(ServiceStatusSchema).and(
    type('unknown').describe(
      "<p>The current state of the App Runner service. These particular values mean the following.</p> <ul> <li> <p> <code>CREATE_FAILED</code> – The service failed to create. To troubleshoot this failure, read the failure events and logs, change any parameters that need to be fixed, and retry the call to create the service.</p> <p>The failed service isn't usable, and still counts towards your service quota. When you're done analyzing the failure, delete the service.</p> </li> <li> <p> <code>DELETE_FAILED</code> – The service failed to delete and can't be successfully recovered. Retry the service deletion call to ensure that all related resources are removed.</p> </li> </ul>",
    ),
  ),
  SourceConfiguration: type(SourceConfigurationSchema).and(
    type('unknown').describe(
      'The source deployed to the App Runner service. It can be a code or an image repository.',
    ),
  ),
  InstanceConfiguration: type(InstanceConfigurationSchema).and(
    type('unknown').describe(
      'The runtime configuration of instances (scaling units) of this service.',
    ),
  ),
  'EncryptionConfiguration?': type(EncryptionConfigurationSchema).and(
    type('unknown').describe(
      'The encryption key that App Runner uses to encrypt the service logs and the copy of the source repository that App Runner maintains for the service. It can be either a customer-provided encryption key or an Amazon Web Services managed key.',
    ),
  ),
  'HealthCheckConfiguration?': type(HealthCheckConfigurationSchema).and(
    type('unknown').describe(
      'The settings for the health check that App Runner performs to monitor the health of this service.',
    ),
  ),
  AutoScalingConfigurationSummary: type(AutoScalingConfigurationSummarySchema).and(
    type('unknown').describe(
      "Summary information for the App Runner automatic scaling configuration resource that's associated with this service.",
    ),
  ),
  NetworkConfiguration: type(NetworkConfigurationSchema).and(
    type('unknown').describe(
      'Configuration settings related to network traffic of the web application that this service runs.',
    ),
  ),
  'ObservabilityConfiguration?': type(ServiceObservabilityConfigurationSchema).and(
    type('unknown').describe('The observability configuration of this service.'),
  ),
}).describe(
  '<p>Describes an App Runner service. It can describe a service in any state, including deleted services.</p> <p>This type contains the full information about a service, including configuration details. It\'s returned by the <a href="https://docs.aws.amazon.com/apprunner/latest/api/API_CreateService.html">CreateService</a>, <a href="https://docs.aws.amazon.com/apprunner/latest/api/API_DescribeService.html">DescribeService</a>, and <a href="https://docs.aws.amazon.com/apprunner/latest/api/API_DeleteService.html">DeleteService</a> actions. A subset of this information is returned by the <a href="https://docs.aws.amazon.com/apprunner/latest/api/API_ListServices.html">ListServices</a> action using the <a href="https://docs.aws.amazon.com/apprunner/latest/api/API_ServiceSummary.html">ServiceSummary</a> type.</p>',
)

export type Service = typeof ServiceSchema.infer

export const UUIDSchema = type('string')
  .and(/[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-5][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}/)
  .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters'))

export type UUID = typeof UUIDSchema.infer

export const CreateServiceResponseSchema = type({
  Service: type(ServiceSchema).and(
    type('unknown').describe(
      "A description of the App Runner service that's created by this request.",
    ),
  ),
  OperationId: type(UUIDSchema).and(
    type('unknown').describe(
      'The unique ID of the asynchronous operation that this request started. You can use it combined with the <a href="https://docs.aws.amazon.com/apprunner/latest/api/API_ListOperations.html">ListOperations</a> call to track the operation\'s progress.',
    ),
  ),
})

export type CreateServiceResponse = typeof CreateServiceResponseSchema.infer

export const CreateServiceRequestSchema = type({
  ServiceName: type(ServiceNameSchema).and(
    type('unknown').describe(
      'A name for the App Runner service. It must be unique across all the running App Runner services in your Amazon Web Services account in the Amazon Web Services Region.',
    ),
  ),
  SourceConfiguration: type(SourceConfigurationSchema).and(
    type('unknown').describe(
      'The source to deploy to the App Runner service. It can be a code or an image repository.',
    ),
  ),
  'InstanceConfiguration?': type(InstanceConfigurationSchema).and(
    type('unknown').describe(
      'The runtime configuration of instances (scaling units) of your service.',
    ),
  ),
  'Tags?': type(TagListSchema).and(
    type('unknown').describe(
      'An optional list of metadata items that you can associate with the App Runner service resource. A tag is a key-value pair.',
    ),
  ),
  'EncryptionConfiguration?': type(EncryptionConfigurationSchema).and(
    type('unknown').describe(
      'An optional custom encryption key that App Runner uses to encrypt the copy of your source repository that it maintains and your service logs. By default, App Runner uses an Amazon Web Services managed key.',
    ),
  ),
  'HealthCheckConfiguration?': type(HealthCheckConfigurationSchema).and(
    type('unknown').describe(
      'The settings for the health check that App Runner performs to monitor the health of the App Runner service.',
    ),
  ),
  'AutoScalingConfigurationArn?': type(AppRunnerResourceArnSchema).and(
    type('unknown').describe(
      '<p>The Amazon Resource Name (ARN) of an App Runner automatic scaling configuration resource that you want to associate with your service. If not provided, App Runner associates the latest revision of a default auto scaling configuration.</p> <p>Specify an ARN with a name and a revision number to associate that revision. For example: <code>arn:aws:apprunner:us-east-1:123456789012:autoscalingconfiguration/high-availability/3</code> </p> <p>Specify just the name to associate the latest revision. For example: <code>arn:aws:apprunner:us-east-1:123456789012:autoscalingconfiguration/high-availability</code> </p>',
    ),
  ),
  'NetworkConfiguration?': type(NetworkConfigurationSchema).and(
    type('unknown').describe(
      'Configuration settings related to network traffic of the web application that the App Runner service runs.',
    ),
  ),
  'ObservabilityConfiguration?': type(ServiceObservabilityConfigurationSchema).and(
    type('unknown').describe('The observability configuration of your service.'),
  ),
})

export type CreateServiceRequest = typeof CreateServiceRequestSchema.infer

export const VpcConnectorNameSchema = type('string')
  .and(/[A-Za-z0-9][A-Za-z0-9\-_]{3,39}/)
  .narrow((data, ctx) => [...data].length >= 4 || ctx.mustBe('at least 4 characters'))
  .narrow((data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters'))

export type VpcConnectorName = typeof VpcConnectorNameSchema.infer

export const StringListSchema = type(StringSchema).array()

export type StringList = typeof StringListSchema.infer

export const VpcConnectorStatusSchema = type("'ACTIVE' | 'INACTIVE'")

export type VpcConnectorStatus = typeof VpcConnectorStatusSchema.infer

export const VpcConnectorSchema = type({
  'VpcConnectorName?': type(VpcConnectorNameSchema).and(
    type('unknown').describe('The customer-provided VPC connector name.'),
  ),
  'VpcConnectorArn?': type(AppRunnerResourceArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of this VPC connector.'),
  ),
  'VpcConnectorRevision?': type(IntegerSchema).and(
    type('unknown').describe(
      '<p>The revision of this VPC connector. It\'s unique among all the active connectors (<code>"Status": "ACTIVE"</code>) that share the same <code>Name</code>.</p> <note> <p>At this time, App Runner supports only one revision per name.</p> </note>',
    ),
  ),
  'Subnets?': type(StringListSchema).and(
    type('unknown').describe(
      'A list of IDs of subnets that App Runner uses for your service. All IDs are of subnets of a single Amazon VPC.',
    ),
  ),
  'SecurityGroups?': type(StringListSchema).and(
    type('unknown').describe(
      'A list of IDs of security groups that App Runner uses for access to Amazon Web Services resources under the specified subnets. If not specified, App Runner uses the default security group of the Amazon VPC. The default security group allows all outbound traffic.',
    ),
  ),
  'Status?': type(VpcConnectorStatusSchema).and(
    type('unknown').describe(
      "The current state of the VPC connector. If the status of a connector revision is <code>INACTIVE</code>, it was deleted and can't be used. Inactive connector revisions are permanently removed some time after they are deleted.",
    ),
  ),
  'CreatedAt?': type(TimestampSchema).and(
    type('unknown').describe(
      "The time when the VPC connector was created. It's in Unix time stamp format.",
    ),
  ),
  'DeletedAt?': type(TimestampSchema).and(
    type('unknown').describe(
      "The time when the VPC connector was deleted. It's in Unix time stamp format.",
    ),
  ),
}).describe(
  '<p>Describes an App Runner VPC connector resource. A VPC connector describes the Amazon Virtual Private Cloud (Amazon VPC) that an App Runner service is associated with, and the subnets and security group that are used.</p> <p>Multiple revisions of a connector might have the same <code>Name</code> and different <code>Revision</code> values.</p> <note> <p>At this time, App Runner supports only one revision per name.</p> </note>',
)

export type VpcConnector = typeof VpcConnectorSchema.infer

export const CreateVpcConnectorResponseSchema = type({
  VpcConnector: type(VpcConnectorSchema).and(
    type('unknown').describe(
      "A description of the App Runner VPC connector that's created by this request.",
    ),
  ),
})

export type CreateVpcConnectorResponse = typeof CreateVpcConnectorResponseSchema.infer

export const CreateVpcConnectorRequestSchema = type({
  VpcConnectorName: type(VpcConnectorNameSchema).and(
    type('unknown').describe('A name for the VPC connector.'),
  ),
  Subnets: type(StringListSchema).and(
    type('unknown').describe(
      '<p>A list of IDs of subnets that App Runner should use when it associates your service with a custom Amazon VPC. Specify IDs of subnets of a single Amazon VPC. App Runner determines the Amazon VPC from the subnets you specify.</p> <note> <p> App Runner currently only provides support for IPv4. </p> </note>',
    ),
  ),
  'SecurityGroups?': type(StringListSchema).and(
    type('unknown').describe(
      'A list of IDs of security groups that App Runner should use for access to Amazon Web Services resources under the specified subnets. If not specified, App Runner uses the default security group of the Amazon VPC. The default security group allows all outbound traffic.',
    ),
  ),
  'Tags?': type(TagListSchema).and(
    type('unknown').describe(
      'A list of metadata items that you can associate with your VPC connector resource. A tag is a key-value pair.',
    ),
  ),
})

export type CreateVpcConnectorRequest = typeof CreateVpcConnectorRequestSchema.infer

export const VpcIngressConnectionNameSchema = type('string')
  .and(/[A-Za-z0-9][A-Za-z0-9\-_]{3,39}/)
  .narrow((data, ctx) => [...data].length >= 4 || ctx.mustBe('at least 4 characters'))
  .narrow((data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters'))

export type VpcIngressConnectionName = typeof VpcIngressConnectionNameSchema.infer

export const VpcIngressConnectionStatusSchema = type(
  "'AVAILABLE' | 'PENDING_CREATION' | 'PENDING_UPDATE' | 'PENDING_DELETION' | 'FAILED_CREATION' | 'FAILED_UPDATE' | 'FAILED_DELETION' | 'DELETED'",
)

export type VpcIngressConnectionStatus = typeof VpcIngressConnectionStatusSchema.infer

export const CustomerAccountIdSchema = type('string')
  .and(/[0-9]{12}/)
  .narrow((data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters'))

export type CustomerAccountId = typeof CustomerAccountIdSchema.infer

export const IngressVpcConfigurationSchema = type({
  'VpcId?': type(StringSchema).and(
    type('unknown').describe('The ID of the VPC that is used for the VPC endpoint.'),
  ),
  'VpcEndpointId?': type(StringSchema).and(
    type('unknown').describe(
      'The ID of the VPC endpoint that your App Runner service connects to. ',
    ),
  ),
}).describe(
  'The configuration of your VPC and the associated VPC endpoint. The VPC endpoint is an Amazon Web Services PrivateLink resource that allows access to your App Runner services from within an Amazon VPC.',
)

export type IngressVpcConfiguration = typeof IngressVpcConfigurationSchema.infer

export const VpcIngressConnectionSchema = type({
  'VpcIngressConnectionArn?': type(AppRunnerResourceArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the VPC Ingress Connection. '),
  ),
  'VpcIngressConnectionName?': type(VpcIngressConnectionNameSchema).and(
    type('unknown').describe('The customer-provided VPC Ingress Connection name.'),
  ),
  'ServiceArn?': type(AppRunnerResourceArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the service associated with the VPC Ingress Connection. ',
    ),
  ),
  'Status?': type(VpcIngressConnectionStatusSchema).and(
    type('unknown').describe(
      'The current status of the VPC Ingress Connection. The VPC Ingress Connection displays one of the following statuses: <code>AVAILABLE</code>, <code>PENDING_CREATION</code>, <code>PENDING_UPDATE</code>, <code>PENDING_DELETION</code>,<code>FAILED_CREATION</code>, <code>FAILED_UPDATE</code>, <code>FAILED_DELETION</code>, and <code>DELETED</code>.. ',
    ),
  ),
  'AccountId?': type(CustomerAccountIdSchema).and(
    type('unknown').describe(
      'The Account Id you use to create the VPC Ingress Connection resource.',
    ),
  ),
  'DomainName?': type(DomainNameSchema).and(
    type('unknown').describe(
      'The domain name associated with the VPC Ingress Connection resource.',
    ),
  ),
  'IngressVpcConfiguration?': type(IngressVpcConfigurationSchema).and(
    type('unknown').describe(
      'Specifications for the customer’s VPC and related PrivateLink VPC endpoint that are used to associate with the VPC Ingress Connection resource.',
    ),
  ),
  'CreatedAt?': type(TimestampSchema).and(
    type('unknown').describe(
      "<p>The time when the VPC Ingress Connection was created. It's in the Unix time stamp format.</p> <ul> <li> <p> Type: Timestamp </p> </li> <li> <p> Required: Yes </p> </li> </ul>",
    ),
  ),
  'DeletedAt?': type(TimestampSchema).and(
    type('unknown').describe(
      "<p>The time when the App Runner service was deleted. It's in the Unix time stamp format.</p> <ul> <li> <p> Type: Timestamp </p> </li> <li> <p> Required: No </p> </li> </ul>",
    ),
  ),
}).describe(
  'The App Runner resource that specifies an App Runner endpoint for incoming traffic. It establishes a connection between a VPC interface endpoint and a App Runner service, to make your App Runner service accessible from only within an Amazon VPC.',
)

export type VpcIngressConnection = typeof VpcIngressConnectionSchema.infer

export const CreateVpcIngressConnectionResponseSchema = type({
  VpcIngressConnection: type(VpcIngressConnectionSchema).and(
    type('unknown').describe(
      "A description of the App Runner VPC Ingress Connection resource that's created by this request. ",
    ),
  ),
})

export type CreateVpcIngressConnectionResponse =
  typeof CreateVpcIngressConnectionResponseSchema.infer

export const CreateVpcIngressConnectionRequestSchema = type({
  ServiceArn: type(AppRunnerResourceArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) for this App Runner service that is used to create the VPC Ingress Connection resource.',
    ),
  ),
  VpcIngressConnectionName: type(VpcIngressConnectionNameSchema).and(
    type('unknown').describe(
      'A name for the VPC Ingress Connection resource. It must be unique across all the active VPC Ingress Connections in your Amazon Web Services account in the Amazon Web Services Region. ',
    ),
  ),
  IngressVpcConfiguration: type(IngressVpcConfigurationSchema).and(
    type('unknown').describe(
      'Specifications for the customer’s Amazon VPC and the related Amazon Web Services PrivateLink VPC endpoint that are used to create the VPC Ingress Connection resource.',
    ),
  ),
  'Tags?': type(TagListSchema).and(
    type('unknown').describe(
      'An optional list of metadata items that you can associate with the VPC Ingress Connection resource. A tag is a key-value pair.',
    ),
  ),
})

export type CreateVpcIngressConnectionRequest = typeof CreateVpcIngressConnectionRequestSchema.infer

export const DeleteAutoScalingConfigurationResponseSchema = type({
  AutoScalingConfiguration: type(AutoScalingConfigurationSchema).and(
    type('unknown').describe(
      'A description of the App Runner auto scaling configuration that this request just deleted.',
    ),
  ),
})

export type DeleteAutoScalingConfigurationResponse =
  typeof DeleteAutoScalingConfigurationResponseSchema.infer

export const DeleteAutoScalingConfigurationRequestSchema = type({
  AutoScalingConfigurationArn: type(AppRunnerResourceArnSchema).and(
    type('unknown').describe(
      "<p>The Amazon Resource Name (ARN) of the App Runner auto scaling configuration that you want to delete.</p> <p>The ARN can be a full auto scaling configuration ARN, or a partial ARN ending with either <code>.../<i>name</i> </code> or <code>.../<i>name</i>/<i>revision</i> </code>. If a revision isn't specified, the latest active revision is deleted.</p>",
    ),
  ),
})

export type DeleteAutoScalingConfigurationRequest =
  typeof DeleteAutoScalingConfigurationRequestSchema.infer

export const ResourceNotFoundExceptionSchema = type('unknown')

export type ResourceNotFoundException = typeof ResourceNotFoundExceptionSchema.infer

export const DeleteConnectionResponseSchema = type({
  'Connection?': type(ConnectionSchema).and(
    type('unknown').describe(
      'A description of the App Runner connection that this request just deleted.',
    ),
  ),
})

export type DeleteConnectionResponse = typeof DeleteConnectionResponseSchema.infer

export const DeleteConnectionRequestSchema = type({
  ConnectionArn: type(AppRunnerResourceArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the App Runner connection that you want to delete.',
    ),
  ),
})

export type DeleteConnectionRequest = typeof DeleteConnectionRequestSchema.infer

export const DeleteObservabilityConfigurationResponseSchema = type({
  ObservabilityConfiguration: type(ObservabilityConfigurationSchema).and(
    type('unknown').describe(
      'A description of the App Runner observability configuration that this request just deleted.',
    ),
  ),
})

export type DeleteObservabilityConfigurationResponse =
  typeof DeleteObservabilityConfigurationResponseSchema.infer

export const DeleteObservabilityConfigurationRequestSchema = type({
  ObservabilityConfigurationArn: type(AppRunnerResourceArnSchema).and(
    type('unknown').describe(
      "<p>The Amazon Resource Name (ARN) of the App Runner observability configuration that you want to delete.</p> <p>The ARN can be a full observability configuration ARN, or a partial ARN ending with either <code>.../<i>name</i> </code> or <code>.../<i>name</i>/<i>revision</i> </code>. If a revision isn't specified, the latest active revision is deleted.</p>",
    ),
  ),
})

export type DeleteObservabilityConfigurationRequest =
  typeof DeleteObservabilityConfigurationRequestSchema.infer

export const DeleteServiceResponseSchema = type({
  Service: type(ServiceSchema).and(
    type('unknown').describe(
      'A description of the App Runner service that this request just deleted.',
    ),
  ),
  OperationId: type(UUIDSchema).and(
    type('unknown').describe(
      "The unique ID of the asynchronous operation that this request started. You can use it combined with the <a>ListOperations</a> call to track the operation's progress.",
    ),
  ),
})

export type DeleteServiceResponse = typeof DeleteServiceResponseSchema.infer

export const DeleteServiceRequestSchema = type({
  ServiceArn: type(AppRunnerResourceArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the App Runner service that you want to delete.',
    ),
  ),
})

export type DeleteServiceRequest = typeof DeleteServiceRequestSchema.infer

export const DeleteVpcConnectorResponseSchema = type({
  VpcConnector: type(VpcConnectorSchema).and(
    type('unknown').describe(
      'A description of the App Runner VPC connector that this request just deleted.',
    ),
  ),
})

export type DeleteVpcConnectorResponse = typeof DeleteVpcConnectorResponseSchema.infer

export const DeleteVpcConnectorRequestSchema = type({
  VpcConnectorArn: type(AppRunnerResourceArnSchema).and(
    type('unknown').describe(
      '<p>The Amazon Resource Name (ARN) of the App Runner VPC connector that you want to delete.</p> <p>The ARN must be a full VPC connector ARN.</p>',
    ),
  ),
})

export type DeleteVpcConnectorRequest = typeof DeleteVpcConnectorRequestSchema.infer

export const DeleteVpcIngressConnectionResponseSchema = type({
  VpcIngressConnection: type(VpcIngressConnectionSchema).and(
    type('unknown').describe(
      'A description of the App Runner VPC Ingress Connection that this request just deleted.',
    ),
  ),
})

export type DeleteVpcIngressConnectionResponse =
  typeof DeleteVpcIngressConnectionResponseSchema.infer

export const DeleteVpcIngressConnectionRequestSchema = type({
  VpcIngressConnectionArn: type(AppRunnerResourceArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the App Runner VPC Ingress Connection that you want to delete.',
    ),
  ),
})

export type DeleteVpcIngressConnectionRequest = typeof DeleteVpcIngressConnectionRequestSchema.infer

export const DescribeAutoScalingConfigurationResponseSchema = type({
  AutoScalingConfiguration: type(AutoScalingConfigurationSchema).and(
    type('unknown').describe(
      'A full description of the App Runner auto scaling configuration that you specified in this request.',
    ),
  ),
})

export type DescribeAutoScalingConfigurationResponse =
  typeof DescribeAutoScalingConfigurationResponseSchema.infer

export const DescribeAutoScalingConfigurationRequestSchema = type({
  AutoScalingConfigurationArn: type(AppRunnerResourceArnSchema).and(
    type('unknown').describe(
      "<p>The Amazon Resource Name (ARN) of the App Runner auto scaling configuration that you want a description for.</p> <p>The ARN can be a full auto scaling configuration ARN, or a partial ARN ending with either <code>.../<i>name</i> </code> or <code>.../<i>name</i>/<i>revision</i> </code>. If a revision isn't specified, the latest active revision is described.</p>",
    ),
  ),
})

export type DescribeAutoScalingConfigurationRequest =
  typeof DescribeAutoScalingConfigurationRequestSchema.infer

export const CustomDomainListSchema = type(CustomDomainSchema).array()

export type CustomDomainList = typeof CustomDomainListSchema.infer

export const DescribeCustomDomainsResponseSchema = type({
  DNSTarget: type(StringSchema).and(
    type('unknown').describe(
      'The App Runner subdomain of the App Runner service. The associated custom domain names are mapped to this target name.',
    ),
  ),
  ServiceArn: type(AppRunnerResourceArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the App Runner service whose associated custom domain names you want to describe.',
    ),
  ),
  CustomDomains: type(CustomDomainListSchema).and(
    type('unknown').describe(
      'A list of descriptions of custom domain names that are associated with the service. In a paginated request, the request returns up to <code>MaxResults</code> records per call.',
    ),
  ),
  VpcDNSTargets: type(VpcDNSTargetListSchema).and(
    type('unknown').describe('DNS Target records for the custom domains of this Amazon VPC. '),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      "The token that you can pass in a subsequent request to get the next result page. It's returned in a paginated request.",
    ),
  ),
})

export type DescribeCustomDomainsResponse = typeof DescribeCustomDomainsResponseSchema.infer

export const DescribeCustomDomainsMaxResultsSchema = type(
  'number.integer >= 1 & number.integer <= 5',
)

export type DescribeCustomDomainsMaxResults = typeof DescribeCustomDomainsMaxResultsSchema.infer

export const DescribeCustomDomainsRequestSchema = type({
  ServiceArn: type(AppRunnerResourceArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the App Runner service that you want associated custom domain names to be described for.',
    ),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      "<p>A token from a previous result page. It's used for a paginated request. The request retrieves the next result page. All other parameter values must be identical to the ones that are specified in the initial request.</p> <p>If you don't specify <code>NextToken</code>, the request retrieves the first result page.</p>",
    ),
  ),
  'MaxResults?': type(DescribeCustomDomainsMaxResultsSchema).and(
    type('unknown').describe(
      "<p>The maximum number of results that each response (result page) can include. It's used for a paginated request.</p> <p>If you don't specify <code>MaxResults</code>, the request retrieves all available results in a single response.</p>",
    ),
  ),
})

export type DescribeCustomDomainsRequest = typeof DescribeCustomDomainsRequestSchema.infer

export const DescribeObservabilityConfigurationResponseSchema = type({
  ObservabilityConfiguration: type(ObservabilityConfigurationSchema).and(
    type('unknown').describe(
      'A full description of the App Runner observability configuration that you specified in this request.',
    ),
  ),
})

export type DescribeObservabilityConfigurationResponse =
  typeof DescribeObservabilityConfigurationResponseSchema.infer

export const DescribeObservabilityConfigurationRequestSchema = type({
  ObservabilityConfigurationArn: type(AppRunnerResourceArnSchema).and(
    type('unknown').describe(
      "<p>The Amazon Resource Name (ARN) of the App Runner observability configuration that you want a description for.</p> <p>The ARN can be a full observability configuration ARN, or a partial ARN ending with either <code>.../<i>name</i> </code> or <code>.../<i>name</i>/<i>revision</i> </code>. If a revision isn't specified, the latest active revision is described.</p>",
    ),
  ),
})

export type DescribeObservabilityConfigurationRequest =
  typeof DescribeObservabilityConfigurationRequestSchema.infer

export const DescribeServiceResponseSchema = type({
  Service: type(ServiceSchema).and(
    type('unknown').describe(
      'A full description of the App Runner service that you specified in this request.',
    ),
  ),
})

export type DescribeServiceResponse = typeof DescribeServiceResponseSchema.infer

export const DescribeServiceRequestSchema = type({
  ServiceArn: type(AppRunnerResourceArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the App Runner service that you want a description for.',
    ),
  ),
})

export type DescribeServiceRequest = typeof DescribeServiceRequestSchema.infer

export const DescribeVpcConnectorResponseSchema = type({
  VpcConnector: type(VpcConnectorSchema).and(
    type('unknown').describe(
      'A description of the App Runner VPC connector that you specified in this request.',
    ),
  ),
})

export type DescribeVpcConnectorResponse = typeof DescribeVpcConnectorResponseSchema.infer

export const DescribeVpcConnectorRequestSchema = type({
  VpcConnectorArn: type(AppRunnerResourceArnSchema).and(
    type('unknown').describe(
      '<p>The Amazon Resource Name (ARN) of the App Runner VPC connector that you want a description for.</p> <p>The ARN must be a full VPC connector ARN.</p>',
    ),
  ),
})

export type DescribeVpcConnectorRequest = typeof DescribeVpcConnectorRequestSchema.infer

export const DescribeVpcIngressConnectionResponseSchema = type({
  VpcIngressConnection: type(VpcIngressConnectionSchema).and(
    type('unknown').describe(
      'A description of the App Runner VPC Ingress Connection that you specified in this request.',
    ),
  ),
})

export type DescribeVpcIngressConnectionResponse =
  typeof DescribeVpcIngressConnectionResponseSchema.infer

export const DescribeVpcIngressConnectionRequestSchema = type({
  VpcIngressConnectionArn: type(AppRunnerResourceArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the App Runner VPC Ingress Connection that you want a description for.',
    ),
  ),
})

export type DescribeVpcIngressConnectionRequest =
  typeof DescribeVpcIngressConnectionRequestSchema.infer

export const DisassociateCustomDomainResponseSchema = type({
  DNSTarget: type(StringSchema).and(
    type('unknown').describe(
      'The App Runner subdomain of the App Runner service. The disassociated custom domain name was mapped to this target name.',
    ),
  ),
  ServiceArn: type(AppRunnerResourceArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the App Runner service that a custom domain name is disassociated from.',
    ),
  ),
  CustomDomain: type(CustomDomainSchema).and(
    type('unknown').describe("A description of the domain name that's being disassociated."),
  ),
  VpcDNSTargets: type(VpcDNSTargetListSchema).and(
    type('unknown').describe('DNS Target records for the custom domains of this Amazon VPC. '),
  ),
})

export type DisassociateCustomDomainResponse = typeof DisassociateCustomDomainResponseSchema.infer

export const DisassociateCustomDomainRequestSchema = type({
  ServiceArn: type(AppRunnerResourceArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the App Runner service that you want to disassociate a custom domain name from.',
    ),
  ),
  DomainName: type(DomainNameSchema).and(
    type('unknown').describe(
      'The domain name that you want to disassociate from the App Runner service.',
    ),
  ),
})

export type DisassociateCustomDomainRequest = typeof DisassociateCustomDomainRequestSchema.infer

export const AutoScalingConfigurationSummaryListSchema = type(
  AutoScalingConfigurationSummarySchema,
).array()

export type AutoScalingConfigurationSummaryList =
  typeof AutoScalingConfigurationSummaryListSchema.infer

export const NextTokenSchema = type('string')
  .and(/.*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type NextToken = typeof NextTokenSchema.infer

export const ListAutoScalingConfigurationsResponseSchema = type({
  AutoScalingConfigurationSummaryList: type(AutoScalingConfigurationSummaryListSchema).and(
    type('unknown').describe(
      'A list of summary information records for auto scaling configurations. In a paginated request, the request returns up to <code>MaxResults</code> records for each call.',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      "The token that you can pass in a subsequent request to get the next result page. It's returned in a paginated request.",
    ),
  ),
})

export type ListAutoScalingConfigurationsResponse =
  typeof ListAutoScalingConfigurationsResponseSchema.infer

export const MaxResultsSchema = type('number.integer >= 1 & number.integer <= 100')

export type MaxResults = typeof MaxResultsSchema.infer

export const ListAutoScalingConfigurationsRequestSchema = type({
  'AutoScalingConfigurationName?': type(AutoScalingConfigurationNameSchema).and(
    type('unknown').describe(
      'The name of the App Runner auto scaling configuration that you want to list. If specified, App Runner lists revisions that share this name. If not specified, App Runner returns revisions of all active configurations.',
    ),
  ),
  'LatestOnly?': type(BooleanSchema).and(
    type('unknown').describe(
      '<p>Set to <code>true</code> to list only the latest revision for each requested configuration name.</p> <p>Set to <code>false</code> to list all revisions for each requested configuration name.</p> <p>Default: <code>true</code> </p>',
    ),
  ),
  'MaxResults?': type(MaxResultsSchema).and(
    type('unknown').describe(
      "<p>The maximum number of results to include in each response (result page). It's used for a paginated request.</p> <p>If you don't specify <code>MaxResults</code>, the request retrieves all available results in a single response.</p>",
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      "<p>A token from a previous result page. It's used for a paginated request. The request retrieves the next result page. All other parameter values must be identical to the ones that are specified in the initial request.</p> <p>If you don't specify <code>NextToken</code>, the request retrieves the first result page.</p>",
    ),
  ),
})

export type ListAutoScalingConfigurationsRequest =
  typeof ListAutoScalingConfigurationsRequestSchema.infer

export const ConnectionSummarySchema = type({
  'ConnectionName?': type(ConnectionNameSchema).and(
    type('unknown').describe('The customer-provided connection name.'),
  ),
  'ConnectionArn?': type(AppRunnerResourceArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of this connection.'),
  ),
  'ProviderType?': type(ProviderTypeSchema).and(
    type('unknown').describe('The source repository provider.'),
  ),
  'Status?': type(ConnectionStatusSchema).and(
    type('unknown').describe(
      'The current state of the App Runner connection. When the state is <code>AVAILABLE</code>, you can use the connection to create an App Runner service.',
    ),
  ),
  'CreatedAt?': type(TimestampSchema).and(
    type('unknown').describe(
      'The App Runner connection creation time, expressed as a Unix time stamp.',
    ),
  ),
}).describe('Provides summary information about an App Runner connection resource.')

export type ConnectionSummary = typeof ConnectionSummarySchema.infer

export const ConnectionSummaryListSchema = type(ConnectionSummarySchema).array()

export type ConnectionSummaryList = typeof ConnectionSummaryListSchema.infer

export const ListConnectionsResponseSchema = type({
  ConnectionSummaryList: type(ConnectionSummaryListSchema).and(
    type('unknown').describe(
      'A list of summary information records for connections. In a paginated request, the request returns up to <code>MaxResults</code> records for each call.',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The token that you can pass in a subsequent request to get the next result page. Returned in a paginated request.',
    ),
  ),
})

export type ListConnectionsResponse = typeof ListConnectionsResponseSchema.infer

export const ListConnectionsRequestSchema = type({
  'ConnectionName?': type(ConnectionNameSchema).and(
    type('unknown').describe(
      "If specified, only this connection is returned. If not specified, the result isn't filtered by name.",
    ),
  ),
  'MaxResults?': type(MaxResultsSchema).and(
    type('unknown').describe(
      "<p>The maximum number of results to include in each response (result page). Used for a paginated request.</p> <p>If you don't specify <code>MaxResults</code>, the request retrieves all available results in a single response.</p>",
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      "<p>A token from a previous result page. Used for a paginated request. The request retrieves the next result page. All other parameter values must be identical to the ones specified in the initial request.</p> <p>If you don't specify <code>NextToken</code>, the request retrieves the first result page.</p>",
    ),
  ),
})

export type ListConnectionsRequest = typeof ListConnectionsRequestSchema.infer

export const ObservabilityConfigurationSummarySchema = type({
  'ObservabilityConfigurationArn?': type(AppRunnerResourceArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of this observability configuration.'),
  ),
  'ObservabilityConfigurationName?': type(ObservabilityConfigurationNameSchema).and(
    type('unknown').describe(
      'The customer-provided observability configuration name. It can be used in multiple revisions of a configuration.',
    ),
  ),
  'ObservabilityConfigurationRevision?': type(IntegerSchema).and(
    type('unknown').describe(
      'The revision of this observability configuration. It\'s unique among all the active configurations (<code>"Status": "ACTIVE"</code>) that share the same <code>ObservabilityConfigurationName</code>.',
    ),
  ),
}).describe(
  "<p>Provides summary information about an App Runner observability configuration resource.</p> <p>This type contains limited information about an observability configuration. It includes only identification information, without configuration details. It's returned by the <a>ListObservabilityConfigurations</a> action. Complete configuration information is returned by the <a>CreateObservabilityConfiguration</a>, <a>DescribeObservabilityConfiguration</a>, and <a>DeleteObservabilityConfiguration</a> actions using the <a>ObservabilityConfiguration</a> type.</p>",
)

export type ObservabilityConfigurationSummary = typeof ObservabilityConfigurationSummarySchema.infer

export const ObservabilityConfigurationSummaryListSchema = type(
  ObservabilityConfigurationSummarySchema,
).array()

export type ObservabilityConfigurationSummaryList =
  typeof ObservabilityConfigurationSummaryListSchema.infer

export const ListObservabilityConfigurationsResponseSchema = type({
  ObservabilityConfigurationSummaryList: type(ObservabilityConfigurationSummaryListSchema).and(
    type('unknown').describe(
      'A list of summary information records for observability configurations. In a paginated request, the request returns up to <code>MaxResults</code> records for each call.',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      "The token that you can pass in a subsequent request to get the next result page. It's returned in a paginated request.",
    ),
  ),
})

export type ListObservabilityConfigurationsResponse =
  typeof ListObservabilityConfigurationsResponseSchema.infer

export const ListObservabilityConfigurationsRequestSchema = type({
  'ObservabilityConfigurationName?': type(ObservabilityConfigurationNameSchema).and(
    type('unknown').describe(
      'The name of the App Runner observability configuration that you want to list. If specified, App Runner lists revisions that share this name. If not specified, App Runner returns revisions of all active configurations.',
    ),
  ),
  'LatestOnly?': type(BooleanSchema).and(
    type('unknown').describe(
      '<p>Set to <code>true</code> to list only the latest revision for each requested configuration name.</p> <p>Set to <code>false</code> to list all revisions for each requested configuration name.</p> <p>Default: <code>true</code> </p>',
    ),
  ),
  'MaxResults?': type(MaxResultsSchema).and(
    type('unknown').describe(
      "<p>The maximum number of results to include in each response (result page). It's used for a paginated request.</p> <p>If you don't specify <code>MaxResults</code>, the request retrieves all available results in a single response.</p>",
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      "<p>A token from a previous result page. It's used for a paginated request. The request retrieves the next result page. All other parameter values must be identical to the ones that are specified in the initial request.</p> <p>If you don't specify <code>NextToken</code>, the request retrieves the first result page.</p>",
    ),
  ),
})

export type ListObservabilityConfigurationsRequest =
  typeof ListObservabilityConfigurationsRequestSchema.infer

export const OperationTypeSchema = type(
  "'START_DEPLOYMENT' | 'CREATE_SERVICE' | 'PAUSE_SERVICE' | 'RESUME_SERVICE' | 'DELETE_SERVICE' | 'UPDATE_SERVICE'",
)

export type OperationType = typeof OperationTypeSchema.infer

export const OperationStatusSchema = type(
  "'PENDING' | 'IN_PROGRESS' | 'FAILED' | 'SUCCEEDED' | 'ROLLBACK_IN_PROGRESS' | 'ROLLBACK_FAILED' | 'ROLLBACK_SUCCEEDED'",
)

export type OperationStatus = typeof OperationStatusSchema.infer

export const OperationSummarySchema = type({
  'Id?': type(UUIDSchema).and(
    type('unknown').describe(
      "A unique ID of this operation. It's unique in the scope of the App Runner service.",
    ),
  ),
  'Type?': type(OperationTypeSchema).and(
    type('unknown').describe('The type of operation. It indicates a specific action that occured.'),
  ),
  'Status?': type(OperationStatusSchema).and(
    type('unknown').describe('The current state of the operation.'),
  ),
  'TargetArn?': type(AppRunnerResourceArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the resource that the operation acted on (for example, an App Runner service).',
    ),
  ),
  'StartedAt?': type(TimestampSchema).and(
    type('unknown').describe(
      "The time when the operation started. It's in the Unix time stamp format.",
    ),
  ),
  'EndedAt?': type(TimestampSchema).and(
    type('unknown').describe(
      "The time when the operation ended. It's in the Unix time stamp format.",
    ),
  ),
  'UpdatedAt?': type(TimestampSchema).and(
    type('unknown').describe(
      "The time when the operation was last updated. It's in the Unix time stamp format.",
    ),
  ),
}).describe('Provides summary information for an operation that occurred on an App Runner service.')

export type OperationSummary = typeof OperationSummarySchema.infer

export const OperationSummaryListSchema = type(OperationSummarySchema).array()

export type OperationSummaryList = typeof OperationSummaryListSchema.infer

export const ListOperationsResponseSchema = type({
  'OperationSummaryList?': type(OperationSummaryListSchema).and(
    type('unknown').describe(
      'A list of operation summary information records. In a paginated request, the request returns up to <code>MaxResults</code> records for each call.',
    ),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      "The token that you can pass in a subsequent request to get the next result page. It's returned in a paginated request.",
    ),
  ),
})

export type ListOperationsResponse = typeof ListOperationsResponseSchema.infer

export const ListOperationsMaxResultsSchema = type('number.integer >= 1 & number.integer <= 20')

export type ListOperationsMaxResults = typeof ListOperationsMaxResultsSchema.infer

export const ListOperationsRequestSchema = type({
  ServiceArn: type(AppRunnerResourceArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the App Runner service that you want a list of operations for.',
    ),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      "<p>A token from a previous result page. It's used for a paginated request. The request retrieves the next result page. All other parameter values must be identical to the ones specified in the initial request.</p> <p>If you don't specify <code>NextToken</code>, the request retrieves the first result page.</p>",
    ),
  ),
  'MaxResults?': type(ListOperationsMaxResultsSchema).and(
    type('unknown').describe(
      "<p>The maximum number of results to include in each response (result page). It's used for a paginated request.</p> <p>If you don't specify <code>MaxResults</code>, the request retrieves all available results in a single response.</p>",
    ),
  ),
})

export type ListOperationsRequest = typeof ListOperationsRequestSchema.infer

export const ServiceSummarySchema = type({
  'ServiceName?': type(ServiceNameSchema).and(
    type('unknown').describe('The customer-provided service name.'),
  ),
  'ServiceId?': type(ServiceIdSchema).and(
    type('unknown').describe(
      "An ID that App Runner generated for this service. It's unique within the Amazon Web Services Region.",
    ),
  ),
  'ServiceArn?': type(AppRunnerResourceArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of this service.'),
  ),
  'ServiceUrl?': type(StringSchema).and(
    type('unknown').describe(
      'A subdomain URL that App Runner generated for this service. You can use this URL to access your service web application.',
    ),
  ),
  'CreatedAt?': type(TimestampSchema).and(
    type('unknown').describe(
      "The time when the App Runner service was created. It's in the Unix time stamp format.",
    ),
  ),
  'UpdatedAt?': type(TimestampSchema).and(
    type('unknown').describe(
      "The time when the App Runner service was last updated. It's in theUnix time stamp format.",
    ),
  ),
  'Status?': type(ServiceStatusSchema).and(
    type('unknown').describe(
      "<p>The current state of the App Runner service. These particular values mean the following.</p> <ul> <li> <p> <code>CREATE_FAILED</code> – The service failed to create. Read the failure events and logs, change any parameters that need to be fixed, and retry the call to create the service.</p> <p>The failed service isn't usable, and still counts towards your service quota. When you're done analyzing the failure, delete the service.</p> </li> <li> <p> <code>DELETE_FAILED</code> – The service failed to delete and can't be successfully recovered. Retry the service deletion call to ensure that all related resources are removed.</p> </li> </ul>",
    ),
  ),
}).describe(
  '<p>Provides summary information for an App Runner service.</p> <p>This type contains limited information about a service. It doesn\'t include configuration details. It\'s returned by the <a href="https://docs.aws.amazon.com/apprunner/latest/api/API_ListServices.html">ListServices</a> action. Complete service information is returned by the <a href="https://docs.aws.amazon.com/apprunner/latest/api/API_CreateService.html">CreateService</a>, <a href="https://docs.aws.amazon.com/apprunner/latest/api/API_DescribeService.html">DescribeService</a>, and <a href="https://docs.aws.amazon.com/apprunner/latest/api/API_DeleteService.html">DeleteService</a> actions using the <a href="https://docs.aws.amazon.com/apprunner/latest/api/API_Service.html">Service</a> type.</p>',
)

export type ServiceSummary = typeof ServiceSummarySchema.infer

export const ServiceSummaryListSchema = type(ServiceSummarySchema).array()

export type ServiceSummaryList = typeof ServiceSummaryListSchema.infer

export const ListServicesResponseSchema = type({
  ServiceSummaryList: type(ServiceSummaryListSchema).and(
    type('unknown').describe(
      'A list of service summary information records. In a paginated request, the request returns up to <code>MaxResults</code> records for each call.',
    ),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      "The token that you can pass in a subsequent request to get the next result page. It's returned in a paginated request.",
    ),
  ),
})

export type ListServicesResponse = typeof ListServicesResponseSchema.infer

export const ServiceMaxResultsSchema = type('number.integer >= 1 & number.integer <= 20')

export type ServiceMaxResults = typeof ServiceMaxResultsSchema.infer

export const ListServicesRequestSchema = type({
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      "<p>A token from a previous result page. Used for a paginated request. The request retrieves the next result page. All other parameter values must be identical to the ones specified in the initial request.</p> <p>If you don't specify <code>NextToken</code>, the request retrieves the first result page.</p>",
    ),
  ),
  'MaxResults?': type(ServiceMaxResultsSchema).and(
    type('unknown').describe(
      "<p>The maximum number of results to include in each response (result page). It's used for a paginated request.</p> <p>If you don't specify <code>MaxResults</code>, the request retrieves all available results in a single response.</p>",
    ),
  ),
})

export type ListServicesRequest = typeof ListServicesRequestSchema.infer

export const ListTagsForResourceResponseSchema = type({
  'Tags?': type(TagListSchema).and(
    type('unknown').describe(
      'A list of the tag key-value pairs that are associated with the resource.',
    ),
  ),
})

export type ListTagsForResourceResponse = typeof ListTagsForResourceResponseSchema.infer

export const ListTagsForResourceRequestSchema = type({
  ResourceArn: type(AppRunnerResourceArnSchema).and(
    type('unknown').describe(
      '<p>The Amazon Resource Name (ARN) of the resource that a tag list is requested for.</p> <p>It must be the ARN of an App Runner resource.</p>',
    ),
  ),
})

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequestSchema.infer

export const VpcConnectorsSchema = type(VpcConnectorSchema).array()

export type VpcConnectors = typeof VpcConnectorsSchema.infer

export const ListVpcConnectorsResponseSchema = type({
  VpcConnectors: type(VpcConnectorsSchema).and(
    type('unknown').describe(
      'A list of information records for VPC connectors. In a paginated request, the request returns up to <code>MaxResults</code> records for each call.',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      "The token that you can pass in a subsequent request to get the next result page. It's returned in a paginated request.",
    ),
  ),
})

export type ListVpcConnectorsResponse = typeof ListVpcConnectorsResponseSchema.infer

export const ListVpcConnectorsRequestSchema = type({
  'MaxResults?': type(MaxResultsSchema).and(
    type('unknown').describe(
      "<p>The maximum number of results to include in each response (result page). It's used for a paginated request.</p> <p>If you don't specify <code>MaxResults</code>, the request retrieves all available results in a single response.</p>",
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      "<p>A token from a previous result page. It's used for a paginated request. The request retrieves the next result page. All other parameter values must be identical to the ones that are specified in the initial request.</p> <p>If you don't specify <code>NextToken</code>, the request retrieves the first result page.</p>",
    ),
  ),
})

export type ListVpcConnectorsRequest = typeof ListVpcConnectorsRequestSchema.infer

export const VpcIngressConnectionSummarySchema = type({
  'VpcIngressConnectionArn?': type(AppRunnerResourceArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the VPC Ingress Connection. '),
  ),
  'ServiceArn?': type(AppRunnerResourceArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the service associated with the VPC Ingress Connection. ',
    ),
  ),
}).describe(
  'Provides summary information about an VPC Ingress Connection, which includes its VPC Ingress Connection ARN and its associated Service ARN.',
)

export type VpcIngressConnectionSummary = typeof VpcIngressConnectionSummarySchema.infer

export const VpcIngressConnectionSummaryListSchema = type(VpcIngressConnectionSummarySchema).array()

export type VpcIngressConnectionSummaryList = typeof VpcIngressConnectionSummaryListSchema.infer

export const ListVpcIngressConnectionsResponseSchema = type({
  VpcIngressConnectionSummaryList: type(VpcIngressConnectionSummaryListSchema).and(
    type('unknown').describe(
      'A list of summary information records for VPC Ingress Connections. In a paginated request, the request returns up to <code>MaxResults</code> records for each call.',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      "The token that you can pass in a subsequent request to get the next result page. It's returned in a paginated request.",
    ),
  ),
})

export type ListVpcIngressConnectionsResponse = typeof ListVpcIngressConnectionsResponseSchema.infer

export const ListVpcIngressConnectionsFilterSchema = type({
  'ServiceArn?': type(AppRunnerResourceArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of a service to filter by. '),
  ),
  'VpcEndpointId?': type(StringSchema).and(
    type('unknown').describe('The ID of a VPC Endpoint to filter by. '),
  ),
}).describe(
  'Returns a list of VPC Ingress Connections based on the filter provided. It can return either <code>ServiceArn</code> or <code>VpcEndpointId</code>, or both.',
)

export type ListVpcIngressConnectionsFilter = typeof ListVpcIngressConnectionsFilterSchema.infer

export const ListVpcIngressConnectionsRequestSchema = type({
  'Filter?': type(ListVpcIngressConnectionsFilterSchema).and(
    type('unknown').describe(
      'The VPC Ingress Connections to be listed based on either the Service Arn or Vpc Endpoint Id, or both.',
    ),
  ),
  'MaxResults?': type(MaxResultsSchema).and(
    type('unknown').describe(
      "<p>The maximum number of results to include in each response (result page). It's used for a paginated request.</p> <p>If you don't specify <code>MaxResults</code>, the request retrieves all available results in a single response.</p>",
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      "<p>A token from a previous result page. It's used for a paginated request. The request retrieves the next result page. All other parameter values must be identical to the ones that are specified in the initial request.</p> <p>If you don't specify <code>NextToken</code>, the request retrieves the first result page.</p>",
    ),
  ),
})

export type ListVpcIngressConnectionsRequest = typeof ListVpcIngressConnectionsRequestSchema.infer

export const PauseServiceResponseSchema = type({
  Service: type(ServiceSchema).and(
    type('unknown').describe(
      'A description of the App Runner service that this request just paused.',
    ),
  ),
  'OperationId?': type(UUIDSchema).and(
    type('unknown').describe(
      "The unique ID of the asynchronous operation that this request started. You can use it combined with the <a>ListOperations</a> call to track the operation's progress.",
    ),
  ),
})

export type PauseServiceResponse = typeof PauseServiceResponseSchema.infer

export const PauseServiceRequestSchema = type({
  ServiceArn: type(AppRunnerResourceArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the App Runner service that you want to pause.',
    ),
  ),
})

export type PauseServiceRequest = typeof PauseServiceRequestSchema.infer

export const ResumeServiceResponseSchema = type({
  Service: type(ServiceSchema).and(
    type('unknown').describe(
      'A description of the App Runner service that this request just resumed.',
    ),
  ),
  'OperationId?': type(UUIDSchema).and(
    type('unknown').describe(
      "The unique ID of the asynchronous operation that this request started. You can use it combined with the <a>ListOperations</a> call to track the operation's progress.",
    ),
  ),
})

export type ResumeServiceResponse = typeof ResumeServiceResponseSchema.infer

export const ResumeServiceRequestSchema = type({
  ServiceArn: type(AppRunnerResourceArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the App Runner service that you want to resume.',
    ),
  ),
})

export type ResumeServiceRequest = typeof ResumeServiceRequestSchema.infer

export const StartDeploymentResponseSchema = type({
  OperationId: type(UUIDSchema).and(
    type('unknown').describe(
      "The unique ID of the asynchronous operation that this request started. You can use it combined with the <a>ListOperations</a> call to track the operation's progress.",
    ),
  ),
})

export type StartDeploymentResponse = typeof StartDeploymentResponseSchema.infer

export const StartDeploymentRequestSchema = type({
  ServiceArn: type(AppRunnerResourceArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the App Runner service that you want to manually deploy to.',
    ),
  ),
})

export type StartDeploymentRequest = typeof StartDeploymentRequestSchema.infer

export const TagResourceResponseSchema = type({})

export type TagResourceResponse = typeof TagResourceResponseSchema.infer

export const TagResourceRequestSchema = type({
  ResourceArn: type(AppRunnerResourceArnSchema).and(
    type('unknown').describe(
      '<p>The Amazon Resource Name (ARN) of the resource that you want to update tags for.</p> <p>It must be the ARN of an App Runner resource.</p>',
    ),
  ),
  Tags: type(TagListSchema).and(
    type('unknown').describe(
      'A list of tag key-value pairs to add or update. If a key is new to the resource, the tag is added with the provided value. If a key is already associated with the resource, the value of the tag is updated.',
    ),
  ),
})

export type TagResourceRequest = typeof TagResourceRequestSchema.infer

export const UntagResourceResponseSchema = type({})

export type UntagResourceResponse = typeof UntagResourceResponseSchema.infer

export const TagKeyListSchema = type(TagKeySchema).array()

export type TagKeyList = typeof TagKeyListSchema.infer

export const UntagResourceRequestSchema = type({
  ResourceArn: type(AppRunnerResourceArnSchema).and(
    type('unknown').describe(
      '<p>The Amazon Resource Name (ARN) of the resource that you want to remove tags from.</p> <p>It must be the ARN of an App Runner resource.</p>',
    ),
  ),
  TagKeys: type(TagKeyListSchema).and(
    type('unknown').describe('A list of tag keys that you want to remove.'),
  ),
})

export type UntagResourceRequest = typeof UntagResourceRequestSchema.infer

export const UpdateServiceResponseSchema = type({
  Service: type(ServiceSchema).and(
    type('unknown').describe(
      'A description of the App Runner service updated by this request. All configuration values in the returned <code>Service</code> structure reflect configuration changes that are being applied by this request.',
    ),
  ),
  OperationId: type(UUIDSchema).and(
    type('unknown').describe(
      "The unique ID of the asynchronous operation that this request started. You can use it combined with the <a>ListOperations</a> call to track the operation's progress.",
    ),
  ),
})

export type UpdateServiceResponse = typeof UpdateServiceResponseSchema.infer

export const UpdateServiceRequestSchema = type({
  ServiceArn: type(AppRunnerResourceArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the App Runner service that you want to update.',
    ),
  ),
  'SourceConfiguration?': type(SourceConfigurationSchema).and(
    type('unknown').describe(
      "<p>The source configuration to apply to the App Runner service.</p> <p>You can change the configuration of the code or image repository that the service uses. However, you can't switch from code to image or the other way around. This means that you must provide the same structure member of <code>SourceConfiguration</code> that you originally included when you created the service. Specifically, you can include either <code>CodeRepository</code> or <code>ImageRepository</code>. To update the source configuration, set the values to members of the structure that you include.</p>",
    ),
  ),
  'InstanceConfiguration?': type(InstanceConfigurationSchema).and(
    type('unknown').describe(
      'The runtime configuration to apply to instances (scaling units) of your service.',
    ),
  ),
  'AutoScalingConfigurationArn?': type(AppRunnerResourceArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of an App Runner automatic scaling configuration resource that you want to associate with the App Runner service.',
    ),
  ),
  'HealthCheckConfiguration?': type(HealthCheckConfigurationSchema).and(
    type('unknown').describe(
      'The settings for the health check that App Runner performs to monitor the health of the App Runner service.',
    ),
  ),
  'NetworkConfiguration?': type(NetworkConfigurationSchema).and(
    type('unknown').describe(
      'Configuration settings related to network traffic of the web application that the App Runner service runs.',
    ),
  ),
  'ObservabilityConfiguration?': type(ServiceObservabilityConfigurationSchema).and(
    type('unknown').describe('The observability configuration of your service.'),
  ),
})

export type UpdateServiceRequest = typeof UpdateServiceRequestSchema.infer

export const UpdateVpcIngressConnectionResponseSchema = type({
  VpcIngressConnection: type(VpcIngressConnectionSchema).and(
    type('unknown').describe(
      "A description of the App Runner VPC Ingress Connection resource that's updated by this request.",
    ),
  ),
})

export type UpdateVpcIngressConnectionResponse =
  typeof UpdateVpcIngressConnectionResponseSchema.infer

export const UpdateVpcIngressConnectionRequestSchema = type({
  VpcIngressConnectionArn: type(AppRunnerResourceArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (Arn) for the App Runner VPC Ingress Connection resource that you want to update.',
    ),
  ),
  IngressVpcConfiguration: type(IngressVpcConfigurationSchema).and(
    type('unknown').describe(
      'Specifications for the customer’s Amazon VPC and the related Amazon Web Services PrivateLink VPC endpoint that are used to update the VPC Ingress Connection resource.',
    ),
  ),
})

export type UpdateVpcIngressConnectionRequest = typeof UpdateVpcIngressConnectionRequestSchema.infer

export const RuntimeEnvironmentSecretsNameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))

export type RuntimeEnvironmentSecretsName = typeof RuntimeEnvironmentSecretsNameSchema.infer

export const RuntimeEnvironmentVariablesKeySchema = type('string')
  .and(/.*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 51200 || ctx.mustBe('at most 51200 characters'))

export type RuntimeEnvironmentVariablesKey = typeof RuntimeEnvironmentVariablesKeySchema.infer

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

export const postXAmzTargetAppRunnerAssociateCustomDomainHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AppRunner.AssociateCustomDomain'",
    })['~standard'],
  },
  json: { '~standard': AssociateCustomDomainRequestSchema['~standard'] },
  response: { '~standard': AssociateCustomDomainResponseSchema['~standard'] },
})

export const postXAmzTargetAppRunnerCreateAutoScalingConfigurationHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AppRunner.CreateAutoScalingConfiguration'",
    })['~standard'],
  },
  json: { '~standard': CreateAutoScalingConfigurationRequestSchema['~standard'] },
  response: { '~standard': CreateAutoScalingConfigurationResponseSchema['~standard'] },
})

export const postXAmzTargetAppRunnerCreateConnectionHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AppRunner.CreateConnection'",
    })['~standard'],
  },
  json: { '~standard': CreateConnectionRequestSchema['~standard'] },
  response: { '~standard': CreateConnectionResponseSchema['~standard'] },
})

export const postXAmzTargetAppRunnerCreateObservabilityConfigurationHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AppRunner.CreateObservabilityConfiguration'",
    })['~standard'],
  },
  json: { '~standard': CreateObservabilityConfigurationRequestSchema['~standard'] },
  response: { '~standard': CreateObservabilityConfigurationResponseSchema['~standard'] },
})

export const postXAmzTargetAppRunnerCreateServiceHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AppRunner.CreateService'",
    })['~standard'],
  },
  json: { '~standard': CreateServiceRequestSchema['~standard'] },
  response: { '~standard': CreateServiceResponseSchema['~standard'] },
})

export const postXAmzTargetAppRunnerCreateVpcConnectorHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AppRunner.CreateVpcConnector'",
    })['~standard'],
  },
  json: { '~standard': CreateVpcConnectorRequestSchema['~standard'] },
  response: { '~standard': CreateVpcConnectorResponseSchema['~standard'] },
})

export const postXAmzTargetAppRunnerCreateVpcIngressConnectionHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AppRunner.CreateVpcIngressConnection'",
    })['~standard'],
  },
  json: { '~standard': CreateVpcIngressConnectionRequestSchema['~standard'] },
  response: { '~standard': CreateVpcIngressConnectionResponseSchema['~standard'] },
})

export const postXAmzTargetAppRunnerDeleteAutoScalingConfigurationHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AppRunner.DeleteAutoScalingConfiguration'",
    })['~standard'],
  },
  json: { '~standard': DeleteAutoScalingConfigurationRequestSchema['~standard'] },
  response: { '~standard': DeleteAutoScalingConfigurationResponseSchema['~standard'] },
})

export const postXAmzTargetAppRunnerDeleteConnectionHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AppRunner.DeleteConnection'",
    })['~standard'],
  },
  json: { '~standard': DeleteConnectionRequestSchema['~standard'] },
  response: { '~standard': DeleteConnectionResponseSchema['~standard'] },
})

export const postXAmzTargetAppRunnerDeleteObservabilityConfigurationHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AppRunner.DeleteObservabilityConfiguration'",
    })['~standard'],
  },
  json: { '~standard': DeleteObservabilityConfigurationRequestSchema['~standard'] },
  response: { '~standard': DeleteObservabilityConfigurationResponseSchema['~standard'] },
})

export const postXAmzTargetAppRunnerDeleteServiceHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AppRunner.DeleteService'",
    })['~standard'],
  },
  json: { '~standard': DeleteServiceRequestSchema['~standard'] },
  response: { '~standard': DeleteServiceResponseSchema['~standard'] },
})

export const postXAmzTargetAppRunnerDeleteVpcConnectorHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AppRunner.DeleteVpcConnector'",
    })['~standard'],
  },
  json: { '~standard': DeleteVpcConnectorRequestSchema['~standard'] },
  response: { '~standard': DeleteVpcConnectorResponseSchema['~standard'] },
})

export const postXAmzTargetAppRunnerDeleteVpcIngressConnectionHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AppRunner.DeleteVpcIngressConnection'",
    })['~standard'],
  },
  json: { '~standard': DeleteVpcIngressConnectionRequestSchema['~standard'] },
  response: { '~standard': DeleteVpcIngressConnectionResponseSchema['~standard'] },
})

export const postXAmzTargetAppRunnerDescribeAutoScalingConfigurationHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AppRunner.DescribeAutoScalingConfiguration'",
    })['~standard'],
  },
  json: { '~standard': DescribeAutoScalingConfigurationRequestSchema['~standard'] },
  response: { '~standard': DescribeAutoScalingConfigurationResponseSchema['~standard'] },
})

export const postXAmzTargetAppRunnerDescribeCustomDomainsHandler = defineHandler({
  query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AppRunner.DescribeCustomDomains'",
    })['~standard'],
  },
  json: { '~standard': DescribeCustomDomainsRequestSchema['~standard'] },
  response: { '~standard': DescribeCustomDomainsResponseSchema['~standard'] },
})

export const postXAmzTargetAppRunnerDescribeObservabilityConfigurationHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AppRunner.DescribeObservabilityConfiguration'",
    })['~standard'],
  },
  json: { '~standard': DescribeObservabilityConfigurationRequestSchema['~standard'] },
  response: { '~standard': DescribeObservabilityConfigurationResponseSchema['~standard'] },
})

export const postXAmzTargetAppRunnerDescribeServiceHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AppRunner.DescribeService'",
    })['~standard'],
  },
  json: { '~standard': DescribeServiceRequestSchema['~standard'] },
  response: { '~standard': DescribeServiceResponseSchema['~standard'] },
})

export const postXAmzTargetAppRunnerDescribeVpcConnectorHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AppRunner.DescribeVpcConnector'",
    })['~standard'],
  },
  json: { '~standard': DescribeVpcConnectorRequestSchema['~standard'] },
  response: { '~standard': DescribeVpcConnectorResponseSchema['~standard'] },
})

export const postXAmzTargetAppRunnerDescribeVpcIngressConnectionHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AppRunner.DescribeVpcIngressConnection'",
    })['~standard'],
  },
  json: { '~standard': DescribeVpcIngressConnectionRequestSchema['~standard'] },
  response: { '~standard': DescribeVpcIngressConnectionResponseSchema['~standard'] },
})

export const postXAmzTargetAppRunnerDisassociateCustomDomainHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AppRunner.DisassociateCustomDomain'",
    })['~standard'],
  },
  json: { '~standard': DisassociateCustomDomainRequestSchema['~standard'] },
  response: { '~standard': DisassociateCustomDomainResponseSchema['~standard'] },
})

export const postXAmzTargetAppRunnerListAutoScalingConfigurationsHandler = defineHandler({
  query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AppRunner.ListAutoScalingConfigurations'",
    })['~standard'],
  },
  json: { '~standard': ListAutoScalingConfigurationsRequestSchema['~standard'] },
  response: { '~standard': ListAutoScalingConfigurationsResponseSchema['~standard'] },
})

export const postXAmzTargetAppRunnerListConnectionsHandler = defineHandler({
  query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AppRunner.ListConnections'",
    })['~standard'],
  },
  json: { '~standard': ListConnectionsRequestSchema['~standard'] },
  response: { '~standard': ListConnectionsResponseSchema['~standard'] },
})

export const postXAmzTargetAppRunnerListObservabilityConfigurationsHandler = defineHandler({
  query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AppRunner.ListObservabilityConfigurations'",
    })['~standard'],
  },
  json: { '~standard': ListObservabilityConfigurationsRequestSchema['~standard'] },
  response: { '~standard': ListObservabilityConfigurationsResponseSchema['~standard'] },
})

export const postXAmzTargetAppRunnerListOperationsHandler = defineHandler({
  query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AppRunner.ListOperations'",
    })['~standard'],
  },
  json: { '~standard': ListOperationsRequestSchema['~standard'] },
  response: { '~standard': ListOperationsResponseSchema['~standard'] },
})

export const postXAmzTargetAppRunnerListServicesHandler = defineHandler({
  query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AppRunner.ListServices'",
    })['~standard'],
  },
  json: { '~standard': ListServicesRequestSchema['~standard'] },
  response: { '~standard': ListServicesResponseSchema['~standard'] },
})

export const postXAmzTargetAppRunnerListTagsForResourceHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AppRunner.ListTagsForResource'",
    })['~standard'],
  },
  json: { '~standard': ListTagsForResourceRequestSchema['~standard'] },
  response: { '~standard': ListTagsForResourceResponseSchema['~standard'] },
})

export const postXAmzTargetAppRunnerListVpcConnectorsHandler = defineHandler({
  query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AppRunner.ListVpcConnectors'",
    })['~standard'],
  },
  json: { '~standard': ListVpcConnectorsRequestSchema['~standard'] },
  response: { '~standard': ListVpcConnectorsResponseSchema['~standard'] },
})

export const postXAmzTargetAppRunnerListVpcIngressConnectionsHandler = defineHandler({
  query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AppRunner.ListVpcIngressConnections'",
    })['~standard'],
  },
  json: { '~standard': ListVpcIngressConnectionsRequestSchema['~standard'] },
  response: { '~standard': ListVpcIngressConnectionsResponseSchema['~standard'] },
})

export const postXAmzTargetAppRunnerPauseServiceHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AppRunner.PauseService'",
    })['~standard'],
  },
  json: { '~standard': PauseServiceRequestSchema['~standard'] },
  response: { '~standard': PauseServiceResponseSchema['~standard'] },
})

export const postXAmzTargetAppRunnerResumeServiceHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AppRunner.ResumeService'",
    })['~standard'],
  },
  json: { '~standard': ResumeServiceRequestSchema['~standard'] },
  response: { '~standard': ResumeServiceResponseSchema['~standard'] },
})

export const postXAmzTargetAppRunnerStartDeploymentHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AppRunner.StartDeployment'",
    })['~standard'],
  },
  json: { '~standard': StartDeploymentRequestSchema['~standard'] },
  response: { '~standard': StartDeploymentResponseSchema['~standard'] },
})

export const postXAmzTargetAppRunnerTagResourceHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AppRunner.TagResource'",
    })['~standard'],
  },
  json: { '~standard': TagResourceRequestSchema['~standard'] },
  response: { '~standard': TagResourceResponseSchema['~standard'] },
})

export const postXAmzTargetAppRunnerUntagResourceHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AppRunner.UntagResource'",
    })['~standard'],
  },
  json: { '~standard': UntagResourceRequestSchema['~standard'] },
  response: { '~standard': UntagResourceResponseSchema['~standard'] },
})

export const postXAmzTargetAppRunnerUpdateServiceHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AppRunner.UpdateService'",
    })['~standard'],
  },
  json: { '~standard': UpdateServiceRequestSchema['~standard'] },
  response: { '~standard': UpdateServiceResponseSchema['~standard'] },
})

export const postXAmzTargetAppRunnerUpdateVpcIngressConnectionHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AppRunner.UpdateVpcIngressConnection'",
    })['~standard'],
  },
  json: { '~standard': UpdateVpcIngressConnectionRequestSchema['~standard'] },
  response: { '~standard': UpdateVpcIngressConnectionResponseSchema['~standard'] },
})
