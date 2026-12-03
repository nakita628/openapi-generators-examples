import { resolver } from 'hono-openapi'
import * as z from 'zod'

export const AddTagsOutputSchema = z
  .object({})
  .meta({ description: 'Contains the output of AddTags.' })
  .meta({ ref: 'AddTagsOutput' })

export type AddTagsOutput = z.infer<typeof AddTagsOutputSchema>

export const AccessPointNameSchema = z.string().meta({ ref: 'AccessPointName' })

export type AccessPointName = z.infer<typeof AccessPointNameSchema>

export const TagKeySchema = z
  .string()
  .regex(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u)
  .min(1)
  .max(128)
  .meta({ ref: 'TagKey' })

export type TagKey = z.infer<typeof TagKeySchema>

export const TagValueSchema = z
  .string()
  .regex(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u)
  .min(0)
  .max(256)
  .meta({ ref: 'TagValue' })

export type TagValue = z.infer<typeof TagValueSchema>

export const TagSchema = z
  .object({
    Key: z.intersection(TagKeySchema, z.any().meta({ description: 'The key of the tag.' })),
    Value: z
      .intersection(TagValueSchema, z.any().meta({ description: 'The value of the tag.' }))
      .exactOptional(),
  })
  .meta({ description: 'Information about a tag.' })
  .meta({ ref: 'Tag' })

export type Tag = z.infer<typeof TagSchema>

export const AccessPointNotFoundExceptionSchema = z
  .any()
  .meta({ ref: 'AccessPointNotFoundException' })

export type AccessPointNotFoundException = z.infer<typeof AccessPointNotFoundExceptionSchema>

export const TooManyTagsExceptionSchema = z.any().meta({ ref: 'TooManyTagsException' })

export type TooManyTagsException = z.infer<typeof TooManyTagsExceptionSchema>

export const DuplicateTagKeysExceptionSchema = z.any().meta({ ref: 'DuplicateTagKeysException' })

export type DuplicateTagKeysException = z.infer<typeof DuplicateTagKeysExceptionSchema>

export const SecurityGroupIdSchema = z.string().meta({ ref: 'SecurityGroupId' })

export type SecurityGroupId = z.infer<typeof SecurityGroupIdSchema>

export const SecurityGroupsSchema = z.array(SecurityGroupIdSchema).meta({ ref: 'SecurityGroups' })

export type SecurityGroups = z.infer<typeof SecurityGroupsSchema>

export const ApplySecurityGroupsToLoadBalancerOutputSchema = z
  .object({
    SecurityGroups: z
      .intersection(
        SecurityGroupsSchema,
        z
          .any()
          .meta({
            description: 'The IDs of the security groups associated with the load balancer.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Contains the output of ApplySecurityGroupsToLoadBalancer.',
    examples: [{ SecurityGroups: ['sg-fc448899'] }],
  })
  .meta({ ref: 'ApplySecurityGroupsToLoadBalancerOutput' })

export type ApplySecurityGroupsToLoadBalancerOutput = z.infer<
  typeof ApplySecurityGroupsToLoadBalancerOutputSchema
>

export const InvalidConfigurationRequestExceptionSchema = z
  .any()
  .meta({ ref: 'InvalidConfigurationRequestException' })

export type InvalidConfigurationRequestException = z.infer<
  typeof InvalidConfigurationRequestExceptionSchema
>

export const InvalidSecurityGroupExceptionSchema = z
  .any()
  .meta({ ref: 'InvalidSecurityGroupException' })

export type InvalidSecurityGroupException = z.infer<typeof InvalidSecurityGroupExceptionSchema>

export const SubnetIdSchema = z.string().meta({ ref: 'SubnetId' })

export type SubnetId = z.infer<typeof SubnetIdSchema>

export const SubnetsSchema = z.array(SubnetIdSchema).meta({ ref: 'Subnets' })

export type Subnets = z.infer<typeof SubnetsSchema>

export const AttachLoadBalancerToSubnetsOutputSchema = z
  .object({
    Subnets: z
      .intersection(
        SubnetsSchema,
        z.any().meta({ description: 'The IDs of the subnets attached to the load balancer.' }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Contains the output of AttachLoadBalancerToSubnets.',
    examples: [{ Subnets: ['subnet-15aaab61', 'subnet-0ecac448'] }],
  })
  .meta({ ref: 'AttachLoadBalancerToSubnetsOutput' })

export type AttachLoadBalancerToSubnetsOutput = z.infer<
  typeof AttachLoadBalancerToSubnetsOutputSchema
>

export const SubnetNotFoundExceptionSchema = z.any().meta({ ref: 'SubnetNotFoundException' })

export type SubnetNotFoundException = z.infer<typeof SubnetNotFoundExceptionSchema>

export const InvalidSubnetExceptionSchema = z.any().meta({ ref: 'InvalidSubnetException' })

export type InvalidSubnetException = z.infer<typeof InvalidSubnetExceptionSchema>

export const HealthCheckTargetSchema = z.string().meta({ ref: 'HealthCheckTarget' })

export type HealthCheckTarget = z.infer<typeof HealthCheckTargetSchema>

export const HealthCheckIntervalSchema = z
  .int()
  .min(5)
  .max(300)
  .meta({ ref: 'HealthCheckInterval' })

export type HealthCheckInterval = z.infer<typeof HealthCheckIntervalSchema>

export const HealthCheckTimeoutSchema = z.int().min(2).max(60).meta({ ref: 'HealthCheckTimeout' })

export type HealthCheckTimeout = z.infer<typeof HealthCheckTimeoutSchema>

export const UnhealthyThresholdSchema = z.int().min(2).max(10).meta({ ref: 'UnhealthyThreshold' })

export type UnhealthyThreshold = z.infer<typeof UnhealthyThresholdSchema>

export const HealthyThresholdSchema = z.int().min(2).max(10).meta({ ref: 'HealthyThreshold' })

export type HealthyThreshold = z.infer<typeof HealthyThresholdSchema>

export const HealthCheckSchema = z
  .object({
    Target: z.intersection(
      HealthCheckTargetSchema,
      z
        .any()
        .meta({
          description:
            '<p>The instance being checked. The protocol is either TCP, HTTP, HTTPS, or SSL. The range of valid ports is one (1) through 65535.</p> <p>TCP is the default, specified as a TCP: port pair, for example "TCP:5000". In this case, a health check simply attempts to open a TCP connection to the instance on the specified port. Failure to connect within the configured timeout is considered unhealthy.</p> <p>SSL is also specified as SSL: port pair, for example, SSL:5000.</p> <p>For HTTP/HTTPS, you must include a ping path in the string. HTTP is specified as a HTTP:port;/;PathToPing; grouping, for example "HTTP:80/weather/us/wa/seattle". In this case, a HTTP GET request is issued to the instance on the given port and path. Any answer other than "200 OK" within the timeout period is considered unhealthy.</p> <p>The total length of the HTTP ping target must be 1024 16-bit Unicode characters or less.</p>',
        }),
    ),
    Interval: z.intersection(
      HealthCheckIntervalSchema,
      z
        .any()
        .meta({
          description:
            'The approximate interval, in seconds, between health checks of an individual instance.',
        }),
    ),
    Timeout: z.intersection(
      HealthCheckTimeoutSchema,
      z
        .any()
        .meta({
          description:
            '<p>The amount of time, in seconds, during which no response means a failed health check.</p> <p>This value must be less than the <code>Interval</code> value.</p>',
        }),
    ),
    UnhealthyThreshold: z.intersection(
      UnhealthyThresholdSchema,
      z
        .any()
        .meta({
          description:
            'The number of consecutive health check failures required before moving the instance to the <code>Unhealthy</code> state.',
        }),
    ),
    HealthyThreshold: z.intersection(
      HealthyThresholdSchema,
      z
        .any()
        .meta({
          description:
            'The number of consecutive health checks successes required before moving the instance to the <code>Healthy</code> state.',
        }),
    ),
  })
  .meta({ description: 'Information about a health check.' })
  .meta({ ref: 'HealthCheck' })

export type HealthCheck = z.infer<typeof HealthCheckSchema>

export const ConfigureHealthCheckOutputSchema = z
  .object({
    HealthCheck: z
      .intersection(HealthCheckSchema, z.any().meta({ description: 'The updated health check.' }))
      .exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'ConfigureHealthCheckOutput' })

export type ConfigureHealthCheckOutput = z.infer<typeof ConfigureHealthCheckOutputSchema>

export const CreateAppCookieStickinessPolicyOutputSchema = z
  .object({})
  .meta({ description: 'Contains the output for CreateAppCookieStickinessPolicy.' })
  .meta({ ref: 'CreateAppCookieStickinessPolicyOutput' })

export type CreateAppCookieStickinessPolicyOutput = z.infer<
  typeof CreateAppCookieStickinessPolicyOutputSchema
>

export const DuplicatePolicyNameExceptionSchema = z
  .any()
  .meta({ ref: 'DuplicatePolicyNameException' })

export type DuplicatePolicyNameException = z.infer<typeof DuplicatePolicyNameExceptionSchema>

export const TooManyPoliciesExceptionSchema = z.any().meta({ ref: 'TooManyPoliciesException' })

export type TooManyPoliciesException = z.infer<typeof TooManyPoliciesExceptionSchema>

export const CreateLBCookieStickinessPolicyOutputSchema = z
  .object({})
  .meta({ description: 'Contains the output for CreateLBCookieStickinessPolicy.' })
  .meta({ ref: 'CreateLBCookieStickinessPolicyOutput' })

export type CreateLBCookieStickinessPolicyOutput = z.infer<
  typeof CreateLBCookieStickinessPolicyOutputSchema
>

export const DNSNameSchema = z.string().meta({ ref: 'DNSName' })

export type DNSName = z.infer<typeof DNSNameSchema>

export const CreateAccessPointOutputSchema = z
  .object({
    DNSName: z
      .intersection(
        DNSNameSchema,
        z.any().meta({ description: 'The DNS name of the load balancer.' }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Contains the output for CreateLoadBalancer.',
    examples: [{ DNSName: 'internal-my-load-balancer-123456789.us-west-2.elb.amazonaws.com' }],
  })
  .meta({ ref: 'CreateAccessPointOutput' })

export type CreateAccessPointOutput = z.infer<typeof CreateAccessPointOutputSchema>

export const ProtocolSchema = z.string().meta({ ref: 'Protocol' })

export type Protocol = z.infer<typeof ProtocolSchema>

export const AccessPointPortSchema = z.int().meta({ ref: 'AccessPointPort' })

export type AccessPointPort = z.infer<typeof AccessPointPortSchema>

export const InstancePortSchema = z.int().min(1).max(65535).meta({ ref: 'InstancePort' })

export type InstancePort = z.infer<typeof InstancePortSchema>

export const SSLCertificateIdSchema = z.string().meta({ ref: 'SSLCertificateId' })

export type SSLCertificateId = z.infer<typeof SSLCertificateIdSchema>

export const ListenerSchema = z
  .object({
    Protocol: z.intersection(
      ProtocolSchema,
      z
        .any()
        .meta({
          description:
            'The load balancer transport protocol to use for routing: HTTP, HTTPS, TCP, or SSL.',
        }),
    ),
    LoadBalancerPort: z.intersection(
      AccessPointPortSchema,
      z
        .any()
        .meta({
          description:
            'The port on which the load balancer is listening. On EC2-VPC, you can specify any port from the range 1-65535. On EC2-Classic, you can specify any port from the following list: 25, 80, 443, 465, 587, 1024-65535.',
        }),
    ),
    InstanceProtocol: z
      .intersection(
        ProtocolSchema,
        z
          .any()
          .meta({
            description:
              "<p>The protocol to use for routing traffic to instances: HTTP, HTTPS, TCP, or SSL.</p> <p>If the front-end protocol is TCP or SSL, the back-end protocol must be TCP or SSL. If the front-end protocol is HTTP or HTTPS, the back-end protocol must be HTTP or HTTPS.</p> <p>If there is another listener with the same <code>InstancePort</code> whose <code>InstanceProtocol</code> is secure, (HTTPS or SSL), the listener's <code>InstanceProtocol</code> must also be secure.</p> <p>If there is another listener with the same <code>InstancePort</code> whose <code>InstanceProtocol</code> is HTTP or TCP, the listener's <code>InstanceProtocol</code> must be HTTP or TCP.</p>",
          }),
      )
      .exactOptional(),
    InstancePort: z.intersection(
      InstancePortSchema,
      z.any().meta({ description: 'The port on which the instance is listening.' }),
    ),
    SSLCertificateId: z
      .intersection(
        SSLCertificateIdSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the server certificate.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Information about a listener.</p> <p>For information about the protocols and the ports supported by Elastic Load Balancing, see <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/classic/elb-listener-config.html">Listeners for Your Classic Load Balancer</a> in the <i>Classic Load Balancers Guide</i>.</p>',
  })
  .meta({ ref: 'Listener' })

export type Listener = z.infer<typeof ListenerSchema>

export const AvailabilityZoneSchema = z.string().meta({ ref: 'AvailabilityZone' })

export type AvailabilityZone = z.infer<typeof AvailabilityZoneSchema>

export const DuplicateAccessPointNameExceptionSchema = z
  .any()
  .meta({ ref: 'DuplicateAccessPointNameException' })

export type DuplicateAccessPointNameException = z.infer<
  typeof DuplicateAccessPointNameExceptionSchema
>

export const TooManyAccessPointsExceptionSchema = z
  .any()
  .meta({ ref: 'TooManyAccessPointsException' })

export type TooManyAccessPointsException = z.infer<typeof TooManyAccessPointsExceptionSchema>

export const CertificateNotFoundExceptionSchema = z
  .any()
  .meta({ ref: 'CertificateNotFoundException' })

export type CertificateNotFoundException = z.infer<typeof CertificateNotFoundExceptionSchema>

export const InvalidSchemeExceptionSchema = z.any().meta({ ref: 'InvalidSchemeException' })

export type InvalidSchemeException = z.infer<typeof InvalidSchemeExceptionSchema>

export const UnsupportedProtocolExceptionSchema = z
  .any()
  .meta({ ref: 'UnsupportedProtocolException' })

export type UnsupportedProtocolException = z.infer<typeof UnsupportedProtocolExceptionSchema>

export const OperationNotPermittedExceptionSchema = z
  .any()
  .meta({ ref: 'OperationNotPermittedException' })

export type OperationNotPermittedException = z.infer<typeof OperationNotPermittedExceptionSchema>

export const CreateLoadBalancerListenerOutputSchema = z
  .object({})
  .meta({ description: 'Contains the parameters for CreateLoadBalancerListener.' })
  .meta({ ref: 'CreateLoadBalancerListenerOutput' })

export type CreateLoadBalancerListenerOutput = z.infer<
  typeof CreateLoadBalancerListenerOutputSchema
>

export const DuplicateListenerExceptionSchema = z.any().meta({ ref: 'DuplicateListenerException' })

export type DuplicateListenerException = z.infer<typeof DuplicateListenerExceptionSchema>

export const CreateLoadBalancerPolicyOutputSchema = z
  .object({})
  .meta({ description: 'Contains the output of CreateLoadBalancerPolicy.' })
  .meta({ ref: 'CreateLoadBalancerPolicyOutput' })

export type CreateLoadBalancerPolicyOutput = z.infer<typeof CreateLoadBalancerPolicyOutputSchema>

export const AttributeNameSchema = z.string().meta({ ref: 'AttributeName' })

export type AttributeName = z.infer<typeof AttributeNameSchema>

export const AttributeValueSchema = z.string().meta({ ref: 'AttributeValue' })

export type AttributeValue = z.infer<typeof AttributeValueSchema>

export const PolicyAttributeSchema = z
  .object({
    AttributeName: z
      .intersection(
        AttributeNameSchema,
        z.any().meta({ description: 'The name of the attribute.' }),
      )
      .exactOptional(),
    AttributeValue: z
      .intersection(
        AttributeValueSchema,
        z.any().meta({ description: 'The value of the attribute.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about a policy attribute.' })
  .meta({ ref: 'PolicyAttribute' })

export type PolicyAttribute = z.infer<typeof PolicyAttributeSchema>

export const PolicyTypeNotFoundExceptionSchema = z
  .any()
  .meta({ ref: 'PolicyTypeNotFoundException' })

export type PolicyTypeNotFoundException = z.infer<typeof PolicyTypeNotFoundExceptionSchema>

export const DeleteAccessPointOutputSchema = z
  .object({})
  .meta({ description: 'Contains the output of DeleteLoadBalancer.' })
  .meta({ ref: 'DeleteAccessPointOutput' })

export type DeleteAccessPointOutput = z.infer<typeof DeleteAccessPointOutputSchema>

export const DeleteLoadBalancerListenerOutputSchema = z
  .object({})
  .meta({ description: 'Contains the output of DeleteLoadBalancerListeners.' })
  .meta({ ref: 'DeleteLoadBalancerListenerOutput' })

export type DeleteLoadBalancerListenerOutput = z.infer<
  typeof DeleteLoadBalancerListenerOutputSchema
>

export const DeleteLoadBalancerPolicyOutputSchema = z
  .object({})
  .meta({ description: 'Contains the output of DeleteLoadBalancerPolicy.' })
  .meta({ ref: 'DeleteLoadBalancerPolicyOutput' })

export type DeleteLoadBalancerPolicyOutput = z.infer<typeof DeleteLoadBalancerPolicyOutputSchema>

export const InstanceIdSchema = z.string().meta({ ref: 'InstanceId' })

export type InstanceId = z.infer<typeof InstanceIdSchema>

export const InstanceSchema = z
  .object({
    InstanceId: z
      .intersection(InstanceIdSchema, z.any().meta({ description: 'The instance ID.' }))
      .exactOptional(),
  })
  .meta({ description: 'The ID of an EC2 instance.' })
  .meta({ ref: 'Instance' })

export type Instance = z.infer<typeof InstanceSchema>

export const InstancesSchema = z.array(InstanceSchema).meta({ ref: 'Instances' })

export type Instances = z.infer<typeof InstancesSchema>

export const DeregisterEndPointsOutputSchema = z
  .object({
    Instances: z
      .intersection(
        InstancesSchema,
        z.any().meta({ description: 'The remaining instances registered with the load balancer.' }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Contains the output of DeregisterInstancesFromLoadBalancer.',
    examples: [{ Instances: [{ InstanceId: 'i-207d9717' }, { InstanceId: 'i-afefb49b' }] }],
  })
  .meta({ ref: 'DeregisterEndPointsOutput' })

export type DeregisterEndPointsOutput = z.infer<typeof DeregisterEndPointsOutputSchema>

export const InvalidEndPointExceptionSchema = z.any().meta({ ref: 'InvalidEndPointException' })

export type InvalidEndPointException = z.infer<typeof InvalidEndPointExceptionSchema>

export const NameSchema = z.string().meta({ ref: 'Name' })

export type Name = z.infer<typeof NameSchema>

export const MaxSchema = z.string().meta({ ref: 'Max' })

export type Max = z.infer<typeof MaxSchema>

export const LimitSchema = z
  .object({
    Name: z
      .intersection(
        NameSchema,
        z
          .any()
          .meta({
            description:
              '<p>The name of the limit. The possible values are:</p> <ul> <li> <p>classic-listeners</p> </li> <li> <p>classic-load-balancers</p> </li> <li> <p>classic-registered-instances</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    Max: z
      .intersection(MaxSchema, z.any().meta({ description: 'The maximum value of the limit.' }))
      .exactOptional(),
  })
  .meta({
    description: 'Information about an Elastic Load Balancing resource limit for your AWS account.',
  })
  .meta({ ref: 'Limit' })

export type Limit = z.infer<typeof LimitSchema>

export const LimitsSchema = z.array(LimitSchema).meta({ ref: 'Limits' })

export type Limits = z.infer<typeof LimitsSchema>

export const MarkerSchema = z.string().meta({ ref: 'Marker' })

export type Marker = z.infer<typeof MarkerSchema>

export const DescribeAccountLimitsOutputSchema = z
  .object({
    Limits: z
      .intersection(LimitsSchema, z.any().meta({ description: 'Information about the limits.' }))
      .exactOptional(),
    NextMarker: z
      .intersection(
        MarkerSchema,
        z
          .any()
          .meta({
            description:
              'The marker to use when requesting the next set of results. If there are no additional results, the string is empty.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'DescribeAccountLimitsOutput' })

export type DescribeAccountLimitsOutput = z.infer<typeof DescribeAccountLimitsOutputSchema>

export const StateSchema = z.string().meta({ ref: 'State' })

export type State = z.infer<typeof StateSchema>

export const ReasonCodeSchema = z.string().meta({ ref: 'ReasonCode' })

export type ReasonCode = z.infer<typeof ReasonCodeSchema>

export const DescriptionSchema = z.string().meta({ ref: 'Description' })

export type Description = z.infer<typeof DescriptionSchema>

export const InstanceStateSchema = z
  .object({
    InstanceId: z
      .intersection(InstanceIdSchema, z.any().meta({ description: 'The ID of the instance.' }))
      .exactOptional(),
    State: z
      .intersection(
        StateSchema,
        z
          .any()
          .meta({
            description:
              '<p>The current state of the instance.</p> <p>Valid values: <code>InService</code> | <code>OutOfService</code> | <code>Unknown</code> </p>',
          }),
      )
      .exactOptional(),
    ReasonCode: z
      .intersection(
        ReasonCodeSchema,
        z
          .any()
          .meta({
            description:
              '<p>Information about the cause of <code>OutOfService</code> instances. Specifically, whether the cause is Elastic Load Balancing or the instance.</p> <p>Valid values: <code>ELB</code> | <code>Instance</code> | <code>N/A</code> </p>',
          }),
      )
      .exactOptional(),
    Description: z
      .intersection(
        DescriptionSchema,
        z
          .any()
          .meta({
            description:
              '<p>A description of the instance state. This string can contain one or more of the following messages.</p> <ul> <li> <p> <code>N/A</code> </p> </li> <li> <p> <code>A transient error occurred. Please try again later.</code> </p> </li> <li> <p> <code>Instance has failed at least the UnhealthyThreshold number of health checks consecutively.</code> </p> </li> <li> <p> <code>Instance has not passed the configured HealthyThreshold number of health checks consecutively.</code> </p> </li> <li> <p> <code>Instance registration is still in progress.</code> </p> </li> <li> <p> <code>Instance is in the EC2 Availability Zone for which LoadBalancer is not configured to route traffic to.</code> </p> </li> <li> <p> <code>Instance is not currently registered with the LoadBalancer.</code> </p> </li> <li> <p> <code>Instance deregistration currently in progress.</code> </p> </li> <li> <p> <code>Disable Availability Zone is currently in progress.</code> </p> </li> <li> <p> <code>Instance is in pending state.</code> </p> </li> <li> <p> <code>Instance is in stopped state.</code> </p> </li> <li> <p> <code>Instance is in terminated state.</code> </p> </li> </ul>',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about the state of an EC2 instance.' })
  .meta({ ref: 'InstanceState' })

export type InstanceState = z.infer<typeof InstanceStateSchema>

export const InstanceStatesSchema = z.array(InstanceStateSchema).meta({ ref: 'InstanceStates' })

export type InstanceStates = z.infer<typeof InstanceStatesSchema>

export const DescribeEndPointStateOutputSchema = z
  .object({
    InstanceStates: z
      .intersection(
        InstanceStatesSchema,
        z.any().meta({ description: 'Information about the health of the instances.' }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Contains the output for DescribeInstanceHealth.',
    examples: [
      {
        InstanceStates: [
          { Description: 'N/A', InstanceId: 'i-207d9717', ReasonCode: 'N/A', State: 'InService' },
          { Description: 'N/A', InstanceId: 'i-afefb49b', ReasonCode: 'N/A', State: 'InService' },
        ],
      },
    ],
  })
  .meta({ ref: 'DescribeEndPointStateOutput' })

export type DescribeEndPointStateOutput = z.infer<typeof DescribeEndPointStateOutputSchema>

export const CrossZoneLoadBalancingEnabledSchema = z
  .boolean()
  .meta({ ref: 'CrossZoneLoadBalancingEnabled' })

export type CrossZoneLoadBalancingEnabled = z.infer<typeof CrossZoneLoadBalancingEnabledSchema>

export const CrossZoneLoadBalancingSchema = z
  .object({
    Enabled: z.intersection(
      CrossZoneLoadBalancingEnabledSchema,
      z
        .any()
        .meta({
          description:
            'Specifies whether cross-zone load balancing is enabled for the load balancer.',
        }),
    ),
  })
  .meta({ description: 'Information about the <code>CrossZoneLoadBalancing</code> attribute.' })
  .meta({ ref: 'CrossZoneLoadBalancing' })

export type CrossZoneLoadBalancing = z.infer<typeof CrossZoneLoadBalancingSchema>

export const AccessLogEnabledSchema = z.boolean().meta({ ref: 'AccessLogEnabled' })

export type AccessLogEnabled = z.infer<typeof AccessLogEnabledSchema>

export const S3BucketNameSchema = z.string().meta({ ref: 'S3BucketName' })

export type S3BucketName = z.infer<typeof S3BucketNameSchema>

export const AccessLogIntervalSchema = z.int().meta({ ref: 'AccessLogInterval' })

export type AccessLogInterval = z.infer<typeof AccessLogIntervalSchema>

export const AccessLogPrefixSchema = z.string().meta({ ref: 'AccessLogPrefix' })

export type AccessLogPrefix = z.infer<typeof AccessLogPrefixSchema>

export const AccessLogSchema = z
  .object({
    Enabled: z.intersection(
      AccessLogEnabledSchema,
      z
        .any()
        .meta({ description: 'Specifies whether access logs are enabled for the load balancer.' }),
    ),
    S3BucketName: z
      .intersection(
        S3BucketNameSchema,
        z
          .any()
          .meta({
            description: 'The name of the Amazon S3 bucket where the access logs are stored.',
          }),
      )
      .exactOptional(),
    EmitInterval: z
      .intersection(
        AccessLogIntervalSchema,
        z
          .any()
          .meta({
            description:
              '<p>The interval for publishing the access logs. You can specify an interval of either 5 minutes or 60 minutes.</p> <p>Default: 60 minutes</p>',
          }),
      )
      .exactOptional(),
    S3BucketPrefix: z
      .intersection(
        AccessLogPrefixSchema,
        z
          .any()
          .meta({
            description:
              'The logical hierarchy you created for your Amazon S3 bucket, for example <code>my-bucket-prefix/prod</code>. If the prefix is not provided, the log is placed at the root level of the bucket.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about the <code>AccessLog</code> attribute.' })
  .meta({ ref: 'AccessLog' })

export type AccessLog = z.infer<typeof AccessLogSchema>

export const ConnectionDrainingEnabledSchema = z
  .boolean()
  .meta({ ref: 'ConnectionDrainingEnabled' })

export type ConnectionDrainingEnabled = z.infer<typeof ConnectionDrainingEnabledSchema>

export const ConnectionDrainingTimeoutSchema = z.int().meta({ ref: 'ConnectionDrainingTimeout' })

export type ConnectionDrainingTimeout = z.infer<typeof ConnectionDrainingTimeoutSchema>

export const ConnectionDrainingSchema = z
  .object({
    Enabled: z.intersection(
      ConnectionDrainingEnabledSchema,
      z
        .any()
        .meta({
          description: 'Specifies whether connection draining is enabled for the load balancer.',
        }),
    ),
    Timeout: z
      .intersection(
        ConnectionDrainingTimeoutSchema,
        z
          .any()
          .meta({
            description:
              'The maximum time, in seconds, to keep the existing connections open before deregistering the instances.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about the <code>ConnectionDraining</code> attribute.' })
  .meta({ ref: 'ConnectionDraining' })

export type ConnectionDraining = z.infer<typeof ConnectionDrainingSchema>

export const IdleTimeoutSchema = z.int().min(1).max(3600).meta({ ref: 'IdleTimeout' })

export type IdleTimeout = z.infer<typeof IdleTimeoutSchema>

export const ConnectionSettingsSchema = z
  .object({
    IdleTimeout: z.intersection(
      IdleTimeoutSchema,
      z
        .any()
        .meta({
          description:
            'The time, in seconds, that the connection is allowed to be idle (no data has been sent over the connection) before it is closed by the load balancer.',
        }),
    ),
  })
  .meta({ description: 'Information about the <code>ConnectionSettings</code> attribute.' })
  .meta({ ref: 'ConnectionSettings' })

export type ConnectionSettings = z.infer<typeof ConnectionSettingsSchema>

export const AdditionalAttributeKeySchema = z
  .string()
  .regex(/^[a-zA-Z0-9.]+$/)
  .max(256)
  .meta({ ref: 'AdditionalAttributeKey' })

export type AdditionalAttributeKey = z.infer<typeof AdditionalAttributeKeySchema>

export const AdditionalAttributeValueSchema = z
  .string()
  .regex(/^[a-zA-Z0-9.]+$/)
  .max(256)
  .meta({ ref: 'AdditionalAttributeValue' })

export type AdditionalAttributeValue = z.infer<typeof AdditionalAttributeValueSchema>

export const AdditionalAttributeSchema = z
  .object({
    Key: z
      .intersection(
        AdditionalAttributeKeySchema,
        z
          .any()
          .meta({
            description:
              '<p>The name of the attribute.</p> <p>The following attribute is supported.</p> <ul> <li> <p> <code>elb.http.desyncmitigationmode</code> - Determines how the load balancer handles requests that might pose a security risk to your application. The possible values are <code>monitor</code>, <code>defensive</code>, and <code>strictest</code>. The default is <code>defensive</code>.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    Value: z
      .intersection(
        AdditionalAttributeValueSchema,
        z.any().meta({ description: 'This value of the attribute.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about additional load balancer attributes.' })
  .meta({ ref: 'AdditionalAttribute' })

export type AdditionalAttribute = z.infer<typeof AdditionalAttributeSchema>

export const AdditionalAttributesSchema = z
  .array(AdditionalAttributeSchema)
  .max(10)
  .meta({ ref: 'AdditionalAttributes' })

export type AdditionalAttributes = z.infer<typeof AdditionalAttributesSchema>

export const LoadBalancerAttributesSchema = z
  .object({
    CrossZoneLoadBalancing: z
      .intersection(
        CrossZoneLoadBalancingSchema,
        z
          .any()
          .meta({
            description:
              '<p>If enabled, the load balancer routes the request traffic evenly across all instances regardless of the Availability Zones.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/classic/enable-disable-crosszone-lb.html">Configure Cross-Zone Load Balancing</a> in the <i>Classic Load Balancers Guide</i>.</p>',
          }),
      )
      .exactOptional(),
    AccessLog: z
      .intersection(
        AccessLogSchema,
        z
          .any()
          .meta({
            description:
              '<p>If enabled, the load balancer captures detailed information of all requests and delivers the information to the Amazon S3 bucket that you specify.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/classic/enable-access-logs.html">Enable Access Logs</a> in the <i>Classic Load Balancers Guide</i>.</p>',
          }),
      )
      .exactOptional(),
    ConnectionDraining: z
      .intersection(
        ConnectionDrainingSchema,
        z
          .any()
          .meta({
            description:
              '<p>If enabled, the load balancer allows existing requests to complete before the load balancer shifts traffic away from a deregistered or unhealthy instance.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/classic/config-conn-drain.html">Configure Connection Draining</a> in the <i>Classic Load Balancers Guide</i>.</p>',
          }),
      )
      .exactOptional(),
    ConnectionSettings: z
      .intersection(
        ConnectionSettingsSchema,
        z
          .any()
          .meta({
            description:
              '<p>If enabled, the load balancer allows the connections to remain idle (no data is sent over the connection) for the specified duration.</p> <p>By default, Elastic Load Balancing maintains a 60-second idle connection timeout for both front-end and back-end connections of your load balancer. For more information, see <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/classic/config-idle-timeout.html">Configure Idle Connection Timeout</a> in the <i>Classic Load Balancers Guide</i>.</p>',
          }),
      )
      .exactOptional(),
    AdditionalAttributes: z
      .intersection(
        AdditionalAttributesSchema,
        z.any().meta({ description: 'Any additional attributes.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The attributes for a load balancer.' })
  .meta({ ref: 'LoadBalancerAttributes' })

export type LoadBalancerAttributes = z.infer<typeof LoadBalancerAttributesSchema>

export const DescribeLoadBalancerAttributesOutputSchema = z
  .object({
    LoadBalancerAttributes: z
      .intersection(
        LoadBalancerAttributesSchema,
        z.any().meta({ description: 'Information about the load balancer attributes.' }),
      )
      .exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'DescribeLoadBalancerAttributesOutput' })

export type DescribeLoadBalancerAttributesOutput = z.infer<
  typeof DescribeLoadBalancerAttributesOutputSchema
>

export const LoadBalancerAttributeNotFoundExceptionSchema = z
  .any()
  .meta({ ref: 'LoadBalancerAttributeNotFoundException' })

export type LoadBalancerAttributeNotFoundException = z.infer<
  typeof LoadBalancerAttributeNotFoundExceptionSchema
>

export const PolicyNameSchema = z.string().meta({ ref: 'PolicyName' })

export type PolicyName = z.infer<typeof PolicyNameSchema>

export const PolicyTypeNameSchema = z.string().meta({ ref: 'PolicyTypeName' })

export type PolicyTypeName = z.infer<typeof PolicyTypeNameSchema>

export const PolicyAttributeDescriptionSchema = z
  .object({
    AttributeName: z
      .intersection(
        AttributeNameSchema,
        z.any().meta({ description: 'The name of the attribute.' }),
      )
      .exactOptional(),
    AttributeValue: z
      .intersection(
        AttributeValueSchema,
        z.any().meta({ description: 'The value of the attribute.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about a policy attribute.' })
  .meta({ ref: 'PolicyAttributeDescription' })

export type PolicyAttributeDescription = z.infer<typeof PolicyAttributeDescriptionSchema>

export const PolicyAttributeDescriptionsSchema = z
  .array(PolicyAttributeDescriptionSchema)
  .meta({ ref: 'PolicyAttributeDescriptions' })

export type PolicyAttributeDescriptions = z.infer<typeof PolicyAttributeDescriptionsSchema>

export const PolicyDescriptionSchema = z
  .object({
    PolicyName: z
      .intersection(PolicyNameSchema, z.any().meta({ description: 'The name of the policy.' }))
      .exactOptional(),
    PolicyTypeName: z
      .intersection(
        PolicyTypeNameSchema,
        z.any().meta({ description: 'The name of the policy type.' }),
      )
      .exactOptional(),
    PolicyAttributeDescriptions: z
      .intersection(
        PolicyAttributeDescriptionsSchema,
        z.any().meta({ description: 'The policy attributes.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about a policy.' })
  .meta({ ref: 'PolicyDescription' })

export type PolicyDescription = z.infer<typeof PolicyDescriptionSchema>

export const PolicyDescriptionsSchema = z
  .array(PolicyDescriptionSchema)
  .meta({ ref: 'PolicyDescriptions' })

export type PolicyDescriptions = z.infer<typeof PolicyDescriptionsSchema>

export const DescribeLoadBalancerPoliciesOutputSchema = z
  .object({
    PolicyDescriptions: z
      .intersection(
        PolicyDescriptionsSchema,
        z.any().meta({ description: 'Information about the policies.' }),
      )
      .exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'DescribeLoadBalancerPoliciesOutput' })

export type DescribeLoadBalancerPoliciesOutput = z.infer<
  typeof DescribeLoadBalancerPoliciesOutputSchema
>

export const PolicyNotFoundExceptionSchema = z.any().meta({ ref: 'PolicyNotFoundException' })

export type PolicyNotFoundException = z.infer<typeof PolicyNotFoundExceptionSchema>

export const AttributeTypeSchema = z.string().meta({ ref: 'AttributeType' })

export type AttributeType = z.infer<typeof AttributeTypeSchema>

export const DefaultValueSchema = z.string().meta({ ref: 'DefaultValue' })

export type DefaultValue = z.infer<typeof DefaultValueSchema>

export const CardinalitySchema = z.string().meta({ ref: 'Cardinality' })

export type Cardinality = z.infer<typeof CardinalitySchema>

export const PolicyAttributeTypeDescriptionSchema = z
  .object({
    AttributeName: z
      .intersection(
        AttributeNameSchema,
        z.any().meta({ description: 'The name of the attribute.' }),
      )
      .exactOptional(),
    AttributeType: z
      .intersection(
        AttributeTypeSchema,
        z
          .any()
          .meta({
            description:
              'The type of the attribute. For example, <code>Boolean</code> or <code>Integer</code>.',
          }),
      )
      .exactOptional(),
    Description: z
      .intersection(
        DescriptionSchema,
        z.any().meta({ description: 'A description of the attribute.' }),
      )
      .exactOptional(),
    DefaultValue: z
      .intersection(
        DefaultValueSchema,
        z.any().meta({ description: 'The default value of the attribute, if applicable.' }),
      )
      .exactOptional(),
    Cardinality: z
      .intersection(
        CardinalitySchema,
        z
          .any()
          .meta({
            description:
              '<p>The cardinality of the attribute.</p> <p>Valid values:</p> <ul> <li> <p>ONE(1) : Single value required</p> </li> <li> <p>ZERO_OR_ONE(0..1) : Up to one value is allowed</p> </li> <li> <p>ZERO_OR_MORE(0..*) : Optional. Multiple values are allowed</p> </li> <li> <p>ONE_OR_MORE(1..*0) : Required. Multiple values are allowed</p> </li> </ul>',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about a policy attribute type.' })
  .meta({ ref: 'PolicyAttributeTypeDescription' })

export type PolicyAttributeTypeDescription = z.infer<typeof PolicyAttributeTypeDescriptionSchema>

export const PolicyAttributeTypeDescriptionsSchema = z
  .array(PolicyAttributeTypeDescriptionSchema)
  .meta({ ref: 'PolicyAttributeTypeDescriptions' })

export type PolicyAttributeTypeDescriptions = z.infer<typeof PolicyAttributeTypeDescriptionsSchema>

export const PolicyTypeDescriptionSchema = z
  .object({
    PolicyTypeName: z
      .intersection(
        PolicyTypeNameSchema,
        z.any().meta({ description: 'The name of the policy type.' }),
      )
      .exactOptional(),
    Description: z
      .intersection(
        DescriptionSchema,
        z.any().meta({ description: 'A description of the policy type.' }),
      )
      .exactOptional(),
    PolicyAttributeTypeDescriptions: z
      .intersection(
        PolicyAttributeTypeDescriptionsSchema,
        z
          .any()
          .meta({
            description:
              'The description of the policy attributes associated with the policies defined by Elastic Load Balancing.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about a policy type.' })
  .meta({ ref: 'PolicyTypeDescription' })

export type PolicyTypeDescription = z.infer<typeof PolicyTypeDescriptionSchema>

export const PolicyTypeDescriptionsSchema = z
  .array(PolicyTypeDescriptionSchema)
  .meta({ ref: 'PolicyTypeDescriptions' })

export type PolicyTypeDescriptions = z.infer<typeof PolicyTypeDescriptionsSchema>

export const DescribeLoadBalancerPolicyTypesOutputSchema = z
  .object({
    PolicyTypeDescriptions: z
      .intersection(
        PolicyTypeDescriptionsSchema,
        z.any().meta({ description: 'Information about the policy types.' }),
      )
      .exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'DescribeLoadBalancerPolicyTypesOutput' })

export type DescribeLoadBalancerPolicyTypesOutput = z.infer<
  typeof DescribeLoadBalancerPolicyTypesOutputSchema
>

export const PolicyNamesSchema = z.array(PolicyNameSchema).meta({ ref: 'PolicyNames' })

export type PolicyNames = z.infer<typeof PolicyNamesSchema>

export const ListenerDescriptionSchema = z
  .object({
    Listener: z
      .intersection(ListenerSchema, z.any().meta({ description: 'The listener.' }))
      .exactOptional(),
    PolicyNames: z
      .intersection(
        PolicyNamesSchema,
        z
          .any()
          .meta({
            description: 'The policies. If there are no policies enabled, the list is empty.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The policies enabled for a listener.' })
  .meta({ ref: 'ListenerDescription' })

export type ListenerDescription = z.infer<typeof ListenerDescriptionSchema>

export const ListenerDescriptionsSchema = z
  .array(ListenerDescriptionSchema)
  .meta({ ref: 'ListenerDescriptions' })

export type ListenerDescriptions = z.infer<typeof ListenerDescriptionsSchema>

export const CookieNameSchema = z.string().meta({ ref: 'CookieName' })

export type CookieName = z.infer<typeof CookieNameSchema>

export const AppCookieStickinessPolicySchema = z
  .object({
    PolicyName: z
      .intersection(
        PolicyNameSchema,
        z
          .any()
          .meta({
            description:
              'The mnemonic name for the policy being created. The name must be unique within a set of policies for this load balancer.',
          }),
      )
      .exactOptional(),
    CookieName: z
      .intersection(
        CookieNameSchema,
        z.any().meta({ description: 'The name of the application cookie used for stickiness.' }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Information about a policy for application-controlled session stickiness.',
  })
  .meta({ ref: 'AppCookieStickinessPolicy' })

export type AppCookieStickinessPolicy = z.infer<typeof AppCookieStickinessPolicySchema>

export const AppCookieStickinessPoliciesSchema = z
  .array(AppCookieStickinessPolicySchema)
  .meta({ ref: 'AppCookieStickinessPolicies' })

export type AppCookieStickinessPolicies = z.infer<typeof AppCookieStickinessPoliciesSchema>

export const CookieExpirationPeriodSchema = z.int().meta({ ref: 'CookieExpirationPeriod' })

export type CookieExpirationPeriod = z.infer<typeof CookieExpirationPeriodSchema>

export const LBCookieStickinessPolicySchema = z
  .object({
    PolicyName: z
      .intersection(
        PolicyNameSchema,
        z
          .any()
          .meta({
            description:
              'The name of the policy. This name must be unique within the set of policies for this load balancer.',
          }),
      )
      .exactOptional(),
    CookieExpirationPeriod: z
      .intersection(
        CookieExpirationPeriodSchema,
        z
          .any()
          .meta({
            description:
              'The time period, in seconds, after which the cookie should be considered stale. If this parameter is not specified, the stickiness session lasts for the duration of the browser session.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about a policy for duration-based session stickiness.' })
  .meta({ ref: 'LBCookieStickinessPolicy' })

export type LBCookieStickinessPolicy = z.infer<typeof LBCookieStickinessPolicySchema>

export const LBCookieStickinessPoliciesSchema = z
  .array(LBCookieStickinessPolicySchema)
  .meta({ ref: 'LBCookieStickinessPolicies' })

export type LBCookieStickinessPolicies = z.infer<typeof LBCookieStickinessPoliciesSchema>

export const PoliciesSchema = z
  .object({
    AppCookieStickinessPolicies: z
      .intersection(
        AppCookieStickinessPoliciesSchema,
        z
          .any()
          .meta({
            description:
              'The stickiness policies created using <a>CreateAppCookieStickinessPolicy</a>.',
          }),
      )
      .exactOptional(),
    LBCookieStickinessPolicies: z
      .intersection(
        LBCookieStickinessPoliciesSchema,
        z
          .any()
          .meta({
            description:
              'The stickiness policies created using <a>CreateLBCookieStickinessPolicy</a>.',
          }),
      )
      .exactOptional(),
    OtherPolicies: z
      .intersection(
        PolicyNamesSchema,
        z.any().meta({ description: 'The policies other than the stickiness policies.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The policies for a load balancer.' })
  .meta({ ref: 'Policies' })

export type Policies = z.infer<typeof PoliciesSchema>

export const BackendServerDescriptionSchema = z
  .object({
    InstancePort: z
      .intersection(
        InstancePortSchema,
        z.any().meta({ description: 'The port on which the EC2 instance is listening.' }),
      )
      .exactOptional(),
    PolicyNames: z
      .intersection(
        PolicyNamesSchema,
        z.any().meta({ description: 'The names of the policies enabled for the EC2 instance.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about the configuration of an EC2 instance.' })
  .meta({ ref: 'BackendServerDescription' })

export type BackendServerDescription = z.infer<typeof BackendServerDescriptionSchema>

export const BackendServerDescriptionsSchema = z
  .array(BackendServerDescriptionSchema)
  .meta({ ref: 'BackendServerDescriptions' })

export type BackendServerDescriptions = z.infer<typeof BackendServerDescriptionsSchema>

export const AvailabilityZonesSchema = z
  .array(AvailabilityZoneSchema)
  .meta({ ref: 'AvailabilityZones' })

export type AvailabilityZones = z.infer<typeof AvailabilityZonesSchema>

export const VPCIdSchema = z.string().meta({ ref: 'VPCId' })

export type VPCId = z.infer<typeof VPCIdSchema>

export const SecurityGroupOwnerAliasSchema = z.string().meta({ ref: 'SecurityGroupOwnerAlias' })

export type SecurityGroupOwnerAlias = z.infer<typeof SecurityGroupOwnerAliasSchema>

export const SecurityGroupNameSchema = z.string().meta({ ref: 'SecurityGroupName' })

export type SecurityGroupName = z.infer<typeof SecurityGroupNameSchema>

export const SourceSecurityGroupSchema = z
  .object({
    OwnerAlias: z
      .intersection(
        SecurityGroupOwnerAliasSchema,
        z.any().meta({ description: 'The owner of the security group.' }),
      )
      .exactOptional(),
    GroupName: z
      .intersection(
        SecurityGroupNameSchema,
        z.any().meta({ description: 'The name of the security group.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about a source security group.' })
  .meta({ ref: 'SourceSecurityGroup' })

export type SourceSecurityGroup = z.infer<typeof SourceSecurityGroupSchema>

export const CreatedTimeSchema = z.iso.datetime({ offset: true }).meta({ ref: 'CreatedTime' })

export type CreatedTime = z.infer<typeof CreatedTimeSchema>

export const LoadBalancerSchemeSchema = z.string().meta({ ref: 'LoadBalancerScheme' })

export type LoadBalancerScheme = z.infer<typeof LoadBalancerSchemeSchema>

export const LoadBalancerDescriptionSchema = z
  .object({
    LoadBalancerName: z
      .intersection(
        AccessPointNameSchema,
        z.any().meta({ description: 'The name of the load balancer.' }),
      )
      .exactOptional(),
    DNSName: z
      .intersection(
        DNSNameSchema,
        z.any().meta({ description: 'The DNS name of the load balancer.' }),
      )
      .exactOptional(),
    CanonicalHostedZoneName: z
      .intersection(
        DNSNameSchema,
        z
          .any()
          .meta({
            description:
              '<p>The DNS name of the load balancer.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/classic/using-domain-names-with-elb.html">Configure a Custom Domain Name</a> in the <i>Classic Load Balancers Guide</i>.</p>',
          }),
      )
      .exactOptional(),
    CanonicalHostedZoneNameID: z
      .intersection(
        DNSNameSchema,
        z
          .any()
          .meta({
            description: 'The ID of the Amazon Route 53 hosted zone for the load balancer.',
          }),
      )
      .exactOptional(),
    ListenerDescriptions: z
      .intersection(
        ListenerDescriptionsSchema,
        z.any().meta({ description: 'The listeners for the load balancer.' }),
      )
      .exactOptional(),
    Policies: z
      .intersection(
        PoliciesSchema,
        z.any().meta({ description: 'The policies defined for the load balancer.' }),
      )
      .exactOptional(),
    BackendServerDescriptions: z
      .intersection(
        BackendServerDescriptionsSchema,
        z.any().meta({ description: 'Information about your EC2 instances.' }),
      )
      .exactOptional(),
    AvailabilityZones: z
      .intersection(
        AvailabilityZonesSchema,
        z.any().meta({ description: 'The Availability Zones for the load balancer.' }),
      )
      .exactOptional(),
    Subnets: z
      .intersection(
        SubnetsSchema,
        z.any().meta({ description: 'The IDs of the subnets for the load balancer.' }),
      )
      .exactOptional(),
    VPCId: z
      .intersection(
        VPCIdSchema,
        z.any().meta({ description: 'The ID of the VPC for the load balancer.' }),
      )
      .exactOptional(),
    Instances: z
      .intersection(
        InstancesSchema,
        z.any().meta({ description: 'The IDs of the instances for the load balancer.' }),
      )
      .exactOptional(),
    HealthCheck: z
      .intersection(
        HealthCheckSchema,
        z
          .any()
          .meta({
            description: 'Information about the health checks conducted on the load balancer.',
          }),
      )
      .exactOptional(),
    SourceSecurityGroup: z
      .intersection(
        SourceSecurityGroupSchema,
        z
          .any()
          .meta({
            description:
              'The security group for the load balancer, which you can use as part of your inbound rules for your registered instances. To only allow traffic from load balancers, add a security group rule that specifies this source security group as the inbound source.',
          }),
      )
      .exactOptional(),
    SecurityGroups: z
      .intersection(
        SecurityGroupsSchema,
        z
          .any()
          .meta({
            description:
              'The security groups for the load balancer. Valid only for load balancers in a VPC.',
          }),
      )
      .exactOptional(),
    CreatedTime: z
      .intersection(
        CreatedTimeSchema,
        z.any().meta({ description: 'The date and time the load balancer was created.' }),
      )
      .exactOptional(),
    Scheme: z
      .intersection(
        LoadBalancerSchemeSchema,
        z
          .any()
          .meta({
            description:
              '<p>The type of load balancer. Valid only for load balancers in a VPC.</p> <p>If <code>Scheme</code> is <code>internet-facing</code>, the load balancer has a public DNS name that resolves to a public IP address.</p> <p>If <code>Scheme</code> is <code>internal</code>, the load balancer has a public DNS name that resolves to a private IP address.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about a load balancer.' })
  .meta({ ref: 'LoadBalancerDescription' })

export type LoadBalancerDescription = z.infer<typeof LoadBalancerDescriptionSchema>

export const LoadBalancerDescriptionsSchema = z
  .array(LoadBalancerDescriptionSchema)
  .meta({ ref: 'LoadBalancerDescriptions' })

export type LoadBalancerDescriptions = z.infer<typeof LoadBalancerDescriptionsSchema>

export const DescribeAccessPointsOutputSchema = z
  .object({
    LoadBalancerDescriptions: z
      .intersection(
        LoadBalancerDescriptionsSchema,
        z.any().meta({ description: 'Information about the load balancers.' }),
      )
      .exactOptional(),
    NextMarker: z
      .intersection(
        MarkerSchema,
        z
          .any()
          .meta({
            description:
              'The marker to use when requesting the next set of results. If there are no additional results, the string is empty.',
          }),
      )
      .exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'DescribeAccessPointsOutput' })

export type DescribeAccessPointsOutput = z.infer<typeof DescribeAccessPointsOutputSchema>

export const DependencyThrottleExceptionSchema = z
  .any()
  .meta({ ref: 'DependencyThrottleException' })

export type DependencyThrottleException = z.infer<typeof DependencyThrottleExceptionSchema>

export const TagListSchema = z.array(TagSchema).min(1).meta({ ref: 'TagList' })

export type TagList = z.infer<typeof TagListSchema>

export const TagDescriptionSchema = z
  .object({
    LoadBalancerName: z
      .intersection(
        AccessPointNameSchema,
        z.any().meta({ description: 'The name of the load balancer.' }),
      )
      .exactOptional(),
    Tags: z.intersection(TagListSchema, z.any().meta({ description: 'The tags.' })).exactOptional(),
  })
  .meta({ description: 'The tags associated with a load balancer.' })
  .meta({ ref: 'TagDescription' })

export type TagDescription = z.infer<typeof TagDescriptionSchema>

export const TagDescriptionsSchema = z.array(TagDescriptionSchema).meta({ ref: 'TagDescriptions' })

export type TagDescriptions = z.infer<typeof TagDescriptionsSchema>

export const DescribeTagsOutputSchema = z
  .object({
    TagDescriptions: z
      .intersection(
        TagDescriptionsSchema,
        z.any().meta({ description: 'Information about the tags.' }),
      )
      .exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'DescribeTagsOutput' })

export type DescribeTagsOutput = z.infer<typeof DescribeTagsOutputSchema>

export const DetachLoadBalancerFromSubnetsOutputSchema = z
  .object({
    Subnets: z
      .intersection(
        SubnetsSchema,
        z.any().meta({ description: 'The IDs of the remaining subnets for the load balancer.' }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Contains the output of DetachLoadBalancerFromSubnets.',
    examples: [{ Subnets: ['subnet-15aaab61'] }],
  })
  .meta({ ref: 'DetachLoadBalancerFromSubnetsOutput' })

export type DetachLoadBalancerFromSubnetsOutput = z.infer<
  typeof DetachLoadBalancerFromSubnetsOutputSchema
>

export const RemoveAvailabilityZonesOutputSchema = z
  .object({
    AvailabilityZones: z
      .intersection(
        AvailabilityZonesSchema,
        z.any().meta({ description: 'The remaining Availability Zones for the load balancer.' }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Contains the output for DisableAvailabilityZonesForLoadBalancer.',
    examples: [{ AvailabilityZones: ['us-west-2b'] }],
  })
  .meta({ ref: 'RemoveAvailabilityZonesOutput' })

export type RemoveAvailabilityZonesOutput = z.infer<typeof RemoveAvailabilityZonesOutputSchema>

export const AddAvailabilityZonesOutputSchema = z
  .object({
    AvailabilityZones: z
      .intersection(
        AvailabilityZonesSchema,
        z
          .any()
          .meta({ description: 'The updated list of Availability Zones for the load balancer.' }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Contains the output of EnableAvailabilityZonesForLoadBalancer.',
    examples: [{ AvailabilityZones: ['us-west-2a', 'us-west-2b'] }],
  })
  .meta({ ref: 'AddAvailabilityZonesOutput' })

export type AddAvailabilityZonesOutput = z.infer<typeof AddAvailabilityZonesOutputSchema>

export const ModifyLoadBalancerAttributesOutputSchema = z
  .object({
    LoadBalancerName: z
      .intersection(
        AccessPointNameSchema,
        z.any().meta({ description: 'The name of the load balancer.' }),
      )
      .exactOptional(),
    LoadBalancerAttributes: z
      .intersection(
        LoadBalancerAttributesSchema,
        z.any().meta({ description: 'Information about the load balancer attributes.' }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Contains the output of ModifyLoadBalancerAttributes.',
    examples: [
      {
        LoadBalancerAttributes: { ConnectionDraining: { Enabled: true, Timeout: 300 } },
        LoadBalancerName: 'my-load-balancer',
      },
    ],
  })
  .meta({ ref: 'ModifyLoadBalancerAttributesOutput' })

export type ModifyLoadBalancerAttributesOutput = z.infer<
  typeof ModifyLoadBalancerAttributesOutputSchema
>

export const RegisterEndPointsOutputSchema = z
  .object({
    Instances: z
      .intersection(
        InstancesSchema,
        z.any().meta({ description: 'The updated list of instances for the load balancer.' }),
      )
      .exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'RegisterEndPointsOutput' })

export type RegisterEndPointsOutput = z.infer<typeof RegisterEndPointsOutputSchema>

export const RemoveTagsOutputSchema = z
  .object({})
  .meta({ description: 'Contains the output of RemoveTags.' })
  .meta({ ref: 'RemoveTagsOutput' })

export type RemoveTagsOutput = z.infer<typeof RemoveTagsOutputSchema>

export const TagKeyOnlySchema = z
  .object({
    Key: z
      .intersection(TagKeySchema, z.any().meta({ description: 'The name of the key.' }))
      .exactOptional(),
  })
  .meta({ description: 'The key of a tag.' })
  .meta({ ref: 'TagKeyOnly' })

export type TagKeyOnly = z.infer<typeof TagKeyOnlySchema>

export const SetLoadBalancerListenerSSLCertificateOutputSchema = z
  .object({})
  .meta({ description: 'Contains the output of SetLoadBalancerListenerSSLCertificate.' })
  .meta({ ref: 'SetLoadBalancerListenerSSLCertificateOutput' })

export type SetLoadBalancerListenerSSLCertificateOutput = z.infer<
  typeof SetLoadBalancerListenerSSLCertificateOutputSchema
>

export const ListenerNotFoundExceptionSchema = z.any().meta({ ref: 'ListenerNotFoundException' })

export type ListenerNotFoundException = z.infer<typeof ListenerNotFoundExceptionSchema>

export const SetLoadBalancerPoliciesForBackendServerOutputSchema = z
  .object({})
  .meta({ description: 'Contains the output of SetLoadBalancerPoliciesForBackendServer.' })
  .meta({ ref: 'SetLoadBalancerPoliciesForBackendServerOutput' })

export type SetLoadBalancerPoliciesForBackendServerOutput = z.infer<
  typeof SetLoadBalancerPoliciesForBackendServerOutputSchema
>

export const SetLoadBalancerPoliciesOfListenerOutputSchema = z
  .object({})
  .meta({ description: 'Contains the output of SetLoadBalancePoliciesOfListener.' })
  .meta({ ref: 'SetLoadBalancerPoliciesOfListenerOutput' })

export type SetLoadBalancerPoliciesOfListenerOutput = z.infer<
  typeof SetLoadBalancerPoliciesOfListenerOutputSchema
>

export const AddAvailabilityZonesInputSchema = z
  .object({
    LoadBalancerName: z.intersection(
      AccessPointNameSchema,
      z.any().meta({ description: 'The name of the load balancer.' }),
    ),
    AvailabilityZones: z.intersection(
      AvailabilityZonesSchema,
      z
        .any()
        .meta({
          description:
            'The Availability Zones. These must be in the same region as the load balancer.',
        }),
    ),
  })
  .meta({ description: 'Contains the parameters for EnableAvailabilityZonesForLoadBalancer.' })
  .meta({ ref: 'AddAvailabilityZonesInput' })

export type AddAvailabilityZonesInput = z.infer<typeof AddAvailabilityZonesInputSchema>

export const LoadBalancerNamesSchema = z
  .array(AccessPointNameSchema)
  .meta({ ref: 'LoadBalancerNames' })

export type LoadBalancerNames = z.infer<typeof LoadBalancerNamesSchema>

export const AddTagsInputSchema = z
  .object({
    LoadBalancerNames: z.intersection(
      LoadBalancerNamesSchema,
      z
        .any()
        .meta({
          description: 'The name of the load balancer. You can specify one load balancer only.',
        }),
    ),
    Tags: z.intersection(TagListSchema, z.any().meta({ description: 'The tags.' })),
  })
  .meta({ description: 'Contains the parameters for AddTags.' })
  .meta({ ref: 'AddTagsInput' })

export type AddTagsInput = z.infer<typeof AddTagsInputSchema>

export const ApplySecurityGroupsToLoadBalancerInputSchema = z
  .object({
    LoadBalancerName: z.intersection(
      AccessPointNameSchema,
      z.any().meta({ description: 'The name of the load balancer.' }),
    ),
    SecurityGroups: z.intersection(
      SecurityGroupsSchema,
      z
        .any()
        .meta({
          description:
            'The IDs of the security groups to associate with the load balancer. Note that you cannot specify the name of the security group.',
        }),
    ),
  })
  .meta({ description: 'Contains the parameters for ApplySecurityGroupsToLoadBalancer.' })
  .meta({ ref: 'ApplySecurityGroupsToLoadBalancerInput' })

export type ApplySecurityGroupsToLoadBalancerInput = z.infer<
  typeof ApplySecurityGroupsToLoadBalancerInputSchema
>

export const AttachLoadBalancerToSubnetsInputSchema = z
  .object({
    LoadBalancerName: z.intersection(
      AccessPointNameSchema,
      z.any().meta({ description: 'The name of the load balancer.' }),
    ),
    Subnets: z.intersection(
      SubnetsSchema,
      z
        .any()
        .meta({
          description:
            'The IDs of the subnets to add. You can add only one subnet per Availability Zone.',
        }),
    ),
  })
  .meta({ description: 'Contains the parameters for AttachLoaBalancerToSubnets.' })
  .meta({ ref: 'AttachLoadBalancerToSubnetsInput' })

export type AttachLoadBalancerToSubnetsInput = z.infer<
  typeof AttachLoadBalancerToSubnetsInputSchema
>

export const ConfigureHealthCheckInputSchema = z
  .object({
    LoadBalancerName: z.intersection(
      AccessPointNameSchema,
      z.any().meta({ description: 'The name of the load balancer.' }),
    ),
    HealthCheck: z.intersection(
      HealthCheckSchema,
      z.any().meta({ description: 'The configuration information.' }),
    ),
  })
  .meta({ description: 'Contains the parameters for ConfigureHealthCheck.' })
  .meta({ ref: 'ConfigureHealthCheckInput' })

export type ConfigureHealthCheckInput = z.infer<typeof ConfigureHealthCheckInputSchema>

export const ListenersSchema = z.array(ListenerSchema).meta({ ref: 'Listeners' })

export type Listeners = z.infer<typeof ListenersSchema>

export const CreateAccessPointInputSchema = z
  .object({
    LoadBalancerName: z.intersection(
      AccessPointNameSchema,
      z
        .any()
        .meta({
          description:
            '<p>The name of the load balancer.</p> <p>This name must be unique within your set of load balancers for the region, must have a maximum of 32 characters, must contain only alphanumeric characters or hyphens, and cannot begin or end with a hyphen.</p>',
        }),
    ),
    Listeners: z.intersection(
      ListenersSchema,
      z
        .any()
        .meta({
          description:
            '<p>The listeners.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/classic/elb-listener-config.html">Listeners for Your Classic Load Balancer</a> in the <i>Classic Load Balancers Guide</i>.</p>',
        }),
    ),
    AvailabilityZones: z
      .intersection(
        AvailabilityZonesSchema,
        z
          .any()
          .meta({
            description:
              '<p>One or more Availability Zones from the same region as the load balancer.</p> <p>You must specify at least one Availability Zone.</p> <p>You can add more Availability Zones after you create the load balancer using <a>EnableAvailabilityZonesForLoadBalancer</a>.</p>',
          }),
      )
      .exactOptional(),
    Subnets: z
      .intersection(
        SubnetsSchema,
        z
          .any()
          .meta({
            description:
              'The IDs of the subnets in your VPC to attach to the load balancer. Specify one subnet per Availability Zone specified in <code>AvailabilityZones</code>.',
          }),
      )
      .exactOptional(),
    SecurityGroups: z
      .intersection(
        SecurityGroupsSchema,
        z
          .any()
          .meta({ description: 'The IDs of the security groups to assign to the load balancer.' }),
      )
      .exactOptional(),
    Scheme: z
      .intersection(
        LoadBalancerSchemeSchema,
        z
          .any()
          .meta({
            description:
              '<p>The type of a load balancer. Valid only for load balancers in a VPC.</p> <p>By default, Elastic Load Balancing creates an Internet-facing load balancer with a DNS name that resolves to public IP addresses. For more information about Internet-facing and Internal load balancers, see <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/userguide/how-elastic-load-balancing-works.html#load-balancer-scheme">Load Balancer Scheme</a> in the <i>Elastic Load Balancing User Guide</i>.</p> <p>Specify <code>internal</code> to create a load balancer with a DNS name that resolves to private IP addresses.</p>',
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
              '<p>A list of tags to assign to the load balancer.</p> <p>For more information about tagging your load balancer, see <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/classic/add-remove-tags.html">Tag Your Classic Load Balancer</a> in the <i>Classic Load Balancers Guide</i>.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains the parameters for CreateLoadBalancer.' })
  .meta({ ref: 'CreateAccessPointInput' })

export type CreateAccessPointInput = z.infer<typeof CreateAccessPointInputSchema>

export const CreateAppCookieStickinessPolicyInputSchema = z
  .object({
    LoadBalancerName: z.intersection(
      AccessPointNameSchema,
      z.any().meta({ description: 'The name of the load balancer.' }),
    ),
    PolicyName: z.intersection(
      PolicyNameSchema,
      z
        .any()
        .meta({
          description:
            'The name of the policy being created. Policy names must consist of alphanumeric characters and dashes (-). This name must be unique within the set of policies for this load balancer.',
        }),
    ),
    CookieName: z.intersection(
      CookieNameSchema,
      z.any().meta({ description: 'The name of the application cookie used for stickiness.' }),
    ),
  })
  .meta({ description: 'Contains the parameters for CreateAppCookieStickinessPolicy.' })
  .meta({ ref: 'CreateAppCookieStickinessPolicyInput' })

export type CreateAppCookieStickinessPolicyInput = z.infer<
  typeof CreateAppCookieStickinessPolicyInputSchema
>

export const CreateLBCookieStickinessPolicyInputSchema = z
  .object({
    LoadBalancerName: z.intersection(
      AccessPointNameSchema,
      z.any().meta({ description: 'The name of the load balancer.' }),
    ),
    PolicyName: z.intersection(
      PolicyNameSchema,
      z
        .any()
        .meta({
          description:
            'The name of the policy being created. Policy names must consist of alphanumeric characters and dashes (-). This name must be unique within the set of policies for this load balancer.',
        }),
    ),
    CookieExpirationPeriod: z
      .intersection(
        CookieExpirationPeriodSchema,
        z
          .any()
          .meta({
            description:
              'The time period, in seconds, after which the cookie should be considered stale. If you do not specify this parameter, the default value is 0, which indicates that the sticky session should last for the duration of the browser session.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains the parameters for CreateLBCookieStickinessPolicy.' })
  .meta({ ref: 'CreateLBCookieStickinessPolicyInput' })

export type CreateLBCookieStickinessPolicyInput = z.infer<
  typeof CreateLBCookieStickinessPolicyInputSchema
>

export const CreateLoadBalancerListenerInputSchema = z
  .object({
    LoadBalancerName: z.intersection(
      AccessPointNameSchema,
      z.any().meta({ description: 'The name of the load balancer.' }),
    ),
    Listeners: z.intersection(ListenersSchema, z.any().meta({ description: 'The listeners.' })),
  })
  .meta({ description: 'Contains the parameters for CreateLoadBalancerListeners.' })
  .meta({ ref: 'CreateLoadBalancerListenerInput' })

export type CreateLoadBalancerListenerInput = z.infer<typeof CreateLoadBalancerListenerInputSchema>

export const PolicyAttributesSchema = z
  .array(PolicyAttributeSchema)
  .meta({ ref: 'PolicyAttributes' })

export type PolicyAttributes = z.infer<typeof PolicyAttributesSchema>

export const CreateLoadBalancerPolicyInputSchema = z
  .object({
    LoadBalancerName: z.intersection(
      AccessPointNameSchema,
      z.any().meta({ description: 'The name of the load balancer.' }),
    ),
    PolicyName: z.intersection(
      PolicyNameSchema,
      z
        .any()
        .meta({
          description:
            'The name of the load balancer policy to be created. This name must be unique within the set of policies for this load balancer.',
        }),
    ),
    PolicyTypeName: z.intersection(
      PolicyTypeNameSchema,
      z
        .any()
        .meta({
          description:
            'The name of the base policy type. To get the list of policy types, use <a>DescribeLoadBalancerPolicyTypes</a>.',
        }),
    ),
    PolicyAttributes: z
      .intersection(PolicyAttributesSchema, z.any().meta({ description: 'The policy attributes.' }))
      .exactOptional(),
  })
  .meta({ description: 'Contains the parameters for CreateLoadBalancerPolicy.' })
  .meta({ ref: 'CreateLoadBalancerPolicyInput' })

export type CreateLoadBalancerPolicyInput = z.infer<typeof CreateLoadBalancerPolicyInputSchema>

export const DeleteAccessPointInputSchema = z
  .object({
    LoadBalancerName: z.intersection(
      AccessPointNameSchema,
      z.any().meta({ description: 'The name of the load balancer.' }),
    ),
  })
  .meta({ description: 'Contains the parameters for DeleteLoadBalancer.' })
  .meta({ ref: 'DeleteAccessPointInput' })

export type DeleteAccessPointInput = z.infer<typeof DeleteAccessPointInputSchema>

export const PortsSchema = z.array(AccessPointPortSchema).meta({ ref: 'Ports' })

export type Ports = z.infer<typeof PortsSchema>

export const DeleteLoadBalancerListenerInputSchema = z
  .object({
    LoadBalancerName: z.intersection(
      AccessPointNameSchema,
      z.any().meta({ description: 'The name of the load balancer.' }),
    ),
    LoadBalancerPorts: z.intersection(
      PortsSchema,
      z.any().meta({ description: 'The client port numbers of the listeners.' }),
    ),
  })
  .meta({ description: 'Contains the parameters for DeleteLoadBalancerListeners.' })
  .meta({ ref: 'DeleteLoadBalancerListenerInput' })

export type DeleteLoadBalancerListenerInput = z.infer<typeof DeleteLoadBalancerListenerInputSchema>

export const DeleteLoadBalancerPolicyInputSchema = z
  .object({
    LoadBalancerName: z.intersection(
      AccessPointNameSchema,
      z.any().meta({ description: 'The name of the load balancer.' }),
    ),
    PolicyName: z.intersection(
      PolicyNameSchema,
      z.any().meta({ description: 'The name of the policy.' }),
    ),
  })
  .meta({ description: 'Contains the parameters for DeleteLoadBalancerPolicy.' })
  .meta({ ref: 'DeleteLoadBalancerPolicyInput' })

export type DeleteLoadBalancerPolicyInput = z.infer<typeof DeleteLoadBalancerPolicyInputSchema>

export const DeregisterEndPointsInputSchema = z
  .object({
    LoadBalancerName: z.intersection(
      AccessPointNameSchema,
      z.any().meta({ description: 'The name of the load balancer.' }),
    ),
    Instances: z.intersection(
      InstancesSchema,
      z.any().meta({ description: 'The IDs of the instances.' }),
    ),
  })
  .meta({ description: 'Contains the parameters for DeregisterInstancesFromLoadBalancer.' })
  .meta({ ref: 'DeregisterEndPointsInput' })

export type DeregisterEndPointsInput = z.infer<typeof DeregisterEndPointsInputSchema>

export const PageSizeSchema = z.int().min(1).max(400).meta({ ref: 'PageSize' })

export type PageSize = z.infer<typeof PageSizeSchema>

export const DescribeAccessPointsInputSchema = z
  .object({
    LoadBalancerNames: z
      .intersection(
        LoadBalancerNamesSchema,
        z.any().meta({ description: 'The names of the load balancers.' }),
      )
      .exactOptional(),
    Marker: z
      .intersection(
        MarkerSchema,
        z
          .any()
          .meta({
            description:
              'The marker for the next set of results. (You received this marker from a previous call.)',
          }),
      )
      .exactOptional(),
    PageSize: z
      .intersection(
        PageSizeSchema,
        z
          .any()
          .meta({
            description:
              'The maximum number of results to return with this call (a number from 1 to 400). The default is 400.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains the parameters for DescribeLoadBalancers.' })
  .meta({ ref: 'DescribeAccessPointsInput' })

export type DescribeAccessPointsInput = z.infer<typeof DescribeAccessPointsInputSchema>

export const DescribeAccountLimitsInputSchema = z
  .object({
    Marker: z
      .intersection(
        MarkerSchema,
        z
          .any()
          .meta({
            description:
              'The marker for the next set of results. (You received this marker from a previous call.)',
          }),
      )
      .exactOptional(),
    PageSize: z
      .intersection(
        PageSizeSchema,
        z.any().meta({ description: 'The maximum number of results to return with this call.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'DescribeAccountLimitsInput' })

export type DescribeAccountLimitsInput = z.infer<typeof DescribeAccountLimitsInputSchema>

export const DescribeEndPointStateInputSchema = z
  .object({
    LoadBalancerName: z.intersection(
      AccessPointNameSchema,
      z.any().meta({ description: 'The name of the load balancer.' }),
    ),
    Instances: z
      .intersection(InstancesSchema, z.any().meta({ description: 'The IDs of the instances.' }))
      .exactOptional(),
  })
  .meta({ description: 'Contains the parameters for DescribeInstanceHealth.' })
  .meta({ ref: 'DescribeEndPointStateInput' })

export type DescribeEndPointStateInput = z.infer<typeof DescribeEndPointStateInputSchema>

export const DescribeLoadBalancerAttributesInputSchema = z
  .object({
    LoadBalancerName: z.intersection(
      AccessPointNameSchema,
      z.any().meta({ description: 'The name of the load balancer.' }),
    ),
  })
  .meta({ description: 'Contains the parameters for DescribeLoadBalancerAttributes.' })
  .meta({ ref: 'DescribeLoadBalancerAttributesInput' })

export type DescribeLoadBalancerAttributesInput = z.infer<
  typeof DescribeLoadBalancerAttributesInputSchema
>

export const DescribeLoadBalancerPoliciesInputSchema = z
  .object({
    LoadBalancerName: z
      .intersection(
        AccessPointNameSchema,
        z.any().meta({ description: 'The name of the load balancer.' }),
      )
      .exactOptional(),
    PolicyNames: z
      .intersection(PolicyNamesSchema, z.any().meta({ description: 'The names of the policies.' }))
      .exactOptional(),
  })
  .meta({ description: 'Contains the parameters for DescribeLoadBalancerPolicies.' })
  .meta({ ref: 'DescribeLoadBalancerPoliciesInput' })

export type DescribeLoadBalancerPoliciesInput = z.infer<
  typeof DescribeLoadBalancerPoliciesInputSchema
>

export const PolicyTypeNamesSchema = z.array(PolicyTypeNameSchema).meta({ ref: 'PolicyTypeNames' })

export type PolicyTypeNames = z.infer<typeof PolicyTypeNamesSchema>

export const DescribeLoadBalancerPolicyTypesInputSchema = z
  .object({
    PolicyTypeNames: z
      .intersection(
        PolicyTypeNamesSchema,
        z
          .any()
          .meta({
            description:
              'The names of the policy types. If no names are specified, describes all policy types defined by Elastic Load Balancing.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains the parameters for DescribeLoadBalancerPolicyTypes.' })
  .meta({ ref: 'DescribeLoadBalancerPolicyTypesInput' })

export type DescribeLoadBalancerPolicyTypesInput = z.infer<
  typeof DescribeLoadBalancerPolicyTypesInputSchema
>

export const LoadBalancerNamesMax20Schema = z
  .array(AccessPointNameSchema)
  .min(1)
  .max(20)
  .meta({ ref: 'LoadBalancerNamesMax20' })

export type LoadBalancerNamesMax20 = z.infer<typeof LoadBalancerNamesMax20Schema>

export const DescribeTagsInputSchema = z
  .object({
    LoadBalancerNames: z.intersection(
      LoadBalancerNamesMax20Schema,
      z.any().meta({ description: 'The names of the load balancers.' }),
    ),
  })
  .meta({ description: 'Contains the parameters for DescribeTags.' })
  .meta({ ref: 'DescribeTagsInput' })

export type DescribeTagsInput = z.infer<typeof DescribeTagsInputSchema>

export const DetachLoadBalancerFromSubnetsInputSchema = z
  .object({
    LoadBalancerName: z.intersection(
      AccessPointNameSchema,
      z.any().meta({ description: 'The name of the load balancer.' }),
    ),
    Subnets: z.intersection(
      SubnetsSchema,
      z.any().meta({ description: 'The IDs of the subnets.' }),
    ),
  })
  .meta({ description: 'Contains the parameters for DetachLoadBalancerFromSubnets.' })
  .meta({ ref: 'DetachLoadBalancerFromSubnetsInput' })

export type DetachLoadBalancerFromSubnetsInput = z.infer<
  typeof DetachLoadBalancerFromSubnetsInputSchema
>

export const EndPointPortSchema = z.int().meta({ ref: 'EndPointPort' })

export type EndPointPort = z.infer<typeof EndPointPortSchema>

export const ModifyLoadBalancerAttributesInputSchema = z
  .object({
    LoadBalancerName: z.intersection(
      AccessPointNameSchema,
      z.any().meta({ description: 'The name of the load balancer.' }),
    ),
    LoadBalancerAttributes: z.intersection(
      LoadBalancerAttributesSchema,
      z.any().meta({ description: 'The attributes for the load balancer.' }),
    ),
  })
  .meta({ description: 'Contains the parameters for ModifyLoadBalancerAttributes.' })
  .meta({ ref: 'ModifyLoadBalancerAttributesInput' })

export type ModifyLoadBalancerAttributesInput = z.infer<
  typeof ModifyLoadBalancerAttributesInputSchema
>

export const RegisterEndPointsInputSchema = z
  .object({
    LoadBalancerName: z.intersection(
      AccessPointNameSchema,
      z.any().meta({ description: 'The name of the load balancer.' }),
    ),
    Instances: z.intersection(
      InstancesSchema,
      z.any().meta({ description: 'The IDs of the instances.' }),
    ),
  })
  .meta({ description: 'Contains the parameters for RegisterInstancesWithLoadBalancer.' })
  .meta({ ref: 'RegisterEndPointsInput' })

export type RegisterEndPointsInput = z.infer<typeof RegisterEndPointsInputSchema>

export const RemoveAvailabilityZonesInputSchema = z
  .object({
    LoadBalancerName: z.intersection(
      AccessPointNameSchema,
      z.any().meta({ description: 'The name of the load balancer.' }),
    ),
    AvailabilityZones: z.intersection(
      AvailabilityZonesSchema,
      z.any().meta({ description: 'The Availability Zones.' }),
    ),
  })
  .meta({ description: 'Contains the parameters for DisableAvailabilityZonesForLoadBalancer.' })
  .meta({ ref: 'RemoveAvailabilityZonesInput' })

export type RemoveAvailabilityZonesInput = z.infer<typeof RemoveAvailabilityZonesInputSchema>

export const TagKeyListSchema = z.array(TagKeyOnlySchema).min(1).meta({ ref: 'TagKeyList' })

export type TagKeyList = z.infer<typeof TagKeyListSchema>

export const RemoveTagsInputSchema = z
  .object({
    LoadBalancerNames: z.intersection(
      LoadBalancerNamesSchema,
      z
        .any()
        .meta({
          description:
            'The name of the load balancer. You can specify a maximum of one load balancer name.',
        }),
    ),
    Tags: z.intersection(
      TagKeyListSchema,
      z.any().meta({ description: 'The list of tag keys to remove.' }),
    ),
  })
  .meta({ description: 'Contains the parameters for RemoveTags.' })
  .meta({ ref: 'RemoveTagsInput' })

export type RemoveTagsInput = z.infer<typeof RemoveTagsInputSchema>

export const SetLoadBalancerListenerSSLCertificateInputSchema = z
  .object({
    LoadBalancerName: z.intersection(
      AccessPointNameSchema,
      z.any().meta({ description: 'The name of the load balancer.' }),
    ),
    LoadBalancerPort: z.intersection(
      AccessPointPortSchema,
      z.any().meta({ description: 'The port that uses the specified SSL certificate.' }),
    ),
    SSLCertificateId: z.intersection(
      SSLCertificateIdSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) of the SSL certificate.' }),
    ),
  })
  .meta({ description: 'Contains the parameters for SetLoadBalancerListenerSSLCertificate.' })
  .meta({ ref: 'SetLoadBalancerListenerSSLCertificateInput' })

export type SetLoadBalancerListenerSSLCertificateInput = z.infer<
  typeof SetLoadBalancerListenerSSLCertificateInputSchema
>

export const SetLoadBalancerPoliciesForBackendServerInputSchema = z
  .object({
    LoadBalancerName: z.intersection(
      AccessPointNameSchema,
      z.any().meta({ description: 'The name of the load balancer.' }),
    ),
    InstancePort: z.intersection(
      EndPointPortSchema,
      z.any().meta({ description: 'The port number associated with the EC2 instance.' }),
    ),
    PolicyNames: z.intersection(
      PolicyNamesSchema,
      z
        .any()
        .meta({
          description:
            'The names of the policies. If the list is empty, then all current polices are removed from the EC2 instance.',
        }),
    ),
  })
  .meta({ description: 'Contains the parameters for SetLoadBalancerPoliciesForBackendServer.' })
  .meta({ ref: 'SetLoadBalancerPoliciesForBackendServerInput' })

export type SetLoadBalancerPoliciesForBackendServerInput = z.infer<
  typeof SetLoadBalancerPoliciesForBackendServerInputSchema
>

export const SetLoadBalancerPoliciesOfListenerInputSchema = z
  .object({
    LoadBalancerName: z.intersection(
      AccessPointNameSchema,
      z.any().meta({ description: 'The name of the load balancer.' }),
    ),
    LoadBalancerPort: z.intersection(
      AccessPointPortSchema,
      z.any().meta({ description: 'The external port of the load balancer.' }),
    ),
    PolicyNames: z.intersection(
      PolicyNamesSchema,
      z
        .any()
        .meta({
          description:
            'The names of the policies. This list must include all policies to be enabled. If you omit a policy that is currently enabled, it is disabled. If the list is empty, all current policies are disabled.',
        }),
    ),
  })
  .meta({ description: 'Contains the parameters for SetLoadBalancePoliciesOfListener.' })
  .meta({ ref: 'SetLoadBalancerPoliciesOfListenerInput' })

export type SetLoadBalancerPoliciesOfListenerInput = z.infer<
  typeof SetLoadBalancerPoliciesOfListenerInputSchema
>

export const XAmzContentSha256ParamsSchema = resolver(z.string())
export const XAmzDateParamsSchema = resolver(z.string())
export const XAmzAlgorithmParamsSchema = resolver(z.string())
export const XAmzCredentialParamsSchema = resolver(z.string())
export const XAmzSecurityTokenParamsSchema = resolver(z.string())
export const XAmzSignatureParamsSchema = resolver(z.string())
export const XAmzSignedHeadersParamsSchema = resolver(z.string())

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
