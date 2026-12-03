import { t } from 'elysia'

export const CertificateArnSchema = t.String()

export const DefaultSchema = t.Boolean()

export const CertificateSchema = t.Object(
  {
    CertificateArn: t.Optional(t.Intersect([CertificateArnSchema, t.Unknown()])),
    IsDefault: t.Optional(t.Intersect([DefaultSchema, t.Unknown()])),
  },
  { description: 'Information about an SSL server certificate.' },
)

export const CertificateListSchema = t.Array(CertificateSchema)

export const AddListenerCertificatesOutputSchema = t.Object({
  Certificates: t.Optional(t.Intersect([CertificateListSchema, t.Unknown()])),
})

export const ListenerNotFoundExceptionSchema = t.Unknown()

export const TooManyCertificatesExceptionSchema = t.Unknown()

export const CertificateNotFoundExceptionSchema = t.Unknown()

export const AddTagsOutputSchema = t.Object({})

export const ResourceArnSchema = t.String()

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

export const DuplicateTagKeysExceptionSchema = t.Unknown()

export const TooManyTagsExceptionSchema = t.Unknown()

export const LoadBalancerNotFoundExceptionSchema = t.Unknown()

export const TargetGroupNotFoundExceptionSchema = t.Unknown()

export const RuleNotFoundExceptionSchema = t.Unknown()

export const ListenerArnSchema = t.String()

export const LoadBalancerArnSchema = t.String()

export const PortSchema = t.Integer({ minimum: 1, maximum: 65535 })

export const ProtocolEnumSchema = t.UnionEnum(
  ['HTTP', 'HTTPS', 'TCP', 'TLS', 'UDP', 'TCP_UDP', 'GENEVE'],
  { default: undefined },
)

export const SslPolicyNameSchema = t.String()

export const ActionTypeEnumSchema = t.UnionEnum(
  ['forward', 'authenticate-oidc', 'authenticate-cognito', 'redirect', 'fixed-response'],
  { default: undefined },
)

export const TargetGroupArnSchema = t.String()

export const AuthenticateOidcActionIssuerSchema = t.String()

export const AuthenticateOidcActionAuthorizationEndpointSchema = t.String()

export const AuthenticateOidcActionTokenEndpointSchema = t.String()

export const AuthenticateOidcActionUserInfoEndpointSchema = t.String()

export const AuthenticateOidcActionClientIdSchema = t.String()

export const AuthenticateOidcActionClientSecretSchema = t.String()

export const AuthenticateOidcActionSessionCookieNameSchema = t.String()

export const AuthenticateOidcActionScopeSchema = t.String()

export const AuthenticateOidcActionSessionTimeoutSchema = t.Integer({ maximum: 9007199254740991 })

export const AuthenticateOidcActionAuthenticationRequestParamValueSchema = t.String()

export const AuthenticateOidcActionAuthenticationRequestExtraParamsSchema = t.Record(
  t.String(),
  AuthenticateOidcActionAuthenticationRequestParamValueSchema,
)

export const AuthenticateOidcActionConditionalBehaviorEnumSchema = t.UnionEnum(
  ['deny', 'allow', 'authenticate'],
  { default: undefined },
)

export const AuthenticateOidcActionUseExistingClientSecretSchema = t.Boolean()

export const AuthenticateOidcActionConfigSchema = t.Object(
  {
    Issuer: t.Intersect([AuthenticateOidcActionIssuerSchema, t.Unknown()]),
    AuthorizationEndpoint: t.Intersect([
      AuthenticateOidcActionAuthorizationEndpointSchema,
      t.Unknown(),
    ]),
    TokenEndpoint: t.Intersect([AuthenticateOidcActionTokenEndpointSchema, t.Unknown()]),
    UserInfoEndpoint: t.Intersect([AuthenticateOidcActionUserInfoEndpointSchema, t.Unknown()]),
    ClientId: t.Intersect([AuthenticateOidcActionClientIdSchema, t.Unknown()]),
    ClientSecret: t.Optional(t.Intersect([AuthenticateOidcActionClientSecretSchema, t.Unknown()])),
    SessionCookieName: t.Optional(
      t.Intersect([AuthenticateOidcActionSessionCookieNameSchema, t.Unknown()]),
    ),
    Scope: t.Optional(t.Intersect([AuthenticateOidcActionScopeSchema, t.Unknown()])),
    SessionTimeout: t.Optional(
      t.Intersect([AuthenticateOidcActionSessionTimeoutSchema, t.Unknown()]),
    ),
    AuthenticationRequestExtraParams: t.Optional(
      t.Intersect([AuthenticateOidcActionAuthenticationRequestExtraParamsSchema, t.Unknown()]),
    ),
    OnUnauthenticatedRequest: t.Optional(
      t.Intersect([AuthenticateOidcActionConditionalBehaviorEnumSchema, t.Unknown()]),
    ),
    UseExistingClientSecret: t.Optional(
      t.Intersect([AuthenticateOidcActionUseExistingClientSecretSchema, t.Unknown()]),
    ),
  },
  {
    description:
      'Request parameters when using an identity provider (IdP) that is compliant with OpenID Connect (OIDC) to authenticate users.',
  },
)

export const AuthenticateCognitoActionUserPoolArnSchema = t.String()

export const AuthenticateCognitoActionUserPoolClientIdSchema = t.String()

export const AuthenticateCognitoActionUserPoolDomainSchema = t.String()

export const AuthenticateCognitoActionSessionCookieNameSchema = t.String()

export const AuthenticateCognitoActionScopeSchema = t.String()

export const AuthenticateCognitoActionSessionTimeoutSchema = t.Integer({
  maximum: 9007199254740991,
})

export const AuthenticateCognitoActionAuthenticationRequestParamValueSchema = t.String()

export const AuthenticateCognitoActionAuthenticationRequestExtraParamsSchema = t.Record(
  t.String(),
  AuthenticateCognitoActionAuthenticationRequestParamValueSchema,
)

export const AuthenticateCognitoActionConditionalBehaviorEnumSchema = t.UnionEnum(
  ['deny', 'allow', 'authenticate'],
  { default: undefined },
)

export const AuthenticateCognitoActionConfigSchema = t.Object(
  {
    UserPoolArn: t.Intersect([AuthenticateCognitoActionUserPoolArnSchema, t.Unknown()]),
    UserPoolClientId: t.Intersect([AuthenticateCognitoActionUserPoolClientIdSchema, t.Unknown()]),
    UserPoolDomain: t.Intersect([AuthenticateCognitoActionUserPoolDomainSchema, t.Unknown()]),
    SessionCookieName: t.Optional(
      t.Intersect([AuthenticateCognitoActionSessionCookieNameSchema, t.Unknown()]),
    ),
    Scope: t.Optional(t.Intersect([AuthenticateCognitoActionScopeSchema, t.Unknown()])),
    SessionTimeout: t.Optional(
      t.Intersect([AuthenticateCognitoActionSessionTimeoutSchema, t.Unknown()]),
    ),
    AuthenticationRequestExtraParams: t.Optional(
      t.Intersect([AuthenticateCognitoActionAuthenticationRequestExtraParamsSchema, t.Unknown()]),
    ),
    OnUnauthenticatedRequest: t.Optional(
      t.Intersect([AuthenticateCognitoActionConditionalBehaviorEnumSchema, t.Unknown()]),
    ),
  },
  {
    description:
      'Request parameters to use when integrating with Amazon Cognito to authenticate users.',
  },
)

export const ActionOrderSchema = t.Integer({ minimum: 1, maximum: 50000 })

export const RedirectActionProtocolSchema = t.String({ pattern: '^(HTTPS?|#\\{protocol\\})$' })

export const RedirectActionPortSchema = t.String()

export const RedirectActionHostSchema = t.String({ minLength: 1, maxLength: 128 })

export const RedirectActionPathSchema = t.String({ minLength: 1, maxLength: 128 })

export const RedirectActionQuerySchema = t.String({ minLength: 0, maxLength: 128 })

export const RedirectActionStatusCodeEnumSchema = t.UnionEnum(['HTTP_301', 'HTTP_302'], {
  default: undefined,
})

export const RedirectActionConfigSchema = t.Object(
  {
    Protocol: t.Optional(t.Intersect([RedirectActionProtocolSchema, t.Unknown()])),
    Port: t.Optional(t.Intersect([RedirectActionPortSchema, t.Unknown()])),
    Host: t.Optional(t.Intersect([RedirectActionHostSchema, t.Unknown()])),
    Path: t.Optional(t.Intersect([RedirectActionPathSchema, t.Unknown()])),
    Query: t.Optional(t.Intersect([RedirectActionQuerySchema, t.Unknown()])),
    StatusCode: t.Intersect([RedirectActionStatusCodeEnumSchema, t.Unknown()]),
  },
  {
    description:
      '<p>Information about a redirect action.</p> <p>A URI consists of the following components: protocol://hostname:port/path?query. You must modify at least one of the following components to avoid a redirect loop: protocol, hostname, port, or path. Any components that you do not modify retain their original values.</p> <p>You can reuse URI components using the following reserved keywords:</p> <ul> <li> <p>#{protocol}</p> </li> <li> <p>#{host}</p> </li> <li> <p>#{port}</p> </li> <li> <p>#{path} (the leading "/" is removed)</p> </li> <li> <p>#{query}</p> </li> </ul> <p>For example, you can change the path to "/new/#{path}", the hostname to "example.#{host}", or the query to "#{query}&amp;value=xyz".</p>',
  },
)

export const FixedResponseActionMessageSchema = t.String({ minLength: 0, maxLength: 1024 })

export const FixedResponseActionStatusCodeSchema = t.String({ pattern: '^(2|4|5)\\d\\d$' })

export const FixedResponseActionContentTypeSchema = t.String({ minLength: 0, maxLength: 32 })

export const FixedResponseActionConfigSchema = t.Object(
  {
    MessageBody: t.Optional(t.Intersect([FixedResponseActionMessageSchema, t.Unknown()])),
    StatusCode: t.Intersect([FixedResponseActionStatusCodeSchema, t.Unknown()]),
    ContentType: t.Optional(t.Intersect([FixedResponseActionContentTypeSchema, t.Unknown()])),
  },
  { description: 'Information about an action that returns a custom HTTP response.' },
)

export const TargetGroupWeightSchema = t.Integer({ maximum: 9007199254740991 })

export const TargetGroupTupleSchema = t.Object(
  {
    TargetGroupArn: t.Optional(t.Intersect([TargetGroupArnSchema, t.Unknown()])),
    Weight: t.Optional(t.Intersect([TargetGroupWeightSchema, t.Unknown()])),
  },
  {
    description:
      'Information about how traffic will be distributed between multiple target groups in a forward rule.',
  },
)

export const TargetGroupListSchema = t.Array(TargetGroupTupleSchema)

export const TargetGroupStickinessEnabledSchema = t.Boolean()

export const TargetGroupStickinessDurationSecondsSchema = t.Integer({ maximum: 9007199254740991 })

export const TargetGroupStickinessConfigSchema = t.Object(
  {
    Enabled: t.Optional(t.Intersect([TargetGroupStickinessEnabledSchema, t.Unknown()])),
    DurationSeconds: t.Optional(
      t.Intersect([TargetGroupStickinessDurationSecondsSchema, t.Unknown()]),
    ),
  },
  { description: 'Information about the target group stickiness for a rule.' },
)

export const ForwardActionConfigSchema = t.Object(
  {
    TargetGroups: t.Optional(t.Intersect([TargetGroupListSchema, t.Unknown()])),
    TargetGroupStickinessConfig: t.Optional(
      t.Intersect([TargetGroupStickinessConfigSchema, t.Unknown()]),
    ),
  },
  { description: 'Information about a forward action.' },
)

export const ActionSchema = t.Object(
  {
    Type: t.Intersect([ActionTypeEnumSchema, t.Unknown()]),
    TargetGroupArn: t.Optional(t.Intersect([TargetGroupArnSchema, t.Unknown()])),
    AuthenticateOidcConfig: t.Optional(
      t.Intersect([AuthenticateOidcActionConfigSchema, t.Unknown()]),
    ),
    AuthenticateCognitoConfig: t.Optional(
      t.Intersect([AuthenticateCognitoActionConfigSchema, t.Unknown()]),
    ),
    Order: t.Optional(t.Intersect([ActionOrderSchema, t.Unknown()])),
    RedirectConfig: t.Optional(t.Intersect([RedirectActionConfigSchema, t.Unknown()])),
    FixedResponseConfig: t.Optional(t.Intersect([FixedResponseActionConfigSchema, t.Unknown()])),
    ForwardConfig: t.Optional(t.Intersect([ForwardActionConfigSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Information about an action.</p> <p>Each rule must include exactly one of the following types of actions: <code>forward</code>, <code>fixed-response</code>, or <code>redirect</code>, and it must be the last action to be performed.</p>',
  },
)

export const ActionsSchema = t.Array(ActionSchema)

export const AlpnPolicyValueSchema = t.String()

export const AlpnPolicyNameSchema = t.Array(AlpnPolicyValueSchema)

export const ListenerSchema = t.Object(
  {
    ListenerArn: t.Optional(t.Intersect([ListenerArnSchema, t.Unknown()])),
    LoadBalancerArn: t.Optional(t.Intersect([LoadBalancerArnSchema, t.Unknown()])),
    Port: t.Optional(t.Intersect([PortSchema, t.Unknown()])),
    Protocol: t.Optional(t.Intersect([ProtocolEnumSchema, t.Unknown()])),
    Certificates: t.Optional(t.Intersect([CertificateListSchema, t.Unknown()])),
    SslPolicy: t.Optional(t.Intersect([SslPolicyNameSchema, t.Unknown()])),
    DefaultActions: t.Optional(t.Intersect([ActionsSchema, t.Unknown()])),
    AlpnPolicy: t.Optional(t.Intersect([AlpnPolicyNameSchema, t.Unknown()])),
  },
  { description: 'Information about a listener.' },
)

export const ListenersSchema = t.Array(ListenerSchema)

export const CreateListenerOutputSchema = t.Object(
  { Listeners: t.Optional(t.Intersect([ListenersSchema, t.Unknown()])) },
  {
    example: {
      Listeners: [
        {
          Certificates: [
            { CertificateArn: 'arn:aws:iam::123456789012:server-certificate/my-server-cert' },
          ],
          DefaultActions: [
            {
              TargetGroupArn:
                'arn:aws:elasticloadbalancing:us-west-2:123456789012:targetgroup/my-targets/73e2d6bc24d8a067',
              Type: 'forward',
            },
          ],
          ListenerArn:
            'arn:aws:elasticloadbalancing:us-west-2:123456789012:listener/app/my-load-balancer/50dc6c495c0c9188/f2f7dc8efc522ab2',
          LoadBalancerArn:
            'arn:aws:elasticloadbalancing:us-west-2:123456789012:loadbalancer/app/my-load-balancer/50dc6c495c0c9188',
          Port: 443,
          Protocol: 'HTTPS',
          SslPolicy: 'ELBSecurityPolicy-2015-05',
        },
      ],
    },
  },
)

export const DuplicateListenerExceptionSchema = t.Unknown()

export const TooManyListenersExceptionSchema = t.Unknown()

export const TargetGroupAssociationLimitExceptionSchema = t.Unknown()

export const InvalidConfigurationRequestExceptionSchema = t.Unknown()

export const IncompatibleProtocolsExceptionSchema = t.Unknown()

export const SSLPolicyNotFoundExceptionSchema = t.Unknown()

export const UnsupportedProtocolExceptionSchema = t.Unknown()

export const TooManyRegistrationsForTargetIdExceptionSchema = t.Unknown()

export const TooManyTargetsExceptionSchema = t.Unknown()

export const TooManyActionsExceptionSchema = t.Unknown()

export const InvalidLoadBalancerActionExceptionSchema = t.Unknown()

export const TooManyUniqueTargetGroupsPerLoadBalancerExceptionSchema = t.Unknown()

export const ALPNPolicyNotSupportedExceptionSchema = t.Unknown()

export const DNSNameSchema = t.String()

export const CanonicalHostedZoneIdSchema = t.String()

export const CreatedTimeSchema = t.Date()

export const LoadBalancerNameSchema = t.String()

export const LoadBalancerSchemeEnumSchema = t.UnionEnum(['internet-facing', 'internal'], {
  default: undefined,
})

export const VpcIdSchema = t.String()

export const LoadBalancerStateEnumSchema = t.UnionEnum(
  ['active', 'provisioning', 'active_impaired', 'failed'],
  { default: undefined },
)

export const StateReasonSchema = t.String()

export const LoadBalancerStateSchema = t.Object(
  {
    Code: t.Optional(t.Intersect([LoadBalancerStateEnumSchema, t.Unknown()])),
    Reason: t.Optional(t.Intersect([StateReasonSchema, t.Unknown()])),
  },
  { description: 'Information about the state of the load balancer.' },
)

export const LoadBalancerTypeEnumSchema = t.UnionEnum(['application', 'network', 'gateway'], {
  default: undefined,
})

export const ZoneNameSchema = t.String()

export const SubnetIdSchema = t.String()

export const OutpostIdSchema = t.String()

export const IpAddressSchema = t.String()

export const AllocationIdSchema = t.String()

export const PrivateIPv4AddressSchema = t.String()

export const IPv6AddressSchema = t.String()

export const LoadBalancerAddressSchema = t.Object(
  {
    IpAddress: t.Optional(t.Intersect([IpAddressSchema, t.Unknown()])),
    AllocationId: t.Optional(t.Intersect([AllocationIdSchema, t.Unknown()])),
    PrivateIPv4Address: t.Optional(t.Intersect([PrivateIPv4AddressSchema, t.Unknown()])),
    IPv6Address: t.Optional(t.Intersect([IPv6AddressSchema, t.Unknown()])),
  },
  { description: 'Information about a static IP address for a load balancer.' },
)

export const LoadBalancerAddressesSchema = t.Array(LoadBalancerAddressSchema)

export const AvailabilityZoneSchema = t.Object(
  {
    ZoneName: t.Optional(t.Intersect([ZoneNameSchema, t.Unknown()])),
    SubnetId: t.Optional(t.Intersect([SubnetIdSchema, t.Unknown()])),
    OutpostId: t.Optional(t.Intersect([OutpostIdSchema, t.Unknown()])),
    LoadBalancerAddresses: t.Optional(t.Intersect([LoadBalancerAddressesSchema, t.Unknown()])),
  },
  { description: 'Information about an Availability Zone.' },
)

export const AvailabilityZonesSchema = t.Array(AvailabilityZoneSchema)

export const SecurityGroupIdSchema = t.String()

export const SecurityGroupsSchema = t.Array(SecurityGroupIdSchema)

export const IpAddressTypeSchema = t.UnionEnum(['ipv4', 'dualstack'], { default: undefined })

export const CustomerOwnedIpv4PoolSchema = t.String({
  pattern: '^(ipv4pool-coip-)[a-zA-Z0-9]+$',
  maxLength: 256,
})

export const LoadBalancerSchema = t.Object(
  {
    LoadBalancerArn: t.Optional(t.Intersect([LoadBalancerArnSchema, t.Unknown()])),
    DNSName: t.Optional(t.Intersect([DNSNameSchema, t.Unknown()])),
    CanonicalHostedZoneId: t.Optional(t.Intersect([CanonicalHostedZoneIdSchema, t.Unknown()])),
    CreatedTime: t.Optional(t.Intersect([CreatedTimeSchema, t.Unknown()])),
    LoadBalancerName: t.Optional(t.Intersect([LoadBalancerNameSchema, t.Unknown()])),
    Scheme: t.Optional(t.Intersect([LoadBalancerSchemeEnumSchema, t.Unknown()])),
    VpcId: t.Optional(t.Intersect([VpcIdSchema, t.Unknown()])),
    State: t.Optional(t.Intersect([LoadBalancerStateSchema, t.Unknown()])),
    Type: t.Optional(t.Intersect([LoadBalancerTypeEnumSchema, t.Unknown()])),
    AvailabilityZones: t.Optional(t.Intersect([AvailabilityZonesSchema, t.Unknown()])),
    SecurityGroups: t.Optional(t.Intersect([SecurityGroupsSchema, t.Unknown()])),
    IpAddressType: t.Optional(t.Intersect([IpAddressTypeSchema, t.Unknown()])),
    CustomerOwnedIpv4Pool: t.Optional(t.Intersect([CustomerOwnedIpv4PoolSchema, t.Unknown()])),
  },
  { description: 'Information about a load balancer.' },
)

export const LoadBalancersSchema = t.Array(LoadBalancerSchema)

export const CreateLoadBalancerOutputSchema = t.Object(
  { LoadBalancers: t.Optional(t.Intersect([LoadBalancersSchema, t.Unknown()])) },
  {
    example: {
      LoadBalancers: [
        {
          AvailabilityZones: [
            { SubnetId: 'subnet-8360a9e7', ZoneName: 'us-west-2a' },
            { SubnetId: 'subnet-b7d581c0', ZoneName: 'us-west-2b' },
          ],
          CanonicalHostedZoneId: 'Z2P70J7EXAMPLE',
          CreatedTime: '2016-03-25T21:29:48.850Z',
          DNSName: 'internal-my-internal-load-balancer-1529930873.us-west-2.elb.amazonaws.com',
          LoadBalancerArn:
            'arn:aws:elasticloadbalancing:us-west-2:123456789012:loadbalancer/app/my-internal-load-balancer/5b49b8d4303115c2',
          LoadBalancerName: 'my-internal-load-balancer',
          Scheme: 'internal',
          SecurityGroups: ['sg-5943793c'],
          State: { Code: 'provisioning' },
          Type: 'application',
          VpcId: 'vpc-3ac0fb5f',
        },
      ],
    },
  },
)

export const SubnetMappingSchema = t.Object(
  {
    SubnetId: t.Optional(t.Intersect([SubnetIdSchema, t.Unknown()])),
    AllocationId: t.Optional(t.Intersect([AllocationIdSchema, t.Unknown()])),
    PrivateIPv4Address: t.Optional(t.Intersect([PrivateIPv4AddressSchema, t.Unknown()])),
    IPv6Address: t.Optional(t.Intersect([IPv6AddressSchema, t.Unknown()])),
  },
  { description: 'Information about a subnet mapping.' },
)

export const DuplicateLoadBalancerNameExceptionSchema = t.Unknown()

export const TooManyLoadBalancersExceptionSchema = t.Unknown()

export const SubnetNotFoundExceptionSchema = t.Unknown()

export const InvalidSubnetExceptionSchema = t.Unknown()

export const InvalidSecurityGroupExceptionSchema = t.Unknown()

export const InvalidSchemeExceptionSchema = t.Unknown()

export const ResourceInUseExceptionSchema = t.Unknown()

export const AllocationIdNotFoundExceptionSchema = t.Unknown()

export const AvailabilityZoneNotSupportedExceptionSchema = t.Unknown()

export const OperationNotPermittedExceptionSchema = t.Unknown()

export const RuleArnSchema = t.String()

export const StringSchema = t.String()

export const ConditionFieldNameSchema = t.String({ maxLength: 64 })

export const StringValueSchema = t.String()

export const ListOfStringSchema = t.Array(StringValueSchema)

export const HostHeaderConditionConfigSchema = t.Object(
  { Values: t.Optional(t.Intersect([ListOfStringSchema, t.Unknown()])) },
  { description: 'Information about a host header condition.' },
)

export const PathPatternConditionConfigSchema = t.Object(
  { Values: t.Optional(t.Intersect([ListOfStringSchema, t.Unknown()])) },
  { description: 'Information about a path pattern condition.' },
)

export const HttpHeaderConditionNameSchema = t.String()

export const HttpHeaderConditionConfigSchema = t.Object(
  {
    HttpHeaderName: t.Optional(t.Intersect([HttpHeaderConditionNameSchema, t.Unknown()])),
    Values: t.Optional(t.Intersect([ListOfStringSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Information about an HTTP header condition.</p> <p>There is a set of standard HTTP header fields. You can also define custom HTTP header fields.</p>',
  },
)

export const QueryStringKeyValuePairSchema = t.Object(
  {
    Key: t.Optional(t.Intersect([StringValueSchema, t.Unknown()])),
    Value: t.Optional(t.Intersect([StringValueSchema, t.Unknown()])),
  },
  { description: 'Information about a key/value pair.' },
)

export const QueryStringKeyValuePairListSchema = t.Array(QueryStringKeyValuePairSchema)

export const QueryStringConditionConfigSchema = t.Object(
  { Values: t.Optional(t.Intersect([QueryStringKeyValuePairListSchema, t.Unknown()])) },
  {
    description:
      "<p>Information about a query string condition.</p> <p>The query string component of a URI starts after the first '?' character and is terminated by either a '#' character or the end of the URI. A typical query string contains key/value pairs separated by '&amp;' characters. The allowed characters are specified by RFC 3986. Any character can be percentage encoded.</p>",
  },
)

export const HttpRequestMethodConditionConfigSchema = t.Object(
  { Values: t.Optional(t.Intersect([ListOfStringSchema, t.Unknown()])) },
  {
    description:
      '<p>Information about an HTTP method condition.</p> <p>HTTP defines a set of request methods, also referred to as HTTP verbs. For more information, see the <a href="https://www.iana.org/assignments/http-methods/http-methods.xhtml">HTTP Method Registry</a>. You can also define custom HTTP methods.</p>',
  },
)

export const SourceIpConditionConfigSchema = t.Object(
  { Values: t.Optional(t.Intersect([ListOfStringSchema, t.Unknown()])) },
  {
    description:
      '<p>Information about a source IP condition.</p> <p>You can use this condition to route based on the IP address of the source that connects to the load balancer. If a client is behind a proxy, this is the IP address of the proxy not the IP address of the client.</p>',
  },
)

export const RuleConditionSchema = t.Object(
  {
    Field: t.Optional(t.Intersect([ConditionFieldNameSchema, t.Unknown()])),
    Values: t.Optional(t.Intersect([ListOfStringSchema, t.Unknown()])),
    HostHeaderConfig: t.Optional(t.Intersect([HostHeaderConditionConfigSchema, t.Unknown()])),
    PathPatternConfig: t.Optional(t.Intersect([PathPatternConditionConfigSchema, t.Unknown()])),
    HttpHeaderConfig: t.Optional(t.Intersect([HttpHeaderConditionConfigSchema, t.Unknown()])),
    QueryStringConfig: t.Optional(t.Intersect([QueryStringConditionConfigSchema, t.Unknown()])),
    HttpRequestMethodConfig: t.Optional(
      t.Intersect([HttpRequestMethodConditionConfigSchema, t.Unknown()]),
    ),
    SourceIpConfig: t.Optional(t.Intersect([SourceIpConditionConfigSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Information about a condition for a rule.</p> <p>Each rule can optionally include up to one of each of the following conditions: <code>http-request-method</code>, <code>host-header</code>, <code>path-pattern</code>, and <code>source-ip</code>. Each rule can also optionally include one or more of each of the following conditions: <code>http-header</code> and <code>query-string</code>. Note that the value for a condition cannot be empty.</p>',
  },
)

export const RuleConditionListSchema = t.Array(RuleConditionSchema)

export const IsDefaultSchema = t.Boolean()

export const RuleSchema = t.Object(
  {
    RuleArn: t.Optional(t.Intersect([RuleArnSchema, t.Unknown()])),
    Priority: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Conditions: t.Optional(t.Intersect([RuleConditionListSchema, t.Unknown()])),
    Actions: t.Optional(t.Intersect([ActionsSchema, t.Unknown()])),
    IsDefault: t.Optional(t.Intersect([IsDefaultSchema, t.Unknown()])),
  },
  { description: 'Information about a rule.' },
)

export const RulesSchema = t.Array(RuleSchema)

export const CreateRuleOutputSchema = t.Object(
  { Rules: t.Optional(t.Intersect([RulesSchema, t.Unknown()])) },
  {
    example: {
      Rules: [
        {
          Actions: [
            {
              TargetGroupArn:
                'arn:aws:elasticloadbalancing:us-west-2:123456789012:targetgroup/my-targets/73e2d6bc24d8a067',
              Type: 'forward',
            },
          ],
          Conditions: [{ Field: 'path-pattern', Values: ['/img/*'] }],
          IsDefault: false,
          Priority: '10',
          RuleArn:
            'arn:aws:elasticloadbalancing:us-west-2:123456789012:listener-rule/app/my-load-balancer/50dc6c495c0c9188/f2f7dc8efc522ab2/9683b2d02a6cabee',
        },
      ],
    },
  },
)

export const PriorityInUseExceptionSchema = t.Unknown()

export const TooManyTargetGroupsExceptionSchema = t.Unknown()

export const TooManyRulesExceptionSchema = t.Unknown()

export const TargetGroupNameSchema = t.String()

export const HealthCheckPortSchema = t.String()

export const HealthCheckEnabledSchema = t.Boolean()

export const HealthCheckIntervalSecondsSchema = t.Integer({ minimum: 5, maximum: 300 })

export const HealthCheckTimeoutSecondsSchema = t.Integer({ minimum: 2, maximum: 120 })

export const HealthCheckThresholdCountSchema = t.Integer({ minimum: 2, maximum: 10 })

export const PathSchema = t.String({ minLength: 1, maxLength: 1024 })

export const HttpCodeSchema = t.String()

export const GrpcCodeSchema = t.String()

export const MatcherSchema = t.Object(
  {
    HttpCode: t.Optional(t.Intersect([HttpCodeSchema, t.Unknown()])),
    GrpcCode: t.Optional(t.Intersect([GrpcCodeSchema, t.Unknown()])),
  },
  {
    description:
      'The codes to use when checking for a successful response from a target. If the protocol version is gRPC, these are gRPC codes. Otherwise, these are HTTP codes. ',
  },
)

export const LoadBalancerArnsSchema = t.Array(LoadBalancerArnSchema)

export const TargetTypeEnumSchema = t.UnionEnum(['instance', 'ip', 'lambda', 'alb'], {
  default: undefined,
})

export const ProtocolVersionSchema = t.String()

export const TargetGroupIpAddressTypeEnumSchema = t.UnionEnum(['ipv4', 'ipv6'], {
  default: undefined,
})

export const TargetGroupSchema = t.Object(
  {
    TargetGroupArn: t.Optional(t.Intersect([TargetGroupArnSchema, t.Unknown()])),
    TargetGroupName: t.Optional(t.Intersect([TargetGroupNameSchema, t.Unknown()])),
    Protocol: t.Optional(t.Intersect([ProtocolEnumSchema, t.Unknown()])),
    Port: t.Optional(t.Intersect([PortSchema, t.Unknown()])),
    VpcId: t.Optional(t.Intersect([VpcIdSchema, t.Unknown()])),
    HealthCheckProtocol: t.Optional(t.Intersect([ProtocolEnumSchema, t.Unknown()])),
    HealthCheckPort: t.Optional(t.Intersect([HealthCheckPortSchema, t.Unknown()])),
    HealthCheckEnabled: t.Optional(t.Intersect([HealthCheckEnabledSchema, t.Unknown()])),
    HealthCheckIntervalSeconds: t.Optional(
      t.Intersect([HealthCheckIntervalSecondsSchema, t.Unknown()]),
    ),
    HealthCheckTimeoutSeconds: t.Optional(
      t.Intersect([HealthCheckTimeoutSecondsSchema, t.Unknown()]),
    ),
    HealthyThresholdCount: t.Optional(t.Intersect([HealthCheckThresholdCountSchema, t.Unknown()])),
    UnhealthyThresholdCount: t.Optional(
      t.Intersect([HealthCheckThresholdCountSchema, t.Unknown()]),
    ),
    HealthCheckPath: t.Optional(t.Intersect([PathSchema, t.Unknown()])),
    Matcher: t.Optional(t.Intersect([MatcherSchema, t.Unknown()])),
    LoadBalancerArns: t.Optional(t.Intersect([LoadBalancerArnsSchema, t.Unknown()])),
    TargetType: t.Optional(t.Intersect([TargetTypeEnumSchema, t.Unknown()])),
    ProtocolVersion: t.Optional(t.Intersect([ProtocolVersionSchema, t.Unknown()])),
    IpAddressType: t.Optional(t.Intersect([TargetGroupIpAddressTypeEnumSchema, t.Unknown()])),
  },
  { description: 'Information about a target group.' },
)

export const TargetGroupsSchema = t.Array(TargetGroupSchema)

export const CreateTargetGroupOutputSchema = t.Object(
  { TargetGroups: t.Optional(t.Intersect([TargetGroupsSchema, t.Unknown()])) },
  {
    example: {
      TargetGroups: [
        {
          HealthCheckIntervalSeconds: 30,
          HealthCheckPath: '/',
          HealthCheckPort: 'traffic-port',
          HealthCheckProtocol: 'HTTP',
          HealthCheckTimeoutSeconds: 5,
          HealthyThresholdCount: 5,
          Matcher: { HttpCode: '200' },
          Port: 80,
          Protocol: 'HTTP',
          TargetGroupArn:
            'arn:aws:elasticloadbalancing:us-west-2:123456789012:targetgroup/my-targets/73e2d6bc24d8a067',
          TargetGroupName: 'my-targets',
          UnhealthyThresholdCount: 2,
          VpcId: 'vpc-3ac0fb5f',
        },
      ],
    },
  },
)

export const DuplicateTargetGroupNameExceptionSchema = t.Unknown()

export const DeleteListenerOutputSchema = t.Object({})

export const DeleteLoadBalancerOutputSchema = t.Object({})

export const DeleteRuleOutputSchema = t.Object({})

export const DeleteTargetGroupOutputSchema = t.Object({})

export const DeregisterTargetsOutputSchema = t.Object({})

export const TargetIdSchema = t.String()

export const TargetDescriptionSchema = t.Object(
  {
    Id: t.Intersect([TargetIdSchema, t.Unknown()]),
    Port: t.Optional(t.Intersect([PortSchema, t.Unknown()])),
    AvailabilityZone: t.Optional(t.Intersect([ZoneNameSchema, t.Unknown()])),
  },
  { description: 'Information about a target.' },
)

export const InvalidTargetExceptionSchema = t.Unknown()

export const NameSchema = t.String()

export const MaxSchema = t.String()

export const LimitSchema = t.Object(
  {
    Name: t.Optional(t.Intersect([NameSchema, t.Unknown()])),
    Max: t.Optional(t.Intersect([MaxSchema, t.Unknown()])),
  },
  {
    description:
      'Information about an Elastic Load Balancing resource limit for your Amazon Web Services account.',
  },
)

export const LimitsSchema = t.Array(LimitSchema)

export const MarkerSchema = t.String()

export const DescribeAccountLimitsOutputSchema = t.Object({
  Limits: t.Optional(t.Intersect([LimitsSchema, t.Unknown()])),
  NextMarker: t.Optional(t.Intersect([MarkerSchema, t.Unknown()])),
})

export const DescribeListenerCertificatesOutputSchema = t.Object({
  Certificates: t.Optional(t.Intersect([CertificateListSchema, t.Unknown()])),
  NextMarker: t.Optional(t.Intersect([MarkerSchema, t.Unknown()])),
})

export const DescribeListenersOutputSchema = t.Object(
  {
    Listeners: t.Optional(t.Intersect([ListenersSchema, t.Unknown()])),
    NextMarker: t.Optional(t.Intersect([MarkerSchema, t.Unknown()])),
  },
  {
    example: {
      Listeners: [
        {
          DefaultActions: [
            {
              TargetGroupArn:
                'arn:aws:elasticloadbalancing:us-west-2:123456789012:targetgroup/my-targets/73e2d6bc24d8a067',
              Type: 'forward',
            },
          ],
          ListenerArn:
            'arn:aws:elasticloadbalancing:us-west-2:123456789012:listener/app/my-load-balancer/50dc6c495c0c9188/f2f7dc8efc522ab2',
          LoadBalancerArn:
            'arn:aws:elasticloadbalancing:us-west-2:123456789012:loadbalancer/app/my-load-balancer/50dc6c495c0c9188',
          Port: 80,
          Protocol: 'HTTP',
        },
      ],
    },
  },
)

export const LoadBalancerAttributeKeySchema = t.String({
  pattern: '^[a-zA-Z0-9._]+$',
  maxLength: 256,
})

export const LoadBalancerAttributeValueSchema = t.String({ maxLength: 1024 })

export const LoadBalancerAttributeSchema = t.Object(
  {
    Key: t.Optional(t.Intersect([LoadBalancerAttributeKeySchema, t.Unknown()])),
    Value: t.Optional(t.Intersect([LoadBalancerAttributeValueSchema, t.Unknown()])),
  },
  { description: 'Information about a load balancer attribute.' },
)

export const LoadBalancerAttributesSchema = t.Array(LoadBalancerAttributeSchema, { maxItems: 20 })

export const DescribeLoadBalancerAttributesOutputSchema = t.Object(
  { Attributes: t.Optional(t.Intersect([LoadBalancerAttributesSchema, t.Unknown()])) },
  {
    example: {
      Attributes: [
        { Key: 'access_logs.s3.enabled', Value: 'false' },
        { Key: 'idle_timeout.timeout_seconds', Value: '60' },
        { Key: 'access_logs.s3.prefix', Value: '' },
        { Key: 'deletion_protection.enabled', Value: 'false' },
        { Key: 'access_logs.s3.bucket', Value: '' },
      ],
    },
  },
)

export const DescribeLoadBalancersOutputSchema = t.Object(
  {
    LoadBalancers: t.Optional(t.Intersect([LoadBalancersSchema, t.Unknown()])),
    NextMarker: t.Optional(t.Intersect([MarkerSchema, t.Unknown()])),
  },
  {
    example: {
      LoadBalancers: [
        {
          AvailabilityZones: [
            { SubnetId: 'subnet-8360a9e7', ZoneName: 'us-west-2a' },
            { SubnetId: 'subnet-b7d581c0', ZoneName: 'us-west-2b' },
          ],
          CanonicalHostedZoneId: 'Z2P70J7EXAMPLE',
          CreatedTime: '2016-03-25T21:26:12.920Z',
          DNSName: 'my-load-balancer-424835706.us-west-2.elb.amazonaws.com',
          LoadBalancerArn:
            'arn:aws:elasticloadbalancing:us-west-2:123456789012:loadbalancer/app/my-load-balancer/50dc6c495c0c9188',
          LoadBalancerName: 'my-load-balancer',
          Scheme: 'internet-facing',
          SecurityGroups: ['sg-5943793c'],
          State: { Code: 'active' },
          Type: 'application',
          VpcId: 'vpc-3ac0fb5f',
        },
      ],
    },
  },
)

export const DescribeRulesOutputSchema = t.Object(
  {
    Rules: t.Optional(t.Intersect([RulesSchema, t.Unknown()])),
    NextMarker: t.Optional(t.Intersect([MarkerSchema, t.Unknown()])),
  },
  {
    example: {
      Rules: [
        {
          Actions: [
            {
              TargetGroupArn:
                'arn:aws:elasticloadbalancing:us-west-2:123456789012:targetgroup/my-targets/73e2d6bc24d8a067',
              Type: 'forward',
            },
          ],
          Conditions: [{ Field: 'path-pattern', Values: ['/img/*'] }],
          IsDefault: false,
          Priority: '10',
          RuleArn:
            'arn:aws:elasticloadbalancing:us-west-2:123456789012:listener-rule/app/my-load-balancer/50dc6c495c0c9188/f2f7dc8efc522ab2/9683b2d02a6cabee',
        },
      ],
    },
  },
)

export const SslProtocolSchema = t.String()

export const SslProtocolsSchema = t.Array(SslProtocolSchema)

export const CipherNameSchema = t.String()

export const CipherPrioritySchema = t.Integer({ maximum: 9007199254740991 })

export const CipherSchema = t.Object(
  {
    Name: t.Optional(t.Intersect([CipherNameSchema, t.Unknown()])),
    Priority: t.Optional(t.Intersect([CipherPrioritySchema, t.Unknown()])),
  },
  { description: 'Information about a cipher used in a policy.' },
)

export const CiphersSchema = t.Array(CipherSchema)

export const SslPolicySchema = t.Object(
  {
    SslProtocols: t.Optional(t.Intersect([SslProtocolsSchema, t.Unknown()])),
    Ciphers: t.Optional(t.Intersect([CiphersSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([SslPolicyNameSchema, t.Unknown()])),
    SupportedLoadBalancerTypes: t.Optional(t.Intersect([ListOfStringSchema, t.Unknown()])),
  },
  { description: 'Information about a policy used for SSL negotiation.' },
)

export const SslPoliciesSchema = t.Array(SslPolicySchema)

export const DescribeSSLPoliciesOutputSchema = t.Object(
  {
    SslPolicies: t.Optional(t.Intersect([SslPoliciesSchema, t.Unknown()])),
    NextMarker: t.Optional(t.Intersect([MarkerSchema, t.Unknown()])),
  },
  {
    example: {
      SslPolicies: [
        {
          Ciphers: [
            { Name: 'ECDHE-ECDSA-AES128-GCM-SHA256', Priority: 1 },
            { Name: 'ECDHE-RSA-AES128-GCM-SHA256', Priority: 2 },
            { Name: 'ECDHE-ECDSA-AES128-SHA256', Priority: 3 },
            { Name: 'ECDHE-RSA-AES128-SHA256', Priority: 4 },
            { Name: 'ECDHE-ECDSA-AES128-SHA', Priority: 5 },
            { Name: 'ECDHE-RSA-AES128-SHA', Priority: 6 },
            { Name: 'DHE-RSA-AES128-SHA', Priority: 7 },
            { Name: 'ECDHE-ECDSA-AES256-GCM-SHA384', Priority: 8 },
            { Name: 'ECDHE-RSA-AES256-GCM-SHA384', Priority: 9 },
            { Name: 'ECDHE-ECDSA-AES256-SHA384', Priority: 10 },
            { Name: 'ECDHE-RSA-AES256-SHA384', Priority: 11 },
            { Name: 'ECDHE-RSA-AES256-SHA', Priority: 12 },
            { Name: 'ECDHE-ECDSA-AES256-SHA', Priority: 13 },
            { Name: 'AES128-GCM-SHA256', Priority: 14 },
            { Name: 'AES128-SHA256', Priority: 15 },
            { Name: 'AES128-SHA', Priority: 16 },
            { Name: 'AES256-GCM-SHA384', Priority: 17 },
            { Name: 'AES256-SHA256', Priority: 18 },
            { Name: 'AES256-SHA', Priority: 19 },
          ],
          Name: 'ELBSecurityPolicy-2015-05',
          SslProtocols: ['TLSv1', 'TLSv1.1', 'TLSv1.2'],
        },
      ],
    },
  },
)

export const TagListSchema = t.Array(TagSchema, { minItems: 1 })

export const TagDescriptionSchema = t.Object(
  {
    ResourceArn: t.Optional(t.Intersect([ResourceArnSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { description: 'The tags associated with a resource.' },
)

export const TagDescriptionsSchema = t.Array(TagDescriptionSchema)

export const DescribeTagsOutputSchema = t.Object(
  { TagDescriptions: t.Optional(t.Intersect([TagDescriptionsSchema, t.Unknown()])) },
  {
    example: {
      TagDescriptions: [
        {
          ResourceArn:
            'arn:aws:elasticloadbalancing:us-west-2:123456789012:loadbalancer/app/my-load-balancer/50dc6c495c0c9188',
          Tags: [
            { Key: 'project', Value: 'lima' },
            { Key: 'department', Value: 'digital-media' },
          ],
        },
      ],
    },
  },
)

export const TargetGroupAttributeKeySchema = t.String({
  pattern: '^[a-zA-Z0-9._]+$',
  maxLength: 256,
})

export const TargetGroupAttributeValueSchema = t.String()

export const TargetGroupAttributeSchema = t.Object(
  {
    Key: t.Optional(t.Intersect([TargetGroupAttributeKeySchema, t.Unknown()])),
    Value: t.Optional(t.Intersect([TargetGroupAttributeValueSchema, t.Unknown()])),
  },
  { description: 'Information about a target group attribute.' },
)

export const TargetGroupAttributesSchema = t.Array(TargetGroupAttributeSchema)

export const DescribeTargetGroupAttributesOutputSchema = t.Object(
  { Attributes: t.Optional(t.Intersect([TargetGroupAttributesSchema, t.Unknown()])) },
  {
    example: {
      Attributes: [
        { Key: 'stickiness.enabled', Value: 'false' },
        { Key: 'deregistration_delay.timeout_seconds', Value: '300' },
        { Key: 'stickiness.type', Value: 'lb_cookie' },
        { Key: 'stickiness.lb_cookie.duration_seconds', Value: '86400' },
      ],
    },
  },
)

export const DescribeTargetGroupsOutputSchema = t.Object(
  {
    TargetGroups: t.Optional(t.Intersect([TargetGroupsSchema, t.Unknown()])),
    NextMarker: t.Optional(t.Intersect([MarkerSchema, t.Unknown()])),
  },
  {
    example: {
      TargetGroups: [
        {
          HealthCheckIntervalSeconds: 30,
          HealthCheckPath: '/',
          HealthCheckPort: 'traffic-port',
          HealthCheckProtocol: 'HTTP',
          HealthCheckTimeoutSeconds: 5,
          HealthyThresholdCount: 5,
          LoadBalancerArns: [
            'arn:aws:elasticloadbalancing:us-west-2:123456789012:loadbalancer/app/my-load-balancer/50dc6c495c0c9188',
          ],
          Matcher: { HttpCode: '200' },
          Port: 80,
          Protocol: 'HTTP',
          TargetGroupArn:
            'arn:aws:elasticloadbalancing:us-west-2:123456789012:targetgroup/my-targets/73e2d6bc24d8a067',
          TargetGroupName: 'my-targets',
          UnhealthyThresholdCount: 2,
          VpcId: 'vpc-3ac0fb5f',
        },
      ],
    },
  },
)

export const TargetHealthStateEnumSchema = t.UnionEnum(
  ['initial', 'healthy', 'unhealthy', 'unused', 'draining', 'unavailable'],
  { default: undefined },
)

export const TargetHealthReasonEnumSchema = t.UnionEnum(
  [
    'Elb.RegistrationInProgress',
    'Elb.InitialHealthChecking',
    'Target.ResponseCodeMismatch',
    'Target.Timeout',
    'Target.FailedHealthChecks',
    'Target.NotRegistered',
    'Target.NotInUse',
    'Target.DeregistrationInProgress',
    'Target.InvalidState',
    'Target.IpUnusable',
    'Target.HealthCheckDisabled',
    'Elb.InternalError',
  ],
  { default: undefined },
)

export const DescriptionSchema = t.String()

export const TargetHealthSchema = t.Object(
  {
    State: t.Optional(t.Intersect([TargetHealthStateEnumSchema, t.Unknown()])),
    Reason: t.Optional(t.Intersect([TargetHealthReasonEnumSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
  },
  { description: 'Information about the current health of a target.' },
)

export const TargetHealthDescriptionSchema = t.Object(
  {
    Target: t.Optional(t.Intersect([TargetDescriptionSchema, t.Unknown()])),
    HealthCheckPort: t.Optional(t.Intersect([HealthCheckPortSchema, t.Unknown()])),
    TargetHealth: t.Optional(t.Intersect([TargetHealthSchema, t.Unknown()])),
  },
  { description: 'Information about the health of a target.' },
)

export const TargetHealthDescriptionsSchema = t.Array(TargetHealthDescriptionSchema)

export const DescribeTargetHealthOutputSchema = t.Object(
  {
    TargetHealthDescriptions: t.Optional(
      t.Intersect([TargetHealthDescriptionsSchema, t.Unknown()]),
    ),
  },
  {
    example: {
      TargetHealthDescriptions: [
        {
          HealthCheckPort: '80',
          Target: { Id: 'i-0f76fade', Port: 80 },
          TargetHealth: { State: 'healthy' },
        },
      ],
    },
  },
)

export const HealthUnavailableExceptionSchema = t.Unknown()

export const ModifyListenerOutputSchema = t.Object(
  { Listeners: t.Optional(t.Intersect([ListenersSchema, t.Unknown()])) },
  {
    example: {
      Listeners: [
        {
          Certificates: [
            { CertificateArn: 'arn:aws:iam::123456789012:server-certificate/my-new-server-cert' },
          ],
          DefaultActions: [
            {
              TargetGroupArn:
                'arn:aws:elasticloadbalancing:us-west-2:123456789012:targetgroup/my-targets/73e2d6bc24d8a067',
              Type: 'forward',
            },
          ],
          ListenerArn:
            'arn:aws:elasticloadbalancing:us-west-2:123456789012:listener/app/my-load-balancer/50dc6c495c0c9188/0467ef3c8400ae65',
          LoadBalancerArn:
            'arn:aws:elasticloadbalancing:us-west-2:123456789012:loadbalancer/app/my-load-balancer/50dc6c495c0c9188',
          Port: 443,
          Protocol: 'HTTPS',
          SslPolicy: 'ELBSecurityPolicy-2015-05',
        },
      ],
    },
  },
)

export const ModifyLoadBalancerAttributesOutputSchema = t.Object(
  { Attributes: t.Optional(t.Intersect([LoadBalancerAttributesSchema, t.Unknown()])) },
  {
    example: {
      Attributes: [
        { Key: 'access_logs.s3.enabled', Value: 'true' },
        { Key: 'access_logs.s3.bucket', Value: 'my-load-balancer-logs' },
        { Key: 'access_logs.s3.prefix', Value: 'myapp' },
        { Key: 'idle_timeout.timeout_seconds', Value: '60' },
        { Key: 'deletion_protection.enabled', Value: 'false' },
      ],
    },
  },
)

export const ModifyRuleOutputSchema = t.Object(
  { Rules: t.Optional(t.Intersect([RulesSchema, t.Unknown()])) },
  {
    example: {
      Rules: [
        {
          Actions: [
            {
              TargetGroupArn:
                'arn:aws:elasticloadbalancing:us-west-2:123456789012:targetgroup/my-targets/73e2d6bc24d8a067',
              Type: 'forward',
            },
          ],
          Conditions: [{ Field: 'path-pattern', Values: ['/images/*'] }],
          IsDefault: false,
          Priority: '10',
          RuleArn:
            'arn:aws:elasticloadbalancing:us-west-2:123456789012:listener-rule/app/my-load-balancer/50dc6c495c0c9188/f2f7dc8efc522ab2/9683b2d02a6cabee',
        },
      ],
    },
  },
)

export const ModifyTargetGroupOutputSchema = t.Object(
  { TargetGroups: t.Optional(t.Intersect([TargetGroupsSchema, t.Unknown()])) },
  {
    example: {
      TargetGroups: [
        {
          HealthCheckIntervalSeconds: 30,
          HealthCheckPort: '443',
          HealthCheckProtocol: 'HTTPS',
          HealthCheckTimeoutSeconds: 5,
          HealthyThresholdCount: 5,
          LoadBalancerArns: [
            'arn:aws:elasticloadbalancing:us-west-2:123456789012:loadbalancer/app/my-load-balancer/50dc6c495c0c9188',
          ],
          Matcher: { HttpCode: '200' },
          Port: 443,
          Protocol: 'HTTPS',
          TargetGroupArn:
            'arn:aws:elasticloadbalancing:us-west-2:123456789012:targetgroup/my-https-targets/2453ed029918f21f',
          TargetGroupName: 'my-https-targets',
          UnhealthyThresholdCount: 2,
          VpcId: 'vpc-3ac0fb5f',
        },
      ],
    },
  },
)

export const ModifyTargetGroupAttributesOutputSchema = t.Object(
  { Attributes: t.Optional(t.Intersect([TargetGroupAttributesSchema, t.Unknown()])) },
  {
    example: {
      Attributes: [
        { Key: 'stickiness.enabled', Value: 'false' },
        { Key: 'deregistration_delay.timeout_seconds', Value: '600' },
        { Key: 'stickiness.type', Value: 'lb_cookie' },
        { Key: 'stickiness.lb_cookie.duration_seconds', Value: '86400' },
      ],
    },
  },
)

export const RegisterTargetsOutputSchema = t.Object({})

export const RemoveListenerCertificatesOutputSchema = t.Object({})

export const RemoveTagsOutputSchema = t.Object({})

export const SetIpAddressTypeOutputSchema = t.Object({
  IpAddressType: t.Optional(t.Intersect([IpAddressTypeSchema, t.Unknown()])),
})

export const SetRulePrioritiesOutputSchema = t.Object(
  { Rules: t.Optional(t.Intersect([RulesSchema, t.Unknown()])) },
  {
    example: {
      Rules: [
        {
          Actions: [
            {
              TargetGroupArn:
                'arn:aws:elasticloadbalancing:us-west-2:123456789012:targetgroup/my-targets/73e2d6bc24d8a067',
              Type: 'forward',
            },
          ],
          Conditions: [{ Field: 'path-pattern', Values: ['/img/*'] }],
          IsDefault: false,
          Priority: '5',
          RuleArn:
            'arn:aws:elasticloadbalancing:us-west-2:123456789012:listener-rule/app/my-load-balancer/50dc6c495c0c9188/f2f7dc8efc522ab2/1291d13826f405c3',
        },
      ],
    },
  },
)

export const RulePrioritySchema = t.Integer({ minimum: 1, maximum: 50000 })

export const RulePriorityPairSchema = t.Object(
  {
    RuleArn: t.Optional(t.Intersect([RuleArnSchema, t.Unknown()])),
    Priority: t.Optional(t.Intersect([RulePrioritySchema, t.Unknown()])),
  },
  { description: 'Information about the priorities for the rules for a listener.' },
)

export const SetSecurityGroupsOutputSchema = t.Object(
  { SecurityGroupIds: t.Optional(t.Intersect([SecurityGroupsSchema, t.Unknown()])) },
  { example: { SecurityGroupIds: ['sg-5943793c'] } },
)

export const SetSubnetsOutputSchema = t.Object(
  {
    AvailabilityZones: t.Optional(t.Intersect([AvailabilityZonesSchema, t.Unknown()])),
    IpAddressType: t.Optional(t.Intersect([IpAddressTypeSchema, t.Unknown()])),
  },
  {
    example: {
      AvailabilityZones: [
        { SubnetId: 'subnet-8360a9e7', ZoneName: 'us-west-2a' },
        { SubnetId: 'subnet-b7d581c0', ZoneName: 'us-west-2b' },
      ],
    },
  },
)

export const AddListenerCertificatesInputSchema = t.Object(
  {
    ListenerArn: t.Intersect([ListenerArnSchema, t.Unknown()]),
    Certificates: t.Intersect([CertificateListSchema, t.Unknown()]),
  },
  { title: 'AddListenerCertificatesInput' },
)

export const ResourceArnsSchema = t.Array(ResourceArnSchema)

export const AddTagsInputSchema = t.Object(
  {
    ResourceArns: t.Intersect([ResourceArnsSchema, t.Unknown()]),
    Tags: t.Intersect([TagListSchema, t.Unknown()]),
  },
  { title: 'AddTagsInput' },
)

export const AuthenticateCognitoActionAuthenticationRequestParamNameSchema = t.String()

export const AuthenticateOidcActionAuthenticationRequestParamNameSchema = t.String()

export const CreateListenerInputSchema = t.Object(
  {
    LoadBalancerArn: t.Intersect([LoadBalancerArnSchema, t.Unknown()]),
    Protocol: t.Optional(t.Intersect([ProtocolEnumSchema, t.Unknown()])),
    Port: t.Optional(t.Intersect([PortSchema, t.Unknown()])),
    SslPolicy: t.Optional(t.Intersect([SslPolicyNameSchema, t.Unknown()])),
    Certificates: t.Optional(t.Intersect([CertificateListSchema, t.Unknown()])),
    DefaultActions: t.Intersect([ActionsSchema, t.Unknown()]),
    AlpnPolicy: t.Optional(t.Intersect([AlpnPolicyNameSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { title: 'CreateListenerInput' },
)

export const SubnetsSchema = t.Array(SubnetIdSchema)

export const SubnetMappingsSchema = t.Array(SubnetMappingSchema)

export const CreateLoadBalancerInputSchema = t.Object(
  {
    Name: t.Intersect([LoadBalancerNameSchema, t.Unknown()]),
    Subnets: t.Optional(t.Intersect([SubnetsSchema, t.Unknown()])),
    SubnetMappings: t.Optional(t.Intersect([SubnetMappingsSchema, t.Unknown()])),
    SecurityGroups: t.Optional(t.Intersect([SecurityGroupsSchema, t.Unknown()])),
    Scheme: t.Optional(t.Intersect([LoadBalancerSchemeEnumSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
    Type: t.Optional(t.Intersect([LoadBalancerTypeEnumSchema, t.Unknown()])),
    IpAddressType: t.Optional(t.Intersect([IpAddressTypeSchema, t.Unknown()])),
    CustomerOwnedIpv4Pool: t.Optional(t.Intersect([CustomerOwnedIpv4PoolSchema, t.Unknown()])),
  },
  { title: 'CreateLoadBalancerInput' },
)

export const CreateRuleInputSchema = t.Object(
  {
    ListenerArn: t.Intersect([ListenerArnSchema, t.Unknown()]),
    Conditions: t.Intersect([RuleConditionListSchema, t.Unknown()]),
    Priority: t.Intersect([RulePrioritySchema, t.Unknown()]),
    Actions: t.Intersect([ActionsSchema, t.Unknown()]),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { title: 'CreateRuleInput' },
)

export const CreateTargetGroupInputSchema = t.Object(
  {
    Name: t.Intersect([TargetGroupNameSchema, t.Unknown()]),
    Protocol: t.Optional(t.Intersect([ProtocolEnumSchema, t.Unknown()])),
    ProtocolVersion: t.Optional(t.Intersect([ProtocolVersionSchema, t.Unknown()])),
    Port: t.Optional(t.Intersect([PortSchema, t.Unknown()])),
    VpcId: t.Optional(t.Intersect([VpcIdSchema, t.Unknown()])),
    HealthCheckProtocol: t.Optional(t.Intersect([ProtocolEnumSchema, t.Unknown()])),
    HealthCheckPort: t.Optional(t.Intersect([HealthCheckPortSchema, t.Unknown()])),
    HealthCheckEnabled: t.Optional(t.Intersect([HealthCheckEnabledSchema, t.Unknown()])),
    HealthCheckPath: t.Optional(t.Intersect([PathSchema, t.Unknown()])),
    HealthCheckIntervalSeconds: t.Optional(
      t.Intersect([HealthCheckIntervalSecondsSchema, t.Unknown()]),
    ),
    HealthCheckTimeoutSeconds: t.Optional(
      t.Intersect([HealthCheckTimeoutSecondsSchema, t.Unknown()]),
    ),
    HealthyThresholdCount: t.Optional(t.Intersect([HealthCheckThresholdCountSchema, t.Unknown()])),
    UnhealthyThresholdCount: t.Optional(
      t.Intersect([HealthCheckThresholdCountSchema, t.Unknown()]),
    ),
    Matcher: t.Optional(t.Intersect([MatcherSchema, t.Unknown()])),
    TargetType: t.Optional(t.Intersect([TargetTypeEnumSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
    IpAddressType: t.Optional(t.Intersect([TargetGroupIpAddressTypeEnumSchema, t.Unknown()])),
  },
  { title: 'CreateTargetGroupInput' },
)

export const DeleteListenerInputSchema = t.Object(
  { ListenerArn: t.Intersect([ListenerArnSchema, t.Unknown()]) },
  { title: 'DeleteListenerInput' },
)

export const DeleteLoadBalancerInputSchema = t.Object(
  { LoadBalancerArn: t.Intersect([LoadBalancerArnSchema, t.Unknown()]) },
  { title: 'DeleteLoadBalancerInput' },
)

export const DeleteRuleInputSchema = t.Object(
  { RuleArn: t.Intersect([RuleArnSchema, t.Unknown()]) },
  { title: 'DeleteRuleInput' },
)

export const DeleteTargetGroupInputSchema = t.Object(
  { TargetGroupArn: t.Intersect([TargetGroupArnSchema, t.Unknown()]) },
  { title: 'DeleteTargetGroupInput' },
)

export const TargetDescriptionsSchema = t.Array(TargetDescriptionSchema)

export const DeregisterTargetsInputSchema = t.Object(
  {
    TargetGroupArn: t.Intersect([TargetGroupArnSchema, t.Unknown()]),
    Targets: t.Intersect([TargetDescriptionsSchema, t.Unknown()]),
  },
  { title: 'DeregisterTargetsInput' },
)

export const PageSizeSchema = t.Integer({ minimum: 1, maximum: 400 })

export const DescribeAccountLimitsInputSchema = t.Object(
  {
    Marker: t.Optional(t.Intersect([MarkerSchema, t.Unknown()])),
    PageSize: t.Optional(t.Intersect([PageSizeSchema, t.Unknown()])),
  },
  { title: 'DescribeAccountLimitsInput' },
)

export const DescribeListenerCertificatesInputSchema = t.Object(
  {
    ListenerArn: t.Intersect([ListenerArnSchema, t.Unknown()]),
    Marker: t.Optional(t.Intersect([MarkerSchema, t.Unknown()])),
    PageSize: t.Optional(t.Intersect([PageSizeSchema, t.Unknown()])),
  },
  { title: 'DescribeListenerCertificatesInput' },
)

export const ListenerArnsSchema = t.Array(ListenerArnSchema)

export const DescribeListenersInputSchema = t.Object(
  {
    LoadBalancerArn: t.Optional(t.Intersect([LoadBalancerArnSchema, t.Unknown()])),
    ListenerArns: t.Optional(t.Intersect([ListenerArnsSchema, t.Unknown()])),
    Marker: t.Optional(t.Intersect([MarkerSchema, t.Unknown()])),
    PageSize: t.Optional(t.Intersect([PageSizeSchema, t.Unknown()])),
  },
  { title: 'DescribeListenersInput' },
)

export const DescribeLoadBalancerAttributesInputSchema = t.Object(
  { LoadBalancerArn: t.Intersect([LoadBalancerArnSchema, t.Unknown()]) },
  { title: 'DescribeLoadBalancerAttributesInput' },
)

export const LoadBalancerNamesSchema = t.Array(LoadBalancerNameSchema)

export const DescribeLoadBalancersInputSchema = t.Object(
  {
    LoadBalancerArns: t.Optional(t.Intersect([LoadBalancerArnsSchema, t.Unknown()])),
    Names: t.Optional(t.Intersect([LoadBalancerNamesSchema, t.Unknown()])),
    Marker: t.Optional(t.Intersect([MarkerSchema, t.Unknown()])),
    PageSize: t.Optional(t.Intersect([PageSizeSchema, t.Unknown()])),
  },
  { title: 'DescribeLoadBalancersInput' },
)

export const RuleArnsSchema = t.Array(RuleArnSchema)

export const DescribeRulesInputSchema = t.Object(
  {
    ListenerArn: t.Optional(t.Intersect([ListenerArnSchema, t.Unknown()])),
    RuleArns: t.Optional(t.Intersect([RuleArnsSchema, t.Unknown()])),
    Marker: t.Optional(t.Intersect([MarkerSchema, t.Unknown()])),
    PageSize: t.Optional(t.Intersect([PageSizeSchema, t.Unknown()])),
  },
  { title: 'DescribeRulesInput' },
)

export const SslPolicyNamesSchema = t.Array(SslPolicyNameSchema)

export const DescribeSSLPoliciesInputSchema = t.Object(
  {
    Names: t.Optional(t.Intersect([SslPolicyNamesSchema, t.Unknown()])),
    Marker: t.Optional(t.Intersect([MarkerSchema, t.Unknown()])),
    PageSize: t.Optional(t.Intersect([PageSizeSchema, t.Unknown()])),
    LoadBalancerType: t.Optional(t.Intersect([LoadBalancerTypeEnumSchema, t.Unknown()])),
  },
  { title: 'DescribeSSLPoliciesInput' },
)

export const DescribeTagsInputSchema = t.Object(
  { ResourceArns: t.Intersect([ResourceArnsSchema, t.Unknown()]) },
  { title: 'DescribeTagsInput' },
)

export const DescribeTargetGroupAttributesInputSchema = t.Object(
  { TargetGroupArn: t.Intersect([TargetGroupArnSchema, t.Unknown()]) },
  { title: 'DescribeTargetGroupAttributesInput' },
)

export const TargetGroupArnsSchema = t.Array(TargetGroupArnSchema)

export const TargetGroupNamesSchema = t.Array(TargetGroupNameSchema)

export const DescribeTargetGroupsInputSchema = t.Object(
  {
    LoadBalancerArn: t.Optional(t.Intersect([LoadBalancerArnSchema, t.Unknown()])),
    TargetGroupArns: t.Optional(t.Intersect([TargetGroupArnsSchema, t.Unknown()])),
    Names: t.Optional(t.Intersect([TargetGroupNamesSchema, t.Unknown()])),
    Marker: t.Optional(t.Intersect([MarkerSchema, t.Unknown()])),
    PageSize: t.Optional(t.Intersect([PageSizeSchema, t.Unknown()])),
  },
  { title: 'DescribeTargetGroupsInput' },
)

export const DescribeTargetHealthInputSchema = t.Object(
  {
    TargetGroupArn: t.Intersect([TargetGroupArnSchema, t.Unknown()]),
    Targets: t.Optional(t.Intersect([TargetDescriptionsSchema, t.Unknown()])),
  },
  { title: 'DescribeTargetHealthInput' },
)

export const ModifyListenerInputSchema = t.Object(
  {
    ListenerArn: t.Intersect([ListenerArnSchema, t.Unknown()]),
    Port: t.Optional(t.Intersect([PortSchema, t.Unknown()])),
    Protocol: t.Optional(t.Intersect([ProtocolEnumSchema, t.Unknown()])),
    SslPolicy: t.Optional(t.Intersect([SslPolicyNameSchema, t.Unknown()])),
    Certificates: t.Optional(t.Intersect([CertificateListSchema, t.Unknown()])),
    DefaultActions: t.Optional(t.Intersect([ActionsSchema, t.Unknown()])),
    AlpnPolicy: t.Optional(t.Intersect([AlpnPolicyNameSchema, t.Unknown()])),
  },
  { title: 'ModifyListenerInput' },
)

export const ModifyLoadBalancerAttributesInputSchema = t.Object(
  {
    LoadBalancerArn: t.Intersect([LoadBalancerArnSchema, t.Unknown()]),
    Attributes: t.Intersect([LoadBalancerAttributesSchema, t.Unknown()]),
  },
  { title: 'ModifyLoadBalancerAttributesInput' },
)

export const ModifyRuleInputSchema = t.Object(
  {
    RuleArn: t.Intersect([RuleArnSchema, t.Unknown()]),
    Conditions: t.Optional(t.Intersect([RuleConditionListSchema, t.Unknown()])),
    Actions: t.Optional(t.Intersect([ActionsSchema, t.Unknown()])),
  },
  { title: 'ModifyRuleInput' },
)

export const ModifyTargetGroupAttributesInputSchema = t.Object(
  {
    TargetGroupArn: t.Intersect([TargetGroupArnSchema, t.Unknown()]),
    Attributes: t.Intersect([TargetGroupAttributesSchema, t.Unknown()]),
  },
  { title: 'ModifyTargetGroupAttributesInput' },
)

export const ModifyTargetGroupInputSchema = t.Object(
  {
    TargetGroupArn: t.Intersect([TargetGroupArnSchema, t.Unknown()]),
    HealthCheckProtocol: t.Optional(t.Intersect([ProtocolEnumSchema, t.Unknown()])),
    HealthCheckPort: t.Optional(t.Intersect([HealthCheckPortSchema, t.Unknown()])),
    HealthCheckPath: t.Optional(t.Intersect([PathSchema, t.Unknown()])),
    HealthCheckEnabled: t.Optional(t.Intersect([HealthCheckEnabledSchema, t.Unknown()])),
    HealthCheckIntervalSeconds: t.Optional(
      t.Intersect([HealthCheckIntervalSecondsSchema, t.Unknown()]),
    ),
    HealthCheckTimeoutSeconds: t.Optional(
      t.Intersect([HealthCheckTimeoutSecondsSchema, t.Unknown()]),
    ),
    HealthyThresholdCount: t.Optional(t.Intersect([HealthCheckThresholdCountSchema, t.Unknown()])),
    UnhealthyThresholdCount: t.Optional(
      t.Intersect([HealthCheckThresholdCountSchema, t.Unknown()]),
    ),
    Matcher: t.Optional(t.Intersect([MatcherSchema, t.Unknown()])),
  },
  { title: 'ModifyTargetGroupInput' },
)

export const RegisterTargetsInputSchema = t.Object(
  {
    TargetGroupArn: t.Intersect([TargetGroupArnSchema, t.Unknown()]),
    Targets: t.Intersect([TargetDescriptionsSchema, t.Unknown()]),
  },
  { title: 'RegisterTargetsInput' },
)

export const RemoveListenerCertificatesInputSchema = t.Object(
  {
    ListenerArn: t.Intersect([ListenerArnSchema, t.Unknown()]),
    Certificates: t.Intersect([CertificateListSchema, t.Unknown()]),
  },
  { title: 'RemoveListenerCertificatesInput' },
)

export const TagKeysSchema = t.Array(TagKeySchema)

export const RemoveTagsInputSchema = t.Object(
  {
    ResourceArns: t.Intersect([ResourceArnsSchema, t.Unknown()]),
    TagKeys: t.Intersect([TagKeysSchema, t.Unknown()]),
  },
  { title: 'RemoveTagsInput' },
)

export const RulePriorityListSchema = t.Array(RulePriorityPairSchema)

export const SetIpAddressTypeInputSchema = t.Object(
  {
    LoadBalancerArn: t.Intersect([LoadBalancerArnSchema, t.Unknown()]),
    IpAddressType: t.Intersect([IpAddressTypeSchema, t.Unknown()]),
  },
  { title: 'SetIpAddressTypeInput' },
)

export const SetRulePrioritiesInputSchema = t.Object(
  { RulePriorities: t.Intersect([RulePriorityListSchema, t.Unknown()]) },
  { title: 'SetRulePrioritiesInput' },
)

export const SetSecurityGroupsInputSchema = t.Object(
  {
    LoadBalancerArn: t.Intersect([LoadBalancerArnSchema, t.Unknown()]),
    SecurityGroups: t.Intersect([SecurityGroupsSchema, t.Unknown()]),
  },
  { title: 'SetSecurityGroupsInput' },
)

export const SetSubnetsInputSchema = t.Object(
  {
    LoadBalancerArn: t.Intersect([LoadBalancerArnSchema, t.Unknown()]),
    Subnets: t.Optional(t.Intersect([SubnetsSchema, t.Unknown()])),
    SubnetMappings: t.Optional(t.Intersect([SubnetMappingsSchema, t.Unknown()])),
    IpAddressType: t.Optional(t.Intersect([IpAddressTypeSchema, t.Unknown()])),
  },
  { title: 'SetSubnetsInput' },
)
