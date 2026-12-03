import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const OperationIdSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
)

export type OperationId = typeof OperationIdSchema.infer

export const CreateHttpNamespaceResponseSchema = type({
  'OperationId?': type(OperationIdSchema).and(
    type('unknown').describe(
      'A value that you can use to determine whether the request completed successfully. To get the status of the operation, see <a href="https://docs.aws.amazon.com/cloud-map/latest/api/API_GetOperation.html">GetOperation</a>.',
    ),
  ),
})

export type CreateHttpNamespaceResponse = typeof CreateHttpNamespaceResponseSchema.infer

export const NamespaceNameHttpSchema = type('string')
  .and(/^[!-~]{1,1024}$/)
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type NamespaceNameHttp = typeof NamespaceNameHttpSchema.infer

export const ResourceIdSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
)

export type ResourceId = typeof ResourceIdSchema.infer

export const ResourceDescriptionSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
)

export type ResourceDescription = typeof ResourceDescriptionSchema.infer

export const TagKeySchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type TagKey = typeof TagKeySchema.infer

export const TagValueSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type TagValue = typeof TagValueSchema.infer

export const TagSchema = type({
  Key: type(TagKeySchema).and(type('unknown').describe('The key identifier, or name, of the tag.')),
  Value: type(TagValueSchema).and(
    type('unknown').describe(
      "The string value that's associated with the key of the tag. You can set the value of a tag to an empty string, but you can't set the value of a tag to null.",
    ),
  ),
}).describe("A custom key-value pair that's associated with a resource.")

export type Tag = typeof TagSchema.infer

export const TagListSchema = type(type(TagSchema).array()).and(type('0 <= unknown[] <= 200'))

export type TagList = typeof TagListSchema.infer

export const CreateHttpNamespaceRequestSchema = type({
  Name: type(NamespaceNameHttpSchema).and(
    type('unknown').describe('The name that you want to assign to this namespace.'),
  ),
  'CreatorRequestId?': type(ResourceIdSchema).and(
    type('unknown').describe(
      'A unique string that identifies the request and that allows failed <code>CreateHttpNamespace</code> requests to be retried without the risk of running the operation twice. <code>CreatorRequestId</code> can be any unique string (for example, a date/time stamp).',
    ),
  ),
  'Description?': type(ResourceDescriptionSchema).and(
    type('unknown').describe('A description for the namespace.'),
  ),
  'Tags?': type(TagListSchema).and(
    type('unknown').describe(
      'The tags to add to the namespace. Each tag consists of a key and an optional value that you define. Tags keys can be up to 128 characters in length, and tag values can be up to 256 characters in length.',
    ),
  ),
})

export type CreateHttpNamespaceRequest = typeof CreateHttpNamespaceRequestSchema.infer

export const InvalidInputSchema = type('unknown')

export type InvalidInput = typeof InvalidInputSchema.infer

export const NamespaceAlreadyExistsSchema = type('unknown')

export type NamespaceAlreadyExists = typeof NamespaceAlreadyExistsSchema.infer

export const ResourceLimitExceededSchema = type('unknown')

export type ResourceLimitExceeded = typeof ResourceLimitExceededSchema.infer

export const DuplicateRequestSchema = type('unknown')

export type DuplicateRequest = typeof DuplicateRequestSchema.infer

export const TooManyTagsExceptionSchema = type('unknown')

export type TooManyTagsException = typeof TooManyTagsExceptionSchema.infer

export const CreatePrivateDnsNamespaceResponseSchema = type({
  'OperationId?': type(OperationIdSchema).and(
    type('unknown').describe(
      'A value that you can use to determine whether the request completed successfully. To get the status of the operation, see <a href="https://docs.aws.amazon.com/cloud-map/latest/api/API_GetOperation.html">GetOperation</a>.',
    ),
  ),
})

export type CreatePrivateDnsNamespaceResponse = typeof CreatePrivateDnsNamespaceResponseSchema.infer

export const NamespaceNamePrivateSchema = type('string')
  .and(/^[!-~]{1,253}$/)
  .narrow((data, ctx) => [...data].length <= 253 || ctx.mustBe('at most 253 characters'))

export type NamespaceNamePrivate = typeof NamespaceNamePrivateSchema.infer

export const RecordTTLSchema = type('number.integer >= 0 & number.integer <= 2147483647')

export type RecordTTL = typeof RecordTTLSchema.infer

export const SOASchema = type({
  TTL: type(RecordTTLSchema).and(
    type('unknown').describe('The time to live (TTL) for purposes of negative caching.'),
  ),
}).describe('Start of Authority (SOA) properties for a public or private DNS namespace.')

export type SOA = typeof SOASchema.infer

export const PrivateDnsPropertiesMutableSchema = type({
  SOA: type(SOASchema).and(
    type('unknown').describe(
      'Fields for the Start of Authority (SOA) record for the hosted zone for the private DNS namespace.',
    ),
  ),
}).describe('DNS properties for the private DNS namespace.')

export type PrivateDnsPropertiesMutable = typeof PrivateDnsPropertiesMutableSchema.infer

export const PrivateDnsNamespacePropertiesSchema = type({
  DnsProperties: type(PrivateDnsPropertiesMutableSchema).and(
    type('unknown').describe('DNS properties for the private DNS namespace.'),
  ),
}).describe('DNS properties for the private DNS namespace.')

export type PrivateDnsNamespaceProperties = typeof PrivateDnsNamespacePropertiesSchema.infer

export const CreatePrivateDnsNamespaceRequestSchema = type({
  Name: type(NamespaceNamePrivateSchema).and(
    type('unknown').describe(
      'The name that you want to assign to this namespace. When you create a private DNS namespace, Cloud Map automatically creates an Amazon Route 53 private hosted zone that has the same name as the namespace.',
    ),
  ),
  'CreatorRequestId?': type(ResourceIdSchema).and(
    type('unknown').describe(
      'A unique string that identifies the request and that allows failed <code>CreatePrivateDnsNamespace</code> requests to be retried without the risk of running the operation twice. <code>CreatorRequestId</code> can be any unique string (for example, a date/timestamp).',
    ),
  ),
  'Description?': type(ResourceDescriptionSchema).and(
    type('unknown').describe('A description for the namespace.'),
  ),
  Vpc: type(ResourceIdSchema).and(
    type('unknown').describe(
      'The ID of the Amazon VPC that you want to associate the namespace with.',
    ),
  ),
  'Tags?': type(TagListSchema).and(
    type('unknown').describe(
      'The tags to add to the namespace. Each tag consists of a key and an optional value that you define. Tags keys can be up to 128 characters in length, and tag values can be up to 256 characters in length.',
    ),
  ),
  'Properties?': type(PrivateDnsNamespacePropertiesSchema).and(
    type('unknown').describe('Properties for the private DNS namespace.'),
  ),
})

export type CreatePrivateDnsNamespaceRequest = typeof CreatePrivateDnsNamespaceRequestSchema.infer

export const CreatePublicDnsNamespaceResponseSchema = type({
  'OperationId?': type(OperationIdSchema).and(
    type('unknown').describe(
      'A value that you can use to determine whether the request completed successfully. To get the status of the operation, see <a href="https://docs.aws.amazon.com/cloud-map/latest/api/API_GetOperation.html">GetOperation</a>.',
    ),
  ),
})

export type CreatePublicDnsNamespaceResponse = typeof CreatePublicDnsNamespaceResponseSchema.infer

export const NamespaceNamePublicSchema = type('string')
  .and(
    /^([a-zA-Z0-9]([a-zA-Z0-9\-]{0,61}[a-zA-Z0-9])?\.)+[a-zA-Z0-9]([a-zA-Z0-9\-]{0,61}[a-zA-Z0-9])?$/,
  )
  .narrow((data, ctx) => [...data].length <= 253 || ctx.mustBe('at most 253 characters'))

export type NamespaceNamePublic = typeof NamespaceNamePublicSchema.infer

export const PublicDnsPropertiesMutableSchema = type({
  SOA: type(SOASchema).and(
    type('unknown').describe(
      'Start of Authority (SOA) record for the hosted zone for the public DNS namespace.',
    ),
  ),
}).describe('DNS properties for the public DNS namespace.')

export type PublicDnsPropertiesMutable = typeof PublicDnsPropertiesMutableSchema.infer

export const PublicDnsNamespacePropertiesSchema = type({
  DnsProperties: type(PublicDnsPropertiesMutableSchema).and(
    type('unknown').describe('DNS properties for the public DNS namespace.'),
  ),
}).describe('DNS properties for the public DNS namespace.')

export type PublicDnsNamespaceProperties = typeof PublicDnsNamespacePropertiesSchema.infer

export const CreatePublicDnsNamespaceRequestSchema = type({
  Name: type(NamespaceNamePublicSchema).and(
    type('unknown').describe(
      '<p>The name that you want to assign to this namespace.</p> <note> <p>Do not include sensitive information in the name. The name is publicly available using DNS queries.</p> </note>',
    ),
  ),
  'CreatorRequestId?': type(ResourceIdSchema).and(
    type('unknown').describe(
      'A unique string that identifies the request and that allows failed <code>CreatePublicDnsNamespace</code> requests to be retried without the risk of running the operation twice. <code>CreatorRequestId</code> can be any unique string (for example, a date/timestamp).',
    ),
  ),
  'Description?': type(ResourceDescriptionSchema).and(
    type('unknown').describe('A description for the namespace.'),
  ),
  'Tags?': type(TagListSchema).and(
    type('unknown').describe(
      'The tags to add to the namespace. Each tag consists of a key and an optional value that you define. Tags keys can be up to 128 characters in length, and tag values can be up to 256 characters in length.',
    ),
  ),
  'Properties?': type(PublicDnsNamespacePropertiesSchema).and(
    type('unknown').describe('Properties for the public DNS namespace.'),
  ),
})

export type CreatePublicDnsNamespaceRequest = typeof CreatePublicDnsNamespaceRequestSchema.infer

export const ArnSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
)

export type Arn = typeof ArnSchema.infer

export const ServiceNameSchema = type('string').and(
  /((?=^.{1,127}$)^([a-zA-Z0-9_][a-zA-Z0-9-_]{0,61}[a-zA-Z0-9_]|[a-zA-Z0-9])(\.([a-zA-Z0-9_][a-zA-Z0-9-_]{0,61}[a-zA-Z0-9_]|[a-zA-Z0-9]))*$)|(^\.$)/,
)

export type ServiceName = typeof ServiceNameSchema.infer

export const ResourceCountSchema = type('number.integer')

export type ResourceCount = typeof ResourceCountSchema.infer

export const RoutingPolicySchema = type("'MULTIVALUE' | 'WEIGHTED'")

export type RoutingPolicy = typeof RoutingPolicySchema.infer

export const RecordTypeSchema = type("'SRV' | 'A' | 'AAAA' | 'CNAME'")

export type RecordType = typeof RecordTypeSchema.infer

export const DnsRecordSchema = type({
  Type: type(RecordTypeSchema).and(
    type('unknown').describe(
      '<p>The type of the resource, which indicates the type of value that Route 53 returns in response to DNS queries. You can specify values for <code>Type</code> in the following combinations:</p> <ul> <li> <p> <b> <code>A</code> </b> </p> </li> <li> <p> <b> <code>AAAA</code> </b> </p> </li> <li> <p> <b> <code>A</code> </b> and <b> <code>AAAA</code> </b> </p> </li> <li> <p> <b> <code>SRV</code> </b> </p> </li> <li> <p> <b> <code>CNAME</code> </b> </p> </li> </ul> <p>If you want Cloud Map to create a Route 53 alias record when you register an instance, specify <code>A</code> or <code>AAAA</code> for <code>Type</code>.</p> <p>You specify other settings, such as the IP address for <code>A</code> and <code>AAAA</code> records, when you register an instance. For more information, see <a href="https://docs.aws.amazon.com/cloud-map/latest/api/API_RegisterInstance.html">RegisterInstance</a>.</p> <p>The following values are supported:</p> <dl> <dt>A</dt> <dd> <p>Route 53 returns the IP address of the resource in IPv4 format, such as 192.0.2.44.</p> </dd> <dt>AAAA</dt> <dd> <p>Route 53 returns the IP address of the resource in IPv6 format, such as 2001:0db8:85a3:0000:0000:abcd:0001:2345.</p> </dd> <dt>CNAME</dt> <dd> <p>Route 53 returns the domain name of the resource, such as www.example.com. Note the following:</p> <ul> <li> <p>You specify the domain name that you want to route traffic to when you register an instance. For more information, see <a href="https://docs.aws.amazon.com/cloud-map/latest/api/API_RegisterInstance.html#cloudmap-RegisterInstance-request-Attributes">Attributes</a> in the topic <a href="https://docs.aws.amazon.com/cloud-map/latest/api/API_RegisterInstance.html">RegisterInstance</a>.</p> </li> <li> <p>You must specify <code>WEIGHTED</code> for the value of <code>RoutingPolicy</code>.</p> </li> <li> <p>You can\'t specify both <code>CNAME</code> for <code>Type</code> and settings for <code>HealthCheckConfig</code>. If you do, the request will fail with an <code>InvalidInput</code> error.</p> </li> </ul> </dd> <dt>SRV</dt> <dd> <p>Route 53 returns the value for an <code>SRV</code> record. The value for an <code>SRV</code> record uses the following values:</p> <p> <code>priority weight port service-hostname</code> </p> <p>Note the following about the values:</p> <ul> <li> <p>The values of <code>priority</code> and <code>weight</code> are both set to <code>1</code> and can\'t be changed. </p> </li> <li> <p>The value of <code>port</code> comes from the value that you specify for the <code>AWS_INSTANCE_PORT</code> attribute when you submit a <a href="https://docs.aws.amazon.com/cloud-map/latest/api/API_RegisterInstance.html">RegisterInstance</a> request.</p> </li> <li> <p>The value of <code>service-hostname</code> is a concatenation of the following values:</p> <ul> <li> <p>The value that you specify for <code>InstanceId</code> when you register an instance.</p> </li> <li> <p>The name of the service.</p> </li> <li> <p>The name of the namespace. </p> </li> </ul> <p>For example, if the value of <code>InstanceId</code> is <code>test</code>, the name of the service is <code>backend</code>, and the name of the namespace is <code>example.com</code>, the value of <code>service-hostname</code> is the following:</p> <p> <code>test.backend.example.com</code> </p> </li> </ul> <p>If you specify settings for an <code>SRV</code> record, note the following:</p> <ul> <li> <p>If you specify values for <code>AWS_INSTANCE_IPV4</code>, <code>AWS_INSTANCE_IPV6</code>, or both in the <code>RegisterInstance</code> request, Cloud Map automatically creates <code>A</code> and/or <code>AAAA</code> records that have the same name as the value of <code>service-hostname</code> in the <code>SRV</code> record. You can ignore these records.</p> </li> <li> <p>If you\'re using a system that requires a specific <code>SRV</code> format, such as HAProxy, see the <a href="https://docs.aws.amazon.com/cloud-map/latest/api/API_CreateService.html#cloudmap-CreateService-request-Name">Name</a> element in the documentation about <code>CreateService</code> for information about how to specify the correct name format.</p> </li> </ul> </dd> </dl>',
    ),
  ),
  TTL: type(RecordTTLSchema).and(
    type('unknown').describe(
      '<p>The amount of time, in seconds, that you want DNS resolvers to cache the settings for this record.</p> <note> <p>Alias records don\'t include a TTL because Route 53 uses the TTL for the Amazon Web Services resource that an alias record routes traffic to. If you include the <code>AWS_ALIAS_DNS_NAME</code> attribute when you submit a <a href="https://docs.aws.amazon.com/cloud-map/latest/api/API_RegisterInstance.html">RegisterInstance</a> request, the <code>TTL</code> value is ignored. Always specify a TTL for the service; you can use a service to register instances that create either alias or non-alias records.</p> </note>',
    ),
  ),
}).describe(
  'A complex type that contains information about the Route 53 DNS records that you want Cloud Map to create when you register an instance.',
)

export type DnsRecord = typeof DnsRecordSchema.infer

export const DnsRecordListSchema = type(DnsRecordSchema).array()

export type DnsRecordList = typeof DnsRecordListSchema.infer

export const DnsConfigSchema = type({
  'NamespaceId?': type(ResourceIdSchema).and(
    type('unknown').describe(
      '<p> <i>Use NamespaceId in <a href="https://docs.aws.amazon.com/cloud-map/latest/api/API_Service.html">Service</a> instead.</i> </p> <p>The ID of the namespace to use for DNS configuration.</p>Top level attribute in request should be used to reference namespace-id',
    ),
  ),
  'RoutingPolicy?': type(RoutingPolicySchema).and(
    type('unknown').describe(
      '<p>The routing policy that you want to apply to all Route 53 DNS records that Cloud Map creates when you register an instance and specify this service.</p> <note> <p>If you want to use this service to register instances that create alias records, specify <code>WEIGHTED</code> for the routing policy.</p> </note> <p>You can specify the following values:</p> <dl> <dt>MULTIVALUE</dt> <dd> <p>If you define a health check for the service and the health check is healthy, Route 53 returns the applicable value for up to eight instances.</p> <p>For example, suppose that the service includes configurations for one <code>A</code> record and a health check. You use the service to register 10 instances. Route 53 responds to DNS queries with IP addresses for up to eight healthy instances. If fewer than eight instances are healthy, Route 53 responds to every DNS query with the IP addresses for all of the healthy instances.</p> <p>If you don\'t define a health check for the service, Route 53 assumes that all instances are healthy and returns the values for up to eight instances.</p> <p>For more information about the multivalue routing policy, see <a href="https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/routing-policy.html#routing-policy-multivalue">Multivalue Answer Routing</a> in the <i>Route 53 Developer Guide</i>.</p> </dd> <dt>WEIGHTED</dt> <dd> <p>Route 53 returns the applicable value from one randomly selected instance from among the instances that you registered using the same service. Currently, all records have the same weight, so you can\'t route more or less traffic to any instances.</p> <p>For example, suppose that the service includes configurations for one <code>A</code> record and a health check. You use the service to register 10 instances. Route 53 responds to DNS queries with the IP address for one randomly selected instance from among the healthy instances. If no instances are healthy, Route 53 responds to DNS queries as if all of the instances were healthy.</p> <p>If you don\'t define a health check for the service, Route 53 assumes that all instances are healthy and returns the applicable value for one randomly selected instance.</p> <p>For more information about the weighted routing policy, see <a href="https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/routing-policy.html#routing-policy-weighted">Weighted Routing</a> in the <i>Route 53 Developer Guide</i>.</p> </dd> </dl>',
    ),
  ),
  DnsRecords: type(DnsRecordListSchema).and(
    type('unknown').describe(
      'An array that contains one <code>DnsRecord</code> object for each Route 53 DNS record that you want Cloud Map to create when you register an instance.',
    ),
  ),
}).describe(
  '<p>A complex type that contains information about the Amazon Route 53 DNS records that you want Cloud Map to create when you register an instance.</p> <important> <p>The record types of a service can only be changed by deleting the service and recreating it with a new <code>Dnsconfig</code>.</p> </important>',
)

export type DnsConfig = typeof DnsConfigSchema.infer

export const ServiceTypeSchema = type("'HTTP' | 'DNS_HTTP' | 'DNS'")

export type ServiceType = typeof ServiceTypeSchema.infer

export const HealthCheckTypeSchema = type("'HTTP' | 'HTTPS' | 'TCP'")

export type HealthCheckType = typeof HealthCheckTypeSchema.infer

export const ResourcePathSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
)

export type ResourcePath = typeof ResourcePathSchema.infer

export const FailureThresholdSchema = type('number.integer >= 1 & number.integer <= 10')

export type FailureThreshold = typeof FailureThresholdSchema.infer

export const HealthCheckConfigSchema = type({
  Type: type(HealthCheckTypeSchema).and(
    type('unknown').describe(
      '<p>The type of health check that you want to create, which indicates how Route 53 determines whether an endpoint is healthy.</p> <important> <p>You can\'t change the value of <code>Type</code> after you create a health check.</p> </important> <p>You can create the following types of health checks:</p> <ul> <li> <p> <b>HTTP</b>: Route 53 tries to establish a TCP connection. If successful, Route 53 submits an HTTP request and waits for an HTTP status code of 200 or greater and less than 400.</p> </li> <li> <p> <b>HTTPS</b>: Route 53 tries to establish a TCP connection. If successful, Route 53 submits an HTTPS request and waits for an HTTP status code of 200 or greater and less than 400.</p> <important> <p>If you specify HTTPS for the value of <code>Type</code>, the endpoint must support TLS v1.0 or later.</p> </important> </li> <li> <p> <b>TCP</b>: Route 53 tries to establish a TCP connection.</p> <p>If you specify <code>TCP</code> for <code>Type</code>, don\'t specify a value for <code>ResourcePath</code>.</p> </li> </ul> <p>For more information, see <a href="https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/dns-failover-determining-health-of-endpoints.html">How Route 53 Determines Whether an Endpoint Is Healthy</a> in the <i>Route 53 Developer Guide</i>.</p>',
    ),
  ),
  'ResourcePath?': type(ResourcePathSchema).and(
    type('unknown').describe(
      "<p>The path that you want Route 53 to request when performing health checks. The path can be any value that your endpoint returns an HTTP status code of a 2xx or 3xx format for when the endpoint is healthy. An example file is <code>/docs/route53-health-check.html</code>. Route 53 automatically adds the DNS name for the service. If you don't specify a value for <code>ResourcePath</code>, the default value is <code>/</code>.</p> <p>If you specify <code>TCP</code> for <code>Type</code>, you must <i>not</i> specify a value for <code>ResourcePath</code>.</p>",
    ),
  ),
  'FailureThreshold?': type(FailureThresholdSchema).and(
    type('unknown').describe(
      'The number of consecutive health checks that an endpoint must pass or fail for Route 53 to change the current status of the endpoint from unhealthy to healthy or the other way around. For more information, see <a href="https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/dns-failover-determining-health-of-endpoints.html">How Route 53 Determines Whether an Endpoint Is Healthy</a> in the <i>Route 53 Developer Guide</i>.',
    ),
  ),
}).describe(
  '<p> <i>Public DNS and HTTP namespaces only.</i> A complex type that contains settings for an optional health check. If you specify settings for a health check, Cloud Map associates the health check with the records that you specify in <code>DnsConfig</code>.</p> <important> <p>If you specify a health check configuration, you can specify either <code>HealthCheckCustomConfig</code> or <code>HealthCheckConfig</code> but not both.</p> </important> <p>Health checks are basic Route 53 health checks that monitor an Amazon Web Services endpoint. For information about pricing for health checks, see <a href="http://aws.amazon.com/route53/pricing/">Amazon Route 53 Pricing</a>.</p> <p>Note the following about configuring health checks.</p> <dl> <dt>A and AAAA records</dt> <dd> <p>If <code>DnsConfig</code> includes configurations for both <code>A</code> and <code>AAAA</code> records, Cloud Map creates a health check that uses the IPv4 address to check the health of the resource. If the endpoint tthat\'s specified by the IPv4 address is unhealthy, Route 53 considers both the <code>A</code> and <code>AAAA</code> records to be unhealthy. </p> </dd> <dt>CNAME records</dt> <dd> <p>You can\'t specify settings for <code>HealthCheckConfig</code> when the <code>DNSConfig</code> includes <code>CNAME</code> for the value of <code>Type</code>. If you do, the <code>CreateService</code> request will fail with an <code>InvalidInput</code> error.</p> </dd> <dt>Request interval</dt> <dd> <p>A Route 53 health checker in each health-checking Amazon Web Services Region sends a health check request to an endpoint every 30 seconds. On average, your endpoint receives a health check request about every two seconds. However, health checkers don\'t coordinate with one another. Therefore, you might sometimes see several requests in one second that\'s followed by a few seconds with no health checks at all.</p> </dd> <dt>Health checking regions</dt> <dd> <p>Health checkers perform checks from all Route 53 health-checking Regions. For a list of the current Regions, see <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_HealthCheckConfig.html#Route53-Type-HealthCheckConfig-Regions">Regions</a>.</p> </dd> <dt>Alias records</dt> <dd> <p>When you register an instance, if you include the <code>AWS_ALIAS_DNS_NAME</code> attribute, Cloud Map creates a Route 53 alias record. Note the following:</p> <ul> <li> <p>Route 53 automatically sets <code>EvaluateTargetHealth</code> to true for alias records. When <code>EvaluateTargetHealth</code> is true, the alias record inherits the health of the referenced Amazon Web Services resource. such as an ELB load balancer. For more information, see <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_AliasTarget.html#Route53-Type-AliasTarget-EvaluateTargetHealth">EvaluateTargetHealth</a>.</p> </li> <li> <p>If you include <code>HealthCheckConfig</code> and then use the service to register an instance that creates an alias record, Route 53 doesn\'t create the health check.</p> </li> </ul> </dd> <dt>Charges for health checks</dt> <dd> <p>Health checks are basic Route 53 health checks that monitor an Amazon Web Services endpoint. For information about pricing for health checks, see <a href="http://aws.amazon.com/route53/pricing/">Amazon Route 53 Pricing</a>.</p> </dd> </dl>',
)

export type HealthCheckConfig = typeof HealthCheckConfigSchema.infer

export const HealthCheckCustomConfigSchema = type({
  'FailureThreshold?': type(FailureThresholdSchema).and(
    type('unknown').describe(
      "<important> <p>This parameter is no longer supported and is always set to 1. Cloud Map waits for approximately 30 seconds after receiving an <code>UpdateInstanceCustomHealthStatus</code> request before changing the status of the service instance.</p> </important> <p>The number of 30-second intervals that you want Cloud Map to wait after receiving an <code>UpdateInstanceCustomHealthStatus</code> request before it changes the health status of a service instance.</p> <p>Sending a second or subsequent <code>UpdateInstanceCustomHealthStatus</code> request with the same value before 30 seconds has passed doesn't accelerate the change. Cloud Map still waits <code>30</code> seconds after the first request to make the change.</p>Configurable FailureThreshold of HealthCheckCustomConfig is deprecated.  It will always have value 1.",
    ),
  ),
}).describe(
  "<p>A complex type that contains information about an optional custom health check. A custom health check, which requires that you use a third-party health checker to evaluate the health of your resources, is useful in the following circumstances:</p> <ul> <li> <p>You can't use a health check that's defined by <code>HealthCheckConfig</code> because the resource isn't available over the internet. For example, you can use a custom health check when the instance is in an Amazon VPC. (To check the health of resources in a VPC, the health checker must also be in the VPC.)</p> </li> <li> <p>You want to use a third-party health checker regardless of where your resources are located.</p> </li> </ul> <important> <p>If you specify a health check configuration, you can specify either <code>HealthCheckCustomConfig</code> or <code>HealthCheckConfig</code> but not both.</p> </important> <p>To change the status of a custom health check, submit an <code>UpdateInstanceCustomHealthStatus</code> request. Cloud Map doesn't monitor the status of the resource, it just keeps a record of the status specified in the most recent <code>UpdateInstanceCustomHealthStatus</code> request.</p> <p>Here's how custom health checks work:</p> <ol> <li> <p>You create a service.</p> </li> <li> <p>You register an instance.</p> </li> <li> <p>You configure a third-party health checker to monitor the resource that's associated with the new instance. </p> <note> <p>Cloud Map doesn't check the health of the resource directly. </p> </note> </li> <li> <p>The third-party health-checker determines that the resource is unhealthy and notifies your application.</p> </li> <li> <p>Your application submits an <code>UpdateInstanceCustomHealthStatus</code> request.</p> </li> <li> <p>Cloud Map waits for 30 seconds.</p> </li> <li> <p>If another <code>UpdateInstanceCustomHealthStatus</code> request doesn't arrive during that time to change the status back to healthy, Cloud Map stops routing traffic to the resource.</p> </li> </ol>",
)

export type HealthCheckCustomConfig = typeof HealthCheckCustomConfigSchema.infer

export const TimestampSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type Timestamp = typeof TimestampSchema.infer

export const ServiceSchema = type({
  'Id?': type(ResourceIdSchema).and(
    type('unknown').describe('The ID that Cloud Map assigned to the service when you created it.'),
  ),
  'Arn?': type(ArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) that Cloud Map assigns to the service when you create it.',
    ),
  ),
  'Name?': type(ServiceNameSchema).and(type('unknown').describe('The name of the service.')),
  'NamespaceId?': type(ResourceIdSchema).and(
    type('unknown').describe('The ID of the namespace that was used to create the service.'),
  ),
  'Description?': type(ResourceDescriptionSchema).and(
    type('unknown').describe('The description of the service.'),
  ),
  'InstanceCount?': type(ResourceCountSchema).and(
    type('unknown').describe(
      "The number of instances that are currently associated with the service. Instances that were previously associated with the service but that are deleted aren't included in the count. The count might not reflect pending registrations and deregistrations.",
    ),
  ),
  'DnsConfig?': type(DnsConfigSchema).and(
    type('unknown').describe(
      '<p>A complex type that contains information about the Route 53 DNS records that you want Cloud Map to create when you register an instance.</p> <important> <p>The record types of a service can only be changed by deleting the service and recreating it with a new <code>Dnsconfig</code>.</p> </important>',
    ),
  ),
  'Type?': type(ServiceTypeSchema).and(
    type('unknown').describe(
      '<p>Describes the systems that can be used to discover the service instances.</p> <dl> <dt>DNS_HTTP</dt> <dd> <p>The service instances can be discovered using either DNS queries or the <code>DiscoverInstances</code> API operation.</p> </dd> <dt>HTTP</dt> <dd> <p>The service instances can only be discovered using the <code>DiscoverInstances</code> API operation.</p> </dd> <dt>DNS</dt> <dd> <p>Reserved.</p> </dd> </dl>',
    ),
  ),
  'HealthCheckConfig?': type(HealthCheckConfigSchema).and(
    type('unknown').describe(
      '<p> <i>Public DNS and HTTP namespaces only.</i> A complex type that contains settings for an optional health check. If you specify settings for a health check, Cloud Map associates the health check with the records that you specify in <code>DnsConfig</code>.</p> <p>For information about the charges for health checks, see <a href="http://aws.amazon.com/route53/pricing/">Amazon Route 53 Pricing</a>.</p>',
    ),
  ),
  'HealthCheckCustomConfig?': type(HealthCheckCustomConfigSchema).and(
    type('unknown').describe(
      '<p>A complex type that contains information about an optional custom health check.</p> <important> <p>If you specify a health check configuration, you can specify either <code>HealthCheckCustomConfig</code> or <code>HealthCheckConfig</code> but not both.</p> </important>',
    ),
  ),
  'CreateDate?': type(TimestampSchema).and(
    type('unknown').describe(
      'The date and time that the service was created, in Unix format and Coordinated Universal Time (UTC). The value of <code>CreateDate</code> is accurate to milliseconds. For example, the value <code>1516925490.087</code> represents Friday, January 26, 2018 12:11:30.087 AM.',
    ),
  ),
  'CreatorRequestId?': type(ResourceIdSchema).and(
    type('unknown').describe(
      'A unique string that identifies the request and that allows failed requests to be retried without the risk of running the operation twice. <code>CreatorRequestId</code> can be any unique string (for example, a date/timestamp).',
    ),
  ),
}).describe('A complex type that contains information about the specified service.')

export type Service = typeof ServiceSchema.infer

export const CreateServiceResponseSchema = type({
  'Service?': type(ServiceSchema).and(
    type('unknown').describe('A complex type that contains information about the new service.'),
  ),
})

export type CreateServiceResponse = typeof CreateServiceResponseSchema.infer

export const ServiceTypeOptionSchema = type("'HTTP'")

export type ServiceTypeOption = typeof ServiceTypeOptionSchema.infer

export const CreateServiceRequestSchema = type({
  Name: type(ServiceNameSchema).and(
    type('unknown').describe(
      "<p>The name that you want to assign to the service.</p> <note> <p>Do not include sensitive information in the name if the namespace is discoverable by public DNS queries.</p> </note> <p>If you want Cloud Map to create an <code>SRV</code> record when you register an instance and you're using a system that requires a specific <code>SRV</code> format, such as <a href=\"http://www.haproxy.org/\">HAProxy</a>, specify the following for <code>Name</code>:</p> <ul> <li> <p>Start the name with an underscore (_), such as <code>_exampleservice</code>.</p> </li> <li> <p>End the name with <i>._protocol</i>, such as <code>._tcp</code>.</p> </li> </ul> <p>When you register an instance, Cloud Map creates an <code>SRV</code> record and assigns a name to the record by concatenating the service name and the namespace name (for example,</p> <p> <code>_exampleservice._tcp.example.com</code>).</p> <note> <p>For services that are accessible by DNS queries, you can't create multiple services with names that differ only by case (such as EXAMPLE and example). Otherwise, these services have the same DNS name and can't be distinguished. However, if you use a namespace that's only accessible by API calls, then you can create services that with names that differ only by case.</p> </note>",
    ),
  ),
  'NamespaceId?': type(ResourceIdSchema).and(
    type('unknown').describe(
      'The ID of the namespace that you want to use to create the service. The namespace ID must be specified, but it can be specified either here or in the <code>DnsConfig</code> object.',
    ),
  ),
  'CreatorRequestId?': type(ResourceIdSchema).and(
    type('unknown').describe(
      'A unique string that identifies the request and that allows failed <code>CreateService</code> requests to be retried without the risk of running the operation twice. <code>CreatorRequestId</code> can be any unique string (for example, a date/timestamp).',
    ),
  ),
  'Description?': type(ResourceDescriptionSchema).and(
    type('unknown').describe('A description for the service.'),
  ),
  'DnsConfig?': type(DnsConfigSchema).and(
    type('unknown').describe(
      'A complex type that contains information about the Amazon Route 53 records that you want Cloud Map to create when you register an instance. ',
    ),
  ),
  'HealthCheckConfig?': type(HealthCheckConfigSchema).and(
    type('unknown').describe(
      '<p> <i>Public DNS and HTTP namespaces only.</i> A complex type that contains settings for an optional Route 53 health check. If you specify settings for a health check, Cloud Map associates the health check with all the Route 53 DNS records that you specify in <code>DnsConfig</code>.</p> <important> <p>If you specify a health check configuration, you can specify either <code>HealthCheckCustomConfig</code> or <code>HealthCheckConfig</code> but not both.</p> </important> <p>For information about the charges for health checks, see <a href="http://aws.amazon.com/cloud-map/pricing/">Cloud Map Pricing</a>.</p>',
    ),
  ),
  'HealthCheckCustomConfig?': type(HealthCheckCustomConfigSchema).and(
    type('unknown').describe(
      "<p>A complex type that contains information about an optional custom health check.</p> <important> <p>If you specify a health check configuration, you can specify either <code>HealthCheckCustomConfig</code> or <code>HealthCheckConfig</code> but not both.</p> </important> <p>You can't add, update, or delete a <code>HealthCheckCustomConfig</code> configuration from an existing service.</p>",
    ),
  ),
  'Tags?': type(TagListSchema).and(
    type('unknown').describe(
      'The tags to add to the service. Each tag consists of a key and an optional value that you define. Tags keys can be up to 128 characters in length, and tag values can be up to 256 characters in length.',
    ),
  ),
  'Type?': type(ServiceTypeOptionSchema).and(
    type('unknown').describe(
      'If present, specifies that the service instances are only discoverable using the <code>DiscoverInstances</code> API operation. No DNS records is registered for the service instances. The only valid value is <code>HTTP</code>.',
    ),
  ),
})

export type CreateServiceRequest = typeof CreateServiceRequestSchema.infer

export const NamespaceNotFoundSchema = type('unknown')

export type NamespaceNotFound = typeof NamespaceNotFoundSchema.infer

export const ServiceAlreadyExistsSchema = type('unknown')

export type ServiceAlreadyExists = typeof ServiceAlreadyExistsSchema.infer

export const DeleteNamespaceResponseSchema = type({
  'OperationId?': type(OperationIdSchema).and(
    type('unknown').describe(
      'A value that you can use to determine whether the request completed successfully. To get the status of the operation, see <a href="https://docs.aws.amazon.com/cloud-map/latest/api/API_GetOperation.html">GetOperation</a>.',
    ),
  ),
})

export type DeleteNamespaceResponse = typeof DeleteNamespaceResponseSchema.infer

export const DeleteNamespaceRequestSchema = type({
  Id: type(ResourceIdSchema).and(
    type('unknown').describe('The ID of the namespace that you want to delete.'),
  ),
})

export type DeleteNamespaceRequest = typeof DeleteNamespaceRequestSchema.infer

export const ResourceInUseSchema = type('unknown')

export type ResourceInUse = typeof ResourceInUseSchema.infer

export const DeleteServiceResponseSchema = type({})

export type DeleteServiceResponse = typeof DeleteServiceResponseSchema.infer

export const DeleteServiceRequestSchema = type({
  Id: type(ResourceIdSchema).and(
    type('unknown').describe('The ID of the service that you want to delete.'),
  ),
})

export type DeleteServiceRequest = typeof DeleteServiceRequestSchema.infer

export const ServiceNotFoundSchema = type('unknown')

export type ServiceNotFound = typeof ServiceNotFoundSchema.infer

export const DeregisterInstanceResponseSchema = type({
  'OperationId?': type(OperationIdSchema).and(
    type('unknown').describe(
      'A value that you can use to determine whether the request completed successfully. To get the status of the operation, see <a href="https://docs.aws.amazon.com/cloud-map/latest/api/API_GetOperation.html">GetOperation</a>.',
    ),
  ),
})

export type DeregisterInstanceResponse = typeof DeregisterInstanceResponseSchema.infer

export const DeregisterInstanceRequestSchema = type({
  ServiceId: type(ResourceIdSchema).and(
    type('unknown').describe('The ID of the service that the instance is associated with.'),
  ),
  InstanceId: type(ResourceIdSchema).and(
    type('unknown').describe(
      'The value that you specified for <code>Id</code> in the <a href="https://docs.aws.amazon.com/cloud-map/latest/api/API_RegisterInstance.html">RegisterInstance</a> request.',
    ),
  ),
})

export type DeregisterInstanceRequest = typeof DeregisterInstanceRequestSchema.infer

export const InstanceNotFoundSchema = type('unknown')

export type InstanceNotFound = typeof InstanceNotFoundSchema.infer

export const HealthStatusSchema = type("'HEALTHY' | 'UNHEALTHY' | 'UNKNOWN'")

export type HealthStatus = typeof HealthStatusSchema.infer

export const AttrValueSchema = type('string')
  .and(/^([a-zA-Z0-9!-~][ \ta-zA-Z0-9!-~]*){0,1}[a-zA-Z0-9!-~]{0,1}$/)
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type AttrValue = typeof AttrValueSchema.infer

export const AttributesSchema = type({ '[string]': AttrValueSchema })

export type Attributes = typeof AttributesSchema.infer

export const HttpInstanceSummarySchema = type({
  'InstanceId?': type(ResourceIdSchema).and(
    type('unknown').describe(
      'The ID of an instance that matches the values that you specified in the request.',
    ),
  ),
  'NamespaceName?': type(NamespaceNameHttpSchema).and(
    type('unknown').describe(
      "<p> <code/> <code/> <code/> </p> <p>The <code>HttpName</code> name of the namespace. It's found in the <code>HttpProperties</code> member of the <code>Properties</code> member of the namespace.</p>",
    ),
  ),
  'ServiceName?': type(ServiceNameSchema).and(
    type('unknown').describe(
      'The name of the service that you specified when you registered the instance.',
    ),
  ),
  'HealthStatus?': type(HealthStatusSchema).and(
    type('unknown').describe(
      'If you configured health checking in the service, the current health status of the service instance.',
    ),
  ),
  'Attributes?': type(AttributesSchema).and(
    type('unknown').describe(
      'If you included any attributes when you registered the instance, the values of those attributes.',
    ),
  ),
}).describe(
  'In a response to a <a href="https://docs.aws.amazon.com/cloud-map/latest/api/API_DiscoverInstances.html">DiscoverInstances</a> request, <code>HttpInstanceSummary</code> contains information about one instance that matches the values that you specified in the request.',
)

export type HttpInstanceSummary = typeof HttpInstanceSummarySchema.infer

export const HttpInstanceSummaryListSchema = type(HttpInstanceSummarySchema).array()

export type HttpInstanceSummaryList = typeof HttpInstanceSummaryListSchema.infer

export const DiscoverInstancesResponseSchema = type({
  'Instances?': type(HttpInstanceSummaryListSchema).and(
    type('unknown').describe(
      'A complex type that contains one <code>HttpInstanceSummary</code> for each registered instance.',
    ),
  ),
})

export type DiscoverInstancesResponse = typeof DiscoverInstancesResponseSchema.infer

export const NamespaceNameSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
)

export type NamespaceName = typeof NamespaceNameSchema.infer

export const DiscoverMaxResultsSchema = type('number.integer >= 1 & number.integer <= 1000')

export type DiscoverMaxResults = typeof DiscoverMaxResultsSchema.infer

export const HealthStatusFilterSchema = type(
  "'HEALTHY' | 'UNHEALTHY' | 'ALL' | 'HEALTHY_OR_ELSE_ALL'",
)

export type HealthStatusFilter = typeof HealthStatusFilterSchema.infer

export const DiscoverInstancesRequestSchema = type({
  NamespaceName: type(NamespaceNameSchema).and(
    type('unknown').describe(
      "The <code>HttpName</code> name of the namespace. It's found in the <code>HttpProperties</code> member of the <code>Properties</code> member of the namespace.",
    ),
  ),
  ServiceName: type(ServiceNameSchema).and(
    type('unknown').describe(
      'The name of the service that you specified when you registered the instance.',
    ),
  ),
  'MaxResults?': type(DiscoverMaxResultsSchema).and(
    type('unknown').describe(
      "The maximum number of instances that you want Cloud Map to return in the response to a <code>DiscoverInstances</code> request. If you don't specify a value for <code>MaxResults</code>, Cloud Map returns up to 100 instances.",
    ),
  ),
  'QueryParameters?': type(AttributesSchema).and(
    type('unknown').describe(
      'Filters to scope the results based on custom attributes for the instance (for example, <code>{version=v1, az=1a}</code>). Only instances that match all the specified key-value pairs are returned.',
    ),
  ),
  'OptionalParameters?': type(AttributesSchema).and(
    type('unknown').describe(
      'Opportunistic filters to scope the results based on custom attributes. If there are instances that match both the filters specified in both the <code>QueryParameters</code> parameter and this parameter, all of these instances are returned. Otherwise, the filters are ignored, and only instances that match the filters that are specified in the <code>QueryParameters</code> parameter are returned.',
    ),
  ),
  'HealthStatus?': type(HealthStatusFilterSchema).and(
    type('unknown').describe(
      "<p>The health status of the instances that you want to discover. This parameter is ignored for services that don't have a health check configured, and all instances are returned.</p> <dl> <dt>HEALTHY</dt> <dd> <p>Returns healthy instances.</p> </dd> <dt>UNHEALTHY</dt> <dd> <p>Returns unhealthy instances.</p> </dd> <dt>ALL</dt> <dd> <p>Returns all instances.</p> </dd> <dt>HEALTHY_OR_ELSE_ALL</dt> <dd> <p>Returns healthy instances, unless none are reporting a healthy state. In that case, return all instances. This is also called failing open.</p> </dd> </dl>",
    ),
  ),
})

export type DiscoverInstancesRequest = typeof DiscoverInstancesRequestSchema.infer

export const RequestLimitExceededSchema = type('unknown')

export type RequestLimitExceeded = typeof RequestLimitExceededSchema.infer

export const InstanceSchema = type({
  Id: type(ResourceIdSchema).and(
    type('unknown').describe(
      "<p>An identifier that you want to associate with the instance. Note the following:</p> <ul> <li> <p>If the service that's specified by <code>ServiceId</code> includes settings for an <code>SRV</code> record, the value of <code>InstanceId</code> is automatically included as part of the value for the <code>SRV</code> record. For more information, see <a href=\"https://docs.aws.amazon.com/cloud-map/latest/api/API_DnsRecord.html#cloudmap-Type-DnsRecord-Type\">DnsRecord &gt; Type</a>.</p> </li> <li> <p>You can use this value to update an existing instance.</p> </li> <li> <p>To register a new instance, you must specify a value that's unique among instances that you register by using the same service. </p> </li> <li> <p>If you specify an existing <code>InstanceId</code> and <code>ServiceId</code>, Cloud Map updates the existing DNS records. If there's also an existing health check, Cloud Map deletes the old health check and creates a new one. </p> <note> <p>The health check isn't deleted immediately, so it will still appear for a while if you submit a <code>ListHealthChecks</code> request, for example.</p> </note> </li> </ul>",
    ),
  ),
  'CreatorRequestId?': type(ResourceIdSchema).and(
    type('unknown').describe(
      "A unique string that identifies the request and that allows failed <code>RegisterInstance</code> requests to be retried without the risk of executing the operation twice. You must use a unique <code>CreatorRequestId</code> string every time you submit a <code>RegisterInstance</code> request if you're registering additional instances for the same namespace and service. <code>CreatorRequestId</code> can be any unique string (for example, a date/time stamp).",
    ),
  ),
  'Attributes?': type(AttributesSchema).and(
    type('unknown').describe(
      "<p>A string map that contains the following information for the service that you specify in <code>ServiceId</code>:</p> <ul> <li> <p>The attributes that apply to the records that are defined in the service. </p> </li> <li> <p>For each attribute, the applicable value.</p> </li> </ul> <note> <p>Do not include sensitive information in the attributes if the namespace is discoverable by public DNS queries.</p> </note> <p>Supported attribute keys include the following:</p> <dl> <dt>AWS_ALIAS_DNS_NAME</dt> <dd> <p>If you want Cloud Map to create a Route 53 alias record that routes traffic to an Elastic Load Balancing load balancer, specify the DNS name that's associated with the load balancer. For information about how to get the DNS name, see <a href=\"https://docs.aws.amazon.com/Route53/latest/APIReference/API_AliasTarget.html#Route53-Type-AliasTarget-DNSName\">AliasTarget-&gt;DNSName</a> in the <i>Route 53 API Reference</i>.</p> <p>Note the following:</p> <ul> <li> <p>The configuration for the service that's specified by <code>ServiceId</code> must include settings for an <code>A</code> record, an <code>AAAA</code> record, or both.</p> </li> <li> <p>In the service that's specified by <code>ServiceId</code>, the value of <code>RoutingPolicy</code> must be <code>WEIGHTED</code>.</p> </li> <li> <p>If the service that's specified by <code>ServiceId</code> includes <code>HealthCheckConfig</code> settings, Cloud Map creates the health check, but it won't associate the health check with the alias record.</p> </li> <li> <p>Auto naming currently doesn't support creating alias records that route traffic to Amazon Web Services resources other than ELB load balancers.</p> </li> <li> <p>If you specify a value for <code>AWS_ALIAS_DNS_NAME</code>, don't specify values for any of the <code>AWS_INSTANCE</code> attributes.</p> </li> </ul> </dd> <dt>AWS_EC2_INSTANCE_ID</dt> <dd> <p> <i>HTTP namespaces only.</i> The Amazon EC2 instance ID for the instance. The <code>AWS_INSTANCE_IPV4</code> attribute contains the primary private IPv4 address.</p> </dd> <dt>AWS_INIT_HEALTH_STATUS</dt> <dd> <p>If the service configuration includes <code>HealthCheckCustomConfig</code>, you can optionally use <code>AWS_INIT_HEALTH_STATUS</code> to specify the initial status of the custom health check, <code>HEALTHY</code> or <code>UNHEALTHY</code>. If you don't specify a value for <code>AWS_INIT_HEALTH_STATUS</code>, the initial status is <code>HEALTHY</code>.</p> </dd> <dt>AWS_INSTANCE_CNAME</dt> <dd> <p>If the service configuration includes a <code>CNAME</code> record, the domain name that you want Route 53 to return in response to DNS queries (for example, <code>example.com</code>).</p> <p>This value is required if the service specified by <code>ServiceId</code> includes settings for an <code>CNAME</code> record.</p> </dd> <dt>AWS_INSTANCE_IPV4</dt> <dd> <p>If the service configuration includes an <code>A</code> record, the IPv4 address that you want Route 53 to return in response to DNS queries (for example, <code>192.0.2.44</code>).</p> <p>This value is required if the service specified by <code>ServiceId</code> includes settings for an <code>A</code> record. If the service includes settings for an <code>SRV</code> record, you must specify a value for <code>AWS_INSTANCE_IPV4</code>, <code>AWS_INSTANCE_IPV6</code>, or both.</p> </dd> <dt>AWS_INSTANCE_IPV6</dt> <dd> <p>If the service configuration includes an <code>AAAA</code> record, the IPv6 address that you want Route 53 to return in response to DNS queries (for example, <code>2001:0db8:85a3:0000:0000:abcd:0001:2345</code>).</p> <p>This value is required if the service specified by <code>ServiceId</code> includes settings for an <code>AAAA</code> record. If the service includes settings for an <code>SRV</code> record, you must specify a value for <code>AWS_INSTANCE_IPV4</code>, <code>AWS_INSTANCE_IPV6</code>, or both.</p> </dd> <dt>AWS_INSTANCE_PORT</dt> <dd> <p>If the service includes an <code>SRV</code> record, the value that you want Route 53 to return for the port.</p> <p>If the service includes <code>HealthCheckConfig</code>, the port on the endpoint that you want Route 53 to send requests to. </p> <p>This value is required if you specified settings for an <code>SRV</code> record or a Route 53 health check when you created the service.</p> </dd> </dl>",
    ),
  ),
}).describe(
  'A complex type that contains information about an instance that Cloud Map creates when you submit a <code>RegisterInstance</code> request.',
)

export type Instance = typeof InstanceSchema.infer

export const GetInstanceResponseSchema = type({
  'Instance?': type(InstanceSchema).and(
    type('unknown').describe(
      'A complex type that contains information about a specified instance.',
    ),
  ),
})

export type GetInstanceResponse = typeof GetInstanceResponseSchema.infer

export const GetInstanceRequestSchema = type({
  ServiceId: type(ResourceIdSchema).and(
    type('unknown').describe('The ID of the service that the instance is associated with.'),
  ),
  InstanceId: type(ResourceIdSchema).and(
    type('unknown').describe('The ID of the instance that you want to get information about.'),
  ),
})

export type GetInstanceRequest = typeof GetInstanceRequestSchema.infer

export const InstanceHealthStatusMapSchema = type({ '[string]': HealthStatusSchema })

export type InstanceHealthStatusMap = typeof InstanceHealthStatusMapSchema.infer

export const NextTokenSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
)

export type NextToken = typeof NextTokenSchema.infer

export const GetInstancesHealthStatusResponseSchema = type({
  'Status?': type(InstanceHealthStatusMapSchema).and(
    type('unknown').describe(
      'A complex type that contains the IDs and the health status of the instances that you specified in the <code>GetInstancesHealthStatus</code> request.',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'If more than <code>MaxResults</code> instances match the specified criteria, you can submit another <code>GetInstancesHealthStatus</code> request to get the next group of results. Specify the value of <code>NextToken</code> from the previous response in the next request.',
    ),
  ),
})

export type GetInstancesHealthStatusResponse = typeof GetInstancesHealthStatusResponseSchema.infer

export const InstanceIdListSchema = type(type(ResourceIdSchema).array()).and(type('unknown[] >= 1'))

export type InstanceIdList = typeof InstanceIdListSchema.infer

export const MaxResultsSchema = type('number.integer >= 1 & number.integer <= 100')

export type MaxResults = typeof MaxResultsSchema.infer

export const GetInstancesHealthStatusRequestSchema = type({
  ServiceId: type(ResourceIdSchema).and(
    type('unknown').describe('The ID of the service that the instance is associated with.'),
  ),
  'Instances?': type(InstanceIdListSchema).and(
    type('unknown').describe(
      '<p>An array that contains the IDs of all the instances that you want to get the health status for.</p> <p>If you omit <code>Instances</code>, Cloud Map returns the health status for all the instances that are associated with the specified service.</p> <note> <p>To get the IDs for the instances that you\'ve registered by using a specified service, submit a <a href="https://docs.aws.amazon.com/cloud-map/latest/api/API_ListInstances.html">ListInstances</a> request.</p> </note>',
    ),
  ),
  'MaxResults?': type(MaxResultsSchema).and(
    type('unknown').describe(
      "The maximum number of instances that you want Cloud Map to return in the response to a <code>GetInstancesHealthStatus</code> request. If you don't specify a value for <code>MaxResults</code>, Cloud Map returns up to 100 instances.",
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      '<p>For the first <code>GetInstancesHealthStatus</code> request, omit this value.</p> <p>If more than <code>MaxResults</code> instances match the specified criteria, you can submit another <code>GetInstancesHealthStatus</code> request to get the next group of results. Specify the value of <code>NextToken</code> from the previous response in the next request.</p>',
    ),
  ),
})

export type GetInstancesHealthStatusRequest = typeof GetInstancesHealthStatusRequestSchema.infer

export const NamespaceTypeSchema = type("'DNS_PUBLIC' | 'DNS_PRIVATE' | 'HTTP'")

export type NamespaceType = typeof NamespaceTypeSchema.infer

export const DnsPropertiesSchema = type({
  'HostedZoneId?': type(ResourceIdSchema).and(
    type('unknown').describe(
      'The ID for the Route 53 hosted zone that Cloud Map creates when you create a namespace.',
    ),
  ),
  'SOA?': type(SOASchema).and(
    type('unknown').describe('Start of Authority (SOA) record for the hosted zone.'),
  ),
}).describe(
  'A complex type that contains the ID for the Route 53 hosted zone that Cloud Map creates when you create a namespace.',
)

export type DnsProperties = typeof DnsPropertiesSchema.infer

export const HttpPropertiesSchema = type({
  'HttpName?': type(NamespaceNameSchema).and(
    type('unknown').describe('The name of an HTTP namespace.'),
  ),
}).describe('A complex type that contains the name of an HTTP namespace.')

export type HttpProperties = typeof HttpPropertiesSchema.infer

export const NamespacePropertiesSchema = type({
  'DnsProperties?': type(DnsPropertiesSchema).and(
    type('unknown').describe(
      'A complex type that contains the ID for the Route 53 hosted zone that Cloud Map creates when you create a namespace.',
    ),
  ),
  'HttpProperties?': type(HttpPropertiesSchema).and(
    type('unknown').describe('A complex type that contains the name of an HTTP namespace.'),
  ),
}).describe("A complex type that contains information that's specific to the namespace type.")

export type NamespaceProperties = typeof NamespacePropertiesSchema.infer

export const NamespaceSchema = type({
  'Id?': type(ResourceIdSchema).and(type('unknown').describe('The ID of a namespace.')),
  'Arn?': type(ArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) that Cloud Map assigns to the namespace when you create it.',
    ),
  ),
  'Name?': type(NamespaceNameSchema).and(
    type('unknown').describe('The name of the namespace, such as <code>example.com</code>.'),
  ),
  'Type?': type(NamespaceTypeSchema).and(
    type('unknown').describe(
      '<p>The type of the namespace. The methods for discovering instances depends on the value that you specify:</p> <dl> <dt>HTTP</dt> <dd> <p>Instances can be discovered only programmatically, using the Cloud Map <code>DiscoverInstances</code> API.</p> </dd> <dt>DNS_PUBLIC</dt> <dd> <p>Instances can be discovered using public DNS queries and using the <code>DiscoverInstances</code> API.</p> </dd> <dt>DNS_PRIVATE</dt> <dd> <p>Instances can be discovered using DNS queries in VPCs and using the <code>DiscoverInstances</code> API.</p> </dd> </dl>',
    ),
  ),
  'Description?': type(ResourceDescriptionSchema).and(
    type('unknown').describe(
      'The description that you specify for the namespace when you create it.',
    ),
  ),
  'ServiceCount?': type(ResourceCountSchema).and(
    type('unknown').describe('The number of services that are associated with the namespace.'),
  ),
  'Properties?': type(NamespacePropertiesSchema).and(
    type('unknown').describe(
      "A complex type that contains information that's specific to the type of the namespace.",
    ),
  ),
  'CreateDate?': type(TimestampSchema).and(
    type('unknown').describe(
      'The date that the namespace was created, in Unix date/time format and Coordinated Universal Time (UTC). The value of <code>CreateDate</code> is accurate to milliseconds. For example, the value <code>1516925490.087</code> represents Friday, January 26, 2018 12:11:30.087 AM.',
    ),
  ),
  'CreatorRequestId?': type(ResourceIdSchema).and(
    type('unknown').describe(
      'A unique string that identifies the request and that allows failed requests to be retried without the risk of running an operation twice. ',
    ),
  ),
}).describe('A complex type that contains information about a specified namespace.')

export type Namespace = typeof NamespaceSchema.infer

export const GetNamespaceResponseSchema = type({
  'Namespace?': type(NamespaceSchema).and(
    type('unknown').describe(
      'A complex type that contains information about the specified namespace.',
    ),
  ),
})

export type GetNamespaceResponse = typeof GetNamespaceResponseSchema.infer

export const GetNamespaceRequestSchema = type({
  Id: type(ResourceIdSchema).and(
    type('unknown').describe('The ID of the namespace that you want to get information about.'),
  ),
})

export type GetNamespaceRequest = typeof GetNamespaceRequestSchema.infer

export const OperationTypeSchema = type(
  "'CREATE_NAMESPACE' | 'DELETE_NAMESPACE' | 'UPDATE_NAMESPACE' | 'UPDATE_SERVICE' | 'REGISTER_INSTANCE' | 'DEREGISTER_INSTANCE'",
)

export type OperationType = typeof OperationTypeSchema.infer

export const OperationStatusSchema = type("'SUBMITTED' | 'PENDING' | 'SUCCESS' | 'FAIL'")

export type OperationStatus = typeof OperationStatusSchema.infer

export const MessageSchema = type('string')

export type Message = typeof MessageSchema.infer

export const CodeSchema = type('string')

export type Code = typeof CodeSchema.infer

export const OperationTargetsMapSchema = type({ '[string]': ResourceIdSchema })

export type OperationTargetsMap = typeof OperationTargetsMapSchema.infer

export const OperationSchema = type({
  'Id?': type(OperationIdSchema).and(
    type('unknown').describe('The ID of the operation that you want to get information about.'),
  ),
  'Type?': type(OperationTypeSchema).and(
    type('unknown').describe("The name of the operation that's associated with the specified ID."),
  ),
  'Status?': type(OperationStatusSchema).and(
    type('unknown').describe(
      '<p>The status of the operation. Values include the following:</p> <dl> <dt>SUBMITTED</dt> <dd> <p>This is the initial state that occurs immediately after you submit a request.</p> </dd> <dt>PENDING</dt> <dd> <p>Cloud Map is performing the operation.</p> </dd> <dt>SUCCESS</dt> <dd> <p>The operation succeeded.</p> </dd> <dt>FAIL</dt> <dd> <p>The operation failed. For the failure reason, see <code>ErrorMessage</code>.</p> </dd> </dl>',
    ),
  ),
  'ErrorMessage?': type(MessageSchema).and(
    type('unknown').describe(
      'If the value of <code>Status</code> is <code>FAIL</code>, the reason that the operation failed.',
    ),
  ),
  'ErrorCode?': type(CodeSchema).and(
    type('unknown').describe(
      '<p>The code associated with <code>ErrorMessage</code>. Values for <code>ErrorCode</code> include the following:</p> <ul> <li> <p> <code>ACCESS_DENIED</code> </p> </li> <li> <p> <code>CANNOT_CREATE_HOSTED_ZONE</code> </p> </li> <li> <p> <code>EXPIRED_TOKEN</code> </p> </li> <li> <p> <code>HOSTED_ZONE_NOT_FOUND</code> </p> </li> <li> <p> <code>INTERNAL_FAILURE</code> </p> </li> <li> <p> <code>INVALID_CHANGE_BATCH</code> </p> </li> <li> <p> <code>THROTTLED_REQUEST</code> </p> </li> </ul>',
    ),
  ),
  'CreateDate?': type(TimestampSchema).and(
    type('unknown').describe(
      'The date and time that the request was submitted, in Unix date/time format and Coordinated Universal Time (UTC). The value of <code>CreateDate</code> is accurate to milliseconds. For example, the value <code>1516925490.087</code> represents Friday, January 26, 2018 12:11:30.087 AM.',
    ),
  ),
  'UpdateDate?': type(TimestampSchema).and(
    type('unknown').describe(
      'The date and time that the value of <code>Status</code> changed to the current value, in Unix date/time format and Coordinated Universal Time (UTC). The value of <code>UpdateDate</code> is accurate to milliseconds. For example, the value <code>1516925490.087</code> represents Friday, January 26, 2018 12:11:30.087 AM.',
    ),
  ),
  'Targets?': type(OperationTargetsMapSchema).and(
    type('unknown').describe(
      "<p>The name of the target entity that's associated with the operation:</p> <dl> <dt>NAMESPACE</dt> <dd> <p>The namespace ID is returned in the <code>ResourceId</code> property.</p> </dd> <dt>SERVICE</dt> <dd> <p>The service ID is returned in the <code>ResourceId</code> property.</p> </dd> <dt>INSTANCE</dt> <dd> <p>The instance ID is returned in the <code>ResourceId</code> property.</p> </dd> </dl>",
    ),
  ),
}).describe('A complex type that contains information about a specified operation.')

export type Operation = typeof OperationSchema.infer

export const GetOperationResponseSchema = type({
  'Operation?': type(OperationSchema).and(
    type('unknown').describe('A complex type that contains information about the operation.'),
  ),
})

export type GetOperationResponse = typeof GetOperationResponseSchema.infer

export const GetOperationRequestSchema = type({
  OperationId: type(ResourceIdSchema).and(
    type('unknown').describe(
      'The ID of the operation that you want to get more information about.',
    ),
  ),
})

export type GetOperationRequest = typeof GetOperationRequestSchema.infer

export const OperationNotFoundSchema = type('unknown')

export type OperationNotFound = typeof OperationNotFoundSchema.infer

export const GetServiceResponseSchema = type({
  'Service?': type(ServiceSchema).and(
    type('unknown').describe('A complex type that contains information about the service.'),
  ),
})

export type GetServiceResponse = typeof GetServiceResponseSchema.infer

export const GetServiceRequestSchema = type({
  Id: type(ResourceIdSchema).and(
    type('unknown').describe('The ID of the service that you want to get settings for.'),
  ),
})

export type GetServiceRequest = typeof GetServiceRequestSchema.infer

export const InstanceSummarySchema = type({
  'Id?': type(ResourceIdSchema).and(
    type('unknown').describe(
      'The ID for an instance that you created by using a specified service.',
    ),
  ),
  'Attributes?': type(AttributesSchema).and(
    type('unknown').describe(
      "<p>A string map that contains the following information:</p> <ul> <li> <p>The attributes that are associated with the instance. </p> </li> <li> <p>For each attribute, the applicable value.</p> </li> </ul> <p>Supported attribute keys include the following:</p> <dl> <dt>AWS_ALIAS_DNS_NAME</dt> <dd> <p>For an alias record that routes traffic to an Elastic Load Balancing load balancer, the DNS name that's associated with the load balancer. </p> </dd> <dt>AWS_EC2_INSTANCE_ID (HTTP namespaces only)</dt> <dd> <p>The Amazon EC2 instance ID for the instance. When the <code>AWS_EC2_INSTANCE_ID</code> attribute is specified, then the <code>AWS_INSTANCE_IPV4</code> attribute contains the primary private IPv4 address.</p> </dd> <dt>AWS_INIT_HEALTH_STATUS</dt> <dd> <p>If the service configuration includes <code>HealthCheckCustomConfig</code>, you can optionally use <code>AWS_INIT_HEALTH_STATUS</code> to specify the initial status of the custom health check, <code>HEALTHY</code> or <code>UNHEALTHY</code>. If you don't specify a value for <code>AWS_INIT_HEALTH_STATUS</code>, the initial status is <code>HEALTHY</code>.</p> </dd> <dt>AWS_INSTANCE_CNAME</dt> <dd> <p>For a <code>CNAME</code> record, the domain name that Route 53 returns in response to DNS queries (for example, <code>example.com</code>).</p> </dd> <dt>AWS_INSTANCE_IPV4</dt> <dd> <p>For an <code>A</code> record, the IPv4 address that Route 53 returns in response to DNS queries (for example, <code>192.0.2.44</code>).</p> </dd> <dt>AWS_INSTANCE_IPV6</dt> <dd> <p>For an <code>AAAA</code> record, the IPv6 address that Route 53 returns in response to DNS queries (for example, <code>2001:0db8:85a3:0000:0000:abcd:0001:2345</code>).</p> </dd> <dt>AWS_INSTANCE_PORT</dt> <dd> <p>For an <code>SRV</code> record, the value that Route 53 returns for the port. In addition, if the service includes <code>HealthCheckConfig</code>, the port on the endpoint that Route 53 sends requests to.</p> </dd> </dl>",
    ),
  ),
}).describe(
  'A complex type that contains information about the instances that you registered by using a specified service.',
)

export type InstanceSummary = typeof InstanceSummarySchema.infer

export const InstanceSummaryListSchema = type(InstanceSummarySchema).array()

export type InstanceSummaryList = typeof InstanceSummaryListSchema.infer

export const ListInstancesResponseSchema = type({
  'Instances?': type(InstanceSummaryListSchema).and(
    type('unknown').describe(
      'Summary information about the instances that are associated with the specified service.',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'If more than <code>MaxResults</code> instances match the specified criteria, you can submit another <code>ListInstances</code> request to get the next group of results. Specify the value of <code>NextToken</code> from the previous response in the next request.',
    ),
  ),
})

export type ListInstancesResponse = typeof ListInstancesResponseSchema.infer

export const ListInstancesRequestSchema = type({
  ServiceId: type(ResourceIdSchema).and(
    type('unknown').describe('The ID of the service that you want to list instances for.'),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      '<p>For the first <code>ListInstances</code> request, omit this value.</p> <p>If more than <code>MaxResults</code> instances match the specified criteria, you can submit another <code>ListInstances</code> request to get the next group of results. Specify the value of <code>NextToken</code> from the previous response in the next request.</p>',
    ),
  ),
  'MaxResults?': type(MaxResultsSchema).and(
    type('unknown').describe(
      "The maximum number of instances that you want Cloud Map to return in the response to a <code>ListInstances</code> request. If you don't specify a value for <code>MaxResults</code>, Cloud Map returns up to 100 instances.",
    ),
  ),
})

export type ListInstancesRequest = typeof ListInstancesRequestSchema.infer

export const NamespaceSummarySchema = type({
  'Id?': type(ResourceIdSchema).and(type('unknown').describe('The ID of the namespace.')),
  'Arn?': type(ArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) that Cloud Map assigns to the namespace when you create it.',
    ),
  ),
  'Name?': type(NamespaceNameSchema).and(
    type('unknown').describe(
      'The name of the namespace. When you create a namespace, Cloud Map automatically creates a Route 53 hosted zone that has the same name as the namespace.',
    ),
  ),
  'Type?': type(NamespaceTypeSchema).and(
    type('unknown').describe('The type of the namespace, either public or private.'),
  ),
  'Description?': type(ResourceDescriptionSchema).and(
    type('unknown').describe('A description for the namespace.'),
  ),
  'ServiceCount?': type(ResourceCountSchema).and(
    type('unknown').describe('The number of services that were created using the namespace.'),
  ),
  'Properties?': type(NamespacePropertiesSchema).and(
    type('unknown').describe('The properties of the namespace.'),
  ),
  'CreateDate?': type(TimestampSchema).and(
    type('unknown').describe('The date and time that the namespace was created.'),
  ),
}).describe('A complex type that contains information about a namespace.')

export type NamespaceSummary = typeof NamespaceSummarySchema.infer

export const NamespaceSummariesListSchema = type(NamespaceSummarySchema).array()

export type NamespaceSummariesList = typeof NamespaceSummariesListSchema.infer

export const ListNamespacesResponseSchema = type({
  'Namespaces?': type(NamespaceSummariesListSchema).and(
    type('unknown').describe(
      'An array that contains one <code>NamespaceSummary</code> object for each namespace that matches the specified filter criteria.',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      "<p>If the response contains <code>NextToken</code>, submit another <code>ListNamespaces</code> request to get the next group of results. Specify the value of <code>NextToken</code> from the previous response in the next request.</p> <note> <p>Cloud Map gets <code>MaxResults</code> namespaces and then filters them based on the specified criteria. It's possible that no namespaces in the first <code>MaxResults</code> namespaces matched the specified criteria but that subsequent groups of <code>MaxResults</code> namespaces do contain namespaces that match the criteria.</p> </note>",
    ),
  ),
})

export type ListNamespacesResponse = typeof ListNamespacesResponseSchema.infer

export const NamespaceFilterNameSchema = type("'TYPE' | 'NAME' | 'HTTP_NAME'")

export type NamespaceFilterName = typeof NamespaceFilterNameSchema.infer

export const FilterValueSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))

export type FilterValue = typeof FilterValueSchema.infer

export const FilterValuesSchema = type(FilterValueSchema).array()

export type FilterValues = typeof FilterValuesSchema.infer

export const FilterConditionSchema = type("'EQ' | 'IN' | 'BETWEEN' | 'BEGINS_WITH'")

export type FilterCondition = typeof FilterConditionSchema.infer

export const NamespaceFilterSchema = type({
  Name: type(NamespaceFilterNameSchema).and(
    type('unknown').describe(
      '<p>Specify the namespaces that you want to get using one of the following.</p> <ul> <li> <p> <code>TYPE</code>: Gets the namespaces of the specified type.</p> </li> <li> <p> <code>NAME</code>: Gets the namespaces with the specified name.</p> </li> <li> <p> <code>HTTP_NAME</code>: Gets the namespaces with the specified HTTP name.</p> </li> </ul>',
    ),
  ),
  Values: type(FilterValuesSchema).and(
    type('unknown').describe(
      '<p>Specify the values that are applicable to the value that you specify for <code>Name</code>.</p> <ul> <li> <p> <code>TYPE</code>: Specify <code>HTTP</code>, <code>DNS_PUBLIC</code>, or <code>DNS_PRIVATE</code>.</p> </li> <li> <p> <code>NAME</code>: Specify the name of the namespace, which is found in <code>Namespace.Name</code>.</p> </li> <li> <p> <code>HTTP_NAME</code>: Specify the HTTP name of the namespace, which is found in <code>Namespace.Properties.HttpProperties.HttpName</code>.</p> </li> </ul>',
    ),
  ),
  'Condition?': type(FilterConditionSchema).and(
    type('unknown').describe(
      '<p>Specify the operator that you want to use to determine whether a namespace matches the specified value. Valid values for <code>Condition</code> are one of the following.</p> <ul> <li> <p> <code>EQ</code>: When you specify <code>EQ</code> for <code>Condition</code>, you can specify only one value. <code>EQ</code> is supported for <code>TYPE</code>, <code>NAME</code>, and <code>HTTP_NAME</code>. <code>EQ</code> is the default condition and can be omitted.</p> </li> <li> <p> <code>BEGINS_WITH</code>: When you specify <code>BEGINS_WITH</code> for <code>Condition</code>, you can specify only one value. <code>BEGINS_WITH</code> is supported for <code>TYPE</code>, <code>NAME</code>, and <code>HTTP_NAME</code>.</p> </li> </ul>',
    ),
  ),
}).describe(
  'A complex type that identifies the namespaces that you want to list. You can choose to list public or private namespaces.',
)

export type NamespaceFilter = typeof NamespaceFilterSchema.infer

export const NamespaceFiltersSchema = type(NamespaceFilterSchema).array()

export type NamespaceFilters = typeof NamespaceFiltersSchema.infer

export const ListNamespacesRequestSchema = type({
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      "<p>For the first <code>ListNamespaces</code> request, omit this value.</p> <p>If the response contains <code>NextToken</code>, submit another <code>ListNamespaces</code> request to get the next group of results. Specify the value of <code>NextToken</code> from the previous response in the next request.</p> <note> <p>Cloud Map gets <code>MaxResults</code> namespaces and then filters them based on the specified criteria. It's possible that no namespaces in the first <code>MaxResults</code> namespaces matched the specified criteria but that subsequent groups of <code>MaxResults</code> namespaces do contain namespaces that match the criteria.</p> </note>",
    ),
  ),
  'MaxResults?': type(MaxResultsSchema).and(
    type('unknown').describe(
      "The maximum number of namespaces that you want Cloud Map to return in the response to a <code>ListNamespaces</code> request. If you don't specify a value for <code>MaxResults</code>, Cloud Map returns up to 100 namespaces.",
    ),
  ),
  'Filters?': type(NamespaceFiltersSchema).and(
    type('unknown').describe(
      '<p>A complex type that contains specifications for the namespaces that you want to list.</p> <p>If you specify more than one filter, a namespace must match all filters to be returned by <code>ListNamespaces</code>.</p>',
    ),
  ),
})

export type ListNamespacesRequest = typeof ListNamespacesRequestSchema.infer

export const OperationSummarySchema = type({
  'Id?': type(OperationIdSchema).and(type('unknown').describe('The ID for an operation.')),
  'Status?': type(OperationStatusSchema).and(
    type('unknown').describe(
      '<p>The status of the operation. Values include the following:</p> <ul> <li> <p> <b>SUBMITTED</b>: This is the initial state immediately after you submit a request.</p> </li> <li> <p> <b>PENDING</b>: Cloud Map is performing the operation.</p> </li> <li> <p> <b>SUCCESS</b>: The operation succeeded.</p> </li> <li> <p> <b>FAIL</b>: The operation failed. For the failure reason, see <code>ErrorMessage</code>.</p> </li> </ul>',
    ),
  ),
}).describe(
  'A complex type that contains information about an operation that matches the criteria that you specified in a <a href="https://docs.aws.amazon.com/cloud-map/latest/api/API_ListOperations.html">ListOperations</a> request.',
)

export type OperationSummary = typeof OperationSummarySchema.infer

export const OperationSummaryListSchema = type(OperationSummarySchema).array()

export type OperationSummaryList = typeof OperationSummaryListSchema.infer

export const ListOperationsResponseSchema = type({
  'Operations?': type(OperationSummaryListSchema).and(
    type('unknown').describe(
      'Summary information about the operations that match the specified criteria.',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      "<p>If the response contains <code>NextToken</code>, submit another <code>ListOperations</code> request to get the next group of results. Specify the value of <code>NextToken</code> from the previous response in the next request.</p> <note> <p>Cloud Map gets <code>MaxResults</code> operations and then filters them based on the specified criteria. It's possible that no operations in the first <code>MaxResults</code> operations matched the specified criteria but that subsequent groups of <code>MaxResults</code> operations do contain operations that match the criteria.</p> </note>",
    ),
  ),
})

export type ListOperationsResponse = typeof ListOperationsResponseSchema.infer

export const OperationFilterNameSchema = type(
  "'NAMESPACE_ID' | 'SERVICE_ID' | 'STATUS' | 'TYPE' | 'UPDATE_DATE'",
)

export type OperationFilterName = typeof OperationFilterNameSchema.infer

export const OperationFilterSchema = type({
  Name: type(OperationFilterNameSchema).and(
    type('unknown').describe(
      '<p>Specify the operations that you want to get:</p> <ul> <li> <p> <b>NAMESPACE_ID</b>: Gets operations related to specified namespaces.</p> </li> <li> <p> <b>SERVICE_ID</b>: Gets operations related to specified services.</p> </li> <li> <p> <b>STATUS</b>: Gets operations based on the status of the operations: <code>SUBMITTED</code>, <code>PENDING</code>, <code>SUCCEED</code>, or <code>FAIL</code>.</p> </li> <li> <p> <b>TYPE</b>: Gets specified types of operation.</p> </li> <li> <p> <b>UPDATE_DATE</b>: Gets operations that changed status during a specified date/time range. </p> </li> </ul>',
    ),
  ),
  Values: type(FilterValuesSchema).and(
    type('unknown').describe(
      '<p>Specify values that are applicable to the value that you specify for <code>Name</code>: </p> <ul> <li> <p> <b>NAMESPACE_ID</b>: Specify one namespace ID.</p> </li> <li> <p> <b>SERVICE_ID</b>: Specify one service ID.</p> </li> <li> <p> <b>STATUS</b>: Specify one or more statuses: <code>SUBMITTED</code>, <code>PENDING</code>, <code>SUCCEED</code>, or <code>FAIL</code>.</p> </li> <li> <p> <b>TYPE</b>: Specify one or more of the following types: <code>CREATE_NAMESPACE</code>, <code>DELETE_NAMESPACE</code>, <code>UPDATE_SERVICE</code>, <code>REGISTER_INSTANCE</code>, or <code>DEREGISTER_INSTANCE</code>.</p> </li> <li> <p> <b>UPDATE_DATE</b>: Specify a start date and an end date in Unix date/time format and Coordinated Universal Time (UTC). The start date must be the first value.</p> </li> </ul>',
    ),
  ),
  'Condition?': type(FilterConditionSchema).and(
    type('unknown').describe(
      '<p>The operator that you want to use to determine whether an operation matches the specified value. Valid values for condition include:</p> <ul> <li> <p> <code>EQ</code>: When you specify <code>EQ</code> for the condition, you can specify only one value. <code>EQ</code> is supported for <code>NAMESPACE_ID</code>, <code>SERVICE_ID</code>, <code>STATUS</code>, and <code>TYPE</code>. <code>EQ</code> is the default condition and can be omitted.</p> </li> <li> <p> <code>IN</code>: When you specify <code>IN</code> for the condition, you can specify a list of one or more values. <code>IN</code> is supported for <code>STATUS</code> and <code>TYPE</code>. An operation must match one of the specified values to be returned in the response.</p> </li> <li> <p> <code>BETWEEN</code>: Specify a start date and an end date in Unix date/time format and Coordinated Universal Time (UTC). The start date must be the first value. <code>BETWEEN</code> is supported for <code>UPDATE_DATE</code>. </p> </li> </ul>',
    ),
  ),
}).describe('A complex type that lets you select the operations that you want to list.')

export type OperationFilter = typeof OperationFilterSchema.infer

export const OperationFiltersSchema = type(OperationFilterSchema).array()

export type OperationFilters = typeof OperationFiltersSchema.infer

export const ListOperationsRequestSchema = type({
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      "<p>For the first <code>ListOperations</code> request, omit this value.</p> <p>If the response contains <code>NextToken</code>, submit another <code>ListOperations</code> request to get the next group of results. Specify the value of <code>NextToken</code> from the previous response in the next request.</p> <note> <p>Cloud Map gets <code>MaxResults</code> operations and then filters them based on the specified criteria. It's possible that no operations in the first <code>MaxResults</code> operations matched the specified criteria but that subsequent groups of <code>MaxResults</code> operations do contain operations that match the criteria.</p> </note>",
    ),
  ),
  'MaxResults?': type(MaxResultsSchema).and(
    type('unknown').describe(
      "The maximum number of items that you want Cloud Map to return in the response to a <code>ListOperations</code> request. If you don't specify a value for <code>MaxResults</code>, Cloud Map returns up to 100 operations.",
    ),
  ),
  'Filters?': type(OperationFiltersSchema).and(
    type('unknown').describe(
      '<p>A complex type that contains specifications for the operations that you want to list, for example, operations that you started between a specified start date and end date.</p> <p>If you specify more than one filter, an operation must match all filters to be returned by <code>ListOperations</code>.</p>',
    ),
  ),
})

export type ListOperationsRequest = typeof ListOperationsRequestSchema.infer

export const ServiceSummarySchema = type({
  'Id?': type(ResourceIdSchema).and(
    type('unknown').describe('The ID that Cloud Map assigned to the service when you created it.'),
  ),
  'Arn?': type(ArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) that Cloud Map assigns to the service when you create it.',
    ),
  ),
  'Name?': type(ServiceNameSchema).and(type('unknown').describe('The name of the service.')),
  'Type?': type(ServiceTypeSchema).and(
    type('unknown').describe(
      '<p>Describes the systems that can be used to discover the service instances.</p> <dl> <dt>DNS_HTTP</dt> <dd> <p>The service instances can be discovered using either DNS queries or the <code>DiscoverInstances</code> API operation.</p> </dd> <dt>HTTP</dt> <dd> <p>The service instances can only be discovered using the <code>DiscoverInstances</code> API operation.</p> </dd> <dt>DNS</dt> <dd> <p>Reserved.</p> </dd> </dl>',
    ),
  ),
  'Description?': type(ResourceDescriptionSchema).and(
    type('unknown').describe('The description that you specify when you create the service.'),
  ),
  'InstanceCount?': type(ResourceCountSchema).and(
    type('unknown').describe(
      "The number of instances that are currently associated with the service. Instances that were previously associated with the service but that are deleted aren't included in the count. The count might not reflect pending registrations and deregistrations.",
    ),
  ),
  'DnsConfig?': type(DnsConfigSchema).and(
    type('unknown').describe(
      'Information about the Route 53 DNS records that you want Cloud Map to create when you register an instance.',
    ),
  ),
  'HealthCheckConfig?': type(HealthCheckConfigSchema).and(
    type('unknown').describe(
      ' <i>Public DNS and HTTP namespaces only.</i> Settings for an optional health check. If you specify settings for a health check, Cloud Map associates the health check with the records that you specify in <code>DnsConfig</code>.',
    ),
  ),
  'HealthCheckCustomConfig?': type(HealthCheckCustomConfigSchema).and(
    type('unknown').describe(
      "<p>Information about an optional custom health check. A custom health check, which requires that you use a third-party health checker to evaluate the health of your resources, is useful in the following circumstances:</p> <ul> <li> <p>You can't use a health check that's defined by <code>HealthCheckConfig</code> because the resource isn't available over the internet. For example, you can use a custom health check when the instance is in an Amazon VPC. (To check the health of resources in a VPC, the health checker must also be in the VPC.)</p> </li> <li> <p>You want to use a third-party health checker regardless of where your resources are located.</p> </li> </ul> <important> <p>If you specify a health check configuration, you can specify either <code>HealthCheckCustomConfig</code> or <code>HealthCheckConfig</code> but not both.</p> </important>",
    ),
  ),
  'CreateDate?': type(TimestampSchema).and(
    type('unknown').describe('The date and time that the service was created.'),
  ),
}).describe('A complex type that contains information about a specified service.')

export type ServiceSummary = typeof ServiceSummarySchema.infer

export const ServiceSummariesListSchema = type(ServiceSummarySchema).array()

export type ServiceSummariesList = typeof ServiceSummariesListSchema.infer

export const ListServicesResponseSchema = type({
  'Services?': type(ServiceSummariesListSchema).and(
    type('unknown').describe(
      'An array that contains one <code>ServiceSummary</code> object for each service that matches the specified filter criteria.',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      "<p>If the response contains <code>NextToken</code>, submit another <code>ListServices</code> request to get the next group of results. Specify the value of <code>NextToken</code> from the previous response in the next request.</p> <note> <p>Cloud Map gets <code>MaxResults</code> services and then filters them based on the specified criteria. It's possible that no services in the first <code>MaxResults</code> services matched the specified criteria but that subsequent groups of <code>MaxResults</code> services do contain services that match the criteria.</p> </note>",
    ),
  ),
})

export type ListServicesResponse = typeof ListServicesResponseSchema.infer

export const ServiceFilterNameSchema = type("'NAMESPACE_ID'")

export type ServiceFilterName = typeof ServiceFilterNameSchema.infer

export const ServiceFilterSchema = type({
  Name: type(ServiceFilterNameSchema).and(
    type('unknown').describe('Specify <code>NAMESPACE_ID</code>.'),
  ),
  Values: type(FilterValuesSchema).and(
    type('unknown').describe(
      'The values that are applicable to the value that you specify for <code>Condition</code> to filter the list of services.',
    ),
  ),
  'Condition?': type(FilterConditionSchema).and(
    type('unknown').describe(
      '<p>The operator that you want to use to determine whether a service is returned by <code>ListServices</code>. Valid values for <code>Condition</code> include the following:</p> <ul> <li> <p> <code>EQ</code>: When you specify <code>EQ</code>, specify one namespace ID for <code>Values</code>. <code>EQ</code> is the default condition and can be omitted.</p> </li> </ul>',
    ),
  ),
}).describe(
  'A complex type that lets you specify the namespaces that you want to list services for.',
)

export type ServiceFilter = typeof ServiceFilterSchema.infer

export const ServiceFiltersSchema = type(ServiceFilterSchema).array()

export type ServiceFilters = typeof ServiceFiltersSchema.infer

export const ListServicesRequestSchema = type({
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      "<p>For the first <code>ListServices</code> request, omit this value.</p> <p>If the response contains <code>NextToken</code>, submit another <code>ListServices</code> request to get the next group of results. Specify the value of <code>NextToken</code> from the previous response in the next request.</p> <note> <p>Cloud Map gets <code>MaxResults</code> services and then filters them based on the specified criteria. It's possible that no services in the first <code>MaxResults</code> services matched the specified criteria but that subsequent groups of <code>MaxResults</code> services do contain services that match the criteria.</p> </note>",
    ),
  ),
  'MaxResults?': type(MaxResultsSchema).and(
    type('unknown').describe(
      "The maximum number of services that you want Cloud Map to return in the response to a <code>ListServices</code> request. If you don't specify a value for <code>MaxResults</code>, Cloud Map returns up to 100 services.",
    ),
  ),
  'Filters?': type(ServiceFiltersSchema).and(
    type('unknown').describe(
      '<p>A complex type that contains specifications for the namespaces that you want to list services for. </p> <p>If you specify more than one filter, an operation must match all filters to be returned by <code>ListServices</code>.</p>',
    ),
  ),
})

export type ListServicesRequest = typeof ListServicesRequestSchema.infer

export const ListTagsForResourceResponseSchema = type({
  'Tags?': type(TagListSchema).and(
    type('unknown').describe('The tags that are assigned to the resource.'),
  ),
})

export type ListTagsForResourceResponse = typeof ListTagsForResourceResponseSchema.infer

export const AmazonResourceNameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1011 || ctx.mustBe('at most 1011 characters'))

export type AmazonResourceName = typeof AmazonResourceNameSchema.infer

export const ListTagsForResourceRequestSchema = type({
  ResourceARN: type(AmazonResourceNameSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the resource that you want to retrieve tags for.',
    ),
  ),
})

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequestSchema.infer

export const ResourceNotFoundExceptionSchema = type('unknown')

export type ResourceNotFoundException = typeof ResourceNotFoundExceptionSchema.infer

export const RegisterInstanceResponseSchema = type({
  'OperationId?': type(OperationIdSchema).and(
    type('unknown').describe(
      'A value that you can use to determine whether the request completed successfully. To get the status of the operation, see <a href="https://docs.aws.amazon.com/cloud-map/latest/api/API_GetOperation.html">GetOperation</a>.',
    ),
  ),
})

export type RegisterInstanceResponse = typeof RegisterInstanceResponseSchema.infer

export const InstanceIdSchema = type('string')
  .and(/^[0-9a-zA-Z_\/:.@-]+$/)
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))

export type InstanceId = typeof InstanceIdSchema.infer

export const RegisterInstanceRequestSchema = type({
  ServiceId: type(ResourceIdSchema).and(
    type('unknown').describe(
      'The ID of the service that you want to use for settings for the instance.',
    ),
  ),
  InstanceId: type(InstanceIdSchema).and(
    type('unknown').describe(
      "<p>An identifier that you want to associate with the instance. Note the following:</p> <ul> <li> <p>If the service that's specified by <code>ServiceId</code> includes settings for an <code>SRV</code> record, the value of <code>InstanceId</code> is automatically included as part of the value for the <code>SRV</code> record. For more information, see <a href=\"https://docs.aws.amazon.com/cloud-map/latest/api/API_DnsRecord.html#cloudmap-Type-DnsRecord-Type\">DnsRecord &gt; Type</a>.</p> </li> <li> <p>You can use this value to update an existing instance.</p> </li> <li> <p>To register a new instance, you must specify a value that's unique among instances that you register by using the same service. </p> </li> <li> <p>If you specify an existing <code>InstanceId</code> and <code>ServiceId</code>, Cloud Map updates the existing DNS records, if any. If there's also an existing health check, Cloud Map deletes the old health check and creates a new one. </p> <note> <p>The health check isn't deleted immediately, so it will still appear for a while if you submit a <code>ListHealthChecks</code> request, for example.</p> </note> </li> </ul> <note> <p>Do not include sensitive information in <code>InstanceId</code> if the namespace is discoverable by public DNS queries and any <code>Type</code> member of <code>DnsRecord</code> for the service contains <code>SRV</code> because the <code>InstanceId</code> is discoverable by public DNS queries.</p> </note>",
    ),
  ),
  'CreatorRequestId?': type(ResourceIdSchema).and(
    type('unknown').describe(
      "A unique string that identifies the request and that allows failed <code>RegisterInstance</code> requests to be retried without the risk of executing the operation twice. You must use a unique <code>CreatorRequestId</code> string every time you submit a <code>RegisterInstance</code> request if you're registering additional instances for the same namespace and service. <code>CreatorRequestId</code> can be any unique string (for example, a date/time stamp).",
    ),
  ),
  Attributes: type(AttributesSchema).and(
    type('unknown').describe(
      "<p>A string map that contains the following information for the service that you specify in <code>ServiceId</code>:</p> <ul> <li> <p>The attributes that apply to the records that are defined in the service. </p> </li> <li> <p>For each attribute, the applicable value.</p> </li> </ul> <note> <p>Do not include sensitive information in the attributes if the namespace is discoverable by public DNS queries.</p> </note> <p>Supported attribute keys include the following:</p> <dl> <dt>AWS_ALIAS_DNS_NAME</dt> <dd> <p>If you want Cloud Map to create an Amazon Route 53 alias record that routes traffic to an Elastic Load Balancing load balancer, specify the DNS name that's associated with the load balancer. For information about how to get the DNS name, see \"DNSName\" in the topic <a href=\"https://docs.aws.amazon.com/Route53/latest/APIReference/API_AliasTarget.html\">AliasTarget</a> in the <i>Route 53 API Reference</i>.</p> <p>Note the following:</p> <ul> <li> <p>The configuration for the service that's specified by <code>ServiceId</code> must include settings for an <code>A</code> record, an <code>AAAA</code> record, or both.</p> </li> <li> <p>In the service that's specified by <code>ServiceId</code>, the value of <code>RoutingPolicy</code> must be <code>WEIGHTED</code>.</p> </li> <li> <p>If the service that's specified by <code>ServiceId</code> includes <code>HealthCheckConfig</code> settings, Cloud Map will create the Route 53 health check, but it doesn't associate the health check with the alias record.</p> </li> <li> <p>Auto naming currently doesn't support creating alias records that route traffic to Amazon Web Services resources other than Elastic Load Balancing load balancers.</p> </li> <li> <p>If you specify a value for <code>AWS_ALIAS_DNS_NAME</code>, don't specify values for any of the <code>AWS_INSTANCE</code> attributes.</p> </li> </ul> </dd> <dt>AWS_EC2_INSTANCE_ID</dt> <dd> <p> <i>HTTP namespaces only.</i> The Amazon EC2 instance ID for the instance. If the <code>AWS_EC2_INSTANCE_ID</code> attribute is specified, then the only other attribute that can be specified is <code>AWS_INIT_HEALTH_STATUS</code>. When the <code>AWS_EC2_INSTANCE_ID</code> attribute is specified, then the <code>AWS_INSTANCE_IPV4</code> attribute will be filled out with the primary private IPv4 address.</p> </dd> <dt>AWS_INIT_HEALTH_STATUS</dt> <dd> <p>If the service configuration includes <code>HealthCheckCustomConfig</code>, you can optionally use <code>AWS_INIT_HEALTH_STATUS</code> to specify the initial status of the custom health check, <code>HEALTHY</code> or <code>UNHEALTHY</code>. If you don't specify a value for <code>AWS_INIT_HEALTH_STATUS</code>, the initial status is <code>HEALTHY</code>.</p> </dd> <dt>AWS_INSTANCE_CNAME</dt> <dd> <p>If the service configuration includes a <code>CNAME</code> record, the domain name that you want Route 53 to return in response to DNS queries (for example, <code>example.com</code>).</p> <p>This value is required if the service specified by <code>ServiceId</code> includes settings for an <code>CNAME</code> record.</p> </dd> <dt>AWS_INSTANCE_IPV4</dt> <dd> <p>If the service configuration includes an <code>A</code> record, the IPv4 address that you want Route 53 to return in response to DNS queries (for example, <code>192.0.2.44</code>).</p> <p>This value is required if the service specified by <code>ServiceId</code> includes settings for an <code>A</code> record. If the service includes settings for an <code>SRV</code> record, you must specify a value for <code>AWS_INSTANCE_IPV4</code>, <code>AWS_INSTANCE_IPV6</code>, or both.</p> </dd> <dt>AWS_INSTANCE_IPV6</dt> <dd> <p>If the service configuration includes an <code>AAAA</code> record, the IPv6 address that you want Route 53 to return in response to DNS queries (for example, <code>2001:0db8:85a3:0000:0000:abcd:0001:2345</code>).</p> <p>This value is required if the service specified by <code>ServiceId</code> includes settings for an <code>AAAA</code> record. If the service includes settings for an <code>SRV</code> record, you must specify a value for <code>AWS_INSTANCE_IPV4</code>, <code>AWS_INSTANCE_IPV6</code>, or both.</p> </dd> <dt>AWS_INSTANCE_PORT</dt> <dd> <p>If the service includes an <code>SRV</code> record, the value that you want Route 53 to return for the port.</p> <p>If the service includes <code>HealthCheckConfig</code>, the port on the endpoint that you want Route 53 to send requests to. </p> <p>This value is required if you specified settings for an <code>SRV</code> record or a Route 53 health check when you created the service.</p> </dd> <dt>Custom attributes</dt> <dd> <p>You can add up to 30 custom attributes. For each key-value pair, the maximum length of the attribute name is 255 characters, and the maximum length of the attribute value is 1,024 characters. The total size of all provided attributes (sum of all keys and values) must not exceed 5,000 characters.</p> </dd> </dl>",
    ),
  ),
})

export type RegisterInstanceRequest = typeof RegisterInstanceRequestSchema.infer

export const TagResourceResponseSchema = type({})

export type TagResourceResponse = typeof TagResourceResponseSchema.infer

export const TagResourceRequestSchema = type({
  ResourceARN: type(AmazonResourceNameSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the resource that you want to retrieve tags for.',
    ),
  ),
  Tags: type(TagListSchema).and(
    type('unknown').describe(
      "The tags to add to the specified resource. Specifying the tag key is required. You can set the value of a tag to an empty string, but you can't set the value of a tag to null.",
    ),
  ),
})

export type TagResourceRequest = typeof TagResourceRequestSchema.infer

export const UntagResourceResponseSchema = type({})

export type UntagResourceResponse = typeof UntagResourceResponseSchema.infer

export const TagKeyListSchema = type(type(TagKeySchema).array()).and(type('0 <= unknown[] <= 200'))

export type TagKeyList = typeof TagKeyListSchema.infer

export const UntagResourceRequestSchema = type({
  ResourceARN: type(AmazonResourceNameSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the resource that you want to retrieve tags for.',
    ),
  ),
  TagKeys: type(TagKeyListSchema).and(
    type('unknown').describe('The tag keys to remove from the specified resource.'),
  ),
})

export type UntagResourceRequest = typeof UntagResourceRequestSchema.infer

export const UpdateHttpNamespaceResponseSchema = type({
  'OperationId?': type(OperationIdSchema).and(
    type('unknown').describe(
      'A value that you can use to determine whether the request completed successfully. To get the status of the operation, see <a href="https://docs.aws.amazon.com/cloud-map/latest/api/API_GetOperation.html">GetOperation</a>.',
    ),
  ),
})

export type UpdateHttpNamespaceResponse = typeof UpdateHttpNamespaceResponseSchema.infer

export const HttpNamespaceChangeSchema = type({
  Description: type(ResourceDescriptionSchema).and(
    type('unknown').describe('An updated description for the HTTP namespace.'),
  ),
}).describe('Updated properties for the HTTP namespace.')

export type HttpNamespaceChange = typeof HttpNamespaceChangeSchema.infer

export const UpdateHttpNamespaceRequestSchema = type({
  Id: type(ResourceIdSchema).and(
    type('unknown').describe('The ID of the namespace that you want to update.'),
  ),
  'UpdaterRequestId?': type(ResourceIdSchema).and(
    type('unknown').describe(
      'A unique string that identifies the request and that allows failed <code>UpdateHttpNamespace</code> requests to be retried without the risk of running the operation twice. <code>UpdaterRequestId</code> can be any unique string (for example, a date/timestamp).',
    ),
  ),
  Namespace: type(HttpNamespaceChangeSchema).and(
    type('unknown').describe('Updated properties for the the HTTP namespace.'),
  ),
})

export type UpdateHttpNamespaceRequest = typeof UpdateHttpNamespaceRequestSchema.infer

export const CustomHealthStatusSchema = type("'HEALTHY' | 'UNHEALTHY'")

export type CustomHealthStatus = typeof CustomHealthStatusSchema.infer

export const UpdateInstanceCustomHealthStatusRequestSchema = type({
  ServiceId: type(ResourceIdSchema).and(
    type('unknown').describe(
      'The ID of the service that includes the configuration for the custom health check that you want to change the status for.',
    ),
  ),
  InstanceId: type(ResourceIdSchema).and(
    type('unknown').describe(
      'The ID of the instance that you want to change the health status for.',
    ),
  ),
  Status: type(CustomHealthStatusSchema).and(
    type('unknown').describe(
      'The new status of the instance, <code>HEALTHY</code> or <code>UNHEALTHY</code>.',
    ),
  ),
})

export type UpdateInstanceCustomHealthStatusRequest =
  typeof UpdateInstanceCustomHealthStatusRequestSchema.infer

export const CustomHealthNotFoundSchema = type('unknown')

export type CustomHealthNotFound = typeof CustomHealthNotFoundSchema.infer

export const UpdatePrivateDnsNamespaceResponseSchema = type({
  'OperationId?': type(OperationIdSchema).and(
    type('unknown').describe(
      'A value that you can use to determine whether the request completed successfully. To get the status of the operation, see <a href="https://docs.aws.amazon.com/cloud-map/latest/api/API_GetOperation.html">GetOperation</a>.',
    ),
  ),
})

export type UpdatePrivateDnsNamespaceResponse = typeof UpdatePrivateDnsNamespaceResponseSchema.infer

export const SOAChangeSchema = type({
  TTL: type(RecordTTLSchema).and(
    type('unknown').describe('The updated time to live (TTL) for purposes of negative caching.'),
  ),
}).describe('Updated Start of Authority (SOA) properties for a public or private DNS namespace.')

export type SOAChange = typeof SOAChangeSchema.infer

export const PrivateDnsPropertiesMutableChangeSchema = type({
  SOA: type(SOAChangeSchema).and(
    type('unknown').describe(
      'Updated fields for the Start of Authority (SOA) record for the hosted zone for the private DNS namespace.',
    ),
  ),
}).describe('Updated DNS properties for the private DNS namespace.')

export type PrivateDnsPropertiesMutableChange = typeof PrivateDnsPropertiesMutableChangeSchema.infer

export const PrivateDnsNamespacePropertiesChangeSchema = type({
  DnsProperties: type(PrivateDnsPropertiesMutableChangeSchema).and(
    type('unknown').describe('Updated DNS properties for the private DNS namespace.'),
  ),
}).describe('Updated properties for the private DNS namespace.')

export type PrivateDnsNamespacePropertiesChange =
  typeof PrivateDnsNamespacePropertiesChangeSchema.infer

export const PrivateDnsNamespaceChangeSchema = type({
  'Description?': type(ResourceDescriptionSchema).and(
    type('unknown').describe('An updated description for the private DNS namespace.'),
  ),
  'Properties?': type(PrivateDnsNamespacePropertiesChangeSchema).and(
    type('unknown').describe('Properties to be updated in the private DNS namespace.'),
  ),
}).describe('Updated properties for the private DNS namespace.')

export type PrivateDnsNamespaceChange = typeof PrivateDnsNamespaceChangeSchema.infer

export const UpdatePrivateDnsNamespaceRequestSchema = type({
  Id: type(ResourceIdSchema).and(
    type('unknown').describe('The ID of the namespace that you want to update.'),
  ),
  'UpdaterRequestId?': type(ResourceIdSchema).and(
    type('unknown').describe(
      'A unique string that identifies the request and that allows failed <code>UpdatePrivateDnsNamespace</code> requests to be retried without the risk of running the operation twice. <code>UpdaterRequestId</code> can be any unique string (for example, a date/timestamp).',
    ),
  ),
  Namespace: type(PrivateDnsNamespaceChangeSchema).and(
    type('unknown').describe('Updated properties for the private DNS namespace.'),
  ),
})

export type UpdatePrivateDnsNamespaceRequest = typeof UpdatePrivateDnsNamespaceRequestSchema.infer

export const UpdatePublicDnsNamespaceResponseSchema = type({
  'OperationId?': type(OperationIdSchema).and(
    type('unknown').describe(
      'A value that you can use to determine whether the request completed successfully. To get the status of the operation, see <a href="https://docs.aws.amazon.com/cloud-map/latest/api/API_GetOperation.html">GetOperation</a>.',
    ),
  ),
})

export type UpdatePublicDnsNamespaceResponse = typeof UpdatePublicDnsNamespaceResponseSchema.infer

export const PublicDnsPropertiesMutableChangeSchema = type({
  SOA: type(SOAChangeSchema).and(
    type('unknown').describe(
      'Updated fields for the Start of Authority (SOA) record for the hosted zone for the public DNS namespace.',
    ),
  ),
}).describe('Updated DNS properties for the public DNS namespace.')

export type PublicDnsPropertiesMutableChange = typeof PublicDnsPropertiesMutableChangeSchema.infer

export const PublicDnsNamespacePropertiesChangeSchema = type({
  DnsProperties: type(PublicDnsPropertiesMutableChangeSchema).and(
    type('unknown').describe(
      'Updated DNS properties for the hosted zone for the public DNS namespace.',
    ),
  ),
}).describe('Updated properties for the public DNS namespace.')

export type PublicDnsNamespacePropertiesChange =
  typeof PublicDnsNamespacePropertiesChangeSchema.infer

export const PublicDnsNamespaceChangeSchema = type({
  'Description?': type(ResourceDescriptionSchema).and(
    type('unknown').describe('An updated description for the public DNS namespace.'),
  ),
  'Properties?': type(PublicDnsNamespacePropertiesChangeSchema).and(
    type('unknown').describe('Properties to be updated in the public DNS namespace.'),
  ),
}).describe('Updated properties for the public DNS namespace.')

export type PublicDnsNamespaceChange = typeof PublicDnsNamespaceChangeSchema.infer

export const UpdatePublicDnsNamespaceRequestSchema = type({
  Id: type(ResourceIdSchema).and(
    type('unknown').describe('The ID of the namespace being updated.'),
  ),
  'UpdaterRequestId?': type(ResourceIdSchema).and(
    type('unknown').describe(
      'A unique string that identifies the request and that allows failed <code>UpdatePublicDnsNamespace</code> requests to be retried without the risk of running the operation twice. <code>UpdaterRequestId</code> can be any unique string (for example, a date/timestamp).',
    ),
  ),
  Namespace: type(PublicDnsNamespaceChangeSchema).and(
    type('unknown').describe('Updated properties for the public DNS namespace.'),
  ),
})

export type UpdatePublicDnsNamespaceRequest = typeof UpdatePublicDnsNamespaceRequestSchema.infer

export const UpdateServiceResponseSchema = type({
  'OperationId?': type(OperationIdSchema).and(
    type('unknown').describe(
      'A value that you can use to determine whether the request completed successfully. To get the status of the operation, see <a href="https://docs.aws.amazon.com/cloud-map/latest/api/API_GetOperation.html">GetOperation</a>.',
    ),
  ),
})

export type UpdateServiceResponse = typeof UpdateServiceResponseSchema.infer

export const DnsConfigChangeSchema = type({
  DnsRecords: type(DnsRecordListSchema).and(
    type('unknown').describe(
      'An array that contains one <code>DnsRecord</code> object for each Route 53 record that you want Cloud Map to create when you register an instance.',
    ),
  ),
}).describe(
  'A complex type that contains information about changes to the Route 53 DNS records that Cloud Map creates when you register an instance.',
)

export type DnsConfigChange = typeof DnsConfigChangeSchema.infer

export const ServiceChangeSchema = type({
  'Description?': type(ResourceDescriptionSchema).and(
    type('unknown').describe('A description for the service.'),
  ),
  'DnsConfig?': type(DnsConfigChangeSchema).and(
    type('unknown').describe(
      'Information about the Route 53 DNS records that you want Cloud Map to create when you register an instance.',
    ),
  ),
  'HealthCheckConfig?': type(HealthCheckConfigSchema).and(
    type('unknown').describe(
      ' <i>Public DNS and HTTP namespaces only.</i> Settings for an optional health check. If you specify settings for a health check, Cloud Map associates the health check with the records that you specify in <code>DnsConfig</code>.',
    ),
  ),
}).describe('A complex type that contains changes to an existing service.')

export type ServiceChange = typeof ServiceChangeSchema.infer

export const UpdateServiceRequestSchema = type({
  Id: type(ResourceIdSchema).and(
    type('unknown').describe('The ID of the service that you want to update.'),
  ),
  Service: type(ServiceChangeSchema).and(
    type('unknown').describe('A complex type that contains the new settings for the service.'),
  ),
})

export type UpdateServiceRequest = typeof UpdateServiceRequestSchema.infer

export const AttrKeySchema = type('string')
  .and(/^[a-zA-Z0-9!-~]+$/)
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))

export type AttrKey = typeof AttrKeySchema.infer

export const OperationTargetTypeSchema = type("'NAMESPACE' | 'SERVICE' | 'INSTANCE'")

export type OperationTargetType = typeof OperationTargetTypeSchema.infer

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

export const postXAmzTargetRoute53AutoNamingV20170314CreateHttpNamespaceHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Route53AutoNaming_v20170314.CreateHttpNamespace'",
    })['~standard'],
  },
  json: { '~standard': CreateHttpNamespaceRequestSchema['~standard'] },
  response: { '~standard': CreateHttpNamespaceResponseSchema['~standard'] },
})

export const postXAmzTargetRoute53AutoNamingV20170314CreatePrivateDnsNamespaceHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'Route53AutoNaming_v20170314.CreatePrivateDnsNamespace'",
      })['~standard'],
    },
    json: { '~standard': CreatePrivateDnsNamespaceRequestSchema['~standard'] },
    response: { '~standard': CreatePrivateDnsNamespaceResponseSchema['~standard'] },
  })

export const postXAmzTargetRoute53AutoNamingV20170314CreatePublicDnsNamespaceHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'Route53AutoNaming_v20170314.CreatePublicDnsNamespace'",
      })['~standard'],
    },
    json: { '~standard': CreatePublicDnsNamespaceRequestSchema['~standard'] },
    response: { '~standard': CreatePublicDnsNamespaceResponseSchema['~standard'] },
  })

export const postXAmzTargetRoute53AutoNamingV20170314CreateServiceHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Route53AutoNaming_v20170314.CreateService'",
    })['~standard'],
  },
  json: { '~standard': CreateServiceRequestSchema['~standard'] },
  response: { '~standard': CreateServiceResponseSchema['~standard'] },
})

export const postXAmzTargetRoute53AutoNamingV20170314DeleteNamespaceHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Route53AutoNaming_v20170314.DeleteNamespace'",
    })['~standard'],
  },
  json: { '~standard': DeleteNamespaceRequestSchema['~standard'] },
  response: { '~standard': DeleteNamespaceResponseSchema['~standard'] },
})

export const postXAmzTargetRoute53AutoNamingV20170314DeleteServiceHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Route53AutoNaming_v20170314.DeleteService'",
    })['~standard'],
  },
  json: { '~standard': DeleteServiceRequestSchema['~standard'] },
  response: { '~standard': DeleteServiceResponseSchema['~standard'] },
})

export const postXAmzTargetRoute53AutoNamingV20170314DeregisterInstanceHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Route53AutoNaming_v20170314.DeregisterInstance'",
    })['~standard'],
  },
  json: { '~standard': DeregisterInstanceRequestSchema['~standard'] },
  response: { '~standard': DeregisterInstanceResponseSchema['~standard'] },
})

export const postXAmzTargetRoute53AutoNamingV20170314DiscoverInstancesHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Route53AutoNaming_v20170314.DiscoverInstances'",
    })['~standard'],
  },
  json: { '~standard': DiscoverInstancesRequestSchema['~standard'] },
  response: { '~standard': DiscoverInstancesResponseSchema['~standard'] },
})

export const postXAmzTargetRoute53AutoNamingV20170314GetInstanceHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Route53AutoNaming_v20170314.GetInstance'",
    })['~standard'],
  },
  json: { '~standard': GetInstanceRequestSchema['~standard'] },
  response: { '~standard': GetInstanceResponseSchema['~standard'] },
})

export const postXAmzTargetRoute53AutoNamingV20170314GetInstancesHealthStatusHandler =
  defineHandler({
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
        'x-amz-target': "'Route53AutoNaming_v20170314.GetInstancesHealthStatus'",
      })['~standard'],
    },
    json: { '~standard': GetInstancesHealthStatusRequestSchema['~standard'] },
    response: { '~standard': GetInstancesHealthStatusResponseSchema['~standard'] },
  })

export const postXAmzTargetRoute53AutoNamingV20170314GetNamespaceHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Route53AutoNaming_v20170314.GetNamespace'",
    })['~standard'],
  },
  json: { '~standard': GetNamespaceRequestSchema['~standard'] },
  response: { '~standard': GetNamespaceResponseSchema['~standard'] },
})

export const postXAmzTargetRoute53AutoNamingV20170314GetOperationHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Route53AutoNaming_v20170314.GetOperation'",
    })['~standard'],
  },
  json: { '~standard': GetOperationRequestSchema['~standard'] },
  response: { '~standard': GetOperationResponseSchema['~standard'] },
})

export const postXAmzTargetRoute53AutoNamingV20170314GetServiceHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Route53AutoNaming_v20170314.GetService'",
    })['~standard'],
  },
  json: { '~standard': GetServiceRequestSchema['~standard'] },
  response: { '~standard': GetServiceResponseSchema['~standard'] },
})

export const postXAmzTargetRoute53AutoNamingV20170314ListInstancesHandler = defineHandler({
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
      'x-amz-target': "'Route53AutoNaming_v20170314.ListInstances'",
    })['~standard'],
  },
  json: { '~standard': ListInstancesRequestSchema['~standard'] },
  response: { '~standard': ListInstancesResponseSchema['~standard'] },
})

export const postXAmzTargetRoute53AutoNamingV20170314ListNamespacesHandler = defineHandler({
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
      'x-amz-target': "'Route53AutoNaming_v20170314.ListNamespaces'",
    })['~standard'],
  },
  json: { '~standard': ListNamespacesRequestSchema['~standard'] },
  response: { '~standard': ListNamespacesResponseSchema['~standard'] },
})

export const postXAmzTargetRoute53AutoNamingV20170314ListOperationsHandler = defineHandler({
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
      'x-amz-target': "'Route53AutoNaming_v20170314.ListOperations'",
    })['~standard'],
  },
  json: { '~standard': ListOperationsRequestSchema['~standard'] },
  response: { '~standard': ListOperationsResponseSchema['~standard'] },
})

export const postXAmzTargetRoute53AutoNamingV20170314ListServicesHandler = defineHandler({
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
      'x-amz-target': "'Route53AutoNaming_v20170314.ListServices'",
    })['~standard'],
  },
  json: { '~standard': ListServicesRequestSchema['~standard'] },
  response: { '~standard': ListServicesResponseSchema['~standard'] },
})

export const postXAmzTargetRoute53AutoNamingV20170314ListTagsForResourceHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Route53AutoNaming_v20170314.ListTagsForResource'",
    })['~standard'],
  },
  json: { '~standard': ListTagsForResourceRequestSchema['~standard'] },
  response: { '~standard': ListTagsForResourceResponseSchema['~standard'] },
})

export const postXAmzTargetRoute53AutoNamingV20170314RegisterInstanceHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Route53AutoNaming_v20170314.RegisterInstance'",
    })['~standard'],
  },
  json: { '~standard': RegisterInstanceRequestSchema['~standard'] },
  response: { '~standard': RegisterInstanceResponseSchema['~standard'] },
})

export const postXAmzTargetRoute53AutoNamingV20170314TagResourceHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Route53AutoNaming_v20170314.TagResource'",
    })['~standard'],
  },
  json: { '~standard': TagResourceRequestSchema['~standard'] },
  response: { '~standard': TagResourceResponseSchema['~standard'] },
})

export const postXAmzTargetRoute53AutoNamingV20170314UntagResourceHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Route53AutoNaming_v20170314.UntagResource'",
    })['~standard'],
  },
  json: { '~standard': UntagResourceRequestSchema['~standard'] },
  response: { '~standard': UntagResourceResponseSchema['~standard'] },
})

export const postXAmzTargetRoute53AutoNamingV20170314UpdateHttpNamespaceHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Route53AutoNaming_v20170314.UpdateHttpNamespace'",
    })['~standard'],
  },
  json: { '~standard': UpdateHttpNamespaceRequestSchema['~standard'] },
  response: { '~standard': UpdateHttpNamespaceResponseSchema['~standard'] },
})

export const postXAmzTargetRoute53AutoNamingV20170314UpdateInstanceCustomHealthStatusHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'Route53AutoNaming_v20170314.UpdateInstanceCustomHealthStatus'",
      })['~standard'],
    },
    json: { '~standard': UpdateInstanceCustomHealthStatusRequestSchema['~standard'] },
  })

export const postXAmzTargetRoute53AutoNamingV20170314UpdatePrivateDnsNamespaceHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'Route53AutoNaming_v20170314.UpdatePrivateDnsNamespace'",
      })['~standard'],
    },
    json: { '~standard': UpdatePrivateDnsNamespaceRequestSchema['~standard'] },
    response: { '~standard': UpdatePrivateDnsNamespaceResponseSchema['~standard'] },
  })

export const postXAmzTargetRoute53AutoNamingV20170314UpdatePublicDnsNamespaceHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'Route53AutoNaming_v20170314.UpdatePublicDnsNamespace'",
      })['~standard'],
    },
    json: { '~standard': UpdatePublicDnsNamespaceRequestSchema['~standard'] },
    response: { '~standard': UpdatePublicDnsNamespaceResponseSchema['~standard'] },
  })

export const postXAmzTargetRoute53AutoNamingV20170314UpdateServiceHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Route53AutoNaming_v20170314.UpdateService'",
    })['~standard'],
  },
  json: { '~standard': UpdateServiceRequestSchema['~standard'] },
  response: { '~standard': UpdateServiceResponseSchema['~standard'] },
})
