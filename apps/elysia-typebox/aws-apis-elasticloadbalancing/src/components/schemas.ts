import { t } from 'elysia'

export const AddTagsOutputSchema = t.Object({}, { description: 'Contains the output of AddTags.' })

export const AccessPointNameSchema = t.String()

export const TagKeySchema = t.String({
  pattern: '^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$',
  minLength: 1,
  maxLength: 128,
})

export const TagValueSchema = t.String({
  pattern: '^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$',
  minLength: 0,
  maxLength: 256,
})

export const TagSchema = t.Object(
  {
    Key: t.Intersect([TagKeySchema, t.Unknown()]),
    Value: t.Optional(t.Intersect([TagValueSchema, t.Unknown()])),
  },
  { description: 'Information about a tag.' },
)

export const AccessPointNotFoundExceptionSchema = t.Unknown()

export const TooManyTagsExceptionSchema = t.Unknown()

export const DuplicateTagKeysExceptionSchema = t.Unknown()

export const SecurityGroupIdSchema = t.String()

export const SecurityGroupsSchema = t.Array(SecurityGroupIdSchema)

export const ApplySecurityGroupsToLoadBalancerOutputSchema = t.Object(
  { SecurityGroups: t.Optional(t.Intersect([SecurityGroupsSchema, t.Unknown()])) },
  {
    example: { SecurityGroups: ['sg-fc448899'] },
    description: 'Contains the output of ApplySecurityGroupsToLoadBalancer.',
  },
)

export const InvalidConfigurationRequestExceptionSchema = t.Unknown()

export const InvalidSecurityGroupExceptionSchema = t.Unknown()

export const SubnetIdSchema = t.String()

export const SubnetsSchema = t.Array(SubnetIdSchema)

export const AttachLoadBalancerToSubnetsOutputSchema = t.Object(
  { Subnets: t.Optional(t.Intersect([SubnetsSchema, t.Unknown()])) },
  {
    example: { Subnets: ['subnet-15aaab61', 'subnet-0ecac448'] },
    description: 'Contains the output of AttachLoadBalancerToSubnets.',
  },
)

export const SubnetNotFoundExceptionSchema = t.Unknown()

export const InvalidSubnetExceptionSchema = t.Unknown()

export const HealthCheckTargetSchema = t.String()

export const HealthCheckIntervalSchema = t.Integer({ minimum: 5, maximum: 300 })

export const HealthCheckTimeoutSchema = t.Integer({ minimum: 2, maximum: 60 })

export const UnhealthyThresholdSchema = t.Integer({ minimum: 2, maximum: 10 })

export const HealthyThresholdSchema = t.Integer({ minimum: 2, maximum: 10 })

export const HealthCheckSchema = t.Object(
  {
    Target: t.Intersect([HealthCheckTargetSchema, t.Unknown()]),
    Interval: t.Intersect([HealthCheckIntervalSchema, t.Unknown()]),
    Timeout: t.Intersect([HealthCheckTimeoutSchema, t.Unknown()]),
    UnhealthyThreshold: t.Intersect([UnhealthyThresholdSchema, t.Unknown()]),
    HealthyThreshold: t.Intersect([HealthyThresholdSchema, t.Unknown()]),
  },
  { description: 'Information about a health check.' },
)

export const ConfigureHealthCheckOutputSchema = t.Object(
  { HealthCheck: t.Optional(t.Intersect([HealthCheckSchema, t.Unknown()])) },
  {
    example: {
      HealthCheck: {
        HealthyThreshold: 2,
        Interval: 30,
        Target: 'HTTP:80/png',
        Timeout: 3,
        UnhealthyThreshold: 2,
      },
    },
    description: 'Contains the output of ConfigureHealthCheck.',
  },
)

export const CreateAppCookieStickinessPolicyOutputSchema = t.Object(
  {},
  { description: 'Contains the output for CreateAppCookieStickinessPolicy.' },
)

export const DuplicatePolicyNameExceptionSchema = t.Unknown()

export const TooManyPoliciesExceptionSchema = t.Unknown()

export const CreateLBCookieStickinessPolicyOutputSchema = t.Object(
  {},
  { description: 'Contains the output for CreateLBCookieStickinessPolicy.' },
)

export const DNSNameSchema = t.String()

export const CreateAccessPointOutputSchema = t.Object(
  { DNSName: t.Optional(t.Intersect([DNSNameSchema, t.Unknown()])) },
  {
    example: { DNSName: 'internal-my-load-balancer-123456789.us-west-2.elb.amazonaws.com' },
    description: 'Contains the output for CreateLoadBalancer.',
  },
)

export const ProtocolSchema = t.String()

export const AccessPointPortSchema = t.Integer({ maximum: 9007199254740991 })

export const InstancePortSchema = t.Integer({ minimum: 1, maximum: 65535 })

export const SSLCertificateIdSchema = t.String()

export const ListenerSchema = t.Object(
  {
    Protocol: t.Intersect([ProtocolSchema, t.Unknown()]),
    LoadBalancerPort: t.Intersect([AccessPointPortSchema, t.Unknown()]),
    InstanceProtocol: t.Optional(t.Intersect([ProtocolSchema, t.Unknown()])),
    InstancePort: t.Intersect([InstancePortSchema, t.Unknown()]),
    SSLCertificateId: t.Optional(t.Intersect([SSLCertificateIdSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Information about a listener.</p> <p>For information about the protocols and the ports supported by Elastic Load Balancing, see <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/classic/elb-listener-config.html">Listeners for Your Classic Load Balancer</a> in the <i>Classic Load Balancers Guide</i>.</p>',
  },
)

export const AvailabilityZoneSchema = t.String()

export const DuplicateAccessPointNameExceptionSchema = t.Unknown()

export const TooManyAccessPointsExceptionSchema = t.Unknown()

export const CertificateNotFoundExceptionSchema = t.Unknown()

export const InvalidSchemeExceptionSchema = t.Unknown()

export const UnsupportedProtocolExceptionSchema = t.Unknown()

export const OperationNotPermittedExceptionSchema = t.Unknown()

export const CreateLoadBalancerListenerOutputSchema = t.Object(
  {},
  { description: 'Contains the parameters for CreateLoadBalancerListener.' },
)

export const DuplicateListenerExceptionSchema = t.Unknown()

export const CreateLoadBalancerPolicyOutputSchema = t.Object(
  {},
  { description: 'Contains the output of CreateLoadBalancerPolicy.' },
)

export const AttributeNameSchema = t.String()

export const AttributeValueSchema = t.String()

export const PolicyAttributeSchema = t.Object(
  {
    AttributeName: t.Optional(t.Intersect([AttributeNameSchema, t.Unknown()])),
    AttributeValue: t.Optional(t.Intersect([AttributeValueSchema, t.Unknown()])),
  },
  { description: 'Information about a policy attribute.' },
)

export const PolicyTypeNotFoundExceptionSchema = t.Unknown()

export const DeleteAccessPointOutputSchema = t.Object(
  {},
  { description: 'Contains the output of DeleteLoadBalancer.' },
)

export const DeleteLoadBalancerListenerOutputSchema = t.Object(
  {},
  { description: 'Contains the output of DeleteLoadBalancerListeners.' },
)

export const DeleteLoadBalancerPolicyOutputSchema = t.Object(
  {},
  { description: 'Contains the output of DeleteLoadBalancerPolicy.' },
)

export const InstanceIdSchema = t.String()

export const InstanceSchema = t.Object(
  { InstanceId: t.Optional(t.Intersect([InstanceIdSchema, t.Unknown()])) },
  { description: 'The ID of an EC2 instance.' },
)

export const InstancesSchema = t.Array(InstanceSchema)

export const DeregisterEndPointsOutputSchema = t.Object(
  { Instances: t.Optional(t.Intersect([InstancesSchema, t.Unknown()])) },
  {
    example: { Instances: [{ InstanceId: 'i-207d9717' }, { InstanceId: 'i-afefb49b' }] },
    description: 'Contains the output of DeregisterInstancesFromLoadBalancer.',
  },
)

export const InvalidEndPointExceptionSchema = t.Unknown()

export const NameSchema = t.String()

export const MaxSchema = t.String()

export const LimitSchema = t.Object(
  {
    Name: t.Optional(t.Intersect([NameSchema, t.Unknown()])),
    Max: t.Optional(t.Intersect([MaxSchema, t.Unknown()])),
  },
  {
    description: 'Information about an Elastic Load Balancing resource limit for your AWS account.',
  },
)

export const LimitsSchema = t.Array(LimitSchema)

export const MarkerSchema = t.String()

export const DescribeAccountLimitsOutputSchema = t.Object({
  Limits: t.Optional(t.Intersect([LimitsSchema, t.Unknown()])),
  NextMarker: t.Optional(t.Intersect([MarkerSchema, t.Unknown()])),
})

export const StateSchema = t.String()

export const ReasonCodeSchema = t.String()

export const DescriptionSchema = t.String()

export const InstanceStateSchema = t.Object(
  {
    InstanceId: t.Optional(t.Intersect([InstanceIdSchema, t.Unknown()])),
    State: t.Optional(t.Intersect([StateSchema, t.Unknown()])),
    ReasonCode: t.Optional(t.Intersect([ReasonCodeSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
  },
  { description: 'Information about the state of an EC2 instance.' },
)

export const InstanceStatesSchema = t.Array(InstanceStateSchema)

export const DescribeEndPointStateOutputSchema = t.Object(
  { InstanceStates: t.Optional(t.Intersect([InstanceStatesSchema, t.Unknown()])) },
  {
    example: {
      InstanceStates: [
        { Description: 'N/A', InstanceId: 'i-207d9717', ReasonCode: 'N/A', State: 'InService' },
        { Description: 'N/A', InstanceId: 'i-afefb49b', ReasonCode: 'N/A', State: 'InService' },
      ],
    },
    description: 'Contains the output for DescribeInstanceHealth.',
  },
)

export const CrossZoneLoadBalancingEnabledSchema = t.Boolean()

export const CrossZoneLoadBalancingSchema = t.Object(
  { Enabled: t.Intersect([CrossZoneLoadBalancingEnabledSchema, t.Unknown()]) },
  { description: 'Information about the <code>CrossZoneLoadBalancing</code> attribute.' },
)

export const AccessLogEnabledSchema = t.Boolean()

export const S3BucketNameSchema = t.String()

export const AccessLogIntervalSchema = t.Integer({ maximum: 9007199254740991 })

export const AccessLogPrefixSchema = t.String()

export const AccessLogSchema = t.Object(
  {
    Enabled: t.Intersect([AccessLogEnabledSchema, t.Unknown()]),
    S3BucketName: t.Optional(t.Intersect([S3BucketNameSchema, t.Unknown()])),
    EmitInterval: t.Optional(t.Intersect([AccessLogIntervalSchema, t.Unknown()])),
    S3BucketPrefix: t.Optional(t.Intersect([AccessLogPrefixSchema, t.Unknown()])),
  },
  { description: 'Information about the <code>AccessLog</code> attribute.' },
)

export const ConnectionDrainingEnabledSchema = t.Boolean()

export const ConnectionDrainingTimeoutSchema = t.Integer({ maximum: 9007199254740991 })

export const ConnectionDrainingSchema = t.Object(
  {
    Enabled: t.Intersect([ConnectionDrainingEnabledSchema, t.Unknown()]),
    Timeout: t.Optional(t.Intersect([ConnectionDrainingTimeoutSchema, t.Unknown()])),
  },
  { description: 'Information about the <code>ConnectionDraining</code> attribute.' },
)

export const IdleTimeoutSchema = t.Integer({ minimum: 1, maximum: 3600 })

export const ConnectionSettingsSchema = t.Object(
  { IdleTimeout: t.Intersect([IdleTimeoutSchema, t.Unknown()]) },
  { description: 'Information about the <code>ConnectionSettings</code> attribute.' },
)

export const AdditionalAttributeKeySchema = t.String({ pattern: '^[a-zA-Z0-9.]+$', maxLength: 256 })

export const AdditionalAttributeValueSchema = t.String({
  pattern: '^[a-zA-Z0-9.]+$',
  maxLength: 256,
})

export const AdditionalAttributeSchema = t.Object(
  {
    Key: t.Optional(t.Intersect([AdditionalAttributeKeySchema, t.Unknown()])),
    Value: t.Optional(t.Intersect([AdditionalAttributeValueSchema, t.Unknown()])),
  },
  { description: 'Information about additional load balancer attributes.' },
)

export const AdditionalAttributesSchema = t.Array(AdditionalAttributeSchema, { maxItems: 10 })

export const LoadBalancerAttributesSchema = t.Object(
  {
    CrossZoneLoadBalancing: t.Optional(t.Intersect([CrossZoneLoadBalancingSchema, t.Unknown()])),
    AccessLog: t.Optional(t.Intersect([AccessLogSchema, t.Unknown()])),
    ConnectionDraining: t.Optional(t.Intersect([ConnectionDrainingSchema, t.Unknown()])),
    ConnectionSettings: t.Optional(t.Intersect([ConnectionSettingsSchema, t.Unknown()])),
    AdditionalAttributes: t.Optional(t.Intersect([AdditionalAttributesSchema, t.Unknown()])),
  },
  { description: 'The attributes for a load balancer.' },
)

export const DescribeLoadBalancerAttributesOutputSchema = t.Object(
  { LoadBalancerAttributes: t.Optional(t.Intersect([LoadBalancerAttributesSchema, t.Unknown()])) },
  {
    example: {
      LoadBalancerAttributes: {
        AccessLog: { Enabled: false },
        ConnectionDraining: { Enabled: false, Timeout: 300 },
        ConnectionSettings: { IdleTimeout: 60 },
        CrossZoneLoadBalancing: { Enabled: false },
      },
    },
    description: 'Contains the output of DescribeLoadBalancerAttributes.',
  },
)

export const LoadBalancerAttributeNotFoundExceptionSchema = t.Unknown()

export const PolicyNameSchema = t.String()

export const PolicyTypeNameSchema = t.String()

export const PolicyAttributeDescriptionSchema = t.Object(
  {
    AttributeName: t.Optional(t.Intersect([AttributeNameSchema, t.Unknown()])),
    AttributeValue: t.Optional(t.Intersect([AttributeValueSchema, t.Unknown()])),
  },
  { description: 'Information about a policy attribute.' },
)

export const PolicyAttributeDescriptionsSchema = t.Array(PolicyAttributeDescriptionSchema)

export const PolicyDescriptionSchema = t.Object(
  {
    PolicyName: t.Optional(t.Intersect([PolicyNameSchema, t.Unknown()])),
    PolicyTypeName: t.Optional(t.Intersect([PolicyTypeNameSchema, t.Unknown()])),
    PolicyAttributeDescriptions: t.Optional(
      t.Intersect([PolicyAttributeDescriptionsSchema, t.Unknown()]),
    ),
  },
  { description: 'Information about a policy.' },
)

export const PolicyDescriptionsSchema = t.Array(PolicyDescriptionSchema)

export const DescribeLoadBalancerPoliciesOutputSchema = t.Object(
  { PolicyDescriptions: t.Optional(t.Intersect([PolicyDescriptionsSchema, t.Unknown()])) },
  {
    example: {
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
    description: 'Contains the output of DescribeLoadBalancerPolicies.',
  },
)

export const PolicyNotFoundExceptionSchema = t.Unknown()

export const AttributeTypeSchema = t.String()

export const DefaultValueSchema = t.String()

export const CardinalitySchema = t.String()

export const PolicyAttributeTypeDescriptionSchema = t.Object(
  {
    AttributeName: t.Optional(t.Intersect([AttributeNameSchema, t.Unknown()])),
    AttributeType: t.Optional(t.Intersect([AttributeTypeSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
    DefaultValue: t.Optional(t.Intersect([DefaultValueSchema, t.Unknown()])),
    Cardinality: t.Optional(t.Intersect([CardinalitySchema, t.Unknown()])),
  },
  { description: 'Information about a policy attribute type.' },
)

export const PolicyAttributeTypeDescriptionsSchema = t.Array(PolicyAttributeTypeDescriptionSchema)

export const PolicyTypeDescriptionSchema = t.Object(
  {
    PolicyTypeName: t.Optional(t.Intersect([PolicyTypeNameSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
    PolicyAttributeTypeDescriptions: t.Optional(
      t.Intersect([PolicyAttributeTypeDescriptionsSchema, t.Unknown()]),
    ),
  },
  { description: 'Information about a policy type.' },
)

export const PolicyTypeDescriptionsSchema = t.Array(PolicyTypeDescriptionSchema)

export const DescribeLoadBalancerPolicyTypesOutputSchema = t.Object(
  { PolicyTypeDescriptions: t.Optional(t.Intersect([PolicyTypeDescriptionsSchema, t.Unknown()])) },
  {
    example: {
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
    description: 'Contains the output of DescribeLoadBalancerPolicyTypes.',
  },
)

export const PolicyNamesSchema = t.Array(PolicyNameSchema)

export const ListenerDescriptionSchema = t.Object(
  {
    Listener: t.Optional(t.Intersect([ListenerSchema, t.Unknown()])),
    PolicyNames: t.Optional(t.Intersect([PolicyNamesSchema, t.Unknown()])),
  },
  { description: 'The policies enabled for a listener.' },
)

export const ListenerDescriptionsSchema = t.Array(ListenerDescriptionSchema)

export const CookieNameSchema = t.String()

export const AppCookieStickinessPolicySchema = t.Object(
  {
    PolicyName: t.Optional(t.Intersect([PolicyNameSchema, t.Unknown()])),
    CookieName: t.Optional(t.Intersect([CookieNameSchema, t.Unknown()])),
  },
  { description: 'Information about a policy for application-controlled session stickiness.' },
)

export const AppCookieStickinessPoliciesSchema = t.Array(AppCookieStickinessPolicySchema)

export const CookieExpirationPeriodSchema = t.Integer({ maximum: 9007199254740991 })

export const LBCookieStickinessPolicySchema = t.Object(
  {
    PolicyName: t.Optional(t.Intersect([PolicyNameSchema, t.Unknown()])),
    CookieExpirationPeriod: t.Optional(t.Intersect([CookieExpirationPeriodSchema, t.Unknown()])),
  },
  { description: 'Information about a policy for duration-based session stickiness.' },
)

export const LBCookieStickinessPoliciesSchema = t.Array(LBCookieStickinessPolicySchema)

export const PoliciesSchema = t.Object(
  {
    AppCookieStickinessPolicies: t.Optional(
      t.Intersect([AppCookieStickinessPoliciesSchema, t.Unknown()]),
    ),
    LBCookieStickinessPolicies: t.Optional(
      t.Intersect([LBCookieStickinessPoliciesSchema, t.Unknown()]),
    ),
    OtherPolicies: t.Optional(t.Intersect([PolicyNamesSchema, t.Unknown()])),
  },
  { description: 'The policies for a load balancer.' },
)

export const BackendServerDescriptionSchema = t.Object(
  {
    InstancePort: t.Optional(t.Intersect([InstancePortSchema, t.Unknown()])),
    PolicyNames: t.Optional(t.Intersect([PolicyNamesSchema, t.Unknown()])),
  },
  { description: 'Information about the configuration of an EC2 instance.' },
)

export const BackendServerDescriptionsSchema = t.Array(BackendServerDescriptionSchema)

export const AvailabilityZonesSchema = t.Array(AvailabilityZoneSchema)

export const VPCIdSchema = t.String()

export const SecurityGroupOwnerAliasSchema = t.String()

export const SecurityGroupNameSchema = t.String()

export const SourceSecurityGroupSchema = t.Object(
  {
    OwnerAlias: t.Optional(t.Intersect([SecurityGroupOwnerAliasSchema, t.Unknown()])),
    GroupName: t.Optional(t.Intersect([SecurityGroupNameSchema, t.Unknown()])),
  },
  { description: 'Information about a source security group.' },
)

export const CreatedTimeSchema = t.Date()

export const LoadBalancerSchemeSchema = t.String()

export const LoadBalancerDescriptionSchema = t.Object(
  {
    LoadBalancerName: t.Optional(t.Intersect([AccessPointNameSchema, t.Unknown()])),
    DNSName: t.Optional(t.Intersect([DNSNameSchema, t.Unknown()])),
    CanonicalHostedZoneName: t.Optional(t.Intersect([DNSNameSchema, t.Unknown()])),
    CanonicalHostedZoneNameID: t.Optional(t.Intersect([DNSNameSchema, t.Unknown()])),
    ListenerDescriptions: t.Optional(t.Intersect([ListenerDescriptionsSchema, t.Unknown()])),
    Policies: t.Optional(t.Intersect([PoliciesSchema, t.Unknown()])),
    BackendServerDescriptions: t.Optional(
      t.Intersect([BackendServerDescriptionsSchema, t.Unknown()]),
    ),
    AvailabilityZones: t.Optional(t.Intersect([AvailabilityZonesSchema, t.Unknown()])),
    Subnets: t.Optional(t.Intersect([SubnetsSchema, t.Unknown()])),
    VPCId: t.Optional(t.Intersect([VPCIdSchema, t.Unknown()])),
    Instances: t.Optional(t.Intersect([InstancesSchema, t.Unknown()])),
    HealthCheck: t.Optional(t.Intersect([HealthCheckSchema, t.Unknown()])),
    SourceSecurityGroup: t.Optional(t.Intersect([SourceSecurityGroupSchema, t.Unknown()])),
    SecurityGroups: t.Optional(t.Intersect([SecurityGroupsSchema, t.Unknown()])),
    CreatedTime: t.Optional(t.Intersect([CreatedTimeSchema, t.Unknown()])),
    Scheme: t.Optional(t.Intersect([LoadBalancerSchemeSchema, t.Unknown()])),
  },
  { description: 'Information about a load balancer.' },
)

export const LoadBalancerDescriptionsSchema = t.Array(LoadBalancerDescriptionSchema)

export const DescribeAccessPointsOutputSchema = t.Object(
  {
    LoadBalancerDescriptions: t.Optional(
      t.Intersect([LoadBalancerDescriptionsSchema, t.Unknown()]),
    ),
    NextMarker: t.Optional(t.Intersect([MarkerSchema, t.Unknown()])),
  },
  {
    example: {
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
    description: 'Contains the parameters for DescribeLoadBalancers.',
  },
)

export const DependencyThrottleExceptionSchema = t.Unknown()

export const TagListSchema = t.Array(TagSchema, { minItems: 1 })

export const TagDescriptionSchema = t.Object(
  {
    LoadBalancerName: t.Optional(t.Intersect([AccessPointNameSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { description: 'The tags associated with a load balancer.' },
)

export const TagDescriptionsSchema = t.Array(TagDescriptionSchema)

export const DescribeTagsOutputSchema = t.Object(
  { TagDescriptions: t.Optional(t.Intersect([TagDescriptionsSchema, t.Unknown()])) },
  {
    example: {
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
    description: 'Contains the output for DescribeTags.',
  },
)

export const DetachLoadBalancerFromSubnetsOutputSchema = t.Object(
  { Subnets: t.Optional(t.Intersect([SubnetsSchema, t.Unknown()])) },
  {
    example: { Subnets: ['subnet-15aaab61'] },
    description: 'Contains the output of DetachLoadBalancerFromSubnets.',
  },
)

export const RemoveAvailabilityZonesOutputSchema = t.Object(
  { AvailabilityZones: t.Optional(t.Intersect([AvailabilityZonesSchema, t.Unknown()])) },
  {
    example: { AvailabilityZones: ['us-west-2b'] },
    description: 'Contains the output for DisableAvailabilityZonesForLoadBalancer.',
  },
)

export const AddAvailabilityZonesOutputSchema = t.Object(
  { AvailabilityZones: t.Optional(t.Intersect([AvailabilityZonesSchema, t.Unknown()])) },
  {
    example: { AvailabilityZones: ['us-west-2a', 'us-west-2b'] },
    description: 'Contains the output of EnableAvailabilityZonesForLoadBalancer.',
  },
)

export const ModifyLoadBalancerAttributesOutputSchema = t.Object(
  {
    LoadBalancerName: t.Optional(t.Intersect([AccessPointNameSchema, t.Unknown()])),
    LoadBalancerAttributes: t.Optional(t.Intersect([LoadBalancerAttributesSchema, t.Unknown()])),
  },
  {
    example: {
      LoadBalancerAttributes: { ConnectionDraining: { Enabled: true, Timeout: 300 } },
      LoadBalancerName: 'my-load-balancer',
    },
    description: 'Contains the output of ModifyLoadBalancerAttributes.',
  },
)

export const RegisterEndPointsOutputSchema = t.Object(
  { Instances: t.Optional(t.Intersect([InstancesSchema, t.Unknown()])) },
  {
    example: {
      Instances: [
        { InstanceId: 'i-d6f6fae3' },
        { InstanceId: 'i-207d9717' },
        { InstanceId: 'i-afefb49b' },
      ],
    },
    description: 'Contains the output of RegisterInstancesWithLoadBalancer.',
  },
)

export const RemoveTagsOutputSchema = t.Object(
  {},
  { description: 'Contains the output of RemoveTags.' },
)

export const TagKeyOnlySchema = t.Object(
  { Key: t.Optional(t.Intersect([TagKeySchema, t.Unknown()])) },
  { description: 'The key of a tag.' },
)

export const SetLoadBalancerListenerSSLCertificateOutputSchema = t.Object(
  {},
  { description: 'Contains the output of SetLoadBalancerListenerSSLCertificate.' },
)

export const ListenerNotFoundExceptionSchema = t.Unknown()

export const SetLoadBalancerPoliciesForBackendServerOutputSchema = t.Object(
  {},
  { description: 'Contains the output of SetLoadBalancerPoliciesForBackendServer.' },
)

export const SetLoadBalancerPoliciesOfListenerOutputSchema = t.Object(
  {},
  { description: 'Contains the output of SetLoadBalancePoliciesOfListener.' },
)

export const AddAvailabilityZonesInputSchema = t.Object(
  {
    LoadBalancerName: t.Intersect([AccessPointNameSchema, t.Unknown()]),
    AvailabilityZones: t.Intersect([AvailabilityZonesSchema, t.Unknown()]),
  },
  {
    title: 'AddAvailabilityZonesInput',
    description: 'Contains the parameters for EnableAvailabilityZonesForLoadBalancer.',
  },
)

export const LoadBalancerNamesSchema = t.Array(AccessPointNameSchema)

export const AddTagsInputSchema = t.Object(
  {
    LoadBalancerNames: t.Intersect([LoadBalancerNamesSchema, t.Unknown()]),
    Tags: t.Intersect([TagListSchema, t.Unknown()]),
  },
  { title: 'AddTagsInput', description: 'Contains the parameters for AddTags.' },
)

export const ApplySecurityGroupsToLoadBalancerInputSchema = t.Object(
  {
    LoadBalancerName: t.Intersect([AccessPointNameSchema, t.Unknown()]),
    SecurityGroups: t.Intersect([SecurityGroupsSchema, t.Unknown()]),
  },
  {
    title: 'ApplySecurityGroupsToLoadBalancerInput',
    description: 'Contains the parameters for ApplySecurityGroupsToLoadBalancer.',
  },
)

export const AttachLoadBalancerToSubnetsInputSchema = t.Object(
  {
    LoadBalancerName: t.Intersect([AccessPointNameSchema, t.Unknown()]),
    Subnets: t.Intersect([SubnetsSchema, t.Unknown()]),
  },
  {
    title: 'AttachLoadBalancerToSubnetsInput',
    description: 'Contains the parameters for AttachLoaBalancerToSubnets.',
  },
)

export const ConfigureHealthCheckInputSchema = t.Object(
  {
    LoadBalancerName: t.Intersect([AccessPointNameSchema, t.Unknown()]),
    HealthCheck: t.Intersect([HealthCheckSchema, t.Unknown()]),
  },
  {
    title: 'ConfigureHealthCheckInput',
    description: 'Contains the parameters for ConfigureHealthCheck.',
  },
)

export const ListenersSchema = t.Array(ListenerSchema)

export const CreateAccessPointInputSchema = t.Object(
  {
    LoadBalancerName: t.Intersect([AccessPointNameSchema, t.Unknown()]),
    Listeners: t.Intersect([ListenersSchema, t.Unknown()]),
    AvailabilityZones: t.Optional(t.Intersect([AvailabilityZonesSchema, t.Unknown()])),
    Subnets: t.Optional(t.Intersect([SubnetsSchema, t.Unknown()])),
    SecurityGroups: t.Optional(t.Intersect([SecurityGroupsSchema, t.Unknown()])),
    Scheme: t.Optional(t.Intersect([LoadBalancerSchemeSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  {
    title: 'CreateAccessPointInput',
    description: 'Contains the parameters for CreateLoadBalancer.',
  },
)

export const CreateAppCookieStickinessPolicyInputSchema = t.Object(
  {
    LoadBalancerName: t.Intersect([AccessPointNameSchema, t.Unknown()]),
    PolicyName: t.Intersect([PolicyNameSchema, t.Unknown()]),
    CookieName: t.Intersect([CookieNameSchema, t.Unknown()]),
  },
  {
    title: 'CreateAppCookieStickinessPolicyInput',
    description: 'Contains the parameters for CreateAppCookieStickinessPolicy.',
  },
)

export const CreateLBCookieStickinessPolicyInputSchema = t.Object(
  {
    LoadBalancerName: t.Intersect([AccessPointNameSchema, t.Unknown()]),
    PolicyName: t.Intersect([PolicyNameSchema, t.Unknown()]),
    CookieExpirationPeriod: t.Optional(t.Intersect([CookieExpirationPeriodSchema, t.Unknown()])),
  },
  {
    title: 'CreateLBCookieStickinessPolicyInput',
    description: 'Contains the parameters for CreateLBCookieStickinessPolicy.',
  },
)

export const CreateLoadBalancerListenerInputSchema = t.Object(
  {
    LoadBalancerName: t.Intersect([AccessPointNameSchema, t.Unknown()]),
    Listeners: t.Intersect([ListenersSchema, t.Unknown()]),
  },
  {
    title: 'CreateLoadBalancerListenerInput',
    description: 'Contains the parameters for CreateLoadBalancerListeners.',
  },
)

export const PolicyAttributesSchema = t.Array(PolicyAttributeSchema)

export const CreateLoadBalancerPolicyInputSchema = t.Object(
  {
    LoadBalancerName: t.Intersect([AccessPointNameSchema, t.Unknown()]),
    PolicyName: t.Intersect([PolicyNameSchema, t.Unknown()]),
    PolicyTypeName: t.Intersect([PolicyTypeNameSchema, t.Unknown()]),
    PolicyAttributes: t.Optional(t.Intersect([PolicyAttributesSchema, t.Unknown()])),
  },
  {
    title: 'CreateLoadBalancerPolicyInput',
    description: 'Contains the parameters for CreateLoadBalancerPolicy.',
  },
)

export const DeleteAccessPointInputSchema = t.Object(
  { LoadBalancerName: t.Intersect([AccessPointNameSchema, t.Unknown()]) },
  {
    title: 'DeleteAccessPointInput',
    description: 'Contains the parameters for DeleteLoadBalancer.',
  },
)

export const PortsSchema = t.Array(AccessPointPortSchema)

export const DeleteLoadBalancerListenerInputSchema = t.Object(
  {
    LoadBalancerName: t.Intersect([AccessPointNameSchema, t.Unknown()]),
    LoadBalancerPorts: t.Intersect([PortsSchema, t.Unknown()]),
  },
  {
    title: 'DeleteLoadBalancerListenerInput',
    description: 'Contains the parameters for DeleteLoadBalancerListeners.',
  },
)

export const DeleteLoadBalancerPolicyInputSchema = t.Object(
  {
    LoadBalancerName: t.Intersect([AccessPointNameSchema, t.Unknown()]),
    PolicyName: t.Intersect([PolicyNameSchema, t.Unknown()]),
  },
  {
    title: 'DeleteLoadBalancerPolicyInput',
    description: 'Contains the parameters for DeleteLoadBalancerPolicy.',
  },
)

export const DeregisterEndPointsInputSchema = t.Object(
  {
    LoadBalancerName: t.Intersect([AccessPointNameSchema, t.Unknown()]),
    Instances: t.Intersect([InstancesSchema, t.Unknown()]),
  },
  {
    title: 'DeregisterEndPointsInput',
    description: 'Contains the parameters for DeregisterInstancesFromLoadBalancer.',
  },
)

export const PageSizeSchema = t.Integer({ minimum: 1, maximum: 400 })

export const DescribeAccessPointsInputSchema = t.Object(
  {
    LoadBalancerNames: t.Optional(t.Intersect([LoadBalancerNamesSchema, t.Unknown()])),
    Marker: t.Optional(t.Intersect([MarkerSchema, t.Unknown()])),
    PageSize: t.Optional(t.Intersect([PageSizeSchema, t.Unknown()])),
  },
  {
    title: 'DescribeAccessPointsInput',
    description: 'Contains the parameters for DescribeLoadBalancers.',
  },
)

export const DescribeAccountLimitsInputSchema = t.Object(
  {
    Marker: t.Optional(t.Intersect([MarkerSchema, t.Unknown()])),
    PageSize: t.Optional(t.Intersect([PageSizeSchema, t.Unknown()])),
  },
  { title: 'DescribeAccountLimitsInput' },
)

export const DescribeEndPointStateInputSchema = t.Object(
  {
    LoadBalancerName: t.Intersect([AccessPointNameSchema, t.Unknown()]),
    Instances: t.Optional(t.Intersect([InstancesSchema, t.Unknown()])),
  },
  {
    title: 'DescribeEndPointStateInput',
    description: 'Contains the parameters for DescribeInstanceHealth.',
  },
)

export const DescribeLoadBalancerAttributesInputSchema = t.Object(
  { LoadBalancerName: t.Intersect([AccessPointNameSchema, t.Unknown()]) },
  {
    title: 'DescribeLoadBalancerAttributesInput',
    description: 'Contains the parameters for DescribeLoadBalancerAttributes.',
  },
)

export const DescribeLoadBalancerPoliciesInputSchema = t.Object(
  {
    LoadBalancerName: t.Optional(t.Intersect([AccessPointNameSchema, t.Unknown()])),
    PolicyNames: t.Optional(t.Intersect([PolicyNamesSchema, t.Unknown()])),
  },
  {
    title: 'DescribeLoadBalancerPoliciesInput',
    description: 'Contains the parameters for DescribeLoadBalancerPolicies.',
  },
)

export const PolicyTypeNamesSchema = t.Array(PolicyTypeNameSchema)

export const DescribeLoadBalancerPolicyTypesInputSchema = t.Object(
  { PolicyTypeNames: t.Optional(t.Intersect([PolicyTypeNamesSchema, t.Unknown()])) },
  {
    title: 'DescribeLoadBalancerPolicyTypesInput',
    description: 'Contains the parameters for DescribeLoadBalancerPolicyTypes.',
  },
)

export const LoadBalancerNamesMax20Schema = t.Array(AccessPointNameSchema, {
  minItems: 1,
  maxItems: 20,
})

export const DescribeTagsInputSchema = t.Object(
  { LoadBalancerNames: t.Intersect([LoadBalancerNamesMax20Schema, t.Unknown()]) },
  { title: 'DescribeTagsInput', description: 'Contains the parameters for DescribeTags.' },
)

export const DetachLoadBalancerFromSubnetsInputSchema = t.Object(
  {
    LoadBalancerName: t.Intersect([AccessPointNameSchema, t.Unknown()]),
    Subnets: t.Intersect([SubnetsSchema, t.Unknown()]),
  },
  {
    title: 'DetachLoadBalancerFromSubnetsInput',
    description: 'Contains the parameters for DetachLoadBalancerFromSubnets.',
  },
)

export const EndPointPortSchema = t.Integer({ maximum: 9007199254740991 })

export const ModifyLoadBalancerAttributesInputSchema = t.Object(
  {
    LoadBalancerName: t.Intersect([AccessPointNameSchema, t.Unknown()]),
    LoadBalancerAttributes: t.Intersect([LoadBalancerAttributesSchema, t.Unknown()]),
  },
  {
    title: 'ModifyLoadBalancerAttributesInput',
    description: 'Contains the parameters for ModifyLoadBalancerAttributes.',
  },
)

export const RegisterEndPointsInputSchema = t.Object(
  {
    LoadBalancerName: t.Intersect([AccessPointNameSchema, t.Unknown()]),
    Instances: t.Intersect([InstancesSchema, t.Unknown()]),
  },
  {
    title: 'RegisterEndPointsInput',
    description: 'Contains the parameters for RegisterInstancesWithLoadBalancer.',
  },
)

export const RemoveAvailabilityZonesInputSchema = t.Object(
  {
    LoadBalancerName: t.Intersect([AccessPointNameSchema, t.Unknown()]),
    AvailabilityZones: t.Intersect([AvailabilityZonesSchema, t.Unknown()]),
  },
  {
    title: 'RemoveAvailabilityZonesInput',
    description: 'Contains the parameters for DisableAvailabilityZonesForLoadBalancer.',
  },
)

export const TagKeyListSchema = t.Array(TagKeyOnlySchema, { minItems: 1 })

export const RemoveTagsInputSchema = t.Object(
  {
    LoadBalancerNames: t.Intersect([LoadBalancerNamesSchema, t.Unknown()]),
    Tags: t.Intersect([TagKeyListSchema, t.Unknown()]),
  },
  { title: 'RemoveTagsInput', description: 'Contains the parameters for RemoveTags.' },
)

export const SetLoadBalancerListenerSSLCertificateInputSchema = t.Object(
  {
    LoadBalancerName: t.Intersect([AccessPointNameSchema, t.Unknown()]),
    LoadBalancerPort: t.Intersect([AccessPointPortSchema, t.Unknown()]),
    SSLCertificateId: t.Intersect([SSLCertificateIdSchema, t.Unknown()]),
  },
  {
    title: 'SetLoadBalancerListenerSSLCertificateInput',
    description: 'Contains the parameters for SetLoadBalancerListenerSSLCertificate.',
  },
)

export const SetLoadBalancerPoliciesForBackendServerInputSchema = t.Object(
  {
    LoadBalancerName: t.Intersect([AccessPointNameSchema, t.Unknown()]),
    InstancePort: t.Intersect([EndPointPortSchema, t.Unknown()]),
    PolicyNames: t.Intersect([PolicyNamesSchema, t.Unknown()]),
  },
  {
    title: 'SetLoadBalancerPoliciesForBackendServerInput',
    description: 'Contains the parameters for SetLoadBalancerPoliciesForBackendServer.',
  },
)

export const SetLoadBalancerPoliciesOfListenerInputSchema = t.Object(
  {
    LoadBalancerName: t.Intersect([AccessPointNameSchema, t.Unknown()]),
    LoadBalancerPort: t.Intersect([AccessPointPortSchema, t.Unknown()]),
    PolicyNames: t.Intersect([PolicyNamesSchema, t.Unknown()]),
  },
  {
    title: 'SetLoadBalancerPoliciesOfListenerInput',
    description: 'Contains the parameters for SetLoadBalancePoliciesOfListener.',
  },
)
