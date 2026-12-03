import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const AddTagsOutputSchema = z
  .object({})
  .meta({ description: 'Contains the output of AddTags.' })

export type AddTagsOutput = z.infer<typeof AddTagsOutputSchema>

export const AccessPointNameSchema = z.string()

export type AccessPointName = z.infer<typeof AccessPointNameSchema>

export const TagKeySchema = z
  .string()
  .regex(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u)
  .min(1)
  .max(128)

export type TagKey = z.infer<typeof TagKeySchema>

export const TagValueSchema = z
  .string()
  .regex(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u)
  .min(0)
  .max(256)

export type TagValue = z.infer<typeof TagValueSchema>

export const TagSchema = z
  .object({
    Key: z.intersection(TagKeySchema, z.any().meta({ description: 'The key of the tag.' })),
    Value: z
      .intersection(TagValueSchema, z.any().meta({ description: 'The value of the tag.' }))
      .exactOptional(),
  })
  .meta({ description: 'Information about a tag.' })

export type Tag = z.infer<typeof TagSchema>

export const AccessPointNotFoundExceptionSchema = z.any()

export type AccessPointNotFoundException = z.infer<typeof AccessPointNotFoundExceptionSchema>

export const TooManyTagsExceptionSchema = z.any()

export type TooManyTagsException = z.infer<typeof TooManyTagsExceptionSchema>

export const DuplicateTagKeysExceptionSchema = z.any()

export type DuplicateTagKeysException = z.infer<typeof DuplicateTagKeysExceptionSchema>

export const SecurityGroupIdSchema = z.string()

export type SecurityGroupId = z.infer<typeof SecurityGroupIdSchema>

export const SecurityGroupsSchema = z.array(SecurityGroupIdSchema)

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

export type ApplySecurityGroupsToLoadBalancerOutput = z.infer<
  typeof ApplySecurityGroupsToLoadBalancerOutputSchema
>

export const InvalidConfigurationRequestExceptionSchema = z.any()

export type InvalidConfigurationRequestException = z.infer<
  typeof InvalidConfigurationRequestExceptionSchema
>

export const InvalidSecurityGroupExceptionSchema = z.any()

export type InvalidSecurityGroupException = z.infer<typeof InvalidSecurityGroupExceptionSchema>

export const SubnetIdSchema = z.string()

export type SubnetId = z.infer<typeof SubnetIdSchema>

export const SubnetsSchema = z.array(SubnetIdSchema)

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

export type AttachLoadBalancerToSubnetsOutput = z.infer<
  typeof AttachLoadBalancerToSubnetsOutputSchema
>

export const SubnetNotFoundExceptionSchema = z.any()

export type SubnetNotFoundException = z.infer<typeof SubnetNotFoundExceptionSchema>

export const InvalidSubnetExceptionSchema = z.any()

export type InvalidSubnetException = z.infer<typeof InvalidSubnetExceptionSchema>

export const HealthCheckTargetSchema = z.string()

export type HealthCheckTarget = z.infer<typeof HealthCheckTargetSchema>

export const HealthCheckIntervalSchema = z.int().min(5).max(300)

export type HealthCheckInterval = z.infer<typeof HealthCheckIntervalSchema>

export const HealthCheckTimeoutSchema = z.int().min(2).max(60)

export type HealthCheckTimeout = z.infer<typeof HealthCheckTimeoutSchema>

export const UnhealthyThresholdSchema = z.int().min(2).max(10)

export type UnhealthyThreshold = z.infer<typeof UnhealthyThresholdSchema>

export const HealthyThresholdSchema = z.int().min(2).max(10)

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

export type ConfigureHealthCheckOutput = z.infer<typeof ConfigureHealthCheckOutputSchema>

export const CreateAppCookieStickinessPolicyOutputSchema = z
  .object({})
  .meta({ description: 'Contains the output for CreateAppCookieStickinessPolicy.' })

export type CreateAppCookieStickinessPolicyOutput = z.infer<
  typeof CreateAppCookieStickinessPolicyOutputSchema
>

export const DuplicatePolicyNameExceptionSchema = z.any()

export type DuplicatePolicyNameException = z.infer<typeof DuplicatePolicyNameExceptionSchema>

export const TooManyPoliciesExceptionSchema = z.any()

export type TooManyPoliciesException = z.infer<typeof TooManyPoliciesExceptionSchema>

export const CreateLBCookieStickinessPolicyOutputSchema = z
  .object({})
  .meta({ description: 'Contains the output for CreateLBCookieStickinessPolicy.' })

export type CreateLBCookieStickinessPolicyOutput = z.infer<
  typeof CreateLBCookieStickinessPolicyOutputSchema
>

export const DNSNameSchema = z.string()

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

export type CreateAccessPointOutput = z.infer<typeof CreateAccessPointOutputSchema>

export const ProtocolSchema = z.string()

export type Protocol = z.infer<typeof ProtocolSchema>

export const AccessPointPortSchema = z.int()

export type AccessPointPort = z.infer<typeof AccessPointPortSchema>

export const InstancePortSchema = z.int().min(1).max(65535)

export type InstancePort = z.infer<typeof InstancePortSchema>

export const SSLCertificateIdSchema = z.string()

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

export type Listener = z.infer<typeof ListenerSchema>

export const AvailabilityZoneSchema = z.string()

export type AvailabilityZone = z.infer<typeof AvailabilityZoneSchema>

export const DuplicateAccessPointNameExceptionSchema = z.any()

export type DuplicateAccessPointNameException = z.infer<
  typeof DuplicateAccessPointNameExceptionSchema
>

export const TooManyAccessPointsExceptionSchema = z.any()

export type TooManyAccessPointsException = z.infer<typeof TooManyAccessPointsExceptionSchema>

export const CertificateNotFoundExceptionSchema = z.any()

export type CertificateNotFoundException = z.infer<typeof CertificateNotFoundExceptionSchema>

export const InvalidSchemeExceptionSchema = z.any()

export type InvalidSchemeException = z.infer<typeof InvalidSchemeExceptionSchema>

export const UnsupportedProtocolExceptionSchema = z.any()

export type UnsupportedProtocolException = z.infer<typeof UnsupportedProtocolExceptionSchema>

export const OperationNotPermittedExceptionSchema = z.any()

export type OperationNotPermittedException = z.infer<typeof OperationNotPermittedExceptionSchema>

export const CreateLoadBalancerListenerOutputSchema = z
  .object({})
  .meta({ description: 'Contains the parameters for CreateLoadBalancerListener.' })

export type CreateLoadBalancerListenerOutput = z.infer<
  typeof CreateLoadBalancerListenerOutputSchema
>

export const DuplicateListenerExceptionSchema = z.any()

export type DuplicateListenerException = z.infer<typeof DuplicateListenerExceptionSchema>

export const CreateLoadBalancerPolicyOutputSchema = z
  .object({})
  .meta({ description: 'Contains the output of CreateLoadBalancerPolicy.' })

export type CreateLoadBalancerPolicyOutput = z.infer<typeof CreateLoadBalancerPolicyOutputSchema>

export const AttributeNameSchema = z.string()

export type AttributeName = z.infer<typeof AttributeNameSchema>

export const AttributeValueSchema = z.string()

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

export type PolicyAttribute = z.infer<typeof PolicyAttributeSchema>

export const PolicyTypeNotFoundExceptionSchema = z.any()

export type PolicyTypeNotFoundException = z.infer<typeof PolicyTypeNotFoundExceptionSchema>

export const DeleteAccessPointOutputSchema = z
  .object({})
  .meta({ description: 'Contains the output of DeleteLoadBalancer.' })

export type DeleteAccessPointOutput = z.infer<typeof DeleteAccessPointOutputSchema>

export const DeleteLoadBalancerListenerOutputSchema = z
  .object({})
  .meta({ description: 'Contains the output of DeleteLoadBalancerListeners.' })

export type DeleteLoadBalancerListenerOutput = z.infer<
  typeof DeleteLoadBalancerListenerOutputSchema
>

export const DeleteLoadBalancerPolicyOutputSchema = z
  .object({})
  .meta({ description: 'Contains the output of DeleteLoadBalancerPolicy.' })

export type DeleteLoadBalancerPolicyOutput = z.infer<typeof DeleteLoadBalancerPolicyOutputSchema>

export const InstanceIdSchema = z.string()

export type InstanceId = z.infer<typeof InstanceIdSchema>

export const InstanceSchema = z
  .object({
    InstanceId: z
      .intersection(InstanceIdSchema, z.any().meta({ description: 'The instance ID.' }))
      .exactOptional(),
  })
  .meta({ description: 'The ID of an EC2 instance.' })

export type Instance = z.infer<typeof InstanceSchema>

export const InstancesSchema = z.array(InstanceSchema)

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

export type DeregisterEndPointsOutput = z.infer<typeof DeregisterEndPointsOutputSchema>

export const InvalidEndPointExceptionSchema = z.any()

export type InvalidEndPointException = z.infer<typeof InvalidEndPointExceptionSchema>

export const NameSchema = z.string()

export type Name = z.infer<typeof NameSchema>

export const MaxSchema = z.string()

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

export type Limit = z.infer<typeof LimitSchema>

export const LimitsSchema = z.array(LimitSchema)

export type Limits = z.infer<typeof LimitsSchema>

export const MarkerSchema = z.string()

export type Marker = z.infer<typeof MarkerSchema>

export const DescribeAccountLimitsOutputSchema = z.object({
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

export type DescribeAccountLimitsOutput = z.infer<typeof DescribeAccountLimitsOutputSchema>

export const StateSchema = z.string()

export type State = z.infer<typeof StateSchema>

export const ReasonCodeSchema = z.string()

export type ReasonCode = z.infer<typeof ReasonCodeSchema>

export const DescriptionSchema = z.string()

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

export type InstanceState = z.infer<typeof InstanceStateSchema>

export const InstanceStatesSchema = z.array(InstanceStateSchema)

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

export type DescribeEndPointStateOutput = z.infer<typeof DescribeEndPointStateOutputSchema>

export const CrossZoneLoadBalancingEnabledSchema = z.boolean()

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

export type CrossZoneLoadBalancing = z.infer<typeof CrossZoneLoadBalancingSchema>

export const AccessLogEnabledSchema = z.boolean()

export type AccessLogEnabled = z.infer<typeof AccessLogEnabledSchema>

export const S3BucketNameSchema = z.string()

export type S3BucketName = z.infer<typeof S3BucketNameSchema>

export const AccessLogIntervalSchema = z.int()

export type AccessLogInterval = z.infer<typeof AccessLogIntervalSchema>

export const AccessLogPrefixSchema = z.string()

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

export type AccessLog = z.infer<typeof AccessLogSchema>

export const ConnectionDrainingEnabledSchema = z.boolean()

export type ConnectionDrainingEnabled = z.infer<typeof ConnectionDrainingEnabledSchema>

export const ConnectionDrainingTimeoutSchema = z.int()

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

export type ConnectionDraining = z.infer<typeof ConnectionDrainingSchema>

export const IdleTimeoutSchema = z.int().min(1).max(3600)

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

export type ConnectionSettings = z.infer<typeof ConnectionSettingsSchema>

export const AdditionalAttributeKeySchema = z
  .string()
  .regex(/^[a-zA-Z0-9.]+$/)
  .max(256)

export type AdditionalAttributeKey = z.infer<typeof AdditionalAttributeKeySchema>

export const AdditionalAttributeValueSchema = z
  .string()
  .regex(/^[a-zA-Z0-9.]+$/)
  .max(256)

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

export type AdditionalAttribute = z.infer<typeof AdditionalAttributeSchema>

export const AdditionalAttributesSchema = z.array(AdditionalAttributeSchema).max(10)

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

export type DescribeLoadBalancerAttributesOutput = z.infer<
  typeof DescribeLoadBalancerAttributesOutputSchema
>

export const LoadBalancerAttributeNotFoundExceptionSchema = z.any()

export type LoadBalancerAttributeNotFoundException = z.infer<
  typeof LoadBalancerAttributeNotFoundExceptionSchema
>

export const PolicyNameSchema = z.string()

export type PolicyName = z.infer<typeof PolicyNameSchema>

export const PolicyTypeNameSchema = z.string()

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

export type PolicyAttributeDescription = z.infer<typeof PolicyAttributeDescriptionSchema>

export const PolicyAttributeDescriptionsSchema = z.array(PolicyAttributeDescriptionSchema)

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

export type PolicyDescription = z.infer<typeof PolicyDescriptionSchema>

export const PolicyDescriptionsSchema = z.array(PolicyDescriptionSchema)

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

export type DescribeLoadBalancerPoliciesOutput = z.infer<
  typeof DescribeLoadBalancerPoliciesOutputSchema
>

export const PolicyNotFoundExceptionSchema = z.any()

export type PolicyNotFoundException = z.infer<typeof PolicyNotFoundExceptionSchema>

export const AttributeTypeSchema = z.string()

export type AttributeType = z.infer<typeof AttributeTypeSchema>

export const DefaultValueSchema = z.string()

export type DefaultValue = z.infer<typeof DefaultValueSchema>

export const CardinalitySchema = z.string()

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

export type PolicyAttributeTypeDescription = z.infer<typeof PolicyAttributeTypeDescriptionSchema>

export const PolicyAttributeTypeDescriptionsSchema = z.array(PolicyAttributeTypeDescriptionSchema)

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

export type PolicyTypeDescription = z.infer<typeof PolicyTypeDescriptionSchema>

export const PolicyTypeDescriptionsSchema = z.array(PolicyTypeDescriptionSchema)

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

export type DescribeLoadBalancerPolicyTypesOutput = z.infer<
  typeof DescribeLoadBalancerPolicyTypesOutputSchema
>

export const PolicyNamesSchema = z.array(PolicyNameSchema)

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

export type ListenerDescription = z.infer<typeof ListenerDescriptionSchema>

export const ListenerDescriptionsSchema = z.array(ListenerDescriptionSchema)

export type ListenerDescriptions = z.infer<typeof ListenerDescriptionsSchema>

export const CookieNameSchema = z.string()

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

export type AppCookieStickinessPolicy = z.infer<typeof AppCookieStickinessPolicySchema>

export const AppCookieStickinessPoliciesSchema = z.array(AppCookieStickinessPolicySchema)

export type AppCookieStickinessPolicies = z.infer<typeof AppCookieStickinessPoliciesSchema>

export const CookieExpirationPeriodSchema = z.int()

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

export type LBCookieStickinessPolicy = z.infer<typeof LBCookieStickinessPolicySchema>

export const LBCookieStickinessPoliciesSchema = z.array(LBCookieStickinessPolicySchema)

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

export type BackendServerDescription = z.infer<typeof BackendServerDescriptionSchema>

export const BackendServerDescriptionsSchema = z.array(BackendServerDescriptionSchema)

export type BackendServerDescriptions = z.infer<typeof BackendServerDescriptionsSchema>

export const AvailabilityZonesSchema = z.array(AvailabilityZoneSchema)

export type AvailabilityZones = z.infer<typeof AvailabilityZonesSchema>

export const VPCIdSchema = z.string()

export type VPCId = z.infer<typeof VPCIdSchema>

export const SecurityGroupOwnerAliasSchema = z.string()

export type SecurityGroupOwnerAlias = z.infer<typeof SecurityGroupOwnerAliasSchema>

export const SecurityGroupNameSchema = z.string()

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

export type SourceSecurityGroup = z.infer<typeof SourceSecurityGroupSchema>

export const CreatedTimeSchema = z.iso.datetime({ offset: true })

export type CreatedTime = z.infer<typeof CreatedTimeSchema>

export const LoadBalancerSchemeSchema = z.string()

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

export type LoadBalancerDescription = z.infer<typeof LoadBalancerDescriptionSchema>

export const LoadBalancerDescriptionsSchema = z.array(LoadBalancerDescriptionSchema)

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

export type DescribeAccessPointsOutput = z.infer<typeof DescribeAccessPointsOutputSchema>

export const DependencyThrottleExceptionSchema = z.any()

export type DependencyThrottleException = z.infer<typeof DependencyThrottleExceptionSchema>

export const TagListSchema = z.array(TagSchema).min(1)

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

export type TagDescription = z.infer<typeof TagDescriptionSchema>

export const TagDescriptionsSchema = z.array(TagDescriptionSchema)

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

export type RegisterEndPointsOutput = z.infer<typeof RegisterEndPointsOutputSchema>

export const RemoveTagsOutputSchema = z
  .object({})
  .meta({ description: 'Contains the output of RemoveTags.' })

export type RemoveTagsOutput = z.infer<typeof RemoveTagsOutputSchema>

export const TagKeyOnlySchema = z
  .object({
    Key: z
      .intersection(TagKeySchema, z.any().meta({ description: 'The name of the key.' }))
      .exactOptional(),
  })
  .meta({ description: 'The key of a tag.' })

export type TagKeyOnly = z.infer<typeof TagKeyOnlySchema>

export const SetLoadBalancerListenerSSLCertificateOutputSchema = z
  .object({})
  .meta({ description: 'Contains the output of SetLoadBalancerListenerSSLCertificate.' })

export type SetLoadBalancerListenerSSLCertificateOutput = z.infer<
  typeof SetLoadBalancerListenerSSLCertificateOutputSchema
>

export const ListenerNotFoundExceptionSchema = z.any()

export type ListenerNotFoundException = z.infer<typeof ListenerNotFoundExceptionSchema>

export const SetLoadBalancerPoliciesForBackendServerOutputSchema = z
  .object({})
  .meta({ description: 'Contains the output of SetLoadBalancerPoliciesForBackendServer.' })

export type SetLoadBalancerPoliciesForBackendServerOutput = z.infer<
  typeof SetLoadBalancerPoliciesForBackendServerOutputSchema
>

export const SetLoadBalancerPoliciesOfListenerOutputSchema = z
  .object({})
  .meta({ description: 'Contains the output of SetLoadBalancePoliciesOfListener.' })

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

export type AddAvailabilityZonesInput = z.infer<typeof AddAvailabilityZonesInputSchema>

export const LoadBalancerNamesSchema = z.array(AccessPointNameSchema)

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

export type ConfigureHealthCheckInput = z.infer<typeof ConfigureHealthCheckInputSchema>

export const ListenersSchema = z.array(ListenerSchema)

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

export type CreateLoadBalancerListenerInput = z.infer<typeof CreateLoadBalancerListenerInputSchema>

export const PolicyAttributesSchema = z.array(PolicyAttributeSchema)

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

export type CreateLoadBalancerPolicyInput = z.infer<typeof CreateLoadBalancerPolicyInputSchema>

export const DeleteAccessPointInputSchema = z
  .object({
    LoadBalancerName: z.intersection(
      AccessPointNameSchema,
      z.any().meta({ description: 'The name of the load balancer.' }),
    ),
  })
  .meta({ description: 'Contains the parameters for DeleteLoadBalancer.' })

export type DeleteAccessPointInput = z.infer<typeof DeleteAccessPointInputSchema>

export const PortsSchema = z.array(AccessPointPortSchema)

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

export type DeregisterEndPointsInput = z.infer<typeof DeregisterEndPointsInputSchema>

export const PageSizeSchema = z.int().min(1).max(400)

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

export type DescribeAccessPointsInput = z.infer<typeof DescribeAccessPointsInputSchema>

export const DescribeAccountLimitsInputSchema = z.object({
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

export type DescribeEndPointStateInput = z.infer<typeof DescribeEndPointStateInputSchema>

export const DescribeLoadBalancerAttributesInputSchema = z
  .object({
    LoadBalancerName: z.intersection(
      AccessPointNameSchema,
      z.any().meta({ description: 'The name of the load balancer.' }),
    ),
  })
  .meta({ description: 'Contains the parameters for DescribeLoadBalancerAttributes.' })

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

export type DescribeLoadBalancerPoliciesInput = z.infer<
  typeof DescribeLoadBalancerPoliciesInputSchema
>

export const PolicyTypeNamesSchema = z.array(PolicyTypeNameSchema)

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

export type DescribeLoadBalancerPolicyTypesInput = z.infer<
  typeof DescribeLoadBalancerPolicyTypesInputSchema
>

export const LoadBalancerNamesMax20Schema = z.array(AccessPointNameSchema).min(1).max(20)

export type LoadBalancerNamesMax20 = z.infer<typeof LoadBalancerNamesMax20Schema>

export const DescribeTagsInputSchema = z
  .object({
    LoadBalancerNames: z.intersection(
      LoadBalancerNamesMax20Schema,
      z.any().meta({ description: 'The names of the load balancers.' }),
    ),
  })
  .meta({ description: 'Contains the parameters for DescribeTags.' })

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

export type DetachLoadBalancerFromSubnetsInput = z.infer<
  typeof DetachLoadBalancerFromSubnetsInputSchema
>

export const EndPointPortSchema = z.int()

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

export type RemoveAvailabilityZonesInput = z.infer<typeof RemoveAvailabilityZonesInputSchema>

export const TagKeyListSchema = z.array(TagKeyOnlySchema).min(1)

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

export type SetLoadBalancerPoliciesOfListenerInput = z.infer<
  typeof SetLoadBalancerPoliciesOfListenerInputSchema
>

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

export const getActionAddTagsHandler = defineHandler({
  query: z.object({
    LoadBalancerNames: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(AccessPointNameSchema),
    ),
    Tags: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(TagSchema).min(1),
    ),
    Action: z.literal('AddTags'),
    Version: z.literal('2012-06-01'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionAddTagsHandler = defineHandler({
  query: z.object({ Action: z.literal('AddTags'), Version: z.literal('2012-06-01') }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionApplySecurityGroupsToLoadBalancerHandler = defineHandler({
  query: z.object({
    LoadBalancerName: z.string(),
    SecurityGroups: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(SecurityGroupIdSchema),
    ),
    Action: z.literal('ApplySecurityGroupsToLoadBalancer'),
    Version: z.literal('2012-06-01'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionApplySecurityGroupsToLoadBalancerHandler = defineHandler({
  query: z.object({
    Action: z.literal('ApplySecurityGroupsToLoadBalancer'),
    Version: z.literal('2012-06-01'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionAttachLoadBalancerToSubnetsHandler = defineHandler({
  query: z.object({
    LoadBalancerName: z.string(),
    Subnets: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(SubnetIdSchema),
    ),
    Action: z.literal('AttachLoadBalancerToSubnets'),
    Version: z.literal('2012-06-01'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionAttachLoadBalancerToSubnetsHandler = defineHandler({
  query: z.object({
    Action: z.literal('AttachLoadBalancerToSubnets'),
    Version: z.literal('2012-06-01'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionConfigureHealthCheckHandler = defineHandler({
  query: z.object({
    LoadBalancerName: z.string(),
    HealthCheck: z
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
          z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(5).max(300),
          ),
          z
            .any()
            .meta({
              description:
                'The approximate interval, in seconds, between health checks of an individual instance.',
            }),
        ),
        Timeout: z.intersection(
          z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(2).max(60),
          ),
          z
            .any()
            .meta({
              description:
                '<p>The amount of time, in seconds, during which no response means a failed health check.</p> <p>This value must be less than the <code>Interval</code> value.</p>',
            }),
        ),
        UnhealthyThreshold: z.intersection(
          z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(2).max(10),
          ),
          z
            .any()
            .meta({
              description:
                'The number of consecutive health check failures required before moving the instance to the <code>Unhealthy</code> state.',
            }),
        ),
        HealthyThreshold: z.intersection(
          z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(2).max(10),
          ),
          z
            .any()
            .meta({
              description:
                'The number of consecutive health checks successes required before moving the instance to the <code>Healthy</code> state.',
            }),
        ),
      })
      .meta({ description: 'Information about a health check.' }),
    Action: z.literal('ConfigureHealthCheck'),
    Version: z.literal('2012-06-01'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionConfigureHealthCheckHandler = defineHandler({
  query: z.object({ Action: z.literal('ConfigureHealthCheck'), Version: z.literal('2012-06-01') }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionCreateAppCookieStickinessPolicyHandler = defineHandler({
  query: z.object({
    LoadBalancerName: z.string(),
    PolicyName: z.string(),
    CookieName: z.string(),
    Action: z.literal('CreateAppCookieStickinessPolicy'),
    Version: z.literal('2012-06-01'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionCreateAppCookieStickinessPolicyHandler = defineHandler({
  query: z.object({
    Action: z.literal('CreateAppCookieStickinessPolicy'),
    Version: z.literal('2012-06-01'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionCreateLBCookieStickinessPolicyHandler = defineHandler({
  query: z.object({
    LoadBalancerName: z.string(),
    PolicyName: z.string(),
    CookieExpirationPeriod: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    Action: z.literal('CreateLBCookieStickinessPolicy'),
    Version: z.literal('2012-06-01'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionCreateLBCookieStickinessPolicyHandler = defineHandler({
  query: z.object({
    Action: z.literal('CreateLBCookieStickinessPolicy'),
    Version: z.literal('2012-06-01'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionCreateLoadBalancerHandler = defineHandler({
  query: z.object({
    LoadBalancerName: z.string(),
    Listeners: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(
        z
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
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              ),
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
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int().min(1).max(65535),
              ),
              z.any().meta({ description: 'The port on which the instance is listening.' }),
            ),
            SSLCertificateId: z
              .intersection(
                SSLCertificateIdSchema,
                z
                  .any()
                  .meta({
                    description: 'The Amazon Resource Name (ARN) of the server certificate.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              '<p>Information about a listener.</p> <p>For information about the protocols and the ports supported by Elastic Load Balancing, see <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/classic/elb-listener-config.html">Listeners for Your Classic Load Balancer</a> in the <i>Classic Load Balancers Guide</i>.</p>',
          }),
      ),
    ),
    AvailabilityZones: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(AvailabilityZoneSchema),
      )
      .exactOptional(),
    Subnets: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(SubnetIdSchema),
      )
      .exactOptional(),
    SecurityGroups: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(SecurityGroupIdSchema),
      )
      .exactOptional(),
    Scheme: z.string().exactOptional(),
    Tags: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(TagSchema).min(1),
      )
      .exactOptional(),
    Action: z.literal('CreateLoadBalancer'),
    Version: z.literal('2012-06-01'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionCreateLoadBalancerHandler = defineHandler({
  query: z.object({ Action: z.literal('CreateLoadBalancer'), Version: z.literal('2012-06-01') }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionCreateLoadBalancerListenersHandler = defineHandler({
  query: z.object({
    LoadBalancerName: z.string(),
    Listeners: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(
        z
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
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              ),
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
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int().min(1).max(65535),
              ),
              z.any().meta({ description: 'The port on which the instance is listening.' }),
            ),
            SSLCertificateId: z
              .intersection(
                SSLCertificateIdSchema,
                z
                  .any()
                  .meta({
                    description: 'The Amazon Resource Name (ARN) of the server certificate.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              '<p>Information about a listener.</p> <p>For information about the protocols and the ports supported by Elastic Load Balancing, see <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/classic/elb-listener-config.html">Listeners for Your Classic Load Balancer</a> in the <i>Classic Load Balancers Guide</i>.</p>',
          }),
      ),
    ),
    Action: z.literal('CreateLoadBalancerListeners'),
    Version: z.literal('2012-06-01'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionCreateLoadBalancerListenersHandler = defineHandler({
  query: z.object({
    Action: z.literal('CreateLoadBalancerListeners'),
    Version: z.literal('2012-06-01'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionCreateLoadBalancerPolicyHandler = defineHandler({
  query: z.object({
    LoadBalancerName: z.string(),
    PolicyName: z.string(),
    PolicyTypeName: z.string(),
    PolicyAttributes: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(PolicyAttributeSchema),
      )
      .exactOptional(),
    Action: z.literal('CreateLoadBalancerPolicy'),
    Version: z.literal('2012-06-01'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionCreateLoadBalancerPolicyHandler = defineHandler({
  query: z.object({
    Action: z.literal('CreateLoadBalancerPolicy'),
    Version: z.literal('2012-06-01'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionDeleteLoadBalancerHandler = defineHandler({
  query: z.object({
    LoadBalancerName: z.string(),
    Action: z.literal('DeleteLoadBalancer'),
    Version: z.literal('2012-06-01'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionDeleteLoadBalancerHandler = defineHandler({
  query: z.object({ Action: z.literal('DeleteLoadBalancer'), Version: z.literal('2012-06-01') }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionDeleteLoadBalancerListenersHandler = defineHandler({
  query: z.object({
    LoadBalancerName: z.string(),
    LoadBalancerPorts: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(
        z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      ),
    ),
    Action: z.literal('DeleteLoadBalancerListeners'),
    Version: z.literal('2012-06-01'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionDeleteLoadBalancerListenersHandler = defineHandler({
  query: z.object({
    Action: z.literal('DeleteLoadBalancerListeners'),
    Version: z.literal('2012-06-01'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionDeleteLoadBalancerPolicyHandler = defineHandler({
  query: z.object({
    LoadBalancerName: z.string(),
    PolicyName: z.string(),
    Action: z.literal('DeleteLoadBalancerPolicy'),
    Version: z.literal('2012-06-01'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionDeleteLoadBalancerPolicyHandler = defineHandler({
  query: z.object({
    Action: z.literal('DeleteLoadBalancerPolicy'),
    Version: z.literal('2012-06-01'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionDeregisterInstancesFromLoadBalancerHandler = defineHandler({
  query: z.object({
    LoadBalancerName: z.string(),
    Instances: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(InstanceSchema),
    ),
    Action: z.literal('DeregisterInstancesFromLoadBalancer'),
    Version: z.literal('2012-06-01'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionDeregisterInstancesFromLoadBalancerHandler = defineHandler({
  query: z.object({
    Action: z.literal('DeregisterInstancesFromLoadBalancer'),
    Version: z.literal('2012-06-01'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionDescribeAccountLimitsHandler = defineHandler({
  query: z.object({
    Marker: z.string().exactOptional(),
    PageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(400),
      )
      .exactOptional(),
    Action: z.literal('DescribeAccountLimits'),
    Version: z.literal('2012-06-01'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionDescribeAccountLimitsHandler = defineHandler({
  query: z.object({ Action: z.literal('DescribeAccountLimits'), Version: z.literal('2012-06-01') }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionDescribeInstanceHealthHandler = defineHandler({
  query: z.object({
    LoadBalancerName: z.string(),
    Instances: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(InstanceSchema),
      )
      .exactOptional(),
    Action: z.literal('DescribeInstanceHealth'),
    Version: z.literal('2012-06-01'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionDescribeInstanceHealthHandler = defineHandler({
  query: z.object({
    Action: z.literal('DescribeInstanceHealth'),
    Version: z.literal('2012-06-01'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionDescribeLoadBalancerAttributesHandler = defineHandler({
  query: z.object({
    LoadBalancerName: z.string(),
    Action: z.literal('DescribeLoadBalancerAttributes'),
    Version: z.literal('2012-06-01'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionDescribeLoadBalancerAttributesHandler = defineHandler({
  query: z.object({
    Action: z.literal('DescribeLoadBalancerAttributes'),
    Version: z.literal('2012-06-01'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionDescribeLoadBalancerPoliciesHandler = defineHandler({
  query: z.object({
    LoadBalancerName: z.string().exactOptional(),
    PolicyNames: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(PolicyNameSchema),
      )
      .exactOptional(),
    Action: z.literal('DescribeLoadBalancerPolicies'),
    Version: z.literal('2012-06-01'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionDescribeLoadBalancerPoliciesHandler = defineHandler({
  query: z.object({
    Action: z.literal('DescribeLoadBalancerPolicies'),
    Version: z.literal('2012-06-01'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionDescribeLoadBalancerPolicyTypesHandler = defineHandler({
  query: z.object({
    PolicyTypeNames: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(PolicyTypeNameSchema),
      )
      .exactOptional(),
    Action: z.literal('DescribeLoadBalancerPolicyTypes'),
    Version: z.literal('2012-06-01'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionDescribeLoadBalancerPolicyTypesHandler = defineHandler({
  query: z.object({
    Action: z.literal('DescribeLoadBalancerPolicyTypes'),
    Version: z.literal('2012-06-01'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionDescribeLoadBalancersHandler = defineHandler({
  query: z.object({
    LoadBalancerNames: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(AccessPointNameSchema),
      )
      .exactOptional(),
    Marker: z.string().exactOptional(),
    PageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(400),
      )
      .exactOptional(),
    Action: z.literal('DescribeLoadBalancers'),
    Version: z.literal('2012-06-01'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionDescribeLoadBalancersHandler = defineHandler({
  query: z.object({
    Marker: z.string().exactOptional(),
    Action: z.literal('DescribeLoadBalancers'),
    Version: z.literal('2012-06-01'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionDescribeTagsHandler = defineHandler({
  query: z.object({
    LoadBalancerNames: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(AccessPointNameSchema).min(1).max(20),
    ),
    Action: z.literal('DescribeTags'),
    Version: z.literal('2012-06-01'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionDescribeTagsHandler = defineHandler({
  query: z.object({ Action: z.literal('DescribeTags'), Version: z.literal('2012-06-01') }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionDetachLoadBalancerFromSubnetsHandler = defineHandler({
  query: z.object({
    LoadBalancerName: z.string(),
    Subnets: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(SubnetIdSchema),
    ),
    Action: z.literal('DetachLoadBalancerFromSubnets'),
    Version: z.literal('2012-06-01'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionDetachLoadBalancerFromSubnetsHandler = defineHandler({
  query: z.object({
    Action: z.literal('DetachLoadBalancerFromSubnets'),
    Version: z.literal('2012-06-01'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionDisableAvailabilityZonesForLoadBalancerHandler = defineHandler({
  query: z.object({
    LoadBalancerName: z.string(),
    AvailabilityZones: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(AvailabilityZoneSchema),
    ),
    Action: z.literal('DisableAvailabilityZonesForLoadBalancer'),
    Version: z.literal('2012-06-01'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionDisableAvailabilityZonesForLoadBalancerHandler = defineHandler({
  query: z.object({
    Action: z.literal('DisableAvailabilityZonesForLoadBalancer'),
    Version: z.literal('2012-06-01'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionEnableAvailabilityZonesForLoadBalancerHandler = defineHandler({
  query: z.object({
    LoadBalancerName: z.string(),
    AvailabilityZones: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(AvailabilityZoneSchema),
    ),
    Action: z.literal('EnableAvailabilityZonesForLoadBalancer'),
    Version: z.literal('2012-06-01'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionEnableAvailabilityZonesForLoadBalancerHandler = defineHandler({
  query: z.object({
    Action: z.literal('EnableAvailabilityZonesForLoadBalancer'),
    Version: z.literal('2012-06-01'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionModifyLoadBalancerAttributesHandler = defineHandler({
  query: z.object({
    LoadBalancerName: z.string(),
    LoadBalancerAttributes: z
      .object({
        CrossZoneLoadBalancing: z
          .intersection(
            z
              .object({
                Enabled: z.intersection(
                  z.stringbool(),
                  z
                    .any()
                    .meta({
                      description:
                        'Specifies whether cross-zone load balancing is enabled for the load balancer.',
                    }),
                ),
              })
              .meta({
                description: 'Information about the <code>CrossZoneLoadBalancing</code> attribute.',
              }),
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
            z
              .object({
                Enabled: z.intersection(
                  z.stringbool(),
                  z
                    .any()
                    .meta({
                      description:
                        'Specifies whether access logs are enabled for the load balancer.',
                    }),
                ),
                S3BucketName: z
                  .intersection(
                    S3BucketNameSchema,
                    z
                      .any()
                      .meta({
                        description:
                          'The name of the Amazon S3 bucket where the access logs are stored.',
                      }),
                  )
                  .exactOptional(),
                EmitInterval: z
                  .intersection(
                    z.preprocess(
                      (val) =>
                        typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                          ? Number(val)
                          : val,
                      z.number().int(),
                    ),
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
              .meta({ description: 'Information about the <code>AccessLog</code> attribute.' }),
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
            z
              .object({
                Enabled: z.intersection(
                  z.stringbool(),
                  z
                    .any()
                    .meta({
                      description:
                        'Specifies whether connection draining is enabled for the load balancer.',
                    }),
                ),
                Timeout: z
                  .intersection(
                    z.preprocess(
                      (val) =>
                        typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                          ? Number(val)
                          : val,
                      z.number().int(),
                    ),
                    z
                      .any()
                      .meta({
                        description:
                          'The maximum time, in seconds, to keep the existing connections open before deregistering the instances.',
                      }),
                  )
                  .exactOptional(),
              })
              .meta({
                description: 'Information about the <code>ConnectionDraining</code> attribute.',
              }),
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
            z
              .object({
                IdleTimeout: z.intersection(
                  z.preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.number().int().min(1).max(3600),
                  ),
                  z
                    .any()
                    .meta({
                      description:
                        'The time, in seconds, that the connection is allowed to be idle (no data has been sent over the connection) before it is closed by the load balancer.',
                    }),
                ),
              })
              .meta({
                description: 'Information about the <code>ConnectionSettings</code> attribute.',
              }),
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
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(AdditionalAttributeSchema).max(10),
            ),
            z.any().meta({ description: 'Any additional attributes.' }),
          )
          .exactOptional(),
      })
      .meta({ description: 'The attributes for a load balancer.' }),
    Action: z.literal('ModifyLoadBalancerAttributes'),
    Version: z.literal('2012-06-01'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionModifyLoadBalancerAttributesHandler = defineHandler({
  query: z.object({
    Action: z.literal('ModifyLoadBalancerAttributes'),
    Version: z.literal('2012-06-01'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionRegisterInstancesWithLoadBalancerHandler = defineHandler({
  query: z.object({
    LoadBalancerName: z.string(),
    Instances: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(InstanceSchema),
    ),
    Action: z.literal('RegisterInstancesWithLoadBalancer'),
    Version: z.literal('2012-06-01'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionRegisterInstancesWithLoadBalancerHandler = defineHandler({
  query: z.object({
    Action: z.literal('RegisterInstancesWithLoadBalancer'),
    Version: z.literal('2012-06-01'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionRemoveTagsHandler = defineHandler({
  query: z.object({
    LoadBalancerNames: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(AccessPointNameSchema),
    ),
    Tags: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(TagKeyOnlySchema).min(1),
    ),
    Action: z.literal('RemoveTags'),
    Version: z.literal('2012-06-01'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionRemoveTagsHandler = defineHandler({
  query: z.object({ Action: z.literal('RemoveTags'), Version: z.literal('2012-06-01') }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionSetLoadBalancerListenerSSLCertificateHandler = defineHandler({
  query: z.object({
    LoadBalancerName: z.string(),
    LoadBalancerPort: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    SSLCertificateId: z.string(),
    Action: z.literal('SetLoadBalancerListenerSSLCertificate'),
    Version: z.literal('2012-06-01'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionSetLoadBalancerListenerSSLCertificateHandler = defineHandler({
  query: z.object({
    Action: z.literal('SetLoadBalancerListenerSSLCertificate'),
    Version: z.literal('2012-06-01'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionSetLoadBalancerPoliciesForBackendServerHandler = defineHandler({
  query: z.object({
    LoadBalancerName: z.string(),
    InstancePort: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    PolicyNames: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(PolicyNameSchema),
    ),
    Action: z.literal('SetLoadBalancerPoliciesForBackendServer'),
    Version: z.literal('2012-06-01'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionSetLoadBalancerPoliciesForBackendServerHandler = defineHandler({
  query: z.object({
    Action: z.literal('SetLoadBalancerPoliciesForBackendServer'),
    Version: z.literal('2012-06-01'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getActionSetLoadBalancerPoliciesOfListenerHandler = defineHandler({
  query: z.object({
    LoadBalancerName: z.string(),
    LoadBalancerPort: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    PolicyNames: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(PolicyNameSchema),
    ),
    Action: z.literal('SetLoadBalancerPoliciesOfListener'),
    Version: z.literal('2012-06-01'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postActionSetLoadBalancerPoliciesOfListenerHandler = defineHandler({
  query: z.object({
    Action: z.literal('SetLoadBalancerPoliciesOfListener'),
    Version: z.literal('2012-06-01'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})
