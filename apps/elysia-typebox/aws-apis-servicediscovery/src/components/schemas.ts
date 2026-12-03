import { t } from 'elysia'

export const OperationIdSchema = t.String({ maxLength: 255 })

export const CreateHttpNamespaceResponseSchema = t.Object(
  { OperationId: t.Optional(t.Intersect([OperationIdSchema, t.Unknown()])) },
  { example: { OperationId: 'httpvoqozuhfet5kzxoxg-a-response-example' } },
)

export const NamespaceNameHttpSchema = t.String({ pattern: '^[!-~]{1,1024}$', maxLength: 1024 })

export const ResourceIdSchema = t.String({ maxLength: 64 })

export const ResourceDescriptionSchema = t.String({ maxLength: 1024 })

export const TagKeySchema = t.String({ minLength: 1, maxLength: 128 })

export const TagValueSchema = t.String({ minLength: 0, maxLength: 256 })

export const TagSchema = t.Object(
  {
    Key: t.Intersect([TagKeySchema, t.Unknown()]),
    Value: t.Intersect([TagValueSchema, t.Unknown()]),
  },
  { description: "A custom key-value pair that's associated with a resource." },
)

export const TagListSchema = t.Array(TagSchema, { minItems: 0, maxItems: 200 })

export const CreateHttpNamespaceRequestSchema = t.Object(
  {
    Name: t.Intersect([NamespaceNameHttpSchema, t.Unknown()]),
    CreatorRequestId: t.Optional(t.Intersect([ResourceIdSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([ResourceDescriptionSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { title: 'CreateHttpNamespaceRequest' },
)

export const InvalidInputSchema = t.Unknown()

export const NamespaceAlreadyExistsSchema = t.Unknown()

export const ResourceLimitExceededSchema = t.Unknown()

export const DuplicateRequestSchema = t.Unknown()

export const TooManyTagsExceptionSchema = t.Unknown()

export const CreatePrivateDnsNamespaceResponseSchema = t.Object(
  { OperationId: t.Optional(t.Intersect([OperationIdSchema, t.Unknown()])) },
  { example: { OperationId: 'gv4g5meo7ndmeh4fqskygvk23d2fijwa-k9302yzd' } },
)

export const NamespaceNamePrivateSchema = t.String({ pattern: '^[!-~]{1,253}$', maxLength: 253 })

export const RecordTTLSchema = t.Integer({ minimum: 0, maximum: 2147483647 })

export const SOASchema = t.Object(
  { TTL: t.Intersect([RecordTTLSchema, t.Unknown()]) },
  { description: 'Start of Authority (SOA) properties for a public or private DNS namespace.' },
)

export const PrivateDnsPropertiesMutableSchema = t.Object(
  { SOA: t.Intersect([SOASchema, t.Unknown()]) },
  { description: 'DNS properties for the private DNS namespace.' },
)

export const PrivateDnsNamespacePropertiesSchema = t.Object(
  { DnsProperties: t.Intersect([PrivateDnsPropertiesMutableSchema, t.Unknown()]) },
  { description: 'DNS properties for the private DNS namespace.' },
)

export const CreatePrivateDnsNamespaceRequestSchema = t.Object(
  {
    Name: t.Intersect([NamespaceNamePrivateSchema, t.Unknown()]),
    CreatorRequestId: t.Optional(t.Intersect([ResourceIdSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([ResourceDescriptionSchema, t.Unknown()])),
    Vpc: t.Intersect([ResourceIdSchema, t.Unknown()]),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
    Properties: t.Optional(t.Intersect([PrivateDnsNamespacePropertiesSchema, t.Unknown()])),
  },
  { title: 'CreatePrivateDnsNamespaceRequest' },
)

export const CreatePublicDnsNamespaceResponseSchema = t.Object(
  { OperationId: t.Optional(t.Intersect([OperationIdSchema, t.Unknown()])) },
  { example: { OperationId: 'dns2voqozuhfet5kzxoxg-a-response-example' } },
)

export const NamespaceNamePublicSchema = t.String({
  pattern:
    '^([a-zA-Z0-9]([a-zA-Z0-9\\-]{0,61}[a-zA-Z0-9])?\\.)+[a-zA-Z0-9]([a-zA-Z0-9\\-]{0,61}[a-zA-Z0-9])?$',
  maxLength: 253,
})

export const PublicDnsPropertiesMutableSchema = t.Object(
  { SOA: t.Intersect([SOASchema, t.Unknown()]) },
  { description: 'DNS properties for the public DNS namespace.' },
)

export const PublicDnsNamespacePropertiesSchema = t.Object(
  { DnsProperties: t.Intersect([PublicDnsPropertiesMutableSchema, t.Unknown()]) },
  { description: 'DNS properties for the public DNS namespace.' },
)

export const CreatePublicDnsNamespaceRequestSchema = t.Object(
  {
    Name: t.Intersect([NamespaceNamePublicSchema, t.Unknown()]),
    CreatorRequestId: t.Optional(t.Intersect([ResourceIdSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([ResourceDescriptionSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
    Properties: t.Optional(t.Intersect([PublicDnsNamespacePropertiesSchema, t.Unknown()])),
  },
  { title: 'CreatePublicDnsNamespaceRequest' },
)

export const ArnSchema = t.String({ maxLength: 255 })

export const ServiceNameSchema = t.String({
  pattern:
    '((?=^.{1,127}$)^([a-zA-Z0-9_][a-zA-Z0-9-_]{0,61}[a-zA-Z0-9_]|[a-zA-Z0-9])(\\.([a-zA-Z0-9_][a-zA-Z0-9-_]{0,61}[a-zA-Z0-9_]|[a-zA-Z0-9]))*$)|(^\\.$)',
})

export const ResourceCountSchema = t.Integer({ maximum: 9007199254740991 })

export const RoutingPolicySchema = t.UnionEnum(['MULTIVALUE', 'WEIGHTED'], { default: undefined })

export const RecordTypeSchema = t.UnionEnum(['SRV', 'A', 'AAAA', 'CNAME'], { default: undefined })

export const DnsRecordSchema = t.Object(
  {
    Type: t.Intersect([RecordTypeSchema, t.Unknown()]),
    TTL: t.Intersect([RecordTTLSchema, t.Unknown()]),
  },
  {
    description:
      'A complex type that contains information about the Route 53 DNS records that you want Cloud Map to create when you register an instance.',
  },
)

export const DnsRecordListSchema = t.Array(DnsRecordSchema)

export const DnsConfigSchema = t.Object(
  {
    NamespaceId: t.Optional(t.Intersect([ResourceIdSchema, t.Unknown()])),
    RoutingPolicy: t.Optional(t.Intersect([RoutingPolicySchema, t.Unknown()])),
    DnsRecords: t.Intersect([DnsRecordListSchema, t.Unknown()]),
  },
  {
    description:
      '<p>A complex type that contains information about the Amazon Route 53 DNS records that you want Cloud Map to create when you register an instance.</p> <important> <p>The record types of a service can only be changed by deleting the service and recreating it with a new <code>Dnsconfig</code>.</p> </important>',
  },
)

export const ServiceTypeSchema = t.UnionEnum(['HTTP', 'DNS_HTTP', 'DNS'], { default: undefined })

export const HealthCheckTypeSchema = t.UnionEnum(['HTTP', 'HTTPS', 'TCP'], { default: undefined })

export const ResourcePathSchema = t.String({ maxLength: 255 })

export const FailureThresholdSchema = t.Integer({ minimum: 1, maximum: 10 })

export const HealthCheckConfigSchema = t.Object(
  {
    Type: t.Intersect([HealthCheckTypeSchema, t.Unknown()]),
    ResourcePath: t.Optional(t.Intersect([ResourcePathSchema, t.Unknown()])),
    FailureThreshold: t.Optional(t.Intersect([FailureThresholdSchema, t.Unknown()])),
  },
  {
    description:
      '<p> <i>Public DNS and HTTP namespaces only.</i> A complex type that contains settings for an optional health check. If you specify settings for a health check, Cloud Map associates the health check with the records that you specify in <code>DnsConfig</code>.</p> <important> <p>If you specify a health check configuration, you can specify either <code>HealthCheckCustomConfig</code> or <code>HealthCheckConfig</code> but not both.</p> </important> <p>Health checks are basic Route 53 health checks that monitor an Amazon Web Services endpoint. For information about pricing for health checks, see <a href="http://aws.amazon.com/route53/pricing/">Amazon Route 53 Pricing</a>.</p> <p>Note the following about configuring health checks.</p> <dl> <dt>A and AAAA records</dt> <dd> <p>If <code>DnsConfig</code> includes configurations for both <code>A</code> and <code>AAAA</code> records, Cloud Map creates a health check that uses the IPv4 address to check the health of the resource. If the endpoint tthat\'s specified by the IPv4 address is unhealthy, Route 53 considers both the <code>A</code> and <code>AAAA</code> records to be unhealthy. </p> </dd> <dt>CNAME records</dt> <dd> <p>You can\'t specify settings for <code>HealthCheckConfig</code> when the <code>DNSConfig</code> includes <code>CNAME</code> for the value of <code>Type</code>. If you do, the <code>CreateService</code> request will fail with an <code>InvalidInput</code> error.</p> </dd> <dt>Request interval</dt> <dd> <p>A Route 53 health checker in each health-checking Amazon Web Services Region sends a health check request to an endpoint every 30 seconds. On average, your endpoint receives a health check request about every two seconds. However, health checkers don\'t coordinate with one another. Therefore, you might sometimes see several requests in one second that\'s followed by a few seconds with no health checks at all.</p> </dd> <dt>Health checking regions</dt> <dd> <p>Health checkers perform checks from all Route 53 health-checking Regions. For a list of the current Regions, see <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_HealthCheckConfig.html#Route53-Type-HealthCheckConfig-Regions">Regions</a>.</p> </dd> <dt>Alias records</dt> <dd> <p>When you register an instance, if you include the <code>AWS_ALIAS_DNS_NAME</code> attribute, Cloud Map creates a Route 53 alias record. Note the following:</p> <ul> <li> <p>Route 53 automatically sets <code>EvaluateTargetHealth</code> to true for alias records. When <code>EvaluateTargetHealth</code> is true, the alias record inherits the health of the referenced Amazon Web Services resource. such as an ELB load balancer. For more information, see <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_AliasTarget.html#Route53-Type-AliasTarget-EvaluateTargetHealth">EvaluateTargetHealth</a>.</p> </li> <li> <p>If you include <code>HealthCheckConfig</code> and then use the service to register an instance that creates an alias record, Route 53 doesn\'t create the health check.</p> </li> </ul> </dd> <dt>Charges for health checks</dt> <dd> <p>Health checks are basic Route 53 health checks that monitor an Amazon Web Services endpoint. For information about pricing for health checks, see <a href="http://aws.amazon.com/route53/pricing/">Amazon Route 53 Pricing</a>.</p> </dd> </dl>',
  },
)

export const HealthCheckCustomConfigSchema = t.Object(
  { FailureThreshold: t.Optional(t.Intersect([FailureThresholdSchema, t.Unknown()])) },
  {
    description:
      "<p>A complex type that contains information about an optional custom health check. A custom health check, which requires that you use a third-party health checker to evaluate the health of your resources, is useful in the following circumstances:</p> <ul> <li> <p>You can't use a health check that's defined by <code>HealthCheckConfig</code> because the resource isn't available over the internet. For example, you can use a custom health check when the instance is in an Amazon VPC. (To check the health of resources in a VPC, the health checker must also be in the VPC.)</p> </li> <li> <p>You want to use a third-party health checker regardless of where your resources are located.</p> </li> </ul> <important> <p>If you specify a health check configuration, you can specify either <code>HealthCheckCustomConfig</code> or <code>HealthCheckConfig</code> but not both.</p> </important> <p>To change the status of a custom health check, submit an <code>UpdateInstanceCustomHealthStatus</code> request. Cloud Map doesn't monitor the status of the resource, it just keeps a record of the status specified in the most recent <code>UpdateInstanceCustomHealthStatus</code> request.</p> <p>Here's how custom health checks work:</p> <ol> <li> <p>You create a service.</p> </li> <li> <p>You register an instance.</p> </li> <li> <p>You configure a third-party health checker to monitor the resource that's associated with the new instance. </p> <note> <p>Cloud Map doesn't check the health of the resource directly. </p> </note> </li> <li> <p>The third-party health-checker determines that the resource is unhealthy and notifies your application.</p> </li> <li> <p>Your application submits an <code>UpdateInstanceCustomHealthStatus</code> request.</p> </li> <li> <p>Cloud Map waits for 30 seconds.</p> </li> <li> <p>If another <code>UpdateInstanceCustomHealthStatus</code> request doesn't arrive during that time to change the status back to healthy, Cloud Map stops routing traffic to the resource.</p> </li> </ol>",
  },
)

export const TimestampSchema = t.Date()

export const ServiceSchema = t.Object(
  {
    Id: t.Optional(t.Intersect([ResourceIdSchema, t.Unknown()])),
    Arn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([ServiceNameSchema, t.Unknown()])),
    NamespaceId: t.Optional(t.Intersect([ResourceIdSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([ResourceDescriptionSchema, t.Unknown()])),
    InstanceCount: t.Optional(t.Intersect([ResourceCountSchema, t.Unknown()])),
    DnsConfig: t.Optional(t.Intersect([DnsConfigSchema, t.Unknown()])),
    Type: t.Optional(t.Intersect([ServiceTypeSchema, t.Unknown()])),
    HealthCheckConfig: t.Optional(t.Intersect([HealthCheckConfigSchema, t.Unknown()])),
    HealthCheckCustomConfig: t.Optional(t.Intersect([HealthCheckCustomConfigSchema, t.Unknown()])),
    CreateDate: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    CreatorRequestId: t.Optional(t.Intersect([ResourceIdSchema, t.Unknown()])),
  },
  { description: 'A complex type that contains information about the specified service.' },
)

export const CreateServiceResponseSchema = t.Object(
  { Service: t.Optional(t.Intersect([ServiceSchema, t.Unknown()])) },
  {
    example: {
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
  },
)

export const ServiceTypeOptionSchema = t.Literal('HTTP')

export const CreateServiceRequestSchema = t.Object(
  {
    Name: t.Intersect([ServiceNameSchema, t.Unknown()]),
    NamespaceId: t.Optional(t.Intersect([ResourceIdSchema, t.Unknown()])),
    CreatorRequestId: t.Optional(t.Intersect([ResourceIdSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([ResourceDescriptionSchema, t.Unknown()])),
    DnsConfig: t.Optional(t.Intersect([DnsConfigSchema, t.Unknown()])),
    HealthCheckConfig: t.Optional(t.Intersect([HealthCheckConfigSchema, t.Unknown()])),
    HealthCheckCustomConfig: t.Optional(t.Intersect([HealthCheckCustomConfigSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
    Type: t.Optional(t.Intersect([ServiceTypeOptionSchema, t.Unknown()])),
  },
  { title: 'CreateServiceRequest' },
)

export const NamespaceNotFoundSchema = t.Unknown()

export const ServiceAlreadyExistsSchema = t.Unknown()

export const DeleteNamespaceResponseSchema = t.Object(
  { OperationId: t.Optional(t.Intersect([OperationIdSchema, t.Unknown()])) },
  { example: { OperationId: 'gv4g5meo7ndmeh4fqskygvk23d2fijwa-k98y6drk' } },
)

export const DeleteNamespaceRequestSchema = t.Object(
  { Id: t.Intersect([ResourceIdSchema, t.Unknown()]) },
  { title: 'DeleteNamespaceRequest' },
)

export const ResourceInUseSchema = t.Unknown()

export const DeleteServiceResponseSchema = t.Object({}, { example: {} })

export const DeleteServiceRequestSchema = t.Object(
  { Id: t.Intersect([ResourceIdSchema, t.Unknown()]) },
  { title: 'DeleteServiceRequest' },
)

export const ServiceNotFoundSchema = t.Unknown()

export const DeregisterInstanceResponseSchema = t.Object(
  { OperationId: t.Optional(t.Intersect([OperationIdSchema, t.Unknown()])) },
  { example: { OperationId: '4yejorelbukcjzpnr6tlmrghsjwpngf4-k98rnaiq' } },
)

export const DeregisterInstanceRequestSchema = t.Object(
  {
    ServiceId: t.Intersect([ResourceIdSchema, t.Unknown()]),
    InstanceId: t.Intersect([ResourceIdSchema, t.Unknown()]),
  },
  { title: 'DeregisterInstanceRequest' },
)

export const InstanceNotFoundSchema = t.Unknown()

export const HealthStatusSchema = t.UnionEnum(['HEALTHY', 'UNHEALTHY', 'UNKNOWN'], {
  default: undefined,
})

export const AttrValueSchema = t.String({
  pattern: '^([a-zA-Z0-9!-~][ \\ta-zA-Z0-9!-~]*){0,1}[a-zA-Z0-9!-~]{0,1}$',
  maxLength: 1024,
})

export const AttributesSchema = t.Record(t.String(), AttrValueSchema)

export const HttpInstanceSummarySchema = t.Object(
  {
    InstanceId: t.Optional(t.Intersect([ResourceIdSchema, t.Unknown()])),
    NamespaceName: t.Optional(t.Intersect([NamespaceNameHttpSchema, t.Unknown()])),
    ServiceName: t.Optional(t.Intersect([ServiceNameSchema, t.Unknown()])),
    HealthStatus: t.Optional(t.Intersect([HealthStatusSchema, t.Unknown()])),
    Attributes: t.Optional(t.Intersect([AttributesSchema, t.Unknown()])),
  },
  {
    description:
      'In a response to a <a href="https://docs.aws.amazon.com/cloud-map/latest/api/API_DiscoverInstances.html">DiscoverInstances</a> request, <code>HttpInstanceSummary</code> contains information about one instance that matches the values that you specified in the request.',
  },
)

export const HttpInstanceSummaryListSchema = t.Array(HttpInstanceSummarySchema)

export const DiscoverInstancesResponseSchema = t.Object(
  { Instances: t.Optional(t.Intersect([HttpInstanceSummaryListSchema, t.Unknown()])) },
  {
    example: {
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
  },
)

export const NamespaceNameSchema = t.String({ maxLength: 1024 })

export const DiscoverMaxResultsSchema = t.Integer({ minimum: 1, maximum: 1000 })

export const HealthStatusFilterSchema = t.UnionEnum(
  ['HEALTHY', 'UNHEALTHY', 'ALL', 'HEALTHY_OR_ELSE_ALL'],
  { default: undefined },
)

export const DiscoverInstancesRequestSchema = t.Object(
  {
    NamespaceName: t.Intersect([NamespaceNameSchema, t.Unknown()]),
    ServiceName: t.Intersect([ServiceNameSchema, t.Unknown()]),
    MaxResults: t.Optional(t.Intersect([DiscoverMaxResultsSchema, t.Unknown()])),
    QueryParameters: t.Optional(t.Intersect([AttributesSchema, t.Unknown()])),
    OptionalParameters: t.Optional(t.Intersect([AttributesSchema, t.Unknown()])),
    HealthStatus: t.Optional(t.Intersect([HealthStatusFilterSchema, t.Unknown()])),
  },
  { title: 'DiscoverInstancesRequest' },
)

export const RequestLimitExceededSchema = t.Unknown()

export const InstanceSchema = t.Object(
  {
    Id: t.Intersect([ResourceIdSchema, t.Unknown()]),
    CreatorRequestId: t.Optional(t.Intersect([ResourceIdSchema, t.Unknown()])),
    Attributes: t.Optional(t.Intersect([AttributesSchema, t.Unknown()])),
  },
  {
    description:
      'A complex type that contains information about an instance that Cloud Map creates when you submit a <code>RegisterInstance</code> request.',
  },
)

export const GetInstanceResponseSchema = t.Object(
  { Instance: t.Optional(t.Intersect([InstanceSchema, t.Unknown()])) },
  {
    example: {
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
  },
)

export const GetInstanceRequestSchema = t.Object(
  {
    ServiceId: t.Intersect([ResourceIdSchema, t.Unknown()]),
    InstanceId: t.Intersect([ResourceIdSchema, t.Unknown()]),
  },
  { title: 'GetInstanceRequest' },
)

export const InstanceHealthStatusMapSchema = t.Record(t.String(), HealthStatusSchema)

export const NextTokenSchema = t.String({ maxLength: 4096 })

export const GetInstancesHealthStatusResponseSchema = t.Object(
  {
    Status: t.Optional(t.Intersect([InstanceHealthStatusMapSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  { example: { Status: { 'i-abcd1234': 'HEALTHY', 'i-abcd1235': 'UNHEALTHY' } } },
)

export const InstanceIdListSchema = t.Array(ResourceIdSchema, { minItems: 1 })

export const MaxResultsSchema = t.Integer({ minimum: 1, maximum: 100 })

export const GetInstancesHealthStatusRequestSchema = t.Object(
  {
    ServiceId: t.Intersect([ResourceIdSchema, t.Unknown()]),
    Instances: t.Optional(t.Intersect([InstanceIdListSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  { title: 'GetInstancesHealthStatusRequest' },
)

export const NamespaceTypeSchema = t.UnionEnum(['DNS_PUBLIC', 'DNS_PRIVATE', 'HTTP'], {
  default: undefined,
})

export const DnsPropertiesSchema = t.Object(
  {
    HostedZoneId: t.Optional(t.Intersect([ResourceIdSchema, t.Unknown()])),
    SOA: t.Optional(t.Intersect([SOASchema, t.Unknown()])),
  },
  {
    description:
      'A complex type that contains the ID for the Route 53 hosted zone that Cloud Map creates when you create a namespace.',
  },
)

export const HttpPropertiesSchema = t.Object(
  { HttpName: t.Optional(t.Intersect([NamespaceNameSchema, t.Unknown()])) },
  { description: 'A complex type that contains the name of an HTTP namespace.' },
)

export const NamespacePropertiesSchema = t.Object(
  {
    DnsProperties: t.Optional(t.Intersect([DnsPropertiesSchema, t.Unknown()])),
    HttpProperties: t.Optional(t.Intersect([HttpPropertiesSchema, t.Unknown()])),
  },
  {
    description: "A complex type that contains information that's specific to the namespace type.",
  },
)

export const NamespaceSchema = t.Object(
  {
    Id: t.Optional(t.Intersect([ResourceIdSchema, t.Unknown()])),
    Arn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([NamespaceNameSchema, t.Unknown()])),
    Type: t.Optional(t.Intersect([NamespaceTypeSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([ResourceDescriptionSchema, t.Unknown()])),
    ServiceCount: t.Optional(t.Intersect([ResourceCountSchema, t.Unknown()])),
    Properties: t.Optional(t.Intersect([NamespacePropertiesSchema, t.Unknown()])),
    CreateDate: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    CreatorRequestId: t.Optional(t.Intersect([ResourceIdSchema, t.Unknown()])),
  },
  { description: 'A complex type that contains information about a specified namespace.' },
)

export const GetNamespaceResponseSchema = t.Object(
  { Namespace: t.Optional(t.Intersect([NamespaceSchema, t.Unknown()])) },
  {
    example: {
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
  },
)

export const GetNamespaceRequestSchema = t.Object(
  { Id: t.Intersect([ResourceIdSchema, t.Unknown()]) },
  { title: 'GetNamespaceRequest' },
)

export const OperationTypeSchema = t.UnionEnum(
  [
    'CREATE_NAMESPACE',
    'DELETE_NAMESPACE',
    'UPDATE_NAMESPACE',
    'UPDATE_SERVICE',
    'REGISTER_INSTANCE',
    'DEREGISTER_INSTANCE',
  ],
  { default: undefined },
)

export const OperationStatusSchema = t.UnionEnum(['SUBMITTED', 'PENDING', 'SUCCESS', 'FAIL'], {
  default: undefined,
})

export const MessageSchema = t.String()

export const CodeSchema = t.String()

export const OperationTargetsMapSchema = t.Record(t.String(), ResourceIdSchema)

export const OperationSchema = t.Object(
  {
    Id: t.Optional(t.Intersect([OperationIdSchema, t.Unknown()])),
    Type: t.Optional(t.Intersect([OperationTypeSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([OperationStatusSchema, t.Unknown()])),
    ErrorMessage: t.Optional(t.Intersect([MessageSchema, t.Unknown()])),
    ErrorCode: t.Optional(t.Intersect([CodeSchema, t.Unknown()])),
    CreateDate: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    UpdateDate: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    Targets: t.Optional(t.Intersect([OperationTargetsMapSchema, t.Unknown()])),
  },
  { description: 'A complex type that contains information about a specified operation.' },
)

export const GetOperationResponseSchema = t.Object(
  { Operation: t.Optional(t.Intersect([OperationSchema, t.Unknown()])) },
  {
    example: {
      Operation: {
        CreateDate: 1587055860.121,
        Id: 'gv4g5meo7ndmeh4fqskygvk23d2fijwa-k9302yzd',
        Status: 'SUCCESS',
        Targets: { NAMESPACE: 'ns-ylexjili4cdxy3xm' },
        Type: 'CREATE_NAMESPACE',
        UpdateDate: 1587055900.469,
      },
    },
  },
)

export const GetOperationRequestSchema = t.Object(
  { OperationId: t.Intersect([ResourceIdSchema, t.Unknown()]) },
  { title: 'GetOperationRequest' },
)

export const OperationNotFoundSchema = t.Unknown()

export const GetServiceResponseSchema = t.Object(
  { Service: t.Optional(t.Intersect([ServiceSchema, t.Unknown()])) },
  {
    example: {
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
  },
)

export const GetServiceRequestSchema = t.Object(
  { Id: t.Intersect([ResourceIdSchema, t.Unknown()]) },
  { title: 'GetServiceRequest' },
)

export const InstanceSummarySchema = t.Object(
  {
    Id: t.Optional(t.Intersect([ResourceIdSchema, t.Unknown()])),
    Attributes: t.Optional(t.Intersect([AttributesSchema, t.Unknown()])),
  },
  {
    description:
      'A complex type that contains information about the instances that you registered by using a specified service.',
  },
)

export const InstanceSummaryListSchema = t.Array(InstanceSummarySchema)

export const ListInstancesResponseSchema = t.Object(
  {
    Instances: t.Optional(t.Intersect([InstanceSummaryListSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  {
    example: {
      Instances: [
        {
          Attributes: { AWS_INSTANCE_IPV4: '172.2.1.3', AWS_INSTANCE_PORT: '808' },
          Id: 'i-06bdabbae60f65a4e',
        },
      ],
    },
  },
)

export const ListInstancesRequestSchema = t.Object(
  {
    ServiceId: t.Intersect([ResourceIdSchema, t.Unknown()]),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
  },
  { title: 'ListInstancesRequest' },
)

export const NamespaceSummarySchema = t.Object(
  {
    Id: t.Optional(t.Intersect([ResourceIdSchema, t.Unknown()])),
    Arn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([NamespaceNameSchema, t.Unknown()])),
    Type: t.Optional(t.Intersect([NamespaceTypeSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([ResourceDescriptionSchema, t.Unknown()])),
    ServiceCount: t.Optional(t.Intersect([ResourceCountSchema, t.Unknown()])),
    Properties: t.Optional(t.Intersect([NamespacePropertiesSchema, t.Unknown()])),
    CreateDate: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  },
  { description: 'A complex type that contains information about a namespace.' },
)

export const NamespaceSummariesListSchema = t.Array(NamespaceSummarySchema)

export const ListNamespacesResponseSchema = t.Object(
  {
    Namespaces: t.Optional(t.Intersect([NamespaceSummariesListSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  {
    example: {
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
  },
)

export const NamespaceFilterNameSchema = t.UnionEnum(['TYPE', 'NAME', 'HTTP_NAME'], {
  default: undefined,
})

export const FilterValueSchema = t.String({ minLength: 1, maxLength: 255 })

export const FilterValuesSchema = t.Array(FilterValueSchema)

export const FilterConditionSchema = t.UnionEnum(['EQ', 'IN', 'BETWEEN', 'BEGINS_WITH'], {
  default: undefined,
})

export const NamespaceFilterSchema = t.Object(
  {
    Name: t.Intersect([NamespaceFilterNameSchema, t.Unknown()]),
    Values: t.Intersect([FilterValuesSchema, t.Unknown()]),
    Condition: t.Optional(t.Intersect([FilterConditionSchema, t.Unknown()])),
  },
  {
    description:
      'A complex type that identifies the namespaces that you want to list. You can choose to list public or private namespaces.',
  },
)

export const NamespaceFiltersSchema = t.Array(NamespaceFilterSchema)

export const ListNamespacesRequestSchema = t.Object(
  {
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
    Filters: t.Optional(t.Intersect([NamespaceFiltersSchema, t.Unknown()])),
  },
  { title: 'ListNamespacesRequest' },
)

export const OperationSummarySchema = t.Object(
  {
    Id: t.Optional(t.Intersect([OperationIdSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([OperationStatusSchema, t.Unknown()])),
  },
  {
    description:
      'A complex type that contains information about an operation that matches the criteria that you specified in a <a href="https://docs.aws.amazon.com/cloud-map/latest/api/API_ListOperations.html">ListOperations</a> request.',
  },
)

export const OperationSummaryListSchema = t.Array(OperationSummarySchema)

export const ListOperationsResponseSchema = t.Object(
  {
    Operations: t.Optional(t.Intersect([OperationSummaryListSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  {
    example: {
      Operations: [
        { Id: '76yy8ovhpdz0plmjzbsnqgnrqvpv2qdt-kexample', Status: 'SUCCESS' },
        { Id: 'prysnyzpji3u2ciy45nke83x2zanl7yk-dexample', Status: 'SUCCESS' },
        { Id: 'ko4ekftir7kzlbechsh7xvcdgcpk66gh-7example', Status: 'PENDING' },
      ],
    },
  },
)

export const OperationFilterNameSchema = t.UnionEnum(
  ['NAMESPACE_ID', 'SERVICE_ID', 'STATUS', 'TYPE', 'UPDATE_DATE'],
  { default: undefined },
)

export const OperationFilterSchema = t.Object(
  {
    Name: t.Intersect([OperationFilterNameSchema, t.Unknown()]),
    Values: t.Intersect([FilterValuesSchema, t.Unknown()]),
    Condition: t.Optional(t.Intersect([FilterConditionSchema, t.Unknown()])),
  },
  { description: 'A complex type that lets you select the operations that you want to list.' },
)

export const OperationFiltersSchema = t.Array(OperationFilterSchema)

export const ListOperationsRequestSchema = t.Object(
  {
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
    Filters: t.Optional(t.Intersect([OperationFiltersSchema, t.Unknown()])),
  },
  { title: 'ListOperationsRequest' },
)

export const ServiceSummarySchema = t.Object(
  {
    Id: t.Optional(t.Intersect([ResourceIdSchema, t.Unknown()])),
    Arn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([ServiceNameSchema, t.Unknown()])),
    Type: t.Optional(t.Intersect([ServiceTypeSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([ResourceDescriptionSchema, t.Unknown()])),
    InstanceCount: t.Optional(t.Intersect([ResourceCountSchema, t.Unknown()])),
    DnsConfig: t.Optional(t.Intersect([DnsConfigSchema, t.Unknown()])),
    HealthCheckConfig: t.Optional(t.Intersect([HealthCheckConfigSchema, t.Unknown()])),
    HealthCheckCustomConfig: t.Optional(t.Intersect([HealthCheckCustomConfigSchema, t.Unknown()])),
    CreateDate: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  },
  { description: 'A complex type that contains information about a specified service.' },
)

export const ServiceSummariesListSchema = t.Array(ServiceSummarySchema)

export const ListServicesResponseSchema = t.Object(
  {
    Services: t.Optional(t.Intersect([ServiceSummariesListSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  {
    example: {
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
  },
)

export const ServiceFilterNameSchema = t.Literal('NAMESPACE_ID')

export const ServiceFilterSchema = t.Object(
  {
    Name: t.Intersect([ServiceFilterNameSchema, t.Unknown()]),
    Values: t.Intersect([FilterValuesSchema, t.Unknown()]),
    Condition: t.Optional(t.Intersect([FilterConditionSchema, t.Unknown()])),
  },
  {
    description:
      'A complex type that lets you specify the namespaces that you want to list services for.',
  },
)

export const ServiceFiltersSchema = t.Array(ServiceFilterSchema)

export const ListServicesRequestSchema = t.Object(
  {
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
    Filters: t.Optional(t.Intersect([ServiceFiltersSchema, t.Unknown()])),
  },
  { title: 'ListServicesRequest' },
)

export const ListTagsForResourceResponseSchema = t.Object(
  { Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])) },
  {
    example: {
      Tags: [
        { Key: 'Project', Value: 'Zeta' },
        { Key: 'Department', Value: 'Engineering' },
      ],
    },
  },
)

export const AmazonResourceNameSchema = t.String({ minLength: 1, maxLength: 1011 })

export const ListTagsForResourceRequestSchema = t.Object(
  { ResourceARN: t.Intersect([AmazonResourceNameSchema, t.Unknown()]) },
  { title: 'ListTagsForResourceRequest' },
)

export const ResourceNotFoundExceptionSchema = t.Unknown()

export const RegisterInstanceResponseSchema = t.Object(
  { OperationId: t.Optional(t.Intersect([OperationIdSchema, t.Unknown()])) },
  { example: { OperationId: '4yejorelbukcjzpnr6tlmrghsjwpngf4-k95yg2u7' } },
)

export const InstanceIdSchema = t.String({ pattern: '^[0-9a-zA-Z_/:.@-]+$', maxLength: 64 })

export const RegisterInstanceRequestSchema = t.Object(
  {
    ServiceId: t.Intersect([ResourceIdSchema, t.Unknown()]),
    InstanceId: t.Intersect([InstanceIdSchema, t.Unknown()]),
    CreatorRequestId: t.Optional(t.Intersect([ResourceIdSchema, t.Unknown()])),
    Attributes: t.Intersect([AttributesSchema, t.Unknown()]),
  },
  { title: 'RegisterInstanceRequest' },
)

export const TagResourceResponseSchema = t.Object({}, { example: {} })

export const TagResourceRequestSchema = t.Object(
  {
    ResourceARN: t.Intersect([AmazonResourceNameSchema, t.Unknown()]),
    Tags: t.Intersect([TagListSchema, t.Unknown()]),
  },
  { title: 'TagResourceRequest' },
)

export const UntagResourceResponseSchema = t.Object({}, { example: {} })

export const TagKeyListSchema = t.Array(TagKeySchema, { minItems: 0, maxItems: 200 })

export const UntagResourceRequestSchema = t.Object(
  {
    ResourceARN: t.Intersect([AmazonResourceNameSchema, t.Unknown()]),
    TagKeys: t.Intersect([TagKeyListSchema, t.Unknown()]),
  },
  { title: 'UntagResourceRequest' },
)

export const UpdateHttpNamespaceResponseSchema = t.Object({
  OperationId: t.Optional(t.Intersect([OperationIdSchema, t.Unknown()])),
})

export const HttpNamespaceChangeSchema = t.Object(
  { Description: t.Intersect([ResourceDescriptionSchema, t.Unknown()]) },
  { description: 'Updated properties for the HTTP namespace.' },
)

export const UpdateHttpNamespaceRequestSchema = t.Object(
  {
    Id: t.Intersect([ResourceIdSchema, t.Unknown()]),
    UpdaterRequestId: t.Optional(t.Intersect([ResourceIdSchema, t.Unknown()])),
    Namespace: t.Intersect([HttpNamespaceChangeSchema, t.Unknown()]),
  },
  { title: 'UpdateHttpNamespaceRequest' },
)

export const CustomHealthStatusSchema = t.UnionEnum(['HEALTHY', 'UNHEALTHY'], {
  default: undefined,
})

export const UpdateInstanceCustomHealthStatusRequestSchema = t.Object(
  {
    ServiceId: t.Intersect([ResourceIdSchema, t.Unknown()]),
    InstanceId: t.Intersect([ResourceIdSchema, t.Unknown()]),
    Status: t.Intersect([CustomHealthStatusSchema, t.Unknown()]),
  },
  { title: 'UpdateInstanceCustomHealthStatusRequest' },
)

export const CustomHealthNotFoundSchema = t.Unknown()

export const UpdatePrivateDnsNamespaceResponseSchema = t.Object({
  OperationId: t.Optional(t.Intersect([OperationIdSchema, t.Unknown()])),
})

export const SOAChangeSchema = t.Object(
  { TTL: t.Intersect([RecordTTLSchema, t.Unknown()]) },
  {
    description:
      'Updated Start of Authority (SOA) properties for a public or private DNS namespace.',
  },
)

export const PrivateDnsPropertiesMutableChangeSchema = t.Object(
  { SOA: t.Intersect([SOAChangeSchema, t.Unknown()]) },
  { description: 'Updated DNS properties for the private DNS namespace.' },
)

export const PrivateDnsNamespacePropertiesChangeSchema = t.Object(
  { DnsProperties: t.Intersect([PrivateDnsPropertiesMutableChangeSchema, t.Unknown()]) },
  { description: 'Updated properties for the private DNS namespace.' },
)

export const PrivateDnsNamespaceChangeSchema = t.Object(
  {
    Description: t.Optional(t.Intersect([ResourceDescriptionSchema, t.Unknown()])),
    Properties: t.Optional(t.Intersect([PrivateDnsNamespacePropertiesChangeSchema, t.Unknown()])),
  },
  { description: 'Updated properties for the private DNS namespace.' },
)

export const UpdatePrivateDnsNamespaceRequestSchema = t.Object(
  {
    Id: t.Intersect([ResourceIdSchema, t.Unknown()]),
    UpdaterRequestId: t.Optional(t.Intersect([ResourceIdSchema, t.Unknown()])),
    Namespace: t.Intersect([PrivateDnsNamespaceChangeSchema, t.Unknown()]),
  },
  { title: 'UpdatePrivateDnsNamespaceRequest' },
)

export const UpdatePublicDnsNamespaceResponseSchema = t.Object({
  OperationId: t.Optional(t.Intersect([OperationIdSchema, t.Unknown()])),
})

export const PublicDnsPropertiesMutableChangeSchema = t.Object(
  { SOA: t.Intersect([SOAChangeSchema, t.Unknown()]) },
  { description: 'Updated DNS properties for the public DNS namespace.' },
)

export const PublicDnsNamespacePropertiesChangeSchema = t.Object(
  { DnsProperties: t.Intersect([PublicDnsPropertiesMutableChangeSchema, t.Unknown()]) },
  { description: 'Updated properties for the public DNS namespace.' },
)

export const PublicDnsNamespaceChangeSchema = t.Object(
  {
    Description: t.Optional(t.Intersect([ResourceDescriptionSchema, t.Unknown()])),
    Properties: t.Optional(t.Intersect([PublicDnsNamespacePropertiesChangeSchema, t.Unknown()])),
  },
  { description: 'Updated properties for the public DNS namespace.' },
)

export const UpdatePublicDnsNamespaceRequestSchema = t.Object(
  {
    Id: t.Intersect([ResourceIdSchema, t.Unknown()]),
    UpdaterRequestId: t.Optional(t.Intersect([ResourceIdSchema, t.Unknown()])),
    Namespace: t.Intersect([PublicDnsNamespaceChangeSchema, t.Unknown()]),
  },
  { title: 'UpdatePublicDnsNamespaceRequest' },
)

export const UpdateServiceResponseSchema = t.Object(
  { OperationId: t.Optional(t.Intersect([OperationIdSchema, t.Unknown()])) },
  { example: { OperationId: 'm35hsdrkxwjffm3xef4bxyy6vc3ewakx-jdn3y5g5' } },
)

export const DnsConfigChangeSchema = t.Object(
  { DnsRecords: t.Intersect([DnsRecordListSchema, t.Unknown()]) },
  {
    description:
      'A complex type that contains information about changes to the Route 53 DNS records that Cloud Map creates when you register an instance.',
  },
)

export const ServiceChangeSchema = t.Object(
  {
    Description: t.Optional(t.Intersect([ResourceDescriptionSchema, t.Unknown()])),
    DnsConfig: t.Optional(t.Intersect([DnsConfigChangeSchema, t.Unknown()])),
    HealthCheckConfig: t.Optional(t.Intersect([HealthCheckConfigSchema, t.Unknown()])),
  },
  { description: 'A complex type that contains changes to an existing service.' },
)

export const UpdateServiceRequestSchema = t.Object(
  {
    Id: t.Intersect([ResourceIdSchema, t.Unknown()]),
    Service: t.Intersect([ServiceChangeSchema, t.Unknown()]),
  },
  { title: 'UpdateServiceRequest' },
)

export const AttrKeySchema = t.String({ pattern: '^[a-zA-Z0-9!-~]+$', maxLength: 255 })

export const OperationTargetTypeSchema = t.UnionEnum(['NAMESPACE', 'SERVICE', 'INSTANCE'], {
  default: undefined,
})
