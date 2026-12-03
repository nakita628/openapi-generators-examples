import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const StringSchema = z.string().regex(/.*/).min(0).max(51200)

export type String = z.infer<typeof StringSchema>

export const AppRunnerResourceArnSchema = z
  .string()
  .regex(/arn:aws(-[\w]+)*:[a-z0-9-\\.]{0,63}:[a-z0-9-\\.]{0,63}:[0-9]{12}:(\w|\/|-){1,1011}/)
  .min(1)
  .max(1011)

export type AppRunnerResourceArn = z.infer<typeof AppRunnerResourceArnSchema>

export const DomainNameSchema = z
  .string()
  .regex(/[A-Za-z0-9*.-]{1,255}/)
  .min(1)
  .max(255)

export type DomainName = z.infer<typeof DomainNameSchema>

export const NullableBooleanSchema = z.boolean()

export type NullableBoolean = z.infer<typeof NullableBooleanSchema>

export const CertificateValidationRecordStatusSchema = z.enum([
  'PENDING_VALIDATION',
  'SUCCESS',
  'FAILED',
])

export type CertificateValidationRecordStatus = z.infer<
  typeof CertificateValidationRecordStatusSchema
>

export const CertificateValidationRecordSchema = z
  .object({
    Name: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The certificate CNAME record name.' }),
      )
      .exactOptional(),
    Type: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The record type, always <code>CNAME</code>.' }),
      )
      .exactOptional(),
    Value: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The certificate CNAME record value.' }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        CertificateValidationRecordStatusSchema,
        z
          .any()
          .meta({
            description:
              'The current state of the certificate CNAME record validation. It should change to <code>SUCCESS</code> after App Runner completes validation with your DNS.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Describes a certificate CNAME record to add to your DNS. For more information, see <a href="https://docs.aws.amazon.com/apprunner/latest/api/API_AssociateCustomDomain.html">AssociateCustomDomain</a>.',
  })

export type CertificateValidationRecord = z.infer<typeof CertificateValidationRecordSchema>

export const CertificateValidationRecordListSchema = z.array(CertificateValidationRecordSchema)

export type CertificateValidationRecordList = z.infer<typeof CertificateValidationRecordListSchema>

export const CustomDomainAssociationStatusSchema = z.enum([
  'CREATING',
  'CREATE_FAILED',
  'ACTIVE',
  'DELETING',
  'DELETE_FAILED',
  'PENDING_CERTIFICATE_DNS_VALIDATION',
  'BINDING_CERTIFICATE',
])

export type CustomDomainAssociationStatus = z.infer<typeof CustomDomainAssociationStatusSchema>

export const CustomDomainSchema = z
  .object({
    DomainName: z.intersection(
      DomainNameSchema,
      z
        .any()
        .meta({
          description:
            'An associated custom domain endpoint. It can be a root domain (for example, <code>example.com</code>), a subdomain (for example, <code>login.example.com</code> or <code>admin.login.example.com</code>), or a wildcard (for example, <code>*.example.com</code>).',
        }),
    ),
    EnableWWWSubdomain: z.intersection(
      NullableBooleanSchema,
      z
        .any()
        .meta({
          description:
            'When <code>true</code>, the subdomain <code>www.<i>DomainName</i> </code> is associated with the App Runner service in addition to the base domain.',
        }),
    ),
    CertificateValidationRecords: z
      .intersection(
        CertificateValidationRecordListSchema,
        z
          .any()
          .meta({
            description: "A list of certificate CNAME records that's used for this domain name.",
          }),
      )
      .exactOptional(),
    Status: z.intersection(
      CustomDomainAssociationStatusSchema,
      z.any().meta({ description: 'The current state of the domain name association.' }),
    ),
  })
  .meta({ description: "Describes a custom domain that's associated with an App Runner service." })

export type CustomDomain = z.infer<typeof CustomDomainSchema>

export const VpcDNSTargetSchema = z
  .object({
    VpcIngressConnectionArn: z
      .intersection(
        AppRunnerResourceArnSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the VPC Ingress Connection that is associated with your service.',
          }),
      )
      .exactOptional(),
    VpcId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The ID of the Amazon VPC that is associated with the custom domain name of the target DNS.',
          }),
      )
      .exactOptional(),
    DomainName: z
      .intersection(
        DomainNameSchema,
        z
          .any()
          .meta({
            description:
              'The domain name of your target DNS that is associated with the Amazon VPC.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'DNS Target record for a custom domain of this Amazon VPC.' })

export type VpcDNSTarget = z.infer<typeof VpcDNSTargetSchema>

export const VpcDNSTargetListSchema = z.array(VpcDNSTargetSchema)

export type VpcDNSTargetList = z.infer<typeof VpcDNSTargetListSchema>

export const AssociateCustomDomainResponseSchema = z.object({
  DNSTarget: z.intersection(
    StringSchema,
    z
      .any()
      .meta({
        description:
          'The App Runner subdomain of the App Runner service. The custom domain name is mapped to this target name.',
      }),
  ),
  ServiceArn: z.intersection(
    AppRunnerResourceArnSchema,
    z
      .any()
      .meta({
        description:
          'The Amazon Resource Name (ARN) of the App Runner service with which a custom domain name is associated.',
      }),
  ),
  CustomDomain: z.intersection(
    CustomDomainSchema,
    z.any().meta({ description: "A description of the domain name that's being associated." }),
  ),
  VpcDNSTargets: z.intersection(
    VpcDNSTargetListSchema,
    z.any().meta({ description: 'DNS Target records for the custom domains of this Amazon VPC. ' }),
  ),
})

export type AssociateCustomDomainResponse = z.infer<typeof AssociateCustomDomainResponseSchema>

export const AssociateCustomDomainRequestSchema = z.object({
  ServiceArn: z.intersection(
    AppRunnerResourceArnSchema,
    z
      .any()
      .meta({
        description:
          'The Amazon Resource Name (ARN) of the App Runner service that you want to associate a custom domain name with.',
      }),
  ),
  DomainName: z.intersection(
    DomainNameSchema,
    z
      .any()
      .meta({
        description:
          'A custom domain endpoint to associate. Specify a root domain (for example, <code>example.com</code>), a subdomain (for example, <code>login.example.com</code> or <code>admin.login.example.com</code>), or a wildcard (for example, <code>*.example.com</code>).',
      }),
  ),
  EnableWWWSubdomain: z
    .intersection(
      NullableBooleanSchema,
      z
        .any()
        .meta({
          description:
            '<p>Set to <code>true</code> to associate the subdomain <code>www.<i>DomainName</i> </code> with the App Runner service in addition to the base domain.</p> <p>Default: <code>true</code> </p>',
        }),
    )
    .exactOptional(),
})

export type AssociateCustomDomainRequest = z.infer<typeof AssociateCustomDomainRequestSchema>

export const InvalidRequestExceptionSchema = z.any()

export type InvalidRequestException = z.infer<typeof InvalidRequestExceptionSchema>

export const InternalServiceErrorExceptionSchema = z.any()

export type InternalServiceErrorException = z.infer<typeof InternalServiceErrorExceptionSchema>

export const InvalidStateExceptionSchema = z.any()

export type InvalidStateException = z.infer<typeof InvalidStateExceptionSchema>

export const AutoScalingConfigurationNameSchema = z
  .string()
  .regex(/[A-Za-z0-9][A-Za-z0-9\-_]{3,31}/)
  .min(4)
  .max(32)

export type AutoScalingConfigurationName = z.infer<typeof AutoScalingConfigurationNameSchema>

export const IntegerSchema = z.int()

export type Integer = z.infer<typeof IntegerSchema>

export const BooleanSchema = z.boolean()

export type Boolean = z.infer<typeof BooleanSchema>

export const AutoScalingConfigurationStatusSchema = z.enum(['ACTIVE', 'INACTIVE'])

export type AutoScalingConfigurationStatus = z.infer<typeof AutoScalingConfigurationStatusSchema>

export const TimestampSchema = z.iso.datetime({ offset: true })

export type Timestamp = z.infer<typeof TimestampSchema>

export const AutoScalingConfigurationSchema = z
  .object({
    AutoScalingConfigurationArn: z
      .intersection(
        AppRunnerResourceArnSchema,
        z
          .any()
          .meta({
            description: 'The Amazon Resource Name (ARN) of this auto scaling configuration.',
          }),
      )
      .exactOptional(),
    AutoScalingConfigurationName: z
      .intersection(
        AutoScalingConfigurationNameSchema,
        z
          .any()
          .meta({
            description:
              'The customer-provided auto scaling configuration name. It can be used in multiple revisions of a configuration.',
          }),
      )
      .exactOptional(),
    AutoScalingConfigurationRevision: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              'The revision of this auto scaling configuration. It\'s unique among all the active configurations (<code>"Status": "ACTIVE"</code>) that share the same <code>AutoScalingConfigurationName</code>.',
          }),
      )
      .exactOptional(),
    Latest: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              "It's set to <code>true</code> for the configuration with the highest <code>Revision</code> among all configurations that share the same <code>AutoScalingConfigurationName</code>. It's set to <code>false</code> otherwise.",
          }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        AutoScalingConfigurationStatusSchema,
        z
          .any()
          .meta({
            description:
              "The current state of the auto scaling configuration. If the status of a configuration revision is <code>INACTIVE</code>, it was deleted and can't be used. Inactive configuration revisions are permanently removed some time after they are deleted.",
          }),
      )
      .exactOptional(),
    MaxConcurrency: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              'The maximum number of concurrent requests that an instance processes. If the number of concurrent requests exceeds this limit, App Runner scales the service up.',
          }),
      )
      .exactOptional(),
    MinSize: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              '<p>The minimum number of instances that App Runner provisions for a service. The service always has at least <code>MinSize</code> provisioned instances. Some of them actively serve traffic. The rest of them (provisioned and inactive instances) are a cost-effective compute capacity reserve and are ready to be quickly activated. You pay for memory usage of all the provisioned instances. You pay for CPU usage of only the active subset.</p> <p>App Runner temporarily doubles the number of provisioned instances during deployments, to maintain the same capacity for both old and new code.</p>',
          }),
      )
      .exactOptional(),
    MaxSize: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              'The maximum number of instances that a service scales up to. At most <code>MaxSize</code> instances actively serve traffic for your service.',
          }),
      )
      .exactOptional(),
    CreatedAt: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              "The time when the auto scaling configuration was created. It's in Unix time stamp format.",
          }),
      )
      .exactOptional(),
    DeletedAt: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              "The time when the auto scaling configuration was deleted. It's in Unix time stamp format.",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Describes an App Runner automatic scaling configuration resource.</p> <p>A higher <code>MinSize</code> increases the spread of your App Runner service over more Availability Zones in the Amazon Web Services Region. The tradeoff is a higher minimal cost.</p> <p>A lower <code>MaxSize</code> controls your cost. The tradeoff is lower responsiveness during peak demand.</p> <p>Multiple revisions of a configuration might have the same <code>AutoScalingConfigurationName</code> and different <code>AutoScalingConfigurationRevision</code> values.</p>',
  })

export type AutoScalingConfiguration = z.infer<typeof AutoScalingConfigurationSchema>

export const CreateAutoScalingConfigurationResponseSchema = z.object({
  AutoScalingConfiguration: z.intersection(
    AutoScalingConfigurationSchema,
    z
      .any()
      .meta({
        description:
          "A description of the App Runner auto scaling configuration that's created by this request.",
      }),
  ),
})

export type CreateAutoScalingConfigurationResponse = z.infer<
  typeof CreateAutoScalingConfigurationResponseSchema
>

export const ASConfigMaxConcurrencySchema = z.int().min(1).max(200)

export type ASConfigMaxConcurrency = z.infer<typeof ASConfigMaxConcurrencySchema>

export const ASConfigMinSizeSchema = z.int().min(1).max(25)

export type ASConfigMinSize = z.infer<typeof ASConfigMinSizeSchema>

export const ASConfigMaxSizeSchema = z.int().min(1)

export type ASConfigMaxSize = z.infer<typeof ASConfigMaxSizeSchema>

export const TagKeySchema = z
  .string()
  .regex(/^(?!aws:).+/)
  .min(1)
  .max(128)

export type TagKey = z.infer<typeof TagKeySchema>

export const TagValueSchema = z.string().regex(/.*/).min(0).max(256)

export type TagValue = z.infer<typeof TagValueSchema>

export const TagSchema = z
  .object({
    Key: z
      .intersection(TagKeySchema, z.any().meta({ description: 'The key of the tag.' }))
      .exactOptional(),
    Value: z
      .intersection(TagValueSchema, z.any().meta({ description: 'The value of the tag.' }))
      .exactOptional(),
  })
  .meta({
    description:
      'Describes a tag that is applied to an App Runner resource. A tag is a metadata item consisting of a key-value pair.',
  })

export type Tag = z.infer<typeof TagSchema>

export const TagListSchema = z.array(TagSchema)

export type TagList = z.infer<typeof TagListSchema>

export const CreateAutoScalingConfigurationRequestSchema = z.object({
  AutoScalingConfigurationName: z.intersection(
    AutoScalingConfigurationNameSchema,
    z
      .any()
      .meta({
        description:
          "<p>A name for the auto scaling configuration. When you use it for the first time in an Amazon Web Services Region, App Runner creates revision number <code>1</code> of this name. When you use the same name in subsequent calls, App Runner creates incremental revisions of the configuration.</p> <note> <p>The name <code>DefaultConfiguration</code> is reserved (it's the configuration that App Runner uses if you don't provide a custome one). You can't use it to create a new auto scaling configuration, and you can't create a revision of it.</p> <p>When you want to use your own auto scaling configuration for your App Runner service, <i>create a configuration with a different name</i>, and then provide it when you create or update your service.</p> </note>",
      }),
  ),
  MaxConcurrency: z
    .intersection(
      ASConfigMaxConcurrencySchema,
      z
        .any()
        .meta({
          description:
            '<p>The maximum number of concurrent requests that you want an instance to process. If the number of concurrent requests exceeds this limit, App Runner scales up your service.</p> <p>Default: <code>100</code> </p>',
        }),
    )
    .exactOptional(),
  MinSize: z
    .intersection(
      ASConfigMinSizeSchema,
      z
        .any()
        .meta({
          description:
            '<p>The minimum number of instances that App Runner provisions for your service. The service always has at least <code>MinSize</code> provisioned instances. Some of them actively serve traffic. The rest of them (provisioned and inactive instances) are a cost-effective compute capacity reserve and are ready to be quickly activated. You pay for memory usage of all the provisioned instances. You pay for CPU usage of only the active subset.</p> <p>App Runner temporarily doubles the number of provisioned instances during deployments, to maintain the same capacity for both old and new code.</p> <p>Default: <code>1</code> </p>',
        }),
    )
    .exactOptional(),
  MaxSize: z
    .intersection(
      ASConfigMaxSizeSchema,
      z
        .any()
        .meta({
          description:
            '<p>The maximum number of instances that your service scales up to. At most <code>MaxSize</code> instances actively serve traffic for your service.</p> <p>Default: <code>25</code> </p>',
        }),
    )
    .exactOptional(),
  Tags: z
    .intersection(
      TagListSchema,
      z
        .any()
        .meta({
          description:
            'A list of metadata items that you can associate with your auto scaling configuration resource. A tag is a key-value pair.',
        }),
    )
    .exactOptional(),
})

export type CreateAutoScalingConfigurationRequest = z.infer<
  typeof CreateAutoScalingConfigurationRequestSchema
>

export const ServiceQuotaExceededExceptionSchema = z.any()

export type ServiceQuotaExceededException = z.infer<typeof ServiceQuotaExceededExceptionSchema>

export const ConnectionNameSchema = z
  .string()
  .regex(/[A-Za-z0-9][A-Za-z0-9\-_]{3,31}/)
  .min(4)
  .max(32)

export type ConnectionName = z.infer<typeof ConnectionNameSchema>

export const ProviderTypeSchema = z.literal('GITHUB')

export type ProviderType = z.infer<typeof ProviderTypeSchema>

export const ConnectionStatusSchema = z.enum(['PENDING_HANDSHAKE', 'AVAILABLE', 'ERROR', 'DELETED'])

export type ConnectionStatus = z.infer<typeof ConnectionStatusSchema>

export const ConnectionSchema = z
  .object({
    ConnectionName: z
      .intersection(
        ConnectionNameSchema,
        z.any().meta({ description: 'The customer-provided connection name.' }),
      )
      .exactOptional(),
    ConnectionArn: z
      .intersection(
        AppRunnerResourceArnSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of this connection.' }),
      )
      .exactOptional(),
    ProviderType: z
      .intersection(
        ProviderTypeSchema,
        z.any().meta({ description: 'The source repository provider.' }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        ConnectionStatusSchema,
        z
          .any()
          .meta({
            description:
              'The current state of the App Runner connection. When the state is <code>AVAILABLE</code>, you can use the connection to create an App Runner service.',
          }),
      )
      .exactOptional(),
    CreatedAt: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description: 'The App Runner connection creation time, expressed as a Unix time stamp.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes an App Runner connection resource.' })

export type Connection = z.infer<typeof ConnectionSchema>

export const CreateConnectionResponseSchema = z.object({
  Connection: z.intersection(
    ConnectionSchema,
    z
      .any()
      .meta({
        description: "A description of the App Runner connection that's created by this request.",
      }),
  ),
})

export type CreateConnectionResponse = z.infer<typeof CreateConnectionResponseSchema>

export const CreateConnectionRequestSchema = z.object({
  ConnectionName: z.intersection(
    ConnectionNameSchema,
    z
      .any()
      .meta({
        description:
          'A name for the new connection. It must be unique across all App Runner connections for the Amazon Web Services account in the Amazon Web Services Region.',
      }),
  ),
  ProviderType: z.intersection(
    ProviderTypeSchema,
    z.any().meta({ description: 'The source repository provider.' }),
  ),
  Tags: z
    .intersection(
      TagListSchema,
      z
        .any()
        .meta({
          description:
            'A list of metadata items that you can associate with your connection resource. A tag is a key-value pair.',
        }),
    )
    .exactOptional(),
})

export type CreateConnectionRequest = z.infer<typeof CreateConnectionRequestSchema>

export const ObservabilityConfigurationNameSchema = z
  .string()
  .regex(/[A-Za-z0-9][A-Za-z0-9\-_]{3,31}/)
  .min(4)
  .max(32)

export type ObservabilityConfigurationName = z.infer<typeof ObservabilityConfigurationNameSchema>

export const TracingVendorSchema = z.literal('AWSXRAY')

export type TracingVendor = z.infer<typeof TracingVendorSchema>

export const TraceConfigurationSchema = z
  .object({
    Vendor: z.intersection(
      TracingVendorSchema,
      z
        .any()
        .meta({
          description: 'The implementation provider chosen for tracing App Runner services.',
        }),
    ),
  })
  .meta({
    description:
      'Describes the configuration of the tracing feature within an App Runner observability configuration.',
  })

export type TraceConfiguration = z.infer<typeof TraceConfigurationSchema>

export const ObservabilityConfigurationStatusSchema = z.enum(['ACTIVE', 'INACTIVE'])

export type ObservabilityConfigurationStatus = z.infer<
  typeof ObservabilityConfigurationStatusSchema
>

export const ObservabilityConfigurationSchema = z
  .object({
    ObservabilityConfigurationArn: z
      .intersection(
        AppRunnerResourceArnSchema,
        z
          .any()
          .meta({
            description: 'The Amazon Resource Name (ARN) of this observability configuration.',
          }),
      )
      .exactOptional(),
    ObservabilityConfigurationName: z
      .intersection(
        ObservabilityConfigurationNameSchema,
        z
          .any()
          .meta({
            description:
              'The customer-provided observability configuration name. It can be used in multiple revisions of a configuration.',
          }),
      )
      .exactOptional(),
    TraceConfiguration: z
      .intersection(
        TraceConfigurationSchema,
        z
          .any()
          .meta({
            description:
              "The configuration of the tracing feature within this observability configuration. If not specified, tracing isn't enabled.",
          }),
      )
      .exactOptional(),
    ObservabilityConfigurationRevision: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              'The revision of this observability configuration. It\'s unique among all the active configurations (<code>"Status": "ACTIVE"</code>) that share the same <code>ObservabilityConfigurationName</code>.',
          }),
      )
      .exactOptional(),
    Latest: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              "It's set to <code>true</code> for the configuration with the highest <code>Revision</code> among all configurations that share the same <code>ObservabilityConfigurationName</code>. It's set to <code>false</code> otherwise.",
          }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        ObservabilityConfigurationStatusSchema,
        z
          .any()
          .meta({
            description:
              "The current state of the observability configuration. If the status of a configuration revision is <code>INACTIVE</code>, it was deleted and can't be used. Inactive configuration revisions are permanently removed some time after they are deleted.",
          }),
      )
      .exactOptional(),
    CreatedAt: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              "The time when the observability configuration was created. It's in Unix time stamp format.",
          }),
      )
      .exactOptional(),
    DeletedAt: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              "The time when the observability configuration was deleted. It's in Unix time stamp format.",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      "<p>Describes an App Runner observability configuration resource. Multiple revisions of a configuration have the same <code>ObservabilityConfigurationName</code> and different <code>ObservabilityConfigurationRevision</code> values.</p> <p>The resource is designed to configure multiple features (currently one feature, tracing). This type contains optional members that describe the configuration of these features (currently one member, <code>TraceConfiguration</code>). If a feature member isn't specified, the feature isn't enabled.</p>",
  })

export type ObservabilityConfiguration = z.infer<typeof ObservabilityConfigurationSchema>

export const CreateObservabilityConfigurationResponseSchema = z.object({
  ObservabilityConfiguration: z.intersection(
    ObservabilityConfigurationSchema,
    z
      .any()
      .meta({
        description:
          "A description of the App Runner observability configuration that's created by this request.",
      }),
  ),
})

export type CreateObservabilityConfigurationResponse = z.infer<
  typeof CreateObservabilityConfigurationResponseSchema
>

export const CreateObservabilityConfigurationRequestSchema = z.object({
  ObservabilityConfigurationName: z.intersection(
    ObservabilityConfigurationNameSchema,
    z
      .any()
      .meta({
        description:
          "<p>A name for the observability configuration. When you use it for the first time in an Amazon Web Services Region, App Runner creates revision number <code>1</code> of this name. When you use the same name in subsequent calls, App Runner creates incremental revisions of the configuration.</p> <note> <p>The name <code>DefaultConfiguration</code> is reserved. You can't use it to create a new observability configuration, and you can't create a revision of it.</p> <p>When you want to use your own observability configuration for your App Runner service, <i>create a configuration with a different name</i>, and then provide it when you create or update your service.</p> </note>",
      }),
  ),
  TraceConfiguration: z
    .intersection(
      TraceConfigurationSchema,
      z
        .any()
        .meta({
          description:
            "The configuration of the tracing feature within this observability configuration. If you don't specify it, App Runner doesn't enable tracing.",
        }),
    )
    .exactOptional(),
  Tags: z
    .intersection(
      TagListSchema,
      z
        .any()
        .meta({
          description:
            'A list of metadata items that you can associate with your observability configuration resource. A tag is a key-value pair.',
        }),
    )
    .exactOptional(),
})

export type CreateObservabilityConfigurationRequest = z.infer<
  typeof CreateObservabilityConfigurationRequestSchema
>

export const ServiceNameSchema = z
  .string()
  .regex(/[A-Za-z0-9][A-Za-z0-9-_]{3,39}/)
  .min(4)
  .max(40)

export type ServiceName = z.infer<typeof ServiceNameSchema>

export const ServiceIdSchema = z
  .string()
  .regex(/[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-5][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}/)
  .length(32)

export type ServiceId = z.infer<typeof ServiceIdSchema>

export const ServiceStatusSchema = z.enum([
  'CREATE_FAILED',
  'RUNNING',
  'DELETED',
  'DELETE_FAILED',
  'PAUSED',
  'OPERATION_IN_PROGRESS',
])

export type ServiceStatus = z.infer<typeof ServiceStatusSchema>

export const SourceCodeVersionTypeSchema = z.literal('BRANCH')

export type SourceCodeVersionType = z.infer<typeof SourceCodeVersionTypeSchema>

export const SourceCodeVersionSchema = z
  .object({
    Type: z.intersection(
      SourceCodeVersionTypeSchema,
      z
        .any()
        .meta({
          description:
            '<p>The type of version identifier.</p> <p>For a git-based repository, branches represent versions.</p>',
        }),
    ),
    Value: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>A source code version.</p> <p>For a git-based repository, a branch name maps to a specific version. App Runner uses the most recent commit to the branch.</p>',
        }),
    ),
  })
  .meta({
    description:
      'Identifies a version of code that App Runner refers to within a source code repository.',
  })

export type SourceCodeVersion = z.infer<typeof SourceCodeVersionSchema>

export const ConfigurationSourceSchema = z.enum(['REPOSITORY', 'API'])

export type ConfigurationSource = z.infer<typeof ConfigurationSourceSchema>

export const RuntimeSchema = z.enum([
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

export type Runtime = z.infer<typeof RuntimeSchema>

export const BuildCommandSchema = z.string().regex(/[^\x0a\x0d]+/)

export type BuildCommand = z.infer<typeof BuildCommandSchema>

export const StartCommandSchema = z.string().regex(/[^\x0a\x0d]+/)

export type StartCommand = z.infer<typeof StartCommandSchema>

export const RuntimeEnvironmentVariablesValueSchema = z.string().regex(/.*/).min(0).max(51200)

export type RuntimeEnvironmentVariablesValue = z.infer<
  typeof RuntimeEnvironmentVariablesValueSchema
>

export const RuntimeEnvironmentVariablesSchema = z.record(
  z.string(),
  RuntimeEnvironmentVariablesValueSchema,
)

export type RuntimeEnvironmentVariables = z.infer<typeof RuntimeEnvironmentVariablesSchema>

export const RuntimeEnvironmentSecretsValueSchema = z.string().min(1).max(2048)

export type RuntimeEnvironmentSecretsValue = z.infer<typeof RuntimeEnvironmentSecretsValueSchema>

export const RuntimeEnvironmentSecretsSchema = z.record(
  z.string(),
  RuntimeEnvironmentSecretsValueSchema,
)

export type RuntimeEnvironmentSecrets = z.infer<typeof RuntimeEnvironmentSecretsSchema>

export const CodeConfigurationValuesSchema = z
  .object({
    Runtime: z.intersection(
      RuntimeSchema,
      z
        .any()
        .meta({
          description:
            'A runtime environment type for building and running an App Runner service. It represents a programming language runtime.',
        }),
    ),
    BuildCommand: z
      .intersection(
        BuildCommandSchema,
        z.any().meta({ description: 'The command App Runner runs to build your application.' }),
      )
      .exactOptional(),
    StartCommand: z
      .intersection(
        StartCommandSchema,
        z.any().meta({ description: 'The command App Runner runs to start your application.' }),
      )
      .exactOptional(),
    Port: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The port that your application listens to in the container.</p> <p>Default: <code>8080</code> </p>',
          }),
      )
      .exactOptional(),
    RuntimeEnvironmentVariables: z
      .intersection(
        RuntimeEnvironmentVariablesSchema,
        z
          .any()
          .meta({
            description:
              'The environment variables that are available to your running App Runner service. An array of key-value pairs.',
          }),
      )
      .exactOptional(),
    RuntimeEnvironmentSecrets: z
      .intersection(
        RuntimeEnvironmentSecretsSchema,
        z
          .any()
          .meta({
            description:
              "<p>An array of key-value pairs representing the secrets and parameters that get referenced to your service as an environment variable. The supported values are either the full Amazon Resource Name (ARN) of the Secrets Manager secret or the full ARN of the parameter in the Amazon Web Services Systems Manager Parameter Store.</p> <note> <ul> <li> <p> If the Amazon Web Services Systems Manager Parameter Store parameter exists in the same Amazon Web Services Region as the service that you're launching, you can use either the full ARN or name of the secret. If the parameter exists in a different Region, then the full ARN must be specified. </p> </li> <li> <p> Currently, cross account referencing of Amazon Web Services Systems Manager Parameter Store parameter is not supported. </p> </li> </ul> </note>",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      "Describes the basic configuration needed for building and running an App Runner service. This type doesn't support the full set of possible configuration options. Fur full configuration capabilities, use a <code>apprunner.yaml</code> file in the source code repository.",
  })

export type CodeConfigurationValues = z.infer<typeof CodeConfigurationValuesSchema>

export const CodeConfigurationSchema = z
  .object({
    ConfigurationSource: z.intersection(
      ConfigurationSourceSchema,
      z
        .any()
        .meta({
          description:
            '<p>The source of the App Runner configuration. Values are interpreted as follows:</p> <ul> <li> <p> <code>REPOSITORY</code> – App Runner reads configuration values from the <code>apprunner.yaml</code> file in the source code repository and ignores <code>CodeConfigurationValues</code>.</p> </li> <li> <p> <code>API</code> – App Runner uses configuration values provided in <code>CodeConfigurationValues</code> and ignores the <code>apprunner.yaml</code> file in the source code repository.</p> </li> </ul>',
        }),
    ),
    CodeConfigurationValues: z
      .intersection(
        CodeConfigurationValuesSchema,
        z
          .any()
          .meta({
            description:
              'The basic configuration for building and running the App Runner service. Use it to quickly launch an App Runner service without providing a <code>apprunner.yaml</code> file in the source code repository (or ignoring the file if it exists).',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Describes the configuration that App Runner uses to build and run an App Runner service from a source code repository.',
  })

export type CodeConfiguration = z.infer<typeof CodeConfigurationSchema>

export const CodeRepositorySchema = z
  .object({
    RepositoryUrl: z.intersection(
      StringSchema,
      z
        .any()
        .meta({ description: 'The location of the repository that contains the source code.' }),
    ),
    SourceCodeVersion: z.intersection(
      SourceCodeVersionSchema,
      z
        .any()
        .meta({
          description: 'The version that should be used within the source code repository.',
        }),
    ),
    CodeConfiguration: z
      .intersection(
        CodeConfigurationSchema,
        z
          .any()
          .meta({
            description:
              '<p>Configuration for building and running the service from a source code repository.</p> <note> <p> <code>CodeConfiguration</code> is required only for <code>CreateService</code> request.</p> </note>',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes a source code repository.' })

export type CodeRepository = z.infer<typeof CodeRepositorySchema>

export const ImageIdentifierSchema = z
  .string()
  .regex(
    /([0-9]{12}.dkr.ecr.[a-z\-]+-[0-9]{1}.amazonaws.com\/((?:[a-z0-9]+(?:[._-][a-z0-9]+)*\/)*[a-z0-9]+(?:[._-][a-z0-9]+)*)(:([\w\d+\-=._:\/@])+|@([\w\d\:]+))?)|(^public\.ecr\.aws\/.+\/((?:[a-z0-9]+(?:[._-][a-z0-9]+)*\/)*[a-z0-9]+(?:[._-][a-z0-9]+)*)(:([\w\d+\-=._:\/@])+|@([\w\d\:]+))?)/,
  )
  .min(1)
  .max(1024)

export type ImageIdentifier = z.infer<typeof ImageIdentifierSchema>

export const ImageConfigurationSchema = z
  .object({
    RuntimeEnvironmentVariables: z
      .intersection(
        RuntimeEnvironmentVariablesSchema,
        z
          .any()
          .meta({
            description:
              'Environment variables that are available to your running App Runner service. An array of key-value pairs.',
          }),
      )
      .exactOptional(),
    StartCommand: z
      .intersection(
        StartCommandSchema,
        z
          .any()
          .meta({
            description:
              'An optional command that App Runner runs to start the application in the source image. If specified, this command overrides the Docker image’s default start command.',
          }),
      )
      .exactOptional(),
    Port: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The port that your application listens to in the container.</p> <p>Default: <code>8080</code> </p>',
          }),
      )
      .exactOptional(),
    RuntimeEnvironmentSecrets: z
      .intersection(
        RuntimeEnvironmentSecretsSchema,
        z
          .any()
          .meta({
            description:
              "<p>An array of key-value pairs representing the secrets and parameters that get referenced to your service as an environment variable. The supported values are either the full Amazon Resource Name (ARN) of the Secrets Manager secret or the full ARN of the parameter in the Amazon Web Services Systems Manager Parameter Store.</p> <note> <ul> <li> <p> If the Amazon Web Services Systems Manager Parameter Store parameter exists in the same Amazon Web Services Region as the service that you're launching, you can use either the full ARN or name of the secret. If the parameter exists in a different Region, then the full ARN must be specified. </p> </li> <li> <p> Currently, cross account referencing of Amazon Web Services Systems Manager Parameter Store parameter is not supported. </p> </li> </ul> </note>",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Describes the configuration that App Runner uses to run an App Runner service using an image pulled from a source image repository.',
  })

export type ImageConfiguration = z.infer<typeof ImageConfigurationSchema>

export const ImageRepositoryTypeSchema = z.enum(['ECR', 'ECR_PUBLIC'])

export type ImageRepositoryType = z.infer<typeof ImageRepositoryTypeSchema>

export const ImageRepositorySchema = z
  .object({
    ImageIdentifier: z.intersection(
      ImageIdentifierSchema,
      z
        .any()
        .meta({
          description:
            '<p>The identifier of an image.</p> <p>For an image in Amazon Elastic Container Registry (Amazon ECR), this is an image name. For the image name format, see <a href="https://docs.aws.amazon.com/AmazonECR/latest/userguide/docker-pull-ecr-image.html">Pulling an image</a> in the <i>Amazon ECR User Guide</i>.</p>',
        }),
    ),
    ImageConfiguration: z
      .intersection(
        ImageConfigurationSchema,
        z.any().meta({ description: 'Configuration for running the identified image.' }),
      )
      .exactOptional(),
    ImageRepositoryType: z.intersection(
      ImageRepositoryTypeSchema,
      z
        .any()
        .meta({
          description:
            'The type of the image repository. This reflects the repository provider and whether the repository is private or public.',
        }),
    ),
  })
  .meta({ description: 'Describes a source image repository.' })

export type ImageRepository = z.infer<typeof ImageRepositorySchema>

export const RoleArnSchema = z
  .string()
  .regex(
    /arn:(aws|aws-us-gov|aws-cn|aws-iso|aws-iso-b):iam::[0-9]{12}:(role|role\/service-role)\/[\w+=,.@\-\/]{1,1000}/,
  )
  .min(29)
  .max(1024)

export type RoleArn = z.infer<typeof RoleArnSchema>

export const AuthenticationConfigurationSchema = z
  .object({
    ConnectionArn: z
      .intersection(
        AppRunnerResourceArnSchema,
        z
          .any()
          .meta({
            description:
              "The Amazon Resource Name (ARN) of the App Runner connection that enables the App Runner service to connect to a source repository. It's required for GitHub code repositories.",
          }),
      )
      .exactOptional(),
    AccessRoleArn: z
      .intersection(
        RoleArnSchema,
        z
          .any()
          .meta({
            description:
              "The Amazon Resource Name (ARN) of the IAM role that grants the App Runner service access to a source repository. It's required for ECR image repositories (but not for ECR Public repositories).",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Describes resources needed to authenticate access to some source repositories. The specific resource depends on the repository provider.',
  })

export type AuthenticationConfiguration = z.infer<typeof AuthenticationConfigurationSchema>

export const SourceConfigurationSchema = z
  .object({
    CodeRepository: z
      .intersection(
        CodeRepositorySchema,
        z
          .any()
          .meta({
            description:
              '<p>The description of a source code repository.</p> <p>You must provide either this member or <code>ImageRepository</code> (but not both).</p>',
          }),
      )
      .exactOptional(),
    ImageRepository: z
      .intersection(
        ImageRepositorySchema,
        z
          .any()
          .meta({
            description:
              '<p>The description of a source image repository.</p> <p>You must provide either this member or <code>CodeRepository</code> (but not both).</p>',
          }),
      )
      .exactOptional(),
    AutoDeploymentsEnabled: z
      .intersection(
        NullableBooleanSchema,
        z
          .any()
          .meta({
            description:
              "<p>If <code>true</code>, continuous integration from the source repository is enabled for the App Runner service. Each repository change (including any source code commit or new image version) starts a deployment.</p> <p>Default: App Runner sets to <code>false</code> for a source image that uses an ECR Public repository or an ECR repository that's in an Amazon Web Services account other than the one that the service is in. App Runner sets to <code>true</code> in all other cases (which currently include a source code repository or a source image using a same-account ECR repository).</p>",
          }),
      )
      .exactOptional(),
    AuthenticationConfiguration: z
      .intersection(
        AuthenticationConfigurationSchema,
        z
          .any()
          .meta({
            description:
              'Describes the resources that are needed to authenticate access to some source repositories.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Describes the source deployed to an App Runner service. It can be a code or an image repository.',
  })

export type SourceConfiguration = z.infer<typeof SourceConfigurationSchema>

export const CpuSchema = z
  .string()
  .regex(/256|512|1024|2048|4096|(0.25|0.5|1|2|4) vCPU/)
  .min(3)
  .max(9)

export type Cpu = z.infer<typeof CpuSchema>

export const MemorySchema = z
  .string()
  .regex(/512|1024|2048|3072|4096|6144|8192|10240|12288|(0.5|1|2|3|4|6|8|10|12) GB/)
  .min(3)
  .max(6)

export type Memory = z.infer<typeof MemorySchema>

export const InstanceConfigurationSchema = z
  .object({
    Cpu: z
      .intersection(
        CpuSchema,
        z
          .any()
          .meta({
            description:
              '<p>The number of CPU units reserved for each instance of your App Runner service.</p> <p>Default: <code>1 vCPU</code> </p>',
          }),
      )
      .exactOptional(),
    Memory: z
      .intersection(
        MemorySchema,
        z
          .any()
          .meta({
            description:
              '<p>The amount of memory, in MB or GB, reserved for each instance of your App Runner service.</p> <p>Default: <code>2 GB</code> </p>',
          }),
      )
      .exactOptional(),
    InstanceRoleArn: z
      .intersection(
        RoleArnSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of an IAM role that provides permissions to your App Runner service. These are permissions that your code needs when it calls any Amazon Web Services APIs.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Describes the runtime configuration of an App Runner service instance (scaling unit).',
  })

export type InstanceConfiguration = z.infer<typeof InstanceConfigurationSchema>

export const KmsKeyArnSchema = z
  .string()
  .regex(
    /arn:aws(-[\w]+)*:kms:[a-z\-]+-[0-9]{1}:[0-9]{12}:key\/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}/,
  )
  .min(0)
  .max(256)

export type KmsKeyArn = z.infer<typeof KmsKeyArnSchema>

export const EncryptionConfigurationSchema = z
  .object({
    KmsKey: z.intersection(
      KmsKeyArnSchema,
      z.any().meta({ description: "The ARN of the KMS key that's used for encryption." }),
    ),
  })
  .meta({
    description:
      'Describes a custom encryption key that App Runner uses to encrypt copies of the source repository and service logs.',
  })

export type EncryptionConfiguration = z.infer<typeof EncryptionConfigurationSchema>

export const HealthCheckProtocolSchema = z.enum(['TCP', 'HTTP'])

export type HealthCheckProtocol = z.infer<typeof HealthCheckProtocolSchema>

export const HealthCheckPathSchema = z.string().min(1)

export type HealthCheckPath = z.infer<typeof HealthCheckPathSchema>

export const HealthCheckIntervalSchema = z.int().min(1).max(20)

export type HealthCheckInterval = z.infer<typeof HealthCheckIntervalSchema>

export const HealthCheckTimeoutSchema = z.int().min(1).max(20)

export type HealthCheckTimeout = z.infer<typeof HealthCheckTimeoutSchema>

export const HealthCheckHealthyThresholdSchema = z.int().min(1).max(20)

export type HealthCheckHealthyThreshold = z.infer<typeof HealthCheckHealthyThresholdSchema>

export const HealthCheckUnhealthyThresholdSchema = z.int().min(1).max(20)

export type HealthCheckUnhealthyThreshold = z.infer<typeof HealthCheckUnhealthyThresholdSchema>

export const HealthCheckConfigurationSchema = z
  .object({
    Protocol: z
      .intersection(
        HealthCheckProtocolSchema,
        z
          .any()
          .meta({
            description:
              '<p>The IP protocol that App Runner uses to perform health checks for your service.</p> <p>If you set <code>Protocol</code> to <code>HTTP</code>, App Runner sends health check requests to the HTTP path specified by <code>Path</code>.</p> <p>Default: <code>TCP</code> </p>',
          }),
      )
      .exactOptional(),
    Path: z
      .intersection(
        HealthCheckPathSchema,
        z
          .any()
          .meta({
            description:
              '<p>The URL that health check requests are sent to.</p> <p> <code>Path</code> is only applicable when you set <code>Protocol</code> to <code>HTTP</code>.</p> <p>Default: <code>"/"</code> </p>',
          }),
      )
      .exactOptional(),
    Interval: z
      .intersection(
        HealthCheckIntervalSchema,
        z
          .any()
          .meta({
            description:
              '<p>The time interval, in seconds, between health checks.</p> <p>Default: <code>5</code> </p>',
          }),
      )
      .exactOptional(),
    Timeout: z
      .intersection(
        HealthCheckTimeoutSchema,
        z
          .any()
          .meta({
            description:
              '<p>The time, in seconds, to wait for a health check response before deciding it failed.</p> <p>Default: <code>2</code> </p>',
          }),
      )
      .exactOptional(),
    HealthyThreshold: z
      .intersection(
        HealthCheckHealthyThresholdSchema,
        z
          .any()
          .meta({
            description:
              '<p>The number of consecutive checks that must succeed before App Runner decides that the service is healthy.</p> <p>Default: <code>1</code> </p>',
          }),
      )
      .exactOptional(),
    UnhealthyThreshold: z
      .intersection(
        HealthCheckUnhealthyThresholdSchema,
        z
          .any()
          .meta({
            description:
              '<p>The number of consecutive checks that must fail before App Runner decides that the service is unhealthy.</p> <p>Default: <code>5</code> </p>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Describes the settings for the health check that App Runner performs to monitor the health of a service.',
  })

export type HealthCheckConfiguration = z.infer<typeof HealthCheckConfigurationSchema>

export const AutoScalingConfigurationSummarySchema = z
  .object({
    AutoScalingConfigurationArn: z
      .intersection(
        AppRunnerResourceArnSchema,
        z
          .any()
          .meta({
            description: 'The Amazon Resource Name (ARN) of this auto scaling configuration.',
          }),
      )
      .exactOptional(),
    AutoScalingConfigurationName: z
      .intersection(
        AutoScalingConfigurationNameSchema,
        z
          .any()
          .meta({
            description:
              'The customer-provided auto scaling configuration name. It can be used in multiple revisions of a configuration.',
          }),
      )
      .exactOptional(),
    AutoScalingConfigurationRevision: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              'The revision of this auto scaling configuration. It\'s unique among all the active configurations (<code>"Status": "ACTIVE"</code>) with the same <code>AutoScalingConfigurationName</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      "<p>Provides summary information about an App Runner automatic scaling configuration resource.</p> <p>This type contains limited information about an auto scaling configuration. It includes only identification information, without configuration details. It's returned by the <a>ListAutoScalingConfigurations</a> action. Complete configuration information is returned by the <a>CreateAutoScalingConfiguration</a>, <a>DescribeAutoScalingConfiguration</a>, and <a>DeleteAutoScalingConfiguration</a> actions using the <a>AutoScalingConfiguration</a> type.</p>",
  })

export type AutoScalingConfigurationSummary = z.infer<typeof AutoScalingConfigurationSummarySchema>

export const EgressTypeSchema = z.enum(['DEFAULT', 'VPC'])

export type EgressType = z.infer<typeof EgressTypeSchema>

export const EgressConfigurationSchema = z
  .object({
    EgressType: z
      .intersection(
        EgressTypeSchema,
        z
          .any()
          .meta({
            description:
              '<p>The type of egress configuration.</p> <p>Set to <code>DEFAULT</code> for access to resources hosted on public networks.</p> <p>Set to <code>VPC</code> to associate your service to a custom VPC specified by <code>VpcConnectorArn</code>.</p>',
          }),
      )
      .exactOptional(),
    VpcConnectorArn: z
      .intersection(
        AppRunnerResourceArnSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the App Runner VPC connector that you want to associate with your App Runner service. Only valid when <code>EgressType = VPC</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Describes configuration settings related to outbound network traffic of an App Runner service.',
  })

export type EgressConfiguration = z.infer<typeof EgressConfigurationSchema>

export const IngressConfigurationSchema = z
  .object({
    IsPubliclyAccessible: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'Specifies whether your App Runner service is publicly accessible. To make the service publicly accessible set it to <code>True</code>. To make the service privately accessible, from only within an Amazon VPC set it to <code>False</code>. ',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Network configuration settings for inbound network traffic.' })

export type IngressConfiguration = z.infer<typeof IngressConfigurationSchema>

export const NetworkConfigurationSchema = z
  .object({
    EgressConfiguration: z
      .intersection(
        EgressConfigurationSchema,
        z
          .any()
          .meta({ description: 'Network configuration settings for outbound message traffic.' }),
      )
      .exactOptional(),
    IngressConfiguration: z
      .intersection(
        IngressConfigurationSchema,
        z
          .any()
          .meta({ description: 'Network configuration settings for inbound message traffic.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Describes configuration settings related to network traffic of an App Runner service. Consists of embedded objects for each configurable network feature.',
  })

export type NetworkConfiguration = z.infer<typeof NetworkConfigurationSchema>

export const ServiceObservabilityConfigurationSchema = z
  .object({
    ObservabilityEnabled: z.intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            'When <code>true</code>, an observability configuration resource is associated with the service, and an <code>ObservabilityConfigurationArn</code> is specified.',
        }),
    ),
    ObservabilityConfigurationArn: z
      .intersection(
        AppRunnerResourceArnSchema,
        z
          .any()
          .meta({
            description:
              '<p>The Amazon Resource Name (ARN) of the observability configuration that is associated with the service. Specified only when <code>ObservabilityEnabled</code> is <code>true</code>.</p> <p>Specify an ARN with a name and a revision number to associate that revision. For example: <code>arn:aws:apprunner:us-east-1:123456789012:observabilityconfiguration/xray-tracing/3</code> </p> <p>Specify just the name to associate the latest revision. For example: <code>arn:aws:apprunner:us-east-1:123456789012:observabilityconfiguration/xray-tracing</code> </p>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      "Describes the observability configuration of an App Runner service. These are additional observability features, like tracing, that you choose to enable. They're configured in a separate resource that you associate with your service.",
  })

export type ServiceObservabilityConfiguration = z.infer<
  typeof ServiceObservabilityConfigurationSchema
>

export const ServiceSchema = z
  .object({
    ServiceName: z.intersection(
      ServiceNameSchema,
      z.any().meta({ description: 'The customer-provided service name.' }),
    ),
    ServiceId: z.intersection(
      ServiceIdSchema,
      z
        .any()
        .meta({
          description:
            "An ID that App Runner generated for this service. It's unique within the Amazon Web Services Region.",
        }),
    ),
    ServiceArn: z.intersection(
      AppRunnerResourceArnSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) of this service.' }),
    ),
    ServiceUrl: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'A subdomain URL that App Runner generated for this service. You can use this URL to access your service web application.',
          }),
      )
      .exactOptional(),
    CreatedAt: z.intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description:
            "The time when the App Runner service was created. It's in the Unix time stamp format.",
        }),
    ),
    UpdatedAt: z.intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description:
            "The time when the App Runner service was last updated at. It's in the Unix time stamp format.",
        }),
    ),
    DeletedAt: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              "The time when the App Runner service was deleted. It's in the Unix time stamp format.",
          }),
      )
      .exactOptional(),
    Status: z.intersection(
      ServiceStatusSchema,
      z
        .any()
        .meta({
          description:
            "<p>The current state of the App Runner service. These particular values mean the following.</p> <ul> <li> <p> <code>CREATE_FAILED</code> – The service failed to create. To troubleshoot this failure, read the failure events and logs, change any parameters that need to be fixed, and retry the call to create the service.</p> <p>The failed service isn't usable, and still counts towards your service quota. When you're done analyzing the failure, delete the service.</p> </li> <li> <p> <code>DELETE_FAILED</code> – The service failed to delete and can't be successfully recovered. Retry the service deletion call to ensure that all related resources are removed.</p> </li> </ul>",
        }),
    ),
    SourceConfiguration: z.intersection(
      SourceConfigurationSchema,
      z
        .any()
        .meta({
          description:
            'The source deployed to the App Runner service. It can be a code or an image repository.',
        }),
    ),
    InstanceConfiguration: z.intersection(
      InstanceConfigurationSchema,
      z
        .any()
        .meta({
          description: 'The runtime configuration of instances (scaling units) of this service.',
        }),
    ),
    EncryptionConfiguration: z
      .intersection(
        EncryptionConfigurationSchema,
        z
          .any()
          .meta({
            description:
              'The encryption key that App Runner uses to encrypt the service logs and the copy of the source repository that App Runner maintains for the service. It can be either a customer-provided encryption key or an Amazon Web Services managed key.',
          }),
      )
      .exactOptional(),
    HealthCheckConfiguration: z
      .intersection(
        HealthCheckConfigurationSchema,
        z
          .any()
          .meta({
            description:
              'The settings for the health check that App Runner performs to monitor the health of this service.',
          }),
      )
      .exactOptional(),
    AutoScalingConfigurationSummary: z.intersection(
      AutoScalingConfigurationSummarySchema,
      z
        .any()
        .meta({
          description:
            "Summary information for the App Runner automatic scaling configuration resource that's associated with this service.",
        }),
    ),
    NetworkConfiguration: z.intersection(
      NetworkConfigurationSchema,
      z
        .any()
        .meta({
          description:
            'Configuration settings related to network traffic of the web application that this service runs.',
        }),
    ),
    ObservabilityConfiguration: z
      .intersection(
        ServiceObservabilityConfigurationSchema,
        z.any().meta({ description: 'The observability configuration of this service.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Describes an App Runner service. It can describe a service in any state, including deleted services.</p> <p>This type contains the full information about a service, including configuration details. It\'s returned by the <a href="https://docs.aws.amazon.com/apprunner/latest/api/API_CreateService.html">CreateService</a>, <a href="https://docs.aws.amazon.com/apprunner/latest/api/API_DescribeService.html">DescribeService</a>, and <a href="https://docs.aws.amazon.com/apprunner/latest/api/API_DeleteService.html">DeleteService</a> actions. A subset of this information is returned by the <a href="https://docs.aws.amazon.com/apprunner/latest/api/API_ListServices.html">ListServices</a> action using the <a href="https://docs.aws.amazon.com/apprunner/latest/api/API_ServiceSummary.html">ServiceSummary</a> type.</p>',
  })

export type Service = z.infer<typeof ServiceSchema>

export const UUIDSchema = z
  .string()
  .regex(/[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-5][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}/)
  .length(36)

export type UUID = z.infer<typeof UUIDSchema>

export const CreateServiceResponseSchema = z.object({
  Service: z.intersection(
    ServiceSchema,
    z
      .any()
      .meta({
        description: "A description of the App Runner service that's created by this request.",
      }),
  ),
  OperationId: z.intersection(
    UUIDSchema,
    z
      .any()
      .meta({
        description:
          'The unique ID of the asynchronous operation that this request started. You can use it combined with the <a href="https://docs.aws.amazon.com/apprunner/latest/api/API_ListOperations.html">ListOperations</a> call to track the operation\'s progress.',
      }),
  ),
})

export type CreateServiceResponse = z.infer<typeof CreateServiceResponseSchema>

export const CreateServiceRequestSchema = z.object({
  ServiceName: z.intersection(
    ServiceNameSchema,
    z
      .any()
      .meta({
        description:
          'A name for the App Runner service. It must be unique across all the running App Runner services in your Amazon Web Services account in the Amazon Web Services Region.',
      }),
  ),
  SourceConfiguration: z.intersection(
    SourceConfigurationSchema,
    z
      .any()
      .meta({
        description:
          'The source to deploy to the App Runner service. It can be a code or an image repository.',
      }),
  ),
  InstanceConfiguration: z
    .intersection(
      InstanceConfigurationSchema,
      z
        .any()
        .meta({
          description: 'The runtime configuration of instances (scaling units) of your service.',
        }),
    )
    .exactOptional(),
  Tags: z
    .intersection(
      TagListSchema,
      z
        .any()
        .meta({
          description:
            'An optional list of metadata items that you can associate with the App Runner service resource. A tag is a key-value pair.',
        }),
    )
    .exactOptional(),
  EncryptionConfiguration: z
    .intersection(
      EncryptionConfigurationSchema,
      z
        .any()
        .meta({
          description:
            'An optional custom encryption key that App Runner uses to encrypt the copy of your source repository that it maintains and your service logs. By default, App Runner uses an Amazon Web Services managed key.',
        }),
    )
    .exactOptional(),
  HealthCheckConfiguration: z
    .intersection(
      HealthCheckConfigurationSchema,
      z
        .any()
        .meta({
          description:
            'The settings for the health check that App Runner performs to monitor the health of the App Runner service.',
        }),
    )
    .exactOptional(),
  AutoScalingConfigurationArn: z
    .intersection(
      AppRunnerResourceArnSchema,
      z
        .any()
        .meta({
          description:
            '<p>The Amazon Resource Name (ARN) of an App Runner automatic scaling configuration resource that you want to associate with your service. If not provided, App Runner associates the latest revision of a default auto scaling configuration.</p> <p>Specify an ARN with a name and a revision number to associate that revision. For example: <code>arn:aws:apprunner:us-east-1:123456789012:autoscalingconfiguration/high-availability/3</code> </p> <p>Specify just the name to associate the latest revision. For example: <code>arn:aws:apprunner:us-east-1:123456789012:autoscalingconfiguration/high-availability</code> </p>',
        }),
    )
    .exactOptional(),
  NetworkConfiguration: z
    .intersection(
      NetworkConfigurationSchema,
      z
        .any()
        .meta({
          description:
            'Configuration settings related to network traffic of the web application that the App Runner service runs.',
        }),
    )
    .exactOptional(),
  ObservabilityConfiguration: z
    .intersection(
      ServiceObservabilityConfigurationSchema,
      z.any().meta({ description: 'The observability configuration of your service.' }),
    )
    .exactOptional(),
})

export type CreateServiceRequest = z.infer<typeof CreateServiceRequestSchema>

export const VpcConnectorNameSchema = z
  .string()
  .regex(/[A-Za-z0-9][A-Za-z0-9\-_]{3,39}/)
  .min(4)
  .max(40)

export type VpcConnectorName = z.infer<typeof VpcConnectorNameSchema>

export const StringListSchema = z.array(StringSchema)

export type StringList = z.infer<typeof StringListSchema>

export const VpcConnectorStatusSchema = z.enum(['ACTIVE', 'INACTIVE'])

export type VpcConnectorStatus = z.infer<typeof VpcConnectorStatusSchema>

export const VpcConnectorSchema = z
  .object({
    VpcConnectorName: z
      .intersection(
        VpcConnectorNameSchema,
        z.any().meta({ description: 'The customer-provided VPC connector name.' }),
      )
      .exactOptional(),
    VpcConnectorArn: z
      .intersection(
        AppRunnerResourceArnSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of this VPC connector.' }),
      )
      .exactOptional(),
    VpcConnectorRevision: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              '<p>The revision of this VPC connector. It\'s unique among all the active connectors (<code>"Status": "ACTIVE"</code>) that share the same <code>Name</code>.</p> <note> <p>At this time, App Runner supports only one revision per name.</p> </note>',
          }),
      )
      .exactOptional(),
    Subnets: z
      .intersection(
        StringListSchema,
        z
          .any()
          .meta({
            description:
              'A list of IDs of subnets that App Runner uses for your service. All IDs are of subnets of a single Amazon VPC.',
          }),
      )
      .exactOptional(),
    SecurityGroups: z
      .intersection(
        StringListSchema,
        z
          .any()
          .meta({
            description:
              'A list of IDs of security groups that App Runner uses for access to Amazon Web Services resources under the specified subnets. If not specified, App Runner uses the default security group of the Amazon VPC. The default security group allows all outbound traffic.',
          }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        VpcConnectorStatusSchema,
        z
          .any()
          .meta({
            description:
              "The current state of the VPC connector. If the status of a connector revision is <code>INACTIVE</code>, it was deleted and can't be used. Inactive connector revisions are permanently removed some time after they are deleted.",
          }),
      )
      .exactOptional(),
    CreatedAt: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              "The time when the VPC connector was created. It's in Unix time stamp format.",
          }),
      )
      .exactOptional(),
    DeletedAt: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              "The time when the VPC connector was deleted. It's in Unix time stamp format.",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Describes an App Runner VPC connector resource. A VPC connector describes the Amazon Virtual Private Cloud (Amazon VPC) that an App Runner service is associated with, and the subnets and security group that are used.</p> <p>Multiple revisions of a connector might have the same <code>Name</code> and different <code>Revision</code> values.</p> <note> <p>At this time, App Runner supports only one revision per name.</p> </note>',
  })

export type VpcConnector = z.infer<typeof VpcConnectorSchema>

export const CreateVpcConnectorResponseSchema = z.object({
  VpcConnector: z.intersection(
    VpcConnectorSchema,
    z
      .any()
      .meta({
        description:
          "A description of the App Runner VPC connector that's created by this request.",
      }),
  ),
})

export type CreateVpcConnectorResponse = z.infer<typeof CreateVpcConnectorResponseSchema>

export const CreateVpcConnectorRequestSchema = z.object({
  VpcConnectorName: z.intersection(
    VpcConnectorNameSchema,
    z.any().meta({ description: 'A name for the VPC connector.' }),
  ),
  Subnets: z.intersection(
    StringListSchema,
    z
      .any()
      .meta({
        description:
          '<p>A list of IDs of subnets that App Runner should use when it associates your service with a custom Amazon VPC. Specify IDs of subnets of a single Amazon VPC. App Runner determines the Amazon VPC from the subnets you specify.</p> <note> <p> App Runner currently only provides support for IPv4. </p> </note>',
      }),
  ),
  SecurityGroups: z
    .intersection(
      StringListSchema,
      z
        .any()
        .meta({
          description:
            'A list of IDs of security groups that App Runner should use for access to Amazon Web Services resources under the specified subnets. If not specified, App Runner uses the default security group of the Amazon VPC. The default security group allows all outbound traffic.',
        }),
    )
    .exactOptional(),
  Tags: z
    .intersection(
      TagListSchema,
      z
        .any()
        .meta({
          description:
            'A list of metadata items that you can associate with your VPC connector resource. A tag is a key-value pair.',
        }),
    )
    .exactOptional(),
})

export type CreateVpcConnectorRequest = z.infer<typeof CreateVpcConnectorRequestSchema>

export const VpcIngressConnectionNameSchema = z
  .string()
  .regex(/[A-Za-z0-9][A-Za-z0-9\-_]{3,39}/)
  .min(4)
  .max(40)

export type VpcIngressConnectionName = z.infer<typeof VpcIngressConnectionNameSchema>

export const VpcIngressConnectionStatusSchema = z.enum([
  'AVAILABLE',
  'PENDING_CREATION',
  'PENDING_UPDATE',
  'PENDING_DELETION',
  'FAILED_CREATION',
  'FAILED_UPDATE',
  'FAILED_DELETION',
  'DELETED',
])

export type VpcIngressConnectionStatus = z.infer<typeof VpcIngressConnectionStatusSchema>

export const CustomerAccountIdSchema = z
  .string()
  .regex(/[0-9]{12}/)
  .length(12)

export type CustomerAccountId = z.infer<typeof CustomerAccountIdSchema>

export const IngressVpcConfigurationSchema = z
  .object({
    VpcId: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The ID of the VPC that is used for the VPC endpoint.' }),
      )
      .exactOptional(),
    VpcEndpointId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'The ID of the VPC endpoint that your App Runner service connects to. ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The configuration of your VPC and the associated VPC endpoint. The VPC endpoint is an Amazon Web Services PrivateLink resource that allows access to your App Runner services from within an Amazon VPC.',
  })

export type IngressVpcConfiguration = z.infer<typeof IngressVpcConfigurationSchema>

export const VpcIngressConnectionSchema = z
  .object({
    VpcIngressConnectionArn: z
      .intersection(
        AppRunnerResourceArnSchema,
        z
          .any()
          .meta({ description: 'The Amazon Resource Name (ARN) of the VPC Ingress Connection. ' }),
      )
      .exactOptional(),
    VpcIngressConnectionName: z
      .intersection(
        VpcIngressConnectionNameSchema,
        z.any().meta({ description: 'The customer-provided VPC Ingress Connection name.' }),
      )
      .exactOptional(),
    ServiceArn: z
      .intersection(
        AppRunnerResourceArnSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the service associated with the VPC Ingress Connection. ',
          }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        VpcIngressConnectionStatusSchema,
        z
          .any()
          .meta({
            description:
              'The current status of the VPC Ingress Connection. The VPC Ingress Connection displays one of the following statuses: <code>AVAILABLE</code>, <code>PENDING_CREATION</code>, <code>PENDING_UPDATE</code>, <code>PENDING_DELETION</code>,<code>FAILED_CREATION</code>, <code>FAILED_UPDATE</code>, <code>FAILED_DELETION</code>, and <code>DELETED</code>.. ',
          }),
      )
      .exactOptional(),
    AccountId: z
      .intersection(
        CustomerAccountIdSchema,
        z
          .any()
          .meta({
            description: 'The Account Id you use to create the VPC Ingress Connection resource.',
          }),
      )
      .exactOptional(),
    DomainName: z
      .intersection(
        DomainNameSchema,
        z
          .any()
          .meta({
            description: 'The domain name associated with the VPC Ingress Connection resource.',
          }),
      )
      .exactOptional(),
    IngressVpcConfiguration: z
      .intersection(
        IngressVpcConfigurationSchema,
        z
          .any()
          .meta({
            description:
              'Specifications for the customer’s VPC and related PrivateLink VPC endpoint that are used to associate with the VPC Ingress Connection resource.',
          }),
      )
      .exactOptional(),
    CreatedAt: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              "<p>The time when the VPC Ingress Connection was created. It's in the Unix time stamp format.</p> <ul> <li> <p> Type: Timestamp </p> </li> <li> <p> Required: Yes </p> </li> </ul>",
          }),
      )
      .exactOptional(),
    DeletedAt: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              "<p>The time when the App Runner service was deleted. It's in the Unix time stamp format.</p> <ul> <li> <p> Type: Timestamp </p> </li> <li> <p> Required: No </p> </li> </ul>",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The App Runner resource that specifies an App Runner endpoint for incoming traffic. It establishes a connection between a VPC interface endpoint and a App Runner service, to make your App Runner service accessible from only within an Amazon VPC.',
  })

export type VpcIngressConnection = z.infer<typeof VpcIngressConnectionSchema>

export const CreateVpcIngressConnectionResponseSchema = z.object({
  VpcIngressConnection: z.intersection(
    VpcIngressConnectionSchema,
    z
      .any()
      .meta({
        description:
          "A description of the App Runner VPC Ingress Connection resource that's created by this request. ",
      }),
  ),
})

export type CreateVpcIngressConnectionResponse = z.infer<
  typeof CreateVpcIngressConnectionResponseSchema
>

export const CreateVpcIngressConnectionRequestSchema = z.object({
  ServiceArn: z.intersection(
    AppRunnerResourceArnSchema,
    z
      .any()
      .meta({
        description:
          'The Amazon Resource Name (ARN) for this App Runner service that is used to create the VPC Ingress Connection resource.',
      }),
  ),
  VpcIngressConnectionName: z.intersection(
    VpcIngressConnectionNameSchema,
    z
      .any()
      .meta({
        description:
          'A name for the VPC Ingress Connection resource. It must be unique across all the active VPC Ingress Connections in your Amazon Web Services account in the Amazon Web Services Region. ',
      }),
  ),
  IngressVpcConfiguration: z.intersection(
    IngressVpcConfigurationSchema,
    z
      .any()
      .meta({
        description:
          'Specifications for the customer’s Amazon VPC and the related Amazon Web Services PrivateLink VPC endpoint that are used to create the VPC Ingress Connection resource.',
      }),
  ),
  Tags: z
    .intersection(
      TagListSchema,
      z
        .any()
        .meta({
          description:
            'An optional list of metadata items that you can associate with the VPC Ingress Connection resource. A tag is a key-value pair.',
        }),
    )
    .exactOptional(),
})

export type CreateVpcIngressConnectionRequest = z.infer<
  typeof CreateVpcIngressConnectionRequestSchema
>

export const DeleteAutoScalingConfigurationResponseSchema = z.object({
  AutoScalingConfiguration: z.intersection(
    AutoScalingConfigurationSchema,
    z
      .any()
      .meta({
        description:
          'A description of the App Runner auto scaling configuration that this request just deleted.',
      }),
  ),
})

export type DeleteAutoScalingConfigurationResponse = z.infer<
  typeof DeleteAutoScalingConfigurationResponseSchema
>

export const DeleteAutoScalingConfigurationRequestSchema = z.object({
  AutoScalingConfigurationArn: z.intersection(
    AppRunnerResourceArnSchema,
    z
      .any()
      .meta({
        description:
          "<p>The Amazon Resource Name (ARN) of the App Runner auto scaling configuration that you want to delete.</p> <p>The ARN can be a full auto scaling configuration ARN, or a partial ARN ending with either <code>.../<i>name</i> </code> or <code>.../<i>name</i>/<i>revision</i> </code>. If a revision isn't specified, the latest active revision is deleted.</p>",
      }),
  ),
})

export type DeleteAutoScalingConfigurationRequest = z.infer<
  typeof DeleteAutoScalingConfigurationRequestSchema
>

export const ResourceNotFoundExceptionSchema = z.any()

export type ResourceNotFoundException = z.infer<typeof ResourceNotFoundExceptionSchema>

export const DeleteConnectionResponseSchema = z.object({
  Connection: z
    .intersection(
      ConnectionSchema,
      z
        .any()
        .meta({
          description: 'A description of the App Runner connection that this request just deleted.',
        }),
    )
    .exactOptional(),
})

export type DeleteConnectionResponse = z.infer<typeof DeleteConnectionResponseSchema>

export const DeleteConnectionRequestSchema = z.object({
  ConnectionArn: z.intersection(
    AppRunnerResourceArnSchema,
    z
      .any()
      .meta({
        description:
          'The Amazon Resource Name (ARN) of the App Runner connection that you want to delete.',
      }),
  ),
})

export type DeleteConnectionRequest = z.infer<typeof DeleteConnectionRequestSchema>

export const DeleteObservabilityConfigurationResponseSchema = z.object({
  ObservabilityConfiguration: z.intersection(
    ObservabilityConfigurationSchema,
    z
      .any()
      .meta({
        description:
          'A description of the App Runner observability configuration that this request just deleted.',
      }),
  ),
})

export type DeleteObservabilityConfigurationResponse = z.infer<
  typeof DeleteObservabilityConfigurationResponseSchema
>

export const DeleteObservabilityConfigurationRequestSchema = z.object({
  ObservabilityConfigurationArn: z.intersection(
    AppRunnerResourceArnSchema,
    z
      .any()
      .meta({
        description:
          "<p>The Amazon Resource Name (ARN) of the App Runner observability configuration that you want to delete.</p> <p>The ARN can be a full observability configuration ARN, or a partial ARN ending with either <code>.../<i>name</i> </code> or <code>.../<i>name</i>/<i>revision</i> </code>. If a revision isn't specified, the latest active revision is deleted.</p>",
      }),
  ),
})

export type DeleteObservabilityConfigurationRequest = z.infer<
  typeof DeleteObservabilityConfigurationRequestSchema
>

export const DeleteServiceResponseSchema = z.object({
  Service: z.intersection(
    ServiceSchema,
    z
      .any()
      .meta({
        description: 'A description of the App Runner service that this request just deleted.',
      }),
  ),
  OperationId: z.intersection(
    UUIDSchema,
    z
      .any()
      .meta({
        description:
          "The unique ID of the asynchronous operation that this request started. You can use it combined with the <a>ListOperations</a> call to track the operation's progress.",
      }),
  ),
})

export type DeleteServiceResponse = z.infer<typeof DeleteServiceResponseSchema>

export const DeleteServiceRequestSchema = z.object({
  ServiceArn: z.intersection(
    AppRunnerResourceArnSchema,
    z
      .any()
      .meta({
        description:
          'The Amazon Resource Name (ARN) of the App Runner service that you want to delete.',
      }),
  ),
})

export type DeleteServiceRequest = z.infer<typeof DeleteServiceRequestSchema>

export const DeleteVpcConnectorResponseSchema = z.object({
  VpcConnector: z.intersection(
    VpcConnectorSchema,
    z
      .any()
      .meta({
        description:
          'A description of the App Runner VPC connector that this request just deleted.',
      }),
  ),
})

export type DeleteVpcConnectorResponse = z.infer<typeof DeleteVpcConnectorResponseSchema>

export const DeleteVpcConnectorRequestSchema = z.object({
  VpcConnectorArn: z.intersection(
    AppRunnerResourceArnSchema,
    z
      .any()
      .meta({
        description:
          '<p>The Amazon Resource Name (ARN) of the App Runner VPC connector that you want to delete.</p> <p>The ARN must be a full VPC connector ARN.</p>',
      }),
  ),
})

export type DeleteVpcConnectorRequest = z.infer<typeof DeleteVpcConnectorRequestSchema>

export const DeleteVpcIngressConnectionResponseSchema = z.object({
  VpcIngressConnection: z.intersection(
    VpcIngressConnectionSchema,
    z
      .any()
      .meta({
        description:
          'A description of the App Runner VPC Ingress Connection that this request just deleted.',
      }),
  ),
})

export type DeleteVpcIngressConnectionResponse = z.infer<
  typeof DeleteVpcIngressConnectionResponseSchema
>

export const DeleteVpcIngressConnectionRequestSchema = z.object({
  VpcIngressConnectionArn: z.intersection(
    AppRunnerResourceArnSchema,
    z
      .any()
      .meta({
        description:
          'The Amazon Resource Name (ARN) of the App Runner VPC Ingress Connection that you want to delete.',
      }),
  ),
})

export type DeleteVpcIngressConnectionRequest = z.infer<
  typeof DeleteVpcIngressConnectionRequestSchema
>

export const DescribeAutoScalingConfigurationResponseSchema = z.object({
  AutoScalingConfiguration: z.intersection(
    AutoScalingConfigurationSchema,
    z
      .any()
      .meta({
        description:
          'A full description of the App Runner auto scaling configuration that you specified in this request.',
      }),
  ),
})

export type DescribeAutoScalingConfigurationResponse = z.infer<
  typeof DescribeAutoScalingConfigurationResponseSchema
>

export const DescribeAutoScalingConfigurationRequestSchema = z.object({
  AutoScalingConfigurationArn: z.intersection(
    AppRunnerResourceArnSchema,
    z
      .any()
      .meta({
        description:
          "<p>The Amazon Resource Name (ARN) of the App Runner auto scaling configuration that you want a description for.</p> <p>The ARN can be a full auto scaling configuration ARN, or a partial ARN ending with either <code>.../<i>name</i> </code> or <code>.../<i>name</i>/<i>revision</i> </code>. If a revision isn't specified, the latest active revision is described.</p>",
      }),
  ),
})

export type DescribeAutoScalingConfigurationRequest = z.infer<
  typeof DescribeAutoScalingConfigurationRequestSchema
>

export const CustomDomainListSchema = z.array(CustomDomainSchema)

export type CustomDomainList = z.infer<typeof CustomDomainListSchema>

export const DescribeCustomDomainsResponseSchema = z.object({
  DNSTarget: z.intersection(
    StringSchema,
    z
      .any()
      .meta({
        description:
          'The App Runner subdomain of the App Runner service. The associated custom domain names are mapped to this target name.',
      }),
  ),
  ServiceArn: z.intersection(
    AppRunnerResourceArnSchema,
    z
      .any()
      .meta({
        description:
          'The Amazon Resource Name (ARN) of the App Runner service whose associated custom domain names you want to describe.',
      }),
  ),
  CustomDomains: z.intersection(
    CustomDomainListSchema,
    z
      .any()
      .meta({
        description:
          'A list of descriptions of custom domain names that are associated with the service. In a paginated request, the request returns up to <code>MaxResults</code> records per call.',
      }),
  ),
  VpcDNSTargets: z.intersection(
    VpcDNSTargetListSchema,
    z.any().meta({ description: 'DNS Target records for the custom domains of this Amazon VPC. ' }),
  ),
  NextToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            "The token that you can pass in a subsequent request to get the next result page. It's returned in a paginated request.",
        }),
    )
    .exactOptional(),
})

export type DescribeCustomDomainsResponse = z.infer<typeof DescribeCustomDomainsResponseSchema>

export const DescribeCustomDomainsMaxResultsSchema = z.int().min(1).max(5)

export type DescribeCustomDomainsMaxResults = z.infer<typeof DescribeCustomDomainsMaxResultsSchema>

export const DescribeCustomDomainsRequestSchema = z.object({
  ServiceArn: z.intersection(
    AppRunnerResourceArnSchema,
    z
      .any()
      .meta({
        description:
          'The Amazon Resource Name (ARN) of the App Runner service that you want associated custom domain names to be described for.',
      }),
  ),
  NextToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            "<p>A token from a previous result page. It's used for a paginated request. The request retrieves the next result page. All other parameter values must be identical to the ones that are specified in the initial request.</p> <p>If you don't specify <code>NextToken</code>, the request retrieves the first result page.</p>",
        }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      DescribeCustomDomainsMaxResultsSchema,
      z
        .any()
        .meta({
          description:
            "<p>The maximum number of results that each response (result page) can include. It's used for a paginated request.</p> <p>If you don't specify <code>MaxResults</code>, the request retrieves all available results in a single response.</p>",
        }),
    )
    .exactOptional(),
})

export type DescribeCustomDomainsRequest = z.infer<typeof DescribeCustomDomainsRequestSchema>

export const DescribeObservabilityConfigurationResponseSchema = z.object({
  ObservabilityConfiguration: z.intersection(
    ObservabilityConfigurationSchema,
    z
      .any()
      .meta({
        description:
          'A full description of the App Runner observability configuration that you specified in this request.',
      }),
  ),
})

export type DescribeObservabilityConfigurationResponse = z.infer<
  typeof DescribeObservabilityConfigurationResponseSchema
>

export const DescribeObservabilityConfigurationRequestSchema = z.object({
  ObservabilityConfigurationArn: z.intersection(
    AppRunnerResourceArnSchema,
    z
      .any()
      .meta({
        description:
          "<p>The Amazon Resource Name (ARN) of the App Runner observability configuration that you want a description for.</p> <p>The ARN can be a full observability configuration ARN, or a partial ARN ending with either <code>.../<i>name</i> </code> or <code>.../<i>name</i>/<i>revision</i> </code>. If a revision isn't specified, the latest active revision is described.</p>",
      }),
  ),
})

export type DescribeObservabilityConfigurationRequest = z.infer<
  typeof DescribeObservabilityConfigurationRequestSchema
>

export const DescribeServiceResponseSchema = z.object({
  Service: z.intersection(
    ServiceSchema,
    z
      .any()
      .meta({
        description:
          'A full description of the App Runner service that you specified in this request.',
      }),
  ),
})

export type DescribeServiceResponse = z.infer<typeof DescribeServiceResponseSchema>

export const DescribeServiceRequestSchema = z.object({
  ServiceArn: z.intersection(
    AppRunnerResourceArnSchema,
    z
      .any()
      .meta({
        description:
          'The Amazon Resource Name (ARN) of the App Runner service that you want a description for.',
      }),
  ),
})

export type DescribeServiceRequest = z.infer<typeof DescribeServiceRequestSchema>

export const DescribeVpcConnectorResponseSchema = z.object({
  VpcConnector: z.intersection(
    VpcConnectorSchema,
    z
      .any()
      .meta({
        description:
          'A description of the App Runner VPC connector that you specified in this request.',
      }),
  ),
})

export type DescribeVpcConnectorResponse = z.infer<typeof DescribeVpcConnectorResponseSchema>

export const DescribeVpcConnectorRequestSchema = z.object({
  VpcConnectorArn: z.intersection(
    AppRunnerResourceArnSchema,
    z
      .any()
      .meta({
        description:
          '<p>The Amazon Resource Name (ARN) of the App Runner VPC connector that you want a description for.</p> <p>The ARN must be a full VPC connector ARN.</p>',
      }),
  ),
})

export type DescribeVpcConnectorRequest = z.infer<typeof DescribeVpcConnectorRequestSchema>

export const DescribeVpcIngressConnectionResponseSchema = z.object({
  VpcIngressConnection: z.intersection(
    VpcIngressConnectionSchema,
    z
      .any()
      .meta({
        description:
          'A description of the App Runner VPC Ingress Connection that you specified in this request.',
      }),
  ),
})

export type DescribeVpcIngressConnectionResponse = z.infer<
  typeof DescribeVpcIngressConnectionResponseSchema
>

export const DescribeVpcIngressConnectionRequestSchema = z.object({
  VpcIngressConnectionArn: z.intersection(
    AppRunnerResourceArnSchema,
    z
      .any()
      .meta({
        description:
          'The Amazon Resource Name (ARN) of the App Runner VPC Ingress Connection that you want a description for.',
      }),
  ),
})

export type DescribeVpcIngressConnectionRequest = z.infer<
  typeof DescribeVpcIngressConnectionRequestSchema
>

export const DisassociateCustomDomainResponseSchema = z.object({
  DNSTarget: z.intersection(
    StringSchema,
    z
      .any()
      .meta({
        description:
          'The App Runner subdomain of the App Runner service. The disassociated custom domain name was mapped to this target name.',
      }),
  ),
  ServiceArn: z.intersection(
    AppRunnerResourceArnSchema,
    z
      .any()
      .meta({
        description:
          'The Amazon Resource Name (ARN) of the App Runner service that a custom domain name is disassociated from.',
      }),
  ),
  CustomDomain: z.intersection(
    CustomDomainSchema,
    z.any().meta({ description: "A description of the domain name that's being disassociated." }),
  ),
  VpcDNSTargets: z.intersection(
    VpcDNSTargetListSchema,
    z.any().meta({ description: 'DNS Target records for the custom domains of this Amazon VPC. ' }),
  ),
})

export type DisassociateCustomDomainResponse = z.infer<
  typeof DisassociateCustomDomainResponseSchema
>

export const DisassociateCustomDomainRequestSchema = z.object({
  ServiceArn: z.intersection(
    AppRunnerResourceArnSchema,
    z
      .any()
      .meta({
        description:
          'The Amazon Resource Name (ARN) of the App Runner service that you want to disassociate a custom domain name from.',
      }),
  ),
  DomainName: z.intersection(
    DomainNameSchema,
    z
      .any()
      .meta({
        description: 'The domain name that you want to disassociate from the App Runner service.',
      }),
  ),
})

export type DisassociateCustomDomainRequest = z.infer<typeof DisassociateCustomDomainRequestSchema>

export const AutoScalingConfigurationSummaryListSchema = z.array(
  AutoScalingConfigurationSummarySchema,
)

export type AutoScalingConfigurationSummaryList = z.infer<
  typeof AutoScalingConfigurationSummaryListSchema
>

export const NextTokenSchema = z.string().regex(/.*/).min(1).max(1024)

export type NextToken = z.infer<typeof NextTokenSchema>

export const ListAutoScalingConfigurationsResponseSchema = z.object({
  AutoScalingConfigurationSummaryList: z.intersection(
    AutoScalingConfigurationSummaryListSchema,
    z
      .any()
      .meta({
        description:
          'A list of summary information records for auto scaling configurations. In a paginated request, the request returns up to <code>MaxResults</code> records for each call.',
      }),
  ),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            "The token that you can pass in a subsequent request to get the next result page. It's returned in a paginated request.",
        }),
    )
    .exactOptional(),
})

export type ListAutoScalingConfigurationsResponse = z.infer<
  typeof ListAutoScalingConfigurationsResponseSchema
>

export const MaxResultsSchema = z.int().min(1).max(100)

export type MaxResults = z.infer<typeof MaxResultsSchema>

export const ListAutoScalingConfigurationsRequestSchema = z.object({
  AutoScalingConfigurationName: z
    .intersection(
      AutoScalingConfigurationNameSchema,
      z
        .any()
        .meta({
          description:
            'The name of the App Runner auto scaling configuration that you want to list. If specified, App Runner lists revisions that share this name. If not specified, App Runner returns revisions of all active configurations.',
        }),
    )
    .exactOptional(),
  LatestOnly: z
    .intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            '<p>Set to <code>true</code> to list only the latest revision for each requested configuration name.</p> <p>Set to <code>false</code> to list all revisions for each requested configuration name.</p> <p>Default: <code>true</code> </p>',
        }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      MaxResultsSchema,
      z
        .any()
        .meta({
          description:
            "<p>The maximum number of results to include in each response (result page). It's used for a paginated request.</p> <p>If you don't specify <code>MaxResults</code>, the request retrieves all available results in a single response.</p>",
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            "<p>A token from a previous result page. It's used for a paginated request. The request retrieves the next result page. All other parameter values must be identical to the ones that are specified in the initial request.</p> <p>If you don't specify <code>NextToken</code>, the request retrieves the first result page.</p>",
        }),
    )
    .exactOptional(),
})

export type ListAutoScalingConfigurationsRequest = z.infer<
  typeof ListAutoScalingConfigurationsRequestSchema
>

export const ConnectionSummarySchema = z
  .object({
    ConnectionName: z
      .intersection(
        ConnectionNameSchema,
        z.any().meta({ description: 'The customer-provided connection name.' }),
      )
      .exactOptional(),
    ConnectionArn: z
      .intersection(
        AppRunnerResourceArnSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of this connection.' }),
      )
      .exactOptional(),
    ProviderType: z
      .intersection(
        ProviderTypeSchema,
        z.any().meta({ description: 'The source repository provider.' }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        ConnectionStatusSchema,
        z
          .any()
          .meta({
            description:
              'The current state of the App Runner connection. When the state is <code>AVAILABLE</code>, you can use the connection to create an App Runner service.',
          }),
      )
      .exactOptional(),
    CreatedAt: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description: 'The App Runner connection creation time, expressed as a Unix time stamp.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Provides summary information about an App Runner connection resource.' })

export type ConnectionSummary = z.infer<typeof ConnectionSummarySchema>

export const ConnectionSummaryListSchema = z.array(ConnectionSummarySchema)

export type ConnectionSummaryList = z.infer<typeof ConnectionSummaryListSchema>

export const ListConnectionsResponseSchema = z.object({
  ConnectionSummaryList: z.intersection(
    ConnectionSummaryListSchema,
    z
      .any()
      .meta({
        description:
          'A list of summary information records for connections. In a paginated request, the request returns up to <code>MaxResults</code> records for each call.',
      }),
  ),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The token that you can pass in a subsequent request to get the next result page. Returned in a paginated request.',
        }),
    )
    .exactOptional(),
})

export type ListConnectionsResponse = z.infer<typeof ListConnectionsResponseSchema>

export const ListConnectionsRequestSchema = z.object({
  ConnectionName: z
    .intersection(
      ConnectionNameSchema,
      z
        .any()
        .meta({
          description:
            "If specified, only this connection is returned. If not specified, the result isn't filtered by name.",
        }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      MaxResultsSchema,
      z
        .any()
        .meta({
          description:
            "<p>The maximum number of results to include in each response (result page). Used for a paginated request.</p> <p>If you don't specify <code>MaxResults</code>, the request retrieves all available results in a single response.</p>",
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            "<p>A token from a previous result page. Used for a paginated request. The request retrieves the next result page. All other parameter values must be identical to the ones specified in the initial request.</p> <p>If you don't specify <code>NextToken</code>, the request retrieves the first result page.</p>",
        }),
    )
    .exactOptional(),
})

export type ListConnectionsRequest = z.infer<typeof ListConnectionsRequestSchema>

export const ObservabilityConfigurationSummarySchema = z
  .object({
    ObservabilityConfigurationArn: z
      .intersection(
        AppRunnerResourceArnSchema,
        z
          .any()
          .meta({
            description: 'The Amazon Resource Name (ARN) of this observability configuration.',
          }),
      )
      .exactOptional(),
    ObservabilityConfigurationName: z
      .intersection(
        ObservabilityConfigurationNameSchema,
        z
          .any()
          .meta({
            description:
              'The customer-provided observability configuration name. It can be used in multiple revisions of a configuration.',
          }),
      )
      .exactOptional(),
    ObservabilityConfigurationRevision: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              'The revision of this observability configuration. It\'s unique among all the active configurations (<code>"Status": "ACTIVE"</code>) that share the same <code>ObservabilityConfigurationName</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      "<p>Provides summary information about an App Runner observability configuration resource.</p> <p>This type contains limited information about an observability configuration. It includes only identification information, without configuration details. It's returned by the <a>ListObservabilityConfigurations</a> action. Complete configuration information is returned by the <a>CreateObservabilityConfiguration</a>, <a>DescribeObservabilityConfiguration</a>, and <a>DeleteObservabilityConfiguration</a> actions using the <a>ObservabilityConfiguration</a> type.</p>",
  })

export type ObservabilityConfigurationSummary = z.infer<
  typeof ObservabilityConfigurationSummarySchema
>

export const ObservabilityConfigurationSummaryListSchema = z.array(
  ObservabilityConfigurationSummarySchema,
)

export type ObservabilityConfigurationSummaryList = z.infer<
  typeof ObservabilityConfigurationSummaryListSchema
>

export const ListObservabilityConfigurationsResponseSchema = z.object({
  ObservabilityConfigurationSummaryList: z.intersection(
    ObservabilityConfigurationSummaryListSchema,
    z
      .any()
      .meta({
        description:
          'A list of summary information records for observability configurations. In a paginated request, the request returns up to <code>MaxResults</code> records for each call.',
      }),
  ),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            "The token that you can pass in a subsequent request to get the next result page. It's returned in a paginated request.",
        }),
    )
    .exactOptional(),
})

export type ListObservabilityConfigurationsResponse = z.infer<
  typeof ListObservabilityConfigurationsResponseSchema
>

export const ListObservabilityConfigurationsRequestSchema = z.object({
  ObservabilityConfigurationName: z
    .intersection(
      ObservabilityConfigurationNameSchema,
      z
        .any()
        .meta({
          description:
            'The name of the App Runner observability configuration that you want to list. If specified, App Runner lists revisions that share this name. If not specified, App Runner returns revisions of all active configurations.',
        }),
    )
    .exactOptional(),
  LatestOnly: z
    .intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            '<p>Set to <code>true</code> to list only the latest revision for each requested configuration name.</p> <p>Set to <code>false</code> to list all revisions for each requested configuration name.</p> <p>Default: <code>true</code> </p>',
        }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      MaxResultsSchema,
      z
        .any()
        .meta({
          description:
            "<p>The maximum number of results to include in each response (result page). It's used for a paginated request.</p> <p>If you don't specify <code>MaxResults</code>, the request retrieves all available results in a single response.</p>",
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            "<p>A token from a previous result page. It's used for a paginated request. The request retrieves the next result page. All other parameter values must be identical to the ones that are specified in the initial request.</p> <p>If you don't specify <code>NextToken</code>, the request retrieves the first result page.</p>",
        }),
    )
    .exactOptional(),
})

export type ListObservabilityConfigurationsRequest = z.infer<
  typeof ListObservabilityConfigurationsRequestSchema
>

export const OperationTypeSchema = z.enum([
  'START_DEPLOYMENT',
  'CREATE_SERVICE',
  'PAUSE_SERVICE',
  'RESUME_SERVICE',
  'DELETE_SERVICE',
  'UPDATE_SERVICE',
])

export type OperationType = z.infer<typeof OperationTypeSchema>

export const OperationStatusSchema = z.enum([
  'PENDING',
  'IN_PROGRESS',
  'FAILED',
  'SUCCEEDED',
  'ROLLBACK_IN_PROGRESS',
  'ROLLBACK_FAILED',
  'ROLLBACK_SUCCEEDED',
])

export type OperationStatus = z.infer<typeof OperationStatusSchema>

export const OperationSummarySchema = z
  .object({
    Id: z
      .intersection(
        UUIDSchema,
        z
          .any()
          .meta({
            description:
              "A unique ID of this operation. It's unique in the scope of the App Runner service.",
          }),
      )
      .exactOptional(),
    Type: z
      .intersection(
        OperationTypeSchema,
        z
          .any()
          .meta({
            description: 'The type of operation. It indicates a specific action that occured.',
          }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        OperationStatusSchema,
        z.any().meta({ description: 'The current state of the operation.' }),
      )
      .exactOptional(),
    TargetArn: z
      .intersection(
        AppRunnerResourceArnSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the resource that the operation acted on (for example, an App Runner service).',
          }),
      )
      .exactOptional(),
    StartedAt: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description: "The time when the operation started. It's in the Unix time stamp format.",
          }),
      )
      .exactOptional(),
    EndedAt: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description: "The time when the operation ended. It's in the Unix time stamp format.",
          }),
      )
      .exactOptional(),
    UpdatedAt: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              "The time when the operation was last updated. It's in the Unix time stamp format.",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Provides summary information for an operation that occurred on an App Runner service.',
  })

export type OperationSummary = z.infer<typeof OperationSummarySchema>

export const OperationSummaryListSchema = z.array(OperationSummarySchema)

export type OperationSummaryList = z.infer<typeof OperationSummaryListSchema>

export const ListOperationsResponseSchema = z.object({
  OperationSummaryList: z
    .intersection(
      OperationSummaryListSchema,
      z
        .any()
        .meta({
          description:
            'A list of operation summary information records. In a paginated request, the request returns up to <code>MaxResults</code> records for each call.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            "The token that you can pass in a subsequent request to get the next result page. It's returned in a paginated request.",
        }),
    )
    .exactOptional(),
})

export type ListOperationsResponse = z.infer<typeof ListOperationsResponseSchema>

export const ListOperationsMaxResultsSchema = z.int().min(1).max(20)

export type ListOperationsMaxResults = z.infer<typeof ListOperationsMaxResultsSchema>

export const ListOperationsRequestSchema = z.object({
  ServiceArn: z.intersection(
    AppRunnerResourceArnSchema,
    z
      .any()
      .meta({
        description:
          'The Amazon Resource Name (ARN) of the App Runner service that you want a list of operations for.',
      }),
  ),
  NextToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            "<p>A token from a previous result page. It's used for a paginated request. The request retrieves the next result page. All other parameter values must be identical to the ones specified in the initial request.</p> <p>If you don't specify <code>NextToken</code>, the request retrieves the first result page.</p>",
        }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      ListOperationsMaxResultsSchema,
      z
        .any()
        .meta({
          description:
            "<p>The maximum number of results to include in each response (result page). It's used for a paginated request.</p> <p>If you don't specify <code>MaxResults</code>, the request retrieves all available results in a single response.</p>",
        }),
    )
    .exactOptional(),
})

export type ListOperationsRequest = z.infer<typeof ListOperationsRequestSchema>

export const ServiceSummarySchema = z
  .object({
    ServiceName: z
      .intersection(
        ServiceNameSchema,
        z.any().meta({ description: 'The customer-provided service name.' }),
      )
      .exactOptional(),
    ServiceId: z
      .intersection(
        ServiceIdSchema,
        z
          .any()
          .meta({
            description:
              "An ID that App Runner generated for this service. It's unique within the Amazon Web Services Region.",
          }),
      )
      .exactOptional(),
    ServiceArn: z
      .intersection(
        AppRunnerResourceArnSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of this service.' }),
      )
      .exactOptional(),
    ServiceUrl: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'A subdomain URL that App Runner generated for this service. You can use this URL to access your service web application.',
          }),
      )
      .exactOptional(),
    CreatedAt: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              "The time when the App Runner service was created. It's in the Unix time stamp format.",
          }),
      )
      .exactOptional(),
    UpdatedAt: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              "The time when the App Runner service was last updated. It's in theUnix time stamp format.",
          }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        ServiceStatusSchema,
        z
          .any()
          .meta({
            description:
              "<p>The current state of the App Runner service. These particular values mean the following.</p> <ul> <li> <p> <code>CREATE_FAILED</code> – The service failed to create. Read the failure events and logs, change any parameters that need to be fixed, and retry the call to create the service.</p> <p>The failed service isn't usable, and still counts towards your service quota. When you're done analyzing the failure, delete the service.</p> </li> <li> <p> <code>DELETE_FAILED</code> – The service failed to delete and can't be successfully recovered. Retry the service deletion call to ensure that all related resources are removed.</p> </li> </ul>",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Provides summary information for an App Runner service.</p> <p>This type contains limited information about a service. It doesn\'t include configuration details. It\'s returned by the <a href="https://docs.aws.amazon.com/apprunner/latest/api/API_ListServices.html">ListServices</a> action. Complete service information is returned by the <a href="https://docs.aws.amazon.com/apprunner/latest/api/API_CreateService.html">CreateService</a>, <a href="https://docs.aws.amazon.com/apprunner/latest/api/API_DescribeService.html">DescribeService</a>, and <a href="https://docs.aws.amazon.com/apprunner/latest/api/API_DeleteService.html">DeleteService</a> actions using the <a href="https://docs.aws.amazon.com/apprunner/latest/api/API_Service.html">Service</a> type.</p>',
  })

export type ServiceSummary = z.infer<typeof ServiceSummarySchema>

export const ServiceSummaryListSchema = z.array(ServiceSummarySchema)

export type ServiceSummaryList = z.infer<typeof ServiceSummaryListSchema>

export const ListServicesResponseSchema = z.object({
  ServiceSummaryList: z.intersection(
    ServiceSummaryListSchema,
    z
      .any()
      .meta({
        description:
          'A list of service summary information records. In a paginated request, the request returns up to <code>MaxResults</code> records for each call.',
      }),
  ),
  NextToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            "The token that you can pass in a subsequent request to get the next result page. It's returned in a paginated request.",
        }),
    )
    .exactOptional(),
})

export type ListServicesResponse = z.infer<typeof ListServicesResponseSchema>

export const ServiceMaxResultsSchema = z.int().min(1).max(20)

export type ServiceMaxResults = z.infer<typeof ServiceMaxResultsSchema>

export const ListServicesRequestSchema = z.object({
  NextToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            "<p>A token from a previous result page. Used for a paginated request. The request retrieves the next result page. All other parameter values must be identical to the ones specified in the initial request.</p> <p>If you don't specify <code>NextToken</code>, the request retrieves the first result page.</p>",
        }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      ServiceMaxResultsSchema,
      z
        .any()
        .meta({
          description:
            "<p>The maximum number of results to include in each response (result page). It's used for a paginated request.</p> <p>If you don't specify <code>MaxResults</code>, the request retrieves all available results in a single response.</p>",
        }),
    )
    .exactOptional(),
})

export type ListServicesRequest = z.infer<typeof ListServicesRequestSchema>

export const ListTagsForResourceResponseSchema = z.object({
  Tags: z
    .intersection(
      TagListSchema,
      z
        .any()
        .meta({
          description: 'A list of the tag key-value pairs that are associated with the resource.',
        }),
    )
    .exactOptional(),
})

export type ListTagsForResourceResponse = z.infer<typeof ListTagsForResourceResponseSchema>

export const ListTagsForResourceRequestSchema = z.object({
  ResourceArn: z.intersection(
    AppRunnerResourceArnSchema,
    z
      .any()
      .meta({
        description:
          '<p>The Amazon Resource Name (ARN) of the resource that a tag list is requested for.</p> <p>It must be the ARN of an App Runner resource.</p>',
      }),
  ),
})

export type ListTagsForResourceRequest = z.infer<typeof ListTagsForResourceRequestSchema>

export const VpcConnectorsSchema = z.array(VpcConnectorSchema)

export type VpcConnectors = z.infer<typeof VpcConnectorsSchema>

export const ListVpcConnectorsResponseSchema = z.object({
  VpcConnectors: z.intersection(
    VpcConnectorsSchema,
    z
      .any()
      .meta({
        description:
          'A list of information records for VPC connectors. In a paginated request, the request returns up to <code>MaxResults</code> records for each call.',
      }),
  ),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            "The token that you can pass in a subsequent request to get the next result page. It's returned in a paginated request.",
        }),
    )
    .exactOptional(),
})

export type ListVpcConnectorsResponse = z.infer<typeof ListVpcConnectorsResponseSchema>

export const ListVpcConnectorsRequestSchema = z.object({
  MaxResults: z
    .intersection(
      MaxResultsSchema,
      z
        .any()
        .meta({
          description:
            "<p>The maximum number of results to include in each response (result page). It's used for a paginated request.</p> <p>If you don't specify <code>MaxResults</code>, the request retrieves all available results in a single response.</p>",
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            "<p>A token from a previous result page. It's used for a paginated request. The request retrieves the next result page. All other parameter values must be identical to the ones that are specified in the initial request.</p> <p>If you don't specify <code>NextToken</code>, the request retrieves the first result page.</p>",
        }),
    )
    .exactOptional(),
})

export type ListVpcConnectorsRequest = z.infer<typeof ListVpcConnectorsRequestSchema>

export const VpcIngressConnectionSummarySchema = z
  .object({
    VpcIngressConnectionArn: z
      .intersection(
        AppRunnerResourceArnSchema,
        z
          .any()
          .meta({ description: 'The Amazon Resource Name (ARN) of the VPC Ingress Connection. ' }),
      )
      .exactOptional(),
    ServiceArn: z
      .intersection(
        AppRunnerResourceArnSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the service associated with the VPC Ingress Connection. ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Provides summary information about an VPC Ingress Connection, which includes its VPC Ingress Connection ARN and its associated Service ARN.',
  })

export type VpcIngressConnectionSummary = z.infer<typeof VpcIngressConnectionSummarySchema>

export const VpcIngressConnectionSummaryListSchema = z.array(VpcIngressConnectionSummarySchema)

export type VpcIngressConnectionSummaryList = z.infer<typeof VpcIngressConnectionSummaryListSchema>

export const ListVpcIngressConnectionsResponseSchema = z.object({
  VpcIngressConnectionSummaryList: z.intersection(
    VpcIngressConnectionSummaryListSchema,
    z
      .any()
      .meta({
        description:
          'A list of summary information records for VPC Ingress Connections. In a paginated request, the request returns up to <code>MaxResults</code> records for each call.',
      }),
  ),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            "The token that you can pass in a subsequent request to get the next result page. It's returned in a paginated request.",
        }),
    )
    .exactOptional(),
})

export type ListVpcIngressConnectionsResponse = z.infer<
  typeof ListVpcIngressConnectionsResponseSchema
>

export const ListVpcIngressConnectionsFilterSchema = z
  .object({
    ServiceArn: z
      .intersection(
        AppRunnerResourceArnSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of a service to filter by. ' }),
      )
      .exactOptional(),
    VpcEndpointId: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The ID of a VPC Endpoint to filter by. ' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Returns a list of VPC Ingress Connections based on the filter provided. It can return either <code>ServiceArn</code> or <code>VpcEndpointId</code>, or both.',
  })

export type ListVpcIngressConnectionsFilter = z.infer<typeof ListVpcIngressConnectionsFilterSchema>

export const ListVpcIngressConnectionsRequestSchema = z.object({
  Filter: z
    .intersection(
      ListVpcIngressConnectionsFilterSchema,
      z
        .any()
        .meta({
          description:
            'The VPC Ingress Connections to be listed based on either the Service Arn or Vpc Endpoint Id, or both.',
        }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      MaxResultsSchema,
      z
        .any()
        .meta({
          description:
            "<p>The maximum number of results to include in each response (result page). It's used for a paginated request.</p> <p>If you don't specify <code>MaxResults</code>, the request retrieves all available results in a single response.</p>",
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            "<p>A token from a previous result page. It's used for a paginated request. The request retrieves the next result page. All other parameter values must be identical to the ones that are specified in the initial request.</p> <p>If you don't specify <code>NextToken</code>, the request retrieves the first result page.</p>",
        }),
    )
    .exactOptional(),
})

export type ListVpcIngressConnectionsRequest = z.infer<
  typeof ListVpcIngressConnectionsRequestSchema
>

export const PauseServiceResponseSchema = z.object({
  Service: z.intersection(
    ServiceSchema,
    z
      .any()
      .meta({
        description: 'A description of the App Runner service that this request just paused.',
      }),
  ),
  OperationId: z
    .intersection(
      UUIDSchema,
      z
        .any()
        .meta({
          description:
            "The unique ID of the asynchronous operation that this request started. You can use it combined with the <a>ListOperations</a> call to track the operation's progress.",
        }),
    )
    .exactOptional(),
})

export type PauseServiceResponse = z.infer<typeof PauseServiceResponseSchema>

export const PauseServiceRequestSchema = z.object({
  ServiceArn: z.intersection(
    AppRunnerResourceArnSchema,
    z
      .any()
      .meta({
        description:
          'The Amazon Resource Name (ARN) of the App Runner service that you want to pause.',
      }),
  ),
})

export type PauseServiceRequest = z.infer<typeof PauseServiceRequestSchema>

export const ResumeServiceResponseSchema = z.object({
  Service: z.intersection(
    ServiceSchema,
    z
      .any()
      .meta({
        description: 'A description of the App Runner service that this request just resumed.',
      }),
  ),
  OperationId: z
    .intersection(
      UUIDSchema,
      z
        .any()
        .meta({
          description:
            "The unique ID of the asynchronous operation that this request started. You can use it combined with the <a>ListOperations</a> call to track the operation's progress.",
        }),
    )
    .exactOptional(),
})

export type ResumeServiceResponse = z.infer<typeof ResumeServiceResponseSchema>

export const ResumeServiceRequestSchema = z.object({
  ServiceArn: z.intersection(
    AppRunnerResourceArnSchema,
    z
      .any()
      .meta({
        description:
          'The Amazon Resource Name (ARN) of the App Runner service that you want to resume.',
      }),
  ),
})

export type ResumeServiceRequest = z.infer<typeof ResumeServiceRequestSchema>

export const StartDeploymentResponseSchema = z.object({
  OperationId: z.intersection(
    UUIDSchema,
    z
      .any()
      .meta({
        description:
          "The unique ID of the asynchronous operation that this request started. You can use it combined with the <a>ListOperations</a> call to track the operation's progress.",
      }),
  ),
})

export type StartDeploymentResponse = z.infer<typeof StartDeploymentResponseSchema>

export const StartDeploymentRequestSchema = z.object({
  ServiceArn: z.intersection(
    AppRunnerResourceArnSchema,
    z
      .any()
      .meta({
        description:
          'The Amazon Resource Name (ARN) of the App Runner service that you want to manually deploy to.',
      }),
  ),
})

export type StartDeploymentRequest = z.infer<typeof StartDeploymentRequestSchema>

export const TagResourceResponseSchema = z.object({})

export type TagResourceResponse = z.infer<typeof TagResourceResponseSchema>

export const TagResourceRequestSchema = z.object({
  ResourceArn: z.intersection(
    AppRunnerResourceArnSchema,
    z
      .any()
      .meta({
        description:
          '<p>The Amazon Resource Name (ARN) of the resource that you want to update tags for.</p> <p>It must be the ARN of an App Runner resource.</p>',
      }),
  ),
  Tags: z.intersection(
    TagListSchema,
    z
      .any()
      .meta({
        description:
          'A list of tag key-value pairs to add or update. If a key is new to the resource, the tag is added with the provided value. If a key is already associated with the resource, the value of the tag is updated.',
      }),
  ),
})

export type TagResourceRequest = z.infer<typeof TagResourceRequestSchema>

export const UntagResourceResponseSchema = z.object({})

export type UntagResourceResponse = z.infer<typeof UntagResourceResponseSchema>

export const TagKeyListSchema = z.array(TagKeySchema)

export type TagKeyList = z.infer<typeof TagKeyListSchema>

export const UntagResourceRequestSchema = z.object({
  ResourceArn: z.intersection(
    AppRunnerResourceArnSchema,
    z
      .any()
      .meta({
        description:
          '<p>The Amazon Resource Name (ARN) of the resource that you want to remove tags from.</p> <p>It must be the ARN of an App Runner resource.</p>',
      }),
  ),
  TagKeys: z.intersection(
    TagKeyListSchema,
    z.any().meta({ description: 'A list of tag keys that you want to remove.' }),
  ),
})

export type UntagResourceRequest = z.infer<typeof UntagResourceRequestSchema>

export const UpdateServiceResponseSchema = z.object({
  Service: z.intersection(
    ServiceSchema,
    z
      .any()
      .meta({
        description:
          'A description of the App Runner service updated by this request. All configuration values in the returned <code>Service</code> structure reflect configuration changes that are being applied by this request.',
      }),
  ),
  OperationId: z.intersection(
    UUIDSchema,
    z
      .any()
      .meta({
        description:
          "The unique ID of the asynchronous operation that this request started. You can use it combined with the <a>ListOperations</a> call to track the operation's progress.",
      }),
  ),
})

export type UpdateServiceResponse = z.infer<typeof UpdateServiceResponseSchema>

export const UpdateServiceRequestSchema = z.object({
  ServiceArn: z.intersection(
    AppRunnerResourceArnSchema,
    z
      .any()
      .meta({
        description:
          'The Amazon Resource Name (ARN) of the App Runner service that you want to update.',
      }),
  ),
  SourceConfiguration: z
    .intersection(
      SourceConfigurationSchema,
      z
        .any()
        .meta({
          description:
            "<p>The source configuration to apply to the App Runner service.</p> <p>You can change the configuration of the code or image repository that the service uses. However, you can't switch from code to image or the other way around. This means that you must provide the same structure member of <code>SourceConfiguration</code> that you originally included when you created the service. Specifically, you can include either <code>CodeRepository</code> or <code>ImageRepository</code>. To update the source configuration, set the values to members of the structure that you include.</p>",
        }),
    )
    .exactOptional(),
  InstanceConfiguration: z
    .intersection(
      InstanceConfigurationSchema,
      z
        .any()
        .meta({
          description:
            'The runtime configuration to apply to instances (scaling units) of your service.',
        }),
    )
    .exactOptional(),
  AutoScalingConfigurationArn: z
    .intersection(
      AppRunnerResourceArnSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of an App Runner automatic scaling configuration resource that you want to associate with the App Runner service.',
        }),
    )
    .exactOptional(),
  HealthCheckConfiguration: z
    .intersection(
      HealthCheckConfigurationSchema,
      z
        .any()
        .meta({
          description:
            'The settings for the health check that App Runner performs to monitor the health of the App Runner service.',
        }),
    )
    .exactOptional(),
  NetworkConfiguration: z
    .intersection(
      NetworkConfigurationSchema,
      z
        .any()
        .meta({
          description:
            'Configuration settings related to network traffic of the web application that the App Runner service runs.',
        }),
    )
    .exactOptional(),
  ObservabilityConfiguration: z
    .intersection(
      ServiceObservabilityConfigurationSchema,
      z.any().meta({ description: 'The observability configuration of your service.' }),
    )
    .exactOptional(),
})

export type UpdateServiceRequest = z.infer<typeof UpdateServiceRequestSchema>

export const UpdateVpcIngressConnectionResponseSchema = z.object({
  VpcIngressConnection: z.intersection(
    VpcIngressConnectionSchema,
    z
      .any()
      .meta({
        description:
          "A description of the App Runner VPC Ingress Connection resource that's updated by this request.",
      }),
  ),
})

export type UpdateVpcIngressConnectionResponse = z.infer<
  typeof UpdateVpcIngressConnectionResponseSchema
>

export const UpdateVpcIngressConnectionRequestSchema = z.object({
  VpcIngressConnectionArn: z.intersection(
    AppRunnerResourceArnSchema,
    z
      .any()
      .meta({
        description:
          'The Amazon Resource Name (Arn) for the App Runner VPC Ingress Connection resource that you want to update.',
      }),
  ),
  IngressVpcConfiguration: z.intersection(
    IngressVpcConfigurationSchema,
    z
      .any()
      .meta({
        description:
          'Specifications for the customer’s Amazon VPC and the related Amazon Web Services PrivateLink VPC endpoint that are used to update the VPC Ingress Connection resource.',
      }),
  ),
})

export type UpdateVpcIngressConnectionRequest = z.infer<
  typeof UpdateVpcIngressConnectionRequestSchema
>

export const RuntimeEnvironmentSecretsNameSchema = z.string().min(1).max(2048)

export type RuntimeEnvironmentSecretsName = z.infer<typeof RuntimeEnvironmentSecretsNameSchema>

export const RuntimeEnvironmentVariablesKeySchema = z.string().regex(/.*/).min(1).max(51200)

export type RuntimeEnvironmentVariablesKey = z.infer<typeof RuntimeEnvironmentVariablesKeySchema>

export const XAmzContentSha256ParamsSchema = z.string()
export const XAmzDateParamsSchema = z.string()
export const XAmzAlgorithmParamsSchema = z.string()
export const XAmzCredentialParamsSchema = z.string()
export const XAmzSecurityTokenParamsSchema = z.string()
export const XAmzSignatureParamsSchema = z.string()
export const XAmzSignedHeadersParamsSchema = z.string()

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}

export const postXAmzTargetAppRunnerAssociateCustomDomainHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AppRunner.AssociateCustomDomain'),
  }),
  json: AssociateCustomDomainRequestSchema,
  response: AssociateCustomDomainResponseSchema,
})

export const postXAmzTargetAppRunnerCreateAutoScalingConfigurationHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AppRunner.CreateAutoScalingConfiguration'),
  }),
  json: CreateAutoScalingConfigurationRequestSchema,
  response: CreateAutoScalingConfigurationResponseSchema,
})

export const postXAmzTargetAppRunnerCreateConnectionHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AppRunner.CreateConnection'),
  }),
  json: CreateConnectionRequestSchema,
  response: CreateConnectionResponseSchema,
})

export const postXAmzTargetAppRunnerCreateObservabilityConfigurationHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AppRunner.CreateObservabilityConfiguration'),
  }),
  json: CreateObservabilityConfigurationRequestSchema,
  response: CreateObservabilityConfigurationResponseSchema,
})

export const postXAmzTargetAppRunnerCreateServiceHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AppRunner.CreateService'),
  }),
  json: CreateServiceRequestSchema,
  response: CreateServiceResponseSchema,
})

export const postXAmzTargetAppRunnerCreateVpcConnectorHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AppRunner.CreateVpcConnector'),
  }),
  json: CreateVpcConnectorRequestSchema,
  response: CreateVpcConnectorResponseSchema,
})

export const postXAmzTargetAppRunnerCreateVpcIngressConnectionHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AppRunner.CreateVpcIngressConnection'),
  }),
  json: CreateVpcIngressConnectionRequestSchema,
  response: CreateVpcIngressConnectionResponseSchema,
})

export const postXAmzTargetAppRunnerDeleteAutoScalingConfigurationHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AppRunner.DeleteAutoScalingConfiguration'),
  }),
  json: DeleteAutoScalingConfigurationRequestSchema,
  response: DeleteAutoScalingConfigurationResponseSchema,
})

export const postXAmzTargetAppRunnerDeleteConnectionHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AppRunner.DeleteConnection'),
  }),
  json: DeleteConnectionRequestSchema,
  response: DeleteConnectionResponseSchema,
})

export const postXAmzTargetAppRunnerDeleteObservabilityConfigurationHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AppRunner.DeleteObservabilityConfiguration'),
  }),
  json: DeleteObservabilityConfigurationRequestSchema,
  response: DeleteObservabilityConfigurationResponseSchema,
})

export const postXAmzTargetAppRunnerDeleteServiceHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AppRunner.DeleteService'),
  }),
  json: DeleteServiceRequestSchema,
  response: DeleteServiceResponseSchema,
})

export const postXAmzTargetAppRunnerDeleteVpcConnectorHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AppRunner.DeleteVpcConnector'),
  }),
  json: DeleteVpcConnectorRequestSchema,
  response: DeleteVpcConnectorResponseSchema,
})

export const postXAmzTargetAppRunnerDeleteVpcIngressConnectionHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AppRunner.DeleteVpcIngressConnection'),
  }),
  json: DeleteVpcIngressConnectionRequestSchema,
  response: DeleteVpcIngressConnectionResponseSchema,
})

export const postXAmzTargetAppRunnerDescribeAutoScalingConfigurationHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AppRunner.DescribeAutoScalingConfiguration'),
  }),
  json: DescribeAutoScalingConfigurationRequestSchema,
  response: DescribeAutoScalingConfigurationResponseSchema,
})

export const postXAmzTargetAppRunnerDescribeCustomDomainsHandler = defineHandler({
  query: z.object({
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AppRunner.DescribeCustomDomains'),
  }),
  json: DescribeCustomDomainsRequestSchema,
  response: DescribeCustomDomainsResponseSchema,
})

export const postXAmzTargetAppRunnerDescribeObservabilityConfigurationHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AppRunner.DescribeObservabilityConfiguration'),
  }),
  json: DescribeObservabilityConfigurationRequestSchema,
  response: DescribeObservabilityConfigurationResponseSchema,
})

export const postXAmzTargetAppRunnerDescribeServiceHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AppRunner.DescribeService'),
  }),
  json: DescribeServiceRequestSchema,
  response: DescribeServiceResponseSchema,
})

export const postXAmzTargetAppRunnerDescribeVpcConnectorHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AppRunner.DescribeVpcConnector'),
  }),
  json: DescribeVpcConnectorRequestSchema,
  response: DescribeVpcConnectorResponseSchema,
})

export const postXAmzTargetAppRunnerDescribeVpcIngressConnectionHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AppRunner.DescribeVpcIngressConnection'),
  }),
  json: DescribeVpcIngressConnectionRequestSchema,
  response: DescribeVpcIngressConnectionResponseSchema,
})

export const postXAmzTargetAppRunnerDisassociateCustomDomainHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AppRunner.DisassociateCustomDomain'),
  }),
  json: DisassociateCustomDomainRequestSchema,
  response: DisassociateCustomDomainResponseSchema,
})

export const postXAmzTargetAppRunnerListAutoScalingConfigurationsHandler = defineHandler({
  query: z.object({
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AppRunner.ListAutoScalingConfigurations'),
  }),
  json: ListAutoScalingConfigurationsRequestSchema,
  response: ListAutoScalingConfigurationsResponseSchema,
})

export const postXAmzTargetAppRunnerListConnectionsHandler = defineHandler({
  query: z.object({
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AppRunner.ListConnections'),
  }),
  json: ListConnectionsRequestSchema,
  response: ListConnectionsResponseSchema,
})

export const postXAmzTargetAppRunnerListObservabilityConfigurationsHandler = defineHandler({
  query: z.object({
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AppRunner.ListObservabilityConfigurations'),
  }),
  json: ListObservabilityConfigurationsRequestSchema,
  response: ListObservabilityConfigurationsResponseSchema,
})

export const postXAmzTargetAppRunnerListOperationsHandler = defineHandler({
  query: z.object({
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AppRunner.ListOperations'),
  }),
  json: ListOperationsRequestSchema,
  response: ListOperationsResponseSchema,
})

export const postXAmzTargetAppRunnerListServicesHandler = defineHandler({
  query: z.object({
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AppRunner.ListServices'),
  }),
  json: ListServicesRequestSchema,
  response: ListServicesResponseSchema,
})

export const postXAmzTargetAppRunnerListTagsForResourceHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AppRunner.ListTagsForResource'),
  }),
  json: ListTagsForResourceRequestSchema,
  response: ListTagsForResourceResponseSchema,
})

export const postXAmzTargetAppRunnerListVpcConnectorsHandler = defineHandler({
  query: z.object({
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AppRunner.ListVpcConnectors'),
  }),
  json: ListVpcConnectorsRequestSchema,
  response: ListVpcConnectorsResponseSchema,
})

export const postXAmzTargetAppRunnerListVpcIngressConnectionsHandler = defineHandler({
  query: z.object({
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AppRunner.ListVpcIngressConnections'),
  }),
  json: ListVpcIngressConnectionsRequestSchema,
  response: ListVpcIngressConnectionsResponseSchema,
})

export const postXAmzTargetAppRunnerPauseServiceHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AppRunner.PauseService'),
  }),
  json: PauseServiceRequestSchema,
  response: PauseServiceResponseSchema,
})

export const postXAmzTargetAppRunnerResumeServiceHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AppRunner.ResumeService'),
  }),
  json: ResumeServiceRequestSchema,
  response: ResumeServiceResponseSchema,
})

export const postXAmzTargetAppRunnerStartDeploymentHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AppRunner.StartDeployment'),
  }),
  json: StartDeploymentRequestSchema,
  response: StartDeploymentResponseSchema,
})

export const postXAmzTargetAppRunnerTagResourceHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AppRunner.TagResource'),
  }),
  json: TagResourceRequestSchema,
  response: TagResourceResponseSchema,
})

export const postXAmzTargetAppRunnerUntagResourceHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AppRunner.UntagResource'),
  }),
  json: UntagResourceRequestSchema,
  response: UntagResourceResponseSchema,
})

export const postXAmzTargetAppRunnerUpdateServiceHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AppRunner.UpdateService'),
  }),
  json: UpdateServiceRequestSchema,
  response: UpdateServiceResponseSchema,
})

export const postXAmzTargetAppRunnerUpdateVpcIngressConnectionHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AppRunner.UpdateVpcIngressConnection'),
  }),
  json: UpdateVpcIngressConnectionRequestSchema,
  response: UpdateVpcIngressConnectionResponseSchema,
})
