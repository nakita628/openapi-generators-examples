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

export const AddTagsOutputSchema = Type.Object(
  {},
  { ref: 'AddTagsOutput', description: 'Contains the output of AddTags.' },
)

export type AddTagsOutput = Static<typeof AddTagsOutputSchema>

export const AccessPointNameSchema = Type.String({ ref: 'AccessPointName' })

export type AccessPointName = Static<typeof AccessPointNameSchema>

export const TagKeySchema = Type.String({
  ref: 'TagKey',
  pattern: '^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$',
  minLength: 1,
  maxLength: 128,
})

export type TagKey = Static<typeof TagKeySchema>

export const TagValueSchema = Type.String({
  ref: 'TagValue',
  pattern: '^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$',
  minLength: 0,
  maxLength: 256,
})

export type TagValue = Static<typeof TagValueSchema>

export const TagSchema = Type.Object(
  {
    Key: Type.Intersect([TagKeySchema, Type.Any({ description: 'The key of the tag.' })]),
    Value: Type.Optional(
      Type.Intersect([TagValueSchema, Type.Any({ description: 'The value of the tag.' })]),
    ),
  },
  { ref: 'Tag', description: 'Information about a tag.' },
)

export type Tag = Static<typeof TagSchema>

export const AccessPointNotFoundExceptionSchema = Type.Any({ ref: 'AccessPointNotFoundException' })

export type AccessPointNotFoundException = Static<typeof AccessPointNotFoundExceptionSchema>

export const TooManyTagsExceptionSchema = Type.Any({ ref: 'TooManyTagsException' })

export type TooManyTagsException = Static<typeof TooManyTagsExceptionSchema>

export const DuplicateTagKeysExceptionSchema = Type.Any({ ref: 'DuplicateTagKeysException' })

export type DuplicateTagKeysException = Static<typeof DuplicateTagKeysExceptionSchema>

export const SecurityGroupIdSchema = Type.String({ ref: 'SecurityGroupId' })

export type SecurityGroupId = Static<typeof SecurityGroupIdSchema>

export const SecurityGroupsSchema = Type.Array(SecurityGroupIdSchema, { ref: 'SecurityGroups' })

export type SecurityGroups = Static<typeof SecurityGroupsSchema>

export const ApplySecurityGroupsToLoadBalancerOutputSchema = Type.Object(
  {
    SecurityGroups: Type.Optional(
      Type.Intersect([
        SecurityGroupsSchema,
        Type.Any({
          description: 'The IDs of the security groups associated with the load balancer.',
        }),
      ]),
    ),
  },
  {
    ref: 'ApplySecurityGroupsToLoadBalancerOutput',
    description: 'Contains the output of ApplySecurityGroupsToLoadBalancer.',
    examples: [{ SecurityGroups: ['sg-fc448899'] }],
  },
)

export type ApplySecurityGroupsToLoadBalancerOutput = Static<
  typeof ApplySecurityGroupsToLoadBalancerOutputSchema
>

export const InvalidConfigurationRequestExceptionSchema = Type.Any({
  ref: 'InvalidConfigurationRequestException',
})

export type InvalidConfigurationRequestException = Static<
  typeof InvalidConfigurationRequestExceptionSchema
>

export const InvalidSecurityGroupExceptionSchema = Type.Any({
  ref: 'InvalidSecurityGroupException',
})

export type InvalidSecurityGroupException = Static<typeof InvalidSecurityGroupExceptionSchema>

export const SubnetIdSchema = Type.String({ ref: 'SubnetId' })

export type SubnetId = Static<typeof SubnetIdSchema>

export const SubnetsSchema = Type.Array(SubnetIdSchema, { ref: 'Subnets' })

export type Subnets = Static<typeof SubnetsSchema>

export const AttachLoadBalancerToSubnetsOutputSchema = Type.Object(
  {
    Subnets: Type.Optional(
      Type.Intersect([
        SubnetsSchema,
        Type.Any({ description: 'The IDs of the subnets attached to the load balancer.' }),
      ]),
    ),
  },
  {
    ref: 'AttachLoadBalancerToSubnetsOutput',
    description: 'Contains the output of AttachLoadBalancerToSubnets.',
    examples: [{ Subnets: ['subnet-15aaab61', 'subnet-0ecac448'] }],
  },
)

export type AttachLoadBalancerToSubnetsOutput = Static<
  typeof AttachLoadBalancerToSubnetsOutputSchema
>

export const SubnetNotFoundExceptionSchema = Type.Any({ ref: 'SubnetNotFoundException' })

export type SubnetNotFoundException = Static<typeof SubnetNotFoundExceptionSchema>

export const InvalidSubnetExceptionSchema = Type.Any({ ref: 'InvalidSubnetException' })

export type InvalidSubnetException = Static<typeof InvalidSubnetExceptionSchema>

export const HealthCheckTargetSchema = Type.String({ ref: 'HealthCheckTarget' })

export type HealthCheckTarget = Static<typeof HealthCheckTargetSchema>

export const HealthCheckIntervalSchema = Type.Integer({
  ref: 'HealthCheckInterval',
  minimum: 5,
  maximum: 300,
})

export type HealthCheckInterval = Static<typeof HealthCheckIntervalSchema>

export const HealthCheckTimeoutSchema = Type.Integer({
  ref: 'HealthCheckTimeout',
  minimum: 2,
  maximum: 60,
})

export type HealthCheckTimeout = Static<typeof HealthCheckTimeoutSchema>

export const UnhealthyThresholdSchema = Type.Integer({
  ref: 'UnhealthyThreshold',
  minimum: 2,
  maximum: 10,
})

export type UnhealthyThreshold = Static<typeof UnhealthyThresholdSchema>

export const HealthyThresholdSchema = Type.Integer({
  ref: 'HealthyThreshold',
  minimum: 2,
  maximum: 10,
})

export type HealthyThreshold = Static<typeof HealthyThresholdSchema>

export const HealthCheckSchema = Type.Object(
  {
    Target: Type.Intersect([
      HealthCheckTargetSchema,
      Type.Any({
        description:
          '<p>The instance being checked. The protocol is either TCP, HTTP, HTTPS, or SSL. The range of valid ports is one (1) through 65535.</p> <p>TCP is the default, specified as a TCP: port pair, for example "TCP:5000". In this case, a health check simply attempts to open a TCP connection to the instance on the specified port. Failure to connect within the configured timeout is considered unhealthy.</p> <p>SSL is also specified as SSL: port pair, for example, SSL:5000.</p> <p>For HTTP/HTTPS, you must include a ping path in the string. HTTP is specified as a HTTP:port;/;PathToPing; grouping, for example "HTTP:80/weather/us/wa/seattle". In this case, a HTTP GET request is issued to the instance on the given port and path. Any answer other than "200 OK" within the timeout period is considered unhealthy.</p> <p>The total length of the HTTP ping target must be 1024 16-bit Unicode characters or less.</p>',
      }),
    ]),
    Interval: Type.Intersect([
      HealthCheckIntervalSchema,
      Type.Any({
        description:
          'The approximate interval, in seconds, between health checks of an individual instance.',
      }),
    ]),
    Timeout: Type.Intersect([
      HealthCheckTimeoutSchema,
      Type.Any({
        description:
          '<p>The amount of time, in seconds, during which no response means a failed health check.</p> <p>This value must be less than the <code>Interval</code> value.</p>',
      }),
    ]),
    UnhealthyThreshold: Type.Intersect([
      UnhealthyThresholdSchema,
      Type.Any({
        description:
          'The number of consecutive health check failures required before moving the instance to the <code>Unhealthy</code> state.',
      }),
    ]),
    HealthyThreshold: Type.Intersect([
      HealthyThresholdSchema,
      Type.Any({
        description:
          'The number of consecutive health checks successes required before moving the instance to the <code>Healthy</code> state.',
      }),
    ]),
  },
  { ref: 'HealthCheck', description: 'Information about a health check.' },
)

export type HealthCheck = Static<typeof HealthCheckSchema>

export const ConfigureHealthCheckOutputSchema = Type.Object(
  {
    HealthCheck: Type.Optional(
      Type.Intersect([HealthCheckSchema, Type.Any({ description: 'The updated health check.' })]),
    ),
  },
  {
    ref: 'ConfigureHealthCheckOutput',
    description: 'Contains the output of ConfigureHealthCheck.',
    examples: [
      {
        HealthCheck: {
          HealthyThreshold: 2,
          Interval: 30,
          Target: 'HTTP:80/png',
          Timeout: 3,
          UnhealthyThreshold: 2,
        },
      },
    ],
  },
)

export type ConfigureHealthCheckOutput = Static<typeof ConfigureHealthCheckOutputSchema>

export const CreateAppCookieStickinessPolicyOutputSchema = Type.Object(
  {},
  {
    ref: 'CreateAppCookieStickinessPolicyOutput',
    description: 'Contains the output for CreateAppCookieStickinessPolicy.',
  },
)

export type CreateAppCookieStickinessPolicyOutput = Static<
  typeof CreateAppCookieStickinessPolicyOutputSchema
>

export const DuplicatePolicyNameExceptionSchema = Type.Any({ ref: 'DuplicatePolicyNameException' })

export type DuplicatePolicyNameException = Static<typeof DuplicatePolicyNameExceptionSchema>

export const TooManyPoliciesExceptionSchema = Type.Any({ ref: 'TooManyPoliciesException' })

export type TooManyPoliciesException = Static<typeof TooManyPoliciesExceptionSchema>

export const CreateLBCookieStickinessPolicyOutputSchema = Type.Object(
  {},
  {
    ref: 'CreateLBCookieStickinessPolicyOutput',
    description: 'Contains the output for CreateLBCookieStickinessPolicy.',
  },
)

export type CreateLBCookieStickinessPolicyOutput = Static<
  typeof CreateLBCookieStickinessPolicyOutputSchema
>

export const DNSNameSchema = Type.String({ ref: 'DNSName' })

export type DNSName = Static<typeof DNSNameSchema>

export const CreateAccessPointOutputSchema = Type.Object(
  {
    DNSName: Type.Optional(
      Type.Intersect([
        DNSNameSchema,
        Type.Any({ description: 'The DNS name of the load balancer.' }),
      ]),
    ),
  },
  {
    ref: 'CreateAccessPointOutput',
    description: 'Contains the output for CreateLoadBalancer.',
    examples: [{ DNSName: 'internal-my-load-balancer-123456789.us-west-2.elb.amazonaws.com' }],
  },
)

export type CreateAccessPointOutput = Static<typeof CreateAccessPointOutputSchema>

export const ProtocolSchema = Type.String({ ref: 'Protocol' })

export type Protocol = Static<typeof ProtocolSchema>

export const AccessPointPortSchema = Type.Integer({ ref: 'AccessPointPort' })

export type AccessPointPort = Static<typeof AccessPointPortSchema>

export const InstancePortSchema = Type.Integer({ ref: 'InstancePort', minimum: 1, maximum: 65535 })

export type InstancePort = Static<typeof InstancePortSchema>

export const SSLCertificateIdSchema = Type.String({ ref: 'SSLCertificateId' })

export type SSLCertificateId = Static<typeof SSLCertificateIdSchema>

export const ListenerSchema = Type.Object(
  {
    Protocol: Type.Intersect([
      ProtocolSchema,
      Type.Any({
        description:
          'The load balancer transport protocol to use for routing: HTTP, HTTPS, TCP, or SSL.',
      }),
    ]),
    LoadBalancerPort: Type.Intersect([
      AccessPointPortSchema,
      Type.Any({
        description:
          'The port on which the load balancer is listening. On EC2-VPC, you can specify any port from the range 1-65535. On EC2-Classic, you can specify any port from the following list: 25, 80, 443, 465, 587, 1024-65535.',
      }),
    ]),
    InstanceProtocol: Type.Optional(
      Type.Intersect([
        ProtocolSchema,
        Type.Any({
          description:
            "<p>The protocol to use for routing traffic to instances: HTTP, HTTPS, TCP, or SSL.</p> <p>If the front-end protocol is TCP or SSL, the back-end protocol must be TCP or SSL. If the front-end protocol is HTTP or HTTPS, the back-end protocol must be HTTP or HTTPS.</p> <p>If there is another listener with the same <code>InstancePort</code> whose <code>InstanceProtocol</code> is secure, (HTTPS or SSL), the listener's <code>InstanceProtocol</code> must also be secure.</p> <p>If there is another listener with the same <code>InstancePort</code> whose <code>InstanceProtocol</code> is HTTP or TCP, the listener's <code>InstanceProtocol</code> must be HTTP or TCP.</p>",
        }),
      ]),
    ),
    InstancePort: Type.Intersect([
      InstancePortSchema,
      Type.Any({ description: 'The port on which the instance is listening.' }),
    ]),
    SSLCertificateId: Type.Optional(
      Type.Intersect([
        SSLCertificateIdSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the server certificate.' }),
      ]),
    ),
  },
  {
    ref: 'Listener',
    description:
      '<p>Information about a listener.</p> <p>For information about the protocols and the ports supported by Elastic Load Balancing, see <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/classic/elb-listener-config.html">Listeners for Your Classic Load Balancer</a> in the <i>Classic Load Balancers Guide</i>.</p>',
  },
)

export type Listener = Static<typeof ListenerSchema>

export const AvailabilityZoneSchema = Type.String({ ref: 'AvailabilityZone' })

export type AvailabilityZone = Static<typeof AvailabilityZoneSchema>

export const DuplicateAccessPointNameExceptionSchema = Type.Any({
  ref: 'DuplicateAccessPointNameException',
})

export type DuplicateAccessPointNameException = Static<
  typeof DuplicateAccessPointNameExceptionSchema
>

export const TooManyAccessPointsExceptionSchema = Type.Any({ ref: 'TooManyAccessPointsException' })

export type TooManyAccessPointsException = Static<typeof TooManyAccessPointsExceptionSchema>

export const CertificateNotFoundExceptionSchema = Type.Any({ ref: 'CertificateNotFoundException' })

export type CertificateNotFoundException = Static<typeof CertificateNotFoundExceptionSchema>

export const InvalidSchemeExceptionSchema = Type.Any({ ref: 'InvalidSchemeException' })

export type InvalidSchemeException = Static<typeof InvalidSchemeExceptionSchema>

export const UnsupportedProtocolExceptionSchema = Type.Any({ ref: 'UnsupportedProtocolException' })

export type UnsupportedProtocolException = Static<typeof UnsupportedProtocolExceptionSchema>

export const OperationNotPermittedExceptionSchema = Type.Any({
  ref: 'OperationNotPermittedException',
})

export type OperationNotPermittedException = Static<typeof OperationNotPermittedExceptionSchema>

export const CreateLoadBalancerListenerOutputSchema = Type.Object(
  {},
  {
    ref: 'CreateLoadBalancerListenerOutput',
    description: 'Contains the parameters for CreateLoadBalancerListener.',
  },
)

export type CreateLoadBalancerListenerOutput = Static<typeof CreateLoadBalancerListenerOutputSchema>

export const DuplicateListenerExceptionSchema = Type.Any({ ref: 'DuplicateListenerException' })

export type DuplicateListenerException = Static<typeof DuplicateListenerExceptionSchema>

export const CreateLoadBalancerPolicyOutputSchema = Type.Object(
  {},
  {
    ref: 'CreateLoadBalancerPolicyOutput',
    description: 'Contains the output of CreateLoadBalancerPolicy.',
  },
)

export type CreateLoadBalancerPolicyOutput = Static<typeof CreateLoadBalancerPolicyOutputSchema>

export const AttributeNameSchema = Type.String({ ref: 'AttributeName' })

export type AttributeName = Static<typeof AttributeNameSchema>

export const AttributeValueSchema = Type.String({ ref: 'AttributeValue' })

export type AttributeValue = Static<typeof AttributeValueSchema>

export const PolicyAttributeSchema = Type.Object(
  {
    AttributeName: Type.Optional(
      Type.Intersect([
        AttributeNameSchema,
        Type.Any({ description: 'The name of the attribute.' }),
      ]),
    ),
    AttributeValue: Type.Optional(
      Type.Intersect([
        AttributeValueSchema,
        Type.Any({ description: 'The value of the attribute.' }),
      ]),
    ),
  },
  { ref: 'PolicyAttribute', description: 'Information about a policy attribute.' },
)

export type PolicyAttribute = Static<typeof PolicyAttributeSchema>

export const PolicyTypeNotFoundExceptionSchema = Type.Any({ ref: 'PolicyTypeNotFoundException' })

export type PolicyTypeNotFoundException = Static<typeof PolicyTypeNotFoundExceptionSchema>

export const DeleteAccessPointOutputSchema = Type.Object(
  {},
  { ref: 'DeleteAccessPointOutput', description: 'Contains the output of DeleteLoadBalancer.' },
)

export type DeleteAccessPointOutput = Static<typeof DeleteAccessPointOutputSchema>

export const DeleteLoadBalancerListenerOutputSchema = Type.Object(
  {},
  {
    ref: 'DeleteLoadBalancerListenerOutput',
    description: 'Contains the output of DeleteLoadBalancerListeners.',
  },
)

export type DeleteLoadBalancerListenerOutput = Static<typeof DeleteLoadBalancerListenerOutputSchema>

export const DeleteLoadBalancerPolicyOutputSchema = Type.Object(
  {},
  {
    ref: 'DeleteLoadBalancerPolicyOutput',
    description: 'Contains the output of DeleteLoadBalancerPolicy.',
  },
)

export type DeleteLoadBalancerPolicyOutput = Static<typeof DeleteLoadBalancerPolicyOutputSchema>

export const InstanceIdSchema = Type.String({ ref: 'InstanceId' })

export type InstanceId = Static<typeof InstanceIdSchema>

export const InstanceSchema = Type.Object(
  {
    InstanceId: Type.Optional(
      Type.Intersect([InstanceIdSchema, Type.Any({ description: 'The instance ID.' })]),
    ),
  },
  { ref: 'Instance', description: 'The ID of an EC2 instance.' },
)

export type Instance = Static<typeof InstanceSchema>

export const InstancesSchema = Type.Array(InstanceSchema, { ref: 'Instances' })

export type Instances = Static<typeof InstancesSchema>

export const DeregisterEndPointsOutputSchema = Type.Object(
  {
    Instances: Type.Optional(
      Type.Intersect([
        InstancesSchema,
        Type.Any({ description: 'The remaining instances registered with the load balancer.' }),
      ]),
    ),
  },
  {
    ref: 'DeregisterEndPointsOutput',
    description: 'Contains the output of DeregisterInstancesFromLoadBalancer.',
    examples: [{ Instances: [{ InstanceId: 'i-207d9717' }, { InstanceId: 'i-afefb49b' }] }],
  },
)

export type DeregisterEndPointsOutput = Static<typeof DeregisterEndPointsOutputSchema>

export const InvalidEndPointExceptionSchema = Type.Any({ ref: 'InvalidEndPointException' })

export type InvalidEndPointException = Static<typeof InvalidEndPointExceptionSchema>

export const NameSchema = Type.String({ ref: 'Name' })

export type Name = Static<typeof NameSchema>

export const MaxSchema = Type.String({ ref: 'Max' })

export type Max = Static<typeof MaxSchema>

export const LimitSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([
        NameSchema,
        Type.Any({
          description:
            '<p>The name of the limit. The possible values are:</p> <ul> <li> <p>classic-listeners</p> </li> <li> <p>classic-load-balancers</p> </li> <li> <p>classic-registered-instances</p> </li> </ul>',
        }),
      ]),
    ),
    Max: Type.Optional(
      Type.Intersect([MaxSchema, Type.Any({ description: 'The maximum value of the limit.' })]),
    ),
  },
  {
    ref: 'Limit',
    description: 'Information about an Elastic Load Balancing resource limit for your AWS account.',
  },
)

export type Limit = Static<typeof LimitSchema>

export const LimitsSchema = Type.Array(LimitSchema, { ref: 'Limits' })

export type Limits = Static<typeof LimitsSchema>

export const MarkerSchema = Type.String({ ref: 'Marker' })

export type Marker = Static<typeof MarkerSchema>

export const DescribeAccountLimitsOutputSchema = Type.Object(
  {
    Limits: Type.Optional(
      Type.Intersect([LimitsSchema, Type.Any({ description: 'Information about the limits.' })]),
    ),
    NextMarker: Type.Optional(
      Type.Intersect([
        MarkerSchema,
        Type.Any({
          description:
            'The marker to use when requesting the next set of results. If there are no additional results, the string is empty.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeAccountLimitsOutput' },
)

export type DescribeAccountLimitsOutput = Static<typeof DescribeAccountLimitsOutputSchema>

export const StateSchema = Type.String({ ref: 'State' })

export type State = Static<typeof StateSchema>

export const ReasonCodeSchema = Type.String({ ref: 'ReasonCode' })

export type ReasonCode = Static<typeof ReasonCodeSchema>

export const DescriptionSchema = Type.String({ ref: 'Description' })

export type Description = Static<typeof DescriptionSchema>

export const InstanceStateSchema = Type.Object(
  {
    InstanceId: Type.Optional(
      Type.Intersect([InstanceIdSchema, Type.Any({ description: 'The ID of the instance.' })]),
    ),
    State: Type.Optional(
      Type.Intersect([
        StateSchema,
        Type.Any({
          description:
            '<p>The current state of the instance.</p> <p>Valid values: <code>InService</code> | <code>OutOfService</code> | <code>Unknown</code> </p>',
        }),
      ]),
    ),
    ReasonCode: Type.Optional(
      Type.Intersect([
        ReasonCodeSchema,
        Type.Any({
          description:
            '<p>Information about the cause of <code>OutOfService</code> instances. Specifically, whether the cause is Elastic Load Balancing or the instance.</p> <p>Valid values: <code>ELB</code> | <code>Instance</code> | <code>N/A</code> </p>',
        }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({
          description:
            '<p>A description of the instance state. This string can contain one or more of the following messages.</p> <ul> <li> <p> <code>N/A</code> </p> </li> <li> <p> <code>A transient error occurred. Please try again later.</code> </p> </li> <li> <p> <code>Instance has failed at least the UnhealthyThreshold number of health checks consecutively.</code> </p> </li> <li> <p> <code>Instance has not passed the configured HealthyThreshold number of health checks consecutively.</code> </p> </li> <li> <p> <code>Instance registration is still in progress.</code> </p> </li> <li> <p> <code>Instance is in the EC2 Availability Zone for which LoadBalancer is not configured to route traffic to.</code> </p> </li> <li> <p> <code>Instance is not currently registered with the LoadBalancer.</code> </p> </li> <li> <p> <code>Instance deregistration currently in progress.</code> </p> </li> <li> <p> <code>Disable Availability Zone is currently in progress.</code> </p> </li> <li> <p> <code>Instance is in pending state.</code> </p> </li> <li> <p> <code>Instance is in stopped state.</code> </p> </li> <li> <p> <code>Instance is in terminated state.</code> </p> </li> </ul>',
        }),
      ]),
    ),
  },
  { ref: 'InstanceState', description: 'Information about the state of an EC2 instance.' },
)

export type InstanceState = Static<typeof InstanceStateSchema>

export const InstanceStatesSchema = Type.Array(InstanceStateSchema, { ref: 'InstanceStates' })

export type InstanceStates = Static<typeof InstanceStatesSchema>

export const DescribeEndPointStateOutputSchema = Type.Object(
  {
    InstanceStates: Type.Optional(
      Type.Intersect([
        InstanceStatesSchema,
        Type.Any({ description: 'Information about the health of the instances.' }),
      ]),
    ),
  },
  {
    ref: 'DescribeEndPointStateOutput',
    description: 'Contains the output for DescribeInstanceHealth.',
    examples: [
      {
        InstanceStates: [
          { Description: 'N/A', InstanceId: 'i-207d9717', ReasonCode: 'N/A', State: 'InService' },
          { Description: 'N/A', InstanceId: 'i-afefb49b', ReasonCode: 'N/A', State: 'InService' },
        ],
      },
    ],
  },
)

export type DescribeEndPointStateOutput = Static<typeof DescribeEndPointStateOutputSchema>

export const CrossZoneLoadBalancingEnabledSchema = Type.Boolean({
  ref: 'CrossZoneLoadBalancingEnabled',
})

export type CrossZoneLoadBalancingEnabled = Static<typeof CrossZoneLoadBalancingEnabledSchema>

export const CrossZoneLoadBalancingSchema = Type.Object(
  {
    Enabled: Type.Intersect([
      CrossZoneLoadBalancingEnabledSchema,
      Type.Any({
        description:
          'Specifies whether cross-zone load balancing is enabled for the load balancer.',
      }),
    ]),
  },
  {
    ref: 'CrossZoneLoadBalancing',
    description: 'Information about the <code>CrossZoneLoadBalancing</code> attribute.',
  },
)

export type CrossZoneLoadBalancing = Static<typeof CrossZoneLoadBalancingSchema>

export const AccessLogEnabledSchema = Type.Boolean({ ref: 'AccessLogEnabled' })

export type AccessLogEnabled = Static<typeof AccessLogEnabledSchema>

export const S3BucketNameSchema = Type.String({ ref: 'S3BucketName' })

export type S3BucketName = Static<typeof S3BucketNameSchema>

export const AccessLogIntervalSchema = Type.Integer({ ref: 'AccessLogInterval' })

export type AccessLogInterval = Static<typeof AccessLogIntervalSchema>

export const AccessLogPrefixSchema = Type.String({ ref: 'AccessLogPrefix' })

export type AccessLogPrefix = Static<typeof AccessLogPrefixSchema>

export const AccessLogSchema = Type.Object(
  {
    Enabled: Type.Intersect([
      AccessLogEnabledSchema,
      Type.Any({ description: 'Specifies whether access logs are enabled for the load balancer.' }),
    ]),
    S3BucketName: Type.Optional(
      Type.Intersect([
        S3BucketNameSchema,
        Type.Any({
          description: 'The name of the Amazon S3 bucket where the access logs are stored.',
        }),
      ]),
    ),
    EmitInterval: Type.Optional(
      Type.Intersect([
        AccessLogIntervalSchema,
        Type.Any({
          description:
            '<p>The interval for publishing the access logs. You can specify an interval of either 5 minutes or 60 minutes.</p> <p>Default: 60 minutes</p>',
        }),
      ]),
    ),
    S3BucketPrefix: Type.Optional(
      Type.Intersect([
        AccessLogPrefixSchema,
        Type.Any({
          description:
            'The logical hierarchy you created for your Amazon S3 bucket, for example <code>my-bucket-prefix/prod</code>. If the prefix is not provided, the log is placed at the root level of the bucket.',
        }),
      ]),
    ),
  },
  { ref: 'AccessLog', description: 'Information about the <code>AccessLog</code> attribute.' },
)

export type AccessLog = Static<typeof AccessLogSchema>

export const ConnectionDrainingEnabledSchema = Type.Boolean({ ref: 'ConnectionDrainingEnabled' })

export type ConnectionDrainingEnabled = Static<typeof ConnectionDrainingEnabledSchema>

export const ConnectionDrainingTimeoutSchema = Type.Integer({ ref: 'ConnectionDrainingTimeout' })

export type ConnectionDrainingTimeout = Static<typeof ConnectionDrainingTimeoutSchema>

export const ConnectionDrainingSchema = Type.Object(
  {
    Enabled: Type.Intersect([
      ConnectionDrainingEnabledSchema,
      Type.Any({
        description: 'Specifies whether connection draining is enabled for the load balancer.',
      }),
    ]),
    Timeout: Type.Optional(
      Type.Intersect([
        ConnectionDrainingTimeoutSchema,
        Type.Any({
          description:
            'The maximum time, in seconds, to keep the existing connections open before deregistering the instances.',
        }),
      ]),
    ),
  },
  {
    ref: 'ConnectionDraining',
    description: 'Information about the <code>ConnectionDraining</code> attribute.',
  },
)

export type ConnectionDraining = Static<typeof ConnectionDrainingSchema>

export const IdleTimeoutSchema = Type.Integer({ ref: 'IdleTimeout', minimum: 1, maximum: 3600 })

export type IdleTimeout = Static<typeof IdleTimeoutSchema>

export const ConnectionSettingsSchema = Type.Object(
  {
    IdleTimeout: Type.Intersect([
      IdleTimeoutSchema,
      Type.Any({
        description:
          'The time, in seconds, that the connection is allowed to be idle (no data has been sent over the connection) before it is closed by the load balancer.',
      }),
    ]),
  },
  {
    ref: 'ConnectionSettings',
    description: 'Information about the <code>ConnectionSettings</code> attribute.',
  },
)

export type ConnectionSettings = Static<typeof ConnectionSettingsSchema>

export const AdditionalAttributeKeySchema = Type.String({
  ref: 'AdditionalAttributeKey',
  pattern: '^[a-zA-Z0-9.]+$',
  maxLength: 256,
})

export type AdditionalAttributeKey = Static<typeof AdditionalAttributeKeySchema>

export const AdditionalAttributeValueSchema = Type.String({
  ref: 'AdditionalAttributeValue',
  pattern: '^[a-zA-Z0-9.]+$',
  maxLength: 256,
})

export type AdditionalAttributeValue = Static<typeof AdditionalAttributeValueSchema>

export const AdditionalAttributeSchema = Type.Object(
  {
    Key: Type.Optional(
      Type.Intersect([
        AdditionalAttributeKeySchema,
        Type.Any({
          description:
            '<p>The name of the attribute.</p> <p>The following attribute is supported.</p> <ul> <li> <p> <code>elb.http.desyncmitigationmode</code> - Determines how the load balancer handles requests that might pose a security risk to your application. The possible values are <code>monitor</code>, <code>defensive</code>, and <code>strictest</code>. The default is <code>defensive</code>.</p> </li> </ul>',
        }),
      ]),
    ),
    Value: Type.Optional(
      Type.Intersect([
        AdditionalAttributeValueSchema,
        Type.Any({ description: 'This value of the attribute.' }),
      ]),
    ),
  },
  {
    ref: 'AdditionalAttribute',
    description: 'Information about additional load balancer attributes.',
  },
)

export type AdditionalAttribute = Static<typeof AdditionalAttributeSchema>

export const AdditionalAttributesSchema = Type.Array(AdditionalAttributeSchema, {
  ref: 'AdditionalAttributes',
  maxItems: 10,
})

export type AdditionalAttributes = Static<typeof AdditionalAttributesSchema>

export const LoadBalancerAttributesSchema = Type.Object(
  {
    CrossZoneLoadBalancing: Type.Optional(
      Type.Intersect([
        CrossZoneLoadBalancingSchema,
        Type.Any({
          description:
            '<p>If enabled, the load balancer routes the request traffic evenly across all instances regardless of the Availability Zones.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/classic/enable-disable-crosszone-lb.html">Configure Cross-Zone Load Balancing</a> in the <i>Classic Load Balancers Guide</i>.</p>',
        }),
      ]),
    ),
    AccessLog: Type.Optional(
      Type.Intersect([
        AccessLogSchema,
        Type.Any({
          description:
            '<p>If enabled, the load balancer captures detailed information of all requests and delivers the information to the Amazon S3 bucket that you specify.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/classic/enable-access-logs.html">Enable Access Logs</a> in the <i>Classic Load Balancers Guide</i>.</p>',
        }),
      ]),
    ),
    ConnectionDraining: Type.Optional(
      Type.Intersect([
        ConnectionDrainingSchema,
        Type.Any({
          description:
            '<p>If enabled, the load balancer allows existing requests to complete before the load balancer shifts traffic away from a deregistered or unhealthy instance.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/classic/config-conn-drain.html">Configure Connection Draining</a> in the <i>Classic Load Balancers Guide</i>.</p>',
        }),
      ]),
    ),
    ConnectionSettings: Type.Optional(
      Type.Intersect([
        ConnectionSettingsSchema,
        Type.Any({
          description:
            '<p>If enabled, the load balancer allows the connections to remain idle (no data is sent over the connection) for the specified duration.</p> <p>By default, Elastic Load Balancing maintains a 60-second idle connection timeout for both front-end and back-end connections of your load balancer. For more information, see <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/classic/config-idle-timeout.html">Configure Idle Connection Timeout</a> in the <i>Classic Load Balancers Guide</i>.</p>',
        }),
      ]),
    ),
    AdditionalAttributes: Type.Optional(
      Type.Intersect([
        AdditionalAttributesSchema,
        Type.Any({ description: 'Any additional attributes.' }),
      ]),
    ),
  },
  { ref: 'LoadBalancerAttributes', description: 'The attributes for a load balancer.' },
)

export type LoadBalancerAttributes = Static<typeof LoadBalancerAttributesSchema>

export const DescribeLoadBalancerAttributesOutputSchema = Type.Object(
  {
    LoadBalancerAttributes: Type.Optional(
      Type.Intersect([
        LoadBalancerAttributesSchema,
        Type.Any({ description: 'Information about the load balancer attributes.' }),
      ]),
    ),
  },
  {
    ref: 'DescribeLoadBalancerAttributesOutput',
    description: 'Contains the output of DescribeLoadBalancerAttributes.',
    examples: [
      {
        LoadBalancerAttributes: {
          AccessLog: { Enabled: false },
          ConnectionDraining: { Enabled: false, Timeout: 300 },
          ConnectionSettings: { IdleTimeout: 60 },
          CrossZoneLoadBalancing: { Enabled: false },
        },
      },
    ],
  },
)

export type DescribeLoadBalancerAttributesOutput = Static<
  typeof DescribeLoadBalancerAttributesOutputSchema
>

export const LoadBalancerAttributeNotFoundExceptionSchema = Type.Any({
  ref: 'LoadBalancerAttributeNotFoundException',
})

export type LoadBalancerAttributeNotFoundException = Static<
  typeof LoadBalancerAttributeNotFoundExceptionSchema
>

export const PolicyNameSchema = Type.String({ ref: 'PolicyName' })

export type PolicyName = Static<typeof PolicyNameSchema>

export const PolicyTypeNameSchema = Type.String({ ref: 'PolicyTypeName' })

export type PolicyTypeName = Static<typeof PolicyTypeNameSchema>

export const PolicyAttributeDescriptionSchema = Type.Object(
  {
    AttributeName: Type.Optional(
      Type.Intersect([
        AttributeNameSchema,
        Type.Any({ description: 'The name of the attribute.' }),
      ]),
    ),
    AttributeValue: Type.Optional(
      Type.Intersect([
        AttributeValueSchema,
        Type.Any({ description: 'The value of the attribute.' }),
      ]),
    ),
  },
  { ref: 'PolicyAttributeDescription', description: 'Information about a policy attribute.' },
)

export type PolicyAttributeDescription = Static<typeof PolicyAttributeDescriptionSchema>

export const PolicyAttributeDescriptionsSchema = Type.Array(PolicyAttributeDescriptionSchema, {
  ref: 'PolicyAttributeDescriptions',
})

export type PolicyAttributeDescriptions = Static<typeof PolicyAttributeDescriptionsSchema>

export const PolicyDescriptionSchema = Type.Object(
  {
    PolicyName: Type.Optional(
      Type.Intersect([PolicyNameSchema, Type.Any({ description: 'The name of the policy.' })]),
    ),
    PolicyTypeName: Type.Optional(
      Type.Intersect([
        PolicyTypeNameSchema,
        Type.Any({ description: 'The name of the policy type.' }),
      ]),
    ),
    PolicyAttributeDescriptions: Type.Optional(
      Type.Intersect([
        PolicyAttributeDescriptionsSchema,
        Type.Any({ description: 'The policy attributes.' }),
      ]),
    ),
  },
  { ref: 'PolicyDescription', description: 'Information about a policy.' },
)

export type PolicyDescription = Static<typeof PolicyDescriptionSchema>

export const PolicyDescriptionsSchema = Type.Array(PolicyDescriptionSchema, {
  ref: 'PolicyDescriptions',
})

export type PolicyDescriptions = Static<typeof PolicyDescriptionsSchema>

export const DescribeLoadBalancerPoliciesOutputSchema = Type.Object(
  {
    PolicyDescriptions: Type.Optional(
      Type.Intersect([
        PolicyDescriptionsSchema,
        Type.Any({ description: 'Information about the policies.' }),
      ]),
    ),
  },
  {
    ref: 'DescribeLoadBalancerPoliciesOutput',
    description: 'Contains the output of DescribeLoadBalancerPolicies.',
    examples: [
      {
        PolicyDescriptions: [
          {
            PolicyAttributeDescriptions: [
              { AttributeName: 'PublicKeyPolicyName', AttributeValue: 'my-PublicKey-policy' },
            ],
            PolicyName: 'my-authentication-policy',
            PolicyTypeName: 'BackendServerAuthenticationPolicyType',
          },
        ],
      },
    ],
  },
)

export type DescribeLoadBalancerPoliciesOutput = Static<
  typeof DescribeLoadBalancerPoliciesOutputSchema
>

export const PolicyNotFoundExceptionSchema = Type.Any({ ref: 'PolicyNotFoundException' })

export type PolicyNotFoundException = Static<typeof PolicyNotFoundExceptionSchema>

export const AttributeTypeSchema = Type.String({ ref: 'AttributeType' })

export type AttributeType = Static<typeof AttributeTypeSchema>

export const DefaultValueSchema = Type.String({ ref: 'DefaultValue' })

export type DefaultValue = Static<typeof DefaultValueSchema>

export const CardinalitySchema = Type.String({ ref: 'Cardinality' })

export type Cardinality = Static<typeof CardinalitySchema>

export const PolicyAttributeTypeDescriptionSchema = Type.Object(
  {
    AttributeName: Type.Optional(
      Type.Intersect([
        AttributeNameSchema,
        Type.Any({ description: 'The name of the attribute.' }),
      ]),
    ),
    AttributeType: Type.Optional(
      Type.Intersect([
        AttributeTypeSchema,
        Type.Any({
          description:
            'The type of the attribute. For example, <code>Boolean</code> or <code>Integer</code>.',
        }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({ description: 'A description of the attribute.' }),
      ]),
    ),
    DefaultValue: Type.Optional(
      Type.Intersect([
        DefaultValueSchema,
        Type.Any({ description: 'The default value of the attribute, if applicable.' }),
      ]),
    ),
    Cardinality: Type.Optional(
      Type.Intersect([
        CardinalitySchema,
        Type.Any({
          description:
            '<p>The cardinality of the attribute.</p> <p>Valid values:</p> <ul> <li> <p>ONE(1) : Single value required</p> </li> <li> <p>ZERO_OR_ONE(0..1) : Up to one value is allowed</p> </li> <li> <p>ZERO_OR_MORE(0..*) : Optional. Multiple values are allowed</p> </li> <li> <p>ONE_OR_MORE(1..*0) : Required. Multiple values are allowed</p> </li> </ul>',
        }),
      ]),
    ),
  },
  {
    ref: 'PolicyAttributeTypeDescription',
    description: 'Information about a policy attribute type.',
  },
)

export type PolicyAttributeTypeDescription = Static<typeof PolicyAttributeTypeDescriptionSchema>

export const PolicyAttributeTypeDescriptionsSchema = Type.Array(
  PolicyAttributeTypeDescriptionSchema,
  { ref: 'PolicyAttributeTypeDescriptions' },
)

export type PolicyAttributeTypeDescriptions = Static<typeof PolicyAttributeTypeDescriptionsSchema>

export const PolicyTypeDescriptionSchema = Type.Object(
  {
    PolicyTypeName: Type.Optional(
      Type.Intersect([
        PolicyTypeNameSchema,
        Type.Any({ description: 'The name of the policy type.' }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({ description: 'A description of the policy type.' }),
      ]),
    ),
    PolicyAttributeTypeDescriptions: Type.Optional(
      Type.Intersect([
        PolicyAttributeTypeDescriptionsSchema,
        Type.Any({
          description:
            'The description of the policy attributes associated with the policies defined by Elastic Load Balancing.',
        }),
      ]),
    ),
  },
  { ref: 'PolicyTypeDescription', description: 'Information about a policy type.' },
)

export type PolicyTypeDescription = Static<typeof PolicyTypeDescriptionSchema>

export const PolicyTypeDescriptionsSchema = Type.Array(PolicyTypeDescriptionSchema, {
  ref: 'PolicyTypeDescriptions',
})

export type PolicyTypeDescriptions = Static<typeof PolicyTypeDescriptionsSchema>

export const DescribeLoadBalancerPolicyTypesOutputSchema = Type.Object(
  {
    PolicyTypeDescriptions: Type.Optional(
      Type.Intersect([
        PolicyTypeDescriptionsSchema,
        Type.Any({ description: 'Information about the policy types.' }),
      ]),
    ),
  },
  {
    ref: 'DescribeLoadBalancerPolicyTypesOutput',
    description: 'Contains the output of DescribeLoadBalancerPolicyTypes.',
    examples: [
      {
        PolicyTypeDescriptions: [
          {
            Description:
              'Policy that controls whether to include the IP address and port of the originating request for TCP messages. This policy operates on TCP listeners only.',
            PolicyAttributeTypeDescriptions: [
              { AttributeName: 'ProxyProtocol', AttributeType: 'Boolean', Cardinality: 'ONE' },
            ],
            PolicyTypeName: 'ProxyProtocolPolicyType',
          },
        ],
      },
    ],
  },
)

export type DescribeLoadBalancerPolicyTypesOutput = Static<
  typeof DescribeLoadBalancerPolicyTypesOutputSchema
>

export const PolicyNamesSchema = Type.Array(PolicyNameSchema, { ref: 'PolicyNames' })

export type PolicyNames = Static<typeof PolicyNamesSchema>

export const ListenerDescriptionSchema = Type.Object(
  {
    Listener: Type.Optional(
      Type.Intersect([ListenerSchema, Type.Any({ description: 'The listener.' })]),
    ),
    PolicyNames: Type.Optional(
      Type.Intersect([
        PolicyNamesSchema,
        Type.Any({
          description: 'The policies. If there are no policies enabled, the list is empty.',
        }),
      ]),
    ),
  },
  { ref: 'ListenerDescription', description: 'The policies enabled for a listener.' },
)

export type ListenerDescription = Static<typeof ListenerDescriptionSchema>

export const ListenerDescriptionsSchema = Type.Array(ListenerDescriptionSchema, {
  ref: 'ListenerDescriptions',
})

export type ListenerDescriptions = Static<typeof ListenerDescriptionsSchema>

export const CookieNameSchema = Type.String({ ref: 'CookieName' })

export type CookieName = Static<typeof CookieNameSchema>

export const AppCookieStickinessPolicySchema = Type.Object(
  {
    PolicyName: Type.Optional(
      Type.Intersect([
        PolicyNameSchema,
        Type.Any({
          description:
            'The mnemonic name for the policy being created. The name must be unique within a set of policies for this load balancer.',
        }),
      ]),
    ),
    CookieName: Type.Optional(
      Type.Intersect([
        CookieNameSchema,
        Type.Any({ description: 'The name of the application cookie used for stickiness.' }),
      ]),
    ),
  },
  {
    ref: 'AppCookieStickinessPolicy',
    description: 'Information about a policy for application-controlled session stickiness.',
  },
)

export type AppCookieStickinessPolicy = Static<typeof AppCookieStickinessPolicySchema>

export const AppCookieStickinessPoliciesSchema = Type.Array(AppCookieStickinessPolicySchema, {
  ref: 'AppCookieStickinessPolicies',
})

export type AppCookieStickinessPolicies = Static<typeof AppCookieStickinessPoliciesSchema>

export const CookieExpirationPeriodSchema = Type.Integer({ ref: 'CookieExpirationPeriod' })

export type CookieExpirationPeriod = Static<typeof CookieExpirationPeriodSchema>

export const LBCookieStickinessPolicySchema = Type.Object(
  {
    PolicyName: Type.Optional(
      Type.Intersect([
        PolicyNameSchema,
        Type.Any({
          description:
            'The name of the policy. This name must be unique within the set of policies for this load balancer.',
        }),
      ]),
    ),
    CookieExpirationPeriod: Type.Optional(
      Type.Intersect([
        CookieExpirationPeriodSchema,
        Type.Any({
          description:
            'The time period, in seconds, after which the cookie should be considered stale. If this parameter is not specified, the stickiness session lasts for the duration of the browser session.',
        }),
      ]),
    ),
  },
  {
    ref: 'LBCookieStickinessPolicy',
    description: 'Information about a policy for duration-based session stickiness.',
  },
)

export type LBCookieStickinessPolicy = Static<typeof LBCookieStickinessPolicySchema>

export const LBCookieStickinessPoliciesSchema = Type.Array(LBCookieStickinessPolicySchema, {
  ref: 'LBCookieStickinessPolicies',
})

export type LBCookieStickinessPolicies = Static<typeof LBCookieStickinessPoliciesSchema>

export const PoliciesSchema = Type.Object(
  {
    AppCookieStickinessPolicies: Type.Optional(
      Type.Intersect([
        AppCookieStickinessPoliciesSchema,
        Type.Any({
          description:
            'The stickiness policies created using <a>CreateAppCookieStickinessPolicy</a>.',
        }),
      ]),
    ),
    LBCookieStickinessPolicies: Type.Optional(
      Type.Intersect([
        LBCookieStickinessPoliciesSchema,
        Type.Any({
          description:
            'The stickiness policies created using <a>CreateLBCookieStickinessPolicy</a>.',
        }),
      ]),
    ),
    OtherPolicies: Type.Optional(
      Type.Intersect([
        PolicyNamesSchema,
        Type.Any({ description: 'The policies other than the stickiness policies.' }),
      ]),
    ),
  },
  { ref: 'Policies', description: 'The policies for a load balancer.' },
)

export type Policies = Static<typeof PoliciesSchema>

export const BackendServerDescriptionSchema = Type.Object(
  {
    InstancePort: Type.Optional(
      Type.Intersect([
        InstancePortSchema,
        Type.Any({ description: 'The port on which the EC2 instance is listening.' }),
      ]),
    ),
    PolicyNames: Type.Optional(
      Type.Intersect([
        PolicyNamesSchema,
        Type.Any({ description: 'The names of the policies enabled for the EC2 instance.' }),
      ]),
    ),
  },
  {
    ref: 'BackendServerDescription',
    description: 'Information about the configuration of an EC2 instance.',
  },
)

export type BackendServerDescription = Static<typeof BackendServerDescriptionSchema>

export const BackendServerDescriptionsSchema = Type.Array(BackendServerDescriptionSchema, {
  ref: 'BackendServerDescriptions',
})

export type BackendServerDescriptions = Static<typeof BackendServerDescriptionsSchema>

export const AvailabilityZonesSchema = Type.Array(AvailabilityZoneSchema, {
  ref: 'AvailabilityZones',
})

export type AvailabilityZones = Static<typeof AvailabilityZonesSchema>

export const VPCIdSchema = Type.String({ ref: 'VPCId' })

export type VPCId = Static<typeof VPCIdSchema>

export const SecurityGroupOwnerAliasSchema = Type.String({ ref: 'SecurityGroupOwnerAlias' })

export type SecurityGroupOwnerAlias = Static<typeof SecurityGroupOwnerAliasSchema>

export const SecurityGroupNameSchema = Type.String({ ref: 'SecurityGroupName' })

export type SecurityGroupName = Static<typeof SecurityGroupNameSchema>

export const SourceSecurityGroupSchema = Type.Object(
  {
    OwnerAlias: Type.Optional(
      Type.Intersect([
        SecurityGroupOwnerAliasSchema,
        Type.Any({ description: 'The owner of the security group.' }),
      ]),
    ),
    GroupName: Type.Optional(
      Type.Intersect([
        SecurityGroupNameSchema,
        Type.Any({ description: 'The name of the security group.' }),
      ]),
    ),
  },
  { ref: 'SourceSecurityGroup', description: 'Information about a source security group.' },
)

export type SourceSecurityGroup = Static<typeof SourceSecurityGroupSchema>

export const CreatedTimeSchema = Type.String({ ref: 'CreatedTime', format: 'date-time' })

export type CreatedTime = Static<typeof CreatedTimeSchema>

export const LoadBalancerSchemeSchema = Type.String({ ref: 'LoadBalancerScheme' })

export type LoadBalancerScheme = Static<typeof LoadBalancerSchemeSchema>

export const LoadBalancerDescriptionSchema = Type.Object(
  {
    LoadBalancerName: Type.Optional(
      Type.Intersect([
        AccessPointNameSchema,
        Type.Any({ description: 'The name of the load balancer.' }),
      ]),
    ),
    DNSName: Type.Optional(
      Type.Intersect([
        DNSNameSchema,
        Type.Any({ description: 'The DNS name of the load balancer.' }),
      ]),
    ),
    CanonicalHostedZoneName: Type.Optional(
      Type.Intersect([
        DNSNameSchema,
        Type.Any({
          description:
            '<p>The DNS name of the load balancer.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/classic/using-domain-names-with-elb.html">Configure a Custom Domain Name</a> in the <i>Classic Load Balancers Guide</i>.</p>',
        }),
      ]),
    ),
    CanonicalHostedZoneNameID: Type.Optional(
      Type.Intersect([
        DNSNameSchema,
        Type.Any({
          description: 'The ID of the Amazon Route 53 hosted zone for the load balancer.',
        }),
      ]),
    ),
    ListenerDescriptions: Type.Optional(
      Type.Intersect([
        ListenerDescriptionsSchema,
        Type.Any({ description: 'The listeners for the load balancer.' }),
      ]),
    ),
    Policies: Type.Optional(
      Type.Intersect([
        PoliciesSchema,
        Type.Any({ description: 'The policies defined for the load balancer.' }),
      ]),
    ),
    BackendServerDescriptions: Type.Optional(
      Type.Intersect([
        BackendServerDescriptionsSchema,
        Type.Any({ description: 'Information about your EC2 instances.' }),
      ]),
    ),
    AvailabilityZones: Type.Optional(
      Type.Intersect([
        AvailabilityZonesSchema,
        Type.Any({ description: 'The Availability Zones for the load balancer.' }),
      ]),
    ),
    Subnets: Type.Optional(
      Type.Intersect([
        SubnetsSchema,
        Type.Any({ description: 'The IDs of the subnets for the load balancer.' }),
      ]),
    ),
    VPCId: Type.Optional(
      Type.Intersect([
        VPCIdSchema,
        Type.Any({ description: 'The ID of the VPC for the load balancer.' }),
      ]),
    ),
    Instances: Type.Optional(
      Type.Intersect([
        InstancesSchema,
        Type.Any({ description: 'The IDs of the instances for the load balancer.' }),
      ]),
    ),
    HealthCheck: Type.Optional(
      Type.Intersect([
        HealthCheckSchema,
        Type.Any({
          description: 'Information about the health checks conducted on the load balancer.',
        }),
      ]),
    ),
    SourceSecurityGroup: Type.Optional(
      Type.Intersect([
        SourceSecurityGroupSchema,
        Type.Any({
          description:
            'The security group for the load balancer, which you can use as part of your inbound rules for your registered instances. To only allow traffic from load balancers, add a security group rule that specifies this source security group as the inbound source.',
        }),
      ]),
    ),
    SecurityGroups: Type.Optional(
      Type.Intersect([
        SecurityGroupsSchema,
        Type.Any({
          description:
            'The security groups for the load balancer. Valid only for load balancers in a VPC.',
        }),
      ]),
    ),
    CreatedTime: Type.Optional(
      Type.Intersect([
        CreatedTimeSchema,
        Type.Any({ description: 'The date and time the load balancer was created.' }),
      ]),
    ),
    Scheme: Type.Optional(
      Type.Intersect([
        LoadBalancerSchemeSchema,
        Type.Any({
          description:
            '<p>The type of load balancer. Valid only for load balancers in a VPC.</p> <p>If <code>Scheme</code> is <code>internet-facing</code>, the load balancer has a public DNS name that resolves to a public IP address.</p> <p>If <code>Scheme</code> is <code>internal</code>, the load balancer has a public DNS name that resolves to a private IP address.</p>',
        }),
      ]),
    ),
  },
  { ref: 'LoadBalancerDescription', description: 'Information about a load balancer.' },
)

export type LoadBalancerDescription = Static<typeof LoadBalancerDescriptionSchema>

export const LoadBalancerDescriptionsSchema = Type.Array(LoadBalancerDescriptionSchema, {
  ref: 'LoadBalancerDescriptions',
})

export type LoadBalancerDescriptions = Static<typeof LoadBalancerDescriptionsSchema>

export const DescribeAccessPointsOutputSchema = Type.Object(
  {
    LoadBalancerDescriptions: Type.Optional(
      Type.Intersect([
        LoadBalancerDescriptionsSchema,
        Type.Any({ description: 'Information about the load balancers.' }),
      ]),
    ),
    NextMarker: Type.Optional(
      Type.Intersect([
        MarkerSchema,
        Type.Any({
          description:
            'The marker to use when requesting the next set of results. If there are no additional results, the string is empty.',
        }),
      ]),
    ),
  },
  {
    ref: 'DescribeAccessPointsOutput',
    description: 'Contains the parameters for DescribeLoadBalancers.',
    examples: [
      {
        LoadBalancerDescriptions: [
          {
            AvailabilityZones: ['us-west-2a'],
            BackendServerDescriptions: [
              { InstancePort: 80, PolicyNames: ['my-ProxyProtocol-policy'] },
            ],
            CanonicalHostedZoneName: 'my-load-balancer-1234567890.us-west-2.elb.amazonaws.com',
            CanonicalHostedZoneNameID: 'Z3DZXE0EXAMPLE',
            CreatedTime: '2015-03-19T03:24:02.650Z',
            DNSName: 'my-load-balancer-1234567890.us-west-2.elb.amazonaws.com',
            HealthCheck: {
              HealthyThreshold: 2,
              Interval: 30,
              Target: 'HTTP:80/png',
              Timeout: 3,
              UnhealthyThreshold: 2,
            },
            Instances: [{ InstanceId: 'i-207d9717' }, { InstanceId: 'i-afefb49b' }],
            ListenerDescriptions: [
              {
                Listener: {
                  InstancePort: 80,
                  InstanceProtocol: 'HTTP',
                  LoadBalancerPort: 80,
                  Protocol: 'HTTP',
                },
                PolicyNames: [],
              },
              {
                Listener: {
                  InstancePort: 443,
                  InstanceProtocol: 'HTTPS',
                  LoadBalancerPort: 443,
                  Protocol: 'HTTPS',
                  SSLCertificateId: 'arn:aws:iam::123456789012:server-certificate/my-server-cert',
                },
                PolicyNames: ['ELBSecurityPolicy-2015-03'],
              },
            ],
            LoadBalancerName: 'my-load-balancer',
            Policies: {
              AppCookieStickinessPolicies: [],
              LBCookieStickinessPolicies: [
                { CookieExpirationPeriod: 60, PolicyName: 'my-duration-cookie-policy' },
              ],
              OtherPolicies: [
                'my-PublicKey-policy',
                'my-authentication-policy',
                'my-SSLNegotiation-policy',
                'my-ProxyProtocol-policy',
                'ELBSecurityPolicy-2015-03',
              ],
            },
            Scheme: 'internet-facing',
            SecurityGroups: ['sg-a61988c3'],
            SourceSecurityGroup: { GroupName: 'my-elb-sg', OwnerAlias: '123456789012' },
            Subnets: ['subnet-15aaab61'],
            VPCId: 'vpc-a01106c2',
          },
        ],
      },
    ],
  },
)

export type DescribeAccessPointsOutput = Static<typeof DescribeAccessPointsOutputSchema>

export const DependencyThrottleExceptionSchema = Type.Any({ ref: 'DependencyThrottleException' })

export type DependencyThrottleException = Static<typeof DependencyThrottleExceptionSchema>

export const TagListSchema = Type.Array(TagSchema, { ref: 'TagList', minItems: 1 })

export type TagList = Static<typeof TagListSchema>

export const TagDescriptionSchema = Type.Object(
  {
    LoadBalancerName: Type.Optional(
      Type.Intersect([
        AccessPointNameSchema,
        Type.Any({ description: 'The name of the load balancer.' }),
      ]),
    ),
    Tags: Type.Optional(Type.Intersect([TagListSchema, Type.Any({ description: 'The tags.' })])),
  },
  { ref: 'TagDescription', description: 'The tags associated with a load balancer.' },
)

export type TagDescription = Static<typeof TagDescriptionSchema>

export const TagDescriptionsSchema = Type.Array(TagDescriptionSchema, { ref: 'TagDescriptions' })

export type TagDescriptions = Static<typeof TagDescriptionsSchema>

export const DescribeTagsOutputSchema = Type.Object(
  {
    TagDescriptions: Type.Optional(
      Type.Intersect([
        TagDescriptionsSchema,
        Type.Any({ description: 'Information about the tags.' }),
      ]),
    ),
  },
  {
    ref: 'DescribeTagsOutput',
    description: 'Contains the output for DescribeTags.',
    examples: [
      {
        TagDescriptions: [
          {
            LoadBalancerName: 'my-load-balancer',
            Tags: [
              { Key: 'project', Value: 'lima' },
              { Key: 'department', Value: 'digital-media' },
            ],
          },
        ],
      },
    ],
  },
)

export type DescribeTagsOutput = Static<typeof DescribeTagsOutputSchema>

export const DetachLoadBalancerFromSubnetsOutputSchema = Type.Object(
  {
    Subnets: Type.Optional(
      Type.Intersect([
        SubnetsSchema,
        Type.Any({ description: 'The IDs of the remaining subnets for the load balancer.' }),
      ]),
    ),
  },
  {
    ref: 'DetachLoadBalancerFromSubnetsOutput',
    description: 'Contains the output of DetachLoadBalancerFromSubnets.',
    examples: [{ Subnets: ['subnet-15aaab61'] }],
  },
)

export type DetachLoadBalancerFromSubnetsOutput = Static<
  typeof DetachLoadBalancerFromSubnetsOutputSchema
>

export const RemoveAvailabilityZonesOutputSchema = Type.Object(
  {
    AvailabilityZones: Type.Optional(
      Type.Intersect([
        AvailabilityZonesSchema,
        Type.Any({ description: 'The remaining Availability Zones for the load balancer.' }),
      ]),
    ),
  },
  {
    ref: 'RemoveAvailabilityZonesOutput',
    description: 'Contains the output for DisableAvailabilityZonesForLoadBalancer.',
    examples: [{ AvailabilityZones: ['us-west-2b'] }],
  },
)

export type RemoveAvailabilityZonesOutput = Static<typeof RemoveAvailabilityZonesOutputSchema>

export const AddAvailabilityZonesOutputSchema = Type.Object(
  {
    AvailabilityZones: Type.Optional(
      Type.Intersect([
        AvailabilityZonesSchema,
        Type.Any({ description: 'The updated list of Availability Zones for the load balancer.' }),
      ]),
    ),
  },
  {
    ref: 'AddAvailabilityZonesOutput',
    description: 'Contains the output of EnableAvailabilityZonesForLoadBalancer.',
    examples: [{ AvailabilityZones: ['us-west-2a', 'us-west-2b'] }],
  },
)

export type AddAvailabilityZonesOutput = Static<typeof AddAvailabilityZonesOutputSchema>

export const ModifyLoadBalancerAttributesOutputSchema = Type.Object(
  {
    LoadBalancerName: Type.Optional(
      Type.Intersect([
        AccessPointNameSchema,
        Type.Any({ description: 'The name of the load balancer.' }),
      ]),
    ),
    LoadBalancerAttributes: Type.Optional(
      Type.Intersect([
        LoadBalancerAttributesSchema,
        Type.Any({ description: 'Information about the load balancer attributes.' }),
      ]),
    ),
  },
  {
    ref: 'ModifyLoadBalancerAttributesOutput',
    description: 'Contains the output of ModifyLoadBalancerAttributes.',
    examples: [
      {
        LoadBalancerAttributes: { ConnectionDraining: { Enabled: true, Timeout: 300 } },
        LoadBalancerName: 'my-load-balancer',
      },
    ],
  },
)

export type ModifyLoadBalancerAttributesOutput = Static<
  typeof ModifyLoadBalancerAttributesOutputSchema
>

export const RegisterEndPointsOutputSchema = Type.Object(
  {
    Instances: Type.Optional(
      Type.Intersect([
        InstancesSchema,
        Type.Any({ description: 'The updated list of instances for the load balancer.' }),
      ]),
    ),
  },
  {
    ref: 'RegisterEndPointsOutput',
    description: 'Contains the output of RegisterInstancesWithLoadBalancer.',
    examples: [
      {
        Instances: [
          { InstanceId: 'i-d6f6fae3' },
          { InstanceId: 'i-207d9717' },
          { InstanceId: 'i-afefb49b' },
        ],
      },
    ],
  },
)

export type RegisterEndPointsOutput = Static<typeof RegisterEndPointsOutputSchema>

export const RemoveTagsOutputSchema = Type.Object(
  {},
  { ref: 'RemoveTagsOutput', description: 'Contains the output of RemoveTags.' },
)

export type RemoveTagsOutput = Static<typeof RemoveTagsOutputSchema>

export const TagKeyOnlySchema = Type.Object(
  {
    Key: Type.Optional(
      Type.Intersect([TagKeySchema, Type.Any({ description: 'The name of the key.' })]),
    ),
  },
  { ref: 'TagKeyOnly', description: 'The key of a tag.' },
)

export type TagKeyOnly = Static<typeof TagKeyOnlySchema>

export const SetLoadBalancerListenerSSLCertificateOutputSchema = Type.Object(
  {},
  {
    ref: 'SetLoadBalancerListenerSSLCertificateOutput',
    description: 'Contains the output of SetLoadBalancerListenerSSLCertificate.',
  },
)

export type SetLoadBalancerListenerSSLCertificateOutput = Static<
  typeof SetLoadBalancerListenerSSLCertificateOutputSchema
>

export const ListenerNotFoundExceptionSchema = Type.Any({ ref: 'ListenerNotFoundException' })

export type ListenerNotFoundException = Static<typeof ListenerNotFoundExceptionSchema>

export const SetLoadBalancerPoliciesForBackendServerOutputSchema = Type.Object(
  {},
  {
    ref: 'SetLoadBalancerPoliciesForBackendServerOutput',
    description: 'Contains the output of SetLoadBalancerPoliciesForBackendServer.',
  },
)

export type SetLoadBalancerPoliciesForBackendServerOutput = Static<
  typeof SetLoadBalancerPoliciesForBackendServerOutputSchema
>

export const SetLoadBalancerPoliciesOfListenerOutputSchema = Type.Object(
  {},
  {
    ref: 'SetLoadBalancerPoliciesOfListenerOutput',
    description: 'Contains the output of SetLoadBalancePoliciesOfListener.',
  },
)

export type SetLoadBalancerPoliciesOfListenerOutput = Static<
  typeof SetLoadBalancerPoliciesOfListenerOutputSchema
>

export const AddAvailabilityZonesInputSchema = Type.Object(
  {
    LoadBalancerName: Type.Intersect([
      AccessPointNameSchema,
      Type.Any({ description: 'The name of the load balancer.' }),
    ]),
    AvailabilityZones: Type.Intersect([
      AvailabilityZonesSchema,
      Type.Any({
        description:
          'The Availability Zones. These must be in the same region as the load balancer.',
      }),
    ]),
  },
  {
    ref: 'AddAvailabilityZonesInput',
    description: 'Contains the parameters for EnableAvailabilityZonesForLoadBalancer.',
  },
)

export type AddAvailabilityZonesInput = Static<typeof AddAvailabilityZonesInputSchema>

export const LoadBalancerNamesSchema = Type.Array(AccessPointNameSchema, {
  ref: 'LoadBalancerNames',
})

export type LoadBalancerNames = Static<typeof LoadBalancerNamesSchema>

export const AddTagsInputSchema = Type.Object(
  {
    LoadBalancerNames: Type.Intersect([
      LoadBalancerNamesSchema,
      Type.Any({
        description: 'The name of the load balancer. You can specify one load balancer only.',
      }),
    ]),
    Tags: Type.Intersect([TagListSchema, Type.Any({ description: 'The tags.' })]),
  },
  { ref: 'AddTagsInput', description: 'Contains the parameters for AddTags.' },
)

export type AddTagsInput = Static<typeof AddTagsInputSchema>

export const ApplySecurityGroupsToLoadBalancerInputSchema = Type.Object(
  {
    LoadBalancerName: Type.Intersect([
      AccessPointNameSchema,
      Type.Any({ description: 'The name of the load balancer.' }),
    ]),
    SecurityGroups: Type.Intersect([
      SecurityGroupsSchema,
      Type.Any({
        description:
          'The IDs of the security groups to associate with the load balancer. Note that you cannot specify the name of the security group.',
      }),
    ]),
  },
  {
    ref: 'ApplySecurityGroupsToLoadBalancerInput',
    description: 'Contains the parameters for ApplySecurityGroupsToLoadBalancer.',
  },
)

export type ApplySecurityGroupsToLoadBalancerInput = Static<
  typeof ApplySecurityGroupsToLoadBalancerInputSchema
>

export const AttachLoadBalancerToSubnetsInputSchema = Type.Object(
  {
    LoadBalancerName: Type.Intersect([
      AccessPointNameSchema,
      Type.Any({ description: 'The name of the load balancer.' }),
    ]),
    Subnets: Type.Intersect([
      SubnetsSchema,
      Type.Any({
        description:
          'The IDs of the subnets to add. You can add only one subnet per Availability Zone.',
      }),
    ]),
  },
  {
    ref: 'AttachLoadBalancerToSubnetsInput',
    description: 'Contains the parameters for AttachLoaBalancerToSubnets.',
  },
)

export type AttachLoadBalancerToSubnetsInput = Static<typeof AttachLoadBalancerToSubnetsInputSchema>

export const ConfigureHealthCheckInputSchema = Type.Object(
  {
    LoadBalancerName: Type.Intersect([
      AccessPointNameSchema,
      Type.Any({ description: 'The name of the load balancer.' }),
    ]),
    HealthCheck: Type.Intersect([
      HealthCheckSchema,
      Type.Any({ description: 'The configuration information.' }),
    ]),
  },
  {
    ref: 'ConfigureHealthCheckInput',
    description: 'Contains the parameters for ConfigureHealthCheck.',
  },
)

export type ConfigureHealthCheckInput = Static<typeof ConfigureHealthCheckInputSchema>

export const ListenersSchema = Type.Array(ListenerSchema, { ref: 'Listeners' })

export type Listeners = Static<typeof ListenersSchema>

export const CreateAccessPointInputSchema = Type.Object(
  {
    LoadBalancerName: Type.Intersect([
      AccessPointNameSchema,
      Type.Any({
        description:
          '<p>The name of the load balancer.</p> <p>This name must be unique within your set of load balancers for the region, must have a maximum of 32 characters, must contain only alphanumeric characters or hyphens, and cannot begin or end with a hyphen.</p>',
      }),
    ]),
    Listeners: Type.Intersect([
      ListenersSchema,
      Type.Any({
        description:
          '<p>The listeners.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/classic/elb-listener-config.html">Listeners for Your Classic Load Balancer</a> in the <i>Classic Load Balancers Guide</i>.</p>',
      }),
    ]),
    AvailabilityZones: Type.Optional(
      Type.Intersect([
        AvailabilityZonesSchema,
        Type.Any({
          description:
            '<p>One or more Availability Zones from the same region as the load balancer.</p> <p>You must specify at least one Availability Zone.</p> <p>You can add more Availability Zones after you create the load balancer using <a>EnableAvailabilityZonesForLoadBalancer</a>.</p>',
        }),
      ]),
    ),
    Subnets: Type.Optional(
      Type.Intersect([
        SubnetsSchema,
        Type.Any({
          description:
            'The IDs of the subnets in your VPC to attach to the load balancer. Specify one subnet per Availability Zone specified in <code>AvailabilityZones</code>.',
        }),
      ]),
    ),
    SecurityGroups: Type.Optional(
      Type.Intersect([
        SecurityGroupsSchema,
        Type.Any({ description: 'The IDs of the security groups to assign to the load balancer.' }),
      ]),
    ),
    Scheme: Type.Optional(
      Type.Intersect([
        LoadBalancerSchemeSchema,
        Type.Any({
          description:
            '<p>The type of a load balancer. Valid only for load balancers in a VPC.</p> <p>By default, Elastic Load Balancing creates an Internet-facing load balancer with a DNS name that resolves to public IP addresses. For more information about Internet-facing and Internal load balancers, see <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/userguide/how-elastic-load-balancing-works.html#load-balancer-scheme">Load Balancer Scheme</a> in the <i>Elastic Load Balancing User Guide</i>.</p> <p>Specify <code>internal</code> to create a load balancer with a DNS name that resolves to private IP addresses.</p>',
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({
          description:
            '<p>A list of tags to assign to the load balancer.</p> <p>For more information about tagging your load balancer, see <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/classic/add-remove-tags.html">Tag Your Classic Load Balancer</a> in the <i>Classic Load Balancers Guide</i>.</p>',
        }),
      ]),
    ),
  },
  { ref: 'CreateAccessPointInput', description: 'Contains the parameters for CreateLoadBalancer.' },
)

export type CreateAccessPointInput = Static<typeof CreateAccessPointInputSchema>

export const CreateAppCookieStickinessPolicyInputSchema = Type.Object(
  {
    LoadBalancerName: Type.Intersect([
      AccessPointNameSchema,
      Type.Any({ description: 'The name of the load balancer.' }),
    ]),
    PolicyName: Type.Intersect([
      PolicyNameSchema,
      Type.Any({
        description:
          'The name of the policy being created. Policy names must consist of alphanumeric characters and dashes (-). This name must be unique within the set of policies for this load balancer.',
      }),
    ]),
    CookieName: Type.Intersect([
      CookieNameSchema,
      Type.Any({ description: 'The name of the application cookie used for stickiness.' }),
    ]),
  },
  {
    ref: 'CreateAppCookieStickinessPolicyInput',
    description: 'Contains the parameters for CreateAppCookieStickinessPolicy.',
  },
)

export type CreateAppCookieStickinessPolicyInput = Static<
  typeof CreateAppCookieStickinessPolicyInputSchema
>

export const CreateLBCookieStickinessPolicyInputSchema = Type.Object(
  {
    LoadBalancerName: Type.Intersect([
      AccessPointNameSchema,
      Type.Any({ description: 'The name of the load balancer.' }),
    ]),
    PolicyName: Type.Intersect([
      PolicyNameSchema,
      Type.Any({
        description:
          'The name of the policy being created. Policy names must consist of alphanumeric characters and dashes (-). This name must be unique within the set of policies for this load balancer.',
      }),
    ]),
    CookieExpirationPeriod: Type.Optional(
      Type.Intersect([
        CookieExpirationPeriodSchema,
        Type.Any({
          description:
            'The time period, in seconds, after which the cookie should be considered stale. If you do not specify this parameter, the default value is 0, which indicates that the sticky session should last for the duration of the browser session.',
        }),
      ]),
    ),
  },
  {
    ref: 'CreateLBCookieStickinessPolicyInput',
    description: 'Contains the parameters for CreateLBCookieStickinessPolicy.',
  },
)

export type CreateLBCookieStickinessPolicyInput = Static<
  typeof CreateLBCookieStickinessPolicyInputSchema
>

export const CreateLoadBalancerListenerInputSchema = Type.Object(
  {
    LoadBalancerName: Type.Intersect([
      AccessPointNameSchema,
      Type.Any({ description: 'The name of the load balancer.' }),
    ]),
    Listeners: Type.Intersect([ListenersSchema, Type.Any({ description: 'The listeners.' })]),
  },
  {
    ref: 'CreateLoadBalancerListenerInput',
    description: 'Contains the parameters for CreateLoadBalancerListeners.',
  },
)

export type CreateLoadBalancerListenerInput = Static<typeof CreateLoadBalancerListenerInputSchema>

export const PolicyAttributesSchema = Type.Array(PolicyAttributeSchema, { ref: 'PolicyAttributes' })

export type PolicyAttributes = Static<typeof PolicyAttributesSchema>

export const CreateLoadBalancerPolicyInputSchema = Type.Object(
  {
    LoadBalancerName: Type.Intersect([
      AccessPointNameSchema,
      Type.Any({ description: 'The name of the load balancer.' }),
    ]),
    PolicyName: Type.Intersect([
      PolicyNameSchema,
      Type.Any({
        description:
          'The name of the load balancer policy to be created. This name must be unique within the set of policies for this load balancer.',
      }),
    ]),
    PolicyTypeName: Type.Intersect([
      PolicyTypeNameSchema,
      Type.Any({
        description:
          'The name of the base policy type. To get the list of policy types, use <a>DescribeLoadBalancerPolicyTypes</a>.',
      }),
    ]),
    PolicyAttributes: Type.Optional(
      Type.Intersect([PolicyAttributesSchema, Type.Any({ description: 'The policy attributes.' })]),
    ),
  },
  {
    ref: 'CreateLoadBalancerPolicyInput',
    description: 'Contains the parameters for CreateLoadBalancerPolicy.',
  },
)

export type CreateLoadBalancerPolicyInput = Static<typeof CreateLoadBalancerPolicyInputSchema>

export const DeleteAccessPointInputSchema = Type.Object(
  {
    LoadBalancerName: Type.Intersect([
      AccessPointNameSchema,
      Type.Any({ description: 'The name of the load balancer.' }),
    ]),
  },
  { ref: 'DeleteAccessPointInput', description: 'Contains the parameters for DeleteLoadBalancer.' },
)

export type DeleteAccessPointInput = Static<typeof DeleteAccessPointInputSchema>

export const PortsSchema = Type.Array(AccessPointPortSchema, { ref: 'Ports' })

export type Ports = Static<typeof PortsSchema>

export const DeleteLoadBalancerListenerInputSchema = Type.Object(
  {
    LoadBalancerName: Type.Intersect([
      AccessPointNameSchema,
      Type.Any({ description: 'The name of the load balancer.' }),
    ]),
    LoadBalancerPorts: Type.Intersect([
      PortsSchema,
      Type.Any({ description: 'The client port numbers of the listeners.' }),
    ]),
  },
  {
    ref: 'DeleteLoadBalancerListenerInput',
    description: 'Contains the parameters for DeleteLoadBalancerListeners.',
  },
)

export type DeleteLoadBalancerListenerInput = Static<typeof DeleteLoadBalancerListenerInputSchema>

export const DeleteLoadBalancerPolicyInputSchema = Type.Object(
  {
    LoadBalancerName: Type.Intersect([
      AccessPointNameSchema,
      Type.Any({ description: 'The name of the load balancer.' }),
    ]),
    PolicyName: Type.Intersect([
      PolicyNameSchema,
      Type.Any({ description: 'The name of the policy.' }),
    ]),
  },
  {
    ref: 'DeleteLoadBalancerPolicyInput',
    description: 'Contains the parameters for DeleteLoadBalancerPolicy.',
  },
)

export type DeleteLoadBalancerPolicyInput = Static<typeof DeleteLoadBalancerPolicyInputSchema>

export const DeregisterEndPointsInputSchema = Type.Object(
  {
    LoadBalancerName: Type.Intersect([
      AccessPointNameSchema,
      Type.Any({ description: 'The name of the load balancer.' }),
    ]),
    Instances: Type.Intersect([
      InstancesSchema,
      Type.Any({ description: 'The IDs of the instances.' }),
    ]),
  },
  {
    ref: 'DeregisterEndPointsInput',
    description: 'Contains the parameters for DeregisterInstancesFromLoadBalancer.',
  },
)

export type DeregisterEndPointsInput = Static<typeof DeregisterEndPointsInputSchema>

export const PageSizeSchema = Type.Integer({ ref: 'PageSize', minimum: 1, maximum: 400 })

export type PageSize = Static<typeof PageSizeSchema>

export const DescribeAccessPointsInputSchema = Type.Object(
  {
    LoadBalancerNames: Type.Optional(
      Type.Intersect([
        LoadBalancerNamesSchema,
        Type.Any({ description: 'The names of the load balancers.' }),
      ]),
    ),
    Marker: Type.Optional(
      Type.Intersect([
        MarkerSchema,
        Type.Any({
          description:
            'The marker for the next set of results. (You received this marker from a previous call.)',
        }),
      ]),
    ),
    PageSize: Type.Optional(
      Type.Intersect([
        PageSizeSchema,
        Type.Any({
          description:
            'The maximum number of results to return with this call (a number from 1 to 400). The default is 400.',
        }),
      ]),
    ),
  },
  {
    ref: 'DescribeAccessPointsInput',
    description: 'Contains the parameters for DescribeLoadBalancers.',
  },
)

export type DescribeAccessPointsInput = Static<typeof DescribeAccessPointsInputSchema>

export const DescribeAccountLimitsInputSchema = Type.Object(
  {
    Marker: Type.Optional(
      Type.Intersect([
        MarkerSchema,
        Type.Any({
          description:
            'The marker for the next set of results. (You received this marker from a previous call.)',
        }),
      ]),
    ),
    PageSize: Type.Optional(
      Type.Intersect([
        PageSizeSchema,
        Type.Any({ description: 'The maximum number of results to return with this call.' }),
      ]),
    ),
  },
  { ref: 'DescribeAccountLimitsInput' },
)

export type DescribeAccountLimitsInput = Static<typeof DescribeAccountLimitsInputSchema>

export const DescribeEndPointStateInputSchema = Type.Object(
  {
    LoadBalancerName: Type.Intersect([
      AccessPointNameSchema,
      Type.Any({ description: 'The name of the load balancer.' }),
    ]),
    Instances: Type.Optional(
      Type.Intersect([InstancesSchema, Type.Any({ description: 'The IDs of the instances.' })]),
    ),
  },
  {
    ref: 'DescribeEndPointStateInput',
    description: 'Contains the parameters for DescribeInstanceHealth.',
  },
)

export type DescribeEndPointStateInput = Static<typeof DescribeEndPointStateInputSchema>

export const DescribeLoadBalancerAttributesInputSchema = Type.Object(
  {
    LoadBalancerName: Type.Intersect([
      AccessPointNameSchema,
      Type.Any({ description: 'The name of the load balancer.' }),
    ]),
  },
  {
    ref: 'DescribeLoadBalancerAttributesInput',
    description: 'Contains the parameters for DescribeLoadBalancerAttributes.',
  },
)

export type DescribeLoadBalancerAttributesInput = Static<
  typeof DescribeLoadBalancerAttributesInputSchema
>

export const DescribeLoadBalancerPoliciesInputSchema = Type.Object(
  {
    LoadBalancerName: Type.Optional(
      Type.Intersect([
        AccessPointNameSchema,
        Type.Any({ description: 'The name of the load balancer.' }),
      ]),
    ),
    PolicyNames: Type.Optional(
      Type.Intersect([PolicyNamesSchema, Type.Any({ description: 'The names of the policies.' })]),
    ),
  },
  {
    ref: 'DescribeLoadBalancerPoliciesInput',
    description: 'Contains the parameters for DescribeLoadBalancerPolicies.',
  },
)

export type DescribeLoadBalancerPoliciesInput = Static<
  typeof DescribeLoadBalancerPoliciesInputSchema
>

export const PolicyTypeNamesSchema = Type.Array(PolicyTypeNameSchema, { ref: 'PolicyTypeNames' })

export type PolicyTypeNames = Static<typeof PolicyTypeNamesSchema>

export const DescribeLoadBalancerPolicyTypesInputSchema = Type.Object(
  {
    PolicyTypeNames: Type.Optional(
      Type.Intersect([
        PolicyTypeNamesSchema,
        Type.Any({
          description:
            'The names of the policy types. If no names are specified, describes all policy types defined by Elastic Load Balancing.',
        }),
      ]),
    ),
  },
  {
    ref: 'DescribeLoadBalancerPolicyTypesInput',
    description: 'Contains the parameters for DescribeLoadBalancerPolicyTypes.',
  },
)

export type DescribeLoadBalancerPolicyTypesInput = Static<
  typeof DescribeLoadBalancerPolicyTypesInputSchema
>

export const LoadBalancerNamesMax20Schema = Type.Array(AccessPointNameSchema, {
  ref: 'LoadBalancerNamesMax20',
  minItems: 1,
  maxItems: 20,
})

export type LoadBalancerNamesMax20 = Static<typeof LoadBalancerNamesMax20Schema>

export const DescribeTagsInputSchema = Type.Object(
  {
    LoadBalancerNames: Type.Intersect([
      LoadBalancerNamesMax20Schema,
      Type.Any({ description: 'The names of the load balancers.' }),
    ]),
  },
  { ref: 'DescribeTagsInput', description: 'Contains the parameters for DescribeTags.' },
)

export type DescribeTagsInput = Static<typeof DescribeTagsInputSchema>

export const DetachLoadBalancerFromSubnetsInputSchema = Type.Object(
  {
    LoadBalancerName: Type.Intersect([
      AccessPointNameSchema,
      Type.Any({ description: 'The name of the load balancer.' }),
    ]),
    Subnets: Type.Intersect([SubnetsSchema, Type.Any({ description: 'The IDs of the subnets.' })]),
  },
  {
    ref: 'DetachLoadBalancerFromSubnetsInput',
    description: 'Contains the parameters for DetachLoadBalancerFromSubnets.',
  },
)

export type DetachLoadBalancerFromSubnetsInput = Static<
  typeof DetachLoadBalancerFromSubnetsInputSchema
>

export const EndPointPortSchema = Type.Integer({ ref: 'EndPointPort' })

export type EndPointPort = Static<typeof EndPointPortSchema>

export const ModifyLoadBalancerAttributesInputSchema = Type.Object(
  {
    LoadBalancerName: Type.Intersect([
      AccessPointNameSchema,
      Type.Any({ description: 'The name of the load balancer.' }),
    ]),
    LoadBalancerAttributes: Type.Intersect([
      LoadBalancerAttributesSchema,
      Type.Any({ description: 'The attributes for the load balancer.' }),
    ]),
  },
  {
    ref: 'ModifyLoadBalancerAttributesInput',
    description: 'Contains the parameters for ModifyLoadBalancerAttributes.',
  },
)

export type ModifyLoadBalancerAttributesInput = Static<
  typeof ModifyLoadBalancerAttributesInputSchema
>

export const RegisterEndPointsInputSchema = Type.Object(
  {
    LoadBalancerName: Type.Intersect([
      AccessPointNameSchema,
      Type.Any({ description: 'The name of the load balancer.' }),
    ]),
    Instances: Type.Intersect([
      InstancesSchema,
      Type.Any({ description: 'The IDs of the instances.' }),
    ]),
  },
  {
    ref: 'RegisterEndPointsInput',
    description: 'Contains the parameters for RegisterInstancesWithLoadBalancer.',
  },
)

export type RegisterEndPointsInput = Static<typeof RegisterEndPointsInputSchema>

export const RemoveAvailabilityZonesInputSchema = Type.Object(
  {
    LoadBalancerName: Type.Intersect([
      AccessPointNameSchema,
      Type.Any({ description: 'The name of the load balancer.' }),
    ]),
    AvailabilityZones: Type.Intersect([
      AvailabilityZonesSchema,
      Type.Any({ description: 'The Availability Zones.' }),
    ]),
  },
  {
    ref: 'RemoveAvailabilityZonesInput',
    description: 'Contains the parameters for DisableAvailabilityZonesForLoadBalancer.',
  },
)

export type RemoveAvailabilityZonesInput = Static<typeof RemoveAvailabilityZonesInputSchema>

export const TagKeyListSchema = Type.Array(TagKeyOnlySchema, { ref: 'TagKeyList', minItems: 1 })

export type TagKeyList = Static<typeof TagKeyListSchema>

export const RemoveTagsInputSchema = Type.Object(
  {
    LoadBalancerNames: Type.Intersect([
      LoadBalancerNamesSchema,
      Type.Any({
        description:
          'The name of the load balancer. You can specify a maximum of one load balancer name.',
      }),
    ]),
    Tags: Type.Intersect([
      TagKeyListSchema,
      Type.Any({ description: 'The list of tag keys to remove.' }),
    ]),
  },
  { ref: 'RemoveTagsInput', description: 'Contains the parameters for RemoveTags.' },
)

export type RemoveTagsInput = Static<typeof RemoveTagsInputSchema>

export const SetLoadBalancerListenerSSLCertificateInputSchema = Type.Object(
  {
    LoadBalancerName: Type.Intersect([
      AccessPointNameSchema,
      Type.Any({ description: 'The name of the load balancer.' }),
    ]),
    LoadBalancerPort: Type.Intersect([
      AccessPointPortSchema,
      Type.Any({ description: 'The port that uses the specified SSL certificate.' }),
    ]),
    SSLCertificateId: Type.Intersect([
      SSLCertificateIdSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of the SSL certificate.' }),
    ]),
  },
  {
    ref: 'SetLoadBalancerListenerSSLCertificateInput',
    description: 'Contains the parameters for SetLoadBalancerListenerSSLCertificate.',
  },
)

export type SetLoadBalancerListenerSSLCertificateInput = Static<
  typeof SetLoadBalancerListenerSSLCertificateInputSchema
>

export const SetLoadBalancerPoliciesForBackendServerInputSchema = Type.Object(
  {
    LoadBalancerName: Type.Intersect([
      AccessPointNameSchema,
      Type.Any({ description: 'The name of the load balancer.' }),
    ]),
    InstancePort: Type.Intersect([
      EndPointPortSchema,
      Type.Any({ description: 'The port number associated with the EC2 instance.' }),
    ]),
    PolicyNames: Type.Intersect([
      PolicyNamesSchema,
      Type.Any({
        description:
          'The names of the policies. If the list is empty, then all current polices are removed from the EC2 instance.',
      }),
    ]),
  },
  {
    ref: 'SetLoadBalancerPoliciesForBackendServerInput',
    description: 'Contains the parameters for SetLoadBalancerPoliciesForBackendServer.',
  },
)

export type SetLoadBalancerPoliciesForBackendServerInput = Static<
  typeof SetLoadBalancerPoliciesForBackendServerInputSchema
>

export const SetLoadBalancerPoliciesOfListenerInputSchema = Type.Object(
  {
    LoadBalancerName: Type.Intersect([
      AccessPointNameSchema,
      Type.Any({ description: 'The name of the load balancer.' }),
    ]),
    LoadBalancerPort: Type.Intersect([
      AccessPointPortSchema,
      Type.Any({ description: 'The external port of the load balancer.' }),
    ]),
    PolicyNames: Type.Intersect([
      PolicyNamesSchema,
      Type.Any({
        description:
          'The names of the policies. This list must include all policies to be enabled. If you omit a policy that is currently enabled, it is disabled. If the list is empty, all current policies are disabled.',
      }),
    ]),
  },
  {
    ref: 'SetLoadBalancerPoliciesOfListenerInput',
    description: 'Contains the parameters for SetLoadBalancePoliciesOfListener.',
  },
)

export type SetLoadBalancerPoliciesOfListenerInput = Static<
  typeof SetLoadBalancerPoliciesOfListenerInputSchema
>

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
