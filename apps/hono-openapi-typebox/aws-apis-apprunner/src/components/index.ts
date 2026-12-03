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

export const StringSchema = Type.String({
  ref: 'String',
  pattern: '.*',
  minLength: 0,
  maxLength: 51200,
})

export type String = Static<typeof StringSchema>

export const AppRunnerResourceArnSchema = Type.String({
  ref: 'AppRunnerResourceArn',
  pattern:
    'arn:aws(-[\\w]+)*:[a-z0-9-\\\\.]{0,63}:[a-z0-9-\\\\.]{0,63}:[0-9]{12}:(\\w|\\/|-){1,1011}',
  minLength: 1,
  maxLength: 1011,
})

export type AppRunnerResourceArn = Static<typeof AppRunnerResourceArnSchema>

export const DomainNameSchema = Type.String({
  ref: 'DomainName',
  pattern: '[A-Za-z0-9*.-]{1,255}',
  minLength: 1,
  maxLength: 255,
})

export type DomainName = Static<typeof DomainNameSchema>

export const NullableBooleanSchema = Type.Boolean({ ref: 'NullableBoolean' })

export type NullableBoolean = Static<typeof NullableBooleanSchema>

export const CertificateValidationRecordStatusSchema = Type.Union(
  [Type.Literal('PENDING_VALIDATION'), Type.Literal('SUCCESS'), Type.Literal('FAILED')],
  { ref: 'CertificateValidationRecordStatus' },
)

export type CertificateValidationRecordStatus = Static<
  typeof CertificateValidationRecordStatusSchema
>

export const CertificateValidationRecordSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The certificate CNAME record name.' }),
      ]),
    ),
    Type: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The record type, always <code>CNAME</code>.' }),
      ]),
    ),
    Value: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The certificate CNAME record value.' }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        CertificateValidationRecordStatusSchema,
        Type.Any({
          description:
            'The current state of the certificate CNAME record validation. It should change to <code>SUCCESS</code> after App Runner completes validation with your DNS.',
        }),
      ]),
    ),
  },
  {
    ref: 'CertificateValidationRecord',
    description:
      'Describes a certificate CNAME record to add to your DNS. For more information, see <a href="https://docs.aws.amazon.com/apprunner/latest/api/API_AssociateCustomDomain.html">AssociateCustomDomain</a>.',
  },
)

export type CertificateValidationRecord = Static<typeof CertificateValidationRecordSchema>

export const CertificateValidationRecordListSchema = Type.Array(CertificateValidationRecordSchema, {
  ref: 'CertificateValidationRecordList',
})

export type CertificateValidationRecordList = Static<typeof CertificateValidationRecordListSchema>

export const CustomDomainAssociationStatusSchema = Type.Union(
  [
    Type.Literal('CREATING'),
    Type.Literal('CREATE_FAILED'),
    Type.Literal('ACTIVE'),
    Type.Literal('DELETING'),
    Type.Literal('DELETE_FAILED'),
    Type.Literal('PENDING_CERTIFICATE_DNS_VALIDATION'),
    Type.Literal('BINDING_CERTIFICATE'),
  ],
  { ref: 'CustomDomainAssociationStatus' },
)

export type CustomDomainAssociationStatus = Static<typeof CustomDomainAssociationStatusSchema>

export const CustomDomainSchema = Type.Object(
  {
    DomainName: Type.Intersect([
      DomainNameSchema,
      Type.Any({
        description:
          'An associated custom domain endpoint. It can be a root domain (for example, <code>example.com</code>), a subdomain (for example, <code>login.example.com</code> or <code>admin.login.example.com</code>), or a wildcard (for example, <code>*.example.com</code>).',
      }),
    ]),
    EnableWWWSubdomain: Type.Intersect([
      NullableBooleanSchema,
      Type.Any({
        description:
          'When <code>true</code>, the subdomain <code>www.<i>DomainName</i> </code> is associated with the App Runner service in addition to the base domain.',
      }),
    ]),
    CertificateValidationRecords: Type.Optional(
      Type.Intersect([
        CertificateValidationRecordListSchema,
        Type.Any({
          description: "A list of certificate CNAME records that's used for this domain name.",
        }),
      ]),
    ),
    Status: Type.Intersect([
      CustomDomainAssociationStatusSchema,
      Type.Any({ description: 'The current state of the domain name association.' }),
    ]),
  },
  {
    ref: 'CustomDomain',
    description: "Describes a custom domain that's associated with an App Runner service.",
  },
)

export type CustomDomain = Static<typeof CustomDomainSchema>

export const VpcDNSTargetSchema = Type.Object(
  {
    VpcIngressConnectionArn: Type.Optional(
      Type.Intersect([
        AppRunnerResourceArnSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the VPC Ingress Connection that is associated with your service.',
        }),
      ]),
    ),
    VpcId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The ID of the Amazon VPC that is associated with the custom domain name of the target DNS.',
        }),
      ]),
    ),
    DomainName: Type.Optional(
      Type.Intersect([
        DomainNameSchema,
        Type.Any({
          description: 'The domain name of your target DNS that is associated with the Amazon VPC.',
        }),
      ]),
    ),
  },
  { ref: 'VpcDNSTarget', description: 'DNS Target record for a custom domain of this Amazon VPC.' },
)

export type VpcDNSTarget = Static<typeof VpcDNSTargetSchema>

export const VpcDNSTargetListSchema = Type.Array(VpcDNSTargetSchema, { ref: 'VpcDNSTargetList' })

export type VpcDNSTargetList = Static<typeof VpcDNSTargetListSchema>

export const AssociateCustomDomainResponseSchema = Type.Object(
  {
    DNSTarget: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The App Runner subdomain of the App Runner service. The custom domain name is mapped to this target name.',
      }),
    ]),
    ServiceArn: Type.Intersect([
      AppRunnerResourceArnSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the App Runner service with which a custom domain name is associated.',
      }),
    ]),
    CustomDomain: Type.Intersect([
      CustomDomainSchema,
      Type.Any({ description: "A description of the domain name that's being associated." }),
    ]),
    VpcDNSTargets: Type.Intersect([
      VpcDNSTargetListSchema,
      Type.Any({ description: 'DNS Target records for the custom domains of this Amazon VPC. ' }),
    ]),
  },
  { ref: 'AssociateCustomDomainResponse' },
)

export type AssociateCustomDomainResponse = Static<typeof AssociateCustomDomainResponseSchema>

export const AssociateCustomDomainRequestSchema = Type.Object(
  {
    ServiceArn: Type.Intersect([
      AppRunnerResourceArnSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the App Runner service that you want to associate a custom domain name with.',
      }),
    ]),
    DomainName: Type.Intersect([
      DomainNameSchema,
      Type.Any({
        description:
          'A custom domain endpoint to associate. Specify a root domain (for example, <code>example.com</code>), a subdomain (for example, <code>login.example.com</code> or <code>admin.login.example.com</code>), or a wildcard (for example, <code>*.example.com</code>).',
      }),
    ]),
    EnableWWWSubdomain: Type.Optional(
      Type.Intersect([
        NullableBooleanSchema,
        Type.Any({
          description:
            '<p>Set to <code>true</code> to associate the subdomain <code>www.<i>DomainName</i> </code> with the App Runner service in addition to the base domain.</p> <p>Default: <code>true</code> </p>',
        }),
      ]),
    ),
  },
  { ref: 'AssociateCustomDomainRequest' },
)

export type AssociateCustomDomainRequest = Static<typeof AssociateCustomDomainRequestSchema>

export const InvalidRequestExceptionSchema = Type.Any({ ref: 'InvalidRequestException' })

export type InvalidRequestException = Static<typeof InvalidRequestExceptionSchema>

export const InternalServiceErrorExceptionSchema = Type.Any({
  ref: 'InternalServiceErrorException',
})

export type InternalServiceErrorException = Static<typeof InternalServiceErrorExceptionSchema>

export const InvalidStateExceptionSchema = Type.Any({ ref: 'InvalidStateException' })

export type InvalidStateException = Static<typeof InvalidStateExceptionSchema>

export const AutoScalingConfigurationNameSchema = Type.String({
  ref: 'AutoScalingConfigurationName',
  pattern: '[A-Za-z0-9][A-Za-z0-9\\-_]{3,31}',
  minLength: 4,
  maxLength: 32,
})

export type AutoScalingConfigurationName = Static<typeof AutoScalingConfigurationNameSchema>

export const IntegerSchema = Type.Integer({ ref: 'Integer' })

export type Integer = Static<typeof IntegerSchema>

export const BooleanSchema = Type.Boolean({ ref: 'Boolean' })

export type Boolean = Static<typeof BooleanSchema>

export const AutoScalingConfigurationStatusSchema = Type.Union(
  [Type.Literal('ACTIVE'), Type.Literal('INACTIVE')],
  { ref: 'AutoScalingConfigurationStatus' },
)

export type AutoScalingConfigurationStatus = Static<typeof AutoScalingConfigurationStatusSchema>

export const TimestampSchema = Type.String({ ref: 'Timestamp', format: 'date-time' })

export type Timestamp = Static<typeof TimestampSchema>

export const AutoScalingConfigurationSchema = Type.Object(
  {
    AutoScalingConfigurationArn: Type.Optional(
      Type.Intersect([
        AppRunnerResourceArnSchema,
        Type.Any({
          description: 'The Amazon Resource Name (ARN) of this auto scaling configuration.',
        }),
      ]),
    ),
    AutoScalingConfigurationName: Type.Optional(
      Type.Intersect([
        AutoScalingConfigurationNameSchema,
        Type.Any({
          description:
            'The customer-provided auto scaling configuration name. It can be used in multiple revisions of a configuration.',
        }),
      ]),
    ),
    AutoScalingConfigurationRevision: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            'The revision of this auto scaling configuration. It\'s unique among all the active configurations (<code>"Status": "ACTIVE"</code>) that share the same <code>AutoScalingConfigurationName</code>.',
        }),
      ]),
    ),
    Latest: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            "It's set to <code>true</code> for the configuration with the highest <code>Revision</code> among all configurations that share the same <code>AutoScalingConfigurationName</code>. It's set to <code>false</code> otherwise.",
        }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        AutoScalingConfigurationStatusSchema,
        Type.Any({
          description:
            "The current state of the auto scaling configuration. If the status of a configuration revision is <code>INACTIVE</code>, it was deleted and can't be used. Inactive configuration revisions are permanently removed some time after they are deleted.",
        }),
      ]),
    ),
    MaxConcurrency: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            'The maximum number of concurrent requests that an instance processes. If the number of concurrent requests exceeds this limit, App Runner scales the service up.',
        }),
      ]),
    ),
    MinSize: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            '<p>The minimum number of instances that App Runner provisions for a service. The service always has at least <code>MinSize</code> provisioned instances. Some of them actively serve traffic. The rest of them (provisioned and inactive instances) are a cost-effective compute capacity reserve and are ready to be quickly activated. You pay for memory usage of all the provisioned instances. You pay for CPU usage of only the active subset.</p> <p>App Runner temporarily doubles the number of provisioned instances during deployments, to maintain the same capacity for both old and new code.</p>',
        }),
      ]),
    ),
    MaxSize: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            'The maximum number of instances that a service scales up to. At most <code>MaxSize</code> instances actively serve traffic for your service.',
        }),
      ]),
    ),
    CreatedAt: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            "The time when the auto scaling configuration was created. It's in Unix time stamp format.",
        }),
      ]),
    ),
    DeletedAt: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            "The time when the auto scaling configuration was deleted. It's in Unix time stamp format.",
        }),
      ]),
    ),
  },
  {
    ref: 'AutoScalingConfiguration',
    description:
      '<p>Describes an App Runner automatic scaling configuration resource.</p> <p>A higher <code>MinSize</code> increases the spread of your App Runner service over more Availability Zones in the Amazon Web Services Region. The tradeoff is a higher minimal cost.</p> <p>A lower <code>MaxSize</code> controls your cost. The tradeoff is lower responsiveness during peak demand.</p> <p>Multiple revisions of a configuration might have the same <code>AutoScalingConfigurationName</code> and different <code>AutoScalingConfigurationRevision</code> values.</p>',
  },
)

export type AutoScalingConfiguration = Static<typeof AutoScalingConfigurationSchema>

export const CreateAutoScalingConfigurationResponseSchema = Type.Object(
  {
    AutoScalingConfiguration: Type.Intersect([
      AutoScalingConfigurationSchema,
      Type.Any({
        description:
          "A description of the App Runner auto scaling configuration that's created by this request.",
      }),
    ]),
  },
  { ref: 'CreateAutoScalingConfigurationResponse' },
)

export type CreateAutoScalingConfigurationResponse = Static<
  typeof CreateAutoScalingConfigurationResponseSchema
>

export const ASConfigMaxConcurrencySchema = Type.Integer({
  ref: 'ASConfigMaxConcurrency',
  minimum: 1,
  maximum: 200,
})

export type ASConfigMaxConcurrency = Static<typeof ASConfigMaxConcurrencySchema>

export const ASConfigMinSizeSchema = Type.Integer({
  ref: 'ASConfigMinSize',
  minimum: 1,
  maximum: 25,
})

export type ASConfigMinSize = Static<typeof ASConfigMinSizeSchema>

export const ASConfigMaxSizeSchema = Type.Integer({ ref: 'ASConfigMaxSize', minimum: 1 })

export type ASConfigMaxSize = Static<typeof ASConfigMaxSizeSchema>

export const TagKeySchema = Type.String({
  ref: 'TagKey',
  pattern: '^(?!aws:).+',
  minLength: 1,
  maxLength: 128,
})

export type TagKey = Static<typeof TagKeySchema>

export const TagValueSchema = Type.String({
  ref: 'TagValue',
  pattern: '.*',
  minLength: 0,
  maxLength: 256,
})

export type TagValue = Static<typeof TagValueSchema>

export const TagSchema = Type.Object(
  {
    Key: Type.Optional(
      Type.Intersect([TagKeySchema, Type.Any({ description: 'The key of the tag.' })]),
    ),
    Value: Type.Optional(
      Type.Intersect([TagValueSchema, Type.Any({ description: 'The value of the tag.' })]),
    ),
  },
  {
    ref: 'Tag',
    description:
      'Describes a tag that is applied to an App Runner resource. A tag is a metadata item consisting of a key-value pair.',
  },
)

export type Tag = Static<typeof TagSchema>

export const TagListSchema = Type.Array(TagSchema, { ref: 'TagList' })

export type TagList = Static<typeof TagListSchema>

export const CreateAutoScalingConfigurationRequestSchema = Type.Object(
  {
    AutoScalingConfigurationName: Type.Intersect([
      AutoScalingConfigurationNameSchema,
      Type.Any({
        description:
          "<p>A name for the auto scaling configuration. When you use it for the first time in an Amazon Web Services Region, App Runner creates revision number <code>1</code> of this name. When you use the same name in subsequent calls, App Runner creates incremental revisions of the configuration.</p> <note> <p>The name <code>DefaultConfiguration</code> is reserved (it's the configuration that App Runner uses if you don't provide a custome one). You can't use it to create a new auto scaling configuration, and you can't create a revision of it.</p> <p>When you want to use your own auto scaling configuration for your App Runner service, <i>create a configuration with a different name</i>, and then provide it when you create or update your service.</p> </note>",
      }),
    ]),
    MaxConcurrency: Type.Optional(
      Type.Intersect([
        ASConfigMaxConcurrencySchema,
        Type.Any({
          description:
            '<p>The maximum number of concurrent requests that you want an instance to process. If the number of concurrent requests exceeds this limit, App Runner scales up your service.</p> <p>Default: <code>100</code> </p>',
        }),
      ]),
    ),
    MinSize: Type.Optional(
      Type.Intersect([
        ASConfigMinSizeSchema,
        Type.Any({
          description:
            '<p>The minimum number of instances that App Runner provisions for your service. The service always has at least <code>MinSize</code> provisioned instances. Some of them actively serve traffic. The rest of them (provisioned and inactive instances) are a cost-effective compute capacity reserve and are ready to be quickly activated. You pay for memory usage of all the provisioned instances. You pay for CPU usage of only the active subset.</p> <p>App Runner temporarily doubles the number of provisioned instances during deployments, to maintain the same capacity for both old and new code.</p> <p>Default: <code>1</code> </p>',
        }),
      ]),
    ),
    MaxSize: Type.Optional(
      Type.Intersect([
        ASConfigMaxSizeSchema,
        Type.Any({
          description:
            '<p>The maximum number of instances that your service scales up to. At most <code>MaxSize</code> instances actively serve traffic for your service.</p> <p>Default: <code>25</code> </p>',
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({
          description:
            'A list of metadata items that you can associate with your auto scaling configuration resource. A tag is a key-value pair.',
        }),
      ]),
    ),
  },
  { ref: 'CreateAutoScalingConfigurationRequest' },
)

export type CreateAutoScalingConfigurationRequest = Static<
  typeof CreateAutoScalingConfigurationRequestSchema
>

export const ServiceQuotaExceededExceptionSchema = Type.Any({
  ref: 'ServiceQuotaExceededException',
})

export type ServiceQuotaExceededException = Static<typeof ServiceQuotaExceededExceptionSchema>

export const ConnectionNameSchema = Type.String({
  ref: 'ConnectionName',
  pattern: '[A-Za-z0-9][A-Za-z0-9\\-_]{3,31}',
  minLength: 4,
  maxLength: 32,
})

export type ConnectionName = Static<typeof ConnectionNameSchema>

export const ProviderTypeSchema = Type.Literal('GITHUB', { ref: 'ProviderType' })

export type ProviderType = Static<typeof ProviderTypeSchema>

export const ConnectionStatusSchema = Type.Union(
  [
    Type.Literal('PENDING_HANDSHAKE'),
    Type.Literal('AVAILABLE'),
    Type.Literal('ERROR'),
    Type.Literal('DELETED'),
  ],
  { ref: 'ConnectionStatus' },
)

export type ConnectionStatus = Static<typeof ConnectionStatusSchema>

export const ConnectionSchema = Type.Object(
  {
    ConnectionName: Type.Optional(
      Type.Intersect([
        ConnectionNameSchema,
        Type.Any({ description: 'The customer-provided connection name.' }),
      ]),
    ),
    ConnectionArn: Type.Optional(
      Type.Intersect([
        AppRunnerResourceArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of this connection.' }),
      ]),
    ),
    ProviderType: Type.Optional(
      Type.Intersect([
        ProviderTypeSchema,
        Type.Any({ description: 'The source repository provider.' }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        ConnectionStatusSchema,
        Type.Any({
          description:
            'The current state of the App Runner connection. When the state is <code>AVAILABLE</code>, you can use the connection to create an App Runner service.',
        }),
      ]),
    ),
    CreatedAt: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description: 'The App Runner connection creation time, expressed as a Unix time stamp.',
        }),
      ]),
    ),
  },
  { ref: 'Connection', description: 'Describes an App Runner connection resource.' },
)

export type Connection = Static<typeof ConnectionSchema>

export const CreateConnectionResponseSchema = Type.Object(
  {
    Connection: Type.Intersect([
      ConnectionSchema,
      Type.Any({
        description: "A description of the App Runner connection that's created by this request.",
      }),
    ]),
  },
  { ref: 'CreateConnectionResponse' },
)

export type CreateConnectionResponse = Static<typeof CreateConnectionResponseSchema>

export const CreateConnectionRequestSchema = Type.Object(
  {
    ConnectionName: Type.Intersect([
      ConnectionNameSchema,
      Type.Any({
        description:
          'A name for the new connection. It must be unique across all App Runner connections for the Amazon Web Services account in the Amazon Web Services Region.',
      }),
    ]),
    ProviderType: Type.Intersect([
      ProviderTypeSchema,
      Type.Any({ description: 'The source repository provider.' }),
    ]),
    Tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({
          description:
            'A list of metadata items that you can associate with your connection resource. A tag is a key-value pair.',
        }),
      ]),
    ),
  },
  { ref: 'CreateConnectionRequest' },
)

export type CreateConnectionRequest = Static<typeof CreateConnectionRequestSchema>

export const ObservabilityConfigurationNameSchema = Type.String({
  ref: 'ObservabilityConfigurationName',
  pattern: '[A-Za-z0-9][A-Za-z0-9\\-_]{3,31}',
  minLength: 4,
  maxLength: 32,
})

export type ObservabilityConfigurationName = Static<typeof ObservabilityConfigurationNameSchema>

export const TracingVendorSchema = Type.Literal('AWSXRAY', { ref: 'TracingVendor' })

export type TracingVendor = Static<typeof TracingVendorSchema>

export const TraceConfigurationSchema = Type.Object(
  {
    Vendor: Type.Intersect([
      TracingVendorSchema,
      Type.Any({
        description: 'The implementation provider chosen for tracing App Runner services.',
      }),
    ]),
  },
  {
    ref: 'TraceConfiguration',
    description:
      'Describes the configuration of the tracing feature within an App Runner observability configuration.',
  },
)

export type TraceConfiguration = Static<typeof TraceConfigurationSchema>

export const ObservabilityConfigurationStatusSchema = Type.Union(
  [Type.Literal('ACTIVE'), Type.Literal('INACTIVE')],
  { ref: 'ObservabilityConfigurationStatus' },
)

export type ObservabilityConfigurationStatus = Static<typeof ObservabilityConfigurationStatusSchema>

export const ObservabilityConfigurationSchema = Type.Object(
  {
    ObservabilityConfigurationArn: Type.Optional(
      Type.Intersect([
        AppRunnerResourceArnSchema,
        Type.Any({
          description: 'The Amazon Resource Name (ARN) of this observability configuration.',
        }),
      ]),
    ),
    ObservabilityConfigurationName: Type.Optional(
      Type.Intersect([
        ObservabilityConfigurationNameSchema,
        Type.Any({
          description:
            'The customer-provided observability configuration name. It can be used in multiple revisions of a configuration.',
        }),
      ]),
    ),
    TraceConfiguration: Type.Optional(
      Type.Intersect([
        TraceConfigurationSchema,
        Type.Any({
          description:
            "The configuration of the tracing feature within this observability configuration. If not specified, tracing isn't enabled.",
        }),
      ]),
    ),
    ObservabilityConfigurationRevision: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            'The revision of this observability configuration. It\'s unique among all the active configurations (<code>"Status": "ACTIVE"</code>) that share the same <code>ObservabilityConfigurationName</code>.',
        }),
      ]),
    ),
    Latest: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            "It's set to <code>true</code> for the configuration with the highest <code>Revision</code> among all configurations that share the same <code>ObservabilityConfigurationName</code>. It's set to <code>false</code> otherwise.",
        }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        ObservabilityConfigurationStatusSchema,
        Type.Any({
          description:
            "The current state of the observability configuration. If the status of a configuration revision is <code>INACTIVE</code>, it was deleted and can't be used. Inactive configuration revisions are permanently removed some time after they are deleted.",
        }),
      ]),
    ),
    CreatedAt: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            "The time when the observability configuration was created. It's in Unix time stamp format.",
        }),
      ]),
    ),
    DeletedAt: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            "The time when the observability configuration was deleted. It's in Unix time stamp format.",
        }),
      ]),
    ),
  },
  {
    ref: 'ObservabilityConfiguration',
    description:
      "<p>Describes an App Runner observability configuration resource. Multiple revisions of a configuration have the same <code>ObservabilityConfigurationName</code> and different <code>ObservabilityConfigurationRevision</code> values.</p> <p>The resource is designed to configure multiple features (currently one feature, tracing). This type contains optional members that describe the configuration of these features (currently one member, <code>TraceConfiguration</code>). If a feature member isn't specified, the feature isn't enabled.</p>",
  },
)

export type ObservabilityConfiguration = Static<typeof ObservabilityConfigurationSchema>

export const CreateObservabilityConfigurationResponseSchema = Type.Object(
  {
    ObservabilityConfiguration: Type.Intersect([
      ObservabilityConfigurationSchema,
      Type.Any({
        description:
          "A description of the App Runner observability configuration that's created by this request.",
      }),
    ]),
  },
  { ref: 'CreateObservabilityConfigurationResponse' },
)

export type CreateObservabilityConfigurationResponse = Static<
  typeof CreateObservabilityConfigurationResponseSchema
>

export const CreateObservabilityConfigurationRequestSchema = Type.Object(
  {
    ObservabilityConfigurationName: Type.Intersect([
      ObservabilityConfigurationNameSchema,
      Type.Any({
        description:
          "<p>A name for the observability configuration. When you use it for the first time in an Amazon Web Services Region, App Runner creates revision number <code>1</code> of this name. When you use the same name in subsequent calls, App Runner creates incremental revisions of the configuration.</p> <note> <p>The name <code>DefaultConfiguration</code> is reserved. You can't use it to create a new observability configuration, and you can't create a revision of it.</p> <p>When you want to use your own observability configuration for your App Runner service, <i>create a configuration with a different name</i>, and then provide it when you create or update your service.</p> </note>",
      }),
    ]),
    TraceConfiguration: Type.Optional(
      Type.Intersect([
        TraceConfigurationSchema,
        Type.Any({
          description:
            "The configuration of the tracing feature within this observability configuration. If you don't specify it, App Runner doesn't enable tracing.",
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({
          description:
            'A list of metadata items that you can associate with your observability configuration resource. A tag is a key-value pair.',
        }),
      ]),
    ),
  },
  { ref: 'CreateObservabilityConfigurationRequest' },
)

export type CreateObservabilityConfigurationRequest = Static<
  typeof CreateObservabilityConfigurationRequestSchema
>

export const ServiceNameSchema = Type.String({
  ref: 'ServiceName',
  pattern: '[A-Za-z0-9][A-Za-z0-9-_]{3,39}',
  minLength: 4,
  maxLength: 40,
})

export type ServiceName = Static<typeof ServiceNameSchema>

export const ServiceIdSchema = Type.String({
  ref: 'ServiceId',
  pattern:
    '[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-5][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}',
  minLength: 32,
  maxLength: 32,
})

export type ServiceId = Static<typeof ServiceIdSchema>

export const ServiceStatusSchema = Type.Union(
  [
    Type.Literal('CREATE_FAILED'),
    Type.Literal('RUNNING'),
    Type.Literal('DELETED'),
    Type.Literal('DELETE_FAILED'),
    Type.Literal('PAUSED'),
    Type.Literal('OPERATION_IN_PROGRESS'),
  ],
  { ref: 'ServiceStatus' },
)

export type ServiceStatus = Static<typeof ServiceStatusSchema>

export const SourceCodeVersionTypeSchema = Type.Literal('BRANCH', { ref: 'SourceCodeVersionType' })

export type SourceCodeVersionType = Static<typeof SourceCodeVersionTypeSchema>

export const SourceCodeVersionSchema = Type.Object(
  {
    Type: Type.Intersect([
      SourceCodeVersionTypeSchema,
      Type.Any({
        description:
          '<p>The type of version identifier.</p> <p>For a git-based repository, branches represent versions.</p>',
      }),
    ]),
    Value: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          '<p>A source code version.</p> <p>For a git-based repository, a branch name maps to a specific version. App Runner uses the most recent commit to the branch.</p>',
      }),
    ]),
  },
  {
    ref: 'SourceCodeVersion',
    description:
      'Identifies a version of code that App Runner refers to within a source code repository.',
  },
)

export type SourceCodeVersion = Static<typeof SourceCodeVersionSchema>

export const ConfigurationSourceSchema = Type.Union(
  [Type.Literal('REPOSITORY'), Type.Literal('API')],
  { ref: 'ConfigurationSource' },
)

export type ConfigurationSource = Static<typeof ConfigurationSourceSchema>

export const RuntimeSchema = Type.Union(
  [
    Type.Literal('PYTHON_3'),
    Type.Literal('NODEJS_12'),
    Type.Literal('NODEJS_14'),
    Type.Literal('CORRETTO_8'),
    Type.Literal('CORRETTO_11'),
    Type.Literal('NODEJS_16'),
    Type.Literal('GO_1'),
    Type.Literal('DOTNET_6'),
    Type.Literal('PHP_81'),
    Type.Literal('RUBY_31'),
  ],
  { ref: 'Runtime' },
)

export type Runtime = Static<typeof RuntimeSchema>

export const BuildCommandSchema = Type.String({ ref: 'BuildCommand', pattern: '[^\\x0a\\x0d]+' })

export type BuildCommand = Static<typeof BuildCommandSchema>

export const StartCommandSchema = Type.String({ ref: 'StartCommand', pattern: '[^\\x0a\\x0d]+' })

export type StartCommand = Static<typeof StartCommandSchema>

export const RuntimeEnvironmentVariablesValueSchema = Type.String({
  ref: 'RuntimeEnvironmentVariablesValue',
  pattern: '.*',
  minLength: 0,
  maxLength: 51200,
})

export type RuntimeEnvironmentVariablesValue = Static<typeof RuntimeEnvironmentVariablesValueSchema>

export const RuntimeEnvironmentVariablesSchema = Type.Record(
  Type.String(),
  RuntimeEnvironmentVariablesValueSchema,
  { ref: 'RuntimeEnvironmentVariables' },
)

export type RuntimeEnvironmentVariables = Static<typeof RuntimeEnvironmentVariablesSchema>

export const RuntimeEnvironmentSecretsValueSchema = Type.String({
  ref: 'RuntimeEnvironmentSecretsValue',
  minLength: 1,
  maxLength: 2048,
})

export type RuntimeEnvironmentSecretsValue = Static<typeof RuntimeEnvironmentSecretsValueSchema>

export const RuntimeEnvironmentSecretsSchema = Type.Record(
  Type.String(),
  RuntimeEnvironmentSecretsValueSchema,
  { ref: 'RuntimeEnvironmentSecrets' },
)

export type RuntimeEnvironmentSecrets = Static<typeof RuntimeEnvironmentSecretsSchema>

export const CodeConfigurationValuesSchema = Type.Object(
  {
    Runtime: Type.Intersect([
      RuntimeSchema,
      Type.Any({
        description:
          'A runtime environment type for building and running an App Runner service. It represents a programming language runtime.',
      }),
    ]),
    BuildCommand: Type.Optional(
      Type.Intersect([
        BuildCommandSchema,
        Type.Any({ description: 'The command App Runner runs to build your application.' }),
      ]),
    ),
    StartCommand: Type.Optional(
      Type.Intersect([
        StartCommandSchema,
        Type.Any({ description: 'The command App Runner runs to start your application.' }),
      ]),
    ),
    Port: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The port that your application listens to in the container.</p> <p>Default: <code>8080</code> </p>',
        }),
      ]),
    ),
    RuntimeEnvironmentVariables: Type.Optional(
      Type.Intersect([
        RuntimeEnvironmentVariablesSchema,
        Type.Any({
          description:
            'The environment variables that are available to your running App Runner service. An array of key-value pairs.',
        }),
      ]),
    ),
    RuntimeEnvironmentSecrets: Type.Optional(
      Type.Intersect([
        RuntimeEnvironmentSecretsSchema,
        Type.Any({
          description:
            "<p>An array of key-value pairs representing the secrets and parameters that get referenced to your service as an environment variable. The supported values are either the full Amazon Resource Name (ARN) of the Secrets Manager secret or the full ARN of the parameter in the Amazon Web Services Systems Manager Parameter Store.</p> <note> <ul> <li> <p> If the Amazon Web Services Systems Manager Parameter Store parameter exists in the same Amazon Web Services Region as the service that you're launching, you can use either the full ARN or name of the secret. If the parameter exists in a different Region, then the full ARN must be specified. </p> </li> <li> <p> Currently, cross account referencing of Amazon Web Services Systems Manager Parameter Store parameter is not supported. </p> </li> </ul> </note>",
        }),
      ]),
    ),
  },
  {
    ref: 'CodeConfigurationValues',
    description:
      "Describes the basic configuration needed for building and running an App Runner service. This type doesn't support the full set of possible configuration options. Fur full configuration capabilities, use a <code>apprunner.yaml</code> file in the source code repository.",
  },
)

export type CodeConfigurationValues = Static<typeof CodeConfigurationValuesSchema>

export const CodeConfigurationSchema = Type.Object(
  {
    ConfigurationSource: Type.Intersect([
      ConfigurationSourceSchema,
      Type.Any({
        description:
          '<p>The source of the App Runner configuration. Values are interpreted as follows:</p> <ul> <li> <p> <code>REPOSITORY</code> – App Runner reads configuration values from the <code>apprunner.yaml</code> file in the source code repository and ignores <code>CodeConfigurationValues</code>.</p> </li> <li> <p> <code>API</code> – App Runner uses configuration values provided in <code>CodeConfigurationValues</code> and ignores the <code>apprunner.yaml</code> file in the source code repository.</p> </li> </ul>',
      }),
    ]),
    CodeConfigurationValues: Type.Optional(
      Type.Intersect([
        CodeConfigurationValuesSchema,
        Type.Any({
          description:
            'The basic configuration for building and running the App Runner service. Use it to quickly launch an App Runner service without providing a <code>apprunner.yaml</code> file in the source code repository (or ignoring the file if it exists).',
        }),
      ]),
    ),
  },
  {
    ref: 'CodeConfiguration',
    description:
      'Describes the configuration that App Runner uses to build and run an App Runner service from a source code repository.',
  },
)

export type CodeConfiguration = Static<typeof CodeConfigurationSchema>

export const CodeRepositorySchema = Type.Object(
  {
    RepositoryUrl: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The location of the repository that contains the source code.' }),
    ]),
    SourceCodeVersion: Type.Intersect([
      SourceCodeVersionSchema,
      Type.Any({
        description: 'The version that should be used within the source code repository.',
      }),
    ]),
    CodeConfiguration: Type.Optional(
      Type.Intersect([
        CodeConfigurationSchema,
        Type.Any({
          description:
            '<p>Configuration for building and running the service from a source code repository.</p> <note> <p> <code>CodeConfiguration</code> is required only for <code>CreateService</code> request.</p> </note>',
        }),
      ]),
    ),
  },
  { ref: 'CodeRepository', description: 'Describes a source code repository.' },
)

export type CodeRepository = Static<typeof CodeRepositorySchema>

export const ImageIdentifierSchema = Type.String({
  ref: 'ImageIdentifier',
  pattern:
    '([0-9]{12}.dkr.ecr.[a-z\\-]+-[0-9]{1}.amazonaws.com\\/((?:[a-z0-9]+(?:[._-][a-z0-9]+)*\\/)*[a-z0-9]+(?:[._-][a-z0-9]+)*)(:([\\w\\d+\\-=._:\\/@])+|@([\\w\\d\\:]+))?)|(^public\\.ecr\\.aws\\/.+\\/((?:[a-z0-9]+(?:[._-][a-z0-9]+)*\\/)*[a-z0-9]+(?:[._-][a-z0-9]+)*)(:([\\w\\d+\\-=._:\\/@])+|@([\\w\\d\\:]+))?)',
  minLength: 1,
  maxLength: 1024,
})

export type ImageIdentifier = Static<typeof ImageIdentifierSchema>

export const ImageConfigurationSchema = Type.Object(
  {
    RuntimeEnvironmentVariables: Type.Optional(
      Type.Intersect([
        RuntimeEnvironmentVariablesSchema,
        Type.Any({
          description:
            'Environment variables that are available to your running App Runner service. An array of key-value pairs.',
        }),
      ]),
    ),
    StartCommand: Type.Optional(
      Type.Intersect([
        StartCommandSchema,
        Type.Any({
          description:
            'An optional command that App Runner runs to start the application in the source image. If specified, this command overrides the Docker image’s default start command.',
        }),
      ]),
    ),
    Port: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The port that your application listens to in the container.</p> <p>Default: <code>8080</code> </p>',
        }),
      ]),
    ),
    RuntimeEnvironmentSecrets: Type.Optional(
      Type.Intersect([
        RuntimeEnvironmentSecretsSchema,
        Type.Any({
          description:
            "<p>An array of key-value pairs representing the secrets and parameters that get referenced to your service as an environment variable. The supported values are either the full Amazon Resource Name (ARN) of the Secrets Manager secret or the full ARN of the parameter in the Amazon Web Services Systems Manager Parameter Store.</p> <note> <ul> <li> <p> If the Amazon Web Services Systems Manager Parameter Store parameter exists in the same Amazon Web Services Region as the service that you're launching, you can use either the full ARN or name of the secret. If the parameter exists in a different Region, then the full ARN must be specified. </p> </li> <li> <p> Currently, cross account referencing of Amazon Web Services Systems Manager Parameter Store parameter is not supported. </p> </li> </ul> </note>",
        }),
      ]),
    ),
  },
  {
    ref: 'ImageConfiguration',
    description:
      'Describes the configuration that App Runner uses to run an App Runner service using an image pulled from a source image repository.',
  },
)

export type ImageConfiguration = Static<typeof ImageConfigurationSchema>

export const ImageRepositoryTypeSchema = Type.Union(
  [Type.Literal('ECR'), Type.Literal('ECR_PUBLIC')],
  { ref: 'ImageRepositoryType' },
)

export type ImageRepositoryType = Static<typeof ImageRepositoryTypeSchema>

export const ImageRepositorySchema = Type.Object(
  {
    ImageIdentifier: Type.Intersect([
      ImageIdentifierSchema,
      Type.Any({
        description:
          '<p>The identifier of an image.</p> <p>For an image in Amazon Elastic Container Registry (Amazon ECR), this is an image name. For the image name format, see <a href="https://docs.aws.amazon.com/AmazonECR/latest/userguide/docker-pull-ecr-image.html">Pulling an image</a> in the <i>Amazon ECR User Guide</i>.</p>',
      }),
    ]),
    ImageConfiguration: Type.Optional(
      Type.Intersect([
        ImageConfigurationSchema,
        Type.Any({ description: 'Configuration for running the identified image.' }),
      ]),
    ),
    ImageRepositoryType: Type.Intersect([
      ImageRepositoryTypeSchema,
      Type.Any({
        description:
          'The type of the image repository. This reflects the repository provider and whether the repository is private or public.',
      }),
    ]),
  },
  { ref: 'ImageRepository', description: 'Describes a source image repository.' },
)

export type ImageRepository = Static<typeof ImageRepositorySchema>

export const RoleArnSchema = Type.String({
  ref: 'RoleArn',
  pattern:
    'arn:(aws|aws-us-gov|aws-cn|aws-iso|aws-iso-b):iam::[0-9]{12}:(role|role\\/service-role)\\/[\\w+=,.@\\-/]{1,1000}',
  minLength: 29,
  maxLength: 1024,
})

export type RoleArn = Static<typeof RoleArnSchema>

export const AuthenticationConfigurationSchema = Type.Object(
  {
    ConnectionArn: Type.Optional(
      Type.Intersect([
        AppRunnerResourceArnSchema,
        Type.Any({
          description:
            "The Amazon Resource Name (ARN) of the App Runner connection that enables the App Runner service to connect to a source repository. It's required for GitHub code repositories.",
        }),
      ]),
    ),
    AccessRoleArn: Type.Optional(
      Type.Intersect([
        RoleArnSchema,
        Type.Any({
          description:
            "The Amazon Resource Name (ARN) of the IAM role that grants the App Runner service access to a source repository. It's required for ECR image repositories (but not for ECR Public repositories).",
        }),
      ]),
    ),
  },
  {
    ref: 'AuthenticationConfiguration',
    description:
      'Describes resources needed to authenticate access to some source repositories. The specific resource depends on the repository provider.',
  },
)

export type AuthenticationConfiguration = Static<typeof AuthenticationConfigurationSchema>

export const SourceConfigurationSchema = Type.Object(
  {
    CodeRepository: Type.Optional(
      Type.Intersect([
        CodeRepositorySchema,
        Type.Any({
          description:
            '<p>The description of a source code repository.</p> <p>You must provide either this member or <code>ImageRepository</code> (but not both).</p>',
        }),
      ]),
    ),
    ImageRepository: Type.Optional(
      Type.Intersect([
        ImageRepositorySchema,
        Type.Any({
          description:
            '<p>The description of a source image repository.</p> <p>You must provide either this member or <code>CodeRepository</code> (but not both).</p>',
        }),
      ]),
    ),
    AutoDeploymentsEnabled: Type.Optional(
      Type.Intersect([
        NullableBooleanSchema,
        Type.Any({
          description:
            "<p>If <code>true</code>, continuous integration from the source repository is enabled for the App Runner service. Each repository change (including any source code commit or new image version) starts a deployment.</p> <p>Default: App Runner sets to <code>false</code> for a source image that uses an ECR Public repository or an ECR repository that's in an Amazon Web Services account other than the one that the service is in. App Runner sets to <code>true</code> in all other cases (which currently include a source code repository or a source image using a same-account ECR repository).</p>",
        }),
      ]),
    ),
    AuthenticationConfiguration: Type.Optional(
      Type.Intersect([
        AuthenticationConfigurationSchema,
        Type.Any({
          description:
            'Describes the resources that are needed to authenticate access to some source repositories.',
        }),
      ]),
    ),
  },
  {
    ref: 'SourceConfiguration',
    description:
      'Describes the source deployed to an App Runner service. It can be a code or an image repository.',
  },
)

export type SourceConfiguration = Static<typeof SourceConfigurationSchema>

export const CpuSchema = Type.String({
  ref: 'Cpu',
  pattern: '256|512|1024|2048|4096|(0.25|0.5|1|2|4) vCPU',
  minLength: 3,
  maxLength: 9,
})

export type Cpu = Static<typeof CpuSchema>

export const MemorySchema = Type.String({
  ref: 'Memory',
  pattern: '512|1024|2048|3072|4096|6144|8192|10240|12288|(0.5|1|2|3|4|6|8|10|12) GB',
  minLength: 3,
  maxLength: 6,
})

export type Memory = Static<typeof MemorySchema>

export const InstanceConfigurationSchema = Type.Object(
  {
    Cpu: Type.Optional(
      Type.Intersect([
        CpuSchema,
        Type.Any({
          description:
            '<p>The number of CPU units reserved for each instance of your App Runner service.</p> <p>Default: <code>1 vCPU</code> </p>',
        }),
      ]),
    ),
    Memory: Type.Optional(
      Type.Intersect([
        MemorySchema,
        Type.Any({
          description:
            '<p>The amount of memory, in MB or GB, reserved for each instance of your App Runner service.</p> <p>Default: <code>2 GB</code> </p>',
        }),
      ]),
    ),
    InstanceRoleArn: Type.Optional(
      Type.Intersect([
        RoleArnSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of an IAM role that provides permissions to your App Runner service. These are permissions that your code needs when it calls any Amazon Web Services APIs.',
        }),
      ]),
    ),
  },
  {
    ref: 'InstanceConfiguration',
    description:
      'Describes the runtime configuration of an App Runner service instance (scaling unit).',
  },
)

export type InstanceConfiguration = Static<typeof InstanceConfigurationSchema>

export const KmsKeyArnSchema = Type.String({
  ref: 'KmsKeyArn',
  pattern:
    'arn:aws(-[\\w]+)*:kms:[a-z\\-]+-[0-9]{1}:[0-9]{12}:key\\/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}',
  minLength: 0,
  maxLength: 256,
})

export type KmsKeyArn = Static<typeof KmsKeyArnSchema>

export const EncryptionConfigurationSchema = Type.Object(
  {
    KmsKey: Type.Intersect([
      KmsKeyArnSchema,
      Type.Any({ description: "The ARN of the KMS key that's used for encryption." }),
    ]),
  },
  {
    ref: 'EncryptionConfiguration',
    description:
      'Describes a custom encryption key that App Runner uses to encrypt copies of the source repository and service logs.',
  },
)

export type EncryptionConfiguration = Static<typeof EncryptionConfigurationSchema>

export const HealthCheckProtocolSchema = Type.Union([Type.Literal('TCP'), Type.Literal('HTTP')], {
  ref: 'HealthCheckProtocol',
})

export type HealthCheckProtocol = Static<typeof HealthCheckProtocolSchema>

export const HealthCheckPathSchema = Type.String({ ref: 'HealthCheckPath', minLength: 1 })

export type HealthCheckPath = Static<typeof HealthCheckPathSchema>

export const HealthCheckIntervalSchema = Type.Integer({
  ref: 'HealthCheckInterval',
  minimum: 1,
  maximum: 20,
})

export type HealthCheckInterval = Static<typeof HealthCheckIntervalSchema>

export const HealthCheckTimeoutSchema = Type.Integer({
  ref: 'HealthCheckTimeout',
  minimum: 1,
  maximum: 20,
})

export type HealthCheckTimeout = Static<typeof HealthCheckTimeoutSchema>

export const HealthCheckHealthyThresholdSchema = Type.Integer({
  ref: 'HealthCheckHealthyThreshold',
  minimum: 1,
  maximum: 20,
})

export type HealthCheckHealthyThreshold = Static<typeof HealthCheckHealthyThresholdSchema>

export const HealthCheckUnhealthyThresholdSchema = Type.Integer({
  ref: 'HealthCheckUnhealthyThreshold',
  minimum: 1,
  maximum: 20,
})

export type HealthCheckUnhealthyThreshold = Static<typeof HealthCheckUnhealthyThresholdSchema>

export const HealthCheckConfigurationSchema = Type.Object(
  {
    Protocol: Type.Optional(
      Type.Intersect([
        HealthCheckProtocolSchema,
        Type.Any({
          description:
            '<p>The IP protocol that App Runner uses to perform health checks for your service.</p> <p>If you set <code>Protocol</code> to <code>HTTP</code>, App Runner sends health check requests to the HTTP path specified by <code>Path</code>.</p> <p>Default: <code>TCP</code> </p>',
        }),
      ]),
    ),
    Path: Type.Optional(
      Type.Intersect([
        HealthCheckPathSchema,
        Type.Any({
          description:
            '<p>The URL that health check requests are sent to.</p> <p> <code>Path</code> is only applicable when you set <code>Protocol</code> to <code>HTTP</code>.</p> <p>Default: <code>"/"</code> </p>',
        }),
      ]),
    ),
    Interval: Type.Optional(
      Type.Intersect([
        HealthCheckIntervalSchema,
        Type.Any({
          description:
            '<p>The time interval, in seconds, between health checks.</p> <p>Default: <code>5</code> </p>',
        }),
      ]),
    ),
    Timeout: Type.Optional(
      Type.Intersect([
        HealthCheckTimeoutSchema,
        Type.Any({
          description:
            '<p>The time, in seconds, to wait for a health check response before deciding it failed.</p> <p>Default: <code>2</code> </p>',
        }),
      ]),
    ),
    HealthyThreshold: Type.Optional(
      Type.Intersect([
        HealthCheckHealthyThresholdSchema,
        Type.Any({
          description:
            '<p>The number of consecutive checks that must succeed before App Runner decides that the service is healthy.</p> <p>Default: <code>1</code> </p>',
        }),
      ]),
    ),
    UnhealthyThreshold: Type.Optional(
      Type.Intersect([
        HealthCheckUnhealthyThresholdSchema,
        Type.Any({
          description:
            '<p>The number of consecutive checks that must fail before App Runner decides that the service is unhealthy.</p> <p>Default: <code>5</code> </p>',
        }),
      ]),
    ),
  },
  {
    ref: 'HealthCheckConfiguration',
    description:
      'Describes the settings for the health check that App Runner performs to monitor the health of a service.',
  },
)

export type HealthCheckConfiguration = Static<typeof HealthCheckConfigurationSchema>

export const AutoScalingConfigurationSummarySchema = Type.Object(
  {
    AutoScalingConfigurationArn: Type.Optional(
      Type.Intersect([
        AppRunnerResourceArnSchema,
        Type.Any({
          description: 'The Amazon Resource Name (ARN) of this auto scaling configuration.',
        }),
      ]),
    ),
    AutoScalingConfigurationName: Type.Optional(
      Type.Intersect([
        AutoScalingConfigurationNameSchema,
        Type.Any({
          description:
            'The customer-provided auto scaling configuration name. It can be used in multiple revisions of a configuration.',
        }),
      ]),
    ),
    AutoScalingConfigurationRevision: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            'The revision of this auto scaling configuration. It\'s unique among all the active configurations (<code>"Status": "ACTIVE"</code>) with the same <code>AutoScalingConfigurationName</code>.',
        }),
      ]),
    ),
  },
  {
    ref: 'AutoScalingConfigurationSummary',
    description:
      "<p>Provides summary information about an App Runner automatic scaling configuration resource.</p> <p>This type contains limited information about an auto scaling configuration. It includes only identification information, without configuration details. It's returned by the <a>ListAutoScalingConfigurations</a> action. Complete configuration information is returned by the <a>CreateAutoScalingConfiguration</a>, <a>DescribeAutoScalingConfiguration</a>, and <a>DeleteAutoScalingConfiguration</a> actions using the <a>AutoScalingConfiguration</a> type.</p>",
  },
)

export type AutoScalingConfigurationSummary = Static<typeof AutoScalingConfigurationSummarySchema>

export const EgressTypeSchema = Type.Union([Type.Literal('DEFAULT'), Type.Literal('VPC')], {
  ref: 'EgressType',
})

export type EgressType = Static<typeof EgressTypeSchema>

export const EgressConfigurationSchema = Type.Object(
  {
    EgressType: Type.Optional(
      Type.Intersect([
        EgressTypeSchema,
        Type.Any({
          description:
            '<p>The type of egress configuration.</p> <p>Set to <code>DEFAULT</code> for access to resources hosted on public networks.</p> <p>Set to <code>VPC</code> to associate your service to a custom VPC specified by <code>VpcConnectorArn</code>.</p>',
        }),
      ]),
    ),
    VpcConnectorArn: Type.Optional(
      Type.Intersect([
        AppRunnerResourceArnSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the App Runner VPC connector that you want to associate with your App Runner service. Only valid when <code>EgressType = VPC</code>.',
        }),
      ]),
    ),
  },
  {
    ref: 'EgressConfiguration',
    description:
      'Describes configuration settings related to outbound network traffic of an App Runner service.',
  },
)

export type EgressConfiguration = Static<typeof EgressConfigurationSchema>

export const IngressConfigurationSchema = Type.Object(
  {
    IsPubliclyAccessible: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Specifies whether your App Runner service is publicly accessible. To make the service publicly accessible set it to <code>True</code>. To make the service privately accessible, from only within an Amazon VPC set it to <code>False</code>. ',
        }),
      ]),
    ),
  },
  {
    ref: 'IngressConfiguration',
    description: 'Network configuration settings for inbound network traffic.',
  },
)

export type IngressConfiguration = Static<typeof IngressConfigurationSchema>

export const NetworkConfigurationSchema = Type.Object(
  {
    EgressConfiguration: Type.Optional(
      Type.Intersect([
        EgressConfigurationSchema,
        Type.Any({ description: 'Network configuration settings for outbound message traffic.' }),
      ]),
    ),
    IngressConfiguration: Type.Optional(
      Type.Intersect([
        IngressConfigurationSchema,
        Type.Any({ description: 'Network configuration settings for inbound message traffic.' }),
      ]),
    ),
  },
  {
    ref: 'NetworkConfiguration',
    description:
      'Describes configuration settings related to network traffic of an App Runner service. Consists of embedded objects for each configurable network feature.',
  },
)

export type NetworkConfiguration = Static<typeof NetworkConfigurationSchema>

export const ServiceObservabilityConfigurationSchema = Type.Object(
  {
    ObservabilityEnabled: Type.Intersect([
      BooleanSchema,
      Type.Any({
        description:
          'When <code>true</code>, an observability configuration resource is associated with the service, and an <code>ObservabilityConfigurationArn</code> is specified.',
      }),
    ]),
    ObservabilityConfigurationArn: Type.Optional(
      Type.Intersect([
        AppRunnerResourceArnSchema,
        Type.Any({
          description:
            '<p>The Amazon Resource Name (ARN) of the observability configuration that is associated with the service. Specified only when <code>ObservabilityEnabled</code> is <code>true</code>.</p> <p>Specify an ARN with a name and a revision number to associate that revision. For example: <code>arn:aws:apprunner:us-east-1:123456789012:observabilityconfiguration/xray-tracing/3</code> </p> <p>Specify just the name to associate the latest revision. For example: <code>arn:aws:apprunner:us-east-1:123456789012:observabilityconfiguration/xray-tracing</code> </p>',
        }),
      ]),
    ),
  },
  {
    ref: 'ServiceObservabilityConfiguration',
    description:
      "Describes the observability configuration of an App Runner service. These are additional observability features, like tracing, that you choose to enable. They're configured in a separate resource that you associate with your service.",
  },
)

export type ServiceObservabilityConfiguration = Static<
  typeof ServiceObservabilityConfigurationSchema
>

export const ServiceSchema = Type.Object(
  {
    ServiceName: Type.Intersect([
      ServiceNameSchema,
      Type.Any({ description: 'The customer-provided service name.' }),
    ]),
    ServiceId: Type.Intersect([
      ServiceIdSchema,
      Type.Any({
        description:
          "An ID that App Runner generated for this service. It's unique within the Amazon Web Services Region.",
      }),
    ]),
    ServiceArn: Type.Intersect([
      AppRunnerResourceArnSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of this service.' }),
    ]),
    ServiceUrl: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'A subdomain URL that App Runner generated for this service. You can use this URL to access your service web application.',
        }),
      ]),
    ),
    CreatedAt: Type.Intersect([
      TimestampSchema,
      Type.Any({
        description:
          "The time when the App Runner service was created. It's in the Unix time stamp format.",
      }),
    ]),
    UpdatedAt: Type.Intersect([
      TimestampSchema,
      Type.Any({
        description:
          "The time when the App Runner service was last updated at. It's in the Unix time stamp format.",
      }),
    ]),
    DeletedAt: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            "The time when the App Runner service was deleted. It's in the Unix time stamp format.",
        }),
      ]),
    ),
    Status: Type.Intersect([
      ServiceStatusSchema,
      Type.Any({
        description:
          "<p>The current state of the App Runner service. These particular values mean the following.</p> <ul> <li> <p> <code>CREATE_FAILED</code> – The service failed to create. To troubleshoot this failure, read the failure events and logs, change any parameters that need to be fixed, and retry the call to create the service.</p> <p>The failed service isn't usable, and still counts towards your service quota. When you're done analyzing the failure, delete the service.</p> </li> <li> <p> <code>DELETE_FAILED</code> – The service failed to delete and can't be successfully recovered. Retry the service deletion call to ensure that all related resources are removed.</p> </li> </ul>",
      }),
    ]),
    SourceConfiguration: Type.Intersect([
      SourceConfigurationSchema,
      Type.Any({
        description:
          'The source deployed to the App Runner service. It can be a code or an image repository.',
      }),
    ]),
    InstanceConfiguration: Type.Intersect([
      InstanceConfigurationSchema,
      Type.Any({
        description: 'The runtime configuration of instances (scaling units) of this service.',
      }),
    ]),
    EncryptionConfiguration: Type.Optional(
      Type.Intersect([
        EncryptionConfigurationSchema,
        Type.Any({
          description:
            'The encryption key that App Runner uses to encrypt the service logs and the copy of the source repository that App Runner maintains for the service. It can be either a customer-provided encryption key or an Amazon Web Services managed key.',
        }),
      ]),
    ),
    HealthCheckConfiguration: Type.Optional(
      Type.Intersect([
        HealthCheckConfigurationSchema,
        Type.Any({
          description:
            'The settings for the health check that App Runner performs to monitor the health of this service.',
        }),
      ]),
    ),
    AutoScalingConfigurationSummary: Type.Intersect([
      AutoScalingConfigurationSummarySchema,
      Type.Any({
        description:
          "Summary information for the App Runner automatic scaling configuration resource that's associated with this service.",
      }),
    ]),
    NetworkConfiguration: Type.Intersect([
      NetworkConfigurationSchema,
      Type.Any({
        description:
          'Configuration settings related to network traffic of the web application that this service runs.',
      }),
    ]),
    ObservabilityConfiguration: Type.Optional(
      Type.Intersect([
        ServiceObservabilityConfigurationSchema,
        Type.Any({ description: 'The observability configuration of this service.' }),
      ]),
    ),
  },
  {
    ref: 'Service',
    description:
      '<p>Describes an App Runner service. It can describe a service in any state, including deleted services.</p> <p>This type contains the full information about a service, including configuration details. It\'s returned by the <a href="https://docs.aws.amazon.com/apprunner/latest/api/API_CreateService.html">CreateService</a>, <a href="https://docs.aws.amazon.com/apprunner/latest/api/API_DescribeService.html">DescribeService</a>, and <a href="https://docs.aws.amazon.com/apprunner/latest/api/API_DeleteService.html">DeleteService</a> actions. A subset of this information is returned by the <a href="https://docs.aws.amazon.com/apprunner/latest/api/API_ListServices.html">ListServices</a> action using the <a href="https://docs.aws.amazon.com/apprunner/latest/api/API_ServiceSummary.html">ServiceSummary</a> type.</p>',
  },
)

export type Service = Static<typeof ServiceSchema>

export const UUIDSchema = Type.String({
  ref: 'UUID',
  pattern:
    '[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-5][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}',
  minLength: 36,
  maxLength: 36,
})

export type UUID = Static<typeof UUIDSchema>

export const CreateServiceResponseSchema = Type.Object(
  {
    Service: Type.Intersect([
      ServiceSchema,
      Type.Any({
        description: "A description of the App Runner service that's created by this request.",
      }),
    ]),
    OperationId: Type.Intersect([
      UUIDSchema,
      Type.Any({
        description:
          'The unique ID of the asynchronous operation that this request started. You can use it combined with the <a href="https://docs.aws.amazon.com/apprunner/latest/api/API_ListOperations.html">ListOperations</a> call to track the operation\'s progress.',
      }),
    ]),
  },
  { ref: 'CreateServiceResponse' },
)

export type CreateServiceResponse = Static<typeof CreateServiceResponseSchema>

export const CreateServiceRequestSchema = Type.Object(
  {
    ServiceName: Type.Intersect([
      ServiceNameSchema,
      Type.Any({
        description:
          'A name for the App Runner service. It must be unique across all the running App Runner services in your Amazon Web Services account in the Amazon Web Services Region.',
      }),
    ]),
    SourceConfiguration: Type.Intersect([
      SourceConfigurationSchema,
      Type.Any({
        description:
          'The source to deploy to the App Runner service. It can be a code or an image repository.',
      }),
    ]),
    InstanceConfiguration: Type.Optional(
      Type.Intersect([
        InstanceConfigurationSchema,
        Type.Any({
          description: 'The runtime configuration of instances (scaling units) of your service.',
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({
          description:
            'An optional list of metadata items that you can associate with the App Runner service resource. A tag is a key-value pair.',
        }),
      ]),
    ),
    EncryptionConfiguration: Type.Optional(
      Type.Intersect([
        EncryptionConfigurationSchema,
        Type.Any({
          description:
            'An optional custom encryption key that App Runner uses to encrypt the copy of your source repository that it maintains and your service logs. By default, App Runner uses an Amazon Web Services managed key.',
        }),
      ]),
    ),
    HealthCheckConfiguration: Type.Optional(
      Type.Intersect([
        HealthCheckConfigurationSchema,
        Type.Any({
          description:
            'The settings for the health check that App Runner performs to monitor the health of the App Runner service.',
        }),
      ]),
    ),
    AutoScalingConfigurationArn: Type.Optional(
      Type.Intersect([
        AppRunnerResourceArnSchema,
        Type.Any({
          description:
            '<p>The Amazon Resource Name (ARN) of an App Runner automatic scaling configuration resource that you want to associate with your service. If not provided, App Runner associates the latest revision of a default auto scaling configuration.</p> <p>Specify an ARN with a name and a revision number to associate that revision. For example: <code>arn:aws:apprunner:us-east-1:123456789012:autoscalingconfiguration/high-availability/3</code> </p> <p>Specify just the name to associate the latest revision. For example: <code>arn:aws:apprunner:us-east-1:123456789012:autoscalingconfiguration/high-availability</code> </p>',
        }),
      ]),
    ),
    NetworkConfiguration: Type.Optional(
      Type.Intersect([
        NetworkConfigurationSchema,
        Type.Any({
          description:
            'Configuration settings related to network traffic of the web application that the App Runner service runs.',
        }),
      ]),
    ),
    ObservabilityConfiguration: Type.Optional(
      Type.Intersect([
        ServiceObservabilityConfigurationSchema,
        Type.Any({ description: 'The observability configuration of your service.' }),
      ]),
    ),
  },
  { ref: 'CreateServiceRequest' },
)

export type CreateServiceRequest = Static<typeof CreateServiceRequestSchema>

export const VpcConnectorNameSchema = Type.String({
  ref: 'VpcConnectorName',
  pattern: '[A-Za-z0-9][A-Za-z0-9\\-_]{3,39}',
  minLength: 4,
  maxLength: 40,
})

export type VpcConnectorName = Static<typeof VpcConnectorNameSchema>

export const StringListSchema = Type.Array(StringSchema, { ref: 'StringList' })

export type StringList = Static<typeof StringListSchema>

export const VpcConnectorStatusSchema = Type.Union(
  [Type.Literal('ACTIVE'), Type.Literal('INACTIVE')],
  { ref: 'VpcConnectorStatus' },
)

export type VpcConnectorStatus = Static<typeof VpcConnectorStatusSchema>

export const VpcConnectorSchema = Type.Object(
  {
    VpcConnectorName: Type.Optional(
      Type.Intersect([
        VpcConnectorNameSchema,
        Type.Any({ description: 'The customer-provided VPC connector name.' }),
      ]),
    ),
    VpcConnectorArn: Type.Optional(
      Type.Intersect([
        AppRunnerResourceArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of this VPC connector.' }),
      ]),
    ),
    VpcConnectorRevision: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            '<p>The revision of this VPC connector. It\'s unique among all the active connectors (<code>"Status": "ACTIVE"</code>) that share the same <code>Name</code>.</p> <note> <p>At this time, App Runner supports only one revision per name.</p> </note>',
        }),
      ]),
    ),
    Subnets: Type.Optional(
      Type.Intersect([
        StringListSchema,
        Type.Any({
          description:
            'A list of IDs of subnets that App Runner uses for your service. All IDs are of subnets of a single Amazon VPC.',
        }),
      ]),
    ),
    SecurityGroups: Type.Optional(
      Type.Intersect([
        StringListSchema,
        Type.Any({
          description:
            'A list of IDs of security groups that App Runner uses for access to Amazon Web Services resources under the specified subnets. If not specified, App Runner uses the default security group of the Amazon VPC. The default security group allows all outbound traffic.',
        }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        VpcConnectorStatusSchema,
        Type.Any({
          description:
            "The current state of the VPC connector. If the status of a connector revision is <code>INACTIVE</code>, it was deleted and can't be used. Inactive connector revisions are permanently removed some time after they are deleted.",
        }),
      ]),
    ),
    CreatedAt: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            "The time when the VPC connector was created. It's in Unix time stamp format.",
        }),
      ]),
    ),
    DeletedAt: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            "The time when the VPC connector was deleted. It's in Unix time stamp format.",
        }),
      ]),
    ),
  },
  {
    ref: 'VpcConnector',
    description:
      '<p>Describes an App Runner VPC connector resource. A VPC connector describes the Amazon Virtual Private Cloud (Amazon VPC) that an App Runner service is associated with, and the subnets and security group that are used.</p> <p>Multiple revisions of a connector might have the same <code>Name</code> and different <code>Revision</code> values.</p> <note> <p>At this time, App Runner supports only one revision per name.</p> </note>',
  },
)

export type VpcConnector = Static<typeof VpcConnectorSchema>

export const CreateVpcConnectorResponseSchema = Type.Object(
  {
    VpcConnector: Type.Intersect([
      VpcConnectorSchema,
      Type.Any({
        description:
          "A description of the App Runner VPC connector that's created by this request.",
      }),
    ]),
  },
  { ref: 'CreateVpcConnectorResponse' },
)

export type CreateVpcConnectorResponse = Static<typeof CreateVpcConnectorResponseSchema>

export const CreateVpcConnectorRequestSchema = Type.Object(
  {
    VpcConnectorName: Type.Intersect([
      VpcConnectorNameSchema,
      Type.Any({ description: 'A name for the VPC connector.' }),
    ]),
    Subnets: Type.Intersect([
      StringListSchema,
      Type.Any({
        description:
          '<p>A list of IDs of subnets that App Runner should use when it associates your service with a custom Amazon VPC. Specify IDs of subnets of a single Amazon VPC. App Runner determines the Amazon VPC from the subnets you specify.</p> <note> <p> App Runner currently only provides support for IPv4. </p> </note>',
      }),
    ]),
    SecurityGroups: Type.Optional(
      Type.Intersect([
        StringListSchema,
        Type.Any({
          description:
            'A list of IDs of security groups that App Runner should use for access to Amazon Web Services resources under the specified subnets. If not specified, App Runner uses the default security group of the Amazon VPC. The default security group allows all outbound traffic.',
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({
          description:
            'A list of metadata items that you can associate with your VPC connector resource. A tag is a key-value pair.',
        }),
      ]),
    ),
  },
  { ref: 'CreateVpcConnectorRequest' },
)

export type CreateVpcConnectorRequest = Static<typeof CreateVpcConnectorRequestSchema>

export const VpcIngressConnectionNameSchema = Type.String({
  ref: 'VpcIngressConnectionName',
  pattern: '[A-Za-z0-9][A-Za-z0-9\\-_]{3,39}',
  minLength: 4,
  maxLength: 40,
})

export type VpcIngressConnectionName = Static<typeof VpcIngressConnectionNameSchema>

export const VpcIngressConnectionStatusSchema = Type.Union(
  [
    Type.Literal('AVAILABLE'),
    Type.Literal('PENDING_CREATION'),
    Type.Literal('PENDING_UPDATE'),
    Type.Literal('PENDING_DELETION'),
    Type.Literal('FAILED_CREATION'),
    Type.Literal('FAILED_UPDATE'),
    Type.Literal('FAILED_DELETION'),
    Type.Literal('DELETED'),
  ],
  { ref: 'VpcIngressConnectionStatus' },
)

export type VpcIngressConnectionStatus = Static<typeof VpcIngressConnectionStatusSchema>

export const CustomerAccountIdSchema = Type.String({
  ref: 'CustomerAccountId',
  pattern: '[0-9]{12}',
  minLength: 12,
  maxLength: 12,
})

export type CustomerAccountId = Static<typeof CustomerAccountIdSchema>

export const IngressVpcConfigurationSchema = Type.Object(
  {
    VpcId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The ID of the VPC that is used for the VPC endpoint.' }),
      ]),
    ),
    VpcEndpointId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The ID of the VPC endpoint that your App Runner service connects to. ',
        }),
      ]),
    ),
  },
  {
    ref: 'IngressVpcConfiguration',
    description:
      'The configuration of your VPC and the associated VPC endpoint. The VPC endpoint is an Amazon Web Services PrivateLink resource that allows access to your App Runner services from within an Amazon VPC.',
  },
)

export type IngressVpcConfiguration = Static<typeof IngressVpcConfigurationSchema>

export const VpcIngressConnectionSchema = Type.Object(
  {
    VpcIngressConnectionArn: Type.Optional(
      Type.Intersect([
        AppRunnerResourceArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the VPC Ingress Connection. ' }),
      ]),
    ),
    VpcIngressConnectionName: Type.Optional(
      Type.Intersect([
        VpcIngressConnectionNameSchema,
        Type.Any({ description: 'The customer-provided VPC Ingress Connection name.' }),
      ]),
    ),
    ServiceArn: Type.Optional(
      Type.Intersect([
        AppRunnerResourceArnSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the service associated with the VPC Ingress Connection. ',
        }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        VpcIngressConnectionStatusSchema,
        Type.Any({
          description:
            'The current status of the VPC Ingress Connection. The VPC Ingress Connection displays one of the following statuses: <code>AVAILABLE</code>, <code>PENDING_CREATION</code>, <code>PENDING_UPDATE</code>, <code>PENDING_DELETION</code>,<code>FAILED_CREATION</code>, <code>FAILED_UPDATE</code>, <code>FAILED_DELETION</code>, and <code>DELETED</code>.. ',
        }),
      ]),
    ),
    AccountId: Type.Optional(
      Type.Intersect([
        CustomerAccountIdSchema,
        Type.Any({
          description: 'The Account Id you use to create the VPC Ingress Connection resource.',
        }),
      ]),
    ),
    DomainName: Type.Optional(
      Type.Intersect([
        DomainNameSchema,
        Type.Any({
          description: 'The domain name associated with the VPC Ingress Connection resource.',
        }),
      ]),
    ),
    IngressVpcConfiguration: Type.Optional(
      Type.Intersect([
        IngressVpcConfigurationSchema,
        Type.Any({
          description:
            'Specifications for the customer’s VPC and related PrivateLink VPC endpoint that are used to associate with the VPC Ingress Connection resource.',
        }),
      ]),
    ),
    CreatedAt: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            "<p>The time when the VPC Ingress Connection was created. It's in the Unix time stamp format.</p> <ul> <li> <p> Type: Timestamp </p> </li> <li> <p> Required: Yes </p> </li> </ul>",
        }),
      ]),
    ),
    DeletedAt: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            "<p>The time when the App Runner service was deleted. It's in the Unix time stamp format.</p> <ul> <li> <p> Type: Timestamp </p> </li> <li> <p> Required: No </p> </li> </ul>",
        }),
      ]),
    ),
  },
  {
    ref: 'VpcIngressConnection',
    description:
      'The App Runner resource that specifies an App Runner endpoint for incoming traffic. It establishes a connection between a VPC interface endpoint and a App Runner service, to make your App Runner service accessible from only within an Amazon VPC.',
  },
)

export type VpcIngressConnection = Static<typeof VpcIngressConnectionSchema>

export const CreateVpcIngressConnectionResponseSchema = Type.Object(
  {
    VpcIngressConnection: Type.Intersect([
      VpcIngressConnectionSchema,
      Type.Any({
        description:
          "A description of the App Runner VPC Ingress Connection resource that's created by this request. ",
      }),
    ]),
  },
  { ref: 'CreateVpcIngressConnectionResponse' },
)

export type CreateVpcIngressConnectionResponse = Static<
  typeof CreateVpcIngressConnectionResponseSchema
>

export const CreateVpcIngressConnectionRequestSchema = Type.Object(
  {
    ServiceArn: Type.Intersect([
      AppRunnerResourceArnSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) for this App Runner service that is used to create the VPC Ingress Connection resource.',
      }),
    ]),
    VpcIngressConnectionName: Type.Intersect([
      VpcIngressConnectionNameSchema,
      Type.Any({
        description:
          'A name for the VPC Ingress Connection resource. It must be unique across all the active VPC Ingress Connections in your Amazon Web Services account in the Amazon Web Services Region. ',
      }),
    ]),
    IngressVpcConfiguration: Type.Intersect([
      IngressVpcConfigurationSchema,
      Type.Any({
        description:
          'Specifications for the customer’s Amazon VPC and the related Amazon Web Services PrivateLink VPC endpoint that are used to create the VPC Ingress Connection resource.',
      }),
    ]),
    Tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({
          description:
            'An optional list of metadata items that you can associate with the VPC Ingress Connection resource. A tag is a key-value pair.',
        }),
      ]),
    ),
  },
  { ref: 'CreateVpcIngressConnectionRequest' },
)

export type CreateVpcIngressConnectionRequest = Static<
  typeof CreateVpcIngressConnectionRequestSchema
>

export const DeleteAutoScalingConfigurationResponseSchema = Type.Object(
  {
    AutoScalingConfiguration: Type.Intersect([
      AutoScalingConfigurationSchema,
      Type.Any({
        description:
          'A description of the App Runner auto scaling configuration that this request just deleted.',
      }),
    ]),
  },
  { ref: 'DeleteAutoScalingConfigurationResponse' },
)

export type DeleteAutoScalingConfigurationResponse = Static<
  typeof DeleteAutoScalingConfigurationResponseSchema
>

export const DeleteAutoScalingConfigurationRequestSchema = Type.Object(
  {
    AutoScalingConfigurationArn: Type.Intersect([
      AppRunnerResourceArnSchema,
      Type.Any({
        description:
          "<p>The Amazon Resource Name (ARN) of the App Runner auto scaling configuration that you want to delete.</p> <p>The ARN can be a full auto scaling configuration ARN, or a partial ARN ending with either <code>.../<i>name</i> </code> or <code>.../<i>name</i>/<i>revision</i> </code>. If a revision isn't specified, the latest active revision is deleted.</p>",
      }),
    ]),
  },
  { ref: 'DeleteAutoScalingConfigurationRequest' },
)

export type DeleteAutoScalingConfigurationRequest = Static<
  typeof DeleteAutoScalingConfigurationRequestSchema
>

export const ResourceNotFoundExceptionSchema = Type.Any({ ref: 'ResourceNotFoundException' })

export type ResourceNotFoundException = Static<typeof ResourceNotFoundExceptionSchema>

export const DeleteConnectionResponseSchema = Type.Object(
  {
    Connection: Type.Optional(
      Type.Intersect([
        ConnectionSchema,
        Type.Any({
          description: 'A description of the App Runner connection that this request just deleted.',
        }),
      ]),
    ),
  },
  { ref: 'DeleteConnectionResponse' },
)

export type DeleteConnectionResponse = Static<typeof DeleteConnectionResponseSchema>

export const DeleteConnectionRequestSchema = Type.Object(
  {
    ConnectionArn: Type.Intersect([
      AppRunnerResourceArnSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the App Runner connection that you want to delete.',
      }),
    ]),
  },
  { ref: 'DeleteConnectionRequest' },
)

export type DeleteConnectionRequest = Static<typeof DeleteConnectionRequestSchema>

export const DeleteObservabilityConfigurationResponseSchema = Type.Object(
  {
    ObservabilityConfiguration: Type.Intersect([
      ObservabilityConfigurationSchema,
      Type.Any({
        description:
          'A description of the App Runner observability configuration that this request just deleted.',
      }),
    ]),
  },
  { ref: 'DeleteObservabilityConfigurationResponse' },
)

export type DeleteObservabilityConfigurationResponse = Static<
  typeof DeleteObservabilityConfigurationResponseSchema
>

export const DeleteObservabilityConfigurationRequestSchema = Type.Object(
  {
    ObservabilityConfigurationArn: Type.Intersect([
      AppRunnerResourceArnSchema,
      Type.Any({
        description:
          "<p>The Amazon Resource Name (ARN) of the App Runner observability configuration that you want to delete.</p> <p>The ARN can be a full observability configuration ARN, or a partial ARN ending with either <code>.../<i>name</i> </code> or <code>.../<i>name</i>/<i>revision</i> </code>. If a revision isn't specified, the latest active revision is deleted.</p>",
      }),
    ]),
  },
  { ref: 'DeleteObservabilityConfigurationRequest' },
)

export type DeleteObservabilityConfigurationRequest = Static<
  typeof DeleteObservabilityConfigurationRequestSchema
>

export const DeleteServiceResponseSchema = Type.Object(
  {
    Service: Type.Intersect([
      ServiceSchema,
      Type.Any({
        description: 'A description of the App Runner service that this request just deleted.',
      }),
    ]),
    OperationId: Type.Intersect([
      UUIDSchema,
      Type.Any({
        description:
          "The unique ID of the asynchronous operation that this request started. You can use it combined with the <a>ListOperations</a> call to track the operation's progress.",
      }),
    ]),
  },
  { ref: 'DeleteServiceResponse' },
)

export type DeleteServiceResponse = Static<typeof DeleteServiceResponseSchema>

export const DeleteServiceRequestSchema = Type.Object(
  {
    ServiceArn: Type.Intersect([
      AppRunnerResourceArnSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the App Runner service that you want to delete.',
      }),
    ]),
  },
  { ref: 'DeleteServiceRequest' },
)

export type DeleteServiceRequest = Static<typeof DeleteServiceRequestSchema>

export const DeleteVpcConnectorResponseSchema = Type.Object(
  {
    VpcConnector: Type.Intersect([
      VpcConnectorSchema,
      Type.Any({
        description:
          'A description of the App Runner VPC connector that this request just deleted.',
      }),
    ]),
  },
  { ref: 'DeleteVpcConnectorResponse' },
)

export type DeleteVpcConnectorResponse = Static<typeof DeleteVpcConnectorResponseSchema>

export const DeleteVpcConnectorRequestSchema = Type.Object(
  {
    VpcConnectorArn: Type.Intersect([
      AppRunnerResourceArnSchema,
      Type.Any({
        description:
          '<p>The Amazon Resource Name (ARN) of the App Runner VPC connector that you want to delete.</p> <p>The ARN must be a full VPC connector ARN.</p>',
      }),
    ]),
  },
  { ref: 'DeleteVpcConnectorRequest' },
)

export type DeleteVpcConnectorRequest = Static<typeof DeleteVpcConnectorRequestSchema>

export const DeleteVpcIngressConnectionResponseSchema = Type.Object(
  {
    VpcIngressConnection: Type.Intersect([
      VpcIngressConnectionSchema,
      Type.Any({
        description:
          'A description of the App Runner VPC Ingress Connection that this request just deleted.',
      }),
    ]),
  },
  { ref: 'DeleteVpcIngressConnectionResponse' },
)

export type DeleteVpcIngressConnectionResponse = Static<
  typeof DeleteVpcIngressConnectionResponseSchema
>

export const DeleteVpcIngressConnectionRequestSchema = Type.Object(
  {
    VpcIngressConnectionArn: Type.Intersect([
      AppRunnerResourceArnSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the App Runner VPC Ingress Connection that you want to delete.',
      }),
    ]),
  },
  { ref: 'DeleteVpcIngressConnectionRequest' },
)

export type DeleteVpcIngressConnectionRequest = Static<
  typeof DeleteVpcIngressConnectionRequestSchema
>

export const DescribeAutoScalingConfigurationResponseSchema = Type.Object(
  {
    AutoScalingConfiguration: Type.Intersect([
      AutoScalingConfigurationSchema,
      Type.Any({
        description:
          'A full description of the App Runner auto scaling configuration that you specified in this request.',
      }),
    ]),
  },
  { ref: 'DescribeAutoScalingConfigurationResponse' },
)

export type DescribeAutoScalingConfigurationResponse = Static<
  typeof DescribeAutoScalingConfigurationResponseSchema
>

export const DescribeAutoScalingConfigurationRequestSchema = Type.Object(
  {
    AutoScalingConfigurationArn: Type.Intersect([
      AppRunnerResourceArnSchema,
      Type.Any({
        description:
          "<p>The Amazon Resource Name (ARN) of the App Runner auto scaling configuration that you want a description for.</p> <p>The ARN can be a full auto scaling configuration ARN, or a partial ARN ending with either <code>.../<i>name</i> </code> or <code>.../<i>name</i>/<i>revision</i> </code>. If a revision isn't specified, the latest active revision is described.</p>",
      }),
    ]),
  },
  { ref: 'DescribeAutoScalingConfigurationRequest' },
)

export type DescribeAutoScalingConfigurationRequest = Static<
  typeof DescribeAutoScalingConfigurationRequestSchema
>

export const CustomDomainListSchema = Type.Array(CustomDomainSchema, { ref: 'CustomDomainList' })

export type CustomDomainList = Static<typeof CustomDomainListSchema>

export const DescribeCustomDomainsResponseSchema = Type.Object(
  {
    DNSTarget: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The App Runner subdomain of the App Runner service. The associated custom domain names are mapped to this target name.',
      }),
    ]),
    ServiceArn: Type.Intersect([
      AppRunnerResourceArnSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the App Runner service whose associated custom domain names you want to describe.',
      }),
    ]),
    CustomDomains: Type.Intersect([
      CustomDomainListSchema,
      Type.Any({
        description:
          'A list of descriptions of custom domain names that are associated with the service. In a paginated request, the request returns up to <code>MaxResults</code> records per call.',
      }),
    ]),
    VpcDNSTargets: Type.Intersect([
      VpcDNSTargetListSchema,
      Type.Any({ description: 'DNS Target records for the custom domains of this Amazon VPC. ' }),
    ]),
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "The token that you can pass in a subsequent request to get the next result page. It's returned in a paginated request.",
        }),
      ]),
    ),
  },
  { ref: 'DescribeCustomDomainsResponse' },
)

export type DescribeCustomDomainsResponse = Static<typeof DescribeCustomDomainsResponseSchema>

export const DescribeCustomDomainsMaxResultsSchema = Type.Integer({
  ref: 'DescribeCustomDomainsMaxResults',
  minimum: 1,
  maximum: 5,
})

export type DescribeCustomDomainsMaxResults = Static<typeof DescribeCustomDomainsMaxResultsSchema>

export const DescribeCustomDomainsRequestSchema = Type.Object(
  {
    ServiceArn: Type.Intersect([
      AppRunnerResourceArnSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the App Runner service that you want associated custom domain names to be described for.',
      }),
    ]),
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "<p>A token from a previous result page. It's used for a paginated request. The request retrieves the next result page. All other parameter values must be identical to the ones that are specified in the initial request.</p> <p>If you don't specify <code>NextToken</code>, the request retrieves the first result page.</p>",
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        DescribeCustomDomainsMaxResultsSchema,
        Type.Any({
          description:
            "<p>The maximum number of results that each response (result page) can include. It's used for a paginated request.</p> <p>If you don't specify <code>MaxResults</code>, the request retrieves all available results in a single response.</p>",
        }),
      ]),
    ),
  },
  { ref: 'DescribeCustomDomainsRequest' },
)

export type DescribeCustomDomainsRequest = Static<typeof DescribeCustomDomainsRequestSchema>

export const DescribeObservabilityConfigurationResponseSchema = Type.Object(
  {
    ObservabilityConfiguration: Type.Intersect([
      ObservabilityConfigurationSchema,
      Type.Any({
        description:
          'A full description of the App Runner observability configuration that you specified in this request.',
      }),
    ]),
  },
  { ref: 'DescribeObservabilityConfigurationResponse' },
)

export type DescribeObservabilityConfigurationResponse = Static<
  typeof DescribeObservabilityConfigurationResponseSchema
>

export const DescribeObservabilityConfigurationRequestSchema = Type.Object(
  {
    ObservabilityConfigurationArn: Type.Intersect([
      AppRunnerResourceArnSchema,
      Type.Any({
        description:
          "<p>The Amazon Resource Name (ARN) of the App Runner observability configuration that you want a description for.</p> <p>The ARN can be a full observability configuration ARN, or a partial ARN ending with either <code>.../<i>name</i> </code> or <code>.../<i>name</i>/<i>revision</i> </code>. If a revision isn't specified, the latest active revision is described.</p>",
      }),
    ]),
  },
  { ref: 'DescribeObservabilityConfigurationRequest' },
)

export type DescribeObservabilityConfigurationRequest = Static<
  typeof DescribeObservabilityConfigurationRequestSchema
>

export const DescribeServiceResponseSchema = Type.Object(
  {
    Service: Type.Intersect([
      ServiceSchema,
      Type.Any({
        description:
          'A full description of the App Runner service that you specified in this request.',
      }),
    ]),
  },
  { ref: 'DescribeServiceResponse' },
)

export type DescribeServiceResponse = Static<typeof DescribeServiceResponseSchema>

export const DescribeServiceRequestSchema = Type.Object(
  {
    ServiceArn: Type.Intersect([
      AppRunnerResourceArnSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the App Runner service that you want a description for.',
      }),
    ]),
  },
  { ref: 'DescribeServiceRequest' },
)

export type DescribeServiceRequest = Static<typeof DescribeServiceRequestSchema>

export const DescribeVpcConnectorResponseSchema = Type.Object(
  {
    VpcConnector: Type.Intersect([
      VpcConnectorSchema,
      Type.Any({
        description:
          'A description of the App Runner VPC connector that you specified in this request.',
      }),
    ]),
  },
  { ref: 'DescribeVpcConnectorResponse' },
)

export type DescribeVpcConnectorResponse = Static<typeof DescribeVpcConnectorResponseSchema>

export const DescribeVpcConnectorRequestSchema = Type.Object(
  {
    VpcConnectorArn: Type.Intersect([
      AppRunnerResourceArnSchema,
      Type.Any({
        description:
          '<p>The Amazon Resource Name (ARN) of the App Runner VPC connector that you want a description for.</p> <p>The ARN must be a full VPC connector ARN.</p>',
      }),
    ]),
  },
  { ref: 'DescribeVpcConnectorRequest' },
)

export type DescribeVpcConnectorRequest = Static<typeof DescribeVpcConnectorRequestSchema>

export const DescribeVpcIngressConnectionResponseSchema = Type.Object(
  {
    VpcIngressConnection: Type.Intersect([
      VpcIngressConnectionSchema,
      Type.Any({
        description:
          'A description of the App Runner VPC Ingress Connection that you specified in this request.',
      }),
    ]),
  },
  { ref: 'DescribeVpcIngressConnectionResponse' },
)

export type DescribeVpcIngressConnectionResponse = Static<
  typeof DescribeVpcIngressConnectionResponseSchema
>

export const DescribeVpcIngressConnectionRequestSchema = Type.Object(
  {
    VpcIngressConnectionArn: Type.Intersect([
      AppRunnerResourceArnSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the App Runner VPC Ingress Connection that you want a description for.',
      }),
    ]),
  },
  { ref: 'DescribeVpcIngressConnectionRequest' },
)

export type DescribeVpcIngressConnectionRequest = Static<
  typeof DescribeVpcIngressConnectionRequestSchema
>

export const DisassociateCustomDomainResponseSchema = Type.Object(
  {
    DNSTarget: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The App Runner subdomain of the App Runner service. The disassociated custom domain name was mapped to this target name.',
      }),
    ]),
    ServiceArn: Type.Intersect([
      AppRunnerResourceArnSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the App Runner service that a custom domain name is disassociated from.',
      }),
    ]),
    CustomDomain: Type.Intersect([
      CustomDomainSchema,
      Type.Any({ description: "A description of the domain name that's being disassociated." }),
    ]),
    VpcDNSTargets: Type.Intersect([
      VpcDNSTargetListSchema,
      Type.Any({ description: 'DNS Target records for the custom domains of this Amazon VPC. ' }),
    ]),
  },
  { ref: 'DisassociateCustomDomainResponse' },
)

export type DisassociateCustomDomainResponse = Static<typeof DisassociateCustomDomainResponseSchema>

export const DisassociateCustomDomainRequestSchema = Type.Object(
  {
    ServiceArn: Type.Intersect([
      AppRunnerResourceArnSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the App Runner service that you want to disassociate a custom domain name from.',
      }),
    ]),
    DomainName: Type.Intersect([
      DomainNameSchema,
      Type.Any({
        description: 'The domain name that you want to disassociate from the App Runner service.',
      }),
    ]),
  },
  { ref: 'DisassociateCustomDomainRequest' },
)

export type DisassociateCustomDomainRequest = Static<typeof DisassociateCustomDomainRequestSchema>

export const AutoScalingConfigurationSummaryListSchema = Type.Array(
  AutoScalingConfigurationSummarySchema,
  { ref: 'AutoScalingConfigurationSummaryList' },
)

export type AutoScalingConfigurationSummaryList = Static<
  typeof AutoScalingConfigurationSummaryListSchema
>

export const NextTokenSchema = Type.String({
  ref: 'NextToken',
  pattern: '.*',
  minLength: 1,
  maxLength: 1024,
})

export type NextToken = Static<typeof NextTokenSchema>

export const ListAutoScalingConfigurationsResponseSchema = Type.Object(
  {
    AutoScalingConfigurationSummaryList: Type.Intersect([
      AutoScalingConfigurationSummaryListSchema,
      Type.Any({
        description:
          'A list of summary information records for auto scaling configurations. In a paginated request, the request returns up to <code>MaxResults</code> records for each call.',
      }),
    ]),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            "The token that you can pass in a subsequent request to get the next result page. It's returned in a paginated request.",
        }),
      ]),
    ),
  },
  { ref: 'ListAutoScalingConfigurationsResponse' },
)

export type ListAutoScalingConfigurationsResponse = Static<
  typeof ListAutoScalingConfigurationsResponseSchema
>

export const MaxResultsSchema = Type.Integer({ ref: 'MaxResults', minimum: 1, maximum: 100 })

export type MaxResults = Static<typeof MaxResultsSchema>

export const ListAutoScalingConfigurationsRequestSchema = Type.Object(
  {
    AutoScalingConfigurationName: Type.Optional(
      Type.Intersect([
        AutoScalingConfigurationNameSchema,
        Type.Any({
          description:
            'The name of the App Runner auto scaling configuration that you want to list. If specified, App Runner lists revisions that share this name. If not specified, App Runner returns revisions of all active configurations.',
        }),
      ]),
    ),
    LatestOnly: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            '<p>Set to <code>true</code> to list only the latest revision for each requested configuration name.</p> <p>Set to <code>false</code> to list all revisions for each requested configuration name.</p> <p>Default: <code>true</code> </p>',
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({
          description:
            "<p>The maximum number of results to include in each response (result page). It's used for a paginated request.</p> <p>If you don't specify <code>MaxResults</code>, the request retrieves all available results in a single response.</p>",
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            "<p>A token from a previous result page. It's used for a paginated request. The request retrieves the next result page. All other parameter values must be identical to the ones that are specified in the initial request.</p> <p>If you don't specify <code>NextToken</code>, the request retrieves the first result page.</p>",
        }),
      ]),
    ),
  },
  { ref: 'ListAutoScalingConfigurationsRequest' },
)

export type ListAutoScalingConfigurationsRequest = Static<
  typeof ListAutoScalingConfigurationsRequestSchema
>

export const ConnectionSummarySchema = Type.Object(
  {
    ConnectionName: Type.Optional(
      Type.Intersect([
        ConnectionNameSchema,
        Type.Any({ description: 'The customer-provided connection name.' }),
      ]),
    ),
    ConnectionArn: Type.Optional(
      Type.Intersect([
        AppRunnerResourceArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of this connection.' }),
      ]),
    ),
    ProviderType: Type.Optional(
      Type.Intersect([
        ProviderTypeSchema,
        Type.Any({ description: 'The source repository provider.' }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        ConnectionStatusSchema,
        Type.Any({
          description:
            'The current state of the App Runner connection. When the state is <code>AVAILABLE</code>, you can use the connection to create an App Runner service.',
        }),
      ]),
    ),
    CreatedAt: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description: 'The App Runner connection creation time, expressed as a Unix time stamp.',
        }),
      ]),
    ),
  },
  {
    ref: 'ConnectionSummary',
    description: 'Provides summary information about an App Runner connection resource.',
  },
)

export type ConnectionSummary = Static<typeof ConnectionSummarySchema>

export const ConnectionSummaryListSchema = Type.Array(ConnectionSummarySchema, {
  ref: 'ConnectionSummaryList',
})

export type ConnectionSummaryList = Static<typeof ConnectionSummaryListSchema>

export const ListConnectionsResponseSchema = Type.Object(
  {
    ConnectionSummaryList: Type.Intersect([
      ConnectionSummaryListSchema,
      Type.Any({
        description:
          'A list of summary information records for connections. In a paginated request, the request returns up to <code>MaxResults</code> records for each call.',
      }),
    ]),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The token that you can pass in a subsequent request to get the next result page. Returned in a paginated request.',
        }),
      ]),
    ),
  },
  { ref: 'ListConnectionsResponse' },
)

export type ListConnectionsResponse = Static<typeof ListConnectionsResponseSchema>

export const ListConnectionsRequestSchema = Type.Object(
  {
    ConnectionName: Type.Optional(
      Type.Intersect([
        ConnectionNameSchema,
        Type.Any({
          description:
            "If specified, only this connection is returned. If not specified, the result isn't filtered by name.",
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({
          description:
            "<p>The maximum number of results to include in each response (result page). Used for a paginated request.</p> <p>If you don't specify <code>MaxResults</code>, the request retrieves all available results in a single response.</p>",
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            "<p>A token from a previous result page. Used for a paginated request. The request retrieves the next result page. All other parameter values must be identical to the ones specified in the initial request.</p> <p>If you don't specify <code>NextToken</code>, the request retrieves the first result page.</p>",
        }),
      ]),
    ),
  },
  { ref: 'ListConnectionsRequest' },
)

export type ListConnectionsRequest = Static<typeof ListConnectionsRequestSchema>

export const ObservabilityConfigurationSummarySchema = Type.Object(
  {
    ObservabilityConfigurationArn: Type.Optional(
      Type.Intersect([
        AppRunnerResourceArnSchema,
        Type.Any({
          description: 'The Amazon Resource Name (ARN) of this observability configuration.',
        }),
      ]),
    ),
    ObservabilityConfigurationName: Type.Optional(
      Type.Intersect([
        ObservabilityConfigurationNameSchema,
        Type.Any({
          description:
            'The customer-provided observability configuration name. It can be used in multiple revisions of a configuration.',
        }),
      ]),
    ),
    ObservabilityConfigurationRevision: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            'The revision of this observability configuration. It\'s unique among all the active configurations (<code>"Status": "ACTIVE"</code>) that share the same <code>ObservabilityConfigurationName</code>.',
        }),
      ]),
    ),
  },
  {
    ref: 'ObservabilityConfigurationSummary',
    description:
      "<p>Provides summary information about an App Runner observability configuration resource.</p> <p>This type contains limited information about an observability configuration. It includes only identification information, without configuration details. It's returned by the <a>ListObservabilityConfigurations</a> action. Complete configuration information is returned by the <a>CreateObservabilityConfiguration</a>, <a>DescribeObservabilityConfiguration</a>, and <a>DeleteObservabilityConfiguration</a> actions using the <a>ObservabilityConfiguration</a> type.</p>",
  },
)

export type ObservabilityConfigurationSummary = Static<
  typeof ObservabilityConfigurationSummarySchema
>

export const ObservabilityConfigurationSummaryListSchema = Type.Array(
  ObservabilityConfigurationSummarySchema,
  { ref: 'ObservabilityConfigurationSummaryList' },
)

export type ObservabilityConfigurationSummaryList = Static<
  typeof ObservabilityConfigurationSummaryListSchema
>

export const ListObservabilityConfigurationsResponseSchema = Type.Object(
  {
    ObservabilityConfigurationSummaryList: Type.Intersect([
      ObservabilityConfigurationSummaryListSchema,
      Type.Any({
        description:
          'A list of summary information records for observability configurations. In a paginated request, the request returns up to <code>MaxResults</code> records for each call.',
      }),
    ]),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            "The token that you can pass in a subsequent request to get the next result page. It's returned in a paginated request.",
        }),
      ]),
    ),
  },
  { ref: 'ListObservabilityConfigurationsResponse' },
)

export type ListObservabilityConfigurationsResponse = Static<
  typeof ListObservabilityConfigurationsResponseSchema
>

export const ListObservabilityConfigurationsRequestSchema = Type.Object(
  {
    ObservabilityConfigurationName: Type.Optional(
      Type.Intersect([
        ObservabilityConfigurationNameSchema,
        Type.Any({
          description:
            'The name of the App Runner observability configuration that you want to list. If specified, App Runner lists revisions that share this name. If not specified, App Runner returns revisions of all active configurations.',
        }),
      ]),
    ),
    LatestOnly: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            '<p>Set to <code>true</code> to list only the latest revision for each requested configuration name.</p> <p>Set to <code>false</code> to list all revisions for each requested configuration name.</p> <p>Default: <code>true</code> </p>',
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({
          description:
            "<p>The maximum number of results to include in each response (result page). It's used for a paginated request.</p> <p>If you don't specify <code>MaxResults</code>, the request retrieves all available results in a single response.</p>",
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            "<p>A token from a previous result page. It's used for a paginated request. The request retrieves the next result page. All other parameter values must be identical to the ones that are specified in the initial request.</p> <p>If you don't specify <code>NextToken</code>, the request retrieves the first result page.</p>",
        }),
      ]),
    ),
  },
  { ref: 'ListObservabilityConfigurationsRequest' },
)

export type ListObservabilityConfigurationsRequest = Static<
  typeof ListObservabilityConfigurationsRequestSchema
>

export const OperationTypeSchema = Type.Union(
  [
    Type.Literal('START_DEPLOYMENT'),
    Type.Literal('CREATE_SERVICE'),
    Type.Literal('PAUSE_SERVICE'),
    Type.Literal('RESUME_SERVICE'),
    Type.Literal('DELETE_SERVICE'),
    Type.Literal('UPDATE_SERVICE'),
  ],
  { ref: 'OperationType' },
)

export type OperationType = Static<typeof OperationTypeSchema>

export const OperationStatusSchema = Type.Union(
  [
    Type.Literal('PENDING'),
    Type.Literal('IN_PROGRESS'),
    Type.Literal('FAILED'),
    Type.Literal('SUCCEEDED'),
    Type.Literal('ROLLBACK_IN_PROGRESS'),
    Type.Literal('ROLLBACK_FAILED'),
    Type.Literal('ROLLBACK_SUCCEEDED'),
  ],
  { ref: 'OperationStatus' },
)

export type OperationStatus = Static<typeof OperationStatusSchema>

export const OperationSummarySchema = Type.Object(
  {
    Id: Type.Optional(
      Type.Intersect([
        UUIDSchema,
        Type.Any({
          description:
            "A unique ID of this operation. It's unique in the scope of the App Runner service.",
        }),
      ]),
    ),
    Type: Type.Optional(
      Type.Intersect([
        OperationTypeSchema,
        Type.Any({
          description: 'The type of operation. It indicates a specific action that occured.',
        }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        OperationStatusSchema,
        Type.Any({ description: 'The current state of the operation.' }),
      ]),
    ),
    TargetArn: Type.Optional(
      Type.Intersect([
        AppRunnerResourceArnSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the resource that the operation acted on (for example, an App Runner service).',
        }),
      ]),
    ),
    StartedAt: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description: "The time when the operation started. It's in the Unix time stamp format.",
        }),
      ]),
    ),
    EndedAt: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description: "The time when the operation ended. It's in the Unix time stamp format.",
        }),
      ]),
    ),
    UpdatedAt: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            "The time when the operation was last updated. It's in the Unix time stamp format.",
        }),
      ]),
    ),
  },
  {
    ref: 'OperationSummary',
    description:
      'Provides summary information for an operation that occurred on an App Runner service.',
  },
)

export type OperationSummary = Static<typeof OperationSummarySchema>

export const OperationSummaryListSchema = Type.Array(OperationSummarySchema, {
  ref: 'OperationSummaryList',
})

export type OperationSummaryList = Static<typeof OperationSummaryListSchema>

export const ListOperationsResponseSchema = Type.Object(
  {
    OperationSummaryList: Type.Optional(
      Type.Intersect([
        OperationSummaryListSchema,
        Type.Any({
          description:
            'A list of operation summary information records. In a paginated request, the request returns up to <code>MaxResults</code> records for each call.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "The token that you can pass in a subsequent request to get the next result page. It's returned in a paginated request.",
        }),
      ]),
    ),
  },
  { ref: 'ListOperationsResponse' },
)

export type ListOperationsResponse = Static<typeof ListOperationsResponseSchema>

export const ListOperationsMaxResultsSchema = Type.Integer({
  ref: 'ListOperationsMaxResults',
  minimum: 1,
  maximum: 20,
})

export type ListOperationsMaxResults = Static<typeof ListOperationsMaxResultsSchema>

export const ListOperationsRequestSchema = Type.Object(
  {
    ServiceArn: Type.Intersect([
      AppRunnerResourceArnSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the App Runner service that you want a list of operations for.',
      }),
    ]),
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "<p>A token from a previous result page. It's used for a paginated request. The request retrieves the next result page. All other parameter values must be identical to the ones specified in the initial request.</p> <p>If you don't specify <code>NextToken</code>, the request retrieves the first result page.</p>",
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        ListOperationsMaxResultsSchema,
        Type.Any({
          description:
            "<p>The maximum number of results to include in each response (result page). It's used for a paginated request.</p> <p>If you don't specify <code>MaxResults</code>, the request retrieves all available results in a single response.</p>",
        }),
      ]),
    ),
  },
  { ref: 'ListOperationsRequest' },
)

export type ListOperationsRequest = Static<typeof ListOperationsRequestSchema>

export const ServiceSummarySchema = Type.Object(
  {
    ServiceName: Type.Optional(
      Type.Intersect([
        ServiceNameSchema,
        Type.Any({ description: 'The customer-provided service name.' }),
      ]),
    ),
    ServiceId: Type.Optional(
      Type.Intersect([
        ServiceIdSchema,
        Type.Any({
          description:
            "An ID that App Runner generated for this service. It's unique within the Amazon Web Services Region.",
        }),
      ]),
    ),
    ServiceArn: Type.Optional(
      Type.Intersect([
        AppRunnerResourceArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of this service.' }),
      ]),
    ),
    ServiceUrl: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'A subdomain URL that App Runner generated for this service. You can use this URL to access your service web application.',
        }),
      ]),
    ),
    CreatedAt: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            "The time when the App Runner service was created. It's in the Unix time stamp format.",
        }),
      ]),
    ),
    UpdatedAt: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            "The time when the App Runner service was last updated. It's in theUnix time stamp format.",
        }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        ServiceStatusSchema,
        Type.Any({
          description:
            "<p>The current state of the App Runner service. These particular values mean the following.</p> <ul> <li> <p> <code>CREATE_FAILED</code> – The service failed to create. Read the failure events and logs, change any parameters that need to be fixed, and retry the call to create the service.</p> <p>The failed service isn't usable, and still counts towards your service quota. When you're done analyzing the failure, delete the service.</p> </li> <li> <p> <code>DELETE_FAILED</code> – The service failed to delete and can't be successfully recovered. Retry the service deletion call to ensure that all related resources are removed.</p> </li> </ul>",
        }),
      ]),
    ),
  },
  {
    ref: 'ServiceSummary',
    description:
      '<p>Provides summary information for an App Runner service.</p> <p>This type contains limited information about a service. It doesn\'t include configuration details. It\'s returned by the <a href="https://docs.aws.amazon.com/apprunner/latest/api/API_ListServices.html">ListServices</a> action. Complete service information is returned by the <a href="https://docs.aws.amazon.com/apprunner/latest/api/API_CreateService.html">CreateService</a>, <a href="https://docs.aws.amazon.com/apprunner/latest/api/API_DescribeService.html">DescribeService</a>, and <a href="https://docs.aws.amazon.com/apprunner/latest/api/API_DeleteService.html">DeleteService</a> actions using the <a href="https://docs.aws.amazon.com/apprunner/latest/api/API_Service.html">Service</a> type.</p>',
  },
)

export type ServiceSummary = Static<typeof ServiceSummarySchema>

export const ServiceSummaryListSchema = Type.Array(ServiceSummarySchema, {
  ref: 'ServiceSummaryList',
})

export type ServiceSummaryList = Static<typeof ServiceSummaryListSchema>

export const ListServicesResponseSchema = Type.Object(
  {
    ServiceSummaryList: Type.Intersect([
      ServiceSummaryListSchema,
      Type.Any({
        description:
          'A list of service summary information records. In a paginated request, the request returns up to <code>MaxResults</code> records for each call.',
      }),
    ]),
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "The token that you can pass in a subsequent request to get the next result page. It's returned in a paginated request.",
        }),
      ]),
    ),
  },
  { ref: 'ListServicesResponse' },
)

export type ListServicesResponse = Static<typeof ListServicesResponseSchema>

export const ServiceMaxResultsSchema = Type.Integer({
  ref: 'ServiceMaxResults',
  minimum: 1,
  maximum: 20,
})

export type ServiceMaxResults = Static<typeof ServiceMaxResultsSchema>

export const ListServicesRequestSchema = Type.Object(
  {
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "<p>A token from a previous result page. Used for a paginated request. The request retrieves the next result page. All other parameter values must be identical to the ones specified in the initial request.</p> <p>If you don't specify <code>NextToken</code>, the request retrieves the first result page.</p>",
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        ServiceMaxResultsSchema,
        Type.Any({
          description:
            "<p>The maximum number of results to include in each response (result page). It's used for a paginated request.</p> <p>If you don't specify <code>MaxResults</code>, the request retrieves all available results in a single response.</p>",
        }),
      ]),
    ),
  },
  { ref: 'ListServicesRequest' },
)

export type ListServicesRequest = Static<typeof ListServicesRequestSchema>

export const ListTagsForResourceResponseSchema = Type.Object(
  {
    Tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({
          description: 'A list of the tag key-value pairs that are associated with the resource.',
        }),
      ]),
    ),
  },
  { ref: 'ListTagsForResourceResponse' },
)

export type ListTagsForResourceResponse = Static<typeof ListTagsForResourceResponseSchema>

export const ListTagsForResourceRequestSchema = Type.Object(
  {
    ResourceArn: Type.Intersect([
      AppRunnerResourceArnSchema,
      Type.Any({
        description:
          '<p>The Amazon Resource Name (ARN) of the resource that a tag list is requested for.</p> <p>It must be the ARN of an App Runner resource.</p>',
      }),
    ]),
  },
  { ref: 'ListTagsForResourceRequest' },
)

export type ListTagsForResourceRequest = Static<typeof ListTagsForResourceRequestSchema>

export const VpcConnectorsSchema = Type.Array(VpcConnectorSchema, { ref: 'VpcConnectors' })

export type VpcConnectors = Static<typeof VpcConnectorsSchema>

export const ListVpcConnectorsResponseSchema = Type.Object(
  {
    VpcConnectors: Type.Intersect([
      VpcConnectorsSchema,
      Type.Any({
        description:
          'A list of information records for VPC connectors. In a paginated request, the request returns up to <code>MaxResults</code> records for each call.',
      }),
    ]),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            "The token that you can pass in a subsequent request to get the next result page. It's returned in a paginated request.",
        }),
      ]),
    ),
  },
  { ref: 'ListVpcConnectorsResponse' },
)

export type ListVpcConnectorsResponse = Static<typeof ListVpcConnectorsResponseSchema>

export const ListVpcConnectorsRequestSchema = Type.Object(
  {
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({
          description:
            "<p>The maximum number of results to include in each response (result page). It's used for a paginated request.</p> <p>If you don't specify <code>MaxResults</code>, the request retrieves all available results in a single response.</p>",
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            "<p>A token from a previous result page. It's used for a paginated request. The request retrieves the next result page. All other parameter values must be identical to the ones that are specified in the initial request.</p> <p>If you don't specify <code>NextToken</code>, the request retrieves the first result page.</p>",
        }),
      ]),
    ),
  },
  { ref: 'ListVpcConnectorsRequest' },
)

export type ListVpcConnectorsRequest = Static<typeof ListVpcConnectorsRequestSchema>

export const VpcIngressConnectionSummarySchema = Type.Object(
  {
    VpcIngressConnectionArn: Type.Optional(
      Type.Intersect([
        AppRunnerResourceArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the VPC Ingress Connection. ' }),
      ]),
    ),
    ServiceArn: Type.Optional(
      Type.Intersect([
        AppRunnerResourceArnSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the service associated with the VPC Ingress Connection. ',
        }),
      ]),
    ),
  },
  {
    ref: 'VpcIngressConnectionSummary',
    description:
      'Provides summary information about an VPC Ingress Connection, which includes its VPC Ingress Connection ARN and its associated Service ARN.',
  },
)

export type VpcIngressConnectionSummary = Static<typeof VpcIngressConnectionSummarySchema>

export const VpcIngressConnectionSummaryListSchema = Type.Array(VpcIngressConnectionSummarySchema, {
  ref: 'VpcIngressConnectionSummaryList',
})

export type VpcIngressConnectionSummaryList = Static<typeof VpcIngressConnectionSummaryListSchema>

export const ListVpcIngressConnectionsResponseSchema = Type.Object(
  {
    VpcIngressConnectionSummaryList: Type.Intersect([
      VpcIngressConnectionSummaryListSchema,
      Type.Any({
        description:
          'A list of summary information records for VPC Ingress Connections. In a paginated request, the request returns up to <code>MaxResults</code> records for each call.',
      }),
    ]),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            "The token that you can pass in a subsequent request to get the next result page. It's returned in a paginated request.",
        }),
      ]),
    ),
  },
  { ref: 'ListVpcIngressConnectionsResponse' },
)

export type ListVpcIngressConnectionsResponse = Static<
  typeof ListVpcIngressConnectionsResponseSchema
>

export const ListVpcIngressConnectionsFilterSchema = Type.Object(
  {
    ServiceArn: Type.Optional(
      Type.Intersect([
        AppRunnerResourceArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of a service to filter by. ' }),
      ]),
    ),
    VpcEndpointId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The ID of a VPC Endpoint to filter by. ' }),
      ]),
    ),
  },
  {
    ref: 'ListVpcIngressConnectionsFilter',
    description:
      'Returns a list of VPC Ingress Connections based on the filter provided. It can return either <code>ServiceArn</code> or <code>VpcEndpointId</code>, or both.',
  },
)

export type ListVpcIngressConnectionsFilter = Static<typeof ListVpcIngressConnectionsFilterSchema>

export const ListVpcIngressConnectionsRequestSchema = Type.Object(
  {
    Filter: Type.Optional(
      Type.Intersect([
        ListVpcIngressConnectionsFilterSchema,
        Type.Any({
          description:
            'The VPC Ingress Connections to be listed based on either the Service Arn or Vpc Endpoint Id, or both.',
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({
          description:
            "<p>The maximum number of results to include in each response (result page). It's used for a paginated request.</p> <p>If you don't specify <code>MaxResults</code>, the request retrieves all available results in a single response.</p>",
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            "<p>A token from a previous result page. It's used for a paginated request. The request retrieves the next result page. All other parameter values must be identical to the ones that are specified in the initial request.</p> <p>If you don't specify <code>NextToken</code>, the request retrieves the first result page.</p>",
        }),
      ]),
    ),
  },
  { ref: 'ListVpcIngressConnectionsRequest' },
)

export type ListVpcIngressConnectionsRequest = Static<typeof ListVpcIngressConnectionsRequestSchema>

export const PauseServiceResponseSchema = Type.Object(
  {
    Service: Type.Intersect([
      ServiceSchema,
      Type.Any({
        description: 'A description of the App Runner service that this request just paused.',
      }),
    ]),
    OperationId: Type.Optional(
      Type.Intersect([
        UUIDSchema,
        Type.Any({
          description:
            "The unique ID of the asynchronous operation that this request started. You can use it combined with the <a>ListOperations</a> call to track the operation's progress.",
        }),
      ]),
    ),
  },
  { ref: 'PauseServiceResponse' },
)

export type PauseServiceResponse = Static<typeof PauseServiceResponseSchema>

export const PauseServiceRequestSchema = Type.Object(
  {
    ServiceArn: Type.Intersect([
      AppRunnerResourceArnSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the App Runner service that you want to pause.',
      }),
    ]),
  },
  { ref: 'PauseServiceRequest' },
)

export type PauseServiceRequest = Static<typeof PauseServiceRequestSchema>

export const ResumeServiceResponseSchema = Type.Object(
  {
    Service: Type.Intersect([
      ServiceSchema,
      Type.Any({
        description: 'A description of the App Runner service that this request just resumed.',
      }),
    ]),
    OperationId: Type.Optional(
      Type.Intersect([
        UUIDSchema,
        Type.Any({
          description:
            "The unique ID of the asynchronous operation that this request started. You can use it combined with the <a>ListOperations</a> call to track the operation's progress.",
        }),
      ]),
    ),
  },
  { ref: 'ResumeServiceResponse' },
)

export type ResumeServiceResponse = Static<typeof ResumeServiceResponseSchema>

export const ResumeServiceRequestSchema = Type.Object(
  {
    ServiceArn: Type.Intersect([
      AppRunnerResourceArnSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the App Runner service that you want to resume.',
      }),
    ]),
  },
  { ref: 'ResumeServiceRequest' },
)

export type ResumeServiceRequest = Static<typeof ResumeServiceRequestSchema>

export const StartDeploymentResponseSchema = Type.Object(
  {
    OperationId: Type.Intersect([
      UUIDSchema,
      Type.Any({
        description:
          "The unique ID of the asynchronous operation that this request started. You can use it combined with the <a>ListOperations</a> call to track the operation's progress.",
      }),
    ]),
  },
  { ref: 'StartDeploymentResponse' },
)

export type StartDeploymentResponse = Static<typeof StartDeploymentResponseSchema>

export const StartDeploymentRequestSchema = Type.Object(
  {
    ServiceArn: Type.Intersect([
      AppRunnerResourceArnSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the App Runner service that you want to manually deploy to.',
      }),
    ]),
  },
  { ref: 'StartDeploymentRequest' },
)

export type StartDeploymentRequest = Static<typeof StartDeploymentRequestSchema>

export const TagResourceResponseSchema = Type.Object({}, { ref: 'TagResourceResponse' })

export type TagResourceResponse = Static<typeof TagResourceResponseSchema>

export const TagResourceRequestSchema = Type.Object(
  {
    ResourceArn: Type.Intersect([
      AppRunnerResourceArnSchema,
      Type.Any({
        description:
          '<p>The Amazon Resource Name (ARN) of the resource that you want to update tags for.</p> <p>It must be the ARN of an App Runner resource.</p>',
      }),
    ]),
    Tags: Type.Intersect([
      TagListSchema,
      Type.Any({
        description:
          'A list of tag key-value pairs to add or update. If a key is new to the resource, the tag is added with the provided value. If a key is already associated with the resource, the value of the tag is updated.',
      }),
    ]),
  },
  { ref: 'TagResourceRequest' },
)

export type TagResourceRequest = Static<typeof TagResourceRequestSchema>

export const UntagResourceResponseSchema = Type.Object({}, { ref: 'UntagResourceResponse' })

export type UntagResourceResponse = Static<typeof UntagResourceResponseSchema>

export const TagKeyListSchema = Type.Array(TagKeySchema, { ref: 'TagKeyList' })

export type TagKeyList = Static<typeof TagKeyListSchema>

export const UntagResourceRequestSchema = Type.Object(
  {
    ResourceArn: Type.Intersect([
      AppRunnerResourceArnSchema,
      Type.Any({
        description:
          '<p>The Amazon Resource Name (ARN) of the resource that you want to remove tags from.</p> <p>It must be the ARN of an App Runner resource.</p>',
      }),
    ]),
    TagKeys: Type.Intersect([
      TagKeyListSchema,
      Type.Any({ description: 'A list of tag keys that you want to remove.' }),
    ]),
  },
  { ref: 'UntagResourceRequest' },
)

export type UntagResourceRequest = Static<typeof UntagResourceRequestSchema>

export const UpdateServiceResponseSchema = Type.Object(
  {
    Service: Type.Intersect([
      ServiceSchema,
      Type.Any({
        description:
          'A description of the App Runner service updated by this request. All configuration values in the returned <code>Service</code> structure reflect configuration changes that are being applied by this request.',
      }),
    ]),
    OperationId: Type.Intersect([
      UUIDSchema,
      Type.Any({
        description:
          "The unique ID of the asynchronous operation that this request started. You can use it combined with the <a>ListOperations</a> call to track the operation's progress.",
      }),
    ]),
  },
  { ref: 'UpdateServiceResponse' },
)

export type UpdateServiceResponse = Static<typeof UpdateServiceResponseSchema>

export const UpdateServiceRequestSchema = Type.Object(
  {
    ServiceArn: Type.Intersect([
      AppRunnerResourceArnSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the App Runner service that you want to update.',
      }),
    ]),
    SourceConfiguration: Type.Optional(
      Type.Intersect([
        SourceConfigurationSchema,
        Type.Any({
          description:
            "<p>The source configuration to apply to the App Runner service.</p> <p>You can change the configuration of the code or image repository that the service uses. However, you can't switch from code to image or the other way around. This means that you must provide the same structure member of <code>SourceConfiguration</code> that you originally included when you created the service. Specifically, you can include either <code>CodeRepository</code> or <code>ImageRepository</code>. To update the source configuration, set the values to members of the structure that you include.</p>",
        }),
      ]),
    ),
    InstanceConfiguration: Type.Optional(
      Type.Intersect([
        InstanceConfigurationSchema,
        Type.Any({
          description:
            'The runtime configuration to apply to instances (scaling units) of your service.',
        }),
      ]),
    ),
    AutoScalingConfigurationArn: Type.Optional(
      Type.Intersect([
        AppRunnerResourceArnSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of an App Runner automatic scaling configuration resource that you want to associate with the App Runner service.',
        }),
      ]),
    ),
    HealthCheckConfiguration: Type.Optional(
      Type.Intersect([
        HealthCheckConfigurationSchema,
        Type.Any({
          description:
            'The settings for the health check that App Runner performs to monitor the health of the App Runner service.',
        }),
      ]),
    ),
    NetworkConfiguration: Type.Optional(
      Type.Intersect([
        NetworkConfigurationSchema,
        Type.Any({
          description:
            'Configuration settings related to network traffic of the web application that the App Runner service runs.',
        }),
      ]),
    ),
    ObservabilityConfiguration: Type.Optional(
      Type.Intersect([
        ServiceObservabilityConfigurationSchema,
        Type.Any({ description: 'The observability configuration of your service.' }),
      ]),
    ),
  },
  { ref: 'UpdateServiceRequest' },
)

export type UpdateServiceRequest = Static<typeof UpdateServiceRequestSchema>

export const UpdateVpcIngressConnectionResponseSchema = Type.Object(
  {
    VpcIngressConnection: Type.Intersect([
      VpcIngressConnectionSchema,
      Type.Any({
        description:
          "A description of the App Runner VPC Ingress Connection resource that's updated by this request.",
      }),
    ]),
  },
  { ref: 'UpdateVpcIngressConnectionResponse' },
)

export type UpdateVpcIngressConnectionResponse = Static<
  typeof UpdateVpcIngressConnectionResponseSchema
>

export const UpdateVpcIngressConnectionRequestSchema = Type.Object(
  {
    VpcIngressConnectionArn: Type.Intersect([
      AppRunnerResourceArnSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (Arn) for the App Runner VPC Ingress Connection resource that you want to update.',
      }),
    ]),
    IngressVpcConfiguration: Type.Intersect([
      IngressVpcConfigurationSchema,
      Type.Any({
        description:
          'Specifications for the customer’s Amazon VPC and the related Amazon Web Services PrivateLink VPC endpoint that are used to update the VPC Ingress Connection resource.',
      }),
    ]),
  },
  { ref: 'UpdateVpcIngressConnectionRequest' },
)

export type UpdateVpcIngressConnectionRequest = Static<
  typeof UpdateVpcIngressConnectionRequestSchema
>

export const RuntimeEnvironmentSecretsNameSchema = Type.String({
  ref: 'RuntimeEnvironmentSecretsName',
  minLength: 1,
  maxLength: 2048,
})

export type RuntimeEnvironmentSecretsName = Static<typeof RuntimeEnvironmentSecretsNameSchema>

export const RuntimeEnvironmentVariablesKeySchema = Type.String({
  ref: 'RuntimeEnvironmentVariablesKey',
  pattern: '.*',
  minLength: 1,
  maxLength: 51200,
})

export type RuntimeEnvironmentVariablesKey = Static<typeof RuntimeEnvironmentVariablesKeySchema>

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
