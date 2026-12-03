import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const OperationIdSchema = z.string().max(255)

export type OperationId = z.infer<typeof OperationIdSchema>

export const CreateHttpNamespaceResponseSchema = z
  .object({
    OperationId: z
      .intersection(
        OperationIdSchema,
        z
          .any()
          .meta({
            description:
              'A value that you can use to determine whether the request completed successfully. To get the status of the operation, see <a href="https://docs.aws.amazon.com/cloud-map/latest/api/API_GetOperation.html">GetOperation</a>.',
          }),
      )
      .exactOptional(),
  })
  .meta({ examples: [{ OperationId: 'httpvoqozuhfet5kzxoxg-a-response-example' }] })

export type CreateHttpNamespaceResponse = z.infer<typeof CreateHttpNamespaceResponseSchema>

export const NamespaceNameHttpSchema = z
  .string()
  .regex(/^[!-~]{1,1024}$/)
  .max(1024)

export type NamespaceNameHttp = z.infer<typeof NamespaceNameHttpSchema>

export const ResourceIdSchema = z.string().max(64)

export type ResourceId = z.infer<typeof ResourceIdSchema>

export const ResourceDescriptionSchema = z.string().max(1024)

export type ResourceDescription = z.infer<typeof ResourceDescriptionSchema>

export const TagKeySchema = z.string().min(1).max(128)

export type TagKey = z.infer<typeof TagKeySchema>

export const TagValueSchema = z.string().min(0).max(256)

export type TagValue = z.infer<typeof TagValueSchema>

export const TagSchema = z
  .object({
    Key: z.intersection(
      TagKeySchema,
      z.any().meta({ description: 'The key identifier, or name, of the tag.' }),
    ),
    Value: z.intersection(
      TagValueSchema,
      z
        .any()
        .meta({
          description:
            "The string value that's associated with the key of the tag. You can set the value of a tag to an empty string, but you can't set the value of a tag to null.",
        }),
    ),
  })
  .meta({ description: "A custom key-value pair that's associated with a resource." })

export type Tag = z.infer<typeof TagSchema>

export const TagListSchema = z.array(TagSchema).min(0).max(200)

export type TagList = z.infer<typeof TagListSchema>

export const CreateHttpNamespaceRequestSchema = z.object({
  Name: z.intersection(
    NamespaceNameHttpSchema,
    z.any().meta({ description: 'The name that you want to assign to this namespace.' }),
  ),
  CreatorRequestId: z
    .intersection(
      ResourceIdSchema,
      z
        .any()
        .meta({
          description:
            'A unique string that identifies the request and that allows failed <code>CreateHttpNamespace</code> requests to be retried without the risk of running the operation twice. <code>CreatorRequestId</code> can be any unique string (for example, a date/time stamp).',
        }),
    )
    .exactOptional(),
  Description: z
    .intersection(
      ResourceDescriptionSchema,
      z.any().meta({ description: 'A description for the namespace.' }),
    )
    .exactOptional(),
  Tags: z
    .intersection(
      TagListSchema,
      z
        .any()
        .meta({
          description:
            'The tags to add to the namespace. Each tag consists of a key and an optional value that you define. Tags keys can be up to 128 characters in length, and tag values can be up to 256 characters in length.',
        }),
    )
    .exactOptional(),
})

export type CreateHttpNamespaceRequest = z.infer<typeof CreateHttpNamespaceRequestSchema>

export const InvalidInputSchema = z.any()

export type InvalidInput = z.infer<typeof InvalidInputSchema>

export const NamespaceAlreadyExistsSchema = z.any()

export type NamespaceAlreadyExists = z.infer<typeof NamespaceAlreadyExistsSchema>

export const ResourceLimitExceededSchema = z.any()

export type ResourceLimitExceeded = z.infer<typeof ResourceLimitExceededSchema>

export const DuplicateRequestSchema = z.any()

export type DuplicateRequest = z.infer<typeof DuplicateRequestSchema>

export const TooManyTagsExceptionSchema = z.any()

export type TooManyTagsException = z.infer<typeof TooManyTagsExceptionSchema>

export const CreatePrivateDnsNamespaceResponseSchema = z
  .object({
    OperationId: z
      .intersection(
        OperationIdSchema,
        z
          .any()
          .meta({
            description:
              'A value that you can use to determine whether the request completed successfully. To get the status of the operation, see <a href="https://docs.aws.amazon.com/cloud-map/latest/api/API_GetOperation.html">GetOperation</a>.',
          }),
      )
      .exactOptional(),
  })
  .meta({ examples: [{ OperationId: 'gv4g5meo7ndmeh4fqskygvk23d2fijwa-k9302yzd' }] })

export type CreatePrivateDnsNamespaceResponse = z.infer<
  typeof CreatePrivateDnsNamespaceResponseSchema
>

export const NamespaceNamePrivateSchema = z
  .string()
  .regex(/^[!-~]{1,253}$/)
  .max(253)

export type NamespaceNamePrivate = z.infer<typeof NamespaceNamePrivateSchema>

export const RecordTTLSchema = z.int().min(0).max(2147483647)

export type RecordTTL = z.infer<typeof RecordTTLSchema>

export const SOASchema = z
  .object({
    TTL: z.intersection(
      RecordTTLSchema,
      z.any().meta({ description: 'The time to live (TTL) for purposes of negative caching.' }),
    ),
  })
  .meta({
    description: 'Start of Authority (SOA) properties for a public or private DNS namespace.',
  })

export type SOA = z.infer<typeof SOASchema>

export const PrivateDnsPropertiesMutableSchema = z
  .object({
    SOA: z.intersection(
      SOASchema,
      z
        .any()
        .meta({
          description:
            'Fields for the Start of Authority (SOA) record for the hosted zone for the private DNS namespace.',
        }),
    ),
  })
  .meta({ description: 'DNS properties for the private DNS namespace.' })

export type PrivateDnsPropertiesMutable = z.infer<typeof PrivateDnsPropertiesMutableSchema>

export const PrivateDnsNamespacePropertiesSchema = z
  .object({
    DnsProperties: z.intersection(
      PrivateDnsPropertiesMutableSchema,
      z.any().meta({ description: 'DNS properties for the private DNS namespace.' }),
    ),
  })
  .meta({ description: 'DNS properties for the private DNS namespace.' })

export type PrivateDnsNamespaceProperties = z.infer<typeof PrivateDnsNamespacePropertiesSchema>

export const CreatePrivateDnsNamespaceRequestSchema = z.object({
  Name: z.intersection(
    NamespaceNamePrivateSchema,
    z
      .any()
      .meta({
        description:
          'The name that you want to assign to this namespace. When you create a private DNS namespace, Cloud Map automatically creates an Amazon Route 53 private hosted zone that has the same name as the namespace.',
      }),
  ),
  CreatorRequestId: z
    .intersection(
      ResourceIdSchema,
      z
        .any()
        .meta({
          description:
            'A unique string that identifies the request and that allows failed <code>CreatePrivateDnsNamespace</code> requests to be retried without the risk of running the operation twice. <code>CreatorRequestId</code> can be any unique string (for example, a date/timestamp).',
        }),
    )
    .exactOptional(),
  Description: z
    .intersection(
      ResourceDescriptionSchema,
      z.any().meta({ description: 'A description for the namespace.' }),
    )
    .exactOptional(),
  Vpc: z.intersection(
    ResourceIdSchema,
    z
      .any()
      .meta({
        description: 'The ID of the Amazon VPC that you want to associate the namespace with.',
      }),
  ),
  Tags: z
    .intersection(
      TagListSchema,
      z
        .any()
        .meta({
          description:
            'The tags to add to the namespace. Each tag consists of a key and an optional value that you define. Tags keys can be up to 128 characters in length, and tag values can be up to 256 characters in length.',
        }),
    )
    .exactOptional(),
  Properties: z
    .intersection(
      PrivateDnsNamespacePropertiesSchema,
      z.any().meta({ description: 'Properties for the private DNS namespace.' }),
    )
    .exactOptional(),
})

export type CreatePrivateDnsNamespaceRequest = z.infer<
  typeof CreatePrivateDnsNamespaceRequestSchema
>

export const CreatePublicDnsNamespaceResponseSchema = z
  .object({
    OperationId: z
      .intersection(
        OperationIdSchema,
        z
          .any()
          .meta({
            description:
              'A value that you can use to determine whether the request completed successfully. To get the status of the operation, see <a href="https://docs.aws.amazon.com/cloud-map/latest/api/API_GetOperation.html">GetOperation</a>.',
          }),
      )
      .exactOptional(),
  })
  .meta({ examples: [{ OperationId: 'dns2voqozuhfet5kzxoxg-a-response-example' }] })

export type CreatePublicDnsNamespaceResponse = z.infer<
  typeof CreatePublicDnsNamespaceResponseSchema
>

export const NamespaceNamePublicSchema = z
  .string()
  .regex(
    /^([a-zA-Z0-9]([a-zA-Z0-9\-]{0,61}[a-zA-Z0-9])?\.)+[a-zA-Z0-9]([a-zA-Z0-9\-]{0,61}[a-zA-Z0-9])?$/,
  )
  .max(253)

export type NamespaceNamePublic = z.infer<typeof NamespaceNamePublicSchema>

export const PublicDnsPropertiesMutableSchema = z
  .object({
    SOA: z.intersection(
      SOASchema,
      z
        .any()
        .meta({
          description:
            'Start of Authority (SOA) record for the hosted zone for the public DNS namespace.',
        }),
    ),
  })
  .meta({ description: 'DNS properties for the public DNS namespace.' })

export type PublicDnsPropertiesMutable = z.infer<typeof PublicDnsPropertiesMutableSchema>

export const PublicDnsNamespacePropertiesSchema = z
  .object({
    DnsProperties: z.intersection(
      PublicDnsPropertiesMutableSchema,
      z.any().meta({ description: 'DNS properties for the public DNS namespace.' }),
    ),
  })
  .meta({ description: 'DNS properties for the public DNS namespace.' })

export type PublicDnsNamespaceProperties = z.infer<typeof PublicDnsNamespacePropertiesSchema>

export const CreatePublicDnsNamespaceRequestSchema = z.object({
  Name: z.intersection(
    NamespaceNamePublicSchema,
    z
      .any()
      .meta({
        description:
          '<p>The name that you want to assign to this namespace.</p> <note> <p>Do not include sensitive information in the name. The name is publicly available using DNS queries.</p> </note>',
      }),
  ),
  CreatorRequestId: z
    .intersection(
      ResourceIdSchema,
      z
        .any()
        .meta({
          description:
            'A unique string that identifies the request and that allows failed <code>CreatePublicDnsNamespace</code> requests to be retried without the risk of running the operation twice. <code>CreatorRequestId</code> can be any unique string (for example, a date/timestamp).',
        }),
    )
    .exactOptional(),
  Description: z
    .intersection(
      ResourceDescriptionSchema,
      z.any().meta({ description: 'A description for the namespace.' }),
    )
    .exactOptional(),
  Tags: z
    .intersection(
      TagListSchema,
      z
        .any()
        .meta({
          description:
            'The tags to add to the namespace. Each tag consists of a key and an optional value that you define. Tags keys can be up to 128 characters in length, and tag values can be up to 256 characters in length.',
        }),
    )
    .exactOptional(),
  Properties: z
    .intersection(
      PublicDnsNamespacePropertiesSchema,
      z.any().meta({ description: 'Properties for the public DNS namespace.' }),
    )
    .exactOptional(),
})

export type CreatePublicDnsNamespaceRequest = z.infer<typeof CreatePublicDnsNamespaceRequestSchema>

export const ArnSchema = z.string().max(255)

export type Arn = z.infer<typeof ArnSchema>

export const ServiceNameSchema = z
  .string()
  .regex(
    /((?=^.{1,127}$)^([a-zA-Z0-9_][a-zA-Z0-9-_]{0,61}[a-zA-Z0-9_]|[a-zA-Z0-9])(\.([a-zA-Z0-9_][a-zA-Z0-9-_]{0,61}[a-zA-Z0-9_]|[a-zA-Z0-9]))*$)|(^\.$)/,
  )

export type ServiceName = z.infer<typeof ServiceNameSchema>

export const ResourceCountSchema = z.int()

export type ResourceCount = z.infer<typeof ResourceCountSchema>

export const RoutingPolicySchema = z.enum(['MULTIVALUE', 'WEIGHTED'])

export type RoutingPolicy = z.infer<typeof RoutingPolicySchema>

export const RecordTypeSchema = z.enum(['SRV', 'A', 'AAAA', 'CNAME'])

export type RecordType = z.infer<typeof RecordTypeSchema>

export const DnsRecordSchema = z
  .object({
    Type: z.intersection(
      RecordTypeSchema,
      z
        .any()
        .meta({
          description:
            '<p>The type of the resource, which indicates the type of value that Route 53 returns in response to DNS queries. You can specify values for <code>Type</code> in the following combinations:</p> <ul> <li> <p> <b> <code>A</code> </b> </p> </li> <li> <p> <b> <code>AAAA</code> </b> </p> </li> <li> <p> <b> <code>A</code> </b> and <b> <code>AAAA</code> </b> </p> </li> <li> <p> <b> <code>SRV</code> </b> </p> </li> <li> <p> <b> <code>CNAME</code> </b> </p> </li> </ul> <p>If you want Cloud Map to create a Route 53 alias record when you register an instance, specify <code>A</code> or <code>AAAA</code> for <code>Type</code>.</p> <p>You specify other settings, such as the IP address for <code>A</code> and <code>AAAA</code> records, when you register an instance. For more information, see <a href="https://docs.aws.amazon.com/cloud-map/latest/api/API_RegisterInstance.html">RegisterInstance</a>.</p> <p>The following values are supported:</p> <dl> <dt>A</dt> <dd> <p>Route 53 returns the IP address of the resource in IPv4 format, such as 192.0.2.44.</p> </dd> <dt>AAAA</dt> <dd> <p>Route 53 returns the IP address of the resource in IPv6 format, such as 2001:0db8:85a3:0000:0000:abcd:0001:2345.</p> </dd> <dt>CNAME</dt> <dd> <p>Route 53 returns the domain name of the resource, such as www.example.com. Note the following:</p> <ul> <li> <p>You specify the domain name that you want to route traffic to when you register an instance. For more information, see <a href="https://docs.aws.amazon.com/cloud-map/latest/api/API_RegisterInstance.html#cloudmap-RegisterInstance-request-Attributes">Attributes</a> in the topic <a href="https://docs.aws.amazon.com/cloud-map/latest/api/API_RegisterInstance.html">RegisterInstance</a>.</p> </li> <li> <p>You must specify <code>WEIGHTED</code> for the value of <code>RoutingPolicy</code>.</p> </li> <li> <p>You can\'t specify both <code>CNAME</code> for <code>Type</code> and settings for <code>HealthCheckConfig</code>. If you do, the request will fail with an <code>InvalidInput</code> error.</p> </li> </ul> </dd> <dt>SRV</dt> <dd> <p>Route 53 returns the value for an <code>SRV</code> record. The value for an <code>SRV</code> record uses the following values:</p> <p> <code>priority weight port service-hostname</code> </p> <p>Note the following about the values:</p> <ul> <li> <p>The values of <code>priority</code> and <code>weight</code> are both set to <code>1</code> and can\'t be changed. </p> </li> <li> <p>The value of <code>port</code> comes from the value that you specify for the <code>AWS_INSTANCE_PORT</code> attribute when you submit a <a href="https://docs.aws.amazon.com/cloud-map/latest/api/API_RegisterInstance.html">RegisterInstance</a> request.</p> </li> <li> <p>The value of <code>service-hostname</code> is a concatenation of the following values:</p> <ul> <li> <p>The value that you specify for <code>InstanceId</code> when you register an instance.</p> </li> <li> <p>The name of the service.</p> </li> <li> <p>The name of the namespace. </p> </li> </ul> <p>For example, if the value of <code>InstanceId</code> is <code>test</code>, the name of the service is <code>backend</code>, and the name of the namespace is <code>example.com</code>, the value of <code>service-hostname</code> is the following:</p> <p> <code>test.backend.example.com</code> </p> </li> </ul> <p>If you specify settings for an <code>SRV</code> record, note the following:</p> <ul> <li> <p>If you specify values for <code>AWS_INSTANCE_IPV4</code>, <code>AWS_INSTANCE_IPV6</code>, or both in the <code>RegisterInstance</code> request, Cloud Map automatically creates <code>A</code> and/or <code>AAAA</code> records that have the same name as the value of <code>service-hostname</code> in the <code>SRV</code> record. You can ignore these records.</p> </li> <li> <p>If you\'re using a system that requires a specific <code>SRV</code> format, such as HAProxy, see the <a href="https://docs.aws.amazon.com/cloud-map/latest/api/API_CreateService.html#cloudmap-CreateService-request-Name">Name</a> element in the documentation about <code>CreateService</code> for information about how to specify the correct name format.</p> </li> </ul> </dd> </dl>',
        }),
    ),
    TTL: z.intersection(
      RecordTTLSchema,
      z
        .any()
        .meta({
          description:
            '<p>The amount of time, in seconds, that you want DNS resolvers to cache the settings for this record.</p> <note> <p>Alias records don\'t include a TTL because Route 53 uses the TTL for the Amazon Web Services resource that an alias record routes traffic to. If you include the <code>AWS_ALIAS_DNS_NAME</code> attribute when you submit a <a href="https://docs.aws.amazon.com/cloud-map/latest/api/API_RegisterInstance.html">RegisterInstance</a> request, the <code>TTL</code> value is ignored. Always specify a TTL for the service; you can use a service to register instances that create either alias or non-alias records.</p> </note>',
        }),
    ),
  })
  .meta({
    description:
      'A complex type that contains information about the Route 53 DNS records that you want Cloud Map to create when you register an instance.',
  })

export type DnsRecord = z.infer<typeof DnsRecordSchema>

export const DnsRecordListSchema = z.array(DnsRecordSchema)

export type DnsRecordList = z.infer<typeof DnsRecordListSchema>

export const DnsConfigSchema = z
  .object({
    NamespaceId: z
      .intersection(
        ResourceIdSchema,
        z
          .any()
          .meta({
            description:
              '<p> <i>Use NamespaceId in <a href="https://docs.aws.amazon.com/cloud-map/latest/api/API_Service.html">Service</a> instead.</i> </p> <p>The ID of the namespace to use for DNS configuration.</p>Top level attribute in request should be used to reference namespace-id',
            deprecated: true,
          }),
      )
      .exactOptional(),
    RoutingPolicy: z
      .intersection(
        RoutingPolicySchema,
        z
          .any()
          .meta({
            description:
              '<p>The routing policy that you want to apply to all Route 53 DNS records that Cloud Map creates when you register an instance and specify this service.</p> <note> <p>If you want to use this service to register instances that create alias records, specify <code>WEIGHTED</code> for the routing policy.</p> </note> <p>You can specify the following values:</p> <dl> <dt>MULTIVALUE</dt> <dd> <p>If you define a health check for the service and the health check is healthy, Route 53 returns the applicable value for up to eight instances.</p> <p>For example, suppose that the service includes configurations for one <code>A</code> record and a health check. You use the service to register 10 instances. Route 53 responds to DNS queries with IP addresses for up to eight healthy instances. If fewer than eight instances are healthy, Route 53 responds to every DNS query with the IP addresses for all of the healthy instances.</p> <p>If you don\'t define a health check for the service, Route 53 assumes that all instances are healthy and returns the values for up to eight instances.</p> <p>For more information about the multivalue routing policy, see <a href="https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/routing-policy.html#routing-policy-multivalue">Multivalue Answer Routing</a> in the <i>Route 53 Developer Guide</i>.</p> </dd> <dt>WEIGHTED</dt> <dd> <p>Route 53 returns the applicable value from one randomly selected instance from among the instances that you registered using the same service. Currently, all records have the same weight, so you can\'t route more or less traffic to any instances.</p> <p>For example, suppose that the service includes configurations for one <code>A</code> record and a health check. You use the service to register 10 instances. Route 53 responds to DNS queries with the IP address for one randomly selected instance from among the healthy instances. If no instances are healthy, Route 53 responds to DNS queries as if all of the instances were healthy.</p> <p>If you don\'t define a health check for the service, Route 53 assumes that all instances are healthy and returns the applicable value for one randomly selected instance.</p> <p>For more information about the weighted routing policy, see <a href="https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/routing-policy.html#routing-policy-weighted">Weighted Routing</a> in the <i>Route 53 Developer Guide</i>.</p> </dd> </dl>',
          }),
      )
      .exactOptional(),
    DnsRecords: z.intersection(
      DnsRecordListSchema,
      z
        .any()
        .meta({
          description:
            'An array that contains one <code>DnsRecord</code> object for each Route 53 DNS record that you want Cloud Map to create when you register an instance.',
        }),
    ),
  })
  .meta({
    description:
      '<p>A complex type that contains information about the Amazon Route 53 DNS records that you want Cloud Map to create when you register an instance.</p> <important> <p>The record types of a service can only be changed by deleting the service and recreating it with a new <code>Dnsconfig</code>.</p> </important>',
  })

export type DnsConfig = z.infer<typeof DnsConfigSchema>

export const ServiceTypeSchema = z.enum(['HTTP', 'DNS_HTTP', 'DNS'])

export type ServiceType = z.infer<typeof ServiceTypeSchema>

export const HealthCheckTypeSchema = z.enum(['HTTP', 'HTTPS', 'TCP'])

export type HealthCheckType = z.infer<typeof HealthCheckTypeSchema>

export const ResourcePathSchema = z.string().max(255)

export type ResourcePath = z.infer<typeof ResourcePathSchema>

export const FailureThresholdSchema = z.int().min(1).max(10)

export type FailureThreshold = z.infer<typeof FailureThresholdSchema>

export const HealthCheckConfigSchema = z
  .object({
    Type: z.intersection(
      HealthCheckTypeSchema,
      z
        .any()
        .meta({
          description:
            '<p>The type of health check that you want to create, which indicates how Route 53 determines whether an endpoint is healthy.</p> <important> <p>You can\'t change the value of <code>Type</code> after you create a health check.</p> </important> <p>You can create the following types of health checks:</p> <ul> <li> <p> <b>HTTP</b>: Route 53 tries to establish a TCP connection. If successful, Route 53 submits an HTTP request and waits for an HTTP status code of 200 or greater and less than 400.</p> </li> <li> <p> <b>HTTPS</b>: Route 53 tries to establish a TCP connection. If successful, Route 53 submits an HTTPS request and waits for an HTTP status code of 200 or greater and less than 400.</p> <important> <p>If you specify HTTPS for the value of <code>Type</code>, the endpoint must support TLS v1.0 or later.</p> </important> </li> <li> <p> <b>TCP</b>: Route 53 tries to establish a TCP connection.</p> <p>If you specify <code>TCP</code> for <code>Type</code>, don\'t specify a value for <code>ResourcePath</code>.</p> </li> </ul> <p>For more information, see <a href="https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/dns-failover-determining-health-of-endpoints.html">How Route 53 Determines Whether an Endpoint Is Healthy</a> in the <i>Route 53 Developer Guide</i>.</p>',
        }),
    ),
    ResourcePath: z
      .intersection(
        ResourcePathSchema,
        z
          .any()
          .meta({
            description:
              "<p>The path that you want Route 53 to request when performing health checks. The path can be any value that your endpoint returns an HTTP status code of a 2xx or 3xx format for when the endpoint is healthy. An example file is <code>/docs/route53-health-check.html</code>. Route 53 automatically adds the DNS name for the service. If you don't specify a value for <code>ResourcePath</code>, the default value is <code>/</code>.</p> <p>If you specify <code>TCP</code> for <code>Type</code>, you must <i>not</i> specify a value for <code>ResourcePath</code>.</p>",
          }),
      )
      .exactOptional(),
    FailureThreshold: z
      .intersection(
        FailureThresholdSchema,
        z
          .any()
          .meta({
            description:
              'The number of consecutive health checks that an endpoint must pass or fail for Route 53 to change the current status of the endpoint from unhealthy to healthy or the other way around. For more information, see <a href="https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/dns-failover-determining-health-of-endpoints.html">How Route 53 Determines Whether an Endpoint Is Healthy</a> in the <i>Route 53 Developer Guide</i>.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p> <i>Public DNS and HTTP namespaces only.</i> A complex type that contains settings for an optional health check. If you specify settings for a health check, Cloud Map associates the health check with the records that you specify in <code>DnsConfig</code>.</p> <important> <p>If you specify a health check configuration, you can specify either <code>HealthCheckCustomConfig</code> or <code>HealthCheckConfig</code> but not both.</p> </important> <p>Health checks are basic Route 53 health checks that monitor an Amazon Web Services endpoint. For information about pricing for health checks, see <a href="http://aws.amazon.com/route53/pricing/">Amazon Route 53 Pricing</a>.</p> <p>Note the following about configuring health checks.</p> <dl> <dt>A and AAAA records</dt> <dd> <p>If <code>DnsConfig</code> includes configurations for both <code>A</code> and <code>AAAA</code> records, Cloud Map creates a health check that uses the IPv4 address to check the health of the resource. If the endpoint tthat\'s specified by the IPv4 address is unhealthy, Route 53 considers both the <code>A</code> and <code>AAAA</code> records to be unhealthy. </p> </dd> <dt>CNAME records</dt> <dd> <p>You can\'t specify settings for <code>HealthCheckConfig</code> when the <code>DNSConfig</code> includes <code>CNAME</code> for the value of <code>Type</code>. If you do, the <code>CreateService</code> request will fail with an <code>InvalidInput</code> error.</p> </dd> <dt>Request interval</dt> <dd> <p>A Route 53 health checker in each health-checking Amazon Web Services Region sends a health check request to an endpoint every 30 seconds. On average, your endpoint receives a health check request about every two seconds. However, health checkers don\'t coordinate with one another. Therefore, you might sometimes see several requests in one second that\'s followed by a few seconds with no health checks at all.</p> </dd> <dt>Health checking regions</dt> <dd> <p>Health checkers perform checks from all Route 53 health-checking Regions. For a list of the current Regions, see <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_HealthCheckConfig.html#Route53-Type-HealthCheckConfig-Regions">Regions</a>.</p> </dd> <dt>Alias records</dt> <dd> <p>When you register an instance, if you include the <code>AWS_ALIAS_DNS_NAME</code> attribute, Cloud Map creates a Route 53 alias record. Note the following:</p> <ul> <li> <p>Route 53 automatically sets <code>EvaluateTargetHealth</code> to true for alias records. When <code>EvaluateTargetHealth</code> is true, the alias record inherits the health of the referenced Amazon Web Services resource. such as an ELB load balancer. For more information, see <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_AliasTarget.html#Route53-Type-AliasTarget-EvaluateTargetHealth">EvaluateTargetHealth</a>.</p> </li> <li> <p>If you include <code>HealthCheckConfig</code> and then use the service to register an instance that creates an alias record, Route 53 doesn\'t create the health check.</p> </li> </ul> </dd> <dt>Charges for health checks</dt> <dd> <p>Health checks are basic Route 53 health checks that monitor an Amazon Web Services endpoint. For information about pricing for health checks, see <a href="http://aws.amazon.com/route53/pricing/">Amazon Route 53 Pricing</a>.</p> </dd> </dl>',
  })

export type HealthCheckConfig = z.infer<typeof HealthCheckConfigSchema>

export const HealthCheckCustomConfigSchema = z
  .object({
    FailureThreshold: z
      .intersection(
        FailureThresholdSchema,
        z
          .any()
          .meta({
            description:
              "<important> <p>This parameter is no longer supported and is always set to 1. Cloud Map waits for approximately 30 seconds after receiving an <code>UpdateInstanceCustomHealthStatus</code> request before changing the status of the service instance.</p> </important> <p>The number of 30-second intervals that you want Cloud Map to wait after receiving an <code>UpdateInstanceCustomHealthStatus</code> request before it changes the health status of a service instance.</p> <p>Sending a second or subsequent <code>UpdateInstanceCustomHealthStatus</code> request with the same value before 30 seconds has passed doesn't accelerate the change. Cloud Map still waits <code>30</code> seconds after the first request to make the change.</p>Configurable FailureThreshold of HealthCheckCustomConfig is deprecated.  It will always have value 1.",
            deprecated: true,
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      "<p>A complex type that contains information about an optional custom health check. A custom health check, which requires that you use a third-party health checker to evaluate the health of your resources, is useful in the following circumstances:</p> <ul> <li> <p>You can't use a health check that's defined by <code>HealthCheckConfig</code> because the resource isn't available over the internet. For example, you can use a custom health check when the instance is in an Amazon VPC. (To check the health of resources in a VPC, the health checker must also be in the VPC.)</p> </li> <li> <p>You want to use a third-party health checker regardless of where your resources are located.</p> </li> </ul> <important> <p>If you specify a health check configuration, you can specify either <code>HealthCheckCustomConfig</code> or <code>HealthCheckConfig</code> but not both.</p> </important> <p>To change the status of a custom health check, submit an <code>UpdateInstanceCustomHealthStatus</code> request. Cloud Map doesn't monitor the status of the resource, it just keeps a record of the status specified in the most recent <code>UpdateInstanceCustomHealthStatus</code> request.</p> <p>Here's how custom health checks work:</p> <ol> <li> <p>You create a service.</p> </li> <li> <p>You register an instance.</p> </li> <li> <p>You configure a third-party health checker to monitor the resource that's associated with the new instance. </p> <note> <p>Cloud Map doesn't check the health of the resource directly. </p> </note> </li> <li> <p>The third-party health-checker determines that the resource is unhealthy and notifies your application.</p> </li> <li> <p>Your application submits an <code>UpdateInstanceCustomHealthStatus</code> request.</p> </li> <li> <p>Cloud Map waits for 30 seconds.</p> </li> <li> <p>If another <code>UpdateInstanceCustomHealthStatus</code> request doesn't arrive during that time to change the status back to healthy, Cloud Map stops routing traffic to the resource.</p> </li> </ol>",
  })

export type HealthCheckCustomConfig = z.infer<typeof HealthCheckCustomConfigSchema>

export const TimestampSchema = z.iso.datetime({ offset: true })

export type Timestamp = z.infer<typeof TimestampSchema>

export const ServiceSchema = z
  .object({
    Id: z
      .intersection(
        ResourceIdSchema,
        z
          .any()
          .meta({
            description: 'The ID that Cloud Map assigned to the service when you created it.',
          }),
      )
      .exactOptional(),
    Arn: z
      .intersection(
        ArnSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) that Cloud Map assigns to the service when you create it.',
          }),
      )
      .exactOptional(),
    Name: z
      .intersection(ServiceNameSchema, z.any().meta({ description: 'The name of the service.' }))
      .exactOptional(),
    NamespaceId: z
      .intersection(
        ResourceIdSchema,
        z
          .any()
          .meta({ description: 'The ID of the namespace that was used to create the service.' }),
      )
      .exactOptional(),
    Description: z
      .intersection(
        ResourceDescriptionSchema,
        z.any().meta({ description: 'The description of the service.' }),
      )
      .exactOptional(),
    InstanceCount: z
      .intersection(
        ResourceCountSchema,
        z
          .any()
          .meta({
            description:
              "The number of instances that are currently associated with the service. Instances that were previously associated with the service but that are deleted aren't included in the count. The count might not reflect pending registrations and deregistrations.",
          }),
      )
      .exactOptional(),
    DnsConfig: z
      .intersection(
        DnsConfigSchema,
        z
          .any()
          .meta({
            description:
              '<p>A complex type that contains information about the Route 53 DNS records that you want Cloud Map to create when you register an instance.</p> <important> <p>The record types of a service can only be changed by deleting the service and recreating it with a new <code>Dnsconfig</code>.</p> </important>',
          }),
      )
      .exactOptional(),
    Type: z
      .intersection(
        ServiceTypeSchema,
        z
          .any()
          .meta({
            description:
              '<p>Describes the systems that can be used to discover the service instances.</p> <dl> <dt>DNS_HTTP</dt> <dd> <p>The service instances can be discovered using either DNS queries or the <code>DiscoverInstances</code> API operation.</p> </dd> <dt>HTTP</dt> <dd> <p>The service instances can only be discovered using the <code>DiscoverInstances</code> API operation.</p> </dd> <dt>DNS</dt> <dd> <p>Reserved.</p> </dd> </dl>',
          }),
      )
      .exactOptional(),
    HealthCheckConfig: z
      .intersection(
        HealthCheckConfigSchema,
        z
          .any()
          .meta({
            description:
              '<p> <i>Public DNS and HTTP namespaces only.</i> A complex type that contains settings for an optional health check. If you specify settings for a health check, Cloud Map associates the health check with the records that you specify in <code>DnsConfig</code>.</p> <p>For information about the charges for health checks, see <a href="http://aws.amazon.com/route53/pricing/">Amazon Route 53 Pricing</a>.</p>',
          }),
      )
      .exactOptional(),
    HealthCheckCustomConfig: z
      .intersection(
        HealthCheckCustomConfigSchema,
        z
          .any()
          .meta({
            description:
              '<p>A complex type that contains information about an optional custom health check.</p> <important> <p>If you specify a health check configuration, you can specify either <code>HealthCheckCustomConfig</code> or <code>HealthCheckConfig</code> but not both.</p> </important>',
          }),
      )
      .exactOptional(),
    CreateDate: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'The date and time that the service was created, in Unix format and Coordinated Universal Time (UTC). The value of <code>CreateDate</code> is accurate to milliseconds. For example, the value <code>1516925490.087</code> represents Friday, January 26, 2018 12:11:30.087 AM.',
          }),
      )
      .exactOptional(),
    CreatorRequestId: z
      .intersection(
        ResourceIdSchema,
        z
          .any()
          .meta({
            description:
              'A unique string that identifies the request and that allows failed requests to be retried without the risk of running the operation twice. <code>CreatorRequestId</code> can be any unique string (for example, a date/timestamp).',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A complex type that contains information about the specified service.' })

export type Service = z.infer<typeof ServiceSchema>

export const CreateServiceResponseSchema = z
  .object({
    Service: z
      .intersection(
        ServiceSchema,
        z
          .any()
          .meta({ description: 'A complex type that contains information about the new service.' }),
      )
      .exactOptional(),
  })
  .meta({
    examples: [
      {
        Service: {
          Arn: 'arn:aws:servicediscovery:us-west-2:123456789012:service/srv-p5zdwlg5uvvzjita',
          CreateDate: 1587081768.334,
          CreatorRequestId: '567c1193-6b00-4308-bd57-ad38a8822d25',
          DnsConfig: {
            DnsRecords: [{ TTL: 60, Type: 'A' }],
            NamespaceId: 'ns-ylexjili4cdxy3xm',
            RoutingPolicy: 'MULTIVALUE',
          },
          Id: 'srv-p5zdwlg5uvvzjita',
          Name: 'myservice',
          NamespaceId: 'ns-ylexjili4cdxy3xm',
        },
      },
    ],
  })

export type CreateServiceResponse = z.infer<typeof CreateServiceResponseSchema>

export const ServiceTypeOptionSchema = z.literal('HTTP')

export type ServiceTypeOption = z.infer<typeof ServiceTypeOptionSchema>

export const CreateServiceRequestSchema = z.object({
  Name: z.intersection(
    ServiceNameSchema,
    z
      .any()
      .meta({
        description:
          "<p>The name that you want to assign to the service.</p> <note> <p>Do not include sensitive information in the name if the namespace is discoverable by public DNS queries.</p> </note> <p>If you want Cloud Map to create an <code>SRV</code> record when you register an instance and you're using a system that requires a specific <code>SRV</code> format, such as <a href=\"http://www.haproxy.org/\">HAProxy</a>, specify the following for <code>Name</code>:</p> <ul> <li> <p>Start the name with an underscore (_), such as <code>_exampleservice</code>.</p> </li> <li> <p>End the name with <i>._protocol</i>, such as <code>._tcp</code>.</p> </li> </ul> <p>When you register an instance, Cloud Map creates an <code>SRV</code> record and assigns a name to the record by concatenating the service name and the namespace name (for example,</p> <p> <code>_exampleservice._tcp.example.com</code>).</p> <note> <p>For services that are accessible by DNS queries, you can't create multiple services with names that differ only by case (such as EXAMPLE and example). Otherwise, these services have the same DNS name and can't be distinguished. However, if you use a namespace that's only accessible by API calls, then you can create services that with names that differ only by case.</p> </note>",
      }),
  ),
  NamespaceId: z
    .intersection(
      ResourceIdSchema,
      z
        .any()
        .meta({
          description:
            'The ID of the namespace that you want to use to create the service. The namespace ID must be specified, but it can be specified either here or in the <code>DnsConfig</code> object.',
        }),
    )
    .exactOptional(),
  CreatorRequestId: z
    .intersection(
      ResourceIdSchema,
      z
        .any()
        .meta({
          description:
            'A unique string that identifies the request and that allows failed <code>CreateService</code> requests to be retried without the risk of running the operation twice. <code>CreatorRequestId</code> can be any unique string (for example, a date/timestamp).',
        }),
    )
    .exactOptional(),
  Description: z
    .intersection(
      ResourceDescriptionSchema,
      z.any().meta({ description: 'A description for the service.' }),
    )
    .exactOptional(),
  DnsConfig: z
    .intersection(
      DnsConfigSchema,
      z
        .any()
        .meta({
          description:
            'A complex type that contains information about the Amazon Route 53 records that you want Cloud Map to create when you register an instance. ',
        }),
    )
    .exactOptional(),
  HealthCheckConfig: z
    .intersection(
      HealthCheckConfigSchema,
      z
        .any()
        .meta({
          description:
            '<p> <i>Public DNS and HTTP namespaces only.</i> A complex type that contains settings for an optional Route 53 health check. If you specify settings for a health check, Cloud Map associates the health check with all the Route 53 DNS records that you specify in <code>DnsConfig</code>.</p> <important> <p>If you specify a health check configuration, you can specify either <code>HealthCheckCustomConfig</code> or <code>HealthCheckConfig</code> but not both.</p> </important> <p>For information about the charges for health checks, see <a href="http://aws.amazon.com/cloud-map/pricing/">Cloud Map Pricing</a>.</p>',
        }),
    )
    .exactOptional(),
  HealthCheckCustomConfig: z
    .intersection(
      HealthCheckCustomConfigSchema,
      z
        .any()
        .meta({
          description:
            "<p>A complex type that contains information about an optional custom health check.</p> <important> <p>If you specify a health check configuration, you can specify either <code>HealthCheckCustomConfig</code> or <code>HealthCheckConfig</code> but not both.</p> </important> <p>You can't add, update, or delete a <code>HealthCheckCustomConfig</code> configuration from an existing service.</p>",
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
            'The tags to add to the service. Each tag consists of a key and an optional value that you define. Tags keys can be up to 128 characters in length, and tag values can be up to 256 characters in length.',
        }),
    )
    .exactOptional(),
  Type: z
    .intersection(
      ServiceTypeOptionSchema,
      z
        .any()
        .meta({
          description:
            'If present, specifies that the service instances are only discoverable using the <code>DiscoverInstances</code> API operation. No DNS records is registered for the service instances. The only valid value is <code>HTTP</code>.',
        }),
    )
    .exactOptional(),
})

export type CreateServiceRequest = z.infer<typeof CreateServiceRequestSchema>

export const NamespaceNotFoundSchema = z.any()

export type NamespaceNotFound = z.infer<typeof NamespaceNotFoundSchema>

export const ServiceAlreadyExistsSchema = z.any()

export type ServiceAlreadyExists = z.infer<typeof ServiceAlreadyExistsSchema>

export const DeleteNamespaceResponseSchema = z
  .object({
    OperationId: z
      .intersection(
        OperationIdSchema,
        z
          .any()
          .meta({
            description:
              'A value that you can use to determine whether the request completed successfully. To get the status of the operation, see <a href="https://docs.aws.amazon.com/cloud-map/latest/api/API_GetOperation.html">GetOperation</a>.',
          }),
      )
      .exactOptional(),
  })
  .meta({ examples: [{ OperationId: 'gv4g5meo7ndmeh4fqskygvk23d2fijwa-k98y6drk' }] })

export type DeleteNamespaceResponse = z.infer<typeof DeleteNamespaceResponseSchema>

export const DeleteNamespaceRequestSchema = z.object({
  Id: z.intersection(
    ResourceIdSchema,
    z.any().meta({ description: 'The ID of the namespace that you want to delete.' }),
  ),
})

export type DeleteNamespaceRequest = z.infer<typeof DeleteNamespaceRequestSchema>

export const ResourceInUseSchema = z.any()

export type ResourceInUse = z.infer<typeof ResourceInUseSchema>

export const DeleteServiceResponseSchema = z.object({}).meta({ examples: [{}] })

export type DeleteServiceResponse = z.infer<typeof DeleteServiceResponseSchema>

export const DeleteServiceRequestSchema = z.object({
  Id: z.intersection(
    ResourceIdSchema,
    z.any().meta({ description: 'The ID of the service that you want to delete.' }),
  ),
})

export type DeleteServiceRequest = z.infer<typeof DeleteServiceRequestSchema>

export const ServiceNotFoundSchema = z.any()

export type ServiceNotFound = z.infer<typeof ServiceNotFoundSchema>

export const DeregisterInstanceResponseSchema = z
  .object({
    OperationId: z
      .intersection(
        OperationIdSchema,
        z
          .any()
          .meta({
            description:
              'A value that you can use to determine whether the request completed successfully. To get the status of the operation, see <a href="https://docs.aws.amazon.com/cloud-map/latest/api/API_GetOperation.html">GetOperation</a>.',
          }),
      )
      .exactOptional(),
  })
  .meta({ examples: [{ OperationId: '4yejorelbukcjzpnr6tlmrghsjwpngf4-k98rnaiq' }] })

export type DeregisterInstanceResponse = z.infer<typeof DeregisterInstanceResponseSchema>

export const DeregisterInstanceRequestSchema = z.object({
  ServiceId: z.intersection(
    ResourceIdSchema,
    z.any().meta({ description: 'The ID of the service that the instance is associated with.' }),
  ),
  InstanceId: z.intersection(
    ResourceIdSchema,
    z
      .any()
      .meta({
        description:
          'The value that you specified for <code>Id</code> in the <a href="https://docs.aws.amazon.com/cloud-map/latest/api/API_RegisterInstance.html">RegisterInstance</a> request.',
      }),
  ),
})

export type DeregisterInstanceRequest = z.infer<typeof DeregisterInstanceRequestSchema>

export const InstanceNotFoundSchema = z.any()

export type InstanceNotFound = z.infer<typeof InstanceNotFoundSchema>

export const HealthStatusSchema = z.enum(['HEALTHY', 'UNHEALTHY', 'UNKNOWN'])

export type HealthStatus = z.infer<typeof HealthStatusSchema>

export const AttrValueSchema = z
  .string()
  .regex(/^([a-zA-Z0-9!-~][ \ta-zA-Z0-9!-~]*){0,1}[a-zA-Z0-9!-~]{0,1}$/)
  .max(1024)

export type AttrValue = z.infer<typeof AttrValueSchema>

export const AttributesSchema = z.record(z.string(), AttrValueSchema)

export type Attributes = z.infer<typeof AttributesSchema>

export const HttpInstanceSummarySchema = z
  .object({
    InstanceId: z
      .intersection(
        ResourceIdSchema,
        z
          .any()
          .meta({
            description:
              'The ID of an instance that matches the values that you specified in the request.',
          }),
      )
      .exactOptional(),
    NamespaceName: z
      .intersection(
        NamespaceNameHttpSchema,
        z
          .any()
          .meta({
            description:
              "<p> <code/> <code/> <code/> </p> <p>The <code>HttpName</code> name of the namespace. It's found in the <code>HttpProperties</code> member of the <code>Properties</code> member of the namespace.</p>",
          }),
      )
      .exactOptional(),
    ServiceName: z
      .intersection(
        ServiceNameSchema,
        z
          .any()
          .meta({
            description:
              'The name of the service that you specified when you registered the instance.',
          }),
      )
      .exactOptional(),
    HealthStatus: z
      .intersection(
        HealthStatusSchema,
        z
          .any()
          .meta({
            description:
              'If you configured health checking in the service, the current health status of the service instance.',
          }),
      )
      .exactOptional(),
    Attributes: z
      .intersection(
        AttributesSchema,
        z
          .any()
          .meta({
            description:
              'If you included any attributes when you registered the instance, the values of those attributes.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'In a response to a <a href="https://docs.aws.amazon.com/cloud-map/latest/api/API_DiscoverInstances.html">DiscoverInstances</a> request, <code>HttpInstanceSummary</code> contains information about one instance that matches the values that you specified in the request.',
  })

export type HttpInstanceSummary = z.infer<typeof HttpInstanceSummarySchema>

export const HttpInstanceSummaryListSchema = z.array(HttpInstanceSummarySchema)

export type HttpInstanceSummaryList = z.infer<typeof HttpInstanceSummaryListSchema>

export const DiscoverInstancesResponseSchema = z
  .object({
    Instances: z
      .intersection(
        HttpInstanceSummaryListSchema,
        z
          .any()
          .meta({
            description:
              'A complex type that contains one <code>HttpInstanceSummary</code> for each registered instance.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    examples: [
      {
        Instances: [
          {
            Attributes: { AWS_INSTANCE_IPV4: '172.2.1.3', AWS_INSTANCE_PORT: '808' },
            HealthStatus: 'UNKNOWN',
            InstanceId: 'myservice-53',
            NamespaceName: 'example.com',
            ServiceName: 'myservice',
          },
        ],
      },
    ],
  })

export type DiscoverInstancesResponse = z.infer<typeof DiscoverInstancesResponseSchema>

export const NamespaceNameSchema = z.string().max(1024)

export type NamespaceName = z.infer<typeof NamespaceNameSchema>

export const DiscoverMaxResultsSchema = z.int().min(1).max(1000)

export type DiscoverMaxResults = z.infer<typeof DiscoverMaxResultsSchema>

export const HealthStatusFilterSchema = z.enum([
  'HEALTHY',
  'UNHEALTHY',
  'ALL',
  'HEALTHY_OR_ELSE_ALL',
])

export type HealthStatusFilter = z.infer<typeof HealthStatusFilterSchema>

export const DiscoverInstancesRequestSchema = z.object({
  NamespaceName: z.intersection(
    NamespaceNameSchema,
    z
      .any()
      .meta({
        description:
          "The <code>HttpName</code> name of the namespace. It's found in the <code>HttpProperties</code> member of the <code>Properties</code> member of the namespace.",
      }),
  ),
  ServiceName: z.intersection(
    ServiceNameSchema,
    z
      .any()
      .meta({
        description: 'The name of the service that you specified when you registered the instance.',
      }),
  ),
  MaxResults: z
    .intersection(
      DiscoverMaxResultsSchema,
      z
        .any()
        .meta({
          description:
            "The maximum number of instances that you want Cloud Map to return in the response to a <code>DiscoverInstances</code> request. If you don't specify a value for <code>MaxResults</code>, Cloud Map returns up to 100 instances.",
        }),
    )
    .exactOptional(),
  QueryParameters: z
    .intersection(
      AttributesSchema,
      z
        .any()
        .meta({
          description:
            'Filters to scope the results based on custom attributes for the instance (for example, <code>{version=v1, az=1a}</code>). Only instances that match all the specified key-value pairs are returned.',
        }),
    )
    .exactOptional(),
  OptionalParameters: z
    .intersection(
      AttributesSchema,
      z
        .any()
        .meta({
          description:
            'Opportunistic filters to scope the results based on custom attributes. If there are instances that match both the filters specified in both the <code>QueryParameters</code> parameter and this parameter, all of these instances are returned. Otherwise, the filters are ignored, and only instances that match the filters that are specified in the <code>QueryParameters</code> parameter are returned.',
        }),
    )
    .exactOptional(),
  HealthStatus: z
    .intersection(
      HealthStatusFilterSchema,
      z
        .any()
        .meta({
          description:
            "<p>The health status of the instances that you want to discover. This parameter is ignored for services that don't have a health check configured, and all instances are returned.</p> <dl> <dt>HEALTHY</dt> <dd> <p>Returns healthy instances.</p> </dd> <dt>UNHEALTHY</dt> <dd> <p>Returns unhealthy instances.</p> </dd> <dt>ALL</dt> <dd> <p>Returns all instances.</p> </dd> <dt>HEALTHY_OR_ELSE_ALL</dt> <dd> <p>Returns healthy instances, unless none are reporting a healthy state. In that case, return all instances. This is also called failing open.</p> </dd> </dl>",
        }),
    )
    .exactOptional(),
})

export type DiscoverInstancesRequest = z.infer<typeof DiscoverInstancesRequestSchema>

export const RequestLimitExceededSchema = z.any()

export type RequestLimitExceeded = z.infer<typeof RequestLimitExceededSchema>

export const InstanceSchema = z
  .object({
    Id: z.intersection(
      ResourceIdSchema,
      z
        .any()
        .meta({
          description:
            "<p>An identifier that you want to associate with the instance. Note the following:</p> <ul> <li> <p>If the service that's specified by <code>ServiceId</code> includes settings for an <code>SRV</code> record, the value of <code>InstanceId</code> is automatically included as part of the value for the <code>SRV</code> record. For more information, see <a href=\"https://docs.aws.amazon.com/cloud-map/latest/api/API_DnsRecord.html#cloudmap-Type-DnsRecord-Type\">DnsRecord &gt; Type</a>.</p> </li> <li> <p>You can use this value to update an existing instance.</p> </li> <li> <p>To register a new instance, you must specify a value that's unique among instances that you register by using the same service. </p> </li> <li> <p>If you specify an existing <code>InstanceId</code> and <code>ServiceId</code>, Cloud Map updates the existing DNS records. If there's also an existing health check, Cloud Map deletes the old health check and creates a new one. </p> <note> <p>The health check isn't deleted immediately, so it will still appear for a while if you submit a <code>ListHealthChecks</code> request, for example.</p> </note> </li> </ul>",
        }),
    ),
    CreatorRequestId: z
      .intersection(
        ResourceIdSchema,
        z
          .any()
          .meta({
            description:
              "A unique string that identifies the request and that allows failed <code>RegisterInstance</code> requests to be retried without the risk of executing the operation twice. You must use a unique <code>CreatorRequestId</code> string every time you submit a <code>RegisterInstance</code> request if you're registering additional instances for the same namespace and service. <code>CreatorRequestId</code> can be any unique string (for example, a date/time stamp).",
          }),
      )
      .exactOptional(),
    Attributes: z
      .intersection(
        AttributesSchema,
        z
          .any()
          .meta({
            description:
              "<p>A string map that contains the following information for the service that you specify in <code>ServiceId</code>:</p> <ul> <li> <p>The attributes that apply to the records that are defined in the service. </p> </li> <li> <p>For each attribute, the applicable value.</p> </li> </ul> <note> <p>Do not include sensitive information in the attributes if the namespace is discoverable by public DNS queries.</p> </note> <p>Supported attribute keys include the following:</p> <dl> <dt>AWS_ALIAS_DNS_NAME</dt> <dd> <p>If you want Cloud Map to create a Route 53 alias record that routes traffic to an Elastic Load Balancing load balancer, specify the DNS name that's associated with the load balancer. For information about how to get the DNS name, see <a href=\"https://docs.aws.amazon.com/Route53/latest/APIReference/API_AliasTarget.html#Route53-Type-AliasTarget-DNSName\">AliasTarget-&gt;DNSName</a> in the <i>Route 53 API Reference</i>.</p> <p>Note the following:</p> <ul> <li> <p>The configuration for the service that's specified by <code>ServiceId</code> must include settings for an <code>A</code> record, an <code>AAAA</code> record, or both.</p> </li> <li> <p>In the service that's specified by <code>ServiceId</code>, the value of <code>RoutingPolicy</code> must be <code>WEIGHTED</code>.</p> </li> <li> <p>If the service that's specified by <code>ServiceId</code> includes <code>HealthCheckConfig</code> settings, Cloud Map creates the health check, but it won't associate the health check with the alias record.</p> </li> <li> <p>Auto naming currently doesn't support creating alias records that route traffic to Amazon Web Services resources other than ELB load balancers.</p> </li> <li> <p>If you specify a value for <code>AWS_ALIAS_DNS_NAME</code>, don't specify values for any of the <code>AWS_INSTANCE</code> attributes.</p> </li> </ul> </dd> <dt>AWS_EC2_INSTANCE_ID</dt> <dd> <p> <i>HTTP namespaces only.</i> The Amazon EC2 instance ID for the instance. The <code>AWS_INSTANCE_IPV4</code> attribute contains the primary private IPv4 address.</p> </dd> <dt>AWS_INIT_HEALTH_STATUS</dt> <dd> <p>If the service configuration includes <code>HealthCheckCustomConfig</code>, you can optionally use <code>AWS_INIT_HEALTH_STATUS</code> to specify the initial status of the custom health check, <code>HEALTHY</code> or <code>UNHEALTHY</code>. If you don't specify a value for <code>AWS_INIT_HEALTH_STATUS</code>, the initial status is <code>HEALTHY</code>.</p> </dd> <dt>AWS_INSTANCE_CNAME</dt> <dd> <p>If the service configuration includes a <code>CNAME</code> record, the domain name that you want Route 53 to return in response to DNS queries (for example, <code>example.com</code>).</p> <p>This value is required if the service specified by <code>ServiceId</code> includes settings for an <code>CNAME</code> record.</p> </dd> <dt>AWS_INSTANCE_IPV4</dt> <dd> <p>If the service configuration includes an <code>A</code> record, the IPv4 address that you want Route 53 to return in response to DNS queries (for example, <code>192.0.2.44</code>).</p> <p>This value is required if the service specified by <code>ServiceId</code> includes settings for an <code>A</code> record. If the service includes settings for an <code>SRV</code> record, you must specify a value for <code>AWS_INSTANCE_IPV4</code>, <code>AWS_INSTANCE_IPV6</code>, or both.</p> </dd> <dt>AWS_INSTANCE_IPV6</dt> <dd> <p>If the service configuration includes an <code>AAAA</code> record, the IPv6 address that you want Route 53 to return in response to DNS queries (for example, <code>2001:0db8:85a3:0000:0000:abcd:0001:2345</code>).</p> <p>This value is required if the service specified by <code>ServiceId</code> includes settings for an <code>AAAA</code> record. If the service includes settings for an <code>SRV</code> record, you must specify a value for <code>AWS_INSTANCE_IPV4</code>, <code>AWS_INSTANCE_IPV6</code>, or both.</p> </dd> <dt>AWS_INSTANCE_PORT</dt> <dd> <p>If the service includes an <code>SRV</code> record, the value that you want Route 53 to return for the port.</p> <p>If the service includes <code>HealthCheckConfig</code>, the port on the endpoint that you want Route 53 to send requests to. </p> <p>This value is required if you specified settings for an <code>SRV</code> record or a Route 53 health check when you created the service.</p> </dd> </dl>",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A complex type that contains information about an instance that Cloud Map creates when you submit a <code>RegisterInstance</code> request.',
  })

export type Instance = z.infer<typeof InstanceSchema>

export const GetInstanceResponseSchema = z
  .object({
    Instance: z
      .intersection(
        InstanceSchema,
        z
          .any()
          .meta({
            description: 'A complex type that contains information about a specified instance.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    examples: [
      {
        Instance: {
          Attributes: {
            AWS_INSTANCE_IPV4: '192.0.2.44',
            AWS_INSTANCE_PORT: '80',
            color: 'green',
            region: 'us-west-2',
            stage: 'beta',
          },
          Id: 'i-abcd1234',
        },
      },
    ],
  })

export type GetInstanceResponse = z.infer<typeof GetInstanceResponseSchema>

export const GetInstanceRequestSchema = z.object({
  ServiceId: z.intersection(
    ResourceIdSchema,
    z.any().meta({ description: 'The ID of the service that the instance is associated with.' }),
  ),
  InstanceId: z.intersection(
    ResourceIdSchema,
    z.any().meta({ description: 'The ID of the instance that you want to get information about.' }),
  ),
})

export type GetInstanceRequest = z.infer<typeof GetInstanceRequestSchema>

export const InstanceHealthStatusMapSchema = z.record(z.string(), HealthStatusSchema)

export type InstanceHealthStatusMap = z.infer<typeof InstanceHealthStatusMapSchema>

export const NextTokenSchema = z.string().max(4096)

export type NextToken = z.infer<typeof NextTokenSchema>

export const GetInstancesHealthStatusResponseSchema = z
  .object({
    Status: z
      .intersection(
        InstanceHealthStatusMapSchema,
        z
          .any()
          .meta({
            description:
              'A complex type that contains the IDs and the health status of the instances that you specified in the <code>GetInstancesHealthStatus</code> request.',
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
              'If more than <code>MaxResults</code> instances match the specified criteria, you can submit another <code>GetInstancesHealthStatus</code> request to get the next group of results. Specify the value of <code>NextToken</code> from the previous response in the next request.',
          }),
      )
      .exactOptional(),
  })
  .meta({ examples: [{ Status: { 'i-abcd1234': 'HEALTHY', 'i-abcd1235': 'UNHEALTHY' } }] })

export type GetInstancesHealthStatusResponse = z.infer<
  typeof GetInstancesHealthStatusResponseSchema
>

export const InstanceIdListSchema = z.array(ResourceIdSchema).min(1)

export type InstanceIdList = z.infer<typeof InstanceIdListSchema>

export const MaxResultsSchema = z.int().min(1).max(100)

export type MaxResults = z.infer<typeof MaxResultsSchema>

export const GetInstancesHealthStatusRequestSchema = z.object({
  ServiceId: z.intersection(
    ResourceIdSchema,
    z.any().meta({ description: 'The ID of the service that the instance is associated with.' }),
  ),
  Instances: z
    .intersection(
      InstanceIdListSchema,
      z
        .any()
        .meta({
          description:
            '<p>An array that contains the IDs of all the instances that you want to get the health status for.</p> <p>If you omit <code>Instances</code>, Cloud Map returns the health status for all the instances that are associated with the specified service.</p> <note> <p>To get the IDs for the instances that you\'ve registered by using a specified service, submit a <a href="https://docs.aws.amazon.com/cloud-map/latest/api/API_ListInstances.html">ListInstances</a> request.</p> </note>',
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
            "The maximum number of instances that you want Cloud Map to return in the response to a <code>GetInstancesHealthStatus</code> request. If you don't specify a value for <code>MaxResults</code>, Cloud Map returns up to 100 instances.",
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
            '<p>For the first <code>GetInstancesHealthStatus</code> request, omit this value.</p> <p>If more than <code>MaxResults</code> instances match the specified criteria, you can submit another <code>GetInstancesHealthStatus</code> request to get the next group of results. Specify the value of <code>NextToken</code> from the previous response in the next request.</p>',
        }),
    )
    .exactOptional(),
})

export type GetInstancesHealthStatusRequest = z.infer<typeof GetInstancesHealthStatusRequestSchema>

export const NamespaceTypeSchema = z.enum(['DNS_PUBLIC', 'DNS_PRIVATE', 'HTTP'])

export type NamespaceType = z.infer<typeof NamespaceTypeSchema>

export const DnsPropertiesSchema = z
  .object({
    HostedZoneId: z
      .intersection(
        ResourceIdSchema,
        z
          .any()
          .meta({
            description:
              'The ID for the Route 53 hosted zone that Cloud Map creates when you create a namespace.',
          }),
      )
      .exactOptional(),
    SOA: z
      .intersection(
        SOASchema,
        z.any().meta({ description: 'Start of Authority (SOA) record for the hosted zone.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A complex type that contains the ID for the Route 53 hosted zone that Cloud Map creates when you create a namespace.',
  })

export type DnsProperties = z.infer<typeof DnsPropertiesSchema>

export const HttpPropertiesSchema = z
  .object({
    HttpName: z
      .intersection(
        NamespaceNameSchema,
        z.any().meta({ description: 'The name of an HTTP namespace.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A complex type that contains the name of an HTTP namespace.' })

export type HttpProperties = z.infer<typeof HttpPropertiesSchema>

export const NamespacePropertiesSchema = z
  .object({
    DnsProperties: z
      .intersection(
        DnsPropertiesSchema,
        z
          .any()
          .meta({
            description:
              'A complex type that contains the ID for the Route 53 hosted zone that Cloud Map creates when you create a namespace.',
          }),
      )
      .exactOptional(),
    HttpProperties: z
      .intersection(
        HttpPropertiesSchema,
        z
          .any()
          .meta({ description: 'A complex type that contains the name of an HTTP namespace.' }),
      )
      .exactOptional(),
  })
  .meta({
    description: "A complex type that contains information that's specific to the namespace type.",
  })

export type NamespaceProperties = z.infer<typeof NamespacePropertiesSchema>

export const NamespaceSchema = z
  .object({
    Id: z
      .intersection(ResourceIdSchema, z.any().meta({ description: 'The ID of a namespace.' }))
      .exactOptional(),
    Arn: z
      .intersection(
        ArnSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) that Cloud Map assigns to the namespace when you create it.',
          }),
      )
      .exactOptional(),
    Name: z
      .intersection(
        NamespaceNameSchema,
        z
          .any()
          .meta({ description: 'The name of the namespace, such as <code>example.com</code>.' }),
      )
      .exactOptional(),
    Type: z
      .intersection(
        NamespaceTypeSchema,
        z
          .any()
          .meta({
            description:
              '<p>The type of the namespace. The methods for discovering instances depends on the value that you specify:</p> <dl> <dt>HTTP</dt> <dd> <p>Instances can be discovered only programmatically, using the Cloud Map <code>DiscoverInstances</code> API.</p> </dd> <dt>DNS_PUBLIC</dt> <dd> <p>Instances can be discovered using public DNS queries and using the <code>DiscoverInstances</code> API.</p> </dd> <dt>DNS_PRIVATE</dt> <dd> <p>Instances can be discovered using DNS queries in VPCs and using the <code>DiscoverInstances</code> API.</p> </dd> </dl>',
          }),
      )
      .exactOptional(),
    Description: z
      .intersection(
        ResourceDescriptionSchema,
        z
          .any()
          .meta({
            description: 'The description that you specify for the namespace when you create it.',
          }),
      )
      .exactOptional(),
    ServiceCount: z
      .intersection(
        ResourceCountSchema,
        z
          .any()
          .meta({ description: 'The number of services that are associated with the namespace.' }),
      )
      .exactOptional(),
    Properties: z
      .intersection(
        NamespacePropertiesSchema,
        z
          .any()
          .meta({
            description:
              "A complex type that contains information that's specific to the type of the namespace.",
          }),
      )
      .exactOptional(),
    CreateDate: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'The date that the namespace was created, in Unix date/time format and Coordinated Universal Time (UTC). The value of <code>CreateDate</code> is accurate to milliseconds. For example, the value <code>1516925490.087</code> represents Friday, January 26, 2018 12:11:30.087 AM.',
          }),
      )
      .exactOptional(),
    CreatorRequestId: z
      .intersection(
        ResourceIdSchema,
        z
          .any()
          .meta({
            description:
              'A unique string that identifies the request and that allows failed requests to be retried without the risk of running an operation twice. ',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A complex type that contains information about a specified namespace.' })

export type Namespace = z.infer<typeof NamespaceSchema>

export const GetNamespaceResponseSchema = z
  .object({
    Namespace: z
      .intersection(
        NamespaceSchema,
        z
          .any()
          .meta({
            description: 'A complex type that contains information about the specified namespace.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    examples: [
      {
        Namespace: {
          Arn: 'arn:aws:servicediscovery:us-west-2:123456789012:namespace/ns-e1tpmexample0001',
          CreateDate: '20181118T211712Z',
          CreatorRequestId: 'example-creator-request-id-0001',
          Description: 'Example.com AWS Cloud Map HTTP Namespace',
          Id: 'ns-e1tpmexample0001',
          Name: 'example-http.com',
          Properties: { DnsProperties: {}, HttpProperties: { HttpName: 'example-http.com' } },
          Type: 'HTTP',
        },
      },
    ],
  })

export type GetNamespaceResponse = z.infer<typeof GetNamespaceResponseSchema>

export const GetNamespaceRequestSchema = z.object({
  Id: z.intersection(
    ResourceIdSchema,
    z
      .any()
      .meta({ description: 'The ID of the namespace that you want to get information about.' }),
  ),
})

export type GetNamespaceRequest = z.infer<typeof GetNamespaceRequestSchema>

export const OperationTypeSchema = z.enum([
  'CREATE_NAMESPACE',
  'DELETE_NAMESPACE',
  'UPDATE_NAMESPACE',
  'UPDATE_SERVICE',
  'REGISTER_INSTANCE',
  'DEREGISTER_INSTANCE',
])

export type OperationType = z.infer<typeof OperationTypeSchema>

export const OperationStatusSchema = z.enum(['SUBMITTED', 'PENDING', 'SUCCESS', 'FAIL'])

export type OperationStatus = z.infer<typeof OperationStatusSchema>

export const MessageSchema = z.string()

export type Message = z.infer<typeof MessageSchema>

export const CodeSchema = z.string()

export type Code = z.infer<typeof CodeSchema>

export const OperationTargetsMapSchema = z.record(z.string(), ResourceIdSchema)

export type OperationTargetsMap = z.infer<typeof OperationTargetsMapSchema>

export const OperationSchema = z
  .object({
    Id: z
      .intersection(
        OperationIdSchema,
        z
          .any()
          .meta({ description: 'The ID of the operation that you want to get information about.' }),
      )
      .exactOptional(),
    Type: z
      .intersection(
        OperationTypeSchema,
        z
          .any()
          .meta({
            description: "The name of the operation that's associated with the specified ID.",
          }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        OperationStatusSchema,
        z
          .any()
          .meta({
            description:
              '<p>The status of the operation. Values include the following:</p> <dl> <dt>SUBMITTED</dt> <dd> <p>This is the initial state that occurs immediately after you submit a request.</p> </dd> <dt>PENDING</dt> <dd> <p>Cloud Map is performing the operation.</p> </dd> <dt>SUCCESS</dt> <dd> <p>The operation succeeded.</p> </dd> <dt>FAIL</dt> <dd> <p>The operation failed. For the failure reason, see <code>ErrorMessage</code>.</p> </dd> </dl>',
          }),
      )
      .exactOptional(),
    ErrorMessage: z
      .intersection(
        MessageSchema,
        z
          .any()
          .meta({
            description:
              'If the value of <code>Status</code> is <code>FAIL</code>, the reason that the operation failed.',
          }),
      )
      .exactOptional(),
    ErrorCode: z
      .intersection(
        CodeSchema,
        z
          .any()
          .meta({
            description:
              '<p>The code associated with <code>ErrorMessage</code>. Values for <code>ErrorCode</code> include the following:</p> <ul> <li> <p> <code>ACCESS_DENIED</code> </p> </li> <li> <p> <code>CANNOT_CREATE_HOSTED_ZONE</code> </p> </li> <li> <p> <code>EXPIRED_TOKEN</code> </p> </li> <li> <p> <code>HOSTED_ZONE_NOT_FOUND</code> </p> </li> <li> <p> <code>INTERNAL_FAILURE</code> </p> </li> <li> <p> <code>INVALID_CHANGE_BATCH</code> </p> </li> <li> <p> <code>THROTTLED_REQUEST</code> </p> </li> </ul>',
          }),
      )
      .exactOptional(),
    CreateDate: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'The date and time that the request was submitted, in Unix date/time format and Coordinated Universal Time (UTC). The value of <code>CreateDate</code> is accurate to milliseconds. For example, the value <code>1516925490.087</code> represents Friday, January 26, 2018 12:11:30.087 AM.',
          }),
      )
      .exactOptional(),
    UpdateDate: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'The date and time that the value of <code>Status</code> changed to the current value, in Unix date/time format and Coordinated Universal Time (UTC). The value of <code>UpdateDate</code> is accurate to milliseconds. For example, the value <code>1516925490.087</code> represents Friday, January 26, 2018 12:11:30.087 AM.',
          }),
      )
      .exactOptional(),
    Targets: z
      .intersection(
        OperationTargetsMapSchema,
        z
          .any()
          .meta({
            description:
              "<p>The name of the target entity that's associated with the operation:</p> <dl> <dt>NAMESPACE</dt> <dd> <p>The namespace ID is returned in the <code>ResourceId</code> property.</p> </dd> <dt>SERVICE</dt> <dd> <p>The service ID is returned in the <code>ResourceId</code> property.</p> </dd> <dt>INSTANCE</dt> <dd> <p>The instance ID is returned in the <code>ResourceId</code> property.</p> </dd> </dl>",
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A complex type that contains information about a specified operation.' })

export type Operation = z.infer<typeof OperationSchema>

export const GetOperationResponseSchema = z
  .object({
    Operation: z
      .intersection(
        OperationSchema,
        z
          .any()
          .meta({ description: 'A complex type that contains information about the operation.' }),
      )
      .exactOptional(),
  })
  .meta({
    examples: [
      {
        Operation: {
          CreateDate: 1587055860.121,
          Id: 'gv4g5meo7ndmeh4fqskygvk23d2fijwa-k9302yzd',
          Status: 'SUCCESS',
          Targets: { NAMESPACE: 'ns-ylexjili4cdxy3xm' },
          Type: 'CREATE_NAMESPACE',
          UpdateDate: 1587055900.469,
        },
      },
    ],
  })

export type GetOperationResponse = z.infer<typeof GetOperationResponseSchema>

export const GetOperationRequestSchema = z.object({
  OperationId: z.intersection(
    ResourceIdSchema,
    z
      .any()
      .meta({
        description: 'The ID of the operation that you want to get more information about.',
      }),
  ),
})

export type GetOperationRequest = z.infer<typeof GetOperationRequestSchema>

export const OperationNotFoundSchema = z.any()

export type OperationNotFound = z.infer<typeof OperationNotFoundSchema>

export const GetServiceResponseSchema = z
  .object({
    Service: z
      .intersection(
        ServiceSchema,
        z
          .any()
          .meta({ description: 'A complex type that contains information about the service.' }),
      )
      .exactOptional(),
  })
  .meta({
    examples: [
      {
        Service: {
          Arn: 'arn:aws:servicediscovery:us-west-2:123456789012:service/srv-e4anhexample0004',
          CreateDate: '20181118T211707Z',
          CreatorRequestId: 'example-creator-request-id-0004',
          Description: 'Example.com AWS Cloud Map HTTP Service',
          HealthCheckConfig: { FailureThreshold: 3, ResourcePath: '/', Type: 'HTTPS' },
          Id: 'srv-e4anhexample0004',
          Name: 'example-http-service',
          NamespaceId: 'ns-e4anhexample0004',
        },
      },
    ],
  })

export type GetServiceResponse = z.infer<typeof GetServiceResponseSchema>

export const GetServiceRequestSchema = z.object({
  Id: z.intersection(
    ResourceIdSchema,
    z.any().meta({ description: 'The ID of the service that you want to get settings for.' }),
  ),
})

export type GetServiceRequest = z.infer<typeof GetServiceRequestSchema>

export const InstanceSummarySchema = z
  .object({
    Id: z
      .intersection(
        ResourceIdSchema,
        z
          .any()
          .meta({
            description: 'The ID for an instance that you created by using a specified service.',
          }),
      )
      .exactOptional(),
    Attributes: z
      .intersection(
        AttributesSchema,
        z
          .any()
          .meta({
            description:
              "<p>A string map that contains the following information:</p> <ul> <li> <p>The attributes that are associated with the instance. </p> </li> <li> <p>For each attribute, the applicable value.</p> </li> </ul> <p>Supported attribute keys include the following:</p> <dl> <dt>AWS_ALIAS_DNS_NAME</dt> <dd> <p>For an alias record that routes traffic to an Elastic Load Balancing load balancer, the DNS name that's associated with the load balancer. </p> </dd> <dt>AWS_EC2_INSTANCE_ID (HTTP namespaces only)</dt> <dd> <p>The Amazon EC2 instance ID for the instance. When the <code>AWS_EC2_INSTANCE_ID</code> attribute is specified, then the <code>AWS_INSTANCE_IPV4</code> attribute contains the primary private IPv4 address.</p> </dd> <dt>AWS_INIT_HEALTH_STATUS</dt> <dd> <p>If the service configuration includes <code>HealthCheckCustomConfig</code>, you can optionally use <code>AWS_INIT_HEALTH_STATUS</code> to specify the initial status of the custom health check, <code>HEALTHY</code> or <code>UNHEALTHY</code>. If you don't specify a value for <code>AWS_INIT_HEALTH_STATUS</code>, the initial status is <code>HEALTHY</code>.</p> </dd> <dt>AWS_INSTANCE_CNAME</dt> <dd> <p>For a <code>CNAME</code> record, the domain name that Route 53 returns in response to DNS queries (for example, <code>example.com</code>).</p> </dd> <dt>AWS_INSTANCE_IPV4</dt> <dd> <p>For an <code>A</code> record, the IPv4 address that Route 53 returns in response to DNS queries (for example, <code>192.0.2.44</code>).</p> </dd> <dt>AWS_INSTANCE_IPV6</dt> <dd> <p>For an <code>AAAA</code> record, the IPv6 address that Route 53 returns in response to DNS queries (for example, <code>2001:0db8:85a3:0000:0000:abcd:0001:2345</code>).</p> </dd> <dt>AWS_INSTANCE_PORT</dt> <dd> <p>For an <code>SRV</code> record, the value that Route 53 returns for the port. In addition, if the service includes <code>HealthCheckConfig</code>, the port on the endpoint that Route 53 sends requests to.</p> </dd> </dl>",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A complex type that contains information about the instances that you registered by using a specified service.',
  })

export type InstanceSummary = z.infer<typeof InstanceSummarySchema>

export const InstanceSummaryListSchema = z.array(InstanceSummarySchema)

export type InstanceSummaryList = z.infer<typeof InstanceSummaryListSchema>

export const ListInstancesResponseSchema = z
  .object({
    Instances: z
      .intersection(
        InstanceSummaryListSchema,
        z
          .any()
          .meta({
            description:
              'Summary information about the instances that are associated with the specified service.',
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
              'If more than <code>MaxResults</code> instances match the specified criteria, you can submit another <code>ListInstances</code> request to get the next group of results. Specify the value of <code>NextToken</code> from the previous response in the next request.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    examples: [
      {
        Instances: [
          {
            Attributes: { AWS_INSTANCE_IPV4: '172.2.1.3', AWS_INSTANCE_PORT: '808' },
            Id: 'i-06bdabbae60f65a4e',
          },
        ],
      },
    ],
  })

export type ListInstancesResponse = z.infer<typeof ListInstancesResponseSchema>

export const ListInstancesRequestSchema = z.object({
  ServiceId: z.intersection(
    ResourceIdSchema,
    z.any().meta({ description: 'The ID of the service that you want to list instances for.' }),
  ),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            '<p>For the first <code>ListInstances</code> request, omit this value.</p> <p>If more than <code>MaxResults</code> instances match the specified criteria, you can submit another <code>ListInstances</code> request to get the next group of results. Specify the value of <code>NextToken</code> from the previous response in the next request.</p>',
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
            "The maximum number of instances that you want Cloud Map to return in the response to a <code>ListInstances</code> request. If you don't specify a value for <code>MaxResults</code>, Cloud Map returns up to 100 instances.",
        }),
    )
    .exactOptional(),
})

export type ListInstancesRequest = z.infer<typeof ListInstancesRequestSchema>

export const NamespaceSummarySchema = z
  .object({
    Id: z
      .intersection(ResourceIdSchema, z.any().meta({ description: 'The ID of the namespace.' }))
      .exactOptional(),
    Arn: z
      .intersection(
        ArnSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) that Cloud Map assigns to the namespace when you create it.',
          }),
      )
      .exactOptional(),
    Name: z
      .intersection(
        NamespaceNameSchema,
        z
          .any()
          .meta({
            description:
              'The name of the namespace. When you create a namespace, Cloud Map automatically creates a Route 53 hosted zone that has the same name as the namespace.',
          }),
      )
      .exactOptional(),
    Type: z
      .intersection(
        NamespaceTypeSchema,
        z.any().meta({ description: 'The type of the namespace, either public or private.' }),
      )
      .exactOptional(),
    Description: z
      .intersection(
        ResourceDescriptionSchema,
        z.any().meta({ description: 'A description for the namespace.' }),
      )
      .exactOptional(),
    ServiceCount: z
      .intersection(
        ResourceCountSchema,
        z
          .any()
          .meta({ description: 'The number of services that were created using the namespace.' }),
      )
      .exactOptional(),
    Properties: z
      .intersection(
        NamespacePropertiesSchema,
        z.any().meta({ description: 'The properties of the namespace.' }),
      )
      .exactOptional(),
    CreateDate: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The date and time that the namespace was created.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A complex type that contains information about a namespace.' })

export type NamespaceSummary = z.infer<typeof NamespaceSummarySchema>

export const NamespaceSummariesListSchema = z.array(NamespaceSummarySchema)

export type NamespaceSummariesList = z.infer<typeof NamespaceSummariesListSchema>

export const ListNamespacesResponseSchema = z
  .object({
    Namespaces: z
      .intersection(
        NamespaceSummariesListSchema,
        z
          .any()
          .meta({
            description:
              'An array that contains one <code>NamespaceSummary</code> object for each namespace that matches the specified filter criteria.',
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
              "<p>If the response contains <code>NextToken</code>, submit another <code>ListNamespaces</code> request to get the next group of results. Specify the value of <code>NextToken</code> from the previous response in the next request.</p> <note> <p>Cloud Map gets <code>MaxResults</code> namespaces and then filters them based on the specified criteria. It's possible that no namespaces in the first <code>MaxResults</code> namespaces matched the specified criteria but that subsequent groups of <code>MaxResults</code> namespaces do contain namespaces that match the criteria.</p> </note>",
          }),
      )
      .exactOptional(),
  })
  .meta({
    examples: [
      {
        Namespaces: [
          {
            Arn: 'arn:aws:servicediscovery:us-west-2:123456789012:namespace/ns-a3ccy2e7e3a7rile',
            CreateDate: 1585354387.357,
            Id: 'ns-a3ccy2e7e3a7rile',
            Name: 'local',
            Properties: {
              DnsProperties: { HostedZoneId: 'Z06752353VBUDTC32S84S' },
              HttpProperties: { HttpName: 'local' },
            },
            Type: 'DNS_PRIVATE',
          },
          {
            Arn: 'arn:aws:servicediscovery:us-west-2:123456789012:namespace/ns-pocfyjtrsmwtvcxx',
            CreateDate: 1586468974.698,
            Description: 'My second namespace',
            Id: 'ns-pocfyjtrsmwtvcxx',
            Name: 'My-second-namespace',
            Properties: { DnsProperties: {}, HttpProperties: { HttpName: 'My-second-namespace' } },
            Type: 'HTTP',
          },
          {
            Arn: 'arn:aws:servicediscovery:us-west-2:123456789012:namespace/ns-ylexjili4cdxy3xm',
            CreateDate: 1587055896.798,
            Id: 'ns-ylexjili4cdxy3xm',
            Name: 'example.com',
            Properties: {
              DnsProperties: { HostedZoneId: 'Z09983722P0QME1B3KC8I' },
              HttpProperties: { HttpName: 'example.com' },
            },
            Type: 'DNS_PRIVATE',
          },
        ],
      },
    ],
  })

export type ListNamespacesResponse = z.infer<typeof ListNamespacesResponseSchema>

export const NamespaceFilterNameSchema = z.enum(['TYPE', 'NAME', 'HTTP_NAME'])

export type NamespaceFilterName = z.infer<typeof NamespaceFilterNameSchema>

export const FilterValueSchema = z.string().min(1).max(255)

export type FilterValue = z.infer<typeof FilterValueSchema>

export const FilterValuesSchema = z.array(FilterValueSchema)

export type FilterValues = z.infer<typeof FilterValuesSchema>

export const FilterConditionSchema = z.enum(['EQ', 'IN', 'BETWEEN', 'BEGINS_WITH'])

export type FilterCondition = z.infer<typeof FilterConditionSchema>

export const NamespaceFilterSchema = z
  .object({
    Name: z.intersection(
      NamespaceFilterNameSchema,
      z
        .any()
        .meta({
          description:
            '<p>Specify the namespaces that you want to get using one of the following.</p> <ul> <li> <p> <code>TYPE</code>: Gets the namespaces of the specified type.</p> </li> <li> <p> <code>NAME</code>: Gets the namespaces with the specified name.</p> </li> <li> <p> <code>HTTP_NAME</code>: Gets the namespaces with the specified HTTP name.</p> </li> </ul>',
        }),
    ),
    Values: z.intersection(
      FilterValuesSchema,
      z
        .any()
        .meta({
          description:
            '<p>Specify the values that are applicable to the value that you specify for <code>Name</code>.</p> <ul> <li> <p> <code>TYPE</code>: Specify <code>HTTP</code>, <code>DNS_PUBLIC</code>, or <code>DNS_PRIVATE</code>.</p> </li> <li> <p> <code>NAME</code>: Specify the name of the namespace, which is found in <code>Namespace.Name</code>.</p> </li> <li> <p> <code>HTTP_NAME</code>: Specify the HTTP name of the namespace, which is found in <code>Namespace.Properties.HttpProperties.HttpName</code>.</p> </li> </ul>',
        }),
    ),
    Condition: z
      .intersection(
        FilterConditionSchema,
        z
          .any()
          .meta({
            description:
              '<p>Specify the operator that you want to use to determine whether a namespace matches the specified value. Valid values for <code>Condition</code> are one of the following.</p> <ul> <li> <p> <code>EQ</code>: When you specify <code>EQ</code> for <code>Condition</code>, you can specify only one value. <code>EQ</code> is supported for <code>TYPE</code>, <code>NAME</code>, and <code>HTTP_NAME</code>. <code>EQ</code> is the default condition and can be omitted.</p> </li> <li> <p> <code>BEGINS_WITH</code>: When you specify <code>BEGINS_WITH</code> for <code>Condition</code>, you can specify only one value. <code>BEGINS_WITH</code> is supported for <code>TYPE</code>, <code>NAME</code>, and <code>HTTP_NAME</code>.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A complex type that identifies the namespaces that you want to list. You can choose to list public or private namespaces.',
  })

export type NamespaceFilter = z.infer<typeof NamespaceFilterSchema>

export const NamespaceFiltersSchema = z.array(NamespaceFilterSchema)

export type NamespaceFilters = z.infer<typeof NamespaceFiltersSchema>

export const ListNamespacesRequestSchema = z.object({
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            "<p>For the first <code>ListNamespaces</code> request, omit this value.</p> <p>If the response contains <code>NextToken</code>, submit another <code>ListNamespaces</code> request to get the next group of results. Specify the value of <code>NextToken</code> from the previous response in the next request.</p> <note> <p>Cloud Map gets <code>MaxResults</code> namespaces and then filters them based on the specified criteria. It's possible that no namespaces in the first <code>MaxResults</code> namespaces matched the specified criteria but that subsequent groups of <code>MaxResults</code> namespaces do contain namespaces that match the criteria.</p> </note>",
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
            "The maximum number of namespaces that you want Cloud Map to return in the response to a <code>ListNamespaces</code> request. If you don't specify a value for <code>MaxResults</code>, Cloud Map returns up to 100 namespaces.",
        }),
    )
    .exactOptional(),
  Filters: z
    .intersection(
      NamespaceFiltersSchema,
      z
        .any()
        .meta({
          description:
            '<p>A complex type that contains specifications for the namespaces that you want to list.</p> <p>If you specify more than one filter, a namespace must match all filters to be returned by <code>ListNamespaces</code>.</p>',
        }),
    )
    .exactOptional(),
})

export type ListNamespacesRequest = z.infer<typeof ListNamespacesRequestSchema>

export const OperationSummarySchema = z
  .object({
    Id: z
      .intersection(OperationIdSchema, z.any().meta({ description: 'The ID for an operation.' }))
      .exactOptional(),
    Status: z
      .intersection(
        OperationStatusSchema,
        z
          .any()
          .meta({
            description:
              '<p>The status of the operation. Values include the following:</p> <ul> <li> <p> <b>SUBMITTED</b>: This is the initial state immediately after you submit a request.</p> </li> <li> <p> <b>PENDING</b>: Cloud Map is performing the operation.</p> </li> <li> <p> <b>SUCCESS</b>: The operation succeeded.</p> </li> <li> <p> <b>FAIL</b>: The operation failed. For the failure reason, see <code>ErrorMessage</code>.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A complex type that contains information about an operation that matches the criteria that you specified in a <a href="https://docs.aws.amazon.com/cloud-map/latest/api/API_ListOperations.html">ListOperations</a> request.',
  })

export type OperationSummary = z.infer<typeof OperationSummarySchema>

export const OperationSummaryListSchema = z.array(OperationSummarySchema)

export type OperationSummaryList = z.infer<typeof OperationSummaryListSchema>

export const ListOperationsResponseSchema = z
  .object({
    Operations: z
      .intersection(
        OperationSummaryListSchema,
        z
          .any()
          .meta({
            description:
              'Summary information about the operations that match the specified criteria.',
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
              "<p>If the response contains <code>NextToken</code>, submit another <code>ListOperations</code> request to get the next group of results. Specify the value of <code>NextToken</code> from the previous response in the next request.</p> <note> <p>Cloud Map gets <code>MaxResults</code> operations and then filters them based on the specified criteria. It's possible that no operations in the first <code>MaxResults</code> operations matched the specified criteria but that subsequent groups of <code>MaxResults</code> operations do contain operations that match the criteria.</p> </note>",
          }),
      )
      .exactOptional(),
  })
  .meta({
    examples: [
      {
        Operations: [
          { Id: '76yy8ovhpdz0plmjzbsnqgnrqvpv2qdt-kexample', Status: 'SUCCESS' },
          { Id: 'prysnyzpji3u2ciy45nke83x2zanl7yk-dexample', Status: 'SUCCESS' },
          { Id: 'ko4ekftir7kzlbechsh7xvcdgcpk66gh-7example', Status: 'PENDING' },
        ],
      },
    ],
  })

export type ListOperationsResponse = z.infer<typeof ListOperationsResponseSchema>

export const OperationFilterNameSchema = z.enum([
  'NAMESPACE_ID',
  'SERVICE_ID',
  'STATUS',
  'TYPE',
  'UPDATE_DATE',
])

export type OperationFilterName = z.infer<typeof OperationFilterNameSchema>

export const OperationFilterSchema = z
  .object({
    Name: z.intersection(
      OperationFilterNameSchema,
      z
        .any()
        .meta({
          description:
            '<p>Specify the operations that you want to get:</p> <ul> <li> <p> <b>NAMESPACE_ID</b>: Gets operations related to specified namespaces.</p> </li> <li> <p> <b>SERVICE_ID</b>: Gets operations related to specified services.</p> </li> <li> <p> <b>STATUS</b>: Gets operations based on the status of the operations: <code>SUBMITTED</code>, <code>PENDING</code>, <code>SUCCEED</code>, or <code>FAIL</code>.</p> </li> <li> <p> <b>TYPE</b>: Gets specified types of operation.</p> </li> <li> <p> <b>UPDATE_DATE</b>: Gets operations that changed status during a specified date/time range. </p> </li> </ul>',
        }),
    ),
    Values: z.intersection(
      FilterValuesSchema,
      z
        .any()
        .meta({
          description:
            '<p>Specify values that are applicable to the value that you specify for <code>Name</code>: </p> <ul> <li> <p> <b>NAMESPACE_ID</b>: Specify one namespace ID.</p> </li> <li> <p> <b>SERVICE_ID</b>: Specify one service ID.</p> </li> <li> <p> <b>STATUS</b>: Specify one or more statuses: <code>SUBMITTED</code>, <code>PENDING</code>, <code>SUCCEED</code>, or <code>FAIL</code>.</p> </li> <li> <p> <b>TYPE</b>: Specify one or more of the following types: <code>CREATE_NAMESPACE</code>, <code>DELETE_NAMESPACE</code>, <code>UPDATE_SERVICE</code>, <code>REGISTER_INSTANCE</code>, or <code>DEREGISTER_INSTANCE</code>.</p> </li> <li> <p> <b>UPDATE_DATE</b>: Specify a start date and an end date in Unix date/time format and Coordinated Universal Time (UTC). The start date must be the first value.</p> </li> </ul>',
        }),
    ),
    Condition: z
      .intersection(
        FilterConditionSchema,
        z
          .any()
          .meta({
            description:
              '<p>The operator that you want to use to determine whether an operation matches the specified value. Valid values for condition include:</p> <ul> <li> <p> <code>EQ</code>: When you specify <code>EQ</code> for the condition, you can specify only one value. <code>EQ</code> is supported for <code>NAMESPACE_ID</code>, <code>SERVICE_ID</code>, <code>STATUS</code>, and <code>TYPE</code>. <code>EQ</code> is the default condition and can be omitted.</p> </li> <li> <p> <code>IN</code>: When you specify <code>IN</code> for the condition, you can specify a list of one or more values. <code>IN</code> is supported for <code>STATUS</code> and <code>TYPE</code>. An operation must match one of the specified values to be returned in the response.</p> </li> <li> <p> <code>BETWEEN</code>: Specify a start date and an end date in Unix date/time format and Coordinated Universal Time (UTC). The start date must be the first value. <code>BETWEEN</code> is supported for <code>UPDATE_DATE</code>. </p> </li> </ul>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'A complex type that lets you select the operations that you want to list.',
  })

export type OperationFilter = z.infer<typeof OperationFilterSchema>

export const OperationFiltersSchema = z.array(OperationFilterSchema)

export type OperationFilters = z.infer<typeof OperationFiltersSchema>

export const ListOperationsRequestSchema = z.object({
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            "<p>For the first <code>ListOperations</code> request, omit this value.</p> <p>If the response contains <code>NextToken</code>, submit another <code>ListOperations</code> request to get the next group of results. Specify the value of <code>NextToken</code> from the previous response in the next request.</p> <note> <p>Cloud Map gets <code>MaxResults</code> operations and then filters them based on the specified criteria. It's possible that no operations in the first <code>MaxResults</code> operations matched the specified criteria but that subsequent groups of <code>MaxResults</code> operations do contain operations that match the criteria.</p> </note>",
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
            "The maximum number of items that you want Cloud Map to return in the response to a <code>ListOperations</code> request. If you don't specify a value for <code>MaxResults</code>, Cloud Map returns up to 100 operations.",
        }),
    )
    .exactOptional(),
  Filters: z
    .intersection(
      OperationFiltersSchema,
      z
        .any()
        .meta({
          description:
            '<p>A complex type that contains specifications for the operations that you want to list, for example, operations that you started between a specified start date and end date.</p> <p>If you specify more than one filter, an operation must match all filters to be returned by <code>ListOperations</code>.</p>',
        }),
    )
    .exactOptional(),
})

export type ListOperationsRequest = z.infer<typeof ListOperationsRequestSchema>

export const ServiceSummarySchema = z
  .object({
    Id: z
      .intersection(
        ResourceIdSchema,
        z
          .any()
          .meta({
            description: 'The ID that Cloud Map assigned to the service when you created it.',
          }),
      )
      .exactOptional(),
    Arn: z
      .intersection(
        ArnSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) that Cloud Map assigns to the service when you create it.',
          }),
      )
      .exactOptional(),
    Name: z
      .intersection(ServiceNameSchema, z.any().meta({ description: 'The name of the service.' }))
      .exactOptional(),
    Type: z
      .intersection(
        ServiceTypeSchema,
        z
          .any()
          .meta({
            description:
              '<p>Describes the systems that can be used to discover the service instances.</p> <dl> <dt>DNS_HTTP</dt> <dd> <p>The service instances can be discovered using either DNS queries or the <code>DiscoverInstances</code> API operation.</p> </dd> <dt>HTTP</dt> <dd> <p>The service instances can only be discovered using the <code>DiscoverInstances</code> API operation.</p> </dd> <dt>DNS</dt> <dd> <p>Reserved.</p> </dd> </dl>',
          }),
      )
      .exactOptional(),
    Description: z
      .intersection(
        ResourceDescriptionSchema,
        z
          .any()
          .meta({ description: 'The description that you specify when you create the service.' }),
      )
      .exactOptional(),
    InstanceCount: z
      .intersection(
        ResourceCountSchema,
        z
          .any()
          .meta({
            description:
              "The number of instances that are currently associated with the service. Instances that were previously associated with the service but that are deleted aren't included in the count. The count might not reflect pending registrations and deregistrations.",
          }),
      )
      .exactOptional(),
    DnsConfig: z
      .intersection(
        DnsConfigSchema,
        z
          .any()
          .meta({
            description:
              'Information about the Route 53 DNS records that you want Cloud Map to create when you register an instance.',
          }),
      )
      .exactOptional(),
    HealthCheckConfig: z
      .intersection(
        HealthCheckConfigSchema,
        z
          .any()
          .meta({
            description:
              ' <i>Public DNS and HTTP namespaces only.</i> Settings for an optional health check. If you specify settings for a health check, Cloud Map associates the health check with the records that you specify in <code>DnsConfig</code>.',
          }),
      )
      .exactOptional(),
    HealthCheckCustomConfig: z
      .intersection(
        HealthCheckCustomConfigSchema,
        z
          .any()
          .meta({
            description:
              "<p>Information about an optional custom health check. A custom health check, which requires that you use a third-party health checker to evaluate the health of your resources, is useful in the following circumstances:</p> <ul> <li> <p>You can't use a health check that's defined by <code>HealthCheckConfig</code> because the resource isn't available over the internet. For example, you can use a custom health check when the instance is in an Amazon VPC. (To check the health of resources in a VPC, the health checker must also be in the VPC.)</p> </li> <li> <p>You want to use a third-party health checker regardless of where your resources are located.</p> </li> </ul> <important> <p>If you specify a health check configuration, you can specify either <code>HealthCheckCustomConfig</code> or <code>HealthCheckConfig</code> but not both.</p> </important>",
          }),
      )
      .exactOptional(),
    CreateDate: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The date and time that the service was created.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A complex type that contains information about a specified service.' })

export type ServiceSummary = z.infer<typeof ServiceSummarySchema>

export const ServiceSummariesListSchema = z.array(ServiceSummarySchema)

export type ServiceSummariesList = z.infer<typeof ServiceSummariesListSchema>

export const ListServicesResponseSchema = z
  .object({
    Services: z
      .intersection(
        ServiceSummariesListSchema,
        z
          .any()
          .meta({
            description:
              'An array that contains one <code>ServiceSummary</code> object for each service that matches the specified filter criteria.',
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
              "<p>If the response contains <code>NextToken</code>, submit another <code>ListServices</code> request to get the next group of results. Specify the value of <code>NextToken</code> from the previous response in the next request.</p> <note> <p>Cloud Map gets <code>MaxResults</code> services and then filters them based on the specified criteria. It's possible that no services in the first <code>MaxResults</code> services matched the specified criteria but that subsequent groups of <code>MaxResults</code> services do contain services that match the criteria.</p> </note>",
          }),
      )
      .exactOptional(),
  })
  .meta({
    examples: [
      {
        Services: [
          {
            Arn: 'arn:aws:servicediscovery:us-west-2:123456789012:service/srv-p5zdwlg5uvvzjita',
            CreateDate: 1587081768.334,
            DnsConfig: { DnsRecords: [{ TTL: 60, Type: 'A' }], RoutingPolicy: 'MULTIVALUE' },
            Id: 'srv-p5zdwlg5uvvzjita',
            Name: 'myservice',
          },
        ],
      },
    ],
  })

export type ListServicesResponse = z.infer<typeof ListServicesResponseSchema>

export const ServiceFilterNameSchema = z.literal('NAMESPACE_ID')

export type ServiceFilterName = z.infer<typeof ServiceFilterNameSchema>

export const ServiceFilterSchema = z
  .object({
    Name: z.intersection(
      ServiceFilterNameSchema,
      z.any().meta({ description: 'Specify <code>NAMESPACE_ID</code>.' }),
    ),
    Values: z.intersection(
      FilterValuesSchema,
      z
        .any()
        .meta({
          description:
            'The values that are applicable to the value that you specify for <code>Condition</code> to filter the list of services.',
        }),
    ),
    Condition: z
      .intersection(
        FilterConditionSchema,
        z
          .any()
          .meta({
            description:
              '<p>The operator that you want to use to determine whether a service is returned by <code>ListServices</code>. Valid values for <code>Condition</code> include the following:</p> <ul> <li> <p> <code>EQ</code>: When you specify <code>EQ</code>, specify one namespace ID for <code>Values</code>. <code>EQ</code> is the default condition and can be omitted.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A complex type that lets you specify the namespaces that you want to list services for.',
  })

export type ServiceFilter = z.infer<typeof ServiceFilterSchema>

export const ServiceFiltersSchema = z.array(ServiceFilterSchema)

export type ServiceFilters = z.infer<typeof ServiceFiltersSchema>

export const ListServicesRequestSchema = z.object({
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            "<p>For the first <code>ListServices</code> request, omit this value.</p> <p>If the response contains <code>NextToken</code>, submit another <code>ListServices</code> request to get the next group of results. Specify the value of <code>NextToken</code> from the previous response in the next request.</p> <note> <p>Cloud Map gets <code>MaxResults</code> services and then filters them based on the specified criteria. It's possible that no services in the first <code>MaxResults</code> services matched the specified criteria but that subsequent groups of <code>MaxResults</code> services do contain services that match the criteria.</p> </note>",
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
            "The maximum number of services that you want Cloud Map to return in the response to a <code>ListServices</code> request. If you don't specify a value for <code>MaxResults</code>, Cloud Map returns up to 100 services.",
        }),
    )
    .exactOptional(),
  Filters: z
    .intersection(
      ServiceFiltersSchema,
      z
        .any()
        .meta({
          description:
            '<p>A complex type that contains specifications for the namespaces that you want to list services for. </p> <p>If you specify more than one filter, an operation must match all filters to be returned by <code>ListServices</code>.</p>',
        }),
    )
    .exactOptional(),
})

export type ListServicesRequest = z.infer<typeof ListServicesRequestSchema>

export const ListTagsForResourceResponseSchema = z
  .object({
    Tags: z
      .intersection(
        TagListSchema,
        z.any().meta({ description: 'The tags that are assigned to the resource.' }),
      )
      .exactOptional(),
  })
  .meta({
    examples: [
      {
        Tags: [
          { Key: 'Project', Value: 'Zeta' },
          { Key: 'Department', Value: 'Engineering' },
        ],
      },
    ],
  })

export type ListTagsForResourceResponse = z.infer<typeof ListTagsForResourceResponseSchema>

export const AmazonResourceNameSchema = z.string().min(1).max(1011)

export type AmazonResourceName = z.infer<typeof AmazonResourceNameSchema>

export const ListTagsForResourceRequestSchema = z.object({
  ResourceARN: z.intersection(
    AmazonResourceNameSchema,
    z
      .any()
      .meta({
        description:
          'The Amazon Resource Name (ARN) of the resource that you want to retrieve tags for.',
      }),
  ),
})

export type ListTagsForResourceRequest = z.infer<typeof ListTagsForResourceRequestSchema>

export const ResourceNotFoundExceptionSchema = z.any()

export type ResourceNotFoundException = z.infer<typeof ResourceNotFoundExceptionSchema>

export const RegisterInstanceResponseSchema = z
  .object({
    OperationId: z
      .intersection(
        OperationIdSchema,
        z
          .any()
          .meta({
            description:
              'A value that you can use to determine whether the request completed successfully. To get the status of the operation, see <a href="https://docs.aws.amazon.com/cloud-map/latest/api/API_GetOperation.html">GetOperation</a>.',
          }),
      )
      .exactOptional(),
  })
  .meta({ examples: [{ OperationId: '4yejorelbukcjzpnr6tlmrghsjwpngf4-k95yg2u7' }] })

export type RegisterInstanceResponse = z.infer<typeof RegisterInstanceResponseSchema>

export const InstanceIdSchema = z
  .string()
  .regex(/^[0-9a-zA-Z_\/:.@-]+$/)
  .max(64)

export type InstanceId = z.infer<typeof InstanceIdSchema>

export const RegisterInstanceRequestSchema = z.object({
  ServiceId: z.intersection(
    ResourceIdSchema,
    z
      .any()
      .meta({
        description: 'The ID of the service that you want to use for settings for the instance.',
      }),
  ),
  InstanceId: z.intersection(
    InstanceIdSchema,
    z
      .any()
      .meta({
        description:
          "<p>An identifier that you want to associate with the instance. Note the following:</p> <ul> <li> <p>If the service that's specified by <code>ServiceId</code> includes settings for an <code>SRV</code> record, the value of <code>InstanceId</code> is automatically included as part of the value for the <code>SRV</code> record. For more information, see <a href=\"https://docs.aws.amazon.com/cloud-map/latest/api/API_DnsRecord.html#cloudmap-Type-DnsRecord-Type\">DnsRecord &gt; Type</a>.</p> </li> <li> <p>You can use this value to update an existing instance.</p> </li> <li> <p>To register a new instance, you must specify a value that's unique among instances that you register by using the same service. </p> </li> <li> <p>If you specify an existing <code>InstanceId</code> and <code>ServiceId</code>, Cloud Map updates the existing DNS records, if any. If there's also an existing health check, Cloud Map deletes the old health check and creates a new one. </p> <note> <p>The health check isn't deleted immediately, so it will still appear for a while if you submit a <code>ListHealthChecks</code> request, for example.</p> </note> </li> </ul> <note> <p>Do not include sensitive information in <code>InstanceId</code> if the namespace is discoverable by public DNS queries and any <code>Type</code> member of <code>DnsRecord</code> for the service contains <code>SRV</code> because the <code>InstanceId</code> is discoverable by public DNS queries.</p> </note>",
      }),
  ),
  CreatorRequestId: z
    .intersection(
      ResourceIdSchema,
      z
        .any()
        .meta({
          description:
            "A unique string that identifies the request and that allows failed <code>RegisterInstance</code> requests to be retried without the risk of executing the operation twice. You must use a unique <code>CreatorRequestId</code> string every time you submit a <code>RegisterInstance</code> request if you're registering additional instances for the same namespace and service. <code>CreatorRequestId</code> can be any unique string (for example, a date/time stamp).",
        }),
    )
    .exactOptional(),
  Attributes: z.intersection(
    AttributesSchema,
    z
      .any()
      .meta({
        description:
          "<p>A string map that contains the following information for the service that you specify in <code>ServiceId</code>:</p> <ul> <li> <p>The attributes that apply to the records that are defined in the service. </p> </li> <li> <p>For each attribute, the applicable value.</p> </li> </ul> <note> <p>Do not include sensitive information in the attributes if the namespace is discoverable by public DNS queries.</p> </note> <p>Supported attribute keys include the following:</p> <dl> <dt>AWS_ALIAS_DNS_NAME</dt> <dd> <p>If you want Cloud Map to create an Amazon Route 53 alias record that routes traffic to an Elastic Load Balancing load balancer, specify the DNS name that's associated with the load balancer. For information about how to get the DNS name, see \"DNSName\" in the topic <a href=\"https://docs.aws.amazon.com/Route53/latest/APIReference/API_AliasTarget.html\">AliasTarget</a> in the <i>Route 53 API Reference</i>.</p> <p>Note the following:</p> <ul> <li> <p>The configuration for the service that's specified by <code>ServiceId</code> must include settings for an <code>A</code> record, an <code>AAAA</code> record, or both.</p> </li> <li> <p>In the service that's specified by <code>ServiceId</code>, the value of <code>RoutingPolicy</code> must be <code>WEIGHTED</code>.</p> </li> <li> <p>If the service that's specified by <code>ServiceId</code> includes <code>HealthCheckConfig</code> settings, Cloud Map will create the Route 53 health check, but it doesn't associate the health check with the alias record.</p> </li> <li> <p>Auto naming currently doesn't support creating alias records that route traffic to Amazon Web Services resources other than Elastic Load Balancing load balancers.</p> </li> <li> <p>If you specify a value for <code>AWS_ALIAS_DNS_NAME</code>, don't specify values for any of the <code>AWS_INSTANCE</code> attributes.</p> </li> </ul> </dd> <dt>AWS_EC2_INSTANCE_ID</dt> <dd> <p> <i>HTTP namespaces only.</i> The Amazon EC2 instance ID for the instance. If the <code>AWS_EC2_INSTANCE_ID</code> attribute is specified, then the only other attribute that can be specified is <code>AWS_INIT_HEALTH_STATUS</code>. When the <code>AWS_EC2_INSTANCE_ID</code> attribute is specified, then the <code>AWS_INSTANCE_IPV4</code> attribute will be filled out with the primary private IPv4 address.</p> </dd> <dt>AWS_INIT_HEALTH_STATUS</dt> <dd> <p>If the service configuration includes <code>HealthCheckCustomConfig</code>, you can optionally use <code>AWS_INIT_HEALTH_STATUS</code> to specify the initial status of the custom health check, <code>HEALTHY</code> or <code>UNHEALTHY</code>. If you don't specify a value for <code>AWS_INIT_HEALTH_STATUS</code>, the initial status is <code>HEALTHY</code>.</p> </dd> <dt>AWS_INSTANCE_CNAME</dt> <dd> <p>If the service configuration includes a <code>CNAME</code> record, the domain name that you want Route 53 to return in response to DNS queries (for example, <code>example.com</code>).</p> <p>This value is required if the service specified by <code>ServiceId</code> includes settings for an <code>CNAME</code> record.</p> </dd> <dt>AWS_INSTANCE_IPV4</dt> <dd> <p>If the service configuration includes an <code>A</code> record, the IPv4 address that you want Route 53 to return in response to DNS queries (for example, <code>192.0.2.44</code>).</p> <p>This value is required if the service specified by <code>ServiceId</code> includes settings for an <code>A</code> record. If the service includes settings for an <code>SRV</code> record, you must specify a value for <code>AWS_INSTANCE_IPV4</code>, <code>AWS_INSTANCE_IPV6</code>, or both.</p> </dd> <dt>AWS_INSTANCE_IPV6</dt> <dd> <p>If the service configuration includes an <code>AAAA</code> record, the IPv6 address that you want Route 53 to return in response to DNS queries (for example, <code>2001:0db8:85a3:0000:0000:abcd:0001:2345</code>).</p> <p>This value is required if the service specified by <code>ServiceId</code> includes settings for an <code>AAAA</code> record. If the service includes settings for an <code>SRV</code> record, you must specify a value for <code>AWS_INSTANCE_IPV4</code>, <code>AWS_INSTANCE_IPV6</code>, or both.</p> </dd> <dt>AWS_INSTANCE_PORT</dt> <dd> <p>If the service includes an <code>SRV</code> record, the value that you want Route 53 to return for the port.</p> <p>If the service includes <code>HealthCheckConfig</code>, the port on the endpoint that you want Route 53 to send requests to. </p> <p>This value is required if you specified settings for an <code>SRV</code> record or a Route 53 health check when you created the service.</p> </dd> <dt>Custom attributes</dt> <dd> <p>You can add up to 30 custom attributes. For each key-value pair, the maximum length of the attribute name is 255 characters, and the maximum length of the attribute value is 1,024 characters. The total size of all provided attributes (sum of all keys and values) must not exceed 5,000 characters.</p> </dd> </dl>",
      }),
  ),
})

export type RegisterInstanceRequest = z.infer<typeof RegisterInstanceRequestSchema>

export const TagResourceResponseSchema = z.object({}).meta({ examples: [{}] })

export type TagResourceResponse = z.infer<typeof TagResourceResponseSchema>

export const TagResourceRequestSchema = z.object({
  ResourceARN: z.intersection(
    AmazonResourceNameSchema,
    z
      .any()
      .meta({
        description:
          'The Amazon Resource Name (ARN) of the resource that you want to retrieve tags for.',
      }),
  ),
  Tags: z.intersection(
    TagListSchema,
    z
      .any()
      .meta({
        description:
          "The tags to add to the specified resource. Specifying the tag key is required. You can set the value of a tag to an empty string, but you can't set the value of a tag to null.",
      }),
  ),
})

export type TagResourceRequest = z.infer<typeof TagResourceRequestSchema>

export const UntagResourceResponseSchema = z.object({}).meta({ examples: [{}] })

export type UntagResourceResponse = z.infer<typeof UntagResourceResponseSchema>

export const TagKeyListSchema = z.array(TagKeySchema).min(0).max(200)

export type TagKeyList = z.infer<typeof TagKeyListSchema>

export const UntagResourceRequestSchema = z.object({
  ResourceARN: z.intersection(
    AmazonResourceNameSchema,
    z
      .any()
      .meta({
        description:
          'The Amazon Resource Name (ARN) of the resource that you want to retrieve tags for.',
      }),
  ),
  TagKeys: z.intersection(
    TagKeyListSchema,
    z.any().meta({ description: 'The tag keys to remove from the specified resource.' }),
  ),
})

export type UntagResourceRequest = z.infer<typeof UntagResourceRequestSchema>

export const UpdateHttpNamespaceResponseSchema = z.object({
  OperationId: z
    .intersection(
      OperationIdSchema,
      z
        .any()
        .meta({
          description:
            'A value that you can use to determine whether the request completed successfully. To get the status of the operation, see <a href="https://docs.aws.amazon.com/cloud-map/latest/api/API_GetOperation.html">GetOperation</a>.',
        }),
    )
    .exactOptional(),
})

export type UpdateHttpNamespaceResponse = z.infer<typeof UpdateHttpNamespaceResponseSchema>

export const HttpNamespaceChangeSchema = z
  .object({
    Description: z.intersection(
      ResourceDescriptionSchema,
      z.any().meta({ description: 'An updated description for the HTTP namespace.' }),
    ),
  })
  .meta({ description: 'Updated properties for the HTTP namespace.' })

export type HttpNamespaceChange = z.infer<typeof HttpNamespaceChangeSchema>

export const UpdateHttpNamespaceRequestSchema = z.object({
  Id: z.intersection(
    ResourceIdSchema,
    z.any().meta({ description: 'The ID of the namespace that you want to update.' }),
  ),
  UpdaterRequestId: z
    .intersection(
      ResourceIdSchema,
      z
        .any()
        .meta({
          description:
            'A unique string that identifies the request and that allows failed <code>UpdateHttpNamespace</code> requests to be retried without the risk of running the operation twice. <code>UpdaterRequestId</code> can be any unique string (for example, a date/timestamp).',
        }),
    )
    .exactOptional(),
  Namespace: z.intersection(
    HttpNamespaceChangeSchema,
    z.any().meta({ description: 'Updated properties for the the HTTP namespace.' }),
  ),
})

export type UpdateHttpNamespaceRequest = z.infer<typeof UpdateHttpNamespaceRequestSchema>

export const CustomHealthStatusSchema = z.enum(['HEALTHY', 'UNHEALTHY'])

export type CustomHealthStatus = z.infer<typeof CustomHealthStatusSchema>

export const UpdateInstanceCustomHealthStatusRequestSchema = z.object({
  ServiceId: z.intersection(
    ResourceIdSchema,
    z
      .any()
      .meta({
        description:
          'The ID of the service that includes the configuration for the custom health check that you want to change the status for.',
      }),
  ),
  InstanceId: z.intersection(
    ResourceIdSchema,
    z
      .any()
      .meta({
        description: 'The ID of the instance that you want to change the health status for.',
      }),
  ),
  Status: z.intersection(
    CustomHealthStatusSchema,
    z
      .any()
      .meta({
        description:
          'The new status of the instance, <code>HEALTHY</code> or <code>UNHEALTHY</code>.',
      }),
  ),
})

export type UpdateInstanceCustomHealthStatusRequest = z.infer<
  typeof UpdateInstanceCustomHealthStatusRequestSchema
>

export const CustomHealthNotFoundSchema = z.any()

export type CustomHealthNotFound = z.infer<typeof CustomHealthNotFoundSchema>

export const UpdatePrivateDnsNamespaceResponseSchema = z.object({
  OperationId: z
    .intersection(
      OperationIdSchema,
      z
        .any()
        .meta({
          description:
            'A value that you can use to determine whether the request completed successfully. To get the status of the operation, see <a href="https://docs.aws.amazon.com/cloud-map/latest/api/API_GetOperation.html">GetOperation</a>.',
        }),
    )
    .exactOptional(),
})

export type UpdatePrivateDnsNamespaceResponse = z.infer<
  typeof UpdatePrivateDnsNamespaceResponseSchema
>

export const SOAChangeSchema = z
  .object({
    TTL: z.intersection(
      RecordTTLSchema,
      z
        .any()
        .meta({ description: 'The updated time to live (TTL) for purposes of negative caching.' }),
    ),
  })
  .meta({
    description:
      'Updated Start of Authority (SOA) properties for a public or private DNS namespace.',
  })

export type SOAChange = z.infer<typeof SOAChangeSchema>

export const PrivateDnsPropertiesMutableChangeSchema = z
  .object({
    SOA: z.intersection(
      SOAChangeSchema,
      z
        .any()
        .meta({
          description:
            'Updated fields for the Start of Authority (SOA) record for the hosted zone for the private DNS namespace.',
        }),
    ),
  })
  .meta({ description: 'Updated DNS properties for the private DNS namespace.' })

export type PrivateDnsPropertiesMutableChange = z.infer<
  typeof PrivateDnsPropertiesMutableChangeSchema
>

export const PrivateDnsNamespacePropertiesChangeSchema = z
  .object({
    DnsProperties: z.intersection(
      PrivateDnsPropertiesMutableChangeSchema,
      z.any().meta({ description: 'Updated DNS properties for the private DNS namespace.' }),
    ),
  })
  .meta({ description: 'Updated properties for the private DNS namespace.' })

export type PrivateDnsNamespacePropertiesChange = z.infer<
  typeof PrivateDnsNamespacePropertiesChangeSchema
>

export const PrivateDnsNamespaceChangeSchema = z
  .object({
    Description: z
      .intersection(
        ResourceDescriptionSchema,
        z.any().meta({ description: 'An updated description for the private DNS namespace.' }),
      )
      .exactOptional(),
    Properties: z
      .intersection(
        PrivateDnsNamespacePropertiesChangeSchema,
        z.any().meta({ description: 'Properties to be updated in the private DNS namespace.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Updated properties for the private DNS namespace.' })

export type PrivateDnsNamespaceChange = z.infer<typeof PrivateDnsNamespaceChangeSchema>

export const UpdatePrivateDnsNamespaceRequestSchema = z.object({
  Id: z.intersection(
    ResourceIdSchema,
    z.any().meta({ description: 'The ID of the namespace that you want to update.' }),
  ),
  UpdaterRequestId: z
    .intersection(
      ResourceIdSchema,
      z
        .any()
        .meta({
          description:
            'A unique string that identifies the request and that allows failed <code>UpdatePrivateDnsNamespace</code> requests to be retried without the risk of running the operation twice. <code>UpdaterRequestId</code> can be any unique string (for example, a date/timestamp).',
        }),
    )
    .exactOptional(),
  Namespace: z.intersection(
    PrivateDnsNamespaceChangeSchema,
    z.any().meta({ description: 'Updated properties for the private DNS namespace.' }),
  ),
})

export type UpdatePrivateDnsNamespaceRequest = z.infer<
  typeof UpdatePrivateDnsNamespaceRequestSchema
>

export const UpdatePublicDnsNamespaceResponseSchema = z.object({
  OperationId: z
    .intersection(
      OperationIdSchema,
      z
        .any()
        .meta({
          description:
            'A value that you can use to determine whether the request completed successfully. To get the status of the operation, see <a href="https://docs.aws.amazon.com/cloud-map/latest/api/API_GetOperation.html">GetOperation</a>.',
        }),
    )
    .exactOptional(),
})

export type UpdatePublicDnsNamespaceResponse = z.infer<
  typeof UpdatePublicDnsNamespaceResponseSchema
>

export const PublicDnsPropertiesMutableChangeSchema = z
  .object({
    SOA: z.intersection(
      SOAChangeSchema,
      z
        .any()
        .meta({
          description:
            'Updated fields for the Start of Authority (SOA) record for the hosted zone for the public DNS namespace.',
        }),
    ),
  })
  .meta({ description: 'Updated DNS properties for the public DNS namespace.' })

export type PublicDnsPropertiesMutableChange = z.infer<
  typeof PublicDnsPropertiesMutableChangeSchema
>

export const PublicDnsNamespacePropertiesChangeSchema = z
  .object({
    DnsProperties: z.intersection(
      PublicDnsPropertiesMutableChangeSchema,
      z
        .any()
        .meta({
          description: 'Updated DNS properties for the hosted zone for the public DNS namespace.',
        }),
    ),
  })
  .meta({ description: 'Updated properties for the public DNS namespace.' })

export type PublicDnsNamespacePropertiesChange = z.infer<
  typeof PublicDnsNamespacePropertiesChangeSchema
>

export const PublicDnsNamespaceChangeSchema = z
  .object({
    Description: z
      .intersection(
        ResourceDescriptionSchema,
        z.any().meta({ description: 'An updated description for the public DNS namespace.' }),
      )
      .exactOptional(),
    Properties: z
      .intersection(
        PublicDnsNamespacePropertiesChangeSchema,
        z.any().meta({ description: 'Properties to be updated in the public DNS namespace.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Updated properties for the public DNS namespace.' })

export type PublicDnsNamespaceChange = z.infer<typeof PublicDnsNamespaceChangeSchema>

export const UpdatePublicDnsNamespaceRequestSchema = z.object({
  Id: z.intersection(
    ResourceIdSchema,
    z.any().meta({ description: 'The ID of the namespace being updated.' }),
  ),
  UpdaterRequestId: z
    .intersection(
      ResourceIdSchema,
      z
        .any()
        .meta({
          description:
            'A unique string that identifies the request and that allows failed <code>UpdatePublicDnsNamespace</code> requests to be retried without the risk of running the operation twice. <code>UpdaterRequestId</code> can be any unique string (for example, a date/timestamp).',
        }),
    )
    .exactOptional(),
  Namespace: z.intersection(
    PublicDnsNamespaceChangeSchema,
    z.any().meta({ description: 'Updated properties for the public DNS namespace.' }),
  ),
})

export type UpdatePublicDnsNamespaceRequest = z.infer<typeof UpdatePublicDnsNamespaceRequestSchema>

export const UpdateServiceResponseSchema = z
  .object({
    OperationId: z
      .intersection(
        OperationIdSchema,
        z
          .any()
          .meta({
            description:
              'A value that you can use to determine whether the request completed successfully. To get the status of the operation, see <a href="https://docs.aws.amazon.com/cloud-map/latest/api/API_GetOperation.html">GetOperation</a>.',
          }),
      )
      .exactOptional(),
  })
  .meta({ examples: [{ OperationId: 'm35hsdrkxwjffm3xef4bxyy6vc3ewakx-jdn3y5g5' }] })

export type UpdateServiceResponse = z.infer<typeof UpdateServiceResponseSchema>

export const DnsConfigChangeSchema = z
  .object({
    DnsRecords: z.intersection(
      DnsRecordListSchema,
      z
        .any()
        .meta({
          description:
            'An array that contains one <code>DnsRecord</code> object for each Route 53 record that you want Cloud Map to create when you register an instance.',
        }),
    ),
  })
  .meta({
    description:
      'A complex type that contains information about changes to the Route 53 DNS records that Cloud Map creates when you register an instance.',
  })

export type DnsConfigChange = z.infer<typeof DnsConfigChangeSchema>

export const ServiceChangeSchema = z
  .object({
    Description: z
      .intersection(
        ResourceDescriptionSchema,
        z.any().meta({ description: 'A description for the service.' }),
      )
      .exactOptional(),
    DnsConfig: z
      .intersection(
        DnsConfigChangeSchema,
        z
          .any()
          .meta({
            description:
              'Information about the Route 53 DNS records that you want Cloud Map to create when you register an instance.',
          }),
      )
      .exactOptional(),
    HealthCheckConfig: z
      .intersection(
        HealthCheckConfigSchema,
        z
          .any()
          .meta({
            description:
              ' <i>Public DNS and HTTP namespaces only.</i> Settings for an optional health check. If you specify settings for a health check, Cloud Map associates the health check with the records that you specify in <code>DnsConfig</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A complex type that contains changes to an existing service.' })

export type ServiceChange = z.infer<typeof ServiceChangeSchema>

export const UpdateServiceRequestSchema = z.object({
  Id: z.intersection(
    ResourceIdSchema,
    z.any().meta({ description: 'The ID of the service that you want to update.' }),
  ),
  Service: z.intersection(
    ServiceChangeSchema,
    z.any().meta({ description: 'A complex type that contains the new settings for the service.' }),
  ),
})

export type UpdateServiceRequest = z.infer<typeof UpdateServiceRequestSchema>

export const AttrKeySchema = z
  .string()
  .regex(/^[a-zA-Z0-9!-~]+$/)
  .max(255)

export type AttrKey = z.infer<typeof AttrKeySchema>

export const OperationTargetTypeSchema = z.enum(['NAMESPACE', 'SERVICE', 'INSTANCE'])

export type OperationTargetType = z.infer<typeof OperationTargetTypeSchema>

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

export const postXAmzTargetRoute53AutoNamingV20170314CreateHttpNamespaceHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Route53AutoNaming_v20170314.CreateHttpNamespace'),
  }),
  json: CreateHttpNamespaceRequestSchema,
  response: CreateHttpNamespaceResponseSchema,
})

export const postXAmzTargetRoute53AutoNamingV20170314CreatePrivateDnsNamespaceHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('Route53AutoNaming_v20170314.CreatePrivateDnsNamespace'),
    }),
    json: CreatePrivateDnsNamespaceRequestSchema,
    response: CreatePrivateDnsNamespaceResponseSchema,
  })

export const postXAmzTargetRoute53AutoNamingV20170314CreatePublicDnsNamespaceHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('Route53AutoNaming_v20170314.CreatePublicDnsNamespace'),
    }),
    json: CreatePublicDnsNamespaceRequestSchema,
    response: CreatePublicDnsNamespaceResponseSchema,
  })

export const postXAmzTargetRoute53AutoNamingV20170314CreateServiceHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Route53AutoNaming_v20170314.CreateService'),
  }),
  json: CreateServiceRequestSchema,
  response: CreateServiceResponseSchema,
})

export const postXAmzTargetRoute53AutoNamingV20170314DeleteNamespaceHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Route53AutoNaming_v20170314.DeleteNamespace'),
  }),
  json: DeleteNamespaceRequestSchema,
  response: DeleteNamespaceResponseSchema,
})

export const postXAmzTargetRoute53AutoNamingV20170314DeleteServiceHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Route53AutoNaming_v20170314.DeleteService'),
  }),
  json: DeleteServiceRequestSchema,
  response: DeleteServiceResponseSchema,
})

export const postXAmzTargetRoute53AutoNamingV20170314DeregisterInstanceHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Route53AutoNaming_v20170314.DeregisterInstance'),
  }),
  json: DeregisterInstanceRequestSchema,
  response: DeregisterInstanceResponseSchema,
})

export const postXAmzTargetRoute53AutoNamingV20170314DiscoverInstancesHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Route53AutoNaming_v20170314.DiscoverInstances'),
  }),
  json: DiscoverInstancesRequestSchema,
  response: DiscoverInstancesResponseSchema,
})

export const postXAmzTargetRoute53AutoNamingV20170314GetInstanceHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Route53AutoNaming_v20170314.GetInstance'),
  }),
  json: GetInstanceRequestSchema,
  response: GetInstanceResponseSchema,
})

export const postXAmzTargetRoute53AutoNamingV20170314GetInstancesHealthStatusHandler =
  defineHandler({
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
      'x-amz-target': z.literal('Route53AutoNaming_v20170314.GetInstancesHealthStatus'),
    }),
    json: GetInstancesHealthStatusRequestSchema,
    response: GetInstancesHealthStatusResponseSchema,
  })

export const postXAmzTargetRoute53AutoNamingV20170314GetNamespaceHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Route53AutoNaming_v20170314.GetNamespace'),
  }),
  json: GetNamespaceRequestSchema,
  response: GetNamespaceResponseSchema,
})

export const postXAmzTargetRoute53AutoNamingV20170314GetOperationHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Route53AutoNaming_v20170314.GetOperation'),
  }),
  json: GetOperationRequestSchema,
  response: GetOperationResponseSchema,
})

export const postXAmzTargetRoute53AutoNamingV20170314GetServiceHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Route53AutoNaming_v20170314.GetService'),
  }),
  json: GetServiceRequestSchema,
  response: GetServiceResponseSchema,
})

export const postXAmzTargetRoute53AutoNamingV20170314ListInstancesHandler = defineHandler({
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
    'x-amz-target': z.literal('Route53AutoNaming_v20170314.ListInstances'),
  }),
  json: ListInstancesRequestSchema,
  response: ListInstancesResponseSchema,
})

export const postXAmzTargetRoute53AutoNamingV20170314ListNamespacesHandler = defineHandler({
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
    'x-amz-target': z.literal('Route53AutoNaming_v20170314.ListNamespaces'),
  }),
  json: ListNamespacesRequestSchema,
  response: ListNamespacesResponseSchema,
})

export const postXAmzTargetRoute53AutoNamingV20170314ListOperationsHandler = defineHandler({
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
    'x-amz-target': z.literal('Route53AutoNaming_v20170314.ListOperations'),
  }),
  json: ListOperationsRequestSchema,
  response: ListOperationsResponseSchema,
})

export const postXAmzTargetRoute53AutoNamingV20170314ListServicesHandler = defineHandler({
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
    'x-amz-target': z.literal('Route53AutoNaming_v20170314.ListServices'),
  }),
  json: ListServicesRequestSchema,
  response: ListServicesResponseSchema,
})

export const postXAmzTargetRoute53AutoNamingV20170314ListTagsForResourceHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Route53AutoNaming_v20170314.ListTagsForResource'),
  }),
  json: ListTagsForResourceRequestSchema,
  response: ListTagsForResourceResponseSchema,
})

export const postXAmzTargetRoute53AutoNamingV20170314RegisterInstanceHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Route53AutoNaming_v20170314.RegisterInstance'),
  }),
  json: RegisterInstanceRequestSchema,
  response: RegisterInstanceResponseSchema,
})

export const postXAmzTargetRoute53AutoNamingV20170314TagResourceHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Route53AutoNaming_v20170314.TagResource'),
  }),
  json: TagResourceRequestSchema,
  response: TagResourceResponseSchema,
})

export const postXAmzTargetRoute53AutoNamingV20170314UntagResourceHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Route53AutoNaming_v20170314.UntagResource'),
  }),
  json: UntagResourceRequestSchema,
  response: UntagResourceResponseSchema,
})

export const postXAmzTargetRoute53AutoNamingV20170314UpdateHttpNamespaceHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Route53AutoNaming_v20170314.UpdateHttpNamespace'),
  }),
  json: UpdateHttpNamespaceRequestSchema,
  response: UpdateHttpNamespaceResponseSchema,
})

export const postXAmzTargetRoute53AutoNamingV20170314UpdateInstanceCustomHealthStatusHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('Route53AutoNaming_v20170314.UpdateInstanceCustomHealthStatus'),
    }),
    json: UpdateInstanceCustomHealthStatusRequestSchema,
  })

export const postXAmzTargetRoute53AutoNamingV20170314UpdatePrivateDnsNamespaceHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('Route53AutoNaming_v20170314.UpdatePrivateDnsNamespace'),
    }),
    json: UpdatePrivateDnsNamespaceRequestSchema,
    response: UpdatePrivateDnsNamespaceResponseSchema,
  })

export const postXAmzTargetRoute53AutoNamingV20170314UpdatePublicDnsNamespaceHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('Route53AutoNaming_v20170314.UpdatePublicDnsNamespace'),
    }),
    json: UpdatePublicDnsNamespaceRequestSchema,
    response: UpdatePublicDnsNamespaceResponseSchema,
  })

export const postXAmzTargetRoute53AutoNamingV20170314UpdateServiceHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Route53AutoNaming_v20170314.UpdateService'),
  }),
  json: UpdateServiceRequestSchema,
  response: UpdateServiceResponseSchema,
})
