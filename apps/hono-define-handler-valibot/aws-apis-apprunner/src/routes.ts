import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const StringSchema = v.pipe(
  v.string(),
  v.regex(/.*/),
  v.minCodePoints(0),
  v.maxCodePoints(51200),
)

export type String = v.InferOutput<typeof StringSchema>

export const AppRunnerResourceArnSchema = v.pipe(
  v.string(),
  v.regex(/arn:aws(-[\w]+)*:[a-z0-9-\\.]{0,63}:[a-z0-9-\\.]{0,63}:[0-9]{12}:(\w|\/|-){1,1011}/),
  v.minCodePoints(1),
  v.maxCodePoints(1011),
)

export type AppRunnerResourceArn = v.InferOutput<typeof AppRunnerResourceArnSchema>

export const DomainNameSchema = v.pipe(
  v.string(),
  v.regex(/[A-Za-z0-9*.-]{1,255}/),
  v.minCodePoints(1),
  v.maxCodePoints(255),
)

export type DomainName = v.InferOutput<typeof DomainNameSchema>

export const NullableBooleanSchema = v.boolean()

export type NullableBoolean = v.InferOutput<typeof NullableBooleanSchema>

export const CertificateValidationRecordStatusSchema = v.picklist([
  'PENDING_VALIDATION',
  'SUCCESS',
  'FAILED',
])

export type CertificateValidationRecordStatus = v.InferOutput<
  typeof CertificateValidationRecordStatusSchema
>

export const CertificateValidationRecordSchema = v.pipe(
  v.partial(
    v.object({
      Name: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The certificate CNAME record name.')),
      ]),
      Type: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The record type, always <code>CNAME</code>.')),
      ]),
      Value: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The certificate CNAME record value.')),
      ]),
      Status: v.intersect([
        CertificateValidationRecordStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            'The current state of the certificate CNAME record validation. It should change to <code>SUCCESS</code> after App Runner completes validation with your DNS.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Describes a certificate CNAME record to add to your DNS. For more information, see <a href="https://docs.aws.amazon.com/apprunner/latest/api/API_AssociateCustomDomain.html">AssociateCustomDomain</a>.',
  ),
)

export type CertificateValidationRecord = v.InferOutput<typeof CertificateValidationRecordSchema>

export const CertificateValidationRecordListSchema = v.array(CertificateValidationRecordSchema)

export type CertificateValidationRecordList = v.InferOutput<
  typeof CertificateValidationRecordListSchema
>

export const CustomDomainAssociationStatusSchema = v.picklist([
  'CREATING',
  'CREATE_FAILED',
  'ACTIVE',
  'DELETING',
  'DELETE_FAILED',
  'PENDING_CERTIFICATE_DNS_VALIDATION',
  'BINDING_CERTIFICATE',
])

export type CustomDomainAssociationStatus = v.InferOutput<
  typeof CustomDomainAssociationStatusSchema
>

export const CustomDomainSchema = v.pipe(
  v.object({
    DomainName: v.intersect([
      DomainNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'An associated custom domain endpoint. It can be a root domain (for example, <code>example.com</code>), a subdomain (for example, <code>login.example.com</code> or <code>admin.login.example.com</code>), or a wildcard (for example, <code>*.example.com</code>).',
        ),
      ),
    ]),
    EnableWWWSubdomain: v.intersect([
      NullableBooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          'When <code>true</code>, the subdomain <code>www.<i>DomainName</i> </code> is associated with the App Runner service in addition to the base domain.',
        ),
      ),
    ]),
    CertificateValidationRecords: v.optional(
      v.intersect([
        CertificateValidationRecordListSchema,
        v.pipe(
          v.any(),
          v.description("A list of certificate CNAME records that's used for this domain name."),
        ),
      ]),
    ),
    Status: v.intersect([
      CustomDomainAssociationStatusSchema,
      v.pipe(v.any(), v.description('The current state of the domain name association.')),
    ]),
  }),
  v.description("Describes a custom domain that's associated with an App Runner service."),
)

export type CustomDomain = v.InferOutput<typeof CustomDomainSchema>

export const VpcDNSTargetSchema = v.pipe(
  v.partial(
    v.object({
      VpcIngressConnectionArn: v.intersect([
        AppRunnerResourceArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of the VPC Ingress Connection that is associated with your service.',
          ),
        ),
      ]),
      VpcId: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ID of the Amazon VPC that is associated with the custom domain name of the target DNS.',
          ),
        ),
      ]),
      DomainName: v.intersect([
        DomainNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The domain name of your target DNS that is associated with the Amazon VPC.',
          ),
        ),
      ]),
    }),
  ),
  v.description('DNS Target record for a custom domain of this Amazon VPC.'),
)

export type VpcDNSTarget = v.InferOutput<typeof VpcDNSTargetSchema>

export const VpcDNSTargetListSchema = v.array(VpcDNSTargetSchema)

export type VpcDNSTargetList = v.InferOutput<typeof VpcDNSTargetListSchema>

export const AssociateCustomDomainResponseSchema = v.object({
  DNSTarget: v.intersect([
    StringSchema,
    v.pipe(
      v.any(),
      v.description(
        'The App Runner subdomain of the App Runner service. The custom domain name is mapped to this target name.',
      ),
    ),
  ]),
  ServiceArn: v.intersect([
    AppRunnerResourceArnSchema,
    v.pipe(
      v.any(),
      v.description(
        'The Amazon Resource Name (ARN) of the App Runner service with which a custom domain name is associated.',
      ),
    ),
  ]),
  CustomDomain: v.intersect([
    CustomDomainSchema,
    v.pipe(v.any(), v.description("A description of the domain name that's being associated.")),
  ]),
  VpcDNSTargets: v.intersect([
    VpcDNSTargetListSchema,
    v.pipe(
      v.any(),
      v.description('DNS Target records for the custom domains of this Amazon VPC. '),
    ),
  ]),
})

export type AssociateCustomDomainResponse = v.InferOutput<
  typeof AssociateCustomDomainResponseSchema
>

export const AssociateCustomDomainRequestSchema = v.object({
  ServiceArn: v.intersect([
    AppRunnerResourceArnSchema,
    v.pipe(
      v.any(),
      v.description(
        'The Amazon Resource Name (ARN) of the App Runner service that you want to associate a custom domain name with.',
      ),
    ),
  ]),
  DomainName: v.intersect([
    DomainNameSchema,
    v.pipe(
      v.any(),
      v.description(
        'A custom domain endpoint to associate. Specify a root domain (for example, <code>example.com</code>), a subdomain (for example, <code>login.example.com</code> or <code>admin.login.example.com</code>), or a wildcard (for example, <code>*.example.com</code>).',
      ),
    ),
  ]),
  EnableWWWSubdomain: v.optional(
    v.intersect([
      NullableBooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Set to <code>true</code> to associate the subdomain <code>www.<i>DomainName</i> </code> with the App Runner service in addition to the base domain.</p> <p>Default: <code>true</code> </p>',
        ),
      ),
    ]),
  ),
})

export type AssociateCustomDomainRequest = v.InferOutput<typeof AssociateCustomDomainRequestSchema>

export const InvalidRequestExceptionSchema = v.any()

export type InvalidRequestException = v.InferOutput<typeof InvalidRequestExceptionSchema>

export const InternalServiceErrorExceptionSchema = v.any()

export type InternalServiceErrorException = v.InferOutput<
  typeof InternalServiceErrorExceptionSchema
>

export const InvalidStateExceptionSchema = v.any()

export type InvalidStateException = v.InferOutput<typeof InvalidStateExceptionSchema>

export const AutoScalingConfigurationNameSchema = v.pipe(
  v.string(),
  v.regex(/[A-Za-z0-9][A-Za-z0-9\-_]{3,31}/),
  v.minCodePoints(4),
  v.maxCodePoints(32),
)

export type AutoScalingConfigurationName = v.InferOutput<typeof AutoScalingConfigurationNameSchema>

export const IntegerSchema = v.pipe(v.number(), v.integer())

export type Integer = v.InferOutput<typeof IntegerSchema>

export const BooleanSchema = v.boolean()

export type Boolean = v.InferOutput<typeof BooleanSchema>

export const AutoScalingConfigurationStatusSchema = v.picklist(['ACTIVE', 'INACTIVE'])

export type AutoScalingConfigurationStatus = v.InferOutput<
  typeof AutoScalingConfigurationStatusSchema
>

export const TimestampSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type Timestamp = v.InferOutput<typeof TimestampSchema>

export const AutoScalingConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      AutoScalingConfigurationArn: v.intersect([
        AppRunnerResourceArnSchema,
        v.pipe(
          v.any(),
          v.description('The Amazon Resource Name (ARN) of this auto scaling configuration.'),
        ),
      ]),
      AutoScalingConfigurationName: v.intersect([
        AutoScalingConfigurationNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The customer-provided auto scaling configuration name. It can be used in multiple revisions of a configuration.',
          ),
        ),
      ]),
      AutoScalingConfigurationRevision: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            'The revision of this auto scaling configuration. It\'s unique among all the active configurations (<code>"Status": "ACTIVE"</code>) that share the same <code>AutoScalingConfigurationName</code>.',
          ),
        ),
      ]),
      Latest: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            "It's set to <code>true</code> for the configuration with the highest <code>Revision</code> among all configurations that share the same <code>AutoScalingConfigurationName</code>. It's set to <code>false</code> otherwise.",
          ),
        ),
      ]),
      Status: v.intersect([
        AutoScalingConfigurationStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            "The current state of the auto scaling configuration. If the status of a configuration revision is <code>INACTIVE</code>, it was deleted and can't be used. Inactive configuration revisions are permanently removed some time after they are deleted.",
          ),
        ),
      ]),
      MaxConcurrency: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            'The maximum number of concurrent requests that an instance processes. If the number of concurrent requests exceeds this limit, App Runner scales the service up.',
          ),
        ),
      ]),
      MinSize: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The minimum number of instances that App Runner provisions for a service. The service always has at least <code>MinSize</code> provisioned instances. Some of them actively serve traffic. The rest of them (provisioned and inactive instances) are a cost-effective compute capacity reserve and are ready to be quickly activated. You pay for memory usage of all the provisioned instances. You pay for CPU usage of only the active subset.</p> <p>App Runner temporarily doubles the number of provisioned instances during deployments, to maintain the same capacity for both old and new code.</p>',
          ),
        ),
      ]),
      MaxSize: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            'The maximum number of instances that a service scales up to. At most <code>MaxSize</code> instances actively serve traffic for your service.',
          ),
        ),
      ]),
      CreatedAt: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            "The time when the auto scaling configuration was created. It's in Unix time stamp format.",
          ),
        ),
      ]),
      DeletedAt: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            "The time when the auto scaling configuration was deleted. It's in Unix time stamp format.",
          ),
        ),
      ]),
    }),
  ),
  v.description(
    '<p>Describes an App Runner automatic scaling configuration resource.</p> <p>A higher <code>MinSize</code> increases the spread of your App Runner service over more Availability Zones in the Amazon Web Services Region. The tradeoff is a higher minimal cost.</p> <p>A lower <code>MaxSize</code> controls your cost. The tradeoff is lower responsiveness during peak demand.</p> <p>Multiple revisions of a configuration might have the same <code>AutoScalingConfigurationName</code> and different <code>AutoScalingConfigurationRevision</code> values.</p>',
  ),
)

export type AutoScalingConfiguration = v.InferOutput<typeof AutoScalingConfigurationSchema>

export const CreateAutoScalingConfigurationResponseSchema = v.object({
  AutoScalingConfiguration: v.intersect([
    AutoScalingConfigurationSchema,
    v.pipe(
      v.any(),
      v.description(
        "A description of the App Runner auto scaling configuration that's created by this request.",
      ),
    ),
  ]),
})

export type CreateAutoScalingConfigurationResponse = v.InferOutput<
  typeof CreateAutoScalingConfigurationResponseSchema
>

export const ASConfigMaxConcurrencySchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(1),
  v.maxValue(200),
)

export type ASConfigMaxConcurrency = v.InferOutput<typeof ASConfigMaxConcurrencySchema>

export const ASConfigMinSizeSchema = v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(25))

export type ASConfigMinSize = v.InferOutput<typeof ASConfigMinSizeSchema>

export const ASConfigMaxSizeSchema = v.pipe(v.number(), v.integer(), v.minValue(1))

export type ASConfigMaxSize = v.InferOutput<typeof ASConfigMaxSizeSchema>

export const TagKeySchema = v.pipe(
  v.string(),
  v.regex(/^(?!aws:).+/),
  v.minCodePoints(1),
  v.maxCodePoints(128),
)

export type TagKey = v.InferOutput<typeof TagKeySchema>

export const TagValueSchema = v.pipe(
  v.string(),
  v.regex(/.*/),
  v.minCodePoints(0),
  v.maxCodePoints(256),
)

export type TagValue = v.InferOutput<typeof TagValueSchema>

export const TagSchema = v.pipe(
  v.partial(
    v.object({
      Key: v.intersect([TagKeySchema, v.pipe(v.any(), v.description('The key of the tag.'))]),
      Value: v.intersect([TagValueSchema, v.pipe(v.any(), v.description('The value of the tag.'))]),
    }),
  ),
  v.description(
    'Describes a tag that is applied to an App Runner resource. A tag is a metadata item consisting of a key-value pair.',
  ),
)

export type Tag = v.InferOutput<typeof TagSchema>

export const TagListSchema = v.array(TagSchema)

export type TagList = v.InferOutput<typeof TagListSchema>

export const CreateAutoScalingConfigurationRequestSchema = v.object({
  AutoScalingConfigurationName: v.intersect([
    AutoScalingConfigurationNameSchema,
    v.pipe(
      v.any(),
      v.description(
        "<p>A name for the auto scaling configuration. When you use it for the first time in an Amazon Web Services Region, App Runner creates revision number <code>1</code> of this name. When you use the same name in subsequent calls, App Runner creates incremental revisions of the configuration.</p> <note> <p>The name <code>DefaultConfiguration</code> is reserved (it's the configuration that App Runner uses if you don't provide a custome one). You can't use it to create a new auto scaling configuration, and you can't create a revision of it.</p> <p>When you want to use your own auto scaling configuration for your App Runner service, <i>create a configuration with a different name</i>, and then provide it when you create or update your service.</p> </note>",
      ),
    ),
  ]),
  MaxConcurrency: v.optional(
    v.intersect([
      ASConfigMaxConcurrencySchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The maximum number of concurrent requests that you want an instance to process. If the number of concurrent requests exceeds this limit, App Runner scales up your service.</p> <p>Default: <code>100</code> </p>',
        ),
      ),
    ]),
  ),
  MinSize: v.optional(
    v.intersect([
      ASConfigMinSizeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The minimum number of instances that App Runner provisions for your service. The service always has at least <code>MinSize</code> provisioned instances. Some of them actively serve traffic. The rest of them (provisioned and inactive instances) are a cost-effective compute capacity reserve and are ready to be quickly activated. You pay for memory usage of all the provisioned instances. You pay for CPU usage of only the active subset.</p> <p>App Runner temporarily doubles the number of provisioned instances during deployments, to maintain the same capacity for both old and new code.</p> <p>Default: <code>1</code> </p>',
        ),
      ),
    ]),
  ),
  MaxSize: v.optional(
    v.intersect([
      ASConfigMaxSizeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The maximum number of instances that your service scales up to. At most <code>MaxSize</code> instances actively serve traffic for your service.</p> <p>Default: <code>25</code> </p>',
        ),
      ),
    ]),
  ),
  Tags: v.optional(
    v.intersect([
      TagListSchema,
      v.pipe(
        v.any(),
        v.description(
          'A list of metadata items that you can associate with your auto scaling configuration resource. A tag is a key-value pair.',
        ),
      ),
    ]),
  ),
})

export type CreateAutoScalingConfigurationRequest = v.InferOutput<
  typeof CreateAutoScalingConfigurationRequestSchema
>

export const ServiceQuotaExceededExceptionSchema = v.any()

export type ServiceQuotaExceededException = v.InferOutput<
  typeof ServiceQuotaExceededExceptionSchema
>

export const ConnectionNameSchema = v.pipe(
  v.string(),
  v.regex(/[A-Za-z0-9][A-Za-z0-9\-_]{3,31}/),
  v.minCodePoints(4),
  v.maxCodePoints(32),
)

export type ConnectionName = v.InferOutput<typeof ConnectionNameSchema>

export const ProviderTypeSchema = v.literal('GITHUB')

export type ProviderType = v.InferOutput<typeof ProviderTypeSchema>

export const ConnectionStatusSchema = v.picklist([
  'PENDING_HANDSHAKE',
  'AVAILABLE',
  'ERROR',
  'DELETED',
])

export type ConnectionStatus = v.InferOutput<typeof ConnectionStatusSchema>

export const ConnectionSchema = v.pipe(
  v.partial(
    v.object({
      ConnectionName: v.intersect([
        ConnectionNameSchema,
        v.pipe(v.any(), v.description('The customer-provided connection name.')),
      ]),
      ConnectionArn: v.intersect([
        AppRunnerResourceArnSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of this connection.')),
      ]),
      ProviderType: v.intersect([
        ProviderTypeSchema,
        v.pipe(v.any(), v.description('The source repository provider.')),
      ]),
      Status: v.intersect([
        ConnectionStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            'The current state of the App Runner connection. When the state is <code>AVAILABLE</code>, you can use the connection to create an App Runner service.',
          ),
        ),
      ]),
      CreatedAt: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description('The App Runner connection creation time, expressed as a Unix time stamp.'),
        ),
      ]),
    }),
  ),
  v.description('Describes an App Runner connection resource.'),
)

export type Connection = v.InferOutput<typeof ConnectionSchema>

export const CreateConnectionResponseSchema = v.object({
  Connection: v.intersect([
    ConnectionSchema,
    v.pipe(
      v.any(),
      v.description("A description of the App Runner connection that's created by this request."),
    ),
  ]),
})

export type CreateConnectionResponse = v.InferOutput<typeof CreateConnectionResponseSchema>

export const CreateConnectionRequestSchema = v.object({
  ConnectionName: v.intersect([
    ConnectionNameSchema,
    v.pipe(
      v.any(),
      v.description(
        'A name for the new connection. It must be unique across all App Runner connections for the Amazon Web Services account in the Amazon Web Services Region.',
      ),
    ),
  ]),
  ProviderType: v.intersect([
    ProviderTypeSchema,
    v.pipe(v.any(), v.description('The source repository provider.')),
  ]),
  Tags: v.optional(
    v.intersect([
      TagListSchema,
      v.pipe(
        v.any(),
        v.description(
          'A list of metadata items that you can associate with your connection resource. A tag is a key-value pair.',
        ),
      ),
    ]),
  ),
})

export type CreateConnectionRequest = v.InferOutput<typeof CreateConnectionRequestSchema>

export const ObservabilityConfigurationNameSchema = v.pipe(
  v.string(),
  v.regex(/[A-Za-z0-9][A-Za-z0-9\-_]{3,31}/),
  v.minCodePoints(4),
  v.maxCodePoints(32),
)

export type ObservabilityConfigurationName = v.InferOutput<
  typeof ObservabilityConfigurationNameSchema
>

export const TracingVendorSchema = v.literal('AWSXRAY')

export type TracingVendor = v.InferOutput<typeof TracingVendorSchema>

export const TraceConfigurationSchema = v.pipe(
  v.object({
    Vendor: v.intersect([
      TracingVendorSchema,
      v.pipe(
        v.any(),
        v.description('The implementation provider chosen for tracing App Runner services.'),
      ),
    ]),
  }),
  v.description(
    'Describes the configuration of the tracing feature within an App Runner observability configuration.',
  ),
)

export type TraceConfiguration = v.InferOutput<typeof TraceConfigurationSchema>

export const ObservabilityConfigurationStatusSchema = v.picklist(['ACTIVE', 'INACTIVE'])

export type ObservabilityConfigurationStatus = v.InferOutput<
  typeof ObservabilityConfigurationStatusSchema
>

export const ObservabilityConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      ObservabilityConfigurationArn: v.intersect([
        AppRunnerResourceArnSchema,
        v.pipe(
          v.any(),
          v.description('The Amazon Resource Name (ARN) of this observability configuration.'),
        ),
      ]),
      ObservabilityConfigurationName: v.intersect([
        ObservabilityConfigurationNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The customer-provided observability configuration name. It can be used in multiple revisions of a configuration.',
          ),
        ),
      ]),
      TraceConfiguration: v.intersect([
        TraceConfigurationSchema,
        v.pipe(
          v.any(),
          v.description(
            "The configuration of the tracing feature within this observability configuration. If not specified, tracing isn't enabled.",
          ),
        ),
      ]),
      ObservabilityConfigurationRevision: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            'The revision of this observability configuration. It\'s unique among all the active configurations (<code>"Status": "ACTIVE"</code>) that share the same <code>ObservabilityConfigurationName</code>.',
          ),
        ),
      ]),
      Latest: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            "It's set to <code>true</code> for the configuration with the highest <code>Revision</code> among all configurations that share the same <code>ObservabilityConfigurationName</code>. It's set to <code>false</code> otherwise.",
          ),
        ),
      ]),
      Status: v.intersect([
        ObservabilityConfigurationStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            "The current state of the observability configuration. If the status of a configuration revision is <code>INACTIVE</code>, it was deleted and can't be used. Inactive configuration revisions are permanently removed some time after they are deleted.",
          ),
        ),
      ]),
      CreatedAt: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            "The time when the observability configuration was created. It's in Unix time stamp format.",
          ),
        ),
      ]),
      DeletedAt: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            "The time when the observability configuration was deleted. It's in Unix time stamp format.",
          ),
        ),
      ]),
    }),
  ),
  v.description(
    "<p>Describes an App Runner observability configuration resource. Multiple revisions of a configuration have the same <code>ObservabilityConfigurationName</code> and different <code>ObservabilityConfigurationRevision</code> values.</p> <p>The resource is designed to configure multiple features (currently one feature, tracing). This type contains optional members that describe the configuration of these features (currently one member, <code>TraceConfiguration</code>). If a feature member isn't specified, the feature isn't enabled.</p>",
  ),
)

export type ObservabilityConfiguration = v.InferOutput<typeof ObservabilityConfigurationSchema>

export const CreateObservabilityConfigurationResponseSchema = v.object({
  ObservabilityConfiguration: v.intersect([
    ObservabilityConfigurationSchema,
    v.pipe(
      v.any(),
      v.description(
        "A description of the App Runner observability configuration that's created by this request.",
      ),
    ),
  ]),
})

export type CreateObservabilityConfigurationResponse = v.InferOutput<
  typeof CreateObservabilityConfigurationResponseSchema
>

export const CreateObservabilityConfigurationRequestSchema = v.object({
  ObservabilityConfigurationName: v.intersect([
    ObservabilityConfigurationNameSchema,
    v.pipe(
      v.any(),
      v.description(
        "<p>A name for the observability configuration. When you use it for the first time in an Amazon Web Services Region, App Runner creates revision number <code>1</code> of this name. When you use the same name in subsequent calls, App Runner creates incremental revisions of the configuration.</p> <note> <p>The name <code>DefaultConfiguration</code> is reserved. You can't use it to create a new observability configuration, and you can't create a revision of it.</p> <p>When you want to use your own observability configuration for your App Runner service, <i>create a configuration with a different name</i>, and then provide it when you create or update your service.</p> </note>",
      ),
    ),
  ]),
  TraceConfiguration: v.optional(
    v.intersect([
      TraceConfigurationSchema,
      v.pipe(
        v.any(),
        v.description(
          "The configuration of the tracing feature within this observability configuration. If you don't specify it, App Runner doesn't enable tracing.",
        ),
      ),
    ]),
  ),
  Tags: v.optional(
    v.intersect([
      TagListSchema,
      v.pipe(
        v.any(),
        v.description(
          'A list of metadata items that you can associate with your observability configuration resource. A tag is a key-value pair.',
        ),
      ),
    ]),
  ),
})

export type CreateObservabilityConfigurationRequest = v.InferOutput<
  typeof CreateObservabilityConfigurationRequestSchema
>

export const ServiceNameSchema = v.pipe(
  v.string(),
  v.regex(/[A-Za-z0-9][A-Za-z0-9-_]{3,39}/),
  v.minCodePoints(4),
  v.maxCodePoints(40),
)

export type ServiceName = v.InferOutput<typeof ServiceNameSchema>

export const ServiceIdSchema = v.pipe(
  v.string(),
  v.regex(
    /[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-5][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}/,
  ),
  v.codePoints(32),
)

export type ServiceId = v.InferOutput<typeof ServiceIdSchema>

export const ServiceStatusSchema = v.picklist([
  'CREATE_FAILED',
  'RUNNING',
  'DELETED',
  'DELETE_FAILED',
  'PAUSED',
  'OPERATION_IN_PROGRESS',
])

export type ServiceStatus = v.InferOutput<typeof ServiceStatusSchema>

export const SourceCodeVersionTypeSchema = v.literal('BRANCH')

export type SourceCodeVersionType = v.InferOutput<typeof SourceCodeVersionTypeSchema>

export const SourceCodeVersionSchema = v.pipe(
  v.object({
    Type: v.intersect([
      SourceCodeVersionTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The type of version identifier.</p> <p>For a git-based repository, branches represent versions.</p>',
        ),
      ),
    ]),
    Value: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>A source code version.</p> <p>For a git-based repository, a branch name maps to a specific version. App Runner uses the most recent commit to the branch.</p>',
        ),
      ),
    ]),
  }),
  v.description(
    'Identifies a version of code that App Runner refers to within a source code repository.',
  ),
)

export type SourceCodeVersion = v.InferOutput<typeof SourceCodeVersionSchema>

export const ConfigurationSourceSchema = v.picklist(['REPOSITORY', 'API'])

export type ConfigurationSource = v.InferOutput<typeof ConfigurationSourceSchema>

export const RuntimeSchema = v.picklist([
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
])

export type Runtime = v.InferOutput<typeof RuntimeSchema>

export const BuildCommandSchema = v.pipe(v.string(), v.regex(/[^\x0a\x0d]+/))

export type BuildCommand = v.InferOutput<typeof BuildCommandSchema>

export const StartCommandSchema = v.pipe(v.string(), v.regex(/[^\x0a\x0d]+/))

export type StartCommand = v.InferOutput<typeof StartCommandSchema>

export const RuntimeEnvironmentVariablesValueSchema = v.pipe(
  v.string(),
  v.regex(/.*/),
  v.minCodePoints(0),
  v.maxCodePoints(51200),
)

export type RuntimeEnvironmentVariablesValue = v.InferOutput<
  typeof RuntimeEnvironmentVariablesValueSchema
>

export const RuntimeEnvironmentVariablesSchema = v.record(
  v.string(),
  RuntimeEnvironmentVariablesValueSchema,
)

export type RuntimeEnvironmentVariables = v.InferOutput<typeof RuntimeEnvironmentVariablesSchema>

export const RuntimeEnvironmentSecretsValueSchema = v.pipe(
  v.string(),
  v.minCodePoints(1),
  v.maxCodePoints(2048),
)

export type RuntimeEnvironmentSecretsValue = v.InferOutput<
  typeof RuntimeEnvironmentSecretsValueSchema
>

export const RuntimeEnvironmentSecretsSchema = v.record(
  v.string(),
  RuntimeEnvironmentSecretsValueSchema,
)

export type RuntimeEnvironmentSecrets = v.InferOutput<typeof RuntimeEnvironmentSecretsSchema>

export const CodeConfigurationValuesSchema = v.pipe(
  v.object({
    Runtime: v.intersect([
      RuntimeSchema,
      v.pipe(
        v.any(),
        v.description(
          'A runtime environment type for building and running an App Runner service. It represents a programming language runtime.',
        ),
      ),
    ]),
    BuildCommand: v.optional(
      v.intersect([
        BuildCommandSchema,
        v.pipe(v.any(), v.description('The command App Runner runs to build your application.')),
      ]),
    ),
    StartCommand: v.optional(
      v.intersect([
        StartCommandSchema,
        v.pipe(v.any(), v.description('The command App Runner runs to start your application.')),
      ]),
    ),
    Port: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The port that your application listens to in the container.</p> <p>Default: <code>8080</code> </p>',
          ),
        ),
      ]),
    ),
    RuntimeEnvironmentVariables: v.optional(
      v.intersect([
        RuntimeEnvironmentVariablesSchema,
        v.pipe(
          v.any(),
          v.description(
            'The environment variables that are available to your running App Runner service. An array of key-value pairs.',
          ),
        ),
      ]),
    ),
    RuntimeEnvironmentSecrets: v.optional(
      v.intersect([
        RuntimeEnvironmentSecretsSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>An array of key-value pairs representing the secrets and parameters that get referenced to your service as an environment variable. The supported values are either the full Amazon Resource Name (ARN) of the Secrets Manager secret or the full ARN of the parameter in the Amazon Web Services Systems Manager Parameter Store.</p> <note> <ul> <li> <p> If the Amazon Web Services Systems Manager Parameter Store parameter exists in the same Amazon Web Services Region as the service that you're launching, you can use either the full ARN or name of the secret. If the parameter exists in a different Region, then the full ARN must be specified. </p> </li> <li> <p> Currently, cross account referencing of Amazon Web Services Systems Manager Parameter Store parameter is not supported. </p> </li> </ul> </note>",
          ),
        ),
      ]),
    ),
  }),
  v.description(
    "Describes the basic configuration needed for building and running an App Runner service. This type doesn't support the full set of possible configuration options. Fur full configuration capabilities, use a <code>apprunner.yaml</code> file in the source code repository.",
  ),
)

export type CodeConfigurationValues = v.InferOutput<typeof CodeConfigurationValuesSchema>

export const CodeConfigurationSchema = v.pipe(
  v.object({
    ConfigurationSource: v.intersect([
      ConfigurationSourceSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The source of the App Runner configuration. Values are interpreted as follows:</p> <ul> <li> <p> <code>REPOSITORY</code> – App Runner reads configuration values from the <code>apprunner.yaml</code> file in the source code repository and ignores <code>CodeConfigurationValues</code>.</p> </li> <li> <p> <code>API</code> – App Runner uses configuration values provided in <code>CodeConfigurationValues</code> and ignores the <code>apprunner.yaml</code> file in the source code repository.</p> </li> </ul>',
        ),
      ),
    ]),
    CodeConfigurationValues: v.optional(
      v.intersect([
        CodeConfigurationValuesSchema,
        v.pipe(
          v.any(),
          v.description(
            'The basic configuration for building and running the App Runner service. Use it to quickly launch an App Runner service without providing a <code>apprunner.yaml</code> file in the source code repository (or ignoring the file if it exists).',
          ),
        ),
      ]),
    ),
  }),
  v.description(
    'Describes the configuration that App Runner uses to build and run an App Runner service from a source code repository.',
  ),
)

export type CodeConfiguration = v.InferOutput<typeof CodeConfigurationSchema>

export const CodeRepositorySchema = v.pipe(
  v.object({
    RepositoryUrl: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description('The location of the repository that contains the source code.'),
      ),
    ]),
    SourceCodeVersion: v.intersect([
      SourceCodeVersionSchema,
      v.pipe(
        v.any(),
        v.description('The version that should be used within the source code repository.'),
      ),
    ]),
    CodeConfiguration: v.optional(
      v.intersect([
        CodeConfigurationSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Configuration for building and running the service from a source code repository.</p> <note> <p> <code>CodeConfiguration</code> is required only for <code>CreateService</code> request.</p> </note>',
          ),
        ),
      ]),
    ),
  }),
  v.description('Describes a source code repository.'),
)

export type CodeRepository = v.InferOutput<typeof CodeRepositorySchema>

export const ImageIdentifierSchema = v.pipe(
  v.string(),
  v.regex(
    /([0-9]{12}.dkr.ecr.[a-z\-]+-[0-9]{1}.amazonaws.com\/((?:[a-z0-9]+(?:[._-][a-z0-9]+)*\/)*[a-z0-9]+(?:[._-][a-z0-9]+)*)(:([\w\d+\-=._:\/@])+|@([\w\d\:]+))?)|(^public\.ecr\.aws\/.+\/((?:[a-z0-9]+(?:[._-][a-z0-9]+)*\/)*[a-z0-9]+(?:[._-][a-z0-9]+)*)(:([\w\d+\-=._:\/@])+|@([\w\d\:]+))?)/,
  ),
  v.minCodePoints(1),
  v.maxCodePoints(1024),
)

export type ImageIdentifier = v.InferOutput<typeof ImageIdentifierSchema>

export const ImageConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      RuntimeEnvironmentVariables: v.intersect([
        RuntimeEnvironmentVariablesSchema,
        v.pipe(
          v.any(),
          v.description(
            'Environment variables that are available to your running App Runner service. An array of key-value pairs.',
          ),
        ),
      ]),
      StartCommand: v.intersect([
        StartCommandSchema,
        v.pipe(
          v.any(),
          v.description(
            'An optional command that App Runner runs to start the application in the source image. If specified, this command overrides the Docker image’s default start command.',
          ),
        ),
      ]),
      Port: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The port that your application listens to in the container.</p> <p>Default: <code>8080</code> </p>',
          ),
        ),
      ]),
      RuntimeEnvironmentSecrets: v.intersect([
        RuntimeEnvironmentSecretsSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>An array of key-value pairs representing the secrets and parameters that get referenced to your service as an environment variable. The supported values are either the full Amazon Resource Name (ARN) of the Secrets Manager secret or the full ARN of the parameter in the Amazon Web Services Systems Manager Parameter Store.</p> <note> <ul> <li> <p> If the Amazon Web Services Systems Manager Parameter Store parameter exists in the same Amazon Web Services Region as the service that you're launching, you can use either the full ARN or name of the secret. If the parameter exists in a different Region, then the full ARN must be specified. </p> </li> <li> <p> Currently, cross account referencing of Amazon Web Services Systems Manager Parameter Store parameter is not supported. </p> </li> </ul> </note>",
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Describes the configuration that App Runner uses to run an App Runner service using an image pulled from a source image repository.',
  ),
)

export type ImageConfiguration = v.InferOutput<typeof ImageConfigurationSchema>

export const ImageRepositoryTypeSchema = v.picklist(['ECR', 'ECR_PUBLIC'])

export type ImageRepositoryType = v.InferOutput<typeof ImageRepositoryTypeSchema>

export const ImageRepositorySchema = v.pipe(
  v.object({
    ImageIdentifier: v.intersect([
      ImageIdentifierSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The identifier of an image.</p> <p>For an image in Amazon Elastic Container Registry (Amazon ECR), this is an image name. For the image name format, see <a href="https://docs.aws.amazon.com/AmazonECR/latest/userguide/docker-pull-ecr-image.html">Pulling an image</a> in the <i>Amazon ECR User Guide</i>.</p>',
        ),
      ),
    ]),
    ImageConfiguration: v.optional(
      v.intersect([
        ImageConfigurationSchema,
        v.pipe(v.any(), v.description('Configuration for running the identified image.')),
      ]),
    ),
    ImageRepositoryType: v.intersect([
      ImageRepositoryTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'The type of the image repository. This reflects the repository provider and whether the repository is private or public.',
        ),
      ),
    ]),
  }),
  v.description('Describes a source image repository.'),
)

export type ImageRepository = v.InferOutput<typeof ImageRepositorySchema>

export const RoleArnSchema = v.pipe(
  v.string(),
  v.regex(
    /arn:(aws|aws-us-gov|aws-cn|aws-iso|aws-iso-b):iam::[0-9]{12}:(role|role\/service-role)\/[\w+=,.@\-\/]{1,1000}/,
  ),
  v.minCodePoints(29),
  v.maxCodePoints(1024),
)

export type RoleArn = v.InferOutput<typeof RoleArnSchema>

export const AuthenticationConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      ConnectionArn: v.intersect([
        AppRunnerResourceArnSchema,
        v.pipe(
          v.any(),
          v.description(
            "The Amazon Resource Name (ARN) of the App Runner connection that enables the App Runner service to connect to a source repository. It's required for GitHub code repositories.",
          ),
        ),
      ]),
      AccessRoleArn: v.intersect([
        RoleArnSchema,
        v.pipe(
          v.any(),
          v.description(
            "The Amazon Resource Name (ARN) of the IAM role that grants the App Runner service access to a source repository. It's required for ECR image repositories (but not for ECR Public repositories).",
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Describes resources needed to authenticate access to some source repositories. The specific resource depends on the repository provider.',
  ),
)

export type AuthenticationConfiguration = v.InferOutput<typeof AuthenticationConfigurationSchema>

export const SourceConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      CodeRepository: v.intersect([
        CodeRepositorySchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The description of a source code repository.</p> <p>You must provide either this member or <code>ImageRepository</code> (but not both).</p>',
          ),
        ),
      ]),
      ImageRepository: v.intersect([
        ImageRepositorySchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The description of a source image repository.</p> <p>You must provide either this member or <code>CodeRepository</code> (but not both).</p>',
          ),
        ),
      ]),
      AutoDeploymentsEnabled: v.intersect([
        NullableBooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>If <code>true</code>, continuous integration from the source repository is enabled for the App Runner service. Each repository change (including any source code commit or new image version) starts a deployment.</p> <p>Default: App Runner sets to <code>false</code> for a source image that uses an ECR Public repository or an ECR repository that's in an Amazon Web Services account other than the one that the service is in. App Runner sets to <code>true</code> in all other cases (which currently include a source code repository or a source image using a same-account ECR repository).</p>",
          ),
        ),
      ]),
      AuthenticationConfiguration: v.intersect([
        AuthenticationConfigurationSchema,
        v.pipe(
          v.any(),
          v.description(
            'Describes the resources that are needed to authenticate access to some source repositories.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Describes the source deployed to an App Runner service. It can be a code or an image repository.',
  ),
)

export type SourceConfiguration = v.InferOutput<typeof SourceConfigurationSchema>

export const CpuSchema = v.pipe(
  v.string(),
  v.regex(/256|512|1024|2048|4096|(0.25|0.5|1|2|4) vCPU/),
  v.minCodePoints(3),
  v.maxCodePoints(9),
)

export type Cpu = v.InferOutput<typeof CpuSchema>

export const MemorySchema = v.pipe(
  v.string(),
  v.regex(/512|1024|2048|3072|4096|6144|8192|10240|12288|(0.5|1|2|3|4|6|8|10|12) GB/),
  v.minCodePoints(3),
  v.maxCodePoints(6),
)

export type Memory = v.InferOutput<typeof MemorySchema>

export const InstanceConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      Cpu: v.intersect([
        CpuSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The number of CPU units reserved for each instance of your App Runner service.</p> <p>Default: <code>1 vCPU</code> </p>',
          ),
        ),
      ]),
      Memory: v.intersect([
        MemorySchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The amount of memory, in MB or GB, reserved for each instance of your App Runner service.</p> <p>Default: <code>2 GB</code> </p>',
          ),
        ),
      ]),
      InstanceRoleArn: v.intersect([
        RoleArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of an IAM role that provides permissions to your App Runner service. These are permissions that your code needs when it calls any Amazon Web Services APIs.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Describes the runtime configuration of an App Runner service instance (scaling unit).',
  ),
)

export type InstanceConfiguration = v.InferOutput<typeof InstanceConfigurationSchema>

export const KmsKeyArnSchema = v.pipe(
  v.string(),
  v.regex(
    /arn:aws(-[\w]+)*:kms:[a-z\-]+-[0-9]{1}:[0-9]{12}:key\/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}/,
  ),
  v.minCodePoints(0),
  v.maxCodePoints(256),
)

export type KmsKeyArn = v.InferOutput<typeof KmsKeyArnSchema>

export const EncryptionConfigurationSchema = v.pipe(
  v.object({
    KmsKey: v.intersect([
      KmsKeyArnSchema,
      v.pipe(v.any(), v.description("The ARN of the KMS key that's used for encryption.")),
    ]),
  }),
  v.description(
    'Describes a custom encryption key that App Runner uses to encrypt copies of the source repository and service logs.',
  ),
)

export type EncryptionConfiguration = v.InferOutput<typeof EncryptionConfigurationSchema>

export const HealthCheckProtocolSchema = v.picklist(['TCP', 'HTTP'])

export type HealthCheckProtocol = v.InferOutput<typeof HealthCheckProtocolSchema>

export const HealthCheckPathSchema = v.pipe(v.string(), v.minCodePoints(1))

export type HealthCheckPath = v.InferOutput<typeof HealthCheckPathSchema>

export const HealthCheckIntervalSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(1),
  v.maxValue(20),
)

export type HealthCheckInterval = v.InferOutput<typeof HealthCheckIntervalSchema>

export const HealthCheckTimeoutSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(1),
  v.maxValue(20),
)

export type HealthCheckTimeout = v.InferOutput<typeof HealthCheckTimeoutSchema>

export const HealthCheckHealthyThresholdSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(1),
  v.maxValue(20),
)

export type HealthCheckHealthyThreshold = v.InferOutput<typeof HealthCheckHealthyThresholdSchema>

export const HealthCheckUnhealthyThresholdSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(1),
  v.maxValue(20),
)

export type HealthCheckUnhealthyThreshold = v.InferOutput<
  typeof HealthCheckUnhealthyThresholdSchema
>

export const HealthCheckConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      Protocol: v.intersect([
        HealthCheckProtocolSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The IP protocol that App Runner uses to perform health checks for your service.</p> <p>If you set <code>Protocol</code> to <code>HTTP</code>, App Runner sends health check requests to the HTTP path specified by <code>Path</code>.</p> <p>Default: <code>TCP</code> </p>',
          ),
        ),
      ]),
      Path: v.intersect([
        HealthCheckPathSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The URL that health check requests are sent to.</p> <p> <code>Path</code> is only applicable when you set <code>Protocol</code> to <code>HTTP</code>.</p> <p>Default: <code>"/"</code> </p>',
          ),
        ),
      ]),
      Interval: v.intersect([
        HealthCheckIntervalSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The time interval, in seconds, between health checks.</p> <p>Default: <code>5</code> </p>',
          ),
        ),
      ]),
      Timeout: v.intersect([
        HealthCheckTimeoutSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The time, in seconds, to wait for a health check response before deciding it failed.</p> <p>Default: <code>2</code> </p>',
          ),
        ),
      ]),
      HealthyThreshold: v.intersect([
        HealthCheckHealthyThresholdSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The number of consecutive checks that must succeed before App Runner decides that the service is healthy.</p> <p>Default: <code>1</code> </p>',
          ),
        ),
      ]),
      UnhealthyThreshold: v.intersect([
        HealthCheckUnhealthyThresholdSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The number of consecutive checks that must fail before App Runner decides that the service is unhealthy.</p> <p>Default: <code>5</code> </p>',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Describes the settings for the health check that App Runner performs to monitor the health of a service.',
  ),
)

export type HealthCheckConfiguration = v.InferOutput<typeof HealthCheckConfigurationSchema>

export const AutoScalingConfigurationSummarySchema = v.pipe(
  v.partial(
    v.object({
      AutoScalingConfigurationArn: v.intersect([
        AppRunnerResourceArnSchema,
        v.pipe(
          v.any(),
          v.description('The Amazon Resource Name (ARN) of this auto scaling configuration.'),
        ),
      ]),
      AutoScalingConfigurationName: v.intersect([
        AutoScalingConfigurationNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The customer-provided auto scaling configuration name. It can be used in multiple revisions of a configuration.',
          ),
        ),
      ]),
      AutoScalingConfigurationRevision: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            'The revision of this auto scaling configuration. It\'s unique among all the active configurations (<code>"Status": "ACTIVE"</code>) with the same <code>AutoScalingConfigurationName</code>.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    "<p>Provides summary information about an App Runner automatic scaling configuration resource.</p> <p>This type contains limited information about an auto scaling configuration. It includes only identification information, without configuration details. It's returned by the <a>ListAutoScalingConfigurations</a> action. Complete configuration information is returned by the <a>CreateAutoScalingConfiguration</a>, <a>DescribeAutoScalingConfiguration</a>, and <a>DeleteAutoScalingConfiguration</a> actions using the <a>AutoScalingConfiguration</a> type.</p>",
  ),
)

export type AutoScalingConfigurationSummary = v.InferOutput<
  typeof AutoScalingConfigurationSummarySchema
>

export const EgressTypeSchema = v.picklist(['DEFAULT', 'VPC'])

export type EgressType = v.InferOutput<typeof EgressTypeSchema>

export const EgressConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      EgressType: v.intersect([
        EgressTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The type of egress configuration.</p> <p>Set to <code>DEFAULT</code> for access to resources hosted on public networks.</p> <p>Set to <code>VPC</code> to associate your service to a custom VPC specified by <code>VpcConnectorArn</code>.</p>',
          ),
        ),
      ]),
      VpcConnectorArn: v.intersect([
        AppRunnerResourceArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of the App Runner VPC connector that you want to associate with your App Runner service. Only valid when <code>EgressType = VPC</code>.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Describes configuration settings related to outbound network traffic of an App Runner service.',
  ),
)

export type EgressConfiguration = v.InferOutput<typeof EgressConfigurationSchema>

export const IngressConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      IsPubliclyAccessible: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies whether your App Runner service is publicly accessible. To make the service publicly accessible set it to <code>True</code>. To make the service privately accessible, from only within an Amazon VPC set it to <code>False</code>. ',
          ),
        ),
      ]),
    }),
  ),
  v.description('Network configuration settings for inbound network traffic.'),
)

export type IngressConfiguration = v.InferOutput<typeof IngressConfigurationSchema>

export const NetworkConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      EgressConfiguration: v.intersect([
        EgressConfigurationSchema,
        v.pipe(
          v.any(),
          v.description('Network configuration settings for outbound message traffic.'),
        ),
      ]),
      IngressConfiguration: v.intersect([
        IngressConfigurationSchema,
        v.pipe(
          v.any(),
          v.description('Network configuration settings for inbound message traffic.'),
        ),
      ]),
    }),
  ),
  v.description(
    'Describes configuration settings related to network traffic of an App Runner service. Consists of embedded objects for each configurable network feature.',
  ),
)

export type NetworkConfiguration = v.InferOutput<typeof NetworkConfigurationSchema>

export const ServiceObservabilityConfigurationSchema = v.pipe(
  v.object({
    ObservabilityEnabled: v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          'When <code>true</code>, an observability configuration resource is associated with the service, and an <code>ObservabilityConfigurationArn</code> is specified.',
        ),
      ),
    ]),
    ObservabilityConfigurationArn: v.optional(
      v.intersect([
        AppRunnerResourceArnSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The Amazon Resource Name (ARN) of the observability configuration that is associated with the service. Specified only when <code>ObservabilityEnabled</code> is <code>true</code>.</p> <p>Specify an ARN with a name and a revision number to associate that revision. For example: <code>arn:aws:apprunner:us-east-1:123456789012:observabilityconfiguration/xray-tracing/3</code> </p> <p>Specify just the name to associate the latest revision. For example: <code>arn:aws:apprunner:us-east-1:123456789012:observabilityconfiguration/xray-tracing</code> </p>',
          ),
        ),
      ]),
    ),
  }),
  v.description(
    "Describes the observability configuration of an App Runner service. These are additional observability features, like tracing, that you choose to enable. They're configured in a separate resource that you associate with your service.",
  ),
)

export type ServiceObservabilityConfiguration = v.InferOutput<
  typeof ServiceObservabilityConfigurationSchema
>

export const ServiceSchema = v.pipe(
  v.object({
    ServiceName: v.intersect([
      ServiceNameSchema,
      v.pipe(v.any(), v.description('The customer-provided service name.')),
    ]),
    ServiceId: v.intersect([
      ServiceIdSchema,
      v.pipe(
        v.any(),
        v.description(
          "An ID that App Runner generated for this service. It's unique within the Amazon Web Services Region.",
        ),
      ),
    ]),
    ServiceArn: v.intersect([
      AppRunnerResourceArnSchema,
      v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of this service.')),
    ]),
    ServiceUrl: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'A subdomain URL that App Runner generated for this service. You can use this URL to access your service web application.',
          ),
        ),
      ]),
    ),
    CreatedAt: v.intersect([
      TimestampSchema,
      v.pipe(
        v.any(),
        v.description(
          "The time when the App Runner service was created. It's in the Unix time stamp format.",
        ),
      ),
    ]),
    UpdatedAt: v.intersect([
      TimestampSchema,
      v.pipe(
        v.any(),
        v.description(
          "The time when the App Runner service was last updated at. It's in the Unix time stamp format.",
        ),
      ),
    ]),
    DeletedAt: v.optional(
      v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            "The time when the App Runner service was deleted. It's in the Unix time stamp format.",
          ),
        ),
      ]),
    ),
    Status: v.intersect([
      ServiceStatusSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The current state of the App Runner service. These particular values mean the following.</p> <ul> <li> <p> <code>CREATE_FAILED</code> – The service failed to create. To troubleshoot this failure, read the failure events and logs, change any parameters that need to be fixed, and retry the call to create the service.</p> <p>The failed service isn't usable, and still counts towards your service quota. When you're done analyzing the failure, delete the service.</p> </li> <li> <p> <code>DELETE_FAILED</code> – The service failed to delete and can't be successfully recovered. Retry the service deletion call to ensure that all related resources are removed.</p> </li> </ul>",
        ),
      ),
    ]),
    SourceConfiguration: v.intersect([
      SourceConfigurationSchema,
      v.pipe(
        v.any(),
        v.description(
          'The source deployed to the App Runner service. It can be a code or an image repository.',
        ),
      ),
    ]),
    InstanceConfiguration: v.intersect([
      InstanceConfigurationSchema,
      v.pipe(
        v.any(),
        v.description('The runtime configuration of instances (scaling units) of this service.'),
      ),
    ]),
    EncryptionConfiguration: v.optional(
      v.intersect([
        EncryptionConfigurationSchema,
        v.pipe(
          v.any(),
          v.description(
            'The encryption key that App Runner uses to encrypt the service logs and the copy of the source repository that App Runner maintains for the service. It can be either a customer-provided encryption key or an Amazon Web Services managed key.',
          ),
        ),
      ]),
    ),
    HealthCheckConfiguration: v.optional(
      v.intersect([
        HealthCheckConfigurationSchema,
        v.pipe(
          v.any(),
          v.description(
            'The settings for the health check that App Runner performs to monitor the health of this service.',
          ),
        ),
      ]),
    ),
    AutoScalingConfigurationSummary: v.intersect([
      AutoScalingConfigurationSummarySchema,
      v.pipe(
        v.any(),
        v.description(
          "Summary information for the App Runner automatic scaling configuration resource that's associated with this service.",
        ),
      ),
    ]),
    NetworkConfiguration: v.intersect([
      NetworkConfigurationSchema,
      v.pipe(
        v.any(),
        v.description(
          'Configuration settings related to network traffic of the web application that this service runs.',
        ),
      ),
    ]),
    ObservabilityConfiguration: v.optional(
      v.intersect([
        ServiceObservabilityConfigurationSchema,
        v.pipe(v.any(), v.description('The observability configuration of this service.')),
      ]),
    ),
  }),
  v.description(
    '<p>Describes an App Runner service. It can describe a service in any state, including deleted services.</p> <p>This type contains the full information about a service, including configuration details. It\'s returned by the <a href="https://docs.aws.amazon.com/apprunner/latest/api/API_CreateService.html">CreateService</a>, <a href="https://docs.aws.amazon.com/apprunner/latest/api/API_DescribeService.html">DescribeService</a>, and <a href="https://docs.aws.amazon.com/apprunner/latest/api/API_DeleteService.html">DeleteService</a> actions. A subset of this information is returned by the <a href="https://docs.aws.amazon.com/apprunner/latest/api/API_ListServices.html">ListServices</a> action using the <a href="https://docs.aws.amazon.com/apprunner/latest/api/API_ServiceSummary.html">ServiceSummary</a> type.</p>',
  ),
)

export type Service = v.InferOutput<typeof ServiceSchema>

export const UUIDSchema = v.pipe(
  v.string(),
  v.regex(
    /[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-5][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}/,
  ),
  v.codePoints(36),
)

export type UUID = v.InferOutput<typeof UUIDSchema>

export const CreateServiceResponseSchema = v.object({
  Service: v.intersect([
    ServiceSchema,
    v.pipe(
      v.any(),
      v.description("A description of the App Runner service that's created by this request."),
    ),
  ]),
  OperationId: v.intersect([
    UUIDSchema,
    v.pipe(
      v.any(),
      v.description(
        'The unique ID of the asynchronous operation that this request started. You can use it combined with the <a href="https://docs.aws.amazon.com/apprunner/latest/api/API_ListOperations.html">ListOperations</a> call to track the operation\'s progress.',
      ),
    ),
  ]),
})

export type CreateServiceResponse = v.InferOutput<typeof CreateServiceResponseSchema>

export const CreateServiceRequestSchema = v.object({
  ServiceName: v.intersect([
    ServiceNameSchema,
    v.pipe(
      v.any(),
      v.description(
        'A name for the App Runner service. It must be unique across all the running App Runner services in your Amazon Web Services account in the Amazon Web Services Region.',
      ),
    ),
  ]),
  SourceConfiguration: v.intersect([
    SourceConfigurationSchema,
    v.pipe(
      v.any(),
      v.description(
        'The source to deploy to the App Runner service. It can be a code or an image repository.',
      ),
    ),
  ]),
  InstanceConfiguration: v.optional(
    v.intersect([
      InstanceConfigurationSchema,
      v.pipe(
        v.any(),
        v.description('The runtime configuration of instances (scaling units) of your service.'),
      ),
    ]),
  ),
  Tags: v.optional(
    v.intersect([
      TagListSchema,
      v.pipe(
        v.any(),
        v.description(
          'An optional list of metadata items that you can associate with the App Runner service resource. A tag is a key-value pair.',
        ),
      ),
    ]),
  ),
  EncryptionConfiguration: v.optional(
    v.intersect([
      EncryptionConfigurationSchema,
      v.pipe(
        v.any(),
        v.description(
          'An optional custom encryption key that App Runner uses to encrypt the copy of your source repository that it maintains and your service logs. By default, App Runner uses an Amazon Web Services managed key.',
        ),
      ),
    ]),
  ),
  HealthCheckConfiguration: v.optional(
    v.intersect([
      HealthCheckConfigurationSchema,
      v.pipe(
        v.any(),
        v.description(
          'The settings for the health check that App Runner performs to monitor the health of the App Runner service.',
        ),
      ),
    ]),
  ),
  AutoScalingConfigurationArn: v.optional(
    v.intersect([
      AppRunnerResourceArnSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The Amazon Resource Name (ARN) of an App Runner automatic scaling configuration resource that you want to associate with your service. If not provided, App Runner associates the latest revision of a default auto scaling configuration.</p> <p>Specify an ARN with a name and a revision number to associate that revision. For example: <code>arn:aws:apprunner:us-east-1:123456789012:autoscalingconfiguration/high-availability/3</code> </p> <p>Specify just the name to associate the latest revision. For example: <code>arn:aws:apprunner:us-east-1:123456789012:autoscalingconfiguration/high-availability</code> </p>',
        ),
      ),
    ]),
  ),
  NetworkConfiguration: v.optional(
    v.intersect([
      NetworkConfigurationSchema,
      v.pipe(
        v.any(),
        v.description(
          'Configuration settings related to network traffic of the web application that the App Runner service runs.',
        ),
      ),
    ]),
  ),
  ObservabilityConfiguration: v.optional(
    v.intersect([
      ServiceObservabilityConfigurationSchema,
      v.pipe(v.any(), v.description('The observability configuration of your service.')),
    ]),
  ),
})

export type CreateServiceRequest = v.InferOutput<typeof CreateServiceRequestSchema>

export const VpcConnectorNameSchema = v.pipe(
  v.string(),
  v.regex(/[A-Za-z0-9][A-Za-z0-9\-_]{3,39}/),
  v.minCodePoints(4),
  v.maxCodePoints(40),
)

export type VpcConnectorName = v.InferOutput<typeof VpcConnectorNameSchema>

export const StringListSchema = v.array(StringSchema)

export type StringList = v.InferOutput<typeof StringListSchema>

export const VpcConnectorStatusSchema = v.picklist(['ACTIVE', 'INACTIVE'])

export type VpcConnectorStatus = v.InferOutput<typeof VpcConnectorStatusSchema>

export const VpcConnectorSchema = v.pipe(
  v.partial(
    v.object({
      VpcConnectorName: v.intersect([
        VpcConnectorNameSchema,
        v.pipe(v.any(), v.description('The customer-provided VPC connector name.')),
      ]),
      VpcConnectorArn: v.intersect([
        AppRunnerResourceArnSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of this VPC connector.')),
      ]),
      VpcConnectorRevision: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The revision of this VPC connector. It\'s unique among all the active connectors (<code>"Status": "ACTIVE"</code>) that share the same <code>Name</code>.</p> <note> <p>At this time, App Runner supports only one revision per name.</p> </note>',
          ),
        ),
      ]),
      Subnets: v.intersect([
        StringListSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of IDs of subnets that App Runner uses for your service. All IDs are of subnets of a single Amazon VPC.',
          ),
        ),
      ]),
      SecurityGroups: v.intersect([
        StringListSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of IDs of security groups that App Runner uses for access to Amazon Web Services resources under the specified subnets. If not specified, App Runner uses the default security group of the Amazon VPC. The default security group allows all outbound traffic.',
          ),
        ),
      ]),
      Status: v.intersect([
        VpcConnectorStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            "The current state of the VPC connector. If the status of a connector revision is <code>INACTIVE</code>, it was deleted and can't be used. Inactive connector revisions are permanently removed some time after they are deleted.",
          ),
        ),
      ]),
      CreatedAt: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            "The time when the VPC connector was created. It's in Unix time stamp format.",
          ),
        ),
      ]),
      DeletedAt: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            "The time when the VPC connector was deleted. It's in Unix time stamp format.",
          ),
        ),
      ]),
    }),
  ),
  v.description(
    '<p>Describes an App Runner VPC connector resource. A VPC connector describes the Amazon Virtual Private Cloud (Amazon VPC) that an App Runner service is associated with, and the subnets and security group that are used.</p> <p>Multiple revisions of a connector might have the same <code>Name</code> and different <code>Revision</code> values.</p> <note> <p>At this time, App Runner supports only one revision per name.</p> </note>',
  ),
)

export type VpcConnector = v.InferOutput<typeof VpcConnectorSchema>

export const CreateVpcConnectorResponseSchema = v.object({
  VpcConnector: v.intersect([
    VpcConnectorSchema,
    v.pipe(
      v.any(),
      v.description(
        "A description of the App Runner VPC connector that's created by this request.",
      ),
    ),
  ]),
})

export type CreateVpcConnectorResponse = v.InferOutput<typeof CreateVpcConnectorResponseSchema>

export const CreateVpcConnectorRequestSchema = v.object({
  VpcConnectorName: v.intersect([
    VpcConnectorNameSchema,
    v.pipe(v.any(), v.description('A name for the VPC connector.')),
  ]),
  Subnets: v.intersect([
    StringListSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>A list of IDs of subnets that App Runner should use when it associates your service with a custom Amazon VPC. Specify IDs of subnets of a single Amazon VPC. App Runner determines the Amazon VPC from the subnets you specify.</p> <note> <p> App Runner currently only provides support for IPv4. </p> </note>',
      ),
    ),
  ]),
  SecurityGroups: v.optional(
    v.intersect([
      StringListSchema,
      v.pipe(
        v.any(),
        v.description(
          'A list of IDs of security groups that App Runner should use for access to Amazon Web Services resources under the specified subnets. If not specified, App Runner uses the default security group of the Amazon VPC. The default security group allows all outbound traffic.',
        ),
      ),
    ]),
  ),
  Tags: v.optional(
    v.intersect([
      TagListSchema,
      v.pipe(
        v.any(),
        v.description(
          'A list of metadata items that you can associate with your VPC connector resource. A tag is a key-value pair.',
        ),
      ),
    ]),
  ),
})

export type CreateVpcConnectorRequest = v.InferOutput<typeof CreateVpcConnectorRequestSchema>

export const VpcIngressConnectionNameSchema = v.pipe(
  v.string(),
  v.regex(/[A-Za-z0-9][A-Za-z0-9\-_]{3,39}/),
  v.minCodePoints(4),
  v.maxCodePoints(40),
)

export type VpcIngressConnectionName = v.InferOutput<typeof VpcIngressConnectionNameSchema>

export const VpcIngressConnectionStatusSchema = v.picklist([
  'AVAILABLE',
  'PENDING_CREATION',
  'PENDING_UPDATE',
  'PENDING_DELETION',
  'FAILED_CREATION',
  'FAILED_UPDATE',
  'FAILED_DELETION',
  'DELETED',
])

export type VpcIngressConnectionStatus = v.InferOutput<typeof VpcIngressConnectionStatusSchema>

export const CustomerAccountIdSchema = v.pipe(v.string(), v.regex(/[0-9]{12}/), v.codePoints(12))

export type CustomerAccountId = v.InferOutput<typeof CustomerAccountIdSchema>

export const IngressVpcConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      VpcId: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The ID of the VPC that is used for the VPC endpoint.')),
      ]),
      VpcEndpointId: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The ID of the VPC endpoint that your App Runner service connects to. '),
        ),
      ]),
    }),
  ),
  v.description(
    'The configuration of your VPC and the associated VPC endpoint. The VPC endpoint is an Amazon Web Services PrivateLink resource that allows access to your App Runner services from within an Amazon VPC.',
  ),
)

export type IngressVpcConfiguration = v.InferOutput<typeof IngressVpcConfigurationSchema>

export const VpcIngressConnectionSchema = v.pipe(
  v.partial(
    v.object({
      VpcIngressConnectionArn: v.intersect([
        AppRunnerResourceArnSchema,
        v.pipe(
          v.any(),
          v.description('The Amazon Resource Name (ARN) of the VPC Ingress Connection. '),
        ),
      ]),
      VpcIngressConnectionName: v.intersect([
        VpcIngressConnectionNameSchema,
        v.pipe(v.any(), v.description('The customer-provided VPC Ingress Connection name.')),
      ]),
      ServiceArn: v.intersect([
        AppRunnerResourceArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of the service associated with the VPC Ingress Connection. ',
          ),
        ),
      ]),
      Status: v.intersect([
        VpcIngressConnectionStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            'The current status of the VPC Ingress Connection. The VPC Ingress Connection displays one of the following statuses: <code>AVAILABLE</code>, <code>PENDING_CREATION</code>, <code>PENDING_UPDATE</code>, <code>PENDING_DELETION</code>,<code>FAILED_CREATION</code>, <code>FAILED_UPDATE</code>, <code>FAILED_DELETION</code>, and <code>DELETED</code>.. ',
          ),
        ),
      ]),
      AccountId: v.intersect([
        CustomerAccountIdSchema,
        v.pipe(
          v.any(),
          v.description('The Account Id you use to create the VPC Ingress Connection resource.'),
        ),
      ]),
      DomainName: v.intersect([
        DomainNameSchema,
        v.pipe(
          v.any(),
          v.description('The domain name associated with the VPC Ingress Connection resource.'),
        ),
      ]),
      IngressVpcConfiguration: v.intersect([
        IngressVpcConfigurationSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifications for the customer’s VPC and related PrivateLink VPC endpoint that are used to associate with the VPC Ingress Connection resource.',
          ),
        ),
      ]),
      CreatedAt: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The time when the VPC Ingress Connection was created. It's in the Unix time stamp format.</p> <ul> <li> <p> Type: Timestamp </p> </li> <li> <p> Required: Yes </p> </li> </ul>",
          ),
        ),
      ]),
      DeletedAt: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The time when the App Runner service was deleted. It's in the Unix time stamp format.</p> <ul> <li> <p> Type: Timestamp </p> </li> <li> <p> Required: No </p> </li> </ul>",
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'The App Runner resource that specifies an App Runner endpoint for incoming traffic. It establishes a connection between a VPC interface endpoint and a App Runner service, to make your App Runner service accessible from only within an Amazon VPC.',
  ),
)

export type VpcIngressConnection = v.InferOutput<typeof VpcIngressConnectionSchema>

export const CreateVpcIngressConnectionResponseSchema = v.object({
  VpcIngressConnection: v.intersect([
    VpcIngressConnectionSchema,
    v.pipe(
      v.any(),
      v.description(
        "A description of the App Runner VPC Ingress Connection resource that's created by this request. ",
      ),
    ),
  ]),
})

export type CreateVpcIngressConnectionResponse = v.InferOutput<
  typeof CreateVpcIngressConnectionResponseSchema
>

export const CreateVpcIngressConnectionRequestSchema = v.object({
  ServiceArn: v.intersect([
    AppRunnerResourceArnSchema,
    v.pipe(
      v.any(),
      v.description(
        'The Amazon Resource Name (ARN) for this App Runner service that is used to create the VPC Ingress Connection resource.',
      ),
    ),
  ]),
  VpcIngressConnectionName: v.intersect([
    VpcIngressConnectionNameSchema,
    v.pipe(
      v.any(),
      v.description(
        'A name for the VPC Ingress Connection resource. It must be unique across all the active VPC Ingress Connections in your Amazon Web Services account in the Amazon Web Services Region. ',
      ),
    ),
  ]),
  IngressVpcConfiguration: v.intersect([
    IngressVpcConfigurationSchema,
    v.pipe(
      v.any(),
      v.description(
        'Specifications for the customer’s Amazon VPC and the related Amazon Web Services PrivateLink VPC endpoint that are used to create the VPC Ingress Connection resource.',
      ),
    ),
  ]),
  Tags: v.optional(
    v.intersect([
      TagListSchema,
      v.pipe(
        v.any(),
        v.description(
          'An optional list of metadata items that you can associate with the VPC Ingress Connection resource. A tag is a key-value pair.',
        ),
      ),
    ]),
  ),
})

export type CreateVpcIngressConnectionRequest = v.InferOutput<
  typeof CreateVpcIngressConnectionRequestSchema
>

export const DeleteAutoScalingConfigurationResponseSchema = v.object({
  AutoScalingConfiguration: v.intersect([
    AutoScalingConfigurationSchema,
    v.pipe(
      v.any(),
      v.description(
        'A description of the App Runner auto scaling configuration that this request just deleted.',
      ),
    ),
  ]),
})

export type DeleteAutoScalingConfigurationResponse = v.InferOutput<
  typeof DeleteAutoScalingConfigurationResponseSchema
>

export const DeleteAutoScalingConfigurationRequestSchema = v.object({
  AutoScalingConfigurationArn: v.intersect([
    AppRunnerResourceArnSchema,
    v.pipe(
      v.any(),
      v.description(
        "<p>The Amazon Resource Name (ARN) of the App Runner auto scaling configuration that you want to delete.</p> <p>The ARN can be a full auto scaling configuration ARN, or a partial ARN ending with either <code>.../<i>name</i> </code> or <code>.../<i>name</i>/<i>revision</i> </code>. If a revision isn't specified, the latest active revision is deleted.</p>",
      ),
    ),
  ]),
})

export type DeleteAutoScalingConfigurationRequest = v.InferOutput<
  typeof DeleteAutoScalingConfigurationRequestSchema
>

export const ResourceNotFoundExceptionSchema = v.any()

export type ResourceNotFoundException = v.InferOutput<typeof ResourceNotFoundExceptionSchema>

export const DeleteConnectionResponseSchema = v.partial(
  v.object({
    Connection: v.intersect([
      ConnectionSchema,
      v.pipe(
        v.any(),
        v.description('A description of the App Runner connection that this request just deleted.'),
      ),
    ]),
  }),
)

export type DeleteConnectionResponse = v.InferOutput<typeof DeleteConnectionResponseSchema>

export const DeleteConnectionRequestSchema = v.object({
  ConnectionArn: v.intersect([
    AppRunnerResourceArnSchema,
    v.pipe(
      v.any(),
      v.description(
        'The Amazon Resource Name (ARN) of the App Runner connection that you want to delete.',
      ),
    ),
  ]),
})

export type DeleteConnectionRequest = v.InferOutput<typeof DeleteConnectionRequestSchema>

export const DeleteObservabilityConfigurationResponseSchema = v.object({
  ObservabilityConfiguration: v.intersect([
    ObservabilityConfigurationSchema,
    v.pipe(
      v.any(),
      v.description(
        'A description of the App Runner observability configuration that this request just deleted.',
      ),
    ),
  ]),
})

export type DeleteObservabilityConfigurationResponse = v.InferOutput<
  typeof DeleteObservabilityConfigurationResponseSchema
>

export const DeleteObservabilityConfigurationRequestSchema = v.object({
  ObservabilityConfigurationArn: v.intersect([
    AppRunnerResourceArnSchema,
    v.pipe(
      v.any(),
      v.description(
        "<p>The Amazon Resource Name (ARN) of the App Runner observability configuration that you want to delete.</p> <p>The ARN can be a full observability configuration ARN, or a partial ARN ending with either <code>.../<i>name</i> </code> or <code>.../<i>name</i>/<i>revision</i> </code>. If a revision isn't specified, the latest active revision is deleted.</p>",
      ),
    ),
  ]),
})

export type DeleteObservabilityConfigurationRequest = v.InferOutput<
  typeof DeleteObservabilityConfigurationRequestSchema
>

export const DeleteServiceResponseSchema = v.object({
  Service: v.intersect([
    ServiceSchema,
    v.pipe(
      v.any(),
      v.description('A description of the App Runner service that this request just deleted.'),
    ),
  ]),
  OperationId: v.intersect([
    UUIDSchema,
    v.pipe(
      v.any(),
      v.description(
        "The unique ID of the asynchronous operation that this request started. You can use it combined with the <a>ListOperations</a> call to track the operation's progress.",
      ),
    ),
  ]),
})

export type DeleteServiceResponse = v.InferOutput<typeof DeleteServiceResponseSchema>

export const DeleteServiceRequestSchema = v.object({
  ServiceArn: v.intersect([
    AppRunnerResourceArnSchema,
    v.pipe(
      v.any(),
      v.description(
        'The Amazon Resource Name (ARN) of the App Runner service that you want to delete.',
      ),
    ),
  ]),
})

export type DeleteServiceRequest = v.InferOutput<typeof DeleteServiceRequestSchema>

export const DeleteVpcConnectorResponseSchema = v.object({
  VpcConnector: v.intersect([
    VpcConnectorSchema,
    v.pipe(
      v.any(),
      v.description(
        'A description of the App Runner VPC connector that this request just deleted.',
      ),
    ),
  ]),
})

export type DeleteVpcConnectorResponse = v.InferOutput<typeof DeleteVpcConnectorResponseSchema>

export const DeleteVpcConnectorRequestSchema = v.object({
  VpcConnectorArn: v.intersect([
    AppRunnerResourceArnSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The Amazon Resource Name (ARN) of the App Runner VPC connector that you want to delete.</p> <p>The ARN must be a full VPC connector ARN.</p>',
      ),
    ),
  ]),
})

export type DeleteVpcConnectorRequest = v.InferOutput<typeof DeleteVpcConnectorRequestSchema>

export const DeleteVpcIngressConnectionResponseSchema = v.object({
  VpcIngressConnection: v.intersect([
    VpcIngressConnectionSchema,
    v.pipe(
      v.any(),
      v.description(
        'A description of the App Runner VPC Ingress Connection that this request just deleted.',
      ),
    ),
  ]),
})

export type DeleteVpcIngressConnectionResponse = v.InferOutput<
  typeof DeleteVpcIngressConnectionResponseSchema
>

export const DeleteVpcIngressConnectionRequestSchema = v.object({
  VpcIngressConnectionArn: v.intersect([
    AppRunnerResourceArnSchema,
    v.pipe(
      v.any(),
      v.description(
        'The Amazon Resource Name (ARN) of the App Runner VPC Ingress Connection that you want to delete.',
      ),
    ),
  ]),
})

export type DeleteVpcIngressConnectionRequest = v.InferOutput<
  typeof DeleteVpcIngressConnectionRequestSchema
>

export const DescribeAutoScalingConfigurationResponseSchema = v.object({
  AutoScalingConfiguration: v.intersect([
    AutoScalingConfigurationSchema,
    v.pipe(
      v.any(),
      v.description(
        'A full description of the App Runner auto scaling configuration that you specified in this request.',
      ),
    ),
  ]),
})

export type DescribeAutoScalingConfigurationResponse = v.InferOutput<
  typeof DescribeAutoScalingConfigurationResponseSchema
>

export const DescribeAutoScalingConfigurationRequestSchema = v.object({
  AutoScalingConfigurationArn: v.intersect([
    AppRunnerResourceArnSchema,
    v.pipe(
      v.any(),
      v.description(
        "<p>The Amazon Resource Name (ARN) of the App Runner auto scaling configuration that you want a description for.</p> <p>The ARN can be a full auto scaling configuration ARN, or a partial ARN ending with either <code>.../<i>name</i> </code> or <code>.../<i>name</i>/<i>revision</i> </code>. If a revision isn't specified, the latest active revision is described.</p>",
      ),
    ),
  ]),
})

export type DescribeAutoScalingConfigurationRequest = v.InferOutput<
  typeof DescribeAutoScalingConfigurationRequestSchema
>

export const CustomDomainListSchema = v.array(CustomDomainSchema)

export type CustomDomainList = v.InferOutput<typeof CustomDomainListSchema>

export const DescribeCustomDomainsResponseSchema = v.object({
  DNSTarget: v.intersect([
    StringSchema,
    v.pipe(
      v.any(),
      v.description(
        'The App Runner subdomain of the App Runner service. The associated custom domain names are mapped to this target name.',
      ),
    ),
  ]),
  ServiceArn: v.intersect([
    AppRunnerResourceArnSchema,
    v.pipe(
      v.any(),
      v.description(
        'The Amazon Resource Name (ARN) of the App Runner service whose associated custom domain names you want to describe.',
      ),
    ),
  ]),
  CustomDomains: v.intersect([
    CustomDomainListSchema,
    v.pipe(
      v.any(),
      v.description(
        'A list of descriptions of custom domain names that are associated with the service. In a paginated request, the request returns up to <code>MaxResults</code> records per call.',
      ),
    ),
  ]),
  VpcDNSTargets: v.intersect([
    VpcDNSTargetListSchema,
    v.pipe(
      v.any(),
      v.description('DNS Target records for the custom domains of this Amazon VPC. '),
    ),
  ]),
  NextToken: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          "The token that you can pass in a subsequent request to get the next result page. It's returned in a paginated request.",
        ),
      ),
    ]),
  ),
})

export type DescribeCustomDomainsResponse = v.InferOutput<
  typeof DescribeCustomDomainsResponseSchema
>

export const DescribeCustomDomainsMaxResultsSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(1),
  v.maxValue(5),
)

export type DescribeCustomDomainsMaxResults = v.InferOutput<
  typeof DescribeCustomDomainsMaxResultsSchema
>

export const DescribeCustomDomainsRequestSchema = v.object({
  ServiceArn: v.intersect([
    AppRunnerResourceArnSchema,
    v.pipe(
      v.any(),
      v.description(
        'The Amazon Resource Name (ARN) of the App Runner service that you want associated custom domain names to be described for.',
      ),
    ),
  ]),
  NextToken: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>A token from a previous result page. It's used for a paginated request. The request retrieves the next result page. All other parameter values must be identical to the ones that are specified in the initial request.</p> <p>If you don't specify <code>NextToken</code>, the request retrieves the first result page.</p>",
        ),
      ),
    ]),
  ),
  MaxResults: v.optional(
    v.intersect([
      DescribeCustomDomainsMaxResultsSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The maximum number of results that each response (result page) can include. It's used for a paginated request.</p> <p>If you don't specify <code>MaxResults</code>, the request retrieves all available results in a single response.</p>",
        ),
      ),
    ]),
  ),
})

export type DescribeCustomDomainsRequest = v.InferOutput<typeof DescribeCustomDomainsRequestSchema>

export const DescribeObservabilityConfigurationResponseSchema = v.object({
  ObservabilityConfiguration: v.intersect([
    ObservabilityConfigurationSchema,
    v.pipe(
      v.any(),
      v.description(
        'A full description of the App Runner observability configuration that you specified in this request.',
      ),
    ),
  ]),
})

export type DescribeObservabilityConfigurationResponse = v.InferOutput<
  typeof DescribeObservabilityConfigurationResponseSchema
>

export const DescribeObservabilityConfigurationRequestSchema = v.object({
  ObservabilityConfigurationArn: v.intersect([
    AppRunnerResourceArnSchema,
    v.pipe(
      v.any(),
      v.description(
        "<p>The Amazon Resource Name (ARN) of the App Runner observability configuration that you want a description for.</p> <p>The ARN can be a full observability configuration ARN, or a partial ARN ending with either <code>.../<i>name</i> </code> or <code>.../<i>name</i>/<i>revision</i> </code>. If a revision isn't specified, the latest active revision is described.</p>",
      ),
    ),
  ]),
})

export type DescribeObservabilityConfigurationRequest = v.InferOutput<
  typeof DescribeObservabilityConfigurationRequestSchema
>

export const DescribeServiceResponseSchema = v.object({
  Service: v.intersect([
    ServiceSchema,
    v.pipe(
      v.any(),
      v.description(
        'A full description of the App Runner service that you specified in this request.',
      ),
    ),
  ]),
})

export type DescribeServiceResponse = v.InferOutput<typeof DescribeServiceResponseSchema>

export const DescribeServiceRequestSchema = v.object({
  ServiceArn: v.intersect([
    AppRunnerResourceArnSchema,
    v.pipe(
      v.any(),
      v.description(
        'The Amazon Resource Name (ARN) of the App Runner service that you want a description for.',
      ),
    ),
  ]),
})

export type DescribeServiceRequest = v.InferOutput<typeof DescribeServiceRequestSchema>

export const DescribeVpcConnectorResponseSchema = v.object({
  VpcConnector: v.intersect([
    VpcConnectorSchema,
    v.pipe(
      v.any(),
      v.description(
        'A description of the App Runner VPC connector that you specified in this request.',
      ),
    ),
  ]),
})

export type DescribeVpcConnectorResponse = v.InferOutput<typeof DescribeVpcConnectorResponseSchema>

export const DescribeVpcConnectorRequestSchema = v.object({
  VpcConnectorArn: v.intersect([
    AppRunnerResourceArnSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The Amazon Resource Name (ARN) of the App Runner VPC connector that you want a description for.</p> <p>The ARN must be a full VPC connector ARN.</p>',
      ),
    ),
  ]),
})

export type DescribeVpcConnectorRequest = v.InferOutput<typeof DescribeVpcConnectorRequestSchema>

export const DescribeVpcIngressConnectionResponseSchema = v.object({
  VpcIngressConnection: v.intersect([
    VpcIngressConnectionSchema,
    v.pipe(
      v.any(),
      v.description(
        'A description of the App Runner VPC Ingress Connection that you specified in this request.',
      ),
    ),
  ]),
})

export type DescribeVpcIngressConnectionResponse = v.InferOutput<
  typeof DescribeVpcIngressConnectionResponseSchema
>

export const DescribeVpcIngressConnectionRequestSchema = v.object({
  VpcIngressConnectionArn: v.intersect([
    AppRunnerResourceArnSchema,
    v.pipe(
      v.any(),
      v.description(
        'The Amazon Resource Name (ARN) of the App Runner VPC Ingress Connection that you want a description for.',
      ),
    ),
  ]),
})

export type DescribeVpcIngressConnectionRequest = v.InferOutput<
  typeof DescribeVpcIngressConnectionRequestSchema
>

export const DisassociateCustomDomainResponseSchema = v.object({
  DNSTarget: v.intersect([
    StringSchema,
    v.pipe(
      v.any(),
      v.description(
        'The App Runner subdomain of the App Runner service. The disassociated custom domain name was mapped to this target name.',
      ),
    ),
  ]),
  ServiceArn: v.intersect([
    AppRunnerResourceArnSchema,
    v.pipe(
      v.any(),
      v.description(
        'The Amazon Resource Name (ARN) of the App Runner service that a custom domain name is disassociated from.',
      ),
    ),
  ]),
  CustomDomain: v.intersect([
    CustomDomainSchema,
    v.pipe(v.any(), v.description("A description of the domain name that's being disassociated.")),
  ]),
  VpcDNSTargets: v.intersect([
    VpcDNSTargetListSchema,
    v.pipe(
      v.any(),
      v.description('DNS Target records for the custom domains of this Amazon VPC. '),
    ),
  ]),
})

export type DisassociateCustomDomainResponse = v.InferOutput<
  typeof DisassociateCustomDomainResponseSchema
>

export const DisassociateCustomDomainRequestSchema = v.object({
  ServiceArn: v.intersect([
    AppRunnerResourceArnSchema,
    v.pipe(
      v.any(),
      v.description(
        'The Amazon Resource Name (ARN) of the App Runner service that you want to disassociate a custom domain name from.',
      ),
    ),
  ]),
  DomainName: v.intersect([
    DomainNameSchema,
    v.pipe(
      v.any(),
      v.description('The domain name that you want to disassociate from the App Runner service.'),
    ),
  ]),
})

export type DisassociateCustomDomainRequest = v.InferOutput<
  typeof DisassociateCustomDomainRequestSchema
>

export const AutoScalingConfigurationSummaryListSchema = v.array(
  AutoScalingConfigurationSummarySchema,
)

export type AutoScalingConfigurationSummaryList = v.InferOutput<
  typeof AutoScalingConfigurationSummaryListSchema
>

export const NextTokenSchema = v.pipe(
  v.string(),
  v.regex(/.*/),
  v.minCodePoints(1),
  v.maxCodePoints(1024),
)

export type NextToken = v.InferOutput<typeof NextTokenSchema>

export const ListAutoScalingConfigurationsResponseSchema = v.object({
  AutoScalingConfigurationSummaryList: v.intersect([
    AutoScalingConfigurationSummaryListSchema,
    v.pipe(
      v.any(),
      v.description(
        'A list of summary information records for auto scaling configurations. In a paginated request, the request returns up to <code>MaxResults</code> records for each call.',
      ),
    ),
  ]),
  NextToken: v.optional(
    v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          "The token that you can pass in a subsequent request to get the next result page. It's returned in a paginated request.",
        ),
      ),
    ]),
  ),
})

export type ListAutoScalingConfigurationsResponse = v.InferOutput<
  typeof ListAutoScalingConfigurationsResponseSchema
>

export const MaxResultsSchema = v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100))

export type MaxResults = v.InferOutput<typeof MaxResultsSchema>

export const ListAutoScalingConfigurationsRequestSchema = v.partial(
  v.object({
    AutoScalingConfigurationName: v.intersect([
      AutoScalingConfigurationNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of the App Runner auto scaling configuration that you want to list. If specified, App Runner lists revisions that share this name. If not specified, App Runner returns revisions of all active configurations.',
        ),
      ),
    ]),
    LatestOnly: v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Set to <code>true</code> to list only the latest revision for each requested configuration name.</p> <p>Set to <code>false</code> to list all revisions for each requested configuration name.</p> <p>Default: <code>true</code> </p>',
        ),
      ),
    ]),
    MaxResults: v.intersect([
      MaxResultsSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The maximum number of results to include in each response (result page). It's used for a paginated request.</p> <p>If you don't specify <code>MaxResults</code>, the request retrieves all available results in a single response.</p>",
        ),
      ),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>A token from a previous result page. It's used for a paginated request. The request retrieves the next result page. All other parameter values must be identical to the ones that are specified in the initial request.</p> <p>If you don't specify <code>NextToken</code>, the request retrieves the first result page.</p>",
        ),
      ),
    ]),
  }),
)

export type ListAutoScalingConfigurationsRequest = v.InferOutput<
  typeof ListAutoScalingConfigurationsRequestSchema
>

export const ConnectionSummarySchema = v.pipe(
  v.partial(
    v.object({
      ConnectionName: v.intersect([
        ConnectionNameSchema,
        v.pipe(v.any(), v.description('The customer-provided connection name.')),
      ]),
      ConnectionArn: v.intersect([
        AppRunnerResourceArnSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of this connection.')),
      ]),
      ProviderType: v.intersect([
        ProviderTypeSchema,
        v.pipe(v.any(), v.description('The source repository provider.')),
      ]),
      Status: v.intersect([
        ConnectionStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            'The current state of the App Runner connection. When the state is <code>AVAILABLE</code>, you can use the connection to create an App Runner service.',
          ),
        ),
      ]),
      CreatedAt: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description('The App Runner connection creation time, expressed as a Unix time stamp.'),
        ),
      ]),
    }),
  ),
  v.description('Provides summary information about an App Runner connection resource.'),
)

export type ConnectionSummary = v.InferOutput<typeof ConnectionSummarySchema>

export const ConnectionSummaryListSchema = v.array(ConnectionSummarySchema)

export type ConnectionSummaryList = v.InferOutput<typeof ConnectionSummaryListSchema>

export const ListConnectionsResponseSchema = v.object({
  ConnectionSummaryList: v.intersect([
    ConnectionSummaryListSchema,
    v.pipe(
      v.any(),
      v.description(
        'A list of summary information records for connections. In a paginated request, the request returns up to <code>MaxResults</code> records for each call.',
      ),
    ),
  ]),
  NextToken: v.optional(
    v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The token that you can pass in a subsequent request to get the next result page. Returned in a paginated request.',
        ),
      ),
    ]),
  ),
})

export type ListConnectionsResponse = v.InferOutput<typeof ListConnectionsResponseSchema>

export const ListConnectionsRequestSchema = v.partial(
  v.object({
    ConnectionName: v.intersect([
      ConnectionNameSchema,
      v.pipe(
        v.any(),
        v.description(
          "If specified, only this connection is returned. If not specified, the result isn't filtered by name.",
        ),
      ),
    ]),
    MaxResults: v.intersect([
      MaxResultsSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The maximum number of results to include in each response (result page). Used for a paginated request.</p> <p>If you don't specify <code>MaxResults</code>, the request retrieves all available results in a single response.</p>",
        ),
      ),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>A token from a previous result page. Used for a paginated request. The request retrieves the next result page. All other parameter values must be identical to the ones specified in the initial request.</p> <p>If you don't specify <code>NextToken</code>, the request retrieves the first result page.</p>",
        ),
      ),
    ]),
  }),
)

export type ListConnectionsRequest = v.InferOutput<typeof ListConnectionsRequestSchema>

export const ObservabilityConfigurationSummarySchema = v.pipe(
  v.partial(
    v.object({
      ObservabilityConfigurationArn: v.intersect([
        AppRunnerResourceArnSchema,
        v.pipe(
          v.any(),
          v.description('The Amazon Resource Name (ARN) of this observability configuration.'),
        ),
      ]),
      ObservabilityConfigurationName: v.intersect([
        ObservabilityConfigurationNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The customer-provided observability configuration name. It can be used in multiple revisions of a configuration.',
          ),
        ),
      ]),
      ObservabilityConfigurationRevision: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            'The revision of this observability configuration. It\'s unique among all the active configurations (<code>"Status": "ACTIVE"</code>) that share the same <code>ObservabilityConfigurationName</code>.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    "<p>Provides summary information about an App Runner observability configuration resource.</p> <p>This type contains limited information about an observability configuration. It includes only identification information, without configuration details. It's returned by the <a>ListObservabilityConfigurations</a> action. Complete configuration information is returned by the <a>CreateObservabilityConfiguration</a>, <a>DescribeObservabilityConfiguration</a>, and <a>DeleteObservabilityConfiguration</a> actions using the <a>ObservabilityConfiguration</a> type.</p>",
  ),
)

export type ObservabilityConfigurationSummary = v.InferOutput<
  typeof ObservabilityConfigurationSummarySchema
>

export const ObservabilityConfigurationSummaryListSchema = v.array(
  ObservabilityConfigurationSummarySchema,
)

export type ObservabilityConfigurationSummaryList = v.InferOutput<
  typeof ObservabilityConfigurationSummaryListSchema
>

export const ListObservabilityConfigurationsResponseSchema = v.object({
  ObservabilityConfigurationSummaryList: v.intersect([
    ObservabilityConfigurationSummaryListSchema,
    v.pipe(
      v.any(),
      v.description(
        'A list of summary information records for observability configurations. In a paginated request, the request returns up to <code>MaxResults</code> records for each call.',
      ),
    ),
  ]),
  NextToken: v.optional(
    v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          "The token that you can pass in a subsequent request to get the next result page. It's returned in a paginated request.",
        ),
      ),
    ]),
  ),
})

export type ListObservabilityConfigurationsResponse = v.InferOutput<
  typeof ListObservabilityConfigurationsResponseSchema
>

export const ListObservabilityConfigurationsRequestSchema = v.partial(
  v.object({
    ObservabilityConfigurationName: v.intersect([
      ObservabilityConfigurationNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of the App Runner observability configuration that you want to list. If specified, App Runner lists revisions that share this name. If not specified, App Runner returns revisions of all active configurations.',
        ),
      ),
    ]),
    LatestOnly: v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Set to <code>true</code> to list only the latest revision for each requested configuration name.</p> <p>Set to <code>false</code> to list all revisions for each requested configuration name.</p> <p>Default: <code>true</code> </p>',
        ),
      ),
    ]),
    MaxResults: v.intersect([
      MaxResultsSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The maximum number of results to include in each response (result page). It's used for a paginated request.</p> <p>If you don't specify <code>MaxResults</code>, the request retrieves all available results in a single response.</p>",
        ),
      ),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>A token from a previous result page. It's used for a paginated request. The request retrieves the next result page. All other parameter values must be identical to the ones that are specified in the initial request.</p> <p>If you don't specify <code>NextToken</code>, the request retrieves the first result page.</p>",
        ),
      ),
    ]),
  }),
)

export type ListObservabilityConfigurationsRequest = v.InferOutput<
  typeof ListObservabilityConfigurationsRequestSchema
>

export const OperationTypeSchema = v.picklist([
  'START_DEPLOYMENT',
  'CREATE_SERVICE',
  'PAUSE_SERVICE',
  'RESUME_SERVICE',
  'DELETE_SERVICE',
  'UPDATE_SERVICE',
])

export type OperationType = v.InferOutput<typeof OperationTypeSchema>

export const OperationStatusSchema = v.picklist([
  'PENDING',
  'IN_PROGRESS',
  'FAILED',
  'SUCCEEDED',
  'ROLLBACK_IN_PROGRESS',
  'ROLLBACK_FAILED',
  'ROLLBACK_SUCCEEDED',
])

export type OperationStatus = v.InferOutput<typeof OperationStatusSchema>

export const OperationSummarySchema = v.pipe(
  v.partial(
    v.object({
      Id: v.intersect([
        UUIDSchema,
        v.pipe(
          v.any(),
          v.description(
            "A unique ID of this operation. It's unique in the scope of the App Runner service.",
          ),
        ),
      ]),
      Type: v.intersect([
        OperationTypeSchema,
        v.pipe(
          v.any(),
          v.description('The type of operation. It indicates a specific action that occured.'),
        ),
      ]),
      Status: v.intersect([
        OperationStatusSchema,
        v.pipe(v.any(), v.description('The current state of the operation.')),
      ]),
      TargetArn: v.intersect([
        AppRunnerResourceArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of the resource that the operation acted on (for example, an App Runner service).',
          ),
        ),
      ]),
      StartedAt: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description("The time when the operation started. It's in the Unix time stamp format."),
        ),
      ]),
      EndedAt: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description("The time when the operation ended. It's in the Unix time stamp format."),
        ),
      ]),
      UpdatedAt: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            "The time when the operation was last updated. It's in the Unix time stamp format.",
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Provides summary information for an operation that occurred on an App Runner service.',
  ),
)

export type OperationSummary = v.InferOutput<typeof OperationSummarySchema>

export const OperationSummaryListSchema = v.array(OperationSummarySchema)

export type OperationSummaryList = v.InferOutput<typeof OperationSummaryListSchema>

export const ListOperationsResponseSchema = v.partial(
  v.object({
    OperationSummaryList: v.intersect([
      OperationSummaryListSchema,
      v.pipe(
        v.any(),
        v.description(
          'A list of operation summary information records. In a paginated request, the request returns up to <code>MaxResults</code> records for each call.',
        ),
      ),
    ]),
    NextToken: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          "The token that you can pass in a subsequent request to get the next result page. It's returned in a paginated request.",
        ),
      ),
    ]),
  }),
)

export type ListOperationsResponse = v.InferOutput<typeof ListOperationsResponseSchema>

export const ListOperationsMaxResultsSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(1),
  v.maxValue(20),
)

export type ListOperationsMaxResults = v.InferOutput<typeof ListOperationsMaxResultsSchema>

export const ListOperationsRequestSchema = v.object({
  ServiceArn: v.intersect([
    AppRunnerResourceArnSchema,
    v.pipe(
      v.any(),
      v.description(
        'The Amazon Resource Name (ARN) of the App Runner service that you want a list of operations for.',
      ),
    ),
  ]),
  NextToken: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>A token from a previous result page. It's used for a paginated request. The request retrieves the next result page. All other parameter values must be identical to the ones specified in the initial request.</p> <p>If you don't specify <code>NextToken</code>, the request retrieves the first result page.</p>",
        ),
      ),
    ]),
  ),
  MaxResults: v.optional(
    v.intersect([
      ListOperationsMaxResultsSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The maximum number of results to include in each response (result page). It's used for a paginated request.</p> <p>If you don't specify <code>MaxResults</code>, the request retrieves all available results in a single response.</p>",
        ),
      ),
    ]),
  ),
})

export type ListOperationsRequest = v.InferOutput<typeof ListOperationsRequestSchema>

export const ServiceSummarySchema = v.pipe(
  v.partial(
    v.object({
      ServiceName: v.intersect([
        ServiceNameSchema,
        v.pipe(v.any(), v.description('The customer-provided service name.')),
      ]),
      ServiceId: v.intersect([
        ServiceIdSchema,
        v.pipe(
          v.any(),
          v.description(
            "An ID that App Runner generated for this service. It's unique within the Amazon Web Services Region.",
          ),
        ),
      ]),
      ServiceArn: v.intersect([
        AppRunnerResourceArnSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of this service.')),
      ]),
      ServiceUrl: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'A subdomain URL that App Runner generated for this service. You can use this URL to access your service web application.',
          ),
        ),
      ]),
      CreatedAt: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            "The time when the App Runner service was created. It's in the Unix time stamp format.",
          ),
        ),
      ]),
      UpdatedAt: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            "The time when the App Runner service was last updated. It's in theUnix time stamp format.",
          ),
        ),
      ]),
      Status: v.intersect([
        ServiceStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The current state of the App Runner service. These particular values mean the following.</p> <ul> <li> <p> <code>CREATE_FAILED</code> – The service failed to create. Read the failure events and logs, change any parameters that need to be fixed, and retry the call to create the service.</p> <p>The failed service isn't usable, and still counts towards your service quota. When you're done analyzing the failure, delete the service.</p> </li> <li> <p> <code>DELETE_FAILED</code> – The service failed to delete and can't be successfully recovered. Retry the service deletion call to ensure that all related resources are removed.</p> </li> </ul>",
          ),
        ),
      ]),
    }),
  ),
  v.description(
    '<p>Provides summary information for an App Runner service.</p> <p>This type contains limited information about a service. It doesn\'t include configuration details. It\'s returned by the <a href="https://docs.aws.amazon.com/apprunner/latest/api/API_ListServices.html">ListServices</a> action. Complete service information is returned by the <a href="https://docs.aws.amazon.com/apprunner/latest/api/API_CreateService.html">CreateService</a>, <a href="https://docs.aws.amazon.com/apprunner/latest/api/API_DescribeService.html">DescribeService</a>, and <a href="https://docs.aws.amazon.com/apprunner/latest/api/API_DeleteService.html">DeleteService</a> actions using the <a href="https://docs.aws.amazon.com/apprunner/latest/api/API_Service.html">Service</a> type.</p>',
  ),
)

export type ServiceSummary = v.InferOutput<typeof ServiceSummarySchema>

export const ServiceSummaryListSchema = v.array(ServiceSummarySchema)

export type ServiceSummaryList = v.InferOutput<typeof ServiceSummaryListSchema>

export const ListServicesResponseSchema = v.object({
  ServiceSummaryList: v.intersect([
    ServiceSummaryListSchema,
    v.pipe(
      v.any(),
      v.description(
        'A list of service summary information records. In a paginated request, the request returns up to <code>MaxResults</code> records for each call.',
      ),
    ),
  ]),
  NextToken: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          "The token that you can pass in a subsequent request to get the next result page. It's returned in a paginated request.",
        ),
      ),
    ]),
  ),
})

export type ListServicesResponse = v.InferOutput<typeof ListServicesResponseSchema>

export const ServiceMaxResultsSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(1),
  v.maxValue(20),
)

export type ServiceMaxResults = v.InferOutput<typeof ServiceMaxResultsSchema>

export const ListServicesRequestSchema = v.partial(
  v.object({
    NextToken: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>A token from a previous result page. Used for a paginated request. The request retrieves the next result page. All other parameter values must be identical to the ones specified in the initial request.</p> <p>If you don't specify <code>NextToken</code>, the request retrieves the first result page.</p>",
        ),
      ),
    ]),
    MaxResults: v.intersect([
      ServiceMaxResultsSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The maximum number of results to include in each response (result page). It's used for a paginated request.</p> <p>If you don't specify <code>MaxResults</code>, the request retrieves all available results in a single response.</p>",
        ),
      ),
    ]),
  }),
)

export type ListServicesRequest = v.InferOutput<typeof ListServicesRequestSchema>

export const ListTagsForResourceResponseSchema = v.partial(
  v.object({
    Tags: v.intersect([
      TagListSchema,
      v.pipe(
        v.any(),
        v.description('A list of the tag key-value pairs that are associated with the resource.'),
      ),
    ]),
  }),
)

export type ListTagsForResourceResponse = v.InferOutput<typeof ListTagsForResourceResponseSchema>

export const ListTagsForResourceRequestSchema = v.object({
  ResourceArn: v.intersect([
    AppRunnerResourceArnSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The Amazon Resource Name (ARN) of the resource that a tag list is requested for.</p> <p>It must be the ARN of an App Runner resource.</p>',
      ),
    ),
  ]),
})

export type ListTagsForResourceRequest = v.InferOutput<typeof ListTagsForResourceRequestSchema>

export const VpcConnectorsSchema = v.array(VpcConnectorSchema)

export type VpcConnectors = v.InferOutput<typeof VpcConnectorsSchema>

export const ListVpcConnectorsResponseSchema = v.object({
  VpcConnectors: v.intersect([
    VpcConnectorsSchema,
    v.pipe(
      v.any(),
      v.description(
        'A list of information records for VPC connectors. In a paginated request, the request returns up to <code>MaxResults</code> records for each call.',
      ),
    ),
  ]),
  NextToken: v.optional(
    v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          "The token that you can pass in a subsequent request to get the next result page. It's returned in a paginated request.",
        ),
      ),
    ]),
  ),
})

export type ListVpcConnectorsResponse = v.InferOutput<typeof ListVpcConnectorsResponseSchema>

export const ListVpcConnectorsRequestSchema = v.partial(
  v.object({
    MaxResults: v.intersect([
      MaxResultsSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The maximum number of results to include in each response (result page). It's used for a paginated request.</p> <p>If you don't specify <code>MaxResults</code>, the request retrieves all available results in a single response.</p>",
        ),
      ),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>A token from a previous result page. It's used for a paginated request. The request retrieves the next result page. All other parameter values must be identical to the ones that are specified in the initial request.</p> <p>If you don't specify <code>NextToken</code>, the request retrieves the first result page.</p>",
        ),
      ),
    ]),
  }),
)

export type ListVpcConnectorsRequest = v.InferOutput<typeof ListVpcConnectorsRequestSchema>

export const VpcIngressConnectionSummarySchema = v.pipe(
  v.partial(
    v.object({
      VpcIngressConnectionArn: v.intersect([
        AppRunnerResourceArnSchema,
        v.pipe(
          v.any(),
          v.description('The Amazon Resource Name (ARN) of the VPC Ingress Connection. '),
        ),
      ]),
      ServiceArn: v.intersect([
        AppRunnerResourceArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of the service associated with the VPC Ingress Connection. ',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Provides summary information about an VPC Ingress Connection, which includes its VPC Ingress Connection ARN and its associated Service ARN.',
  ),
)

export type VpcIngressConnectionSummary = v.InferOutput<typeof VpcIngressConnectionSummarySchema>

export const VpcIngressConnectionSummaryListSchema = v.array(VpcIngressConnectionSummarySchema)

export type VpcIngressConnectionSummaryList = v.InferOutput<
  typeof VpcIngressConnectionSummaryListSchema
>

export const ListVpcIngressConnectionsResponseSchema = v.object({
  VpcIngressConnectionSummaryList: v.intersect([
    VpcIngressConnectionSummaryListSchema,
    v.pipe(
      v.any(),
      v.description(
        'A list of summary information records for VPC Ingress Connections. In a paginated request, the request returns up to <code>MaxResults</code> records for each call.',
      ),
    ),
  ]),
  NextToken: v.optional(
    v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          "The token that you can pass in a subsequent request to get the next result page. It's returned in a paginated request.",
        ),
      ),
    ]),
  ),
})

export type ListVpcIngressConnectionsResponse = v.InferOutput<
  typeof ListVpcIngressConnectionsResponseSchema
>

export const ListVpcIngressConnectionsFilterSchema = v.pipe(
  v.partial(
    v.object({
      ServiceArn: v.intersect([
        AppRunnerResourceArnSchema,
        v.pipe(
          v.any(),
          v.description('The Amazon Resource Name (ARN) of a service to filter by. '),
        ),
      ]),
      VpcEndpointId: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The ID of a VPC Endpoint to filter by. ')),
      ]),
    }),
  ),
  v.description(
    'Returns a list of VPC Ingress Connections based on the filter provided. It can return either <code>ServiceArn</code> or <code>VpcEndpointId</code>, or both.',
  ),
)

export type ListVpcIngressConnectionsFilter = v.InferOutput<
  typeof ListVpcIngressConnectionsFilterSchema
>

export const ListVpcIngressConnectionsRequestSchema = v.partial(
  v.object({
    Filter: v.intersect([
      ListVpcIngressConnectionsFilterSchema,
      v.pipe(
        v.any(),
        v.description(
          'The VPC Ingress Connections to be listed based on either the Service Arn or Vpc Endpoint Id, or both.',
        ),
      ),
    ]),
    MaxResults: v.intersect([
      MaxResultsSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The maximum number of results to include in each response (result page). It's used for a paginated request.</p> <p>If you don't specify <code>MaxResults</code>, the request retrieves all available results in a single response.</p>",
        ),
      ),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>A token from a previous result page. It's used for a paginated request. The request retrieves the next result page. All other parameter values must be identical to the ones that are specified in the initial request.</p> <p>If you don't specify <code>NextToken</code>, the request retrieves the first result page.</p>",
        ),
      ),
    ]),
  }),
)

export type ListVpcIngressConnectionsRequest = v.InferOutput<
  typeof ListVpcIngressConnectionsRequestSchema
>

export const PauseServiceResponseSchema = v.object({
  Service: v.intersect([
    ServiceSchema,
    v.pipe(
      v.any(),
      v.description('A description of the App Runner service that this request just paused.'),
    ),
  ]),
  OperationId: v.optional(
    v.intersect([
      UUIDSchema,
      v.pipe(
        v.any(),
        v.description(
          "The unique ID of the asynchronous operation that this request started. You can use it combined with the <a>ListOperations</a> call to track the operation's progress.",
        ),
      ),
    ]),
  ),
})

export type PauseServiceResponse = v.InferOutput<typeof PauseServiceResponseSchema>

export const PauseServiceRequestSchema = v.object({
  ServiceArn: v.intersect([
    AppRunnerResourceArnSchema,
    v.pipe(
      v.any(),
      v.description(
        'The Amazon Resource Name (ARN) of the App Runner service that you want to pause.',
      ),
    ),
  ]),
})

export type PauseServiceRequest = v.InferOutput<typeof PauseServiceRequestSchema>

export const ResumeServiceResponseSchema = v.object({
  Service: v.intersect([
    ServiceSchema,
    v.pipe(
      v.any(),
      v.description('A description of the App Runner service that this request just resumed.'),
    ),
  ]),
  OperationId: v.optional(
    v.intersect([
      UUIDSchema,
      v.pipe(
        v.any(),
        v.description(
          "The unique ID of the asynchronous operation that this request started. You can use it combined with the <a>ListOperations</a> call to track the operation's progress.",
        ),
      ),
    ]),
  ),
})

export type ResumeServiceResponse = v.InferOutput<typeof ResumeServiceResponseSchema>

export const ResumeServiceRequestSchema = v.object({
  ServiceArn: v.intersect([
    AppRunnerResourceArnSchema,
    v.pipe(
      v.any(),
      v.description(
        'The Amazon Resource Name (ARN) of the App Runner service that you want to resume.',
      ),
    ),
  ]),
})

export type ResumeServiceRequest = v.InferOutput<typeof ResumeServiceRequestSchema>

export const StartDeploymentResponseSchema = v.object({
  OperationId: v.intersect([
    UUIDSchema,
    v.pipe(
      v.any(),
      v.description(
        "The unique ID of the asynchronous operation that this request started. You can use it combined with the <a>ListOperations</a> call to track the operation's progress.",
      ),
    ),
  ]),
})

export type StartDeploymentResponse = v.InferOutput<typeof StartDeploymentResponseSchema>

export const StartDeploymentRequestSchema = v.object({
  ServiceArn: v.intersect([
    AppRunnerResourceArnSchema,
    v.pipe(
      v.any(),
      v.description(
        'The Amazon Resource Name (ARN) of the App Runner service that you want to manually deploy to.',
      ),
    ),
  ]),
})

export type StartDeploymentRequest = v.InferOutput<typeof StartDeploymentRequestSchema>

export const TagResourceResponseSchema = v.partial(v.object({}))

export type TagResourceResponse = v.InferOutput<typeof TagResourceResponseSchema>

export const TagResourceRequestSchema = v.object({
  ResourceArn: v.intersect([
    AppRunnerResourceArnSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The Amazon Resource Name (ARN) of the resource that you want to update tags for.</p> <p>It must be the ARN of an App Runner resource.</p>',
      ),
    ),
  ]),
  Tags: v.intersect([
    TagListSchema,
    v.pipe(
      v.any(),
      v.description(
        'A list of tag key-value pairs to add or update. If a key is new to the resource, the tag is added with the provided value. If a key is already associated with the resource, the value of the tag is updated.',
      ),
    ),
  ]),
})

export type TagResourceRequest = v.InferOutput<typeof TagResourceRequestSchema>

export const UntagResourceResponseSchema = v.partial(v.object({}))

export type UntagResourceResponse = v.InferOutput<typeof UntagResourceResponseSchema>

export const TagKeyListSchema = v.array(TagKeySchema)

export type TagKeyList = v.InferOutput<typeof TagKeyListSchema>

export const UntagResourceRequestSchema = v.object({
  ResourceArn: v.intersect([
    AppRunnerResourceArnSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The Amazon Resource Name (ARN) of the resource that you want to remove tags from.</p> <p>It must be the ARN of an App Runner resource.</p>',
      ),
    ),
  ]),
  TagKeys: v.intersect([
    TagKeyListSchema,
    v.pipe(v.any(), v.description('A list of tag keys that you want to remove.')),
  ]),
})

export type UntagResourceRequest = v.InferOutput<typeof UntagResourceRequestSchema>

export const UpdateServiceResponseSchema = v.object({
  Service: v.intersect([
    ServiceSchema,
    v.pipe(
      v.any(),
      v.description(
        'A description of the App Runner service updated by this request. All configuration values in the returned <code>Service</code> structure reflect configuration changes that are being applied by this request.',
      ),
    ),
  ]),
  OperationId: v.intersect([
    UUIDSchema,
    v.pipe(
      v.any(),
      v.description(
        "The unique ID of the asynchronous operation that this request started. You can use it combined with the <a>ListOperations</a> call to track the operation's progress.",
      ),
    ),
  ]),
})

export type UpdateServiceResponse = v.InferOutput<typeof UpdateServiceResponseSchema>

export const UpdateServiceRequestSchema = v.object({
  ServiceArn: v.intersect([
    AppRunnerResourceArnSchema,
    v.pipe(
      v.any(),
      v.description(
        'The Amazon Resource Name (ARN) of the App Runner service that you want to update.',
      ),
    ),
  ]),
  SourceConfiguration: v.optional(
    v.intersect([
      SourceConfigurationSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The source configuration to apply to the App Runner service.</p> <p>You can change the configuration of the code or image repository that the service uses. However, you can't switch from code to image or the other way around. This means that you must provide the same structure member of <code>SourceConfiguration</code> that you originally included when you created the service. Specifically, you can include either <code>CodeRepository</code> or <code>ImageRepository</code>. To update the source configuration, set the values to members of the structure that you include.</p>",
        ),
      ),
    ]),
  ),
  InstanceConfiguration: v.optional(
    v.intersect([
      InstanceConfigurationSchema,
      v.pipe(
        v.any(),
        v.description(
          'The runtime configuration to apply to instances (scaling units) of your service.',
        ),
      ),
    ]),
  ),
  AutoScalingConfigurationArn: v.optional(
    v.intersect([
      AppRunnerResourceArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) of an App Runner automatic scaling configuration resource that you want to associate with the App Runner service.',
        ),
      ),
    ]),
  ),
  HealthCheckConfiguration: v.optional(
    v.intersect([
      HealthCheckConfigurationSchema,
      v.pipe(
        v.any(),
        v.description(
          'The settings for the health check that App Runner performs to monitor the health of the App Runner service.',
        ),
      ),
    ]),
  ),
  NetworkConfiguration: v.optional(
    v.intersect([
      NetworkConfigurationSchema,
      v.pipe(
        v.any(),
        v.description(
          'Configuration settings related to network traffic of the web application that the App Runner service runs.',
        ),
      ),
    ]),
  ),
  ObservabilityConfiguration: v.optional(
    v.intersect([
      ServiceObservabilityConfigurationSchema,
      v.pipe(v.any(), v.description('The observability configuration of your service.')),
    ]),
  ),
})

export type UpdateServiceRequest = v.InferOutput<typeof UpdateServiceRequestSchema>

export const UpdateVpcIngressConnectionResponseSchema = v.object({
  VpcIngressConnection: v.intersect([
    VpcIngressConnectionSchema,
    v.pipe(
      v.any(),
      v.description(
        "A description of the App Runner VPC Ingress Connection resource that's updated by this request.",
      ),
    ),
  ]),
})

export type UpdateVpcIngressConnectionResponse = v.InferOutput<
  typeof UpdateVpcIngressConnectionResponseSchema
>

export const UpdateVpcIngressConnectionRequestSchema = v.object({
  VpcIngressConnectionArn: v.intersect([
    AppRunnerResourceArnSchema,
    v.pipe(
      v.any(),
      v.description(
        'The Amazon Resource Name (Arn) for the App Runner VPC Ingress Connection resource that you want to update.',
      ),
    ),
  ]),
  IngressVpcConfiguration: v.intersect([
    IngressVpcConfigurationSchema,
    v.pipe(
      v.any(),
      v.description(
        'Specifications for the customer’s Amazon VPC and the related Amazon Web Services PrivateLink VPC endpoint that are used to update the VPC Ingress Connection resource.',
      ),
    ),
  ]),
})

export type UpdateVpcIngressConnectionRequest = v.InferOutput<
  typeof UpdateVpcIngressConnectionRequestSchema
>

export const RuntimeEnvironmentSecretsNameSchema = v.pipe(
  v.string(),
  v.minCodePoints(1),
  v.maxCodePoints(2048),
)

export type RuntimeEnvironmentSecretsName = v.InferOutput<
  typeof RuntimeEnvironmentSecretsNameSchema
>

export const RuntimeEnvironmentVariablesKeySchema = v.pipe(
  v.string(),
  v.regex(/.*/),
  v.minCodePoints(1),
  v.maxCodePoints(51200),
)

export type RuntimeEnvironmentVariablesKey = v.InferOutput<
  typeof RuntimeEnvironmentVariablesKeySchema
>

export const XAmzContentSha256ParamsSchema = v.string()
export const XAmzDateParamsSchema = v.string()
export const XAmzAlgorithmParamsSchema = v.string()
export const XAmzCredentialParamsSchema = v.string()
export const XAmzSecurityTokenParamsSchema = v.string()
export const XAmzSignatureParamsSchema = v.string()
export const XAmzSignedHeadersParamsSchema = v.string()

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}

export const postXAmzTargetAppRunnerAssociateCustomDomainHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AppRunner.AssociateCustomDomain'),
  }),
  json: AssociateCustomDomainRequestSchema,
  response: AssociateCustomDomainResponseSchema,
})

export const postXAmzTargetAppRunnerCreateAutoScalingConfigurationHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AppRunner.CreateAutoScalingConfiguration'),
  }),
  json: CreateAutoScalingConfigurationRequestSchema,
  response: CreateAutoScalingConfigurationResponseSchema,
})

export const postXAmzTargetAppRunnerCreateConnectionHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AppRunner.CreateConnection'),
  }),
  json: CreateConnectionRequestSchema,
  response: CreateConnectionResponseSchema,
})

export const postXAmzTargetAppRunnerCreateObservabilityConfigurationHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AppRunner.CreateObservabilityConfiguration'),
  }),
  json: CreateObservabilityConfigurationRequestSchema,
  response: CreateObservabilityConfigurationResponseSchema,
})

export const postXAmzTargetAppRunnerCreateServiceHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AppRunner.CreateService'),
  }),
  json: CreateServiceRequestSchema,
  response: CreateServiceResponseSchema,
})

export const postXAmzTargetAppRunnerCreateVpcConnectorHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AppRunner.CreateVpcConnector'),
  }),
  json: CreateVpcConnectorRequestSchema,
  response: CreateVpcConnectorResponseSchema,
})

export const postXAmzTargetAppRunnerCreateVpcIngressConnectionHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AppRunner.CreateVpcIngressConnection'),
  }),
  json: CreateVpcIngressConnectionRequestSchema,
  response: CreateVpcIngressConnectionResponseSchema,
})

export const postXAmzTargetAppRunnerDeleteAutoScalingConfigurationHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AppRunner.DeleteAutoScalingConfiguration'),
  }),
  json: DeleteAutoScalingConfigurationRequestSchema,
  response: DeleteAutoScalingConfigurationResponseSchema,
})

export const postXAmzTargetAppRunnerDeleteConnectionHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AppRunner.DeleteConnection'),
  }),
  json: DeleteConnectionRequestSchema,
  response: DeleteConnectionResponseSchema,
})

export const postXAmzTargetAppRunnerDeleteObservabilityConfigurationHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AppRunner.DeleteObservabilityConfiguration'),
  }),
  json: DeleteObservabilityConfigurationRequestSchema,
  response: DeleteObservabilityConfigurationResponseSchema,
})

export const postXAmzTargetAppRunnerDeleteServiceHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AppRunner.DeleteService'),
  }),
  json: DeleteServiceRequestSchema,
  response: DeleteServiceResponseSchema,
})

export const postXAmzTargetAppRunnerDeleteVpcConnectorHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AppRunner.DeleteVpcConnector'),
  }),
  json: DeleteVpcConnectorRequestSchema,
  response: DeleteVpcConnectorResponseSchema,
})

export const postXAmzTargetAppRunnerDeleteVpcIngressConnectionHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AppRunner.DeleteVpcIngressConnection'),
  }),
  json: DeleteVpcIngressConnectionRequestSchema,
  response: DeleteVpcIngressConnectionResponseSchema,
})

export const postXAmzTargetAppRunnerDescribeAutoScalingConfigurationHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AppRunner.DescribeAutoScalingConfiguration'),
  }),
  json: DescribeAutoScalingConfigurationRequestSchema,
  response: DescribeAutoScalingConfigurationResponseSchema,
})

export const postXAmzTargetAppRunnerDescribeCustomDomainsHandler = defineHandler({
  query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AppRunner.DescribeCustomDomains'),
  }),
  json: DescribeCustomDomainsRequestSchema,
  response: DescribeCustomDomainsResponseSchema,
})

export const postXAmzTargetAppRunnerDescribeObservabilityConfigurationHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AppRunner.DescribeObservabilityConfiguration'),
  }),
  json: DescribeObservabilityConfigurationRequestSchema,
  response: DescribeObservabilityConfigurationResponseSchema,
})

export const postXAmzTargetAppRunnerDescribeServiceHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AppRunner.DescribeService'),
  }),
  json: DescribeServiceRequestSchema,
  response: DescribeServiceResponseSchema,
})

export const postXAmzTargetAppRunnerDescribeVpcConnectorHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AppRunner.DescribeVpcConnector'),
  }),
  json: DescribeVpcConnectorRequestSchema,
  response: DescribeVpcConnectorResponseSchema,
})

export const postXAmzTargetAppRunnerDescribeVpcIngressConnectionHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AppRunner.DescribeVpcIngressConnection'),
  }),
  json: DescribeVpcIngressConnectionRequestSchema,
  response: DescribeVpcIngressConnectionResponseSchema,
})

export const postXAmzTargetAppRunnerDisassociateCustomDomainHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AppRunner.DisassociateCustomDomain'),
  }),
  json: DisassociateCustomDomainRequestSchema,
  response: DisassociateCustomDomainResponseSchema,
})

export const postXAmzTargetAppRunnerListAutoScalingConfigurationsHandler = defineHandler({
  query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AppRunner.ListAutoScalingConfigurations'),
  }),
  json: ListAutoScalingConfigurationsRequestSchema,
  response: ListAutoScalingConfigurationsResponseSchema,
})

export const postXAmzTargetAppRunnerListConnectionsHandler = defineHandler({
  query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AppRunner.ListConnections'),
  }),
  json: ListConnectionsRequestSchema,
  response: ListConnectionsResponseSchema,
})

export const postXAmzTargetAppRunnerListObservabilityConfigurationsHandler = defineHandler({
  query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AppRunner.ListObservabilityConfigurations'),
  }),
  json: ListObservabilityConfigurationsRequestSchema,
  response: ListObservabilityConfigurationsResponseSchema,
})

export const postXAmzTargetAppRunnerListOperationsHandler = defineHandler({
  query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AppRunner.ListOperations'),
  }),
  json: ListOperationsRequestSchema,
  response: ListOperationsResponseSchema,
})

export const postXAmzTargetAppRunnerListServicesHandler = defineHandler({
  query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AppRunner.ListServices'),
  }),
  json: ListServicesRequestSchema,
  response: ListServicesResponseSchema,
})

export const postXAmzTargetAppRunnerListTagsForResourceHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AppRunner.ListTagsForResource'),
  }),
  json: ListTagsForResourceRequestSchema,
  response: ListTagsForResourceResponseSchema,
})

export const postXAmzTargetAppRunnerListVpcConnectorsHandler = defineHandler({
  query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AppRunner.ListVpcConnectors'),
  }),
  json: ListVpcConnectorsRequestSchema,
  response: ListVpcConnectorsResponseSchema,
})

export const postXAmzTargetAppRunnerListVpcIngressConnectionsHandler = defineHandler({
  query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AppRunner.ListVpcIngressConnections'),
  }),
  json: ListVpcIngressConnectionsRequestSchema,
  response: ListVpcIngressConnectionsResponseSchema,
})

export const postXAmzTargetAppRunnerPauseServiceHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AppRunner.PauseService'),
  }),
  json: PauseServiceRequestSchema,
  response: PauseServiceResponseSchema,
})

export const postXAmzTargetAppRunnerResumeServiceHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AppRunner.ResumeService'),
  }),
  json: ResumeServiceRequestSchema,
  response: ResumeServiceResponseSchema,
})

export const postXAmzTargetAppRunnerStartDeploymentHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AppRunner.StartDeployment'),
  }),
  json: StartDeploymentRequestSchema,
  response: StartDeploymentResponseSchema,
})

export const postXAmzTargetAppRunnerTagResourceHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AppRunner.TagResource'),
  }),
  json: TagResourceRequestSchema,
  response: TagResourceResponseSchema,
})

export const postXAmzTargetAppRunnerUntagResourceHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AppRunner.UntagResource'),
  }),
  json: UntagResourceRequestSchema,
  response: UntagResourceResponseSchema,
})

export const postXAmzTargetAppRunnerUpdateServiceHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AppRunner.UpdateService'),
  }),
  json: UpdateServiceRequestSchema,
  response: UpdateServiceResponseSchema,
})

export const postXAmzTargetAppRunnerUpdateVpcIngressConnectionHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AppRunner.UpdateVpcIngressConnection'),
  }),
  json: UpdateVpcIngressConnectionRequestSchema,
  response: UpdateVpcIngressConnectionResponseSchema,
})
