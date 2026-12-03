import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const OperationIdSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(255)),
  v.metadata({ ref: 'OperationId' }),
)

export type OperationId = v.InferOutput<typeof OperationIdSchema>

export const CreateHttpNamespaceResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        OperationId: v.intersect([
          OperationIdSchema,
          v.pipe(
            v.any(),
            v.description(
              'A value that you can use to determine whether the request completed successfully. To get the status of the operation, see <a href="https://docs.aws.amazon.com/cloud-map/latest/api/API_GetOperation.html">GetOperation</a>.',
            ),
          ),
        ]),
      }),
    ),
    v.metadata({ examples: [{ OperationId: 'httpvoqozuhfet5kzxoxg-a-response-example' }] }),
  ),
  v.metadata({ ref: 'CreateHttpNamespaceResponse' }),
)

export type CreateHttpNamespaceResponse = v.InferOutput<typeof CreateHttpNamespaceResponseSchema>

export const NamespaceNameHttpSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[!-~]{1,1024}$/), v.maxCodePoints(1024)),
  v.metadata({ ref: 'NamespaceNameHttp' }),
)

export type NamespaceNameHttp = v.InferOutput<typeof NamespaceNameHttpSchema>

export const ResourceIdSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(64)),
  v.metadata({ ref: 'ResourceId' }),
)

export type ResourceId = v.InferOutput<typeof ResourceIdSchema>

export const ResourceDescriptionSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(1024)),
  v.metadata({ ref: 'ResourceDescription' }),
)

export type ResourceDescription = v.InferOutput<typeof ResourceDescriptionSchema>

export const TagKeySchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
  v.metadata({ ref: 'TagKey' }),
)

export type TagKey = v.InferOutput<typeof TagKeySchema>

export const TagValueSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(256)),
  v.metadata({ ref: 'TagValue' }),
)

export type TagValue = v.InferOutput<typeof TagValueSchema>

export const TagSchema = v.pipe(
  v.pipe(
    v.object({
      Key: v.intersect([
        TagKeySchema,
        v.pipe(v.any(), v.description('The key identifier, or name, of the tag.')),
      ]),
      Value: v.intersect([
        TagValueSchema,
        v.pipe(
          v.any(),
          v.description(
            "The string value that's associated with the key of the tag. You can set the value of a tag to an empty string, but you can't set the value of a tag to null.",
          ),
        ),
      ]),
    }),
    v.description("A custom key-value pair that's associated with a resource."),
  ),
  v.metadata({ ref: 'Tag' }),
)

export type Tag = v.InferOutput<typeof TagSchema>

export const TagListSchema = v.pipe(
  v.pipe(v.array(TagSchema), v.minLength(0), v.maxLength(200)),
  v.metadata({ ref: 'TagList' }),
)

export type TagList = v.InferOutput<typeof TagListSchema>

export const CreateHttpNamespaceRequestSchema = v.pipe(
  v.object({
    Name: v.intersect([
      NamespaceNameHttpSchema,
      v.pipe(v.any(), v.description('The name that you want to assign to this namespace.')),
    ]),
    CreatorRequestId: v.optional(
      v.intersect([
        ResourceIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'A unique string that identifies the request and that allows failed <code>CreateHttpNamespace</code> requests to be retried without the risk of running the operation twice. <code>CreatorRequestId</code> can be any unique string (for example, a date/time stamp).',
          ),
        ),
      ]),
    ),
    Description: v.optional(
      v.intersect([
        ResourceDescriptionSchema,
        v.pipe(v.any(), v.description('A description for the namespace.')),
      ]),
    ),
    Tags: v.optional(
      v.intersect([
        TagListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The tags to add to the namespace. Each tag consists of a key and an optional value that you define. Tags keys can be up to 128 characters in length, and tag values can be up to 256 characters in length.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'CreateHttpNamespaceRequest' }),
)

export type CreateHttpNamespaceRequest = v.InferOutput<typeof CreateHttpNamespaceRequestSchema>

export const InvalidInputSchema = v.pipe(v.any(), v.metadata({ ref: 'InvalidInput' }))

export type InvalidInput = v.InferOutput<typeof InvalidInputSchema>

export const NamespaceAlreadyExistsSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'NamespaceAlreadyExists' }),
)

export type NamespaceAlreadyExists = v.InferOutput<typeof NamespaceAlreadyExistsSchema>

export const ResourceLimitExceededSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ResourceLimitExceeded' }),
)

export type ResourceLimitExceeded = v.InferOutput<typeof ResourceLimitExceededSchema>

export const DuplicateRequestSchema = v.pipe(v.any(), v.metadata({ ref: 'DuplicateRequest' }))

export type DuplicateRequest = v.InferOutput<typeof DuplicateRequestSchema>

export const TooManyTagsExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'TooManyTagsException' }),
)

export type TooManyTagsException = v.InferOutput<typeof TooManyTagsExceptionSchema>

export const CreatePrivateDnsNamespaceResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        OperationId: v.intersect([
          OperationIdSchema,
          v.pipe(
            v.any(),
            v.description(
              'A value that you can use to determine whether the request completed successfully. To get the status of the operation, see <a href="https://docs.aws.amazon.com/cloud-map/latest/api/API_GetOperation.html">GetOperation</a>.',
            ),
          ),
        ]),
      }),
    ),
    v.metadata({ examples: [{ OperationId: 'gv4g5meo7ndmeh4fqskygvk23d2fijwa-k9302yzd' }] }),
  ),
  v.metadata({ ref: 'CreatePrivateDnsNamespaceResponse' }),
)

export type CreatePrivateDnsNamespaceResponse = v.InferOutput<
  typeof CreatePrivateDnsNamespaceResponseSchema
>

export const NamespaceNamePrivateSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[!-~]{1,253}$/), v.maxCodePoints(253)),
  v.metadata({ ref: 'NamespaceNamePrivate' }),
)

export type NamespaceNamePrivate = v.InferOutput<typeof NamespaceNamePrivateSchema>

export const RecordTTLSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647)),
  v.metadata({ ref: 'RecordTTL' }),
)

export type RecordTTL = v.InferOutput<typeof RecordTTLSchema>

export const SOASchema = v.pipe(
  v.pipe(
    v.object({
      TTL: v.intersect([
        RecordTTLSchema,
        v.pipe(v.any(), v.description('The time to live (TTL) for purposes of negative caching.')),
      ]),
    }),
    v.description('Start of Authority (SOA) properties for a public or private DNS namespace.'),
  ),
  v.metadata({ ref: 'SOA' }),
)

export type SOA = v.InferOutput<typeof SOASchema>

export const PrivateDnsPropertiesMutableSchema = v.pipe(
  v.pipe(
    v.object({
      SOA: v.intersect([
        SOASchema,
        v.pipe(
          v.any(),
          v.description(
            'Fields for the Start of Authority (SOA) record for the hosted zone for the private DNS namespace.',
          ),
        ),
      ]),
    }),
    v.description('DNS properties for the private DNS namespace.'),
  ),
  v.metadata({ ref: 'PrivateDnsPropertiesMutable' }),
)

export type PrivateDnsPropertiesMutable = v.InferOutput<typeof PrivateDnsPropertiesMutableSchema>

export const PrivateDnsNamespacePropertiesSchema = v.pipe(
  v.pipe(
    v.object({
      DnsProperties: v.intersect([
        PrivateDnsPropertiesMutableSchema,
        v.pipe(v.any(), v.description('DNS properties for the private DNS namespace.')),
      ]),
    }),
    v.description('DNS properties for the private DNS namespace.'),
  ),
  v.metadata({ ref: 'PrivateDnsNamespaceProperties' }),
)

export type PrivateDnsNamespaceProperties = v.InferOutput<
  typeof PrivateDnsNamespacePropertiesSchema
>

export const CreatePrivateDnsNamespaceRequestSchema = v.pipe(
  v.object({
    Name: v.intersect([
      NamespaceNamePrivateSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name that you want to assign to this namespace. When you create a private DNS namespace, Cloud Map automatically creates an Amazon Route 53 private hosted zone that has the same name as the namespace.',
        ),
      ),
    ]),
    CreatorRequestId: v.optional(
      v.intersect([
        ResourceIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'A unique string that identifies the request and that allows failed <code>CreatePrivateDnsNamespace</code> requests to be retried without the risk of running the operation twice. <code>CreatorRequestId</code> can be any unique string (for example, a date/timestamp).',
          ),
        ),
      ]),
    ),
    Description: v.optional(
      v.intersect([
        ResourceDescriptionSchema,
        v.pipe(v.any(), v.description('A description for the namespace.')),
      ]),
    ),
    Vpc: v.intersect([
      ResourceIdSchema,
      v.pipe(
        v.any(),
        v.description('The ID of the Amazon VPC that you want to associate the namespace with.'),
      ),
    ]),
    Tags: v.optional(
      v.intersect([
        TagListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The tags to add to the namespace. Each tag consists of a key and an optional value that you define. Tags keys can be up to 128 characters in length, and tag values can be up to 256 characters in length.',
          ),
        ),
      ]),
    ),
    Properties: v.optional(
      v.intersect([
        PrivateDnsNamespacePropertiesSchema,
        v.pipe(v.any(), v.description('Properties for the private DNS namespace.')),
      ]),
    ),
  }),
  v.metadata({ ref: 'CreatePrivateDnsNamespaceRequest' }),
)

export type CreatePrivateDnsNamespaceRequest = v.InferOutput<
  typeof CreatePrivateDnsNamespaceRequestSchema
>

export const CreatePublicDnsNamespaceResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        OperationId: v.intersect([
          OperationIdSchema,
          v.pipe(
            v.any(),
            v.description(
              'A value that you can use to determine whether the request completed successfully. To get the status of the operation, see <a href="https://docs.aws.amazon.com/cloud-map/latest/api/API_GetOperation.html">GetOperation</a>.',
            ),
          ),
        ]),
      }),
    ),
    v.metadata({ examples: [{ OperationId: 'dns2voqozuhfet5kzxoxg-a-response-example' }] }),
  ),
  v.metadata({ ref: 'CreatePublicDnsNamespaceResponse' }),
)

export type CreatePublicDnsNamespaceResponse = v.InferOutput<
  typeof CreatePublicDnsNamespaceResponseSchema
>

export const NamespaceNamePublicSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^([a-zA-Z0-9]([a-zA-Z0-9\-]{0,61}[a-zA-Z0-9])?\.)+[a-zA-Z0-9]([a-zA-Z0-9\-]{0,61}[a-zA-Z0-9])?$/,
    ),
    v.maxCodePoints(253),
  ),
  v.metadata({ ref: 'NamespaceNamePublic' }),
)

export type NamespaceNamePublic = v.InferOutput<typeof NamespaceNamePublicSchema>

export const PublicDnsPropertiesMutableSchema = v.pipe(
  v.pipe(
    v.object({
      SOA: v.intersect([
        SOASchema,
        v.pipe(
          v.any(),
          v.description(
            'Start of Authority (SOA) record for the hosted zone for the public DNS namespace.',
          ),
        ),
      ]),
    }),
    v.description('DNS properties for the public DNS namespace.'),
  ),
  v.metadata({ ref: 'PublicDnsPropertiesMutable' }),
)

export type PublicDnsPropertiesMutable = v.InferOutput<typeof PublicDnsPropertiesMutableSchema>

export const PublicDnsNamespacePropertiesSchema = v.pipe(
  v.pipe(
    v.object({
      DnsProperties: v.intersect([
        PublicDnsPropertiesMutableSchema,
        v.pipe(v.any(), v.description('DNS properties for the public DNS namespace.')),
      ]),
    }),
    v.description('DNS properties for the public DNS namespace.'),
  ),
  v.metadata({ ref: 'PublicDnsNamespaceProperties' }),
)

export type PublicDnsNamespaceProperties = v.InferOutput<typeof PublicDnsNamespacePropertiesSchema>

export const CreatePublicDnsNamespaceRequestSchema = v.pipe(
  v.object({
    Name: v.intersect([
      NamespaceNamePublicSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The name that you want to assign to this namespace.</p> <note> <p>Do not include sensitive information in the name. The name is publicly available using DNS queries.</p> </note>',
        ),
      ),
    ]),
    CreatorRequestId: v.optional(
      v.intersect([
        ResourceIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'A unique string that identifies the request and that allows failed <code>CreatePublicDnsNamespace</code> requests to be retried without the risk of running the operation twice. <code>CreatorRequestId</code> can be any unique string (for example, a date/timestamp).',
          ),
        ),
      ]),
    ),
    Description: v.optional(
      v.intersect([
        ResourceDescriptionSchema,
        v.pipe(v.any(), v.description('A description for the namespace.')),
      ]),
    ),
    Tags: v.optional(
      v.intersect([
        TagListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The tags to add to the namespace. Each tag consists of a key and an optional value that you define. Tags keys can be up to 128 characters in length, and tag values can be up to 256 characters in length.',
          ),
        ),
      ]),
    ),
    Properties: v.optional(
      v.intersect([
        PublicDnsNamespacePropertiesSchema,
        v.pipe(v.any(), v.description('Properties for the public DNS namespace.')),
      ]),
    ),
  }),
  v.metadata({ ref: 'CreatePublicDnsNamespaceRequest' }),
)

export type CreatePublicDnsNamespaceRequest = v.InferOutput<
  typeof CreatePublicDnsNamespaceRequestSchema
>

export const ArnSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(255)),
  v.metadata({ ref: 'Arn' }),
)

export type Arn = v.InferOutput<typeof ArnSchema>

export const ServiceNameSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /((?=^.{1,127}$)^([a-zA-Z0-9_][a-zA-Z0-9-_]{0,61}[a-zA-Z0-9_]|[a-zA-Z0-9])(\.([a-zA-Z0-9_][a-zA-Z0-9-_]{0,61}[a-zA-Z0-9_]|[a-zA-Z0-9]))*$)|(^\.$)/,
    ),
  ),
  v.metadata({ ref: 'ServiceName' }),
)

export type ServiceName = v.InferOutput<typeof ServiceNameSchema>

export const ResourceCountSchema = v.pipe(
  v.pipe(v.number(), v.integer()),
  v.metadata({ ref: 'ResourceCount' }),
)

export type ResourceCount = v.InferOutput<typeof ResourceCountSchema>

export const RoutingPolicySchema = v.pipe(
  v.picklist(['MULTIVALUE', 'WEIGHTED']),
  v.metadata({ ref: 'RoutingPolicy' }),
)

export type RoutingPolicy = v.InferOutput<typeof RoutingPolicySchema>

export const RecordTypeSchema = v.pipe(
  v.picklist(['SRV', 'A', 'AAAA', 'CNAME']),
  v.metadata({ ref: 'RecordType' }),
)

export type RecordType = v.InferOutput<typeof RecordTypeSchema>

export const DnsRecordSchema = v.pipe(
  v.pipe(
    v.object({
      Type: v.intersect([
        RecordTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The type of the resource, which indicates the type of value that Route 53 returns in response to DNS queries. You can specify values for <code>Type</code> in the following combinations:</p> <ul> <li> <p> <b> <code>A</code> </b> </p> </li> <li> <p> <b> <code>AAAA</code> </b> </p> </li> <li> <p> <b> <code>A</code> </b> and <b> <code>AAAA</code> </b> </p> </li> <li> <p> <b> <code>SRV</code> </b> </p> </li> <li> <p> <b> <code>CNAME</code> </b> </p> </li> </ul> <p>If you want Cloud Map to create a Route 53 alias record when you register an instance, specify <code>A</code> or <code>AAAA</code> for <code>Type</code>.</p> <p>You specify other settings, such as the IP address for <code>A</code> and <code>AAAA</code> records, when you register an instance. For more information, see <a href="https://docs.aws.amazon.com/cloud-map/latest/api/API_RegisterInstance.html">RegisterInstance</a>.</p> <p>The following values are supported:</p> <dl> <dt>A</dt> <dd> <p>Route 53 returns the IP address of the resource in IPv4 format, such as 192.0.2.44.</p> </dd> <dt>AAAA</dt> <dd> <p>Route 53 returns the IP address of the resource in IPv6 format, such as 2001:0db8:85a3:0000:0000:abcd:0001:2345.</p> </dd> <dt>CNAME</dt> <dd> <p>Route 53 returns the domain name of the resource, such as www.example.com. Note the following:</p> <ul> <li> <p>You specify the domain name that you want to route traffic to when you register an instance. For more information, see <a href="https://docs.aws.amazon.com/cloud-map/latest/api/API_RegisterInstance.html#cloudmap-RegisterInstance-request-Attributes">Attributes</a> in the topic <a href="https://docs.aws.amazon.com/cloud-map/latest/api/API_RegisterInstance.html">RegisterInstance</a>.</p> </li> <li> <p>You must specify <code>WEIGHTED</code> for the value of <code>RoutingPolicy</code>.</p> </li> <li> <p>You can\'t specify both <code>CNAME</code> for <code>Type</code> and settings for <code>HealthCheckConfig</code>. If you do, the request will fail with an <code>InvalidInput</code> error.</p> </li> </ul> </dd> <dt>SRV</dt> <dd> <p>Route 53 returns the value for an <code>SRV</code> record. The value for an <code>SRV</code> record uses the following values:</p> <p> <code>priority weight port service-hostname</code> </p> <p>Note the following about the values:</p> <ul> <li> <p>The values of <code>priority</code> and <code>weight</code> are both set to <code>1</code> and can\'t be changed. </p> </li> <li> <p>The value of <code>port</code> comes from the value that you specify for the <code>AWS_INSTANCE_PORT</code> attribute when you submit a <a href="https://docs.aws.amazon.com/cloud-map/latest/api/API_RegisterInstance.html">RegisterInstance</a> request.</p> </li> <li> <p>The value of <code>service-hostname</code> is a concatenation of the following values:</p> <ul> <li> <p>The value that you specify for <code>InstanceId</code> when you register an instance.</p> </li> <li> <p>The name of the service.</p> </li> <li> <p>The name of the namespace. </p> </li> </ul> <p>For example, if the value of <code>InstanceId</code> is <code>test</code>, the name of the service is <code>backend</code>, and the name of the namespace is <code>example.com</code>, the value of <code>service-hostname</code> is the following:</p> <p> <code>test.backend.example.com</code> </p> </li> </ul> <p>If you specify settings for an <code>SRV</code> record, note the following:</p> <ul> <li> <p>If you specify values for <code>AWS_INSTANCE_IPV4</code>, <code>AWS_INSTANCE_IPV6</code>, or both in the <code>RegisterInstance</code> request, Cloud Map automatically creates <code>A</code> and/or <code>AAAA</code> records that have the same name as the value of <code>service-hostname</code> in the <code>SRV</code> record. You can ignore these records.</p> </li> <li> <p>If you\'re using a system that requires a specific <code>SRV</code> format, such as HAProxy, see the <a href="https://docs.aws.amazon.com/cloud-map/latest/api/API_CreateService.html#cloudmap-CreateService-request-Name">Name</a> element in the documentation about <code>CreateService</code> for information about how to specify the correct name format.</p> </li> </ul> </dd> </dl>',
          ),
        ),
      ]),
      TTL: v.intersect([
        RecordTTLSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The amount of time, in seconds, that you want DNS resolvers to cache the settings for this record.</p> <note> <p>Alias records don\'t include a TTL because Route 53 uses the TTL for the Amazon Web Services resource that an alias record routes traffic to. If you include the <code>AWS_ALIAS_DNS_NAME</code> attribute when you submit a <a href="https://docs.aws.amazon.com/cloud-map/latest/api/API_RegisterInstance.html">RegisterInstance</a> request, the <code>TTL</code> value is ignored. Always specify a TTL for the service; you can use a service to register instances that create either alias or non-alias records.</p> </note>',
          ),
        ),
      ]),
    }),
    v.description(
      'A complex type that contains information about the Route 53 DNS records that you want Cloud Map to create when you register an instance.',
    ),
  ),
  v.metadata({ ref: 'DnsRecord' }),
)

export type DnsRecord = v.InferOutput<typeof DnsRecordSchema>

export const DnsRecordListSchema = v.pipe(
  v.array(DnsRecordSchema),
  v.metadata({ ref: 'DnsRecordList' }),
)

export type DnsRecordList = v.InferOutput<typeof DnsRecordListSchema>

export const DnsConfigSchema = v.pipe(
  v.pipe(
    v.object({
      NamespaceId: v.optional(
        v.intersect([
          ResourceIdSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p> <i>Use NamespaceId in <a href="https://docs.aws.amazon.com/cloud-map/latest/api/API_Service.html">Service</a> instead.</i> </p> <p>The ID of the namespace to use for DNS configuration.</p>Top level attribute in request should be used to reference namespace-id',
            ),
            v.metadata({ deprecated: true }),
          ),
        ]),
      ),
      RoutingPolicy: v.optional(
        v.intersect([
          RoutingPolicySchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The routing policy that you want to apply to all Route 53 DNS records that Cloud Map creates when you register an instance and specify this service.</p> <note> <p>If you want to use this service to register instances that create alias records, specify <code>WEIGHTED</code> for the routing policy.</p> </note> <p>You can specify the following values:</p> <dl> <dt>MULTIVALUE</dt> <dd> <p>If you define a health check for the service and the health check is healthy, Route 53 returns the applicable value for up to eight instances.</p> <p>For example, suppose that the service includes configurations for one <code>A</code> record and a health check. You use the service to register 10 instances. Route 53 responds to DNS queries with IP addresses for up to eight healthy instances. If fewer than eight instances are healthy, Route 53 responds to every DNS query with the IP addresses for all of the healthy instances.</p> <p>If you don\'t define a health check for the service, Route 53 assumes that all instances are healthy and returns the values for up to eight instances.</p> <p>For more information about the multivalue routing policy, see <a href="https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/routing-policy.html#routing-policy-multivalue">Multivalue Answer Routing</a> in the <i>Route 53 Developer Guide</i>.</p> </dd> <dt>WEIGHTED</dt> <dd> <p>Route 53 returns the applicable value from one randomly selected instance from among the instances that you registered using the same service. Currently, all records have the same weight, so you can\'t route more or less traffic to any instances.</p> <p>For example, suppose that the service includes configurations for one <code>A</code> record and a health check. You use the service to register 10 instances. Route 53 responds to DNS queries with the IP address for one randomly selected instance from among the healthy instances. If no instances are healthy, Route 53 responds to DNS queries as if all of the instances were healthy.</p> <p>If you don\'t define a health check for the service, Route 53 assumes that all instances are healthy and returns the applicable value for one randomly selected instance.</p> <p>For more information about the weighted routing policy, see <a href="https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/routing-policy.html#routing-policy-weighted">Weighted Routing</a> in the <i>Route 53 Developer Guide</i>.</p> </dd> </dl>',
            ),
          ),
        ]),
      ),
      DnsRecords: v.intersect([
        DnsRecordListSchema,
        v.pipe(
          v.any(),
          v.description(
            'An array that contains one <code>DnsRecord</code> object for each Route 53 DNS record that you want Cloud Map to create when you register an instance.',
          ),
        ),
      ]),
    }),
    v.description(
      '<p>A complex type that contains information about the Amazon Route 53 DNS records that you want Cloud Map to create when you register an instance.</p> <important> <p>The record types of a service can only be changed by deleting the service and recreating it with a new <code>Dnsconfig</code>.</p> </important>',
    ),
  ),
  v.metadata({ ref: 'DnsConfig' }),
)

export type DnsConfig = v.InferOutput<typeof DnsConfigSchema>

export const ServiceTypeSchema = v.pipe(
  v.picklist(['HTTP', 'DNS_HTTP', 'DNS']),
  v.metadata({ ref: 'ServiceType' }),
)

export type ServiceType = v.InferOutput<typeof ServiceTypeSchema>

export const HealthCheckTypeSchema = v.pipe(
  v.picklist(['HTTP', 'HTTPS', 'TCP']),
  v.metadata({ ref: 'HealthCheckType' }),
)

export type HealthCheckType = v.InferOutput<typeof HealthCheckTypeSchema>

export const ResourcePathSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(255)),
  v.metadata({ ref: 'ResourcePath' }),
)

export type ResourcePath = v.InferOutput<typeof ResourcePathSchema>

export const FailureThresholdSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(10)),
  v.metadata({ ref: 'FailureThreshold' }),
)

export type FailureThreshold = v.InferOutput<typeof FailureThresholdSchema>

export const HealthCheckConfigSchema = v.pipe(
  v.pipe(
    v.object({
      Type: v.intersect([
        HealthCheckTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The type of health check that you want to create, which indicates how Route 53 determines whether an endpoint is healthy.</p> <important> <p>You can\'t change the value of <code>Type</code> after you create a health check.</p> </important> <p>You can create the following types of health checks:</p> <ul> <li> <p> <b>HTTP</b>: Route 53 tries to establish a TCP connection. If successful, Route 53 submits an HTTP request and waits for an HTTP status code of 200 or greater and less than 400.</p> </li> <li> <p> <b>HTTPS</b>: Route 53 tries to establish a TCP connection. If successful, Route 53 submits an HTTPS request and waits for an HTTP status code of 200 or greater and less than 400.</p> <important> <p>If you specify HTTPS for the value of <code>Type</code>, the endpoint must support TLS v1.0 or later.</p> </important> </li> <li> <p> <b>TCP</b>: Route 53 tries to establish a TCP connection.</p> <p>If you specify <code>TCP</code> for <code>Type</code>, don\'t specify a value for <code>ResourcePath</code>.</p> </li> </ul> <p>For more information, see <a href="https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/dns-failover-determining-health-of-endpoints.html">How Route 53 Determines Whether an Endpoint Is Healthy</a> in the <i>Route 53 Developer Guide</i>.</p>',
          ),
        ),
      ]),
      ResourcePath: v.optional(
        v.intersect([
          ResourcePathSchema,
          v.pipe(
            v.any(),
            v.description(
              "<p>The path that you want Route 53 to request when performing health checks. The path can be any value that your endpoint returns an HTTP status code of a 2xx or 3xx format for when the endpoint is healthy. An example file is <code>/docs/route53-health-check.html</code>. Route 53 automatically adds the DNS name for the service. If you don't specify a value for <code>ResourcePath</code>, the default value is <code>/</code>.</p> <p>If you specify <code>TCP</code> for <code>Type</code>, you must <i>not</i> specify a value for <code>ResourcePath</code>.</p>",
            ),
          ),
        ]),
      ),
      FailureThreshold: v.optional(
        v.intersect([
          FailureThresholdSchema,
          v.pipe(
            v.any(),
            v.description(
              'The number of consecutive health checks that an endpoint must pass or fail for Route 53 to change the current status of the endpoint from unhealthy to healthy or the other way around. For more information, see <a href="https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/dns-failover-determining-health-of-endpoints.html">How Route 53 Determines Whether an Endpoint Is Healthy</a> in the <i>Route 53 Developer Guide</i>.',
            ),
          ),
        ]),
      ),
    }),
    v.description(
      '<p> <i>Public DNS and HTTP namespaces only.</i> A complex type that contains settings for an optional health check. If you specify settings for a health check, Cloud Map associates the health check with the records that you specify in <code>DnsConfig</code>.</p> <important> <p>If you specify a health check configuration, you can specify either <code>HealthCheckCustomConfig</code> or <code>HealthCheckConfig</code> but not both.</p> </important> <p>Health checks are basic Route 53 health checks that monitor an Amazon Web Services endpoint. For information about pricing for health checks, see <a href="http://aws.amazon.com/route53/pricing/">Amazon Route 53 Pricing</a>.</p> <p>Note the following about configuring health checks.</p> <dl> <dt>A and AAAA records</dt> <dd> <p>If <code>DnsConfig</code> includes configurations for both <code>A</code> and <code>AAAA</code> records, Cloud Map creates a health check that uses the IPv4 address to check the health of the resource. If the endpoint tthat\'s specified by the IPv4 address is unhealthy, Route 53 considers both the <code>A</code> and <code>AAAA</code> records to be unhealthy. </p> </dd> <dt>CNAME records</dt> <dd> <p>You can\'t specify settings for <code>HealthCheckConfig</code> when the <code>DNSConfig</code> includes <code>CNAME</code> for the value of <code>Type</code>. If you do, the <code>CreateService</code> request will fail with an <code>InvalidInput</code> error.</p> </dd> <dt>Request interval</dt> <dd> <p>A Route 53 health checker in each health-checking Amazon Web Services Region sends a health check request to an endpoint every 30 seconds. On average, your endpoint receives a health check request about every two seconds. However, health checkers don\'t coordinate with one another. Therefore, you might sometimes see several requests in one second that\'s followed by a few seconds with no health checks at all.</p> </dd> <dt>Health checking regions</dt> <dd> <p>Health checkers perform checks from all Route 53 health-checking Regions. For a list of the current Regions, see <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_HealthCheckConfig.html#Route53-Type-HealthCheckConfig-Regions">Regions</a>.</p> </dd> <dt>Alias records</dt> <dd> <p>When you register an instance, if you include the <code>AWS_ALIAS_DNS_NAME</code> attribute, Cloud Map creates a Route 53 alias record. Note the following:</p> <ul> <li> <p>Route 53 automatically sets <code>EvaluateTargetHealth</code> to true for alias records. When <code>EvaluateTargetHealth</code> is true, the alias record inherits the health of the referenced Amazon Web Services resource. such as an ELB load balancer. For more information, see <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_AliasTarget.html#Route53-Type-AliasTarget-EvaluateTargetHealth">EvaluateTargetHealth</a>.</p> </li> <li> <p>If you include <code>HealthCheckConfig</code> and then use the service to register an instance that creates an alias record, Route 53 doesn\'t create the health check.</p> </li> </ul> </dd> <dt>Charges for health checks</dt> <dd> <p>Health checks are basic Route 53 health checks that monitor an Amazon Web Services endpoint. For information about pricing for health checks, see <a href="http://aws.amazon.com/route53/pricing/">Amazon Route 53 Pricing</a>.</p> </dd> </dl>',
    ),
  ),
  v.metadata({ ref: 'HealthCheckConfig' }),
)

export type HealthCheckConfig = v.InferOutput<typeof HealthCheckConfigSchema>

export const HealthCheckCustomConfigSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        FailureThreshold: v.intersect([
          FailureThresholdSchema,
          v.pipe(
            v.any(),
            v.description(
              "<important> <p>This parameter is no longer supported and is always set to 1. Cloud Map waits for approximately 30 seconds after receiving an <code>UpdateInstanceCustomHealthStatus</code> request before changing the status of the service instance.</p> </important> <p>The number of 30-second intervals that you want Cloud Map to wait after receiving an <code>UpdateInstanceCustomHealthStatus</code> request before it changes the health status of a service instance.</p> <p>Sending a second or subsequent <code>UpdateInstanceCustomHealthStatus</code> request with the same value before 30 seconds has passed doesn't accelerate the change. Cloud Map still waits <code>30</code> seconds after the first request to make the change.</p>Configurable FailureThreshold of HealthCheckCustomConfig is deprecated.  It will always have value 1.",
            ),
            v.metadata({ deprecated: true }),
          ),
        ]),
      }),
    ),
    v.description(
      "<p>A complex type that contains information about an optional custom health check. A custom health check, which requires that you use a third-party health checker to evaluate the health of your resources, is useful in the following circumstances:</p> <ul> <li> <p>You can't use a health check that's defined by <code>HealthCheckConfig</code> because the resource isn't available over the internet. For example, you can use a custom health check when the instance is in an Amazon VPC. (To check the health of resources in a VPC, the health checker must also be in the VPC.)</p> </li> <li> <p>You want to use a third-party health checker regardless of where your resources are located.</p> </li> </ul> <important> <p>If you specify a health check configuration, you can specify either <code>HealthCheckCustomConfig</code> or <code>HealthCheckConfig</code> but not both.</p> </important> <p>To change the status of a custom health check, submit an <code>UpdateInstanceCustomHealthStatus</code> request. Cloud Map doesn't monitor the status of the resource, it just keeps a record of the status specified in the most recent <code>UpdateInstanceCustomHealthStatus</code> request.</p> <p>Here's how custom health checks work:</p> <ol> <li> <p>You create a service.</p> </li> <li> <p>You register an instance.</p> </li> <li> <p>You configure a third-party health checker to monitor the resource that's associated with the new instance. </p> <note> <p>Cloud Map doesn't check the health of the resource directly. </p> </note> </li> <li> <p>The third-party health-checker determines that the resource is unhealthy and notifies your application.</p> </li> <li> <p>Your application submits an <code>UpdateInstanceCustomHealthStatus</code> request.</p> </li> <li> <p>Cloud Map waits for 30 seconds.</p> </li> <li> <p>If another <code>UpdateInstanceCustomHealthStatus</code> request doesn't arrive during that time to change the status back to healthy, Cloud Map stops routing traffic to the resource.</p> </li> </ol>",
    ),
  ),
  v.metadata({ ref: 'HealthCheckCustomConfig' }),
)

export type HealthCheckCustomConfig = v.InferOutput<typeof HealthCheckCustomConfigSchema>

export const TimestampSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  v.metadata({ ref: 'Timestamp' }),
)

export type Timestamp = v.InferOutput<typeof TimestampSchema>

export const ServiceSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Id: v.intersect([
          ResourceIdSchema,
          v.pipe(
            v.any(),
            v.description('The ID that Cloud Map assigned to the service when you created it.'),
          ),
        ]),
        Arn: v.intersect([
          ArnSchema,
          v.pipe(
            v.any(),
            v.description(
              'The Amazon Resource Name (ARN) that Cloud Map assigns to the service when you create it.',
            ),
          ),
        ]),
        Name: v.intersect([
          ServiceNameSchema,
          v.pipe(v.any(), v.description('The name of the service.')),
        ]),
        NamespaceId: v.intersect([
          ResourceIdSchema,
          v.pipe(
            v.any(),
            v.description('The ID of the namespace that was used to create the service.'),
          ),
        ]),
        Description: v.intersect([
          ResourceDescriptionSchema,
          v.pipe(v.any(), v.description('The description of the service.')),
        ]),
        InstanceCount: v.intersect([
          ResourceCountSchema,
          v.pipe(
            v.any(),
            v.description(
              "The number of instances that are currently associated with the service. Instances that were previously associated with the service but that are deleted aren't included in the count. The count might not reflect pending registrations and deregistrations.",
            ),
          ),
        ]),
        DnsConfig: v.intersect([
          DnsConfigSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>A complex type that contains information about the Route 53 DNS records that you want Cloud Map to create when you register an instance.</p> <important> <p>The record types of a service can only be changed by deleting the service and recreating it with a new <code>Dnsconfig</code>.</p> </important>',
            ),
          ),
        ]),
        Type: v.intersect([
          ServiceTypeSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>Describes the systems that can be used to discover the service instances.</p> <dl> <dt>DNS_HTTP</dt> <dd> <p>The service instances can be discovered using either DNS queries or the <code>DiscoverInstances</code> API operation.</p> </dd> <dt>HTTP</dt> <dd> <p>The service instances can only be discovered using the <code>DiscoverInstances</code> API operation.</p> </dd> <dt>DNS</dt> <dd> <p>Reserved.</p> </dd> </dl>',
            ),
          ),
        ]),
        HealthCheckConfig: v.intersect([
          HealthCheckConfigSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p> <i>Public DNS and HTTP namespaces only.</i> A complex type that contains settings for an optional health check. If you specify settings for a health check, Cloud Map associates the health check with the records that you specify in <code>DnsConfig</code>.</p> <p>For information about the charges for health checks, see <a href="http://aws.amazon.com/route53/pricing/">Amazon Route 53 Pricing</a>.</p>',
            ),
          ),
        ]),
        HealthCheckCustomConfig: v.intersect([
          HealthCheckCustomConfigSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>A complex type that contains information about an optional custom health check.</p> <important> <p>If you specify a health check configuration, you can specify either <code>HealthCheckCustomConfig</code> or <code>HealthCheckConfig</code> but not both.</p> </important>',
            ),
          ),
        ]),
        CreateDate: v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description(
              'The date and time that the service was created, in Unix format and Coordinated Universal Time (UTC). The value of <code>CreateDate</code> is accurate to milliseconds. For example, the value <code>1516925490.087</code> represents Friday, January 26, 2018 12:11:30.087 AM.',
            ),
          ),
        ]),
        CreatorRequestId: v.intersect([
          ResourceIdSchema,
          v.pipe(
            v.any(),
            v.description(
              'A unique string that identifies the request and that allows failed requests to be retried without the risk of running the operation twice. <code>CreatorRequestId</code> can be any unique string (for example, a date/timestamp).',
            ),
          ),
        ]),
      }),
    ),
    v.description('A complex type that contains information about the specified service.'),
  ),
  v.metadata({ ref: 'Service' }),
)

export type Service = v.InferOutput<typeof ServiceSchema>

export const CreateServiceResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Service: v.intersect([
          ServiceSchema,
          v.pipe(
            v.any(),
            v.description('A complex type that contains information about the new service.'),
          ),
        ]),
      }),
    ),
    v.metadata({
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
    }),
  ),
  v.metadata({ ref: 'CreateServiceResponse' }),
)

export type CreateServiceResponse = v.InferOutput<typeof CreateServiceResponseSchema>

export const ServiceTypeOptionSchema = v.pipe(
  v.literal('HTTP'),
  v.metadata({ ref: 'ServiceTypeOption' }),
)

export type ServiceTypeOption = v.InferOutput<typeof ServiceTypeOptionSchema>

export const CreateServiceRequestSchema = v.pipe(
  v.object({
    Name: v.intersect([
      ServiceNameSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The name that you want to assign to the service.</p> <note> <p>Do not include sensitive information in the name if the namespace is discoverable by public DNS queries.</p> </note> <p>If you want Cloud Map to create an <code>SRV</code> record when you register an instance and you're using a system that requires a specific <code>SRV</code> format, such as <a href=\"http://www.haproxy.org/\">HAProxy</a>, specify the following for <code>Name</code>:</p> <ul> <li> <p>Start the name with an underscore (_), such as <code>_exampleservice</code>.</p> </li> <li> <p>End the name with <i>._protocol</i>, such as <code>._tcp</code>.</p> </li> </ul> <p>When you register an instance, Cloud Map creates an <code>SRV</code> record and assigns a name to the record by concatenating the service name and the namespace name (for example,</p> <p> <code>_exampleservice._tcp.example.com</code>).</p> <note> <p>For services that are accessible by DNS queries, you can't create multiple services with names that differ only by case (such as EXAMPLE and example). Otherwise, these services have the same DNS name and can't be distinguished. However, if you use a namespace that's only accessible by API calls, then you can create services that with names that differ only by case.</p> </note>",
        ),
      ),
    ]),
    NamespaceId: v.optional(
      v.intersect([
        ResourceIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ID of the namespace that you want to use to create the service. The namespace ID must be specified, but it can be specified either here or in the <code>DnsConfig</code> object.',
          ),
        ),
      ]),
    ),
    CreatorRequestId: v.optional(
      v.intersect([
        ResourceIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'A unique string that identifies the request and that allows failed <code>CreateService</code> requests to be retried without the risk of running the operation twice. <code>CreatorRequestId</code> can be any unique string (for example, a date/timestamp).',
          ),
        ),
      ]),
    ),
    Description: v.optional(
      v.intersect([
        ResourceDescriptionSchema,
        v.pipe(v.any(), v.description('A description for the service.')),
      ]),
    ),
    DnsConfig: v.optional(
      v.intersect([
        DnsConfigSchema,
        v.pipe(
          v.any(),
          v.description(
            'A complex type that contains information about the Amazon Route 53 records that you want Cloud Map to create when you register an instance. ',
          ),
        ),
      ]),
    ),
    HealthCheckConfig: v.optional(
      v.intersect([
        HealthCheckConfigSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p> <i>Public DNS and HTTP namespaces only.</i> A complex type that contains settings for an optional Route 53 health check. If you specify settings for a health check, Cloud Map associates the health check with all the Route 53 DNS records that you specify in <code>DnsConfig</code>.</p> <important> <p>If you specify a health check configuration, you can specify either <code>HealthCheckCustomConfig</code> or <code>HealthCheckConfig</code> but not both.</p> </important> <p>For information about the charges for health checks, see <a href="http://aws.amazon.com/cloud-map/pricing/">Cloud Map Pricing</a>.</p>',
          ),
        ),
      ]),
    ),
    HealthCheckCustomConfig: v.optional(
      v.intersect([
        HealthCheckCustomConfigSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>A complex type that contains information about an optional custom health check.</p> <important> <p>If you specify a health check configuration, you can specify either <code>HealthCheckCustomConfig</code> or <code>HealthCheckConfig</code> but not both.</p> </important> <p>You can't add, update, or delete a <code>HealthCheckCustomConfig</code> configuration from an existing service.</p>",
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
            'The tags to add to the service. Each tag consists of a key and an optional value that you define. Tags keys can be up to 128 characters in length, and tag values can be up to 256 characters in length.',
          ),
        ),
      ]),
    ),
    Type: v.optional(
      v.intersect([
        ServiceTypeOptionSchema,
        v.pipe(
          v.any(),
          v.description(
            'If present, specifies that the service instances are only discoverable using the <code>DiscoverInstances</code> API operation. No DNS records is registered for the service instances. The only valid value is <code>HTTP</code>.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'CreateServiceRequest' }),
)

export type CreateServiceRequest = v.InferOutput<typeof CreateServiceRequestSchema>

export const NamespaceNotFoundSchema = v.pipe(v.any(), v.metadata({ ref: 'NamespaceNotFound' }))

export type NamespaceNotFound = v.InferOutput<typeof NamespaceNotFoundSchema>

export const ServiceAlreadyExistsSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ServiceAlreadyExists' }),
)

export type ServiceAlreadyExists = v.InferOutput<typeof ServiceAlreadyExistsSchema>

export const DeleteNamespaceResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        OperationId: v.intersect([
          OperationIdSchema,
          v.pipe(
            v.any(),
            v.description(
              'A value that you can use to determine whether the request completed successfully. To get the status of the operation, see <a href="https://docs.aws.amazon.com/cloud-map/latest/api/API_GetOperation.html">GetOperation</a>.',
            ),
          ),
        ]),
      }),
    ),
    v.metadata({ examples: [{ OperationId: 'gv4g5meo7ndmeh4fqskygvk23d2fijwa-k98y6drk' }] }),
  ),
  v.metadata({ ref: 'DeleteNamespaceResponse' }),
)

export type DeleteNamespaceResponse = v.InferOutput<typeof DeleteNamespaceResponseSchema>

export const DeleteNamespaceRequestSchema = v.pipe(
  v.object({
    Id: v.intersect([
      ResourceIdSchema,
      v.pipe(v.any(), v.description('The ID of the namespace that you want to delete.')),
    ]),
  }),
  v.metadata({ ref: 'DeleteNamespaceRequest' }),
)

export type DeleteNamespaceRequest = v.InferOutput<typeof DeleteNamespaceRequestSchema>

export const ResourceInUseSchema = v.pipe(v.any(), v.metadata({ ref: 'ResourceInUse' }))

export type ResourceInUse = v.InferOutput<typeof ResourceInUseSchema>

export const DeleteServiceResponseSchema = v.pipe(
  v.pipe(v.partial(v.object({})), v.metadata({ examples: [{}] })),
  v.metadata({ ref: 'DeleteServiceResponse' }),
)

export type DeleteServiceResponse = v.InferOutput<typeof DeleteServiceResponseSchema>

export const DeleteServiceRequestSchema = v.pipe(
  v.object({
    Id: v.intersect([
      ResourceIdSchema,
      v.pipe(v.any(), v.description('The ID of the service that you want to delete.')),
    ]),
  }),
  v.metadata({ ref: 'DeleteServiceRequest' }),
)

export type DeleteServiceRequest = v.InferOutput<typeof DeleteServiceRequestSchema>

export const ServiceNotFoundSchema = v.pipe(v.any(), v.metadata({ ref: 'ServiceNotFound' }))

export type ServiceNotFound = v.InferOutput<typeof ServiceNotFoundSchema>

export const DeregisterInstanceResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        OperationId: v.intersect([
          OperationIdSchema,
          v.pipe(
            v.any(),
            v.description(
              'A value that you can use to determine whether the request completed successfully. To get the status of the operation, see <a href="https://docs.aws.amazon.com/cloud-map/latest/api/API_GetOperation.html">GetOperation</a>.',
            ),
          ),
        ]),
      }),
    ),
    v.metadata({ examples: [{ OperationId: '4yejorelbukcjzpnr6tlmrghsjwpngf4-k98rnaiq' }] }),
  ),
  v.metadata({ ref: 'DeregisterInstanceResponse' }),
)

export type DeregisterInstanceResponse = v.InferOutput<typeof DeregisterInstanceResponseSchema>

export const DeregisterInstanceRequestSchema = v.pipe(
  v.object({
    ServiceId: v.intersect([
      ResourceIdSchema,
      v.pipe(v.any(), v.description('The ID of the service that the instance is associated with.')),
    ]),
    InstanceId: v.intersect([
      ResourceIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The value that you specified for <code>Id</code> in the <a href="https://docs.aws.amazon.com/cloud-map/latest/api/API_RegisterInstance.html">RegisterInstance</a> request.',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'DeregisterInstanceRequest' }),
)

export type DeregisterInstanceRequest = v.InferOutput<typeof DeregisterInstanceRequestSchema>

export const InstanceNotFoundSchema = v.pipe(v.any(), v.metadata({ ref: 'InstanceNotFound' }))

export type InstanceNotFound = v.InferOutput<typeof InstanceNotFoundSchema>

export const HealthStatusSchema = v.pipe(
  v.picklist(['HEALTHY', 'UNHEALTHY', 'UNKNOWN']),
  v.metadata({ ref: 'HealthStatus' }),
)

export type HealthStatus = v.InferOutput<typeof HealthStatusSchema>

export const AttrValueSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/^([a-zA-Z0-9!-~][ \ta-zA-Z0-9!-~]*){0,1}[a-zA-Z0-9!-~]{0,1}$/),
    v.maxCodePoints(1024),
  ),
  v.metadata({ ref: 'AttrValue' }),
)

export type AttrValue = v.InferOutput<typeof AttrValueSchema>

export const AttributesSchema = v.pipe(
  v.record(v.string(), AttrValueSchema),
  v.metadata({ ref: 'Attributes' }),
)

export type Attributes = v.InferOutput<typeof AttributesSchema>

export const HttpInstanceSummarySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        InstanceId: v.intersect([
          ResourceIdSchema,
          v.pipe(
            v.any(),
            v.description(
              'The ID of an instance that matches the values that you specified in the request.',
            ),
          ),
        ]),
        NamespaceName: v.intersect([
          NamespaceNameHttpSchema,
          v.pipe(
            v.any(),
            v.description(
              "<p> <code/> <code/> <code/> </p> <p>The <code>HttpName</code> name of the namespace. It's found in the <code>HttpProperties</code> member of the <code>Properties</code> member of the namespace.</p>",
            ),
          ),
        ]),
        ServiceName: v.intersect([
          ServiceNameSchema,
          v.pipe(
            v.any(),
            v.description(
              'The name of the service that you specified when you registered the instance.',
            ),
          ),
        ]),
        HealthStatus: v.intersect([
          HealthStatusSchema,
          v.pipe(
            v.any(),
            v.description(
              'If you configured health checking in the service, the current health status of the service instance.',
            ),
          ),
        ]),
        Attributes: v.intersect([
          AttributesSchema,
          v.pipe(
            v.any(),
            v.description(
              'If you included any attributes when you registered the instance, the values of those attributes.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'In a response to a <a href="https://docs.aws.amazon.com/cloud-map/latest/api/API_DiscoverInstances.html">DiscoverInstances</a> request, <code>HttpInstanceSummary</code> contains information about one instance that matches the values that you specified in the request.',
    ),
  ),
  v.metadata({ ref: 'HttpInstanceSummary' }),
)

export type HttpInstanceSummary = v.InferOutput<typeof HttpInstanceSummarySchema>

export const HttpInstanceSummaryListSchema = v.pipe(
  v.array(HttpInstanceSummarySchema),
  v.metadata({ ref: 'HttpInstanceSummaryList' }),
)

export type HttpInstanceSummaryList = v.InferOutput<typeof HttpInstanceSummaryListSchema>

export const DiscoverInstancesResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Instances: v.intersect([
          HttpInstanceSummaryListSchema,
          v.pipe(
            v.any(),
            v.description(
              'A complex type that contains one <code>HttpInstanceSummary</code> for each registered instance.',
            ),
          ),
        ]),
      }),
    ),
    v.metadata({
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
    }),
  ),
  v.metadata({ ref: 'DiscoverInstancesResponse' }),
)

export type DiscoverInstancesResponse = v.InferOutput<typeof DiscoverInstancesResponseSchema>

export const NamespaceNameSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(1024)),
  v.metadata({ ref: 'NamespaceName' }),
)

export type NamespaceName = v.InferOutput<typeof NamespaceNameSchema>

export const DiscoverMaxResultsSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000)),
  v.metadata({ ref: 'DiscoverMaxResults' }),
)

export type DiscoverMaxResults = v.InferOutput<typeof DiscoverMaxResultsSchema>

export const HealthStatusFilterSchema = v.pipe(
  v.picklist(['HEALTHY', 'UNHEALTHY', 'ALL', 'HEALTHY_OR_ELSE_ALL']),
  v.metadata({ ref: 'HealthStatusFilter' }),
)

export type HealthStatusFilter = v.InferOutput<typeof HealthStatusFilterSchema>

export const DiscoverInstancesRequestSchema = v.pipe(
  v.object({
    NamespaceName: v.intersect([
      NamespaceNameSchema,
      v.pipe(
        v.any(),
        v.description(
          "The <code>HttpName</code> name of the namespace. It's found in the <code>HttpProperties</code> member of the <code>Properties</code> member of the namespace.",
        ),
      ),
    ]),
    ServiceName: v.intersect([
      ServiceNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of the service that you specified when you registered the instance.',
        ),
      ),
    ]),
    MaxResults: v.optional(
      v.intersect([
        DiscoverMaxResultsSchema,
        v.pipe(
          v.any(),
          v.description(
            "The maximum number of instances that you want Cloud Map to return in the response to a <code>DiscoverInstances</code> request. If you don't specify a value for <code>MaxResults</code>, Cloud Map returns up to 100 instances.",
          ),
        ),
      ]),
    ),
    QueryParameters: v.optional(
      v.intersect([
        AttributesSchema,
        v.pipe(
          v.any(),
          v.description(
            'Filters to scope the results based on custom attributes for the instance (for example, <code>{version=v1, az=1a}</code>). Only instances that match all the specified key-value pairs are returned.',
          ),
        ),
      ]),
    ),
    OptionalParameters: v.optional(
      v.intersect([
        AttributesSchema,
        v.pipe(
          v.any(),
          v.description(
            'Opportunistic filters to scope the results based on custom attributes. If there are instances that match both the filters specified in both the <code>QueryParameters</code> parameter and this parameter, all of these instances are returned. Otherwise, the filters are ignored, and only instances that match the filters that are specified in the <code>QueryParameters</code> parameter are returned.',
          ),
        ),
      ]),
    ),
    HealthStatus: v.optional(
      v.intersect([
        HealthStatusFilterSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The health status of the instances that you want to discover. This parameter is ignored for services that don't have a health check configured, and all instances are returned.</p> <dl> <dt>HEALTHY</dt> <dd> <p>Returns healthy instances.</p> </dd> <dt>UNHEALTHY</dt> <dd> <p>Returns unhealthy instances.</p> </dd> <dt>ALL</dt> <dd> <p>Returns all instances.</p> </dd> <dt>HEALTHY_OR_ELSE_ALL</dt> <dd> <p>Returns healthy instances, unless none are reporting a healthy state. In that case, return all instances. This is also called failing open.</p> </dd> </dl>",
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'DiscoverInstancesRequest' }),
)

export type DiscoverInstancesRequest = v.InferOutput<typeof DiscoverInstancesRequestSchema>

export const RequestLimitExceededSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'RequestLimitExceeded' }),
)

export type RequestLimitExceeded = v.InferOutput<typeof RequestLimitExceededSchema>

export const InstanceSchema = v.pipe(
  v.pipe(
    v.object({
      Id: v.intersect([
        ResourceIdSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>An identifier that you want to associate with the instance. Note the following:</p> <ul> <li> <p>If the service that's specified by <code>ServiceId</code> includes settings for an <code>SRV</code> record, the value of <code>InstanceId</code> is automatically included as part of the value for the <code>SRV</code> record. For more information, see <a href=\"https://docs.aws.amazon.com/cloud-map/latest/api/API_DnsRecord.html#cloudmap-Type-DnsRecord-Type\">DnsRecord &gt; Type</a>.</p> </li> <li> <p>You can use this value to update an existing instance.</p> </li> <li> <p>To register a new instance, you must specify a value that's unique among instances that you register by using the same service. </p> </li> <li> <p>If you specify an existing <code>InstanceId</code> and <code>ServiceId</code>, Cloud Map updates the existing DNS records. If there's also an existing health check, Cloud Map deletes the old health check and creates a new one. </p> <note> <p>The health check isn't deleted immediately, so it will still appear for a while if you submit a <code>ListHealthChecks</code> request, for example.</p> </note> </li> </ul>",
          ),
        ),
      ]),
      CreatorRequestId: v.optional(
        v.intersect([
          ResourceIdSchema,
          v.pipe(
            v.any(),
            v.description(
              "A unique string that identifies the request and that allows failed <code>RegisterInstance</code> requests to be retried without the risk of executing the operation twice. You must use a unique <code>CreatorRequestId</code> string every time you submit a <code>RegisterInstance</code> request if you're registering additional instances for the same namespace and service. <code>CreatorRequestId</code> can be any unique string (for example, a date/time stamp).",
            ),
          ),
        ]),
      ),
      Attributes: v.optional(
        v.intersect([
          AttributesSchema,
          v.pipe(
            v.any(),
            v.description(
              "<p>A string map that contains the following information for the service that you specify in <code>ServiceId</code>:</p> <ul> <li> <p>The attributes that apply to the records that are defined in the service. </p> </li> <li> <p>For each attribute, the applicable value.</p> </li> </ul> <note> <p>Do not include sensitive information in the attributes if the namespace is discoverable by public DNS queries.</p> </note> <p>Supported attribute keys include the following:</p> <dl> <dt>AWS_ALIAS_DNS_NAME</dt> <dd> <p>If you want Cloud Map to create a Route 53 alias record that routes traffic to an Elastic Load Balancing load balancer, specify the DNS name that's associated with the load balancer. For information about how to get the DNS name, see <a href=\"https://docs.aws.amazon.com/Route53/latest/APIReference/API_AliasTarget.html#Route53-Type-AliasTarget-DNSName\">AliasTarget-&gt;DNSName</a> in the <i>Route 53 API Reference</i>.</p> <p>Note the following:</p> <ul> <li> <p>The configuration for the service that's specified by <code>ServiceId</code> must include settings for an <code>A</code> record, an <code>AAAA</code> record, or both.</p> </li> <li> <p>In the service that's specified by <code>ServiceId</code>, the value of <code>RoutingPolicy</code> must be <code>WEIGHTED</code>.</p> </li> <li> <p>If the service that's specified by <code>ServiceId</code> includes <code>HealthCheckConfig</code> settings, Cloud Map creates the health check, but it won't associate the health check with the alias record.</p> </li> <li> <p>Auto naming currently doesn't support creating alias records that route traffic to Amazon Web Services resources other than ELB load balancers.</p> </li> <li> <p>If you specify a value for <code>AWS_ALIAS_DNS_NAME</code>, don't specify values for any of the <code>AWS_INSTANCE</code> attributes.</p> </li> </ul> </dd> <dt>AWS_EC2_INSTANCE_ID</dt> <dd> <p> <i>HTTP namespaces only.</i> The Amazon EC2 instance ID for the instance. The <code>AWS_INSTANCE_IPV4</code> attribute contains the primary private IPv4 address.</p> </dd> <dt>AWS_INIT_HEALTH_STATUS</dt> <dd> <p>If the service configuration includes <code>HealthCheckCustomConfig</code>, you can optionally use <code>AWS_INIT_HEALTH_STATUS</code> to specify the initial status of the custom health check, <code>HEALTHY</code> or <code>UNHEALTHY</code>. If you don't specify a value for <code>AWS_INIT_HEALTH_STATUS</code>, the initial status is <code>HEALTHY</code>.</p> </dd> <dt>AWS_INSTANCE_CNAME</dt> <dd> <p>If the service configuration includes a <code>CNAME</code> record, the domain name that you want Route 53 to return in response to DNS queries (for example, <code>example.com</code>).</p> <p>This value is required if the service specified by <code>ServiceId</code> includes settings for an <code>CNAME</code> record.</p> </dd> <dt>AWS_INSTANCE_IPV4</dt> <dd> <p>If the service configuration includes an <code>A</code> record, the IPv4 address that you want Route 53 to return in response to DNS queries (for example, <code>192.0.2.44</code>).</p> <p>This value is required if the service specified by <code>ServiceId</code> includes settings for an <code>A</code> record. If the service includes settings for an <code>SRV</code> record, you must specify a value for <code>AWS_INSTANCE_IPV4</code>, <code>AWS_INSTANCE_IPV6</code>, or both.</p> </dd> <dt>AWS_INSTANCE_IPV6</dt> <dd> <p>If the service configuration includes an <code>AAAA</code> record, the IPv6 address that you want Route 53 to return in response to DNS queries (for example, <code>2001:0db8:85a3:0000:0000:abcd:0001:2345</code>).</p> <p>This value is required if the service specified by <code>ServiceId</code> includes settings for an <code>AAAA</code> record. If the service includes settings for an <code>SRV</code> record, you must specify a value for <code>AWS_INSTANCE_IPV4</code>, <code>AWS_INSTANCE_IPV6</code>, or both.</p> </dd> <dt>AWS_INSTANCE_PORT</dt> <dd> <p>If the service includes an <code>SRV</code> record, the value that you want Route 53 to return for the port.</p> <p>If the service includes <code>HealthCheckConfig</code>, the port on the endpoint that you want Route 53 to send requests to. </p> <p>This value is required if you specified settings for an <code>SRV</code> record or a Route 53 health check when you created the service.</p> </dd> </dl>",
            ),
          ),
        ]),
      ),
    }),
    v.description(
      'A complex type that contains information about an instance that Cloud Map creates when you submit a <code>RegisterInstance</code> request.',
    ),
  ),
  v.metadata({ ref: 'Instance' }),
)

export type Instance = v.InferOutput<typeof InstanceSchema>

export const GetInstanceResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Instance: v.intersect([
          InstanceSchema,
          v.pipe(
            v.any(),
            v.description('A complex type that contains information about a specified instance.'),
          ),
        ]),
      }),
    ),
    v.metadata({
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
    }),
  ),
  v.metadata({ ref: 'GetInstanceResponse' }),
)

export type GetInstanceResponse = v.InferOutput<typeof GetInstanceResponseSchema>

export const GetInstanceRequestSchema = v.pipe(
  v.object({
    ServiceId: v.intersect([
      ResourceIdSchema,
      v.pipe(v.any(), v.description('The ID of the service that the instance is associated with.')),
    ]),
    InstanceId: v.intersect([
      ResourceIdSchema,
      v.pipe(
        v.any(),
        v.description('The ID of the instance that you want to get information about.'),
      ),
    ]),
  }),
  v.metadata({ ref: 'GetInstanceRequest' }),
)

export type GetInstanceRequest = v.InferOutput<typeof GetInstanceRequestSchema>

export const InstanceHealthStatusMapSchema = v.pipe(
  v.record(v.string(), HealthStatusSchema),
  v.metadata({ ref: 'InstanceHealthStatusMap' }),
)

export type InstanceHealthStatusMap = v.InferOutput<typeof InstanceHealthStatusMapSchema>

export const NextTokenSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(4096)),
  v.metadata({ ref: 'NextToken' }),
)

export type NextToken = v.InferOutput<typeof NextTokenSchema>

export const GetInstancesHealthStatusResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Status: v.intersect([
          InstanceHealthStatusMapSchema,
          v.pipe(
            v.any(),
            v.description(
              'A complex type that contains the IDs and the health status of the instances that you specified in the <code>GetInstancesHealthStatus</code> request.',
            ),
          ),
        ]),
        NextToken: v.intersect([
          NextTokenSchema,
          v.pipe(
            v.any(),
            v.description(
              'If more than <code>MaxResults</code> instances match the specified criteria, you can submit another <code>GetInstancesHealthStatus</code> request to get the next group of results. Specify the value of <code>NextToken</code> from the previous response in the next request.',
            ),
          ),
        ]),
      }),
    ),
    v.metadata({ examples: [{ Status: { 'i-abcd1234': 'HEALTHY', 'i-abcd1235': 'UNHEALTHY' } }] }),
  ),
  v.metadata({ ref: 'GetInstancesHealthStatusResponse' }),
)

export type GetInstancesHealthStatusResponse = v.InferOutput<
  typeof GetInstancesHealthStatusResponseSchema
>

export const InstanceIdListSchema = v.pipe(
  v.pipe(v.array(ResourceIdSchema), v.minLength(1)),
  v.metadata({ ref: 'InstanceIdList' }),
)

export type InstanceIdList = v.InferOutput<typeof InstanceIdListSchema>

export const MaxResultsSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
  v.metadata({ ref: 'MaxResults' }),
)

export type MaxResults = v.InferOutput<typeof MaxResultsSchema>

export const GetInstancesHealthStatusRequestSchema = v.pipe(
  v.object({
    ServiceId: v.intersect([
      ResourceIdSchema,
      v.pipe(v.any(), v.description('The ID of the service that the instance is associated with.')),
    ]),
    Instances: v.optional(
      v.intersect([
        InstanceIdListSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>An array that contains the IDs of all the instances that you want to get the health status for.</p> <p>If you omit <code>Instances</code>, Cloud Map returns the health status for all the instances that are associated with the specified service.</p> <note> <p>To get the IDs for the instances that you\'ve registered by using a specified service, submit a <a href="https://docs.aws.amazon.com/cloud-map/latest/api/API_ListInstances.html">ListInstances</a> request.</p> </note>',
          ),
        ),
      ]),
    ),
    MaxResults: v.optional(
      v.intersect([
        MaxResultsSchema,
        v.pipe(
          v.any(),
          v.description(
            "The maximum number of instances that you want Cloud Map to return in the response to a <code>GetInstancesHealthStatus</code> request. If you don't specify a value for <code>MaxResults</code>, Cloud Map returns up to 100 instances.",
          ),
        ),
      ]),
    ),
    NextToken: v.optional(
      v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>For the first <code>GetInstancesHealthStatus</code> request, omit this value.</p> <p>If more than <code>MaxResults</code> instances match the specified criteria, you can submit another <code>GetInstancesHealthStatus</code> request to get the next group of results. Specify the value of <code>NextToken</code> from the previous response in the next request.</p>',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'GetInstancesHealthStatusRequest' }),
)

export type GetInstancesHealthStatusRequest = v.InferOutput<
  typeof GetInstancesHealthStatusRequestSchema
>

export const NamespaceTypeSchema = v.pipe(
  v.picklist(['DNS_PUBLIC', 'DNS_PRIVATE', 'HTTP']),
  v.metadata({ ref: 'NamespaceType' }),
)

export type NamespaceType = v.InferOutput<typeof NamespaceTypeSchema>

export const DnsPropertiesSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        HostedZoneId: v.intersect([
          ResourceIdSchema,
          v.pipe(
            v.any(),
            v.description(
              'The ID for the Route 53 hosted zone that Cloud Map creates when you create a namespace.',
            ),
          ),
        ]),
        SOA: v.intersect([
          SOASchema,
          v.pipe(v.any(), v.description('Start of Authority (SOA) record for the hosted zone.')),
        ]),
      }),
    ),
    v.description(
      'A complex type that contains the ID for the Route 53 hosted zone that Cloud Map creates when you create a namespace.',
    ),
  ),
  v.metadata({ ref: 'DnsProperties' }),
)

export type DnsProperties = v.InferOutput<typeof DnsPropertiesSchema>

export const HttpPropertiesSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        HttpName: v.intersect([
          NamespaceNameSchema,
          v.pipe(v.any(), v.description('The name of an HTTP namespace.')),
        ]),
      }),
    ),
    v.description('A complex type that contains the name of an HTTP namespace.'),
  ),
  v.metadata({ ref: 'HttpProperties' }),
)

export type HttpProperties = v.InferOutput<typeof HttpPropertiesSchema>

export const NamespacePropertiesSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        DnsProperties: v.intersect([
          DnsPropertiesSchema,
          v.pipe(
            v.any(),
            v.description(
              'A complex type that contains the ID for the Route 53 hosted zone that Cloud Map creates when you create a namespace.',
            ),
          ),
        ]),
        HttpProperties: v.intersect([
          HttpPropertiesSchema,
          v.pipe(
            v.any(),
            v.description('A complex type that contains the name of an HTTP namespace.'),
          ),
        ]),
      }),
    ),
    v.description(
      "A complex type that contains information that's specific to the namespace type.",
    ),
  ),
  v.metadata({ ref: 'NamespaceProperties' }),
)

export type NamespaceProperties = v.InferOutput<typeof NamespacePropertiesSchema>

export const NamespaceSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Id: v.intersect([
          ResourceIdSchema,
          v.pipe(v.any(), v.description('The ID of a namespace.')),
        ]),
        Arn: v.intersect([
          ArnSchema,
          v.pipe(
            v.any(),
            v.description(
              'The Amazon Resource Name (ARN) that Cloud Map assigns to the namespace when you create it.',
            ),
          ),
        ]),
        Name: v.intersect([
          NamespaceNameSchema,
          v.pipe(
            v.any(),
            v.description('The name of the namespace, such as <code>example.com</code>.'),
          ),
        ]),
        Type: v.intersect([
          NamespaceTypeSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The type of the namespace. The methods for discovering instances depends on the value that you specify:</p> <dl> <dt>HTTP</dt> <dd> <p>Instances can be discovered only programmatically, using the Cloud Map <code>DiscoverInstances</code> API.</p> </dd> <dt>DNS_PUBLIC</dt> <dd> <p>Instances can be discovered using public DNS queries and using the <code>DiscoverInstances</code> API.</p> </dd> <dt>DNS_PRIVATE</dt> <dd> <p>Instances can be discovered using DNS queries in VPCs and using the <code>DiscoverInstances</code> API.</p> </dd> </dl>',
            ),
          ),
        ]),
        Description: v.intersect([
          ResourceDescriptionSchema,
          v.pipe(
            v.any(),
            v.description('The description that you specify for the namespace when you create it.'),
          ),
        ]),
        ServiceCount: v.intersect([
          ResourceCountSchema,
          v.pipe(
            v.any(),
            v.description('The number of services that are associated with the namespace.'),
          ),
        ]),
        Properties: v.intersect([
          NamespacePropertiesSchema,
          v.pipe(
            v.any(),
            v.description(
              "A complex type that contains information that's specific to the type of the namespace.",
            ),
          ),
        ]),
        CreateDate: v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description(
              'The date that the namespace was created, in Unix date/time format and Coordinated Universal Time (UTC). The value of <code>CreateDate</code> is accurate to milliseconds. For example, the value <code>1516925490.087</code> represents Friday, January 26, 2018 12:11:30.087 AM.',
            ),
          ),
        ]),
        CreatorRequestId: v.intersect([
          ResourceIdSchema,
          v.pipe(
            v.any(),
            v.description(
              'A unique string that identifies the request and that allows failed requests to be retried without the risk of running an operation twice. ',
            ),
          ),
        ]),
      }),
    ),
    v.description('A complex type that contains information about a specified namespace.'),
  ),
  v.metadata({ ref: 'Namespace' }),
)

export type Namespace = v.InferOutput<typeof NamespaceSchema>

export const GetNamespaceResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Namespace: v.intersect([
          NamespaceSchema,
          v.pipe(
            v.any(),
            v.description(
              'A complex type that contains information about the specified namespace.',
            ),
          ),
        ]),
      }),
    ),
    v.metadata({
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
    }),
  ),
  v.metadata({ ref: 'GetNamespaceResponse' }),
)

export type GetNamespaceResponse = v.InferOutput<typeof GetNamespaceResponseSchema>

export const GetNamespaceRequestSchema = v.pipe(
  v.object({
    Id: v.intersect([
      ResourceIdSchema,
      v.pipe(
        v.any(),
        v.description('The ID of the namespace that you want to get information about.'),
      ),
    ]),
  }),
  v.metadata({ ref: 'GetNamespaceRequest' }),
)

export type GetNamespaceRequest = v.InferOutput<typeof GetNamespaceRequestSchema>

export const OperationTypeSchema = v.pipe(
  v.picklist([
    'CREATE_NAMESPACE',
    'DELETE_NAMESPACE',
    'UPDATE_NAMESPACE',
    'UPDATE_SERVICE',
    'REGISTER_INSTANCE',
    'DEREGISTER_INSTANCE',
  ]),
  v.metadata({ ref: 'OperationType' }),
)

export type OperationType = v.InferOutput<typeof OperationTypeSchema>

export const OperationStatusSchema = v.pipe(
  v.picklist(['SUBMITTED', 'PENDING', 'SUCCESS', 'FAIL']),
  v.metadata({ ref: 'OperationStatus' }),
)

export type OperationStatus = v.InferOutput<typeof OperationStatusSchema>

export const MessageSchema = v.pipe(v.string(), v.metadata({ ref: 'Message' }))

export type Message = v.InferOutput<typeof MessageSchema>

export const CodeSchema = v.pipe(v.string(), v.metadata({ ref: 'Code' }))

export type Code = v.InferOutput<typeof CodeSchema>

export const OperationTargetsMapSchema = v.pipe(
  v.record(v.string(), ResourceIdSchema),
  v.metadata({ ref: 'OperationTargetsMap' }),
)

export type OperationTargetsMap = v.InferOutput<typeof OperationTargetsMapSchema>

export const OperationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Id: v.intersect([
          OperationIdSchema,
          v.pipe(
            v.any(),
            v.description('The ID of the operation that you want to get information about.'),
          ),
        ]),
        Type: v.intersect([
          OperationTypeSchema,
          v.pipe(
            v.any(),
            v.description("The name of the operation that's associated with the specified ID."),
          ),
        ]),
        Status: v.intersect([
          OperationStatusSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The status of the operation. Values include the following:</p> <dl> <dt>SUBMITTED</dt> <dd> <p>This is the initial state that occurs immediately after you submit a request.</p> </dd> <dt>PENDING</dt> <dd> <p>Cloud Map is performing the operation.</p> </dd> <dt>SUCCESS</dt> <dd> <p>The operation succeeded.</p> </dd> <dt>FAIL</dt> <dd> <p>The operation failed. For the failure reason, see <code>ErrorMessage</code>.</p> </dd> </dl>',
            ),
          ),
        ]),
        ErrorMessage: v.intersect([
          MessageSchema,
          v.pipe(
            v.any(),
            v.description(
              'If the value of <code>Status</code> is <code>FAIL</code>, the reason that the operation failed.',
            ),
          ),
        ]),
        ErrorCode: v.intersect([
          CodeSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The code associated with <code>ErrorMessage</code>. Values for <code>ErrorCode</code> include the following:</p> <ul> <li> <p> <code>ACCESS_DENIED</code> </p> </li> <li> <p> <code>CANNOT_CREATE_HOSTED_ZONE</code> </p> </li> <li> <p> <code>EXPIRED_TOKEN</code> </p> </li> <li> <p> <code>HOSTED_ZONE_NOT_FOUND</code> </p> </li> <li> <p> <code>INTERNAL_FAILURE</code> </p> </li> <li> <p> <code>INVALID_CHANGE_BATCH</code> </p> </li> <li> <p> <code>THROTTLED_REQUEST</code> </p> </li> </ul>',
            ),
          ),
        ]),
        CreateDate: v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description(
              'The date and time that the request was submitted, in Unix date/time format and Coordinated Universal Time (UTC). The value of <code>CreateDate</code> is accurate to milliseconds. For example, the value <code>1516925490.087</code> represents Friday, January 26, 2018 12:11:30.087 AM.',
            ),
          ),
        ]),
        UpdateDate: v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description(
              'The date and time that the value of <code>Status</code> changed to the current value, in Unix date/time format and Coordinated Universal Time (UTC). The value of <code>UpdateDate</code> is accurate to milliseconds. For example, the value <code>1516925490.087</code> represents Friday, January 26, 2018 12:11:30.087 AM.',
            ),
          ),
        ]),
        Targets: v.intersect([
          OperationTargetsMapSchema,
          v.pipe(
            v.any(),
            v.description(
              "<p>The name of the target entity that's associated with the operation:</p> <dl> <dt>NAMESPACE</dt> <dd> <p>The namespace ID is returned in the <code>ResourceId</code> property.</p> </dd> <dt>SERVICE</dt> <dd> <p>The service ID is returned in the <code>ResourceId</code> property.</p> </dd> <dt>INSTANCE</dt> <dd> <p>The instance ID is returned in the <code>ResourceId</code> property.</p> </dd> </dl>",
            ),
          ),
        ]),
      }),
    ),
    v.description('A complex type that contains information about a specified operation.'),
  ),
  v.metadata({ ref: 'Operation' }),
)

export type Operation = v.InferOutput<typeof OperationSchema>

export const GetOperationResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Operation: v.intersect([
          OperationSchema,
          v.pipe(
            v.any(),
            v.description('A complex type that contains information about the operation.'),
          ),
        ]),
      }),
    ),
    v.metadata({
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
    }),
  ),
  v.metadata({ ref: 'GetOperationResponse' }),
)

export type GetOperationResponse = v.InferOutput<typeof GetOperationResponseSchema>

export const GetOperationRequestSchema = v.pipe(
  v.object({
    OperationId: v.intersect([
      ResourceIdSchema,
      v.pipe(
        v.any(),
        v.description('The ID of the operation that you want to get more information about.'),
      ),
    ]),
  }),
  v.metadata({ ref: 'GetOperationRequest' }),
)

export type GetOperationRequest = v.InferOutput<typeof GetOperationRequestSchema>

export const OperationNotFoundSchema = v.pipe(v.any(), v.metadata({ ref: 'OperationNotFound' }))

export type OperationNotFound = v.InferOutput<typeof OperationNotFoundSchema>

export const GetServiceResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Service: v.intersect([
          ServiceSchema,
          v.pipe(
            v.any(),
            v.description('A complex type that contains information about the service.'),
          ),
        ]),
      }),
    ),
    v.metadata({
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
    }),
  ),
  v.metadata({ ref: 'GetServiceResponse' }),
)

export type GetServiceResponse = v.InferOutput<typeof GetServiceResponseSchema>

export const GetServiceRequestSchema = v.pipe(
  v.object({
    Id: v.intersect([
      ResourceIdSchema,
      v.pipe(v.any(), v.description('The ID of the service that you want to get settings for.')),
    ]),
  }),
  v.metadata({ ref: 'GetServiceRequest' }),
)

export type GetServiceRequest = v.InferOutput<typeof GetServiceRequestSchema>

export const InstanceSummarySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Id: v.intersect([
          ResourceIdSchema,
          v.pipe(
            v.any(),
            v.description('The ID for an instance that you created by using a specified service.'),
          ),
        ]),
        Attributes: v.intersect([
          AttributesSchema,
          v.pipe(
            v.any(),
            v.description(
              "<p>A string map that contains the following information:</p> <ul> <li> <p>The attributes that are associated with the instance. </p> </li> <li> <p>For each attribute, the applicable value.</p> </li> </ul> <p>Supported attribute keys include the following:</p> <dl> <dt>AWS_ALIAS_DNS_NAME</dt> <dd> <p>For an alias record that routes traffic to an Elastic Load Balancing load balancer, the DNS name that's associated with the load balancer. </p> </dd> <dt>AWS_EC2_INSTANCE_ID (HTTP namespaces only)</dt> <dd> <p>The Amazon EC2 instance ID for the instance. When the <code>AWS_EC2_INSTANCE_ID</code> attribute is specified, then the <code>AWS_INSTANCE_IPV4</code> attribute contains the primary private IPv4 address.</p> </dd> <dt>AWS_INIT_HEALTH_STATUS</dt> <dd> <p>If the service configuration includes <code>HealthCheckCustomConfig</code>, you can optionally use <code>AWS_INIT_HEALTH_STATUS</code> to specify the initial status of the custom health check, <code>HEALTHY</code> or <code>UNHEALTHY</code>. If you don't specify a value for <code>AWS_INIT_HEALTH_STATUS</code>, the initial status is <code>HEALTHY</code>.</p> </dd> <dt>AWS_INSTANCE_CNAME</dt> <dd> <p>For a <code>CNAME</code> record, the domain name that Route 53 returns in response to DNS queries (for example, <code>example.com</code>).</p> </dd> <dt>AWS_INSTANCE_IPV4</dt> <dd> <p>For an <code>A</code> record, the IPv4 address that Route 53 returns in response to DNS queries (for example, <code>192.0.2.44</code>).</p> </dd> <dt>AWS_INSTANCE_IPV6</dt> <dd> <p>For an <code>AAAA</code> record, the IPv6 address that Route 53 returns in response to DNS queries (for example, <code>2001:0db8:85a3:0000:0000:abcd:0001:2345</code>).</p> </dd> <dt>AWS_INSTANCE_PORT</dt> <dd> <p>For an <code>SRV</code> record, the value that Route 53 returns for the port. In addition, if the service includes <code>HealthCheckConfig</code>, the port on the endpoint that Route 53 sends requests to.</p> </dd> </dl>",
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'A complex type that contains information about the instances that you registered by using a specified service.',
    ),
  ),
  v.metadata({ ref: 'InstanceSummary' }),
)

export type InstanceSummary = v.InferOutput<typeof InstanceSummarySchema>

export const InstanceSummaryListSchema = v.pipe(
  v.array(InstanceSummarySchema),
  v.metadata({ ref: 'InstanceSummaryList' }),
)

export type InstanceSummaryList = v.InferOutput<typeof InstanceSummaryListSchema>

export const ListInstancesResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Instances: v.intersect([
          InstanceSummaryListSchema,
          v.pipe(
            v.any(),
            v.description(
              'Summary information about the instances that are associated with the specified service.',
            ),
          ),
        ]),
        NextToken: v.intersect([
          NextTokenSchema,
          v.pipe(
            v.any(),
            v.description(
              'If more than <code>MaxResults</code> instances match the specified criteria, you can submit another <code>ListInstances</code> request to get the next group of results. Specify the value of <code>NextToken</code> from the previous response in the next request.',
            ),
          ),
        ]),
      }),
    ),
    v.metadata({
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
    }),
  ),
  v.metadata({ ref: 'ListInstancesResponse' }),
)

export type ListInstancesResponse = v.InferOutput<typeof ListInstancesResponseSchema>

export const ListInstancesRequestSchema = v.pipe(
  v.object({
    ServiceId: v.intersect([
      ResourceIdSchema,
      v.pipe(v.any(), v.description('The ID of the service that you want to list instances for.')),
    ]),
    NextToken: v.optional(
      v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>For the first <code>ListInstances</code> request, omit this value.</p> <p>If more than <code>MaxResults</code> instances match the specified criteria, you can submit another <code>ListInstances</code> request to get the next group of results. Specify the value of <code>NextToken</code> from the previous response in the next request.</p>',
          ),
        ),
      ]),
    ),
    MaxResults: v.optional(
      v.intersect([
        MaxResultsSchema,
        v.pipe(
          v.any(),
          v.description(
            "The maximum number of instances that you want Cloud Map to return in the response to a <code>ListInstances</code> request. If you don't specify a value for <code>MaxResults</code>, Cloud Map returns up to 100 instances.",
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'ListInstancesRequest' }),
)

export type ListInstancesRequest = v.InferOutput<typeof ListInstancesRequestSchema>

export const NamespaceSummarySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Id: v.intersect([
          ResourceIdSchema,
          v.pipe(v.any(), v.description('The ID of the namespace.')),
        ]),
        Arn: v.intersect([
          ArnSchema,
          v.pipe(
            v.any(),
            v.description(
              'The Amazon Resource Name (ARN) that Cloud Map assigns to the namespace when you create it.',
            ),
          ),
        ]),
        Name: v.intersect([
          NamespaceNameSchema,
          v.pipe(
            v.any(),
            v.description(
              'The name of the namespace. When you create a namespace, Cloud Map automatically creates a Route 53 hosted zone that has the same name as the namespace.',
            ),
          ),
        ]),
        Type: v.intersect([
          NamespaceTypeSchema,
          v.pipe(v.any(), v.description('The type of the namespace, either public or private.')),
        ]),
        Description: v.intersect([
          ResourceDescriptionSchema,
          v.pipe(v.any(), v.description('A description for the namespace.')),
        ]),
        ServiceCount: v.intersect([
          ResourceCountSchema,
          v.pipe(
            v.any(),
            v.description('The number of services that were created using the namespace.'),
          ),
        ]),
        Properties: v.intersect([
          NamespacePropertiesSchema,
          v.pipe(v.any(), v.description('The properties of the namespace.')),
        ]),
        CreateDate: v.intersect([
          TimestampSchema,
          v.pipe(v.any(), v.description('The date and time that the namespace was created.')),
        ]),
      }),
    ),
    v.description('A complex type that contains information about a namespace.'),
  ),
  v.metadata({ ref: 'NamespaceSummary' }),
)

export type NamespaceSummary = v.InferOutput<typeof NamespaceSummarySchema>

export const NamespaceSummariesListSchema = v.pipe(
  v.array(NamespaceSummarySchema),
  v.metadata({ ref: 'NamespaceSummariesList' }),
)

export type NamespaceSummariesList = v.InferOutput<typeof NamespaceSummariesListSchema>

export const ListNamespacesResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Namespaces: v.intersect([
          NamespaceSummariesListSchema,
          v.pipe(
            v.any(),
            v.description(
              'An array that contains one <code>NamespaceSummary</code> object for each namespace that matches the specified filter criteria.',
            ),
          ),
        ]),
        NextToken: v.intersect([
          NextTokenSchema,
          v.pipe(
            v.any(),
            v.description(
              "<p>If the response contains <code>NextToken</code>, submit another <code>ListNamespaces</code> request to get the next group of results. Specify the value of <code>NextToken</code> from the previous response in the next request.</p> <note> <p>Cloud Map gets <code>MaxResults</code> namespaces and then filters them based on the specified criteria. It's possible that no namespaces in the first <code>MaxResults</code> namespaces matched the specified criteria but that subsequent groups of <code>MaxResults</code> namespaces do contain namespaces that match the criteria.</p> </note>",
            ),
          ),
        ]),
      }),
    ),
    v.metadata({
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
              Properties: {
                DnsProperties: {},
                HttpProperties: { HttpName: 'My-second-namespace' },
              },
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
    }),
  ),
  v.metadata({ ref: 'ListNamespacesResponse' }),
)

export type ListNamespacesResponse = v.InferOutput<typeof ListNamespacesResponseSchema>

export const NamespaceFilterNameSchema = v.pipe(
  v.picklist(['TYPE', 'NAME', 'HTTP_NAME']),
  v.metadata({ ref: 'NamespaceFilterName' }),
)

export type NamespaceFilterName = v.InferOutput<typeof NamespaceFilterNameSchema>

export const FilterValueSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
  v.metadata({ ref: 'FilterValue' }),
)

export type FilterValue = v.InferOutput<typeof FilterValueSchema>

export const FilterValuesSchema = v.pipe(
  v.array(FilterValueSchema),
  v.metadata({ ref: 'FilterValues' }),
)

export type FilterValues = v.InferOutput<typeof FilterValuesSchema>

export const FilterConditionSchema = v.pipe(
  v.picklist(['EQ', 'IN', 'BETWEEN', 'BEGINS_WITH']),
  v.metadata({ ref: 'FilterCondition' }),
)

export type FilterCondition = v.InferOutput<typeof FilterConditionSchema>

export const NamespaceFilterSchema = v.pipe(
  v.pipe(
    v.object({
      Name: v.intersect([
        NamespaceFilterNameSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Specify the namespaces that you want to get using one of the following.</p> <ul> <li> <p> <code>TYPE</code>: Gets the namespaces of the specified type.</p> </li> <li> <p> <code>NAME</code>: Gets the namespaces with the specified name.</p> </li> <li> <p> <code>HTTP_NAME</code>: Gets the namespaces with the specified HTTP name.</p> </li> </ul>',
          ),
        ),
      ]),
      Values: v.intersect([
        FilterValuesSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Specify the values that are applicable to the value that you specify for <code>Name</code>.</p> <ul> <li> <p> <code>TYPE</code>: Specify <code>HTTP</code>, <code>DNS_PUBLIC</code>, or <code>DNS_PRIVATE</code>.</p> </li> <li> <p> <code>NAME</code>: Specify the name of the namespace, which is found in <code>Namespace.Name</code>.</p> </li> <li> <p> <code>HTTP_NAME</code>: Specify the HTTP name of the namespace, which is found in <code>Namespace.Properties.HttpProperties.HttpName</code>.</p> </li> </ul>',
          ),
        ),
      ]),
      Condition: v.optional(
        v.intersect([
          FilterConditionSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>Specify the operator that you want to use to determine whether a namespace matches the specified value. Valid values for <code>Condition</code> are one of the following.</p> <ul> <li> <p> <code>EQ</code>: When you specify <code>EQ</code> for <code>Condition</code>, you can specify only one value. <code>EQ</code> is supported for <code>TYPE</code>, <code>NAME</code>, and <code>HTTP_NAME</code>. <code>EQ</code> is the default condition and can be omitted.</p> </li> <li> <p> <code>BEGINS_WITH</code>: When you specify <code>BEGINS_WITH</code> for <code>Condition</code>, you can specify only one value. <code>BEGINS_WITH</code> is supported for <code>TYPE</code>, <code>NAME</code>, and <code>HTTP_NAME</code>.</p> </li> </ul>',
            ),
          ),
        ]),
      ),
    }),
    v.description(
      'A complex type that identifies the namespaces that you want to list. You can choose to list public or private namespaces.',
    ),
  ),
  v.metadata({ ref: 'NamespaceFilter' }),
)

export type NamespaceFilter = v.InferOutput<typeof NamespaceFilterSchema>

export const NamespaceFiltersSchema = v.pipe(
  v.array(NamespaceFilterSchema),
  v.metadata({ ref: 'NamespaceFilters' }),
)

export type NamespaceFilters = v.InferOutput<typeof NamespaceFiltersSchema>

export const ListNamespacesRequestSchema = v.pipe(
  v.partial(
    v.object({
      NextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>For the first <code>ListNamespaces</code> request, omit this value.</p> <p>If the response contains <code>NextToken</code>, submit another <code>ListNamespaces</code> request to get the next group of results. Specify the value of <code>NextToken</code> from the previous response in the next request.</p> <note> <p>Cloud Map gets <code>MaxResults</code> namespaces and then filters them based on the specified criteria. It's possible that no namespaces in the first <code>MaxResults</code> namespaces matched the specified criteria but that subsequent groups of <code>MaxResults</code> namespaces do contain namespaces that match the criteria.</p> </note>",
          ),
        ),
      ]),
      MaxResults: v.intersect([
        MaxResultsSchema,
        v.pipe(
          v.any(),
          v.description(
            "The maximum number of namespaces that you want Cloud Map to return in the response to a <code>ListNamespaces</code> request. If you don't specify a value for <code>MaxResults</code>, Cloud Map returns up to 100 namespaces.",
          ),
        ),
      ]),
      Filters: v.intersect([
        NamespaceFiltersSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A complex type that contains specifications for the namespaces that you want to list.</p> <p>If you specify more than one filter, a namespace must match all filters to be returned by <code>ListNamespaces</code>.</p>',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListNamespacesRequest' }),
)

export type ListNamespacesRequest = v.InferOutput<typeof ListNamespacesRequestSchema>

export const OperationSummarySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Id: v.intersect([
          OperationIdSchema,
          v.pipe(v.any(), v.description('The ID for an operation.')),
        ]),
        Status: v.intersect([
          OperationStatusSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The status of the operation. Values include the following:</p> <ul> <li> <p> <b>SUBMITTED</b>: This is the initial state immediately after you submit a request.</p> </li> <li> <p> <b>PENDING</b>: Cloud Map is performing the operation.</p> </li> <li> <p> <b>SUCCESS</b>: The operation succeeded.</p> </li> <li> <p> <b>FAIL</b>: The operation failed. For the failure reason, see <code>ErrorMessage</code>.</p> </li> </ul>',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'A complex type that contains information about an operation that matches the criteria that you specified in a <a href="https://docs.aws.amazon.com/cloud-map/latest/api/API_ListOperations.html">ListOperations</a> request.',
    ),
  ),
  v.metadata({ ref: 'OperationSummary' }),
)

export type OperationSummary = v.InferOutput<typeof OperationSummarySchema>

export const OperationSummaryListSchema = v.pipe(
  v.array(OperationSummarySchema),
  v.metadata({ ref: 'OperationSummaryList' }),
)

export type OperationSummaryList = v.InferOutput<typeof OperationSummaryListSchema>

export const ListOperationsResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Operations: v.intersect([
          OperationSummaryListSchema,
          v.pipe(
            v.any(),
            v.description(
              'Summary information about the operations that match the specified criteria.',
            ),
          ),
        ]),
        NextToken: v.intersect([
          NextTokenSchema,
          v.pipe(
            v.any(),
            v.description(
              "<p>If the response contains <code>NextToken</code>, submit another <code>ListOperations</code> request to get the next group of results. Specify the value of <code>NextToken</code> from the previous response in the next request.</p> <note> <p>Cloud Map gets <code>MaxResults</code> operations and then filters them based on the specified criteria. It's possible that no operations in the first <code>MaxResults</code> operations matched the specified criteria but that subsequent groups of <code>MaxResults</code> operations do contain operations that match the criteria.</p> </note>",
            ),
          ),
        ]),
      }),
    ),
    v.metadata({
      examples: [
        {
          Operations: [
            { Id: '76yy8ovhpdz0plmjzbsnqgnrqvpv2qdt-kexample', Status: 'SUCCESS' },
            { Id: 'prysnyzpji3u2ciy45nke83x2zanl7yk-dexample', Status: 'SUCCESS' },
            { Id: 'ko4ekftir7kzlbechsh7xvcdgcpk66gh-7example', Status: 'PENDING' },
          ],
        },
      ],
    }),
  ),
  v.metadata({ ref: 'ListOperationsResponse' }),
)

export type ListOperationsResponse = v.InferOutput<typeof ListOperationsResponseSchema>

export const OperationFilterNameSchema = v.pipe(
  v.picklist(['NAMESPACE_ID', 'SERVICE_ID', 'STATUS', 'TYPE', 'UPDATE_DATE']),
  v.metadata({ ref: 'OperationFilterName' }),
)

export type OperationFilterName = v.InferOutput<typeof OperationFilterNameSchema>

export const OperationFilterSchema = v.pipe(
  v.pipe(
    v.object({
      Name: v.intersect([
        OperationFilterNameSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Specify the operations that you want to get:</p> <ul> <li> <p> <b>NAMESPACE_ID</b>: Gets operations related to specified namespaces.</p> </li> <li> <p> <b>SERVICE_ID</b>: Gets operations related to specified services.</p> </li> <li> <p> <b>STATUS</b>: Gets operations based on the status of the operations: <code>SUBMITTED</code>, <code>PENDING</code>, <code>SUCCEED</code>, or <code>FAIL</code>.</p> </li> <li> <p> <b>TYPE</b>: Gets specified types of operation.</p> </li> <li> <p> <b>UPDATE_DATE</b>: Gets operations that changed status during a specified date/time range. </p> </li> </ul>',
          ),
        ),
      ]),
      Values: v.intersect([
        FilterValuesSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Specify values that are applicable to the value that you specify for <code>Name</code>: </p> <ul> <li> <p> <b>NAMESPACE_ID</b>: Specify one namespace ID.</p> </li> <li> <p> <b>SERVICE_ID</b>: Specify one service ID.</p> </li> <li> <p> <b>STATUS</b>: Specify one or more statuses: <code>SUBMITTED</code>, <code>PENDING</code>, <code>SUCCEED</code>, or <code>FAIL</code>.</p> </li> <li> <p> <b>TYPE</b>: Specify one or more of the following types: <code>CREATE_NAMESPACE</code>, <code>DELETE_NAMESPACE</code>, <code>UPDATE_SERVICE</code>, <code>REGISTER_INSTANCE</code>, or <code>DEREGISTER_INSTANCE</code>.</p> </li> <li> <p> <b>UPDATE_DATE</b>: Specify a start date and an end date in Unix date/time format and Coordinated Universal Time (UTC). The start date must be the first value.</p> </li> </ul>',
          ),
        ),
      ]),
      Condition: v.optional(
        v.intersect([
          FilterConditionSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The operator that you want to use to determine whether an operation matches the specified value. Valid values for condition include:</p> <ul> <li> <p> <code>EQ</code>: When you specify <code>EQ</code> for the condition, you can specify only one value. <code>EQ</code> is supported for <code>NAMESPACE_ID</code>, <code>SERVICE_ID</code>, <code>STATUS</code>, and <code>TYPE</code>. <code>EQ</code> is the default condition and can be omitted.</p> </li> <li> <p> <code>IN</code>: When you specify <code>IN</code> for the condition, you can specify a list of one or more values. <code>IN</code> is supported for <code>STATUS</code> and <code>TYPE</code>. An operation must match one of the specified values to be returned in the response.</p> </li> <li> <p> <code>BETWEEN</code>: Specify a start date and an end date in Unix date/time format and Coordinated Universal Time (UTC). The start date must be the first value. <code>BETWEEN</code> is supported for <code>UPDATE_DATE</code>. </p> </li> </ul>',
            ),
          ),
        ]),
      ),
    }),
    v.description('A complex type that lets you select the operations that you want to list.'),
  ),
  v.metadata({ ref: 'OperationFilter' }),
)

export type OperationFilter = v.InferOutput<typeof OperationFilterSchema>

export const OperationFiltersSchema = v.pipe(
  v.array(OperationFilterSchema),
  v.metadata({ ref: 'OperationFilters' }),
)

export type OperationFilters = v.InferOutput<typeof OperationFiltersSchema>

export const ListOperationsRequestSchema = v.pipe(
  v.partial(
    v.object({
      NextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>For the first <code>ListOperations</code> request, omit this value.</p> <p>If the response contains <code>NextToken</code>, submit another <code>ListOperations</code> request to get the next group of results. Specify the value of <code>NextToken</code> from the previous response in the next request.</p> <note> <p>Cloud Map gets <code>MaxResults</code> operations and then filters them based on the specified criteria. It's possible that no operations in the first <code>MaxResults</code> operations matched the specified criteria but that subsequent groups of <code>MaxResults</code> operations do contain operations that match the criteria.</p> </note>",
          ),
        ),
      ]),
      MaxResults: v.intersect([
        MaxResultsSchema,
        v.pipe(
          v.any(),
          v.description(
            "The maximum number of items that you want Cloud Map to return in the response to a <code>ListOperations</code> request. If you don't specify a value for <code>MaxResults</code>, Cloud Map returns up to 100 operations.",
          ),
        ),
      ]),
      Filters: v.intersect([
        OperationFiltersSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A complex type that contains specifications for the operations that you want to list, for example, operations that you started between a specified start date and end date.</p> <p>If you specify more than one filter, an operation must match all filters to be returned by <code>ListOperations</code>.</p>',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListOperationsRequest' }),
)

export type ListOperationsRequest = v.InferOutput<typeof ListOperationsRequestSchema>

export const ServiceSummarySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Id: v.intersect([
          ResourceIdSchema,
          v.pipe(
            v.any(),
            v.description('The ID that Cloud Map assigned to the service when you created it.'),
          ),
        ]),
        Arn: v.intersect([
          ArnSchema,
          v.pipe(
            v.any(),
            v.description(
              'The Amazon Resource Name (ARN) that Cloud Map assigns to the service when you create it.',
            ),
          ),
        ]),
        Name: v.intersect([
          ServiceNameSchema,
          v.pipe(v.any(), v.description('The name of the service.')),
        ]),
        Type: v.intersect([
          ServiceTypeSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>Describes the systems that can be used to discover the service instances.</p> <dl> <dt>DNS_HTTP</dt> <dd> <p>The service instances can be discovered using either DNS queries or the <code>DiscoverInstances</code> API operation.</p> </dd> <dt>HTTP</dt> <dd> <p>The service instances can only be discovered using the <code>DiscoverInstances</code> API operation.</p> </dd> <dt>DNS</dt> <dd> <p>Reserved.</p> </dd> </dl>',
            ),
          ),
        ]),
        Description: v.intersect([
          ResourceDescriptionSchema,
          v.pipe(
            v.any(),
            v.description('The description that you specify when you create the service.'),
          ),
        ]),
        InstanceCount: v.intersect([
          ResourceCountSchema,
          v.pipe(
            v.any(),
            v.description(
              "The number of instances that are currently associated with the service. Instances that were previously associated with the service but that are deleted aren't included in the count. The count might not reflect pending registrations and deregistrations.",
            ),
          ),
        ]),
        DnsConfig: v.intersect([
          DnsConfigSchema,
          v.pipe(
            v.any(),
            v.description(
              'Information about the Route 53 DNS records that you want Cloud Map to create when you register an instance.',
            ),
          ),
        ]),
        HealthCheckConfig: v.intersect([
          HealthCheckConfigSchema,
          v.pipe(
            v.any(),
            v.description(
              ' <i>Public DNS and HTTP namespaces only.</i> Settings for an optional health check. If you specify settings for a health check, Cloud Map associates the health check with the records that you specify in <code>DnsConfig</code>.',
            ),
          ),
        ]),
        HealthCheckCustomConfig: v.intersect([
          HealthCheckCustomConfigSchema,
          v.pipe(
            v.any(),
            v.description(
              "<p>Information about an optional custom health check. A custom health check, which requires that you use a third-party health checker to evaluate the health of your resources, is useful in the following circumstances:</p> <ul> <li> <p>You can't use a health check that's defined by <code>HealthCheckConfig</code> because the resource isn't available over the internet. For example, you can use a custom health check when the instance is in an Amazon VPC. (To check the health of resources in a VPC, the health checker must also be in the VPC.)</p> </li> <li> <p>You want to use a third-party health checker regardless of where your resources are located.</p> </li> </ul> <important> <p>If you specify a health check configuration, you can specify either <code>HealthCheckCustomConfig</code> or <code>HealthCheckConfig</code> but not both.</p> </important>",
            ),
          ),
        ]),
        CreateDate: v.intersect([
          TimestampSchema,
          v.pipe(v.any(), v.description('The date and time that the service was created.')),
        ]),
      }),
    ),
    v.description('A complex type that contains information about a specified service.'),
  ),
  v.metadata({ ref: 'ServiceSummary' }),
)

export type ServiceSummary = v.InferOutput<typeof ServiceSummarySchema>

export const ServiceSummariesListSchema = v.pipe(
  v.array(ServiceSummarySchema),
  v.metadata({ ref: 'ServiceSummariesList' }),
)

export type ServiceSummariesList = v.InferOutput<typeof ServiceSummariesListSchema>

export const ListServicesResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Services: v.intersect([
          ServiceSummariesListSchema,
          v.pipe(
            v.any(),
            v.description(
              'An array that contains one <code>ServiceSummary</code> object for each service that matches the specified filter criteria.',
            ),
          ),
        ]),
        NextToken: v.intersect([
          NextTokenSchema,
          v.pipe(
            v.any(),
            v.description(
              "<p>If the response contains <code>NextToken</code>, submit another <code>ListServices</code> request to get the next group of results. Specify the value of <code>NextToken</code> from the previous response in the next request.</p> <note> <p>Cloud Map gets <code>MaxResults</code> services and then filters them based on the specified criteria. It's possible that no services in the first <code>MaxResults</code> services matched the specified criteria but that subsequent groups of <code>MaxResults</code> services do contain services that match the criteria.</p> </note>",
            ),
          ),
        ]),
      }),
    ),
    v.metadata({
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
    }),
  ),
  v.metadata({ ref: 'ListServicesResponse' }),
)

export type ListServicesResponse = v.InferOutput<typeof ListServicesResponseSchema>

export const ServiceFilterNameSchema = v.pipe(
  v.literal('NAMESPACE_ID'),
  v.metadata({ ref: 'ServiceFilterName' }),
)

export type ServiceFilterName = v.InferOutput<typeof ServiceFilterNameSchema>

export const ServiceFilterSchema = v.pipe(
  v.pipe(
    v.object({
      Name: v.intersect([
        ServiceFilterNameSchema,
        v.pipe(v.any(), v.description('Specify <code>NAMESPACE_ID</code>.')),
      ]),
      Values: v.intersect([
        FilterValuesSchema,
        v.pipe(
          v.any(),
          v.description(
            'The values that are applicable to the value that you specify for <code>Condition</code> to filter the list of services.',
          ),
        ),
      ]),
      Condition: v.optional(
        v.intersect([
          FilterConditionSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The operator that you want to use to determine whether a service is returned by <code>ListServices</code>. Valid values for <code>Condition</code> include the following:</p> <ul> <li> <p> <code>EQ</code>: When you specify <code>EQ</code>, specify one namespace ID for <code>Values</code>. <code>EQ</code> is the default condition and can be omitted.</p> </li> </ul>',
            ),
          ),
        ]),
      ),
    }),
    v.description(
      'A complex type that lets you specify the namespaces that you want to list services for.',
    ),
  ),
  v.metadata({ ref: 'ServiceFilter' }),
)

export type ServiceFilter = v.InferOutput<typeof ServiceFilterSchema>

export const ServiceFiltersSchema = v.pipe(
  v.array(ServiceFilterSchema),
  v.metadata({ ref: 'ServiceFilters' }),
)

export type ServiceFilters = v.InferOutput<typeof ServiceFiltersSchema>

export const ListServicesRequestSchema = v.pipe(
  v.partial(
    v.object({
      NextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>For the first <code>ListServices</code> request, omit this value.</p> <p>If the response contains <code>NextToken</code>, submit another <code>ListServices</code> request to get the next group of results. Specify the value of <code>NextToken</code> from the previous response in the next request.</p> <note> <p>Cloud Map gets <code>MaxResults</code> services and then filters them based on the specified criteria. It's possible that no services in the first <code>MaxResults</code> services matched the specified criteria but that subsequent groups of <code>MaxResults</code> services do contain services that match the criteria.</p> </note>",
          ),
        ),
      ]),
      MaxResults: v.intersect([
        MaxResultsSchema,
        v.pipe(
          v.any(),
          v.description(
            "The maximum number of services that you want Cloud Map to return in the response to a <code>ListServices</code> request. If you don't specify a value for <code>MaxResults</code>, Cloud Map returns up to 100 services.",
          ),
        ),
      ]),
      Filters: v.intersect([
        ServiceFiltersSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A complex type that contains specifications for the namespaces that you want to list services for. </p> <p>If you specify more than one filter, an operation must match all filters to be returned by <code>ListServices</code>.</p>',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListServicesRequest' }),
)

export type ListServicesRequest = v.InferOutput<typeof ListServicesRequestSchema>

export const ListTagsForResourceResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Tags: v.intersect([
          TagListSchema,
          v.pipe(v.any(), v.description('The tags that are assigned to the resource.')),
        ]),
      }),
    ),
    v.metadata({
      examples: [
        {
          Tags: [
            { Key: 'Project', Value: 'Zeta' },
            { Key: 'Department', Value: 'Engineering' },
          ],
        },
      ],
    }),
  ),
  v.metadata({ ref: 'ListTagsForResourceResponse' }),
)

export type ListTagsForResourceResponse = v.InferOutput<typeof ListTagsForResourceResponseSchema>

export const AmazonResourceNameSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1011)),
  v.metadata({ ref: 'AmazonResourceName' }),
)

export type AmazonResourceName = v.InferOutput<typeof AmazonResourceNameSchema>

export const ListTagsForResourceRequestSchema = v.pipe(
  v.object({
    ResourceARN: v.intersect([
      AmazonResourceNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) of the resource that you want to retrieve tags for.',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'ListTagsForResourceRequest' }),
)

export type ListTagsForResourceRequest = v.InferOutput<typeof ListTagsForResourceRequestSchema>

export const ResourceNotFoundExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ResourceNotFoundException' }),
)

export type ResourceNotFoundException = v.InferOutput<typeof ResourceNotFoundExceptionSchema>

export const RegisterInstanceResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        OperationId: v.intersect([
          OperationIdSchema,
          v.pipe(
            v.any(),
            v.description(
              'A value that you can use to determine whether the request completed successfully. To get the status of the operation, see <a href="https://docs.aws.amazon.com/cloud-map/latest/api/API_GetOperation.html">GetOperation</a>.',
            ),
          ),
        ]),
      }),
    ),
    v.metadata({ examples: [{ OperationId: '4yejorelbukcjzpnr6tlmrghsjwpngf4-k95yg2u7' }] }),
  ),
  v.metadata({ ref: 'RegisterInstanceResponse' }),
)

export type RegisterInstanceResponse = v.InferOutput<typeof RegisterInstanceResponseSchema>

export const InstanceIdSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[0-9a-zA-Z_\/:.@-]+$/), v.maxCodePoints(64)),
  v.metadata({ ref: 'InstanceId' }),
)

export type InstanceId = v.InferOutput<typeof InstanceIdSchema>

export const RegisterInstanceRequestSchema = v.pipe(
  v.object({
    ServiceId: v.intersect([
      ResourceIdSchema,
      v.pipe(
        v.any(),
        v.description('The ID of the service that you want to use for settings for the instance.'),
      ),
    ]),
    InstanceId: v.intersect([
      InstanceIdSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>An identifier that you want to associate with the instance. Note the following:</p> <ul> <li> <p>If the service that's specified by <code>ServiceId</code> includes settings for an <code>SRV</code> record, the value of <code>InstanceId</code> is automatically included as part of the value for the <code>SRV</code> record. For more information, see <a href=\"https://docs.aws.amazon.com/cloud-map/latest/api/API_DnsRecord.html#cloudmap-Type-DnsRecord-Type\">DnsRecord &gt; Type</a>.</p> </li> <li> <p>You can use this value to update an existing instance.</p> </li> <li> <p>To register a new instance, you must specify a value that's unique among instances that you register by using the same service. </p> </li> <li> <p>If you specify an existing <code>InstanceId</code> and <code>ServiceId</code>, Cloud Map updates the existing DNS records, if any. If there's also an existing health check, Cloud Map deletes the old health check and creates a new one. </p> <note> <p>The health check isn't deleted immediately, so it will still appear for a while if you submit a <code>ListHealthChecks</code> request, for example.</p> </note> </li> </ul> <note> <p>Do not include sensitive information in <code>InstanceId</code> if the namespace is discoverable by public DNS queries and any <code>Type</code> member of <code>DnsRecord</code> for the service contains <code>SRV</code> because the <code>InstanceId</code> is discoverable by public DNS queries.</p> </note>",
        ),
      ),
    ]),
    CreatorRequestId: v.optional(
      v.intersect([
        ResourceIdSchema,
        v.pipe(
          v.any(),
          v.description(
            "A unique string that identifies the request and that allows failed <code>RegisterInstance</code> requests to be retried without the risk of executing the operation twice. You must use a unique <code>CreatorRequestId</code> string every time you submit a <code>RegisterInstance</code> request if you're registering additional instances for the same namespace and service. <code>CreatorRequestId</code> can be any unique string (for example, a date/time stamp).",
          ),
        ),
      ]),
    ),
    Attributes: v.intersect([
      AttributesSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>A string map that contains the following information for the service that you specify in <code>ServiceId</code>:</p> <ul> <li> <p>The attributes that apply to the records that are defined in the service. </p> </li> <li> <p>For each attribute, the applicable value.</p> </li> </ul> <note> <p>Do not include sensitive information in the attributes if the namespace is discoverable by public DNS queries.</p> </note> <p>Supported attribute keys include the following:</p> <dl> <dt>AWS_ALIAS_DNS_NAME</dt> <dd> <p>If you want Cloud Map to create an Amazon Route 53 alias record that routes traffic to an Elastic Load Balancing load balancer, specify the DNS name that's associated with the load balancer. For information about how to get the DNS name, see \"DNSName\" in the topic <a href=\"https://docs.aws.amazon.com/Route53/latest/APIReference/API_AliasTarget.html\">AliasTarget</a> in the <i>Route 53 API Reference</i>.</p> <p>Note the following:</p> <ul> <li> <p>The configuration for the service that's specified by <code>ServiceId</code> must include settings for an <code>A</code> record, an <code>AAAA</code> record, or both.</p> </li> <li> <p>In the service that's specified by <code>ServiceId</code>, the value of <code>RoutingPolicy</code> must be <code>WEIGHTED</code>.</p> </li> <li> <p>If the service that's specified by <code>ServiceId</code> includes <code>HealthCheckConfig</code> settings, Cloud Map will create the Route 53 health check, but it doesn't associate the health check with the alias record.</p> </li> <li> <p>Auto naming currently doesn't support creating alias records that route traffic to Amazon Web Services resources other than Elastic Load Balancing load balancers.</p> </li> <li> <p>If you specify a value for <code>AWS_ALIAS_DNS_NAME</code>, don't specify values for any of the <code>AWS_INSTANCE</code> attributes.</p> </li> </ul> </dd> <dt>AWS_EC2_INSTANCE_ID</dt> <dd> <p> <i>HTTP namespaces only.</i> The Amazon EC2 instance ID for the instance. If the <code>AWS_EC2_INSTANCE_ID</code> attribute is specified, then the only other attribute that can be specified is <code>AWS_INIT_HEALTH_STATUS</code>. When the <code>AWS_EC2_INSTANCE_ID</code> attribute is specified, then the <code>AWS_INSTANCE_IPV4</code> attribute will be filled out with the primary private IPv4 address.</p> </dd> <dt>AWS_INIT_HEALTH_STATUS</dt> <dd> <p>If the service configuration includes <code>HealthCheckCustomConfig</code>, you can optionally use <code>AWS_INIT_HEALTH_STATUS</code> to specify the initial status of the custom health check, <code>HEALTHY</code> or <code>UNHEALTHY</code>. If you don't specify a value for <code>AWS_INIT_HEALTH_STATUS</code>, the initial status is <code>HEALTHY</code>.</p> </dd> <dt>AWS_INSTANCE_CNAME</dt> <dd> <p>If the service configuration includes a <code>CNAME</code> record, the domain name that you want Route 53 to return in response to DNS queries (for example, <code>example.com</code>).</p> <p>This value is required if the service specified by <code>ServiceId</code> includes settings for an <code>CNAME</code> record.</p> </dd> <dt>AWS_INSTANCE_IPV4</dt> <dd> <p>If the service configuration includes an <code>A</code> record, the IPv4 address that you want Route 53 to return in response to DNS queries (for example, <code>192.0.2.44</code>).</p> <p>This value is required if the service specified by <code>ServiceId</code> includes settings for an <code>A</code> record. If the service includes settings for an <code>SRV</code> record, you must specify a value for <code>AWS_INSTANCE_IPV4</code>, <code>AWS_INSTANCE_IPV6</code>, or both.</p> </dd> <dt>AWS_INSTANCE_IPV6</dt> <dd> <p>If the service configuration includes an <code>AAAA</code> record, the IPv6 address that you want Route 53 to return in response to DNS queries (for example, <code>2001:0db8:85a3:0000:0000:abcd:0001:2345</code>).</p> <p>This value is required if the service specified by <code>ServiceId</code> includes settings for an <code>AAAA</code> record. If the service includes settings for an <code>SRV</code> record, you must specify a value for <code>AWS_INSTANCE_IPV4</code>, <code>AWS_INSTANCE_IPV6</code>, or both.</p> </dd> <dt>AWS_INSTANCE_PORT</dt> <dd> <p>If the service includes an <code>SRV</code> record, the value that you want Route 53 to return for the port.</p> <p>If the service includes <code>HealthCheckConfig</code>, the port on the endpoint that you want Route 53 to send requests to. </p> <p>This value is required if you specified settings for an <code>SRV</code> record or a Route 53 health check when you created the service.</p> </dd> <dt>Custom attributes</dt> <dd> <p>You can add up to 30 custom attributes. For each key-value pair, the maximum length of the attribute name is 255 characters, and the maximum length of the attribute value is 1,024 characters. The total size of all provided attributes (sum of all keys and values) must not exceed 5,000 characters.</p> </dd> </dl>",
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'RegisterInstanceRequest' }),
)

export type RegisterInstanceRequest = v.InferOutput<typeof RegisterInstanceRequestSchema>

export const TagResourceResponseSchema = v.pipe(
  v.pipe(v.partial(v.object({})), v.metadata({ examples: [{}] })),
  v.metadata({ ref: 'TagResourceResponse' }),
)

export type TagResourceResponse = v.InferOutput<typeof TagResourceResponseSchema>

export const TagResourceRequestSchema = v.pipe(
  v.object({
    ResourceARN: v.intersect([
      AmazonResourceNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) of the resource that you want to retrieve tags for.',
        ),
      ),
    ]),
    Tags: v.intersect([
      TagListSchema,
      v.pipe(
        v.any(),
        v.description(
          "The tags to add to the specified resource. Specifying the tag key is required. You can set the value of a tag to an empty string, but you can't set the value of a tag to null.",
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'TagResourceRequest' }),
)

export type TagResourceRequest = v.InferOutput<typeof TagResourceRequestSchema>

export const UntagResourceResponseSchema = v.pipe(
  v.pipe(v.partial(v.object({})), v.metadata({ examples: [{}] })),
  v.metadata({ ref: 'UntagResourceResponse' }),
)

export type UntagResourceResponse = v.InferOutput<typeof UntagResourceResponseSchema>

export const TagKeyListSchema = v.pipe(
  v.pipe(v.array(TagKeySchema), v.minLength(0), v.maxLength(200)),
  v.metadata({ ref: 'TagKeyList' }),
)

export type TagKeyList = v.InferOutput<typeof TagKeyListSchema>

export const UntagResourceRequestSchema = v.pipe(
  v.object({
    ResourceARN: v.intersect([
      AmazonResourceNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) of the resource that you want to retrieve tags for.',
        ),
      ),
    ]),
    TagKeys: v.intersect([
      TagKeyListSchema,
      v.pipe(v.any(), v.description('The tag keys to remove from the specified resource.')),
    ]),
  }),
  v.metadata({ ref: 'UntagResourceRequest' }),
)

export type UntagResourceRequest = v.InferOutput<typeof UntagResourceRequestSchema>

export const UpdateHttpNamespaceResponseSchema = v.pipe(
  v.partial(
    v.object({
      OperationId: v.intersect([
        OperationIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'A value that you can use to determine whether the request completed successfully. To get the status of the operation, see <a href="https://docs.aws.amazon.com/cloud-map/latest/api/API_GetOperation.html">GetOperation</a>.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'UpdateHttpNamespaceResponse' }),
)

export type UpdateHttpNamespaceResponse = v.InferOutput<typeof UpdateHttpNamespaceResponseSchema>

export const HttpNamespaceChangeSchema = v.pipe(
  v.pipe(
    v.object({
      Description: v.intersect([
        ResourceDescriptionSchema,
        v.pipe(v.any(), v.description('An updated description for the HTTP namespace.')),
      ]),
    }),
    v.description('Updated properties for the HTTP namespace.'),
  ),
  v.metadata({ ref: 'HttpNamespaceChange' }),
)

export type HttpNamespaceChange = v.InferOutput<typeof HttpNamespaceChangeSchema>

export const UpdateHttpNamespaceRequestSchema = v.pipe(
  v.object({
    Id: v.intersect([
      ResourceIdSchema,
      v.pipe(v.any(), v.description('The ID of the namespace that you want to update.')),
    ]),
    UpdaterRequestId: v.optional(
      v.intersect([
        ResourceIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'A unique string that identifies the request and that allows failed <code>UpdateHttpNamespace</code> requests to be retried without the risk of running the operation twice. <code>UpdaterRequestId</code> can be any unique string (for example, a date/timestamp).',
          ),
        ),
      ]),
    ),
    Namespace: v.intersect([
      HttpNamespaceChangeSchema,
      v.pipe(v.any(), v.description('Updated properties for the the HTTP namespace.')),
    ]),
  }),
  v.metadata({ ref: 'UpdateHttpNamespaceRequest' }),
)

export type UpdateHttpNamespaceRequest = v.InferOutput<typeof UpdateHttpNamespaceRequestSchema>

export const CustomHealthStatusSchema = v.pipe(
  v.picklist(['HEALTHY', 'UNHEALTHY']),
  v.metadata({ ref: 'CustomHealthStatus' }),
)

export type CustomHealthStatus = v.InferOutput<typeof CustomHealthStatusSchema>

export const UpdateInstanceCustomHealthStatusRequestSchema = v.pipe(
  v.object({
    ServiceId: v.intersect([
      ResourceIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The ID of the service that includes the configuration for the custom health check that you want to change the status for.',
        ),
      ),
    ]),
    InstanceId: v.intersect([
      ResourceIdSchema,
      v.pipe(
        v.any(),
        v.description('The ID of the instance that you want to change the health status for.'),
      ),
    ]),
    Status: v.intersect([
      CustomHealthStatusSchema,
      v.pipe(
        v.any(),
        v.description(
          'The new status of the instance, <code>HEALTHY</code> or <code>UNHEALTHY</code>.',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'UpdateInstanceCustomHealthStatusRequest' }),
)

export type UpdateInstanceCustomHealthStatusRequest = v.InferOutput<
  typeof UpdateInstanceCustomHealthStatusRequestSchema
>

export const CustomHealthNotFoundSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'CustomHealthNotFound' }),
)

export type CustomHealthNotFound = v.InferOutput<typeof CustomHealthNotFoundSchema>

export const UpdatePrivateDnsNamespaceResponseSchema = v.pipe(
  v.partial(
    v.object({
      OperationId: v.intersect([
        OperationIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'A value that you can use to determine whether the request completed successfully. To get the status of the operation, see <a href="https://docs.aws.amazon.com/cloud-map/latest/api/API_GetOperation.html">GetOperation</a>.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'UpdatePrivateDnsNamespaceResponse' }),
)

export type UpdatePrivateDnsNamespaceResponse = v.InferOutput<
  typeof UpdatePrivateDnsNamespaceResponseSchema
>

export const SOAChangeSchema = v.pipe(
  v.pipe(
    v.object({
      TTL: v.intersect([
        RecordTTLSchema,
        v.pipe(
          v.any(),
          v.description('The updated time to live (TTL) for purposes of negative caching.'),
        ),
      ]),
    }),
    v.description(
      'Updated Start of Authority (SOA) properties for a public or private DNS namespace.',
    ),
  ),
  v.metadata({ ref: 'SOAChange' }),
)

export type SOAChange = v.InferOutput<typeof SOAChangeSchema>

export const PrivateDnsPropertiesMutableChangeSchema = v.pipe(
  v.pipe(
    v.object({
      SOA: v.intersect([
        SOAChangeSchema,
        v.pipe(
          v.any(),
          v.description(
            'Updated fields for the Start of Authority (SOA) record for the hosted zone for the private DNS namespace.',
          ),
        ),
      ]),
    }),
    v.description('Updated DNS properties for the private DNS namespace.'),
  ),
  v.metadata({ ref: 'PrivateDnsPropertiesMutableChange' }),
)

export type PrivateDnsPropertiesMutableChange = v.InferOutput<
  typeof PrivateDnsPropertiesMutableChangeSchema
>

export const PrivateDnsNamespacePropertiesChangeSchema = v.pipe(
  v.pipe(
    v.object({
      DnsProperties: v.intersect([
        PrivateDnsPropertiesMutableChangeSchema,
        v.pipe(v.any(), v.description('Updated DNS properties for the private DNS namespace.')),
      ]),
    }),
    v.description('Updated properties for the private DNS namespace.'),
  ),
  v.metadata({ ref: 'PrivateDnsNamespacePropertiesChange' }),
)

export type PrivateDnsNamespacePropertiesChange = v.InferOutput<
  typeof PrivateDnsNamespacePropertiesChangeSchema
>

export const PrivateDnsNamespaceChangeSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Description: v.intersect([
          ResourceDescriptionSchema,
          v.pipe(v.any(), v.description('An updated description for the private DNS namespace.')),
        ]),
        Properties: v.intersect([
          PrivateDnsNamespacePropertiesChangeSchema,
          v.pipe(v.any(), v.description('Properties to be updated in the private DNS namespace.')),
        ]),
      }),
    ),
    v.description('Updated properties for the private DNS namespace.'),
  ),
  v.metadata({ ref: 'PrivateDnsNamespaceChange' }),
)

export type PrivateDnsNamespaceChange = v.InferOutput<typeof PrivateDnsNamespaceChangeSchema>

export const UpdatePrivateDnsNamespaceRequestSchema = v.pipe(
  v.object({
    Id: v.intersect([
      ResourceIdSchema,
      v.pipe(v.any(), v.description('The ID of the namespace that you want to update.')),
    ]),
    UpdaterRequestId: v.optional(
      v.intersect([
        ResourceIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'A unique string that identifies the request and that allows failed <code>UpdatePrivateDnsNamespace</code> requests to be retried without the risk of running the operation twice. <code>UpdaterRequestId</code> can be any unique string (for example, a date/timestamp).',
          ),
        ),
      ]),
    ),
    Namespace: v.intersect([
      PrivateDnsNamespaceChangeSchema,
      v.pipe(v.any(), v.description('Updated properties for the private DNS namespace.')),
    ]),
  }),
  v.metadata({ ref: 'UpdatePrivateDnsNamespaceRequest' }),
)

export type UpdatePrivateDnsNamespaceRequest = v.InferOutput<
  typeof UpdatePrivateDnsNamespaceRequestSchema
>

export const UpdatePublicDnsNamespaceResponseSchema = v.pipe(
  v.partial(
    v.object({
      OperationId: v.intersect([
        OperationIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'A value that you can use to determine whether the request completed successfully. To get the status of the operation, see <a href="https://docs.aws.amazon.com/cloud-map/latest/api/API_GetOperation.html">GetOperation</a>.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'UpdatePublicDnsNamespaceResponse' }),
)

export type UpdatePublicDnsNamespaceResponse = v.InferOutput<
  typeof UpdatePublicDnsNamespaceResponseSchema
>

export const PublicDnsPropertiesMutableChangeSchema = v.pipe(
  v.pipe(
    v.object({
      SOA: v.intersect([
        SOAChangeSchema,
        v.pipe(
          v.any(),
          v.description(
            'Updated fields for the Start of Authority (SOA) record for the hosted zone for the public DNS namespace.',
          ),
        ),
      ]),
    }),
    v.description('Updated DNS properties for the public DNS namespace.'),
  ),
  v.metadata({ ref: 'PublicDnsPropertiesMutableChange' }),
)

export type PublicDnsPropertiesMutableChange = v.InferOutput<
  typeof PublicDnsPropertiesMutableChangeSchema
>

export const PublicDnsNamespacePropertiesChangeSchema = v.pipe(
  v.pipe(
    v.object({
      DnsProperties: v.intersect([
        PublicDnsPropertiesMutableChangeSchema,
        v.pipe(
          v.any(),
          v.description('Updated DNS properties for the hosted zone for the public DNS namespace.'),
        ),
      ]),
    }),
    v.description('Updated properties for the public DNS namespace.'),
  ),
  v.metadata({ ref: 'PublicDnsNamespacePropertiesChange' }),
)

export type PublicDnsNamespacePropertiesChange = v.InferOutput<
  typeof PublicDnsNamespacePropertiesChangeSchema
>

export const PublicDnsNamespaceChangeSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Description: v.intersect([
          ResourceDescriptionSchema,
          v.pipe(v.any(), v.description('An updated description for the public DNS namespace.')),
        ]),
        Properties: v.intersect([
          PublicDnsNamespacePropertiesChangeSchema,
          v.pipe(v.any(), v.description('Properties to be updated in the public DNS namespace.')),
        ]),
      }),
    ),
    v.description('Updated properties for the public DNS namespace.'),
  ),
  v.metadata({ ref: 'PublicDnsNamespaceChange' }),
)

export type PublicDnsNamespaceChange = v.InferOutput<typeof PublicDnsNamespaceChangeSchema>

export const UpdatePublicDnsNamespaceRequestSchema = v.pipe(
  v.object({
    Id: v.intersect([
      ResourceIdSchema,
      v.pipe(v.any(), v.description('The ID of the namespace being updated.')),
    ]),
    UpdaterRequestId: v.optional(
      v.intersect([
        ResourceIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'A unique string that identifies the request and that allows failed <code>UpdatePublicDnsNamespace</code> requests to be retried without the risk of running the operation twice. <code>UpdaterRequestId</code> can be any unique string (for example, a date/timestamp).',
          ),
        ),
      ]),
    ),
    Namespace: v.intersect([
      PublicDnsNamespaceChangeSchema,
      v.pipe(v.any(), v.description('Updated properties for the public DNS namespace.')),
    ]),
  }),
  v.metadata({ ref: 'UpdatePublicDnsNamespaceRequest' }),
)

export type UpdatePublicDnsNamespaceRequest = v.InferOutput<
  typeof UpdatePublicDnsNamespaceRequestSchema
>

export const UpdateServiceResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        OperationId: v.intersect([
          OperationIdSchema,
          v.pipe(
            v.any(),
            v.description(
              'A value that you can use to determine whether the request completed successfully. To get the status of the operation, see <a href="https://docs.aws.amazon.com/cloud-map/latest/api/API_GetOperation.html">GetOperation</a>.',
            ),
          ),
        ]),
      }),
    ),
    v.metadata({ examples: [{ OperationId: 'm35hsdrkxwjffm3xef4bxyy6vc3ewakx-jdn3y5g5' }] }),
  ),
  v.metadata({ ref: 'UpdateServiceResponse' }),
)

export type UpdateServiceResponse = v.InferOutput<typeof UpdateServiceResponseSchema>

export const DnsConfigChangeSchema = v.pipe(
  v.pipe(
    v.object({
      DnsRecords: v.intersect([
        DnsRecordListSchema,
        v.pipe(
          v.any(),
          v.description(
            'An array that contains one <code>DnsRecord</code> object for each Route 53 record that you want Cloud Map to create when you register an instance.',
          ),
        ),
      ]),
    }),
    v.description(
      'A complex type that contains information about changes to the Route 53 DNS records that Cloud Map creates when you register an instance.',
    ),
  ),
  v.metadata({ ref: 'DnsConfigChange' }),
)

export type DnsConfigChange = v.InferOutput<typeof DnsConfigChangeSchema>

export const ServiceChangeSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Description: v.intersect([
          ResourceDescriptionSchema,
          v.pipe(v.any(), v.description('A description for the service.')),
        ]),
        DnsConfig: v.intersect([
          DnsConfigChangeSchema,
          v.pipe(
            v.any(),
            v.description(
              'Information about the Route 53 DNS records that you want Cloud Map to create when you register an instance.',
            ),
          ),
        ]),
        HealthCheckConfig: v.intersect([
          HealthCheckConfigSchema,
          v.pipe(
            v.any(),
            v.description(
              ' <i>Public DNS and HTTP namespaces only.</i> Settings for an optional health check. If you specify settings for a health check, Cloud Map associates the health check with the records that you specify in <code>DnsConfig</code>.',
            ),
          ),
        ]),
      }),
    ),
    v.description('A complex type that contains changes to an existing service.'),
  ),
  v.metadata({ ref: 'ServiceChange' }),
)

export type ServiceChange = v.InferOutput<typeof ServiceChangeSchema>

export const UpdateServiceRequestSchema = v.pipe(
  v.object({
    Id: v.intersect([
      ResourceIdSchema,
      v.pipe(v.any(), v.description('The ID of the service that you want to update.')),
    ]),
    Service: v.intersect([
      ServiceChangeSchema,
      v.pipe(
        v.any(),
        v.description('A complex type that contains the new settings for the service.'),
      ),
    ]),
  }),
  v.metadata({ ref: 'UpdateServiceRequest' }),
)

export type UpdateServiceRequest = v.InferOutput<typeof UpdateServiceRequestSchema>

export const AttrKeySchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[a-zA-Z0-9!-~]+$/), v.maxCodePoints(255)),
  v.metadata({ ref: 'AttrKey' }),
)

export type AttrKey = v.InferOutput<typeof AttrKeySchema>

export const OperationTargetTypeSchema = v.pipe(
  v.picklist(['NAMESPACE', 'SERVICE', 'INSTANCE']),
  v.metadata({ ref: 'OperationTargetType' }),
)

export type OperationTargetType = v.InferOutput<typeof OperationTargetTypeSchema>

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
