import { resolver } from 'hono-openapi'
import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const AddTagsOutputSchema = type({})
  .describe('Contains the output of AddTags.')
  .configure({ ref: 'AddTagsOutput' })

export type AddTagsOutput = typeof AddTagsOutputSchema.infer

export const AccessPointNameSchema = type('string').configure({ ref: 'AccessPointName' })

export type AccessPointName = typeof AccessPointNameSchema.infer

export const TagKeySchema = type('string')
  .and(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
  .configure({ ref: 'TagKey' })

export type TagKey = typeof TagKeySchema.infer

export const TagValueSchema = type('string')
  .and(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u)
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
  .configure({ ref: 'TagValue' })

export type TagValue = typeof TagValueSchema.infer

export const TagSchema = type({
  Key: type(TagKeySchema).and(type('unknown').describe('The key of the tag.')),
  'Value?': type(TagValueSchema).and(type('unknown').describe('The value of the tag.')),
})
  .describe('Information about a tag.')
  .configure({ ref: 'Tag' })

export type Tag = typeof TagSchema.infer

export const AccessPointNotFoundExceptionSchema = type('unknown').configure({
  ref: 'AccessPointNotFoundException',
})

export type AccessPointNotFoundException = typeof AccessPointNotFoundExceptionSchema.infer

export const TooManyTagsExceptionSchema = type('unknown').configure({ ref: 'TooManyTagsException' })

export type TooManyTagsException = typeof TooManyTagsExceptionSchema.infer

export const DuplicateTagKeysExceptionSchema = type('unknown').configure({
  ref: 'DuplicateTagKeysException',
})

export type DuplicateTagKeysException = typeof DuplicateTagKeysExceptionSchema.infer

export const SecurityGroupIdSchema = type('string').configure({ ref: 'SecurityGroupId' })

export type SecurityGroupId = typeof SecurityGroupIdSchema.infer

export const SecurityGroupsSchema = type(SecurityGroupIdSchema)
  .array()
  .configure({ ref: 'SecurityGroups' })

export type SecurityGroups = typeof SecurityGroupsSchema.infer

export const ApplySecurityGroupsToLoadBalancerOutputSchema = type({
  'SecurityGroups?': type(SecurityGroupsSchema).and(
    type('unknown').describe('The IDs of the security groups associated with the load balancer.'),
  ),
})
  .describe('Contains the output of ApplySecurityGroupsToLoadBalancer.')
  .configure({ ref: 'ApplySecurityGroupsToLoadBalancerOutput' })

export type ApplySecurityGroupsToLoadBalancerOutput =
  typeof ApplySecurityGroupsToLoadBalancerOutputSchema.infer

export const InvalidConfigurationRequestExceptionSchema = type('unknown').configure({
  ref: 'InvalidConfigurationRequestException',
})

export type InvalidConfigurationRequestException =
  typeof InvalidConfigurationRequestExceptionSchema.infer

export const InvalidSecurityGroupExceptionSchema = type('unknown').configure({
  ref: 'InvalidSecurityGroupException',
})

export type InvalidSecurityGroupException = typeof InvalidSecurityGroupExceptionSchema.infer

export const SubnetIdSchema = type('string').configure({ ref: 'SubnetId' })

export type SubnetId = typeof SubnetIdSchema.infer

export const SubnetsSchema = type(SubnetIdSchema).array().configure({ ref: 'Subnets' })

export type Subnets = typeof SubnetsSchema.infer

export const AttachLoadBalancerToSubnetsOutputSchema = type({
  'Subnets?': type(SubnetsSchema).and(
    type('unknown').describe('The IDs of the subnets attached to the load balancer.'),
  ),
})
  .describe('Contains the output of AttachLoadBalancerToSubnets.')
  .configure({ ref: 'AttachLoadBalancerToSubnetsOutput' })

export type AttachLoadBalancerToSubnetsOutput = typeof AttachLoadBalancerToSubnetsOutputSchema.infer

export const SubnetNotFoundExceptionSchema = type('unknown').configure({
  ref: 'SubnetNotFoundException',
})

export type SubnetNotFoundException = typeof SubnetNotFoundExceptionSchema.infer

export const InvalidSubnetExceptionSchema = type('unknown').configure({
  ref: 'InvalidSubnetException',
})

export type InvalidSubnetException = typeof InvalidSubnetExceptionSchema.infer

export const HealthCheckTargetSchema = type('string').configure({ ref: 'HealthCheckTarget' })

export type HealthCheckTarget = typeof HealthCheckTargetSchema.infer

export const HealthCheckIntervalSchema = type(
  'number.integer >= 5 & number.integer <= 300',
).configure({ ref: 'HealthCheckInterval' })

export type HealthCheckInterval = typeof HealthCheckIntervalSchema.infer

export const HealthCheckTimeoutSchema = type(
  'number.integer >= 2 & number.integer <= 60',
).configure({ ref: 'HealthCheckTimeout' })

export type HealthCheckTimeout = typeof HealthCheckTimeoutSchema.infer

export const UnhealthyThresholdSchema = type(
  'number.integer >= 2 & number.integer <= 10',
).configure({ ref: 'UnhealthyThreshold' })

export type UnhealthyThreshold = typeof UnhealthyThresholdSchema.infer

export const HealthyThresholdSchema = type('number.integer >= 2 & number.integer <= 10').configure({
  ref: 'HealthyThreshold',
})

export type HealthyThreshold = typeof HealthyThresholdSchema.infer

export const HealthCheckSchema = type({
  Target: type(HealthCheckTargetSchema).and(
    type('unknown').describe(
      '<p>The instance being checked. The protocol is either TCP, HTTP, HTTPS, or SSL. The range of valid ports is one (1) through 65535.</p> <p>TCP is the default, specified as a TCP: port pair, for example "TCP:5000". In this case, a health check simply attempts to open a TCP connection to the instance on the specified port. Failure to connect within the configured timeout is considered unhealthy.</p> <p>SSL is also specified as SSL: port pair, for example, SSL:5000.</p> <p>For HTTP/HTTPS, you must include a ping path in the string. HTTP is specified as a HTTP:port;/;PathToPing; grouping, for example "HTTP:80/weather/us/wa/seattle". In this case, a HTTP GET request is issued to the instance on the given port and path. Any answer other than "200 OK" within the timeout period is considered unhealthy.</p> <p>The total length of the HTTP ping target must be 1024 16-bit Unicode characters or less.</p>',
    ),
  ),
  Interval: type(HealthCheckIntervalSchema).and(
    type('unknown').describe(
      'The approximate interval, in seconds, between health checks of an individual instance.',
    ),
  ),
  Timeout: type(HealthCheckTimeoutSchema).and(
    type('unknown').describe(
      '<p>The amount of time, in seconds, during which no response means a failed health check.</p> <p>This value must be less than the <code>Interval</code> value.</p>',
    ),
  ),
  UnhealthyThreshold: type(UnhealthyThresholdSchema).and(
    type('unknown').describe(
      'The number of consecutive health check failures required before moving the instance to the <code>Unhealthy</code> state.',
    ),
  ),
  HealthyThreshold: type(HealthyThresholdSchema).and(
    type('unknown').describe(
      'The number of consecutive health checks successes required before moving the instance to the <code>Healthy</code> state.',
    ),
  ),
})
  .describe('Information about a health check.')
  .configure({ ref: 'HealthCheck' })

export type HealthCheck = typeof HealthCheckSchema.infer

export const ConfigureHealthCheckOutputSchema = type({
  'HealthCheck?': type(HealthCheckSchema).and(
    type('unknown').describe('The updated health check.'),
  ),
})
  .describe('Contains the output of ConfigureHealthCheck.')
  .configure({ ref: 'ConfigureHealthCheckOutput' })

export type ConfigureHealthCheckOutput = typeof ConfigureHealthCheckOutputSchema.infer

export const CreateAppCookieStickinessPolicyOutputSchema = type({})
  .describe('Contains the output for CreateAppCookieStickinessPolicy.')
  .configure({ ref: 'CreateAppCookieStickinessPolicyOutput' })

export type CreateAppCookieStickinessPolicyOutput =
  typeof CreateAppCookieStickinessPolicyOutputSchema.infer

export const DuplicatePolicyNameExceptionSchema = type('unknown').configure({
  ref: 'DuplicatePolicyNameException',
})

export type DuplicatePolicyNameException = typeof DuplicatePolicyNameExceptionSchema.infer

export const TooManyPoliciesExceptionSchema = type('unknown').configure({
  ref: 'TooManyPoliciesException',
})

export type TooManyPoliciesException = typeof TooManyPoliciesExceptionSchema.infer

export const CreateLBCookieStickinessPolicyOutputSchema = type({})
  .describe('Contains the output for CreateLBCookieStickinessPolicy.')
  .configure({ ref: 'CreateLBCookieStickinessPolicyOutput' })

export type CreateLBCookieStickinessPolicyOutput =
  typeof CreateLBCookieStickinessPolicyOutputSchema.infer

export const DNSNameSchema = type('string').configure({ ref: 'DNSName' })

export type DNSName = typeof DNSNameSchema.infer

export const CreateAccessPointOutputSchema = type({
  'DNSName?': type(DNSNameSchema).and(
    type('unknown').describe('The DNS name of the load balancer.'),
  ),
})
  .describe('Contains the output for CreateLoadBalancer.')
  .configure({ ref: 'CreateAccessPointOutput' })

export type CreateAccessPointOutput = typeof CreateAccessPointOutputSchema.infer

export const ProtocolSchema = type('string').configure({ ref: 'Protocol' })

export type Protocol = typeof ProtocolSchema.infer

export const AccessPointPortSchema = type('number.integer').configure({ ref: 'AccessPointPort' })

export type AccessPointPort = typeof AccessPointPortSchema.infer

export const InstancePortSchema = type('number.integer >= 1 & number.integer <= 65535').configure({
  ref: 'InstancePort',
})

export type InstancePort = typeof InstancePortSchema.infer

export const SSLCertificateIdSchema = type('string').configure({ ref: 'SSLCertificateId' })

export type SSLCertificateId = typeof SSLCertificateIdSchema.infer

export const ListenerSchema = type({
  Protocol: type(ProtocolSchema).and(
    type('unknown').describe(
      'The load balancer transport protocol to use for routing: HTTP, HTTPS, TCP, or SSL.',
    ),
  ),
  LoadBalancerPort: type(AccessPointPortSchema).and(
    type('unknown').describe(
      'The port on which the load balancer is listening. On EC2-VPC, you can specify any port from the range 1-65535. On EC2-Classic, you can specify any port from the following list: 25, 80, 443, 465, 587, 1024-65535.',
    ),
  ),
  'InstanceProtocol?': type(ProtocolSchema).and(
    type('unknown').describe(
      "<p>The protocol to use for routing traffic to instances: HTTP, HTTPS, TCP, or SSL.</p> <p>If the front-end protocol is TCP or SSL, the back-end protocol must be TCP or SSL. If the front-end protocol is HTTP or HTTPS, the back-end protocol must be HTTP or HTTPS.</p> <p>If there is another listener with the same <code>InstancePort</code> whose <code>InstanceProtocol</code> is secure, (HTTPS or SSL), the listener's <code>InstanceProtocol</code> must also be secure.</p> <p>If there is another listener with the same <code>InstancePort</code> whose <code>InstanceProtocol</code> is HTTP or TCP, the listener's <code>InstanceProtocol</code> must be HTTP or TCP.</p>",
    ),
  ),
  InstancePort: type(InstancePortSchema).and(
    type('unknown').describe('The port on which the instance is listening.'),
  ),
  'SSLCertificateId?': type(SSLCertificateIdSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the server certificate.'),
  ),
})
  .describe(
    '<p>Information about a listener.</p> <p>For information about the protocols and the ports supported by Elastic Load Balancing, see <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/classic/elb-listener-config.html">Listeners for Your Classic Load Balancer</a> in the <i>Classic Load Balancers Guide</i>.</p>',
  )
  .configure({ ref: 'Listener' })

export type Listener = typeof ListenerSchema.infer

export const AvailabilityZoneSchema = type('string').configure({ ref: 'AvailabilityZone' })

export type AvailabilityZone = typeof AvailabilityZoneSchema.infer

export const DuplicateAccessPointNameExceptionSchema = type('unknown').configure({
  ref: 'DuplicateAccessPointNameException',
})

export type DuplicateAccessPointNameException = typeof DuplicateAccessPointNameExceptionSchema.infer

export const TooManyAccessPointsExceptionSchema = type('unknown').configure({
  ref: 'TooManyAccessPointsException',
})

export type TooManyAccessPointsException = typeof TooManyAccessPointsExceptionSchema.infer

export const CertificateNotFoundExceptionSchema = type('unknown').configure({
  ref: 'CertificateNotFoundException',
})

export type CertificateNotFoundException = typeof CertificateNotFoundExceptionSchema.infer

export const InvalidSchemeExceptionSchema = type('unknown').configure({
  ref: 'InvalidSchemeException',
})

export type InvalidSchemeException = typeof InvalidSchemeExceptionSchema.infer

export const UnsupportedProtocolExceptionSchema = type('unknown').configure({
  ref: 'UnsupportedProtocolException',
})

export type UnsupportedProtocolException = typeof UnsupportedProtocolExceptionSchema.infer

export const OperationNotPermittedExceptionSchema = type('unknown').configure({
  ref: 'OperationNotPermittedException',
})

export type OperationNotPermittedException = typeof OperationNotPermittedExceptionSchema.infer

export const CreateLoadBalancerListenerOutputSchema = type({})
  .describe('Contains the parameters for CreateLoadBalancerListener.')
  .configure({ ref: 'CreateLoadBalancerListenerOutput' })

export type CreateLoadBalancerListenerOutput = typeof CreateLoadBalancerListenerOutputSchema.infer

export const DuplicateListenerExceptionSchema = type('unknown').configure({
  ref: 'DuplicateListenerException',
})

export type DuplicateListenerException = typeof DuplicateListenerExceptionSchema.infer

export const CreateLoadBalancerPolicyOutputSchema = type({})
  .describe('Contains the output of CreateLoadBalancerPolicy.')
  .configure({ ref: 'CreateLoadBalancerPolicyOutput' })

export type CreateLoadBalancerPolicyOutput = typeof CreateLoadBalancerPolicyOutputSchema.infer

export const AttributeNameSchema = type('string').configure({ ref: 'AttributeName' })

export type AttributeName = typeof AttributeNameSchema.infer

export const AttributeValueSchema = type('string').configure({ ref: 'AttributeValue' })

export type AttributeValue = typeof AttributeValueSchema.infer

export const PolicyAttributeSchema = type({
  'AttributeName?': type(AttributeNameSchema).and(
    type('unknown').describe('The name of the attribute.'),
  ),
  'AttributeValue?': type(AttributeValueSchema).and(
    type('unknown').describe('The value of the attribute.'),
  ),
})
  .describe('Information about a policy attribute.')
  .configure({ ref: 'PolicyAttribute' })

export type PolicyAttribute = typeof PolicyAttributeSchema.infer

export const PolicyTypeNotFoundExceptionSchema = type('unknown').configure({
  ref: 'PolicyTypeNotFoundException',
})

export type PolicyTypeNotFoundException = typeof PolicyTypeNotFoundExceptionSchema.infer

export const DeleteAccessPointOutputSchema = type({})
  .describe('Contains the output of DeleteLoadBalancer.')
  .configure({ ref: 'DeleteAccessPointOutput' })

export type DeleteAccessPointOutput = typeof DeleteAccessPointOutputSchema.infer

export const DeleteLoadBalancerListenerOutputSchema = type({})
  .describe('Contains the output of DeleteLoadBalancerListeners.')
  .configure({ ref: 'DeleteLoadBalancerListenerOutput' })

export type DeleteLoadBalancerListenerOutput = typeof DeleteLoadBalancerListenerOutputSchema.infer

export const DeleteLoadBalancerPolicyOutputSchema = type({})
  .describe('Contains the output of DeleteLoadBalancerPolicy.')
  .configure({ ref: 'DeleteLoadBalancerPolicyOutput' })

export type DeleteLoadBalancerPolicyOutput = typeof DeleteLoadBalancerPolicyOutputSchema.infer

export const InstanceIdSchema = type('string').configure({ ref: 'InstanceId' })

export type InstanceId = typeof InstanceIdSchema.infer

export const InstanceSchema = type({
  'InstanceId?': type(InstanceIdSchema).and(type('unknown').describe('The instance ID.')),
})
  .describe('The ID of an EC2 instance.')
  .configure({ ref: 'Instance' })

export type Instance = typeof InstanceSchema.infer

export const InstancesSchema = type(InstanceSchema).array().configure({ ref: 'Instances' })

export type Instances = typeof InstancesSchema.infer

export const DeregisterEndPointsOutputSchema = type({
  'Instances?': type(InstancesSchema).and(
    type('unknown').describe('The remaining instances registered with the load balancer.'),
  ),
})
  .describe('Contains the output of DeregisterInstancesFromLoadBalancer.')
  .configure({ ref: 'DeregisterEndPointsOutput' })

export type DeregisterEndPointsOutput = typeof DeregisterEndPointsOutputSchema.infer

export const InvalidEndPointExceptionSchema = type('unknown').configure({
  ref: 'InvalidEndPointException',
})

export type InvalidEndPointException = typeof InvalidEndPointExceptionSchema.infer

export const NameSchema = type('string').configure({ ref: 'Name' })

export type Name = typeof NameSchema.infer

export const MaxSchema = type('string').configure({ ref: 'Max' })

export type Max = typeof MaxSchema.infer

export const LimitSchema = type({
  'Name?': type(NameSchema).and(
    type('unknown').describe(
      '<p>The name of the limit. The possible values are:</p> <ul> <li> <p>classic-listeners</p> </li> <li> <p>classic-load-balancers</p> </li> <li> <p>classic-registered-instances</p> </li> </ul>',
    ),
  ),
  'Max?': type(MaxSchema).and(type('unknown').describe('The maximum value of the limit.')),
})
  .describe('Information about an Elastic Load Balancing resource limit for your AWS account.')
  .configure({ ref: 'Limit' })

export type Limit = typeof LimitSchema.infer

export const LimitsSchema = type(LimitSchema).array().configure({ ref: 'Limits' })

export type Limits = typeof LimitsSchema.infer

export const MarkerSchema = type('string').configure({ ref: 'Marker' })

export type Marker = typeof MarkerSchema.infer

export const DescribeAccountLimitsOutputSchema = type({
  'Limits?': type(LimitsSchema).and(type('unknown').describe('Information about the limits.')),
  'NextMarker?': type(MarkerSchema).and(
    type('unknown').describe(
      'The marker to use when requesting the next set of results. If there are no additional results, the string is empty.',
    ),
  ),
}).configure({ ref: 'DescribeAccountLimitsOutput' })

export type DescribeAccountLimitsOutput = typeof DescribeAccountLimitsOutputSchema.infer

export const StateSchema = type('string').configure({ ref: 'State' })

export type State = typeof StateSchema.infer

export const ReasonCodeSchema = type('string').configure({ ref: 'ReasonCode' })

export type ReasonCode = typeof ReasonCodeSchema.infer

export const DescriptionSchema = type('string').configure({ ref: 'Description' })

export type Description = typeof DescriptionSchema.infer

export const InstanceStateSchema = type({
  'InstanceId?': type(InstanceIdSchema).and(type('unknown').describe('The ID of the instance.')),
  'State?': type(StateSchema).and(
    type('unknown').describe(
      '<p>The current state of the instance.</p> <p>Valid values: <code>InService</code> | <code>OutOfService</code> | <code>Unknown</code> </p>',
    ),
  ),
  'ReasonCode?': type(ReasonCodeSchema).and(
    type('unknown').describe(
      '<p>Information about the cause of <code>OutOfService</code> instances. Specifically, whether the cause is Elastic Load Balancing or the instance.</p> <p>Valid values: <code>ELB</code> | <code>Instance</code> | <code>N/A</code> </p>',
    ),
  ),
  'Description?': type(DescriptionSchema).and(
    type('unknown').describe(
      '<p>A description of the instance state. This string can contain one or more of the following messages.</p> <ul> <li> <p> <code>N/A</code> </p> </li> <li> <p> <code>A transient error occurred. Please try again later.</code> </p> </li> <li> <p> <code>Instance has failed at least the UnhealthyThreshold number of health checks consecutively.</code> </p> </li> <li> <p> <code>Instance has not passed the configured HealthyThreshold number of health checks consecutively.</code> </p> </li> <li> <p> <code>Instance registration is still in progress.</code> </p> </li> <li> <p> <code>Instance is in the EC2 Availability Zone for which LoadBalancer is not configured to route traffic to.</code> </p> </li> <li> <p> <code>Instance is not currently registered with the LoadBalancer.</code> </p> </li> <li> <p> <code>Instance deregistration currently in progress.</code> </p> </li> <li> <p> <code>Disable Availability Zone is currently in progress.</code> </p> </li> <li> <p> <code>Instance is in pending state.</code> </p> </li> <li> <p> <code>Instance is in stopped state.</code> </p> </li> <li> <p> <code>Instance is in terminated state.</code> </p> </li> </ul>',
    ),
  ),
})
  .describe('Information about the state of an EC2 instance.')
  .configure({ ref: 'InstanceState' })

export type InstanceState = typeof InstanceStateSchema.infer

export const InstanceStatesSchema = type(InstanceStateSchema)
  .array()
  .configure({ ref: 'InstanceStates' })

export type InstanceStates = typeof InstanceStatesSchema.infer

export const DescribeEndPointStateOutputSchema = type({
  'InstanceStates?': type(InstanceStatesSchema).and(
    type('unknown').describe('Information about the health of the instances.'),
  ),
})
  .describe('Contains the output for DescribeInstanceHealth.')
  .configure({ ref: 'DescribeEndPointStateOutput' })

export type DescribeEndPointStateOutput = typeof DescribeEndPointStateOutputSchema.infer

export const CrossZoneLoadBalancingEnabledSchema = type('boolean').configure({
  ref: 'CrossZoneLoadBalancingEnabled',
})

export type CrossZoneLoadBalancingEnabled = typeof CrossZoneLoadBalancingEnabledSchema.infer

export const CrossZoneLoadBalancingSchema = type({
  Enabled: type(CrossZoneLoadBalancingEnabledSchema).and(
    type('unknown').describe(
      'Specifies whether cross-zone load balancing is enabled for the load balancer.',
    ),
  ),
})
  .describe('Information about the <code>CrossZoneLoadBalancing</code> attribute.')
  .configure({ ref: 'CrossZoneLoadBalancing' })

export type CrossZoneLoadBalancing = typeof CrossZoneLoadBalancingSchema.infer

export const AccessLogEnabledSchema = type('boolean').configure({ ref: 'AccessLogEnabled' })

export type AccessLogEnabled = typeof AccessLogEnabledSchema.infer

export const S3BucketNameSchema = type('string').configure({ ref: 'S3BucketName' })

export type S3BucketName = typeof S3BucketNameSchema.infer

export const AccessLogIntervalSchema = type('number.integer').configure({
  ref: 'AccessLogInterval',
})

export type AccessLogInterval = typeof AccessLogIntervalSchema.infer

export const AccessLogPrefixSchema = type('string').configure({ ref: 'AccessLogPrefix' })

export type AccessLogPrefix = typeof AccessLogPrefixSchema.infer

export const AccessLogSchema = type({
  Enabled: type(AccessLogEnabledSchema).and(
    type('unknown').describe('Specifies whether access logs are enabled for the load balancer.'),
  ),
  'S3BucketName?': type(S3BucketNameSchema).and(
    type('unknown').describe('The name of the Amazon S3 bucket where the access logs are stored.'),
  ),
  'EmitInterval?': type(AccessLogIntervalSchema).and(
    type('unknown').describe(
      '<p>The interval for publishing the access logs. You can specify an interval of either 5 minutes or 60 minutes.</p> <p>Default: 60 minutes</p>',
    ),
  ),
  'S3BucketPrefix?': type(AccessLogPrefixSchema).and(
    type('unknown').describe(
      'The logical hierarchy you created for your Amazon S3 bucket, for example <code>my-bucket-prefix/prod</code>. If the prefix is not provided, the log is placed at the root level of the bucket.',
    ),
  ),
})
  .describe('Information about the <code>AccessLog</code> attribute.')
  .configure({ ref: 'AccessLog' })

export type AccessLog = typeof AccessLogSchema.infer

export const ConnectionDrainingEnabledSchema = type('boolean').configure({
  ref: 'ConnectionDrainingEnabled',
})

export type ConnectionDrainingEnabled = typeof ConnectionDrainingEnabledSchema.infer

export const ConnectionDrainingTimeoutSchema = type('number.integer').configure({
  ref: 'ConnectionDrainingTimeout',
})

export type ConnectionDrainingTimeout = typeof ConnectionDrainingTimeoutSchema.infer

export const ConnectionDrainingSchema = type({
  Enabled: type(ConnectionDrainingEnabledSchema).and(
    type('unknown').describe(
      'Specifies whether connection draining is enabled for the load balancer.',
    ),
  ),
  'Timeout?': type(ConnectionDrainingTimeoutSchema).and(
    type('unknown').describe(
      'The maximum time, in seconds, to keep the existing connections open before deregistering the instances.',
    ),
  ),
})
  .describe('Information about the <code>ConnectionDraining</code> attribute.')
  .configure({ ref: 'ConnectionDraining' })

export type ConnectionDraining = typeof ConnectionDrainingSchema.infer

export const IdleTimeoutSchema = type('number.integer >= 1 & number.integer <= 3600').configure({
  ref: 'IdleTimeout',
})

export type IdleTimeout = typeof IdleTimeoutSchema.infer

export const ConnectionSettingsSchema = type({
  IdleTimeout: type(IdleTimeoutSchema).and(
    type('unknown').describe(
      'The time, in seconds, that the connection is allowed to be idle (no data has been sent over the connection) before it is closed by the load balancer.',
    ),
  ),
})
  .describe('Information about the <code>ConnectionSettings</code> attribute.')
  .configure({ ref: 'ConnectionSettings' })

export type ConnectionSettings = typeof ConnectionSettingsSchema.infer

export const AdditionalAttributeKeySchema = type('string')
  .and(/^[a-zA-Z0-9.]+$/)
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
  .configure({ ref: 'AdditionalAttributeKey' })

export type AdditionalAttributeKey = typeof AdditionalAttributeKeySchema.infer

export const AdditionalAttributeValueSchema = type('string')
  .and(/^[a-zA-Z0-9.]+$/)
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
  .configure({ ref: 'AdditionalAttributeValue' })

export type AdditionalAttributeValue = typeof AdditionalAttributeValueSchema.infer

export const AdditionalAttributeSchema = type({
  'Key?': type(AdditionalAttributeKeySchema).and(
    type('unknown').describe(
      '<p>The name of the attribute.</p> <p>The following attribute is supported.</p> <ul> <li> <p> <code>elb.http.desyncmitigationmode</code> - Determines how the load balancer handles requests that might pose a security risk to your application. The possible values are <code>monitor</code>, <code>defensive</code>, and <code>strictest</code>. The default is <code>defensive</code>.</p> </li> </ul>',
    ),
  ),
  'Value?': type(AdditionalAttributeValueSchema).and(
    type('unknown').describe('This value of the attribute.'),
  ),
})
  .describe('Information about additional load balancer attributes.')
  .configure({ ref: 'AdditionalAttribute' })

export type AdditionalAttribute = typeof AdditionalAttributeSchema.infer

export const AdditionalAttributesSchema = type(type(AdditionalAttributeSchema).array())
  .and(type('unknown[] <= 10'))
  .configure({ ref: 'AdditionalAttributes' })

export type AdditionalAttributes = typeof AdditionalAttributesSchema.infer

export const LoadBalancerAttributesSchema = type({
  'CrossZoneLoadBalancing?': type(CrossZoneLoadBalancingSchema).and(
    type('unknown').describe(
      '<p>If enabled, the load balancer routes the request traffic evenly across all instances regardless of the Availability Zones.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/classic/enable-disable-crosszone-lb.html">Configure Cross-Zone Load Balancing</a> in the <i>Classic Load Balancers Guide</i>.</p>',
    ),
  ),
  'AccessLog?': type(AccessLogSchema).and(
    type('unknown').describe(
      '<p>If enabled, the load balancer captures detailed information of all requests and delivers the information to the Amazon S3 bucket that you specify.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/classic/enable-access-logs.html">Enable Access Logs</a> in the <i>Classic Load Balancers Guide</i>.</p>',
    ),
  ),
  'ConnectionDraining?': type(ConnectionDrainingSchema).and(
    type('unknown').describe(
      '<p>If enabled, the load balancer allows existing requests to complete before the load balancer shifts traffic away from a deregistered or unhealthy instance.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/classic/config-conn-drain.html">Configure Connection Draining</a> in the <i>Classic Load Balancers Guide</i>.</p>',
    ),
  ),
  'ConnectionSettings?': type(ConnectionSettingsSchema).and(
    type('unknown').describe(
      '<p>If enabled, the load balancer allows the connections to remain idle (no data is sent over the connection) for the specified duration.</p> <p>By default, Elastic Load Balancing maintains a 60-second idle connection timeout for both front-end and back-end connections of your load balancer. For more information, see <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/classic/config-idle-timeout.html">Configure Idle Connection Timeout</a> in the <i>Classic Load Balancers Guide</i>.</p>',
    ),
  ),
  'AdditionalAttributes?': type(AdditionalAttributesSchema).and(
    type('unknown').describe('Any additional attributes.'),
  ),
})
  .describe('The attributes for a load balancer.')
  .configure({ ref: 'LoadBalancerAttributes' })

export type LoadBalancerAttributes = typeof LoadBalancerAttributesSchema.infer

export const DescribeLoadBalancerAttributesOutputSchema = type({
  'LoadBalancerAttributes?': type(LoadBalancerAttributesSchema).and(
    type('unknown').describe('Information about the load balancer attributes.'),
  ),
})
  .describe('Contains the output of DescribeLoadBalancerAttributes.')
  .configure({ ref: 'DescribeLoadBalancerAttributesOutput' })

export type DescribeLoadBalancerAttributesOutput =
  typeof DescribeLoadBalancerAttributesOutputSchema.infer

export const LoadBalancerAttributeNotFoundExceptionSchema = type('unknown').configure({
  ref: 'LoadBalancerAttributeNotFoundException',
})

export type LoadBalancerAttributeNotFoundException =
  typeof LoadBalancerAttributeNotFoundExceptionSchema.infer

export const PolicyNameSchema = type('string').configure({ ref: 'PolicyName' })

export type PolicyName = typeof PolicyNameSchema.infer

export const PolicyTypeNameSchema = type('string').configure({ ref: 'PolicyTypeName' })

export type PolicyTypeName = typeof PolicyTypeNameSchema.infer

export const PolicyAttributeDescriptionSchema = type({
  'AttributeName?': type(AttributeNameSchema).and(
    type('unknown').describe('The name of the attribute.'),
  ),
  'AttributeValue?': type(AttributeValueSchema).and(
    type('unknown').describe('The value of the attribute.'),
  ),
})
  .describe('Information about a policy attribute.')
  .configure({ ref: 'PolicyAttributeDescription' })

export type PolicyAttributeDescription = typeof PolicyAttributeDescriptionSchema.infer

export const PolicyAttributeDescriptionsSchema = type(PolicyAttributeDescriptionSchema)
  .array()
  .configure({ ref: 'PolicyAttributeDescriptions' })

export type PolicyAttributeDescriptions = typeof PolicyAttributeDescriptionsSchema.infer

export const PolicyDescriptionSchema = type({
  'PolicyName?': type(PolicyNameSchema).and(type('unknown').describe('The name of the policy.')),
  'PolicyTypeName?': type(PolicyTypeNameSchema).and(
    type('unknown').describe('The name of the policy type.'),
  ),
  'PolicyAttributeDescriptions?': type(PolicyAttributeDescriptionsSchema).and(
    type('unknown').describe('The policy attributes.'),
  ),
})
  .describe('Information about a policy.')
  .configure({ ref: 'PolicyDescription' })

export type PolicyDescription = typeof PolicyDescriptionSchema.infer

export const PolicyDescriptionsSchema = type(PolicyDescriptionSchema)
  .array()
  .configure({ ref: 'PolicyDescriptions' })

export type PolicyDescriptions = typeof PolicyDescriptionsSchema.infer

export const DescribeLoadBalancerPoliciesOutputSchema = type({
  'PolicyDescriptions?': type(PolicyDescriptionsSchema).and(
    type('unknown').describe('Information about the policies.'),
  ),
})
  .describe('Contains the output of DescribeLoadBalancerPolicies.')
  .configure({ ref: 'DescribeLoadBalancerPoliciesOutput' })

export type DescribeLoadBalancerPoliciesOutput =
  typeof DescribeLoadBalancerPoliciesOutputSchema.infer

export const PolicyNotFoundExceptionSchema = type('unknown').configure({
  ref: 'PolicyNotFoundException',
})

export type PolicyNotFoundException = typeof PolicyNotFoundExceptionSchema.infer

export const AttributeTypeSchema = type('string').configure({ ref: 'AttributeType' })

export type AttributeType = typeof AttributeTypeSchema.infer

export const DefaultValueSchema = type('string').configure({ ref: 'DefaultValue' })

export type DefaultValue = typeof DefaultValueSchema.infer

export const CardinalitySchema = type('string').configure({ ref: 'Cardinality' })

export type Cardinality = typeof CardinalitySchema.infer

export const PolicyAttributeTypeDescriptionSchema = type({
  'AttributeName?': type(AttributeNameSchema).and(
    type('unknown').describe('The name of the attribute.'),
  ),
  'AttributeType?': type(AttributeTypeSchema).and(
    type('unknown').describe(
      'The type of the attribute. For example, <code>Boolean</code> or <code>Integer</code>.',
    ),
  ),
  'Description?': type(DescriptionSchema).and(
    type('unknown').describe('A description of the attribute.'),
  ),
  'DefaultValue?': type(DefaultValueSchema).and(
    type('unknown').describe('The default value of the attribute, if applicable.'),
  ),
  'Cardinality?': type(CardinalitySchema).and(
    type('unknown').describe(
      '<p>The cardinality of the attribute.</p> <p>Valid values:</p> <ul> <li> <p>ONE(1) : Single value required</p> </li> <li> <p>ZERO_OR_ONE(0..1) : Up to one value is allowed</p> </li> <li> <p>ZERO_OR_MORE(0..*) : Optional. Multiple values are allowed</p> </li> <li> <p>ONE_OR_MORE(1..*0) : Required. Multiple values are allowed</p> </li> </ul>',
    ),
  ),
})
  .describe('Information about a policy attribute type.')
  .configure({ ref: 'PolicyAttributeTypeDescription' })

export type PolicyAttributeTypeDescription = typeof PolicyAttributeTypeDescriptionSchema.infer

export const PolicyAttributeTypeDescriptionsSchema = type(PolicyAttributeTypeDescriptionSchema)
  .array()
  .configure({ ref: 'PolicyAttributeTypeDescriptions' })

export type PolicyAttributeTypeDescriptions = typeof PolicyAttributeTypeDescriptionsSchema.infer

export const PolicyTypeDescriptionSchema = type({
  'PolicyTypeName?': type(PolicyTypeNameSchema).and(
    type('unknown').describe('The name of the policy type.'),
  ),
  'Description?': type(DescriptionSchema).and(
    type('unknown').describe('A description of the policy type.'),
  ),
  'PolicyAttributeTypeDescriptions?': type(PolicyAttributeTypeDescriptionsSchema).and(
    type('unknown').describe(
      'The description of the policy attributes associated with the policies defined by Elastic Load Balancing.',
    ),
  ),
})
  .describe('Information about a policy type.')
  .configure({ ref: 'PolicyTypeDescription' })

export type PolicyTypeDescription = typeof PolicyTypeDescriptionSchema.infer

export const PolicyTypeDescriptionsSchema = type(PolicyTypeDescriptionSchema)
  .array()
  .configure({ ref: 'PolicyTypeDescriptions' })

export type PolicyTypeDescriptions = typeof PolicyTypeDescriptionsSchema.infer

export const DescribeLoadBalancerPolicyTypesOutputSchema = type({
  'PolicyTypeDescriptions?': type(PolicyTypeDescriptionsSchema).and(
    type('unknown').describe('Information about the policy types.'),
  ),
})
  .describe('Contains the output of DescribeLoadBalancerPolicyTypes.')
  .configure({ ref: 'DescribeLoadBalancerPolicyTypesOutput' })

export type DescribeLoadBalancerPolicyTypesOutput =
  typeof DescribeLoadBalancerPolicyTypesOutputSchema.infer

export const PolicyNamesSchema = type(PolicyNameSchema).array().configure({ ref: 'PolicyNames' })

export type PolicyNames = typeof PolicyNamesSchema.infer

export const ListenerDescriptionSchema = type({
  'Listener?': type(ListenerSchema).and(type('unknown').describe('The listener.')),
  'PolicyNames?': type(PolicyNamesSchema).and(
    type('unknown').describe('The policies. If there are no policies enabled, the list is empty.'),
  ),
})
  .describe('The policies enabled for a listener.')
  .configure({ ref: 'ListenerDescription' })

export type ListenerDescription = typeof ListenerDescriptionSchema.infer

export const ListenerDescriptionsSchema = type(ListenerDescriptionSchema)
  .array()
  .configure({ ref: 'ListenerDescriptions' })

export type ListenerDescriptions = typeof ListenerDescriptionsSchema.infer

export const CookieNameSchema = type('string').configure({ ref: 'CookieName' })

export type CookieName = typeof CookieNameSchema.infer

export const AppCookieStickinessPolicySchema = type({
  'PolicyName?': type(PolicyNameSchema).and(
    type('unknown').describe(
      'The mnemonic name for the policy being created. The name must be unique within a set of policies for this load balancer.',
    ),
  ),
  'CookieName?': type(CookieNameSchema).and(
    type('unknown').describe('The name of the application cookie used for stickiness.'),
  ),
})
  .describe('Information about a policy for application-controlled session stickiness.')
  .configure({ ref: 'AppCookieStickinessPolicy' })

export type AppCookieStickinessPolicy = typeof AppCookieStickinessPolicySchema.infer

export const AppCookieStickinessPoliciesSchema = type(AppCookieStickinessPolicySchema)
  .array()
  .configure({ ref: 'AppCookieStickinessPolicies' })

export type AppCookieStickinessPolicies = typeof AppCookieStickinessPoliciesSchema.infer

export const CookieExpirationPeriodSchema = type('number.integer').configure({
  ref: 'CookieExpirationPeriod',
})

export type CookieExpirationPeriod = typeof CookieExpirationPeriodSchema.infer

export const LBCookieStickinessPolicySchema = type({
  'PolicyName?': type(PolicyNameSchema).and(
    type('unknown').describe(
      'The name of the policy. This name must be unique within the set of policies for this load balancer.',
    ),
  ),
  'CookieExpirationPeriod?': type(CookieExpirationPeriodSchema).and(
    type('unknown').describe(
      'The time period, in seconds, after which the cookie should be considered stale. If this parameter is not specified, the stickiness session lasts for the duration of the browser session.',
    ),
  ),
})
  .describe('Information about a policy for duration-based session stickiness.')
  .configure({ ref: 'LBCookieStickinessPolicy' })

export type LBCookieStickinessPolicy = typeof LBCookieStickinessPolicySchema.infer

export const LBCookieStickinessPoliciesSchema = type(LBCookieStickinessPolicySchema)
  .array()
  .configure({ ref: 'LBCookieStickinessPolicies' })

export type LBCookieStickinessPolicies = typeof LBCookieStickinessPoliciesSchema.infer

export const PoliciesSchema = type({
  'AppCookieStickinessPolicies?': type(AppCookieStickinessPoliciesSchema).and(
    type('unknown').describe(
      'The stickiness policies created using <a>CreateAppCookieStickinessPolicy</a>.',
    ),
  ),
  'LBCookieStickinessPolicies?': type(LBCookieStickinessPoliciesSchema).and(
    type('unknown').describe(
      'The stickiness policies created using <a>CreateLBCookieStickinessPolicy</a>.',
    ),
  ),
  'OtherPolicies?': type(PolicyNamesSchema).and(
    type('unknown').describe('The policies other than the stickiness policies.'),
  ),
})
  .describe('The policies for a load balancer.')
  .configure({ ref: 'Policies' })

export type Policies = typeof PoliciesSchema.infer

export const BackendServerDescriptionSchema = type({
  'InstancePort?': type(InstancePortSchema).and(
    type('unknown').describe('The port on which the EC2 instance is listening.'),
  ),
  'PolicyNames?': type(PolicyNamesSchema).and(
    type('unknown').describe('The names of the policies enabled for the EC2 instance.'),
  ),
})
  .describe('Information about the configuration of an EC2 instance.')
  .configure({ ref: 'BackendServerDescription' })

export type BackendServerDescription = typeof BackendServerDescriptionSchema.infer

export const BackendServerDescriptionsSchema = type(BackendServerDescriptionSchema)
  .array()
  .configure({ ref: 'BackendServerDescriptions' })

export type BackendServerDescriptions = typeof BackendServerDescriptionsSchema.infer

export const AvailabilityZonesSchema = type(AvailabilityZoneSchema)
  .array()
  .configure({ ref: 'AvailabilityZones' })

export type AvailabilityZones = typeof AvailabilityZonesSchema.infer

export const VPCIdSchema = type('string').configure({ ref: 'VPCId' })

export type VPCId = typeof VPCIdSchema.infer

export const SecurityGroupOwnerAliasSchema = type('string').configure({
  ref: 'SecurityGroupOwnerAlias',
})

export type SecurityGroupOwnerAlias = typeof SecurityGroupOwnerAliasSchema.infer

export const SecurityGroupNameSchema = type('string').configure({ ref: 'SecurityGroupName' })

export type SecurityGroupName = typeof SecurityGroupNameSchema.infer

export const SourceSecurityGroupSchema = type({
  'OwnerAlias?': type(SecurityGroupOwnerAliasSchema).and(
    type('unknown').describe('The owner of the security group.'),
  ),
  'GroupName?': type(SecurityGroupNameSchema).and(
    type('unknown').describe('The name of the security group.'),
  ),
})
  .describe('Information about a source security group.')
  .configure({ ref: 'SourceSecurityGroup' })

export type SourceSecurityGroup = typeof SourceSecurityGroupSchema.infer

export const CreatedTimeSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
).configure({ ref: 'CreatedTime' })

export type CreatedTime = typeof CreatedTimeSchema.infer

export const LoadBalancerSchemeSchema = type('string').configure({ ref: 'LoadBalancerScheme' })

export type LoadBalancerScheme = typeof LoadBalancerSchemeSchema.infer

export const LoadBalancerDescriptionSchema = type({
  'LoadBalancerName?': type(AccessPointNameSchema).and(
    type('unknown').describe('The name of the load balancer.'),
  ),
  'DNSName?': type(DNSNameSchema).and(
    type('unknown').describe('The DNS name of the load balancer.'),
  ),
  'CanonicalHostedZoneName?': type(DNSNameSchema).and(
    type('unknown').describe(
      '<p>The DNS name of the load balancer.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/classic/using-domain-names-with-elb.html">Configure a Custom Domain Name</a> in the <i>Classic Load Balancers Guide</i>.</p>',
    ),
  ),
  'CanonicalHostedZoneNameID?': type(DNSNameSchema).and(
    type('unknown').describe('The ID of the Amazon Route 53 hosted zone for the load balancer.'),
  ),
  'ListenerDescriptions?': type(ListenerDescriptionsSchema).and(
    type('unknown').describe('The listeners for the load balancer.'),
  ),
  'Policies?': type(PoliciesSchema).and(
    type('unknown').describe('The policies defined for the load balancer.'),
  ),
  'BackendServerDescriptions?': type(BackendServerDescriptionsSchema).and(
    type('unknown').describe('Information about your EC2 instances.'),
  ),
  'AvailabilityZones?': type(AvailabilityZonesSchema).and(
    type('unknown').describe('The Availability Zones for the load balancer.'),
  ),
  'Subnets?': type(SubnetsSchema).and(
    type('unknown').describe('The IDs of the subnets for the load balancer.'),
  ),
  'VPCId?': type(VPCIdSchema).and(
    type('unknown').describe('The ID of the VPC for the load balancer.'),
  ),
  'Instances?': type(InstancesSchema).and(
    type('unknown').describe('The IDs of the instances for the load balancer.'),
  ),
  'HealthCheck?': type(HealthCheckSchema).and(
    type('unknown').describe('Information about the health checks conducted on the load balancer.'),
  ),
  'SourceSecurityGroup?': type(SourceSecurityGroupSchema).and(
    type('unknown').describe(
      'The security group for the load balancer, which you can use as part of your inbound rules for your registered instances. To only allow traffic from load balancers, add a security group rule that specifies this source security group as the inbound source.',
    ),
  ),
  'SecurityGroups?': type(SecurityGroupsSchema).and(
    type('unknown').describe(
      'The security groups for the load balancer. Valid only for load balancers in a VPC.',
    ),
  ),
  'CreatedTime?': type(CreatedTimeSchema).and(
    type('unknown').describe('The date and time the load balancer was created.'),
  ),
  'Scheme?': type(LoadBalancerSchemeSchema).and(
    type('unknown').describe(
      '<p>The type of load balancer. Valid only for load balancers in a VPC.</p> <p>If <code>Scheme</code> is <code>internet-facing</code>, the load balancer has a public DNS name that resolves to a public IP address.</p> <p>If <code>Scheme</code> is <code>internal</code>, the load balancer has a public DNS name that resolves to a private IP address.</p>',
    ),
  ),
})
  .describe('Information about a load balancer.')
  .configure({ ref: 'LoadBalancerDescription' })

export type LoadBalancerDescription = typeof LoadBalancerDescriptionSchema.infer

export const LoadBalancerDescriptionsSchema = type(LoadBalancerDescriptionSchema)
  .array()
  .configure({ ref: 'LoadBalancerDescriptions' })

export type LoadBalancerDescriptions = typeof LoadBalancerDescriptionsSchema.infer

export const DescribeAccessPointsOutputSchema = type({
  'LoadBalancerDescriptions?': type(LoadBalancerDescriptionsSchema).and(
    type('unknown').describe('Information about the load balancers.'),
  ),
  'NextMarker?': type(MarkerSchema).and(
    type('unknown').describe(
      'The marker to use when requesting the next set of results. If there are no additional results, the string is empty.',
    ),
  ),
})
  .describe('Contains the parameters for DescribeLoadBalancers.')
  .configure({ ref: 'DescribeAccessPointsOutput' })

export type DescribeAccessPointsOutput = typeof DescribeAccessPointsOutputSchema.infer

export const DependencyThrottleExceptionSchema = type('unknown').configure({
  ref: 'DependencyThrottleException',
})

export type DependencyThrottleException = typeof DependencyThrottleExceptionSchema.infer

export const TagListSchema = type(type(TagSchema).array())
  .and(type('unknown[] >= 1'))
  .configure({ ref: 'TagList' })

export type TagList = typeof TagListSchema.infer

export const TagDescriptionSchema = type({
  'LoadBalancerName?': type(AccessPointNameSchema).and(
    type('unknown').describe('The name of the load balancer.'),
  ),
  'Tags?': type(TagListSchema).and(type('unknown').describe('The tags.')),
})
  .describe('The tags associated with a load balancer.')
  .configure({ ref: 'TagDescription' })

export type TagDescription = typeof TagDescriptionSchema.infer

export const TagDescriptionsSchema = type(TagDescriptionSchema)
  .array()
  .configure({ ref: 'TagDescriptions' })

export type TagDescriptions = typeof TagDescriptionsSchema.infer

export const DescribeTagsOutputSchema = type({
  'TagDescriptions?': type(TagDescriptionsSchema).and(
    type('unknown').describe('Information about the tags.'),
  ),
})
  .describe('Contains the output for DescribeTags.')
  .configure({ ref: 'DescribeTagsOutput' })

export type DescribeTagsOutput = typeof DescribeTagsOutputSchema.infer

export const DetachLoadBalancerFromSubnetsOutputSchema = type({
  'Subnets?': type(SubnetsSchema).and(
    type('unknown').describe('The IDs of the remaining subnets for the load balancer.'),
  ),
})
  .describe('Contains the output of DetachLoadBalancerFromSubnets.')
  .configure({ ref: 'DetachLoadBalancerFromSubnetsOutput' })

export type DetachLoadBalancerFromSubnetsOutput =
  typeof DetachLoadBalancerFromSubnetsOutputSchema.infer

export const RemoveAvailabilityZonesOutputSchema = type({
  'AvailabilityZones?': type(AvailabilityZonesSchema).and(
    type('unknown').describe('The remaining Availability Zones for the load balancer.'),
  ),
})
  .describe('Contains the output for DisableAvailabilityZonesForLoadBalancer.')
  .configure({ ref: 'RemoveAvailabilityZonesOutput' })

export type RemoveAvailabilityZonesOutput = typeof RemoveAvailabilityZonesOutputSchema.infer

export const AddAvailabilityZonesOutputSchema = type({
  'AvailabilityZones?': type(AvailabilityZonesSchema).and(
    type('unknown').describe('The updated list of Availability Zones for the load balancer.'),
  ),
})
  .describe('Contains the output of EnableAvailabilityZonesForLoadBalancer.')
  .configure({ ref: 'AddAvailabilityZonesOutput' })

export type AddAvailabilityZonesOutput = typeof AddAvailabilityZonesOutputSchema.infer

export const ModifyLoadBalancerAttributesOutputSchema = type({
  'LoadBalancerName?': type(AccessPointNameSchema).and(
    type('unknown').describe('The name of the load balancer.'),
  ),
  'LoadBalancerAttributes?': type(LoadBalancerAttributesSchema).and(
    type('unknown').describe('Information about the load balancer attributes.'),
  ),
})
  .describe('Contains the output of ModifyLoadBalancerAttributes.')
  .configure({ ref: 'ModifyLoadBalancerAttributesOutput' })

export type ModifyLoadBalancerAttributesOutput =
  typeof ModifyLoadBalancerAttributesOutputSchema.infer

export const RegisterEndPointsOutputSchema = type({
  'Instances?': type(InstancesSchema).and(
    type('unknown').describe('The updated list of instances for the load balancer.'),
  ),
})
  .describe('Contains the output of RegisterInstancesWithLoadBalancer.')
  .configure({ ref: 'RegisterEndPointsOutput' })

export type RegisterEndPointsOutput = typeof RegisterEndPointsOutputSchema.infer

export const RemoveTagsOutputSchema = type({})
  .describe('Contains the output of RemoveTags.')
  .configure({ ref: 'RemoveTagsOutput' })

export type RemoveTagsOutput = typeof RemoveTagsOutputSchema.infer

export const TagKeyOnlySchema = type({
  'Key?': type(TagKeySchema).and(type('unknown').describe('The name of the key.')),
})
  .describe('The key of a tag.')
  .configure({ ref: 'TagKeyOnly' })

export type TagKeyOnly = typeof TagKeyOnlySchema.infer

export const SetLoadBalancerListenerSSLCertificateOutputSchema = type({})
  .describe('Contains the output of SetLoadBalancerListenerSSLCertificate.')
  .configure({ ref: 'SetLoadBalancerListenerSSLCertificateOutput' })

export type SetLoadBalancerListenerSSLCertificateOutput =
  typeof SetLoadBalancerListenerSSLCertificateOutputSchema.infer

export const ListenerNotFoundExceptionSchema = type('unknown').configure({
  ref: 'ListenerNotFoundException',
})

export type ListenerNotFoundException = typeof ListenerNotFoundExceptionSchema.infer

export const SetLoadBalancerPoliciesForBackendServerOutputSchema = type({})
  .describe('Contains the output of SetLoadBalancerPoliciesForBackendServer.')
  .configure({ ref: 'SetLoadBalancerPoliciesForBackendServerOutput' })

export type SetLoadBalancerPoliciesForBackendServerOutput =
  typeof SetLoadBalancerPoliciesForBackendServerOutputSchema.infer

export const SetLoadBalancerPoliciesOfListenerOutputSchema = type({})
  .describe('Contains the output of SetLoadBalancePoliciesOfListener.')
  .configure({ ref: 'SetLoadBalancerPoliciesOfListenerOutput' })

export type SetLoadBalancerPoliciesOfListenerOutput =
  typeof SetLoadBalancerPoliciesOfListenerOutputSchema.infer

export const AddAvailabilityZonesInputSchema = type({
  LoadBalancerName: type(AccessPointNameSchema).and(
    type('unknown').describe('The name of the load balancer.'),
  ),
  AvailabilityZones: type(AvailabilityZonesSchema).and(
    type('unknown').describe(
      'The Availability Zones. These must be in the same region as the load balancer.',
    ),
  ),
})
  .describe('Contains the parameters for EnableAvailabilityZonesForLoadBalancer.')
  .configure({ ref: 'AddAvailabilityZonesInput' })

export type AddAvailabilityZonesInput = typeof AddAvailabilityZonesInputSchema.infer

export const LoadBalancerNamesSchema = type(AccessPointNameSchema)
  .array()
  .configure({ ref: 'LoadBalancerNames' })

export type LoadBalancerNames = typeof LoadBalancerNamesSchema.infer

export const AddTagsInputSchema = type({
  LoadBalancerNames: type(LoadBalancerNamesSchema).and(
    type('unknown').describe(
      'The name of the load balancer. You can specify one load balancer only.',
    ),
  ),
  Tags: type(TagListSchema).and(type('unknown').describe('The tags.')),
})
  .describe('Contains the parameters for AddTags.')
  .configure({ ref: 'AddTagsInput' })

export type AddTagsInput = typeof AddTagsInputSchema.infer

export const ApplySecurityGroupsToLoadBalancerInputSchema = type({
  LoadBalancerName: type(AccessPointNameSchema).and(
    type('unknown').describe('The name of the load balancer.'),
  ),
  SecurityGroups: type(SecurityGroupsSchema).and(
    type('unknown').describe(
      'The IDs of the security groups to associate with the load balancer. Note that you cannot specify the name of the security group.',
    ),
  ),
})
  .describe('Contains the parameters for ApplySecurityGroupsToLoadBalancer.')
  .configure({ ref: 'ApplySecurityGroupsToLoadBalancerInput' })

export type ApplySecurityGroupsToLoadBalancerInput =
  typeof ApplySecurityGroupsToLoadBalancerInputSchema.infer

export const AttachLoadBalancerToSubnetsInputSchema = type({
  LoadBalancerName: type(AccessPointNameSchema).and(
    type('unknown').describe('The name of the load balancer.'),
  ),
  Subnets: type(SubnetsSchema).and(
    type('unknown').describe(
      'The IDs of the subnets to add. You can add only one subnet per Availability Zone.',
    ),
  ),
})
  .describe('Contains the parameters for AttachLoaBalancerToSubnets.')
  .configure({ ref: 'AttachLoadBalancerToSubnetsInput' })

export type AttachLoadBalancerToSubnetsInput = typeof AttachLoadBalancerToSubnetsInputSchema.infer

export const ConfigureHealthCheckInputSchema = type({
  LoadBalancerName: type(AccessPointNameSchema).and(
    type('unknown').describe('The name of the load balancer.'),
  ),
  HealthCheck: type(HealthCheckSchema).and(
    type('unknown').describe('The configuration information.'),
  ),
})
  .describe('Contains the parameters for ConfigureHealthCheck.')
  .configure({ ref: 'ConfigureHealthCheckInput' })

export type ConfigureHealthCheckInput = typeof ConfigureHealthCheckInputSchema.infer

export const ListenersSchema = type(ListenerSchema).array().configure({ ref: 'Listeners' })

export type Listeners = typeof ListenersSchema.infer

export const CreateAccessPointInputSchema = type({
  LoadBalancerName: type(AccessPointNameSchema).and(
    type('unknown').describe(
      '<p>The name of the load balancer.</p> <p>This name must be unique within your set of load balancers for the region, must have a maximum of 32 characters, must contain only alphanumeric characters or hyphens, and cannot begin or end with a hyphen.</p>',
    ),
  ),
  Listeners: type(ListenersSchema).and(
    type('unknown').describe(
      '<p>The listeners.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/classic/elb-listener-config.html">Listeners for Your Classic Load Balancer</a> in the <i>Classic Load Balancers Guide</i>.</p>',
    ),
  ),
  'AvailabilityZones?': type(AvailabilityZonesSchema).and(
    type('unknown').describe(
      '<p>One or more Availability Zones from the same region as the load balancer.</p> <p>You must specify at least one Availability Zone.</p> <p>You can add more Availability Zones after you create the load balancer using <a>EnableAvailabilityZonesForLoadBalancer</a>.</p>',
    ),
  ),
  'Subnets?': type(SubnetsSchema).and(
    type('unknown').describe(
      'The IDs of the subnets in your VPC to attach to the load balancer. Specify one subnet per Availability Zone specified in <code>AvailabilityZones</code>.',
    ),
  ),
  'SecurityGroups?': type(SecurityGroupsSchema).and(
    type('unknown').describe('The IDs of the security groups to assign to the load balancer.'),
  ),
  'Scheme?': type(LoadBalancerSchemeSchema).and(
    type('unknown').describe(
      '<p>The type of a load balancer. Valid only for load balancers in a VPC.</p> <p>By default, Elastic Load Balancing creates an Internet-facing load balancer with a DNS name that resolves to public IP addresses. For more information about Internet-facing and Internal load balancers, see <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/userguide/how-elastic-load-balancing-works.html#load-balancer-scheme">Load Balancer Scheme</a> in the <i>Elastic Load Balancing User Guide</i>.</p> <p>Specify <code>internal</code> to create a load balancer with a DNS name that resolves to private IP addresses.</p>',
    ),
  ),
  'Tags?': type(TagListSchema).and(
    type('unknown').describe(
      '<p>A list of tags to assign to the load balancer.</p> <p>For more information about tagging your load balancer, see <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/classic/add-remove-tags.html">Tag Your Classic Load Balancer</a> in the <i>Classic Load Balancers Guide</i>.</p>',
    ),
  ),
})
  .describe('Contains the parameters for CreateLoadBalancer.')
  .configure({ ref: 'CreateAccessPointInput' })

export type CreateAccessPointInput = typeof CreateAccessPointInputSchema.infer

export const CreateAppCookieStickinessPolicyInputSchema = type({
  LoadBalancerName: type(AccessPointNameSchema).and(
    type('unknown').describe('The name of the load balancer.'),
  ),
  PolicyName: type(PolicyNameSchema).and(
    type('unknown').describe(
      'The name of the policy being created. Policy names must consist of alphanumeric characters and dashes (-). This name must be unique within the set of policies for this load balancer.',
    ),
  ),
  CookieName: type(CookieNameSchema).and(
    type('unknown').describe('The name of the application cookie used for stickiness.'),
  ),
})
  .describe('Contains the parameters for CreateAppCookieStickinessPolicy.')
  .configure({ ref: 'CreateAppCookieStickinessPolicyInput' })

export type CreateAppCookieStickinessPolicyInput =
  typeof CreateAppCookieStickinessPolicyInputSchema.infer

export const CreateLBCookieStickinessPolicyInputSchema = type({
  LoadBalancerName: type(AccessPointNameSchema).and(
    type('unknown').describe('The name of the load balancer.'),
  ),
  PolicyName: type(PolicyNameSchema).and(
    type('unknown').describe(
      'The name of the policy being created. Policy names must consist of alphanumeric characters and dashes (-). This name must be unique within the set of policies for this load balancer.',
    ),
  ),
  'CookieExpirationPeriod?': type(CookieExpirationPeriodSchema).and(
    type('unknown').describe(
      'The time period, in seconds, after which the cookie should be considered stale. If you do not specify this parameter, the default value is 0, which indicates that the sticky session should last for the duration of the browser session.',
    ),
  ),
})
  .describe('Contains the parameters for CreateLBCookieStickinessPolicy.')
  .configure({ ref: 'CreateLBCookieStickinessPolicyInput' })

export type CreateLBCookieStickinessPolicyInput =
  typeof CreateLBCookieStickinessPolicyInputSchema.infer

export const CreateLoadBalancerListenerInputSchema = type({
  LoadBalancerName: type(AccessPointNameSchema).and(
    type('unknown').describe('The name of the load balancer.'),
  ),
  Listeners: type(ListenersSchema).and(type('unknown').describe('The listeners.')),
})
  .describe('Contains the parameters for CreateLoadBalancerListeners.')
  .configure({ ref: 'CreateLoadBalancerListenerInput' })

export type CreateLoadBalancerListenerInput = typeof CreateLoadBalancerListenerInputSchema.infer

export const PolicyAttributesSchema = type(PolicyAttributeSchema)
  .array()
  .configure({ ref: 'PolicyAttributes' })

export type PolicyAttributes = typeof PolicyAttributesSchema.infer

export const CreateLoadBalancerPolicyInputSchema = type({
  LoadBalancerName: type(AccessPointNameSchema).and(
    type('unknown').describe('The name of the load balancer.'),
  ),
  PolicyName: type(PolicyNameSchema).and(
    type('unknown').describe(
      'The name of the load balancer policy to be created. This name must be unique within the set of policies for this load balancer.',
    ),
  ),
  PolicyTypeName: type(PolicyTypeNameSchema).and(
    type('unknown').describe(
      'The name of the base policy type. To get the list of policy types, use <a>DescribeLoadBalancerPolicyTypes</a>.',
    ),
  ),
  'PolicyAttributes?': type(PolicyAttributesSchema).and(
    type('unknown').describe('The policy attributes.'),
  ),
})
  .describe('Contains the parameters for CreateLoadBalancerPolicy.')
  .configure({ ref: 'CreateLoadBalancerPolicyInput' })

export type CreateLoadBalancerPolicyInput = typeof CreateLoadBalancerPolicyInputSchema.infer

export const DeleteAccessPointInputSchema = type({
  LoadBalancerName: type(AccessPointNameSchema).and(
    type('unknown').describe('The name of the load balancer.'),
  ),
})
  .describe('Contains the parameters for DeleteLoadBalancer.')
  .configure({ ref: 'DeleteAccessPointInput' })

export type DeleteAccessPointInput = typeof DeleteAccessPointInputSchema.infer

export const PortsSchema = type(AccessPointPortSchema).array().configure({ ref: 'Ports' })

export type Ports = typeof PortsSchema.infer

export const DeleteLoadBalancerListenerInputSchema = type({
  LoadBalancerName: type(AccessPointNameSchema).and(
    type('unknown').describe('The name of the load balancer.'),
  ),
  LoadBalancerPorts: type(PortsSchema).and(
    type('unknown').describe('The client port numbers of the listeners.'),
  ),
})
  .describe('Contains the parameters for DeleteLoadBalancerListeners.')
  .configure({ ref: 'DeleteLoadBalancerListenerInput' })

export type DeleteLoadBalancerListenerInput = typeof DeleteLoadBalancerListenerInputSchema.infer

export const DeleteLoadBalancerPolicyInputSchema = type({
  LoadBalancerName: type(AccessPointNameSchema).and(
    type('unknown').describe('The name of the load balancer.'),
  ),
  PolicyName: type(PolicyNameSchema).and(type('unknown').describe('The name of the policy.')),
})
  .describe('Contains the parameters for DeleteLoadBalancerPolicy.')
  .configure({ ref: 'DeleteLoadBalancerPolicyInput' })

export type DeleteLoadBalancerPolicyInput = typeof DeleteLoadBalancerPolicyInputSchema.infer

export const DeregisterEndPointsInputSchema = type({
  LoadBalancerName: type(AccessPointNameSchema).and(
    type('unknown').describe('The name of the load balancer.'),
  ),
  Instances: type(InstancesSchema).and(type('unknown').describe('The IDs of the instances.')),
})
  .describe('Contains the parameters for DeregisterInstancesFromLoadBalancer.')
  .configure({ ref: 'DeregisterEndPointsInput' })

export type DeregisterEndPointsInput = typeof DeregisterEndPointsInputSchema.infer

export const PageSizeSchema = type('number.integer >= 1 & number.integer <= 400').configure({
  ref: 'PageSize',
})

export type PageSize = typeof PageSizeSchema.infer

export const DescribeAccessPointsInputSchema = type({
  'LoadBalancerNames?': type(LoadBalancerNamesSchema).and(
    type('unknown').describe('The names of the load balancers.'),
  ),
  'Marker?': type(MarkerSchema).and(
    type('unknown').describe(
      'The marker for the next set of results. (You received this marker from a previous call.)',
    ),
  ),
  'PageSize?': type(PageSizeSchema).and(
    type('unknown').describe(
      'The maximum number of results to return with this call (a number from 1 to 400). The default is 400.',
    ),
  ),
})
  .describe('Contains the parameters for DescribeLoadBalancers.')
  .configure({ ref: 'DescribeAccessPointsInput' })

export type DescribeAccessPointsInput = typeof DescribeAccessPointsInputSchema.infer

export const DescribeAccountLimitsInputSchema = type({
  'Marker?': type(MarkerSchema).and(
    type('unknown').describe(
      'The marker for the next set of results. (You received this marker from a previous call.)',
    ),
  ),
  'PageSize?': type(PageSizeSchema).and(
    type('unknown').describe('The maximum number of results to return with this call.'),
  ),
}).configure({ ref: 'DescribeAccountLimitsInput' })

export type DescribeAccountLimitsInput = typeof DescribeAccountLimitsInputSchema.infer

export const DescribeEndPointStateInputSchema = type({
  LoadBalancerName: type(AccessPointNameSchema).and(
    type('unknown').describe('The name of the load balancer.'),
  ),
  'Instances?': type(InstancesSchema).and(type('unknown').describe('The IDs of the instances.')),
})
  .describe('Contains the parameters for DescribeInstanceHealth.')
  .configure({ ref: 'DescribeEndPointStateInput' })

export type DescribeEndPointStateInput = typeof DescribeEndPointStateInputSchema.infer

export const DescribeLoadBalancerAttributesInputSchema = type({
  LoadBalancerName: type(AccessPointNameSchema).and(
    type('unknown').describe('The name of the load balancer.'),
  ),
})
  .describe('Contains the parameters for DescribeLoadBalancerAttributes.')
  .configure({ ref: 'DescribeLoadBalancerAttributesInput' })

export type DescribeLoadBalancerAttributesInput =
  typeof DescribeLoadBalancerAttributesInputSchema.infer

export const DescribeLoadBalancerPoliciesInputSchema = type({
  'LoadBalancerName?': type(AccessPointNameSchema).and(
    type('unknown').describe('The name of the load balancer.'),
  ),
  'PolicyNames?': type(PolicyNamesSchema).and(
    type('unknown').describe('The names of the policies.'),
  ),
})
  .describe('Contains the parameters for DescribeLoadBalancerPolicies.')
  .configure({ ref: 'DescribeLoadBalancerPoliciesInput' })

export type DescribeLoadBalancerPoliciesInput = typeof DescribeLoadBalancerPoliciesInputSchema.infer

export const PolicyTypeNamesSchema = type(PolicyTypeNameSchema)
  .array()
  .configure({ ref: 'PolicyTypeNames' })

export type PolicyTypeNames = typeof PolicyTypeNamesSchema.infer

export const DescribeLoadBalancerPolicyTypesInputSchema = type({
  'PolicyTypeNames?': type(PolicyTypeNamesSchema).and(
    type('unknown').describe(
      'The names of the policy types. If no names are specified, describes all policy types defined by Elastic Load Balancing.',
    ),
  ),
})
  .describe('Contains the parameters for DescribeLoadBalancerPolicyTypes.')
  .configure({ ref: 'DescribeLoadBalancerPolicyTypesInput' })

export type DescribeLoadBalancerPolicyTypesInput =
  typeof DescribeLoadBalancerPolicyTypesInputSchema.infer

export const LoadBalancerNamesMax20Schema = type(type(AccessPointNameSchema).array())
  .and(type('1 <= unknown[] <= 20'))
  .configure({ ref: 'LoadBalancerNamesMax20' })

export type LoadBalancerNamesMax20 = typeof LoadBalancerNamesMax20Schema.infer

export const DescribeTagsInputSchema = type({
  LoadBalancerNames: type(LoadBalancerNamesMax20Schema).and(
    type('unknown').describe('The names of the load balancers.'),
  ),
})
  .describe('Contains the parameters for DescribeTags.')
  .configure({ ref: 'DescribeTagsInput' })

export type DescribeTagsInput = typeof DescribeTagsInputSchema.infer

export const DetachLoadBalancerFromSubnetsInputSchema = type({
  LoadBalancerName: type(AccessPointNameSchema).and(
    type('unknown').describe('The name of the load balancer.'),
  ),
  Subnets: type(SubnetsSchema).and(type('unknown').describe('The IDs of the subnets.')),
})
  .describe('Contains the parameters for DetachLoadBalancerFromSubnets.')
  .configure({ ref: 'DetachLoadBalancerFromSubnetsInput' })

export type DetachLoadBalancerFromSubnetsInput =
  typeof DetachLoadBalancerFromSubnetsInputSchema.infer

export const EndPointPortSchema = type('number.integer').configure({ ref: 'EndPointPort' })

export type EndPointPort = typeof EndPointPortSchema.infer

export const ModifyLoadBalancerAttributesInputSchema = type({
  LoadBalancerName: type(AccessPointNameSchema).and(
    type('unknown').describe('The name of the load balancer.'),
  ),
  LoadBalancerAttributes: type(LoadBalancerAttributesSchema).and(
    type('unknown').describe('The attributes for the load balancer.'),
  ),
})
  .describe('Contains the parameters for ModifyLoadBalancerAttributes.')
  .configure({ ref: 'ModifyLoadBalancerAttributesInput' })

export type ModifyLoadBalancerAttributesInput = typeof ModifyLoadBalancerAttributesInputSchema.infer

export const RegisterEndPointsInputSchema = type({
  LoadBalancerName: type(AccessPointNameSchema).and(
    type('unknown').describe('The name of the load balancer.'),
  ),
  Instances: type(InstancesSchema).and(type('unknown').describe('The IDs of the instances.')),
})
  .describe('Contains the parameters for RegisterInstancesWithLoadBalancer.')
  .configure({ ref: 'RegisterEndPointsInput' })

export type RegisterEndPointsInput = typeof RegisterEndPointsInputSchema.infer

export const RemoveAvailabilityZonesInputSchema = type({
  LoadBalancerName: type(AccessPointNameSchema).and(
    type('unknown').describe('The name of the load balancer.'),
  ),
  AvailabilityZones: type(AvailabilityZonesSchema).and(
    type('unknown').describe('The Availability Zones.'),
  ),
})
  .describe('Contains the parameters for DisableAvailabilityZonesForLoadBalancer.')
  .configure({ ref: 'RemoveAvailabilityZonesInput' })

export type RemoveAvailabilityZonesInput = typeof RemoveAvailabilityZonesInputSchema.infer

export const TagKeyListSchema = type(type(TagKeyOnlySchema).array())
  .and(type('unknown[] >= 1'))
  .configure({ ref: 'TagKeyList' })

export type TagKeyList = typeof TagKeyListSchema.infer

export const RemoveTagsInputSchema = type({
  LoadBalancerNames: type(LoadBalancerNamesSchema).and(
    type('unknown').describe(
      'The name of the load balancer. You can specify a maximum of one load balancer name.',
    ),
  ),
  Tags: type(TagKeyListSchema).and(type('unknown').describe('The list of tag keys to remove.')),
})
  .describe('Contains the parameters for RemoveTags.')
  .configure({ ref: 'RemoveTagsInput' })

export type RemoveTagsInput = typeof RemoveTagsInputSchema.infer

export const SetLoadBalancerListenerSSLCertificateInputSchema = type({
  LoadBalancerName: type(AccessPointNameSchema).and(
    type('unknown').describe('The name of the load balancer.'),
  ),
  LoadBalancerPort: type(AccessPointPortSchema).and(
    type('unknown').describe('The port that uses the specified SSL certificate.'),
  ),
  SSLCertificateId: type(SSLCertificateIdSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the SSL certificate.'),
  ),
})
  .describe('Contains the parameters for SetLoadBalancerListenerSSLCertificate.')
  .configure({ ref: 'SetLoadBalancerListenerSSLCertificateInput' })

export type SetLoadBalancerListenerSSLCertificateInput =
  typeof SetLoadBalancerListenerSSLCertificateInputSchema.infer

export const SetLoadBalancerPoliciesForBackendServerInputSchema = type({
  LoadBalancerName: type(AccessPointNameSchema).and(
    type('unknown').describe('The name of the load balancer.'),
  ),
  InstancePort: type(EndPointPortSchema).and(
    type('unknown').describe('The port number associated with the EC2 instance.'),
  ),
  PolicyNames: type(PolicyNamesSchema).and(
    type('unknown').describe(
      'The names of the policies. If the list is empty, then all current polices are removed from the EC2 instance.',
    ),
  ),
})
  .describe('Contains the parameters for SetLoadBalancerPoliciesForBackendServer.')
  .configure({ ref: 'SetLoadBalancerPoliciesForBackendServerInput' })

export type SetLoadBalancerPoliciesForBackendServerInput =
  typeof SetLoadBalancerPoliciesForBackendServerInputSchema.infer

export const SetLoadBalancerPoliciesOfListenerInputSchema = type({
  LoadBalancerName: type(AccessPointNameSchema).and(
    type('unknown').describe('The name of the load balancer.'),
  ),
  LoadBalancerPort: type(AccessPointPortSchema).and(
    type('unknown').describe('The external port of the load balancer.'),
  ),
  PolicyNames: type(PolicyNamesSchema).and(
    type('unknown').describe(
      'The names of the policies. This list must include all policies to be enabled. If you omit a policy that is currently enabled, it is disabled. If the list is empty, all current policies are disabled.',
    ),
  ),
})
  .describe('Contains the parameters for SetLoadBalancePoliciesOfListener.')
  .configure({ ref: 'SetLoadBalancerPoliciesOfListenerInput' })

export type SetLoadBalancerPoliciesOfListenerInput =
  typeof SetLoadBalancerPoliciesOfListenerInputSchema.infer

export const XAmzContentSha256ParamsSchema = resolver(type('string'))
export const XAmzDateParamsSchema = resolver(type('string'))
export const XAmzAlgorithmParamsSchema = resolver(type('string'))
export const XAmzCredentialParamsSchema = resolver(type('string'))
export const XAmzSecurityTokenParamsSchema = resolver(type('string'))
export const XAmzSignatureParamsSchema = resolver(type('string'))
export const XAmzSignedHeadersParamsSchema = resolver(type('string'))

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
