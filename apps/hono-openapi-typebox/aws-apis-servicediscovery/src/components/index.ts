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

export const OperationIdSchema = Type.String({ ref: 'OperationId', maxLength: 255 })

export type OperationId = Static<typeof OperationIdSchema>

export const CreateHttpNamespaceResponseSchema = Type.Object(
  {
    OperationId: Type.Optional(
      Type.Intersect([
        OperationIdSchema,
        Type.Any({
          description:
            'A value that you can use to determine whether the request completed successfully. To get the status of the operation, see <a href="https://docs.aws.amazon.com/cloud-map/latest/api/API_GetOperation.html">GetOperation</a>.',
        }),
      ]),
    ),
  },
  {
    ref: 'CreateHttpNamespaceResponse',
    examples: [{ OperationId: 'httpvoqozuhfet5kzxoxg-a-response-example' }],
  },
)

export type CreateHttpNamespaceResponse = Static<typeof CreateHttpNamespaceResponseSchema>

export const NamespaceNameHttpSchema = Type.String({
  ref: 'NamespaceNameHttp',
  pattern: '^[!-~]{1,1024}$',
  maxLength: 1024,
})

export type NamespaceNameHttp = Static<typeof NamespaceNameHttpSchema>

export const ResourceIdSchema = Type.String({ ref: 'ResourceId', maxLength: 64 })

export type ResourceId = Static<typeof ResourceIdSchema>

export const ResourceDescriptionSchema = Type.String({
  ref: 'ResourceDescription',
  maxLength: 1024,
})

export type ResourceDescription = Static<typeof ResourceDescriptionSchema>

export const TagKeySchema = Type.String({ ref: 'TagKey', minLength: 1, maxLength: 128 })

export type TagKey = Static<typeof TagKeySchema>

export const TagValueSchema = Type.String({ ref: 'TagValue', minLength: 0, maxLength: 256 })

export type TagValue = Static<typeof TagValueSchema>

export const TagSchema = Type.Object(
  {
    Key: Type.Intersect([
      TagKeySchema,
      Type.Any({ description: 'The key identifier, or name, of the tag.' }),
    ]),
    Value: Type.Intersect([
      TagValueSchema,
      Type.Any({
        description:
          "The string value that's associated with the key of the tag. You can set the value of a tag to an empty string, but you can't set the value of a tag to null.",
      }),
    ]),
  },
  { ref: 'Tag', description: "A custom key-value pair that's associated with a resource." },
)

export type Tag = Static<typeof TagSchema>

export const TagListSchema = Type.Array(TagSchema, { ref: 'TagList', minItems: 0, maxItems: 200 })

export type TagList = Static<typeof TagListSchema>

export const CreateHttpNamespaceRequestSchema = Type.Object(
  {
    Name: Type.Intersect([
      NamespaceNameHttpSchema,
      Type.Any({ description: 'The name that you want to assign to this namespace.' }),
    ]),
    CreatorRequestId: Type.Optional(
      Type.Intersect([
        ResourceIdSchema,
        Type.Any({
          description:
            'A unique string that identifies the request and that allows failed <code>CreateHttpNamespace</code> requests to be retried without the risk of running the operation twice. <code>CreatorRequestId</code> can be any unique string (for example, a date/time stamp).',
        }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        ResourceDescriptionSchema,
        Type.Any({ description: 'A description for the namespace.' }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({
          description:
            'The tags to add to the namespace. Each tag consists of a key and an optional value that you define. Tags keys can be up to 128 characters in length, and tag values can be up to 256 characters in length.',
        }),
      ]),
    ),
  },
  { ref: 'CreateHttpNamespaceRequest' },
)

export type CreateHttpNamespaceRequest = Static<typeof CreateHttpNamespaceRequestSchema>

export const InvalidInputSchema = Type.Any({ ref: 'InvalidInput' })

export type InvalidInput = Static<typeof InvalidInputSchema>

export const NamespaceAlreadyExistsSchema = Type.Any({ ref: 'NamespaceAlreadyExists' })

export type NamespaceAlreadyExists = Static<typeof NamespaceAlreadyExistsSchema>

export const ResourceLimitExceededSchema = Type.Any({ ref: 'ResourceLimitExceeded' })

export type ResourceLimitExceeded = Static<typeof ResourceLimitExceededSchema>

export const DuplicateRequestSchema = Type.Any({ ref: 'DuplicateRequest' })

export type DuplicateRequest = Static<typeof DuplicateRequestSchema>

export const TooManyTagsExceptionSchema = Type.Any({ ref: 'TooManyTagsException' })

export type TooManyTagsException = Static<typeof TooManyTagsExceptionSchema>

export const CreatePrivateDnsNamespaceResponseSchema = Type.Object(
  {
    OperationId: Type.Optional(
      Type.Intersect([
        OperationIdSchema,
        Type.Any({
          description:
            'A value that you can use to determine whether the request completed successfully. To get the status of the operation, see <a href="https://docs.aws.amazon.com/cloud-map/latest/api/API_GetOperation.html">GetOperation</a>.',
        }),
      ]),
    ),
  },
  {
    ref: 'CreatePrivateDnsNamespaceResponse',
    examples: [{ OperationId: 'gv4g5meo7ndmeh4fqskygvk23d2fijwa-k9302yzd' }],
  },
)

export type CreatePrivateDnsNamespaceResponse = Static<
  typeof CreatePrivateDnsNamespaceResponseSchema
>

export const NamespaceNamePrivateSchema = Type.String({
  ref: 'NamespaceNamePrivate',
  pattern: '^[!-~]{1,253}$',
  maxLength: 253,
})

export type NamespaceNamePrivate = Static<typeof NamespaceNamePrivateSchema>

export const RecordTTLSchema = Type.Integer({ ref: 'RecordTTL', minimum: 0, maximum: 2147483647 })

export type RecordTTL = Static<typeof RecordTTLSchema>

export const SOASchema = Type.Object(
  {
    TTL: Type.Intersect([
      RecordTTLSchema,
      Type.Any({ description: 'The time to live (TTL) for purposes of negative caching.' }),
    ]),
  },
  {
    ref: 'SOA',
    description: 'Start of Authority (SOA) properties for a public or private DNS namespace.',
  },
)

export type SOA = Static<typeof SOASchema>

export const PrivateDnsPropertiesMutableSchema = Type.Object(
  {
    SOA: Type.Intersect([
      SOASchema,
      Type.Any({
        description:
          'Fields for the Start of Authority (SOA) record for the hosted zone for the private DNS namespace.',
      }),
    ]),
  },
  {
    ref: 'PrivateDnsPropertiesMutable',
    description: 'DNS properties for the private DNS namespace.',
  },
)

export type PrivateDnsPropertiesMutable = Static<typeof PrivateDnsPropertiesMutableSchema>

export const PrivateDnsNamespacePropertiesSchema = Type.Object(
  {
    DnsProperties: Type.Intersect([
      PrivateDnsPropertiesMutableSchema,
      Type.Any({ description: 'DNS properties for the private DNS namespace.' }),
    ]),
  },
  {
    ref: 'PrivateDnsNamespaceProperties',
    description: 'DNS properties for the private DNS namespace.',
  },
)

export type PrivateDnsNamespaceProperties = Static<typeof PrivateDnsNamespacePropertiesSchema>

export const CreatePrivateDnsNamespaceRequestSchema = Type.Object(
  {
    Name: Type.Intersect([
      NamespaceNamePrivateSchema,
      Type.Any({
        description:
          'The name that you want to assign to this namespace. When you create a private DNS namespace, Cloud Map automatically creates an Amazon Route 53 private hosted zone that has the same name as the namespace.',
      }),
    ]),
    CreatorRequestId: Type.Optional(
      Type.Intersect([
        ResourceIdSchema,
        Type.Any({
          description:
            'A unique string that identifies the request and that allows failed <code>CreatePrivateDnsNamespace</code> requests to be retried without the risk of running the operation twice. <code>CreatorRequestId</code> can be any unique string (for example, a date/timestamp).',
        }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        ResourceDescriptionSchema,
        Type.Any({ description: 'A description for the namespace.' }),
      ]),
    ),
    Vpc: Type.Intersect([
      ResourceIdSchema,
      Type.Any({
        description: 'The ID of the Amazon VPC that you want to associate the namespace with.',
      }),
    ]),
    Tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({
          description:
            'The tags to add to the namespace. Each tag consists of a key and an optional value that you define. Tags keys can be up to 128 characters in length, and tag values can be up to 256 characters in length.',
        }),
      ]),
    ),
    Properties: Type.Optional(
      Type.Intersect([
        PrivateDnsNamespacePropertiesSchema,
        Type.Any({ description: 'Properties for the private DNS namespace.' }),
      ]),
    ),
  },
  { ref: 'CreatePrivateDnsNamespaceRequest' },
)

export type CreatePrivateDnsNamespaceRequest = Static<typeof CreatePrivateDnsNamespaceRequestSchema>

export const CreatePublicDnsNamespaceResponseSchema = Type.Object(
  {
    OperationId: Type.Optional(
      Type.Intersect([
        OperationIdSchema,
        Type.Any({
          description:
            'A value that you can use to determine whether the request completed successfully. To get the status of the operation, see <a href="https://docs.aws.amazon.com/cloud-map/latest/api/API_GetOperation.html">GetOperation</a>.',
        }),
      ]),
    ),
  },
  {
    ref: 'CreatePublicDnsNamespaceResponse',
    examples: [{ OperationId: 'dns2voqozuhfet5kzxoxg-a-response-example' }],
  },
)

export type CreatePublicDnsNamespaceResponse = Static<typeof CreatePublicDnsNamespaceResponseSchema>

export const NamespaceNamePublicSchema = Type.String({
  ref: 'NamespaceNamePublic',
  pattern:
    '^([a-zA-Z0-9]([a-zA-Z0-9\\-]{0,61}[a-zA-Z0-9])?\\.)+[a-zA-Z0-9]([a-zA-Z0-9\\-]{0,61}[a-zA-Z0-9])?$',
  maxLength: 253,
})

export type NamespaceNamePublic = Static<typeof NamespaceNamePublicSchema>

export const PublicDnsPropertiesMutableSchema = Type.Object(
  {
    SOA: Type.Intersect([
      SOASchema,
      Type.Any({
        description:
          'Start of Authority (SOA) record for the hosted zone for the public DNS namespace.',
      }),
    ]),
  },
  {
    ref: 'PublicDnsPropertiesMutable',
    description: 'DNS properties for the public DNS namespace.',
  },
)

export type PublicDnsPropertiesMutable = Static<typeof PublicDnsPropertiesMutableSchema>

export const PublicDnsNamespacePropertiesSchema = Type.Object(
  {
    DnsProperties: Type.Intersect([
      PublicDnsPropertiesMutableSchema,
      Type.Any({ description: 'DNS properties for the public DNS namespace.' }),
    ]),
  },
  {
    ref: 'PublicDnsNamespaceProperties',
    description: 'DNS properties for the public DNS namespace.',
  },
)

export type PublicDnsNamespaceProperties = Static<typeof PublicDnsNamespacePropertiesSchema>

export const CreatePublicDnsNamespaceRequestSchema = Type.Object(
  {
    Name: Type.Intersect([
      NamespaceNamePublicSchema,
      Type.Any({
        description:
          '<p>The name that you want to assign to this namespace.</p> <note> <p>Do not include sensitive information in the name. The name is publicly available using DNS queries.</p> </note>',
      }),
    ]),
    CreatorRequestId: Type.Optional(
      Type.Intersect([
        ResourceIdSchema,
        Type.Any({
          description:
            'A unique string that identifies the request and that allows failed <code>CreatePublicDnsNamespace</code> requests to be retried without the risk of running the operation twice. <code>CreatorRequestId</code> can be any unique string (for example, a date/timestamp).',
        }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        ResourceDescriptionSchema,
        Type.Any({ description: 'A description for the namespace.' }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({
          description:
            'The tags to add to the namespace. Each tag consists of a key and an optional value that you define. Tags keys can be up to 128 characters in length, and tag values can be up to 256 characters in length.',
        }),
      ]),
    ),
    Properties: Type.Optional(
      Type.Intersect([
        PublicDnsNamespacePropertiesSchema,
        Type.Any({ description: 'Properties for the public DNS namespace.' }),
      ]),
    ),
  },
  { ref: 'CreatePublicDnsNamespaceRequest' },
)

export type CreatePublicDnsNamespaceRequest = Static<typeof CreatePublicDnsNamespaceRequestSchema>

export const ArnSchema = Type.String({ ref: 'Arn', maxLength: 255 })

export type Arn = Static<typeof ArnSchema>

export const ServiceNameSchema = Type.String({
  ref: 'ServiceName',
  pattern:
    '((?=^.{1,127}$)^([a-zA-Z0-9_][a-zA-Z0-9-_]{0,61}[a-zA-Z0-9_]|[a-zA-Z0-9])(\\.([a-zA-Z0-9_][a-zA-Z0-9-_]{0,61}[a-zA-Z0-9_]|[a-zA-Z0-9]))*$)|(^\\.$)',
})

export type ServiceName = Static<typeof ServiceNameSchema>

export const ResourceCountSchema = Type.Integer({ ref: 'ResourceCount' })

export type ResourceCount = Static<typeof ResourceCountSchema>

export const RoutingPolicySchema = Type.Union(
  [Type.Literal('MULTIVALUE'), Type.Literal('WEIGHTED')],
  { ref: 'RoutingPolicy' },
)

export type RoutingPolicy = Static<typeof RoutingPolicySchema>

export const RecordTypeSchema = Type.Union(
  [Type.Literal('SRV'), Type.Literal('A'), Type.Literal('AAAA'), Type.Literal('CNAME')],
  { ref: 'RecordType' },
)

export type RecordType = Static<typeof RecordTypeSchema>

export const DnsRecordSchema = Type.Object(
  {
    Type: Type.Intersect([
      RecordTypeSchema,
      Type.Any({
        description:
          '<p>The type of the resource, which indicates the type of value that Route 53 returns in response to DNS queries. You can specify values for <code>Type</code> in the following combinations:</p> <ul> <li> <p> <b> <code>A</code> </b> </p> </li> <li> <p> <b> <code>AAAA</code> </b> </p> </li> <li> <p> <b> <code>A</code> </b> and <b> <code>AAAA</code> </b> </p> </li> <li> <p> <b> <code>SRV</code> </b> </p> </li> <li> <p> <b> <code>CNAME</code> </b> </p> </li> </ul> <p>If you want Cloud Map to create a Route 53 alias record when you register an instance, specify <code>A</code> or <code>AAAA</code> for <code>Type</code>.</p> <p>You specify other settings, such as the IP address for <code>A</code> and <code>AAAA</code> records, when you register an instance. For more information, see <a href="https://docs.aws.amazon.com/cloud-map/latest/api/API_RegisterInstance.html">RegisterInstance</a>.</p> <p>The following values are supported:</p> <dl> <dt>A</dt> <dd> <p>Route 53 returns the IP address of the resource in IPv4 format, such as 192.0.2.44.</p> </dd> <dt>AAAA</dt> <dd> <p>Route 53 returns the IP address of the resource in IPv6 format, such as 2001:0db8:85a3:0000:0000:abcd:0001:2345.</p> </dd> <dt>CNAME</dt> <dd> <p>Route 53 returns the domain name of the resource, such as www.example.com. Note the following:</p> <ul> <li> <p>You specify the domain name that you want to route traffic to when you register an instance. For more information, see <a href="https://docs.aws.amazon.com/cloud-map/latest/api/API_RegisterInstance.html#cloudmap-RegisterInstance-request-Attributes">Attributes</a> in the topic <a href="https://docs.aws.amazon.com/cloud-map/latest/api/API_RegisterInstance.html">RegisterInstance</a>.</p> </li> <li> <p>You must specify <code>WEIGHTED</code> for the value of <code>RoutingPolicy</code>.</p> </li> <li> <p>You can\'t specify both <code>CNAME</code> for <code>Type</code> and settings for <code>HealthCheckConfig</code>. If you do, the request will fail with an <code>InvalidInput</code> error.</p> </li> </ul> </dd> <dt>SRV</dt> <dd> <p>Route 53 returns the value for an <code>SRV</code> record. The value for an <code>SRV</code> record uses the following values:</p> <p> <code>priority weight port service-hostname</code> </p> <p>Note the following about the values:</p> <ul> <li> <p>The values of <code>priority</code> and <code>weight</code> are both set to <code>1</code> and can\'t be changed. </p> </li> <li> <p>The value of <code>port</code> comes from the value that you specify for the <code>AWS_INSTANCE_PORT</code> attribute when you submit a <a href="https://docs.aws.amazon.com/cloud-map/latest/api/API_RegisterInstance.html">RegisterInstance</a> request.</p> </li> <li> <p>The value of <code>service-hostname</code> is a concatenation of the following values:</p> <ul> <li> <p>The value that you specify for <code>InstanceId</code> when you register an instance.</p> </li> <li> <p>The name of the service.</p> </li> <li> <p>The name of the namespace. </p> </li> </ul> <p>For example, if the value of <code>InstanceId</code> is <code>test</code>, the name of the service is <code>backend</code>, and the name of the namespace is <code>example.com</code>, the value of <code>service-hostname</code> is the following:</p> <p> <code>test.backend.example.com</code> </p> </li> </ul> <p>If you specify settings for an <code>SRV</code> record, note the following:</p> <ul> <li> <p>If you specify values for <code>AWS_INSTANCE_IPV4</code>, <code>AWS_INSTANCE_IPV6</code>, or both in the <code>RegisterInstance</code> request, Cloud Map automatically creates <code>A</code> and/or <code>AAAA</code> records that have the same name as the value of <code>service-hostname</code> in the <code>SRV</code> record. You can ignore these records.</p> </li> <li> <p>If you\'re using a system that requires a specific <code>SRV</code> format, such as HAProxy, see the <a href="https://docs.aws.amazon.com/cloud-map/latest/api/API_CreateService.html#cloudmap-CreateService-request-Name">Name</a> element in the documentation about <code>CreateService</code> for information about how to specify the correct name format.</p> </li> </ul> </dd> </dl>',
      }),
    ]),
    TTL: Type.Intersect([
      RecordTTLSchema,
      Type.Any({
        description:
          '<p>The amount of time, in seconds, that you want DNS resolvers to cache the settings for this record.</p> <note> <p>Alias records don\'t include a TTL because Route 53 uses the TTL for the Amazon Web Services resource that an alias record routes traffic to. If you include the <code>AWS_ALIAS_DNS_NAME</code> attribute when you submit a <a href="https://docs.aws.amazon.com/cloud-map/latest/api/API_RegisterInstance.html">RegisterInstance</a> request, the <code>TTL</code> value is ignored. Always specify a TTL for the service; you can use a service to register instances that create either alias or non-alias records.</p> </note>',
      }),
    ]),
  },
  {
    ref: 'DnsRecord',
    description:
      'A complex type that contains information about the Route 53 DNS records that you want Cloud Map to create when you register an instance.',
  },
)

export type DnsRecord = Static<typeof DnsRecordSchema>

export const DnsRecordListSchema = Type.Array(DnsRecordSchema, { ref: 'DnsRecordList' })

export type DnsRecordList = Static<typeof DnsRecordListSchema>

export const DnsConfigSchema = Type.Object(
  {
    NamespaceId: Type.Optional(
      Type.Intersect([
        ResourceIdSchema,
        Type.Any({
          description:
            '<p> <i>Use NamespaceId in <a href="https://docs.aws.amazon.com/cloud-map/latest/api/API_Service.html">Service</a> instead.</i> </p> <p>The ID of the namespace to use for DNS configuration.</p>Top level attribute in request should be used to reference namespace-id',
          deprecated: true,
        }),
      ]),
    ),
    RoutingPolicy: Type.Optional(
      Type.Intersect([
        RoutingPolicySchema,
        Type.Any({
          description:
            '<p>The routing policy that you want to apply to all Route 53 DNS records that Cloud Map creates when you register an instance and specify this service.</p> <note> <p>If you want to use this service to register instances that create alias records, specify <code>WEIGHTED</code> for the routing policy.</p> </note> <p>You can specify the following values:</p> <dl> <dt>MULTIVALUE</dt> <dd> <p>If you define a health check for the service and the health check is healthy, Route 53 returns the applicable value for up to eight instances.</p> <p>For example, suppose that the service includes configurations for one <code>A</code> record and a health check. You use the service to register 10 instances. Route 53 responds to DNS queries with IP addresses for up to eight healthy instances. If fewer than eight instances are healthy, Route 53 responds to every DNS query with the IP addresses for all of the healthy instances.</p> <p>If you don\'t define a health check for the service, Route 53 assumes that all instances are healthy and returns the values for up to eight instances.</p> <p>For more information about the multivalue routing policy, see <a href="https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/routing-policy.html#routing-policy-multivalue">Multivalue Answer Routing</a> in the <i>Route 53 Developer Guide</i>.</p> </dd> <dt>WEIGHTED</dt> <dd> <p>Route 53 returns the applicable value from one randomly selected instance from among the instances that you registered using the same service. Currently, all records have the same weight, so you can\'t route more or less traffic to any instances.</p> <p>For example, suppose that the service includes configurations for one <code>A</code> record and a health check. You use the service to register 10 instances. Route 53 responds to DNS queries with the IP address for one randomly selected instance from among the healthy instances. If no instances are healthy, Route 53 responds to DNS queries as if all of the instances were healthy.</p> <p>If you don\'t define a health check for the service, Route 53 assumes that all instances are healthy and returns the applicable value for one randomly selected instance.</p> <p>For more information about the weighted routing policy, see <a href="https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/routing-policy.html#routing-policy-weighted">Weighted Routing</a> in the <i>Route 53 Developer Guide</i>.</p> </dd> </dl>',
        }),
      ]),
    ),
    DnsRecords: Type.Intersect([
      DnsRecordListSchema,
      Type.Any({
        description:
          'An array that contains one <code>DnsRecord</code> object for each Route 53 DNS record that you want Cloud Map to create when you register an instance.',
      }),
    ]),
  },
  {
    ref: 'DnsConfig',
    description:
      '<p>A complex type that contains information about the Amazon Route 53 DNS records that you want Cloud Map to create when you register an instance.</p> <important> <p>The record types of a service can only be changed by deleting the service and recreating it with a new <code>Dnsconfig</code>.</p> </important>',
  },
)

export type DnsConfig = Static<typeof DnsConfigSchema>

export const ServiceTypeSchema = Type.Union(
  [Type.Literal('HTTP'), Type.Literal('DNS_HTTP'), Type.Literal('DNS')],
  { ref: 'ServiceType' },
)

export type ServiceType = Static<typeof ServiceTypeSchema>

export const HealthCheckTypeSchema = Type.Union(
  [Type.Literal('HTTP'), Type.Literal('HTTPS'), Type.Literal('TCP')],
  { ref: 'HealthCheckType' },
)

export type HealthCheckType = Static<typeof HealthCheckTypeSchema>

export const ResourcePathSchema = Type.String({ ref: 'ResourcePath', maxLength: 255 })

export type ResourcePath = Static<typeof ResourcePathSchema>

export const FailureThresholdSchema = Type.Integer({
  ref: 'FailureThreshold',
  minimum: 1,
  maximum: 10,
})

export type FailureThreshold = Static<typeof FailureThresholdSchema>

export const HealthCheckConfigSchema = Type.Object(
  {
    Type: Type.Intersect([
      HealthCheckTypeSchema,
      Type.Any({
        description:
          '<p>The type of health check that you want to create, which indicates how Route 53 determines whether an endpoint is healthy.</p> <important> <p>You can\'t change the value of <code>Type</code> after you create a health check.</p> </important> <p>You can create the following types of health checks:</p> <ul> <li> <p> <b>HTTP</b>: Route 53 tries to establish a TCP connection. If successful, Route 53 submits an HTTP request and waits for an HTTP status code of 200 or greater and less than 400.</p> </li> <li> <p> <b>HTTPS</b>: Route 53 tries to establish a TCP connection. If successful, Route 53 submits an HTTPS request and waits for an HTTP status code of 200 or greater and less than 400.</p> <important> <p>If you specify HTTPS for the value of <code>Type</code>, the endpoint must support TLS v1.0 or later.</p> </important> </li> <li> <p> <b>TCP</b>: Route 53 tries to establish a TCP connection.</p> <p>If you specify <code>TCP</code> for <code>Type</code>, don\'t specify a value for <code>ResourcePath</code>.</p> </li> </ul> <p>For more information, see <a href="https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/dns-failover-determining-health-of-endpoints.html">How Route 53 Determines Whether an Endpoint Is Healthy</a> in the <i>Route 53 Developer Guide</i>.</p>',
      }),
    ]),
    ResourcePath: Type.Optional(
      Type.Intersect([
        ResourcePathSchema,
        Type.Any({
          description:
            "<p>The path that you want Route 53 to request when performing health checks. The path can be any value that your endpoint returns an HTTP status code of a 2xx or 3xx format for when the endpoint is healthy. An example file is <code>/docs/route53-health-check.html</code>. Route 53 automatically adds the DNS name for the service. If you don't specify a value for <code>ResourcePath</code>, the default value is <code>/</code>.</p> <p>If you specify <code>TCP</code> for <code>Type</code>, you must <i>not</i> specify a value for <code>ResourcePath</code>.</p>",
        }),
      ]),
    ),
    FailureThreshold: Type.Optional(
      Type.Intersect([
        FailureThresholdSchema,
        Type.Any({
          description:
            'The number of consecutive health checks that an endpoint must pass or fail for Route 53 to change the current status of the endpoint from unhealthy to healthy or the other way around. For more information, see <a href="https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/dns-failover-determining-health-of-endpoints.html">How Route 53 Determines Whether an Endpoint Is Healthy</a> in the <i>Route 53 Developer Guide</i>.',
        }),
      ]),
    ),
  },
  {
    ref: 'HealthCheckConfig',
    description:
      '<p> <i>Public DNS and HTTP namespaces only.</i> A complex type that contains settings for an optional health check. If you specify settings for a health check, Cloud Map associates the health check with the records that you specify in <code>DnsConfig</code>.</p> <important> <p>If you specify a health check configuration, you can specify either <code>HealthCheckCustomConfig</code> or <code>HealthCheckConfig</code> but not both.</p> </important> <p>Health checks are basic Route 53 health checks that monitor an Amazon Web Services endpoint. For information about pricing for health checks, see <a href="http://aws.amazon.com/route53/pricing/">Amazon Route 53 Pricing</a>.</p> <p>Note the following about configuring health checks.</p> <dl> <dt>A and AAAA records</dt> <dd> <p>If <code>DnsConfig</code> includes configurations for both <code>A</code> and <code>AAAA</code> records, Cloud Map creates a health check that uses the IPv4 address to check the health of the resource. If the endpoint tthat\'s specified by the IPv4 address is unhealthy, Route 53 considers both the <code>A</code> and <code>AAAA</code> records to be unhealthy. </p> </dd> <dt>CNAME records</dt> <dd> <p>You can\'t specify settings for <code>HealthCheckConfig</code> when the <code>DNSConfig</code> includes <code>CNAME</code> for the value of <code>Type</code>. If you do, the <code>CreateService</code> request will fail with an <code>InvalidInput</code> error.</p> </dd> <dt>Request interval</dt> <dd> <p>A Route 53 health checker in each health-checking Amazon Web Services Region sends a health check request to an endpoint every 30 seconds. On average, your endpoint receives a health check request about every two seconds. However, health checkers don\'t coordinate with one another. Therefore, you might sometimes see several requests in one second that\'s followed by a few seconds with no health checks at all.</p> </dd> <dt>Health checking regions</dt> <dd> <p>Health checkers perform checks from all Route 53 health-checking Regions. For a list of the current Regions, see <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_HealthCheckConfig.html#Route53-Type-HealthCheckConfig-Regions">Regions</a>.</p> </dd> <dt>Alias records</dt> <dd> <p>When you register an instance, if you include the <code>AWS_ALIAS_DNS_NAME</code> attribute, Cloud Map creates a Route 53 alias record. Note the following:</p> <ul> <li> <p>Route 53 automatically sets <code>EvaluateTargetHealth</code> to true for alias records. When <code>EvaluateTargetHealth</code> is true, the alias record inherits the health of the referenced Amazon Web Services resource. such as an ELB load balancer. For more information, see <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_AliasTarget.html#Route53-Type-AliasTarget-EvaluateTargetHealth">EvaluateTargetHealth</a>.</p> </li> <li> <p>If you include <code>HealthCheckConfig</code> and then use the service to register an instance that creates an alias record, Route 53 doesn\'t create the health check.</p> </li> </ul> </dd> <dt>Charges for health checks</dt> <dd> <p>Health checks are basic Route 53 health checks that monitor an Amazon Web Services endpoint. For information about pricing for health checks, see <a href="http://aws.amazon.com/route53/pricing/">Amazon Route 53 Pricing</a>.</p> </dd> </dl>',
  },
)

export type HealthCheckConfig = Static<typeof HealthCheckConfigSchema>

export const HealthCheckCustomConfigSchema = Type.Object(
  {
    FailureThreshold: Type.Optional(
      Type.Intersect([
        FailureThresholdSchema,
        Type.Any({
          description:
            "<important> <p>This parameter is no longer supported and is always set to 1. Cloud Map waits for approximately 30 seconds after receiving an <code>UpdateInstanceCustomHealthStatus</code> request before changing the status of the service instance.</p> </important> <p>The number of 30-second intervals that you want Cloud Map to wait after receiving an <code>UpdateInstanceCustomHealthStatus</code> request before it changes the health status of a service instance.</p> <p>Sending a second or subsequent <code>UpdateInstanceCustomHealthStatus</code> request with the same value before 30 seconds has passed doesn't accelerate the change. Cloud Map still waits <code>30</code> seconds after the first request to make the change.</p>Configurable FailureThreshold of HealthCheckCustomConfig is deprecated.  It will always have value 1.",
          deprecated: true,
        }),
      ]),
    ),
  },
  {
    ref: 'HealthCheckCustomConfig',
    description:
      "<p>A complex type that contains information about an optional custom health check. A custom health check, which requires that you use a third-party health checker to evaluate the health of your resources, is useful in the following circumstances:</p> <ul> <li> <p>You can't use a health check that's defined by <code>HealthCheckConfig</code> because the resource isn't available over the internet. For example, you can use a custom health check when the instance is in an Amazon VPC. (To check the health of resources in a VPC, the health checker must also be in the VPC.)</p> </li> <li> <p>You want to use a third-party health checker regardless of where your resources are located.</p> </li> </ul> <important> <p>If you specify a health check configuration, you can specify either <code>HealthCheckCustomConfig</code> or <code>HealthCheckConfig</code> but not both.</p> </important> <p>To change the status of a custom health check, submit an <code>UpdateInstanceCustomHealthStatus</code> request. Cloud Map doesn't monitor the status of the resource, it just keeps a record of the status specified in the most recent <code>UpdateInstanceCustomHealthStatus</code> request.</p> <p>Here's how custom health checks work:</p> <ol> <li> <p>You create a service.</p> </li> <li> <p>You register an instance.</p> </li> <li> <p>You configure a third-party health checker to monitor the resource that's associated with the new instance. </p> <note> <p>Cloud Map doesn't check the health of the resource directly. </p> </note> </li> <li> <p>The third-party health-checker determines that the resource is unhealthy and notifies your application.</p> </li> <li> <p>Your application submits an <code>UpdateInstanceCustomHealthStatus</code> request.</p> </li> <li> <p>Cloud Map waits for 30 seconds.</p> </li> <li> <p>If another <code>UpdateInstanceCustomHealthStatus</code> request doesn't arrive during that time to change the status back to healthy, Cloud Map stops routing traffic to the resource.</p> </li> </ol>",
  },
)

export type HealthCheckCustomConfig = Static<typeof HealthCheckCustomConfigSchema>

export const TimestampSchema = Type.String({ ref: 'Timestamp', format: 'date-time' })

export type Timestamp = Static<typeof TimestampSchema>

export const ServiceSchema = Type.Object(
  {
    Id: Type.Optional(
      Type.Intersect([
        ResourceIdSchema,
        Type.Any({
          description: 'The ID that Cloud Map assigned to the service when you created it.',
        }),
      ]),
    ),
    Arn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) that Cloud Map assigns to the service when you create it.',
        }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([ServiceNameSchema, Type.Any({ description: 'The name of the service.' })]),
    ),
    NamespaceId: Type.Optional(
      Type.Intersect([
        ResourceIdSchema,
        Type.Any({ description: 'The ID of the namespace that was used to create the service.' }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        ResourceDescriptionSchema,
        Type.Any({ description: 'The description of the service.' }),
      ]),
    ),
    InstanceCount: Type.Optional(
      Type.Intersect([
        ResourceCountSchema,
        Type.Any({
          description:
            "The number of instances that are currently associated with the service. Instances that were previously associated with the service but that are deleted aren't included in the count. The count might not reflect pending registrations and deregistrations.",
        }),
      ]),
    ),
    DnsConfig: Type.Optional(
      Type.Intersect([
        DnsConfigSchema,
        Type.Any({
          description:
            '<p>A complex type that contains information about the Route 53 DNS records that you want Cloud Map to create when you register an instance.</p> <important> <p>The record types of a service can only be changed by deleting the service and recreating it with a new <code>Dnsconfig</code>.</p> </important>',
        }),
      ]),
    ),
    Type: Type.Optional(
      Type.Intersect([
        ServiceTypeSchema,
        Type.Any({
          description:
            '<p>Describes the systems that can be used to discover the service instances.</p> <dl> <dt>DNS_HTTP</dt> <dd> <p>The service instances can be discovered using either DNS queries or the <code>DiscoverInstances</code> API operation.</p> </dd> <dt>HTTP</dt> <dd> <p>The service instances can only be discovered using the <code>DiscoverInstances</code> API operation.</p> </dd> <dt>DNS</dt> <dd> <p>Reserved.</p> </dd> </dl>',
        }),
      ]),
    ),
    HealthCheckConfig: Type.Optional(
      Type.Intersect([
        HealthCheckConfigSchema,
        Type.Any({
          description:
            '<p> <i>Public DNS and HTTP namespaces only.</i> A complex type that contains settings for an optional health check. If you specify settings for a health check, Cloud Map associates the health check with the records that you specify in <code>DnsConfig</code>.</p> <p>For information about the charges for health checks, see <a href="http://aws.amazon.com/route53/pricing/">Amazon Route 53 Pricing</a>.</p>',
        }),
      ]),
    ),
    HealthCheckCustomConfig: Type.Optional(
      Type.Intersect([
        HealthCheckCustomConfigSchema,
        Type.Any({
          description:
            '<p>A complex type that contains information about an optional custom health check.</p> <important> <p>If you specify a health check configuration, you can specify either <code>HealthCheckCustomConfig</code> or <code>HealthCheckConfig</code> but not both.</p> </important>',
        }),
      ]),
    ),
    CreateDate: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'The date and time that the service was created, in Unix format and Coordinated Universal Time (UTC). The value of <code>CreateDate</code> is accurate to milliseconds. For example, the value <code>1516925490.087</code> represents Friday, January 26, 2018 12:11:30.087 AM.',
        }),
      ]),
    ),
    CreatorRequestId: Type.Optional(
      Type.Intersect([
        ResourceIdSchema,
        Type.Any({
          description:
            'A unique string that identifies the request and that allows failed requests to be retried without the risk of running the operation twice. <code>CreatorRequestId</code> can be any unique string (for example, a date/timestamp).',
        }),
      ]),
    ),
  },
  {
    ref: 'Service',
    description: 'A complex type that contains information about the specified service.',
  },
)

export type Service = Static<typeof ServiceSchema>

export const CreateServiceResponseSchema = Type.Object(
  {
    Service: Type.Optional(
      Type.Intersect([
        ServiceSchema,
        Type.Any({
          description: 'A complex type that contains information about the new service.',
        }),
      ]),
    ),
  },
  {
    ref: 'CreateServiceResponse',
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
  },
)

export type CreateServiceResponse = Static<typeof CreateServiceResponseSchema>

export const ServiceTypeOptionSchema = Type.Literal('HTTP', { ref: 'ServiceTypeOption' })

export type ServiceTypeOption = Static<typeof ServiceTypeOptionSchema>

export const CreateServiceRequestSchema = Type.Object(
  {
    Name: Type.Intersect([
      ServiceNameSchema,
      Type.Any({
        description:
          "<p>The name that you want to assign to the service.</p> <note> <p>Do not include sensitive information in the name if the namespace is discoverable by public DNS queries.</p> </note> <p>If you want Cloud Map to create an <code>SRV</code> record when you register an instance and you're using a system that requires a specific <code>SRV</code> format, such as <a href=\"http://www.haproxy.org/\">HAProxy</a>, specify the following for <code>Name</code>:</p> <ul> <li> <p>Start the name with an underscore (_), such as <code>_exampleservice</code>.</p> </li> <li> <p>End the name with <i>._protocol</i>, such as <code>._tcp</code>.</p> </li> </ul> <p>When you register an instance, Cloud Map creates an <code>SRV</code> record and assigns a name to the record by concatenating the service name and the namespace name (for example,</p> <p> <code>_exampleservice._tcp.example.com</code>).</p> <note> <p>For services that are accessible by DNS queries, you can't create multiple services with names that differ only by case (such as EXAMPLE and example). Otherwise, these services have the same DNS name and can't be distinguished. However, if you use a namespace that's only accessible by API calls, then you can create services that with names that differ only by case.</p> </note>",
      }),
    ]),
    NamespaceId: Type.Optional(
      Type.Intersect([
        ResourceIdSchema,
        Type.Any({
          description:
            'The ID of the namespace that you want to use to create the service. The namespace ID must be specified, but it can be specified either here or in the <code>DnsConfig</code> object.',
        }),
      ]),
    ),
    CreatorRequestId: Type.Optional(
      Type.Intersect([
        ResourceIdSchema,
        Type.Any({
          description:
            'A unique string that identifies the request and that allows failed <code>CreateService</code> requests to be retried without the risk of running the operation twice. <code>CreatorRequestId</code> can be any unique string (for example, a date/timestamp).',
        }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        ResourceDescriptionSchema,
        Type.Any({ description: 'A description for the service.' }),
      ]),
    ),
    DnsConfig: Type.Optional(
      Type.Intersect([
        DnsConfigSchema,
        Type.Any({
          description:
            'A complex type that contains information about the Amazon Route 53 records that you want Cloud Map to create when you register an instance. ',
        }),
      ]),
    ),
    HealthCheckConfig: Type.Optional(
      Type.Intersect([
        HealthCheckConfigSchema,
        Type.Any({
          description:
            '<p> <i>Public DNS and HTTP namespaces only.</i> A complex type that contains settings for an optional Route 53 health check. If you specify settings for a health check, Cloud Map associates the health check with all the Route 53 DNS records that you specify in <code>DnsConfig</code>.</p> <important> <p>If you specify a health check configuration, you can specify either <code>HealthCheckCustomConfig</code> or <code>HealthCheckConfig</code> but not both.</p> </important> <p>For information about the charges for health checks, see <a href="http://aws.amazon.com/cloud-map/pricing/">Cloud Map Pricing</a>.</p>',
        }),
      ]),
    ),
    HealthCheckCustomConfig: Type.Optional(
      Type.Intersect([
        HealthCheckCustomConfigSchema,
        Type.Any({
          description:
            "<p>A complex type that contains information about an optional custom health check.</p> <important> <p>If you specify a health check configuration, you can specify either <code>HealthCheckCustomConfig</code> or <code>HealthCheckConfig</code> but not both.</p> </important> <p>You can't add, update, or delete a <code>HealthCheckCustomConfig</code> configuration from an existing service.</p>",
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({
          description:
            'The tags to add to the service. Each tag consists of a key and an optional value that you define. Tags keys can be up to 128 characters in length, and tag values can be up to 256 characters in length.',
        }),
      ]),
    ),
    Type: Type.Optional(
      Type.Intersect([
        ServiceTypeOptionSchema,
        Type.Any({
          description:
            'If present, specifies that the service instances are only discoverable using the <code>DiscoverInstances</code> API operation. No DNS records is registered for the service instances. The only valid value is <code>HTTP</code>.',
        }),
      ]),
    ),
  },
  { ref: 'CreateServiceRequest' },
)

export type CreateServiceRequest = Static<typeof CreateServiceRequestSchema>

export const NamespaceNotFoundSchema = Type.Any({ ref: 'NamespaceNotFound' })

export type NamespaceNotFound = Static<typeof NamespaceNotFoundSchema>

export const ServiceAlreadyExistsSchema = Type.Any({ ref: 'ServiceAlreadyExists' })

export type ServiceAlreadyExists = Static<typeof ServiceAlreadyExistsSchema>

export const DeleteNamespaceResponseSchema = Type.Object(
  {
    OperationId: Type.Optional(
      Type.Intersect([
        OperationIdSchema,
        Type.Any({
          description:
            'A value that you can use to determine whether the request completed successfully. To get the status of the operation, see <a href="https://docs.aws.amazon.com/cloud-map/latest/api/API_GetOperation.html">GetOperation</a>.',
        }),
      ]),
    ),
  },
  {
    ref: 'DeleteNamespaceResponse',
    examples: [{ OperationId: 'gv4g5meo7ndmeh4fqskygvk23d2fijwa-k98y6drk' }],
  },
)

export type DeleteNamespaceResponse = Static<typeof DeleteNamespaceResponseSchema>

export const DeleteNamespaceRequestSchema = Type.Object(
  {
    Id: Type.Intersect([
      ResourceIdSchema,
      Type.Any({ description: 'The ID of the namespace that you want to delete.' }),
    ]),
  },
  { ref: 'DeleteNamespaceRequest' },
)

export type DeleteNamespaceRequest = Static<typeof DeleteNamespaceRequestSchema>

export const ResourceInUseSchema = Type.Any({ ref: 'ResourceInUse' })

export type ResourceInUse = Static<typeof ResourceInUseSchema>

export const DeleteServiceResponseSchema = Type.Object(
  {},
  { ref: 'DeleteServiceResponse', examples: [{}] },
)

export type DeleteServiceResponse = Static<typeof DeleteServiceResponseSchema>

export const DeleteServiceRequestSchema = Type.Object(
  {
    Id: Type.Intersect([
      ResourceIdSchema,
      Type.Any({ description: 'The ID of the service that you want to delete.' }),
    ]),
  },
  { ref: 'DeleteServiceRequest' },
)

export type DeleteServiceRequest = Static<typeof DeleteServiceRequestSchema>

export const ServiceNotFoundSchema = Type.Any({ ref: 'ServiceNotFound' })

export type ServiceNotFound = Static<typeof ServiceNotFoundSchema>

export const DeregisterInstanceResponseSchema = Type.Object(
  {
    OperationId: Type.Optional(
      Type.Intersect([
        OperationIdSchema,
        Type.Any({
          description:
            'A value that you can use to determine whether the request completed successfully. To get the status of the operation, see <a href="https://docs.aws.amazon.com/cloud-map/latest/api/API_GetOperation.html">GetOperation</a>.',
        }),
      ]),
    ),
  },
  {
    ref: 'DeregisterInstanceResponse',
    examples: [{ OperationId: '4yejorelbukcjzpnr6tlmrghsjwpngf4-k98rnaiq' }],
  },
)

export type DeregisterInstanceResponse = Static<typeof DeregisterInstanceResponseSchema>

export const DeregisterInstanceRequestSchema = Type.Object(
  {
    ServiceId: Type.Intersect([
      ResourceIdSchema,
      Type.Any({ description: 'The ID of the service that the instance is associated with.' }),
    ]),
    InstanceId: Type.Intersect([
      ResourceIdSchema,
      Type.Any({
        description:
          'The value that you specified for <code>Id</code> in the <a href="https://docs.aws.amazon.com/cloud-map/latest/api/API_RegisterInstance.html">RegisterInstance</a> request.',
      }),
    ]),
  },
  { ref: 'DeregisterInstanceRequest' },
)

export type DeregisterInstanceRequest = Static<typeof DeregisterInstanceRequestSchema>

export const InstanceNotFoundSchema = Type.Any({ ref: 'InstanceNotFound' })

export type InstanceNotFound = Static<typeof InstanceNotFoundSchema>

export const HealthStatusSchema = Type.Union(
  [Type.Literal('HEALTHY'), Type.Literal('UNHEALTHY'), Type.Literal('UNKNOWN')],
  { ref: 'HealthStatus' },
)

export type HealthStatus = Static<typeof HealthStatusSchema>

export const AttrValueSchema = Type.String({
  ref: 'AttrValue',
  pattern: '^([a-zA-Z0-9!-~][ \\ta-zA-Z0-9!-~]*){0,1}[a-zA-Z0-9!-~]{0,1}$',
  maxLength: 1024,
})

export type AttrValue = Static<typeof AttrValueSchema>

export const AttributesSchema = Type.Record(Type.String(), AttrValueSchema, { ref: 'Attributes' })

export type Attributes = Static<typeof AttributesSchema>

export const HttpInstanceSummarySchema = Type.Object(
  {
    InstanceId: Type.Optional(
      Type.Intersect([
        ResourceIdSchema,
        Type.Any({
          description:
            'The ID of an instance that matches the values that you specified in the request.',
        }),
      ]),
    ),
    NamespaceName: Type.Optional(
      Type.Intersect([
        NamespaceNameHttpSchema,
        Type.Any({
          description:
            "<p> <code/> <code/> <code/> </p> <p>The <code>HttpName</code> name of the namespace. It's found in the <code>HttpProperties</code> member of the <code>Properties</code> member of the namespace.</p>",
        }),
      ]),
    ),
    ServiceName: Type.Optional(
      Type.Intersect([
        ServiceNameSchema,
        Type.Any({
          description:
            'The name of the service that you specified when you registered the instance.',
        }),
      ]),
    ),
    HealthStatus: Type.Optional(
      Type.Intersect([
        HealthStatusSchema,
        Type.Any({
          description:
            'If you configured health checking in the service, the current health status of the service instance.',
        }),
      ]),
    ),
    Attributes: Type.Optional(
      Type.Intersect([
        AttributesSchema,
        Type.Any({
          description:
            'If you included any attributes when you registered the instance, the values of those attributes.',
        }),
      ]),
    ),
  },
  {
    ref: 'HttpInstanceSummary',
    description:
      'In a response to a <a href="https://docs.aws.amazon.com/cloud-map/latest/api/API_DiscoverInstances.html">DiscoverInstances</a> request, <code>HttpInstanceSummary</code> contains information about one instance that matches the values that you specified in the request.',
  },
)

export type HttpInstanceSummary = Static<typeof HttpInstanceSummarySchema>

export const HttpInstanceSummaryListSchema = Type.Array(HttpInstanceSummarySchema, {
  ref: 'HttpInstanceSummaryList',
})

export type HttpInstanceSummaryList = Static<typeof HttpInstanceSummaryListSchema>

export const DiscoverInstancesResponseSchema = Type.Object(
  {
    Instances: Type.Optional(
      Type.Intersect([
        HttpInstanceSummaryListSchema,
        Type.Any({
          description:
            'A complex type that contains one <code>HttpInstanceSummary</code> for each registered instance.',
        }),
      ]),
    ),
  },
  {
    ref: 'DiscoverInstancesResponse',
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
  },
)

export type DiscoverInstancesResponse = Static<typeof DiscoverInstancesResponseSchema>

export const NamespaceNameSchema = Type.String({ ref: 'NamespaceName', maxLength: 1024 })

export type NamespaceName = Static<typeof NamespaceNameSchema>

export const DiscoverMaxResultsSchema = Type.Integer({
  ref: 'DiscoverMaxResults',
  minimum: 1,
  maximum: 1000,
})

export type DiscoverMaxResults = Static<typeof DiscoverMaxResultsSchema>

export const HealthStatusFilterSchema = Type.Union(
  [
    Type.Literal('HEALTHY'),
    Type.Literal('UNHEALTHY'),
    Type.Literal('ALL'),
    Type.Literal('HEALTHY_OR_ELSE_ALL'),
  ],
  { ref: 'HealthStatusFilter' },
)

export type HealthStatusFilter = Static<typeof HealthStatusFilterSchema>

export const DiscoverInstancesRequestSchema = Type.Object(
  {
    NamespaceName: Type.Intersect([
      NamespaceNameSchema,
      Type.Any({
        description:
          "The <code>HttpName</code> name of the namespace. It's found in the <code>HttpProperties</code> member of the <code>Properties</code> member of the namespace.",
      }),
    ]),
    ServiceName: Type.Intersect([
      ServiceNameSchema,
      Type.Any({
        description: 'The name of the service that you specified when you registered the instance.',
      }),
    ]),
    MaxResults: Type.Optional(
      Type.Intersect([
        DiscoverMaxResultsSchema,
        Type.Any({
          description:
            "The maximum number of instances that you want Cloud Map to return in the response to a <code>DiscoverInstances</code> request. If you don't specify a value for <code>MaxResults</code>, Cloud Map returns up to 100 instances.",
        }),
      ]),
    ),
    QueryParameters: Type.Optional(
      Type.Intersect([
        AttributesSchema,
        Type.Any({
          description:
            'Filters to scope the results based on custom attributes for the instance (for example, <code>{version=v1, az=1a}</code>). Only instances that match all the specified key-value pairs are returned.',
        }),
      ]),
    ),
    OptionalParameters: Type.Optional(
      Type.Intersect([
        AttributesSchema,
        Type.Any({
          description:
            'Opportunistic filters to scope the results based on custom attributes. If there are instances that match both the filters specified in both the <code>QueryParameters</code> parameter and this parameter, all of these instances are returned. Otherwise, the filters are ignored, and only instances that match the filters that are specified in the <code>QueryParameters</code> parameter are returned.',
        }),
      ]),
    ),
    HealthStatus: Type.Optional(
      Type.Intersect([
        HealthStatusFilterSchema,
        Type.Any({
          description:
            "<p>The health status of the instances that you want to discover. This parameter is ignored for services that don't have a health check configured, and all instances are returned.</p> <dl> <dt>HEALTHY</dt> <dd> <p>Returns healthy instances.</p> </dd> <dt>UNHEALTHY</dt> <dd> <p>Returns unhealthy instances.</p> </dd> <dt>ALL</dt> <dd> <p>Returns all instances.</p> </dd> <dt>HEALTHY_OR_ELSE_ALL</dt> <dd> <p>Returns healthy instances, unless none are reporting a healthy state. In that case, return all instances. This is also called failing open.</p> </dd> </dl>",
        }),
      ]),
    ),
  },
  { ref: 'DiscoverInstancesRequest' },
)

export type DiscoverInstancesRequest = Static<typeof DiscoverInstancesRequestSchema>

export const RequestLimitExceededSchema = Type.Any({ ref: 'RequestLimitExceeded' })

export type RequestLimitExceeded = Static<typeof RequestLimitExceededSchema>

export const InstanceSchema = Type.Object(
  {
    Id: Type.Intersect([
      ResourceIdSchema,
      Type.Any({
        description:
          "<p>An identifier that you want to associate with the instance. Note the following:</p> <ul> <li> <p>If the service that's specified by <code>ServiceId</code> includes settings for an <code>SRV</code> record, the value of <code>InstanceId</code> is automatically included as part of the value for the <code>SRV</code> record. For more information, see <a href=\"https://docs.aws.amazon.com/cloud-map/latest/api/API_DnsRecord.html#cloudmap-Type-DnsRecord-Type\">DnsRecord &gt; Type</a>.</p> </li> <li> <p>You can use this value to update an existing instance.</p> </li> <li> <p>To register a new instance, you must specify a value that's unique among instances that you register by using the same service. </p> </li> <li> <p>If you specify an existing <code>InstanceId</code> and <code>ServiceId</code>, Cloud Map updates the existing DNS records. If there's also an existing health check, Cloud Map deletes the old health check and creates a new one. </p> <note> <p>The health check isn't deleted immediately, so it will still appear for a while if you submit a <code>ListHealthChecks</code> request, for example.</p> </note> </li> </ul>",
      }),
    ]),
    CreatorRequestId: Type.Optional(
      Type.Intersect([
        ResourceIdSchema,
        Type.Any({
          description:
            "A unique string that identifies the request and that allows failed <code>RegisterInstance</code> requests to be retried without the risk of executing the operation twice. You must use a unique <code>CreatorRequestId</code> string every time you submit a <code>RegisterInstance</code> request if you're registering additional instances for the same namespace and service. <code>CreatorRequestId</code> can be any unique string (for example, a date/time stamp).",
        }),
      ]),
    ),
    Attributes: Type.Optional(
      Type.Intersect([
        AttributesSchema,
        Type.Any({
          description:
            "<p>A string map that contains the following information for the service that you specify in <code>ServiceId</code>:</p> <ul> <li> <p>The attributes that apply to the records that are defined in the service. </p> </li> <li> <p>For each attribute, the applicable value.</p> </li> </ul> <note> <p>Do not include sensitive information in the attributes if the namespace is discoverable by public DNS queries.</p> </note> <p>Supported attribute keys include the following:</p> <dl> <dt>AWS_ALIAS_DNS_NAME</dt> <dd> <p>If you want Cloud Map to create a Route 53 alias record that routes traffic to an Elastic Load Balancing load balancer, specify the DNS name that's associated with the load balancer. For information about how to get the DNS name, see <a href=\"https://docs.aws.amazon.com/Route53/latest/APIReference/API_AliasTarget.html#Route53-Type-AliasTarget-DNSName\">AliasTarget-&gt;DNSName</a> in the <i>Route 53 API Reference</i>.</p> <p>Note the following:</p> <ul> <li> <p>The configuration for the service that's specified by <code>ServiceId</code> must include settings for an <code>A</code> record, an <code>AAAA</code> record, or both.</p> </li> <li> <p>In the service that's specified by <code>ServiceId</code>, the value of <code>RoutingPolicy</code> must be <code>WEIGHTED</code>.</p> </li> <li> <p>If the service that's specified by <code>ServiceId</code> includes <code>HealthCheckConfig</code> settings, Cloud Map creates the health check, but it won't associate the health check with the alias record.</p> </li> <li> <p>Auto naming currently doesn't support creating alias records that route traffic to Amazon Web Services resources other than ELB load balancers.</p> </li> <li> <p>If you specify a value for <code>AWS_ALIAS_DNS_NAME</code>, don't specify values for any of the <code>AWS_INSTANCE</code> attributes.</p> </li> </ul> </dd> <dt>AWS_EC2_INSTANCE_ID</dt> <dd> <p> <i>HTTP namespaces only.</i> The Amazon EC2 instance ID for the instance. The <code>AWS_INSTANCE_IPV4</code> attribute contains the primary private IPv4 address.</p> </dd> <dt>AWS_INIT_HEALTH_STATUS</dt> <dd> <p>If the service configuration includes <code>HealthCheckCustomConfig</code>, you can optionally use <code>AWS_INIT_HEALTH_STATUS</code> to specify the initial status of the custom health check, <code>HEALTHY</code> or <code>UNHEALTHY</code>. If you don't specify a value for <code>AWS_INIT_HEALTH_STATUS</code>, the initial status is <code>HEALTHY</code>.</p> </dd> <dt>AWS_INSTANCE_CNAME</dt> <dd> <p>If the service configuration includes a <code>CNAME</code> record, the domain name that you want Route 53 to return in response to DNS queries (for example, <code>example.com</code>).</p> <p>This value is required if the service specified by <code>ServiceId</code> includes settings for an <code>CNAME</code> record.</p> </dd> <dt>AWS_INSTANCE_IPV4</dt> <dd> <p>If the service configuration includes an <code>A</code> record, the IPv4 address that you want Route 53 to return in response to DNS queries (for example, <code>192.0.2.44</code>).</p> <p>This value is required if the service specified by <code>ServiceId</code> includes settings for an <code>A</code> record. If the service includes settings for an <code>SRV</code> record, you must specify a value for <code>AWS_INSTANCE_IPV4</code>, <code>AWS_INSTANCE_IPV6</code>, or both.</p> </dd> <dt>AWS_INSTANCE_IPV6</dt> <dd> <p>If the service configuration includes an <code>AAAA</code> record, the IPv6 address that you want Route 53 to return in response to DNS queries (for example, <code>2001:0db8:85a3:0000:0000:abcd:0001:2345</code>).</p> <p>This value is required if the service specified by <code>ServiceId</code> includes settings for an <code>AAAA</code> record. If the service includes settings for an <code>SRV</code> record, you must specify a value for <code>AWS_INSTANCE_IPV4</code>, <code>AWS_INSTANCE_IPV6</code>, or both.</p> </dd> <dt>AWS_INSTANCE_PORT</dt> <dd> <p>If the service includes an <code>SRV</code> record, the value that you want Route 53 to return for the port.</p> <p>If the service includes <code>HealthCheckConfig</code>, the port on the endpoint that you want Route 53 to send requests to. </p> <p>This value is required if you specified settings for an <code>SRV</code> record or a Route 53 health check when you created the service.</p> </dd> </dl>",
        }),
      ]),
    ),
  },
  {
    ref: 'Instance',
    description:
      'A complex type that contains information about an instance that Cloud Map creates when you submit a <code>RegisterInstance</code> request.',
  },
)

export type Instance = Static<typeof InstanceSchema>

export const GetInstanceResponseSchema = Type.Object(
  {
    Instance: Type.Optional(
      Type.Intersect([
        InstanceSchema,
        Type.Any({
          description: 'A complex type that contains information about a specified instance.',
        }),
      ]),
    ),
  },
  {
    ref: 'GetInstanceResponse',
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
  },
)

export type GetInstanceResponse = Static<typeof GetInstanceResponseSchema>

export const GetInstanceRequestSchema = Type.Object(
  {
    ServiceId: Type.Intersect([
      ResourceIdSchema,
      Type.Any({ description: 'The ID of the service that the instance is associated with.' }),
    ]),
    InstanceId: Type.Intersect([
      ResourceIdSchema,
      Type.Any({ description: 'The ID of the instance that you want to get information about.' }),
    ]),
  },
  { ref: 'GetInstanceRequest' },
)

export type GetInstanceRequest = Static<typeof GetInstanceRequestSchema>

export const InstanceHealthStatusMapSchema = Type.Record(Type.String(), HealthStatusSchema, {
  ref: 'InstanceHealthStatusMap',
})

export type InstanceHealthStatusMap = Static<typeof InstanceHealthStatusMapSchema>

export const NextTokenSchema = Type.String({ ref: 'NextToken', maxLength: 4096 })

export type NextToken = Static<typeof NextTokenSchema>

export const GetInstancesHealthStatusResponseSchema = Type.Object(
  {
    Status: Type.Optional(
      Type.Intersect([
        InstanceHealthStatusMapSchema,
        Type.Any({
          description:
            'A complex type that contains the IDs and the health status of the instances that you specified in the <code>GetInstancesHealthStatus</code> request.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'If more than <code>MaxResults</code> instances match the specified criteria, you can submit another <code>GetInstancesHealthStatus</code> request to get the next group of results. Specify the value of <code>NextToken</code> from the previous response in the next request.',
        }),
      ]),
    ),
  },
  {
    ref: 'GetInstancesHealthStatusResponse',
    examples: [{ Status: { 'i-abcd1234': 'HEALTHY', 'i-abcd1235': 'UNHEALTHY' } }],
  },
)

export type GetInstancesHealthStatusResponse = Static<typeof GetInstancesHealthStatusResponseSchema>

export const InstanceIdListSchema = Type.Array(ResourceIdSchema, {
  ref: 'InstanceIdList',
  minItems: 1,
})

export type InstanceIdList = Static<typeof InstanceIdListSchema>

export const MaxResultsSchema = Type.Integer({ ref: 'MaxResults', minimum: 1, maximum: 100 })

export type MaxResults = Static<typeof MaxResultsSchema>

export const GetInstancesHealthStatusRequestSchema = Type.Object(
  {
    ServiceId: Type.Intersect([
      ResourceIdSchema,
      Type.Any({ description: 'The ID of the service that the instance is associated with.' }),
    ]),
    Instances: Type.Optional(
      Type.Intersect([
        InstanceIdListSchema,
        Type.Any({
          description:
            '<p>An array that contains the IDs of all the instances that you want to get the health status for.</p> <p>If you omit <code>Instances</code>, Cloud Map returns the health status for all the instances that are associated with the specified service.</p> <note> <p>To get the IDs for the instances that you\'ve registered by using a specified service, submit a <a href="https://docs.aws.amazon.com/cloud-map/latest/api/API_ListInstances.html">ListInstances</a> request.</p> </note>',
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({
          description:
            "The maximum number of instances that you want Cloud Map to return in the response to a <code>GetInstancesHealthStatus</code> request. If you don't specify a value for <code>MaxResults</code>, Cloud Map returns up to 100 instances.",
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            '<p>For the first <code>GetInstancesHealthStatus</code> request, omit this value.</p> <p>If more than <code>MaxResults</code> instances match the specified criteria, you can submit another <code>GetInstancesHealthStatus</code> request to get the next group of results. Specify the value of <code>NextToken</code> from the previous response in the next request.</p>',
        }),
      ]),
    ),
  },
  { ref: 'GetInstancesHealthStatusRequest' },
)

export type GetInstancesHealthStatusRequest = Static<typeof GetInstancesHealthStatusRequestSchema>

export const NamespaceTypeSchema = Type.Union(
  [Type.Literal('DNS_PUBLIC'), Type.Literal('DNS_PRIVATE'), Type.Literal('HTTP')],
  { ref: 'NamespaceType' },
)

export type NamespaceType = Static<typeof NamespaceTypeSchema>

export const DnsPropertiesSchema = Type.Object(
  {
    HostedZoneId: Type.Optional(
      Type.Intersect([
        ResourceIdSchema,
        Type.Any({
          description:
            'The ID for the Route 53 hosted zone that Cloud Map creates when you create a namespace.',
        }),
      ]),
    ),
    SOA: Type.Optional(
      Type.Intersect([
        SOASchema,
        Type.Any({ description: 'Start of Authority (SOA) record for the hosted zone.' }),
      ]),
    ),
  },
  {
    ref: 'DnsProperties',
    description:
      'A complex type that contains the ID for the Route 53 hosted zone that Cloud Map creates when you create a namespace.',
  },
)

export type DnsProperties = Static<typeof DnsPropertiesSchema>

export const HttpPropertiesSchema = Type.Object(
  {
    HttpName: Type.Optional(
      Type.Intersect([
        NamespaceNameSchema,
        Type.Any({ description: 'The name of an HTTP namespace.' }),
      ]),
    ),
  },
  {
    ref: 'HttpProperties',
    description: 'A complex type that contains the name of an HTTP namespace.',
  },
)

export type HttpProperties = Static<typeof HttpPropertiesSchema>

export const NamespacePropertiesSchema = Type.Object(
  {
    DnsProperties: Type.Optional(
      Type.Intersect([
        DnsPropertiesSchema,
        Type.Any({
          description:
            'A complex type that contains the ID for the Route 53 hosted zone that Cloud Map creates when you create a namespace.',
        }),
      ]),
    ),
    HttpProperties: Type.Optional(
      Type.Intersect([
        HttpPropertiesSchema,
        Type.Any({ description: 'A complex type that contains the name of an HTTP namespace.' }),
      ]),
    ),
  },
  {
    ref: 'NamespaceProperties',
    description: "A complex type that contains information that's specific to the namespace type.",
  },
)

export type NamespaceProperties = Static<typeof NamespacePropertiesSchema>

export const NamespaceSchema = Type.Object(
  {
    Id: Type.Optional(
      Type.Intersect([ResourceIdSchema, Type.Any({ description: 'The ID of a namespace.' })]),
    ),
    Arn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) that Cloud Map assigns to the namespace when you create it.',
        }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([
        NamespaceNameSchema,
        Type.Any({ description: 'The name of the namespace, such as <code>example.com</code>.' }),
      ]),
    ),
    Type: Type.Optional(
      Type.Intersect([
        NamespaceTypeSchema,
        Type.Any({
          description:
            '<p>The type of the namespace. The methods for discovering instances depends on the value that you specify:</p> <dl> <dt>HTTP</dt> <dd> <p>Instances can be discovered only programmatically, using the Cloud Map <code>DiscoverInstances</code> API.</p> </dd> <dt>DNS_PUBLIC</dt> <dd> <p>Instances can be discovered using public DNS queries and using the <code>DiscoverInstances</code> API.</p> </dd> <dt>DNS_PRIVATE</dt> <dd> <p>Instances can be discovered using DNS queries in VPCs and using the <code>DiscoverInstances</code> API.</p> </dd> </dl>',
        }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        ResourceDescriptionSchema,
        Type.Any({
          description: 'The description that you specify for the namespace when you create it.',
        }),
      ]),
    ),
    ServiceCount: Type.Optional(
      Type.Intersect([
        ResourceCountSchema,
        Type.Any({ description: 'The number of services that are associated with the namespace.' }),
      ]),
    ),
    Properties: Type.Optional(
      Type.Intersect([
        NamespacePropertiesSchema,
        Type.Any({
          description:
            "A complex type that contains information that's specific to the type of the namespace.",
        }),
      ]),
    ),
    CreateDate: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'The date that the namespace was created, in Unix date/time format and Coordinated Universal Time (UTC). The value of <code>CreateDate</code> is accurate to milliseconds. For example, the value <code>1516925490.087</code> represents Friday, January 26, 2018 12:11:30.087 AM.',
        }),
      ]),
    ),
    CreatorRequestId: Type.Optional(
      Type.Intersect([
        ResourceIdSchema,
        Type.Any({
          description:
            'A unique string that identifies the request and that allows failed requests to be retried without the risk of running an operation twice. ',
        }),
      ]),
    ),
  },
  {
    ref: 'Namespace',
    description: 'A complex type that contains information about a specified namespace.',
  },
)

export type Namespace = Static<typeof NamespaceSchema>

export const GetNamespaceResponseSchema = Type.Object(
  {
    Namespace: Type.Optional(
      Type.Intersect([
        NamespaceSchema,
        Type.Any({
          description: 'A complex type that contains information about the specified namespace.',
        }),
      ]),
    ),
  },
  {
    ref: 'GetNamespaceResponse',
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
  },
)

export type GetNamespaceResponse = Static<typeof GetNamespaceResponseSchema>

export const GetNamespaceRequestSchema = Type.Object(
  {
    Id: Type.Intersect([
      ResourceIdSchema,
      Type.Any({ description: 'The ID of the namespace that you want to get information about.' }),
    ]),
  },
  { ref: 'GetNamespaceRequest' },
)

export type GetNamespaceRequest = Static<typeof GetNamespaceRequestSchema>

export const OperationTypeSchema = Type.Union(
  [
    Type.Literal('CREATE_NAMESPACE'),
    Type.Literal('DELETE_NAMESPACE'),
    Type.Literal('UPDATE_NAMESPACE'),
    Type.Literal('UPDATE_SERVICE'),
    Type.Literal('REGISTER_INSTANCE'),
    Type.Literal('DEREGISTER_INSTANCE'),
  ],
  { ref: 'OperationType' },
)

export type OperationType = Static<typeof OperationTypeSchema>

export const OperationStatusSchema = Type.Union(
  [
    Type.Literal('SUBMITTED'),
    Type.Literal('PENDING'),
    Type.Literal('SUCCESS'),
    Type.Literal('FAIL'),
  ],
  { ref: 'OperationStatus' },
)

export type OperationStatus = Static<typeof OperationStatusSchema>

export const MessageSchema = Type.String({ ref: 'Message' })

export type Message = Static<typeof MessageSchema>

export const CodeSchema = Type.String({ ref: 'Code' })

export type Code = Static<typeof CodeSchema>

export const OperationTargetsMapSchema = Type.Record(Type.String(), ResourceIdSchema, {
  ref: 'OperationTargetsMap',
})

export type OperationTargetsMap = Static<typeof OperationTargetsMapSchema>

export const OperationSchema = Type.Object(
  {
    Id: Type.Optional(
      Type.Intersect([
        OperationIdSchema,
        Type.Any({
          description: 'The ID of the operation that you want to get information about.',
        }),
      ]),
    ),
    Type: Type.Optional(
      Type.Intersect([
        OperationTypeSchema,
        Type.Any({
          description: "The name of the operation that's associated with the specified ID.",
        }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        OperationStatusSchema,
        Type.Any({
          description:
            '<p>The status of the operation. Values include the following:</p> <dl> <dt>SUBMITTED</dt> <dd> <p>This is the initial state that occurs immediately after you submit a request.</p> </dd> <dt>PENDING</dt> <dd> <p>Cloud Map is performing the operation.</p> </dd> <dt>SUCCESS</dt> <dd> <p>The operation succeeded.</p> </dd> <dt>FAIL</dt> <dd> <p>The operation failed. For the failure reason, see <code>ErrorMessage</code>.</p> </dd> </dl>',
        }),
      ]),
    ),
    ErrorMessage: Type.Optional(
      Type.Intersect([
        MessageSchema,
        Type.Any({
          description:
            'If the value of <code>Status</code> is <code>FAIL</code>, the reason that the operation failed.',
        }),
      ]),
    ),
    ErrorCode: Type.Optional(
      Type.Intersect([
        CodeSchema,
        Type.Any({
          description:
            '<p>The code associated with <code>ErrorMessage</code>. Values for <code>ErrorCode</code> include the following:</p> <ul> <li> <p> <code>ACCESS_DENIED</code> </p> </li> <li> <p> <code>CANNOT_CREATE_HOSTED_ZONE</code> </p> </li> <li> <p> <code>EXPIRED_TOKEN</code> </p> </li> <li> <p> <code>HOSTED_ZONE_NOT_FOUND</code> </p> </li> <li> <p> <code>INTERNAL_FAILURE</code> </p> </li> <li> <p> <code>INVALID_CHANGE_BATCH</code> </p> </li> <li> <p> <code>THROTTLED_REQUEST</code> </p> </li> </ul>',
        }),
      ]),
    ),
    CreateDate: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'The date and time that the request was submitted, in Unix date/time format and Coordinated Universal Time (UTC). The value of <code>CreateDate</code> is accurate to milliseconds. For example, the value <code>1516925490.087</code> represents Friday, January 26, 2018 12:11:30.087 AM.',
        }),
      ]),
    ),
    UpdateDate: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'The date and time that the value of <code>Status</code> changed to the current value, in Unix date/time format and Coordinated Universal Time (UTC). The value of <code>UpdateDate</code> is accurate to milliseconds. For example, the value <code>1516925490.087</code> represents Friday, January 26, 2018 12:11:30.087 AM.',
        }),
      ]),
    ),
    Targets: Type.Optional(
      Type.Intersect([
        OperationTargetsMapSchema,
        Type.Any({
          description:
            "<p>The name of the target entity that's associated with the operation:</p> <dl> <dt>NAMESPACE</dt> <dd> <p>The namespace ID is returned in the <code>ResourceId</code> property.</p> </dd> <dt>SERVICE</dt> <dd> <p>The service ID is returned in the <code>ResourceId</code> property.</p> </dd> <dt>INSTANCE</dt> <dd> <p>The instance ID is returned in the <code>ResourceId</code> property.</p> </dd> </dl>",
        }),
      ]),
    ),
  },
  {
    ref: 'Operation',
    description: 'A complex type that contains information about a specified operation.',
  },
)

export type Operation = Static<typeof OperationSchema>

export const GetOperationResponseSchema = Type.Object(
  {
    Operation: Type.Optional(
      Type.Intersect([
        OperationSchema,
        Type.Any({ description: 'A complex type that contains information about the operation.' }),
      ]),
    ),
  },
  {
    ref: 'GetOperationResponse',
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
  },
)

export type GetOperationResponse = Static<typeof GetOperationResponseSchema>

export const GetOperationRequestSchema = Type.Object(
  {
    OperationId: Type.Intersect([
      ResourceIdSchema,
      Type.Any({
        description: 'The ID of the operation that you want to get more information about.',
      }),
    ]),
  },
  { ref: 'GetOperationRequest' },
)

export type GetOperationRequest = Static<typeof GetOperationRequestSchema>

export const OperationNotFoundSchema = Type.Any({ ref: 'OperationNotFound' })

export type OperationNotFound = Static<typeof OperationNotFoundSchema>

export const GetServiceResponseSchema = Type.Object(
  {
    Service: Type.Optional(
      Type.Intersect([
        ServiceSchema,
        Type.Any({ description: 'A complex type that contains information about the service.' }),
      ]),
    ),
  },
  {
    ref: 'GetServiceResponse',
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
  },
)

export type GetServiceResponse = Static<typeof GetServiceResponseSchema>

export const GetServiceRequestSchema = Type.Object(
  {
    Id: Type.Intersect([
      ResourceIdSchema,
      Type.Any({ description: 'The ID of the service that you want to get settings for.' }),
    ]),
  },
  { ref: 'GetServiceRequest' },
)

export type GetServiceRequest = Static<typeof GetServiceRequestSchema>

export const InstanceSummarySchema = Type.Object(
  {
    Id: Type.Optional(
      Type.Intersect([
        ResourceIdSchema,
        Type.Any({
          description: 'The ID for an instance that you created by using a specified service.',
        }),
      ]),
    ),
    Attributes: Type.Optional(
      Type.Intersect([
        AttributesSchema,
        Type.Any({
          description:
            "<p>A string map that contains the following information:</p> <ul> <li> <p>The attributes that are associated with the instance. </p> </li> <li> <p>For each attribute, the applicable value.</p> </li> </ul> <p>Supported attribute keys include the following:</p> <dl> <dt>AWS_ALIAS_DNS_NAME</dt> <dd> <p>For an alias record that routes traffic to an Elastic Load Balancing load balancer, the DNS name that's associated with the load balancer. </p> </dd> <dt>AWS_EC2_INSTANCE_ID (HTTP namespaces only)</dt> <dd> <p>The Amazon EC2 instance ID for the instance. When the <code>AWS_EC2_INSTANCE_ID</code> attribute is specified, then the <code>AWS_INSTANCE_IPV4</code> attribute contains the primary private IPv4 address.</p> </dd> <dt>AWS_INIT_HEALTH_STATUS</dt> <dd> <p>If the service configuration includes <code>HealthCheckCustomConfig</code>, you can optionally use <code>AWS_INIT_HEALTH_STATUS</code> to specify the initial status of the custom health check, <code>HEALTHY</code> or <code>UNHEALTHY</code>. If you don't specify a value for <code>AWS_INIT_HEALTH_STATUS</code>, the initial status is <code>HEALTHY</code>.</p> </dd> <dt>AWS_INSTANCE_CNAME</dt> <dd> <p>For a <code>CNAME</code> record, the domain name that Route 53 returns in response to DNS queries (for example, <code>example.com</code>).</p> </dd> <dt>AWS_INSTANCE_IPV4</dt> <dd> <p>For an <code>A</code> record, the IPv4 address that Route 53 returns in response to DNS queries (for example, <code>192.0.2.44</code>).</p> </dd> <dt>AWS_INSTANCE_IPV6</dt> <dd> <p>For an <code>AAAA</code> record, the IPv6 address that Route 53 returns in response to DNS queries (for example, <code>2001:0db8:85a3:0000:0000:abcd:0001:2345</code>).</p> </dd> <dt>AWS_INSTANCE_PORT</dt> <dd> <p>For an <code>SRV</code> record, the value that Route 53 returns for the port. In addition, if the service includes <code>HealthCheckConfig</code>, the port on the endpoint that Route 53 sends requests to.</p> </dd> </dl>",
        }),
      ]),
    ),
  },
  {
    ref: 'InstanceSummary',
    description:
      'A complex type that contains information about the instances that you registered by using a specified service.',
  },
)

export type InstanceSummary = Static<typeof InstanceSummarySchema>

export const InstanceSummaryListSchema = Type.Array(InstanceSummarySchema, {
  ref: 'InstanceSummaryList',
})

export type InstanceSummaryList = Static<typeof InstanceSummaryListSchema>

export const ListInstancesResponseSchema = Type.Object(
  {
    Instances: Type.Optional(
      Type.Intersect([
        InstanceSummaryListSchema,
        Type.Any({
          description:
            'Summary information about the instances that are associated with the specified service.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'If more than <code>MaxResults</code> instances match the specified criteria, you can submit another <code>ListInstances</code> request to get the next group of results. Specify the value of <code>NextToken</code> from the previous response in the next request.',
        }),
      ]),
    ),
  },
  {
    ref: 'ListInstancesResponse',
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
  },
)

export type ListInstancesResponse = Static<typeof ListInstancesResponseSchema>

export const ListInstancesRequestSchema = Type.Object(
  {
    ServiceId: Type.Intersect([
      ResourceIdSchema,
      Type.Any({ description: 'The ID of the service that you want to list instances for.' }),
    ]),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            '<p>For the first <code>ListInstances</code> request, omit this value.</p> <p>If more than <code>MaxResults</code> instances match the specified criteria, you can submit another <code>ListInstances</code> request to get the next group of results. Specify the value of <code>NextToken</code> from the previous response in the next request.</p>',
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({
          description:
            "The maximum number of instances that you want Cloud Map to return in the response to a <code>ListInstances</code> request. If you don't specify a value for <code>MaxResults</code>, Cloud Map returns up to 100 instances.",
        }),
      ]),
    ),
  },
  { ref: 'ListInstancesRequest' },
)

export type ListInstancesRequest = Static<typeof ListInstancesRequestSchema>

export const NamespaceSummarySchema = Type.Object(
  {
    Id: Type.Optional(
      Type.Intersect([ResourceIdSchema, Type.Any({ description: 'The ID of the namespace.' })]),
    ),
    Arn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) that Cloud Map assigns to the namespace when you create it.',
        }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([
        NamespaceNameSchema,
        Type.Any({
          description:
            'The name of the namespace. When you create a namespace, Cloud Map automatically creates a Route 53 hosted zone that has the same name as the namespace.',
        }),
      ]),
    ),
    Type: Type.Optional(
      Type.Intersect([
        NamespaceTypeSchema,
        Type.Any({ description: 'The type of the namespace, either public or private.' }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        ResourceDescriptionSchema,
        Type.Any({ description: 'A description for the namespace.' }),
      ]),
    ),
    ServiceCount: Type.Optional(
      Type.Intersect([
        ResourceCountSchema,
        Type.Any({ description: 'The number of services that were created using the namespace.' }),
      ]),
    ),
    Properties: Type.Optional(
      Type.Intersect([
        NamespacePropertiesSchema,
        Type.Any({ description: 'The properties of the namespace.' }),
      ]),
    ),
    CreateDate: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The date and time that the namespace was created.' }),
      ]),
    ),
  },
  {
    ref: 'NamespaceSummary',
    description: 'A complex type that contains information about a namespace.',
  },
)

export type NamespaceSummary = Static<typeof NamespaceSummarySchema>

export const NamespaceSummariesListSchema = Type.Array(NamespaceSummarySchema, {
  ref: 'NamespaceSummariesList',
})

export type NamespaceSummariesList = Static<typeof NamespaceSummariesListSchema>

export const ListNamespacesResponseSchema = Type.Object(
  {
    Namespaces: Type.Optional(
      Type.Intersect([
        NamespaceSummariesListSchema,
        Type.Any({
          description:
            'An array that contains one <code>NamespaceSummary</code> object for each namespace that matches the specified filter criteria.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            "<p>If the response contains <code>NextToken</code>, submit another <code>ListNamespaces</code> request to get the next group of results. Specify the value of <code>NextToken</code> from the previous response in the next request.</p> <note> <p>Cloud Map gets <code>MaxResults</code> namespaces and then filters them based on the specified criteria. It's possible that no namespaces in the first <code>MaxResults</code> namespaces matched the specified criteria but that subsequent groups of <code>MaxResults</code> namespaces do contain namespaces that match the criteria.</p> </note>",
        }),
      ]),
    ),
  },
  {
    ref: 'ListNamespacesResponse',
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
  },
)

export type ListNamespacesResponse = Static<typeof ListNamespacesResponseSchema>

export const NamespaceFilterNameSchema = Type.Union(
  [Type.Literal('TYPE'), Type.Literal('NAME'), Type.Literal('HTTP_NAME')],
  { ref: 'NamespaceFilterName' },
)

export type NamespaceFilterName = Static<typeof NamespaceFilterNameSchema>

export const FilterValueSchema = Type.String({ ref: 'FilterValue', minLength: 1, maxLength: 255 })

export type FilterValue = Static<typeof FilterValueSchema>

export const FilterValuesSchema = Type.Array(FilterValueSchema, { ref: 'FilterValues' })

export type FilterValues = Static<typeof FilterValuesSchema>

export const FilterConditionSchema = Type.Union(
  [Type.Literal('EQ'), Type.Literal('IN'), Type.Literal('BETWEEN'), Type.Literal('BEGINS_WITH')],
  { ref: 'FilterCondition' },
)

export type FilterCondition = Static<typeof FilterConditionSchema>

export const NamespaceFilterSchema = Type.Object(
  {
    Name: Type.Intersect([
      NamespaceFilterNameSchema,
      Type.Any({
        description:
          '<p>Specify the namespaces that you want to get using one of the following.</p> <ul> <li> <p> <code>TYPE</code>: Gets the namespaces of the specified type.</p> </li> <li> <p> <code>NAME</code>: Gets the namespaces with the specified name.</p> </li> <li> <p> <code>HTTP_NAME</code>: Gets the namespaces with the specified HTTP name.</p> </li> </ul>',
      }),
    ]),
    Values: Type.Intersect([
      FilterValuesSchema,
      Type.Any({
        description:
          '<p>Specify the values that are applicable to the value that you specify for <code>Name</code>.</p> <ul> <li> <p> <code>TYPE</code>: Specify <code>HTTP</code>, <code>DNS_PUBLIC</code>, or <code>DNS_PRIVATE</code>.</p> </li> <li> <p> <code>NAME</code>: Specify the name of the namespace, which is found in <code>Namespace.Name</code>.</p> </li> <li> <p> <code>HTTP_NAME</code>: Specify the HTTP name of the namespace, which is found in <code>Namespace.Properties.HttpProperties.HttpName</code>.</p> </li> </ul>',
      }),
    ]),
    Condition: Type.Optional(
      Type.Intersect([
        FilterConditionSchema,
        Type.Any({
          description:
            '<p>Specify the operator that you want to use to determine whether a namespace matches the specified value. Valid values for <code>Condition</code> are one of the following.</p> <ul> <li> <p> <code>EQ</code>: When you specify <code>EQ</code> for <code>Condition</code>, you can specify only one value. <code>EQ</code> is supported for <code>TYPE</code>, <code>NAME</code>, and <code>HTTP_NAME</code>. <code>EQ</code> is the default condition and can be omitted.</p> </li> <li> <p> <code>BEGINS_WITH</code>: When you specify <code>BEGINS_WITH</code> for <code>Condition</code>, you can specify only one value. <code>BEGINS_WITH</code> is supported for <code>TYPE</code>, <code>NAME</code>, and <code>HTTP_NAME</code>.</p> </li> </ul>',
        }),
      ]),
    ),
  },
  {
    ref: 'NamespaceFilter',
    description:
      'A complex type that identifies the namespaces that you want to list. You can choose to list public or private namespaces.',
  },
)

export type NamespaceFilter = Static<typeof NamespaceFilterSchema>

export const NamespaceFiltersSchema = Type.Array(NamespaceFilterSchema, { ref: 'NamespaceFilters' })

export type NamespaceFilters = Static<typeof NamespaceFiltersSchema>

export const ListNamespacesRequestSchema = Type.Object(
  {
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            "<p>For the first <code>ListNamespaces</code> request, omit this value.</p> <p>If the response contains <code>NextToken</code>, submit another <code>ListNamespaces</code> request to get the next group of results. Specify the value of <code>NextToken</code> from the previous response in the next request.</p> <note> <p>Cloud Map gets <code>MaxResults</code> namespaces and then filters them based on the specified criteria. It's possible that no namespaces in the first <code>MaxResults</code> namespaces matched the specified criteria but that subsequent groups of <code>MaxResults</code> namespaces do contain namespaces that match the criteria.</p> </note>",
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({
          description:
            "The maximum number of namespaces that you want Cloud Map to return in the response to a <code>ListNamespaces</code> request. If you don't specify a value for <code>MaxResults</code>, Cloud Map returns up to 100 namespaces.",
        }),
      ]),
    ),
    Filters: Type.Optional(
      Type.Intersect([
        NamespaceFiltersSchema,
        Type.Any({
          description:
            '<p>A complex type that contains specifications for the namespaces that you want to list.</p> <p>If you specify more than one filter, a namespace must match all filters to be returned by <code>ListNamespaces</code>.</p>',
        }),
      ]),
    ),
  },
  { ref: 'ListNamespacesRequest' },
)

export type ListNamespacesRequest = Static<typeof ListNamespacesRequestSchema>

export const OperationSummarySchema = Type.Object(
  {
    Id: Type.Optional(
      Type.Intersect([OperationIdSchema, Type.Any({ description: 'The ID for an operation.' })]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        OperationStatusSchema,
        Type.Any({
          description:
            '<p>The status of the operation. Values include the following:</p> <ul> <li> <p> <b>SUBMITTED</b>: This is the initial state immediately after you submit a request.</p> </li> <li> <p> <b>PENDING</b>: Cloud Map is performing the operation.</p> </li> <li> <p> <b>SUCCESS</b>: The operation succeeded.</p> </li> <li> <p> <b>FAIL</b>: The operation failed. For the failure reason, see <code>ErrorMessage</code>.</p> </li> </ul>',
        }),
      ]),
    ),
  },
  {
    ref: 'OperationSummary',
    description:
      'A complex type that contains information about an operation that matches the criteria that you specified in a <a href="https://docs.aws.amazon.com/cloud-map/latest/api/API_ListOperations.html">ListOperations</a> request.',
  },
)

export type OperationSummary = Static<typeof OperationSummarySchema>

export const OperationSummaryListSchema = Type.Array(OperationSummarySchema, {
  ref: 'OperationSummaryList',
})

export type OperationSummaryList = Static<typeof OperationSummaryListSchema>

export const ListOperationsResponseSchema = Type.Object(
  {
    Operations: Type.Optional(
      Type.Intersect([
        OperationSummaryListSchema,
        Type.Any({
          description:
            'Summary information about the operations that match the specified criteria.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            "<p>If the response contains <code>NextToken</code>, submit another <code>ListOperations</code> request to get the next group of results. Specify the value of <code>NextToken</code> from the previous response in the next request.</p> <note> <p>Cloud Map gets <code>MaxResults</code> operations and then filters them based on the specified criteria. It's possible that no operations in the first <code>MaxResults</code> operations matched the specified criteria but that subsequent groups of <code>MaxResults</code> operations do contain operations that match the criteria.</p> </note>",
        }),
      ]),
    ),
  },
  {
    ref: 'ListOperationsResponse',
    examples: [
      {
        Operations: [
          { Id: '76yy8ovhpdz0plmjzbsnqgnrqvpv2qdt-kexample', Status: 'SUCCESS' },
          { Id: 'prysnyzpji3u2ciy45nke83x2zanl7yk-dexample', Status: 'SUCCESS' },
          { Id: 'ko4ekftir7kzlbechsh7xvcdgcpk66gh-7example', Status: 'PENDING' },
        ],
      },
    ],
  },
)

export type ListOperationsResponse = Static<typeof ListOperationsResponseSchema>

export const OperationFilterNameSchema = Type.Union(
  [
    Type.Literal('NAMESPACE_ID'),
    Type.Literal('SERVICE_ID'),
    Type.Literal('STATUS'),
    Type.Literal('TYPE'),
    Type.Literal('UPDATE_DATE'),
  ],
  { ref: 'OperationFilterName' },
)

export type OperationFilterName = Static<typeof OperationFilterNameSchema>

export const OperationFilterSchema = Type.Object(
  {
    Name: Type.Intersect([
      OperationFilterNameSchema,
      Type.Any({
        description:
          '<p>Specify the operations that you want to get:</p> <ul> <li> <p> <b>NAMESPACE_ID</b>: Gets operations related to specified namespaces.</p> </li> <li> <p> <b>SERVICE_ID</b>: Gets operations related to specified services.</p> </li> <li> <p> <b>STATUS</b>: Gets operations based on the status of the operations: <code>SUBMITTED</code>, <code>PENDING</code>, <code>SUCCEED</code>, or <code>FAIL</code>.</p> </li> <li> <p> <b>TYPE</b>: Gets specified types of operation.</p> </li> <li> <p> <b>UPDATE_DATE</b>: Gets operations that changed status during a specified date/time range. </p> </li> </ul>',
      }),
    ]),
    Values: Type.Intersect([
      FilterValuesSchema,
      Type.Any({
        description:
          '<p>Specify values that are applicable to the value that you specify for <code>Name</code>: </p> <ul> <li> <p> <b>NAMESPACE_ID</b>: Specify one namespace ID.</p> </li> <li> <p> <b>SERVICE_ID</b>: Specify one service ID.</p> </li> <li> <p> <b>STATUS</b>: Specify one or more statuses: <code>SUBMITTED</code>, <code>PENDING</code>, <code>SUCCEED</code>, or <code>FAIL</code>.</p> </li> <li> <p> <b>TYPE</b>: Specify one or more of the following types: <code>CREATE_NAMESPACE</code>, <code>DELETE_NAMESPACE</code>, <code>UPDATE_SERVICE</code>, <code>REGISTER_INSTANCE</code>, or <code>DEREGISTER_INSTANCE</code>.</p> </li> <li> <p> <b>UPDATE_DATE</b>: Specify a start date and an end date in Unix date/time format and Coordinated Universal Time (UTC). The start date must be the first value.</p> </li> </ul>',
      }),
    ]),
    Condition: Type.Optional(
      Type.Intersect([
        FilterConditionSchema,
        Type.Any({
          description:
            '<p>The operator that you want to use to determine whether an operation matches the specified value. Valid values for condition include:</p> <ul> <li> <p> <code>EQ</code>: When you specify <code>EQ</code> for the condition, you can specify only one value. <code>EQ</code> is supported for <code>NAMESPACE_ID</code>, <code>SERVICE_ID</code>, <code>STATUS</code>, and <code>TYPE</code>. <code>EQ</code> is the default condition and can be omitted.</p> </li> <li> <p> <code>IN</code>: When you specify <code>IN</code> for the condition, you can specify a list of one or more values. <code>IN</code> is supported for <code>STATUS</code> and <code>TYPE</code>. An operation must match one of the specified values to be returned in the response.</p> </li> <li> <p> <code>BETWEEN</code>: Specify a start date and an end date in Unix date/time format and Coordinated Universal Time (UTC). The start date must be the first value. <code>BETWEEN</code> is supported for <code>UPDATE_DATE</code>. </p> </li> </ul>',
        }),
      ]),
    ),
  },
  {
    ref: 'OperationFilter',
    description: 'A complex type that lets you select the operations that you want to list.',
  },
)

export type OperationFilter = Static<typeof OperationFilterSchema>

export const OperationFiltersSchema = Type.Array(OperationFilterSchema, { ref: 'OperationFilters' })

export type OperationFilters = Static<typeof OperationFiltersSchema>

export const ListOperationsRequestSchema = Type.Object(
  {
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            "<p>For the first <code>ListOperations</code> request, omit this value.</p> <p>If the response contains <code>NextToken</code>, submit another <code>ListOperations</code> request to get the next group of results. Specify the value of <code>NextToken</code> from the previous response in the next request.</p> <note> <p>Cloud Map gets <code>MaxResults</code> operations and then filters them based on the specified criteria. It's possible that no operations in the first <code>MaxResults</code> operations matched the specified criteria but that subsequent groups of <code>MaxResults</code> operations do contain operations that match the criteria.</p> </note>",
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({
          description:
            "The maximum number of items that you want Cloud Map to return in the response to a <code>ListOperations</code> request. If you don't specify a value for <code>MaxResults</code>, Cloud Map returns up to 100 operations.",
        }),
      ]),
    ),
    Filters: Type.Optional(
      Type.Intersect([
        OperationFiltersSchema,
        Type.Any({
          description:
            '<p>A complex type that contains specifications for the operations that you want to list, for example, operations that you started between a specified start date and end date.</p> <p>If you specify more than one filter, an operation must match all filters to be returned by <code>ListOperations</code>.</p>',
        }),
      ]),
    ),
  },
  { ref: 'ListOperationsRequest' },
)

export type ListOperationsRequest = Static<typeof ListOperationsRequestSchema>

export const ServiceSummarySchema = Type.Object(
  {
    Id: Type.Optional(
      Type.Intersect([
        ResourceIdSchema,
        Type.Any({
          description: 'The ID that Cloud Map assigned to the service when you created it.',
        }),
      ]),
    ),
    Arn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) that Cloud Map assigns to the service when you create it.',
        }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([ServiceNameSchema, Type.Any({ description: 'The name of the service.' })]),
    ),
    Type: Type.Optional(
      Type.Intersect([
        ServiceTypeSchema,
        Type.Any({
          description:
            '<p>Describes the systems that can be used to discover the service instances.</p> <dl> <dt>DNS_HTTP</dt> <dd> <p>The service instances can be discovered using either DNS queries or the <code>DiscoverInstances</code> API operation.</p> </dd> <dt>HTTP</dt> <dd> <p>The service instances can only be discovered using the <code>DiscoverInstances</code> API operation.</p> </dd> <dt>DNS</dt> <dd> <p>Reserved.</p> </dd> </dl>',
        }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        ResourceDescriptionSchema,
        Type.Any({ description: 'The description that you specify when you create the service.' }),
      ]),
    ),
    InstanceCount: Type.Optional(
      Type.Intersect([
        ResourceCountSchema,
        Type.Any({
          description:
            "The number of instances that are currently associated with the service. Instances that were previously associated with the service but that are deleted aren't included in the count. The count might not reflect pending registrations and deregistrations.",
        }),
      ]),
    ),
    DnsConfig: Type.Optional(
      Type.Intersect([
        DnsConfigSchema,
        Type.Any({
          description:
            'Information about the Route 53 DNS records that you want Cloud Map to create when you register an instance.',
        }),
      ]),
    ),
    HealthCheckConfig: Type.Optional(
      Type.Intersect([
        HealthCheckConfigSchema,
        Type.Any({
          description:
            ' <i>Public DNS and HTTP namespaces only.</i> Settings for an optional health check. If you specify settings for a health check, Cloud Map associates the health check with the records that you specify in <code>DnsConfig</code>.',
        }),
      ]),
    ),
    HealthCheckCustomConfig: Type.Optional(
      Type.Intersect([
        HealthCheckCustomConfigSchema,
        Type.Any({
          description:
            "<p>Information about an optional custom health check. A custom health check, which requires that you use a third-party health checker to evaluate the health of your resources, is useful in the following circumstances:</p> <ul> <li> <p>You can't use a health check that's defined by <code>HealthCheckConfig</code> because the resource isn't available over the internet. For example, you can use a custom health check when the instance is in an Amazon VPC. (To check the health of resources in a VPC, the health checker must also be in the VPC.)</p> </li> <li> <p>You want to use a third-party health checker regardless of where your resources are located.</p> </li> </ul> <important> <p>If you specify a health check configuration, you can specify either <code>HealthCheckCustomConfig</code> or <code>HealthCheckConfig</code> but not both.</p> </important>",
        }),
      ]),
    ),
    CreateDate: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The date and time that the service was created.' }),
      ]),
    ),
  },
  {
    ref: 'ServiceSummary',
    description: 'A complex type that contains information about a specified service.',
  },
)

export type ServiceSummary = Static<typeof ServiceSummarySchema>

export const ServiceSummariesListSchema = Type.Array(ServiceSummarySchema, {
  ref: 'ServiceSummariesList',
})

export type ServiceSummariesList = Static<typeof ServiceSummariesListSchema>

export const ListServicesResponseSchema = Type.Object(
  {
    Services: Type.Optional(
      Type.Intersect([
        ServiceSummariesListSchema,
        Type.Any({
          description:
            'An array that contains one <code>ServiceSummary</code> object for each service that matches the specified filter criteria.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            "<p>If the response contains <code>NextToken</code>, submit another <code>ListServices</code> request to get the next group of results. Specify the value of <code>NextToken</code> from the previous response in the next request.</p> <note> <p>Cloud Map gets <code>MaxResults</code> services and then filters them based on the specified criteria. It's possible that no services in the first <code>MaxResults</code> services matched the specified criteria but that subsequent groups of <code>MaxResults</code> services do contain services that match the criteria.</p> </note>",
        }),
      ]),
    ),
  },
  {
    ref: 'ListServicesResponse',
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
  },
)

export type ListServicesResponse = Static<typeof ListServicesResponseSchema>

export const ServiceFilterNameSchema = Type.Literal('NAMESPACE_ID', { ref: 'ServiceFilterName' })

export type ServiceFilterName = Static<typeof ServiceFilterNameSchema>

export const ServiceFilterSchema = Type.Object(
  {
    Name: Type.Intersect([
      ServiceFilterNameSchema,
      Type.Any({ description: 'Specify <code>NAMESPACE_ID</code>.' }),
    ]),
    Values: Type.Intersect([
      FilterValuesSchema,
      Type.Any({
        description:
          'The values that are applicable to the value that you specify for <code>Condition</code> to filter the list of services.',
      }),
    ]),
    Condition: Type.Optional(
      Type.Intersect([
        FilterConditionSchema,
        Type.Any({
          description:
            '<p>The operator that you want to use to determine whether a service is returned by <code>ListServices</code>. Valid values for <code>Condition</code> include the following:</p> <ul> <li> <p> <code>EQ</code>: When you specify <code>EQ</code>, specify one namespace ID for <code>Values</code>. <code>EQ</code> is the default condition and can be omitted.</p> </li> </ul>',
        }),
      ]),
    ),
  },
  {
    ref: 'ServiceFilter',
    description:
      'A complex type that lets you specify the namespaces that you want to list services for.',
  },
)

export type ServiceFilter = Static<typeof ServiceFilterSchema>

export const ServiceFiltersSchema = Type.Array(ServiceFilterSchema, { ref: 'ServiceFilters' })

export type ServiceFilters = Static<typeof ServiceFiltersSchema>

export const ListServicesRequestSchema = Type.Object(
  {
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            "<p>For the first <code>ListServices</code> request, omit this value.</p> <p>If the response contains <code>NextToken</code>, submit another <code>ListServices</code> request to get the next group of results. Specify the value of <code>NextToken</code> from the previous response in the next request.</p> <note> <p>Cloud Map gets <code>MaxResults</code> services and then filters them based on the specified criteria. It's possible that no services in the first <code>MaxResults</code> services matched the specified criteria but that subsequent groups of <code>MaxResults</code> services do contain services that match the criteria.</p> </note>",
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({
          description:
            "The maximum number of services that you want Cloud Map to return in the response to a <code>ListServices</code> request. If you don't specify a value for <code>MaxResults</code>, Cloud Map returns up to 100 services.",
        }),
      ]),
    ),
    Filters: Type.Optional(
      Type.Intersect([
        ServiceFiltersSchema,
        Type.Any({
          description:
            '<p>A complex type that contains specifications for the namespaces that you want to list services for. </p> <p>If you specify more than one filter, an operation must match all filters to be returned by <code>ListServices</code>.</p>',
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
        Type.Any({ description: 'The tags that are assigned to the resource.' }),
      ]),
    ),
  },
  {
    ref: 'ListTagsForResourceResponse',
    examples: [
      {
        Tags: [
          { Key: 'Project', Value: 'Zeta' },
          { Key: 'Department', Value: 'Engineering' },
        ],
      },
    ],
  },
)

export type ListTagsForResourceResponse = Static<typeof ListTagsForResourceResponseSchema>

export const AmazonResourceNameSchema = Type.String({
  ref: 'AmazonResourceName',
  minLength: 1,
  maxLength: 1011,
})

export type AmazonResourceName = Static<typeof AmazonResourceNameSchema>

export const ListTagsForResourceRequestSchema = Type.Object(
  {
    ResourceARN: Type.Intersect([
      AmazonResourceNameSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the resource that you want to retrieve tags for.',
      }),
    ]),
  },
  { ref: 'ListTagsForResourceRequest' },
)

export type ListTagsForResourceRequest = Static<typeof ListTagsForResourceRequestSchema>

export const ResourceNotFoundExceptionSchema = Type.Any({ ref: 'ResourceNotFoundException' })

export type ResourceNotFoundException = Static<typeof ResourceNotFoundExceptionSchema>

export const RegisterInstanceResponseSchema = Type.Object(
  {
    OperationId: Type.Optional(
      Type.Intersect([
        OperationIdSchema,
        Type.Any({
          description:
            'A value that you can use to determine whether the request completed successfully. To get the status of the operation, see <a href="https://docs.aws.amazon.com/cloud-map/latest/api/API_GetOperation.html">GetOperation</a>.',
        }),
      ]),
    ),
  },
  {
    ref: 'RegisterInstanceResponse',
    examples: [{ OperationId: '4yejorelbukcjzpnr6tlmrghsjwpngf4-k95yg2u7' }],
  },
)

export type RegisterInstanceResponse = Static<typeof RegisterInstanceResponseSchema>

export const InstanceIdSchema = Type.String({
  ref: 'InstanceId',
  pattern: '^[0-9a-zA-Z_/:.@-]+$',
  maxLength: 64,
})

export type InstanceId = Static<typeof InstanceIdSchema>

export const RegisterInstanceRequestSchema = Type.Object(
  {
    ServiceId: Type.Intersect([
      ResourceIdSchema,
      Type.Any({
        description: 'The ID of the service that you want to use for settings for the instance.',
      }),
    ]),
    InstanceId: Type.Intersect([
      InstanceIdSchema,
      Type.Any({
        description:
          "<p>An identifier that you want to associate with the instance. Note the following:</p> <ul> <li> <p>If the service that's specified by <code>ServiceId</code> includes settings for an <code>SRV</code> record, the value of <code>InstanceId</code> is automatically included as part of the value for the <code>SRV</code> record. For more information, see <a href=\"https://docs.aws.amazon.com/cloud-map/latest/api/API_DnsRecord.html#cloudmap-Type-DnsRecord-Type\">DnsRecord &gt; Type</a>.</p> </li> <li> <p>You can use this value to update an existing instance.</p> </li> <li> <p>To register a new instance, you must specify a value that's unique among instances that you register by using the same service. </p> </li> <li> <p>If you specify an existing <code>InstanceId</code> and <code>ServiceId</code>, Cloud Map updates the existing DNS records, if any. If there's also an existing health check, Cloud Map deletes the old health check and creates a new one. </p> <note> <p>The health check isn't deleted immediately, so it will still appear for a while if you submit a <code>ListHealthChecks</code> request, for example.</p> </note> </li> </ul> <note> <p>Do not include sensitive information in <code>InstanceId</code> if the namespace is discoverable by public DNS queries and any <code>Type</code> member of <code>DnsRecord</code> for the service contains <code>SRV</code> because the <code>InstanceId</code> is discoverable by public DNS queries.</p> </note>",
      }),
    ]),
    CreatorRequestId: Type.Optional(
      Type.Intersect([
        ResourceIdSchema,
        Type.Any({
          description:
            "A unique string that identifies the request and that allows failed <code>RegisterInstance</code> requests to be retried without the risk of executing the operation twice. You must use a unique <code>CreatorRequestId</code> string every time you submit a <code>RegisterInstance</code> request if you're registering additional instances for the same namespace and service. <code>CreatorRequestId</code> can be any unique string (for example, a date/time stamp).",
        }),
      ]),
    ),
    Attributes: Type.Intersect([
      AttributesSchema,
      Type.Any({
        description:
          "<p>A string map that contains the following information for the service that you specify in <code>ServiceId</code>:</p> <ul> <li> <p>The attributes that apply to the records that are defined in the service. </p> </li> <li> <p>For each attribute, the applicable value.</p> </li> </ul> <note> <p>Do not include sensitive information in the attributes if the namespace is discoverable by public DNS queries.</p> </note> <p>Supported attribute keys include the following:</p> <dl> <dt>AWS_ALIAS_DNS_NAME</dt> <dd> <p>If you want Cloud Map to create an Amazon Route 53 alias record that routes traffic to an Elastic Load Balancing load balancer, specify the DNS name that's associated with the load balancer. For information about how to get the DNS name, see \"DNSName\" in the topic <a href=\"https://docs.aws.amazon.com/Route53/latest/APIReference/API_AliasTarget.html\">AliasTarget</a> in the <i>Route 53 API Reference</i>.</p> <p>Note the following:</p> <ul> <li> <p>The configuration for the service that's specified by <code>ServiceId</code> must include settings for an <code>A</code> record, an <code>AAAA</code> record, or both.</p> </li> <li> <p>In the service that's specified by <code>ServiceId</code>, the value of <code>RoutingPolicy</code> must be <code>WEIGHTED</code>.</p> </li> <li> <p>If the service that's specified by <code>ServiceId</code> includes <code>HealthCheckConfig</code> settings, Cloud Map will create the Route 53 health check, but it doesn't associate the health check with the alias record.</p> </li> <li> <p>Auto naming currently doesn't support creating alias records that route traffic to Amazon Web Services resources other than Elastic Load Balancing load balancers.</p> </li> <li> <p>If you specify a value for <code>AWS_ALIAS_DNS_NAME</code>, don't specify values for any of the <code>AWS_INSTANCE</code> attributes.</p> </li> </ul> </dd> <dt>AWS_EC2_INSTANCE_ID</dt> <dd> <p> <i>HTTP namespaces only.</i> The Amazon EC2 instance ID for the instance. If the <code>AWS_EC2_INSTANCE_ID</code> attribute is specified, then the only other attribute that can be specified is <code>AWS_INIT_HEALTH_STATUS</code>. When the <code>AWS_EC2_INSTANCE_ID</code> attribute is specified, then the <code>AWS_INSTANCE_IPV4</code> attribute will be filled out with the primary private IPv4 address.</p> </dd> <dt>AWS_INIT_HEALTH_STATUS</dt> <dd> <p>If the service configuration includes <code>HealthCheckCustomConfig</code>, you can optionally use <code>AWS_INIT_HEALTH_STATUS</code> to specify the initial status of the custom health check, <code>HEALTHY</code> or <code>UNHEALTHY</code>. If you don't specify a value for <code>AWS_INIT_HEALTH_STATUS</code>, the initial status is <code>HEALTHY</code>.</p> </dd> <dt>AWS_INSTANCE_CNAME</dt> <dd> <p>If the service configuration includes a <code>CNAME</code> record, the domain name that you want Route 53 to return in response to DNS queries (for example, <code>example.com</code>).</p> <p>This value is required if the service specified by <code>ServiceId</code> includes settings for an <code>CNAME</code> record.</p> </dd> <dt>AWS_INSTANCE_IPV4</dt> <dd> <p>If the service configuration includes an <code>A</code> record, the IPv4 address that you want Route 53 to return in response to DNS queries (for example, <code>192.0.2.44</code>).</p> <p>This value is required if the service specified by <code>ServiceId</code> includes settings for an <code>A</code> record. If the service includes settings for an <code>SRV</code> record, you must specify a value for <code>AWS_INSTANCE_IPV4</code>, <code>AWS_INSTANCE_IPV6</code>, or both.</p> </dd> <dt>AWS_INSTANCE_IPV6</dt> <dd> <p>If the service configuration includes an <code>AAAA</code> record, the IPv6 address that you want Route 53 to return in response to DNS queries (for example, <code>2001:0db8:85a3:0000:0000:abcd:0001:2345</code>).</p> <p>This value is required if the service specified by <code>ServiceId</code> includes settings for an <code>AAAA</code> record. If the service includes settings for an <code>SRV</code> record, you must specify a value for <code>AWS_INSTANCE_IPV4</code>, <code>AWS_INSTANCE_IPV6</code>, or both.</p> </dd> <dt>AWS_INSTANCE_PORT</dt> <dd> <p>If the service includes an <code>SRV</code> record, the value that you want Route 53 to return for the port.</p> <p>If the service includes <code>HealthCheckConfig</code>, the port on the endpoint that you want Route 53 to send requests to. </p> <p>This value is required if you specified settings for an <code>SRV</code> record or a Route 53 health check when you created the service.</p> </dd> <dt>Custom attributes</dt> <dd> <p>You can add up to 30 custom attributes. For each key-value pair, the maximum length of the attribute name is 255 characters, and the maximum length of the attribute value is 1,024 characters. The total size of all provided attributes (sum of all keys and values) must not exceed 5,000 characters.</p> </dd> </dl>",
      }),
    ]),
  },
  { ref: 'RegisterInstanceRequest' },
)

export type RegisterInstanceRequest = Static<typeof RegisterInstanceRequestSchema>

export const TagResourceResponseSchema = Type.Object(
  {},
  { ref: 'TagResourceResponse', examples: [{}] },
)

export type TagResourceResponse = Static<typeof TagResourceResponseSchema>

export const TagResourceRequestSchema = Type.Object(
  {
    ResourceARN: Type.Intersect([
      AmazonResourceNameSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the resource that you want to retrieve tags for.',
      }),
    ]),
    Tags: Type.Intersect([
      TagListSchema,
      Type.Any({
        description:
          "The tags to add to the specified resource. Specifying the tag key is required. You can set the value of a tag to an empty string, but you can't set the value of a tag to null.",
      }),
    ]),
  },
  { ref: 'TagResourceRequest' },
)

export type TagResourceRequest = Static<typeof TagResourceRequestSchema>

export const UntagResourceResponseSchema = Type.Object(
  {},
  { ref: 'UntagResourceResponse', examples: [{}] },
)

export type UntagResourceResponse = Static<typeof UntagResourceResponseSchema>

export const TagKeyListSchema = Type.Array(TagKeySchema, {
  ref: 'TagKeyList',
  minItems: 0,
  maxItems: 200,
})

export type TagKeyList = Static<typeof TagKeyListSchema>

export const UntagResourceRequestSchema = Type.Object(
  {
    ResourceARN: Type.Intersect([
      AmazonResourceNameSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the resource that you want to retrieve tags for.',
      }),
    ]),
    TagKeys: Type.Intersect([
      TagKeyListSchema,
      Type.Any({ description: 'The tag keys to remove from the specified resource.' }),
    ]),
  },
  { ref: 'UntagResourceRequest' },
)

export type UntagResourceRequest = Static<typeof UntagResourceRequestSchema>

export const UpdateHttpNamespaceResponseSchema = Type.Object(
  {
    OperationId: Type.Optional(
      Type.Intersect([
        OperationIdSchema,
        Type.Any({
          description:
            'A value that you can use to determine whether the request completed successfully. To get the status of the operation, see <a href="https://docs.aws.amazon.com/cloud-map/latest/api/API_GetOperation.html">GetOperation</a>.',
        }),
      ]),
    ),
  },
  { ref: 'UpdateHttpNamespaceResponse' },
)

export type UpdateHttpNamespaceResponse = Static<typeof UpdateHttpNamespaceResponseSchema>

export const HttpNamespaceChangeSchema = Type.Object(
  {
    Description: Type.Intersect([
      ResourceDescriptionSchema,
      Type.Any({ description: 'An updated description for the HTTP namespace.' }),
    ]),
  },
  { ref: 'HttpNamespaceChange', description: 'Updated properties for the HTTP namespace.' },
)

export type HttpNamespaceChange = Static<typeof HttpNamespaceChangeSchema>

export const UpdateHttpNamespaceRequestSchema = Type.Object(
  {
    Id: Type.Intersect([
      ResourceIdSchema,
      Type.Any({ description: 'The ID of the namespace that you want to update.' }),
    ]),
    UpdaterRequestId: Type.Optional(
      Type.Intersect([
        ResourceIdSchema,
        Type.Any({
          description:
            'A unique string that identifies the request and that allows failed <code>UpdateHttpNamespace</code> requests to be retried without the risk of running the operation twice. <code>UpdaterRequestId</code> can be any unique string (for example, a date/timestamp).',
        }),
      ]),
    ),
    Namespace: Type.Intersect([
      HttpNamespaceChangeSchema,
      Type.Any({ description: 'Updated properties for the the HTTP namespace.' }),
    ]),
  },
  { ref: 'UpdateHttpNamespaceRequest' },
)

export type UpdateHttpNamespaceRequest = Static<typeof UpdateHttpNamespaceRequestSchema>

export const CustomHealthStatusSchema = Type.Union(
  [Type.Literal('HEALTHY'), Type.Literal('UNHEALTHY')],
  { ref: 'CustomHealthStatus' },
)

export type CustomHealthStatus = Static<typeof CustomHealthStatusSchema>

export const UpdateInstanceCustomHealthStatusRequestSchema = Type.Object(
  {
    ServiceId: Type.Intersect([
      ResourceIdSchema,
      Type.Any({
        description:
          'The ID of the service that includes the configuration for the custom health check that you want to change the status for.',
      }),
    ]),
    InstanceId: Type.Intersect([
      ResourceIdSchema,
      Type.Any({
        description: 'The ID of the instance that you want to change the health status for.',
      }),
    ]),
    Status: Type.Intersect([
      CustomHealthStatusSchema,
      Type.Any({
        description:
          'The new status of the instance, <code>HEALTHY</code> or <code>UNHEALTHY</code>.',
      }),
    ]),
  },
  { ref: 'UpdateInstanceCustomHealthStatusRequest' },
)

export type UpdateInstanceCustomHealthStatusRequest = Static<
  typeof UpdateInstanceCustomHealthStatusRequestSchema
>

export const CustomHealthNotFoundSchema = Type.Any({ ref: 'CustomHealthNotFound' })

export type CustomHealthNotFound = Static<typeof CustomHealthNotFoundSchema>

export const UpdatePrivateDnsNamespaceResponseSchema = Type.Object(
  {
    OperationId: Type.Optional(
      Type.Intersect([
        OperationIdSchema,
        Type.Any({
          description:
            'A value that you can use to determine whether the request completed successfully. To get the status of the operation, see <a href="https://docs.aws.amazon.com/cloud-map/latest/api/API_GetOperation.html">GetOperation</a>.',
        }),
      ]),
    ),
  },
  { ref: 'UpdatePrivateDnsNamespaceResponse' },
)

export type UpdatePrivateDnsNamespaceResponse = Static<
  typeof UpdatePrivateDnsNamespaceResponseSchema
>

export const SOAChangeSchema = Type.Object(
  {
    TTL: Type.Intersect([
      RecordTTLSchema,
      Type.Any({ description: 'The updated time to live (TTL) for purposes of negative caching.' }),
    ]),
  },
  {
    ref: 'SOAChange',
    description:
      'Updated Start of Authority (SOA) properties for a public or private DNS namespace.',
  },
)

export type SOAChange = Static<typeof SOAChangeSchema>

export const PrivateDnsPropertiesMutableChangeSchema = Type.Object(
  {
    SOA: Type.Intersect([
      SOAChangeSchema,
      Type.Any({
        description:
          'Updated fields for the Start of Authority (SOA) record for the hosted zone for the private DNS namespace.',
      }),
    ]),
  },
  {
    ref: 'PrivateDnsPropertiesMutableChange',
    description: 'Updated DNS properties for the private DNS namespace.',
  },
)

export type PrivateDnsPropertiesMutableChange = Static<
  typeof PrivateDnsPropertiesMutableChangeSchema
>

export const PrivateDnsNamespacePropertiesChangeSchema = Type.Object(
  {
    DnsProperties: Type.Intersect([
      PrivateDnsPropertiesMutableChangeSchema,
      Type.Any({ description: 'Updated DNS properties for the private DNS namespace.' }),
    ]),
  },
  {
    ref: 'PrivateDnsNamespacePropertiesChange',
    description: 'Updated properties for the private DNS namespace.',
  },
)

export type PrivateDnsNamespacePropertiesChange = Static<
  typeof PrivateDnsNamespacePropertiesChangeSchema
>

export const PrivateDnsNamespaceChangeSchema = Type.Object(
  {
    Description: Type.Optional(
      Type.Intersect([
        ResourceDescriptionSchema,
        Type.Any({ description: 'An updated description for the private DNS namespace.' }),
      ]),
    ),
    Properties: Type.Optional(
      Type.Intersect([
        PrivateDnsNamespacePropertiesChangeSchema,
        Type.Any({ description: 'Properties to be updated in the private DNS namespace.' }),
      ]),
    ),
  },
  {
    ref: 'PrivateDnsNamespaceChange',
    description: 'Updated properties for the private DNS namespace.',
  },
)

export type PrivateDnsNamespaceChange = Static<typeof PrivateDnsNamespaceChangeSchema>

export const UpdatePrivateDnsNamespaceRequestSchema = Type.Object(
  {
    Id: Type.Intersect([
      ResourceIdSchema,
      Type.Any({ description: 'The ID of the namespace that you want to update.' }),
    ]),
    UpdaterRequestId: Type.Optional(
      Type.Intersect([
        ResourceIdSchema,
        Type.Any({
          description:
            'A unique string that identifies the request and that allows failed <code>UpdatePrivateDnsNamespace</code> requests to be retried without the risk of running the operation twice. <code>UpdaterRequestId</code> can be any unique string (for example, a date/timestamp).',
        }),
      ]),
    ),
    Namespace: Type.Intersect([
      PrivateDnsNamespaceChangeSchema,
      Type.Any({ description: 'Updated properties for the private DNS namespace.' }),
    ]),
  },
  { ref: 'UpdatePrivateDnsNamespaceRequest' },
)

export type UpdatePrivateDnsNamespaceRequest = Static<typeof UpdatePrivateDnsNamespaceRequestSchema>

export const UpdatePublicDnsNamespaceResponseSchema = Type.Object(
  {
    OperationId: Type.Optional(
      Type.Intersect([
        OperationIdSchema,
        Type.Any({
          description:
            'A value that you can use to determine whether the request completed successfully. To get the status of the operation, see <a href="https://docs.aws.amazon.com/cloud-map/latest/api/API_GetOperation.html">GetOperation</a>.',
        }),
      ]),
    ),
  },
  { ref: 'UpdatePublicDnsNamespaceResponse' },
)

export type UpdatePublicDnsNamespaceResponse = Static<typeof UpdatePublicDnsNamespaceResponseSchema>

export const PublicDnsPropertiesMutableChangeSchema = Type.Object(
  {
    SOA: Type.Intersect([
      SOAChangeSchema,
      Type.Any({
        description:
          'Updated fields for the Start of Authority (SOA) record for the hosted zone for the public DNS namespace.',
      }),
    ]),
  },
  {
    ref: 'PublicDnsPropertiesMutableChange',
    description: 'Updated DNS properties for the public DNS namespace.',
  },
)

export type PublicDnsPropertiesMutableChange = Static<typeof PublicDnsPropertiesMutableChangeSchema>

export const PublicDnsNamespacePropertiesChangeSchema = Type.Object(
  {
    DnsProperties: Type.Intersect([
      PublicDnsPropertiesMutableChangeSchema,
      Type.Any({
        description: 'Updated DNS properties for the hosted zone for the public DNS namespace.',
      }),
    ]),
  },
  {
    ref: 'PublicDnsNamespacePropertiesChange',
    description: 'Updated properties for the public DNS namespace.',
  },
)

export type PublicDnsNamespacePropertiesChange = Static<
  typeof PublicDnsNamespacePropertiesChangeSchema
>

export const PublicDnsNamespaceChangeSchema = Type.Object(
  {
    Description: Type.Optional(
      Type.Intersect([
        ResourceDescriptionSchema,
        Type.Any({ description: 'An updated description for the public DNS namespace.' }),
      ]),
    ),
    Properties: Type.Optional(
      Type.Intersect([
        PublicDnsNamespacePropertiesChangeSchema,
        Type.Any({ description: 'Properties to be updated in the public DNS namespace.' }),
      ]),
    ),
  },
  {
    ref: 'PublicDnsNamespaceChange',
    description: 'Updated properties for the public DNS namespace.',
  },
)

export type PublicDnsNamespaceChange = Static<typeof PublicDnsNamespaceChangeSchema>

export const UpdatePublicDnsNamespaceRequestSchema = Type.Object(
  {
    Id: Type.Intersect([
      ResourceIdSchema,
      Type.Any({ description: 'The ID of the namespace being updated.' }),
    ]),
    UpdaterRequestId: Type.Optional(
      Type.Intersect([
        ResourceIdSchema,
        Type.Any({
          description:
            'A unique string that identifies the request and that allows failed <code>UpdatePublicDnsNamespace</code> requests to be retried without the risk of running the operation twice. <code>UpdaterRequestId</code> can be any unique string (for example, a date/timestamp).',
        }),
      ]),
    ),
    Namespace: Type.Intersect([
      PublicDnsNamespaceChangeSchema,
      Type.Any({ description: 'Updated properties for the public DNS namespace.' }),
    ]),
  },
  { ref: 'UpdatePublicDnsNamespaceRequest' },
)

export type UpdatePublicDnsNamespaceRequest = Static<typeof UpdatePublicDnsNamespaceRequestSchema>

export const UpdateServiceResponseSchema = Type.Object(
  {
    OperationId: Type.Optional(
      Type.Intersect([
        OperationIdSchema,
        Type.Any({
          description:
            'A value that you can use to determine whether the request completed successfully. To get the status of the operation, see <a href="https://docs.aws.amazon.com/cloud-map/latest/api/API_GetOperation.html">GetOperation</a>.',
        }),
      ]),
    ),
  },
  {
    ref: 'UpdateServiceResponse',
    examples: [{ OperationId: 'm35hsdrkxwjffm3xef4bxyy6vc3ewakx-jdn3y5g5' }],
  },
)

export type UpdateServiceResponse = Static<typeof UpdateServiceResponseSchema>

export const DnsConfigChangeSchema = Type.Object(
  {
    DnsRecords: Type.Intersect([
      DnsRecordListSchema,
      Type.Any({
        description:
          'An array that contains one <code>DnsRecord</code> object for each Route 53 record that you want Cloud Map to create when you register an instance.',
      }),
    ]),
  },
  {
    ref: 'DnsConfigChange',
    description:
      'A complex type that contains information about changes to the Route 53 DNS records that Cloud Map creates when you register an instance.',
  },
)

export type DnsConfigChange = Static<typeof DnsConfigChangeSchema>

export const ServiceChangeSchema = Type.Object(
  {
    Description: Type.Optional(
      Type.Intersect([
        ResourceDescriptionSchema,
        Type.Any({ description: 'A description for the service.' }),
      ]),
    ),
    DnsConfig: Type.Optional(
      Type.Intersect([
        DnsConfigChangeSchema,
        Type.Any({
          description:
            'Information about the Route 53 DNS records that you want Cloud Map to create when you register an instance.',
        }),
      ]),
    ),
    HealthCheckConfig: Type.Optional(
      Type.Intersect([
        HealthCheckConfigSchema,
        Type.Any({
          description:
            ' <i>Public DNS and HTTP namespaces only.</i> Settings for an optional health check. If you specify settings for a health check, Cloud Map associates the health check with the records that you specify in <code>DnsConfig</code>.',
        }),
      ]),
    ),
  },
  {
    ref: 'ServiceChange',
    description: 'A complex type that contains changes to an existing service.',
  },
)

export type ServiceChange = Static<typeof ServiceChangeSchema>

export const UpdateServiceRequestSchema = Type.Object(
  {
    Id: Type.Intersect([
      ResourceIdSchema,
      Type.Any({ description: 'The ID of the service that you want to update.' }),
    ]),
    Service: Type.Intersect([
      ServiceChangeSchema,
      Type.Any({ description: 'A complex type that contains the new settings for the service.' }),
    ]),
  },
  { ref: 'UpdateServiceRequest' },
)

export type UpdateServiceRequest = Static<typeof UpdateServiceRequestSchema>

export const AttrKeySchema = Type.String({
  ref: 'AttrKey',
  pattern: '^[a-zA-Z0-9!-~]+$',
  maxLength: 255,
})

export type AttrKey = Static<typeof AttrKeySchema>

export const OperationTargetTypeSchema = Type.Union(
  [Type.Literal('NAMESPACE'), Type.Literal('SERVICE'), Type.Literal('INSTANCE')],
  { ref: 'OperationTargetType' },
)

export type OperationTargetType = Static<typeof OperationTargetTypeSchema>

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
